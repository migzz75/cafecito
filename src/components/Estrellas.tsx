const ESTRELLA = 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z';

/** Fila de 5 estrellas para puntuar. Pulsar la misma nota otra vez la quita (si es opcional). */
export function Estrellas({ id, valor, onCambio, opcional, etiqueta }:
  { id: string; valor: number | null | undefined; onCambio: (v: number | null) => void; opcional: boolean; etiqueta: string }) {
  return (
    <div className="estrellas" role="radiogroup" aria-labelledby={`${id}-et`}>
      {[1, 2, 3, 4, 5].map(n => (
        <button key={n} type="button" role="radio" aria-checked={valor === n}
          aria-label={`${etiqueta}: ${n} de 5`} className={valor && n <= valor ? 'llena' : ''}
          onClick={() => onCambio(opcional && valor === n ? null : n)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ESTRELLA} /></svg>
        </button>
      ))}
    </div>
  );
}

/** Nota media en pequeño: ★ 4,3 */
export function Nota({ valor, votos }: { valor: number; votos?: number }) {
  return (
    <span className="nota-media">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ESTRELLA} /></svg>
      {valor.toFixed(1).replace('.', ',')}
      {votos !== undefined && <small>({votos})</small>}
    </span>
  );
}
