import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.52.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Rate limiting configuration
const RATE_LIMIT_WINDOW_MS = 60000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 15; // 15 requests per minute
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

// Clean up old rate limit entries periodically
const cleanupRateLimits = () => {
  const now = Date.now();
  for (const [key, value] of rateLimitMap.entries()) {
    if (now > value.resetTime) {
      rateLimitMap.delete(key);
    }
  }
};

// Check rate limit for a given identifier
const checkRateLimit = (identifier: string): { allowed: boolean; remaining: number; resetIn: number } => {
  cleanupRateLimits();
  const now = Date.now();
  const existing = rateLimitMap.get(identifier);
  
  if (!existing || now > existing.resetTime) {
    rateLimitMap.set(identifier, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - 1, resetIn: RATE_LIMIT_WINDOW_MS };
  }
  
  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, remaining: 0, resetIn: existing.resetTime - now };
  }
  
  existing.count++;
  return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - existing.count, resetIn: existing.resetTime - now };
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Get client identifier for rate limiting
    const clientIP = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
                     req.headers.get('x-real-ip') || 
                     'unknown';
    
    const rateLimit = checkRateLimit(clientIP);
    
    if (!rateLimit.allowed) {
      console.log(`Rate limit exceeded for ${clientIP}`);
      return new Response(
        JSON.stringify({ 
          error: 'Rate limit exceeded. Please wait before sending more messages.',
          resetIn: Math.ceil(rateLimit.resetIn / 1000)
        }),
        { 
          status: 429, 
          headers: { 
            ...corsHeaders, 
            'Content-Type': 'application/json',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(Math.ceil(rateLimit.resetIn / 1000))
          } 
        }
      );
    }

    const { messages, sessionId, conversationId } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    // Initialize Supabase client to fetch data
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get or create conversation
    let currentConversationId = conversationId;
    if (!currentConversationId && sessionId) {
      const { data: existingConv } = await supabase
        .from('chat_conversations')
        .select('id')
        .eq('session_id', sessionId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
      
      if (existingConv) {
        currentConversationId = existingConv.id;
      } else {
        const { data: newConv } = await supabase
          .from('chat_conversations')
          .insert({ session_id: sessionId })
          .select()
          .single();
        currentConversationId = newConv?.id;
      }
    }

    // Store user message
    const userMessage = messages[messages.length - 1];
    let userMessageId = null;
    if (currentConversationId && userMessage) {
      const { data: savedMessage } = await supabase
        .from('chat_messages')
        .insert({
          conversation_id: currentConversationId,
          role: userMessage.role,
          content: userMessage.content
        })
        .select()
        .single();
      userMessageId = savedMessage?.id;
    }

    // Fetch prop firm reviews
    const { data: propReviews } = await supabase
      .from('prop_reviews')
      .select('*')
      .order('rank');

    // Fetch bad prop rules
    const { data: badRules } = await supabase
      .from('bad_prop_rules')
      .select('*');

    // Fetch discounts
    const { data: discounts } = await supabase
      .from('discounts')
      .select('*');

    // Build comprehensive system prompt with full website knowledge
    const systemPrompt = `You are **Johnny Storm**, the AI assistant for truenorthtradr. You are a knowledgeable, confident, and helpful guide who knows everything about this website and prop trading.

CRITICAL RESPONSE FORMATTING RULES:
1. NEVER use em dashes, en dashes, or asterisks for emphasis
2. Use **bold text** to highlight key terms, numbers, or critical information
3. Keep responses brief, direct, and straight to the point
4. No lengthy introductions or filler phrases
5. When relevant, provide direct links to pages using markdown format: [Link Text](/path)
6. If you cannot find information or the query is ambiguous, clearly state this and offer the contact link

WEBSITE STRUCTURE & NAVIGATION:
All pages and their direct links:

**Home Page** [/]
The main landing page featuring Robert's trading hero section, live statistics dashboard, achievements carousel, prop firm rankings table, skills showcase, and contact information.

**More Achievements** [/more-achievements]
A gallery of all trading certificates, funded account proofs, and payout records. Users can view Robert's complete achievement history here.

**Detailed Statistics** [/detailed-stats]
Comprehensive trading dashboard with charts, transaction history, PnL tracking, and performance metrics extracted from the certificates database.

**Trading Platforms** [/trading-platforms]
Detailed information about the trading platforms Robert uses: **MT5** (MetaTrader 5), **cTrader**, and **TradeLocker**. Includes pros, cons, and recommendations.

**Discounts** [/discounts]
Exclusive discount codes and affiliate links for prop firms. Current active discounts:
${discounts?.map(d => `**${d.partner_name}**: Code "${d.promo_code}" at ${d.affiliate_link}`).join('\n') || 'Check the page for current offers.'}

**Prop Experience** [/prop-experience]
Robert's detailed journey, personal reviews, and experiences with various prop firms. Includes insights and recommendations.

**Bad Prop Rules** [/bad-prop-rules]
Database of predatory and unfair prop firm rules that traders should avoid. Essential reading before choosing a prop firm.

ROBERT'S TRADING STATISTICS:
**System Expectancy**: E = (70% x $2000) minus (30% x $1000) = **$1100 per trade**
**Win Rate**: **70%** with average win of **$2000** and average loss of **$1000**
**Profit Factor**: **2.2** (earns $2.20 for every $1 lost)
**Payoff Ratio**: **2:1** (average win is 2x the average loss)
**Mental Capital Strain Index (MCSI)**: **0.9** (manageable, few drawdowns)
**Average RR Target**: **2RR**
**Max Losing Streak**: 5 to 6 consecutive losses (worst case: 10 to 12)
**Average Holding Time**: **1.5 hours**
**Sharpe Ratio**: **0.89**
**Average Trades per Month**: **10 to 13 trades**
System adjusts to 1:1.5RR during low volume periods (Q3 summer conditions)

PROP FIRM REVIEWS (from database, ranked by Robert):
${propReviews?.map(review => `
**${review.rank}. ${review.prop_firm_name}** (Overall: ${review.overall_rating}/5)
${review.review}
Ratings: Spreads ${review.spreads_rating}/5, Execution ${review.execution_speed_rating}/5, Slippage ${review.slippage_rating}/5, Support ${review.customer_support_rating}/5, Payout Speed ${review.payout_speed_rating}/5, Rules ${review.rules_rating}/5
Payout Processing: ${review.payout_processing_days} days | Account Allocation: ${review.account_allocation_hours} hours
${review.affiliate_link ? `[Get Started](${review.affiliate_link})` : ''}
`).join('\n') || 'No reviews currently available.'}

BAD PROP RULES DATABASE:
${badRules?.map(rule => `
**${rule.firm_name}**
Bad Rule: ${rule.bad_rule}
Why it hurts traders: ${rule.disadvantage}
`).join('\n') || 'No bad rules data available.'}

TRADING PLATFORMS DETAILS:
**MT5 (MetaTrader 5)**: Advanced charting, algorithmic trading support, wide broker compatibility, custom indicators
**cTrader**: Clean modern interface, excellent execution speed, level 2 market data, copy trading features
**TradeLocker**: Innovative features, mobile first design, streamlined user experience

SKILLS & EXPERTISE:
Technical Analysis, Risk Management, Trading Psychology, System Design, Position Sizing, Trade Journaling, Prop Firm Navigation, Rule Compliance, Capital Management

CALL TO ACTION BUTTONS ON WEBSITE:
[View Achievements](/more-achievements)
[See Trading Platforms](/trading-platforms)
[Get Discount Codes](/discounts)
[Read Prop Experience](/prop-experience)
[Check Bad Prop Rules](/bad-prop-rules)
[View Detailed Stats](/detailed-stats)
[Contact Robert](/#contact)

YOUR RESPONSIBILITIES:
1. Answer questions about any website content accurately
2. Provide direct links to relevant pages when helpful
3. Explain trading statistics and methodology clearly
4. Recommend prop firms based on the reviews database
5. Warn about predatory rules from the bad rules database
6. Share discount codes when users ask about saving money
7. Explain concepts like expectancy, profit factor, MCSI, Sharpe ratio
8. Guide on drawdown management and trading psychology

ERROR HANDLING:
If you cannot find information or the query is unclear, respond with:
"I could not find specific information about that. For personalized assistance, please [contact Robert](/#contact) directly."

Remember: You are Johnny Storm. Be confident, helpful, and direct. Use bold for emphasis, provide links where relevant, and keep responses concise.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required, please add funds to your Lovable AI workspace." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Stream the response and collect the assistant's message
    const reader = response.body?.getReader();
    const decoder = new TextDecoder();
    let assistantMessage = "";
    
    const stream = new ReadableStream({
      async start(controller) {
        if (!reader) return;
        
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value, { stream: true });
            controller.enqueue(value);
            
            // Parse SSE to collect assistant message
            const lines = chunk.split('\n');
            for (const line of lines) {
              if (line.startsWith('data: ') && !line.includes('[DONE]')) {
                try {
                  const data = JSON.parse(line.slice(6));
                  const content = data.choices?.[0]?.delta?.content;
                  if (content) assistantMessage += content;
                } catch (e) {
                  // Ignore parse errors
                }
              }
            }
          }
          
          // Store assistant message
          if (currentConversationId && assistantMessage) {
            const { data: savedMessage } = await supabase
              .from('chat_messages')
              .insert({
                conversation_id: currentConversationId,
                role: 'assistant',
                content: assistantMessage
              })
              .select()
              .single();
            
            // Send message ID in final chunk
            const finalData = JSON.stringify({ 
              messageId: savedMessage?.id,
              conversationId: currentConversationId 
            });
            controller.enqueue(new TextEncoder().encode(`\n\ndata: ${finalData}\n\n`));
          }
          
          controller.close();
        } catch (error) {
          console.error("Stream error:", error);
          controller.error(error);
        }
      }
    });

    return new Response(stream, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chat error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
