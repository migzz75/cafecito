import { estadoAhora } from './lib/horario';
import { useOfertas } from './hooks/useOfertas';
import { useTandas } from './hooks/useTandas';
import { Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { Capacitor } from '@capacitor/core';
import { App as AppNativa } from '@capacitor/app';
import type { Cafe, LatLng } from './data/tipos';
import { CIUDADES, ciudadDe, ciudadesCerca } from './data/ciudades';
import { TOSTADOR_LOCAL } from './data/tostadores-locales';
import { vendeCafe } from './data/venden-cafe';
import { filtroTxt, metodosDe } from './data/filtro-locales';
import { SelectorCiudad } from './components/SelectorCiudad';
import { ENLACE } from './lib/enlace';
import { claveVisita, sincronizarVisitas, useVisitas, visitar } from './lib/visitas';
import { filtrar, filtrosIniciales, SIN_LIMITE, masCercanos, type Filtros as F } from './lib/filtrar';
import { useFavs } from './hooks/useFavs';
import { useUbicacion } from './hooks/useUbicacion';
import { useInstalar } from './hooks/useInstalar';
import { usePerfil } from './hooks/usePerfil';
import { filtrosDePerfil, sinPerfil, tagsSinPerfil, type Ajustes, type PerfilId } from './data/perfiles';
import { PerfilDialogo } from './components/PerfilDialogo';
import { Inicio } from './components/Inicio';
import { Promos } from './components/Promos';
import { Filtros, Orden } from './components/Filtros';
import { Ficha } from './components/Ficha';
import { Icono } from './components/Icono';
import { Red, volverAlMapa } from './components/Red';
import type { Foco } from './components/Mapa';
import { Sos, type EstadoSos } from './components/Sos';
import { ValorarDialogo } from './components/ValorarDialogo';
import { useOpiniones } from './hooks/useOpiniones';
import { NuevoSitioDialogo } from './components/NuevoSitioDialogo';
import { Avisos } from './components/Avisos';
import { Bienvenida, bienvenidaPendiente, type ModoBienvenida } from './components/Bienvenida';
import { useCuenta } from './hooks/useCuenta';
import { backend, PEDIR_CUENTA } from './lib/opiniones';
import type { TagId } from './data/tipos';
import { andando, metros } from './lib/geo';
import { contar, fijarCiudad } from './lib/metricas';

/* El mapa (MapLibre) pesa: se carga solo al entrar a explorar */
const Mapa = lazy(() => import('./components/Mapa').then(m => ({ default: m.Mapa })));

type Pantalla = 'inicio' | 'explorar';
const leerPantalla = (): Pantalla => (location.hash === '#explorar' ? 'explorar' : 'inicio');
const consultaEscritorio = '(min-width: 960px)';
const esEscritorio = () => window.matchMedia(consultaEscritorio).matches;
function escucharEscritorio(cambio: () => void) {
  const media = window.matchMedia(consultaEscritorio);
  media.addEventListener('change', cambio);
  return () => media.removeEventListener('change', cambio);
}

type AnclaLista = { scroll: number; fichas: { id: string; top: number }[] };

function leerAnclaLista(): AnclaLista | null {
  const lista = document.querySelector('.lista');
  const bordeBarra = document.querySelector('.barra')?.getBoundingClientRect().bottom ?? 0;
  if (!lista || window.scrollY === 0 || lista.getBoundingClientRect().top > bordeBarra) return null;

  const fichas = [];
  for (const ficha of lista.querySelectorAll('.ficha')) {
    const { top, bottom, height } = ficha.getBoundingClientRect();
    if (!height) continue;
    if (top >= window.innerHeight) break;
    if (bottom > bordeBarra) fichas.push({ id: ficha.id, top });
  }
  return fichas.length ? { scroll: window.scrollY, fichas } : null;
}

export default function App() {
  const [pantalla, setPantalla] = useState<Pantalla>(leerPantalla);
  const [ciudadId, setCiudadIdRaw] = useState(() => {
    if (ENLACE) return ENLACE.ciudad;
    let g: string | null = null;
    try { g = localStorage.getItem('cafecito:ciudad'); } catch { /* sin almacenamiento */ }
    return g && CIUDADES[g] ? g : 'pamplona';
  });
  const ciudad = CIUDADES[ciudadId];
  const { perfil, ajustes, elegir, guardarAjustes } = usePerfil();
  const [f, setF] = useState<F>(() => ({ ...filtrosIniciales(), ...(perfil ? filtrosDePerfil(perfil, ajustes) : {}),
    /* Desde una página de Cafecito: justo lo que se estaba mirando, sin filtros del perfil que lo escondan */
    ...(ENLACE ? { precioMax: SIN_LIMITE, minutosMax: 0, zona: ENLACE.zona, tags: new Set(ENLACE.tema ? [ENLACE.tema] : []) } : {}) }));
  const [dialogoPerfil, setDialogoPerfil] = useState<null | 'elegir' | 'editar'>(null);
  const { favs, toggle } = useFavs();
  const anclaLista = useRef<AnclaLista | null>(null);
  const guardarAnclaLista = useCallback(() => { anclaLista.current ??= leerAnclaLista(); }, []);
  const { yo, estado, localizar, ponerManual } = useUbicacion(guardarAnclaLista);
  const instalar = useInstalar();
  const [sel, setSel] = useState<string | null>(ENLACE?.sitio?.id ?? null);
  const [vista, setVista] = useState<'lista' | 'mapa'>(ENLACE || volverAlMapa() ? 'mapa' : 'lista');
  const escritorio = useSyncExternalStore(escucharEscritorio, esEscritorio);
  const [fichaMapaAbierta, setFichaMapaAbierta] = useState<string | null>(null);
  const [foco, setFoco] = useState<Foco | null>(ENLACE?.sitio?.ll ? { ll: ENLACE.sitio.ll, zoom: 16, n: 1 } : null);
  const [marcando, setMarcando] = useState<null | 'normal' | 'sos' | 'sitio'>(null);
  const [nuevoSitio, setNuevoSitio] = useState<{ ll: LatLng | null; oculto: boolean } | null>(null);
  const [sos, setSos] = useState<EstadoSos | null>(null);
  const [aviso, setAviso] = useState('');
  const [ayudaIOS, setAyudaIOS] = useState(false);
  const [valorando, setValorando] = useState<{ cafe: Cafe; fotos: boolean; cata?: boolean } | null>(null);
  const { resumen, sitios: sitiosGente, molinos, recargar } = useOpiniones(ciudad.id);
  /* SOS pedido desde otra ciudad: se resuelve cuando ya se han cargado los sitios de la ciudad nueva */
  const [sosPendiente, setSosPendiente] = useState<LatLng | null>(null);

  const { cuenta } = useCuenta();
  const visitas = useVisitas();
  const cuentaId = cuenta?.google ? cuenta.id : null;
  useEffect(() => { if (cuentaId) void sincronizarVisitas(); }, [cuentaId]);
  const ofertas = useOfertas(ciudad.id, Boolean(cuenta?.google));

  /* Junta los datos fijos con lo que valora la gente: notas, foto de portada y, si no hay precio, el que pagó la gente */
  const cafes = useMemo(() => {
    /* Sitios que ha añadido la gente */
    const deGente: Cafe[] = sitiosGente.map(s => ({
      id: `u-${s.id}`, nombre: s.nombre, zona: s.zona || ciudad.nombre, direccion: s.direccion,
      precio: s.precio ? [s.precio] : null, fuente: 'gente', ll: s.ll,
      descripcion: s.descripcion || 'Añadido por la gente.', tags: s.tags, instagram: s.instagram || undefined, gente: { sitioId: s.id, mio: s.mio },
    }));
    /* Éxito local: cafés de aquí que han abierto más locales */
    const porMarca: Record<string, number> = {};
    for (const c of ciudad.cafes) if (c.marca) porMarca[c.marca] = (porMarca[c.marca] ?? 0) + 1;
    return [...ciudad.cafes, ...deGente].map(c0 => {
    let c = c0.marca && porMarca[c0.marca] > 1 ? { ...c0, locales: porMarca[c0.marca] } : c0;
    const of = ofertas.find(o => o.sitio === c0.id && o.texto !== null);
    if (of) c = { ...c, promo: { texto: of.texto!, condiciones: of.condiciones || undefined, hasta: `${of.hasta}T23:59:59`, oferta: of.id } };
    const tostador = TOSTADOR_LOCAL[ciudad.id]?.[c.id];
    if (tostador) c = { ...c, tostador };
    if (vendeCafe(ciudad.id, c.id)) c = { ...c, vende: true };
    const filtro = filtroTxt(ciudad.id, c.id);
    if (filtro) c = { ...c, filtro, metodos: metodosDe(ciudad.id, c.id) };
    if (molinos[c.id]) c = { ...c, molino: molinos[c.id] };
    const r = resumen[c.id];
    if (!r) return c;
    /* Lo que ha marcado la gente en «¿Qué tienen?» se suma a las etiquetas */
    const tagsGente = (Object.keys(r.etiquetas) as TagId[]).filter(t => !c.tags.includes(t));
    /* El precio de la gente es de café con leche: manda sobre el del listado inicial, que no decía qué café era */
    const deGente = r.precioMediano !== null;
    return { ...c, opinion: r, tags: [...c.tags, ...tagsGente], tagsGente,
      precio: deGente ? [r.precioMediano!] : c.precio, precioGente: deGente ? r.precios : undefined };
    });
  }, [ciudad, resumen, sitiosGente, molinos, ofertas]);
  /* Para empezar: los tres mejores para tu perfil, sin los que ya conoces ni los que sabemos cerrados, si hay otros */
  const empezar = useMemo(() => {
    const tags = new Set(perfil ? filtrosDePerfil(perfil, ajustes).tags : []);
    const buenos = filtrar(cafes, { ...filtrosIniciales(), tags, prefs: f.prefs }, favs, yo).lista.filter(c => c.ll);
    const pega = (c: Cafe) => (claveVisita(ciudad.id, c.id) in visitas ? 2 : 0) + (estadoAhora(c)?.abierto === false ? 1 : 0);
    return buenos.map((c, i) => ({ c, i, p: pega(c) })).sort((a, b) => a.p - b.p || a.i - b.i).slice(0, 3).map(x => x.c);
  }, [cafes, perfil, ajustes, f.prefs, favs, yo, visitas, ciudad.id]);
  /* En la portada, las de «tu barrio» solo si sabemos que estás a menos de 1 km */
  const enPortada = useMemo(() => ofertas.flatMap(o => {
    const c = ciudad.cafes.find(x => x.id === o.sitio);
    return c && (o.ambito === 'ciudad' || (yo && c.ll && metros(yo, c.ll) < 1000)) ? [{ o, c }] : [];
  }), [ofertas, ciudad, yo]);

  /* Añadir sitio: el punto se pone con el GPS o tocando el mapa */
  /* Cuenta: la bienvenida sale la primera vez; aportar sin cuenta abre el login */
  const [bienvenida, setBienvenida] = useState<{ modo: ModoBienvenida; paso?: 'cuenta' | 'permisos' } | null>(() => {
    /* Quien llega desde un buscador va directo a lo que buscaba; la bienvenida, la próxima vez */
    const paso = ENLACE ? null : bienvenidaPendiente();
    return paso ? { modo: 'inicio', paso } : null;
  });
  useEffect(() => {
    const pedir = () => setBienvenida(b => b ?? { modo: 'aportar' });
    window.addEventListener(PEDIR_CUENTA, pedir);
    return () => window.removeEventListener(PEDIR_CUENTA, pedir);
  }, []);
  const cerrarBienvenida = useCallback(() => setBienvenida(null), []);
  /** Antes de abrir algo para aportar: sin cuenta de Google, se pide primero */
  const conCuenta = (accion: () => void) => {
    if (backend.remoto && !cuenta?.google) { setBienvenida({ modo: 'aportar' }); return; }
    accion();
  };
  const dialogoBienvenida = bienvenida && (
    <Bienvenida key={bienvenida.modo} modo={bienvenida.modo} paso={bienvenida.paso} onCerrar={cerrarBienvenida} />
  );

  const estoyAqui = async (c: Cafe) => {
    setAviso('Comprobando que estás allí…');
    const r = await visitar(ciudad, c, !!cuentaId);
    setAviso(r.hecha && !cuentaId && backend.remoto ? `${r.txt} Entra con Google para que sume puntos.` : r.txt);
  };
  const abrirNuevoSitio = () => conCuenta(() => setNuevoSitio({ ll: null, oculto: false }));
  const gpsParaSitio = async () => {
    const { ll, cancelada } = await localizar();
    if (cancelada) return;
    if (ll) setNuevoSitio(s => (s ? { ...s, ll } : s));
    else setAviso('No te encontramos. Marca el sitio en el mapa.');
  };
  const marcarSitioEnMapa = () => {
    setNuevoSitio(s => (s ? { ...s, oculto: true } : s));
    setVista('mapa'); setMarcando('sitio');
    requestAnimationFrame(() => document.querySelector('.mapa-col')?.scrollIntoView({ block: 'start' }));
  };
  const borrarSitio = async (c: Cafe) => {
    if (!c.gente) return;
    try { await backend.borrarSitio(c.gente.sitioId); setAviso('Sitio borrado.'); void recargar(); } catch (e) { setAviso((e as Error).message); }
  };
  const denunciarSitio = async (c: Cafe) => {
    if (!c.gente) return;
    try { await backend.denunciarSitio(c.gente.sitioId); setAviso('Denuncia enviada. Gracias por avisar.'); } catch (e) { setAviso((e as Error).message); }
  };

  /* Navegación con el botón atrás del móvil */
  useEffect(() => {
    const h = () => setPantalla(leerPantalla());
    window.addEventListener('hashchange', h);
    return () => window.removeEventListener('hashchange', h);
  }, []);
  useEffect(() => { fijarCiudad(ciudad.id); }, [ciudad.id]);
  const irA = useCallback((p: Pantalla) => {
    const cambiaPantalla = leerPantalla() !== p;
    if (p === 'explorar' && location.hash !== '#explorar') location.hash = 'explorar';
    if (p === 'inicio' && location.hash) history.pushState(null, '', location.pathname);
    setPantalla(p);
    if (cambiaPantalla) {
      anclaLista.current = null;
      window.scrollTo(0, 0);
    }
  }, []);

  const set = useCallback((c: Partial<F>) => setF(prev => ({ ...prev, ...c })), []);

  /* Perfiles: al elegir uno se aplican sus filtros; volver a pulsarlo lo quita */
  const elegirPerfil = (id: PerfilId | null) => {
    const quitar = id === null || id === perfil;
    elegir(quitar ? null : id);
    setF(prev => {
      /* Al cambiar de perfil se quita el filtro que hubiera puesto el anterior (p. ej. cinnamon rolls) */
      const base = { ...prev, tags: tagsSinPerfil(prev.tags, perfil) };
      if (quitar) return { ...base, ...sinPerfil(base) };
      const nuevo = filtrosDePerfil(id!, ajustes);
      return { ...base, ...nuevo, tags: new Set([...base.tags, ...(nuevo.tags ?? [])]) };
    });
  };
  const guardarPerfil = (a: Ajustes) => {
    guardarAjustes(a);
    setF(prev => ({ ...prev, tags: tagsSinPerfil(prev.tags, perfil), ...filtrosDePerfil('personalizado', a) }));
  };
  const { lista, sinPrecio } = useMemo(() => filtrar(cafes, f, favs, yo), [cafes, f, favs, yo]);
  const tandas = useTandas(lista, `${ciudad.id} ${pantalla}`);
  useLayoutEffect(() => {
    const ancla = anclaLista.current;
    anclaLista.current = null;
    if (!ancla) return;
    for (const { id, top } of ancla.fichas) {
      const rect = document.getElementById(id)?.getBoundingClientRect();
      if (!rect?.height) continue;
      const desplazamiento = rect.top - top + window.scrollY - ancla.scroll;
      if (Math.abs(desplazamiento) >= 1) window.scrollBy(0, desplazamiento);
      break;
    }
  }, [lista]);
  const selValido = lista.some(c => c.id === sel) ? sel : (lista.find(c => c.ll) ?? lista[0])?.id ?? null;
  const cafeSel = lista.find(c => c.id === selValido) ?? null;
  /* Abrir la ficha: tocar un pin, «Ver en mapa» o entrar desde una promo (no la que sale elegida por defecto) */
  const abierta = sel !== null && cafeSel?.id === sel ? cafeSel : null;
  useEffect(() => { if (pantalla === 'explorar' && abierta) contar('ficha', abierta, andando(yo, abierta)); }, [pantalla, abierta, yo]);

  const verEnMapa = (c: Cafe) => {
    if (!c.ll) return;
    setSel(c.id); setVista('mapa');
    setFichaMapaAbierta(null);
    setFoco({ ll: c.ll, zoom: 16, n: Date.now() });
    if (!escritorio) requestAnimationFrame(() => document.querySelector('.mapa-col')?.scrollIntoView({ block: 'start' }));
  };

  /* Quien llega con un enlace, o ya ha elegido ciudad, se queda en ella aunque el GPS conteste después */
  const ciudadElegida = useRef(!!ENLACE);
  /* Cambiar de ciudad: se recuerda y se quita lo que era de la otra: el barrio, lo buscado y la distancia a ti */
  const cambiarCiudad = (id: string) => {
    if (!CIUDADES[id] || id === ciudadId) return;
    ciudadElegida.current = true;
    anclaLista.current = null;
    try { localStorage.setItem('cafecito:ciudad', id); } catch { /* sin almacenamiento */ }
    setCiudadIdRaw(id); setSel(null); setFichaMapaAbierta(null); set({ q: '', zona: '', origen: '', metodo: '', marca: '', minutosMax: 0 });
  };
  const cambiarCiudadRef = useRef(cambiarCiudad);
  cambiarCiudadRef.current = cambiarCiudad;

  /* Al abrir: si ya diste permiso de ubicación, detecta tu ciudad sin preguntar y te lleva a ella */
  const [ciudadDetectada, setCiudadDetectada] = useState<string | null>(null);
  useEffect(() => {
    const gps = navigator.geolocation;
    if (!gps || !navigator.permissions?.query) return;
    let vivo = true;
    navigator.permissions.query({ name: 'geolocation' as PermissionName }).then(r => {
      if (!vivo || r.state !== 'granted') return;
      gps.getCurrentPosition(pos => {
        const aqui = ciudadDe([pos.coords.latitude, pos.coords.longitude]);
        if (!vivo || !aqui) return;
        setCiudadDetectada(aqui.id);
        if (!ciudadElegida.current && !document.querySelector('dialog[open]')) cambiarCiudadRef.current(aqui.id);
      }, () => {}, { maximumAge: 10 * 60_000, timeout: 10_000 });
    }).catch(() => {});
    return () => { vivo = false; };
  }, []);

  /* Ubicación */
  const trasUbicarte = (ll: LatLng) => {
    guardarAnclaLista();
    set({ orden: 'cerca' });
    const aqui = ciudadDe(ll);
    if (aqui && aqui.id !== ciudad.id) {
      cambiarCiudad(aqui.id);
      setAviso(`Estás en ${aqui.nombre}: te enseñamos lo de aquí.`);
      setFoco({ ll, zoom: 15, n: Date.now() });
    } else if (!aqui) {
      setAviso(`Pareces fuera de ${ciudad.nombre}. Te enseñamos ${ciudad.nombre} igualmente; tu ciudad, pronto.`);
    } else {
      setAviso('');
      setFoco({ ll, zoom: 15, n: Date.now() });
    }
  };

  /* «Detectar mi ciudad» del selector: pide la ubicación y cambia de ciudad sin salir de donde estás */
  const detectarCiudad = async () => {
    const { ll, denegada, cancelada } = await localizar();
    if (cancelada) return;
    if (ll) { setCiudadDetectada(ciudadDe(ll)?.id ?? null); trasUbicarte(ll); }
    else setAviso(denegada ? 'Sin permiso de ubicación: busca tu ciudad en el selector.' : 'No te encontramos: busca tu ciudad en el selector.');
  };
  const cercana = (yo ? ciudadDe(yo) : null) ?? (ciudadDetectada ? CIUDADES[ciudadDetectada] : null);

  const cercaDeMi = async () => {
    irA('explorar');
    const { ll, denegada, cancelada } = await localizar();
    if (cancelada) return;
    if (ll) trasUbicarte(ll);
    else {
      setVista('mapa'); setMarcando('normal');
      setAviso(denegada ? 'Sin permiso de ubicación. Toca en el mapa dónde estás.' : 'No te encontramos. Toca en el mapa dónde estás.');
    }
  };

  const abrirSos = (ll: LatLng) => {
    const aqui = ciudadDe(ll);
    if (!aqui) { setSos({ tipo: 'fuera', cerca: ciudadesCerca(ll, 3).map(c => c.nombre) }); return; }
    if (aqui.id !== ciudad.id) { cambiarCiudad(aqui.id); setSosPendiente(ll); return; }
    /* Respeta tu perfil y tu tope de precio; si nada encaja, el más cercano a secas */
    const encajan = filtrar(cafes, { ...f, minutosMax: 0, zona: '', origen: '', metodo: '', marca: '', q: '' }, favs, null).lista;
    const conPin = masCercanos(encajan, ll, f.prefs);
    const todos = conPin.length ? conPin : masCercanos(cafes, ll, f.prefs);
    /* Con prisa, nada de sitios que sabemos cerrados; los de horario sin confirmar se quedan, avisando */
    const abiertos = todos.filter(c => estadoAhora(c)?.abierto !== false);
    const cercanos = abiertos.length ? abiertos : todos;
    setSos(cercanos.length ? { tipo: 'ok', lista: cercanos, i: 0, yo: ll } : { tipo: 'fuera', cerca: ciudadesCerca(ll, 3).map(c => c.nombre) });
  };

  useEffect(() => {
    if (sosPendiente && ciudadDe(sosPendiente)?.id === ciudad.id) { setSosPendiente(null); abrirSos(sosPendiente); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sosPendiente, ciudad.id]);

  const pedirSos = async () => {
    setSos({ tipo: 'buscando' });
    const { ll, denegada, cancelada } = await localizar();
    if (cancelada) return;
    if (ll) { set({ orden: 'cerca' }); abrirSos(ll); } else setSos({ tipo: 'sin-ubicacion', denegada });
  };

  const marcar = (ll: LatLng) => {
    if (marcando === 'sitio') { setMarcando(null); setNuevoSitio(s => ({ ll, oculto: false, ...(s ? {} : {}) })); return; }
    const desdeSos = marcando === 'sos';
    ponerManual(ll); setMarcando(null); set({ orden: 'cerca' });
    setAviso('Ubicación puesta a mano. Pulsa «Localízame» para usar el GPS.');
    if (desdeSos) abrirSos(ll);
  };

  const sitios = lista.length === 1 ? '1 sitio' : `${lista.length} sitios`;
  const tienesUbicacion = !!yo;
  /* En las fichas se resalta lo que has filtrado y lo que te gusta */
  const resaltar = useMemo(() => new Set([...f.tags, ...(f.prefs?.tags ?? [])]), [f.tags, f.prefs]);
  const etiquetaUbicacion = estado === 'buscando' ? 'Buscándote…' : tienesUbicacion ? 'Actualizar ubicación' : 'Localízame';

  const cancelarMarcado = () => {
    if (marcando === 'sitio') setNuevoSitio(s => (s ? { ...s, oculto: false } : s));
    setMarcando(null);
  };

  /* Botón atrás de Android: cierra lo abierto; si no hay nada, vuelve al inicio; desde el inicio, sale */
  const atras = useRef({ pantalla, marcando: !!marcando, irA, cancelarMarcado });
  atras.current = { pantalla, marcando: !!marcando, irA, cancelarMarcado };
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const escucha = AppNativa.addListener('backButton', () => {
      const d = document.querySelector('dialog[open]') as HTMLDialogElement | null;
      if (d) {
        const ev = new Event('cancel', { cancelable: true });
        d.dispatchEvent(ev);
        if (d.open && !ev.defaultPrevented) d.close();
        return;
      }
      const s = atras.current;
      if (s.marcando) { s.cancelarMarcado(); return; }
      if (s.pantalla === 'explorar') { s.irA('inicio'); return; }
      void AppNativa.exitApp();
    });
    return () => { void escucha.then(x => x.remove()); };
  }, []);

  /* Desde una promo: se quitan los filtros para que el sitio salga seguro. Se abre donde estabas: en el mapa, o en la lista */
  const abrirPromo = (id: string) => {
    const c = cafes.find(x => x.id === id);
    if (!c) return;
    contar('promo', c, andando(yo, c));
    const enMapa = pantalla === 'explorar' && vista === 'mapa' && !!c.ll;
    set({ ...filtrosIniciales(), q: enMapa ? '' : c.nombre, orden: f.orden, notaDe: f.notaDe, prefs: f.prefs });
    if (enMapa) { verEnMapa(c); return; }
    setSel(id); setVista('lista'); irA('explorar');
  };

  /* Desde una lista: el sitio, en el mapa */
  const abrirSitio = (id: string) => {
    const c = cafes.find(x => x.id === id);
    if (!c?.ll) return;
    set({ ...filtrosIniciales(), orden: f.orden, notaDe: f.notaDe, prefs: f.prefs });
    irA('explorar'); verEnMapa(c);
  };

  const avisoArriba = aviso && <p className="aviso" role="status">{aviso} <button onClick={() => setAviso('')} aria-label="Cerrar aviso">×</button></p>;

  if (pantalla === 'inicio') {
    return (
      <>
        {avisoArriba}
        <Inicio ciudad={ciudad} onCiudad={cambiarCiudad} onDetectar={detectarCiudad} cercana={cercana} perfil={perfil} onPerfil={elegirPerfil} onEditarPerfil={() => setDialogoPerfil('editar')}
          precioMax={f.precioMax} onPrecio={v => set({ precioMax: v })}
          onCerca={cercaDeMi} onSos={pedirSos} onExplorar={() => { setVista('mapa'); irA('explorar'); }} onLista={() => { setVista('lista'); irA('explorar'); }}
          instalar={instalar} onAyudaIOS={() => setAyudaIOS(true)} buscando={estado === 'buscando' && !sos}
          cuenta={cuenta} onCuenta={() => setBienvenida({ modo: 'cuenta' })}
          ofertas={enPortada} onOfertaVista={c => contar('carrusel', c, andando(yo, c))}
          empezar={empezar} yo={yo} onAbrir={abrirPromo} onAbrirSitio={abrirSitio} />
        {dialogoPerfil && (
          <PerfilDialogo perfil={perfil} ajustes={ajustes} editar={dialogoPerfil === 'editar'}
            onElegir={elegirPerfil} onGuardarAjustes={guardarPerfil} onCerrar={() => setDialogoPerfil(null)} />
        )}
        {sos && (
          <Sos estado={sos} ciudad={ciudad.nombre} onCerrar={() => setSos(null)}
            onOtro={() => setSos(s => (s?.tipo === 'ok' ? { ...s, i: (s.i + 1) % Math.min(s.lista.length, 5) } : s))}
            onVerMapa={c => { setSos(null); irA('explorar'); verEnMapa(c); }}
            onMarcarMapa={() => { setSos(null); irA('explorar'); setVista('mapa'); setMarcando('sos'); }} />
        )}
        {ayudaIOS && <AyudaIOS onCerrar={() => setAyudaIOS(false)} />}
        {dialogoBienvenida ?? <Avisos />}
      </>
    );
  }

  return (
    <div className="app" data-vista={vista}>
      <header className="barra">
        <button className="volver" onClick={() => irA('inicio')} aria-label="Volver al inicio">‹ Inicio</button>
        <button className="logo" onClick={() => irA('inicio')} aria-label="Ir al inicio"><img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" />Cafecito</button>
        <SelectorCiudad estilo="barra" ciudad={ciudad} onCiudad={cambiarCiudad} onDetectar={detectarCiudad}
          cercana={cercana} buscando={estado === 'buscando'} />
        <div className="buscar-campo">
          <Icono id="buscar" size={20} />
          <input className="buscar" type="search" placeholder="Busca un sitio o una calle" aria-label="Buscar cafetería"
            value={f.q} onChange={e => set({ q: e.target.value })} />
        </div>
        <button className="boton localizar" onClick={cercaDeMi} disabled={estado === 'buscando'}
          aria-label={etiquetaUbicacion} title={etiquetaUbicacion}>
          <Icono id="cerca" size={22} />
          <span>{etiquetaUbicacion}</span>
        </button>
      </header>

      {avisoArriba}

      <Filtros ciudad={ciudad} cafes={cafes} total={lista.length} f={f} set={set} hayUbicacion={tienesUbicacion}
        perfil={perfil} onPerfil={elegirPerfil} onEditarPerfil={() => setDialogoPerfil('editar')}
        onSos={pedirSos} buscando={estado === 'buscando'}
        onReset={() => set({ ...filtrosIniciales(), orden: f.orden, notaDe: f.notaDe, prefs: f.prefs })} />
      {dialogoPerfil && (
        <PerfilDialogo perfil={perfil} ajustes={ajustes} editar={dialogoPerfil === 'editar'}
          onElegir={elegirPerfil} onGuardarAjustes={guardarPerfil} onCerrar={() => setDialogoPerfil(null)} />
      )}

      <div className="resumen">
        <div className="resumen-total">
          <h2>{sitios}</h2>
          {sinPrecio > 0 && <p className="nota-gris">+{sinPrecio} que {sinPrecio === 1 ? 'encaja' : 'encajan'}, pero no sabemos lo que cobran</p>}
        </div>
        <button className="boton fantasma anadir" onClick={abrirNuevoSitio}>+ Añadir sitio</button>
        <div className="seg" role="group" aria-label="Vista">
          <button aria-pressed={vista === 'lista'} onClick={() => setVista('lista')}>Lista</button>
          <button aria-pressed={vista === 'mapa'} onClick={() => setVista('mapa')}>Mapa</button>
        </div>
        <Orden f={f} set={set} hayUbicacion={tienesUbicacion} />
      </div>

      <section className="inicio-promos promos-explorar" aria-label={`Promos en ${ciudad.nombre}`}>
        <Promos ciudad={ciudad} cuenta={cuenta} onCuenta={() => setBienvenida({ modo: 'cuenta' })}
          ofertas={enPortada} onOfertaVista={c => contar('carrusel', c, andando(yo, c))} onAbrir={abrirPromo} />
      </section>

      <div className="explorar" data-vista={vista}>
        <div className="lista">
          {lista.length ? tandas.visibles.map(c => (
            <Ficha key={c.id} cafe={c} ciudad={ciudad.nombre} yo={yo} tagsActivos={resaltar}
              fav={favs.has(c.id)} onFav={() => toggle(c.id)} sel={c.id === selValido} abierta={c.id === sel} onVerMapa={() => verEnMapa(c)}
              onValorar={fotos => (fotos ? setValorando({ cafe: c, fotos }) : conCuenta(() => setValorando({ cafe: c, fotos })))}
              barista={perfil === 'barista'} onCata={() => conCuenta(() => setValorando({ cafe: c, fotos: false, cata: true }))} onVisitar={() => void estoyAqui(c)} visitada={claveVisita(ciudad.id, c.id) in visitas} onBorrar={() => void borrarSitio(c)} onDenunciar={() => void denunciarSitio(c)} />
          )) : (
            <div className="vacio"><b>Cero resultados, literal.</b>Afloja algún filtro y vuelve a probar.</div>
          )}
          {tandas.faltan && <div ref={tandas.final} aria-hidden="true" />}
        </div>
        <div className="mapa-col">
          {marcando && (
            <p className="marcando-aviso">{marcando === 'sitio' ? 'Toca en el mapa dónde está el sitio' : 'Toca en el mapa dónde estás'}
              <button onClick={cancelarMarcado}>Cancelar</button></p>
          )}
          {(escritorio || vista === 'mapa') && <Red mapa><Suspense fallback={<div className="mapa cargando">Cargando mapa…</div>}>
            <Mapa ciudad={ciudad} cafes={lista} sel={selValido} onSel={id => { setSel(id); setFichaMapaAbierta(null); }} yo={yo}
              marcando={!!marcando} onMarcar={marcar} foco={foco}
              onCiudad={(id, cafeId) => {
                cambiarCiudad(id);
                const c = cafeId ? CIUDADES[id].cafes.find(x => x.id === cafeId) : undefined;
                if (c?.ll) { setSel(c.id); setFoco({ ll: c.ll, zoom: 15, n: Date.now() }); }
              }} />
          </Suspense></Red>}
          <div className="mapa-ficha">
            {cafeSel
              ? <Ficha cafe={cafeSel} ciudad={ciudad.nombre} yo={yo} tagsActivos={resaltar} fav={favs.has(cafeSel.id)} onFav={() => toggle(cafeSel.id)}
                resumen={fichaMapaAbierta !== cafeSel.id}
                onVerFicha={() => setFichaMapaAbierta(id => id === cafeSel.id ? null : cafeSel.id)}
                onValorar={fotos => (fotos ? setValorando({ cafe: cafeSel, fotos }) : conCuenta(() => setValorando({ cafe: cafeSel, fotos })))}
                barista={perfil === 'barista'} onCata={() => conCuenta(() => setValorando({ cafe: cafeSel, fotos: false, cata: true }))} onVisitar={() => void estoyAqui(cafeSel)} visitada={claveVisita(ciudad.id, cafeSel.id) in visitas} onBorrar={() => void borrarSitio(cafeSel)} onDenunciar={() => void denunciarSitio(cafeSel)} />
              : <p className="vacio">Toca un pin y te enseñamos el sitio.</p>}
          </div>
        </div>
      </div>

      <footer className="pie">
        Precios orientativos ({ciudad.actualizado}). Mira horario y carta antes de ir.
        Distancias andando aproximadas. Tu posición exacta no sale de tu móvil y tus favs se guardan solo en este dispositivo. Las valoraciones son anónimas.
        Mapa: OpenFreeMap con datos de OpenStreetMap.
      </footer>

      {nuevoSitio && (
        <NuevoSitioDialogo ciudad={ciudad} cafes={cafes} ll={nuevoSitio.ll} oculto={nuevoSitio.oculto}
          onMarcarMapa={marcarSitioEnMapa} onUsarGps={() => void gpsParaSitio()} buscandoGps={estado === 'buscando'}
          onCerrar={() => { setNuevoSitio(null); setMarcando(m => (m === 'sitio' ? null : m)); }}
          onGuardado={() => void recargar()} />
      )}

      {valorando && (
        <ValorarDialogo cafe={valorando.cafe} ciudad={ciudad.id} enFotos={valorando.fotos} enCata={valorando.cata}
          onCerrar={() => setValorando(null)} onGuardado={() => void recargar()} />
      )}

      {sos && (
        <Sos estado={sos} ciudad={ciudad.nombre} onCerrar={() => setSos(null)}
          onOtro={() => setSos(s => (s?.tipo === 'ok' ? { ...s, i: (s.i + 1) % Math.min(s.lista.length, 5) } : s))}
          onVerMapa={c => { setSos(null); verEnMapa(c); }}
          onMarcarMapa={() => { setSos(null); setVista('mapa'); setMarcando('sos'); }} />
      )}
      {dialogoBienvenida}
    </div>
  );
}

function AyudaIOS({ onCerrar }: { onCerrar: () => void }) {
  return (
    <dialog open className="sos-dialogo" onClose={onCerrar}>
      <button className="cerrar" aria-label="Cerrar" onClick={onCerrar}>×</button>
      <p className="sos-titulo">Instálala en tu iPhone</p>
      <p>Abre esta web en Safari, toca <b>Compartir</b> y luego <b>Añadir a pantalla de inicio</b>. Listo: Cafecito como una app más.</p>
    </dialog>
  );
}
