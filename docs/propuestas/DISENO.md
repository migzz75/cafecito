# Diseño y experiencia (1 de enero de 2027)

Objetivo: que quien entra por primera vez entienda la app en 10 segundos y se quede. Todo está en la rama `prop-diseno`, sin publicar. No hace falta SQL, no cuesta dinero y no añade dependencias ni peticiones nuevas.

## Qué fallaba, por peso

1. **Lo primero que salía no era lo mejor.** El orden era «Precio más bajo», pero solo se sabe el precio de 89 de 2.232 sitios (4 %). En la práctica, casi toda España salía por orden alfabético.
2. **Se prometía precio donde no lo hay.** «Modo tieso» daba cero resultados en 85 de 89 zonas.
3. **Cabía menos de un sitio por pantalla.** Cada ficha medía unos 620 px; la lista de Pamplona, 26.650 px. Todo pesaba igual: etiquetas, botones y avisos.
4. **Se pedía cuenta antes de enseñar un café.** Y debajo, la portada tenía nivel, retos y promos antes que cafeterías. Elegir perfil no cambiaba nada a la vista.
5. **Los filtros eran una pared** de 19 botones sin orden, con opciones que no existían en la ciudad.
6. **Valorar era un formulario largo**, con el precio (lo que más falta hace) al final del todo.
7. **El mapa empezaba a media pantalla**, debajo de tres filas de botones y un anuncio sin ofertas.

Estaba bien y no se toca: colores, letra, mascotas, pasaporte, cata y perfil.

## Las mejoras, en el orden en que las aplicaría

| | Qué cambia | Commit |
|---|---|---|
| 1 | **Lo mejor, primero.** Orden «Recomendados» por defecto: nota de la gente y, si no hay, la de Google, que solo se usa para ordenar y no se enseña. Una nota con pocas reseñas pesa menos | `8515ae4` |
| 2 | **Fichas plegadas.** Nombre, tostador, técnica, qué pedir y cómo llegar; al tocar, el resto en bloques: el café, qué tienen y «¿Ya has estado?». Sin «¿€?» ni «Precio por confirmar» | `4744bf7` |
| 3 | **Precio solo donde se sabe.** «Modo tieso» y el tope de precio salen si se sabe el de 4 sitios o más y de 1 de cada 5. Hoy, solo Pamplona; vuelven solos cuando la gente diga precios. Filtros en una fila y mapa más arriba | `947b934` |
| 4 | **Filtros por grupos**, solo con lo que hay en la ciudad, y «Ver N sitios» siempre a mano | `07c0bce` |
| 5 | **Portada que enseña café.** Eliges qué cafetero eres y debajo salen tres sitios tuyos. No repite los que ya has visitado: cada semana hay algo nuevo | `8ab6ae4` |
| 6 | **Entrar directo el primer día.** La ubicación se pide al tocar «Cerca de mí» y la cuenta, al ir a aportar. La ventana de cuenta sale desde el segundo día | `a287ed4` |
| 7 | **Valorar en dos toques.** Nota y precio primero; lo demás, en «Cuéntanos más» | `9c9f96d` |

Medido en Pamplona, 390 × 844: la lista pasa de 26.652 a 11.377 px; cada ficha, de unos 620 a unos 250 px; el mapa empieza 110 px más arriba.

Capturas antes y después: `docs/propuestas/diseno/`.

## Cómo aplicarlas

- **Todas:** `git merge prop-diseno`.
- **Sueltas con `git cherry-pick`:** 1, 2, 3, 6 y 7 entran solas. La 4 necesita antes la 3. La 5 necesita antes la 3.
- **Con las otras ramas:** no choca con Calidad ni con Finanzas. Con Marketing, Compras y Ventas choca `Ficha.tsx`, y con Marketing también `Inicio.tsx`. Aplicar esta rama primero y recolocar sus líneas:
  - `<CompartirSitio>`: dentro de `ficha-enlaces`, antes de «Cerrar ficha».
  - `<CafeParaCasa>` y `<VerTostador>`: con la ficha abierta, tras `ficha-acciones`.
  - «¿Es tu cafetería?»: al final de la línea `fuente`. Esa línea ahora solo sale si hay algo que contar; habrá que enseñarla siempre.
  - `<CompartirMapa>`: dentro de `inicio-cafetero`.

## Lo que el dueño debe saber antes del OK

- **La 6 cambia una decisión suya** (bienvenida con cuenta y permisos). Hipótesis: menos cuentas al principio y más gente que se queda. Si no convence, se aplica todo menos ese commit.
- **La 3 esconde «Modo tieso»** fuera de Pamplona. No lo borra.
- **Retos, nivel y promos bajan** en la portada; no se quita ninguno.
- En explorar, el anuncio sin ofertas ocupa una línea en vez de cuatro. Las ofertas de verdad se ven igual que antes.
- Abrir una ficha en la lista ahora cuenta como «ficha abierta». Esas cifras subirán por esto, no porque haya más gente.

## Lo que no es diseño y pesa más

**El perfil «Portátil» está vacío en 61 de 90 archivos de zona** y «Cinnamon lover» en 28. Sale el primero y en Vigo no tiene ningún sitio. He puesto «Aún ninguno» y la frase de la portada ya no lo promete, pero la solución es completar los datos.

## Lo que no he hecho, y por qué

- **Modo oscuro:** no existe. La app pide siempre colores claros y se ve bien con el móvil en oscuro. Hacerlo obliga a revisar mapa, tazas y mascotas, y hoy no trae a nadie.
- **Retocar cata, pasaporte y perfil:** los he revisado y se entienden. Casi nadie ha llegado ahí.
- **Las flechas del teclado en las estrellas:** se puede puntuar con Tab y Enter, pero no con las flechas.

## Cómo saber si acierta

No hay datos de uso que respalden este orden: son criterios de diseño y cuentas sobre los datos. Propongo pedir a cinco personas que no la conozcan que busquen dónde quedar, y mirar sin ayudar.

## Qué se ha probado y qué no

- **Probado** en Edge a 390 × 844, con la rama entera y las respuestas del servidor simuladas (no se ha tocado ningún dato real): primera visita y segundo día, portada en Pamplona y Vigo, elegir perfil, lista, ficha abierta y cerrada, filtros y «Ver N sitios», mapa, enlace directo a un sitio, «Cerca de mí», valorar con precio y Madrid (359 sitios). Sin desbordes. También a 1.280 px.
- **Teclado:** se recorren portada y lista con Tab y la ficha se abre con Enter, con el foco siempre a la vista. **Contraste:** ningún texto de la lista por debajo de 4,5:1.
- **Sin probar:** móvil real, iPhone, la app Android, lector de pantalla y fichas con fotos u ofertas de verdad. Cada commit suelto se aplica sin choques, pero solo se ha compilado la rama entera.
