# Cafecito

Buscador de cafeterías para gente joven: precio del café, sitio para el portátil, terraza, aesthetic y cinnamon rolls.
Empieza en Pamplona; los datos van por ciudad para ir abriendo el resto de España.

Web instalable (PWA) hecha con Vite + React + TypeScript. Mapa gratis con **MapLibre** y teselas de **OpenFreeMap**
(datos de OpenStreetMap, sin clave ni límite de uso).

## Arrancar en tu ordenador

```powershell
npm install
npm run dev
```

Abre http://localhost:5173. La ubicación funciona en `localhost`; en el móvil hace falta HTTPS (al publicarla).

## Publicarla gratis

`npm run build` genera la carpeta `dist/`, que se sube tal cual a cualquier hosting estático gratuito
(Cloudflare Pages, Netlify o Vercel). Con HTTPS el móvil ya deja usar el GPS e instalarla como app.

## Añadir una ciudad

1. Copia `src/data/pamplona.ts` como `src/data/<ciudad>.ts` y rellena centro, zona de cobertura y cafeterías.
   Las coordenadas (`ll`) se sacan del pin de Google Maps: en la URL del sitio aparecen como `!3d<lat>!4d<lng>`.
2. Añádela en `src/data/ciudades.ts` y quítala de `PROXIMAMENTE`.

## Estructura

- `src/data/`: tipos, etiquetas, modos y datos por ciudad
- `src/lib/`: filtros, distancias y enlaces a Google Maps
- `src/hooks/`: ubicación (no se guarda ni se envía), favoritos (en el dispositivo) e instalación
- `src/data/perfiles.ts`: perfiles (Portátil, Instagramer, Barista, Cinnamon lover y Personalizado)
- `src/components/`: portada con perfiles y precio, filtros, fichas con pegatinas, mapa y botón «Necesito cafeína YA»

## APK de Android

Se genera con Capacitor 6 y las herramientas de `C:\Users\Locotoo\android-tools` (JDK 17, SDK 35, Gradle 8.9):

```powershell
scripts\apk.cmd
```

Deja `Cafecito.apk` en la carpeta del proyecto. Es una APK de pruebas (firmada con la clave de depuración):
se instala en cualquier Android permitiendo «instalar apps de origen desconocido». Para Google Play hace falta
una versión firmada con clave propia y una cuenta de desarrollador.

Iconos y pantalla de carga: `node scripts/iconos-android.mjs` (a partir del logo).

## Valoraciones y fotos (Supabase)

Las notas (general, café, para currar, barista y trato, aesthetic, cinnamon roll), el precio que paga la gente
y las fotos se guardan en Supabase. Sin configurarlo, la app funciona en **modo local de pruebas** (todo se queda
en el navegador).

1. En Supabase: crear proyecto, activar **Authentication → Sign In / Providers → Anonymous sign-ins** y ejecutar
   `supabase/esquema.sql` en el **SQL Editor**.
2. Los datos del proyecto ya están en `src/lib/supabase-config.ts` (URL y clave publishable). Para usar otro proyecto, crear un `.env` con los datos de **Project Settings → API**:

   ```
   VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
   VITE_SUPABASE_ANON_KEY=la-clave-anon-public
   ```

   La clave *anon/publishable* es pública (va dentro de la app); la seguridad la ponen las reglas del esquema.
   La *service_role/secret* no se pone nunca en la app.
3. Para la web de GitHub Pages: en el repositorio, **Settings → Secrets and variables → Actions → Variables**,
   crear `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` con los mismos valores.

Moderación: cada foto se puede denunciar y con 3 denuncias de personas distintas se oculta sola
(columna `oculta` de la tabla `fotos`; se puede revisar y reactivar desde el panel de Supabase).

### Sitios nuevos y «¿Qué tienen?»

- La gente puede **añadir sitios** (nombre, ubicación con GPS o marcada en el mapa, etiquetas, precio del café con
  leche y una frase). Se publican al momento; máximo 10 por persona y día; con 3 denuncias se ocultan.
- Al valorar se marca **qué tiene** el sitio (matcha, leche vegetal, iced/cold brew, tarta de queso, cookies…).
  Esas etiquetas se suman a las del sitio y sirven para filtrar y para los perfiles.
- Los precios son siempre de **café con leche**; el que pone la gente manda sobre el del listado inicial.
- SQL: `supabase/esquema.sql` lo incluye todo; para un proyecto que ya tenía la primera versión basta con
  ejecutar `supabase/etiquetas.sql` y `supabase/sitios.sql`.
