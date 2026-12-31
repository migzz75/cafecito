import { useEffect, useRef, useState } from 'react';
import { articulos, conReto, type Articulo } from '../data/articulos';
import type { Cafe, Ciudad, LatLng, TagId } from '../data/tipos';
import { backend } from '../lib/opiniones';
import { claveVisita, useVisitas, visitar } from '../lib/visitas';
import { Icono, type IconoId } from './Icono';

const ICONO: Partial<Record<TagId, IconoId>> = { canela: 'canela', matcha: 'matcha', brunch: 'brunch', insta: 'insta', portatil: 'portatil', terraza: 'terraza' };

interface Props {
  ciudad: Ciudad;
  /** Con cuenta de Google, las visitas y las listas completadas dan puntos */
  conCuenta: boolean;
  /** Pide la ubicación; null si no la da */
  onLocalizar: () => Promise<LatLng | null>;
  onAbrir: (id: string) => void;
}

/** Carrusel de listas para ir tachando y, al tocar una, sus cafeterías */
export function Articulos({ ciudad, conCuenta, onLocalizar, onAbrir }: Props) {
  const { reto, lista } = conReto(articulos(ciudad));
  const mes = new Date().toLocaleDateString('es-ES', { month: 'long' });
  const [abierto, setAbierto] = useState<Articulo | null>(null);
  const visitas = useVisitas();
  const estuve = (id: string) => claveVisita(ciudad.id, id) in visitas;
  if (!lista.length) return null;
  const hechas = (a: Articulo) => a.cafes.filter(c => estuve(c.id)).length;
  return (
    <section className="articulos" aria-labelledby="articulos-titulo">
      <h2 id="articulos-titulo">Para ir tachando</h2>
      <ul>
        {lista.map(a => (
          <li key={a.tema}>
            <button className="articulo" data-reto={a === reto || undefined} onClick={() => setAbierto(a)}>
              <Icono id={ICONO[a.tema] ?? 'especialidad'} size={26} />
              {a === reto && <span className="articulo-reto">Reto de {mes}</span>}
              <b>{a.titulo}</b>
              <small>{hechas(a)} de {a.cafes.length}</small>
            </button>
          </li>
        ))}
      </ul>
      {abierto && <Lista a={abierto} ciudad={ciudad} esReto={abierto.tema === reto?.tema} conCuenta={conCuenta} estuve={estuve} onLocalizar={onLocalizar} onCerrar={() => setAbierto(null)}
        onAbrir={id => { setAbierto(null); onAbrir(id); }} />}
    </section>
  );
}

function Lista({ a, ciudad, esReto, conCuenta, estuve, onLocalizar, onCerrar, onAbrir }: {
  a: Articulo; ciudad: Ciudad; esReto: boolean; conCuenta: boolean; estuve: (id: string) => boolean;
  onLocalizar: Props['onLocalizar']; onCerrar: () => void; onAbrir: (id: string) => void;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [aviso, setAviso] = useState('');
  const [buscando, setBuscando] = useState<string | null>(null);
  useEffect(() => { dialogo.current?.showModal(); }, []);
  const hechas = a.cafes.filter(c => estuve(c.id)).length;

  /* Lista completa: se apunta en la cuenta. Si ya estaba, el servidor no la cuenta dos veces */
  const completa = hechas === a.cafes.length;
  useEffect(() => {
    if (!completa || !conCuenta) return;
    void backend.completarReto(ciudad.id, a.tema, a.cafes.map(c => c.id), esReto).then(nueva => {
      if (nueva) setAviso(esReto ? '¡Reto del mes completado! +300 puntos.' : '¡Lista completada! +150 puntos.');
    });
  }, [completa, conCuenta, ciudad.id, a, esReto]);

  const comprobar = async (c: Cafe) => {
    setAviso(''); setBuscando(c.id);
    const r = await visitar(ciudad, c, onLocalizar, conCuenta);
    setBuscando(null);
    setAviso(r.txt);
  };

  return (
    <dialog ref={dialogo} className="sos-dialogo articulo-dialogo" onClose={onCerrar} aria-labelledby="articulo-titulo">
      <button className="selector-cerrar" onClick={() => dialogo.current?.close()} aria-label="Cerrar">×</button>
      <h2 id="articulo-titulo">{a.titulo}</h2>
      <p className="nota-gris">{completa ? '¡Lista completa! Te las conoces todas.' : `Llevas ${hechas} de ${a.cafes.length}. Marca cada una cuando estés allí.`}</p>
      <progress value={hechas} max={a.cafes.length} aria-label="Cafeterías tachadas" />
      <p className="articulo-aviso" role="status">{aviso}</p>
      <ol>
        {a.cafes.map(c => (
          <li key={c.id} data-hecha={estuve(c.id) || undefined}>
            <button className="articulo-check" onClick={() => void comprobar(c)} disabled={estuve(c.id) || buscando !== null}
              aria-label={estuve(c.id) ? `${c.nombre}: ya has estado` : `Estoy en ${c.nombre}`}>{estuve(c.id) ? '✓' : buscando === c.id ? '…' : ''}</button>
            <button className="articulo-sitio" onClick={() => onAbrir(c.id)}>
              <b>{c.nombre}</b><small>{c.zona} · {c.descripcion.match(/Pide: ([^.]+)\./)?.[1] ?? c.direccion}</small>
            </button>
          </li>
        ))}
      </ol>
    </dialog>
  );
}
