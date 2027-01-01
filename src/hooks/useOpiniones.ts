import { useCallback, useEffect, useRef, useState } from 'react';
import type { Molino } from '../data/catas';
import { backend, type Resumen, type SitioGente } from '../lib/opiniones';

interface Datos { ciudad: string; resumen: Record<string, Resumen>; sitios: SitioGente[]; molinos: Record<string, Molino> }
const NADA: Datos = { ciudad: '', resumen: {}, sitios: [], molinos: {} };

/** Notas medias, precio de la gente, foto de portada, etiquetas de la gente y sitios nuevos de la ciudad. */
export function useOpiniones(ciudad: string) {
  /* Van juntos y con su ciudad: al cambiar, lo de la anterior deja de verse aunque la nueva tarde o falle */
  const [datos, setDatos] = useState<Datos>(NADA);
  const [error, setError] = useState(false);

  const pedida = useRef(0);
  const recargar = useCallback(async () => {
    /* Si se pide otra vez antes de que conteste, manda la última */
    const turno = ++pedida.current;
    try {
      const [r, s, m] = await Promise.all([backend.resumen(ciudad), backend.sitios(ciudad), backend.molinos(ciudad)]);
      if (turno !== pedida.current) return;
      setDatos({ ciudad, resumen: r, sitios: s, molinos: m }); setError(false);
    } catch { if (turno === pedida.current) setError(true); }
  }, [ciudad]);

  useEffect(() => { void recargar(); }, [recargar]);

  const { resumen, sitios, molinos } = datos.ciudad === ciudad ? datos : NADA;
  return { resumen, sitios, molinos, recargar, error, remoto: backend.remoto };
}
