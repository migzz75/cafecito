import { useCallback, useState } from 'react';
import type { Cafe, LatLng } from '../data/tipos';
import { metros } from './geo';

/*
 * Cafeterías en las que has estado, comprobado con la ubicación. De momento se guarda solo en este móvil.
 * Clave: «ciudad/sitio». Valor: el día en que se marcó.
 */
const CLAVE = 'cafecito:visitas';
/** Margen: dentro de un local el GPS se va fácilmente un centenar de metros */
export const RADIO_VISITA = 150;

type Visitas = Record<string, string>;
const leer = (): Visitas => { try { return JSON.parse(localStorage.getItem(CLAVE) ?? '{}') as Visitas; } catch { return {}; } };

/** Metros que faltan para poder marcarla; 0 si ya estás allí */
export const faltan = (yo: LatLng, c: Cafe) => { const m = c.ll ? metros(yo, c.ll) : Infinity; return m <= RADIO_VISITA ? 0 : m; };

export function useVisitas(ciudad: string) {
  const [visitas, setVisitas] = useState(leer);
  const marcar = useCallback((id: string) => setVisitas(v => {
    const n = { ...v, [`${ciudad}/${id}`]: new Date().toISOString().slice(0, 10) };
    try { localStorage.setItem(CLAVE, JSON.stringify(n)); } catch { /* sin almacenamiento: dura lo que dure abierta */ }
    return n;
  }), [ciudad]);
  return { estuve: (id: string) => `${ciudad}/${id}` in visitas, marcar };
}
