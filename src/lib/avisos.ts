import { Capacitor } from '@capacitor/core';
import { backend } from './opiniones';

/**
 * Avisos de ofertas nuevas y recordatorios. En el APK, con Firebase Cloud Messaging; en la web, con Web Push
 * (en iPhone solo si Cafecito está en la pantalla de inicio). Los envía supabase/functions/avisar-ofertas.
 */
const CLAVE = 'cafecito:avisos';
const nativo = () => Capacitor.isNativePlatform();
const web = () => !nativo() && import.meta.env.PROD && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

export const puedeAvisar = () => backend.remoto && (nativo() ? Capacitor.isPluginAvailable('PushNotifications') : web());

/** ¿Está ya preparado el envío en el servidor? Mientras no, no se ofrecen. */
let listo: Promise<{ web: string | null; android: boolean } | null> | undefined;
export async function hayEnvio(): Promise<boolean> {
  const d = await (listo ??= backend.avisosDisponibles().catch(() => null));
  if (!d) listo = undefined;
  return !!d && (nativo() ? d.android : !!d.web);
}

/** ¿Ya ha dado permiso? */
export async function avisosActivados(): Promise<boolean> {
  if (!puedeAvisar()) return false;
  if (!nativo()) return Notification.permission === 'granted' && ciudadAvisos() !== null;
  const { PushNotifications } = await import('@capacitor/push-notifications');
  return (await PushNotifications.checkPermissions()).receive === 'granted';
}
export const avisosBloqueados = () => web() && Notification.permission === 'denied';

/** Ciudad de la que este móvil recibe ofertas, o null */
export function ciudadAvisos(): string | null { try { return localStorage.getItem(CLAVE); } catch { return null; } }
function apuntar(c: string | null) { try { if (c) localStorage.setItem(CLAVE, c); else localStorage.removeItem(CLAVE); } catch { /* sin almacenamiento */ } }

let token = '';
let preparado: Promise<void> | undefined;
let alRegistrar: ((ok: boolean) => void) | undefined;
/** Escucha el token y lo que se toca en una notificación (una sola vez por arranque). */
function preparar() {
  return preparado ??= (async () => {
    const { PushNotifications } = await import('@capacitor/push-notifications');
    await PushNotifications.addListener('registration', t => {
      token = t.value;
      void backend.guardarDispositivo(t.value, 'android', ciudadAvisos()).then(() => alRegistrar?.(true), () => alRegistrar?.(false));
    });
    await PushNotifications.addListener('registrationError', () => alRegistrar?.(false));
    // Una notificación puede llevar un enlace (p. ej. el APK nuevo): al tocarla se abre
    await PushNotifications.addListener('pushNotificationActionPerformed', a => {
      const url = a.notification.data?.url as string | undefined;
      if (url) void import('@capacitor/browser').then(({ Browser }) => Browser.open({ url }));
    });
  })();
}

async function registrarAndroid(): Promise<boolean> {
  const { PushNotifications } = await import('@capacitor/push-notifications');
  await preparar();
  let p = await PushNotifications.checkPermissions();
  if (p.receive === 'prompt' || p.receive === 'prompt-with-rationale') p = await PushNotifications.requestPermissions();
  if (p.receive !== 'granted') return false;
  const fin = new Promise<boolean>(ok => { alRegistrar = ok; setTimeout(() => ok(false), 15_000); });
  await PushNotifications.register();
  return fin;
}

/** El service worker de la app; si el navegador no lo ha podido instalar, no se espera para siempre */
const trabajador = () => Promise.race([navigator.serviceWorker.ready, new Promise<never>((_, no) => { setTimeout(() => no(new Error('sin service worker')), 10_000); })]);
const bytes = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function registrarWeb(ciudad: string | null, pedir: boolean): Promise<boolean> {
  // El permiso se pide lo primero: Safari lo exige justo al tocar el botón
  if ((pedir ? await Notification.requestPermission() : Notification.permission) !== 'granted') return false;
  const clave = (await (listo ??= backend.avisosDisponibles().catch(() => null)))?.web;
  if (!clave) { listo = undefined; return false; }
  const { pushManager } = await trabajador();
  let s = await pushManager.getSubscription();
  const suya = s?.options.applicationServerKey;
  if (s && suya && btoa(String.fromCharCode(...new Uint8Array(suya))) !== btoa(String.fromCharCode(...bytes(clave)))) { await s.unsubscribe(); s = null; }
  s ??= await pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(clave) });
  const k = s.toJSON().keys as { p256dh: string; auth: string };
  await backend.guardarDispositivo(s.endpoint, 'web', ciudad, { p256dh: k.p256dh, auth: k.auth });
  return true;
}

/** Pide permiso (si hace falta) y registra el móvil para una ciudad. Devuelve si quedan activados. */
export async function activarAvisos(ciudad?: string): Promise<boolean> {
  if (!puedeAvisar()) return false;
  const antes = ciudadAvisos(), c = ciudad ?? antes ?? localStorage.getItem('cafecito:ciudad') ?? 'pamplona';
  if (nativo()) {
    apuntar(c);
    const ok = await registrarAndroid().catch(() => false);
    if (!ok) apuntar(antes);
    return ok;
  }
  const ok = await registrarWeb(c, true);
  if (ok) apuntar(c);
  return ok;
}

export async function desactivarAvisos(): Promise<void> {
  const t = nativo() ? token : (await (await trabajador()).pushManager.getSubscription())?.endpoint;
  if (t) await backend.quitarAviso(t);
  apuntar(null);
}

/** Al arrancar: si ya había permiso, se vuelve a registrar (la dirección puede cambiar). */
export function avisosAlArrancar() {
  void avisosActivados().then(ok => {
    if (ok) return nativo() ? registrarAndroid() : registrarWeb(null, false);
  }).catch(() => { /* sin conexión: se queda como estaba */ });
}
