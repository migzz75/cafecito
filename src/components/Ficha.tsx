import { useEffect, useRef } from 'react';
import type { Cafe, LatLng, TagId } from '../data/tipos';
import { DESTACADAS, TAGS } from '../data/etiquetas';
import { DIMENSIONES } from '../lib/opiniones';
import { tostadorTxt } from '../data/tostadores-locales';
import { EnElMolino } from './EnElMolino';
import { Icono } from './Icono';
import { Nota } from './Estrellas';
import { andando, comoLlegarUrl, distanciaTxt, precioTxt } from '../lib/geo';
import { DIAS, diaTxt, esFestivo, estadoAhora } from '../lib/horario';
import { Recordar } from './AvisosOfertas';
import { hastaTxt, promoActiva } from '../lib/promos';
import { contar } from '../lib/metricas';
import { AVISAR } from '../lib/avisar';
import { AvisarCambio } from './AvisarCambio';

interface Props {
  cafe: Cafe;
  ciudad: string;
  yo: LatLng | null;
  tagsActivos: Set<TagId>;
  fav: boolean;
  onFav: () => void;
  sel?: boolean;
  onVerMapa?: () => void;
  resumen?: boolean;
  onVerFicha?: () => void;
  onValorar: (enFotos: boolean) => void;
  /** Abre la cata; solo se ofrece en la ficha al perfil Barista */
  onCata?: () => void;
  barista?: boolean;
  /** «Estoy aquí»: se comprueba con la ubicación */
  onVisitar?: () => void;
  visitada?: boolean;
  onBorrar?: () => void;
  onDenunciar?: () => void;
}

const ETIQUETAS_CORTAS: Partial<Record<TagId, string>> = { portatil: 'Portátil', especialidad: 'Especialidad' };

