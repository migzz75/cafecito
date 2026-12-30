-- Portal para cafeterías (diciembre de 2026). Ejecutar una vez, después de metricas.sql.
-- El dinero y los estados solo se cambian con funciones: nadie escribe directamente en estas tablas.

create table if not exists public.admins (user_id uuid primary key references auth.users (id) on delete cascade);
create table if not exists public.locales (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  ciudad text not null check (ciudad ~ '^[a-z]{2,30}$'),
  sitio  text not null check (sitio ~ '^[a-z0-9-]{1,60}$'),
  nombre text not null check (char_length(nombre) between 2 and 60),
  prueba text not null default '' check (char_length(prueba) <= 300),  -- cómo demuestra que es su local
  estado text not null default 'pendiente' check (estado in ('pendiente', 'aprobado', 'rechazado')),
  logo   text check (char_length(logo) <= 120),
  saldo  numeric(8,2) not null default 0 check (saldo >= 0),
  creado timestamptz not null default now(),
  unique (user_id, ciudad, sitio)
);
create unique index if not exists locales_un_dueno on public.locales (ciudad, sitio) where estado = 'aprobado';
-- La bienvenida es una vez por cafetería, aunque cambie de cuenta
create table if not exists public.bienvenidas (ciudad text, sitio text, primary key (ciudad, sitio));
create table if not exists public.ofertas (
  id uuid primary key default gen_random_uuid(),
  local_id uuid not null references public.locales (id) on delete cascade,
  texto text not null check (char_length(btrim(texto)) between 3 and 40),
  condiciones text not null default '' check (char_length(condiciones) <= 80),
  imagen smallint not null default 0 check (imagen between 0 and 7),
  desde date not null,
  dias smallint not null check (dias between 1 and 30),
  ambito text not null check (ambito in ('barrio', 'ciudad')),
  primera boolean not null default false,
  precio numeric(8,2) not null,
  logo text,  -- el que tenía el local al enviarla: se revisa junto con la oferta
  estado text not null default 'revision' check (estado in ('revision', 'aprobada', 'rechazada')),
  motivo text not null default '' check (char_length(motivo) <= 200),
  creado timestamptz not null default now()
);
create index if not exists ofertas_local on public.ofertas (local_id, creado desc);

alter table public.admins enable row level security;
alter table public.locales enable row level security;
alter table public.bienvenidas enable row level security;
alter table public.ofertas enable row level security;
revoke all on public.admins, public.locales, public.bienvenidas, public.ofertas from anon, authenticated;
grant select on public.locales, public.ofertas to authenticated;

create or replace function public.es_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from admins where user_id = auth.uid()) $$;
create or replace function public.hoy() returns date language sql stable as $$ select (now() at time zone 'Europe/Madrid')::date $$;

drop policy if exists "locales: los suyos" on public.locales;
create policy "locales: los suyos" on public.locales for select to authenticated using (user_id = auth.uid() or es_admin());
drop policy if exists "ofertas: las suyas" on public.ofertas;
create policy "ofertas: las suyas" on public.ofertas for select to authenticated
  using (es_admin() or exists (select 1 from locales l where l.id = local_id and l.user_id = auth.uid()));

-- Precio sin IVA. Tiene que dar lo mismo que src/portal/precios.ts
create or replace function public.precio_oferta(p_ciudad text, p_dias int, p_ambito text, p_primera boolean) returns numeric
language sql immutable as $$
  select round((case p_ambito when 'barrio' then 1 else 2 end)
    * (case when p_ciudad in ('madrid','barcelona') then 1.5
            when p_ciudad in ('valencia','sevilla','zaragoza','malaga','bilbao') then 1.25
            when p_ciudad in ('estella','toledo','caceres','burgos','leon','girona','tarragona','cadiz','logrono','santiago') then 0.75
            else 1 end)
    * p_dias * (case when p_dias >= 30 then 0.55 when p_dias >= 14 then 0.65 when p_dias >= 7 then 0.75 else 1 end)
    * (case when p_primera then 1.5 else 1 end), 2) $$;

create or replace function public.pedir_local(p_ciudad text, p_sitio text, p_nombre text, p_prueba text) returns uuid
language plpgsql security definer set search_path = public as $$
declare r uuid;
begin
  if not exists (select 1 from auth.users where id = auth.uid() and email is not null and email_confirmed_at is not null) then
    raise exception 'Confirma tu correo antes de seguir.'; end if;
  if (select count(*) from locales where user_id = auth.uid()) >= 10 then raise exception 'Has llegado al máximo de locales.'; end if;
  if exists (select 1 from locales where ciudad = p_ciudad and sitio = p_sitio and estado = 'aprobado') then
    raise exception 'Esa cafetería ya tiene una cuenta.'; end if;
  insert into locales (user_id, ciudad, sitio, nombre, prueba) values (auth.uid(), p_ciudad, p_sitio, btrim(p_nombre), btrim(p_prueba))
    returning id into r;
  return r;
