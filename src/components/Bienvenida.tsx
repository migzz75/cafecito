import { PerfilCafetero } from './PerfilCafetero';
import { abrirModal } from '../lib/modal';
import { olvidarVisitas } from '../lib/visitas';
import { useEffect, useRef, useState } from 'react';
import { useCuenta, puedeEntrarConGoogle } from '../hooks/useCuenta';
import { activarAvisos, avisosActivados, hayEnvio, puedeAvisar } from '../lib/avisos';

/**
 * Bienvenida (la primera vez), «tu cuenta» y aviso de «entra para aportar», todo en el mismo diálogo.
 * - inicio (desde el segundo día: el primero se entra directo a ver cafés): cuenta de Google y luego permisos (ubicación y avisos), cada uno con su «Ahora no».
 * - aportar: alguien ha intentado valorar, subir una foto… sin cuenta.
 * - cuenta: la pegatina de arriba; si ya has entrado, tu cuenta, avisos y salir.
 */
export type ModoBienvenida = 'inicio' | 'aportar' | 'cuenta';

const CLAVE = 'cafecito:bienvenida';
/** ¿Hay que enseñar la bienvenida al abrir? Devuelve el paso por el que seguir, o null. */
export function bienvenidaPendiente(): 'cuenta' | 'permisos' | null {
  try {
    const v = localStorage.getItem(CLAVE);
    if (v === 'hecha') return null;
    if (v === 'permisos') return 'permisos';
    /* El primer día no se pide nada: la ubicación se pide al pulsar «Cerca de mí» y la cuenta, al ir a aportar */
    const hoy = new Date().toLocaleDateString('sv-SE');
    if (!v) localStorage.setItem(CLAVE, `vista:${hoy}`);
    return !v || v === `vista:${hoy}` ? null : 'cuenta';
  } catch { return null; }
}
const marcar = (v: 'permisos' | 'hecha') => { try { localStorage.setItem(CLAVE, v); } catch { /* sin almacenamiento */ } };

type Permiso = 'si' | 'no' | 'denegado' | 'nohay';

async function estadoUbicacion(): Promise<Permiso> {
  if (!('geolocation' in navigator)) return 'nohay';
  try {
    const p = await navigator.permissions?.query({ name: 'geolocation' as PermissionName });
    if (p?.state === 'granted') return 'si';
    if (p?.state === 'denied') return 'denegado';
  } catch { /* el navegador no deja consultarlo: se pregunta al pulsar */ }
  return 'no';
}
function pedirUbicacion(): Promise<Permiso> {
  return new Promise(ok => navigator.geolocation.getCurrentPosition(
    () => ok('si'),
    e => ok(e.code === e.PERMISSION_DENIED ? 'denegado' : 'si'), // si no hay señal, el permiso ya está dado
    { timeout: 15_000, maximumAge: 600_000 },
  ));
}

interface Props { modo: ModoBienvenida; paso?: 'cuenta' | 'permisos'; onCerrar: () => void }

