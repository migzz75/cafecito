import { useEffect, useRef } from 'react';
import { Map as MapLibre, Marker, NavigationControl, AttributionControl, setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
/* Vite empaqueta el worker de MapLibre aparte y nos da su URL (si no, falla tanto en desarrollo como en producción) */
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

// URL absoluta: con una relativa MapLibre envuelve el worker en un blob y sus imports dejan de resolverse
setWorkerUrl(new URL(workerUrl, location.href).href);
import type { Cafe, Ciudad, LatLng } from '../data/tipos';
import { CIUDADES, ciudadDe } from '../data/ciudades';

/* Mapas gratis: OpenFreeMap (sin clave ni límite de uso), datos de OpenStreetMap. */
const ESTILO_CLARO = 'https://tiles.openfreemap.org/styles/liberty';
const ESTILO_OSCURO = 'https://tiles.openfreemap.org/styles/dark';
const oscuro = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

export interface Foco { ll: LatLng; zoom?: number; n: number }

interface Props {
  ciudad: Ciudad;
  cafes: Cafe[];
  sel: string | null;
  onSel: (id: string) => void;
  yo: LatLng | null;
  marcando: boolean;
  onMarcar: (ll: LatLng) => void;
  foco: Foco | null;
  /** Mapa libre: al moverte a otra ciudad, o al tocar uno de sus pines, la app cambia a esa ciudad */
  onCiudad: (id: string, cafeId?: string) => void;
}

/* Encuadre de una ciudad: que se vean todas sus cafeterías con pin */
function encuadrar(m: MapLibre, ciudad: Ciudad, animate: boolean) {
  const conPin = ciudad.cafes.filter(c => c.ll).map(c => c.ll!);
  if (conPin.length > 1) {
    const lats = conPin.map(p => p[0]), lngs = conPin.map(p => p[1]);
    m.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
      { padding: { top: 60, bottom: 40, left: 50, right: 50 }, animate, maxZoom: 15 });
  } else m.jumpTo({ center: [ciudad.centro[1], ciudad.centro[0]], zoom: ciudad.zoom });
}

/** Por debajo de este zoom se ve medio país: no cambiamos de ciudad al mover el mapa */
const ZOOM_CAMBIO_CIUDAD = 10;

