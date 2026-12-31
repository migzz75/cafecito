import { useState } from 'react';
import type { MisPuntos } from '../lib/opiniones';

/** Los mismos números que en mis_puntos() (supabase/catas.sql) */
const META = 3, PREMIO = 100;
const CLAVE = 'cafecito:reto-paises';
const oculto = () => { try { return localStorage.getItem(CLAVE) === 'visto'; } catch { return false; } };

/**
 * Probar cafés de tres países, apuntados con una cata. Para no agobiar a quien empieza, sale al terminar
 * el primer reto de valorar; al perfil Barista, desde el principio.
 */
export function RetoPaises({ puntos, barista, onValorar }: { puntos: MisPuntos | null; barista: boolean; onValorar: () => void }) {
  const [cerrado, setCerrado] = useState(oculto);
  const n = puntos?.paises;
  if (n === undefined || !(barista || n > 0 || puntos!.valoraciones >= 3)) return null;
  const hecho = n >= META;
  if (hecho && cerrado) return null;
  const cerrar = () => { try { localStorage.setItem(CLAVE, 'visto'); } catch { /* sin almacenamiento */ } setCerrado(true); };
  const cuerpo = (
    <>
      <span className="reto-texto">
        <b>{hecho ? '¡Tres orígenes probados!' : 'Prueba café de 3 orígenes'}</b>
        <small>{hecho ? `+${PREMIO} puntos. Mira cómo va tu mapa en el perfil`
          : n ? `Llevas ${n}. Apúntalos en «Cata» y suma ${PREMIO} puntos extra`
            : `Etiopía, Brasil, Colombia… Apúntalos en «Cata» y suma ${PREMIO} puntos extra`}</small>
      </span>
      <span className="sellos-reto" aria-hidden="true">{Array.from({ length: META }, (_, k) => <i key={k} data-hecho={k < n || undefined}>{k < n ? '✓' : k + 1}</i>)}</span>
    </>
  );
  return hecho
    ? <div className="reto-valorar" data-completo data-corto role="status">{cuerpo}<button className="reto-cerrar" onClick={cerrar} aria-label="Quitar este reto del inicio">×</button></div>
    : <button className="reto-valorar" onClick={onValorar}>{cuerpo}</button>;
}
