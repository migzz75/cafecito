# Notificaciones y avisos de Cafecito

## Qué hay ya

- **APK (desde la 1.1):** botón «Activar avisos» en Inicio. Pide permiso a Android, registra el móvil en Firebase Cloud Messaging y guarda su token en la tabla `dispositivos` de Supabase (`supabase/avisos.sql`, ya ejecutado). Al tocar una notificación con `url`, la abre.
- **Firebase:** proyecto «Cafecito» (named-aspect-517410-v6), plan **Spark (gratuito)**, sin facturación en Google Cloud. App Android `es.cafecito.app`; su `android/app/google-services.json` lleva una clave de API de Android, que va dentro de cualquier APK y no es secreta.
- **Novedades:** `src/data/novedades.ts`. Se enseñan una vez a quien ya usaba la app. Para anunciar algo, cambia el `id` y los puntos.
- **APK nuevo:** `public/version.json`. Si su `code` es mayor que el `versionCode` del APK instalado, la app ofrece descargar el nuevo desde GitHub Releases. Al sacar un APK: subir `versionCode`/`versionName` en `android/app/build.gradle`, publicar la release con `Cafecito.apk` y actualizar `version.json`.

## Avisos de ofertas (activos desde el 30 dic 2026)

- **Base:** `supabase/avisos-ofertas.sql` decide a quién y qué (máximo un aviso de ofertas nuevas cada 3 días por móvil, y recordatorio el último día). `supabase/avisos-hora.sql` es el reloj: todos los días a las 10:00 UTC.
- **Envío:** función `avisar-ofertas` (sin «Verify JWT»; la protege la clave de `avisos_config`). Web con Web Push; Android con el secreto `FCM_CUENTA_SERVICIO`, que admite el JSON entero o solo el campo `private_key`. La respuesta dice en `android` si la clave está bien.
- **Mandar un aviso a una persona:** insertar en `avisos_sueltos` (user_id, titulo, texto); sale en el siguiente envío si tiene los avisos activados.
- **Brave:** hay que activar «Usar los servicios de Google para la mensajería push» y reiniciarlo. **iPhone:** solo con Cafecito en la pantalla de inicio.
- `supabase/functions/avisar` es la versión anterior, sin desplegar.
