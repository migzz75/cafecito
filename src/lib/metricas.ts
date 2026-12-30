import type { Cafe } from '../data/tipos';
import { SUPABASE_ANON_KEY, SUPABASE_URL } from './supabase-config';

/*
 * Contadores para las cafeterías (supabase/metricas.sql). Solo suman totales: no se envía quién eres, ni un
 * identificador, ni dónde estás; de la distancia, solo una franja. Cada cosa cuenta una vez por visita y sitio.
 */
export type Evento = 'vista' | 'ficha' | 'llegar' | 'promo' | 'carrusel';
interface Dato { c: string; s: string; t: Evento; d: number }

const activo = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY) && import.meta.env.PROD;
const contados = new Set<string>();
let cola: Dato[] = [];
let ciudad = '';
let roto = false;

export const fijarCiudad = (id: string) => { ciudad = id; };

/** 0 no se sabe · 1 menos de 500 m · 2 hasta 1 km · 3 hasta 3 km · 4 más lejos */
export const franja = (m: number | null) => (m === null ? 0 : m < 500 ? 1 : m < 1000 ? 2 : m < 3000 ? 3 : 4);

export function contar(t: Evento, cafe: Cafe, metros: number | null) {
  const clave = `${t}:${ciudad}:${cafe.id}`;
  if (!activo || roto || !ciudad || cafe.gente || contados.has(clave)) return;
  contados.add(clave);
  cola.push({ c: ciudad, s: cafe.id, t, d: franja(metros) });
  if (cola.length >= 60) enviar();
}

function enviar() {
  if (!cola.length || roto) return;
  const eventos = cola.splice(0, 200);
  // keepalive: sale aunque se cierre la pestaña. Si falla, se pierde: contar nunca debe molestar.
  void fetch(`${SUPABASE_URL}/rest/v1/rpc/contar`, {
    method: 'POST', keepalive: true, credentials: 'omit',
    headers: { apikey: SUPABASE_ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ eventos }),
  }).then(r => { if (!r.ok) roto = true; }, () => { /* sin conexión */ });
}

if (activo) {
  setInterval(enviar, 30_000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') enviar(); });
}
