import { useState } from 'react';
import { CIUDADES } from '../data/ciudades';
import { backend } from '../lib/opiniones';
import type { QueAviso } from '../lib/avisar';

const QUE: Record<QueAviso, string> = { cerrado: 'Ha cerrado para siempre', horario: 'El horario no es ese', otro: 'Otra cosa ha cambiado' };

/** «¿Ha cerrado o ha cambiado algo?»: tres opciones cerradas. No cambia nada solo: sale en la revisión del mes (scripts/revision.mjs). */
export function AvisarCambio({ sitio }: { sitio: string }) {
  const [estado, setEstado] = useState<'nada' | 'enviando' | 'hecho'>('nada');
  const [error, setError] = useState('');
  if (estado === 'hecho') return <p className="nota-gris" role="status">Gracias. Lo comprobamos.</p>;
  const avisar = async (que: QueAviso) => {
    setEstado('enviando'); setError('');
    /* Los id de cafetería no se repiten entre ciudades */
    const ciudad = Object.values(CIUDADES).find(c => c.cafes.some(x => x.id === sitio))?.id ?? '';
    try { await backend.avisarSitio(ciudad, sitio, que); setEstado('hecho'); }
    catch (e) { setError((e as Error).message); setEstado('nada'); }
  };
  return (
    <details className="horario"><summary>¿Ha cerrado o ha cambiado algo?</summary>
      <div className="chips">
        {(Object.keys(QUE) as QueAviso[]).map(q => <button key={q} type="button" className="chip" disabled={estado === 'enviando'} onClick={() => void avisar(q)}>{QUE[q]}</button>)}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </details>
  );
}
