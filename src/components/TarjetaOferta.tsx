import { useEffect, useRef } from 'react';
import type { Cafe } from '../data/tipos';
import type { OfertaPublica } from '../lib/opiniones';
import { IMG } from '../portal/imagenes';
import { hastaTxt } from '../lib/promos';
import { Icono } from './Icono';

/** Oferta de una cafetería en la portada. Sin cuenta se ve de quién es, pero no en qué consiste (el texto ni siquiera llega). */
export function TarjetaOferta({ o, cafe, onAbrir, onEntrar, onVista }: { o: OfertaPublica; cafe: Cafe; onAbrir: () => void; onEntrar: () => void; onVista: () => void }) {
  const caja = useRef<HTMLButtonElement>(null), vista = useRef(onVista);
  useEffect(() => { vista.current = onVista; });
  useEffect(() => {
    if (!caja.current || !('IntersectionObserver' in window)) return;
    let t = 0;
    const ob = new IntersectionObserver(([e]) => {
      clearTimeout(t);
      if (e.isIntersecting) t = window.setTimeout(() => { vista.current(); ob.disconnect(); }, 1000);
    }, { threshold: .5 });
    ob.observe(caja.current);
    return () => { clearTimeout(t); ob.disconnect(); };
  }, []);
  const abierta = o.texto !== null;
  return (
    <button ref={caja} className="promo-tarjeta oferta" onClick={abierta ? onAbrir : onEntrar}>
      <span className="oferta-local">
        <span className="oferta-logo" aria-hidden="true">{o.logo ? <img src={o.logo} alt="" width={44} height={44} /> : cafe.nombre[0]}</span>
        <strong>{cafe.nombre}</strong>
      </span>
      <span className="promo-texto">
        <span><span className="promo-etiqueta">Promo</span></span>
        <b>{abierta ? o.texto : 'Suscríbete para ver la oferta'}</b>
        <small>{abierta ? `${cafe.zona} · ${hastaTxt({ texto: '', hasta: `${o.hasta}T23:59:59` })}` : 'Gratis, con tu cuenta de Google'}</small>
      </span>
      {abierta
        ? <span className="oferta-dibujo" aria-hidden="true" dangerouslySetInnerHTML={{ __html: (IMG[o.imagen ?? 0] ?? IMG[0]).s }} />
        : <span className="oferta-dibujo oferta-cerrada" aria-hidden="true"><Icono id="persona" size={30} /></span>}
    </button>
  );
}
