INSERT INTO chatbot_faq (question, answer, category, keywords, priority, is_active)
VALUES 
(
  'What is TNT ASSIST?',
  'TNT ASSIST is the built-in AI assistant on truenorthtradr, powered by **Johnny Storm**. You will find the floating button in the bottom-right corner of every page. Click it to ask questions about Robert''s trading stats, prop firm reviews, discount codes, platform comparisons, and anything else on this site. It works on mobile, tablet, and desktop.',
  'features',
  ARRAY['tnt assist', 'ai assistant', 'johnny storm', 'chatbot', 'help', 'chat'],
  5,
  true
),
(
  'How do I use the AI chat assistant?',
  'Look for the **TNT ASSIST** button floating in the bottom-right corner of your screen. Tap or click it to open the chat bar, type your question, and Johnny Storm will respond instantly. You can expand the chat window for full conversation history or collapse it to a compact bar.',
  'features',
  ARRAY['chat', 'assistant', 'how to', 'use', 'help', 'button'],
  5,
  true
);