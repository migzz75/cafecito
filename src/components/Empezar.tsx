import { DESTACADAS } from '../data/etiquetas';
import type { Cafe, Ciudad, LatLng, TagId } from '../data/tipos';
import { andando, distanciaTxt } from '../lib/geo';
import { estadoAhora } from '../lib/horario';
import { Icono } from './Icono';

interface Props {
  ciudad: Ciudad;
  /** Los que más encajan, ya ordenados */
  cafes: Cafe[];
  conPerfil: boolean;
  /** Lo que busca tu perfil: es el dibujo que se enseña */
  preferida?: TagId;
  yo: LatLng | null;
  onAbrir: (id: string) => void;
  /** Abre la lista entera */
  onLista: () => void;
}

const pide = (c: Cafe) => c.descripcion.match(/Pide: ([^.]+)\./)?.[1];

/** Tres sitios de verdad en la portada: lo primero que se ve de Cafecito es café, no botones */
export function Empezar({ ciudad, cafes, conPerfil, preferida, yo, onAbrir, onLista }: Props) {
  return (
    <section className="empezar" aria-labelledby="empezar-titulo">
      <h2 id="empezar-titulo">{conPerfil ? 'Para ti' : 'Para empezar'} en {ciudad.nombre}</h2>
      {!cafes.length && <p className="nota-gris">Aún no conocemos ninguno así en {ciudad.nombre}. Si sabes de uno, añádelo desde la lista.</p>}
      {cafes.length > 0 && <ul>
        {cafes.map(c => {
          const tag = preferida && DESTACADAS[preferida] && c.tags.includes(preferida) ? preferida : c.tags.find(t => DESTACADAS[t]), ahora = estadoAhora(c), m = andando(yo, c);
          const datos = [c.zona, ahora?.txt, m !== null && `a ~${distanciaTxt(m)}`].filter(Boolean).join(' · ');
          return (
            <li key={c.id}>
              <button onClick={() => onAbrir(c.id)}>
                <span className={`empezar-icono pegatina p-${tag ?? 'nada'}`}><Icono id={tag ? DESTACADAS[tag]! : 'bolsa'} size={22} /></span>
                <span className="empezar-texto">
                  <b>{c.nombre}</b>
                  <small>{datos}</small>
                  {pide(c) && <span>Pide {pide(c)}</span>}
                </span>
                <Icono id="flecha" size={18} />
              </button>
            </li>
          );
        })}
      </ul>}
      <button className="enlace verde" onClick={onLista}>Ver los {ciudad.cafes.length} sitios</button>
    </section>
  );
}
