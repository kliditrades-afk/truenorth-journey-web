-- Clean up unnecessary RLS policies for personal showcase website
-- Remove auth-dependent policies since there's no user authentication

-- Drop the auth-dependent policies
DROP POLICY IF EXISTS "Users can upload their own certificates" ON public.certificates;
DROP POLICY IF EXISTS "Users can update their own certificates" ON public.certificates;
DROP POLICY IF EXISTS "Users can delete their own certificates" ON public.certificates;

-- Keep the public SELECT policy for visitors to view achievements
-- This policy already exists: "Public can view all certificates for achievements showcase"