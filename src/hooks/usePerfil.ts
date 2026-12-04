import { useCallback, useState } from 'react';
import { AJUSTES_INICIALES, type Ajustes, type PerfilId } from '../data/perfiles';

const CLAVE = 'cafecito-perfil';

interface Guardado { id: PerfilId | null; ajustes: Ajustes }

function leer(): Guardado {
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (g && typeof g === 'object') return { id: g.id ?? null, ajustes: { ...AJUSTES_INICIALES, ...g.ajustes } };
  } catch { /* sin almacenamiento */ }
  return { id: null, ajustes: AJUSTES_INICIALES };
}

/** Perfil elegido y ajustes del personalizado. Se guarda solo en este dispositivo. */
export function usePerfil() {
  const [estado, setEstado] = useState<Guardado>(leer);
  const guardar = useCallback((g: Guardado) => {
    setEstado(g);
    try { localStorage.setItem(CLAVE, JSON.stringify(g)); } catch { /* sin almacenamiento */ }
  }, []);
  const elegir = useCallback((id: PerfilId | null) => guardar({ ...leer(), id }), [guardar]);
  const guardarAjustes = useCallback((ajustes: Ajustes) => guardar({ id: 'personalizado', ajustes }), [guardar]);
  return { perfil: estado.id, ajustes: estado.ajustes, elegir, guardarAjustes };
}
