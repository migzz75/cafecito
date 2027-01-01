import { useEffect, useRef, useState } from 'react';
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
  /** Empieza desplegada: se ha llegado a ella a propósito */
  abierta?: boolean;
  /** Solo con onVerFicha (en el mapa): si está plegada */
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

export function Ficha({ cafe: c, ciudad, yo, tagsActivos, fav, onFav, sel, onVerMapa, abierta, resumen: plegada, onVerFicha, onValorar, onCata, barista, onVisitar, visitada, onBorrar, onDenunciar }: Props) {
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
  /* En la lista, cada ficha se abre y se cierra sola; en el mapa lo decide quien la usa */
  const [suya, setSuya] = useState(!!abierta);
  useEffect(() => { if (abierta) setSuya(true); }, [abierta]);
  const resumen = onVerFicha ? !!plegada : !suya;
  const alternar = onVerFicha ?? (() => {
    if (!suya) contar('ficha', c, m);
    else requestAnimationFrame(() => caja.current?.scrollIntoView({ block: 'nearest' }));
    setSuya(!suya);
  });
  const tostador = tostadorTxt(c);
  const promo = promoActiva(c);
  const ahora = estadoAhora(c);
  const op = c.opinion;
  const general = op?.notas.general;
  const otras = DIMENSIONES.filter(d => d.id !== 'general' && op?.notas[d.id] !== undefined);
  const fuente = [
    c.precioGente ? `Precio del café con leche, según ${c.precioGente} ${c.precioGente === 1 ? 'persona' : 'personas'}`
      : c.fuente === 'gente' ? (c.precio ? 'Precio del café con leche, según quien lo añadió' : 'Añadido por la gente')
        : c.precio && (c.fuente === 'lista' ? 'Precio del listado inicial · tipo de café sin confirmar'
          : c.precioVisto ? `Precio del café con leche, visto en una opinión o carta en ${c.precioVisto}` : 'Precio por confirmar'),
    !resumen && c.vende && 'Venden café para casa, en el local o en su web',
    !resumen && tostador && 'Tostador: según su web o las opiniones',
  ].filter(Boolean).join(' · ');

  /* Primero lo del café (quién lo tuesta y cómo lo preparan); luego, lo que buscas y el resto */
  const deCafe = [
    tostador && <span key="tostador" className="pegatina p-tostador"><Icono id="tueste" size={16} /> {tostador}</span>,
    c.filtro && <span key="filtro" className="pegatina p-vende"><Icono id="filtro" size={16} /> {c.filtro}</span>,
  ].filter(Boolean);
  const paraCasa = c.vende && <span key="vende" className="pegatina p-vende"><Icono id="bolsa" size={16} /> Café para casa</span>;
  const pegatina = (t: TagId) => (
    <span key={t} className={`pegatina p-${t}${tagsActivos.has(t) ? ' hit' : ''}`}>
      <Icono id={DESTACADAS[t]!} size={16} /> {ETIQUETAS_CORTAS[t] ?? TAGS[t]}
    </span>
  );
  const destacadas = c.tags.filter(t => DESTACADAS[t]).sort((a, b) => Number(tagsActivos.has(b)) - Number(tagsActivos.has(a)));
  const resto = c.tags.filter(t => !DESTACADAS[t]);
  const caben = Math.max(1, 3 - deCafe.length);

  return (
    <article ref={caja} className={`ficha${sel ? ' sel' : ''}${resumen ? ' ficha-resumen' : ''}`} id={`${onVerFicha ? 'mapa-' : ''}c-${c.id}`}>
      {/* La foto más votada sale también en la lista; en el mapa, solo al abrir la ficha */}
      {op?.portada && (!resumen || !onVerFicha) && (
        <button className="portada" onClick={() => onValorar(true)} aria-label={`Ver fotos de ${c.nombre}`}>
          <img src={op.portada} alt="" loading="lazy" />
        </button>
      )}
      <div className="ficha-cab">
        <div>
          {c.zona && <p className="ficha-zona"><Icono id="pin" size={16} /> {c.zona}</p>}
          <h3><button className="ficha-nombre" aria-expanded={!resumen} onClick={alternar}>{c.nombre}</button></h3>
          {!resumen && c.direccion && <div className="donde">{c.direccion}</div>}
        </div>
        {c.precio && <span className="precio">{c.precioGente || c.precioVisto ? '~' : ''}{precioTxt(c.precio)}</span>}
      </div>
      <div className="ficha-datos">
        {general !== undefined && <Nota valor={general} votos={op!.votos} />}
        {ahora && <span className={ahora.abierto ? 'hora si' : 'hora'}>{ahora.txt}</span>}
        {c.horario && !ahora && esFestivo(new Date()) && <span className="hora">Festivo o víspera: confirma el horario</span>}
        {yo && <span className="dist">{m === null ? 'Sin pin, no sabemos a cuánto está' : `A ~${distanciaTxt(m)}`}</span>}
        {!resumen && c.locales && <span className="exito-local">Éxito local · {c.locales} locales en {ciudad}</span>}
        {c.gente && <span className="de-gente">{c.gente.mio ? 'Lo añadiste tú' : 'Añadido por la gente'}</span>}
      </div>

      {resumen ? (deCafe.length > 0 || destacadas.length > 0) && (
        <div className="pegatinas">
          {deCafe}
          {destacadas.slice(0, caben).map(pegatina)}
          {destacadas.length > caben && <span className="pegatina-mas">+{destacadas.length - caben}</span>}
        </div>
      ) : (deCafe.length > 0 || paraCasa) && <div className="pegatinas">{deCafe}{paraCasa}</div>}
      {promo && (
        <div className="ficha-promo">
          <p><span className="promo-etiqueta">Promo</span> <b>{promo.texto}</b> <small>· {hastaTxt(promo)}</small></p>
          {!resumen && <small>{promo.condiciones ?? 'Enseña esta pantalla en barra.'}</small>}
          {!resumen && promo.oferta && <Recordar oferta={promo.oferta} hasta={promo.hasta} />}
        </div>
      )}
      {c.descripcion && <p className={resumen ? 'ficha-gancho' : undefined}>{c.descripcion}</p>}
      {!resumen && c.nota && <p className="nota">{c.nota}</p>}

      {c.molino && (barista || !resumen) && <EnElMolino m={c.molino} abierto={!!barista} />}

      <div className="ficha-acciones">
        <a className="boton boton-verde" href={comoLlegarUrl(c, ciudad)} target="_blank" rel="noopener" onClick={() => contar('llegar', c, m)}>Cómo llegar ↗</a>
        {resumen
          ? <button className="boton fantasma" aria-label={`Ver la ficha de ${c.nombre}`} onClick={alternar}>Ver ficha</button>
          : onVerMapa && c.ll && <button className="boton fantasma" onClick={onVerMapa}><Icono id="mapa" size={18} /> Ver en mapa</button>}
        <button className="fav" aria-pressed={fav} aria-label={fav ? 'Quitar de favs' : 'Guardar en favs'} onClick={onFav}>
          <svg viewBox="0 0 24 24" strokeLinejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
        </button>
      </div>

      {!resumen && (
        <>
          {c.tags.length > 0 && (
            <div className="pegatinas">
              {destacadas.map(pegatina)}
              {resto.map(t => <span key={t} className={`etiqueta-suave${tagsActivos.has(t) ? ' hit' : ''}`}>{TAGS[t]}</span>)}
            </div>
          )}
          {AVISAR && !c.gente && <AvisarCambio sitio={c.id} />}
          {c.horario && (
            <details className="horario"><summary>Horario</summary>
              <dl>{DIAS.map((d, i) => <div key={d}><dt>{d}</dt><dd>{diaTxt(c.horario![i])}</dd></div>)}</dl>
              <small>En festivos y vacaciones puede cambiar.</small>
            </details>
          )}
          <div className="ficha-visita" role="group" aria-label={`¿Ya has estado en ${c.nombre}?`}>
            <p><b>{visitada ? 'Ya has estado ✓' : '¿Ya has estado?'}</b>{' '}
              {general === undefined && <small>Nadie la ha valorado: estrénala y suma puntos extra</small>}</p>
            {otras.length > 0 && <p className="ficha-notas">{otras.map(d => <span key={d.id} className="sub-nota">{d.label} {op!.notas[d.id]!.toFixed(1).replace('.', ',')}</span>)}</p>}
            <div className="chips">
              {c.ll && !c.gente && !visitada && onVisitar && <button className="chip con-icono" onClick={onVisitar}><Icono id="pin" size={16} /> Estoy aquí</button>}
              <button className="chip" onClick={() => onValorar(false)}>Valorar{!c.precio && ' y decir el precio'}</button>
              <button className="chip" onClick={() => onValorar(true)}>Fotos</button>
              {barista && onCata && <button className="chip" onClick={onCata}>Cata</button>}
            </div>
          </div>
          <div className="ficha-enlaces">
            {c.instagram && <a className="enlace insta" href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noopener" aria-label={`Instagram de ${c.nombre}: @${c.instagram}`}>Instagram ↗</a>}
            {c.gente && (c.gente.mio
              ? onBorrar && <button className="enlace rojo" onClick={onBorrar}>Borrar</button>
              : onDenunciar && <button className="enlace rojo" onClick={onDenunciar}>Denunciar</button>)}
            <button className="enlace ficha-cerrar" onClick={alternar}>Cerrar ficha</button>
          </div>
        </>
      )}
      {!resumen && fuente && <span className="fuente">{fuente}</span>}
    </article>
  );
}
