-- =====================================================================
-- Cafecito · esquema de Supabase
-- Pegar entero en Supabase → SQL Editor → Run (se puede ejecutar varias veces).
-- Antes: Authentication → Sign In / Providers → activar «Anonymous sign-ins».
-- =====================================================================

-- ---------- Valoraciones: una por persona (usuario anónimo) y cafetería ----------
create table if not exists public.valoraciones (
  cafe_id    text        not null,
  ciudad     text        not null default 'pamplona',
  user_id    uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  general    smallint    not null check (general between 1 and 5),
  cafe       smallint    check (cafe between 1 and 5),
  trabajar   smallint    check (trabajar between 1 and 5),
  trato      smallint    check (trato between 1 and 5),
  insta      smallint    check (insta between 1 and 5),
  roll       smallint    check (roll between 1 and 5),
  precio     numeric(4,2) check (precio between 0.5 and 9.99),
  creado     timestamptz not null default now(),
  actualizado timestamptz not null default now(),
  primary key (cafe_id, user_id)
);

alter table public.valoraciones enable row level security;

drop policy if exists "valoraciones: cada uno lee las suyas" on public.valoraciones;
create policy "valoraciones: cada uno lee las suyas" on public.valoraciones
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "valoraciones: cada uno crea las suyas" on public.valoraciones;
create policy "valoraciones: cada uno crea las suyas" on public.valoraciones
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "valoraciones: cada uno cambia las suyas" on public.valoraciones;
create policy "valoraciones: cada uno cambia las suyas" on public.valoraciones
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Permisos de la API (el proyecto no los da solos a las tablas nuevas). RLS decide qué fila puede tocar cada uno.
grant select, insert, update on public.valoraciones to authenticated;

-- Resumen público por cafetería: medias, número de votos y precio mediano que pagó la gente.
-- No expone quién votó.
create or replace view public.resumen_valoraciones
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
  count(precio)::int                               as precios,
  percentile_cont(0.5) within group (order by precio) as precio_mediano
from public.valoraciones
group by cafe_id, ciudad;

grant select on public.resumen_valoraciones to anon, authenticated;

-- ---------- Fotos ----------
create table if not exists public.fotos (
  id       uuid        primary key default gen_random_uuid(),
  cafe_id  text        not null,
  ciudad   text        not null default 'pamplona',
  user_id  uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  ruta     text        not null,           -- ruta dentro del bucket «fotos»
  creado   timestamptz not null default now(),
  oculta   boolean     not null default false
);
create index if not exists fotos_cafe on public.fotos (cafe_id, creado desc);

alter table public.fotos enable row level security;

grant select on public.fotos to anon, authenticated;
grant insert, delete on public.fotos to authenticated;

drop policy if exists "fotos: todos ven las visibles" on public.fotos;
create policy "fotos: todos ven las visibles" on public.fotos
  for select to anon, authenticated using (not oculta or user_id = auth.uid());

drop policy if exists "fotos: cada uno sube las suyas" on public.fotos;
create policy "fotos: cada uno sube las suyas" on public.fotos
  for insert to authenticated
  with check (user_id = auth.uid() and not oculta and ruta like auth.uid()::text || '/%');

drop policy if exists "fotos: cada uno borra las suyas" on public.fotos;
create policy "fotos: cada uno borra las suyas" on public.fotos
  for delete to authenticated using (user_id = auth.uid());

-- ---------- Denuncias: con 3 personas distintas, la foto se oculta sola ----------
create table if not exists public.denuncias (
  foto_id uuid not null references public.fotos (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  creado  timestamptz not null default now(),
  primary key (foto_id, user_id)
);

alter table public.denuncias enable row level security;

grant insert on public.denuncias to authenticated;

drop policy if exists "denuncias: cada uno denuncia una vez" on public.denuncias;
create policy "denuncias: cada uno denuncia una vez" on public.denuncias
  for insert to authenticated with check (user_id = auth.uid());

create or replace function public.ocultar_si_denunciada() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.denuncias where foto_id = new.foto_id) >= 3 then
    update public.fotos set oculta = true where id = new.foto_id;
  end if;
  return new;
end $$;

drop trigger if exists denuncias_ocultar on public.denuncias;
create trigger denuncias_ocultar after insert on public.denuncias
  for each row execute function public.ocultar_si_denunciada();

-- ---------- Almacén de fotos (público para leer, 3 MB, solo imágenes) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos', 'fotos', true, 3145728, array['image/jpeg', 'image/webp'])
on conflict (id) do update
  set public = true, file_size_limit = 3145728, allowed_mime_types = array['image/jpeg', 'image/webp'];

drop policy if exists "fotos: subir a tu carpeta" on storage.objects;
create policy "fotos: subir a tu carpeta" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "fotos: borrar de tu carpeta" on storage.objects;
create policy "fotos: borrar de tu carpeta" on storage.objects
  for delete to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
