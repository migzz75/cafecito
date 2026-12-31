import { useId } from 'react';
import { CATEGORIAS } from '../lib/cafetero';

const CX = 96, CY = 118;
const p = (r: number, g: number) => [CX + r * Math.cos(g * Math.PI / 180), CY + r * Math.sin(g * Math.PI / 180)] as const;

/** Rosa de los vientos: puntas largas en los cardinales y cortas entre medias */
const ESTRELLA = Array.from({ length: 16 }, (_, i) => p(i % 2 ? 74 : i % 4 ? 94 : 110, i * 22.5 - 90).map(n => n.toFixed(1)).join(' ')).join('L');

/** Ramas de café a los lados, con sus cerezas; dejan libre el asa */
const HOJAS = [28, 43, 58, 73].flatMap(a => [a, 180 - a]);
const CEREZAS = [36, 66].flatMap(a => [a, 180 - a]);

function Columna({ x, oro }: { x: number; oro: string }) {
  return (
    <g fill={oro} stroke="#7A4A17" strokeWidth="2" strokeLinejoin="round">
      <rect x={x + 3} y="70" width="20" height="116" />
      <path d={`M${x + 9.5} 74v108M${x + 16.5} 74v108`} fill="none" strokeOpacity=".55" />
      <rect x={x - 2} y="58" width="30" height="12" rx="3" /><rect x={x - 3} y="186" width="32" height="13" rx="3" />
    </g>
  );
}

/**
 * La taza de Cafecito, que gana adornos con el rango:
 * 0 la de siempre · 1 platillo · 2 ramas de café · 3 estrella de brújula · 4 columnas y borde de oro · 5 corona
 */
export function TazaRango({ rango }: { rango: number }) {
  const id = useId().replace(/[^\w-]/g, '');
  const borde = `url(#${id}b)`, crema = `url(#${id}c)`, oro = `url(#${id}o)`;
  const columnas = rango >= 4;
  return (
    <svg className="taza" viewBox={columnas ? '-36 -4 264 224' : rango >= 3 ? '-16 4 224 226' : rango ? '-8 -2 212 218' : '0 0 200 190'} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}c`} cx="50%" cy="46%" r="55%">
          <stop offset="0" stopColor="#C98E5A" /><stop offset=".55" stopColor="#A86C3D" /><stop offset=".88" stopColor="#7A4A27" /><stop offset="1" stopColor="#5A3419" />
        </radialGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          {columnas
            ? <><stop offset="0" stopColor="#FFE6A0" /><stop offset=".4" stopColor="#DFA32C" /><stop offset=".7" stopColor="#97610F" /><stop offset="1" stopColor="#F0C050" /></>
            : <><stop offset="0" stopColor="#E9967A" /><stop offset=".35" stopColor="#A4492A" /><stop offset=".65" stopColor="#5E2412" /><stop offset="1" stopColor="#C46A4A" /></>}
        </linearGradient>
        <linearGradient id={`${id}o`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFDD85" /><stop offset="1" stopColor="#D9982A" /></linearGradient>
      </defs>
      {columnas && <><Columna x={-30} oro={oro} /><Columna x={196} oro={oro} /></>}
      {rango === 3 && <path d={`M${ESTRELLA}Z`} fill={oro} stroke="#7A4A17" strokeWidth="2" strokeLinejoin="round" />}
      {rango >= 1 && <circle cx={CX} cy={CY} r="78" fill="#FFF8E8" stroke={rango >= 3 ? '#C98A1E' : '#A86C3D'} strokeWidth="3.5" />}
      {rango !== 3 && rango < 5 && <path className="vapor" d={rango >= 1 ? 'M76 30c-8-10 8-14 0-24M96 28c-8-10 8-14 0-24M116 30c-8-10 8-14 0-24' : 'M76 34c-8-12 8-18 0-30M96 30c-8-12 8-18 0-30M116 34c-8-12 8-18 0-30'} />}
      <path d="M154 100h16a18 18 0 0 1 0 36h-16" fill="none" stroke={borde} strokeWidth="11" strokeLinecap="round" />
      <circle cx={CX} cy={CY} r="64" fill={borde} />
      <circle cx={CX} cy={CY} r="54" fill={crema} />
      <circle cx={CX} cy={CY} r="54" fill="none" stroke="#3F2310" strokeOpacity=".5" strokeWidth="2.5" />
      <path fill="#F7EBD6" transform={`translate(${CX} ${CY}) scale(.46) translate(-256 -265)`}
        d="M256 330c-40-26-70-52-70-86a34 34 0 0 1 70-14 34 34 0 0 1 70 14c0 34-30 60-70 86z" />
      {rango >= 2 && rango !== 3 && (
        <g stroke="#2F4A22" strokeWidth="1.8">
          {HOJAS.map(a => { const [x, y] = p(84, a); return <ellipse key={a} cx={x} cy={y} rx="15" ry="7.5" fill="#5E8743" transform={`rotate(${a + (a < 90 ? -62 : 62)} ${x} ${y})`} />; })}
          {CEREZAS.map(a => { const [x, y] = p(79, a); return <circle key={a} cx={x} cy={y} r="5.5" fill="#B5432F" stroke="#6E2114" />; })}
        </g>
      )}
      {rango >= 5 && (
        <g stroke="#7A4A17" strokeWidth="2.5" strokeLinejoin="round">
          <path d="M58 46 50 8l24 18L96 0l22 26 24-18-8 38z" fill={oro} />
          <circle cx="96" cy="33" r="5" fill="#B5432F" /><circle cx="74" cy="36" r="3.5" fill="#FFF8E8" /><circle cx="118" cy="36" r="3.5" fill="#FFF8E8" />
        </g>
      )}
    </svg>
  );
}

/** El rango en una cinta, debajo de la taza */
export const CintaRango = ({ rango }: { rango: number }) => <span className="cinta-rango" data-oro={rango >= 3 || undefined}>{CATEGORIAS[rango].nombre}</span>;
