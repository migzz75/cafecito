import { useCallback, useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as AppNativa } from '@capacitor/app';
import { backend, VUELTA_APP, type Cuenta } from '../lib/opiniones';

/* Avisos de la vuelta de Google para quien esté escuchando */
const oyentes = new Set<(aviso: string | null) => void>();
const avisar = (a: string | null) => { for (const f of oyentes) f(a); };

/** Web: se mira una sola vez al cargar la página (React en desarrollo monta dos veces y la URL ya se habría limpiado). */
const vuelta = Capacitor.isNativePlatform() ? Promise.resolve(null) : backend.vueltaDeGoogle();

/* APK: Google vuelve con es.cafecito.app://login, con la app abierta o arrancándola */
if (Capacitor.isNativePlatform()) {
  const recibir = (url?: string) => {
    if (url?.startsWith(VUELTA_APP)) void backend.vueltaDeGoogle(url).then(avisar);
  };
  void AppNativa.addListener('appUrlOpen', e => recibir(e.url));
  void AppNativa.getLaunchUrl().then(l => recibir(l?.url));
}

/** En el APK hace falta el plugin del navegador, que solo llevan los APK nuevos */
export const puedeEntrarConGoogle = () =>
  backend.remoto && (!Capacitor.isNativePlatform() || Capacitor.isPluginAvailable('Browser'));

/** Cuenta de Google (o anónima) y acciones para entrar y salir. */
export function useCuenta() {
  const [cuenta, setCuenta] = useState<Cuenta | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState(false);

  useEffect(() => {
    let vivo = true;
    const leer = () => { void backend.cuenta().then(c => { if (vivo) setCuenta(c); }); };
    const oyente = (a: string | null) => { if (!vivo) return; setOcupado(false); if (a) setAviso(a); leer(); };
    void vuelta.then(a => { if (vivo && a) setAviso(a); });
    oyentes.add(oyente);
    leer();
    const dejar = backend.alCambiarCuenta(leer);
    // Si se vuelve a la app sin terminar en Google (atrás), que el botón no se quede en «Abriendo…»
    const activa = Capacitor.isNativePlatform()
      ? AppNativa.addListener('appStateChange', s => { if (s.isActive) setTimeout(() => { if (vivo) setOcupado(false); }, 1500); })
      : null;
    return () => { vivo = false; oyentes.delete(oyente); dejar(); void activa?.then(x => x.remove()); };
  }, []);

  const entrar = useCallback(async () => {
    setAviso(null); setOcupado(true);
    try { await backend.entrarGoogle(); } // en la web el navegador se va a Google; en el APK se abre aparte
    catch (e) { setAviso(e instanceof Error ? e.message : 'No se pudo entrar con Google.'); setOcupado(false); }
  }, []);

  const salir = useCallback(async () => {
    setOcupado(true);
    try { await backend.salir(); setCuenta(null); } finally { setOcupado(false); }
  }, []);

  return { cuenta, aviso, ocupado, entrar, salir };
}
