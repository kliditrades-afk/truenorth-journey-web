
-- Create a function that calls the discord-notify edge function via pg_net
CREATE OR REPLACE FUNCTION public.notify_discord_on_certificate()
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
  edge_function_url := 'https://onfotpisnbedjftazrmi.supabase.co/functions/v1/discord-notify';
  service_role_key := current_setting('app.settings.service_role_key', true);

  payload := jsonb_build_object(
    'record', row_to_json(NEW)::jsonb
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
$$;

-- Create trigger on certificates table
DROP TRIGGER IF EXISTS trigger_discord_notify_certificate ON public.certificates;
CREATE TRIGGER trigger_discord_notify_certificate
  AFTER INSERT ON public.certificates
  FOR EACH ROW
  EXECUTE FUNCTION public.notify_discord_on_certificate();
