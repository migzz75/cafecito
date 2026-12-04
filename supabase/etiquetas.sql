-- =====================================================================
-- Cafecito · nota de matcha y etiquetas que confirma la gente (se puede ejecutar varias veces)
-- =====================================================================

-- Nota de matcha en las valoraciones
alter table public.valoraciones add column if not exists matcha smallint check (matcha between 1 and 5);

drop view if exists public.resumen_valoraciones;
create view public.resumen_valoraciones
with (security_invoker = false) as
select
  cafe_id,
  ciudad,
  count(*)::int                                    as votos,
  round(avg(general), 2)                           as general,
  round(avg(cafe), 2)                              as cafe,
  round(avg(trabajar), 2)                          as trabajar,
  round(avg(trato), 2)                             as trato,
  round(avg(insta), 2)                             as insta,
  round(avg(roll), 2)                              as roll,
  round(avg(matcha), 2)                            as matcha,
  count(precio)::int                               as precios,
  percentile_cont(0.5) within group (order by precio) as precio_mediano
from public.valoraciones
group by cafe_id, ciudad;

grant select on public.resumen_valoraciones to anon, authenticated;

-- «¿Qué tienen?»: cada persona marca lo que ha visto en el sitio (matcha, leche vegetal, cookies…)
create table if not exists public.etiquetas_gente (
  cafe_id text not null,
  ciudad  text not null default 'pamplona',
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  tag     text not null check (tag ~ '^[a-z]{2,20}$'),
  creado  timestamptz not null default now(),
  primary key (cafe_id, user_id, tag)
);

alter table public.etiquetas_gente enable row level security;
grant select, insert, delete on public.etiquetas_gente to authenticated;

drop policy if exists "etiquetas: cada uno ve las suyas" on public.etiquetas_gente;
create policy "etiquetas: cada uno ve las suyas" on public.etiquetas_gente
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "etiquetas: cada uno marca las suyas" on public.etiquetas_gente;
create policy "etiquetas: cada uno marca las suyas" on public.etiquetas_gente
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "etiquetas: cada uno quita las suyas" on public.etiquetas_gente;
create policy "etiquetas: cada uno quita las suyas" on public.etiquetas_gente
  for delete to authenticated using (user_id = auth.uid());

-- Recuento público, sin decir quién marcó
create or replace view public.resumen_etiquetas
with (security_invoker = false) as
select cafe_id, ciudad, tag, count(*)::int as votos
from public.etiquetas_gente
group by cafe_id, ciudad, tag;

grant select on public.resumen_etiquetas to anon, authenticated;
