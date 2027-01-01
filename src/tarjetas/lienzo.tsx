import type { ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';

/*
 * Lo común de las imágenes para compartir (historias e Instagram): se dibujan en el propio móvil, con la marca y las letras de la app.
 * Nada sale del dispositivo hasta que la persona pulsa compartir.
 */
export const C = { crema: '#F4EEDC', papel: '#FFFDF8', tinta: '#2A1A0E', gris: '#6B5B4D', linea: '#DFD2BC', cafe: '#6E3B1C', mantequilla: '#F2C14E', teja: '#B5452E', claro: '#FFF7E6' } as const;
export const ANCHO = 1080;

const TITULAR = '"Bricolage Grotesque Variable", "Segoe UI", system-ui, sans-serif', TEXTO = 'Figtree, "Segoe UI", system-ui, sans-serif', MARCA = 'Damion, "Brush Script MT", cursive';
export const titular = (px: number) => `800 ${px}px ${TITULAR}`;
export const letra = (px: number, peso = 600) => `${peso} ${px}px ${TEXTO}`;
const marca = (px: number) => `400 ${px}px ${MARCA}`;

export interface Lienzo { canvas: HTMLCanvasElement; x: CanvasRenderingContext2D; alto: number }

/** Lienzo con el fondo puesto y las letras cargadas (si alguna falla, sale con la del sistema) */
export async function lienzo(alto: number, fondo: string): Promise<Lienzo> {
  await Promise.allSettled([titular(80), letra(40, 600), letra(40, 700), marca(80)].map(f => document.fonts.load(f, 'Cafecito áéñ')));
  const canvas = document.createElement('canvas');
  canvas.width = ANCHO; canvas.height = alto;
  const x = canvas.getContext('2d');
  if (!x) throw new Error('Este navegador no puede preparar la imagen');
  x.fillStyle = fondo; x.fillRect(0, 0, ANCHO, alto);
  x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
  return { canvas, x, alto };
}

export const aBlob = (c: HTMLCanvasElement) => new Promise<Blob>((ok, mal) => c.toBlob(b => (b ? ok(b) : mal(new Error('No se pudo preparar la imagen'))), 'image/png'));

/** Dibuja un componente SVG de la app (la taza, una mascota, un icono) encajado en una caja */
export async function dibujar({ x }: Lienzo, el: ReactElement, cx: number, cy: number, ancho: number, alto: number, color: string = C.tinta) {
  const caja = document.createElement('div'), raiz = createRoot(caja);
  flushSync(() => raiz.render(el));
  const svg = caja.querySelector('svg')!, [, , w, h] = svg.getAttribute('viewBox')!.split(' ').map(Number);
  const k = Math.min(ancho / w, alto / h);
  svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  /* Al triple, para que salga nítido; el vapor toma su estilo de index.css, que aquí no llega */
  svg.setAttribute('width', String(w * k * 3)); svg.setAttribute('height', String(h * k * 3)); svg.setAttribute('color', color);
  svg.querySelectorAll('.vapor').forEach(v => { for (const [a, b] of [['fill', 'none'], ['stroke', C.gris], ['stroke-width', '5'], ['stroke-linecap', 'round']]) v.setAttribute(a, b); });
  const datos = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  raiz.unmount();
  const img = new Image();
  await new Promise<void>((ok, mal) => { img.onload = () => ok(); img.onerror = () => mal(new Error('No se pudo preparar la imagen')); img.src = datos; });
  x.drawImage(img, cx - w * k / 2, cy - h * k / 2, w * k, h * k);
}

/** Caja con borde de tinta y la sombra seca de los botones */
export function caja({ x }: Lienzo, l: number, t: number, w: number, h: number, { r = 40, fondo = C.papel as string, borde = 5, sombra = 12 } = {}) {
  if (sombra) { x.fillStyle = C.tinta; x.beginPath(); x.roundRect(l, t + sombra, w, h, r); x.fill(); }
  x.fillStyle = fondo; x.beginPath(); x.roundRect(l, t, w, h, r); x.fill();
  if (borde) { x.strokeStyle = C.tinta; x.lineWidth = borde; x.stroke(); }
}

/** Parte un texto en líneas que caben */
export function partir(x: CanvasRenderingContext2D, txt: string, ancho: number): string[] {
  const v: string[] = [];
  for (const p of txt.split(/\s+/)) {
    const u = v[v.length - 1];
    if (u !== undefined && x.measureText(`${u} ${p}`).width <= ancho) v[v.length - 1] = `${u} ${p}`; else v.push(p);
  }
  return v;
}
/** Recorta con puntos suspensivos */
export function recortar(x: CanvasRenderingContext2D, txt: string, ancho: number) {
  if (x.measureText(txt).width <= ancho) return txt;
  let t = txt;
  while (t && x.measureText(`${t}…`).width > ancho) t = t.slice(0, -1);
  return `${t.trimEnd()}…`;
}

/** Texto en varias líneas, tan grande como quepa. t: dónde empieza por arriba. Devuelve la línea de base de la última */
export function bloque({ x }: Lienzo, txt: string, l: number, t: number, ancho: number,
  { fuente = titular, max = 100, min = 40, lineas = 3, alto = 1.06, color = C.tinta as string, centro = false } = {}) {
  let px = max, v: string[];
  for (;;) {
    x.font = fuente(px); v = partir(x, txt, ancho);
    if (px <= min || (v.length <= lineas && v.every(s => x.measureText(s).width <= ancho))) break;
    px -= 2;
  }
  if (v.length > lineas) v = [...v.slice(0, lineas - 1), v.slice(lineas - 1).join(' ')];
  x.fillStyle = color; x.textAlign = centro ? 'center' : 'left';
  v.forEach((s, i) => x.fillText(recortar(x, s, ancho), l, t + px * .8 + i * px * alto));
  x.textAlign = 'left';
  return t + px * .8 + (v.length - 1) * px * alto;
}

/** Pegatina redondeada y algo torcida. cx, cy: el centro. Devuelve el ancho */
export function pegatina({ x }: Lienzo, txt: string, cx: number, cy: number, { px = 46, giro = -3, fondo = C.mantequilla as string, color = C.tinta as string, max = 900 } = {}) {
  x.save();
  x.font = titular(px);
  const t = recortar(x, txt, max - px * 1.4), w = x.measureText(t).width + px * 1.4, h = px * 1.75;
  x.translate(cx, cy); x.rotate(giro * Math.PI / 180);
  x.fillStyle = C.tinta; x.beginPath(); x.roundRect(-w / 2, -h / 2 + 7, w, h, h / 2); x.fill();
  x.fillStyle = fondo; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, h / 2); x.fill();
  x.strokeStyle = C.tinta; x.lineWidth = 5; x.stroke();
  x.fillStyle = color; x.textAlign = 'center'; x.fillText(t, 0, px * .35);
  x.restore();
  return w;
}

