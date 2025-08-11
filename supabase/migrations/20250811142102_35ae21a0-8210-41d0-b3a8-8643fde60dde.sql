-- Fix function search path security issue
CREATE OR REPLACE FUNCTION public.get_system_user_id()
 RETURNS uuid
 LANGUAGE sql
 IMMUTABLE
 SECURITY DEFINER SET search_path = public
AS $function$
  SELECT '00000000-0000-0000-0000-000000000001'::uuid;
$function$;