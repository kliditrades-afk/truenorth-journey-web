-- Create FAQ database for common questions and pre-built answers
CREATE TABLE public.chatbot_faq (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  keywords TEXT[] NOT NULL DEFAULT '{}',
  priority INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create knowledge articles table for in-depth educational content
CREATE TABLE public.chatbot_knowledge (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  category TEXT NOT NULL,
  subcategory TEXT,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  keywords TEXT[] NOT NULL DEFAULT '{}',
  difficulty_level TEXT CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create user context memory for session personalization
CREATE TABLE public.chatbot_user_context (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  context_key TEXT NOT NULL,
  context_value TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(session_id, context_key)
);

-- Create intent patterns table for smart routing
CREATE TABLE public.chatbot_intents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  intent_name TEXT NOT NULL UNIQUE,
  description TEXT,
  patterns TEXT[] NOT NULL DEFAULT '{}',
  response_template TEXT,
  priority INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.chatbot_faq ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_knowledge ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_user_context ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_intents ENABLE ROW LEVEL SECURITY;

-- Allow public read access to FAQ and knowledge (educational content)
CREATE POLICY "FAQ is publicly readable"
ON public.chatbot_faq FOR SELECT
USING (is_active = true);

CREATE POLICY "Knowledge articles are publicly readable"
ON public.chatbot_knowledge FOR SELECT
USING (is_active = true);

CREATE POLICY "Intents are publicly readable"
ON public.chatbot_intents FOR SELECT
USING (is_active = true);

-- Allow edge functions (service role) to manage user context
CREATE POLICY "Service role can manage user context"
ON public.chatbot_user_context FOR ALL
USING (true);

-- Insert comprehensive FAQ entries
INSERT INTO public.chatbot_faq (category, question, answer, keywords, priority) VALUES
-- Discount FAQs
('discounts', 'How can I get a discount on prop firm challenges?', 'Visit our [Discounts page](/discounts) for exclusive promo codes. We partner with top prop firms to provide our community with the best deals.', ARRAY['discount', 'promo', 'code', 'coupon', 'save', 'deal'], 100),
('discounts', 'What prop firm discounts are available?', 'Check our [Discounts page](/discounts) for current offers. Codes are regularly updated and verified.', ARRAY['discount', 'available', 'offer', 'prop firm'], 90),

-- Statistics FAQs
('statistics', 'What is Robert''s win rate?', 'Robert maintains a **70% win rate** with an average win of $2000 and average loss of $1000, resulting in a **2:1 payoff ratio**.', ARRAY['win rate', 'winning', 'percentage', 'statistics'], 95),
('statistics', 'What is system expectancy?', 'System expectancy measures expected profit per trade. Robert''s formula: E = (70% × $2000) - (30% × $1000) = **$1100 per trade**. This means on average, each trade contributes $1100 to the account.', ARRAY['expectancy', 'expected value', 'profit per trade'], 90),
('statistics', 'What is profit factor?', 'Profit factor is total gross profit divided by total gross loss. Robert''s profit factor is **2.2**, meaning he earns $2.20 for every $1 lost. Anything above 1.5 is considered good; above 2 is excellent.', ARRAY['profit factor', 'gross profit', 'ratio'], 85),
('statistics', 'What is MCSI?', 'Mental Capital Strain Index (MCSI) measures psychological pressure from drawdowns. Robert''s MCSI is **0.9**, calculated as (1-WinRate) × MaxConsecLosses × RiskPerTrade ÷ AverageRR. Lower is better; under 2 is manageable.', ARRAY['mcsi', 'mental capital', 'psychological', 'drawdown', 'strain'], 80),

-- Prop firm recommendation FAQs
('prop_firms', 'Which prop firm should I choose?', 'Check our [Prop Experience page](/prop-experience) for detailed reviews. Key factors: payout speed, trading conditions, rule fairness, and customer support. Avoid firms with predatory rules listed on our [Bad Prop Rules page](/bad-prop-rules).', ARRAY['which prop firm', 'best prop firm', 'recommend', 'choose'], 100),
('prop_firms', 'What are bad prop firm rules to avoid?', 'Visit our [Bad Prop Rules page](/bad-prop-rules) for a database of predatory rules. Common traps include: conflicting margin rules with leverage, hidden consistency rules, and unrealistic profit targets with tight drawdown limits.', ARRAY['bad rules', 'avoid', 'predatory', 'unfair', 'scam'], 95),

-- Trading education FAQs
('education', 'How do I calculate position size?', 'Position Size = (Account Risk × Account Balance) ÷ (Stop Loss in pips × Pip Value). Example: 1% risk on $10,000 account with 50 pip stop = ($100) ÷ (50 × $10) = 0.2 lots. Always risk a fixed percentage, typically 1-2%.', ARRAY['position size', 'lot size', 'risk', 'calculate'], 90),
('education', 'What is risk-to-reward ratio?', 'Risk-to-reward (RR) compares potential profit to potential loss. Robert targets **2:1 RR**, meaning for every $1 risked, potential profit is $2. Higher RR allows profitability even with lower win rates.', ARRAY['risk reward', 'rr', 'ratio', 'target'], 85),
('education', 'How many trades should I take per month?', 'Robert takes **10-13 trades per month**. Quality over quantity is key. Overtrading often leads to poor decisions and unnecessary losses. Wait for A+ setups that match your criteria.', ARRAY['trades per month', 'frequency', 'how many', 'overtrading'], 80),

-- Platform FAQs
('platforms', 'What trading platforms does Robert use?', 'Robert uses **MT5**, **cTrader**, and **TradeLocker**. Each has unique strengths. Visit our [Trading Platforms page](/trading-platforms) for detailed comparisons and recommendations.', ARRAY['platform', 'mt5', 'ctrader', 'tradelocker', 'metatrader'], 90),

-- Contact FAQs
('contact', 'How can I contact Robert?', 'Visit the [Contact section](/#contact) on the homepage. You can reach out for questions about trading, prop firms, or collaboration opportunities.', ARRAY['contact', 'reach', 'email', 'message', 'help'], 85);

-- Insert comprehensive knowledge articles
INSERT INTO public.chatbot_knowledge (category, subcategory, title, content, keywords, difficulty_level) VALUES
-- Technical Analysis
('technical_analysis', 'candlesticks', 'Candlestick Patterns Guide', 'Candlesticks display price action for a time period. Key patterns:

**Bullish Patterns:**
- **Hammer**: Small body at top, long lower wick. Signals reversal after downtrend.
- **Engulfing**: Large bullish candle completely covers previous bearish candle.
- **Morning Star**: Three-candle pattern signaling trend reversal.

**Bearish Patterns:**
- **Shooting Star**: Small body at bottom, long upper wick. Signals reversal after uptrend.
- **Bearish Engulfing**: Large bearish candle covers previous bullish candle.
- **Evening Star**: Three-candle pattern signaling downward reversal.

**Neutral Patterns:**
- **Doji**: Open and close nearly equal. Signals indecision.
- **Spinning Top**: Small body with equal wicks. Market uncertainty.', ARRAY['candlestick', 'pattern', 'hammer', 'engulfing', 'doji', 'shooting star'], 'beginner'),

('technical_analysis', 'indicators', 'Essential Trading Indicators', 'Key indicators for technical analysis:

**RSI (Relative Strength Index)**
Measures momentum on 0-100 scale. Above 70 = overbought, below 30 = oversold. Robert uses RSI divergence for trend reversals.

**MACD (Moving Average Convergence Divergence)**
Shows relationship between two moving averages. Signal line crossovers indicate momentum shifts. Histogram shows strength.

**Moving Averages**
- SMA: Simple average of prices
- EMA: Weighted toward recent prices
Common periods: 20, 50, 200. Price above MA = bullish bias.

**Bollinger Bands**
Middle band is 20 SMA. Upper/lower bands are 2 standard deviations. Price at bands suggests potential reversal.

**Volume**
Confirms price moves. High volume breakouts are more reliable than low volume moves.', ARRAY['rsi', 'macd', 'moving average', 'bollinger', 'indicator', 'volume'], 'intermediate'),

('technical_analysis', 'market_structure', 'Market Structure Analysis', 'Understanding market structure is fundamental to trading:

**Higher Highs & Higher Lows (Uptrend)**
Each swing high exceeds the previous. Each low is higher than the last. Trade with the trend; buy pullbacks.

**Lower Highs & Lower Lows (Downtrend)**
Each swing high is lower. Each low is lower. Sell rallies; avoid buying.

**Break of Structure (BOS)**
When price breaks a significant high/low, structure shifts. This signals potential trend change.

**Change of Character (ChoCH)**
First sign of trend reversal. In an uptrend, a lower low followed by failure to make higher high.

**Order Blocks**
Last significant candle before a strong move. These areas often see price return for liquidity.

**Fair Value Gaps**
Imbalances where price moved too fast. Price often returns to fill these gaps.', ARRAY['market structure', 'trend', 'higher high', 'lower low', 'break of structure', 'order block'], 'intermediate'),

('technical_analysis', 'supply_demand', 'Supply and Demand Zones', 'Supply and demand zones are areas where price is likely to react:

**Demand Zones (Buy Areas)**
Areas where buying pressure exceeded selling, causing price to rally. Look for strong bullish moves originating from a zone.

**Supply Zones (Sell Areas)**
Areas where selling pressure exceeded buying, causing price to drop. Strong bearish moves indicate supply.

**Zone Identification:**
1. Find explosive moves (strong momentum)
2. Mark the base/origin of the move
3. Wait for price to return to the zone
4. Look for confirmation before entry

**Zone Strength Factors:**
- Freshness: First touch is strongest
- Speed of departure: Faster = stronger
- Time spent: Less time = stronger imbalance

**Trading the Zones:**
Enter when price returns to zone with confirmation. Stop loss beyond the zone. Target previous swing or opposing zone.', ARRAY['supply', 'demand', 'zone', 'imbalance', 'liquidity'], 'advanced'),

-- Risk Management
('risk_management', 'position_sizing', 'Position Sizing Mastery', 'Position sizing determines how much to risk per trade:

**Fixed Percentage Method**
Risk 1-2% of account per trade. This is the most common and recommended approach.

**Formula:**
Position Size = (Account × Risk%) ÷ (Stop Loss × Pip Value)

**Example:**
$10,000 account, 1% risk, 50 pip stop, $10/pip
Position = ($10,000 × 0.01) ÷ (50 × $10) = 0.2 lots

**Risk Per Trade Guidelines:**
- Conservative: 0.5-1%
- Moderate: 1-2%
- Aggressive: 2-3% (not recommended)

**Account Scaling:**
As account grows, position size naturally increases while keeping risk percentage constant.

**Prop Firm Considerations:**
Stay well below drawdown limits. If max DD is 10%, risk 0.5-1% per trade to survive losing streaks.', ARRAY['position size', 'lot size', 'risk per trade', 'money management'], 'beginner'),

('risk_management', 'drawdown', 'Drawdown Recovery Strategies', 'Managing drawdown is crucial for survival:

**Understanding Drawdown**
Drawdown is the peak-to-trough decline. A 10% drawdown requires 11.1% gain to recover. A 50% drawdown requires 100% to recover.

**Drawdown Recovery Table:**
- 10% DD → 11.1% to recover
- 20% DD → 25% to recover
- 30% DD → 42.9% to recover
- 50% DD → 100% to recover

**Prevention Strategies:**
1. Reduce position size during losing streaks
2. Take breaks after consecutive losses
3. Review and adjust strategy
4. Lower risk to 0.5% during recovery

**Robert''s Approach:**
With 70% win rate and 2:1 RR, maximum expected losing streak is 5-6 trades. At 1% risk, maximum drawdown is 5-6%, easily recoverable.

**Prop Firm Survival:**
For 10% max DD rules, never risk more than 1% per trade. This gives 10 consecutive losses buffer.', ARRAY['drawdown', 'recovery', 'losing streak', 'account management'], 'intermediate'),

('risk_management', 'kelly_criterion', 'Kelly Criterion for Optimal Sizing', 'The Kelly Criterion calculates optimal bet size:

**Formula:**
Kelly % = W - [(1-W) ÷ R]

Where:
- W = Win rate (as decimal)
- R = Win/Loss ratio (reward to risk)

**Robert''s Kelly:**
W = 0.70 (70% win rate)
R = 2.0 (2:1 RR)
Kelly = 0.70 - [(1-0.70) ÷ 2] = 0.70 - 0.15 = **0.55 or 55%**

**Practical Application:**
Full Kelly is too aggressive. Most traders use fractional Kelly:
- Quarter Kelly: 55% ÷ 4 = 13.75%
- Half Kelly: 55% ÷ 2 = 27.5%

**Recommendation:**
For prop trading, use 1-2% fixed risk regardless of Kelly. Kelly is theoretical; fixed percentage is practical for capital preservation.', ARRAY['kelly criterion', 'optimal sizing', 'bet size', 'mathematical'], 'advanced'),

('risk_management', 'correlation', 'Correlation Risk Management', 'Understanding correlated positions:

**What is Correlation?**
Assets that move together are correlated. Trading multiple correlated pairs multiplies risk.

**Common Correlations:**
- EUR/USD and GBP/USD: Positive correlation (~0.85)
- EUR/USD and USD/CHF: Negative correlation (~-0.90)
- Gold and USD: Generally negative
- Oil and CAD: Generally positive

**Risk Calculation:**
If you have 1% risk on EUR/USD and 1% on GBP/USD, effective risk is closer to 2% because they move together.

**Management Strategies:**
1. Treat correlated pairs as one position
2. Split risk across correlated pairs (0.5% each)
3. Diversify across uncorrelated pairs
4. Consider time zone and session correlations

**Portfolio Approach:**
Maximum 3% total exposure across all correlated positions.', ARRAY['correlation', 'portfolio', 'diversification', 'exposure'], 'advanced'),

-- Prop Firm Knowledge
('prop_firms', 'challenge_types', 'Prop Firm Challenge Types', 'Understanding different prop firm models:

**2-Step Challenge (Traditional)**
Phase 1: Usually 8-10% profit target, 5% daily DD, 10% max DD
Phase 2: Usually 5% profit target, same DD rules
Pros: Lower cost, structured approach
Cons: Takes longer, more rules

**1-Step Challenge**
Single phase, typically 10% target
Pros: Faster to funded, simpler process
Cons: Higher pressure, less room for error

**Instant Funding**
No challenge, immediate funded account
Pros: Start trading immediately
Cons: Higher profit split to firm, strict rules

**Key Evaluation Criteria:**
1. Profit split (80/20, 90/10)
2. Payout frequency (weekly, bi-weekly, monthly)
3. Scaling plan availability
4. Trading restrictions (news, weekend, etc.)
5. Rule fairness (check our Bad Prop Rules page)

Visit [Prop Experience](/prop-experience) for detailed reviews.', ARRAY['challenge', '1 step', '2 step', 'instant funding', 'evaluation'], 'beginner'),

('prop_firms', 'payout_structures', 'Prop Firm Payout Structures', 'Understanding how prop firms pay traders:

**Profit Split Models:**
- 80/20: Trader keeps 80%
- 85/15: Better for trader
- 90/10: Premium tier
- 100%: Usually first payout only

**Payout Timing:**
- Weekly: Every 7 days
- Bi-weekly: Every 14 days
- Monthly: Every 30 days
- On-demand: Request anytime (premium)

**Minimum Payout:**
Most firms require $50-$100 minimum profit before payout.

**Scaling Programs:**
Many firms offer increased capital for consistent performance:
- Hit profit target + pass consistency checks
- Account size increases (e.g., $50K → $100K)
- Profit split may improve

**Red Flags:**
- Delayed payouts (beyond stated timeframe)
- Excessive payout requirements
- Hidden fees on withdrawals
- Complicated payout conditions', ARRAY['payout', 'profit split', 'withdrawal', 'scaling'], 'intermediate'),

-- Trading Psychology
('psychology', 'discipline', 'Trading Discipline Framework', 'Discipline separates profitable traders from losers:

**Core Principles:**
1. Follow your trading plan without deviation
2. Accept losses as part of the process
3. Never revenge trade
4. Take profits according to plan
5. Maintain consistent risk management

**Robert''s Rules:**
- Maximum 2 trades per day
- No trading after 2 consecutive losses
- Take breaks every 2 hours
- Review trades weekly

**Building Discipline:**
1. Create a pre-trade checklist
2. Use a trading journal
3. Set hard rules in platform (stop loss always)
4. Remove emotional triggers

**Common Discipline Failures:**
- Moving stop loss when in drawdown
- Increasing position size after losses
- Trading setups outside your strategy
- Checking trades obsessively

The goal is to be mechanical and boring. Exciting trading usually means poor discipline.', ARRAY['discipline', 'psychology', 'rules', 'plan', 'mental'], 'beginner'),

('psychology', 'emotions', 'Managing Trading Emotions', 'Emotional control is essential for trading success:

**Fear:**
Causes: Losses, uncertainty, large position sizes
Solution: Reduce position size, accept worst-case scenarios, trust your edge

**Greed:**
Causes: Winning streak, FOMO, unrealistic expectations
Solution: Set profit targets, take partial profits, maintain perspective

**Revenge Trading:**
After a loss, urge to immediately make it back
Solution: Mandatory cool-off period after losses (30+ minutes)

**Overconfidence:**
After wins, feeling invincible
Solution: Same risk rules apply regardless of recent results

**Emotional Journaling:**
Rate your emotional state 1-10 before each trade:
- Below 5: Do not trade
- 5-7: Trade with caution
- 8-10: Optimal trading state

**Physical Factors:**
- Sleep: Minimum 7 hours
- Exercise: Reduces stress
- Breaks: Every 1-2 hours
- Screen time: Limit outside trading hours', ARRAY['emotions', 'fear', 'greed', 'revenge', 'psychology', 'mental'], 'intermediate');

-- Insert intent patterns for smart routing
INSERT INTO public.chatbot_intents (intent_name, description, patterns, response_template, priority) VALUES
('discount_request', 'User wants discount codes', ARRAY['discount', 'promo', 'code', 'coupon', 'save', 'deal', 'cheaper', 'offer'], 'Check our [Discounts page](/discounts) for exclusive codes from our prop firm partners.', 100),
('prop_recommendation', 'User wants prop firm advice', ARRAY['which prop', 'best prop', 'recommend', 'should i use', 'good prop firm', 'prop firm suggestion'], 'Visit our [Prop Experience page](/prop-experience) for detailed reviews ranked by performance.', 95),
('bad_rules_inquiry', 'User asking about unfair rules', ARRAY['bad rule', 'unfair', 'scam', 'avoid', 'predatory', 'hidden rule', 'trap'], 'Check our [Bad Prop Rules database](/bad-prop-rules) before choosing a firm.', 90),
('statistics_inquiry', 'User wants trading statistics', ARRAY['win rate', 'profit factor', 'expectancy', 'stats', 'performance', 'returns', 'mcsi', 'sharpe'], 'View detailed metrics on our [Statistics page](/detailed-stats).', 85),
('platform_inquiry', 'User asking about trading platforms', ARRAY['mt5', 'metatrader', 'ctrader', 'tradelocker', 'platform', 'terminal', 'broker'], 'Explore platform comparisons on our [Trading Platforms page](/trading-platforms).', 80),
('education_request', 'User wants to learn trading concepts', ARRAY['how to', 'what is', 'explain', 'learn', 'understand', 'teach', 'guide'], NULL, 70),
('contact_request', 'User wants to contact Robert', ARRAY['contact', 'email', 'reach', 'message', 'talk to', 'connect'], 'Reach out via the [Contact section](/#contact) on our homepage.', 75);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_chatbot_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
CREATE TRIGGER update_chatbot_faq_updated_at
BEFORE UPDATE ON public.chatbot_faq
FOR EACH ROW EXECUTE FUNCTION update_chatbot_updated_at();

CREATE TRIGGER update_chatbot_knowledge_updated_at
BEFORE UPDATE ON public.chatbot_knowledge
FOR EACH ROW EXECUTE FUNCTION update_chatbot_updated_at();

CREATE TRIGGER update_chatbot_user_context_updated_at
BEFORE UPDATE ON public.chatbot_user_context
FOR EACH ROW EXECUTE FUNCTION update_chatbot_updated_at();