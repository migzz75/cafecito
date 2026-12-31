-- =====================================================================
-- Cafecito · tostadores (se puede ejecutar varias veces). Después de portal.sql, puntos.sql, catas.sql y retos.sql.
-- La lista la lleva esta tabla: añadir un tostador es insertar una fila, sin publicar la app.
-- Nadie añade marcas directamente: se proponen, no se ven en ningún sitio y las aprueba la administración en el portal.
-- =====================================================================
begin;

create table if not exists public.tostadores (
  id     text primary key check (id ~ '^[a-z0-9-]{2,50}$'),
  nombre text not null check (length(nombre) between 2 and 50),
  lugar  text check (length(lugar) <= 50)
);
create table if not exists public.tostadores_propuestos (
  id      uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  nombre  text not null check (length(nombre) between 2 and 50),
  clave   text not null,
  cata_id uuid references public.catas (id) on delete cascade,
  dia     date not null default public.hoy(),
  estado  text not null default 'pendiente' check (estado in ('pendiente','si','no'))
);
create index if not exists tostadores_propuestos_clave on public.tostadores_propuestos (clave);
alter table public.catas add column if not exists tostador text references public.tostadores (id);

alter table public.tostadores enable row level security;
alter table public.tostadores_propuestos enable row level security;
revoke all on public.tostadores, public.tostadores_propuestos from anon, authenticated;
grant select on public.tostadores to anon, authenticated;
do $$ begin
  if not exists (select 1 from pg_policies where tablename = 'tostadores') then
    create policy "tostadores: los ve cualquiera" on public.tostadores for select using (true);
  end if;
end $$;

-- «Café Ñandú Roasters» y «cafe nandu» son el mismo
create or replace function public.clave_tostador(t text) returns text language sql immutable set search_path = public as $$
  select regexp_replace(regexp_replace(translate(lower(t), 'áàäâéèëêíìïîóòöôúùüûñçø', 'aaaaeeeeiiiioooouuuunco'),
    '\m(coffee|roasters?|roastery|roasting|specialty|cafes?|tostadores?|company|co|de|especialidad)\M', '', 'g'), '[^a-z0-9]', '', 'g') $$;

