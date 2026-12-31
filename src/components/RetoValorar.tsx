import { useState } from 'react';
import type { MisPuntos } from '../lib/opiniones';

/** Uno detrás de otro. Los mismos números que en mis_puntos() (supabase/catas.sql) */
const RETOS = [{ meta: 3, premio: 50 }, { meta: 10, premio: 150 }];
const ULTIMO = RETOS[RETOS.length - 1];
const CLAVE = 'cafecito:retos-valorar';
const oculto = () => { try { return localStorage.getItem(CLAVE) === 'visto'; } catch { return false; } };

/** Retos de valorar, como una tarjeta de sellos: al completar uno sale el siguiente. El último se queda hasta que lo cierras */
export function RetoValorar({ cuentaId, puntos, onEntrar, onValorar }: { cuentaId: string | null; puntos: MisPuntos | null; onEntrar: () => void; onValorar: () => void }) {
  const [cerrado, setCerrado] = useState(oculto);
  if (cuentaId && !puntos) return null;
  const n = puntos?.valoraciones ?? 0, i = RETOS.findIndex(r => n < r.meta);
  const todos = i < 0;
  if (todos && cerrado) return null;
  const { meta, premio } = todos ? ULTIMO : RETOS[i];
  const faltan = meta - n;
  const cerrar = () => { try { localStorage.setItem(CLAVE, 'visto'); } catch { /* sin almacenamiento */ } setCerrado(true); };
  const cuerpo = (
    <>
      <span className="reto-texto">
        {i > 0 && <small className="reto-hecho">✓ Reto {i} completado: +{RETOS[i - 1].premio} puntos</small>}
        <b>{todos ? '¡Tarjeta completa!' : `Valora ${meta} cafeterías`}</b>
        <small>{todos ? `${meta} cafeterías valoradas: +${premio} puntos. Ahora, a por el reto del mes`
          : n ? `Llevas ${n}. Te ${faltan === 1 ? 'falta 1' : `faltan ${faltan}`} para sumar ${premio} puntos extra`
            : `Empieza por las que ya conoces y suma ${premio} puntos extra`}</small>
      </span>
      <span className="sellos-reto" data-muchos={meta > 5 || undefined} aria-hidden="true">
        {Array.from({ length: meta }, (_, k) => <i key={k} data-hecho={k < n || undefined}>{k < n ? '✓' : k + 1}</i>)}
      </span>
    </>
  );
  return todos
    ? <div className="reto-valorar" data-muchos data-completo role="status">{cuerpo}<button className="reto-cerrar" onClick={cerrar} aria-label="Quitar este reto del inicio">×</button></div>
    : <button className="reto-valorar" data-muchos={meta > 5 || undefined} onClick={cuentaId ? onValorar : onEntrar}>{cuerpo}</button>;
}
