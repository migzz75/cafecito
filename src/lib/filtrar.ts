import type { Cafe, LatLng, TagId } from '../data/tipos';
import { andando, minutos } from './geo';
import type { Dimension } from './opiniones';

export const SIN_LIMITE = 3;

export interface Filtros {
  q: string;
  tags: Set<TagId>;
  precioMax: number;      // SIN_LIMITE = me da igual
  zona: string;
  orden: 'cerca' | 'precio' | 'az' | 'nota';
  /** Con orden «nota»: qué nota manda */
  notaDe: Dimension;
  soloFavs: boolean;
  minutosMax: number;     // 0 = a cualquier distancia
}

export const filtrosIniciales = (): Filtros => ({
  q: '', tags: new Set(), precioMax: SIN_LIMITE, zona: '', orden: 'precio', notaDe: 'general', soloFavs: false, minutosMax: 0,
});

export function filtrar(cafes: Cafe[], f: Filtros, favs: Set<string>, yo: LatLng | null) {
  const limite = f.precioMax < SIN_LIMITE ? f.precioMax : null;
  const q = f.q.trim().toLowerCase();
  let sinPrecio = 0;

  const lista = cafes.filter(c => {
    if (q && !`${c.nombre} ${c.direccion} ${c.zona}`.toLowerCase().includes(q)) return false;
    if (f.zona && c.zona !== f.zona) return false;
    if (f.soloFavs && !favs.has(c.id)) return false;
    for (const t of f.tags) if (!c.tags.includes(t)) return false;
    if (yo && f.minutosMax) {
      const m = andando(yo, c);
      if (m === null || minutos(m) > f.minutosMax) return false;
    }
    if (limite !== null) {
      if (!c.precio) { sinPrecio++; return false; }
      if (c.precio[0] > limite + 1e-9) return false;
    }
    return true;
  });

  const porPrecio = (a: Cafe, b: Cafe) =>
    (a.precio?.[0] ?? 99) - (b.precio?.[0] ?? 99) || a.nombre.localeCompare(b.nombre, 'es');
  const porDistancia = (a: Cafe, b: Cafe) =>
    (andando(yo, a) ?? 1e9) - (andando(yo, b) ?? 1e9) || porPrecio(a, b);

  const nota = (c: Cafe) => c.opinion?.notas[f.notaDe] ?? -1;
  const porNota = (a: Cafe, b: Cafe) =>
    nota(b) - nota(a) || (b.opinion?.votos ?? 0) - (a.opinion?.votos ?? 0) || porPrecio(a, b);

  lista.sort(
    f.orden === 'nota' ? porNota
      : f.orden === 'az' ? (a, b) => a.nombre.localeCompare(b.nombre, 'es')
      : f.orden === 'cerca' && yo ? porDistancia
        : porPrecio,
  );
  return { lista, sinPrecio };
}

/** Los más cercanos con pin, para el botón de emergencia. */
export function masCercanos(cafes: Cafe[], yo: LatLng): Cafe[] {
  return cafes.filter(c => c.ll).sort((a, b) => andando(yo, a)! - andando(yo, b)!);
}
