-- =====================================================================
-- Cafecito · retos (se puede ejecutar varias veces). Después de puntos.sql y catas.sql.
-- Cada reto es una fila: para añadir uno especial basta con insertarla aquí, sin publicar la app.
--   orden   posición en el camino; los especiales (con fechas) salen los primeros mientras duran
--   medida  qué se cuenta (ver avance_reto) · meta cuántos · premio puntos
--   desde / hasta  solo en los especiales: cuentan únicamente lo hecho esos días, y los puntos se quedan para siempre
-- =====================================================================

create table if not exists public.retos_defs (
  id     text primary key check (id ~ '^[a-z0-9-]{1,40}$'),
  orden  int  not null,
  titulo text not null check (length(titulo) between 3 and 60),
  pista  text not null check (length(pista) between 3 and 120),
  medida text not null check (medida in ('valorar','precio','visitar','temprano','catas','espresso','origenes','metodos','ciudades','fotos','estrenar','rolls','matchas')),
  meta   int  not null check (meta between 1 and 100),
  premio int  not null check (premio between 1 and 1000),
  desde  date, hasta date,
  check ((desde is null) = (hasta is null) and (hasta >= desde or hasta is null))
);
alter table public.retos_defs enable row level security;
revoke all on public.retos_defs from anon, authenticated;
grant select on public.retos_defs to anon, authenticated;
drop policy if exists "retos_defs: se ven los que tocan" on public.retos_defs;
create policy "retos_defs: se ven los que tocan" on public.retos_defs for select to anon, authenticated using (desde is null or public.hoy() between desde and hasta);

insert into public.retos_defs (id, orden, titulo, pista, medida, meta, premio) values
  ('valora-3',    10, 'Valora 3 cafeterías', 'Empieza por las que ya conoces', 'valorar', 3, 50),
  ('precio-3',    20, 'Di lo que cuesta el café en 3 sitios', 'Se pone al valorar, y ayuda a todo el mundo', 'precio', 3, 50),
  ('visita-1',    30, 'Estrena el «Estoy aquí»', 'Púlsalo en la ficha cuando estés en una cafetería', 'visitar', 1, 30),
  ('fotos-2',     40, 'Sube fotos de 2 cafeterías', 'La taza, el local o lo que te pidas', 'fotos', 2, 50),
  ('rolls-3',     50, 'Prueba 3 cinnamon rolls', 'Ponles nota al valorar cada cafetería', 'rolls', 3, 60),
  ('origenes-3',  60, 'Prueba café de 3 orígenes', 'Etiopía, Brasil, Colombia… Apúntalos en «Cata»', 'origenes', 3, 100),
  ('visita-5',    70, 'Visita 5 cafeterías', 'Pulsa «Estoy aquí» en cada una', 'visitar', 5, 100),
  ('valora-10',   80, 'Valora 10 cafeterías', 'Con tres por semana lo tienes en un mes', 'valorar', 10, 150),
  ('estrena-3',   90, 'Estrena 3 cafeterías', 'Valora alguna que aún no haya valorado nadie', 'estrenar', 3, 100),
  ('matchas-3',  100, 'Prueba 3 matchas', 'Ponles nota al valorar cada cafetería', 'matchas', 3, 60),
  ('ciudades-3', 110, 'Toma café en 3 ciudades', 'Cuenta cualquiera donde valores o visites', 'ciudades', 3, 150),
  ('metodos-4',  120, 'Prueba 4 preparaciones', 'Espresso, V60, cold brew… Apúntalas en «Cata»', 'metodos', 4, 100),
  ('visita-15',  130, 'Visita 15 cafeterías', 'Pulsa «Estoy aquí» en cada una', 'visitar', 15, 250),
  ('valora-25',  140, 'Valora 25 cafeterías', 'Ya tienes criterio de sobra', 'valorar', 25, 300),
  ('origenes-8', 150, 'Prueba café de 8 orígenes', 'Tu mapa se va tostando', 'origenes', 8, 300),
  ('ciudades-8', 160, 'Toma café en 8 ciudades', 'Cafecito te acompaña de viaje', 'ciudades', 8, 400),
  ('visita-40',  170, 'Visita 40 cafeterías', 'Pulsa «Estoy aquí» en cada una', 'visitar', 40, 500),
  ('valora-50',  180, 'Valora 50 cafeterías', 'Media ciudad se fía de ti', 'valorar', 50, 500),
  ('origenes-15',190, 'Completa el pasaporte: 15 orígenes', 'De Etiopía a Indonesia', 'origenes', 15, 800)
