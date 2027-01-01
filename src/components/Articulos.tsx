import { useEffect, useRef, useState } from 'react';
import { abrirModal } from '../lib/modal';
import { articulos, buenPrecio, precioReciente, type Articulo, type Tema } from '../data/articulos';
import type { Cafe, Ciudad } from '../data/tipos';
import { puntosCambiados } from '../hooks/usePuntos';
import { precioTxt } from '../lib/geo';
import { backend } from '../lib/opiniones';
import { claveVisita, useVisitas, visitar } from '../lib/visitas';
import { LISTA_ENLAZADA } from '../lib/enlace';
import { CompartirLista } from './CompartirLista';
import { Icono, type IconoId } from './Icono';

const ICONO: Partial<Record<Tema, IconoId>> = { descubrir: 'brillo', tueste: 'tueste', canela: 'canela', matcha: 'matcha', brunch: 'brunch', insta: 'insta', portatil: 'portatil', terraza: 'terraza' };

interface Props {
  ciudad: Ciudad;
  /** Con cuenta de Google, las visitas y las listas completadas dan puntos */
  conCuenta: boolean;
  onAbrir: (id: string) => void;
}

/** Listas para ir tachando y, al tocar una, sus cafeterías */
export function Articulos({ ciudad, conCuenta, onAbrir }: Props) {
  const lista = articulos(ciudad);
  const [abierto, setAbierto] = useState<Articulo | null>(() => lista.find(a => `${ciudad.id}/${a.tema}` === LISTA_ENLAZADA.cual) ?? null);
  const visitas = useVisitas();
  const estuve = (id: string) => claveVisita(ciudad.id, id) in visitas;
  const hechas = (a: Articulo) => a.cafes.filter(c => estuve(c.id)).length;
  if (!lista.length) return null;
  return (
    <section className="articulos" aria-labelledby="articulos-titulo">
      <h2 id="articulos-titulo">Para ir tachando</h2>
      <ul>
        {lista.map(a => (
          <li key={a.tema}>
            <button className="articulo" onClick={() => setAbierto(a)}>
              <Icono id={ICONO[a.tema] ?? 'especialidad'} size={26} />
              <b>{a.titulo}</b>
              <small>{hechas(a)} de {a.cafes.length}</small>
            </button>
          </li>
        ))}
      </ul>
      {abierto && <Lista a={abierto} ciudad={ciudad} conCuenta={conCuenta} estuve={estuve} onCerrar={() => { LISTA_ENLAZADA.cual = ''; setAbierto(null); }}
        onAbrir={id => { setAbierto(null); onAbrir(id); }} />}
    </section>
  );
}

function Lista({ a, ciudad, conCuenta, estuve, onCerrar, onAbrir }: {
  a: Articulo; ciudad: Ciudad; conCuenta: boolean; estuve: (id: string) => boolean;
  onCerrar: () => void; onAbrir: (id: string) => void;
}) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [aviso, setAviso] = useState('');
  const [buscando, setBuscando] = useState<string | null>(null);
  useEffect(() => abrirModal(dialogo.current), []);
  const hechas = a.cafes.filter(c => estuve(c.id)).length;

  /* Lista completa: se apunta en la cuenta. Si ya estaba, el servidor no la cuenta dos veces */
  const completa = hechas === a.cafes.length;
  useEffect(() => {
    if (!completa || !conCuenta) return;
    void backend.completarReto(ciudad.id, a.tema, a.cafes.map(c => c.id), false).then(nueva => {
      if (nueva) puntosCambiados();
      if (nueva) setAviso('¡Lista completada! +150 puntos.');
    });
  }, [completa, conCuenta, ciudad.id, a]);

  const comprobar = async (c: Cafe) => {
    setAviso('Comprobando que estás allí…'); setBuscando(c.id);
    const r = await visitar(ciudad, c, conCuenta);
    setBuscando(null);
    setAviso(r.txt);
  };

  return (
    <dialog ref={dialogo} className="sos-dialogo articulo-dialogo" onClose={onCerrar} aria-labelledby="articulo-titulo">
      <button className="selector-cerrar" onClick={() => dialogo.current?.close()} aria-label="Cerrar">×</button>
      <h2 id="articulo-titulo">{a.titulo}</h2>
      {a.frase && <p className="articulo-frase">{a.frase}</p>}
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
              {a.tema === 'descubrir' && c.google && <small className="articulo-datos">★ {c.google[0].toFixed(1).replace('.', ',')} · {c.google[1]} reseñas</small>}
              {a.tema === 'descubrir' && precioReciente(c) && <small className="articulo-datos">Café con leche <span className="articulo-precio">~{precioTxt(c.precio)}</span>{buenPrecio(c) && <span className="articulo-chollo">Buen precio</span>}</small>}
            </button>
          </li>
        ))}
      </ol>
      <CompartirLista a={a} ciudad={ciudad} hechas={a.cafes.filter(c => estuve(c.id)).map(c => c.id)} />
    </dialog>
  );
}
