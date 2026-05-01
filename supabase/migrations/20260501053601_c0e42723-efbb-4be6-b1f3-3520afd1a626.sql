CREATE TABLE IF NOT EXISTS public.partner_banners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  html_link text,
  image_wide_url text,
  image_square_url text,
  headline text,
  subheading text,
  badge_label text DEFAULT 'Featured Partner',
  is_active boolean NOT NULL DEFAULT true,
  display_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.partner_banners ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active partner banners"
  ON public.partner_banners
  FOR SELECT
  USING (is_active = true);

CREATE TRIGGER partner_banners_set_updated_at
  BEFORE UPDATE ON public.partner_banners
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_partner_banners_active_order
  ON public.partner_banners (is_active, display_order);

INSERT INTO public.partner_banners (name, html_link, headline, subheading, badge_label, is_active, display_order)
VALUES (
  'The Trading Pit',
  'https://www.thetradingpit.com/?cxd=35884_391935&bta=35884&nci=5659',
  'Exclusive Trading Opportunity',
  'Get funded and start trading with The Trading Pit',
  'Featured Partner',
  true,
  0
);