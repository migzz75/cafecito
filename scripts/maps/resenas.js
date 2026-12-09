// Temas de las reseñas de Google Maps (fuente fiable para el «Pide:» y los avisos).
// Pegar como javascript_exec en una pestaña con https://www.google.com/maps/search/<nombre ciudad>?hl=es
// Devuelve: nombre, Instagram si la ficha lo enlaza, temas («matcha 12; tostadas 9…») y 5 reseñas recortadas.
await new Promise(r => setTimeout(r, 4500));
if (!document.querySelector('h1.DUwDvf')) {
  const a = document.querySelector('a.hfpxzc');
  if (a) { a.click(); await new Promise(r => setTimeout(r, 4000)); }
}
const ig = [...document.querySelectorAll('a[href*="instagram.com"]')].map(a => a.href)[0] || '';
const tab = [...document.querySelectorAll('button[role=tab]')].find(b => /Reseñas/.test(b.innerText));
if (tab) { tab.click(); await new Promise(r => setTimeout(r, 2500)); }
const temas = [...document.querySelectorAll('button[aria-label*="mencion"]')]
  .map(b => b.getAttribute('aria-label').replace(/, mencionado en (\d+) reseñas?/, ' $1'))
  .slice(0, 10).join('; ');
const res = [...document.querySelectorAll('span.wiI7pd')].slice(0, 5).map(s => s.textContent.slice(0, 120));
JSON.stringify({ h: document.querySelector('h1.DUwDvf')?.textContent, ig, temas, res })
