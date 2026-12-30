-- Avisos de ofertas (web y APK). Ejecutar después de avisos.sql y portal.sql. Se puede repetir.
alter table public.dispositivos add column if not exists ciudad text check (ciudad ~ '^[a-z]{2,30}$');  -- null: no quiere avisos de ofertas
alter table public.dispositivos add column if not exists p256dh text check (char_length(p256dh) <= 120);
alter table public.dispositivos add column if not exists auth text check (char_length(auth) <= 40);
alter table public.dispositivos add column if not exists ultimo timestamptz;
-- La función de envío llama a esta dirección: solo se admiten los servicios de avisos de los navegadores
alter table public.dispositivos drop constraint if exists dispositivos_web_valido;
alter table public.dispositivos add constraint dispositivos_web_valido check (plataforma <> 'web' or (p256dh is not null and auth is not null and char_length(token) < 1000
  and token ~ '^https://(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)/'));

create table if not exists public.avisos_dados (
  token text not null references public.dispositivos (token) on delete cascade,
  oferta_id uuid not null references public.ofertas (id) on delete cascade,
  primary key (token, oferta_id)
);
create table if not exists public.recordatorios (
  user_id uuid not null references auth.users (id) on delete cascade,
  oferta_id uuid not null references public.ofertas (id) on delete cascade,
  primary key (user_id, oferta_id)
);
-- Avisos sueltos (pruebas, mensajes a una persona): salen en el siguiente envío y se borran
create table if not exists public.avisos_sueltos (
  user_id uuid not null references auth.users (id) on delete cascade, titulo text not null, texto text not null
);
-- Una fila. «clave» la usa el reloj de la base de datos para llamar a la función; «vapid» la crea la propia función
create table if not exists public.avisos_config (
  id boolean primary key default true check (id), clave text not null default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  vapid jsonb, publica text, android boolean not null default false
);
insert into public.avisos_config default values on conflict do nothing;

alter table public.avisos_dados enable row level security;
alter table public.recordatorios enable row level security;
alter table public.avisos_config enable row level security;
alter table public.avisos_sueltos enable row level security;
revoke all on public.avisos_dados, public.recordatorios, public.avisos_config, public.avisos_sueltos from anon, authenticated;
grant select on public.recordatorios to authenticated;
grant select, update on public.avisos_config to service_role;
grant select, delete on public.dispositivos to service_role;
drop policy if exists "recordatorios: los suyos" on public.recordatorios;
create policy "recordatorios: los suyos" on public.recordatorios for select to authenticated using (user_id = auth.uid());

-- Lo que la app necesita saber para ofrecer los avisos
create or replace function public.avisos_disponibles() returns jsonb language sql stable security definer set search_path = public as
$$ select jsonb_build_object('web', publica, 'android', android) from avisos_config $$;

