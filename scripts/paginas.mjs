/*
 * Páginas para buscadores y para compartir: una por ciudad, por barrio o pueblo, por tema («matcha en Vigo») y por cafetería, más el sitemap.
 * Se generan al construir, después de Vite, a partir de los mismos datos que la app: no hay nada que mantener a mano.
 *   node scripts/paginas.mjs [carpeta]      URL_SITIO y BASE_PATH cambian la dirección (p. ej. al poner dominio propio)
 * No llevan notas ni reseñas de Google a propósito.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { createServer } from 'vite';

const SALIDA = process.argv[2] ?? 'dist';
const BASE = process.env.BASE_PATH || '/cafecito/';
const SITIO = (process.env.URL_SITIO || 'https://migzz75.github.io').replace(/\/$/, '') + BASE;
const MINIMO = 4; // con menos sitios, la página de un tema o un barrio no aporta nada

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const { CIUDADES } = await vite.ssrLoadModule('/src/data/ciudades.ts');
const { TAGS } = await vite.ssrLoadModule('/src/data/etiquetas.ts');
const { articulos, deTema } = await vite.ssrLoadModule('/src/data/articulos.ts');
const { slug, rutaCiudad } = await vite.ssrLoadModule('/src/lib/rutas.ts');
await vite.close();

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const corta = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…';
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

/** Cómo se dice detrás de «en»: el nombre del selector no siempre suena bien en una frase */
const EN = {
  costadelsol: 'la Costa del Sol', costablanca: 'la Costa Blanca', costabrava: 'la Costa Brava', costadaurada: 'la Costa Daurada', costatropical: 'la Costa Tropical',
  costadelaluz: 'la Costa de la Luz', costavasca: 'la costa vasca', costadamorte: 'la Costa da Morte y Noia', riasbaixas: 'las Rías Baixas', mallorca: 'los pueblos de Mallorca',
  tenerifesur: 'el norte y el sur de Tenerife', grancanariasur: 'el sur de Gran Canaria', sierramadrid: 'la sierra de Madrid', asturias: 'Avilés y la costa asturiana',
  cantabria: 'los pueblos de Cantabria', urdaibai: 'la costa de Bizkaia y Durango', valles: 'el Vallès y el Maresme', penedes: 'el Penedès e Igualada',
  campinasevilla: 'Carmona y la Campiña', haro: 'Haro y Calahorra', huesca: 'Huesca y el Pirineo',
};
const en = c => EN[c.id] ?? c.nombre;

/** Temas que la gente busca. t: título; sin él, la etiqueta no tiene página */
const TEMAS = {
  descubrir: ['por-descubrir', l => `Cafeterías por descubrir en ${l}`, 'Por descubrir'],
  matcha: ['matcha', l => `Dónde tomar matcha en ${l}`],
  canela: ['cinnamon-rolls', l => `Dónde comer cinnamon rolls en ${l}`],
  brunch: ['brunch', l => `Dónde hacer brunch en ${l}`],
  especialidad: ['cafe-de-especialidad', l => `Cafés de especialidad en ${l}`],
  tueste: ['tuestan-su-cafe', l => `Cafeterías que tuestan su propio café en ${l}`, 'Tuestan su café'],
  portatil: ['para-trabajar', l => `Cafeterías para trabajar con portátil en ${l}`],
  insta: ['bonitas', l => `Cafeterías bonitas en ${l}`],
  tartaqueso: ['tarta-de-queso', l => `Dónde comer tarta de queso en ${l}`],
  cookies: ['cookies', l => `Dónde comer cookies en ${l}`],
  terraza: ['con-terraza', l => `Cafeterías con terraza en ${l}`],
  vegano: ['veganas', l => `Cafeterías con opciones veganas en ${l}`],
  singluten: ['sin-gluten', l => `Cafeterías con opciones sin gluten en ${l}`],
};
const AVISO = { singluten: 'Si eres celíaco, confirma siempre con el local cómo evitan la contaminación cruzada.' };

