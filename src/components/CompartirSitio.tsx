import { lazy, Suspense, useCallback, useState } from 'react';
import type { Cafe, Ciudad } from '../data/tipos';
import { ciudadDeSitio, DIRECCION, enlaceSitio } from '../lib/compartir';
import { Icono } from './Icono';

const CompartirImagen = lazy(() => import('./CompartirImagen'));

/** Botón de compartir de la ficha. Los sitios que añade la gente no tienen página propia: no sale */
export function CompartirSitio({ c }: { c: Cafe }) {
  const [ciudad, setCiudad] = useState<Ciudad | null>(null);
  if (c.gente) return null;
  return (
    <>
      <button className="fav compartir-sitio" aria-label={`Compartir ${c.nombre}`} onClick={() => setCiudad(ciudadDeSitio(c.id))}><Icono id="compartir" size={20} /></button>
      {ciudad && <Dialogo c={c} ciudad={ciudad} onCerrar={() => setCiudad(null)} />}
    </>
  );
}

function Dialogo({ c, ciudad, onCerrar }: { c: Cafe; ciudad: Ciudad; onCerrar: () => void }) {
  const pintar = useCallback(async () => (await import('../tarjetas/sitio')).tarjetaSitio({ ciudad, c, direccion: DIRECCION }), [c, ciudad]);
  return (
    <Suspense>
      <CompartirImagen titulo={c.nombre} pintar={pintar} archivo={`${c.id}-cafecito.png`} enlace={enlaceSitio(c.id)} primero="enlace"
        texto={`¿Te vienes a ${c.nombre}? ☕`} alt={`Tarjeta de ${c.nombre}, en ${c.zona}, ${ciudad.nombre}: ${c.descripcion}`} onCerrar={onCerrar} />
    </Suspense>
  );
}
