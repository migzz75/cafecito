import type { Cafe, Promo } from '../data/tipos';

/** La promo del sitio si sigue vigente (ya ha empezado y no ha caducado); si no, null. */
export function promoActiva(c: Cafe, ahora = Date.now()): Promo | null {
  const p = c.promo;
  if (!p) return null;
  if (p.desde && Date.parse(p.desde) > ahora) return null;
  return Date.parse(p.hasta) > ahora ? p : null;
}

/** «hasta hoy a las 17:00», «hasta mañana a las 17:00» o «hasta el 31/1» */
export function hastaTxt(p: Promo, ahora = new Date()): string {
  const h = new Date(p.hasta);
  const dia = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const dias = Math.round((dia(h) - dia(ahora)) / 86_400_000);
  const hora = h.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  if (hora === '23:59' && dias < 2) return dias === 0 ? 'solo hasta hoy' : 'hasta mañana';
  if (dias === 0) return `hasta hoy a las ${hora}`;
  if (dias === 1) return `hasta mañana a las ${hora}`;
  return `hasta el ${h.getDate()}/${h.getMonth() + 1}`;
}