const CSS = `:root{--tinta:#2A1A0E;--fondo:#F4EEDC;--papel:#FFFDF6;--linea:#DDD2B8;--cacao:#6E3B1C;--crema:#F2C14E;--gris:#6B5B49}
*{box-sizing:border-box}body{margin:0;background:var(--fondo);color:var(--tinta);font:16px/1.55 system-ui,"Segoe UI",sans-serif}
header,main,footer{max-width:760px;margin:auto;padding:16px}header{display:flex;align-items:center;justify-content:space-between;gap:12px}
.logo{display:flex;align-items:center;gap:8px;font-weight:800;font-size:1.25rem;color:inherit;text-decoration:none}.logo img{width:36px;height:36px}
h1{font-size:clamp(1.6rem,6vw,2.3rem);line-height:1.12;letter-spacing:-.02em;margin:.4em 0 .3em;text-wrap:balance}h2{font-size:1.2rem;margin:1.6em 0 .5em}
a{color:var(--cacao)}.migas{font-size:.88rem;color:var(--gris);margin:0}
.boton{display:inline-block;background:var(--crema);color:var(--tinta);border:2px solid var(--tinta);border-radius:14px;padding:10px 16px;font-weight:800;text-decoration:none}
.lista{list-style:none;padding:0;display:grid;gap:12px}.lista li{background:var(--papel);border:1px solid var(--linea);border-radius:16px;padding:14px 16px}
.lista h3{margin:0;font-size:1.12rem}.lista p{margin:.35em 0 0}.donde{color:var(--gris);font-size:.9rem}
.chips{display:flex;flex-wrap:wrap;gap:8px;list-style:none;padding:0;margin:.6em 0}.chips a,.chips span{display:block;background:var(--papel);border:1px solid var(--linea);border-radius:999px;padding:6px 12px;font-size:.92rem;text-decoration:none;color:inherit}
table{border-collapse:collapse}td{padding:3px 18px 3px 0}.nota{color:var(--gris);font-size:.9rem}footer{font-size:.9rem;color:var(--gris);border-top:1px solid var(--linea);margin-top:32px}
a:focus-visible{outline:3px solid var(--cacao);outline-offset:2px}`;

const urls = [];
async function pagina(ruta, { titulo, desc, migas = [], cuerpo, datos }) {
  const url = SITIO + ruta; urls.push(url);
  const ld = [datos, migas.length && { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [...migas, [titulo, ruta]].map(([name, r], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITIO + r })) }].filter(Boolean);
  const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(titulo)} · Cafecito</title><meta name="description" content="${esc(corta(desc, 158))}"><link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Cafecito"><meta property="og:locale" content="es_ES"><meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(corta(desc, 158))}"><meta property="og:url" content="${url}"><meta property="og:image" content="${SITIO}compartir.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#6E3B1C"><link rel="icon" href="${BASE}favicon.ico"><link rel="stylesheet" href="${BASE}cafes/estilo.css">
