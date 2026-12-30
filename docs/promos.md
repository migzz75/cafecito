# Promociones

Fase 1 (diciembre de 2026): promos que metemos a mano en los datos, gratis para los locales. No cambian el orden de las listas (decisión del usuario).

- Campo `promo` del sitio en `src/data/{ciudad}.ts`: `{ texto, condiciones?, desde?, hasta }`, fechas ISO con zona horaria (`"2026-12-17T17:00:00+01:00"`).
- Se ve como etiqueta «Promo» en la ficha (y en la tarjeta del mapa) y en la sección «Promos en {ciudad}» de la portada.
- La sección sale siempre: si la ciudad no tiene promos activas, muestra «Próximamente, ofertas aquí» (petición del usuario, 30 dic 2026).
- Caduca sola: al pasar `hasta` deja de verse. Aun así, borrar las caducadas de los datos de vez en cuando.
- Canje: «Enseña esta pantalla en barra» (o lo que diga `condiciones`).
- Solo promos confirmadas por el local; nada copiado de Instagram sin confirmar.

Más adelante: formulario para que los locales propongan su promo, y un hueco de pago marcado como «Patrocinado».
