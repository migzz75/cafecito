import { lazy, Suspense, useEffect, useState } from 'react';
import { CIUDADES } from '../data/ciudades';
import { METODOS, ORIGENES, PAISES, SABORES, type MiCata, type Origen } from '../data/catas';
import { puntosCambiados } from '../hooks/usePuntos';
import { backend, type Tostador } from '../lib/opiniones';

/* Las siluetas pesan: se cargan solo al abrir el perfil */
const MapaCafe = lazy(() => import('./MapaCafe'));

const fecha = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });

/** Un sello por cada país probado y el cuaderno de catas. Sale siempre: vacío, invita a estrenarlo */
export function Pasaporte() {
  const [catas, setCatas] = useState<MiCata[]>([]);
  const [aviso, setAviso] = useState('');
  const [tostadores, setTostadores] = useState<Tostador[]>([]);
  useEffect(() => { let vivo = true; void backend.tostadores().then(t => { if (vivo) setTostadores(t); }); return () => { vivo = false; }; }, []);
  useEffect(() => { let vivo = true; void backend.misCatas().then(c => { if (vivo) setCatas(c); }); return () => { vivo = false; }; }, []);
  const cuantos = new Map<Origen, number>();
  for (const c of catas) if (c.origen) cuantos.set(c.origen, (cuantos.get(c.origen) ?? 0) + 1);
  const n = PAISES.filter(p => cuantos.has(p)).length;
  const borrar = async (c: MiCata) => {
    if (!window.confirm('¿Borrar esta cata? Perderás sus puntos.')) return;
    try { await backend.borrarCata(c.id); setCatas(v => v.filter(x => x.id !== c.id)); puntosCambiados(); setAviso('Cata borrada.'); }
    catch (e) { setAviso((e as Error).message); }
  };
  return (
    <>
      <h3>Pasaporte cafetero</h3>
      <p className="nota-gris">{n ? `${n} de ${PAISES.length} orígenes probados. Cuantos más cafés de un origen, más tostado sale.` : 'Cada origen se tuesta en el mapa cuando pruebas su café. Para empezar, abre una cafetería, toca «Valorar» y elige «Cata».'}</p>
      <Suspense fallback={<div className="mapa-cafe-hueco" />}><MapaCafe cuantos={cuantos} /></Suspense>
      <ul className="sellos">{PAISES.map(p => <li key={p} data-probado={cuantos.has(p) || undefined}>{ORIGENES[p]}{cuantos.has(p) && ` · ${cuantos.get(p)}`}</li>)}</ul>
      {catas.length > 0 && <details className="cuaderno"><summary>Cuaderno de catas ({catas.length})</summary>
        <ul>{catas.map(c => (
          <li key={c.id}>
            <b>{c.origen ? ORIGENES[c.origen] : c.metodo ? METODOS[c.metodo] : 'Cata'}</b>
            <small>{CIUDADES[c.ciudad]?.cafes.find(x => x.id === c.cafe)?.nombre ?? 'Sitio añadido por la gente'} · {fecha(c.dia)}</small>
            <small>{[c.origen && c.metodo && METODOS[c.metodo], tostadores.find(t => t.id === c.tostador)?.nombre, ...c.sabores.map(s => SABORES[s].toLowerCase())].filter(Boolean).join(', ')}</small>
            <button className="enlace" onClick={() => void borrar(c)}>Borrar</button>
          </li>))}</ul>
      </details>}
      {aviso && <p className="nota-gris" role="status">{aviso}</p>}
    </>
  );
}
