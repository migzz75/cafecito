import { useCallback, useEffect, useState } from 'react';
import { backend, type Resumen, type SitioGente } from '../lib/opiniones';

/** Notas medias, precio de la gente, foto de portada, etiquetas de la gente y sitios nuevos de la ciudad. */
export function useOpiniones(ciudad: string) {
  const [resumen, setResumen] = useState<Record<string, Resumen>>({});
  const [sitios, setSitios] = useState<SitioGente[]>([]);
  const [error, setError] = useState(false);

  const recargar = useCallback(async () => {
    try {
      const [r, s] = await Promise.all([backend.resumen(ciudad), backend.sitios(ciudad)]);
      setResumen(r); setSitios(s); setError(false);
    } catch { setError(true); }
  }, [ciudad]);

  useEffect(() => { void recargar(); }, [recargar]);

  return { resumen, sitios, recargar, error, remoto: backend.remoto };
}
