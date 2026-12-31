# Puntos de cafetero (plan, 31 dic 2026)

Ideas del usuario, «tipo Waze». Hecho el 31 dic 2026: visitas, puntos, reto del mes, mote, categoría e histórico (`supabase/puntos.sql`, ya ejecutado). Falta lo marcado como propuesta.

- **Cómo se ganan:** valorar 10; decir el precio 5; visitar 20; estrenar la valoración, el precio o la visita, 10 más cada vez; completar una lista 150; el **reto del mes** dentro del mes, 300.
- **Propuesta de Claude, sin confirmar ni hacer:** puntos por confirmar un precio o avisar de un cierre. Mantiene los datos al día sin trabajo del usuario.
- **Rangos (subidos el 31 dic, eran demasiado rápidos):** 0 · 250 · 1.000 · 3.000 · 7.500 · 15.000.
- **Perfil:** la app te pone un **mote cafetero** y una **categoría** que sube con los puntos. Siempre en positivo desde la primera: nada de «novato». P. ej. «Alma cafetera» → «Leyenda del café».
- **Histórico de tus cafés** en el perfil, visitados y valorados, con fecha y filtros (ciudad, tipo).

## Lo que hace falta

- Tabla de visitas en Supabase ligada a la cuenta, con sus reglas. El SQL lo ejecuta el usuario. Las visitas del móvil (`cafecito:visitas`) se suben al entrar.
- Los puntos los calcula el servidor. La ubicación se puede falsear desde el móvil: límite de visitas al día, una por sitio y nada de premios con valor en dinero mientras solo se compruebe así.
- Guardar dónde ha estado alguien es un dato personal: contarlo en `privacidad.html` y poder borrarlo.

## Catas (31 dic 2026)

Para los muy cafeteros, sin estorbar a los demás: pestaña «Cata» al valorar (origen, preparación y sabores, opciones cerradas), varios cafés por visita. En la ficha, «En el molino» abierto para el perfil Barista y plegado para el resto; caduca a los 60 días porque los cafés rotan. Filtros de origen y preparación para el Barista. En el perfil, pasaporte con mapa del mundo que se tuesta con cada café y cuaderno de catas. 15 puntos por cata, +10 si nadie había apuntado ese origen allí ese mes. Base: `supabase/catas.sql`. **Tostador** (`supabase/tostadores.sql`): buscador sobre una tabla de más de cien, «Lo tuestan ellos» y proponer una marca, que no se ve hasta aprobarla en la Revisión del portal (máximo 3 al día, sin enlaces). `apuntar_cata()` y `catas_ciudad()` viven ahí. Más adelante: proceso, página por tostador y promociones suyas, marcadas como publicidad.

## Retos (31 dic 2026)

Sustituyen al reto del mes. **Camino** de 19 retos predefinidos, de fácil a difícil; el carrusel del inicio enseña los 3 siguientes (nunca dos del mismo tipo) y adelanta uno del gusto de tu perfil. **Especiales** con fechas, en amarillo y los primeros: 9 programados para 2027; solo cuentan lo hecho esos días y sus puntos se quedan. Se definen en la tabla `retos_defs` (`supabase/retos.sql`): añadir uno es insertar una fila, sin publicar la app. A finales de 2027 hay que programar los de 2028. Los de visitar necesitan GPS y la app abierta; los de valorar, no. Las listas «Para ir tachando» siguen abajo, con GPS y 150 puntos.

## Tostador de cada local (31 dic 2026)

`src/data/tostadores-locales.ts`: 156 locales: 98 leídos en su propia web (de 777) y 58 que ya lo contaba su ficha, revisados a mano. Sale como etiqueta marrón en la ficha («Tuestan su café» o «Café de Nomad»), con filtro, buscador por marca, lista para ir tachando y página para buscadores donde hay suficientes. Si alguien apunta uno en una cata, manda la cata. No se ponen los que rotan marcas ni los que solo aparecen en otras guías. No copiar datos de donde.cafe ni de otras guías.

**Café para casa** (`src/data/venden-cafe.ts`): 140 locales que venden café en grano o molido, en el local o en su web; etiqueta y filtro. Los enlaces a sus tiendas están en `cafecito-datos/venden-cafe.json`, para un futuro «Comprar su café» con comisión, marcado como publicidad.

**V60, Chemex, AeroPress y batch brew** (`src/data/filtro-locales.ts`; solo técnicas con nombre: «café de filtro» a secas se confunde con el de goteo o el americano): locales que las tienen en su carta, su ficha o las opiniones; etiqueta, filtro y buscador («v60»). Los que solo venden el aparato no cuentan.

**Filtros de barista**: con el perfil Barista, «Más filtros» empieza por preparación, tostador y origen (solo lo que hay en la ciudad). En «Personalizado», «Si eres muy cafetero» guarda gustos que suben sitios sin esconder ninguno. Los orígenes solo salen de las catas (cambian cada poco).
