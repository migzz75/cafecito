import { useState } from 'react';
import { IMG } from './imagenes';
import { logoUrl, mas, num, type Cifras, type Oferta, type Tipo } from './datos';

/** Dibujos nuestros, escritos en imagenes.ts: no llevan nada del usuario */
export const Dibujo = ({ i }: { i: number }) => <span className="dib" dangerouslySetInnerHTML={{ __html: (IMG[i] ?? IMG[0]).s }} />;

const inicial = (n: string) => (n.replace(/^(el |la |los |las )?((café|cafetería|cafe) (de |del |la |el )?)?/i, '') || n)[0].toUpperCase();
export const Logo = ({ nombre, ruta, grande }: { nombre: string; ruta: string | null; grande?: boolean }) =>
  <span className={grande ? 'logo grande' : 'logo'}>{ruta ? <img src={logoUrl(ruta)!} alt="" /> : inicial(nombre)}</span>;

export const Tarjeta = ({ nombre, logo, texto, condiciones, imagen }: { nombre: string; logo: string | null; texto: string; condiciones: string; imagen: number }) => (
  <div className="tarjeta">
    <div className="local"><Logo nombre={nombre} ruta={logo} /><strong>{nombre}</strong></div>
    <div><span className="tag">Promo</span><b>{texto || 'Escribe tu oferta'}</b><small>{condiciones}</small></div>
    <Dibujo i={imagen} />
  </div>
);

/** Estado que ve el local: «aprobada» se traduce según la fecha */
export function estadoDe(o: Oferta, hoy: string): [texto: string, clase: string, empezada: boolean] {
  if (o.estado === 'revision') return ['En revisión', 'espera', false];
  if (o.estado === 'rechazada') return ['No aprobada', 'mala', false];
  if (hoy < o.desde) return ['Programada', '', false];
  return hoy > mas(o.desde, o.dias - 1) ? ['Terminada', '', true] : ['En marcha', 'viva', true];
}

const FRANJAS: [string, number, number][] = [['0-7', 0, 7], ['7-9', 7, 9], ['9-11', 9, 11], ['11-13', 11, 13], ['13-15', 13, 15], ['15-17', 15, 17], ['17-19', 17, 19], ['19-21', 19, 21], ['21-24', 21, 24]];
const DIST = ['Sin ubicación', 'Menos de 500 m', 'De 500 m a 1 km', 'De 1 a 3 km', 'Más de 3 km'];
const pct = (a: number, b: number) => (b ? (a / b * 100).toLocaleString('es-ES', { maximumFractionDigits: 1 }) : '0') + ' %';
const fecha = (d: string, o: Intl.DateTimeFormatOptions) => { const [a, m, x] = d.split('-').map(Number); return new Date(a, m - 1, x).toLocaleDateString('es-ES', o); };

function Columnas({ datos, u }: { datos: { et: string; largo: string; n: number }[]; u: string }) {
  const mx = Math.max(1, ...datos.map(d => d.n));
  const paso = [1, 2, 5].flatMap(k => [1, 10, 100, 1000, 10_000, 100_000].map(e => k * e)).sort((a, b) => a - b).find(x => mx / x <= 4) ?? mx;
  const top = Math.ceil(mx / paso) * paso, salto = Math.ceil(datos.length / 7);
  return (
    <div className={datos.length > 12 ? 'cols muchas' : 'cols'}>
      {Array.from({ length: top / paso + 1 }, (_, i) => <i key={i} className={i ? '' : 'cero'} style={{ bottom: `${i * paso / top * 100}%` }}><span>{num(i * paso)}</span></i>)}
      <div className="bs">{datos.map((d, i) => (
        <button type="button" className="b" key={d.largo} style={{ '--h': `${d.n / top * 100}%` } as React.CSSProperties} aria-label={`${d.largo}: ${num(d.n)} ${u}`}>
          <u style={{ height: `${d.n / top * 100}%` }} />{i % salto === 0 && <em>{d.et}</em>}<span className="tip">{d.largo}: {num(d.n)} {u}</span>
        </button>))}</div>
    </div>
  );
}

