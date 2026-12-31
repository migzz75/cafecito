import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { CIUDADES } from '../data/ciudades';
import { IMG } from './imagenes';
import { AMBITOS, PACKS, descuento, precio, type Ambito } from './precios';
import { cargar, dias, enlaceCaducado, errorCuenta, eur, iso, mas, rpc, sb, subirLogo, volver, type Cifras, type Local, type Oferta } from './datos';
import { DE_FICHA, DE_OFERTA, Dibujo, Logo, Resultados, Tarjeta, estadoDe, rango } from './piezas';

type Datos = { locales: Local[]; ofertas: Oferta[]; admin: boolean };
const msg = (e: unknown) => (e instanceof Error ? e.message : 'No se ha podido. Prueba otra vez.');
const ciudadDe = (id: string) => CIUDADES[id]?.nombre ?? id;
const nAmbito = (a: Ambito) => AMBITOS.find(x => x.id === a)!.n.toLowerCase();
const ir = (h: string) => { location.hash = h; scrollTo(0, 0); };

function useRuta() {
  const [h, setH] = useState(() => location.hash.slice(1));
  useEffect(() => { const f = () => setH(location.hash.slice(1)); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return h.split('/');
}

export function Portal() {
  const [sesion, setSesion] = useState<Session | null | undefined>(undefined);
  const [nueva, setNueva] = useState(false);
  const [datos, setDatos] = useState<Datos | null>(null);
  const [fallo, setFallo] = useState('');
  const [localId, setLocalId] = useState('');
  const [ruta, arg] = useRuta();
  const uid = sesion?.user.id;

  useEffect(() => {
    void sb.auth.getSession().then(r => setSesion(r.data.session));
    const { data } = sb.auth.onAuthStateChange((ev, s) => { setSesion(s); if (ev === 'PASSWORD_RECOVERY') setNueva(true); });
    return () => data.subscription.unsubscribe();
  }, []);
  const recargar = useCallback(async () => { try { setDatos(await cargar()); setFallo(''); } catch (e) { setFallo(msg(e)); } }, []);
  useEffect(() => { setDatos(null); if (uid) void recargar(); }, [uid, recargar]);

  if (sesion === undefined) return <main />;
  if (!sesion) return <main><Entrar /><Pie /></main>;
  const mios = datos?.locales.filter(l => l.user_id === uid) ?? [];
  const local = mios.find(l => l.id === localId) ?? mios.find(l => l.estado === 'aprobado') ?? mios[0];
  const ofertas = datos?.ofertas.filter(o => o.local_id === local?.id) ?? [];
  const oferta = ofertas.find(o => o.id === arg);

  let cuerpo: ReactNode;
  if (nueva) cuerpo = <Clave alAcabar={() => setNueva(false)} />;
  else if (fallo) cuerpo = <div className="estrecho"><p className="error" role="alert">{fallo}</p><div><button className="boton" onClick={() => void recargar()}>Reintentar</button></div></div>;
  else if (!datos) cuerpo = <p className="pie" role="status">Cargando…</p>;
  else if (datos.admin && ruta !== 'local' && (ruta === 'revision' || !local)) cuerpo = <Revision datos={datos} recargar={recargar} />;
  else if (!local && !datos.admin) cuerpo = <div className="estrecho"><h1>Todavía no está abierto</h1><p>Estamos preparando el portal. De momento no se pueden dar de alta cafeterías.</p></div>;
  else if (!local || (ruta === 'local' && datos.admin)) cuerpo = <PedirLocal volver={!!local} recargar={async () => { await recargar(); ir('panel'); }} />;
  else if (ruta === 'crear' && local.estado === 'aprobado') cuerpo = <Crear key={local.id + (arg ?? '')} local={local} copia={oferta} recargar={recargar} />;
  else if (ruta === 'resultados' && oferta) cuerpo = <DeOferta local={local} o={oferta} />;
  else cuerpo = <Panel local={local} locales={mios} ofertas={ofertas} elegir={setLocalId} admin={datos.admin} enviada={ruta === 'enviada'} />;

  return (
    <>
      <header className="barra">
        <div><span className="marca">Cafecito</span><span>para cafeterías</span></div>
        <div>
          {datos?.admin && <button className="enlace" onClick={() => ir(ruta === 'revision' ? 'panel' : 'revision')}>{ruta === 'revision' ? 'Mis locales' : 'Revisión'}</button>}{' '}
          {local?.estado === 'aprobado' && <span className="saldo">Saldo: {eur(local.saldo)}</span>}{' '}
          <button className="enlace" onClick={() => { void sb.auth.signOut({ scope: 'local' }); ir(''); }}>Salir</button>
        </div>
      </header>
      <main>{cuerpo}<Pie /></main>
    </>
  );
}

const Pie = () => <footer className="pieweb"><a href="./">Ir a Cafecito</a> · <a href="privacidad.html">Privacidad</a></footer>;

/* ---------- Cuenta ---------- */
function Entrar() {
  const [modo, setModo] = useState<'entrar' | 'olvido'>('entrar');
  const [correo, setCorreo] = useState(''), [clave, setClave] = useState('');
  const [error, setError] = useState(enlaceCaducado ? 'Ese enlace ha caducado o ya se usó. Pide otro.' : ''), [aviso, setAviso] = useState(''), [va, setVa] = useState(false);
  const cambiar = (m: typeof modo) => { setModo(m); setError(''); setAviso(''); setClave(''); };
  async function enviar(ev: FormEvent) {
    ev.preventDefault(); setError(''); setAviso(''); setVa(true);
    const email = correo.trim();
    const r = modo === 'entrar' ? await sb.auth.signInWithPassword({ email, password: clave })
      : await sb.auth.resetPasswordForEmail(email, { redirectTo: volver() });
    setVa(false);
    if (r.error) return setError(errorCuenta(r.error));
    if (modo === 'olvido') setAviso('Si hay una cuenta con ese correo, te llegará un enlace para cambiar la contraseña.');
  }
  const T = { entrar: ['Entra en tu cuenta', 'Entrar'], olvido: ['Recupera tu contraseña', 'Enviar enlace'] }[modo];
  return (
    <section className="entrar">
      <div className="texto">
        <div className="lockup"><img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" /><span><b>Cafecito</b><small>para cafeterías</small></span></div>
        <h1>Haz que te encuentren quienes buscan café</h1>
        <p>Aparece en la portada de tu ciudad cuando alguien busca dónde tomar café.</p>
        <ul className="ventajas"><li>Consultas gratis cuánta gente ve tu ficha</li><li>Publicas ofertas por días, sin permanencia</li><li>Ves el precio antes de enviar</li></ul>
        <div className="regalo"><b>20 € de saldo de bienvenida</b>Uno por cafetería, para tus primeras ofertas. Sin tarjeta.</div>
      </div>
      <form className="caja" onSubmit={enviar}>
        <h2>{T[0]}</h2>
        <label className="campo">Correo<input type="email" required autoComplete="email" value={correo} onChange={e => setCorreo(e.target.value)} /></label>
        {modo !== 'olvido' && <label className="campo">Contraseña<input type="password" required autoComplete="current-password" value={clave} onChange={e => setClave(e.target.value)} /></label>}
        {error && <p className="error" role="alert">{error}</p>}{aviso && <p className="bien" role="status">{aviso}</p>}
        <button className="boton" disabled={va}>{va ? 'Un momento…' : T[1]}</button>
        <div className="enlaces">{modo === 'entrar'
          ? <><button type="button" className="enlace" onClick={() => cambiar('olvido')}>He olvidado la contraseña</button></>
          : <button type="button" className="enlace" onClick={() => cambiar('entrar')}>Volver</button>}</div>
        {modo === 'entrar' && <button type="button" className="boton claro" onClick={() => void sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: volver() } })}>Entrar con Google</button>}
        <p className="pie">Estamos empezando: de momento no se pueden crear cuentas nuevas.</p>
      </form>
    </section>
  );
}

