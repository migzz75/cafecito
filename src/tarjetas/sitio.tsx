import { Mascota } from '../components/Mascota';
import { TAGS } from '../data/etiquetas';
import type { PerfilId } from '../data/perfiles';
import type { Cafe, Ciudad, TagId } from '../data/tipos';
import { ANCHO, bloque, C, caja, dibujar, firma, letra, lienzo, pegatina, pie, recortar, titular } from './lienzo';

const MASCOTA: [TagId, PerfilId][] = [['canela', 'canela'], ['matcha', 'matcha'], ['especialidad', 'barista'], ['insta', 'instagramer'], ['portatil', 'portatil']];
/** Lo que hay que pedir, según la descripción de la ficha */
export const pedir = (c: Cafe) => c.descripcion.match(/Pide: ([^.]+)\./)?.[1] ?? null;

/** Una cafetería, para historias: 1080 × 1920 */
export async function tarjetaSitio({ ciudad, c, direccion }: { ciudad: Ciudad; c: Cafe; direccion: string }) {
  const z = await lienzo(1920, C.mantequilla), { x } = z, l = 80, t = 420, w = 920, h = 1060;
  firma(z, 200, { px: 124 });
  caja(z, l, t, w, h, { r: 52 });
  pegatina(z, '¿Te vienes?', ANCHO / 2, t, { px: 64, giro: -3, fondo: C.cafe, color: C.claro });
  x.textAlign = 'center'; x.font = letra(38, 700); x.fillStyle = C.teja;
  x.fillText(recortar(x, [...new Set([c.zona, ciudad.nombre])].join(' · ').toUpperCase(), w - 120), ANCHO / 2, t + 150);
  let y = bloque(z, c.nombre, ANCHO / 2, t + 190, w - 110, { max: 132, min: 60, lineas: 3, centro: true });

  /* Hasta cuatro etiquetas, las más suyas primero, en filas centradas */
  const tags = [...MASCOTA.map(m => m[0]).filter(a => c.tags.includes(a)), ...c.tags.filter(a => !MASCOTA.some(m => m[0] === a))].slice(0, 4).map(a => TAGS[a]);
  const fuente = titular(34), filas: string[][] = [];
  x.font = fuente;
  const ancho = (s: string) => x.measureText(s).width + 48;
  for (const s of tags) {
    const u = filas[filas.length - 1];
    if (u && u.reduce((a, b) => a + ancho(b) + 16, 0) + ancho(s) <= w - 100) u.push(s); else filas.push([s]);
  }
  y += 56;
  for (const f of filas) {
    let px = ANCHO / 2 - (f.reduce((a, b) => a + ancho(b), 0) + 16 * (f.length - 1)) / 2;
    for (const s of f) {
      const a = ancho(s);
      x.fillStyle = C.crema; x.beginPath(); x.roundRect(px, y, a, 66, 33); x.fill(); x.strokeStyle = C.tinta; x.lineWidth = 3; x.stroke();
      x.fillStyle = C.tinta; x.textAlign = 'left'; x.fillText(s, px + 24, y + 45); px += a + 16;
    }
    y += 82;
  }
  const que = pedir(c);
  if (que) bloque(z, `Pide ${que}`, ANCHO / 2, Math.max(y + 30, t + 610), w - 130, { fuente: p => letra(p, 600), max: 58, min: 36, lineas: 4, alto: 1.28, color: C.gris, centro: true });
  await dibujar(z, <Mascota perfil={MASCOTA.find(m => c.tags.includes(m[0]))?.[1] ?? 'barista'} />, ANCHO / 2, t + h - 50, 210, 210);
  pie(z, 1660, c.instagram ? `@${c.instagram}` : 'Más sitios así en', direccion, { suave: C.tinta });
  return z.canvas;
}
