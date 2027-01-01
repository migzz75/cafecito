import { useRef, useState } from 'react';
import { claves, ORIGENES, PREPARA, type Origen, type Prepara } from '../data/catas';
import type { Cafe, Ciudad, TagId } from '../data/tipos';
import { PRECIO_TIESO, TAGS } from '../data/etiquetas';
import { PERFILES, type PerfilId } from '../data/perfiles';
import { conOrigen, hayPrecios, marcasDe, prepara, SIN_LIMITE, type Filtros as F } from '../lib/filtrar';
import { eur } from '../lib/geo';
import { Icono } from './Icono';
import { Mascota } from './Mascota';
import { DIMENSIONES, type Dimension } from '../lib/opiniones';

/** Los filtros, por lo que se pregunta uno al elegir; primero lo que más se busca */
const GRUPOS: { id: string; titulo: string; tags: TagId[] }[] = [
  { id: 'plan', titulo: 'El plan', tags: ['portatil', 'insta', 'terraza', 'tranquilo', 'clasico'] },
  { id: 'pides', titulo: 'Qué te apetece', tags: ['canela', 'matcha', 'brunch', 'tartaqueso', 'cookies', 'bolleria', 'iced'] },
  { id: 'cafe', titulo: 'El café', tags: ['especialidad'] },
  { id: 'comes', titulo: 'Cómo comes', tags: ['vegano', 'singluten', 'avena'] },
];
/** Aquí, bajo su título, sobra repetirlo */
const CORTAS: Partial<Record<TagId, string>> = { especialidad: 'De especialidad' };

interface Props {
  ciudad: Ciudad;
  /** Los sitios con lo que ha apuntado la gente: de ahí salen los orígenes que hay */
  cafes: Cafe[];
  /** Cuántos sitios quedan con estos filtros */
  total: number;
  f: F;
  set: (cambio: Partial<F>) => void;
  hayUbicacion: boolean;
  perfil: PerfilId | null;
  onPerfil: (id: PerfilId) => void;
  onEditarPerfil: () => void;
  onReset: () => void;
  onSos: () => void;
  buscando: boolean;
}

