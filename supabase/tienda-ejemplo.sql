-- Tienda de ejemplo para enseñar el portal. Antes: Authentication → Users → Add user, con el correo ejemplo@cafecito.test, tu contraseña y «Auto Confirm User».
-- El local es inventado y está en una ciudad que no existe en la app («ejemplo»): ni él ni sus ofertas salen a la gente, y nadie recibe avisos.
-- Se puede ejecutar varias veces: deja la tienda como nueva.
do $$
declare u uuid; l uuid;
begin
  select id into u from auth.users where email = 'ejemplo@cafecito.test';
  if u is null then raise exception 'Primero crea el usuario ejemplo@cafecito.test en Authentication → Users'; end if;
  delete from public.locales where ciudad = 'ejemplo' and sitio = 'cafe-luna';   -- borra también sus ofertas
  delete from public.metricas where ciudad = 'ejemplo' and sitio = 'cafe-luna';
  insert into public.locales (user_id, ciudad, sitio, nombre, prueba, estado, saldo)
    values (u, 'ejemplo', 'cafe-luna', 'Café Luna', 'Local inventado para enseñar el portal', 'aprobado', 50) returning id into l;
  insert into public.ofertas (local_id, texto, condiciones, imagen, desde, dias, ambito, precio, estado) values
    (l, '2x1 en matcha', 'De lunes a viernes, por la tarde', 0, public.hoy() - 2, 7, 'ciudad', 10.50, 'aprobada'),
    (l, 'Cinnamon roll a 1 € con tu café', 'Hasta fin de existencias', 1, public.hoy() - 20, 7, 'barrio', 5.25, 'aprobada');
  -- Visitas inventadas de los últimos 30 días, para que se vean las gráficas
  insert into public.metricas (ciudad, sitio, dia, hora, tipo, distancia, n)
    select 'ejemplo', 'cafe-luna', public.hoy() - d, h, t.tipo, 1 + (d + h) % 3,
      greatest(1, round(t.peso * (case when h in (9, 10, 17, 18) then 2 else 1 end) * (case when d between 0 and 2 or d between 14 and 20 then 1.6 else 1 end) * (1 + (d * 7 + h * 3) % 5 / 5.0)))::int
    from generate_series(0, 29) d, generate_series(8, 20) h, (values ('vista', 4.0), ('ficha', 1.4), ('llegar', 0.6), ('promo', 0.8)) t(tipo, peso)
    where t.tipo <> 'promo' or d between 0 and 2 or d between 14 and 20;
  -- La oferta en el carrusel de portada, los días que está en marcha: sin esto, «Ver resultados» sale vacío
  insert into public.metricas (ciudad, sitio, dia, hora, tipo, distancia, n)
    select 'ejemplo', 'cafe-luna', public.hoy() - d, h, 'carrusel', x.dist,
      greatest(1, round(x.peso * (case when h in (9, 10, 17, 18) then 2 else 1 end) * (1 + (d * 5 + h * 3 + x.dist) % 5 / 5.0)))::int
    from generate_series(0, 20) d, generate_series(8, 20) h, (values (0, 4.0), (1, 7.0), (2, 5.0), (3, 3.0), (4, 1.5)) x(dist, peso)
    where d <= 2 or d >= 14;
  -- Vistas de la ficha también sin ubicación y desde lejos
  insert into public.metricas (ciudad, sitio, dia, hora, tipo, distancia, n)
    select 'ejemplo', 'cafe-luna', public.hoy() - d, h, 'vista', x.dist, x.base + (d + h) % 3
    from generate_series(0, 29) d, generate_series(8, 20) h, (values (0, 3), (4, 1)) x(dist, base);
end $$;
select nombre, estado, saldo from public.locales where ciudad = 'ejemplo';
