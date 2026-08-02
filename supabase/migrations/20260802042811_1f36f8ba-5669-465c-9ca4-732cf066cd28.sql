CREATE POLICY "Public can read study materials files"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'study-materials');