/** El corazón de la espuma del logo */
export function corazon(x: CanvasRenderingContext2D, cx: number, cy: number, ancho: number, color: string) {
  x.save(); x.translate(cx, cy); x.scale(ancho / 140, ancho / 140);
  x.fillStyle = color; x.fill(new Path2D('M0 60c-40-26-70-52-70-86a34 34 0 0 1 70-14 34 34 0 0 1 70 14c0 34-30 60-70 86z'));
  x.restore();
}

/** «Cafecito» con su letra, centrado */
export function firma({ x }: Lienzo, cy: number, { px = 120, color = C.cafe as string } = {}) {
  x.font = marca(px); x.fillStyle = color; x.textAlign = 'center'; x.fillText('Cafecito', ANCHO / 2, cy + px * .3); x.textAlign = 'left';
}

/** Dirección corta de la app, sin https ni barra final */
export const corta = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

/** Pie: una frase y dónde encontrarla */
export function pie({ x }: Lienzo, y: number, frase: string, direccion: string, { color = C.tinta as string, suave = C.gris as string } = {}) {
  x.textAlign = 'center';
  x.font = letra(38, 600); x.fillStyle = suave; x.fillText(frase, ANCHO / 2, y);
  x.font = letra(42, 700); x.fillStyle = color; x.fillText(corta(direccion), ANCHO / 2, y + 56);
  x.textAlign = 'left';
}
