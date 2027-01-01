import type { Cafe } from '../data/tipos';
import { bloque, C, caja, corazon, firma, letra, lienzo, pie, recortar, titular, ANCHO } from './lienzo';

export interface DatosLista {
  titulo: string;
  cafes: Cafe[];
  /** Ids tachados; vacío: la lista en blanco */
  hechas?: ReadonlySet<string>;
  direccion: string;
  alto?: number;
  fondo?: string;
}

/** Una lista «para ir tachando». 1920 de alto para historias y 1350 para publicaciones */
export async function tarjetaLista({ titulo, cafes, hechas = new Set(), direccion, alto = 1920, fondo = C.crema }: DatosLista) {
  const z = await lienzo(alto, fondo), { x } = z, historia = alto > 1500, oscuro = fondo === C.cafe;
  const tinta = oscuro ? C.claro : C.tinta;
  const arriba = historia ? 250 : 90, abajo = historia ? 1560 : alto - 190;
  firma(z, historia ? 180 : 92, { px: historia ? 112 : 92, color: oscuro ? C.mantequilla : C.cafe });
  const fin = bloque(z, titulo, ANCHO / 2, arriba + (historia ? 20 : 74), 940, { max: historia ? 84 : 76, min: 50, lineas: 3, centro: true, color: tinta });
  const t = fin + 52, h = abajo - t, paso = Math.min((h - 36) / cafes.length, 122), cajaAlta = paso * cafes.length + 36;
  caja(z, 70, t, 940, cajaAlta, { r: 44 });
  cafes.forEach((c, i) => {
    const y = t + 18 + paso * i, m = y + paso / 2, hecha = hechas.has(c.id), lado = Math.min(54, paso * .58);
    if (i) { x.strokeStyle = C.linea; x.lineWidth = 2; x.beginPath(); x.moveTo(106, y); x.lineTo(974, y); x.stroke(); }
    x.beginPath(); x.roundRect(108, m - lado / 2, lado, lado, 13); x.fillStyle = hecha ? C.cafe : C.papel; x.fill(); x.strokeStyle = C.tinta; x.lineWidth = 4; x.stroke();
    if (hecha) corazon(x, 108 + lado / 2, m + 2, lado * .62, C.claro);
    const px = Math.min(48, paso * .5);
    x.font = letra(px * .68, 600); const zona = recortar(x, c.zona, 300), a = x.measureText(zona).width;
    x.fillStyle = C.gris; x.textAlign = 'right'; x.fillText(zona, 972, m + px * .28);
    x.font = titular(px); x.fillStyle = C.tinta; x.textAlign = 'left'; x.fillText(recortar(x, c.nombre, 770 - a), 192, m + px * .34);
  });
  pie(z, historia ? 1650 : alto - 104, hechas.size ? `Llevo ${hechas.size} de ${cafes.length}. ¿Y tú?` : '¿Cuántos conoces?', direccion, { color: tinta, suave: oscuro ? C.claro : C.gris });
  return z.canvas;
}
