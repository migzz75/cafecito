// Genera los iconos y la pantalla de carga de la APK a partir del logo de Cafecito.
// Uso: node scripts/iconos-android.mjs
import sharp from 'sharp';
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RES = 'android/app/src/main/res';
const VERDE = '#2C7A4C';
const FONDO = '#EEF3EA';

// Taza sin el fondo (mismos trazos que public/logo.svg)
const TAZA = `
  <path d="M196 150c-14-22 14-32 0-58M256 144c-14-22 14-32 0-58M316 150c-14-22 14-32 0-58" fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" opacity=".85"/>
  <path d="M124 190h264v96a124 124 0 0 1-124 124h-16a124 124 0 0 1-124-124z" fill="#FFD449" stroke="#17201A" stroke-width="14" stroke-linejoin="round"/>
  <path d="M388 222h22a46 46 0 0 1 0 92h-30" fill="none" stroke="#17201A" stroke-width="14" stroke-linecap="round"/>
  <ellipse cx="256" cy="194" rx="124" ry="16" fill="#17201A"/>`;

const taza = (escala, conVapor = true) =>
  `<g transform="translate(256 256) scale(${escala}) translate(-262 -250)">${conVapor ? TAZA : TAZA.split('\n').slice(2).join('\n')}</g>`;

const svg = (fondo, contenido) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${fondo}${contenido}</svg>`);

const cuadrado = svg(`<rect width="512" height="512" rx="112" fill="${VERDE}"/>`, taza(0.9));
const redondo = svg(`<circle cx="256" cy="256" r="256" fill="${VERDE}"/>`, taza(0.78));
// Icono adaptativo: la zona segura es el 66 % central
const primerPlano = svg('', taza(0.58));

const densidades = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
for (const [d, k] of Object.entries(densidades)) {
  const dir = join(RES, `mipmap-${d}`);
  await sharp(cuadrado).resize(Math.round(48 * k)).png().toFile(join(dir, 'ic_launcher.png'));
  await sharp(redondo).resize(Math.round(48 * k)).png().toFile(join(dir, 'ic_launcher_round.png'));
  await sharp(primerPlano).resize(Math.round(108 * k)).png().toFile(join(dir, 'ic_launcher_foreground.png'));
}
writeFileSync(join(RES, 'values/ic_launcher_background.xml'),
  `<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">${VERDE}</color>\n</resources>\n`);

// Pantallas de carga: mismo tamaño que las de Capacitor, fondo salvia y el logo en el centro
const carpetas = readdirSync(RES).filter(n => n.startsWith('drawable'));
for (const c of carpetas) {
  const ruta = join(RES, c, 'splash.png');
  let meta;
  try { meta = await sharp(ruta).metadata(); } catch { continue; }
  const lado = Math.round(Math.min(meta.width, meta.height) * 0.32);
  const logo = await sharp(cuadrado).resize(lado).png().toBuffer();
  const salida = await sharp({ create: { width: meta.width, height: meta.height, channels: 4, background: FONDO } })
    .composite([{ input: logo, gravity: 'center' }]).png().toBuffer();
  writeFileSync(ruta, salida);
}
console.log('Iconos y pantallas de carga generados');
