# Cómo abrir una ciudad nueva en Cafecito

Método probado con Donostia y Bilbao (diciembre de 2026). Ejemplos de resultado: `src/data/bilbao.ts`, `src/data/donostia.ts`.
Siguiente ciudad: la primera sin marcar de `docs/ciudades-pendientes.md`. Antes de añadir nada, mira `docs/descartados.md`.

## Reglas de selección

- **Encaje con gente joven (18-30) por encima de la nota.** Especialidad, brunch, sitios bonitos para la foto, para currar con portátil, cinnamon rolls, matcha, tartas.
- **Fuera:** bares de pintxos o de copas, restaurantes, tiendas de café en grano sin sitio para sentarse, cadenas sin gracia, sitios cerrados (permanente o temporalmente).
- **Las marcas de brunch con varios locales entran, con todas sus sedes** (Billy Brunch, Brunchit, EatMyTrip, Brunch & Cake, Miam…). Decisión del usuario (31 dic 2026).
- **Una marca local con 2-3 locales es buena señal** («Éxito local»): campo `marca` igual en todos sus locales.
- **Los clásicos se quedan** (café histórico de la ciudad), aunque Gemini diga que no son para gente joven. Llevan la etiqueta `clasico`. Decisión del usuario.
- **Cafetería de día y bar o restaurante de noche: dentro si el café es bueno**, es decir, si las reseñas hablan sobre todo de café, brunch o dulces. La descripción avisa de la parte de bar. Decisión del usuario (12 dic 2026).
- **Tiendas de tartas o dulces sin mesas: fuera, de momento**, aunque tengan muy buena nota (Melt Cakes, bascake, Bassk). Decisión del usuario (12 dic 2026).
- **Cafetería de barrio con buena nota pero sin ambiente joven: fuera.** Prima el encaje, aunque la ciudad quede corta. Decisión del usuario (12 dic 2026).
- Cada cambio del usuario al revisar una ciudad se apunta en `docs/decisiones-seleccion.md`; si un motivo se repite, se convierte en regla aquí.
- **Listón de Google Maps** (`src/data/liston.ts`): 4,3 con 50 reseñas; o nuevo 4,6 con 30; o clásico 3,8 con 1.000. En **ciudades pequeñas y pueblos**, la mitad de reseñas: 4,3 con 25, o nuevo 4,6 con 15 (idea del usuario, 31 dic 2026). La nota no baja. **Muy conocidos:** entre 4,0 y 4,2 con más de 1.000 reseñas también entran si encajan con gente joven (decisión del usuario, 31 dic 2026).
- **La ciudad incluye los municipios pegados** (área metropolitana continua): Pamplona con Burlada, Villava, Huarte, Barañáin, Zizur, Ansoáin…; Bilbao con Getxo, Barakaldo, Leioa… El `bbox` debe cubrirlos y hay que hacer búsquedas de Maps centradas en cada uno; `zona` = nombre del municipio. Petición del usuario (16 dic 2026).
- **Ciudades pequeñas y pueblos** (Estella, pueblos turísticos) llevan `pueblo: true`; en los textos de la app no se les llama «pueblo»: no salen en la lista del selector, solo al buscarlos o al detectar que estás allí. La lista sin buscar queda para capitales y ciudades grandes. Decisión del usuario (16 dic 2026).
- Ciudad pequeña o mediana: 20-30 sitios. Ciudad grande (Madrid, Barcelona): por barrios, en varias tandas.

## Fuentes, y qué fiarse de cada una

1. **Guías web** (búsquedas tipo «mejores cafeterías de especialidad {ciudad}», «brunch {ciudad}», «cinnamon roll {ciudad}»): candidatas.
   - **Leer las guías, no solo los títulos de la búsqueda:** artículos y webs de cafeterías chic, bonitas y de especialidad (Time Out, Madrid Secreto, Trendencias, blogs locales…). Petición del usuario (15 dic 2026).
   - Complemento útil: búsqueda por zona en Google Maps («café de especialidad», «brunch» con el mapa centrado en cada barrio) para descubrir sitios que las guías no traen.
   - **KOFFI Hub** (koffihub.com/coffeeshops/{ciudad}, la encontró el usuario): unas 1.600 cafeterías de toda España. No es una selección (sale Starbucks) y sus fichas casi no traen datos: sirve solo para detectar las que nos falten y comprobarlas en Maps.
