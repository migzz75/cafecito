import { useEffect, useRef } from 'react';
import { Map as MapLibre, Marker, NavigationControl, AttributionControl, setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
/* Vite empaqueta el worker de MapLibre aparte y nos da su URL (si no, falla tanto en desarrollo como en producción) */
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

// URL absoluta: con una relativa MapLibre envuelve el worker en un blob y sus imports dejan de resolverse
setWorkerUrl(new URL(workerUrl, location.href).href);
import type { Cafe, Ciudad, LatLng } from '../data/tipos';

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
}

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

export function Mapa({ ciudad, cafes, sel, onSel, yo, marcando, onMarcar, foco }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const mapa = useRef<MapLibre | null>(null);
  const pines = useRef(new globalThis.Map<string, { m: Marker; el: HTMLButtonElement }>());
  const pinYo = useRef<Marker | null>(null);
  const cb = useRef({ onSel, onMarcar, marcando });
  cb.current = { onSel, onMarcar, marcando };

  /* Crear el mapa una vez */
  useEffect(() => {
    if (!caja.current) return;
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
    /* Encuadre inicial: que se vean todas las cafeterías con pin */
    const conPin = ciudad.cafes.filter(c => c.ll).map(c => c.ll!);
    if (conPin.length > 1) {
      const lats = conPin.map(p => p[0]), lngs = conPin.map(p => p[1]);
      m.fitBounds([[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
        { padding: { top: 60, bottom: 40, left: 50, right: 50 }, animate: false, maxZoom: 15 });
    }
    m.on('click', e => {
      if (cb.current.marcando) cb.current.onMarcar([e.lngLat.lat, e.lngLat.lng]);
    });
    mapa.current = m;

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
  }, [ciudad]);

  /* Pines de las cafeterías filtradas */
  useEffect(() => {
    const m = mapa.current; if (!m) return;
    const visibles = new Set(cafes.filter(c => c.ll).map(c => c.id));
    for (const [id, p] of pines.current) if (!visibles.has(id)) { p.m.remove(); pines.current.delete(id); }
    for (const c of cafes) {
      if (!c.ll || pines.current.has(c.id)) continue;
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
      pines.current.set(c.id, { m: marker, el });
    }
    /* El precio puede llegar después (precio que pone la gente): se refresca siempre */
    for (const c of cafes) {
      const p = pines.current.get(c.id);
      if (p) p.el.querySelector('.pin-txt')!.textContent = etiquetaPrecio(c);
    }
    for (const [id, p] of pines.current) {
      p.el.classList.toggle('sel', id === sel);
      p.el.style.zIndex = id === sel ? '5' : '1';
    }
  }, [cafes, sel]);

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
