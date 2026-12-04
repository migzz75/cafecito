import type { TagId } from './tipos';
import type { IconoId } from '../components/Icono';
import type { Filtros } from '../lib/filtrar';
import type { Dimension } from '../lib/opiniones';

export type PerfilId = 'portatil' | 'instagramer' | 'barista' | 'canela' | 'matcha' | 'personalizado';

export interface Perfil {
  id: PerfilId;
  nombre: string;
  lema: string;
  icono: IconoId;
  tags: TagId[];
}

export const PERFILES: Perfil[] = [
  { id: 'portatil', nombre: 'Portátil', lema: 'Vengo a currar: wifi y calma', icono: 'portatil', tags: ['portatil'] },
  { id: 'instagramer', nombre: 'Instagramer', lema: 'Si no hay foto, no fue', icono: 'insta', tags: ['insta'] },
  { id: 'barista', nombre: 'Barista', lema: 'Solo café de especialidad', icono: 'especialidad', tags: ['especialidad'] },
  { id: 'canela', nombre: 'Cinnamon lover', lema: 'Vengo por el roll', icono: 'canela', tags: ['canela'] },
  { id: 'matcha', nombre: 'Matcha lover', lema: 'Verde que te quiero verde', icono: 'matcha', tags: ['matcha'] },
  { id: 'personalizado', nombre: 'Personalizado', lema: 'Tú pinchas, tú mezclas', icono: 'ajustes', tags: [] },
];

/** Lo que guarda el perfil personalizado. */
export interface Ajustes {
  tags: TagId[];
  precioMax: number;
  minutosMax: number;
  orden: Filtros['orden'];
}

export const AJUSTES_INICIALES: Ajustes = { tags: [], precioMax: 3, minutosMax: 0, orden: 'cerca' };

/** Filtros que aplica un perfil al elegirlo. */
export function filtrosDePerfil(id: PerfilId, ajustes: Ajustes): Partial<Filtros> {
  if (id === 'personalizado') {
    return { tags: new Set(ajustes.tags), precioMax: ajustes.precioMax, minutosMax: ajustes.minutosMax, orden: ajustes.orden, notaDe: 'general' };
  }
  const p = PERFILES.find(x => x.id === id)!;
  return { tags: new Set(p.tags), notaDe: NOTA_DE_PERFIL[id] };
}

/** Si ordenas por nota, cada perfil mira la nota que le importa. */
const NOTA_DE_PERFIL: Record<Exclude<PerfilId, 'personalizado'>, Dimension> = {
  portatil: 'trabajar', instagramer: 'insta', barista: 'cafe', canela: 'roll', matcha: 'matcha',
};
