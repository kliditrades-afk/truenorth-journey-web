-- Create storage buckets for certificates
INSERT INTO storage.buckets (id, name, public) VALUES 
  ('funding-certificates', 'funding-certificates', true),
  ('payout-certificates', 'payout-certificates', true);

-- Create certificates table to track uploaded files
CREATE TABLE public.certificates (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  certificate_type TEXT NOT NULL CHECK (certificate_type IN ('funding', 'payout')),
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size BIGINT,
  uploaded_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  description TEXT
);

-- Enable RLS
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

-- Create policies for certificates
CREATE POLICY "Users can view their own certificates" 
ON public.certificates 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can upload their own certificates" 
ON public.certificates 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own certificates" 
ON public.certificates 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own certificates" 
ON public.certificates 
FOR DELETE 
USING (auth.uid() = user_id);

-- Storage policies for funding certificates
CREATE POLICY "Users can view funding certificates" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'funding-certificates');

CREATE POLICY "Users can upload funding certificates" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'funding-certificates' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update funding certificates" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'funding-certificates' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete funding certificates" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'funding-certificates' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Storage policies for payout certificates
CREATE POLICY "Users can view payout certificates" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'payout-certificates');

CREATE POLICY "Users can upload payout certificates" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'payout-certificates' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can update payout certificates" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'payout-certificates' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete payout certificates" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'payout-certificates' AND auth.uid()::text = (storage.foldername(name))[1]);