export interface Medida { t: Tipo; n: string; u: string; pie: string }
export const DE_FICHA: Medida[] = [
  { t: 'vista', n: 'Veces que ha salido', u: 'vistas', pie: 'en la lista de tu ciudad' },
  { t: 'ficha', n: 'Abren la ficha', u: 'abren la ficha', pie: 'desde el mapa o una oferta' },
  { t: 'llegar', n: 'Cómo llegar', u: 'piden cómo llegar', pie: 'piden la ruta a tu local' },
];
export const DE_OFERTA: Medida[] = [
  { t: 'carrusel', n: 'Vistas de la oferta', u: 'vistas', pie: 'veces que ha salido en portada' },
  { t: 'promo', n: 'La tocan', u: 'la tocan', pie: 'para abrir tu ficha' },
  { t: 'llegar', n: 'Cómo llegar', u: 'piden cómo llegar', pie: 'esos días, vengan o no de la oferta' },
];
const MINIMO = 20;

/** Cifras y gráficas de un periodo. Con menos de 20 vistas no se dibujan: dirían más de lo que saben */
export function Resultados({ c, desde, hasta, medidas }: { c: Cifras; desde: string; hasta: string; medidas: Medida[] }) {
  const [k, setK] = useState(0);
  const total = (t: Tipo) => c.dias.filter(x => x.tipo === t).reduce((a, x) => a + x.n, 0);
  const base = medidas[0], vistas = total(base.t), m = medidas[k];
  const lista: string[] = []; for (let d = desde; d <= hasta && lista.length < 93; d = mas(d, 1)) lista.push(d);
  const porDia = (t: Tipo, d: string) => c.dias.find(x => x.dia === d && x.tipo === t)?.n ?? 0;
  const horas = FRANJAS.map(([et, a, b]) => ({ et, largo: `De ${a} a ${b} h`, n: c.horas.filter(x => x.tipo === base.t && x.hora >= a && x.hora < b).reduce((s, x) => s + x.n, 0) }));
  const mejor = horas.reduce((a, b) => (b.n > a.n ? b : a));
  const dist = DIST.map((n, i) => ({ n, v: c.dist.find(x => x.tipo === base.t && x.distancia === i)?.n ?? 0 })), dm = Math.max(1, ...dist.map(x => x.v));
  return (
    <>
      <div className="cifras tres-c">{medidas.map(x => <div key={x.t}><span>{x.n}</span><strong>{num(total(x.t))}</strong><small>{x.pie}</small></div>)}</div>
      {vistas < MINIMO ? <p className="vacio">Las gráficas salen a partir de {MINIMO} vistas. De momento hay {vistas}.</p> : <>
        <div className="graf">
          <div className="cab-graf"><div><h2>Día a día</h2><p>{num(total(m.t))} en total</p></div>
            <div className="selec" role="group" aria-label="Qué dato ver">{medidas.map((x, i) => <button type="button" key={x.t} aria-pressed={i === k} onClick={() => setK(i)}>{x.n}</button>)}</div></div>
          <Columnas u={m.u} datos={lista.map(d => ({ et: fecha(d, { day: 'numeric', month: 'short' }), largo: fecha(d, { weekday: 'long', day: 'numeric', month: 'long' }), n: porDia(m.t, d) }))} />
        </div>
        <div className="dos">
          <div className="graf"><h2>A qué hora</h2><p>La franja con más vistas: {mejor.largo.toLowerCase()}</p><Columnas u="vistas" datos={horas} /></div>
          <div className="graf"><h2>A qué distancia estaban</h2><p>De tu local, si compartían su ubicación</p>
            <div className="filas">{dist.map(x => <div key={x.n}><span>{x.n}</span><b>{pct(x.v, vistas)}</b><u style={{ width: `${x.v / dm * 100}%` }} /></div>)}</div></div>
        </div>
        <details className="datos-t"><summary>Ver los datos en tabla</summary><div className="marco"><table className="tabla" id="t-dias">
          <thead><tr><th>Día</th>{medidas.map(x => <th className="n" key={x.t}>{x.n}</th>)}</tr></thead>
          <tbody>{lista.map(d => <tr key={d}><td>{fecha(d, { day: 'numeric', month: 'short' })}</td>{medidas.map((x, i) => <td className="n" key={x.t} data-t={['Vistas', i === 1 && x.t === 'promo' ? 'Tocan' : 'Ficha', 'Llegar'][i]}>{num(porDia(x.t, d))}</td>)}</tr>)}</tbody>
        </table></div></details>
      </>}
    </>
  );
}
export const rango = (o: { desde: string; dias: number }) => {
  const f = { day: 'numeric', month: 'long' } as const; return o.dias === 1 ? `El ${fecha(o.desde, f)}` : `Del ${fecha(o.desde, f)} al ${fecha(mas(o.desde, o.dias - 1), f)}`;
};
