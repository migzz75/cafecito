import { useCallback, useEffect, useState } from 'react';
import { backend, type Resumen } from '../lib/opiniones';

/** Notas medias, precio de la gente y foto de portada de cada cafetería de la ciudad. */
export function useOpiniones(ciudad: string) {
  const [resumen, setResumen] = useState<Record<string, Resumen>>({});
  const [error, setError] = useState(false);

  const recargar = useCallback(async () => {
    try { setResumen(await backend.resumen(ciudad)); setError(false); } catch { setError(true); }
  }, [ciudad]);

  useEffect(() => { void recargar(); }, [recargar]);

  return { resumen, recargar, error, remoto: backend.remoto };
}
