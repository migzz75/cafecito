import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Map as MapLibre, Marker, NavigationControl, AttributionControl, setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
/* Vite empaqueta el worker de MapLibre aparte y nos da su URL (si no, falla tanto en desarrollo como en producción) */
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';

// URL absoluta: con una relativa MapLibre envuelve el worker en un blob y sus imports dejan de resolverse
setWorkerUrl(new URL(workerUrl, location.href).href);
import type { Cafe, Ciudad, LatLng } from '../data/tipos';
import { CIUDADES, ciudadDe } from '../data/ciudades';
import { eur } from '../lib/geo';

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

type Pin = { m: Marker; el: HTMLButtonElement };
type PinProyectado = { pin: Pin; x: number; y: number; precio: string | null };
const ZOOM_PINES_INDIVIDUALES = 17;

function agruparPines(puntos: PinProyectado[], radio: number) {
  const grupos: PinProyectado[][] = [];
  for (const punto of puntos) {
    const grupo = grupos.find(([primero]) => Math.hypot(punto.x - primero.x, punto.y - primero.y) < radio);
    if (grupo) grupo.push(punto);
    else grupos.push([punto]);
  }
  return grupos;
}

function cabenPrecios(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.abs(a.x - b.x) > 68 || Math.abs(a.y - b.y) > 36;
}

function centroGrupo(grupo: PinProyectado[]) {
  const x = grupo.reduce((total, punto) => total + punto.x, 0) / grupo.length;
  const y = grupo.reduce((total, punto) => total + punto.y, 0) / grupo.length;
  return { x, y };
}

