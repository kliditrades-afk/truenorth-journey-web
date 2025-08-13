-- Update RLS policies for certificates table
-- Drop existing policies
DROP POLICY IF EXISTS "Users can view their own certificates" ON public.certificates;
DROP POLICY IF EXISTS "Users can insert their own certificates" ON public.certificates;
DROP POLICY IF EXISTS "Users can update their own certificates" ON public.certificates;

-- Create new public view-only policy
CREATE POLICY "Public can view all certificates" 
ON public.certificates 
FOR SELECT 
USING (true);

-- Ensure storage buckets exist for certificate uploads
INSERT INTO storage.buckets (id, name, public) 
VALUES ('funding-certificates', 'funding-certificates', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public) 
VALUES ('payout-certificates', 'payout-certificates', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public) 
VALUES ('certificates', 'certificates', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policies for public viewing
CREATE POLICY "Public can view funding certificates" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'funding-certificates');

CREATE POLICY "Public can view payout certificates" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'payout-certificates');

CREATE POLICY "Public can view certificates" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'certificates');