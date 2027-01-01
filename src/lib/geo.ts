import type { Cafe, LatLng } from '../data/tipos';

/** Distancia en línea recta en metros. */
export function metros([a, b]: LatLng, [c, d]: LatLng): number {
  const R = 6371000, r = Math.PI / 180;
  const dLat = (c - a) * r, dLng = (d - b) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Metros andando aproximados: línea recta ×1,3 por el callejeo. */
export function andando(yo: LatLng | null, cafe: Cafe): number | null {
  return yo && cafe.ll ? metros(yo, cafe.ll) * 1.3 : null;
}

/** A 80 m por minuto. */
export const minutos = (m: number) => Math.max(1, Math.round(m / 80));

export function distanciaTxt(m: number): string {
  const d = m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`;
  return `${d} · ${minutos(m)} min andando`;
}

export const eur = (v: number) => v.toFixed(2).replace('.', ',') + ' €';

export function precioTxt(p: number[] | null): string {
  if (!p) return 'sin precio aún';
  return p.length > 1 ? `${eur(p[0]).replace(' €', '')}–${eur(p[1])}` : eur(p[0]);
}

export function comoLlegarUrl(c: Cafe, ciudad: string): string {
  if (c.ll) return `https://www.google.com/maps/dir/?api=1&destination=${c.ll[0]},${c.ll[1]}&travelmode=walking`;
  const q = [c.nombre, c.direccion, ciudad].filter(Boolean).join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}
