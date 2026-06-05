
-- 1) Default user_id to the system user so manual entry is no longer needed
ALTER TABLE public.certificates
  ALTER COLUMN user_id SET DEFAULT '00000000-0000-0000-0000-000000000000'::uuid;

-- 2) Sequence-based numeric slug (001, 002, ...)
CREATE SEQUENCE IF NOT EXISTS public.certificate_slug_seq START 1;

CREATE OR REPLACE FUNCTION public.generate_certificate_slug()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  next_n BIGINT;
  candidate TEXT;
BEGIN
  -- Only auto-generate when slug is not explicitly provided
  IF NEW.slug IS NOT NULL AND length(trim(NEW.slug)) > 0 THEN
    RETURN NEW;
  END IF;

  LOOP
    next_n := nextval('public.certificate_slug_seq');
    candidate := lpad(next_n::text, 3, '0');
    EXIT WHEN NOT EXISTS (
      SELECT 1 FROM public.certificates WHERE slug = candidate AND id <> NEW.id
    );
  END LOOP;

  NEW.slug := candidate;
  RETURN NEW;
END;
$function$;

-- 3) Backfill existing rows in upload order: 001, 002, 003, 004...
WITH ordered AS (
  SELECT id, row_number() OVER (ORDER BY uploaded_at, id) AS rn
  FROM public.certificates
)
UPDATE public.certificates c
SET slug = lpad(o.rn::text, 3, '0')
FROM ordered o
WHERE c.id = o.id;

-- 4) Advance the sequence past the highest existing numeric slug
SELECT setval(
  'public.certificate_slug_seq',
  GREATEST(
    1,
    COALESCE((SELECT MAX(slug::int) FROM public.certificates WHERE slug ~ '^[0-9]+$'), 0)
  )
);
