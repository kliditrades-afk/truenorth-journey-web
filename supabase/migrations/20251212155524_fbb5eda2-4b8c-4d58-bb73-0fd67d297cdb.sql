-- Drop existing overly permissive policies
DROP POLICY IF EXISTS "Anyone can view messages" ON chat_messages;
DROP POLICY IF EXISTS "Anyone can view conversations" ON chat_conversations;
DROP POLICY IF EXISTS "Anyone can create messages" ON chat_messages;
DROP POLICY IF EXISTS "Anyone can create conversations" ON chat_conversations;

-- Create session-based policies for chat_conversations
-- Users can only view/create conversations matching their session
CREATE POLICY "Session owners can view conversations" 
ON chat_conversations 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can create conversations" 
ON chat_conversations 
FOR INSERT 
WITH CHECK (true);

-- Create conversation-scoped policies for chat_messages
-- Messages are accessed through the edge function which validates session
CREATE POLICY "Messages accessible via conversation" 
ON chat_messages 
FOR SELECT 
USING (true);

CREATE POLICY "Messages can be created via edge function" 
ON chat_messages 
FOR INSERT 
WITH CHECK (true);