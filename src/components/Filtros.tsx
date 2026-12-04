import { useState } from 'react';
import type { Ciudad, TagId } from '../data/tipos';
import { PRECIO_TIESO, TAGS } from '../data/etiquetas';
import { PERFILES, type PerfilId } from '../data/perfiles';
import { SIN_LIMITE, type Filtros as F } from '../lib/filtrar';
import { eur } from '../lib/geo';
import { Icono } from './Icono';
import { Mascota } from './Mascota';
import { DIMENSIONES, type Dimension } from '../lib/opiniones';

interface Props {
  ciudad: Ciudad;
  f: F;
  set: (cambio: Partial<F>) => void;
  hayUbicacion: boolean;
  perfil: PerfilId | null;
  onPerfil: (id: PerfilId) => void;
  onEditarPerfil: () => void;
  onReset: () => void;
}

export function Filtros({ ciudad, f, set, hayUbicacion, perfil, onPerfil, onEditarPerfil, onReset }: Props) {
  const [abierto, setAbierto] = useState(false);
  const zonas = [...new Set(ciudad.cafes.map(c => c.zona))].sort((a, b) => a.localeCompare(b, 'es'));
  const activos = f.tags.size + (f.precioMax < SIN_LIMITE ? 1 : 0) + (f.zona ? 1 : 0) + (f.soloFavs ? 1 : 0) + (f.minutosMax ? 1 : 0);
  const tieso = f.precioMax === PRECIO_TIESO;

  const toggleTag = (t: TagId) => {
    const tags = new Set(f.tags);
    if (tags.has(t)) tags.delete(t); else tags.add(t);
    set({ tags });
  };

  return (
    <section className="filtros" aria-label="Filtros">
      <div className="perfiles fila-perfiles" role="group" aria-label="Tu perfil">
        {PERFILES.map(p => (
          <button key={p.id} className="perfil compacto" aria-pressed={perfil === p.id}
            onClick={() => (p.id === 'personalizado' ? onEditarPerfil() : onPerfil(p.id))}>
            <Mascota perfil={p.id} size={40} />
            <span><b>{p.nombre}</b><small>{p.lema}</small></span>
          </button>
        ))}
      </div>

      <div className="filtros-barra">
        <button className="chip con-icono" aria-pressed={tieso}
          onClick={() => set({ precioMax: tieso ? SIN_LIMITE : PRECIO_TIESO })}>
          <Icono id="tieso" size={16} /> Modo tieso
        </button>
        <button className="boton fantasma" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
          {abierto ? 'Cerrar filtros' : 'Más filtros'}{activos > 0 && <span className="contador">{activos}</span>}
        </button>
        <select aria-label="Orden" value={f.orden === 'cerca' && !hayUbicacion ? 'precio' : f.orden} onChange={e => set({ orden: e.target.value as F['orden'] })}>
          <option value="parati" disabled={!f.prefs}>Para ti{f.prefs ? '' : ' (elige perfil)'}</option>
          <option value="nota">Mejor valorados</option>
          <option value="cerca" disabled={!hayUbicacion}>Lo más cerca arriba</option>
          <option value="precio">Lo más barato arriba</option>
          <option value="az">De la A a la Z</option>
        </select>
        {f.orden === 'nota' && (
          <select aria-label="Nota que manda" value={f.notaDe} onChange={e => set({ notaDe: e.target.value as Dimension })}>
            {DIMENSIONES.map(d => <option key={d.id} value={d.id}>Nota: {d.label.toLowerCase()}</option>)}
          </select>
        )}
        {hayUbicacion && (
          <select aria-label="Distancia andando" value={f.minutosMax} onChange={e => set({ minutosMax: +e.target.value })}>
            <option value={0}>A cualquier distancia</option>
            <option value={5}>A 5 min andando</option>
            <option value={10}>A 10 min andando</option>
            <option value={15}>A 15 min andando</option>
            <option value={25}>A 25 min andando</option>
          </select>
        )}
        {activos > 0 && <button className="boton fantasma" onClick={onReset}>Reset</button>}
      </div>

      {abierto && (
        <div className="filtros-panel">
          <PrecioSlider id="precio" valor={f.precioMax} onCambio={v => set({ precioMax: v })} />
          <div className="chips">
            <span className="etiqueta">Que tenga sí o sí</span>
            {(Object.keys(TAGS) as TagId[]).map(t => (
              <button key={t} className="chip" aria-pressed={f.tags.has(t)} onClick={() => toggleTag(t)}>{TAGS[t]}</button>
            ))}
          </div>
          <div className="fila">
            <select aria-label="Barrio" value={f.zona} onChange={e => set({ zona: e.target.value })}>
              <option value="">Todos los barrios</option>
              {zonas.map(z => <option key={z}>{z}</option>)}
            </select>
            <button className="chip" aria-pressed={f.soloFavs} onClick={() => set({ soloFavs: !f.soloFavs })}>Solo mis favs</button>
          </div>
        </div>
      )}
    </section>
  );
}

export function PrecioSlider({ id, valor, onCambio, titulo = '¿Cuánto te quieres dejar en el café con leche?' }:
  { id: string; valor: number; onCambio: (v: number) => void; titulo?: string }) {
  return (
    <div className="precio-rango">
      <label className="etiqueta" htmlFor={id}>{titulo}</label>
      <input id={id} type="range" min={1} max={SIN_LIMITE} step={0.1} value={valor} onChange={e => onCambio(+e.target.value)} />
      <output htmlFor={id}>{valor < SIN_LIMITE ? 'hasta ' + eur(valor) : 'Me da igual'}</output>
      <div className="marcas" aria-hidden="true"><span>1 €</span><span>2 €</span><span>Me da igual</span></div>
    </div>
  );
}
