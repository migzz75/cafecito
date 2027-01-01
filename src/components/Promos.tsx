import type { Cafe, Ciudad } from '../data/tipos';
import type { Cuenta, OfertaPublica } from '../lib/opiniones';
import { hastaTxt, promoActiva } from '../lib/promos';
import { Icono } from './Icono';
import { TarjetaOferta } from './TarjetaOferta';

interface Props {
  ciudad: Ciudad;
  cuenta: Cuenta | null;
  onCuenta: () => void;
  ofertas: { o: OfertaPublica; c: Cafe }[];
  onOfertaVista: (c: Cafe) => void;
  onAbrir: (id: string) => void;
}

/**
 * Carrusel de ofertas: el mismo, con las mismas reglas, en la portada y en explorar (lista y mapa).
 * Nunca queda vacío: sin cuenta invita a suscribirse y con cuenta avisa de que ahora no hay.
 */
export function Promos(p: Props) {
  const { ciudad } = p;
  const promos = ciudad.cafes.flatMap(c => { const pr = promoActiva(c); return pr ? [{ c, pr }] : []; });
  const total = promos.length + p.ofertas.length;
  return (
    <ul aria-label={total > 1 ? `${total} promos, desliza para ver más` : undefined}>
      {p.ofertas.map(({ o, c }) => (
        <li key={o.id}><TarjetaOferta o={o} cafe={c} onAbrir={() => p.onAbrir(c.id)} onEntrar={p.onCuenta} onVista={() => p.onOfertaVista(c)} /></li>
      ))}
      {promos.map(({ c, pr }) => (
        <li key={c.id}>
          <button className="promo-tarjeta" onClick={() => p.onAbrir(c.id)}>
            <span className="promo-etiqueta">Promo</span>
            <span className="promo-texto"><b>{pr.texto}</b><small>{c.nombre} · {c.zona} · {hastaTxt(pr)}</small></span>
            <Icono id="flecha" size={18} />
          </button>
        </li>
      ))}
      {total === 0 && !p.cuenta?.google && (
        <li>
          <button className="promo-tarjeta promo-invita" onClick={p.onCuenta}>
            <span className="promo-etiqueta">Promos</span>
            <span className="promo-texto"><b>Suscríbete para ver ofertas</b><small>Descuentos y 2x1 de cafeterías de {ciudad.nombre}. Gratis, con tu cuenta de Google</small></span>
            <Icono id="flecha" size={18} />
          </button>
        </li>
      )}
      {total === 0 && p.cuenta?.google && (
        <li>
          <div className="promo-tarjeta promo-pronto">
            <span className="promo-etiqueta">Pronto</span>
            <span className="promo-texto"><b>Ahora mismo no hay ofertas</b><small>¡Te avisamos cuando salgan!</small></span>
          </div>
        </li>
      )}
    </ul>
  );
}
