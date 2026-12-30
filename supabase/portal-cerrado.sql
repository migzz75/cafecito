-- Portal cerrado (30 dic 2026): de momento solo la administración puede añadir cafeterías. Ejecutar después de portal.sql.
-- Para abrirlo por invitación habrá que cambiar la primera comprobación.
create or replace function public.pedir_local(p_ciudad text, p_sitio text, p_nombre text, p_prueba text) returns uuid
language plpgsql security definer set search_path = public as $$
declare r uuid;
begin
  if not es_admin() then raise exception 'El alta de cafeterías todavía no está abierta.'; end if;
  if (select count(*) from locales where user_id = auth.uid()) >= 10 then raise exception 'Has llegado al máximo de locales.'; end if;
  if exists (select 1 from locales where ciudad = p_ciudad and sitio = p_sitio and estado = 'aprobado') then
    raise exception 'Esa cafetería ya tiene una cuenta.'; end if;
  insert into locales (user_id, ciudad, sitio, nombre, prueba) values (auth.uid(), p_ciudad, p_sitio, btrim(p_nombre), btrim(p_prueba))
    returning id into r;
  return r;
exception when unique_violation then raise exception 'Ya habías pedido esa cafetería.';
end $$;
