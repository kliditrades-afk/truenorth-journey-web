
-- 1) Drop overly broad storage policies on the three certificate buckets
DROP POLICY IF EXISTS "All 1mgll6r_1" ON storage.objects;
DROP POLICY IF EXISTS "All 1mgll6r_2" ON storage.objects;
DROP POLICY IF EXISTS "All 1mgll6r_3" ON storage.objects;
DROP POLICY IF EXISTS "All 6j30sc_1"  ON storage.objects;
DROP POLICY IF EXISTS "All 6j30sc_2"  ON storage.objects;
DROP POLICY IF EXISTS "All 6j30sc_3"  ON storage.objects;
DROP POLICY IF EXISTS "All k26p3g_1"  ON storage.objects;
DROP POLICY IF EXISTS "All k26p3g_2"  ON storage.objects;
DROP POLICY IF EXISTS "All k26p3g_3"  ON storage.objects;

-- Also drop any legacy "Authenticated users can manage..." write policies on certificates bucket
-- (no UI uploads anymore — only service role / dashboard manages files)
DROP POLICY IF EXISTS "Authenticated users can manage certificate files"  ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update certificate files"  ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete certificate files"  ON storage.objects;

-- 2) Revoke EXECUTE on SECURITY DEFINER helpers from public-facing roles
REVOKE EXECUTE ON FUNCTION public.handle_new_user()                   FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.notify_discord_on_certificate()     FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.notify_discord_on_discount()        FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column()          FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.update_chatbot_updated_at()         FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.get_system_user_id()                FROM anon, authenticated, public;

-- 3) Pin search_path on the only function that was missing it
CREATE OR REPLACE FUNCTION public.update_chatbot_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;
