import { Capacitor } from '@capacitor/core';
import { backend } from './opiniones';

/**
 * Notificaciones push del APK (Firebase Cloud Messaging, gratis).
 * Solo en APK nuevos (los antiguos no llevan el plugin). En la web, de momento no.
 */
export const puedeAvisar = () =>
  backend.remoto && Capacitor.isNativePlatform() && Capacitor.isPluginAvailable('PushNotifications');

/** ¿Ya ha dado permiso? */
export async function avisosActivados(): Promise<boolean> {
  if (!puedeAvisar()) return false;
  const { PushNotifications } = await import('@capacitor/push-notifications');
  return (await PushNotifications.checkPermissions()).receive === 'granted';
}

let preparado = false;
/** Escucha el token y lo que se toca en una notificación (una sola vez por arranque). */
async function preparar() {
  if (preparado) return;
  preparado = true;
  const { PushNotifications } = await import('@capacitor/push-notifications');
  await PushNotifications.addListener('registration', t => { void backend.guardarDispositivo(t.value, 'android').catch(() => {}); });
  // Una notificación puede llevar un enlace (p. ej. el APK nuevo): al tocarla se abre
  await PushNotifications.addListener('pushNotificationActionPerformed', a => {
    const url = a.notification.data?.url as string | undefined;
    if (url) void import('@capacitor/browser').then(({ Browser }) => Browser.open({ url }));
  });
}

/** Pide permiso (si hace falta) y registra el móvil. Devuelve si quedan activados. */
export async function activarAvisos(): Promise<boolean> {
  if (!puedeAvisar()) return false;
  const { PushNotifications } = await import('@capacitor/push-notifications');
  await preparar();
  let p = await PushNotifications.checkPermissions();
  if (p.receive === 'prompt' || p.receive === 'prompt-with-rationale') p = await PushNotifications.requestPermissions();
  if (p.receive !== 'granted') return false;
  await PushNotifications.register();
  return true;
}

/** Al arrancar: si ya había permiso, se vuelve a registrar (el token puede cambiar). */
export function avisosAlArrancar() {
  void avisosActivados().then(ok => { if (ok) void activarAvisos(); });
}
