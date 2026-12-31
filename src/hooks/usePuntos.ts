import { useEffect, useState } from 'react';
import { backend, type MisPuntos } from '../lib/opiniones';
import { useVisitas } from '../lib/visitas';

const EVENTO = 'cafecito:puntos';
/** Avisar de que los puntos han cambiado por algo que no es una visita (p. ej. completar una lista) */
export const puntosCambiados = () => window.dispatchEvent(new Event(EVENTO));

/** Puntos de la cuenta; null sin cuenta o si no se han podido leer */
export function usePuntos(cuentaId: string | null) {
  const visitas = useVisitas();
  const [puntos, setPuntos] = useState<{ de: string; p: MisPuntos | null } | null>(null);
  useEffect(() => {
    if (!cuentaId) return;
    let vivo = true;
    const leer = () => void backend.misPuntos().then(p => { if (vivo) setPuntos({ de: cuentaId, p }); });
    leer();
    window.addEventListener(EVENTO, leer);
    return () => { vivo = false; window.removeEventListener(EVENTO, leer); };
  }, [cuentaId, visitas]);
  return puntos && puntos.de === cuentaId ? puntos.p : null;
}