-- Quien tiene el token es el móvil: si cambia de cuenta, el móvil pasa a la nueva
create or replace function public.guardar_aviso(p_token text, p_plataforma text, p_ciudad text, p_p256dh text, p_auth text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Hace falta una sesión.'; end if;
  insert into dispositivos (token, user_id, plataforma, ciudad, p256dh, auth) values (p_token, auth.uid(), p_plataforma, p_ciudad, p_p256dh, p_auth)
  on conflict (token) do update set user_id = excluded.user_id, ciudad = coalesce(excluded.ciudad, dispositivos.ciudad),
    p256dh = excluded.p256dh, auth = excluded.auth, actualizado = now();
  delete from dispositivos where user_id = auth.uid() and token not in (select token from dispositivos where user_id = auth.uid() order by actualizado desc limit 10);
  -- Las que ya están en marcha las está viendo: solo se avisa de las siguientes
  if p_ciudad is not null then
    insert into avisos_dados select p_token, o.id from ofertas o join locales l on l.id = o.local_id
      where l.ciudad = p_ciudad and o.estado = 'aprobada' and hoy() between o.desde and o.desde + o.dias - 1 on conflict do nothing;
  end if;
end $$;
create or replace function public.quitar_aviso(p_token text) returns void language sql security definer set search_path = public as
$$ update dispositivos set ciudad = null where token = p_token and user_id = auth.uid() $$;

create or replace function public.recordar_oferta(p_oferta uuid, p_si boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from auth.users where id = auth.uid() and not coalesce(is_anonymous, false)) then raise exception 'Entra con Google.'; end if;
  if not p_si then delete from recordatorios where user_id = auth.uid() and oferta_id = p_oferta; return; end if;
  insert into recordatorios select auth.uid(), o.id from ofertas o where o.id = p_oferta and o.estado = 'aprobada' and hoy() < o.desde + o.dias - 1 on conflict do nothing;
end $$;

-- Devuelve lo que toca enviar y lo da por enviado en el mismo paso: si algo falla se pierde un aviso, pero nunca se repite.
-- Ofertas nuevas: como mucho un aviso cada 3 días por móvil. Recordatorio: el último día de las que has guardado.
create or replace function public.tomar_avisos(p_android boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r jsonb;
begin
  create temp table if not exists t_nuevas (token text, oferta_id uuid, nombre text, texto text, hasta date, ve boolean) on commit drop;
  truncate t_nuevas;
  insert into t_nuevas
    select d.token, o.id, l.nombre, o.texto, o.desde + o.dias - 1, not coalesce(u.is_anonymous, false)
    from dispositivos d join auth.users u on u.id = d.user_id join locales l on l.ciudad = d.ciudad and l.estado = 'aprobado' join ofertas o on o.local_id = l.id
    where (p_android or d.plataforma = 'web') and o.estado = 'aprobada' and o.ambito = 'ciudad' and hoy() between o.desde and o.desde + o.dias - 1
      and (d.ultimo is null or d.ultimo < now() - interval '2 days 20 hours')
      and not exists (select 1 from avisos_dados a where a.token = d.token and a.oferta_id = o.id);
  with nuevas as (
    select token, case when count(*) = 1 then min(nombre) || ' tiene una oferta' else 'Hay ' || count(*) || ' ofertas nuevas' end titulo,
      case when count(*) > 1 then (array_agg(nombre order by nombre))[1] || ', ' || (array_agg(nombre order by nombre))[2] || case when count(*) > 2 then ' y más' else '' end
        when bool_and(ve) then min(texto) || '. Hasta el ' || to_char(min(hasta), 'FMDD/FMMM') else 'Entra con Google para verla' end texto
    from t_nuevas group by token),
  ultimas as (
    select d.token, 'Último día: ' || o.texto titulo, l.nombre || '. Termina hoy.' texto
    from recordatorios q join ofertas o on o.id = q.oferta_id and o.estado = 'aprobada' and o.desde + o.dias - 1 = hoy()
      join locales l on l.id = o.local_id join dispositivos d on d.user_id = q.user_id where p_android or d.plataforma = 'web'),
  sueltos as (select d.token, s.titulo, s.texto from avisos_sueltos s join dispositivos d on d.user_id = s.user_id and d.ciudad is not null where p_android or d.plataforma = 'web')
  select coalesce(jsonb_agg(jsonb_build_object('token', d.token, 'plataforma', d.plataforma, 'p256dh', d.p256dh, 'auth', d.auth, 'titulo', x.titulo, 'texto', x.texto)), '[]')
    into r from (select * from nuevas union all select * from ultimas union all select * from sueltos) x join dispositivos d using (token);
  insert into avisos_dados select token, oferta_id from t_nuevas on conflict do nothing;
  update dispositivos set ultimo = now() where token in (select token from t_nuevas);
  delete from recordatorios q using ofertas o where o.id = q.oferta_id and o.desde + o.dias - 1 <= hoy();
  delete from avisos_sueltos where true;
  return r;
end $$;

revoke all on function public.tomar_avisos(boolean) from public, anon, authenticated;
grant execute on function public.tomar_avisos(boolean) to service_role;
revoke all on function public.guardar_aviso(text,text,text,text,text), public.quitar_aviso(text), public.recordar_oferta(uuid,boolean) from public, anon;
grant execute on function public.guardar_aviso(text,text,text,text,text), public.quitar_aviso(text), public.recordar_oferta(uuid,boolean) to authenticated;
grant execute on function public.avisos_disponibles() to anon, authenticated;
