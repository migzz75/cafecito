import { useCallback, useState } from 'react';

const CLAVE = 'cafecito-favs';

function leer(): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(CLAVE) || '[]')); } catch { return new Set(); }
}

export function useFavs() {
  const [favs, setFavs] = useState<Set<string>>(leer);
  const toggle = useCallback((id: string) => {
    setFavs(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      try { localStorage.setItem(CLAVE, JSON.stringify([...next])); } catch { /* sin almacenamiento */ }
      return next;
    });
  }, []);
  return { favs, toggle };
}
