-- =====================================================================
-- Cafecito · catas de los muy cafeteros (se puede ejecutar varias veces). Después de puntos.sql y portal.sql.
-- Solo opciones cerradas, sin texto libre: no hay nada que moderar. Los cafés rotan, así que lo que se enseña caduca a los 60 días.
-- Las listas tienen que ser las mismas que en src/data/catas.ts
-- =====================================================================

create table if not exists public.catas (
  id      uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  ciudad  text not null check (ciudad ~ '^[a-z]{2,30}$'),
  cafe_id text not null check (length(cafe_id) between 1 and 80),
  dia     date not null default public.hoy(),
  origen  text check (origen in ('etiopia','colombia','kenia','brasil','guatemala','costarica','honduras','peru','ruanda','burundi','elsalvador','panama','mexico','nicaragua','indonesia','mezcla')),
  metodo  text check (metodo in ('espresso','leche','v60','aeropress','jarra','coldbrew')),
  sabores text[] not null default '{}' check (sabores <@ array['afrutado','floral','citrico','chocolate','frutossecos','caramelo']),
  primera boolean not null default false,     -- nadie había apuntado ese origen allí este mes
  creado  timestamptz not null default now(),
  -- Varios cafés por visita: uno por origen y día (repetirlo lo corrige)
  unique nulls not distinct (user_id, ciudad, cafe_id, dia, origen)
);
create index if not exists catas_ciudad_dia on public.catas (ciudad, dia);

alter table public.catas enable row level security;
revoke all on public.catas from anon, authenticated;
grant select, delete on public.catas to authenticated;
drop policy if exists "catas: cada uno lee las suyas" on public.catas;
create policy "catas: cada uno lee las suyas" on public.catas for select to authenticated using (user_id = auth.uid());
drop policy if exists "catas: cada uno borra las suyas" on public.catas;
create policy "catas: cada uno borra las suyas" on public.catas for delete to authenticated using (user_id = auth.uid());

-- apuntar_cata() y catas_ciudad() están en tostadores.sql, que se ejecuta después de retos.sql
-- mis_puntos() está en retos.sql, que se ejecuta después
