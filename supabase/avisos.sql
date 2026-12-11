-- Cafecito · móviles a los que se puede avisar (notificaciones push con Firebase). Se puede ejecutar varias veces.
create table if not exists public.dispositivos (
  token       text        primary key,
  user_id     uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  plataforma  text        not null default 'android' check (plataforma in ('android', 'web')),
  creado      timestamptz not null default now(),
  actualizado timestamptz not null default now()
);
create index if not exists dispositivos_usuario on public.dispositivos (user_id);

alter table public.dispositivos enable row level security;
grant select, insert, update, delete on public.dispositivos to authenticated;

-- Cada uno ve, guarda y borra solo sus móviles (la función que envía usa la service role)
drop policy if exists "dispositivos: cada uno los suyos (ver)" on public.dispositivos;
create policy "dispositivos: cada uno los suyos (ver)" on public.dispositivos
  for select to authenticated using (user_id = auth.uid());
drop policy if exists "dispositivos: cada uno los suyos (alta)" on public.dispositivos;
create policy "dispositivos: cada uno los suyos (alta)" on public.dispositivos
  for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "dispositivos: cada uno los suyos (cambio)" on public.dispositivos;
create policy "dispositivos: cada uno los suyos (cambio)" on public.dispositivos
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "dispositivos: cada uno los suyos (baja)" on public.dispositivos;
create policy "dispositivos: cada uno los suyos (baja)" on public.dispositivos
  for delete to authenticated using (user_id = auth.uid());
