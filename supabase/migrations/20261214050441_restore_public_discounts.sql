/*
# Restore public discounts data source

1. New Tables
- `public.discounts` stores the public prop-firm discount directory used by the Discounts page and blog footer.
- `id` is the stable UUID identifier.
- `partner_name` is the firm name shown to visitors.
- `logo_url` stores the optional firm logo URL used by the blog footer.
- `affiliate_link` stores the destination for the discount offer.
- `promo_code` stores the associated code.
- `slug` stores the optional firm detail route segment.
- The remaining optional fields support existing firm dossier and rating displays.

2. Security
- Row Level Security is enabled on `public.discounts`.
- Anonymous and authenticated visitors may read intentionally public discount records.
- Only `service_role` is granted write access for controlled data management.
- Four separate verb policies are defined; visitor write policies are not granted.

3. Compatibility
- The table includes the fields already expected by the existing Discounts and firm-detail screens.
- A logo index allows the blog footer to retrieve logo-bearing firms efficiently.
*/

CREATE TABLE IF NOT EXISTS public.discounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_name text NOT NULL,
  logo_url text,
  affiliate_link text NOT NULL,
  promo_code text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  slug text,
  avg_payout_wait text,
  ceo text,
  critical_rules text[],
  description text,
  founded_date text,
  propfirmmatch_rating numeric,
  propfirmmatch_status text,
  propfirmmatch_url text,
  team text,
  tech_stack text,
  trustpilot_rating numeric,
  trustpilot_status text,
  trustpilot_url text
);

ALTER TABLE public.discounts ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.discounts TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.discounts TO service_role;

DROP POLICY IF EXISTS "Public can read discounts" ON public.discounts;
CREATE POLICY "Public can read discounts"
ON public.discounts
FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Service role can insert discounts" ON public.discounts;
CREATE POLICY "Service role can insert discounts"
ON public.discounts
FOR INSERT
TO service_role
WITH CHECK (true);

DROP POLICY IF EXISTS "Service role can update discounts" ON public.discounts;
CREATE POLICY "Service role can update discounts"
ON public.discounts
FOR UPDATE
TO service_role
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Service role can delete discounts" ON public.discounts;
CREATE POLICY "Service role can delete discounts"
ON public.discounts
FOR DELETE
TO service_role
USING (true);

CREATE INDEX IF NOT EXISTS discounts_created_at_idx
ON public.discounts (created_at DESC);

CREATE INDEX IF NOT EXISTS discounts_logo_url_idx
ON public.discounts (logo_url)
WHERE logo_url IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS discounts_slug_unique
ON public.discounts (slug)
WHERE slug IS NOT NULL;
