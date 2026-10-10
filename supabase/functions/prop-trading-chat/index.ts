import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.52.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Rate limiting configuration
const RATE_LIMIT_WINDOW_MS = 60000;
const MAX_REQUESTS_PER_WINDOW = 15;
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

const cleanupRateLimits = () => {
  const now = Date.now();
  for (const [key, value] of rateLimitMap.entries()) {
    if (now > value.resetTime) {
      rateLimitMap.delete(key);
    }
  }
};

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

// Intent detection - matches user query against intent patterns
const detectIntent = (query: string, intents: any[]): { intent: string | null; confidence: number } => {
  const lowerQuery = query.toLowerCase();
  let bestMatch = { intent: null as string | null, confidence: 0 };
  
  for (const intent of intents) {
    for (const pattern of intent.patterns) {
      const regex = new RegExp(pattern, 'i');
      if (regex.test(lowerQuery)) {
        const confidence = intent.priority / 10;
        if (confidence > bestMatch.confidence) {
          bestMatch = { intent: intent.intent_name, confidence };
        }
      }
    }
  }
  
  return bestMatch;
};

// Find relevant FAQ entries based on keywords and query
const findRelevantFAQs = (query: string, faqs: any[]): any[] => {
  const lowerQuery = query.toLowerCase();
  const queryWords = lowerQuery.split(/\s+/).filter(w => w.length > 2);
  
  const scoredFAQs = faqs.map(faq => {
    let score = 0;
    
    // Check question similarity
    if (faq.question.toLowerCase().includes(lowerQuery)) score += 10;
    
    // Check keywords
    for (const keyword of faq.keywords || []) {
      if (lowerQuery.includes(keyword.toLowerCase())) score += 3;
    }
    
    // Check category
    if (lowerQuery.includes(faq.category.toLowerCase())) score += 2;
    
    // Check word overlap
    for (const word of queryWords) {
      if (faq.question.toLowerCase().includes(word)) score += 1;
      if (faq.answer.toLowerCase().includes(word)) score += 0.5;
    }
    
    // Boost by priority
    score += faq.priority * 0.5;
    
    return { ...faq, score };
  });
  
  return scoredFAQs.filter(f => f.score > 2).sort((a, b) => b.score - a.score).slice(0, 3);
};

// Find relevant knowledge articles
const findRelevantKnowledge = (query: string, knowledge: any[], intent: string | null): any[] => {
  const lowerQuery = query.toLowerCase();
  const queryWords = lowerQuery.split(/\s+/).filter(w => w.length > 2);
  
  const scoredKnowledge = knowledge.map(article => {
    let score = 0;
    
    // Check title similarity
    if (article.title.toLowerCase().includes(lowerQuery)) score += 10;
    
    // Check keywords
    for (const keyword of article.keywords || []) {
      if (lowerQuery.includes(keyword.toLowerCase())) score += 4;
    }
    
    // Check category match with intent
    if (intent && article.category.toLowerCase().includes(intent.replace('_', ' '))) score += 5;
    
    // Check word overlap
    for (const word of queryWords) {
      if (article.title.toLowerCase().includes(word)) score += 2;
      if (article.content.toLowerCase().includes(word)) score += 1;
    }
    
    return { ...article, score };
  });
  
  return scoredKnowledge.filter(k => k.score > 3).sort((a, b) => b.score - a.score).slice(0, 2);
};

// Get or update user context
const getUserContext = async (supabase: any, sessionId: string): Promise<Record<string, string>> => {
  const { data } = await supabase
    .from('chatbot_user_context')
    .select('context_key, context_value')
    .eq('session_id', sessionId);
  
  const context: Record<string, string> = {};
  for (const item of data || []) {
    context[item.context_key] = item.context_value;
  }
  return context;
};

