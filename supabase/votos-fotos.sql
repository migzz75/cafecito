-- =====================================================================
-- Cafecito · votar la mejor foto (se puede ejecutar varias veces)
-- La foto más votada de cada sitio es la portada en la lista.
-- =====================================================================

create table if not exists public.fotos_votos (
  foto_id uuid not null references public.fotos (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  creado  timestamptz not null default now(),
  primary key (foto_id, user_id)
);

alter table public.fotos_votos enable row level security;
grant select, insert, delete on public.fotos_votos to authenticated;

drop policy if exists "fotos_votos: cada uno ve los suyos" on public.fotos_votos;
create policy "fotos_votos: cada uno ve los suyos" on public.fotos_votos
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "fotos_votos: cada uno vota" on public.fotos_votos;
create policy "fotos_votos: cada uno vota" on public.fotos_votos
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "fotos_votos: cada uno quita su voto" on public.fotos_votos;
create policy "fotos_votos: cada uno quita su voto" on public.fotos_votos
  for delete to authenticated using (user_id = auth.uid());

-- Fotos visibles con sus votos (sin decir quién votó)
create or replace view public.fotos_ranking
with (security_invoker = false) as
select f.id, f.cafe_id, f.ciudad, f.ruta, f.creado, f.user_id, count(v.foto_id)::int as votos
from public.fotos f
left join public.fotos_votos v on v.foto_id = f.id
where not f.oculta
group by f.id;

grant select on public.fotos_ranking to anon, authenticated;
