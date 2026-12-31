import { useSyncExternalStore } from 'react';
import type { Cafe, Ciudad, LatLng } from '../data/tipos';
import { metros } from './geo';
import { backend } from './opiniones';

/*
 * Cafeterías en las que has estado, comprobado con la ubicación. Se guardan en el móvil y, con cuenta, también en ella (supabase/puntos.sql):
 * a dónde fuiste y qué día, nunca tu posición. Clave: «ciudad/sitio». Valor: el día.
 */
const CLAVE = 'cafecito:visitas';
/** Margen: dentro de un local el GPS se va fácilmente un centenar de metros */
export const RADIO_VISITA = 150;

type Visitas = Readonly<Record<string, string>>;
const oyentes = new Set<() => void>();
let actual: Visitas = (() => { try { return JSON.parse(localStorage.getItem(CLAVE) ?? '{}') as Visitas; } catch { return {}; } })();
function poner(v: Visitas) {
  actual = v;
  try { localStorage.setItem(CLAVE, JSON.stringify(v)); } catch { /* sin almacenamiento: dura lo que dure abierta */ }
  for (const o of oyentes) o();
}
const escuchar = (o: () => void) => { oyentes.add(o); return () => { oyentes.delete(o); }; };

export const useVisitas = () => useSyncExternalStore(escuchar, () => actual);
export const claveVisita = (ciudad: string, id: string) => `${ciudad}/${id}`;
export const olvidarVisitas = () => poner({});

/** Día de hoy en el móvil (no en UTC, que de madrugada sería ayer) */
const hoy = () => new Date().toLocaleDateString('sv-SE');
const aLista = (v: Visitas) => Object.entries(v).map(([k, dia]) => { const i = k.indexOf('/'); return { ciudad: k.slice(0, i), cafe: k.slice(i + 1), dia }; });

/** Al entrar con la cuenta: sube lo de este móvil y baja lo que ya hubiera en ella */
export async function sincronizarVisitas() {
  const enCuenta = await backend.misVisitas();
  if (!enCuenta) return;
  const hay = new Set(enCuenta.map(v => claveVisita(v.ciudad, v.cafe))), faltanSubir = aLista(actual).filter(v => !hay.has(claveVisita(v.ciudad, v.cafe)));
  if (faltanSubir.length) await backend.apuntarVisitas(faltanSubir);
  poner({ ...actual, ...Object.fromEntries(enCuenta.map(v => [claveVisita(v.ciudad, v.cafe), v.dia])) });
}

/** Metros que faltan para poder marcarla; 0 si ya estás allí */
const faltan = (yo: LatLng, c: Cafe) => { const m = c.ll ? metros(yo, c.ll) : Infinity; return m <= RADIO_VISITA ? 0 : m; };
const lejosTxt = (m: number) => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10_000 ? 1 : 0).replace('.', ',')} km`;

/** «Estoy aquí»: comprueba que estás y lo apunta. Devuelve lo que hay que decir. */
export async function visitar(ciudad: Ciudad, c: Cafe, localizar: () => Promise<LatLng | null>, conCuenta: boolean): Promise<{ hecha: boolean; txt: string }> {
  const yo = await localizar();
  if (!yo) return { hecha: false, txt: 'Sin tu ubicación no podemos comprobar que estás allí.' };
  const m = faltan(yo, c);
  if (m) return { hecha: false, txt: `${c.nombre} te queda a ${lejosTxt(m)}. Márcala cuando estés allí.` };
  const dia = hoy();
  poner({ ...actual, [claveVisita(ciudad.id, c.id)]: dia });
  const suma = conCuenta && await backend.apuntarVisitas([{ ciudad: ciudad.id, cafe: c.id, dia }]) > 0;
  return { hecha: true, txt: suma ? `¡${c.nombre}, tachada! Sumas puntos de cafetero.` : `¡${c.nombre}, tachada!` };
}
