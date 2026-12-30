import type { Cafe, Ciudad, TagId } from '../data/tipos';
import { PROXIMAMENTE } from '../data/ciudades';
import { SelectorCiudad } from './SelectorCiudad';
import { PERFILES, type PerfilId } from '../data/perfiles';
import { eur } from '../lib/geo';
import { Mascota } from './Mascota';
import { PrecioSlider } from './Filtros';
import { Icono } from './Icono';
import type { Cuenta, OfertaPublica } from '../lib/opiniones';
import { AvisosOfertas } from './AvisosOfertas';
import { TarjetaOferta } from './TarjetaOferta';
import { hastaTxt, promoActiva } from '../lib/promos';

interface Props {
  ciudad: Ciudad;
  onCiudad: (id: string) => void;
  onDetectar: () => void;
  cercana: Ciudad | null;
  perfil: PerfilId | null;
  onPerfil: (id: PerfilId) => void;
  onEditarPerfil: () => void;
  precioMax: number;
  onPrecio: (v: number) => void;
  onCerca: () => void;
  onSos: () => void;
  onExplorar: () => void;
  instalar: { puede: boolean; esIOS: boolean; instalada: boolean; instalar: () => Promise<boolean> };
  onAyudaIOS: () => void;
  buscando: boolean;
  cuenta: Cuenta | null;
  onCuenta: () => void;
  /** Abre la ficha de un sitio (desde la sección de promos) */
  onAbrir: (id: string) => void;
  ofertas: { o: OfertaPublica; c: Cafe }[];
  onOfertaVista: (c: Cafe) => void;
}

export function Inicio(p: Props) {
  const { ciudad } = p;
  const conPrecio = ciudad.cafes.filter(c => c.precio).map(c => c.precio![0]);
  const desde = conPrecio.length ? Math.min(...conPrecio) : null;
  const cuenta = (tag: TagId) => ciudad.cafes.filter(c => c.tags.includes(tag)).length;
  const promos = ciudad.cafes.flatMap(c => { const pr = promoActiva(c); return pr ? [{ c, pr }] : []; });

  const total = promos.length + p.ofertas.length;

  return (
    <main className="inicio">
      <div className="inicio-texto">
        <div className="inicio-pegatinas">
          <SelectorCiudad estilo="pegatina" ciudad={ciudad} onCiudad={p.onCiudad} onDetectar={p.onDetectar}
            cercana={p.cercana} buscando={p.buscando} />
          <button className="cuenta-pegatina" onClick={p.onCuenta} aria-label={p.cuenta?.google ? 'Tu cuenta' : 'Entrar con Google'}>
            {p.cuenta?.google && p.cuenta.foto
              ? <img src={p.cuenta.foto} alt="" width={26} height={26} referrerPolicy="no-referrer" />
              : <Icono id="persona" size={18} />}
            <span>{p.cuenta?.google ? (p.cuenta.nombre?.split(' ')[0] ?? 'Tú') : 'Entrar'}</span>
          </button>
        </div>
        <h1>¿<span className="marca">Cafecito</span>?</h1>
        <p className="lema">Encuentra café cerca de ti sin dejarte el sueldo. Con portátil, con foto, de especialidad o con cinnamon roll.</p>

        <div className="inicio-botones">
          <button className="boton boton-verde inicio-cerca" onClick={p.onCerca} disabled={p.buscando}>
            <Icono id="cerca" size={22} />
            {p.buscando ? 'Buscándote…' : 'Cerca de mí'}
            <Icono id="flecha" size={21} className="inicio-flecha" />
          </button>
          <button className="boton boton-blanco" onClick={p.onExplorar}><Icono id="mapa" /> Ver el mapa</button>
          <button className="boton sos-mini" onClick={p.onSos} disabled={p.buscando}><Icono id="rayo" /> Cafeína YA</button>
        </div>

        <section className="inicio-promos" aria-labelledby="inicio-promos-titulo">
          <h2 id="inicio-promos-titulo">Promos en {ciudad.nombre}</h2>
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
                <button className="promo-tarjeta" onClick={p.onCuenta}>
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
          {p.cuenta?.google && <AvisosOfertas ciudad={ciudad} />}
        </section>

        <section className="inicio-perfil" aria-labelledby="inicio-perfil-titulo">
          <h2 id="inicio-perfil-titulo">¿Qué cafetero eres?</h2>
          <div className="perfiles rejilla-perfiles">
            {PERFILES.map(x => {
              const n = x.tags.length ? cuenta(x.tags[0]) : null;
              return (
                <button key={x.id} className="perfil" aria-pressed={p.perfil === x.id}
                  onClick={() => (x.id === 'personalizado' ? p.onEditarPerfil() : p.onPerfil(x.id))}>
                  <Mascota perfil={x.id} size={50} />
                  <span className="perfil-texto">
                    <b>{x.nombre}</b>
                    <small>{n !== null ? `${n} ${n === 1 ? 'sitio' : 'sitios'}` : 'Tus preferencias'}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="inicio-precio">
          <PrecioSlider id="precio-inicio" valor={p.precioMax} onCambio={p.onPrecio} titulo="Precio del café con leche" />
        </div>

        <p className="datos">
          <strong>{ciudad.cafes.length} sitios en {ciudad.nombre}</strong>
          <span>{cuenta('especialidad')} de especialidad · {cuenta('canela')} con cinnamon rolls{desde !== null && <> · precios desde {eur(desde)}</>}</span>
        </p>
        {PROXIMAMENTE.length > 0 && <p className="pronto">Próximamente: {PROXIMAMENTE.slice(0, 6).join(', ')} y más.</p>}
        {!p.instalar.instalada && (p.instalar.puede || p.instalar.esIOS) && (
          <button className="boton fantasma" onClick={() => (p.instalar.puede ? p.instalar.instalar() : p.onAyudaIOS())}>
            Instalar app
          </button>
        )}
        <a className="enlace privacidad" href="privacidad.html">Privacidad</a>
      </div>

      <div className="inicio-taza" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <defs>
            <radialGradient id="inicio-crema" cx="50%" cy="46%" r="55%">
              <stop offset="0" stopColor="#C98E5A" /><stop offset=".55" stopColor="#A86C3D" />
              <stop offset=".88" stopColor="#7A4A27" /><stop offset="1" stopColor="#5A3419" />
            </radialGradient>
            <linearGradient id="inicio-borde" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E9967A" /><stop offset=".35" stopColor="#A4492A" />
              <stop offset=".65" stopColor="#5E2412" /><stop offset="1" stopColor="#C46A4A" />
            </linearGradient>
          </defs>
          <path className="vapor" d="M76 34c-8-12 8-18 0-30M96 30c-8-12 8-18 0-30M116 34c-8-12 8-18 0-30" />
          <path className="asa" d="M154 100h16a18 18 0 0 1 0 36h-16" stroke="url(#inicio-borde)" />
          <circle cx="96" cy="118" r="64" fill="url(#inicio-borde)" />
          <circle cx="96" cy="118" r="54" fill="url(#inicio-crema)" />
          <circle cx="96" cy="118" r="54" fill="none" stroke="#3F2310" strokeOpacity=".5" strokeWidth="2.5" />
          <path className="corazon" transform="translate(96 118) scale(.46) translate(-256 -265)"
            d="M256 330c-40-26-70-52-70-86a34 34 0 0 1 70-14 34 34 0 0 1 70 14c0 34-30 60-70 86z" />
        </svg>
      </div>
    </main>
  );
}
