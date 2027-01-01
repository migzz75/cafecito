-- =====================================================================
-- PROPUESTA, SIN EJECUTAR (1 ene 2027). Las fechas y los topes los pone el servidor. Se puede repetir.
-- Ejecutar entera, después de todos los demás. No borra ni cambia nada de lo que ya hay. La app funciona igual con ella y sin ella.
-- No se ha podido probar contra una base real: al final hay comprobaciones y cómo deshacerlo.
-- =====================================================================
begin;

-- ---------- Valoraciones: la fecha es la del servidor y hay tope de nuevas al día ----------
create or replace function public.sellar_valoracion() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return new; end if;   -- desde el SQL Editor (p. ej. traspasar-a-cuenta.sql) no se toca nada
  if tg_op = 'UPDATE' then
    new.creado := old.creado; new.cafe_id := old.cafe_id; new.ciudad := old.ciudad; new.user_id := old.user_id;
    return new;
  end if;
  new.creado := now();
  if new.ciudad !~ '^[a-z]{2,30}$' or new.cafe_id !~ '^[a-z0-9-]{1,80}$' then raise exception 'Cafetería no válida.'; end if;
  -- Corregir una que ya existe también pasa por aquí (upsert): esa no cuenta
  if not exists (select 1 from valoraciones where user_id = new.user_id and cafe_id = new.cafe_id)
    and (select count(*) from valoraciones where user_id = new.user_id and creado > now() - interval '1 day') >= 30 then
    raise exception 'Muchas valoraciones en un día. Sigue mañana.'; end if;
  return new;
end $$;
drop trigger if exists valoraciones_sellar on public.valoraciones;
create trigger valoraciones_sellar before insert or update on public.valoraciones for each row execute function public.sellar_valoracion();

-- ---------- Visitas: lo guardado en el móvil se sigue subiendo al entrar, con tope por día real ----------
create or replace function public.apuntar_visitas(p_visitas jsonb) returns int
language plpgsql security definer set search_path = public as $$
declare v jsonb; yo uuid := auth.uid(); d date; n int := 0; quedan int;
begin
  if yo is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Hace falta entrar con Google'; end if;
  if jsonb_typeof(p_visitas) <> 'array' or jsonb_array_length(p_visitas) > 200 then raise exception 'Lista no válida'; end if;
  perform pg_advisory_xact_lock(hashtext(yo::text));
  quedan := 40 - (select count(*) from visitas where user_id = yo and creado > now() - interval '1 day');
  for v in select * from jsonb_array_elements(p_visitas) loop
    exit when n >= quedan;
    continue when coalesce(v->>'ciudad', '') !~ '^[a-z]{2,30}$' or coalesce(v->>'cafe', '') !~ '^[a-z0-9-]{1,80}$';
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

-- ---------- Listas: solo las que existen (las mismas que LISTAS en src/data/articulos.ts) ----------
create or replace function public.completar_reto(p_ciudad text, p_tema text, p_cafes text[], p_del_mes boolean) returns boolean
language plpgsql security definer set search_path = public as $$
declare yo uuid := auth.uid(); distintas int;
begin
  if yo is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Hace falta entrar con Google'; end if;
  if p_tema is null or p_tema not in ('canela','matcha','brunch','insta','portatil','especialidad','tueste','tartaqueso','cookies','terraza') then return false; end if;
  select count(distinct c) into distintas from unnest(p_cafes) c;
  if distintas < 5 or distintas > 10 then return false; end if;
  if (select count(*) from visitas where user_id = yo and ciudad = p_ciudad and cafe_id = any (p_cafes)) < distintas then return false; end if;
  -- El reto del mes ya no existe (lo sustituye retos_defs): p_del_mes se queda solo para la app antigua
  insert into retos (user_id, ciudad, tema, del_mes) values (yo, p_ciudad, p_tema, false) on conflict do nothing;
  return found;
end $$;

-- ---------- Sitios de la gente: la app solo añade y borra, nunca edita ----------
revoke update on public.sitios from authenticated;
create or replace function public.limitar_sitios() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return new; end if;
  new.creado := now();
  if (select count(*) from public.sitios where user_id = new.user_id and creado > now() - interval '1 day') >= 10 then
    raise exception 'Demasiados sitios nuevos hoy. Prueba mañana.';
  end if;
  return new;
end $$;

-- ---------- Fotos: con cuenta y con tope, para que el almacén gratis (1 GB) dure ----------
create or replace function public.puede_subir_foto(p_ruta text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false
    and p_ruta ~ ('^' || auth.uid()::text || '/[A-Za-z0-9-]{1,120}\.jpg$')
    and (select count(*) from storage.objects where bucket_id = 'fotos' and name like auth.uid()::text || '/%' and created_at > now() - interval '1 day') < 20 $$;
revoke all on function public.puede_subir_foto(text) from public, anon;
grant execute on function public.puede_subir_foto(text) to authenticated;
drop policy if exists "fotos: con cuenta y con tope" on storage.objects;
create policy "fotos: con cuenta y con tope" on storage.objects as restrictive for insert to authenticated
  with check (bucket_id <> 'fotos' or public.puede_subir_foto(name));

create or replace function public.sellar_foto() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return new; end if;
  new.creado := now();
  if (select count(*) from fotos where user_id = new.user_id and creado > now() - interval '1 day') >= 20 then raise exception 'Muchas fotos en un día. Sigue mañana.'; end if;
  return new;
end $$;
drop trigger if exists fotos_sellar on public.fotos;
create trigger fotos_sellar before insert on public.fotos for each row execute function public.sellar_foto();

-- ---------- Móviles para avisos: se guardan solo con guardar_aviso(), que ya pone el tope ----------
revoke insert, update on public.dispositivos from authenticated;

commit;
notify pgrst, 'reload schema';

-- Comprobar: las cuatro primeras tienen que dar false y la última, 3
select has_table_privilege('authenticated', 'public.sitios', 'update') as editar_sitios,
  has_table_privilege('authenticated', 'public.dispositivos', 'insert') as guardar_movil_directo,
  has_table_privilege('authenticated', 'public.visitas', 'insert') as apuntar_visita_directo,
  has_function_privilege('anon', 'public.puede_subir_foto(text)', 'execute') as foto_sin_cuenta,
  (select count(*) from pg_trigger where tgname in ('valoraciones_sellar', 'fotos_sellar', 'sitios_limite')) as disparadores;
-- Y en la app: valorar una cafetería, corregirla, subir una foto y añadir y borrar un sitio.

-- Deshacer:
--   drop trigger if exists valoraciones_sellar on public.valoraciones; drop trigger if exists fotos_sellar on public.fotos;
--   drop policy if exists "fotos: con cuenta y con tope" on storage.objects;
--   grant update on public.sitios to authenticated; grant insert, update on public.dispositivos to authenticated;
--   y volver a ejecutar las funciones apuntar_visitas y completar_reto de puntos.sql y limitar_sitios de sitios.sql
