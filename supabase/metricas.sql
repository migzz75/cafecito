-- Contadores de uso de cada cafetería (diciembre de 2026). Ejecutar una vez en Supabase → SQL Editor.
-- Solo totales por sitio, día y hora: ni usuario, ni dispositivo, ni posición.
-- distancia: 0 no se sabe · 1 menos de 500 m · 2 de 500 m a 1 km · 3 de 1 a 3 km · 4 más de 3 km

create table if not exists public.metricas (
  ciudad    text     not null check (ciudad ~ '^[a-z]{2,30}$'),
  sitio     text     not null check (sitio ~ '^[a-z0-9-]{1,60}$'),
  dia       date     not null,
  hora      smallint not null check (hora between 0 and 23),
  tipo      text     not null check (tipo in ('vista', 'ficha', 'llegar', 'promo')),
  distancia smallint not null default 0 check (distancia between 0 and 4),
  n         integer  not null default 0,
  primary key (ciudad, sitio, dia, hora, tipo, distancia)
);

-- Nadie lee ni escribe la tabla directamente: solo se suma con contar()
alter table public.metricas enable row level security;
revoke all on public.metricas from anon, authenticated;

create or replace function public.contar(eventos jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare ahora timestamp := now() at time zone 'Europe/Madrid';
begin
  if jsonb_typeof(eventos) <> 'array' or jsonb_array_length(eventos) > 200 then return; end if;
  -- Tope diario de filas, para que nadie llene la base de datos
  if (select count(*) from metricas where dia = ahora::date) > 100000 then return; end if;
  insert into metricas (ciudad, sitio, dia, hora, tipo, distancia, n)
  select e->>'c', e->>'s', ahora::date, extract(hour from ahora)::smallint, e->>'t', (e->>'d')::smallint, count(*)
  from jsonb_array_elements(eventos) e
  where e->>'c' ~ '^[a-z]{2,30}$' and e->>'s' ~ '^[a-z0-9-]{1,60}$'
    and e->>'t' in ('vista', 'ficha', 'llegar', 'promo') and e->>'d' ~ '^[0-4]$'
  group by 1, 2, 5, 6
  on conflict (ciudad, sitio, dia, hora, tipo, distancia) do update set n = metricas.n + excluded.n;
end $$;

revoke all on function public.contar(jsonb) from public;
grant execute on function public.contar(jsonb) to anon, authenticated;

-- Para consultarlo tú, en el SQL Editor (los últimos 30 días, de más a menos visto):
--   select ciudad, sitio, sum(n) filter (where tipo = 'vista') vistas, sum(n) filter (where tipo = 'ficha') fichas,
--          sum(n) filter (where tipo = 'llegar') llegar
--   from metricas where dia > current_date - 30 group by 1, 2 order by 3 desc nulls last;
