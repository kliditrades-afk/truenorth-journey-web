-- Drop any existing restrictive policies
DROP POLICY IF EXISTS "Users can view their own certificates" ON public.certificates;
DROP POLICY IF EXISTS "Users can create their own certificates" ON public.certificates;
DROP POLICY IF EXISTS "Users can update their own certificates" ON public.certificates;
DROP POLICY IF EXISTS "Users can delete their own certificates" ON public.certificates;
DROP POLICY IF EXISTS "Public can view certificates" ON public.certificates;

-- Create a simple public read-only policy for the showcase website
CREATE POLICY "Public read-only access to certificates" 
ON public.certificates 
FOR SELECT 
USING (true);

-- Ensure no other operations are allowed (INSERT, UPDATE, DELETE)
-- This makes it a strict read-only showcase