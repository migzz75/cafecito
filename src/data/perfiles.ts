import type { TagId } from './tipos';
import type { IconoId } from '../components/Icono';
import type { Filtros, Gusto } from '../lib/filtrar';
import type { Dimension } from '../lib/opiniones';

export type PerfilId = 'portatil' | 'instagramer' | 'barista' | 'canela' | 'matcha' | 'personalizado';

export interface Perfil {
  id: PerfilId;
  nombre: string;
  lema: string;
  icono: IconoId;
  tags: TagId[];
  /** Perfiles de producto (vienes a por eso): además de ordenar, filtran */
  filtra?: boolean;
}

export const PERFILES: Perfil[] = [
  { id: 'portatil', nombre: 'Portátil', lema: 'Vengo a currar: wifi y calma', icono: 'portatil', tags: ['portatil'] },
  { id: 'instagramer', nombre: 'Instagramer', lema: 'Si no hay foto, no fue', icono: 'insta', tags: ['insta'] },
  { id: 'barista', nombre: 'Barista', lema: 'La especialidad, primero', icono: 'especialidad', tags: ['especialidad'] },
  { id: 'canela', nombre: 'Cinnamon lover', lema: 'Vengo por el roll', icono: 'canela', tags: ['canela'], filtra: true },
  { id: 'matcha', nombre: 'Matcha lover', lema: 'Verde que te quiero verde', icono: 'matcha', tags: ['matcha'], filtra: true },
  { id: 'personalizado', nombre: 'Personalizado', lema: 'Tú pinchas, tú mezclas', icono: 'ajustes', tags: [] },
];

/** Lo que guarda el perfil personalizado (son preferencias para ordenar, no filtros). */
export interface Ajustes {
  /** Lo que te gusta: sube esos sitios */
  tags: TagId[];
  /** Precio ideal del café con leche (3 = me da igual) */
  precioMax: number;
  /** Distancia andando que te parece bien (0 = me da igual) */
  minutosMax: number;
  /** Nota de la gente que más te importa */
  nota?: Dimension;
  /** Gustos de muy cafetero: métodos, orígenes, si tuestan... */
  cafe?: Gusto[];
  /** (versiones antiguas) */
  orden?: string;
}

export const AJUSTES_INICIALES: Ajustes = { tags: [], precioMax: 3, minutosMax: 0, nota: 'general' };

/**
 * Lo que cambia al elegir un perfil: sus PREFERENCIAS y el orden «Para ti».
 * No toca los filtros: no desaparece ningún sitio.
 */
export function filtrosDePerfil(id: PerfilId, ajustes: Ajustes): Partial<Filtros> {
  if (id === 'personalizado') {
    const nota = ajustes.nota ?? 'general';
    return {
      orden: 'parati', notaDe: nota,
      prefs: { tags: ajustes.tags, nota, precioIdeal: ajustes.precioMax, minutosIdeal: ajustes.minutosMax, cafe: ajustes.cafe },
    };
  }
  const p = PERFILES.find(x => x.id === id)!;
  const nota = NOTA_DE_PERFIL[id];
  return {
    orden: 'parati', notaDe: nota, prefs: { tags: p.tags, nota, precioIdeal: 3, minutosIdeal: 0 },
    ...(p.filtra ? { tags: new Set(p.tags) } : {}),
  };
}

/** Filtros que puso un perfil de producto (para quitarlos al cambiar de perfil). */
export const tagsQueFiltra = (id: PerfilId | null): TagId[] => PERFILES.find(x => x.id === id && x.filtra)?.tags ?? [];

/** Al quitar el perfil: sin preferencias y, si estabas en «Para ti», vuelta al orden por precio. */
export const sinPerfil = (f: Filtros): Partial<Filtros> => ({ prefs: null, orden: f.orden === 'parati' ? 'precio' : f.orden });

/** Etiquetas de filtro quitando las que había puesto el perfil anterior. */
export function tagsSinPerfil(tags: Set<TagId>, anterior: PerfilId | null): Set<TagId> {
  const quitar = tagsQueFiltra(anterior);
  return new Set([...tags].filter(t => !quitar.includes(t)));
}

/** Si ordenas por nota, cada perfil mira la nota que le importa. */
const NOTA_DE_PERFIL: Record<Exclude<PerfilId, 'personalizado'>, Dimension> = {
  portatil: 'trabajar', instagramer: 'insta', barista: 'cafe', canela: 'roll', matcha: 'matcha',
};
