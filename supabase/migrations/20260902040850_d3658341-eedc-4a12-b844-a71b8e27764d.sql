ALTER TABLE public.study_materials ADD COLUMN IF NOT EXISTS slug text;

CREATE OR REPLACE FUNCTION public.set_study_material_slug()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  base text;
  candidate text;
  n int := 1;
BEGIN
  IF NEW.slug IS NULL OR NEW.slug = '' THEN
    base := regexp_replace(lower(coalesce(NEW.title, 'document')), '[^a-z0-9]+', '-', 'g');
    base := trim(both '-' from base);
    IF base = '' THEN base := 'document'; END IF;
    candidate := base;
    WHILE EXISTS (SELECT 1 FROM public.study_materials s WHERE s.slug = candidate AND s.id <> NEW.id) LOOP
      n := n + 1;
      candidate := base || '-' || n;
    END LOOP;
    NEW.slug := candidate;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS study_materials_slug ON public.study_materials;
CREATE TRIGGER study_materials_slug
BEFORE INSERT OR UPDATE ON public.study_materials
FOR EACH ROW EXECUTE FUNCTION public.set_study_material_slug();

UPDATE public.study_materials SET slug = NULL WHERE slug IS NULL;
UPDATE public.study_materials SET slug = slug;

CREATE UNIQUE INDEX IF NOT EXISTS study_materials_slug_key ON public.study_materials (slug);