on conflict (id) do update set orden = excluded.orden, titulo = excluded.titulo, pista = excluded.pista, medida = excluded.medida, meta = excluded.meta, premio = excluded.premio;

-- Especiales de 2027
insert into public.retos_defs (id, orden, titulo, pista, medida, meta, premio, desde, hasta) values
  ('27-enero',      1, 'Propósito de enero: 3 cafeterías nuevas', 'Valora tres que no tuvieras valoradas', 'valorar', 3, 100, '2027-01-01', '2027-01-31'),
  ('27-valentin',   1, 'Cita cafetera', 'Pulsa «Estoy aquí» en una cafetería. Con pareja, amigos o un libro', 'visitar', 1, 50, '2027-02-12', '2027-02-14'),
  ('27-madrugador', 1, 'Café madrugador', 'Pulsa «Estoy aquí» en una cafetería antes de las 9:00', 'temprano', 1, 60, '2027-03-01', '2027-03-14'),
  ('27-primavera',  1, 'Primavera de terraza: visita 3 cafeterías', 'Pulsa «Estoy aquí» en cada una', 'visitar', 3, 100, '2027-04-05', '2027-05-02'),
  ('27-verano',     1, 'Café de vacaciones: 2 ciudades', 'Valora o visita cafeterías en dos ciudades este verano', 'ciudades', 2, 150, '2027-07-01', '2027-08-31'),
  ('27-dia-cafe',   1, 'Hoy es el Día Internacional del Café', 'Celébralo apuntando una cata', 'catas', 1, 100, '2027-10-01', '2027-10-01'),
  ('27-canela',     2, 'En Suecia es el día del bollo de canela', 'Valora un cinnamon roll', 'rolls', 1, 60, '2027-10-02', '2027-10-04'),
  ('27-espresso',   1, 'Día del Espresso', 'Tómate uno y apúntalo en «Cata»', 'espresso', 1, 60, '2027-11-22', '2027-11-28'),
  ('27-navidad',    1, 'Ruta de Navidad: visita 3 cafeterías', 'Pulsa «Estoy aquí» en cada una', 'visitar', 3, 100, '2027-12-01', '2027-12-31')
on conflict (id) do update set orden = excluded.orden, titulo = excluded.titulo, pista = excluded.pista, medida = excluded.medida, meta = excluded.meta, premio = excluded.premio, desde = excluded.desde, hasta = excluded.hasta;

