# Notificaciones y avisos de Cafecito

## Qué hay ya

- **APK (desde la 1.1):** botón «Activar avisos» en Inicio. Pide permiso a Android, registra el móvil en Firebase Cloud Messaging y guarda su token en la tabla `dispositivos` de Supabase (`supabase/avisos.sql`, ya ejecutado). Al tocar una notificación con `url`, la abre.
- **Firebase:** proyecto «Cafecito» (named-aspect-517410-v6), plan **Spark (gratuito)**, sin facturación en Google Cloud. App Android `es.cafecito.app`; su `android/app/google-services.json` lleva una clave de API de Android, que va dentro de cualquier APK y no es secreta.
- **Novedades:** `src/data/novedades.ts`. Se enseñan una vez a quien ya usaba la app. Para anunciar algo, cambia el `id` y los puntos.
- **APK nuevo:** `public/version.json`. Si su `code` es mayor que el `versionCode` del APK instalado, la app ofrece descargar el nuevo desde GitHub Releases. Al sacar un APK: subir `versionCode`/`versionName` en `android/app/build.gradle`, publicar la release con `Cafecito.apk` y actualizar `version.json`.

## Qué falta para ENVIAR notificaciones

La función `supabase/functions/avisar` está escrita pero sin desplegar. Hace falta, una vez:

1. **Cuenta de servicio de Firebase** (lo hace el usuario: es una credencial). Firebase → Configuración del proyecto → Cuentas de servicio → «Generar nueva clave privada». Descarga un JSON: no subirlo nunca al repositorio.
2. **Guardarla en Supabase** (lo hace el usuario). Edge Functions → Secrets → `FCM_CUENTA_SERVICIO` = el contenido de ese JSON.
3. **Desplegar la función** (`supabase functions deploy avisar`, con la CLI de Supabase).
4. Enviar: `POST https://dxckjpdjbdjkaklvbnad.supabase.co/functions/v1/avisar` con la clave service_role y `{ "titulo", "texto", "url"?, "usuario"? }`.

Después: avisos automáticos (sitio aprobado, foto portada, favoritos) con disparadores en la base de datos. Los favoritos hoy solo están en el móvil, así que primero habría que guardarlos en Supabase.
