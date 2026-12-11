// Genera los iconos del APK (mipmap-*) a partir del logo. Uso: node scripts/iconos/android.mjs
import sharp from 'sharp';
import { readFileSync } from 'node:fs';

const res = 'android/app/src/main/res';
const logo = readFileSync('public/logo.svg');
// Primer plano del icono adaptativo: solo la taza, sin el cuadrado verde, dentro de la zona segura (66/108)
const taza = readFileSync('public/logo.svg', 'utf8')
  .replace(/<rect[^>]*\/>/, '')
  .replace('viewBox="0 0 512 512"', 'viewBox="-80 -80 672 672"');

const tamaños = { mdpi: [48, 108], hdpi: [72, 162], xhdpi: [96, 216], xxhdpi: [144, 324], xxxhdpi: [192, 432] };
for (const [d, [n, fg]] of Object.entries(tamaños)) {
  await sharp(logo).resize(n, n).png().toFile(`${res}/mipmap-${d}/ic_launcher.png`);
  const r = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}"><circle cx="${n / 2}" cy="${n / 2}" r="${n / 2}" fill="#fff"/></svg>`);
  await sharp(logo).resize(n, n).composite([{ input: r, blend: 'dest-in' }]).png().toFile(`${res}/mipmap-${d}/ic_launcher_round.png`);
  await sharp(Buffer.from(taza)).resize(fg, fg).png().toFile(`${res}/mipmap-${d}/ic_launcher_foreground.png`);
}
console.log('Iconos de Android listos');
