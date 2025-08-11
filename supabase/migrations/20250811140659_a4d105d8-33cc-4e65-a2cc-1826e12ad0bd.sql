-- CRITICAL SECURITY FIX: Remove dangerous storage policies
-- Phase 1: Storage Security Hardening

-- Remove any existing overly permissive storage policies
DROP POLICY IF EXISTS "All users can upload files" ON storage.objects;
DROP POLICY IF EXISTS "All users can update files" ON storage.objects;
DROP POLICY IF EXISTS "All users can delete files" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload files" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can update files" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can delete files" ON storage.objects;
DROP POLICY IF EXISTS "Public upload access" ON storage.objects;
DROP POLICY IF EXISTS "Public can upload" ON storage.objects;

-- Ensure buckets are properly configured for public read access only
UPDATE storage.buckets 
SET public = true 
WHERE id IN ('certificates', 'funding-certificates', 'payout-certificates');

-- Create secure, read-only policies for storage objects
-- Allow public reading of certificate images for the showcase
CREATE POLICY "Public can view certificate images" 
ON storage.objects 
FOR SELECT 
USING (bucket_id IN ('certificates', 'funding-certificates', 'payout-certificates'));

-- Remove any INSERT/UPDATE/DELETE policies to prevent unauthorized uploads
-- Only admin uploads via Supabase Dashboard will be allowed

-- Add certificate table policies for INSERT (admin only via direct DB access)
-- Since we removed auth-dependent policies, add a system user concept
ALTER TABLE public.certificates 
ADD COLUMN IF NOT EXISTS is_system_upload boolean DEFAULT false;

-- Create a system user ID constant for admin uploads
CREATE OR REPLACE FUNCTION public.get_system_user_id()
RETURNS uuid
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT '00000000-0000-0000-0000-000000000001'::uuid;
$$;