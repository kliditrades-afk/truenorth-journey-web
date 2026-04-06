CREATE OR REPLACE FUNCTION public.notify_discord_on_discount()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  edge_function_url TEXT;
  service_role_key TEXT;
  payload JSONB;
BEGIN
  edge_function_url := 'https://onfotpisnbedjftazrmi.supabase.co/functions/v1/discord-notify';
  service_role_key := current_setting('app.settings.service_role_key', true);

  payload := jsonb_build_object(
    'discount_record', row_to_json(NEW)::jsonb
  );

  PERFORM net.http_post(
    url := edge_function_url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || COALESCE(service_role_key, current_setting('supabase.service_role_key', true))
    ),
    body := payload
  );

  RETURN NEW;
END;
$function$;

CREATE TRIGGER on_discount_insert
AFTER INSERT ON public.discounts
FOR EACH ROW
EXECUTE FUNCTION public.notify_discord_on_discount();