insert into public.tostadores (id, nombre, lugar) values
  ('propio', 'Lo tuestan ellos', null),
  ('1000-cups', '1000 Cups', 'Madrid'), ('abyss', 'Abyss', 'Barcelona'), ('afortunato', 'Afortunato', 'Pamplona'),
  ('al-andalus', 'Al Andalus Roasters', 'Costa del Sol'), ('alquimista', 'Alquimista Coffee Lab', 'Sevilla'), ('amauta', 'Amauta Coffee Roasters', 'Barcelona'),
  ('arabay', 'Arabay', 'Madrid'), ('black-jebena', 'Black Jebena', 'Sevilla'), ('blava', 'BLAVA Coffee Roaster', 'Barcelona'),
  ('bluebell', 'Bluebell Coffee Roasters', 'Valencia'), ('boscon', 'BOSCON', 'Valencia'), ('bruma', 'Bruma', 'Santiago'), ('buna', 'Buna', 'Barcelona'),
  ('cachito', 'Cachito Roasters', 'Cartagena'), ('cafe-angelica', 'Café Angélica', 'Madrid'), ('cafe-colomer', 'Café Colomer', 'Valencia'),
  ('cafe-regina', 'Café Regina', 'Tenerife'), ('cafemica', 'Cafémica', 'Salamanca'), ('cafes-el-magnifico', 'Cafés El Magnífico', 'Barcelona'),
  ('cafes-plaza-del-castillo', 'Cafés Plaza del Castillo', 'Pamplona'), ('cafeteo', 'Cafetéo', 'Tarragona'), ('camden', 'Camden', 'Madrid'),
  ('capy', 'Capy', 'Madrid'), ('cardenal', 'Cardenal', 'Menorca'), ('coffee-urban', 'Coffee Urban Roasters', 'Tenerife'), ('connexus', 'Connexus', 'Sierra de Madrid'),
  ('conuco', 'Conuco Coffee Roasters', 'A Coruña'), ('cuptural', 'Cuptural Coffee Roasters', 'Las Palmas'), ('dorigen', 'D·Origen', 'Alicante'),
  ('delicias', 'Delicias Roasters', 'Lugo'), ('der-coffee', 'Der Coffee', 'Lanzarote'), ('dfrnt', 'DFRNT. Coffee', null), ('dosis', 'DOSIS Café', 'Madrid'),
  ('ecobean', 'EcoBean', 'Costa del Sol'), ('el-tostadero', 'El Tostadero', 'Zaragoza'), ('espacio-elemental', 'Espacio Elemental', 'Alicante'),
  ('factoria-77', 'Factoría 77', 'Cádiz'), ('flamante', 'Flamante', 'Alicante'), ('flying-bean', 'Flying Bean Coffee', 'Valencia'),
  ('geisha', 'GEISHA Specialty Coffee', 'Madrid'), ('green-coffees', 'Green Coffees', 'Madrid'), ('guayoyo', 'Guayoyo', 'Lugo'),
  ('hidden', 'Hidden Coffee Roasters', 'Barcelona'), ('hola-coffee', 'Hola Coffee', 'Madrid'), ('hortelano', 'Hortelano', 'Huelva'),
  ('incapto', 'Incapto', 'Barcelona'), ('ineffable', 'Ineffable Coffee Roasters', 'Sevilla'), ('kafema', 'Kafema', 'Las Palmas'), ('kima', 'Kima Coffee', 'Málaga'),
  ('kubik', 'Kubik', 'Granada'), ('la-cabra', 'La Cabra', 'Dinamarca'), ('la-finca', 'La Finca Coffee', 'Granada'), ('la-guashira', 'La Guashira', null),
  ('la-hacienda', 'La Hacienda', 'Málaga'), ('lady-madrid', 'Lady Madrid', 'Madrid'), ('libis', 'Libis Coffee Roaster', 'Toledo'), ('lot', 'Lot Roasters', 'Barcelona'),
  ('luma', 'LU·MA Coffee Lab', 'León'), ('madness', 'Madness', 'Alicante'), ('martin', 'Martín Tostador', 'Madrid'), ('mistral', 'Mistral Coffee', 'Palma'),
  ('momentum-haus', 'Momentum Haus', 'Cádiz'), ('mood', 'Mood Coffee Roasters', 'Las Palmas'), ('mori', 'Mori Cafés Especiais', 'Santiago'), ('mr-you', 'Mr. You Coffee', 'Málaga'),
  ('nabi', 'Nabi', 'Tenerife'), ('nerja', 'Nerja Coffee Roasters', 'Nerja'), ('nomad', 'Nomad Coffee', 'Barcelona'), ('nostro', 'Nostro', 'Costa Blanca'),
  ('noti', 'Noti Specialty Coffee', 'Palma'), ('nubra', 'Nubra Coffee Roasters', 'Madrid'), ('old-town', 'Old Town Coffee', 'Donostia'), ('onna', 'Onna Coffee', 'Barcelona'),
  ('onyva', 'Onyva', 'Barcelona'), ('pionero', 'Pionero Coffee Roasters', 'Oviedo'), ('puchero', 'Puchero Coffee Roasters', 'Valladolid'), ('reis', 'Reis Coffee Co.', 'Santiago'),
  ('right-side', 'Right Side Coffee', 'Barcelona'), ('roses-roast', 'Roses Roast', 'Madrid'), ('rusc', 'Rusc', 'Penedès'), ('sakona', 'Sakona Coffee Roasters', 'Donostia'),
  ('san-agustin', 'San Agustín', 'León'), ('sensorial', 'Sensorial Coffee', 'Barcelona'), ('shot-me', 'Shot me coffee', 'Santiago'), ('siembra', 'Siembra Coffee Roasters', 'Bilbao'),
  ('sip', 'Sip', 'Barcelona'), ('slowmov', 'SlowMov', 'Barcelona'), ('sufi-kafe', 'Sufí Kafé', 'Tarragona'), ('syra', 'Syra Coffee', 'Barcelona'), ('tallat', 'TALLAT Coffee Roasters', 'Valencia'),
  ('the-home-jr', 'The Home Jr. Roasters', 'Tenerife'), ('the-monk', 'The Monk', 'Ibiza'), ('the-palm', 'The Palm Roastery', 'Sitges'), ('three-marks', 'Three Marks Coffee', 'Barcelona'),
  ('toma-cafe', 'Toma Café', 'Madrid'), ('trike', 'Trike Koffee Roasters', 'Vitoria'), ('tueste', 'Tueste Specialty Coffee', 'Córdoba'), ('veintiuno', 'Veintiuno Coffee', 'Zaragoza'),
  ('victoria', 'Victoria Coffee Lab', 'Costa Brava'), ('virgen', 'Virgen', 'Sevilla'), ('we-the-north', 'We The North', 'Tenerife'), ('wolfox', 'Wolføx', 'Madrid'),
  ('cafes-moreno', 'Cafés Moreno', 'Pamplona'), ('tornado', 'Tornado Coffee Roasters', 'Barcelona'), ('culto', 'Culto Coffee Roasters', null), ('kaffetto', 'Kaffetto', null), ('dimello', 'Dimello', 'Grecia'),
  ('utopico', 'Utópico', 'Madrid'), ('hey-my', 'Hey My', 'Madrid'), ('dopico', 'Dopico', 'Madrid'), ('black-ristretto', 'Black Ristretto', 'Madrid'), ('hotto', 'Hotto', 'Palma'), ('la-molienda', 'La Molienda', 'Palma'), ('surry-hills', 'Surry Hills', 'Palma'),
  ('san-diego', 'San Diego Coffee', 'Alcalá'), ('madre-superiora', 'Madre Superiora', 'Castellón'), ('quiero', 'Quiero Coffee', 'Ciudad Real'), ('delicotte', 'Delicotte', 'Málaga'), ('ganbaru', 'Ganbaru', 'Málaga'), ('bertani', 'Bertani', 'Málaga'),
  ('delsams', 'Delsams', 'Lleida'), ('puto-cafe', 'Puto Café', 'Valencia'), ('mundo-novo', 'Mundo Novo Coffee', 'Cartagena'), ('one-cup', 'One Cup', 'Ibiza')
