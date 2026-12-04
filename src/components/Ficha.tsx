import type { Cafe, LatLng, TagId } from '../data/tipos';
import { DESTACADAS, TAGS } from '../data/etiquetas';
import { Icono } from './Icono';
import { andando, comoLlegarUrl, distanciaTxt, precioTxt } from '../lib/geo';

interface Props {
  cafe: Cafe;
  ciudad: string;
  yo: LatLng | null;
  tagsActivos: Set<TagId>;
  fav: boolean;
  onFav: () => void;
  sel?: boolean;
  onVerMapa?: () => void;
}

export function Ficha({ cafe: c, ciudad, yo, tagsActivos, fav, onFav, sel, onVerMapa }: Props) {
  const m = andando(yo, c);
  const donde = [c.zona, c.direccion].filter(Boolean).join(' · ');
  const estrellas = c.tags.filter(t => DESTACADAS[t]);
  const resto = c.tags.filter(t => !DESTACADAS[t]);
  return (
    <article className={`ficha${sel ? ' sel' : ''}`} id={`c-${c.id}`}>
      <div className="ficha-cab">
        <div>
          <h3>{c.nombre}</h3>
          <div className="donde">{donde}</div>
          {yo && <div className="dist">{m === null ? 'Sin pin, no sabemos a cuánto está' : `A ~${distanciaTxt(m)}`}</div>}
        </div>
        <span className={`precio${c.precio ? '' : ' nose'}`}>{precioTxt(c.precio)}</span>
      </div>
      {estrellas.length > 0 && (
        <div className="pegatinas">
          {estrellas.map(t => (
            <span key={t} className={`pegatina p-${t}${tagsActivos.has(t) ? ' hit' : ''}`}>
              <Icono id={DESTACADAS[t]!} size={16} /> {TAGS[t]}
            </span>
          ))}
        </div>
      )}
      <p>{c.descripcion}</p>
      {c.nota && <p className="nota">{c.nota}</p>}
      {resto.length > 0 && (
        <div className="tags">
          {resto.map(t => <span key={t} className={tagsActivos.has(t) ? 'hit' : ''}>{TAGS[t]}</span>)}
        </div>
      )}
      <div className="ficha-pie">
        <span className="fuente">{c.fuente === 'lista' ? 'Precio del listado' : 'Visto en reseñas · precio por confirmar'}</span>
        <span className="acciones">
          {onVerMapa && c.ll && <button className="enlace" onClick={onVerMapa}>Ver en mapa</button>}
          <a className="enlace verde" href={comoLlegarUrl(c, ciudad)} target="_blank" rel="noopener">Cómo llegar ↗</a>
          <button className="fav" aria-pressed={fav} aria-label={fav ? 'Quitar de favs' : 'Guardar en favs'} onClick={onFav}>
            <svg viewBox="0 0 24 24" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
          </button>
        </span>
      </div>
    </article>
  );
}
