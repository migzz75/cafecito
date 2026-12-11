# Entrar con Google

Sin cuenta se sigue pudiendo ver y valorar (usuario anónimo de Supabase). Al pulsar «Entrar con Google»,
el usuario anónimo se enlaza a Google (`linkIdentity`) y conserva sus valoraciones, fotos y sitios.
Si esa cuenta de Google ya existía (otro móvil), se entra en ella.
La cuenta servirá para proponer sitios, votar para sacarlos y usar promociones.

## Activarlo (una vez, a mano)

1. **Google Cloud Console** → APIs y servicios:
   - Pantalla de consentimiento OAuth: tipo «Externo», nombre «Cafecito», ámbitos `email`, `profile`, `openid`. Publicarla («En producción») para que entre cualquiera.
   - Credenciales → Crear ID de cliente OAuth → «Aplicación web».
     URI de redirección autorizado: `https://dxckjpdjbdjkaklvbnad.supabase.co/auth/v1/callback`
2. **Supabase** → Authentication:
   - Sign In / Providers → Google: activar y pegar el Client ID y el Client Secret.
   - Sign In / Providers (ajustes generales): activar **Allow manual linking** (lo necesita `linkIdentity`). Anonymous sign-ins sigue activado.
   - URL Configuration: Site URL `https://migzz75.github.io/cafecito/`; Redirect URLs `https://migzz75.github.io/cafecito/**` y `http://localhost:5173/**`.
3. Probar en local (`npm run dev`), entrar con Google y comprobar que aparece «Has entrado como…».
4. Publicar (merge de la rama `login-google` a main y push). **No publicar antes**: sin el paso 2 el botón da error.

## APK (Android)

En el APK el botón está oculto: Google no deja iniciar sesión dentro de una WebView.
Pendiente: abrir el login en el navegador del sistema y volver a la app con un enlace profundo
(`es.cafecito.app://login`), lo que exige compilar un APK nuevo.

## Traspasar lo anónimo a una cuenta

`supabase/traspasar-a-cuenta.sql`: mueve a una cuenta de Google todo lo hecho por usuarios anónimos.
Se ejecuta a mano en el SQL Editor, después de haber entrado una vez con esa cuenta.
