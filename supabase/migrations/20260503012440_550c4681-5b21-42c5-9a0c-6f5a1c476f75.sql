-- Add slug + firm-detail fields to discounts (nullable, backwards-compatible)
ALTER TABLE public.discounts
  ADD COLUMN IF NOT EXISTS slug TEXT,
  ADD COLUMN IF NOT EXISTS ceo TEXT,
  ADD COLUMN IF NOT EXISTS team TEXT,
  ADD COLUMN IF NOT EXISTS founded_date TEXT,
  ADD COLUMN IF NOT EXISTS tech_stack TEXT,
  ADD COLUMN IF NOT EXISTS avg_payout_wait TEXT,
  ADD COLUMN IF NOT EXISTS trustpilot_rating NUMERIC,
  ADD COLUMN IF NOT EXISTS trustpilot_status TEXT,
  ADD COLUMN IF NOT EXISTS trustpilot_url TEXT,
  ADD COLUMN IF NOT EXISTS propfirmmatch_rating NUMERIC,
  ADD COLUMN IF NOT EXISTS propfirmmatch_status TEXT,
  ADD COLUMN IF NOT EXISTS propfirmmatch_url TEXT,
  ADD COLUMN IF NOT EXISTS critical_rules TEXT[] DEFAULT '{}'::text[],
  ADD COLUMN IF NOT EXISTS description TEXT;

-- Backfill slug from partner_name
UPDATE public.discounts
SET slug = lower(regexp_replace(regexp_replace(partner_name, '[^a-zA-Z0-9]+', '-', 'g'), '(^-|-$)', '', 'g'))
WHERE slug IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS discounts_slug_unique ON public.discounts (slug);

-- Add slug to certificates for SEO-friendly URLs
ALTER TABLE public.certificates
  ADD COLUMN IF NOT EXISTS slug TEXT;

UPDATE public.certificates
SET slug = lower(regexp_replace(regexp_replace(
  COALESCE(NULLIF(regexp_replace(file_name, '\.[^.]+$', ''), ''), certificate_type),
  '[^a-zA-Z0-9]+', '-', 'g'), '(^-|-$)', '', 'g')) || '-' || substring(id::text, 1, 8)
WHERE slug IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS certificates_slug_unique ON public.certificates (slug);