${ld.map(d => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`).join('')}</head>
<body><header><a class="logo" href="${BASE}"><img src="${BASE}logo.svg" alt="" width="36" height="36">Cafecito</a><a href="${BASE}cafes/">Ciudades</a></header>
<main>${migas.length ? `<p class="migas">${migas.map(([n, r]) => `<a href="${BASE}${r}">${esc(n)}</a>`).join(' › ')}</p>` : ''}<h1>${esc(titulo)}</h1>
${cuerpo}</main>
<footer><p>Cafecito: cafeterías cerca de ti y sin dejarte el sueldo. Lo que contamos sale de fuentes públicas y puede cambiar: confírmalo con el local. <a href="${BASE}privacidad.html">Privacidad</a></p></footer></body></html>`;
  const dir = join(SALIDA, ruta); await mkdir(dir, { recursive: true }); await writeFile(join(dir, 'index.html'), html);
}

const nombres = new Map(Object.values(CIUDADES).map(c => [c.id, slug(c.nombre)]));
if (new Set(nombres.values()).size !== nombres.size) throw new Error('Dos ciudades con la misma dirección');
/* Con «#app», que es como se comparten desde la app, la página pasa sola al sitio exacto (o a la lista); quien llega de un buscador se queda leyendo */
const abrir = (texto, q, qApp = q) => `<p><a class="boton" href="${BASE}?${new URLSearchParams({ ...q, de: 'buscador' })}">${texto}</a></p><script>if(location.hash==='#app')location.replace(${JSON.stringify(`${BASE}?${new URLSearchParams({ ...qApp, de: 'compartir' })}`)})</script>`;
const n = (k, uno, varios) => `${k} ${k === 1 ? uno : varios}`;

for (const c of Object.values(CIUDADES)) {
  const raiz = rutaCiudad(c), inicio = [['Ciudades', 'cafes/']], deCiudad = [...inicio, [c.nombre, raiz]];
  const rutaCafe = x => `${raiz}sitio/${x.id}/`;
  const orden = [...c.cafes].sort((a, b) => (b.google?.[1] ?? 0) - (a.google?.[1] ?? 0));
  const lista = v => `<ul class="lista">${v.map(x => `<li><h3><a href="${BASE}${rutaCafe(x)}">${esc(x.nombre)}</a></h3><p class="donde">${esc([x.direccion, x.zona].filter(Boolean).join(' · '))}</p><p>${esc(x.descripcion)}</p></li>`).join('')}</ul>`;
  const temas = Object.entries(TEMAS).map(([id, [s, t, chip]]) => ({ id, s, t, chip: TAGS[id] ?? chip, v: orden.filter(x => deTema(c, x, id)) })).filter(t => t.v.length >= MINIMO);
  const zonas = [...new Set(c.cafes.map(x => x.zona))].map(z => ({ z, s: slug(z), v: orden.filter(x => x.zona === z) }))
    .filter(z => z.v.length >= MINIMO && z.v.length < orden.length && z.z !== c.nombre).sort((a, b) => b.v.length - a.v.length);
  const enZona = z => z === 'Centro' ? `el centro de ${en(c)}` : `${z}, ${c.nombre}`;
  const chips = (tit, v) => v.length ? `<h2>${tit}</h2><ul class="chips">${v.map(([t, r]) => `<li><a href="${BASE}${r}">${esc(t)}</a></li>`).join('')}</ul>` : '';
  const chipsTema = chips('Por lo que te apetece', temas.map(t => [`${t.chip} (${t.v.length})`, `${raiz}${t.s}/`]));
  const chipsZona = chips('Por zona', zonas.map(z => [`${z.z} (${z.v.length})`, `${raiz}zona/${z.s}/`]));

  await pagina(raiz, { titulo: `Cafeterías en ${en(c)}`, migas: inicio,
    desc: `${n(orden.length, 'cafetería', 'cafeterías')} en ${en(c)} con encanto: qué pedir en cada una, dónde están y para qué van bien. Especialidad, brunch, matcha y más.`,
    cuerpo: `<p>${n(orden.length, 'sitio elegido', 'sitios elegidos')} por su ambiente y por lo que cuenta la gente, con lo que hay que pedir en cada uno.</p>${abrir('Verlas en el mapa', { ciudad: c.id })}${chipsTema}${chipsZona}<h2>Todas las cafeterías</h2>${lista(orden)}` });
  const listas = articulos(c, en(c));
  for (const t of temas) {
    /* La misma lista que sale en la app: primero las imprescindibles y luego las demás */
    const a = listas.find(l => l.tema === t.id), resto = a ? t.v.filter(x => !a.cafes.includes(x)) : [];
    await pagina(`${raiz}${t.s}/`, { titulo: a?.titulo ?? t.t(en(c)), migas: deCiudad,
    desc: `${t.t(en(c))}: ${n(t.v.length, 'sitio', 'sitios')}, como ${t.v.slice(0, 3).map(x => x.nombre).join(', ')}. Qué pedir y dónde están.`,
    cuerpo: `<p>${n(t.v.length, 'sitio', 'sitios')} de ${esc(c.nombre)} ${t.id === 'descubrir' ? 'muy bien valorados y todavía poco conocidos' : 'donde encontrarlo'}.</p>${AVISO[t.id] ? `<p class="nota">${AVISO[t.id]}</p>` : ''}${abrir('Verlos en el mapa', { ciudad: c.id, tema: t.id }, a && { ciudad: c.id, lista: t.id })}${lista(a?.cafes ?? t.v)}${resto.length ? `<h2>Más sitios</h2>${lista(resto)}` : ''}${chipsTema}` });
  }
  for (const z of zonas) await pagina(`${raiz}zona/${z.s}/`, { titulo: `Cafeterías en ${enZona(z.z)}`, migas: deCiudad,
    desc: `${n(z.v.length, 'cafetería', 'cafeterías')} en ${enZona(z.z)}: ${z.v.slice(0, 3).map(x => x.nombre).join(', ')} y más. Qué pedir y para qué van bien.`,
    cuerpo: `${abrir('Verlas en el mapa', { ciudad: c.id, zona: z.z })}${lista(z.v)}${chipsZona}` });

  for (const x of orden) {
    const cerca = x.ll ? c.cafes.filter(o => o !== x && o.ll).map(o => [o, Math.hypot(o.ll[0] - x.ll[0], (o.ll[1] - x.ll[1]) * Math.cos(x.ll[0] * Math.PI / 180))]).sort((a, b) => a[1] - b[1]).slice(0, 4).map(o => o[0]) : [];
    const h = x.horario?.some(d => d !== null) ? x.horario : null;
    const mapa = `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: `${x.nombre} ${x.direccion} ${c.nombre}` })}`;
    await pagina(rutaCafe(x), { titulo: `${x.nombre}, ${x.zona === c.nombre || x.zona === 'Centro' ? c.nombre : `${x.zona}, ${c.nombre}`}`, desc: x.descripcion, migas: deCiudad,
      datos: { '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop', name: x.nombre, url: SITIO + rutaCafe(x), description: x.descripcion,
        address: { '@type': 'PostalAddress', ...(x.direccion && { streetAddress: x.direccion }), addressLocality: x.zona, addressCountry: 'ES' },
        ...(x.ll && { geo: { '@type': 'GeoCoordinates', latitude: x.ll[0], longitude: x.ll[1] } }), ...(x.instagram && { sameAs: [`https://www.instagram.com/${x.instagram}/`] }) },
      cuerpo: `<p>${esc(x.descripcion)}</p>${x.direccion ? `<p class="donde">${esc(x.direccion)}</p>` : ''}
${abrir('Abrir en Cafecito', { ciudad: c.id, sitio: x.id })}<p><a href="${esc(mapa)}" rel="noopener">Cómo llegar</a>${x.instagram ? ` · <a href="https://www.instagram.com/${esc(x.instagram)}/" rel="noopener">Instagram</a>` : ''}</p>
<ul class="chips">${x.tags.map(t => { const tm = temas.find(o => o.id === t); return `<li>${tm ? `<a href="${BASE}${raiz}${tm.s}/">${TAGS[t]}</a>` : `<span>${TAGS[t]}</span>`}</li>`; }).join('')}</ul>
${x.precio && x.fuente !== 'gente' ? `<p>Café con leche: ${x.precio.map(p => p.toFixed(2).replace('.', ',') + ' €').join(' a ')}${x.precioVisto ? ` <span class="nota">(visto en ${esc(x.precioVisto)})</span>` : ''}</p>` : ''}
${h ? `<h2>Horario habitual</h2><table>${h.map((d, i) => `<tr><td>${DIAS[i]}</td><td>${d === null ? 'Sin confirmar' : d === '' ? 'Cerrado' : d.split(',').join(' y ')}</td></tr>`).join('')}</table><p class="nota">En festivos y vacaciones puede cambiar.</p>` : ''}
${cerca.length ? `<h2>Otras cafeterías cerca</h2>${lista(cerca)}` : ''}` });
  }
}

const ciudades = Object.values(CIUDADES).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')), total = ciudades.reduce((s, c) => s + c.cafes.length, 0);
await pagina('cafes/', { titulo: 'Cafeterías con encanto en España, ciudad a ciudad', desc: `${total} cafeterías en ${ciudades.length} ciudades y zonas de España: especialidad, brunch, matcha, cinnamon rolls y sitios para trabajar con el portátil.`,
  cuerpo: `<p>${total} cafeterías en ${ciudades.length} ciudades y zonas. Elige la tuya.</p>${abrir('Abrir el mapa', { ciudad: 'pamplona' })}<ul class="chips">${ciudades.map(c => `<li><a href="${BASE}cafes/${nombres.get(c.id)}/">${esc(c.nombre)} (${c.cafes.length})</a></li>`).join('')}</ul>` });
await writeFile(join(SALIDA, 'cafes/estilo.css'), CSS);
await writeFile(join(SALIDA, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[SITIO, ...urls].map(u => `<url><loc>${esc(u)}</loc></url>`).join('\n')}\n</urlset>\n`);
if (new Set(urls).size !== urls.length) throw new Error('Direcciones repetidas: ' + urls.filter((u, i) => urls.indexOf(u) !== i).slice(0, 5));
console.log(`${urls.length} páginas para buscadores`);
process.exit(0);
