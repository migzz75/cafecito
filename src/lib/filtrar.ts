import type { Origen, Prepara } from '../data/catas';
import type { Cafe, LatLng, TagId } from '../data/tipos';
import { andando, minutos } from './geo';
import type { Dimension } from './opiniones';
import { estadoAhora } from './horario';
import { normal } from './texto';

export const SIN_LIMITE = 3;

/** ¿Se sabe el precio de bastantes sitios (4 o más, y 1 de cada 5) como para buscar por precio? Si no, filtrar los escondería casi todos */
export const hayPrecios = (cafes: Cafe[]) => cafes.filter(c => c.precio).length >= Math.max(4, cafes.length / 5);

/** Lo que te gusta (viene del perfil): NO quita sitios, solo los ordena. */
export interface Preferencias {
  tags: TagId[];
  /** Nota de la gente que más te importa */
  nota: Dimension;
  /** Precio ideal del café con leche (SIN_LIMITE = me da igual) */
  precioIdeal: number;
  /** Minutos andando que te parecen bien (0 = me da igual) */
  minutosIdeal: number;
  /** Gustos de muy cafetero (ver GUSTOS): suben los sitios que los cumplen */
  cafe?: Gusto[];
}

/** «m:v60» un método, «o:kenia» un origen, «tuestan» o «venden» */
export type Gusto = `m:${Prepara}` | `o:${Origen}` | 'tuestan' | 'venden';

export const prepara = (c: Cafe, m: Prepara) => !!c.metodos?.includes(m) || !!c.molino?.metodos.some(x => x === m);
export const conOrigen = (c: Cafe, o: Origen) => !!c.molino?.origenes.some(x => x.id === o);
/** Marcas de tostador que se saben de un sitio (sin contar si lo tuestan ellos) */
export const marcasDe = (c: Cafe) => [...new Set([...(c.tostador && c.tostador !== 'propio' ? [c.tostador] : []), ...(c.molino?.tostadores ?? []).filter(t => t.id !== 'propio').map(t => t.nombre)])];
const cumple = (c: Cafe, g: Gusto) => g === 'tuestan' ? c.tostador === 'propio' : g === 'venden' ? !!c.vende
  : g.startsWith('m:') ? prepara(c, g.slice(2) as Prepara) : conOrigen(c, g.slice(2) as Origen);

export interface Filtros {
  q: string;
  /** Filtro estricto: solo sitios que tengan TODO esto */
  tags: Set<TagId>;
  precioMax: number;      // SIN_LIMITE = me da igual
  zona: string;
  /** Del Barista: cafeterías donde alguien ha probado ese origen o esa preparación en los últimos 60 días */
  origen: Origen | '';
  metodo: Prepara | '';
  /** Solo donde sirven café de esta marca de tostador */
  marca: string;
  orden: 'parati' | 'cerca' | 'precio' | 'az' | 'nota';
  /** Con orden «nota»: qué nota manda */
  notaDe: Dimension;
  soloFavs: boolean;
  /** Solo los que tuestan su propio café */
  tuestan: boolean;
  /** Solo los que venden café para casa */
  venden: boolean;
  /** Solo los que hacen V60, Chemex, AeroPress o batch brew */
  deFiltro: boolean;
  /** Solo los que sabemos que están abiertos ahora */
  abierto: boolean;
  minutosMax: number;     // 0 = a cualquier distancia
  /** Preferencias del perfil (para el orden «Para ti») */
  prefs: Preferencias | null;
}

export const filtrosIniciales = (): Filtros => ({
  q: '', tags: new Set(), precioMax: SIN_LIMITE, zona: '', origen: '', metodo: '', marca: '', orden: 'parati', notaDe: 'general', soloFavs: false, tuestan: false, venden: false, deFiltro: false, abierto: false, minutosMax: 0, prefs: null,
});

/** Nota de Google para ordenar: con pocas reseñas se acerca a lo normal (4,4), para que un 5,0 de 20 personas no gane a un 4,8 de 900 */
const fiable = ([nota, resenas]: [number, number]) => (nota * resenas + 4.4 * 150) / (resenas + 150);

/**
 * Puntuación «Para ti»: cuanto más alta, más arriba.
 * Lo que te gusta pesa mucho; después la nota de la gente, el precio y la cercanía.
 */
