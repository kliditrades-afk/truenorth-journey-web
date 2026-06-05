
-- =========================================
-- 1. Auto slug generation for certificates
-- =========================================
CREATE OR REPLACE FUNCTION public.generate_certificate_slug()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  base_slug TEXT;
  candidate TEXT;
  suffix TEXT;
  i INT := 0;
BEGIN
  IF NEW.slug IS NOT NULL AND length(trim(NEW.slug)) > 0 THEN
    RETURN NEW;
  END IF;

  base_slug := lower(regexp_replace(
    coalesce(regexp_replace(NEW.file_name, '\.[^.]+$', ''), NEW.certificate_type, 'certificate'),
    '[^a-zA-Z0-9]+', '-', 'g'
  ));
  base_slug := trim(both '-' from base_slug);
  IF base_slug = '' OR base_slug IS NULL THEN
    base_slug := coalesce(NEW.certificate_type, 'certificate');
  END IF;

  suffix := substring(NEW.id::text, 1, 8);
  candidate := base_slug || '-' || suffix;

  WHILE EXISTS (SELECT 1 FROM public.certificates WHERE slug = candidate AND id <> NEW.id) LOOP
    i := i + 1;
    candidate := base_slug || '-' || suffix || '-' || i::text;
  END LOOP;

  NEW.slug := candidate;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_certificates_autoslug ON public.certificates;
CREATE TRIGGER trg_certificates_autoslug
BEFORE INSERT OR UPDATE ON public.certificates
FOR EACH ROW
EXECUTE FUNCTION public.generate_certificate_slug();

-- Backfill any existing rows missing a slug
UPDATE public.certificates SET slug = NULL WHERE slug IS NULL;

-- =========================================
-- 2. Discord notifications on insert + status change
-- =========================================

-- Insert notifier (re-create cleanly)
DROP TRIGGER IF EXISTS trg_certificates_discord_insert ON public.certificates;
CREATE TRIGGER trg_certificates_discord_insert
AFTER INSERT ON public.certificates
FOR EACH ROW
EXECUTE FUNCTION public.notify_discord_on_certificate();

-- Status change notifier
CREATE OR REPLACE FUNCTION public.notify_discord_on_certificate_status_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  edge_function_url TEXT;
  service_role_key TEXT;
  payload JSONB;
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    edge_function_url := 'https://onfotpisnbedjftazrmi.supabase.co/functions/v1/discord-notify';
    service_role_key := current_setting('app.settings.service_role_key', true);

    payload := jsonb_build_object(
      'record', row_to_json(NEW)::jsonb,
      'event', 'status_change',
      'previous_status', OLD.status
    );

    PERFORM net.http_post(
      url := edge_function_url,
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'Authorization', 'Bearer ' || COALESCE(service_role_key, current_setting('supabase.service_role_key', true))
      ),
      body := payload
    );
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_certificates_discord_status ON public.certificates;
CREATE TRIGGER trg_certificates_discord_status
AFTER UPDATE OF status ON public.certificates
FOR EACH ROW
EXECUTE FUNCTION public.notify_discord_on_certificate_status_change();

-- Same for discounts (insert)
DROP TRIGGER IF EXISTS trg_discounts_discord_insert ON public.discounts;
CREATE TRIGGER trg_discounts_discord_insert
AFTER INSERT ON public.discounts
FOR EACH ROW
EXECUTE FUNCTION public.notify_discord_on_discount();
