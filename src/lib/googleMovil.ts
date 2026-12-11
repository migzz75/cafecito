import { Capacitor, registerPlugin, type PluginListenerHandle } from '@capacitor/core';

interface RegresoGooglePlugin {
  abrir(options: { url: string }): Promise<void>;
  recoger(): Promise<{ url?: string }>;
  addListener(evento: 'regreso', escuchar: () => void): Promise<PluginListenerHandle>;
}

export const regresoGoogle = registerPlugin<RegresoGooglePlugin>('RegresoGoogle');
export const tieneRegresoGoogle = () => Capacitor.isPluginAvailable('RegresoGoogle');

const CLAVE_ESPERA = 'cafecito:espera-google';
const DURACION_ESPERA = 10 * 60_000;
let inicioEspera = 0;

export function hayEsperaGoogle() {
  let inicio = inicioEspera;
  try { inicio ||= Number(localStorage.getItem(CLAVE_ESPERA)); } catch { /* el registro en memoria sigue disponible */ }
  return inicio > 0 && Date.now() - inicio < DURACION_ESPERA;
}

/** Devuelve si había un acceso pendiente y cierra su espera. */
export function cerrarEsperaGoogle() {
  const pendiente = hayEsperaGoogle();
  inicioEspera = 0;
  try { localStorage.removeItem(CLAVE_ESPERA); } catch { /* no estaba disponible el almacenamiento */ }
  return pendiente;
}

export async function abrirGoogleEnMovil(url: string) {
  inicioEspera = Date.now();
  try { localStorage.setItem(CLAVE_ESPERA, String(inicioEspera)); } catch { /* se mantiene la fecha en memoria */ }
  try {
    if (tieneRegresoGoogle()) {
      await regresoGoogle.abrir({ url });
    } else {
      const { Browser } = await import('@capacitor/browser');
      await Browser.open({ url });
    }
  } catch (error) {
    cerrarEsperaGoogle();
    throw error;
  }
}
