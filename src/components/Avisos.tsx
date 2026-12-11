import { useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as AppNativa } from '@capacitor/app';
import { NOVEDADES } from '../data/novedades';

const CLAVE = 'cafecito:novedades';
/** Claves que solo existen si ya se había usado la app antes */
const YA_USADA = ['cafecito:ciudad', 'cafecito-favs', 'cafecito-perfil'];

interface ApkNueva { version: string; url: string; notas: string }

/** ¿Hay que enseñar las novedades? A quien entra por primera vez no: se apuntan como vistas. */
function tocaNovedades(): boolean {
  try {
    if (localStorage.getItem(CLAVE) === NOVEDADES.id) return false;
    const usada = YA_USADA.some(k => localStorage.getItem(k) !== null) || localStorage.getItem(CLAVE) !== null;
    if (!usada) localStorage.setItem(CLAVE, NOVEDADES.id);
    return usada;
  } catch { return false; }
}

/** En el APK: mira si hay una versión más nueva publicada (public/version.json). */
async function apkNueva(): Promise<ApkNueva | null> {
  if (!Capacitor.isNativePlatform()) return null;
  try {
    const [info, r] = await Promise.all([AppNativa.getInfo(), fetch('version.json', { cache: 'no-store' })]);
    const v = (await r.json()).apk as ApkNueva & { code: number };
    return v && v.code > Number(info.build) ? v : null;
  } catch { return null; }
}

async function descargar(url: string) {
  if (Capacitor.isPluginAvailable('Browser')) {
    const { Browser } = await import('@capacitor/browser');
    await Browser.open({ url });
  } else {
    location.href = url; // APK antiguos: Capacitor abre los enlaces de fuera en el navegador del sistema
  }
}

/** Ventanita de «novedades» (una vez por anuncio) y de «hay un APK nuevo» (cada vez que se abre, hasta actualizar). */
export function Avisos() {
  const [novedades, setNovedades] = useState(tocaNovedades);
  const [apk, setApk] = useState<ApkNueva | null>(null);
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => { void apkNueva().then(setApk); }, []);
  const abierto = !!apk || novedades;
  useEffect(() => { if (abierto && !dialogo.current?.open) dialogo.current?.showModal(); }, [abierto]);
  if (!abierto) return null;

  const cerrar = () => {
    try { localStorage.setItem(CLAVE, NOVEDADES.id); } catch { /* sin almacenamiento */ }
    setNovedades(false); setApk(null); dialogo.current?.close();
  };

  return (
    <dialog ref={dialogo} className="sos-dialogo" onCancel={cerrar} onClose={cerrar}>
      <button className="cerrar" aria-label="Cerrar" onClick={cerrar}>×</button>
      {apk ? (
        <>
          <p className="sos-titulo">Hay una versión nueva de la app</p>
          <p>Cafecito {apk.version}: {apk.notas}</p>
          <p className="nota-gris">Se descarga el APK; ábrelo para instalarlo encima del que tienes.</p>
          <div className="sos-botones">
            <button className="boton grande" onClick={() => void descargar(apk.url)}>Descargar</button>
            <button className="boton fantasma" onClick={cerrar}>Ahora no</button>
          </div>
        </>
      ) : (
        <>
          <p className="sos-titulo">{NOVEDADES.titulo}</p>
          <ul className="novedades">{NOVEDADES.puntos.map(p => <li key={p}>{p}</li>)}</ul>
          <div className="sos-botones"><button className="boton grande" onClick={cerrar}>¡Vamos!</button></div>
        </>
      )}
    </dialog>
  );
}
