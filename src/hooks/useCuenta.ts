import { useCallback, useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as AppNativa } from '@capacitor/app';
import { cerrarEsperaGoogle, hayEsperaGoogle, regresoGoogle, tieneRegresoGoogle } from '../lib/googleMovil';
import { backend, VUELTA_APP, type Cuenta } from '../lib/opiniones';

/* Avisos de la vuelta de Google para quien esté escuchando */
const oyentes = new Set<(aviso: string | null) => void>();
let avisoVuelta: string | null = null;
let ultimaVuelta: string | null = null;
let procesandoVuelta = false;
const avisar = (aviso: string | null) => {
  avisoVuelta = aviso;
  for (const oyente of oyentes) oyente(aviso);
};

/** Web: se mira una sola vez al cargar la página (React en desarrollo monta dos veces y la URL ya se habría limpiado). */
const vuelta = Capacitor.isNativePlatform() ? Promise.resolve(null) : backend.vueltaDeGoogle();

/* APK: Google vuelve con es.cafecito.app://login, con la app abierta o arrancándola */
function recibir(url?: string) {
  if (!url || url === ultimaVuelta) return;
  let enlace: URL;
  try { enlace = new URL(url); } catch { return; }
  if (enlace.protocol + '//' + enlace.host !== VUELTA_APP || enlace.username || enlace.password ||
      (enlace.pathname !== '' && enlace.pathname !== '/')) return;

  // Android puede entregar el mismo enlace por más de un canal.
  ultimaVuelta = url;
  cerrarEsperaGoogle();
  procesandoVuelta = true;
  const terminar = (aviso: string | null) => {
    procesandoVuelta = false;
    avisar(aviso);
  };
  void backend.vueltaDeGoogle(url).then(terminar, () => {
    terminar('Cafecito no pudo completar el acceso con Google. Vuelve a intentarlo.');
  });
}

async function recogerRegresoNativo() {
  if (!tieneRegresoGoogle()) return;
  // La actividad guarda el enlace hasta que la página puede recogerlo.
  await regresoGoogle.recoger().then(r => recibir(r.url), () => {});
}

if (Capacitor.isNativePlatform()) {
  void AppNativa.addListener('appUrlOpen', e => {
    recibir(e.url);
    void recogerRegresoNativo();
  });
  if (tieneRegresoGoogle()) void recogerRegresoNativo();
  else void AppNativa.getLaunchUrl().then(l => recibir(l?.url));
}

/** En el APK hace falta el plugin del navegador, que solo llevan los APK nuevos */
export const puedeEntrarConGoogle = () =>
  backend.remoto && (!Capacitor.isNativePlatform() || Capacitor.isPluginAvailable('Browser'));

/** Cuenta de Google (o anónima) y acciones para entrar y salir. */
export function useCuenta() {
  const [cuenta, setCuenta] = useState<Cuenta | null>(null);
  const [aviso, setAviso] = useState(() => avisoVuelta);
  const [ocupado, setOcupado] = useState(() => procesandoVuelta || hayEsperaGoogle());

  useEffect(() => {
    let vivo = true;
    const leer = () => { void backend.cuenta().then(c => { if (vivo) setCuenta(c); }); };
    const oyente = (a: string | null) => { if (!vivo) return; setOcupado(false); setAviso(a); leer(); };
    void vuelta.then(a => {
      if (!vivo) return;
      setAviso(a ?? avisoVuelta);
      setOcupado(procesandoVuelta || hayEsperaGoogle());
    });
    oyentes.add(oyente);
    leer();
    const dejar = backend.alCambiarCuenta(leer);
    let temporizador: number | undefined;
    const alVolver = () => {
      window.clearTimeout(temporizador);
      void recogerRegresoNativo();
      leer();
      const turno = window.setTimeout(async () => {
        await recogerRegresoNativo();
        if (!vivo || procesandoVuelta || temporizador !== turno) return;
        if (cerrarEsperaGoogle()) {
          avisar('Volviste de Google sin que el navegador entregara el acceso a Cafecito. Vuelve a intentarlo.');
        } else {
          setOcupado(false);
        }
      }, 2000);
      temporizador = turno;
    };
    const activa = Capacitor.isNativePlatform() ? AppNativa.addListener('appStateChange', s => {
      if (s.isActive) alVolver();
      else { window.clearTimeout(temporizador); temporizador = undefined; }
    }) : null;
    const retorno = tieneRegresoGoogle() ? regresoGoogle.addListener('regreso', alVolver) : null;
    if (Capacitor.isNativePlatform() && hayEsperaGoogle()) alVolver();
    return () => {
      vivo = false;
      window.clearTimeout(temporizador);
      oyentes.delete(oyente);
      dejar();
      void activa?.then(x => x.remove());
      void retorno?.then(x => x.remove());
    };
  }, []);

  const entrar = useCallback(async () => {
    if (procesandoVuelta) return;
    avisoVuelta = null;
    ultimaVuelta = null;
    setAviso(null); setOcupado(true);
    // Acceso nativo (APK nuevo): ya se ha entrado. Si no, el navegador se va a Google y la vuelta llega después
    try { if (await backend.entrarGoogle()) setOcupado(false); }
    catch (e) { setAviso(e instanceof Error ? e.message : 'No se pudo entrar con Google.'); setOcupado(false); }
  }, []);

  const salir = useCallback(async () => {
    setOcupado(true);
    try { await backend.salir(); setCuenta(null); } finally { setOcupado(false); }
  }, []);

  return { cuenta, aviso, ocupado, entrar, salir };
}