2. **Gemini en el Brave del usuario** (Claude in Chrome; ahí Gemini tiene sesión y consulta Google Maps). Prompts en `docs/prompts-gemini.md`.
   - Acierta en horarios y en descubrir sitios.
   - **No fiarse** de Instagram ni de precios. Gemini sin sesión (navegador integrado) se inventa sitios: no usarlo.
   - A veces se queda «generando»: pulsar «Detener respuesta» y reenviar.
   - Segunda consulta útil: pasarle la lista ya comprobada y pedir JSON con mesas, «pide», matcha, canela, avena, portátil, terraza, encaje joven, aviso, más los arrays «faltan» y «sobran».
3. **Google Maps (la verdad)**, en el navegador integrado, una pestaña por sitio con `https://www.google.com/maps/search/<nombre dirección ciudad>?hl=es`:
   - `scripts/maps/ficha.js`: nota, reseñas, categoría, dirección, pin, horario, avisos del propietario, cerrado.
   - `scripts/maps/resenas.js`: **temas de las reseñas** («cinnamon roll 77; chai 36…»). Es la fuente del «Pide:» y de los avisos.
   - En el primer acceso, rechazar las cookies no esenciales («Rechazar todo»).
4. **Instagram:** solo la cuenta enlazada en la web oficial del local (pie de página) o en su ficha de Maps. Si no aparece, se deja sin Instagram.
5. **Precios** (desde el 31 dic 2026, idea del usuario): café con leche visto en opiniones o cartas de Google de menos de dos años, con `precioVisto` («octubre de 2026»). En blanco si no está claro o va mezclado con comida.
6. **Lectura automática:** `scripts/maps/leer.py` (notas, horario, precios y opiniones, unos 6 s por sitio, sin sesión) y `scripts/maps/aplicar.py` (los pasa al archivo de la ciudad). No leer horarios en semanas con festivos.

## Descripción (máximo 220 caracteres, sin inventar nada)

Gancho · «Pide:» lo que dicen las reseñas · para qué va bien · aviso útil (día de cierre, cierra pronto, se llena, poco sitio, caro…).
Tono cercano y joven, sin pasarse. No mostrar nota ni número de reseñas en el texto.

Etiquetas válidas (`src/data/tipos.ts`): especialidad, canela, matcha, avena, iced, tartaqueso, cookies, portatil, terraza, insta, brunch, vegano, singluten, bolleria, tranquilo, clasico. Solo si las reseñas o la ficha lo confirman.

## Pasos en el código

1. Crear `src/data/{id}.ts` copiando la estructura de `bilbao.ts`: `id`, `nombre`, `actualizado`, `centro`, `zoom` (unos 13,8), `bbox` (que cubra la ciudad) y `cafes`.
2. En `src/data/ciudades.ts`: importarla, añadirla a `CIUDADES` y quitarla de `PROXIMAMENTE`.
3. Comprobar descripciones ≤ 220 caracteres y `npm run build` (también comprueba los tipos).
4. Probar con `npm run dev -- --port 5173 --strictPort` en `http://localhost:5173/cafecito/`:
   - `localStorage.setItem('cafecito:ciudad', '{id}')` y recargar: la portada dice «N sitios en {Ciudad}…».
   - La consola no debe mostrar avisos `[listón]` de la ciudad nueva.
5. Marcar la ciudad en `docs/ciudades-pendientes.md` y apuntar en `docs/descartados.md` lo que se queda fuera y por qué.
6. Publicar = push a `main` (GitHub Pages despliega solo). El APK carga la web: no hace falta APK nuevo.

## Control de cobertura (obligatorio, 31 dic 2026)

Una ciudad no se da por terminada hasta que `cobertura.py` (en `Documents/cafecito-datos`) da **0 pendientes**: enseña los locales con más reseñas que Google muestra y dice si están dentro, si se leyeron y no encajan, si se descartaron o si falta mirarlos. En ciudades grandes la búsqueda se hace **barrio por barrio**: una sola búsqueda por ciudad enseña unas pocas decenas.
