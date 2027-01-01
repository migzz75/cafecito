import type { Cafe, Ciudad, LatLng, TagId } from '../data/tipos';
import { PROXIMAMENTE } from '../data/ciudades';
import { SelectorCiudad } from './SelectorCiudad';
import { PERFILES, type PerfilId } from '../data/perfiles';
import { eur } from '../lib/geo';
import { Mascota } from './Mascota';
import { PrecioSlider } from './Filtros';
import { hayPrecios, SIN_LIMITE } from '../lib/filtrar';
import { Icono } from './Icono';
import type { Cuenta, OfertaPublica } from '../lib/opiniones';
import { AvisosOfertas } from './AvisosOfertas';
import { Articulos } from './Articulos';
import { Empezar } from './Empezar';
import { Nivel } from './Nivel';
import { Retos } from './Retos';
import { Promos } from './Promos';
import { CintaRango, TazaRango } from './TazaRango';
import { usePuntos } from '../hooks/usePuntos';
import { categoria } from '../lib/cafetero';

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
  /** Abre la lista de cafeterías */
  onLista: () => void;
  instalar: { puede: boolean; esIOS: boolean; instalada: boolean; instalar: () => Promise<boolean> };
  onAyudaIOS: () => void;
  buscando: boolean;
  cuenta: Cuenta | null;
  onCuenta: () => void;
  /** Abre la ficha de un sitio (desde la sección de promos) */
  onAbrir: (id: string) => void;
  ofertas: { o: OfertaPublica; c: Cafe }[];
  onOfertaVista: (c: Cafe) => void;
  /** Los tres que más te encajan y aún no has visitado */
  empezar: Cafe[];
  yo: LatLng | null;
  /** Abre un sitio en el mapa (desde las listas para ir tachando) */
  onAbrirSitio: (id: string) => void;
}

export function Inicio(p: Props) {
  const { ciudad } = p;
  const cuentaId = p.cuenta?.google ? p.cuenta.id : null;
  const puntos = usePuntos(cuentaId);
  /* null: aún no se saben los puntos de la cuenta */
  const rango = !cuentaId ? 0 : puntos ? categoria(puntos.puntos).rango : null;
  const conPrecio = ciudad.cafes.filter(c => c.precio).map(c => c.precio![0]);
  const desde = conPrecio.length ? Math.min(...conPrecio) : null;
  /* Solo se promete precio donde lo sabemos */
  const porPrecio = hayPrecios(ciudad.cafes);
  const cuenta = (tag: TagId) => ciudad.cafes.filter(c => c.tags.includes(tag)).length;
  /* Solo lo que de verdad hay en la ciudad: «Con foto, de especialidad o con cinnamon roll» */
  const lema = ([['portatil', 'con portátil'], ['insta', 'con foto'], ['especialidad', 'de especialidad'], ['canela', 'con cinnamon roll']] as [TagId, string][])
    .filter(([t]) => cuenta(t) > 0).map(([, x]) => x).join(', ').replace(/, ([^,]*)$/, ' o $1').replace(/^./, l => l.toUpperCase());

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
        <p className="lema">Encuentra café cerca de ti{porPrecio && ' sin dejarte el sueldo'}{lema && `. ${lema}`}.</p>

        <div className="inicio-botones">
          <button className="boton boton-verde inicio-cerca" onClick={p.onCerca} disabled={p.buscando}>
            <Icono id="cerca" size={22} />
            {p.buscando ? 'Buscándote…' : 'Cerca de mí'}
            <Icono id="flecha" size={21} className="inicio-flecha" />
          </button>
          <button className="boton boton-blanco" onClick={p.onExplorar}><Icono id="mapa" /> Ver el mapa</button>
          <button className="boton sos-mini" onClick={p.onSos} disabled={p.buscando}><Icono id="rayo" /> Cafeína YA</button>
        </div>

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
                    <small>{n === null ? 'A tu gusto' : n === 0 ? 'Aún ninguno' : n === 1 ? '1 sitio' : `${n} sitios`}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <Empezar ciudad={ciudad} cafes={p.empezar} conPerfil={!!p.perfil} preferida={PERFILES.find(x => x.id === p.perfil)?.tags[0]} yo={p.yo} onAbrir={p.onAbrirSitio} onLista={p.onLista} />

        <div className="inicio-cafetero">
          <Nivel cuentaId={cuentaId} puntos={puntos} onCuenta={p.onCuenta} />
          <Retos cuentaId={cuentaId} puntos={puntos} perfil={p.perfil} onEntrar={p.onCuenta} onIr={p.onLista} />
        </div>

        <section className="inicio-promos" aria-labelledby="inicio-promos-titulo">
          <h2 id="inicio-promos-titulo">Promos en {ciudad.nombre}</h2>
          <Promos ciudad={ciudad} cuenta={p.cuenta} onCuenta={p.onCuenta} ofertas={p.ofertas} onOfertaVista={p.onOfertaVista} onAbrir={p.onAbrir} />
          {p.cuenta?.google && <AvisosOfertas ciudad={ciudad} />}
        </section>

        {(porPrecio || p.precioMax < SIN_LIMITE) && <div className="inicio-precio">
          <PrecioSlider id="precio-inicio" valor={p.precioMax} onCambio={p.onPrecio} titulo="Precio del café con leche" />
        </div>}

        <Articulos key={ciudad.id} ciudad={ciudad} conCuenta={!!p.cuenta?.google} onAbrir={p.onAbrirSitio} />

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
        <p className="inicio-enlaces"><a className="enlace privacidad" href="cafes/">Todas las ciudades</a> <a className="enlace privacidad" href="privacidad.html">Privacidad</a></p>
      </div>

      {/* Decorativa: el rango ya se lee en la tarjeta de nivel */}
      <div className="inicio-taza" aria-hidden="true">
        <TazaRango rango={rango ?? 0} />
        {rango !== null && <CintaRango rango={rango} />}
      </div>
    </main>
  );
}
