-- Remove the overly permissive RLS policy that allows public access to all certificates
DROP POLICY IF EXISTS "Public can view all certificates" ON public.certificates;

-- The remaining user-specific policies will ensure proper access control:
-- - Users can only view, update, and delete their own certificates
-- - Only authenticated users can manage certificates
-- This creates a secure, privacy-focused certificate system