on conflict (id) do nothing;

-- Las dos cambian de forma: se quitan y se vuelven a crear en la misma operación. La app antigua sigue funcionando.
drop function if exists public.apuntar_cata(text, text, text, text, text[]);
create or replace function public.apuntar_cata(p_ciudad text, p_cafe text, p_origen text, p_metodo text, p_sabores text[], p_tostador text default null, p_propuesta text default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare yo uuid := auth.uid(); estrena boolean; ya boolean; cata uuid; prop text := nullif(btrim(regexp_replace(p_propuesta, '\s+', ' ', 'g')), ''); k text; propone boolean := false;
begin
  if yo is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Hace falta entrar con Google'; end if;
  if p_origen is null and p_metodo is null and coalesce(cardinality(p_sabores), 0) = 0 and p_tostador is null and prop is null then raise exception 'Marca al menos una cosa.'; end if;
  perform pg_advisory_xact_lock(hashtext(yo::text));
  if p_tostador is null and prop is not null then
    k := clave_tostador(prop);
    if length(prop) > 50 or length(k) < 2 or prop ~* '(https?:|www\.|@|\d{6})' then raise exception 'Escribe solo el nombre del tostador.'; end if;
    -- Si ya está en la lista, se usa; si no, se propone
    select id into p_tostador from tostadores where clave_tostador(nombre) = k and id <> 'propio' limit 1;
    propone := p_tostador is null;
    if propone and (select count(*) from tostadores_propuestos where user_id = yo and dia = hoy()) >= 3 then raise exception 'Tres tostadores nuevos al día como mucho. Guarda la cata sin él.'; end if;
  end if;
  ya := exists (select 1 from catas where user_id = yo and ciudad = p_ciudad and cafe_id = p_cafe and dia = hoy() and origen is not distinct from p_origen);
  if not ya and (select count(*) from catas where user_id = yo and dia = hoy()) >= 5 then raise exception 'Cinco catas en un día ya es mucho café. Sigue mañana.'; end if;
  estrena := p_origen is not null and not exists (select 1 from catas c where c.ciudad = p_ciudad and c.cafe_id = p_cafe and c.origen = p_origen
    and c.dia >= date_trunc('month', hoy())::date and not (c.user_id = yo and c.dia = hoy()));
  insert into catas (user_id, ciudad, cafe_id, dia, origen, metodo, sabores, primera, tostador)
    values (yo, p_ciudad, p_cafe, hoy(), p_origen, p_metodo, coalesce(p_sabores, '{}'), estrena, p_tostador)
  on conflict (user_id, ciudad, cafe_id, dia, origen) do update set metodo = excluded.metodo, sabores = excluded.sabores, primera = excluded.primera, tostador = excluded.tostador
  returning id into cata;
  delete from tostadores_propuestos where cata_id = cata and estado = 'pendiente';   -- al corregir, manda lo último
  if propone then insert into tostadores_propuestos (user_id, nombre, clave, cata_id) values (yo, prop, k, cata); end if;
  return jsonb_build_object('nueva', not ya, 'primera', estrena, 'propuesto', propone);
end $$;

-- Lo público, sin decir quién. Los tostadores, los 3 más recientes de los últimos 60 días
drop function if exists public.catas_ciudad(text);
create or replace function public.catas_ciudad(p_ciudad text) returns table (sitio text, origenes jsonb, metodos text[], sabores text[], tostadores jsonb)
language sql stable security definer set search_path = public as $$
  with c as (select * from catas where ciudad = p_ciudad and dia > hoy() - 60)
  select s.cafe_id,
    (select coalesce(jsonb_object_agg(o.origen, o.dia), '{}') from (select origen, max(dia) dia from c where c.cafe_id = s.cafe_id and origen is not null group by 1) o),
    (select coalesce(array_agg(distinct metodo), '{}') from c where c.cafe_id = s.cafe_id and metodo is not null),
    (select coalesce(array_agg(t.x order by t.n desc, t.x), '{}') from (select x, count(*) n from c, unnest(c.sabores) x where c.cafe_id = s.cafe_id group by 1 order by 2 desc, 1 limit 3) t),
    (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'nombre', t.nombre, 'dia', t.dia) order by t.dia desc, t.nombre), '[]')
       from (select t.id, t.nombre, max(c.dia) dia from c join tostadores t on t.id = c.tostador where c.cafe_id = s.cafe_id group by 1, 2 order by 3 desc, 2 limit 3) t)
  from (select distinct cafe_id from c) s $$;

