import { useEffect, useRef, useState } from 'react';
import { abrirModal } from '../lib/modal';
import type { Cafe, TagId } from '../data/tipos';
import { TAGS } from '../data/etiquetas';
import { DIMENSIONES, backend, comprimir, type Dimension, type Foto, type Valoracion } from '../lib/opiniones';
import { Cata } from './Cata';
import { Estrellas } from './Estrellas';

interface Props {
  cafe: Cafe;
  ciudad: string;
  /** Abre directamente en la pestaña de fotos */
  enFotos?: boolean;
  /** Abre directamente en la cata */
  enCata?: boolean;
  onCerrar: () => void;
  onGuardado: () => void;
}

const aTexto = (precio: number) => precio.toFixed(2).replace('.', ',');

/** Valorar una cafetería (varias notas + precio) y ver/subir fotos. */
export function ValorarDialogo({ cafe, ciudad, enFotos, enCata, onCerrar, onGuardado }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [pestaña, setPestaña] = useState<'notas' | 'cata' | 'fotos'>(enFotos ? 'fotos' : enCata ? 'cata' : 'notas');
  const [v, setV] = useState<Partial<Valoracion>>({});
  const [masAbierto, setMasAbierto] = useState(false);
  const [precio, setPrecio] = useState('');
  const [tags, setTags] = useState<Set<TagId>>(new Set());
  const [fotos, setFotos] = useState<Foto[] | null>(null);
  const [estado, setEstado] = useState<{ tipo: 'nada' | 'enviando' | 'ok' | 'error'; msg?: string }>({ tipo: 'nada' });
  const [ampliada, setAmpliada] = useState<Foto | null>(null);
  const [denunciadas, setDenunciadas] = useState<Set<string>>(new Set());

  /** ¿Sabemos ya lo que habías puesto antes? Sin saberlo no se guarda encima */
  const leida = useRef(false);

  useEffect(() => abrirModal(dialogo.current), []);
  useEffect(() => {
    let vivo = true;
    backend.mia(cafe.id).then(m => {
      if (!vivo) return;
      leida.current = !m.sinCuenta;
      /* Lo que hayas tocado mientras cargaba manda sobre lo de antes */
      setTags(s => new Set([...m.tags, ...s]));
      setV(prev => ({ ...m.v, ...prev }));
      if (m.v?.precio) { const antes = aTexto(m.v.precio); setPrecio(p => p || antes); }
    }).catch(() => { /* se vuelve a intentar al guardar */ });
    backend.fotos(cafe.id).then(setFotos).catch(() => setFotos([]));
    return () => { vivo = false; };
  }, [cafe.id]);

  const dims = DIMENSIONES.filter(d => !d.soloSi || cafe.tags.includes(d.soloSi) || tags.has(d.soloSi));
  /* Lo que ya sabíamos por los datos de partida (no hace falta marcarlo) */
  const fijas = new Set(cafe.tags.filter(x => !cafe.tagsGente?.includes(x)));
  const toggleTag = (x: TagId) => setTags(s => { const n = new Set(s); if (n.has(x)) n.delete(x); else n.add(x); return n; });
  const precioNum = precio.trim() ? Number(precio.replace(',', '.')) : null;
  const precioMal = precioNum !== null && (Number.isNaN(precioNum) || precioNum < 0.5 || precioNum > 9.99);

  /* Si ya había contado más cosas, que las vea al corregir */
  const yaConto = tags.size > 0 || DIMENSIONES.some(d => d.opcional && v[d.id]);
  useEffect(() => { if (yaConto) setMasAbierto(true); }, [yaConto]);

  const estrellas = (ds: typeof DIMENSIONES) => ds.map(d => (
    <div key={d.id} className="dim">
      <span className="etiqueta" id={`dim-${d.id}-et`}>{d.pregunta}{d.opcional ? '' : ' *'}</span>
      <Estrellas id={`dim-${d.id}`} etiqueta={d.label} opcional={d.opcional} valor={v[d.id as Dimension]}
        onCambio={n => setV(prev => ({ ...prev, [d.id]: n }))} />
    </div>
  ));

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!v.general) { setEstado({ tipo: 'error', msg: 'Pon al menos la nota general.' }); return; }
    if (precioMal) { setEstado({ tipo: 'error', msg: 'El precio tiene que estar entre 0,50 € y 9,99 €.' }); return; }
    setEstado({ tipo: 'enviando' });
    try {
      const antes = leida.current ? null : await backend.mia(cafe.id), x = { ...antes?.v, ...v };
      const val: Valoracion = { general: v.general, cafe: x.cafe ?? null, trabajar: x.trabajar ?? null, trato: x.trato ?? null,
        insta: x.insta ?? null, roll: x.roll ?? null, matcha: x.matcha ?? null, precio: precioNum ?? antes?.v?.precio ?? null };
      const todas = [...new Set([...(antes?.tags ?? []), ...tags])];
      await backend.guardar(cafe.id, ciudad, val, todas);
      leida.current = true; setV(val); setTags(new Set(todas)); if (val.precio) setPrecio(aTexto(val.precio));
      setEstado({ tipo: 'ok', msg: 'Valoración guardada. ¡Gracias!' });
      onGuardado();
    } catch (err) {
      setEstado({ tipo: 'error', msg: (err as Error).message });
    }
  };

  const subir = async (archivo: File | undefined) => {
    if (!archivo) return;
    if (!archivo.type.startsWith('image/')) { setEstado({ tipo: 'error', msg: 'Eso no es una foto.' }); return; }
    setEstado({ tipo: 'enviando', msg: 'Subiendo foto…' });
    try {
      await backend.subirFoto(cafe.id, ciudad, await comprimir(archivo));
      setFotos(await backend.fotos(cafe.id));
      setEstado({ tipo: 'ok', msg: 'Foto subida.' });
      onGuardado();
    } catch (err) {
      setEstado({ tipo: 'error', msg: (err as Error).message });
    }
  };

  const votar = async (f: Foto) => {
    try {
      await backend.votarFoto(f.id, !f.votada);
      setFotos(await backend.fotos(cafe.id));
      onGuardado(); // la portada de la lista puede cambiar
    } catch (err) { setEstado({ tipo: 'error', msg: (err as Error).message }); }
  };

  const denunciar = async (f: Foto) => {
    try { await backend.denunciar(f.id); setDenunciadas(s => new Set(s).add(f.id)); } catch (err) { setEstado({ tipo: 'error', msg: (err as Error).message }); }
  };

  return (
    <dialog ref={dialogo} className="sos-dialogo perfil-dialogo valorar" onClose={onCerrar} onCancel={onCerrar}>
      <button className="cerrar" aria-label="Cerrar" onClick={onCerrar}>×</button>
      <p className="sos-eyebrow">{cafe.zona}</p>
      <p className="sos-titulo">{cafe.nombre}</p>

      <div className="seg pestañas" role="tablist">
        <button role="tab" aria-selected={pestaña === 'notas'} aria-pressed={pestaña === 'notas'} onClick={() => setPestaña('notas')}>Valorar</button>
        <button role="tab" aria-selected={pestaña === 'cata'} aria-pressed={pestaña === 'cata'} onClick={() => setPestaña('cata')}>Cata</button>
        <button role="tab" aria-selected={pestaña === 'fotos'} aria-pressed={pestaña === 'fotos'} onClick={() => setPestaña('fotos')}>
          Fotos{fotos && fotos.length > 0 ? ` (${fotos.length})` : ''}
        </button>
      </div>

      {pestaña === 'cata' ? <Cata cafe={cafe} ciudad={ciudad} onGuardado={onGuardado} /> : pestaña === 'notas' ? (
        <form className="editor" onSubmit={enviar}>
          {/* Con una nota y el precio ya vale: lo demás, quien quiera contarlo */}
          {estrellas(dims.filter(d => !d.opcional))}
          <div className="dim">
            <label className="etiqueta" htmlFor="precio-pagado">¿Cuánto te costó el café con leche?{!cafe.precio && ' Aún no lo sabe nadie'}</label>
            <div className="precio-input">
              <input id="precio-pagado" inputMode="decimal" placeholder="1,80" value={precio}
                aria-invalid={precioMal} onChange={e => setPrecio(e.target.value)} />
              <span>€</span>
            </div>
            {precioMal && <span className="error">Entre 0,50 € y 9,99 €.</span>}
          </div>
          <details className="valorar-mas" open={masAbierto} onToggle={e => setMasAbierto(e.currentTarget.open)}>
            <summary>Cuéntanos más: café, trato, qué tienen…</summary>
            <div className="editor">
              {estrellas(dims.filter(d => d.opcional))}
              <div className="dim">
                <span className="etiqueta">¿Qué tienen? Marca lo que hayas visto</span>
                <div className="chips">
                  {(Object.keys(TAGS) as TagId[]).map(x => (
                    <button key={x} type="button" className="chip" aria-pressed={tags.has(x) || fijas.has(x)}
                      disabled={fijas.has(x)} title={fijas.has(x) ? 'Ya lo sabíamos' : undefined}
                      onClick={() => toggleTag(x)}>{TAGS[x]}</button>
                  ))}
                </div>
              </div>
            </div>
          </details>
          <p className="nota-gris">Las notas son anónimas. Puedes cambiar tu valoración cuando quieras.</p>
          <div className="sos-botones">
            <button className="boton grande" type="submit" disabled={estado.tipo === 'enviando'}>
              {estado.tipo === 'enviando' ? 'Guardando…' : 'Guardar valoración'}
            </button>
          </div>
        </form>
      ) : (
        <div className="editor">
          <label className="boton subir-foto">
            Subir una foto
            <input type="file" accept="image/*" hidden onChange={e => { void subir(e.target.files?.[0]); e.target.value = ''; }} />
          </label>
          <p className="nota-gris">Se publica al momento. Sin caras de otra gente, porfa. Quitamos la ubicación GPS de la foto antes de subirla.</p>
          {fotos === null ? <p className="nota-gris">Cargando fotos…</p>
            : fotos.length === 0 ? <p className="vacio">Aún no hay fotos. Estrena tú la galería.</p>
              : (
                <>
                  <p className="nota-gris">Dale ❤️ a la mejor: la foto más votada es la que sale en la lista.</p>
                  <div className="galeria">
                    {fotos.map((f, i) => (
                      <div key={f.id} className={`miniatura${i === 0 && f.votos > 0 ? ' top' : ''}`}>
                        <button className="ver" onClick={() => setAmpliada(f)} aria-label="Ver foto en grande">
                          <img src={f.mini} alt={`Foto de ${cafe.nombre}`} loading="lazy" />
                        </button>
                        <button className="voto" aria-pressed={f.votada} onClick={() => void votar(f)}
                          aria-label={f.votada ? 'Quitar mi voto a esta foto' : 'Votar esta foto como la mejor'}>
                          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
                          {f.votos}
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
          {ampliada && (
            <figure className="foto-grande">
              <img src={ampliada.url} alt={`Foto de ${cafe.nombre}`} />
              <figcaption>
                <button className="enlace" onClick={() => setAmpliada(null)}>Cerrar foto</button>
                {!ampliada.mia && backend.remoto && (
                  denunciadas.has(ampliada.id)
                    ? <span className="nota-gris">Denunciada. Gracias por avisar.</span>
                    : <button className="enlace rojo" onClick={() => denunciar(ampliada)}>Denunciar foto</button>
                )}
              </figcaption>
            </figure>
          )}
        </div>
      )}

      {pestaña !== 'cata' && estado.msg && estado.tipo !== 'nada' && (
        <p className={estado.tipo === 'error' ? 'error' : 'ok'} role="status">{estado.msg}</p>
      )}
      {!backend.remoto && <p className="nota-gris aviso-local">Modo de pruebas: de momento tus notas y fotos solo se guardan en este móvil.</p>}
    </dialog>
  );
}
