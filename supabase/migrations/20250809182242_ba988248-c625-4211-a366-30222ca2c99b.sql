-- Allow public read access to certificates for achievements showcase
-- while keeping write operations restricted to authenticated users

CREATE POLICY "Public can view all certificates for achievements showcase" 
ON public.certificates 
FOR SELECT 
USING (true);

-- This creates a secure model where:
-- - Anyone can view certificates (for the public achievements showcase)
-- - Only authenticated users can upload/modify certificates
-- - The existing user-specific policies ensure only owners can manage their certificates