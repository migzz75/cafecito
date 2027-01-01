import { lazy, Suspense, useCallback, useState } from 'react';
import type { Articulo } from '../data/articulos';
import type { Ciudad } from '../data/tipos';
import { DIRECCION, enlacePagina } from '../lib/compartir';
import { rutaCiudad } from '../lib/rutas';
import { Icono } from './Icono';

const CompartirImagen = lazy(() => import('./CompartirImagen'));

/** Compartir una lista «para ir tachando». hechas: las que ya has tachado, que solo salen si lo marcas */
export function CompartirLista({ a, ciudad, hechas }: { a: Articulo; ciudad: Ciudad; hechas: string[] }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <button className="boton fantasma" onClick={() => setAbierto(true)}><Icono id="compartir" /> Compartir la lista</button>
      {abierto && <Dialogo a={a} ciudad={ciudad} hechas={hechas} onCerrar={() => setAbierto(false)} />}
    </>
  );
}

function Dialogo({ a, ciudad, hechas, onCerrar }: { a: Articulo; ciudad: Ciudad; hechas: string[]; onCerrar: () => void }) {
  const [con, setCon] = useState(false);
  const clave = con ? hechas.join() : '';
  const pintar = useCallback(async () => (await import('../tarjetas/lista')).tarjetaLista({ titulo: a.titulo, cafes: a.cafes, hechas: new Set(clave ? clave.split(',') : []), direccion: DIRECCION }), [a, clave]);
  return (
    <Suspense>
      <CompartirImagen titulo="Comparte la lista" pintar={pintar} archivo={`${a.ruta}-cafecito.png`} enlace={enlacePagina(`${rutaCiudad(ciudad)}${a.ruta}/`)} primero="enlace"
        texto={con ? `${a.titulo}. Llevo ${hechas.length} ☕ ¿Y tú?` : `${a.titulo} ☕ ¿Cuántos conoces?`} alt={`${a.titulo}: ${a.cafes.map(c => c.nombre).join(', ')}`} onCerrar={onCerrar}>
        {hechas.length > 0 && <div className="compartir-opciones"><label><input type="checkbox" checked={con} onChange={e => setCon(e.target.checked)} /> Enseñar las que ya he tachado ({hechas.length})</label></div>}
      </CompartirImagen>
    </Suspense>
  );
}
