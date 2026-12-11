import type { Ciudad, TagId } from '../data/tipos';
import { CIUDADES, PROXIMAMENTE } from '../data/ciudades';
import { PERFILES, type PerfilId } from '../data/perfiles';
import { eur } from '../lib/geo';
import { Mascota } from './Mascota';
import { PrecioSlider } from './Filtros';
import { Icono } from './Icono';
import { CuentaGoogle } from './CuentaGoogle';

interface Props {
  ciudad: Ciudad;
  onCiudad: (id: string) => void;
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
}

export function Inicio(p: Props) {
  const { ciudad } = p;
  const conPrecio = ciudad.cafes.filter(c => c.precio).map(c => c.precio![0]);
  const desde = conPrecio.length ? Math.min(...conPrecio) : null;
  const cuenta = (tag: TagId) => ciudad.cafes.filter(c => c.tags.includes(tag)).length;

  return (
    <main className="inicio">
      <div className="inicio-texto">
        <label className="ciudad-pegatina">
          <select aria-label="Ciudad" value={ciudad.id} onChange={e => p.onCiudad(e.target.value)}>
            {Object.values(CIUDADES).map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
          </select>
        </label>
        <h1>¿Cafe&shy;cito?</h1>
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
        <p className="pronto">Próximamente: {PROXIMAMENTE.slice(0, 6).join(', ')} y más.</p>
        {!p.instalar.instalada && (p.instalar.puede || p.instalar.esIOS) && (
          <button className="boton fantasma" onClick={() => (p.instalar.puede ? p.instalar.instalar() : p.onAyudaIOS())}>
            Instalar app
          </button>
        )}
        <CuentaGoogle />
        <a className="enlace privacidad" href="privacidad.html">Privacidad</a>
      </div>

      <div className="inicio-taza" aria-hidden="true">
        <svg viewBox="0 0 200 200">
          <path className="vapor" d="M78 52c-8-12 8-18 0-32M100 48c-8-12 8-18 0-32M122 52c-8-12 8-18 0-32" />
          <path className="taza" d="M44 72h112v42a52 52 0 0 1-52 52h-8a52 52 0 0 1-52-52z" />
          <path className="asa" d="M156 86h10a20 20 0 0 1 0 40h-14" />
          <ellipse className="cafe" cx="100" cy="74" rx="52" ry="7" />
          <path className="plato" d="M28 176h144" />
        </svg>
      </div>
    </main>
  );
}
