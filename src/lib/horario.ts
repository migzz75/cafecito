import type { Cafe } from '../data/tipos';

/*
 * Horario habitual, de lunes a domingo: "8:00-14:00,17:00-20:00", "" si cierra y null si no lo hemos podido confirmar.
 * Es el de una semana normal: no sabe de festivos ni vacaciones, y así se dice en la ficha.
 */
export const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];

const min = (h: string) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
/** Tramos en minutos; si pasa de medianoche (20:00-2:00), el final suma un día */
function tramos(t: string): [number, number][] {
  return t ? t.split(',').map(x => { const [a, b] = x.split('-').map(min); return [a, b <= a ? b + 1440 : b]; }) : [];
}
const hora = (m: number) => `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`;

/** Festivos nacionales fijos y sus vísperas: esos días no se afirma nada. Los locales no están. */
const FESTIVOS = new Set(['1-1', '1-6', '5-1', '8-15', '10-12', '11-1', '12-6', '12-8', '12-24', '12-25', '12-31', '1-5']);
export const esFestivo = (d: Date) => FESTIVOS.has(`${d.getMonth() + 1}-${d.getDate()}`);

export interface Estado { abierto: boolean; txt: string }

/** null: no lo sabemos */
export function estadoAhora(c: Cafe, ahora = new Date()): Estado | null {
  const h = c.horario;
  if (!h || esFestivo(ahora)) return null;
  const d = (ahora.getDay() + 6) % 7, m = ahora.getHours() * 60 + ahora.getMinutes();
  const ayer = h[(d + 6) % 7];
  for (const [, b] of tramos(ayer ?? '')) if (b > 1440 && m < b - 1440) return { abierto: true, txt: `Abierto hasta las ${hora(b)}` };
  const hoy = h[d];
  if (hoy === null) return null;
  for (const [a, b] of tramos(hoy)) {
    if (m >= a && m < b) return { abierto: true, txt: `Abierto hasta las ${hora(b)}` };
    if (m < a) return { abierto: false, txt: `Cerrado · abre a las ${hora(a)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const x = h[(d + i) % 7];
    if (x === null || esFestivo(new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + i))) return { abierto: false, txt: 'Cerrado ahora' };
    if (x) return { abierto: false, txt: `Cerrado · abre ${i === 1 ? 'mañana' : `el ${DIAS[(d + i) % 7]}`} a las ${hora(tramos(x)[0][0])}` };
  }
  return { abierto: false, txt: 'Cerrado ahora' };
}

export const diaTxt = (t: string | null) => (t === null ? 'Sin confirmar' : t ? t.replaceAll('-', ' a ').replaceAll(',', ' y ') : 'Cerrado');
