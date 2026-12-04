export type LatLng = [lat: number, lng: number];

export type TagId =
  | 'portatil' | 'canela' | 'insta' | 'terraza' | 'especialidad' | 'brunch'
  | 'bolleria' | 'singluten' | 'vegano' | 'tranquilo' | 'clasico';

export interface Cafe {
  id: string;
  nombre: string;
  zona: string;
  direccion: string;
  /** Precio del café solo: [precio] o [mínimo, máximo]. null si no lo sabemos. */
  precio: number[] | null;
  /** 'lista': precio comprobado en el listado inicial. 'web': sacado de reseñas. */
  fuente: 'lista' | 'web';
  /** Coordenadas del pin de Google Maps. null si aún no lo tenemos. */
  ll: LatLng | null;
  descripcion: string;
  tags: TagId[];
  nota?: string;
}

export interface Ciudad {
  id: string;
  nombre: string;
  actualizado: string;
  centro: LatLng;
  zoom: number;
  /** Zona de cobertura: si te localizamos fuera, te avisamos. */
  bbox: { n: number; s: number; w: number; e: number };
  cafes: Cafe[];
}
