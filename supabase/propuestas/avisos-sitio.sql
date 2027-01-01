-- =====================================================================
-- PROPUESTA, SIN EJECUTAR (1 ene 2027). «¿Ha cerrado o ha cambiado algo?» en la ficha. Se puede repetir. Después de portal.sql (usa hoy()).
-- La app funciona igual sin ella. Al ejecutarla, poner AVISAR = true en src/lib/avisar.ts.
-- No cambia ningún dato: los avisos salen en la revisión del mes y decide una persona.
-- =====================================================================
begin;
create table if not exists public.avisos_sitio (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  ciudad  text not null check (ciudad ~ '^[a-z]{2,30}$'),
  sitio   text not null check (sitio ~ '^[a-z0-9-]{1,60}$'),
  que     text not null check (que in ('cerrado', 'horario', 'otro')),   -- sin texto libre: no hay nada que moderar
  dia     date not null default public.hoy(),
  primary key (user_id, ciudad, sitio, que)
);
alter table public.avisos_sitio enable row level security;
revoke all on public.avisos_sitio from anon, authenticated;

create or replace function public.avisar_sitio(p_ciudad text, p_sitio text, p_que text) returns void
language plpgsql security definer set search_path = public as $$
declare yo uuid := auth.uid();
begin
  if yo is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Hace falta entrar con Google'; end if;
  perform pg_advisory_xact_lock(hashtext(yo::text));
  if (select count(*) from avisos_sitio where user_id = yo and dia = hoy()) >= 10 then raise exception 'Gracias, ya son muchos avisos por hoy. Sigue mañana.'; end if;
  insert into avisos_sitio (user_id, ciudad, sitio, que) values (yo, p_ciudad, p_sitio, p_que)
    on conflict (user_id, ciudad, sitio, que) do update set dia = excluded.dia;
end $$;
revoke all on function public.avisar_sitio(text, text, text) from public, anon;
grant execute on function public.avisar_sitio(text, text, text) to authenticated;

-- Lo que lee la revisión del mes con la clave pública: cuánta gente, nunca quién
create or replace function public.avisos_sitio_resumen() returns table (ciudad text, sitio text, que text, personas bigint, ultimo date)
language sql stable security definer set search_path = public as $$
  select ciudad, sitio, que, count(*), max(dia) from avisos_sitio where dia > hoy() - 60 group by 1, 2, 3 order by 4 desc, 5 desc limit 200 $$;
revoke all on function public.avisos_sitio_resumen() from public;
grant execute on function public.avisos_sitio_resumen() to anon, authenticated;
commit;
notify pgrst, 'reload schema';
-- Deshacer: drop function public.avisar_sitio(text, text, text), public.avisos_sitio_resumen(); drop table public.avisos_sitio;
