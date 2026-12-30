/* Imágenes predefinidas de las ofertas. El orden importa: la base de datos guarda la posición. */
/* ---- Imágenes ---- */
const taza = (x: number, y: number, k: number, c = '#FFFDF8') => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#2A1A0E" stroke-width="4" stroke-linejoin="round"><path d="M58 12h10a13 13 0 0 1 0 26h-12" fill="none"/><path d="M0 4h60v20a26 26 0 0 1-26 26h-8A26 26 0 0 1 0 24z" fill="${c}"/><ellipse cx="30" cy="5" rx="30" ry="7" fill="#8A5630"/></g>`;
const txt = (t: string, x: number, y: number, s: number, c = '#2A1A0E') => `<text x="${x}" y="${y}" font-family="Bricolage Grotesque Variable,sans-serif" font-weight="800" font-size="${s}" text-anchor="middle" fill="${c}">${t}</text>`;
const cookie = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#D9A05F" stroke="#2A1A0E" stroke-width="4"/>` + [[-.4, -.3], [.3, -.45], [.45, .2], [-.1, .15], [-.45, .4], [.15, .6]].map(([a, b]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${r * .13}" fill="#4A2712"/>`).join('');
const svg = (f: string, d: string, t: string) => `<svg viewBox="0 0 140 140" role="img" aria-label="${t}"><rect width="140" height="140" fill="${f}"/>${d}</svg>`;
export const IMG = [
  ['2x1', '#F2C14E', taza(8, 76, .78) + taza(72, 76, .78) + txt('2x1', 70, 54, 46)],
  ['Descuento', '#B5452E', txt('-20%', 70, 66, 46, '#FFFDF8') + taza(42, 82, .8)],
  ['2.ª a mitad', '#EBC9A4', taza(8, 76, .78) + `<g opacity=".55">${taza(72, 76, .78)}</g>` + txt('½', 98, 60, 44)],
  ['Cookie gratis', '#CFE0E8', taza(14, 66, .95) + cookie(98, 52, 29)],
  ['Matcha', '#CFE0B8', taza(32, 52, 1.12, '#FFFDF8').replace('#8A5630', '#7FA650') + txt('matcha', 70, 36, 25)],
  ['Desayuno', '#FBE7B5', `<circle cx="70" cy="44" r="24" fill="#F2994E" stroke="#2A1A0E" stroke-width="4"/><path d="M0 62h140v78H0z" fill="#FBE7B5"/><path d="M10 62h120" stroke="#2A1A0E" stroke-width="4"/>` + taza(36, 78, .95)],
  ['Tarta', '#F3D3D0', `<g stroke="#2A1A0E" stroke-width="4" stroke-linejoin="round"><path d="M22 74 104 44a30 30 0 0 1 16 30z" fill="#FFF3D3"/><path d="M22 74h98v34H22z" fill="#F6DFA8"/><path d="M22 96h98v12H22z" fill="#C98E5A"/><circle cx="96" cy="42" r="9" fill="#B5452E"/></g>`],
  ['Novedad', '#5A2F15', txt('nuevo', 70, 58, 38, '#F2C14E') + taza(40, 78, .85)]
].map(([t, f, d]) => ({ t, s: svg(f, d, t) }));