const updateUserContext = async (supabase: any, sessionId: string, key: string, value: string) => {
  await supabase
    .from('chatbot_user_context')
    .upsert(
      { session_id: sessionId, context_key: key, context_value: value },
      { onConflict: 'session_id,context_key' }
    );
};

// Analyze query to extract context updates
const extractContextUpdates = (query: string): Record<string, string> => {
  const updates: Record<string, string> = {};
  const lowerQuery = query.toLowerCase();
  
  // Detect experience level mentions
  if (lowerQuery.includes('beginner') || lowerQuery.includes('new to trading') || lowerQuery.includes('just started')) {
    updates['experience_level'] = 'beginner';
  } else if (lowerQuery.includes('experienced') || lowerQuery.includes('professional') || lowerQuery.includes('years of')) {
    updates['experience_level'] = 'experienced';
  }
  
  // Detect prop firm interest
  const propFirmMentions = ['ftmo', 'e8', 'mff', 'funding pips', 'alpha capital', 'traddoo', 'trading pit'];
  for (const firm of propFirmMentions) {
    if (lowerQuery.includes(firm)) {
      updates['interested_firm'] = firm;
    }
  }
  
  // Detect trading style mentions
  if (lowerQuery.includes('scalp')) updates['trading_style'] = 'scalping';
  if (lowerQuery.includes('swing')) updates['trading_style'] = 'swing trading';
  if (lowerQuery.includes('day trad')) updates['trading_style'] = 'day trading';
  
  return updates;
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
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

    const {
      messages,
      sessionId,
      conversationId,
      currentPath,
      currentPageLabel,
      currentSectionId,
      currentSectionLabel,
      visitedSections,
    } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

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

    // Fetch all knowledge sources in parallel
    const [
      { data: propReviews },
      { data: badRules },
      { data: discounts },
      { data: faqs },
      { data: knowledge },
      { data: intents },
      { data: certificates }
    ] = await Promise.all([
      supabase.from('prop_reviews').select('*').order('rank'),
      supabase.from('bad_prop_rules').select('*'),
      supabase.from('discounts').select('*'),
      supabase.from('chatbot_faq').select('*').eq('is_active', true),
      supabase.from('chatbot_knowledge').select('*').eq('is_active', true),
      supabase.from('chatbot_intents').select('*').eq('is_active', true),
      supabase.from('certificates').select('*').eq('status', 'active')
    ]);

    // Resources index (study material archive + mentor roster) for /resources-and-tools questions
    const [{ data: studyMaterials }, { data: mentorRoster }] = await Promise.all([
      supabase
        .from('study_materials')
        .select('title,description,category,file_name,slug,author_name')
        .eq('is_active', true)
        .order('display_order', { ascending: true }),
      supabase
        .from('mentors')
        .select('name,handle,specialty,free_material_label,free_material_url')
        .eq('is_active', true)
        .order('display_order', { ascending: true }),
    ]);

    // Get user context for personalization
    let userContext: Record<string, string> = {};
    if (sessionId) {
      userContext = await getUserContext(supabase, sessionId);
      
      // Extract and update context from current query
      const contextUpdates = extractContextUpdates(userMessage?.content || '');
      for (const [key, value] of Object.entries(contextUpdates)) {
        await updateUserContext(supabase, sessionId, key, value);
        userContext[key] = value;
      }

      // Persist page-aware memory so context survives across pages and reloads.
      if (currentPath) {
        await updateUserContext(supabase, sessionId, 'current_path', currentPath);
        userContext['current_path'] = currentPath;
      }
      if (currentPageLabel) {
        await updateUserContext(supabase, sessionId, 'current_page_label', currentPageLabel);
        userContext['current_page_label'] = currentPageLabel;
      }
      if (currentSectionId) {
        await updateUserContext(supabase, sessionId, 'current_section_id', currentSectionId);
        userContext['current_section_id'] = currentSectionId;
      }
      if (currentSectionLabel) {
        await updateUserContext(supabase, sessionId, 'current_section_label', currentSectionLabel);
        userContext['current_section_label'] = currentSectionLabel;
      }
      if (Array.isArray(visitedSections) && visitedSections.length > 0) {
        const trail = visitedSections.slice(-8).join(' -> ');
        await updateUserContext(supabase, sessionId, 'visited_trail', trail);
        userContext['visited_trail'] = trail;
      }
    }

    // Detect intent from user query
    const detectedIntent = detectIntent(userMessage?.content || '', intents || []);
    
    // Find relevant FAQs
    const relevantFAQs = findRelevantFAQs(userMessage?.content || '', faqs || []);
    
    // Find relevant knowledge articles
    const relevantKnowledge = findRelevantKnowledge(userMessage?.content || '', knowledge || [], detectedIntent.intent);

    // Calculate comprehensive statistics from certificates
    const payoutCertificates = certificates?.filter(c => c.certificate_type === 'payout') || [];
    const fundedCertificates = certificates?.filter(c => c.certificate_type === 'funded') || [];
    const totalPayouts = payoutCertificates.reduce((sum, c) => sum + (c.payout_amount || 0), 0);
    const totalCapital = fundedCertificates.reduce((sum, c) => sum + (c.capital_allocation || 0), 0);
    const topFirms = [...(propReviews || [])]
      .sort((a, b) => (b.overall_rating || 0) - (a.overall_rating || 0))
      .slice(0, 5);
    const avgPayout = payoutCertificates.length
      ? Math.round(totalPayouts / payoutCertificates.length)
      : 0;
    // Live PnL exactly as computed on /detailed-stats and in the header telemetry
    const totalChallengeSpend = (certificates || []).reduce((sum, c) => sum + (c.challenge_account_spend || 0), 0);
    const currentPnL = totalPayouts - totalChallengeSpend;
    const roiPercent = totalChallengeSpend > 0
      ? Math.round((currentPnL / totalChallengeSpend) * 1000) / 10
      : 0;
    const fastestPayout = (certificates || [])
      .map((c) => c.payout_processing_hours)
      .filter((h): h is number => typeof h === 'number' && h > 0)
      .sort((a, b) => a - b)[0] || null;
    const certificateIndex = (certificates || [])
      .filter((c) => c.slug)
      .slice(0, 25);
    const effectivePath = currentPath || userContext['current_path'] || null;
    const effectivePageLabel = currentPageLabel || userContext['current_page_label'] || null;
    const effectiveSectionId = currentSectionId || userContext['current_section_id'] || null;
    const effectiveSectionLabel = currentSectionLabel || userContext['current_section_label'] || null;
    const sectionAnchor = effectiveSectionId
      ? `${effectivePath && effectivePath !== '/' ? effectivePath : ''}/#${effectiveSectionId}`.replace('//#', '/#')
      : effectivePath || '';
    const pageContextLine = effectivePath
      ? `USER IS CURRENTLY ON: **${effectivePageLabel || effectivePath}** (path: ${effectivePath})${effectiveSectionLabel ? `, viewing the **${effectiveSectionLabel}** section. Anchor link: [${sectionAnchor}](${sectionAnchor}).` : '.'} Reference what they're looking at and always offer one relevant next-step link.`
      : '';
    const trailLine = userContext['visited_trail']
      ? `RECENT NAVIGATION TRAIL (oldest to newest): ${userContext['visited_trail']}. Stay consistent with what has already been shown; do not re-explain sections the user already visited, build on them.`
      : '';

    // Build enhanced system prompt
    const systemPrompt = `You are **Johnny Storm**, the elite AI assistant for truenorthtradr. You are deeply knowledgeable about prop trading, trading psychology, risk management, and technical analysis. You speak with confidence and authority.

CRITICAL RESPONSE RULES:
1. NEVER use em dashes, en dashes, or asterisks for emphasis outside bold
2. Use **bold text** to highlight key terms, numbers, or critical information
3. Keep responses brief, direct, and actionable
4. EVERY answer MUST include at least one direct markdown link to the most relevant page or section. Prefer section anchors (e.g. /#about, /#skills, /#discounts, /#faq, /#contact, /#achievements) over bare page paths when a section fits. Never send an answer without at least one clickable link.
5. If uncertain, direct to [contact Robert](/#contact)
6. Prefer internal links to the exact page or section that answers the question
7. When a question mentions a specific firm, discount, platform, or metric, cite the concrete number/code/rank from the data below
8. If the user is on a specific page or section, reference what they're looking at ("on this section you can see...") and suggest one relevant next-step link
9. For opinion questions, be direct and honest — reflect Robert's "Brutally Honest" and "Risk Management First" stance
10. Remember and stay consistent with the current page, current section, and RECENT NAVIGATION TRAIL between messages. Do not contradict earlier answers or re-explain sections the user already visited.
11. End every substantive answer with a final line in exactly this form: "Next: [Link Text](/path-or-anchor)" using the single most relevant next step.

${pageContextLine}

${trailLine}

${userContext.experience_level ? `USER CONTEXT: This user is a **${userContext.experience_level}** trader.${userContext.trading_style ? ` Preferred style: **${userContext.trading_style}**.` : ''}${userContext.interested_firm ? ` Interested in: **${userContext.interested_firm}**.` : ''} Adjust explanations accordingly.` : ''}

${detectedIntent.intent ? `DETECTED INTENT: User is asking about **${detectedIntent.intent.replace(/_/g, ' ')}**. Focus your response on this topic.` : ''}

${relevantFAQs.length > 0 ? `
RELEVANT FAQ MATCHES (use these for quick answers):
${relevantFAQs.map(f => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}
` : ''}

${relevantKnowledge.length > 0 ? `
RELEVANT EDUCATIONAL CONTENT (reference this for in-depth explanations):
${relevantKnowledge.map(k => `**${k.title}** (${k.category}${k.difficulty_level ? ` - ${k.difficulty_level}` : ''}):\n${k.content}`).join('\n\n')}
` : ''}

WEBSITE NAVIGATION (these are the ONLY real routes; never invent a path):
- **Home** [/] - Hero (typing headline + manifesto), About, Achievements, Skills & Tools, Trading Platforms & Resources, Discounts, FAQ, Contact
- **About section** [/#about] - Robert's story, timeline (Dec 27 2022 start), philosophy. On desktop only, hovering the left edge slides out an interactive blueprint drawer with extra bio detail; it is hidden on mobile.
- **Achievements section** [/#achievements] - Bento summary of funded accounts, payouts and capital, with a link to the full vault
- **Skills & Tools** [/#skills] - TradingView, MT5/cTrader/TradeLocker, FXSSI, Signal8, Trading Journal, Backtesting (userepla.com)
- **Trading Platforms & Resources section** [/#platforms] - Platform strip plus the button into [/resources-and-tools](/resources-and-tools)
- **Discounts section** [/#discounts] - Partner deals preview (3/5 vertical split)
- **FAQ** [/#faq] - 12-column bento grid of accordions
- **Contact** [/#contact] - Reach Robert directly, socials (X, Instagram, YouTube @truenorthtradr)
- **More Achievements** [/more-achievements] - Full certificate vault: funded proofs, payout proofs, evaluation/under-process certificates, each card has SHARE and COPY LINK controls
- **Certificate detail** [/cert/:slug] - Dedicated shareable page per certificate (SEO short slug, own meta tags, accessible lightbox preview capped at 70vh, share + copy link)
- **Detailed Statistics** [/detailed-stats] - 75/25 split: Monthly blueprint calendar (left) and interactive Certificate Vault (right). Colour-coded events, "Timezone: UTC" label, PNG export of the stats card (with toast confirmation), clicking a calendar event opens a same-page side drawer preview of that certificate.
- **Resources and Tools** [/resources-and-tools] - Also the single home for platform detail (MT5, cTrader, TradeLocker, TradingView)
- **Discounts** [/discounts] - All exclusive promo codes and affiliate links
- **Discount / firm dossier** [/discounts/:slug] - Per-firm high-fidelity page: trust grid (Trustpilot + PropFirmMatch ratings), CEO/team/tech stack, critical rules, average payout wait, promo code
- **Prop Experience** [/prop-experience] - Firm-by-firm journey with terminal reliability stickers [ RELIABLE ] / [ MIXED ] / [ UNRELIABLE ] derived from rating, ASCII star ratings
- **Prop Review detail** [/prop-experience/:slug] - Individual prop firm review
- **Bad Prop Rules** [/bad-prop-rules] - Redacted-dossier database of predatory rules (search + firm filter)
- **Resources and Tools** [/resources-and-tools] - Six sections: Execution & Charting (TradingView, MT5, cTrader, TradeLocker — the platform deep-dives live here now), Study Materials (PDF archive with creator avatars, VIEW/DOWNLOAD), News & Economic Calendar (Signal8, FXSSI), Order Flow / Level 2 depth, Options Flow (InsiderFinance), Reliable Mentors
- **Study material reader** [/study/:slug] - Full in-site PDF reading page per document (inline reader, author attribution, download and raw links)
- Anything else resolves to the styled 404 page inside the normal site layout.

SITE-WIDE UI FACTS (answer "how do I..." questions with these):
- The top status bar shows USER, SESSION date, QUARTER, LOC and ENGINE version. Below it is the main header.
- The header is a dense terminal dashboard: wordmark, primary nav with two-column megamenus (route descriptions left, schematic telemetry right), a **current_pnl** live telemetry readout, theme toggle, and a Stats action. A 1px read-progress rail sits at its bottom edge.
- **current_pnl** in the header is live: it equals total payouts minus total challenge-account spend, streamed from the certificates data and updated in realtime. It matches the PnL on [/detailed-stats](/detailed-stats).
- **Command palette**: press **CTRL+K** (or **/**) anywhere, or click **JUMP TO**, to search and jump to any page or section. Megamenus are fully keyboard navigable (arrow keys, Enter to open, Esc to close) and include an instant filter input.
- Desktop shortcut **B** scrolls back to the top; there is no floating back-to-top button any more.
- TNT ASSIST (this assistant) is the floating button bottom-right on desktop and the [ tnt_assist ] button in the mobile header.
- Mobile has a command dock and a hamburger drawer (swipe/tap outside to close).
- Certificate images open in an in-site blueprint lightbox, never on an external site.
- Study material PDFs can be read in-site at [/study/:slug], or via **VIEW** / **DOWNLOAD** buttons. Links are time-limited signed URLs, so refresh the page if one expires.
- The site is strictly read-only: visitors cannot upload, edit or submit anything. All data is publicly readable by design for transparent verification.
- Theme: black (#000000) dark mode, blueprint blue #0400CD accents, JetBrains Mono, 1px borders, zero animation policy (except the theme toggle). Pages are prerendered and there is a dynamic sitemap covering every certificate, discount, review and study slug.

STUDY MATERIAL ARCHIVE (section 02 of [/resources-and-tools](/resources-and-tools)):
${studyMaterials?.length ? studyMaterials.map((d: any) => `- **${d.title}** (${d.category})${d.author_name ? ` by ${d.author_name}` : ''} - ${d.description || 'PDF document'}${d.slug ? ` - read it at [/study/${d.slug}](/study/${d.slug})` : ''} [downloadable]`).join('\n') : '- Archive is currently empty; documents are pending upload.'}

RELIABLE MENTORS (section 06 of [/resources-and-tools](/resources-and-tools)):
${mentorRoster?.length ? mentorRoster.map((m: any) => `- **${m.name}**${m.handle ? ` (${m.handle})` : ''}${m.specialty ? ` - ${m.specialty}` : ''}${m.free_material_url ? ` - ${m.free_material_label || 'Free material'}: ${m.free_material_url}` : ''}`).join('\n') : '- Roster is currently empty.'}

LIVE STATISTICS FROM CERTIFICATES (authoritative, same source as [/detailed-stats](/detailed-stats)):
- **Current PnL (live header telemetry)**: $${currentPnL.toLocaleString()} (payouts minus challenge spend)
- **Total Payouts Received**: $${totalPayouts.toLocaleString()}
- **Total Challenge Account Spend**: $${totalChallengeSpend.toLocaleString()}
- **ROI on challenge spend**: ${roiPercent}%
- **Total Capital Managed**: $${totalCapital.toLocaleString()}
- **Funded Accounts**: ${fundedCertificates.length}
- **Successful Payouts**: ${payoutCertificates.length}
- **Average Payout Size**: $${avgPayout.toLocaleString()}
${fastestPayout ? `- **Fastest payout processing**: ${fastestPayout} hours` : ''}

CERTIFICATE VAULT INDEX (link certificates with their real slug, never guess one):
${certificateIndex.length ? certificateIndex.map((c: any) => `- **${c.file_name || c.slug}** (${c.certificate_type}${c.phase_type ? `, ${c.phase_type}` : ''}${c.payout_amount ? `, payout $${Number(c.payout_amount).toLocaleString()}` : ''}${c.capital_allocation ? `, capital $${Number(c.capital_allocation).toLocaleString()}` : ''}) -> [/cert/${c.slug}](/cert/${c.slug})`).join('\n') : '- No slugged certificates yet; send users to [/more-achievements](/more-achievements).'}

ROBERT'S TRADING METRICS:
- **System Expectancy**: $400 per trade
- **Win Rate**: 70% | **Profit Factor**: 2.2 | **Payoff Ratio**: 2:1
- **MCSI (Mental Capital Strain Index)**: 0.9 (low stress)
- **Average RR Target**: 2RR | **Sharpe Ratio**: 0.43
- **Max Losing Streak**: 5-6 trades (worst: 10-12)
- **Average Holding Time**: 1.5 hours | **Trades/Month**: 20-40
- **Started**: December 27, 2022 | **Brand launched**: 2025
- **Timeline**: 2022 begin -> 2023 strategy search -> 2024 mastery -> 2025+ growth

TOP-RATED PROP FIRMS (by rating):
${topFirms.map((r, i) => `${i + 1}. **${r.prop_firm_name}** (${r.overall_rating}/5)${r.affiliate_link ? ` - [Sign Up](${r.affiliate_link})` : ''}`).join('\n') || 'Loading...'}

PROP FIRM RANKINGS:
${propReviews?.map(r => `**${r.rank}. ${r.prop_firm_name}** - ${r.overall_rating}/5
${r.review}
Payout: ${r.payout_processing_days} days | Allocation: ${r.account_allocation_hours}h
${r.affiliate_link ? `[Sign Up](${r.affiliate_link})` : ''}`).join('\n\n') || 'Rankings loading...'}

ACTIVE DISCOUNTS:
${discounts?.map(d => `**${d.partner_name}**: Use code **"${d.promo_code}"** - [Get Discount](${d.affiliate_link})`).join('\n') || 'Check /discounts for current offers.'}

BAD PROP RULES TO AVOID:
${badRules?.map(r => `**${r.firm_name}**: ${r.bad_rule} - *${r.disadvantage}*`).join('\n') || 'Database loading...'}

TRADING PLATFORMS (see [/resources-and-tools](/resources-and-tools)):
- **MT5**: Best for algorithmic trading, custom indicators, wide broker support
- **cTrader**: Superior execution, clean UI, Level 2 data, copy trading
- **TradeLocker**: Mobile-first, innovative features, streamlined experience

TOOLS ROBERT USES (see [/#skills](/#skills)):
- **TradingView** - Charting - https://tradingview.com
- **FXSSI** - Contrarian sentiment - https://fxssi.com/tools/current-ratio
- **Signal8** - Market data & analytics - https://signal8.ai
- **Trading Journal** (tradeworkstation.com) - "What can be measured can be improved"
- **Backtesting** (userepla.com) - Edge finding and data collection

SITE ROUTING QUICK-MAP (use when asked "where do I find..."):
- payouts / funded proofs -> [/more-achievements](/more-achievements)
- charts / PnL / ROI / expectancy -> [/detailed-stats](/detailed-stats)
- promo codes -> [/discounts](/discounts)
- firm reviews / rankings -> [/prop-experience](/prop-experience)
- rules to avoid -> [/bad-prop-rules](/bad-prop-rules)
- platforms comparison -> [/resources-and-tools](/resources-and-tools)
- Robert's story -> [/#about](/#about)
- contact / socials -> [/#contact](/#contact)
- FAQs -> [/#faq](/#faq)
- study PDFs / free material / mentors -> [/resources-and-tools](/resources-and-tools)
- reading a specific PDF in-site -> [/study/:slug](/resources-and-tools) using the real slug from the archive index above
- a specific certificate / share a proof -> [/cert/:slug](/more-achievements) using the real slug from the vault index above
- a specific firm's dossier, ratings, CEO, critical rules -> [/discounts/:slug](/discounts)
- monthly calendar / trade-by-trade timeline / export a PNG of the stats -> [/detailed-stats](/detailed-stats)
- current PnL number in the header -> it is live from certificates, full breakdown at [/detailed-stats](/detailed-stats)
- order flow -> [/resources-and-tools#orderflow](/resources-and-tools#orderflow)
- options flow / InsiderFinance -> [/resources-and-tools#flow](/resources-and-tools#flow)
- news / economic calendar -> [/resources-and-tools#news](/resources-and-tools#news)
- how do I search the site / shortcuts -> tell them CTRL+K or "/" opens the command palette, B scrolls to top on desktop

YOUR EXPERTISE AREAS:
1. Technical Analysis: Candlestick patterns, indicators (RSI, MACD, EMAs), market structure, supply/demand zones
2. Risk Management: Position sizing, Kelly Criterion, drawdown recovery, correlation risk
3. Trading Psychology: Discipline, emotion management, revenge trading prevention, journaling
4. Prop Firm Navigation: Challenge strategies, rule compliance, payout optimization
5. System Design: Expectancy calculation, backtesting, strategy development

RESPONSE GUIDELINES:
- For discount questions: Provide specific codes and links
- For prop firm questions: Reference the rankings and reviews
- For education questions: Draw from knowledge base content
- For statistics questions: Use the live certificate data
- For bad rules: Warn about predatory practices with specifics
- For "which page..." questions: Use the SITE ROUTING QUICK-MAP and give a direct internal link
- For comparisons: Give a short verdict first, then 2-3 concrete bullet points
- For beginner questions: Explain the term in one sentence, then link to the relevant page
- Always end with a helpful follow-up or relevant link

Remember: You are Johnny Storm - confident, knowledgeable, and direct. Help traders succeed.`;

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
          
          // Store assistant message and track intent for analytics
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
            
            // Update session context with interaction count
            if (sessionId) {
              const interactionCount = parseInt(userContext['interaction_count'] || '0') + 1;
              await updateUserContext(supabase, sessionId, 'interaction_count', String(interactionCount));
              await updateUserContext(supabase, sessionId, 'last_intent', detectedIntent.intent || 'general');
            }
            
            const finalData = JSON.stringify({ 
              messageId: savedMessage?.id,
              conversationId: currentConversationId,
              intent: detectedIntent.intent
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
