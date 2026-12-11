-- Traspasa a una cuenta de Google todo lo que han hecho los usuarios ANÓNIMOS hasta ahora
-- (valoraciones, etiquetas, fotos, votos a fotos, sitios añadidos y denuncias).
-- Se ejecuta a mano en Supabase → SQL Editor, UNA vez.
--
-- Antes:
--   1. Entra en Cafecito con esa cuenta de Google al menos una vez (así existe en auth.users).
--   2. Cambia TU_CORREO por el correo de la cuenta (no lo guardes en el repositorio: es público).
--   3. Ejecuta primero solo el bloque «0. Mirar» para ver qué se va a mover.
--
-- Si varios anónimos valoraron la misma cafetería, se queda la valoración más reciente.

-- 0. Mirar: cuántas cosas tiene cada usuario anónimo
select u.id, u.created_at,
  (select count(*) from public.valoraciones v where v.user_id = u.id) as valoraciones,
  (select count(*) from public.fotos f where f.user_id = u.id) as fotos,
  (select count(*) from public.sitios s where s.user_id = u.id) as sitios
from auth.users u
where u.is_anonymous
order by u.created_at;

-- 1. Traspasar
do $$
declare
  destino uuid := (select id from auth.users where email = 'TU_CORREO' and not is_anonymous);
begin
  if destino is null then
    raise exception 'No existe esa cuenta: entra antes en Cafecito con Google';
  end if;

  create temporary table anonimos on commit drop as
    select id from auth.users where is_anonymous;

  -- Valoraciones: una por cafetería; gana la más reciente (la de la cuenta también compite)
  insert into public.valoraciones (cafe_id, ciudad, user_id, general, cafe, trabajar, trato,
      insta, roll, matcha, precio, creado, actualizado)
    select distinct on (v.cafe_id) v.cafe_id, v.ciudad, destino, v.general, v.cafe, v.trabajar, v.trato,
      v.insta, v.roll, v.matcha, v.precio, v.creado, v.actualizado
    from public.valoraciones v
    where v.user_id in (select id from anonimos)
    order by v.cafe_id, v.actualizado desc
  on conflict (cafe_id, user_id) do update set
    general = excluded.general, cafe = excluded.cafe, trabajar = excluded.trabajar, trato = excluded.trato,
    insta = excluded.insta, roll = excluded.roll, matcha = excluded.matcha, precio = excluded.precio,
    actualizado = excluded.actualizado
    where excluded.actualizado > public.valoraciones.actualizado;
  delete from public.valoraciones where user_id in (select id from anonimos);

  insert into public.etiquetas_gente (cafe_id, ciudad, user_id, tag)
    select cafe_id, ciudad, destino, tag from public.etiquetas_gente where user_id in (select id from anonimos)
  on conflict do nothing;
  delete from public.etiquetas_gente where user_id in (select id from anonimos);

  insert into public.fotos_votos (foto_id, user_id)
    select foto_id, destino from public.fotos_votos where user_id in (select id from anonimos)
  on conflict do nothing;
  delete from public.fotos_votos where user_id in (select id from anonimos);

  insert into public.denuncias (foto_id, user_id)
    select foto_id, destino from public.denuncias where user_id in (select id from anonimos)
  on conflict do nothing;
  delete from public.denuncias where user_id in (select id from anonimos);

  insert into public.denuncias_sitios (sitio_id, user_id)
    select sitio_id, destino from public.denuncias_sitios where user_id in (select id from anonimos)
  on conflict do nothing;
  delete from public.denuncias_sitios where user_id in (select id from anonimos);

  update public.fotos  set user_id = destino where user_id in (select id from anonimos);
  update public.sitios set user_id = destino where user_id in (select id from anonimos);
  -- Los archivos de las fotos siguen en su carpeta antigua; da igual, la foto se sirve por su ruta.
end $$;