export function Filtros({ ciudad, cafes, total, f, set, hayUbicacion, perfil, onPerfil, onEditarPerfil, onReset, onSos, buscando }: Props) {
  const [abierto, setAbierto] = useState(false);
  /* Cierra el panel y deja el foco en el botón que lo abre, con los resultados a la vista */
  const boton = useRef<HTMLButtonElement>(null);
  const ver = () => { setAbierto(false); boton.current?.focus({ preventScroll: true }); window.scrollTo(0, 0); };
  const zonas = [...new Set(ciudad.cafes.map(c => c.zona))].sort((a, b) => a.localeCompare(b, 'es'));
  const activos = f.tags.size + (f.precioMax < SIN_LIMITE ? 1 : 0) + (f.zona ? 1 : 0) + (f.origen ? 1 : 0) + (f.metodo ? 1 : 0) + (f.marca ? 1 : 0) + (f.soloFavs ? 1 : 0) + (f.tuestan ? 1 : 0) + (f.venden ? 1 : 0) + (f.deFiltro ? 1 : 0) + (f.abierto ? 1 : 0) + (f.minutosMax ? 1 : 0);
  const hayHorarios = ciudad.cafes.some(c => c.horario);
  const tieso = f.precioMax === PRECIO_TIESO;
  const porPrecio = f.precioMax < SIN_LIMITE || hayPrecios(cafes);

  const toggleTag = (t: TagId) => {
    const tags = new Set(f.tags);
    if (tags.has(t)) tags.delete(t); else tags.add(t);
    set({ tags });
  };

  return (
    <section className="filtros" aria-label="Filtros" data-abierto={abierto}>
      <div className="filtros-barra">
        <button className="boton sos-mini" onClick={onSos} disabled={buscando}>
          <Icono id="rayo" size={16} /> Cafeína YA
        </button>
        <button ref={boton} className="boton fantasma" aria-expanded={abierto} onClick={() => setAbierto(v => !v)}>
          <Icono id="ajustes" size={16} />
          Filtros{activos > 0 && <span className="contador">{activos}</span>}
        </button>
        {hayHorarios && <button className="chip" aria-pressed={f.abierto} onClick={() => set({ abierto: !f.abierto })}>Abierto ahora</button>}
        {porPrecio && <button className="chip con-icono" aria-pressed={tieso}
          onClick={() => set({ precioMax: tieso ? SIN_LIMITE : PRECIO_TIESO })}>
          <Icono id="tieso" size={16} /> Modo tieso
        </button>}
      </div>
      <div className="perfiles fila-perfiles" role="group" aria-label="Tu perfil">
        {PERFILES.map(p => (
          <button key={p.id} className="perfil compacto" aria-pressed={perfil === p.id}
            onClick={() => (p.id === 'personalizado' ? onEditarPerfil() : onPerfil(p.id))}>
            <Mascota perfil={p.id} size={40} />
            <span><b>{p.nombre}</b></span>
          </button>
        ))}
      </div>

      {abierto && (
        <div className="filtros-panel">
          {(perfil === 'barista' || f.origen || f.metodo || f.marca) && <Cafeteros cafes={cafes} f={f} set={set} ciudad={ciudad.nombre} />}
          {porPrecio && <PrecioSlider id="precio" valor={f.precioMax} onCambio={v => set({ precioMax: v })} />}
          {GRUPOS.map(g => {
            /* Solo lo que hay en la ciudad: ningún botón lleva a cero sitios por sí solo */
            const tags = g.tags.filter(t => f.tags.has(t) || cafes.some(c => c.tags.includes(t)));
            const cafe = g.id === 'cafe';
            if (!tags.length && !cafe) return null;
            return (
              <div key={g.id} className="chips" role="group" aria-label={g.titulo}>
                <span className="etiqueta" aria-hidden="true">{g.titulo}</span>
                {tags.map(t => <button key={t} className="chip" aria-pressed={f.tags.has(t)} onClick={() => toggleTag(t)}>{CORTAS[t] ?? TAGS[t]}</button>)}
                {cafe && (f.deFiltro || cafes.some(c => c.filtro)) && <button className="chip" aria-pressed={f.deFiltro} onClick={() => set({ deFiltro: !f.deFiltro })}>V60, Chemex, AeroPress…</button>}
                {cafe && (f.tuestan || cafes.some(c => c.tostador === 'propio')) && <button className="chip" aria-pressed={f.tuestan} onClick={() => set({ tuestan: !f.tuestan })}>Tuestan su café</button>}
                {cafe && (f.venden || cafes.some(c => c.vende)) && <button className="chip" aria-pressed={f.venden} onClick={() => set({ venden: !f.venden })}>Café para casa</button>}
              </div>
            );
          })}
          <div className="fila">
            <select aria-label="Barrio" value={f.zona} onChange={e => set({ zona: e.target.value })}>
              <option value="">Todos los barrios</option>
              {zonas.map(z => <option key={z}>{z}</option>)}
            </select>
            <button className="chip" aria-pressed={f.soloFavs} onClick={() => set({ soloFavs: !f.soloFavs })}>Solo mis favs</button>
          </div>
          {(hayUbicacion || f.orden === 'nota') && (
            <div className="fila">
              {f.orden === 'nota' && (
                <select aria-label="Nota que manda" value={f.notaDe} onChange={e => set({ notaDe: e.target.value as Dimension })}>
                  {DIMENSIONES.map(d => <option key={d.id} value={d.id}>Nota: {d.label.toLowerCase()}</option>)}
                </select>
              )}
              {hayUbicacion && (
                <select aria-label="Distancia andando" value={f.minutosMax} onChange={e => set({ minutosMax: +e.target.value })}>
                  <option value={0}>A cualquier distancia</option>
                  {[5, 10, 15, 25].map(min => <option key={min} value={min}>A {min} min andando</option>)}
                </select>
              )}
            </div>
          )}
          <div className="filtros-fin">
            {activos > 0 && <button className="boton fantasma" onClick={onReset}>Limpiar</button>}
            <button className="boton boton-verde" onClick={ver}>{total === 0 ? 'Ninguno con todo eso' : total === 1 ? 'Ver 1 sitio' : `Ver ${total} sitios`}</button>
          </div>
        </div>
      )}
    </section>
  );
}

