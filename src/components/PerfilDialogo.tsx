import { useEffect, useRef, useState } from 'react';
import type { TagId } from '../data/tipos';
import { TAGS } from '../data/etiquetas';
import { PERFILES, type Ajustes, type PerfilId } from '../data/perfiles';
import { SIN_LIMITE } from '../lib/filtrar';
import { eur } from '../lib/geo';
import { Mascota } from './Mascota';
import { DIMENSIONES, type Dimension } from '../lib/opiniones';

interface Props {
  perfil: PerfilId | null;
  ajustes: Ajustes;
  /** Abre directamente el editor del personalizado */
  editar?: boolean;
  onElegir: (id: PerfilId | null) => void;
  onGuardarAjustes: (a: Ajustes) => void;
  onCerrar: () => void;
}

export function PerfilDialogo({ perfil, ajustes, editar, onElegir, onGuardarAjustes, onCerrar }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [editando, setEditando] = useState(!!editar);
  const [a, setA] = useState<Ajustes>(ajustes);
  useEffect(() => { dialogo.current?.showModal(); }, []);

  const toggleTag = (t: TagId) =>
    setA(prev => ({ ...prev, tags: prev.tags.includes(t) ? prev.tags.filter(x => x !== t) : [...prev.tags, t] }));

  return (
    <dialog ref={dialogo} className="sos-dialogo perfil-dialogo" onClose={onCerrar} onCancel={onCerrar}>
      <button className="cerrar" aria-label="Cerrar" onClick={onCerrar}>×</button>
      {!editando ? (
        <>
          <p className="sos-titulo">¿Qué cafetero eres?</p>
          <p>Elige tu perfil y te enseñamos primero lo tuyo. Lo puedes cambiar cuando quieras.</p>
          <div className="perfiles lista-perfiles">
            {PERFILES.map(p => (
              <button key={p.id} className="perfil" aria-pressed={perfil === p.id}
                onClick={() => (p.id === 'personalizado' ? setEditando(true) : (onElegir(p.id), onCerrar()))}>
                <Mascota perfil={p.id} size={60} />
                <b>{p.nombre}</b>
                <span>{p.lema}</span>
              </button>
            ))}
          </div>
          {perfil && <button className="boton fantasma" onClick={() => { onElegir(null); onCerrar(); }}>Sin perfil</button>}
        </>
      ) : (
        <form className="editor" onSubmit={e => { e.preventDefault(); onGuardarAjustes(a); onCerrar(); }}>
          <p className="sos-titulo">Tu perfil a medida</p>
          <p className="nota-gris">Son tus gustos: no escondemos ningún sitio, solo subimos arriba los que más te pegan.</p>
          <div className="chips">
            <span className="etiqueta">Lo que más te gusta</span>
            {(Object.keys(TAGS) as TagId[]).map(t => (
              <button type="button" key={t} className="chip" aria-pressed={a.tags.includes(t)} onClick={() => toggleTag(t)}>{TAGS[t]}</button>
            ))}
          </div>
          <div className="precio-rango">
            <label className="etiqueta" htmlFor="perfil-precio">Precio ideal del café con leche</label>
            <input id="perfil-precio" type="range" min={1} max={SIN_LIMITE} step={0.1} value={a.precioMax}
              onChange={e => setA({ ...a, precioMax: +e.target.value })} />
            <output htmlFor="perfil-precio">{a.precioMax < SIN_LIMITE ? 'hasta ' + eur(a.precioMax) : 'Me da igual'}</output>
          </div>
          <div className="fila">
            <label className="etiqueta" htmlFor="perfil-min">Andando, me va bien</label>
            <select id="perfil-min" value={a.minutosMax} onChange={e => setA({ ...a, minutosMax: +e.target.value })}>
              <option value={0}>Me da igual</option>
              <option value={5}>5 min</option>
              <option value={10}>10 min</option>
              <option value={15}>15 min</option>
              <option value={25}>25 min</option>
            </select>
            <label className="etiqueta" htmlFor="perfil-nota">La nota que más te importa</label>
            <select id="perfil-nota" value={a.nota ?? 'general'} onChange={e => setA({ ...a, nota: e.target.value as Dimension })}>
              {DIMENSIONES.map(d => <option key={d.id} value={d.id}>{d.label}</option>)}
            </select>
          </div>
          <p className="nota-gris">Lo de la distancia cuenta cuando te localizamos.</p>
          <div className="sos-botones">
            <button className="boton grande" type="submit">Guardar mi perfil</button>
            <button className="boton fantasma" type="button" onClick={() => setEditando(false)}>Volver</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
