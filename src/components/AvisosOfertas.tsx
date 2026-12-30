import { useEffect, useState } from 'react';
import type { Ciudad } from '../data/tipos';
import { activarAvisos, avisosActivados, avisosBloqueados, ciudadAvisos, desactivarAvisos, hayEnvio, puedeAvisar } from '../lib/avisos';
import { backend } from '../lib/opiniones';

const FALLO = 'No se ha podido. Comprueba la conexión y prueba otra vez.';
/** Brave trae apagado el servicio que entrega los avisos: con el permiso dado, la suscripción falla igual */
const EN_BRAVE = 'Brave trae los avisos apagados. En Ajustes, Privacidad y seguridad, activa «Usar los servicios de Google para la mensajería push», reinicia Brave y prueba otra vez.';
const fallo = () => ('brave' in navigator && 'Notification' in window && Notification.permission === 'granted' && navigator.onLine ? EN_BRAVE : FALLO);
const iphoneSinInstalar = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !('PushManager' in window);

/** Debajo del carrusel: activar o quitar los avisos de ofertas de esta ciudad */
export function AvisosOfertas({ ciudad }: { ciudad: Ciudad }) {
  const [hay, setHay] = useState(false), [en, setEn] = useState<string | null>(null), [va, setVa] = useState(false), [nota, setNota] = useState('');
  useEffect(() => {
    let vivo = true;
    if (puedeAvisar() || iphoneSinInstalar()) void Promise.all([hayEnvio(), avisosActivados()]).then(([h, a]) => { if (vivo) { setHay(h); setEn(a ? ciudadAvisos() : null); } });
    return () => { vivo = false; };
  }, []);
  if (!hay) return null;
  if (iphoneSinInstalar()) return <p className="nota-gris">Para recibir avisos de ofertas en tu iPhone, instala Cafecito: en Safari, Compartir y «Añadir a pantalla de inicio».</p>;
  const hacer = async (f: () => Promise<void>) => { setVa(true); setNota(''); try { await f(); } catch { setNota(fallo()); } setVa(false); };
  return (
    <div className="avisos-ofertas">
      {en === ciudad.id ? (
        <><p>Te avisaremos de las ofertas de {ciudad.nombre}.</p>
          <button className="enlace" disabled={va} onClick={() => void hacer(async () => { await desactivarAvisos(); setEn(null); })}>Quitar avisos</button></>
      ) : (
        <button className="boton boton-blanco" disabled={va} onClick={() => void hacer(async () => {
          if (await activarAvisos(ciudad.id)) setEn(ciudad.id);
          else setNota(avisosBloqueados() ? 'Los avisos están bloqueados. Actívalos en los ajustes del navegador.' : 'No se han activado los avisos.');
        })}>{va ? 'Un momento…' : `Avísame de ofertas en ${ciudad.nombre}`}</button>
      )}
      {nota && <p className="nota-gris" role="status">{nota}</p>}
    </div>
  );
}

let guardados: Promise<string[]> | undefined;
/** En la ficha: que te avise el último día de la oferta */
export function Recordar({ oferta, hasta }: { oferta: string; hasta: string }) {
  const [si, setSi] = useState<boolean | null>(null), [nota, setNota] = useState('');
  useEffect(() => {
    let vivo = true;
    if (puedeAvisar()) void hayEnvio().then(h => (h ? (guardados ??= backend.recordatorios()) : null)).then(g => { if (vivo && g) setSi(g.includes(oferta)); }, () => {});
    return () => { vivo = false; };
  }, [oferta]);
  if (si === null || new Date(hasta).toDateString() === new Date().toDateString()) return null;
  return (
    <>
      <button className="enlace" aria-pressed={si} onClick={async () => {
        setNota('');
        try {
          if (!si && !await avisosActivados() && !await activarAvisos()) { setNota('Para recordártela hace falta permitir los avisos.'); return; }
          await backend.recordar(oferta, !si); guardados = undefined; setSi(!si);
        } catch { setNota(fallo()); }
      }}>{si ? 'Te avisaremos el último día · Quitar' : 'Recuérdamela el último día'}</button>
      {nota && <small role="status">{nota}</small>}
    </>
  );
}
