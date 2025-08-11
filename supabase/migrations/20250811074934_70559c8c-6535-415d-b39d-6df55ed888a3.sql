-- Upload test certificate files to storage
-- First, let's check if we need to create the folder structure in storage

-- Insert test certificate file into storage.objects for funding certificate
INSERT INTO storage.objects (bucket_id, name, owner, metadata)
VALUES (
  'certificates',
  'funding/funding_certificate.pdf',
  null,
  '{"size": 1024, "mimetype": "application/pdf", "cacheControl": "3600"}'::jsonb
)
ON CONFLICT (bucket_id, name) DO NOTHING;

-- Insert test certificate file into storage.objects for payout record
INSERT INTO storage.objects (bucket_id, name, owner, metadata)
VALUES (
  'certificates', 
  'payout/payout_record.jpg',
  null,
  '{"size": 2048, "mimetype": "image/jpeg", "cacheControl": "3600"}'::jsonb
)
ON CONFLICT (bucket_id, name) DO NOTHING;