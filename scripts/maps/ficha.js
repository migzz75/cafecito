// Ficha de Google Maps: pegar como javascript_exec en una pestaña con
// https://www.google.com/maps/search/<nombre dirección ciudad>?hl=es
// Devuelve: pin (ll), horario y el texto principal de la ficha (nombre, nota, reseñas, categoría,
// dirección, web, avisos del propietario y si está «Cerrado permanentemente/temporalmente»).
await new Promise(r => setTimeout(r, 4500));
if (!document.querySelector('h1.DUwDvf')) {
  const a = document.querySelector('a.hfpxzc');
  if (a) { a.click(); await new Promise(r => setTimeout(r, 4000)); }
}
const m = location.href.match(/!3d([-\d.]+)!4d([-\d.]+)/);
const main = (document.querySelector('div[role=main]')?.innerText || '').replace(/\n\s*\n/g, '\n');
const b = document.querySelector('[data-item-id="oh"], div.OMl5r, .o0Svhf');
if (b) { b.click(); await new Promise(r => setTimeout(r, 2000)); }
const t = [...document.querySelectorAll('table')].find(x => /lunes/i.test(x.innerText));
JSON.stringify({
  ll: m ? m[1] + ',' + m[2] : null,
  horario: t ? t.innerText.replace(/\s*\n\s*/g, ' ').replace(/Copiar el horario/g, '') : '',
  main: main
    .replace(/Vista general\nReseñas\n(Información\n)?Cómo llegar\nGuardar\nCercano\nEnviar al teléfono\nCompartir/, '')
    .replace(/Sugerir un cambio[\s\S]*?Resumen de reseñas[\s\S]*?no se verifican/, '')
    .slice(0, 650),
})
