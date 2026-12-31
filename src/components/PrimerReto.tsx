import { useState } from 'react';
import { usePuntos } from '../hooks/usePuntos';

/** Los mismos números que en mis_puntos() (supabase/catas.sql) */
const META = 3, PREMIO = 50;
const CLAVE = 'cafecito:primer-reto';
const oculto = () => { try { return localStorage.getItem(CLAVE) === 'visto'; } catch { return false; } };

/** Reto para empezar: valorar tres cafeterías. Al completarlo se queda hasta que lo cierras */
export function PrimerReto({ cuentaId, onEntrar, onValorar }: { cuentaId: string | null; onEntrar: () => void; onValorar: () => void }) {
  const puntos = usePuntos(cuentaId);
  const [cerrado, setCerrado] = useState(oculto);
  if (cerrado || (cuentaId && !puntos)) return null;
  const n = Math.min(META, puntos?.valoraciones ?? 0), hecho = n >= META;
  const cerrar = () => { try { localStorage.setItem(CLAVE, 'visto'); } catch { /* sin almacenamiento */ } setCerrado(true); };
  const cuerpo = (
    <>
      <span className="primer-texto">
        <b>{hecho ? '¡Primer reto completado!' : 'Valora 3 cafeterías'}</b>
        <small>{hecho ? `+${PREMIO} puntos. Ahora, a por el reto del mes` : n ? `Llevas ${n}. Te ${META - n === 1 ? 'falta 1' : `faltan ${META - n}`} para sumar ${PREMIO} puntos extra` : `Empieza por las que ya conoces y suma ${PREMIO} puntos extra`}</small>
      </span>
      <span className="pasos" aria-hidden="true">{Array.from({ length: META }, (_, i) => <i key={i} data-hecho={i < n || undefined}>{i < n ? '✓' : i + 1}</i>)}</span>
    </>
  );
  return hecho
    ? <div className="primer-reto" data-completo role="status">{cuerpo}<button className="primer-cerrar" onClick={cerrar} aria-label="Quitar este reto del inicio">×</button></div>
    : <button className="primer-reto" onClick={cuentaId ? onValorar : onEntrar}>{cuerpo}</button>;
}
