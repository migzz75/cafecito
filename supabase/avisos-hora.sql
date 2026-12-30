-- Reloj de los avisos: todos los días a las 10:00 UTC (11:00 en invierno y 12:00 en verano). Ejecutar con la función ya desplegada.
create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('avisos-ofertas', '0 10 * * *', $$
  select net.http_post(url := 'https://dxckjpdjbdjkaklvbnad.supabase.co/functions/v1/avisar-ofertas',
    headers := jsonb_build_object('x-clave', (select clave from public.avisos_config)), body := '{}'::jsonb, timeout_milliseconds := 60000) $$);
-- Primera llamada: crea las claves de los avisos web
select net.http_post(url := 'https://dxckjpdjbdjkaklvbnad.supabase.co/functions/v1/avisar-ofertas',
  headers := jsonb_build_object('x-clave', (select clave from public.avisos_config)), body := '{}'::jsonb, timeout_milliseconds := 60000);