/** Lo que busca un barista: cómo lo preparan, de quién es el café y de dónde viene. Solo sale lo que hay en la ciudad. */
function Cafeteros({ cafes, f, set, ciudad }: Pick<Props, 'cafes' | 'f' | 'set'> & { ciudad: string }) {
  const metodos = claves(PREPARA).map(m => ({ m, n: cafes.filter(c => prepara(c, m)).length })).filter(x => x.n > 0 || x.m === f.metodo);
  const cuenta = new Map<string, number>();
  for (const c of cafes) for (const t of marcasDe(c)) cuenta.set(t, (cuenta.get(t) ?? 0) + 1);
  if (f.marca && !cuenta.has(f.marca)) cuenta.set(f.marca, 0);
  const marcas = [...cuenta].sort((a, b) => a[0].localeCompare(b[0], 'es'));
  const origenes = claves(ORIGENES).map(o => ({ o, n: cafes.filter(c => conOrigen(c, o)).length })).filter(x => x.n > 0 || x.o === f.origen);
  return (
    <div className="dim" role="group" aria-label="Para cafeteros">
      <span className="etiqueta">Para cafeteros</span>
      <div className="fila">
        {metodos.length > 0 && (
          <select aria-label="Preparación" value={f.metodo} onChange={e => set({ metodo: e.target.value as Prepara | '' })}>
            <option value="">Cualquier preparación</option>
            {metodos.map(({ m, n }) => <option key={m} value={m}>{PREPARA[m]} ({n})</option>)}
          </select>
        )}
        {marcas.length > 0 && (
          <select aria-label="Tostador" value={f.marca} onChange={e => set({ marca: e.target.value })}>
            <option value="">Cualquier tostador</option>
            {marcas.map(([t, n]) => <option key={t} value={t}>{t} ({n})</option>)}
          </select>
        )}
        {origenes.length > 0 && (
          <select aria-label="Origen del café" value={f.origen} onChange={e => set({ origen: e.target.value as Origen | '' })}>
            <option value="">Cualquier origen</option>
            {origenes.map(({ o, n }) => <option key={o} value={o}>{ORIGENES[o]} ({n})</option>)}
          </select>
        )}
      </div>
      {origenes.length === 0 && <p className="nota-gris">Los orígenes cambian cada poco y salen de las catas. En {ciudad} nadie ha apuntado ninguno todavía: estrénalo tú.</p>}
    </div>
  );
}

export function Orden({ f, set, hayUbicacion }: Pick<Props, 'f' | 'set' | 'hayUbicacion'>) {
  return (
    <select className="orden" aria-label="Orden" value={f.orden === 'cerca' && !hayUbicacion ? 'parati' : f.orden}
      onChange={e => set({ orden: e.target.value as F['orden'] })}>
      <option value="parati">{f.prefs ? 'Para ti' : 'Recomendados'}</option>
      <option value="nota">Mejor valorados</option>
      <option value="cerca" disabled={!hayUbicacion}>Más cerca</option>
      <option value="precio">Precio más bajo</option>
      <option value="az">De la A a la Z</option>
    </select>
  );
}

export function PrecioSlider({ id, valor, onCambio, titulo = '¿Cuánto te quieres dejar en el café con leche?' }:
  { id: string; valor: number; onCambio: (v: number) => void; titulo?: string }) {
  return (
    <div className="precio-rango">
      <label className="etiqueta" htmlFor={id}>{titulo}</label>
      <input id={id} type="range" min={1} max={SIN_LIMITE} step={0.1} value={valor} onChange={e => onCambio(+e.target.value)} />
      <output htmlFor={id}>{valor < SIN_LIMITE ? 'hasta ' + eur(valor) : 'Sin tope'}</output>
      <div className="marcas" aria-hidden="true"><span>1 €</span><span>2 €</span><span>Sin tope</span></div>
    </div>
  );
}