export function Bienvenida({ modo, paso: pasoInicial = 'cuenta', onCerrar }: Props) {
  const { cuenta, aviso, ocupado, entrar, salir } = useCuenta();
  const google = !!cuenta?.google;
  const [paso, setPaso] = useState(pasoInicial);
  const [ubicacion, setUbicacion] = useState<Permiso>('no');
  const [avisos, setAvisos] = useState<Permiso>('nohay');
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => abrirModal(dialogo.current), []);
  useEffect(() => {
    void estadoUbicacion().then(setUbicacion);
    if (puedeAvisar()) void Promise.all([hayEnvio(), avisosActivados()]).then(([hay, ok]) => { if (hay) setAvisos(ok ? 'si' : 'no'); });
  }, []);
  // Al entrar con Google: en la bienvenida se pasa a los permisos; si venía de «aportar», se cierra
  useEffect(() => {
    if (!google) return;
    if (modo === 'inicio' && paso === 'cuenta') { marcar('permisos'); setPaso('permisos'); }
    if (modo === 'aportar') onCerrar();
  }, [google, modo, paso, onCerrar]);

  const cerrar = () => { if (modo === 'inicio') marcar('hecha'); onCerrar(); };
  const conGoogle = () => {
    if (modo === 'inicio') marcar('permisos'); // la web se va a Google y vuelve: que siga por los permisos
    void entrar();
  };
  const ahoraNo = () => {
    if (modo === 'inicio') { marcar('permisos'); setPaso('permisos'); } else onCerrar();
  };

  const cuentaGoogle = puedeEntrarConGoogle();
  const verCuenta = paso === 'cuenta' && !(modo === 'cuenta' && google);

  return (
    <dialog ref={dialogo} className="sos-dialogo bienvenida" onCancel={e => { e.preventDefault(); cerrar(); }} onClose={cerrar}>
      <button className="cerrar" aria-label="Cerrar" onClick={cerrar}>×</button>
      <img className="bienvenida-logo" src={`${import.meta.env.BASE_URL}logo.svg`} alt="" width={64} height={64} />

      {verCuenta && (
        <>
          <p className="sos-titulo">{modo === 'aportar' ? 'Entra para aportar' : modo === 'inicio' ? '¡Otra vez por aquí!' : 'Tu cuenta'}</p>
          <p>
            {modo === 'aportar'
              ? 'Para valorar, subir fotos o proponer sitios hace falta entrar con Google. Así cada persona cuenta una vez y las notas son de fiar.'
              : 'Entra con Google para ver las ofertas, valorar, subir fotos y proponer sitios. Ver el mapa y buscar café no necesita cuenta.'}
          </p>
          {cuentaGoogle ? (
            <div className="sos-botones">
              <button className="boton grande" onClick={conGoogle} disabled={ocupado}>
                {ocupado ? 'Abriendo Google…' : 'Entrar con Google'}
              </button>
              <button className="boton fantasma" onClick={ahoraNo}>Ahora no</button>
            </div>
          ) : (
            <p className="nota-gris">Para entrar con Google, actualiza la app a la última versión.</p>
          )}
          {aviso && <p className="nota-gris" role="status">{aviso}</p>}
          <p className="nota-gris">Lo que guardamos y para qué: <a href={`${import.meta.env.BASE_URL}privacidad.html`}>privacidad</a>.</p>
        </>
      )}

      {modo === 'cuenta' && google && paso === 'cuenta' && (
        <>
          <p className="sos-titulo">Tu cuenta</p>
          <p className="bienvenida-yo">
            {cuenta?.foto && <img className="cuenta-foto" src={cuenta.foto} alt="" width={32} height={32} referrerPolicy="no-referrer" />}
            {cuenta?.nombre ?? 'Has entrado con Google'}
          </p>
          {cuenta && <PerfilCafetero id={cuenta.id} />}
          <div className="sos-botones">
            <button className="boton fantasma" onClick={() => setPaso('permisos')}>Permisos</button>
            <button className="boton fantasma" onClick={() => void salir().then(() => { olvidarVisitas(); onCerrar(); })} disabled={ocupado}>Salir</button>
          </div>
        </>
      )}

      {paso === 'permisos' && (
        <>
          <p className="sos-titulo">{ubicacion !== 'nohay' && avisos !== 'nohay' ? 'Dos permisos y listo' : 'Un permiso y listo'}</p>
          <ul className="permisos">
            {ubicacion !== 'nohay' && (
              <li>
                <div><b>Ubicación</b><span>Para ordenarte las cafeterías por cercanía. Tu posición exacta no sale de tu móvil.</span></div>
                {ubicacion === 'si' ? <span className="permiso-ok">Activada ✓</span>
                  : ubicacion === 'denegado' ? <span className="nota-gris">Bloqueada en los ajustes</span>
                  : <button className="boton fantasma" onClick={() => void pedirUbicacion().then(setUbicacion)}>Permitir</button>}
              </li>
            )}
            {avisos !== 'nohay' && (
              <li>
                <div><b>Avisos</b><span>Ofertas nuevas en tu ciudad y recordatorios. Pocos, prometido.</span></div>
                {avisos === 'si' ? <span className="permiso-ok">Activados ✓</span>
                  : avisos === 'denegado' ? <span className="nota-gris">Bloqueados en los ajustes</span>
                  : <button className="boton fantasma" onClick={() => void activarAvisos().catch(() => false).then(ok => setAvisos(ok ? 'si' : 'denegado'))}>Permitir</button>}
              </li>
            )}
          </ul>
          <div className="sos-botones">
            <button className={ubicacion === 'si' ? 'boton grande' : 'boton fantasma'} onClick={cerrar}>
              {ubicacion === 'si' ? '¡A por café!' : 'Ahora no'}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
