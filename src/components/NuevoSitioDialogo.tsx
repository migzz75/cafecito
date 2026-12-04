import { useEffect, useRef, useState } from 'react';
import type { Cafe, Ciudad, LatLng, TagId } from '../data/tipos';
import { TAGS } from '../data/etiquetas';
import { backend } from '../lib/opiniones';
import { metros } from '../lib/geo';

interface Props {
  ciudad: Ciudad;
  cafes: Cafe[];
  /** Ubicación elegida (GPS o marcada en el mapa) */
  ll: LatLng | null;
  /** Mientras eliges el punto en el mapa, el diálogo se esconde sin perder lo escrito */
  oculto: boolean;
  onMarcarMapa: () => void;
  onUsarGps: () => void;
  buscandoGps: boolean;
  onCerrar: () => void;
  onGuardado: () => void;
}

export function NuevoSitioDialogo({ ciudad, cafes, ll, oculto, onMarcarMapa, onUsarGps, buscandoGps, onCerrar, onGuardado }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [nombre, setNombre] = useState('');
  const [direccion, setDireccion] = useState('');
  const [zona, setZona] = useState('');
  const [tags, setTags] = useState<Set<TagId>>(new Set());
  const [precio, setPrecio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [insta, setInsta] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [hecho, setHecho] = useState(false);

  useEffect(() => {
    const d = dialogo.current; if (!d) return;
    if (oculto && d.open) d.close();
    if (!oculto && !d.open) d.showModal();
  }, [oculto]);

  const zonas = [...new Set(ciudad.cafes.map(c => c.zona))].filter(z => z !== ciudad.nombre).sort((a, b) => a.localeCompare(b, 'es'));
  const precioNum = precio.trim() ? Number(precio.replace(',', '.')) : null;
  const precioMal = precioNum !== null && (Number.isNaN(precioNum) || precioNum < 0.5 || precioNum > 9.99);
  /* Acepta @usuario, usuario o el enlace completo */
  const instaLimpio = insta.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '');
  const instaMal = instaLimpio !== '' && !/^[A-Za-z0-9._]{1,30}$/.test(instaLimpio);
  const cerca = ll ? cafes.filter(c => c.ll && metros(ll, c.ll) < 40) : [];
  const toggle = (t: TagId) => setTags(s => { const n = new Set(s); if (n.has(t)) n.delete(t); else n.add(t); return n; });

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (nombre.trim().length < 2) { setError('Ponle nombre al sitio.'); return; }
    if (!ll) { setError('Falta decir dónde está: usa «Estoy aquí» o márcalo en el mapa.'); return; }
    if (precioMal) { setError('El precio tiene que estar entre 0,50 € y 9,99 €.'); return; }
    if (instaMal) { setError('El Instagram no parece válido: pon solo el usuario, por ejemplo cafe.pepa'); return; }
    setError(''); setEnviando(true);
    try {
      await backend.proponerSitio(ciudad.id, {
        nombre: nombre.trim().slice(0, 60), direccion: direccion.trim().slice(0, 80), zona: zona.trim().slice(0, 40),
        ll, precio: precioNum, tags: [...tags], descripcion: descripcion.trim().slice(0, 280), instagram: instaLimpio,
      });
      setHecho(true);
      onGuardado();
    } catch (err) {
      setError((err as Error).message);
    } finally { setEnviando(false); }
  };

  return (
    <dialog ref={dialogo} className="sos-dialogo perfil-dialogo valorar" onCancel={e => { e.preventDefault(); onCerrar(); }}>
      <button className="cerrar" aria-label="Cerrar" onClick={onCerrar}>×</button>
      {hecho ? (
        <>
          <p className="sos-titulo">¡Añadido!</p>
          <p>{nombre} ya sale en el mapa para todo el mundo. Gracias por sumar.</p>
          <div className="sos-botones"><button className="boton grande" onClick={onCerrar}>Ver el mapa</button></div>
        </>
      ) : (
        <form className="editor" onSubmit={enviar}>
          <p className="sos-titulo">Añadir un sitio</p>
          <div className="dim">
            <label className="etiqueta" htmlFor="ns-nombre">Nombre *</label>
            <input id="ns-nombre" className="campo" value={nombre} maxLength={60} placeholder="Café Pepa" onChange={e => setNombre(e.target.value)} />
          </div>
          <div className="dim">
            <span className="etiqueta">¿Dónde está? *</span>
            <div className="fila">
              <button type="button" className="boton" onClick={onUsarGps} disabled={buscandoGps}>{buscandoGps ? 'Buscándote…' : 'Estoy aquí'}</button>
              <button type="button" className="boton fantasma" onClick={onMarcarMapa}>Marcar en el mapa</button>
            </div>
            <span className={ll ? 'ok' : 'nota-gris'}>{ll ? 'Ubicación puesta ✓' : 'Aún sin ubicación'}</span>
            {cerca.length > 0 && <span className="error">Ojo: ahí mismo ya está «{cerca[0].nombre}». Si es el mismo sitio, valóralo en vez de añadirlo.</span>}
          </div>
          <div className="fila">
            <div className="dim" style={{ flex: '1 1 160px' }}>
              <label className="etiqueta" htmlFor="ns-dir">Calle</label>
              <input id="ns-dir" className="campo" value={direccion} maxLength={80} placeholder="C. Estafeta, 20" onChange={e => setDireccion(e.target.value)} />
            </div>
            <div className="dim" style={{ flex: '1 1 140px' }}>
              <label className="etiqueta" htmlFor="ns-zona">Barrio</label>
              <input id="ns-zona" className="campo" list="ns-zonas" value={zona} maxLength={40} placeholder="Casco Antiguo" onChange={e => setZona(e.target.value)} />
              <datalist id="ns-zonas">{zonas.map(z => <option key={z} value={z} />)}</datalist>
            </div>
          </div>
          <div className="dim">
            <span className="etiqueta">¿Qué tiene?</span>
            <div className="chips">
              {(Object.keys(TAGS) as TagId[]).map(t => (
                <button key={t} type="button" className="chip" aria-pressed={tags.has(t)} onClick={() => toggle(t)}>{TAGS[t]}</button>
              ))}
            </div>
          </div>
          <div className="dim">
            <label className="etiqueta" htmlFor="ns-precio">Café con leche</label>
            <div className="precio-input">
              <input id="ns-precio" inputMode="decimal" placeholder="1,80" value={precio} aria-invalid={precioMal} onChange={e => setPrecio(e.target.value)} />
              <span>€</span>
            </div>
          </div>
          <div className="dim">
            <label className="etiqueta" htmlFor="ns-insta">Instagram (si tiene)</label>
            <input id="ns-insta" className="campo" value={insta} maxLength={80} placeholder="@cafe.pepa" aria-invalid={instaMal} onChange={e => setInsta(e.target.value)} />
          </div>
          <div className="dim">
            <label className="etiqueta" htmlFor="ns-desc">Cuéntalo en una frase</label>
            <textarea id="ns-desc" className="campo" rows={2} maxLength={280} value={descripcion}
              placeholder="Mini, con plantas por todas partes y matcha latte de 10." onChange={e => setDescripcion(e.target.value)} />
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <p className="nota-gris">Se publica al momento y de forma anónima. Si alguien ve algo raro, puede denunciarlo.</p>
          <div className="sos-botones">
            <button className="boton grande" type="submit" disabled={enviando}>{enviando ? 'Añadiendo…' : 'Añadir sitio'}</button>
          </div>
        </form>
      )}
    </dialog>
  );
}
