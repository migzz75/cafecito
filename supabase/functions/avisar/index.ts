// Cafecito · envía una notificación push (Firebase Cloud Messaging, API HTTP v1) a los móviles guardados en «dispositivos».
// SIN DESPLEGAR TODAVÍA. Pasos en docs/notificaciones.md.
//
// Llamada (solo con la clave service_role, nunca desde la app):
//   POST /functions/v1/avisar  { "titulo": "...", "texto": "...", "url": "https://...", "usuario": "<uuid opcional>" }
// Sin «usuario» se envía a todos los móviles.
//
// Secretos que necesita (se ponen a mano en Supabase → Edge Functions → Secrets):
//   FCM_CUENTA_SERVICIO: el JSON de una cuenta de servicio de Firebase con permiso para enviar mensajes.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { JWT } from 'npm:google-auth-library@9';

const cuenta = JSON.parse(Deno.env.get('FCM_CUENTA_SERVICIO') ?? '{}');
const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

async function tokenGoogle(): Promise<string> {
  const jwt = new JWT({ email: cuenta.client_email, key: cuenta.private_key, scopes: ['https://www.googleapis.com/auth/firebase.messaging'] });
  const { access_token } = await jwt.authorize();
  return access_token!;
}

Deno.serve(async req => {
  if (req.headers.get('Authorization') !== `Bearer ${Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')}`) {
    return new Response('No autorizado', { status: 401 });
  }
  const { titulo, texto, url, usuario } = await req.json();
  let q = sb.from('dispositivos').select('token');
  if (usuario) q = q.eq('user_id', usuario);
  const { data: moviles, error } = await q;
  if (error) return new Response(error.message, { status: 500 });

  const acceso = await tokenGoogle();
  let enviados = 0;
  const caducados: string[] = [];
  for (const { token } of moviles ?? []) {
    const r = await fetch(`https://fcm.googleapis.com/v1/projects/${cuenta.project_id}/messages:send`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${acceso}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: { token, notification: { title: titulo, body: texto }, data: url ? { url } : undefined } }),
    });
    if (r.ok) enviados++;
    else if (r.status === 404 || r.status === 400) caducados.push(token); // móvil desinstalado o token viejo
  }
  if (caducados.length) await sb.from('dispositivos').delete().in('token', caducados);
  return Response.json({ enviados, borrados: caducados.length });
});
