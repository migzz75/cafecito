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
  precio     numeric(4,2) check (precio between 0.5 and 9.99),   -- lo que pagó por un café con leche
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



create table if not exists public.sitios (
  id          uuid        primary key default gen_random_uuid(),
  ciudad      text        not null default 'pamplona',
  nombre      text        not null check (char_length(nombre) between 2 and 60),
  zona        text        not null default '' check (char_length(zona) <= 40),
  direccion   text        not null default '' check (char_length(direccion) <= 80),
  lat         double precision not null check (lat between -90 and 90),
  lng         double precision not null check (lng between -180 and 180),
  precio      numeric(4,2) check (precio between 0.5 and 9.99),   -- café con leche
  tags        text[]      not null default '{}' check (cardinality(tags) <= 11),
  descripcion text        not null default '' check (char_length(descripcion) <= 280),
  user_id     uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  creado      timestamptz not null default now(),
  oculta      boolean     not null default false
);
create index if not exists sitios_ciudad on public.sitios (ciudad, creado desc);

alter table public.sitios enable row level security;

grant select on public.sitios to anon, authenticated;
grant insert, update, delete on public.sitios to authenticated;

drop policy if exists "sitios: todos ven los visibles" on public.sitios;
create policy "sitios: todos ven los visibles" on public.sitios
  for select to anon, authenticated using (not oculta or user_id = auth.uid());

drop policy if exists "sitios: cada uno añade los suyos" on public.sitios;
create policy "sitios: cada uno añade los suyos" on public.sitios
  for insert to authenticated with check (user_id = auth.uid() and not oculta);

drop policy if exists "sitios: cada uno cambia los suyos" on public.sitios;
create policy "sitios: cada uno cambia los suyos" on public.sitios
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid() and not oculta);

drop policy if exists "sitios: cada uno borra los suyos" on public.sitios;
create policy "sitios: cada uno borra los suyos" on public.sitios
  for delete to authenticated using (user_id = auth.uid());

-- Máximo 10 sitios nuevos por persona y día, para frenar el spam
create or replace function public.limitar_sitios() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.sitios where user_id = new.user_id and creado > now() - interval '1 day') >= 10 then
    raise exception 'Demasiados sitios nuevos hoy. Prueba mañana.';
  end if;
  return new;
end $$;

drop trigger if exists sitios_limite on public.sitios;
create trigger sitios_limite before insert on public.sitios
  for each row execute function public.limitar_sitios();

-- Denuncias de sitios
create table if not exists public.denuncias_sitios (
  sitio_id uuid not null references public.sitios (id) on delete cascade,
  user_id  uuid not null default auth.uid() references auth.users (id) on delete cascade,
  creado   timestamptz not null default now(),
  primary key (sitio_id, user_id)
);

alter table public.denuncias_sitios enable row level security;
grant insert on public.denuncias_sitios to authenticated;

drop policy if exists "denuncias_sitios: cada uno una vez" on public.denuncias_sitios;
create policy "denuncias_sitios: cada uno una vez" on public.denuncias_sitios
  for insert to authenticated with check (user_id = auth.uid());

create or replace function public.ocultar_sitio_denunciado() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.denuncias_sitios where sitio_id = new.sitio_id) >= 3 then
    update public.sitios set oculta = true where id = new.sitio_id;
  end if;
  return new;
end $$;

drop trigger if exists denuncias_sitios_ocultar on public.denuncias_sitios;
create trigger denuncias_sitios_ocultar after insert on public.denuncias_sitios
  for each row execute function public.ocultar_sitio_denunciado();

-- Instagram del sitio (usuario sin @)
alter table public.sitios add column if not exists instagram text check (instagram ~ '^[A-Za-z0-9._]{1,30}$');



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