-- ---------- Cuánto lleva una persona de una medida, entre dos fechas ----------
create or replace function public.avance_reto(p_yo uuid, p_medida text, p_desde date, p_hasta date) returns int
language sql stable security definer set search_path = public as $$
  with v as (
    -- Como mucho cuentan 10 valoraciones al día
    select * from (select x.*, (creado at time zone 'Europe/Madrid')::date d, row_number() over (partition by (creado at time zone 'Europe/Madrid')::date order by creado) k
      from valoraciones x where user_id = p_yo) t where k <= 10 and d between coalesce(p_desde, '-infinity') and coalesce(p_hasta, 'infinity')
  ), s as (select * from visitas where user_id = p_yo and dia between coalesce(p_desde, '-infinity') and coalesce(p_hasta, 'infinity')),
     c as (select * from catas where user_id = p_yo and dia between coalesce(p_desde, '-infinity') and coalesce(p_hasta, 'infinity'))
  select (case p_medida
    when 'valorar'  then (select count(*) from v)
    when 'precio'   then (select count(precio) from v)
    when 'rolls'    then (select count(roll) from v)
    when 'matchas'  then (select count(matcha) from v)
    when 'estrenar' then (select count(*) from v where not exists (select 1 from valoraciones o where o.ciudad = v.ciudad and o.cafe_id = v.cafe_id and o.creado < v.creado))
    when 'visitar'  then (select count(*) from s)
    when 'temprano' then (select count(*) from s where (creado at time zone 'Europe/Madrid')::time between '05:00' and '09:00' and (creado at time zone 'Europe/Madrid')::date = dia)
    when 'catas'    then (select count(*) from c)
    when 'espresso' then (select count(*) from c where metodo = 'espresso')
    when 'origenes' then (select count(distinct origen) from c where origen <> 'mezcla')
    when 'metodos'  then (select count(distinct metodo) from c)
    when 'ciudades' then (select count(*) from (select ciudad from v union select ciudad from s union select ciudad from c) z)
    when 'fotos'    then (select count(distinct (ciudad, cafe_id)) from fotos where user_id = p_yo and not oculta
      and (creado at time zone 'Europe/Madrid')::date between coalesce(p_desde, '-infinity') and coalesce(p_hasta, 'infinity'))
    else 0 end)::int $$;
revoke all on function public.avance_reto(uuid, text, date, date) from public, anon, authenticated;

-- ---------- Mis puntos ----------
-- Valorar 10 (+10 si eres quien la estrena) · decir lo que cuesta el café +5 (+10 si nadie lo había dicho)
-- Apuntar una cata 15 (+10 si nadie había apuntado ese origen allí este mes) · visitar 20 (+10 si la estrenas)
-- Completar una lista 150 · los retos, lo que diga cada uno en retos_defs
create or replace function public.mis_puntos() returns jsonb
language sql stable security definer set search_path = public as $$
  with mias as (
    -- Dan puntos las 10 primeras valoraciones de cada día
    select v.*, row_number() over (partition by creado::date order by creado) k from valoraciones v where user_id = auth.uid()
  ), val as (
    select count(*) n, count(precio) c,
      count(*) filter (where not exists (select 1 from valoraciones o where o.ciudad = m.ciudad and o.cafe_id = m.cafe_id and o.creado < m.creado)) p,
      count(precio) filter (where not exists (select 1 from valoraciones o where o.ciudad = m.ciudad and o.cafe_id = m.cafe_id and o.precio is not null and o.creado < m.creado)) pc
    from mias m where k <= 10
  ), vis as (select count(*) n, count(*) filter (where primera) p from visitas where user_id = auth.uid()),
     cat as (select count(*) n, count(*) filter (where primera) p, count(distinct origen) filter (where origen <> 'mezcla') pa from catas where user_id = auth.uid()),
     lis as (select count(*) n, count(*) filter (where del_mes) m from retos where user_id = auth.uid()),
     r as (select id, meta, premio, avance_reto(auth.uid(), medida, desde, hasta) a from retos_defs where auth.uid() is not null and (desde is null or desde <= hoy())),
     ret as (select coalesce(sum(premio) filter (where a >= meta), 0) p, coalesce(jsonb_object_agg(id, a), '{}') j from r)
  select jsonb_build_object('puntos', val.n * 10 + val.p * 10 + val.c * 5 + val.pc * 10 + vis.n * 20 + vis.p * 10 + cat.n * 15 + cat.p * 10 + lis.n * 150 + lis.m * 150 + ret.p,
    'valoraciones', val.n, 'visitas', vis.n, 'catas', cat.n, 'paises', cat.pa, 'retos', lis.n, 'avances', ret.j) from val, vis, cat, lis, ret;
$$;
revoke all on function public.mis_puntos() from public, anon;
grant execute on function public.mis_puntos() to authenticated;
