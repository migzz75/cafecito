import { useSyncExternalStore } from 'react';
import type { Cafe, Ciudad } from '../data/tipos';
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


/**
 * Metros hasta la cafetería, con el GPS preciso. La ubicación general de la app no vale aquí: para ir rápido empieza por una aproximada, que puede irse kilómetros.
 * Termina en cuanto una lectura buena te sitúa allí o deja claro que estás lejos; si no, a los 12 s con la mejor que haya. null: no se sabe.
 */
function medir(c: Cafe): Promise<number | null> {
  const ll = c.ll, gps = navigator.geolocation;
  if (!ll || !gps) return Promise.resolve(null);
  return new Promise(ok => {
    let mejor: { m: number; error: number } | null = null, buenas = 0;
    const fin = (m: number | null) => { gps.clearWatch(watch); window.clearTimeout(reloj); ok(m); };
    const reloj = window.setTimeout(() => fin(mejor && mejor.error <= 200 ? mejor.m : null), 12_000);
    const watch = gps.watchPosition(p => {
      const m = metros([p.coords.latitude, p.coords.longitude], ll), error = p.coords.accuracy;
      if (!mejor || error <= mejor.error) mejor = { m, error };
      if (error > 100) return;
      buenas++;
      if (m <= RADIO_VISITA || (buenas >= 2 && m > 1000)) fin(m);
    }, e => { if (e.code === e.PERMISSION_DENIED) fin(null); }, { enableHighAccuracy: true, maximumAge: 0, timeout: 12_000 });
  });
}
const lejosTxt = (m: number) => m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(m < 10_000 ? 1 : 0).replace('.', ',')} km`;

/** «Estoy aquí»: comprueba que estás y lo apunta. Devuelve lo que hay que decir. */
export async function visitar(ciudad: Ciudad, c: Cafe, conCuenta: boolean): Promise<{ hecha: boolean; txt: string }> {
  const m = await medir(c);
  if (m === null) return { hecha: false, txt: 'No hemos podido comprobar dónde estás. Revisa que la ubicación esté activada y prueba cerca de la puerta.' };
  if (m > RADIO_VISITA) return { hecha: false, txt: `${c.nombre} te queda a ${lejosTxt(m)}. Márcala cuando estés allí.` };
  const dia = hoy();
  poner({ ...actual, [claveVisita(ciudad.id, c.id)]: dia });
  const suma = conCuenta && await backend.apuntarVisitas([{ ciudad: ciudad.id, cafe: c.id, dia }]) > 0;
  return { hecha: true, txt: suma ? `¡${c.nombre}, tachada! Sumas puntos de cafetero.` : `¡${c.nombre}, tachada!` };
}
