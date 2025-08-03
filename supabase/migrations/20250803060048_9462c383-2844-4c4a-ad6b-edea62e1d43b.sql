-- Update RLS policies for museum-style public viewing
-- Allow everyone to view certificates (public museum)
DROP POLICY IF EXISTS "Users can view their own certificates" ON certificates;

CREATE POLICY "Public can view all certificates"
ON certificates
FOR SELECT
USING (true);

-- Keep admin-only policies for backend management
-- These ensure only authenticated users (you) can manage certificates
CREATE POLICY "Authenticated users can manage certificates"
ON certificates
FOR INSERT
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update certificates"
ON certificates
FOR UPDATE
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete certificates"
ON certificates
FOR DELETE
USING (auth.uid() IS NOT NULL);

-- Update storage policies for public viewing
DROP POLICY IF EXISTS "Users can view their own certificate files" ON storage.objects;

CREATE POLICY "Public can view certificate files"
ON storage.objects
FOR SELECT
USING (bucket_id = 'certificates');

-- Keep admin-only storage management
CREATE POLICY "Authenticated users can manage certificate files"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'certificates' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update certificate files"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'certificates' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete certificate files"
ON storage.objects
FOR DELETE
USING (bucket_id = 'certificates' AND auth.uid() IS NOT NULL);