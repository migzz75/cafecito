/*
 * Lo que se ve al mandar una cafetería por WhatsApp: una dirección corta (c/afortunato/) con su propia imagen, que al abrirla pasa a la app.
 * Se generan al construir, después de paginas.mjs, con los mismos datos que la app: no hay nada que mantener a mano.
 *   node scripts/tarjetas.mjs [carpeta] [id,id…]
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createCanvas, GlobalFonts, loadImage } from '@napi-rs/canvas';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const SALIDA = process.argv[2] ?? 'dist', SOLO = process.argv[3]?.split(',');
const BASE = process.env.BASE_PATH || '/cafecito/';
const SITIO = (process.env.URL_SITIO || 'https://migzz75.github.io').replace(/\/$/, '') + BASE;

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { CIUDADES } = await vite.ssrLoadModule('/src/data/ciudades.ts');
const { TAGS } = await vite.ssrLoadModule('/src/data/etiquetas.ts');
const { Mascota } = await vite.ssrLoadModule('/src/components/Mascota.tsx');
const { rutaCorta, rutaSitio } = await vite.ssrLoadModule('/src/lib/rutas.ts');

const C = { papel: '#FFFDF8', tinta: '#2A1A0E', gris: '#6B5B4D', crema: '#F4EEDC', cafe: '#6E3B1C', mantequilla: '#F2C14E', teja: '#B5452E' };
for (const [ruta, nombre] of [['node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', 'Titular'], ['node_modules/@fontsource/figtree/files/figtree-latin-600-normal.woff2', 'Texto'], ['node_modules/@fontsource/figtree/files/figtree-latin-700-normal.woff2', 'Texto'], ['src/assets/fuentes/damion.woff', 'Marca']])
  if (!GlobalFonts.registerFromPath(ruta, nombre)) throw new Error(`No se pudo cargar la letra ${ruta}`);
const titular = px => `800 ${px}px Titular`, letra = (px, peso = 600) => `${peso} ${px}px Texto`;

/* El dibujo según lo suyo, como en la imagen para historias */
const MASCOTA = [['canela', 'canela'], ['matcha', 'matcha'], ['especialidad', 'barista'], ['insta', 'instagramer'], ['portatil', 'portatil']];
const dibujos = {};
for (const p of new Set(MASCOTA.map(m => m[1]))) {
  const svg = renderToStaticMarkup(createElement(Mascota, { perfil: p })), [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  dibujos[p] = await loadImage(Buffer.from(svg.replace('<svg', `<svg xmlns="http://www.w3.org/2000/svg" color="${C.tinta}" width="${w * 440 / h}" height="440"`).replace(/ (width|height)="[^"]*"(?=[^>]*\1=)/g, '')));
}
await vite.close();

function partir(x, txt, ancho) {
  const v = [];
  for (const p of txt.split(/\s+/)) { const u = v.at(-1); if (u !== undefined && x.measureText(`${u} ${p}`).width <= ancho) v[v.length - 1] = `${u} ${p}`; else v.push(p); }
  return v;
}
/** Escribe en las líneas que haya, con la letra más grande que quepa; si ni así, corta con puntos suspensivos. Devuelve dónde acaba */
function bloque(x, txt, l, y, ancho, { fuente, max, min, lineas, alto = 1.06, color }) {
  let px = max, v;
  for (; ; px -= 2) { x.font = fuente(px); v = partir(x, txt, ancho); if ((v.length <= lineas && v.every(s => x.measureText(s).width <= ancho)) || px <= min) break; }
  if (v.length > lineas) { v = v.slice(0, lineas); let u = v[lineas - 1]; while (x.measureText(`${u}…`).width > ancho) u = u.replace(/\s*\S+$/, ''); v[lineas - 1] = `${u.replace(/[,;:]$/, '')}…`; }
  x.fillStyle = color;
  for (const s of v) { y += px * alto; x.fillText(s, l, y); }
  return y;
}

/* Se dibuja a 1200 × 630 y se guarda a dos tercios: en un chat se ve igual y son más de dos mil */
const W = 1200, H = 630, K = 2 / 3;
export function tarjeta(c, ciudad) {
  const lienzo = createCanvas(W * K, H * K), x = lienzo.getContext('2d');
  x.scale(K, K);
  x.fillStyle = C.mantequilla; x.fillRect(0, 0, W, H);
  const caja = (l, t, w, h, r, fondo, sombra) => { if (sombra) { x.fillStyle = C.tinta; x.beginPath(); x.roundRect(l, t + sombra, w, h, r); x.fill(); } x.fillStyle = fondo; x.beginPath(); x.roundRect(l, t, w, h, r); x.fill(); x.strokeStyle = C.tinta; x.lineWidth = 4; x.stroke(); };
  caja(44, 40, W - 88, H - 96, 40, C.papel, 12);
  const l = 92, ancho = 740;
  x.fillStyle = C.teja; x.font = letra(28, 700);
  x.fillText([...new Set([c.zona, ciudad.nombre])].join(' · ').toUpperCase(), l, 112, ancho);
  let y = bloque(x, c.nombre, l, 118, ancho, { fuente: titular, max: 104, min: 54, lineas: 2, color: C.tinta }) + 34;

  const tags = [...MASCOTA.map(m => m[0]).filter(a => c.tags.includes(a)), ...c.tags.filter(a => !MASCOTA.some(m => m[0] === a))].map(a => TAGS[a]);
  x.font = titular(26); let px = l;
  for (const s of tags) {
    const a = x.measureText(s).width + 40; if (px + a > l + ancho) break;
    x.fillStyle = C.crema; x.beginPath(); x.roundRect(px, y, a, 52, 26); x.fill(); x.strokeStyle = C.tinta; x.lineWidth = 2.5; x.stroke();
    x.fillStyle = C.tinta; x.fillText(s, px + 20, y + 35); px += a + 12;
  }
  if (tags.length) y += 62;
  const que = c.descripcion.match(/Pide: ([^.]+)\./)?.[1];
  bloque(x, que ? `Pide ${que}` : c.descripcion, l, y, ancho, { fuente: p => letra(p), max: 40, min: 32, lineas: Math.min(3, Math.floor((H - 76 - y) / 42)), alto: 1.24, color: C.gris });

  const d = dibujos[MASCOTA.find(m => c.tags.includes(m[0]))?.[1] ?? 'barista'], k = Math.min(230 / d.width, 230 / d.height);
  x.drawImage(d, 985 - d.width * k / 2, 285 - d.height * k / 2, d.width * k, d.height * k);
  x.textAlign = 'center'; x.fillStyle = C.cafe; x.font = '400 84px Marca'; x.fillText('Cafecito', 985, 500); x.textAlign = 'left';
  return lienzo;
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const corta = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
function pagina(c, ciudad) {
  const url = SITIO + rutaCorta(c.id), app = `${BASE}?${new URLSearchParams({ ciudad: ciudad.id, sitio: c.id, de: 'compartir' })}`, titulo = `${c.nombre}, ${c.zona === ciudad.nombre || c.zona === 'Centro' ? ciudad.nombre : `${c.zona}, ${ciudad.nombre}`}`;
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)} · Cafecito</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITIO}${rutaSitio(ciudad, c.id)}">
<meta name="description" content="${esc(corta(c.descripcion, 158))}"><meta property="og:type" content="website"><meta property="og:site_name" content="Cafecito"><meta property="og:locale" content="es_ES"><meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(corta(c.descripcion, 158))}"><meta property="og:url" content="${url}"><meta property="og:image" content="${url}tarjeta.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="${W * K}"><meta property="og:image:height" content="${H * K}"><meta property="og:image:alt" content="${esc(titulo)}"><meta name="twitter:card" content="summary_large_image">
<script>location.replace(${JSON.stringify(app)})</script></head><body style="font-family:system-ui;background:#F4EEDC;color:#2A1A0E;padding:24px"><p><a href="${esc(app)}">Ver ${esc(c.nombre)} en Cafecito</a></p></body></html>`;
}

const t0 = Date.now(), vistos = new Set(); let peso = 0, mayor = 0;
const todos = Object.values(CIUDADES).flatMap(ciudad => ciudad.cafes.map(c => [c, ciudad])).filter(([c]) => !SOLO || SOLO.includes(c.id));
for (const [c] of todos) { if (vistos.has(c.id)) throw new Error(`Dos cafeterías con el mismo nombre corto: ${c.id}`); vistos.add(c.id); }
for (let i = 0; i < todos.length; i += 16) await Promise.all(todos.slice(i, i + 16).map(async ([c, ciudad]) => {
  const dir = join(SALIDA, rutaCorta(c.id)), jpg = await tarjeta(c, ciudad).encode('jpeg', 80);
  peso += jpg.length; mayor = Math.max(mayor, jpg.length);
  await mkdir(dir, { recursive: true }); await writeFile(join(dir, 'tarjeta.jpg'), jpg); await writeFile(join(dir, 'index.html'), pagina(c, ciudad));
}));
console.log(`${todos.length} tarjetas para compartir · ${Math.round(peso / 1e6)} MB, la mayor ${Math.round(mayor / 1e3)} KB · ${Math.round((Date.now() - t0) / 1000)} s`);
