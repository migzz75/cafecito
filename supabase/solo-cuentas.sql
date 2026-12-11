-- Cafecito · aportar exige cuenta de Google (los usuarios anónimos solo pueden leer y registrar su móvil para avisos).
-- Reglas RESTRICTIVAS: se suman a las que ya hay. Se puede ejecutar varias veces.
drop policy if exists "solo cuentas de Google (insert)" on public.valoraciones;
create policy "solo cuentas de Google (insert)" on public.valoraciones as restrictive for insert to authenticated with check (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
drop policy if exists "solo cuentas de Google (update)" on public.valoraciones;
create policy "solo cuentas de Google (update)" on public.valoraciones as restrictive for update to authenticated using (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false) with check (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
drop policy if exists "solo cuentas de Google (insert)" on public.etiquetas_gente;
create policy "solo cuentas de Google (insert)" on public.etiquetas_gente as restrictive for insert to authenticated with check (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
drop policy if exists "solo cuentas de Google (insert)" on public.fotos;
create policy "solo cuentas de Google (insert)" on public.fotos as restrictive for insert to authenticated with check (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
drop policy if exists "solo cuentas de Google (insert)" on public.fotos_votos;
create policy "solo cuentas de Google (insert)" on public.fotos_votos as restrictive for insert to authenticated with check (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
drop policy if exists "solo cuentas de Google (insert)" on public.denuncias;
create policy "solo cuentas de Google (insert)" on public.denuncias as restrictive for insert to authenticated with check (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
drop policy if exists "solo cuentas de Google (insert)" on public.sitios;
create policy "solo cuentas de Google (insert)" on public.sitios as restrictive for insert to authenticated with check (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
drop policy if exists "solo cuentas de Google (insert)" on public.denuncias_sitios;
create policy "solo cuentas de Google (insert)" on public.denuncias_sitios as restrictive for insert to authenticated with check (coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false);
