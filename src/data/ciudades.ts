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
import { pasaListon } from './liston';

/** Ciudades activas. Para abrir una nueva: crear su archivo de datos y añadirla aquí. */
export const CIUDADES: Record<string, Ciudad> = { pamplona, donostia, bilbao, vitoria, logrono, zaragoza, valencia, madrid, barcelona, granada, salamanca, sevilla, malaga, santiago, oviedo, gijon, santander, coruna, vigo, valladolid, alicante, palma, murcia, laspalmas, cordoba, cadiz, tenerife, leon, burgos, girona, tarragona, castellon, almeria, caceres, toledo, estella };

/* En desarrollo: avisa si algún sitio de los datos no pasa el listón de calidad */
if (import.meta.env.DEV) {
  for (const c of Object.values(CIUDADES)) for (const cafe of c.cafes) {
    if (!cafe.google) console.warn(`[listón] ${cafe.nombre} (${c.nombre}) no tiene nota de Google`);
    else if (!pasaListon(cafe.google)) console.warn(`[listón] ${cafe.nombre} (${c.nombre}) no pasa: ${cafe.google.join(' · ')}`);
  }
}

export const PROXIMAMENTE: string[] = [
  
];

/** «Pamplona, Donostia y Bilbao» */
export const NOMBRES_CIUDADES = Object.values(CIUDADES).map(c => c.nombre).join(', ').replace(/, ([^,]*)$/, ' y $1');

export function ciudadDe(ll: LatLng): Ciudad | null {
  const [lat, lng] = ll;
  return Object.values(CIUDADES).find(c =>
    lat < c.bbox.n && lat > c.bbox.s && lng > c.bbox.w && lng < c.bbox.e) ?? null;
}
