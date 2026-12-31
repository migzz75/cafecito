-- =====================================================================
-- Cafecito · puntos de cafetero (se puede ejecutar varias veces)
-- Pegar entero en Supabase → SQL Editor → Run.
-- Guarda en qué cafeterías has estado (cuál y qué día, nunca tu posición) y qué listas has completado. Los puntos se calculan aquí.
-- Lo de «estar allí» lo comprueba el móvil y se podría falsear: hay topes al día y no se dan premios con valor en dinero.
-- =====================================================================

create table if not exists public.visitas (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  cafe_id text not null check (length(cafe_id) between 1 and 80),
  ciudad  text not null check (length(ciudad) between 1 and 40),
  dia     date not null default current_date,
  primera boolean not null default false,      -- nadie la había visitado antes con Cafecito
  creado  timestamptz not null default now(),
  primary key (user_id, ciudad, cafe_id)
);
create index if not exists visitas_cafe on public.visitas (ciudad, cafe_id);

create table if not exists public.retos (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  ciudad  text not null check (length(ciudad) between 1 and 40),
  tema    text not null check (length(tema) between 1 and 40),
  del_mes boolean not null default false,      -- era el reto del mes y se completó dentro del mes
  creado  timestamptz not null default now(),
  primary key (user_id, ciudad, tema)
);

alter table public.visitas enable row level security;
alter table public.retos enable row level security;

-- Cada cual lee y borra lo suyo. Apuntar, solo con las funciones de abajo, que ponen los topes.
revoke all on public.visitas, public.retos from anon, authenticated;
grant select, delete on public.visitas, public.retos to authenticated;
drop policy if exists "visitas: cada uno lee las suyas" on public.visitas;
create policy "visitas: cada uno lee las suyas" on public.visitas for select to authenticated using (user_id = auth.uid());
drop policy if exists "visitas: cada uno borra las suyas" on public.visitas;
create policy "visitas: cada uno borra las suyas" on public.visitas for delete to authenticated using (user_id = auth.uid());
drop policy if exists "retos: cada uno lee los suyos" on public.retos;
create policy "retos: cada uno lee los suyos" on public.retos for select to authenticated using (user_id = auth.uid());
drop policy if exists "retos: cada uno borra los suyos" on public.retos;
create policy "retos: cada uno borra los suyos" on public.retos for delete to authenticated using (user_id = auth.uid());

-- ---------- Apuntar visitas: [{"ciudad":"pamplona","cafe":"claro","dia":"2027-01-03"}, …] ----------
create or replace function public.apuntar_visitas(p_visitas jsonb) returns int
language plpgsql security definer set search_path = public as $$
declare v jsonb; yo uuid := auth.uid(); d date; n int := 0;
begin
  if yo is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Hace falta entrar con Google'; end if;
  if jsonb_typeof(p_visitas) <> 'array' or jsonb_array_length(p_visitas) > 200 then raise exception 'Lista no válida'; end if;
  perform pg_advisory_xact_lock(hashtext(yo::text));
  for v in select * from jsonb_array_elements(p_visitas) loop
    d := (v->>'dia')::date;
    -- Se admiten las guardadas en el móvil antes de entrar, hasta hace dos meses; como mucho 8 cafeterías por día
    continue when d is null or d > current_date + 1 or d < current_date - 60;
    continue when (select count(*) from visitas where user_id = yo and dia = d) >= 8;
    insert into visitas (user_id, ciudad, cafe_id, dia, primera)
    values (yo, v->>'ciudad', v->>'cafe', d, not exists (select 1 from visitas x where x.ciudad = v->>'ciudad' and x.cafe_id = v->>'cafe'))
    on conflict do nothing;
    if found then n := n + 1; end if;
  end loop;
  return n;
end $$;

-- ---------- Completar una lista: hay que haber estado en todas ----------
create or replace function public.completar_reto(p_ciudad text, p_tema text, p_cafes text[], p_del_mes boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare yo uuid := auth.uid(); distintas int;
begin
  if yo is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Hace falta entrar con Google'; end if;
  select count(distinct c) into distintas from unnest(p_cafes) c;
  if distintas < 5 or distintas > 10 then return false; end if;
  if (select count(*) from visitas where user_id = yo and ciudad = p_ciudad and cafe_id = any (p_cafes)) < distintas then return false; end if;
  insert into retos (user_id, ciudad, tema, del_mes) values (yo, p_ciudad, p_tema, coalesce(p_del_mes, false)) on conflict do nothing;
  return found;
end $$;

-- ---------- Mis puntos ----------
-- Valorar 10 (+10 si eres quien la estrena) · decir lo que cuesta el café +5 (+10 si nadie lo había dicho)
-- Visitar 20 (+10 si la estrenas) · completar una lista 150 · completar el reto del mes 300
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
     ret as (select count(*) n, count(*) filter (where del_mes) m from retos where user_id = auth.uid())
  select jsonb_build_object('puntos', val.n * 10 + val.p * 10 + val.c * 5 + val.pc * 10 + vis.n * 20 + vis.p * 10 + ret.n * 150 + ret.m * 150,
    'valoraciones', val.n, 'visitas', vis.n, 'retos', ret.n) from val, vis, ret;
$$;

revoke all on function public.apuntar_visitas(jsonb), public.completar_reto(text, text, text[], boolean), public.mis_puntos() from public, anon;
grant execute on function public.apuntar_visitas(jsonb), public.completar_reto(text, text, text[], boolean), public.mis_puntos() to authenticated;
