-- =====================================================================
-- Cafecito · catas de los muy cafeteros (se puede ejecutar varias veces). Después de puntos.sql y portal.sql.
-- Solo opciones cerradas, sin texto libre: no hay nada que moderar. Los cafés rotan, así que lo que se enseña caduca a los 60 días.
-- Las listas tienen que ser las mismas que en src/data/catas.ts
-- =====================================================================

create table if not exists public.catas (
  id      uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  ciudad  text not null check (ciudad ~ '^[a-z]{2,30}$'),
  cafe_id text not null check (length(cafe_id) between 1 and 80),
  dia     date not null default public.hoy(),
  origen  text check (origen in ('etiopia','colombia','kenia','brasil','guatemala','costarica','honduras','peru','ruanda','burundi','elsalvador','panama','mexico','nicaragua','indonesia','mezcla')),
  metodo  text check (metodo in ('espresso','leche','v60','aeropress','jarra','coldbrew')),
  sabores text[] not null default '{}' check (sabores <@ array['afrutado','floral','citrico','chocolate','frutossecos','caramelo']),
  primera boolean not null default false,     -- nadie había apuntado ese origen allí este mes
  creado  timestamptz not null default now(),
  -- Varios cafés por visita: uno por origen y día (repetirlo lo corrige)
  unique nulls not distinct (user_id, ciudad, cafe_id, dia, origen)
);
create index if not exists catas_ciudad_dia on public.catas (ciudad, dia);

alter table public.catas enable row level security;
revoke all on public.catas from anon, authenticated;
grant select, delete on public.catas to authenticated;
drop policy if exists "catas: cada uno lee las suyas" on public.catas;
create policy "catas: cada uno lee las suyas" on public.catas for select to authenticated using (user_id = auth.uid());
drop policy if exists "catas: cada uno borra las suyas" on public.catas;
create policy "catas: cada uno borra las suyas" on public.catas for delete to authenticated using (user_id = auth.uid());

-- Apuntar una cata: una por origen, cafetería y día (repetirla la corrige) y como mucho 5 al día
create or replace function public.apuntar_cata(p_ciudad text, p_cafe text, p_origen text, p_metodo text, p_sabores text[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare yo uuid := auth.uid(); estrena boolean; ya boolean;
begin
  if yo is null or coalesce((auth.jwt()->>'is_anonymous')::boolean, false) then raise exception 'Hace falta entrar con Google'; end if;
  if p_origen is null and p_metodo is null and coalesce(cardinality(p_sabores), 0) = 0 then raise exception 'Marca al menos una cosa.'; end if;
  perform pg_advisory_xact_lock(hashtext(yo::text));
  ya := exists (select 1 from catas where user_id = yo and ciudad = p_ciudad and cafe_id = p_cafe and dia = hoy() and origen is not distinct from p_origen);
  if not ya and (select count(*) from catas where user_id = yo and dia = hoy()) >= 5 then raise exception 'Cinco catas en un día ya es mucho café. Sigue mañana.'; end if;
  estrena := p_origen is not null and not exists (select 1 from catas c where c.ciudad = p_ciudad and c.cafe_id = p_cafe and c.origen = p_origen
    and c.dia >= date_trunc('month', hoy())::date and not (c.user_id = yo and c.dia = hoy()));
  insert into catas (user_id, ciudad, cafe_id, dia, origen, metodo, sabores, primera)
    values (yo, p_ciudad, p_cafe, hoy(), p_origen, p_metodo, coalesce(p_sabores, '{}'), estrena)
  on conflict (user_id, ciudad, cafe_id, dia, origen) do update set metodo = excluded.metodo, sabores = excluded.sabores, primera = excluded.primera;
  return jsonb_build_object('nueva', not ya, 'primera', estrena);
end $$;

-- Lo público: qué se ha probado en cada cafetería en los últimos 60 días, sin decir quién
create or replace function public.catas_ciudad(p_ciudad text) returns table (sitio text, origenes jsonb, metodos text[], sabores text[])
language sql stable security definer set search_path = public as $$
  with c as (select * from catas where ciudad = p_ciudad and dia > hoy() - 60)
  select s.cafe_id,
    (select coalesce(jsonb_object_agg(o.origen, o.dia), '{}') from (select origen, max(dia) dia from c where c.cafe_id = s.cafe_id and origen is not null group by 1) o),
    (select coalesce(array_agg(distinct metodo), '{}') from c where c.cafe_id = s.cafe_id and metodo is not null),
    (select coalesce(array_agg(t.x order by t.n desc, t.x), '{}') from (select x, count(*) n from c, unnest(c.sabores) x where c.cafe_id = s.cafe_id group by 1 order by 2 desc, 1 limit 3) t)
  from (select distinct cafe_id from c) s $$;

revoke all on function public.apuntar_cata(text, text, text, text, text[]), public.catas_ciudad(text) from public, anon;
grant execute on function public.apuntar_cata(text, text, text, text, text[]) to authenticated;
grant execute on function public.catas_ciudad(text) to anon, authenticated;

-- mis_puntos() está en retos.sql, que se ejecuta después
