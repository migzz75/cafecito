import { useState } from 'react';
import { ORIGENES, PAISES, type Origen } from '../data/catas';
import { FORMAS, TIERRA, VISTAS } from '../data/mapamundi';

/** Tueste del país según cuántos cafés suyos has probado: 0 sin tostar, 5 bien oscuro */
export const tueste = (n: number) => n >= 10 ? 5 : n >= 6 ? 4 : n >= 3 ? 3 : n;

export default function MapaCafe({ cuantos }: { cuantos: ReadonlyMap<Origen, number> }) {
  const [vista, setVista] = useState<keyof typeof VISTAS>('Mundo');
  const probados = PAISES.filter(p => cuantos.get(p));
  return (
    <div className="mapa-cafe">
      <svg viewBox={VISTAS[vista]} role="img" aria-label={probados.length ? `Has probado café de ${probados.map(p => `${ORIGENES[p]} (${cuantos.get(p)})`).join(', ')}` : 'Aún no has probado ningún país'}>
        <path className="tierra" d={TIERRA} />
        {PAISES.map(p => <path key={p} data-tueste={tueste(cuantos.get(p) ?? 0)} d={FORMAS[p]}><title>{ORIGENES[p]}: {cuantos.get(p) ?? 0}</title></path>)}
      </svg>
      <div className="chips" role="group" aria-label="Acercar el mapa">
        {(Object.keys(VISTAS) as (keyof typeof VISTAS)[]).map(v => <button key={v} type="button" className="chip" aria-pressed={vista === v} onClick={() => setVista(v)}>{v}</button>)}
      </div>
    </div>
  );
}