export function Mapa({ ciudad, cafes, sel, onSel, yo, marcando, onMarcar, foco, onCiudad }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  const mapa = useRef<MapLibre | null>(null);
  const pines = useRef(new globalThis.Map<string, Pin>());
  const [disponible, setDisponible] = useState(true);
  const pinYo = useRef<Marker | null>(null);
  const cb = useRef({ onSel, onMarcar, marcando, onCiudad });
  const ciudadActual = useRef(ciudad.id);
  useLayoutEffect(() => {
    cb.current = { onSel, onMarcar, marcando, onCiudad };
    ciudadActual.current = ciudad.id;
  }, [onSel, onMarcar, marcando, onCiudad, ciudad.id]);
  /* Ciudad a la que se ha cambiado desde el propio mapa: no se reencuadra, el mapa se queda donde lo has dejado */
  const desdeMapa = useRef<string | null>(null);
  const ciudadInicial = useRef(ciudad);

  /* Crear el mapa una vez (es un único mapa libre para todas las ciudades) */
  useEffect(() => {
    if (!caja.current) return;
    const ciudad = ciudadInicial.current;
    let m: MapLibre;
    try {
      m = new MapLibre({
        container: caja.current,
        style: oscuro() ? ESTILO_OSCURO : ESTILO_CLARO,
        center: [ciudad.centro[1], ciudad.centro[0]],
        zoom: ciudad.zoom,
        attributionControl: false,
        dragRotate: false,
        pitchWithRotate: false,
      });
    } catch {
      queueMicrotask(() => setDisponible(false));
      return;
    }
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
    const marcadores = pines.current;

    return () => {
      mq.removeEventListener('change', cambiarTema);
      ro.disconnect();
      m.remove();
      mapa.current = null;
      marcadores.clear();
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
      el.innerHTML = '<span class="pin-punto"></span>';
      el.addEventListener('click', ev => {
        ev.stopPropagation();
        if (cb.current.marcando) { cb.current.onMarcar(o.c.ll!); return; }
        desdeMapa.current = o.ciudad;
        cb.current.onCiudad(o.ciudad, o.c.id);
      });
      const marker = new Marker({ element: el }).setLngLat([o.c.ll![1], o.c.ll![0]]).addTo(m);
      pines.current.set(o.clave, { m: marker, el });
    }
    for (const c of cafes) {
      const ll = c.ll;
      if (!ll) continue;
      const existente = pines.current.get(clave(c));
      if (existente) {
        existente.m.setLngLat([ll[1], ll[0]]);
        continue;
      }
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'pin';
      el.innerHTML = '<span class="pin-punto"></span><span class="pin-precio"></span>';
      el.addEventListener('click', ev => {
        ev.stopPropagation();
        if (cb.current.marcando) cb.current.onMarcar(ll);
        else cb.current.onSel(c.id);
      });
      const marker = new Marker({ element: el }).setLngLat([ll[1], ll[0]]).addTo(m);
      pines.current.set(clave(c), { m: marker, el });
    }
    const gruposVisibles: Marker[] = [];
    const quitarGrupos = () => {
      for (const grupo of gruposVisibles) grupo.remove();
      gruposVisibles.length = 0;
    };
    const actualizarPines = () => {
      quitarGrupos();
      const restantes: PinProyectado[] = [];
      const conEtiqueta: PinProyectado[] = [];
      for (const c of cafes) {
        const pin = pines.current.get(clave(c));
        if (!pin || !c.ll) continue;
        const { x, y } = m.project(pin.m.getLngLat());
        const precio = c.precio ? eur(c.precio[0]) : null;
        const seleccionado = c.id === sel;
        pin.el.hidden = false;
        pin.el.classList.toggle('sel', seleccionado);
        pin.el.classList.remove('con-precio', 'precio-abajo');
        pin.el.querySelector('.pin-precio')!.textContent = precio ?? '';
        pin.el.setAttribute('aria-label', precio ? `${c.nombre}, desde ${precio}` : c.nombre);
        pin.el.setAttribute('aria-pressed', String(seleccionado));
        pin.el.title = c.nombre;
        const punto = { pin, x, y, precio };
        if (seleccionado) {
          pin.el.classList.toggle('con-precio', precio !== null);
          conEtiqueta.push(punto);
        } else restantes.push(punto);
      }

      const agrupables = restantes.filter(punto => {
        if (!punto.precio || !conEtiqueta.every(otro => cabenPrecios(punto, otro))) return true;
        punto.pin.el.classList.add('con-precio');
        conEtiqueta.push(punto);
        return false;
      });
      const grupos = agruparPines(agrupables, m.getZoom() < ZOOM_PINES_INDIVIDUALES ? 24 : 0)
        .filter(grupo => grupo.length > 1)
        .map(grupo => ({ grupo, ...centroGrupo(grupo) }));
      const etiquetas: { x: number; y: number }[] = [];
      for (const { pin, x, y } of conEtiqueta) {
        const arriba = { x, y: y - 21 };
        if (pin.el.classList.contains('sel')) {
          etiquetas.push(arriba);
          continue;
        }
        const libre = (pos: { x: number; y: number }) =>
          pos.y > 13 && pos.y < m.getContainer().clientHeight - 13
          && grupos.every(g => Math.abs(pos.x - g.x) > 39 || Math.abs(pos.y - g.y) > 23)
          && etiquetas.every(otra => cabenPrecios(pos, otra));
        if (libre(arriba)) etiquetas.push(arriba);
        else if (libre({ x, y: y + 21 })) {
          pin.el.classList.add('precio-abajo');
          etiquetas.push({ x, y: y + 21 });
        } else pin.el.classList.remove('con-precio');
      }

      for (const { grupo, x, y } of grupos) {
        for (const { pin } of grupo) pin.el.hidden = true;
        const centro = m.unproject([x, y]);
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'pin pin-grupo';
        boton.setAttribute('aria-label', `Acercar a ${grupo.length} cafeterías`);
        const contador = document.createElement('span');
        contador.textContent = String(grupo.length);
        boton.append(contador);
        boton.addEventListener('click', ev => {
          ev.stopPropagation();
          if (cb.current.marcando) { cb.current.onMarcar([centro.lat, centro.lng]); return; }
          m.easeTo({
            center: centro,
            zoom: Math.min(m.getZoom() + 1.6, ZOOM_PINES_INDIVIDUALES),
            duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 360,
          });
        });
        gruposVisibles.push(new Marker({ element: boton }).setLngLat(centro).addTo(m));
      }
    };
    actualizarPines();
    m.on('moveend', actualizarPines);
    m.on('resize', actualizarPines);
    return () => {
      m.off('moveend', actualizarPines);
      m.off('resize', actualizarPines);
      quitarGrupos();
    };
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

  return disponible
    ? <div ref={caja} className={`mapa${marcando ? ' marcando' : ''}`} role="region" aria-label="Mapa de cafeterías" />
    : <p className="mapa cargando" role="status">El mapa no está disponible en este dispositivo. Puedes explorar las cafeterías en la lista.</p>;
}