-- Revisión en el portal: agrupadas por nombre, con cuánta gente la ha propuesto
create or replace function public.tostadores_pendientes() returns table (clave text, nombre text, personas bigint)
language sql stable security definer set search_path = public as $$
  select p.clave, mode() within group (order by p.nombre), count(distinct p.user_id) from tostadores_propuestos p
  where p.estado = 'pendiente' and es_admin() group by 1 order by 3 desc, 2 limit 50 $$;

create or replace function public.revisar_tostador(p_clave text, p_si boolean, p_nombre text default null, p_lugar text default null) returns void
language plpgsql security definer set search_path = public as $$
declare t text;
begin
  if not es_admin() then raise exception 'Solo para la revisión.'; end if;
  if p_si then
    if length(btrim(coalesce(p_nombre, ''))) < 2 then raise exception 'Falta el nombre.'; end if;
    select id into t from tostadores where clave_tostador(nombre) = clave_tostador(p_nombre) and id <> 'propio' limit 1;
    if t is null then
      t := left(btrim(regexp_replace(translate(lower(p_nombre), 'áàäâéèëêíìïîóòöôúùüûñçø', 'aaaaeeeeiiiioooouuuunco'), '[^a-z0-9]+', '-', 'g'), '-'), 50);
      insert into tostadores values (t, btrim(p_nombre), nullif(btrim(p_lugar), ''));
    end if;
    update catas set tostador = t where tostador is null and id in (select cata_id from tostadores_propuestos where clave = p_clave and estado = 'pendiente');
  end if;
  update tostadores_propuestos set estado = case when p_si then 'si' else 'no' end where clave = p_clave and estado = 'pendiente';
end $$;

revoke all on function public.apuntar_cata(text, text, text, text, text[], text, text), public.catas_ciudad(text), public.tostadores_pendientes(), public.revisar_tostador(text, boolean, text, text) from public, anon;
grant execute on function public.apuntar_cata(text, text, text, text, text[], text, text), public.tostadores_pendientes(), public.revisar_tostador(text, boolean, text, text) to authenticated;
grant execute on function public.catas_ciudad(text) to anon, authenticated;
commit;
select count(*) as tostadores from public.tostadores;
notify pgrst, 'reload schema';
