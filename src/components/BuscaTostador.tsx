import { useEffect, useState } from 'react';
import { backend, type Tostador } from '../lib/opiniones';

/** Lo elegido: uno de la lista o un nombre propuesto, que no se enseña a nadie hasta revisarlo */
export type EligeTostador = { id: string } | { propuesta: string } | null;

const PROPIO = 'propio';
const llano = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ø/g, 'o').replace(/[^a-z0-9]/g, '');

/** Sin las palabras de relleno, como clave_tostador() en supabase/tostadores.sql: «nomad» y «Nomad Coffee» son el mismo */
const clave = (t: string) => llano(t.split(/\s+/).filter(p => !/^(coffee|roasters?|roastery|roasting|specialty|cafes?|tostador(es)?|company|co|de|especialidad)$/.test(llano(p))).join(''));

/** Un buscador y no una lista: son más de cien. `vistos`: los que ya han apuntado en esta cafetería. `local`: el que dice su web */
export function BuscaTostador({ valor, onCambio, vistos, local }: { valor: EligeTostador; onCambio: (v: EligeTostador) => void; vistos: string[]; local?: string }) {
  const [lista, setLista] = useState<Tostador[]>([]);
  const [texto, setTexto] = useState('');
  useEffect(() => { let vivo = true; void backend.tostadores().then(t => { if (vivo) setLista(t); }); return () => { vivo = false; }; }, []);
  if (lista.length === 0) return null;

  const elegir = (v: EligeTostador) => { onCambio(v); setTexto(''); };
  const q = llano(texto), limpio = texto.trim().replace(/\s+/g, ' ');
  const hallados = q.length < 2 ? [] : lista.filter(t => t.id !== PROPIO && llano(t.nombre).includes(q))
    .sort((a, b) => Number(llano(b.nombre).startsWith(q)) - Number(llano(a.nombre).startsWith(q)) || a.nombre.localeCompare(b.nombre)).slice(0, 6);
  const nombre = valor && ('id' in valor ? lista.find(t => t.id === valor.id)?.nombre ?? valor.id : valor.propuesta);
  const rapidos = lista.filter(t => t.id === PROPIO || vistos.includes(t.id) || (local && clave(t.nombre) === clave(local)));

  return (
    <div className="dim" role="group" aria-label="Tostador">
      <span className="etiqueta">¿De qué tostador era?</span>
      {valor ? (
        <>
          <div className="chips"><button type="button" className="chip" aria-pressed="true" aria-label={`Quitar ${nombre}`} onClick={() => onCambio(null)}>{nombre} ×</button></div>
          {'propuesta' in valor && <p className="nota-gris">Lo revisamos antes de añadirlo. Hasta entonces solo lo ves tú.</p>}
        </>
      ) : (
        <>
          <input type="search" className="busca-tostador" maxLength={50} aria-label="Buscar tostador" placeholder="La marca de la bolsa o la pizarra" autoComplete="off" value={texto}
            onChange={e => setTexto(e.target.value)} />
          <div className="chips">
            {(q.length < 2 ? rapidos : hallados).map(t => <button key={t.id} type="button" className="chip" onClick={() => elegir({ id: t.id })}>{t.nombre}{t.lugar && <small> · {t.lugar}</small>}</button>)}
            {clave(texto).length >= 2 && !lista.some(t => clave(t.nombre) === clave(texto)) && <button type="button" className="chip" onClick={() => elegir({ propuesta: limpio })}>No está: proponer «{limpio}»</button>}
          </div>
        </>
      )}
    </div>
  );
}