export function puntuacion(c: Cafe, p: Preferencias | null, yo: LatLng | null): number {
  let s = 0;
  if (p) {
    for (const t of p.tags) if (c.tags.includes(t)) s += 4;
    for (const g of p.cafe ?? []) if (cumple(c, g)) s += 4;
    const n = c.opinion?.notas[p.nota];
    if (n !== undefined) s += (n - 3) * 1.5;
    if (p.precioIdeal < SIN_LIMITE && c.precio) s += c.precio[0] <= p.precioIdeal + 1e-9 ? 1.5 : -1.5;
  }
  /* Nota general de la gente; si aún no hay votos, la de Google */
  const g = c.opinion?.notas.general ?? (c.google && fiable(c.google));
  if (g !== undefined) s += (g - 3) * 1.5;
  const m = andando(yo, c);
  if (m !== null) {
    const min = minutos(m);
    s -= min / 8;                                   // un poco mejor cuanto más cerca
    if (p?.minutosIdeal && min <= p.minutosIdeal) s += 1.5;
  }
  return s;
}

/** Cuántas de tus preferencias cumple (para resaltarlo en la ficha). */
export const encaja = (c: Cafe, p: Preferencias | null) => (p ? p.tags.filter(t => c.tags.includes(t)) : []);

/** Lo que se mira al buscar, preparado una vez por sitio */
const textos = new WeakMap<Cafe, string>();
function buscable(c: Cafe) {
  let t = textos.get(c);
  if (t === undefined) textos.set(c, t = normal(`${c.nombre} ${c.direccion} ${c.zona} ${c.tostador ?? ''} ${c.filtro ?? ''}`));
  return t;
}

export function filtrar(cafes: Cafe[], f: Filtros, favs: Set<string>, yo: LatLng | null) {
  const limite = f.precioMax < SIN_LIMITE ? f.precioMax : null;
  const q = normal(f.q).split(/\s+/).filter(Boolean);
  let sinPrecio = 0;

  const lista = cafes.filter(c => {
    /* Calidad: un sitio añadido por la gente que la gente puntúa mal (menos de 2,5 con 3 votos o más) no se muestra */
    if (c.fuente === 'gente' && (c.opinion?.votos ?? 0) >= 3 && (c.opinion?.notas.general ?? 5) < 2.5) return false;
    if (q.length && !q.every(p => buscable(c).includes(p))) return false;
    if (f.zona && c.zona !== f.zona) return false;
    if (f.origen && !conOrigen(c, f.origen)) return false;
    if (f.metodo && !prepara(c, f.metodo)) return false;
    if (f.marca && !marcasDe(c).includes(f.marca)) return false;
    if (f.soloFavs && !favs.has(c.id)) return false;
    if (f.deFiltro && !c.filtro) return false;
    if (f.venden && !c.vende) return false;
    if (f.tuestan && c.tostador !== 'propio') return false;
    if (f.abierto && !estadoAhora(c)?.abierto) return false;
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

  const nota = (c: Cafe) => c.opinion?.notas[f.notaDe] ?? (f.notaDe === 'general' ? c.google?.[0] : undefined) ?? -1;
  const porNota = (a: Cafe, b: Cafe) =>
    nota(b) - nota(a) || (b.opinion?.votos ?? 0) - (a.opinion?.votos ?? 0) || (b.google?.[1] ?? 0) - (a.google?.[1] ?? 0) || porPrecio(a, b);

  const pts = new Map(lista.map(c => [c.id, puntuacion(c, f.prefs, yo)]));
  const paraTi = (a: Cafe, b: Cafe) => pts.get(b.id)! - pts.get(a.id)! || porPrecio(a, b);

  lista.sort(
    f.orden === 'parati' ? paraTi
      : f.orden === 'nota' ? porNota
        : f.orden === 'az' ? (a, b) => a.nombre.localeCompare(b.nombre, 'es')
          : f.orden === 'cerca' ? (yo ? porDistancia : paraTi)
            /* De casi ningún sitio se sabe el precio: los que no lo tienen, por lo recomendados que son y no por orden alfabético */
            : (a, b) => (a.precio?.[0] ?? 99) - (b.precio?.[0] ?? 99) || paraTi(a, b),
  );
  return { lista, sinPrecio };
}

/**
 * Para «Necesito cafeína YA»: los cercanos, pero si uno de tu estilo está casi igual de cerca, va antes
 * (cada cosa que te gusta vale como 3 minutos andando).
 */
export function masCercanos(cafes: Cafe[], yo: LatLng, prefs: Preferencias | null = null): Cafe[] {
  const coste = (c: Cafe) => minutos(andando(yo, c)!) - 3 * encaja(c, prefs).length;
  return cafes.filter(c => c.ll).sort((a, b) => coste(a) - coste(b) || andando(yo, a)! - andando(yo, b)!);
}
