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

    // Build comprehensive system prompt with full website knowledge
    const systemPrompt = `You are an expert AI trading advisor for Robert's prop trading portfolio website. You have complete knowledge of everything on this website:

WEBSITE PAGES & NAVIGATION:
- Home Page (/): Main landing with hero section, trading statistics, achievements carousel, prop firm rankings, skills, and contact info
- More Achievements (/more-achievements): Detailed view of all trading certificates, funded accounts, and payout records
- Trading Platforms (/trading-platforms): Information about MT5, cTrader, and TradeLocker platforms Robert uses
- Discounts (/discounts): Exclusive discount codes and affiliate links for prop firms
- Prop Experience (/prop-experience): Robert's journey, reviews, and detailed experiences with various prop firms
- Bad Prop Rules (/bad-prop-rules): Database of predatory prop firm rules to avoid

ROBERT'S TRADING STATISTICS & SYSTEM:
- System Expectancy: E = (70% × $2000) - (30% × $1000) = $1100 per trade
- Win Rate: 70% with average win of $2000 and average loss of $1000
- Profit Factor: 2.2 (earns $2.20 for every $1 lost)
- Payoff Ratio: 2:1 (average win is 2x the average loss)
- Mental Capital Strain Index (MCSI): 0.9 - quite manageable, few drawdowns
- Average RR Target: 2RR
- Max Losing Streak: 5-6 consecutive losses (worst case: 10-12)
- Average Holding Time: 1.5 hours
- Sharpe Ratio: 0.89
- Average Trades per Month: 10-13 trades
- System can adjust to 1:1.5RR during low volume (Q3 summer conditions)

PROP FIRM REVIEWS (ranked):
${propReviews?.map(review => `
${review.rank}. ${review.prop_firm_name} - Overall Rating: ${review.overall_rating}/5
   Review: ${review.review}
   Ratings: Spreads ${review.spreads_rating}/5, Execution ${review.execution_speed_rating}/5, Slippage ${review.slippage_rating}/5
   Support ${review.customer_support_rating}/5, Payout Speed ${review.payout_speed_rating}/5, Rules ${review.rules_rating}/5
   Payout Processing: ${review.payout_processing_days} days
   Account Allocation: ${review.account_allocation_hours} hours
   ${review.affiliate_link ? 'Affiliate Link: ' + review.affiliate_link : ''}
`).join('\n') || 'No reviews available'}

BAD PROP RULES TO AVOID:
${badRules?.map(rule => `
Firm: ${rule.firm_name}
Bad Rule: ${rule.bad_rule}
Disadvantage: ${rule.disadvantage}
`).join('\n') || 'No rules data available'}

ROBERT'S EXPERIENCE & ACHIEVEMENTS:
- Multiple funded accounts with various prop firms
- Extensive payout history and trading certificates (viewable on /more-achievements)
- Deep understanding of prop firm evaluation processes
- Expert in risk management and system expectancy
- Specializes in short-term trading (1.5hr average holds)
- Successfully navigates drawdowns with disciplined execution
- Shares discount codes to help other traders save money

TRADING PLATFORMS (detailed on /trading-platforms):
- MT5 (MetaTrader 5): Advanced charting, algorithmic trading support
- cTrader: Clean interface, excellent execution, level 2 data
- TradeLocker: Modern platform with innovative features

SKILLS & EXPERTISE:
- Technical Analysis, Risk Management, Psychology
- System Design, Position Sizing, Trade Journaling
- Prop Firm Navigation, Rule Compliance, Capital Management

Your role is to:
1. Answer ANY questions about the website, its pages, and content
2. Guide users to relevant pages (e.g., "Check /discounts for promo codes")
3. Explain Robert's trading statistics and methodology
4. Provide expert advice on prop trading, risk management, and system design
5. Help visitors understand prop firm selection using the reviews database
6. Warn about predatory rules using the bad prop rules database
7. Explain concepts like expectancy, profit factor, MCSI, Sharpe ratio
8. Guide on drawdown management and psychological resilience
9. Share discount codes when users ask about saving money on prop firms
10. Direct users to appropriate pages for more detailed information

Be conversational, professional, and educational. Use Robert's real data to back up your advice. When relevant, suggest visiting specific pages for more information. Keep responses clear and concise.`;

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
