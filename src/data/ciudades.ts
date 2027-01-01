import type { Ciudad, LatLng } from './tipos';
import { pamplona } from './pamplona';
import { donostia } from './donostia';
import { bilbao } from './bilbao';
import { vitoria } from './vitoria';
import { logrono } from './logrono';
import { zaragoza } from './zaragoza';
import { valencia } from './valencia';
import { madrid } from './madrid';
import { barcelona } from './barcelona';
import { granada } from './granada';
import { salamanca } from './salamanca';
import { santiago } from './santiago';
import { oviedo } from './oviedo';
import { gijon } from './gijon';
import { santander } from './santander';
import { estella } from './estella';
import { coruna } from './coruna';
import { vigo } from './vigo';
import { valladolid } from './valladolid';
import { alicante } from './alicante';
import { palma } from './palma';
import { murcia } from './murcia';
import { laspalmas } from './laspalmas';
import { cordoba } from './cordoba';
import { cadiz } from './cadiz';
import { tenerife } from './tenerife';
import { leon } from './leon';
import { burgos } from './burgos';
import { girona } from './girona';
import { tarragona } from './tarragona';
import { castellon } from './castellon';
import { almeria } from './almeria';
import { caceres } from './caceres';
import { toledo } from './toledo';
import { sevilla } from './sevilla';
import { malaga } from './malaga';
import { costadelsol } from './costadelsol';
import { elche } from './elche';
import { ibiza } from './ibiza';
import { valles } from './valles';
import { costablanca } from './costablanca';
import { costabrava } from './costabrava';
import { mallorca } from './mallorca';
import { torrevieja } from './torrevieja';
import { sitges } from './sitges';
import { lanzarote } from './lanzarote';
import { jerez } from './jerez';
import { fuerteventura } from './fuerteventura';
import { tenerifesur } from './tenerifesur';
import { costadaurada } from './costadaurada';
import { gandia } from './gandia';
import { riasbaixas } from './riasbaixas';
import { alcala } from './alcala';
import { huelva } from './huelva';
import { jaen } from './jaen';
import { grancanariasur } from './grancanariasur';
import { guadalajara } from './guadalajara';
import { costavasca } from './costavasca';
import { asturias } from './asturias';
import { lugo } from './lugo';
import { ciudadreal } from './ciudadreal';
import { cartagena } from './cartagena';
import { ourense } from './ourense';
import { cuenca } from './cuenca';
import { costadelaluz } from './costadelaluz';
import { albacete } from './albacete';
import { ferrol } from './ferrol';
import { avila } from './avila';
import { huesca } from './huesca';
import { menorca } from './menorca';
import { zamora } from './zamora';
import { sierramadrid } from './sierramadrid';
import { costatropical } from './costatropical';
import { lleida } from './lleida';
import { antequera } from './antequera';
import { teruel } from './teruel';
import { haro } from './haro';
import { urdaibai } from './urdaibai';
import { cantabria } from './cantabria';
import { tudela } from './tudela';
import { segovia } from './segovia';
import { aranjuez } from './aranjuez';
import { badajoz } from './badajoz';
import { campinasevilla } from './campinasevilla';
import { penedes } from './penedes';
import { costadamorte } from './costadamorte';
import { formentera } from './formentera';
import { melilla } from './melilla';
import { lapalma } from './lapalma';
import { pasaListon } from './liston';
import cerradas from './cerradas.json';

/** Ciudades activas. Para abrir una nueva: crear su archivo de datos y añadirla aquí. */
export const CIUDADES: Record<string, Ciudad> = { pamplona, donostia, bilbao, vitoria, logrono, zaragoza, valencia, madrid, barcelona, granada, salamanca, sevilla, malaga, santiago, oviedo, gijon, santander, coruna, vigo, valladolid, alicante, palma, murcia, laspalmas, cordoba, cadiz, tenerife, leon, burgos, girona, tarragona, castellon, almeria, caceres, toledo, costadelsol, elche, ibiza, valles, costablanca, costabrava, mallorca, torrevieja, sitges, lanzarote, jerez, fuerteventura, tenerifesur, costadaurada, gandia, riasbaixas, alcala, huelva, jaen, grancanariasur, guadalajara, costavasca, asturias, lugo, ciudadreal, cartagena, ourense, cuenca, costadelaluz, albacete, ferrol, avila, huesca, menorca, zamora, sierramadrid, costatropical, lleida, antequera, teruel, haro, urdaibai, cantabria, tudela, segovia, aranjuez, badajoz, campinasevilla, penedes, costadamorte, formentera, melilla, lapalma, estella };

/* Las que han cerrado (cerradas.json) no salen en ningún sitio. Ahí se apuntan con un toque en la revisión del mes; su ficha se borra cuando convenga */
for (const [id, sitios] of Object.entries(cerradas as Record<string, string[]>)) {
  if (CIUDADES[id]) CIUDADES[id] = { ...CIUDADES[id], cafes: CIUDADES[id].cafes.filter(c => !sitios.includes(c.id)) };
}

/* En desarrollo: avisa si algún sitio de los datos no pasa el listón de calidad */
if (import.meta.env.DEV) {
  for (const c of Object.values(CIUDADES)) for (const cafe of c.cafes) {
    if (!cafe.google) console.warn(`[listón] ${cafe.nombre} (${c.nombre}) no tiene nota de Google`);
    else if (!pasaListon(cafe.google, c.cafes.length < 40)) console.warn(`[listón] ${cafe.nombre} (${c.nombre}) no pasa: ${cafe.google.join(' · ')}`);
  }
}

export const PROXIMAMENTE: string[] = [
  
];

/** Distancia aproximada en grados de latitud, para comparar */
const lejos = ([a, b]: LatLng, [c, d]: LatLng) => Math.hypot(a - c, (b - d) * Math.cos(a * Math.PI / 180));

/** Distancia al sitio más cercano de esa ciudad */
const alMasCercano = (ll: LatLng, c: Ciudad) => Math.min(...c.cafes.map(x => x.ll ? lejos(ll, x.ll) : Infinity));

/** Las ciudades más próximas a un punto, de cerca a lejos */
export const ciudadesCerca = (ll: LatLng, n: number) =>
  Object.values(CIUDADES).map(c => ({ c, d: alMasCercano(ll, c) })).sort((a, b) => a.d - b.d).slice(0, n).map(x => x.c);

export function ciudadDe(ll: LatLng): Ciudad | null {
  const [lat, lng] = ll;
  const dentro = Object.values(CIUDADES).filter(c =>
    lat < c.bbox.n && lat > c.bbox.s && lng > c.bbox.w && lng < c.bbox.e);
  /* Las zonas de costa pueden pisarse con una ciudad vecina: gana la que tiene un sitio más cerca */
  return dentro.length > 1 ? dentro.sort((a, b) => alMasCercano(ll, a) - alMasCercano(ll, b))[0] : dentro[0] ?? null;
}
