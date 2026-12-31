/* Opciones de las catas. Las mismas listas que en supabase/catas.sql: si se añade una, en los dos sitios. */
export const ORIGENES = {
  etiopia: 'Etiopía', colombia: 'Colombia', kenia: 'Kenia', brasil: 'Brasil', guatemala: 'Guatemala', costarica: 'Costa Rica', honduras: 'Honduras', peru: 'Perú',
  ruanda: 'Ruanda', burundi: 'Burundi', elsalvador: 'El Salvador', panama: 'Panamá', mexico: 'México', nicaragua: 'Nicaragua', indonesia: 'Indonesia', mezcla: 'Mezcla',
} as const;
export const METODOS = { espresso: 'Espresso', leche: 'Con leche', v60: 'V60', aeropress: 'Aeropress', jarra: 'Filtro de jarra', coldbrew: 'Cold brew' } as const;
export const SABORES = { afrutado: 'Afrutado', floral: 'Floral', citrico: 'Cítrico', chocolate: 'Chocolate', frutossecos: 'Frutos secos', caramelo: 'Caramelo' } as const;

export type Origen = keyof typeof ORIGENES;
export type Metodo = keyof typeof METODOS;
/** Preparaciones por las que se puede buscar: las de las catas y Chemex */
export type Prepara = Metodo | 'chemex';
export const PREPARA: Record<Prepara, string> = { v60: 'V60', chemex: 'Chemex', aeropress: 'AeroPress', jarra: 'Filtro de jarra (batch brew)', coldbrew: 'Cold brew', espresso: 'Espresso', leche: 'Con leche' };
export type Sabor = keyof typeof SABORES;

/** Los que cuentan para el pasaporte: países, sin «mezcla» */
export const PAISES = (Object.keys(ORIGENES) as Origen[]).filter(o => o !== 'mezcla');

/** Lo que la gente ha probado en una cafetería en los últimos 60 días */
export interface Molino { origenes: { id: Origen; dia: string }[]; metodos: Metodo[]; sabores: Sabor[]; tostadores: { id: string; nombre: string; dia: string }[] }

export interface MiCata { id: string; ciudad: string; cafe: string; dia: string; origen: Origen | null; metodo: Metodo | null; sabores: Sabor[]; tostador: string | null }

export const claves = <K extends string>(o: Record<K, string>) => Object.keys(o) as K[];