function Clave({ alAcabar }: { alAcabar: () => void }) {
  const [v, setV] = useState(''), [error, setError] = useState('');
  return (
    <form className="caja estrecho" onSubmit={async ev => { ev.preventDefault(); const { error: e } = await sb.auth.updateUser({ password: v }); if (e) setError(errorCuenta(e)); else alAcabar(); }}>
      <h1>Nueva contraseña</h1>
      <label className="campo">Contraseña<input type="password" required minLength={10} autoComplete="new-password" value={v} onChange={e => setV(e.target.value)} /><span className="pie">Al menos 10 caracteres.</span></label>
      {error && <p className="error" role="alert">{error}</p>}<button className="boton">Guardar</button>
    </form>
  );
}

/* ---------- Vincular la cafetería ---------- */
function PedirLocal({ volver: v, recargar }: { volver: boolean; recargar: () => Promise<void> }) {
  const [ciudad, setCiudad] = useState(''), [sitio, setSitio] = useState(''), [prueba, setPrueba] = useState(''), [error, setError] = useState(''), [va, setVa] = useState(false);
  const cafes = useMemo(() => [...(CIUDADES[ciudad]?.cafes ?? [])].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')), [ciudad]);
  const cafe = cafes.find(c => c.id === sitio);
  async function enviar(ev: FormEvent) {
    ev.preventDefault(); if (!cafe) return; setVa(true); setError('');
    try { await rpc('pedir_local', { p_ciudad: ciudad, p_sitio: sitio, p_nombre: cafe.nombre, p_prueba: prueba }); await recargar(); } catch (e) { setError(msg(e)); setVa(false); }
  }
  return (
    <form className="estrecho" onSubmit={enviar}>
      <h1>¿Cuál es tu cafetería?</h1>
      <label className="campo">Ciudad<select required value={ciudad} onChange={e => { setCiudad(e.target.value); setSitio(''); }}><option value="">Elige una ciudad</option>
        {Object.values(CIUDADES).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')).map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select></label>
      <label className="campo">Cafetería<select required disabled={!ciudad} value={sitio} onChange={e => setSitio(e.target.value)}><option value="">Elige tu cafetería</option>
        {cafes.map(c => <option key={c.id} value={c.id}>{c.nombre} · {c.direccion}</option>)}</select><span className="pie">Si no sale, todavía no está en Cafecito.</span></label>
      <label className="campo">Cómo podemos comprobar que es tuya<textarea required minLength={5} maxLength={300} value={prueba} onChange={e => setPrueba(e.target.value)} /><span className="pie">Por ejemplo, el Instagram del local o su teléfono y a qué hora llamar.</span></label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="botones"><button className="boton" disabled={va}>{va ? 'Enviando…' : 'Enviar'}</button>{v && <button type="button" className="enlace" onClick={() => ir('panel')}>Volver</button>}</div>
    </form>
  );
}

/* ---------- Panel ---------- */
function useCifras(local: Local, desde: string, hasta: string) {
  const [c, setC] = useState<Cifras | null | 'mal'>(null);
  useEffect(() => { let vivo = true; setC(null);
    if (local.estado === 'aprobado') rpc<Cifras>('metricas_local', { p_local: local.id, p_desde: desde, p_hasta: hasta }).then(x => vivo && setC(x), () => vivo && setC('mal'));
    return () => { vivo = false; }; }, [local.id, local.estado, desde, hasta]);
  return c;
}
const Cifrado = ({ c, ...p }: { c: Cifras | null | 'mal'; desde: string; hasta: string; medidas: typeof DE_FICHA }) =>
  c === 'mal' ? <p className="error" role="alert">No se han podido cargar las cifras. Recarga la página.</p> : !c ? <p className="pie" role="status">Cargando…</p> : <Resultados c={c} {...p} />;

function Panel({ local, locales, ofertas, elegir, admin, enviada }: { local: Local; locales: Local[]; ofertas: Oferta[]; elegir: (id: string) => void; admin: boolean; enviada: boolean }) {
  const hoy = iso(new Date()), desde = mas(hoy, -29);
  const c = useCifras(local, desde, hoy);
  const cafe = CIUDADES[local.ciudad]?.cafes.find(x => x.id === local.sitio);
  return (
    <>
      {enviada && <p className="bien" role="status">Oferta enviada. La revisamos antes de publicarla y aquí verás su estado.</p>}
      <div className="cabeza"><div className="sube"><Logo nombre={local.nombre} ruta={local.logo} grande /><div><h1>{local.nombre}</h1><p className="pie">{cafe ? `${cafe.direccion} · ` : ''}{ciudadDe(local.ciudad)}</p></div></div>
        {local.estado === 'aprobado' && <button className="boton" onClick={() => ir('crear')}>Crear oferta</button>}</div>
      <div className="botones">
        {locales.length > 1 && <label className="campo">Local<select value={local.id} onChange={e => elegir(e.target.value)}>{locales.map(l => <option key={l.id} value={l.id}>{l.nombre} · {ciudadDe(l.ciudad)}</option>)}</select></label>}
        {admin && <button className="enlace" onClick={() => ir('local')}>Añadir otra cafetería</button>}
      </div>
      {local.estado === 'pendiente' && <p className="vacio">Estamos comprobando que la cafetería es tuya. Cuando esté, aquí verás tus cifras y podrás crear ofertas.</p>}
      {local.estado === 'rechazado' && <p className="vacio">No hemos podido comprobar que esta cafetería es tuya.</p>}
      {local.estado === 'aprobado' && <>
        <div className="tit"><h2>Tus ofertas</h2></div>
        {ofertas.length === 0 ? <p className="vacio">Todavía no has creado ninguna.</p> :
          <div className="marco"><table className="tabla"><thead><tr><th>Oferta</th><th>Estado</th><th className="n">Precio</th><th><span className="oculto">Resultados</span></th></tr></thead><tbody>
            {ofertas.map(o => { const [t, cl, empezada] = estadoDe(o, hoy); return (
              <tr key={o.id}><td><div className="of"><Dibujo i={o.imagen} /><div>{o.texto}<small>{rango(o)}, {nAmbito(o.ambito)}</small>{o.motivo && <small>Motivo: {o.motivo}</small>}</div></div></td>
                <td><span className={`estado ${cl}`}>{t}</span></td><td className="n" data-t="Precio">{o.estado === 'rechazada' ? 'Devuelto' : eur(o.precio)}</td>
                <td className="v">{empezada && <button className="enlace ver" onClick={() => ir(`resultados/${o.id}`)}>Ver resultados</button>}</td></tr>); })}
          </tbody></table></div>}
        <div className="tit"><h2>Tu ficha en los últimos 30 días</h2><span className="pie">Gratis, tengas ofertas o no</span></div>
        <Cifrado c={c} desde={desde} hasta={hoy} medidas={DE_FICHA} />
      </>}
    </>
  );
}

function DeOferta({ local, o }: { local: Local; o: Oferta }) {
  const hoy = iso(new Date()), fin = mas(o.desde, o.dias - 1), hasta = fin < hoy ? fin : hoy;
  const c = useCifras(local, o.desde, hasta);
  return (
    <>
      <div className="cabeza"><div><h1>{o.texto}</h1><p className="pie">{rango(o)}, {nAmbito(o.ambito)}. {eur(o.precio)}.</p></div><button className="enlace" onClick={() => ir('panel')}>Volver a mis ofertas</button></div>
      <Cifrado c={c} desde={o.desde} hasta={hasta} medidas={DE_OFERTA} />
      <p style={{ marginTop: 18 }}><button className="boton" onClick={() => ir(`crear/${o.id}`)}>Repetir esta oferta</button></p>
    </>
  );
}

/* ---------- Crear oferta ---------- */
const PIE_LOGO = 'PNG, JPG o WebP, hasta 5 MB. Se recorta en círculo. Si no subes nada, sale tu inicial.';
async function recortar(f: File): Promise<Blob> {
  if (!/^image\/(png|jpeg|webp)$/.test(f.type)) throw new Error('Ese archivo no vale: sube un PNG, JPG o WebP.');
  if (f.size > 5e6) throw new Error('La imagen pesa más de 5 MB. Prueba con una más ligera.');
  const b = await createImageBitmap(f).catch(() => { throw new Error('No se puede abrir esa imagen. Prueba con otra.'); });
  const l = Math.min(b.width, b.height), c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d')!; x.fillStyle = '#fff'; x.fillRect(0, 0, 256, 256); x.imageSmoothingQuality = 'high'; x.drawImage(b, (b.width - l) / 2, (b.height - l) / 2, l, l, 0, 0, 256, 256);
  return new Promise((ok, mal) => c.toBlob(p => (p ? ok(p) : mal(new Error('No se puede abrir esa imagen. Prueba con otra.'))), 'image/png'));
}

function Crear({ local, copia, recargar }: { local: Local; copia?: Oferta; recargar: () => Promise<void> }) {
  const hoy = iso(new Date());
  const [texto, setTexto] = useState(copia?.texto ?? ''), [cond, setCond] = useState(copia?.condiciones ?? 'Enseña la app en barra.');
  const [img, setImg] = useState(copia?.imagen ?? 0), [n, setN] = useState(copia?.dias ?? 7), [a, setA] = useState<Ambito>(copia?.ambito ?? 'ciudad'), [p, setP] = useState(copia?.primera ?? false);
  const [desde, setDesde] = useState(mas(hoy, 1)), [error, setError] = useState(''), [va, setVa] = useState(false), [pieLogo, setPieLogo] = useState<[string, boolean]>([PIE_LOGO, false]);
  const k = precio(local.ciudad, n, a, p), falta = k.total > local.saldo;
  async function enviar() {
    setVa(true); setError('');
    try { await rpc('crear_oferta', { p_local: local.id, p_texto: texto, p_condiciones: cond, p_imagen: img, p_desde: desde, p_dias: n, p_ambito: a, p_primera: p }); await recargar(); ir('enviada'); }
    catch (e) { setError(msg(e)); setVa(false); }
  }
  async function alElegir(f?: File) {
    if (!f) return; setPieLogo(['Subiendo…', false]);
    try { await subirLogo(local, await recortar(f)); await recargar(); setPieLogo([PIE_LOGO, false]); } catch (e) { setPieLogo([msg(e), true]); }
  }
  const listo = texto.trim().length >= 3 && !!desde && !falta && !va;
  const total = falta ? `Te faltan ${eur(Math.round((k.total - local.saldo) * 100) / 100)} de saldo. Todavía no se puede recargar.` : `Lo cubre tu saldo. Te quedarán ${eur(Math.round((local.saldo - k.total) * 100) / 100)}.`;
  const boton = <button type="button" className="boton enviar" disabled={!listo} onClick={() => void enviar()}>{va ? 'Enviando…' : 'Enviar a revisión'}</button>;
  return (
    <>
      <div className="cabeza"><h1>Nueva oferta</h1><button className="enlace" onClick={() => ir('panel')}>Volver a mis ofertas</button></div>
      <div className="crear"><div>
        <div className="bloque"><h2>Tu logo</h2><div className="sube"><Logo nombre={local.nombre} ruta={local.logo} grande /><div>
          <label className="boton claro"><span>{local.logo ? 'Cambiar logo' : 'Subir logo'}</span><input className="oculto" type="file" accept="image/png,image/jpeg,image/webp" onChange={e => { const f = e.target.files?.[0]; e.target.value = ''; void alElegir(f); }} /></label>{' '}
          {local.logo && <button type="button" className="enlace" onClick={() => void rpc('poner_logo', { p_local: local.id, p_logo: null }).then(recargar, e => setPieLogo([msg(e), true]))}>Quitar</button>}
          <p className={pieLogo[1] ? 'pie mal' : 'pie'} role="status">{pieLogo[0]}</p></div></div></div>
        <div className="bloque"><h2>Tu oferta</h2>
          <label className="campo">Qué ofreces<input type="text" maxLength={40} placeholder="2x1 en café con leche" value={texto} onChange={e => setTexto(e.target.value)} /><span className="cuenta">{texto.length} de 40</span></label>
          <label className="campo">Condiciones<input type="text" maxLength={80} value={cond} onChange={e => setCond(e.target.value)} /><span className="cuenta">{cond.length} de 80</span></label></div>
        <div className="bloque"><h2>Elige una imagen</h2><div className="imagenes">{IMG.map((x, i) => <button type="button" key={x.t} className="imagen" aria-pressed={i === img} onClick={() => setImg(i)}><Dibujo i={i} />{x.t}</button>)}</div></div>
        <div className="bloque"><h2>Elige un pack</h2><div className="packs">{PACKS.map(x => { const t = precio(local.ciudad, x.dias, x.a, x.p).total; return (
          <button type="button" key={x.n} className="opcion" aria-pressed={x.dias === n && x.a === a && x.p === p} onClick={() => { setN(x.dias); setA(x.a); setP(x.p); }}>
            <span className="punto" /><b>{x.n}</b><small>{x.d}</small><small className="dia">{eur(Math.round(t / x.dias * 100) / 100)} al día</small><span className="euros">{eur(t)}</span></button>); })}</div>
          <p className="pie">Precios sin IVA. Si ninguno te encaja, ajusta la duración y la zona.</p></div>
        <div className="bloque"><div className="fila"><label htmlFor="dias">Duración</label><output htmlFor="dias">{dias(n)}</output></div>
          <input type="range" id="dias" min={1} max={30} value={n} onChange={e => setN(+e.target.value)} /><div className="marcas"><span>1 día</span><span>más días, menos precio por día</span><span>30 días</span></div>
          <label className="campo">Empieza el<input type="date" min={hoy} max={mas(hoy, 90)} value={desde} onChange={e => setDesde(e.target.value)} /></label></div>
        <div className="bloque"><h3>Dónde se ve</h3><div className="tres">{AMBITOS.map(x => <button type="button" key={x.id} className="opcion" aria-pressed={x.id === a} onClick={() => setA(x.id)}><b>{x.n}</b><small>{x.d}</small></button>)}</div>
          {a === 'barrio' && <p className="pie">Solo la ve quien comparte su ubicación y está cerca.</p>}</div>
        <div className="bloque"><label className="check"><input type="checkbox" checked={p} onChange={e => setP(e.target.checked)} /><span><b>Salir la primera del carrusel</b><small>Un solo local por ciudad a la vez. No cambia el orden de las listas ni del mapa.</small></span></label></div>
      </div>
      <aside className="resumen">
        <div className="movil"><h3>Promos en {ciudadDe(local.ciudad)}</h3><Tarjeta nombre={local.nombre} logo={local.logo} texto={texto.trim()} condiciones={cond.trim()} imagen={img} />
          <p className="pie">Así la ve quien ha entrado con Google. El resto ve tu nombre y «Suscríbete para ver la oferta».</p></div>
        <div className="precio" aria-live="polite">
          <div><span>{dias(n)}, {nAmbito(a)}</span><span>{eur(k.base)}</span></div>
          {k.dto > 0 && <div className="menos"><span>Descuento por duración ({descuento(n)} %)</span><span>−{eur(k.dto)}</span></div>}
          {k.extra > 0 && <div><span>La primera del carrusel</span><span>+{eur(k.extra)}</span></div>}
          <div className="total"><span>Total</span><span>{eur(k.total)}</span></div><p className={falta ? 'error' : 'pie'}>{total}</p></div>
        {error && <p className="error" role="alert">{error}</p>}{boton}
        <p className="pie">La revisamos antes de publicarla. Si no se aprueba, recuperas el importe.</p>
      </aside></div>
      <div className="fijo"><div><b>Total {eur(k.total)}</b><small className="pie">{error || (falta ? 'No te llega el saldo' : 'Lo cubre tu saldo')}</small></div>{boton}</div>
    </>
  );
}

/* ---------- Revisión (solo administración; la base de datos lo vuelve a comprobar) ---------- */
function Revision({ datos, recargar }: { datos: Datos; recargar: () => Promise<void> }) {
  const [error, setError] = useState(''), [motivo, setMotivo] = useState<Record<string, string>>({}), [va, setVa] = useState(false);
  const hacer = async (f: string, a: Record<string, unknown>) => { setVa(true); setError(''); try { await rpc(f, a); await recargar(); } catch (e) { setError(msg(e)); } setVa(false); };
  const locales = datos.locales.filter(l => l.estado === 'pendiente'), ofertas = datos.ofertas.filter(o => o.estado === 'revision');
  return (
    <>
      <div className="cabeza"><h1>Revisión</h1><button className="enlace" onClick={() => ir('local')}>Añadir una cafetería</button></div>{error && <p className="error" role="alert">{error}</p>}
      <div className="tit"><h2>Cafeterías por comprobar ({locales.length})</h2></div>
      {locales.length === 0 && <p className="vacio">No hay ninguna.</p>}
      {locales.map(l => { const c = CIUDADES[l.ciudad]?.cafes.find(x => x.id === l.sitio); return (
        <div className="revisar" key={l.id}><h3>{l.nombre} · {ciudadDe(l.ciudad)}</h3>
          <p>{c ? c.direccion : 'Este sitio no está en los datos de la app: no la apruebes.'}{c?.instagram && <> · <a href={`https://www.instagram.com/${c.instagram}/`} target="_blank" rel="noreferrer">@{c.instagram}</a></>}</p>
          <p><b>Cómo comprobarlo, según quien lo pide:</b> {l.prueba}</p>
          <div className="botones"><button className="boton" disabled={va || !c} onClick={() => void hacer('revisar_local', { p_local: l.id, p_si: true })}>Aprobar</button><button className="boton claro" disabled={va} onClick={() => void hacer('revisar_local', { p_local: l.id, p_si: false })}>Rechazar</button></div></div>); })}
      <div className="tit"><h2>Ofertas por revisar ({ofertas.length})</h2></div>
      {ofertas.length === 0 && <p className="vacio">No hay ninguna.</p>}
      {ofertas.map(o => { const l = datos.locales.find(x => x.id === o.local_id)!; return (
        <div className="revisar" key={o.id}><Tarjeta nombre={l.nombre} logo={o.logo} texto={o.texto} condiciones={o.condiciones} imagen={o.imagen} />
          <p>{ciudadDe(l.ciudad)} · {rango(o)}, {nAmbito(o.ambito)}{o.primera && ', en primera posición'} · {eur(o.precio)}</p>
          <label className="campo">Motivo, si la rechazas<input type="text" maxLength={200} value={motivo[o.id] ?? ''} onChange={e => setMotivo({ ...motivo, [o.id]: e.target.value })} /></label>
          <div className="botones"><button className="boton" disabled={va} onClick={() => void hacer('revisar_oferta', { p_oferta: o.id, p_si: true, p_motivo: '' })}>Aprobar</button><button className="boton claro" disabled={va || !motivo[o.id]?.trim()} onClick={() => void hacer('revisar_oferta', { p_oferta: o.id, p_si: false, p_motivo: motivo[o.id].trim() })}>Rechazar y devolver el importe</button></div></div>); })}
      <Tostadores />
    </>
  );
}

/* Marcas que la gente propone en las catas. Nadie las ve hasta aprobarlas aquí */
type Propuesto = { clave: string; nombre: string; personas: number };
function Tostadores() {
  const [lista, setLista] = useState<Propuesto[]>([]), [error, setError] = useState(''), [va, setVa] = useState(false);
  const [cambios, setCambios] = useState<Record<string, { nombre?: string; lugar?: string }>>({});
  const cargarlos = useCallback(async () => { try { setLista(await rpc<Propuesto[]>('tostadores_pendientes', {})); } catch (e) { setError(msg(e)); } }, []);
  useEffect(() => { void cargarlos(); }, [cargarlos]);
  const revisar = async (p: Propuesto, si: boolean) => {
    setVa(true); setError('');
    try { await rpc('revisar_tostador', { p_clave: p.clave, p_si: si, p_nombre: cambios[p.clave]?.nombre ?? p.nombre, p_lugar: cambios[p.clave]?.lugar ?? null }); await cargarlos(); } catch (e) { setError(msg(e)); }
    setVa(false);
  };
  const poner = (k: string, c: { nombre?: string; lugar?: string }) => setCambios(v => ({ ...v, [k]: { ...v[k], ...c } }));
  return (
    <>
      <div className="tit"><h2>Tostadores propuestos ({lista.length})</h2></div>{error && <p className="error" role="alert">{error}</p>}
      {lista.length === 0 && <p className="vacio">No hay ninguno.</p>}
      {lista.map(p => (
        <div className="revisar" key={p.clave}><h3>{p.nombre}</h3>
          <p>Lo {Number(p.personas) === 1 ? 'propone 1 persona' : `proponen ${p.personas} personas`} · <a href={`https://www.google.com/search?q=${encodeURIComponent(`${p.nombre} tostador café`)}`} target="_blank" rel="noreferrer">Comprobar en Google</a></p>
          <label className="campo">Nombre<input type="text" maxLength={50} value={cambios[p.clave]?.nombre ?? p.nombre} onChange={e => poner(p.clave, { nombre: e.target.value })} /></label>
          <label className="campo">Ciudad (opcional)<input type="text" maxLength={50} value={cambios[p.clave]?.lugar ?? ''} onChange={e => poner(p.clave, { lugar: e.target.value })} /></label>
          <div className="botones"><button className="boton" disabled={va} onClick={() => void revisar(p, true)}>Añadir a la lista</button><button className="boton claro" disabled={va} onClick={() => void revisar(p, false)}>Descartar</button></div></div>))}
    </>
  );
}
