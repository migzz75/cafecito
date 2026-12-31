import { useCallback, useEffect, useState } from 'react';
import type { Molino } from '../data/catas';
import { backend, type Resumen, type SitioGente } from '../lib/opiniones';

/** Notas medias, precio de la gente, foto de portada, etiquetas de la gente y sitios nuevos de la ciudad. */
export function useOpiniones(ciudad: string) {
  const [resumen, setResumen] = useState<Record<string, Resumen>>({});
  const [sitios, setSitios] = useState<SitioGente[]>([]);
  const [molinos, setMolinos] = useState<Record<string, Molino>>({});
  const [error, setError] = useState(false);

  const recargar = useCallback(async () => {
    try {
      const [r, s, m] = await Promise.all([backend.resumen(ciudad), backend.sitios(ciudad), backend.molinos(ciudad)]);
      setResumen(r); setSitios(s); setMolinos(m); setError(false);
    } catch { setError(true); }
  }, [ciudad]);

  useEffect(() => { void recargar(); }, [recargar]);

  return { resumen, sitios, molinos, recargar, error, remoto: backend.remoto };
}