/* Mini iconos dentro del pin (mismos trazos que Icono.tsx) */
const svg = (d: string) =>
  `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONOS_PIN = {
  canela: svg('<path d="M12.5 12a.5.5 0 1 1-1 0 1.8 1.8 0 0 1 3.6 0 3.4 3.4 0 0 1-6.8 0 5 5 0 0 1 10 0 6.6 6.6 0 0 1-13.2 0"/>'),
  especialidad: svg('<ellipse cx="12" cy="12" rx="6" ry="8.5" transform="rotate(35 12 12)"/><path d="M8.2 6.6c3.6 2.6 4 8.2 7.6 10.8"/>'),
  matcha: svg('<path d="M3 11h18a9 8 0 0 1-18 0z"/><path d="M12 3c3.5 0 5 2.4 5 5-3.5 0-5-2.4-5-5z"/>'),
  insta: svg('<rect x="3.5" y="6" width="17" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.5"/>'),
};

function etiquetaPrecio(c: Cafe) {
  if (!c.precio) return '?';
  return c.precio[0].toFixed(2).replace('.', ',');
}

export function Mapa({ ciudad, cafes, sel, onSel, yo, marcando, onMarcar, foco, onCiudad }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const mapa = useRef<MapLibre | null>(null);
  const pines = useRef(new globalThis.Map<string, { m: Marker; el: HTMLButtonElement }>());
  const pinYo = useRef<Marker | null>(null);
  const cb = useRef({ onSel, onMarcar, marcando, onCiudad });
  cb.current = { onSel, onMarcar, marcando, onCiudad };
  const ciudadActual = useRef(ciudad.id);
  ciudadActual.current = ciudad.id;
  /* Ciudad a la que se ha cambiado desde el propio mapa: no se reencuadra, el mapa se queda donde lo has dejado */
  const desdeMapa = useRef<string | null>(null);
  const ciudadInicial = useRef(ciudad);

  /* Crear el mapa una vez (es un único mapa libre para todas las ciudades) */
  useEffect(() => {
    if (!caja.current) return;
    const ciudad = ciudadInicial.current;
    const m = new MapLibre({
      container: caja.current,
      style: oscuro() ? ESTILO_OSCURO : ESTILO_CLARO,
      center: [ciudad.centro[1], ciudad.centro[0]],
      zoom: ciudad.zoom,
      attributionControl: false,
      dragRotate: false,
      pitchWithRotate: false,
    });
    m.touchZoomRotate.disableRotation();
    m.addControl(new NavigationControl({ showCompass: false }), 'top-right');
    m.addControl(new AttributionControl({ compact: true }), 'bottom-right');
    encuadrar(m, ciudad, false);
    m.on('click', e => {
      if (cb.current.marcando) cb.current.onMarcar([e.lngLat.lat, e.lngLat.lng]);
    });
    /* Mapa libre: si te mueves hasta otra ciudad, la app pasa a esa ciudad */
    m.on('moveend', () => {
      if (m.getZoom() < ZOOM_CAMBIO_CIUDAD) return;
      const c = m.getCenter();
      const aqui = ciudadDe([c.lat, c.lng]);
      if (aqui && aqui.id !== ciudadActual.current) { desdeMapa.current = aqui.id; cb.current.onCiudad(aqui.id); }
    });
    mapa.current = m;
    /* Solo en desarrollo: acceso al mapa desde la consola para probar */
    if (import.meta.env.DEV) (window as unknown as { __mapa?: MapLibre }).__mapa = m;

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const cambiarTema = () => m.setStyle(mq.matches ? ESTILO_OSCURO : ESTILO_CLARO);
    mq.addEventListener('change', cambiarTema);

    const ro = new ResizeObserver(() => m.resize());
    ro.observe(caja.current);

    return () => {
      mq.removeEventListener('change', cambiarTema);
      ro.disconnect();
      m.remove();
      mapa.current = null;
      pines.current.clear();
      pinYo.current = null;
    };
  }, []);

  /* Al cambiar de ciudad desde fuera del mapa (selector, ubicación), el mapa va a esa ciudad */
  useEffect(() => {
    const m = mapa.current; if (!m) return;
    if (desdeMapa.current === ciudad.id) { desdeMapa.current = null; return; }
    if (ciudadInicial.current.id === ciudad.id && !m.loaded()) return;
    encuadrar(m, ciudad, !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, [ciudad]);

  /* Pines: los de la ciudad (filtrados) y, más discretos, los de las demás ciudades */
  useEffect(() => {
    const m = mapa.current; if (!m) return;
    const clave = (c: Cafe) => `${ciudad.id}:${c.id}`;
    const otras = Object.values(CIUDADES).filter(o => o.id !== ciudad.id)
      .flatMap(o => o.cafes.filter(c => c.ll).map(c => ({ clave: `otra:${o.id}:${c.id}`, ciudad: o.id, c })));
    const visibles = new Set([...cafes.filter(c => c.ll).map(clave), ...otras.map(o => o.clave)]);
    for (const [id, p] of pines.current) if (!visibles.has(id)) { p.m.remove(); pines.current.delete(id); }
    for (const o of otras) {
      if (pines.current.has(o.clave)) continue;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'pin otra';
      el.setAttribute('aria-label', `${o.c.nombre} (${CIUDADES[o.ciudad].nombre})`);
      el.innerHTML = '<span class="pin-precio"></span>';
      el.addEventListener('click', ev => { ev.stopPropagation(); desdeMapa.current = o.ciudad; cb.current.onCiudad(o.ciudad, o.c.id); });
      const marker = new Marker({ element: el, anchor: 'bottom' }).setLngLat([o.c.ll![1], o.c.ll![0]]).addTo(m);
      pines.current.set(o.clave, { m: marker, el });
    }
    for (const c of cafes) {
      if (!c.ll || pines.current.has(clave(c))) continue;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'pin';
      el.setAttribute('aria-label', c.nombre);
      el.innerHTML = `<span class="pin-precio"><span class="pin-iconos"></span><span class="pin-txt"></span></span><span class="pin-nombre"></span>`;
      el.querySelector('.pin-txt')!.textContent = etiquetaPrecio(c);
      el.querySelector('.pin-iconos')!.innerHTML = (['canela', 'matcha', 'especialidad', 'insta'] as const)
        .filter(t => c.tags.includes(t)).map(t => ICONOS_PIN[t]).join('');
      el.querySelector('.pin-nombre')!.textContent = c.nombre;
      el.addEventListener('click', ev => { ev.stopPropagation(); cb.current.onSel(c.id); });
      const marker = new Marker({ element: el, anchor: 'bottom' }).setLngLat([c.ll[1], c.ll[0]]).addTo(m);
      pines.current.set(clave(c), { m: marker, el });
    }
    /* El precio puede llegar después (precio que pone la gente): se refresca siempre */
    for (const c of cafes) {
      const p = pines.current.get(clave(c));
      if (p) p.el.querySelector('.pin-txt')!.textContent = etiquetaPrecio(c);
    }
    const selClave = sel ? `${ciudad.id}:${sel}` : null;
    for (const [id, p] of pines.current) {
      p.el.classList.toggle('sel', id === selClave);
      p.el.style.zIndex = id === selClave ? '5' : id.startsWith('otra:') ? '0' : '1';
    }
  }, [cafes, sel, ciudad.id]);

  /* Tu posición */
  useEffect(() => {
    const m = mapa.current; if (!m) return;
    if (!yo) { pinYo.current?.remove(); pinYo.current = null; return; }
    if (!pinYo.current) {
      const el = document.createElement('div');
      el.className = 'yo';
      el.innerHTML = '<span class="yo-halo"></span><span class="yo-punto"></span><span class="yo-txt">Tú</span>';
      pinYo.current = new Marker({ element: el }).setLngLat([yo[1], yo[0]]).addTo(m);
    } else pinYo.current.setLngLat([yo[1], yo[0]]);
  }, [yo]);

  /* Volar a un punto cuando la app lo pide */
  useEffect(() => {
    const m = mapa.current; if (!m || !foco) return;
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    m.flyTo({ center: [foco.ll[1], foco.ll[0]], zoom: foco.zoom ?? Math.max(m.getZoom(), 15), duration: reducir ? 0 : 900 });
  }, [foco]);

  return <div ref={caja} className={`mapa${marcando ? ' marcando' : ''}`} role="region" aria-label="Mapa de cafeterías" />;
}
