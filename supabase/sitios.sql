-- =====================================================================
-- Cafecito · sitios que añade la gente (se puede ejecutar varias veces)
-- Se publican al momento; con 3 denuncias de personas distintas se ocultan solos.
-- =====================================================================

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
