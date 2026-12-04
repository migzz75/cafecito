import type { Cafe, LatLng, TagId } from '../data/tipos';
import { DESTACADAS, TAGS } from '../data/etiquetas';
import { DIMENSIONES } from '../lib/opiniones';
import { Icono } from './Icono';
import { Nota } from './Estrellas';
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
  onValorar: (enFotos: boolean) => void;
  onBorrar?: () => void;
  onDenunciar?: () => void;
}

export function Ficha({ cafe: c, ciudad, yo, tagsActivos, fav, onFav, sel, onVerMapa, onValorar, onBorrar, onDenunciar }: Props) {
  const m = andando(yo, c);
  const donde = [c.zona, c.direccion].filter(Boolean).join(' · ');
  const estrellas = c.tags.filter(t => DESTACADAS[t]);
  const resto = c.tags.filter(t => !DESTACADAS[t]);
  const op = c.opinion;
  const general = op?.notas.general;
  const otras = DIMENSIONES.filter(d => d.id !== 'general' && op?.notas[d.id] !== undefined);
  const fuente = c.precioGente
    ? `Café con leche, según ${c.precioGente} ${c.precioGente === 1 ? 'persona' : 'personas'}`
    : c.fuente === 'gente' ? (c.precio ? 'Café con leche, según quien lo añadió' : 'Añadido por la gente · precio por confirmar')
    : c.fuente === 'lista' ? 'Precio del listado inicial (sin especificar qué café)' : 'Visto en reseñas · precio por confirmar';

  return (
    <article className={`ficha${sel ? ' sel' : ''}`} id={`c-${c.id}`}>
      {op?.portada && (
        <button className="portada" onClick={() => onValorar(true)} aria-label={`Ver fotos de ${c.nombre}`}>
          <img src={op.portada} alt="" loading="lazy" />
        </button>
      )}
      <div className="ficha-cab">
        <div>
          <h3>{c.nombre}</h3>
          {c.locales && <span className="exito-local">Éxito local · {c.locales} locales en {ciudad}</span>}
          {c.gente && <span className="de-gente">{c.gente.mio ? 'Lo añadiste tú' : 'Añadido por la gente'}</span>}
          <div className="donde">{donde}</div>
          {yo && <div className="dist">{m === null ? 'Sin pin, no sabemos a cuánto está' : `A ~${distanciaTxt(m)}`}</div>}
        </div>
        <span className={`precio${c.precio ? '' : ' nose'}`}>{c.precioGente ? '~' : ''}{precioTxt(c.precio)}</span>
      </div>

      <div className="valoracion">
        {general !== undefined
          ? <><Nota valor={general} votos={op!.votos} />
            {otras.map(d => <span key={d.id} className="sub-nota">{d.label} {op!.notas[d.id]!.toFixed(1).replace('.', ',')}</span>)}</>
          : <span className="nota-gris">Sin valorar en Cafecito</span>}
        {c.google && <span className="nota-google" title="Nota en Google Maps">Google {c.google[0].toFixed(1).replace('.', ',')} <small>({c.google[1].toLocaleString('es-ES')})</small></span>}
        <button className="enlace verde" onClick={() => onValorar(false)}>Valorar</button>
        <button className="enlace" onClick={() => onValorar(true)}>Fotos</button>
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
        <span className="fuente">{fuente}</span>
        <span className="acciones">
          {c.gente && (c.gente.mio
            ? onBorrar && <button className="enlace rojo" onClick={onBorrar}>Borrar</button>
            : onDenunciar && <button className="enlace rojo" onClick={onDenunciar}>Denunciar</button>)}
          {onVerMapa && c.ll && <button className="enlace" onClick={onVerMapa}>Ver en mapa</button>}
          {c.instagram && <a className="enlace insta" href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener" aria-label={`Instagram de ${c.nombre}: @${c.instagram}`}>Instagram ↗</a>}
          <a className="enlace verde" href={comoLlegarUrl(c, ciudad)} target="_blank" rel="noopener">Cómo llegar ↗</a>
          <button className="fav" aria-pressed={fav} aria-label={fav ? 'Quitar de favs' : 'Guardar en favs'} onClick={onFav}>
            <svg viewBox="0 0 24 24" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
          </button>
        </span>
      </div>
    </article>
  );
}