exception when unique_violation then raise exception 'Ya habías pedido esa cafetería.';
end $$;

create or replace function public.poner_logo(p_local uuid, p_logo text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if p_logo is not null and p_logo !~ ('^' || auth.uid()::text || '/[a-z0-9-]{1,60}\.png$') then raise exception 'Logo no válido.'; end if;
  update locales set logo = p_logo where id = p_local and user_id = auth.uid();
  if not found then raise exception 'Ese local no es tuyo.'; end if;
end $$;

create or replace function public.crear_oferta(p_local uuid, p_texto text, p_condiciones text, p_imagen int, p_desde date,
  p_dias int, p_ambito text, p_primera boolean) returns uuid
language plpgsql security definer set search_path = public as $$
declare l locales; p numeric; r uuid;
begin
  select * into l from locales where id = p_local and user_id = auth.uid() and estado = 'aprobado' for update;
  if not found then raise exception 'Todavía no podemos publicar ofertas de este local.'; end if;
  if p_desde < hoy() or p_desde > hoy() + 90 then raise exception 'Elige una fecha entre hoy y los próximos 90 días.'; end if;
  if (select count(*) from ofertas where local_id = p_local and estado = 'revision') >= 5 then raise exception 'Tienes 5 ofertas en revisión. Espera a que las veamos.'; end if;
  if exists (select 1 from ofertas o where o.local_id = p_local and o.estado <> 'rechazada' and o.desde < p_desde + p_dias and p_desde < o.desde + o.dias) then
    raise exception 'Ya tienes otra oferta en esas fechas.'; end if;
  p := precio_oferta(l.ciudad, p_dias, p_ambito, p_primera);
  if p > l.saldo then raise exception 'No tienes saldo suficiente.'; end if;
  if p_primera then
    perform pg_advisory_xact_lock(hashtext('primera:' || l.ciudad));
    if exists (select 1 from ofertas o join locales x on x.id = o.local_id where x.ciudad = l.ciudad and o.primera and o.estado <> 'rechazada'
      and o.desde < p_desde + p_dias and p_desde < o.desde + o.dias) then raise exception 'La primera posición ya está ocupada en esas fechas.'; end if;
  end if;
  update locales set saldo = saldo - p where id = p_local;
  insert into ofertas (local_id, texto, condiciones, imagen, desde, dias, ambito, primera, precio, logo)
    values (p_local, btrim(p_texto), btrim(p_condiciones), p_imagen, p_desde, p_dias, p_ambito, p_primera, p, l.logo) returning id into r;
  return r;
end $$;

create or replace function public.revisar_local(p_local uuid, p_si boolean) returns void
language plpgsql security definer set search_path = public as $$
declare l locales; regalo numeric := 0;
begin
  if not es_admin() then raise exception 'Solo para la revisión.'; end if;
  select * into l from locales where id = p_local and estado = 'pendiente' for update;
  if not found then raise exception 'Ese local ya estaba revisado.'; end if;
  if p_si then
    insert into bienvenidas values (l.ciudad, l.sitio) on conflict do nothing;
    if found then regalo := 20; end if;
  end if;
  update locales set estado = case when p_si then 'aprobado' else 'rechazado' end, saldo = saldo + regalo where id = p_local;
end $$;

create or replace function public.revisar_oferta(p_oferta uuid, p_si boolean, p_motivo text) returns void
language plpgsql security definer set search_path = public as $$
declare o ofertas; d date;
begin
  if not es_admin() then raise exception 'Solo para la revisión.'; end if;
  select * into o from ofertas where id = p_oferta and estado = 'revision' for update;
  if not found then raise exception 'Esa oferta ya estaba revisada.'; end if;
  -- Si se aprueba tarde, empieza hoy: no pierde días pagados. Al moverse no puede pisar a otra
  d := case when p_si then greatest(o.desde, hoy()) else o.desde end;
  if d <> o.desde and exists (select 1 from ofertas x join locales lx on lx.id = x.local_id join locales lo on lo.id = o.local_id
    where x.id <> o.id and x.estado <> 'rechazada' and x.desde < d + o.dias and d < x.desde + x.dias
      and (x.local_id = o.local_id or (x.primera and o.primera and lx.ciudad = lo.ciudad))) then
    raise exception 'Al empezar hoy se cruza con otra oferta. Recházala para devolver el importe.'; end if;
  update ofertas set estado = case when p_si then 'aprobada' else 'rechazada' end, motivo = coalesce(p_motivo, ''),
    desde = d where id = p_oferta;
  if not p_si then update locales set saldo = saldo + o.precio where id = o.local_id; end if;
end $$;

-- Lo único público: qué cafeterías tienen oferta en marcha. En qué consiste solo se ve con cuenta (no anónima):
-- lo decide el servidor, así que no basta con mirar el código de la app.
create or replace function public.ofertas_activas(p_ciudad text)
returns table (id uuid, sitio text, texto text, condiciones text, imagen smallint, hasta date, ambito text, primera boolean, logo text)
language sql stable security definer set search_path = public as $$
  with yo as (select exists (select 1 from auth.users u where u.id = auth.uid() and not coalesce(u.is_anonymous, false)) as ve)
  select o.id, l.sitio, case when ve then o.texto end, case when ve then o.condiciones end, case when ve then o.imagen end,
    o.desde + o.dias - 1, o.ambito, o.primera, o.logo
  from yo, ofertas o join locales l on l.id = o.local_id
  where l.ciudad = p_ciudad and l.estado = 'aprobado' and o.estado = 'aprobada' and hoy() between o.desde and o.desde + o.dias - 1
  order by o.primera desc, md5(o.id::text || hoy()::text) limit 30 $$;

-- Contadores: se añade cuántas veces se ve la oferta en el carrusel
alter table public.metricas drop constraint if exists metricas_tipo_check;
alter table public.metricas add constraint metricas_tipo_check check (tipo in ('vista', 'ficha', 'llegar', 'promo', 'carrusel'));
create or replace function public.contar(eventos jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare ahora timestamp := now() at time zone 'Europe/Madrid';
begin
  if jsonb_typeof(eventos) <> 'array' or jsonb_array_length(eventos) > 200 then return; end if;
  if (select count(*) from metricas where dia = ahora::date) > 100000 then return; end if;
  insert into metricas (ciudad, sitio, dia, hora, tipo, distancia, n)
  select e->>'c', e->>'s', ahora::date, extract(hour from ahora)::smallint, e->>'t', (e->>'d')::smallint, count(*)
  from jsonb_array_elements(eventos) e
  where e->>'c' ~ '^[a-z]{2,30}$' and e->>'s' ~ '^[a-z0-9-]{1,60}$'
    and e->>'t' in ('vista', 'ficha', 'llegar', 'promo', 'carrusel') and e->>'d' ~ '^[0-4]$'
  group by 1, 2, 5, 6
  on conflict (ciudad, sitio, dia, hora, tipo, distancia) do update set n = metricas.n + excluded.n;
end $$;

-- Ya sumado, para no topar con el máximo de filas de la API
create or replace function public.metricas_local(p_local uuid, p_desde date, p_hasta date) returns jsonb
language sql stable security definer set search_path = public as $$
  with m as (select m.* from metricas m join locales l on l.ciudad = m.ciudad and l.sitio = m.sitio
    where l.id = p_local and l.estado = 'aprobado' and (l.user_id = auth.uid() or es_admin())
      and m.dia between p_desde and p_hasta and p_hasta - p_desde <= 92)
  select jsonb_build_object(
    'dias',  (select coalesce(jsonb_agg(x), '[]') from (select dia, tipo, sum(n)::int n from m group by 1, 2) x),
    'horas', (select coalesce(jsonb_agg(x), '[]') from (select hora, tipo, sum(n)::int n from m group by 1, 2) x),
    'dist',  (select coalesce(jsonb_agg(x), '[]') from (select distancia, tipo, sum(n)::int n from m group by 1, 2) x)) $$;

revoke all on function public.pedir_local(text,text,text,text), public.poner_logo(uuid,text), public.revisar_local(uuid,boolean),
  public.crear_oferta(uuid,text,text,int,date,int,text,boolean), public.revisar_oferta(uuid,boolean,text),
  public.metricas_local(uuid,date,date), public.es_admin() from public, anon;
grant execute on function public.pedir_local(text,text,text,text), public.poner_logo(uuid,text), public.revisar_local(uuid,boolean),
  public.crear_oferta(uuid,text,text,int,date,int,text,boolean), public.revisar_oferta(uuid,boolean,text),
  public.metricas_local(uuid,date,date), public.es_admin() to authenticated;
grant execute on function public.ofertas_activas(text) to anon, authenticated;

-- Logos: PNG de hasta 300 KB, cada cuenta en su carpeta
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('logos', 'logos', true, 307200, array['image/png']) on conflict (id) do nothing;
-- Sin borrar ni sobrescribir: así no se puede cambiar un logo ya revisado. Máximo 30 por cuenta
create or replace function public.puede_subir_logo(p_ruta text) returns boolean language sql stable security definer set search_path = public as $$
  select p_ruta ~ ('^' || auth.uid()::text || '/[a-z0-9-]{1,60}\.png$')
    and exists (select 1 from locales where user_id = auth.uid())
    and (select count(*) from storage.objects where bucket_id = 'logos' and name like auth.uid()::text || '/%') < 30 $$;
revoke all on function public.puede_subir_logo(text) from public, anon;
grant execute on function public.puede_subir_logo(text) to authenticated;
drop policy if exists "logos: subir a tu carpeta" on storage.objects;
create policy "logos: subir a tu carpeta" on storage.objects for insert to authenticated
  with check (bucket_id = 'logos' and puede_subir_logo(name));
