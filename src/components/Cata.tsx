import { useEffect, useState } from 'react';
import { claves, METODOS, ORIGENES, SABORES, type Metodo, type MiCata, type Origen, type Sabor } from '../data/catas';
import { BuscaTostador, type EligeTostador } from './BuscaTostador';
import type { Cafe } from '../data/tipos';
import { puntosCambiados } from '../hooks/usePuntos';
import { backend } from '../lib/opiniones';

/** Pestaña «Cata»: para los muy cafeteros. Todo a toques y todo opcional; con marcar una cosa basta */
export function Cata({ cafe, ciudad, onGuardado }: { cafe: Cafe; ciudad: string; onGuardado: () => void }) {
  const [origen, setOrigen] = useState<Origen | null>(null);
  const [metodo, setMetodo] = useState<Metodo | null>(null);
  const [sabores, setSabores] = useState<Set<Sabor>>(new Set());
  const [tostador, setTostador] = useState<EligeTostador>(null);
  const [estado, setEstado] = useState<{ mal: boolean; msg: string } | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [deHoy, setDeHoy] = useState<MiCata[]>([]);
  /* Las de hoy aquí. Se pueden apuntar varios cafés; repetir el mismo origen corrige el que había */
  useEffect(() => {
    let vivo = true;
    const hoy = new Date().toLocaleDateString('sv-SE');
    void backend.misCatas().then(cs => {
      if (vivo) setDeHoy(cs.filter(x => x.ciudad === ciudad && x.cafe === cafe.id && x.dia === hoy));
    });
    return () => { vivo = false; };
  }, [cafe.id, ciudad, estado]);
  const cambiar = (c: MiCata) => { setOrigen(c.origen); setMetodo(c.metodo); setSabores(new Set(c.sabores)); setTostador(c.tostador ? { id: c.tostador } : null); };

  const nada = !origen && !metodo && sabores.size === 0 && !tostador;
  const guardar = async () => {
    setEnviando(true); setEstado(null);
    try {
      const r = await backend.apuntarCata(ciudad, cafe.id, { origen, metodo, sabores: [...sabores] }, tostador);
      setEstado({ mal: false, msg: (!r.nueva ? 'Cata corregida.' : r.primera ? 'Cata apuntada: +25 puntos. Nadie había dicho este mes que tienen ese café.' : 'Cata apuntada: +15 puntos.') + (r.propuesto ? ' Gracias por el tostador: lo revisamos y lo añadimos.' : '') });
      setOrigen(null); setMetodo(null); setSabores(new Set()); setTostador(null);
      puntosCambiados(); onGuardado();
    } catch (e) { setEstado({ mal: true, msg: (e as Error).message }); }
    setEnviando(false);
  };

  return (
    <div className="editor">
      <p className="nota-gris">Para muy cafeteros. Marca lo que sepas; si dudas del origen, pregunta en la barra. Si pruebas varios, apunta uno detrás de otro.</p>
      {deHoy.length > 0 && <div className="dim"><span className="etiqueta">Hoy aquí has apuntado (toca para corregir)</span>
        <div className="chips">{deHoy.map(c => <button key={c.id} type="button" className="chip" onClick={() => cambiar(c)}>{c.origen ? ORIGENES[c.origen] : c.metodo ? METODOS[c.metodo] : 'Sin origen'}</button>)}</div></div>}
      <div className="dim" role="group" aria-label="Origen">
        <span className="etiqueta">¿De dónde era el café?</span>
        <div className="chips">{claves(ORIGENES).map(o => <button key={o} type="button" className="chip" aria-pressed={origen === o} onClick={() => setOrigen(origen === o ? null : o)}>{ORIGENES[o]}</button>)}</div>
      </div>
      <BuscaTostador valor={tostador} onCambio={setTostador} vistos={cafe.molino?.tostadores.map(t => t.id) ?? []} local={cafe.tostador} />
      <div className="dim" role="group" aria-label="Preparación">
        <span className="etiqueta">¿Cómo lo tomaste?</span>
        <div className="chips">{claves(METODOS).map(m => <button key={m} type="button" className="chip" aria-pressed={metodo === m} onClick={() => setMetodo(metodo === m ? null : m)}>{METODOS[m]}</button>)}</div>
      </div>
      <div className="dim" role="group" aria-label="Sabores">
        <span className="etiqueta">¿A qué te supo?</span>
        <div className="chips">{claves(SABORES).map(s => <button key={s} type="button" className="chip" aria-pressed={sabores.has(s)}
          onClick={() => setSabores(v => { const n = new Set(v); if (!n.delete(s)) n.add(s); return n; })}>{SABORES[s]}</button>)}</div>
      </div>
      <div className="sos-botones"><button type="button" className="boton grande" disabled={nada || enviando} onClick={() => void guardar()}>{enviando ? 'Guardando…' : 'Guardar cata'}</button></div>
      {estado && <p className={estado.mal ? 'error' : 'ok'} role="status">{estado.msg}</p>}
    </div>
  );
}
