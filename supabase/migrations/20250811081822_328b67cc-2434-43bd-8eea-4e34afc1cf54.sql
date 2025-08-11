-- Drop the overly permissive policies that allow any authenticated user to modify certificates
DROP POLICY IF EXISTS "Authenticated users can delete certificates" ON public.certificates;
DROP POLICY IF EXISTS "Authenticated users can manage certificates" ON public.certificates;
DROP POLICY IF EXISTS "Authenticated users can update certificates" ON public.certificates;

-- Keep the existing user-specific policies:
-- "Users can upload their own certificates" (INSERT with auth.uid() = user_id)
-- "Users can update their own certificates" (UPDATE with auth.uid() = user_id) 
-- "Users can delete their own certificates" (DELETE with auth.uid() = user_id)
-- "Public can view all certificates for achievements showcase" (SELECT with true)

-- These policies already exist and provide the correct permissions:
-- Only certificate owners can upload/update/delete their own certificates
-- Anyone can view all certificates