export function Ficha({ cafe: c, ciudad, yo, tagsActivos, fav, onFav, sel, onVerMapa, resumen, onVerFicha, onValorar, onCata, barista, onVisitar, visitada, onBorrar, onDenunciar }: Props) {
  const m = andando(yo, c);
  /* Cuenta una vista cuando media tarjeta lleva un segundo en pantalla */
  const caja = useRef<HTMLElement>(null);
  const dato = useRef({ c, m });
  useEffect(() => { dato.current = { c, m }; });
  useEffect(() => {
    if (!caja.current || !('IntersectionObserver' in window)) return;
    let reloj = 0;
    const ojo = new IntersectionObserver(([e]) => {
      clearTimeout(reloj);
      if (e.isIntersecting) reloj = window.setTimeout(() => { contar('vista', dato.current.c, dato.current.m); ojo.disconnect(); }, 1000);
    }, { threshold: .5 });
    ojo.observe(caja.current);
    return () => { clearTimeout(reloj); ojo.disconnect(); };
  }, [c.id]);
  const estrellas = c.tags.filter(t => DESTACADAS[t]);
  const resto = c.tags.filter(t => !DESTACADAS[t]);
  const tostador = tostadorTxt(c);
  const promo = promoActiva(c);
  const ahora = estadoAhora(c);
  const op = c.opinion;
  const general = op?.notas.general;
  const otras = DIMENSIONES.filter(d => d.id !== 'general' && op?.notas[d.id] !== undefined);
  const fuente = c.precioGente
    ? `Café con leche, según ${c.precioGente} ${c.precioGente === 1 ? 'persona' : 'personas'}`
    : c.fuente === 'gente' ? (c.precio ? 'Café con leche, según quien lo añadió' : 'Añadido por la gente · precio por confirmar')
    : c.fuente === 'lista' ? 'Precio del listado inicial · tipo de café sin confirmar'
    : c.precio && c.precioVisto ? `Café con leche, visto en una opinión o carta en ${c.precioVisto}` : 'Precio por confirmar';

  return (
    <article ref={caja} className={`ficha${sel ? ' sel' : ''}${resumen ? ' ficha-resumen' : ''}`} id={`${onVerFicha ? 'mapa-' : ''}c-${c.id}`}>
      {!resumen && op?.portada && (
        <button className="portada" onClick={() => onValorar(true)} aria-label={`Ver fotos de ${c.nombre}`}>
          <img src={op.portada} alt="" loading="lazy" />
        </button>
      )}
      <div className="ficha-cab">
        <div>
          {c.zona && <p className="ficha-zona"><Icono id="pin" size={16} /> {c.zona}</p>}
          <h3>{c.nombre}</h3>
          {c.direccion && <div className="donde">{c.direccion}</div>}
          {ahora && <div className={ahora.abierto ? 'hora si' : 'hora'}>{ahora.txt}</div>}
          {c.horario && !ahora && esFestivo(new Date()) && <div className="hora">Hoy es festivo o víspera: confirma el horario</div>}
          {c.locales && <span className="exito-local">Éxito local · {c.locales} locales en {ciudad}</span>}
          {c.gente && <span className="de-gente">{c.gente.mio ? 'Lo añadiste tú' : 'Añadido por la gente'}</span>}
          {yo && <div className="dist">{m === null ? 'Sin pin, no sabemos a cuánto está' : `A ~${distanciaTxt(m)}`}</div>}
        </div>
        <span className={`precio${c.precio ? '' : ' nose'}`}>{c.precioGente || c.precioVisto ? '~' : ''}{precioTxt(c.precio)}</span>
      </div>

      {(estrellas.length > 0 || tostador || c.vende || c.filtro) && (
        <div className="pegatinas">
          {tostador && <span className="pegatina p-tostador"><Icono id="tueste" size={16} /> {tostador}</span>}
          {c.filtro && <span className="pegatina p-vende"><Icono id="filtro" size={16} /> {c.filtro}</span>}
          {c.vende && <span className="pegatina p-vende"><Icono id="bolsa" size={16} /> Café para casa</span>}
          {estrellas.map(t => (
            <span key={t} className={`pegatina p-${t}${tagsActivos.has(t) ? ' hit' : ''}`}>
              <Icono id={DESTACADAS[t]!} size={16} /> {ETIQUETAS_CORTAS[t] ?? TAGS[t]}
            </span>
          ))}
        </div>
      )}
      {promo && (
        <div className="ficha-promo">
          <p><span className="promo-etiqueta">Promo</span> <b>{promo.texto}</b> <small>· {hastaTxt(promo)}</small></p>
          {!resumen && <small>{promo.condiciones ?? 'Enseña esta pantalla en barra.'}</small>}
          {!resumen && promo.oferta && <Recordar oferta={promo.oferta} hasta={promo.hasta} />}
        </div>
      )}
      {c.molino && (barista || !resumen) && <EnElMolino m={c.molino} abierto={!!barista} />}
      {resumen && c.descripcion && <p className="ficha-gancho">{c.descripcion}</p>}
      {!resumen && (
        <>
          <p>{c.descripcion}</p>
          {c.nota && <p className="nota">{c.nota}</p>}
          {c.horario && (
            <details className="horario"><summary>Horario</summary>
              <dl>{DIAS.map((d, i) => <div key={d}><dt>{d}</dt><dd>{diaTxt(c.horario![i])}</dd></div>)}</dl>
              <small>En festivos y vacaciones puede cambiar.</small>
            </details>
          )}
          {resto.length > 0 && (
            <div className="tags">
              {resto.map(t => <span key={t} className={tagsActivos.has(t) ? 'hit' : ''}>{TAGS[t]}</span>)}
            </div>
          )}
        </>
      )}
      <div className="ficha-pie">
        {!resumen && (
          <div className="valoracion">
            <div className="ficha-notas">
              {general !== undefined
                ? <><Nota valor={general} votos={op!.votos} />
                  {otras.map(d => <span key={d.id} className="sub-nota">{d.label} {op!.notas[d.id]!.toFixed(1).replace('.', ',')}</span>)}</>
                : <span className="nota-gris">Sin valorar: estrénala y suma puntos extra</span>}
            </div>
            <button className="enlace verde" onClick={() => onValorar(false)}>Valorar</button>
            <button className="enlace" onClick={() => onValorar(true)}>Fotos</button>
            {barista && onCata && <button className="enlace" onClick={onCata}>Cata</button>}
            {c.ll && !c.gente && (visitada ? <span className="visitada">Ya has estado ✓</span> : onVisitar && <button className="enlace" onClick={onVisitar}>Estoy aquí</button>)}
          </div>
        )}
        <div className="ficha-acciones">
          {onVerMapa && c.ll && <button className="boton boton-verde" onClick={onVerMapa}><Icono id="mapa" size={18} /> Ver en mapa</button>}
          <a className={`boton ${onVerMapa && c.ll ? 'fantasma' : 'boton-verde'}`}
            href={comoLlegarUrl(c, ciudad)} target="_blank" rel="noopener" onClick={() => contar('llegar', c, m)}>Cómo llegar ↗</a>
          {onVerFicha && <button className="boton fantasma" aria-expanded={!resumen} onClick={onVerFicha}>
            {resumen ? 'Ver ficha' : 'Cerrar ficha'}
          </button>}
          <button className="fav" aria-pressed={fav} aria-label={fav ? 'Quitar de favs' : 'Guardar en favs'} onClick={onFav}>
            <svg viewBox="0 0 24 24" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
          </button>
        </div>
        {!resumen && (c.instagram || c.gente) && (
          <div className="ficha-enlaces">
            {c.instagram && <a className="enlace insta" href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener" aria-label={`Instagram de ${c.nombre}: @${c.instagram}`}>Instagram ↗</a>}
            {c.gente && (c.gente.mio
              ? onBorrar && <button className="enlace rojo" onClick={onBorrar}>Borrar</button>
              : onDenunciar && <button className="enlace rojo" onClick={onDenunciar}>Denunciar</button>)}
          </div>
        )}
        {AVISAR && !resumen && !c.gente && <AvisarCambio sitio={c.id} />}
        <span className="fuente">{fuente}{!resumen && c.vende && ' · Venden café para casa, en el local o en su web'}{!resumen && tostador && ' · Tostador: según su web o las opiniones'}</span>
      </div>
    </article>
  );
}
