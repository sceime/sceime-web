-- Cargo permanente de Fundador: ve y hace todo, y ningún Presidente puede cambiarlo ni quitarlo.
alter table public.miembros drop constraint if exists miembros_cargo_check;
alter table public.miembros add constraint miembroscargo check (cargo in ('Fundador','Presidente','Vicepresidente','Sec. General','Sec. Finanzas','Sec. Actas','Vocal 1','Vocal 2','Voluntario','Pasante','Socio'));

-- El Fundador pasa todas las reglas que pasa cualquier cargo.
create or replace function public.puede(cargos text[]) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.micargo() = 'Fundador' or public.micargo() = any(cargos), false)
$$;

drop policy if exists "miembros agregar" on public.miembros;
create policy "miembros agregar" on public.miembros for insert to authenticated
  with check (public.micargo() = 'Fundador' or (public.micargo() = 'Presidente' and cargo <> 'Fundador') or (public.micargo() = 'Sec. General' and cargo = 'Socio'));
drop policy if exists "miembros editar" on public.miembros;
create policy "miembros editar" on public.miembros for update to authenticated
  using (public.micargo() = 'Fundador' or (public.micargo() = 'Presidente' and cargo <> 'Fundador'))
  with check (public.micargo() = 'Fundador' or (public.micargo() = 'Presidente' and cargo <> 'Fundador'));
drop policy if exists "miembros quitar" on public.miembros;
create policy "miembros quitar" on public.miembros for delete to authenticated
  using ((public.micargo() = 'Fundador' or (public.micargo() = 'Presidente' and cargo <> 'Fundador')) and usuario is distinct from auth.uid());
drop policy if exists "miembros ver" on public.miembros;
create policy "miembros ver" on public.miembros for select to authenticated
  using (usuario = auth.uid() or public.puede(array['Presidente','Vicepresidente','Sec. General']));

-- Daniel: Fundador permanente (y Presidente 2027). La cuenta de la sociedad queda como Presidencia oficial, que se entrega a cada nuevo presidente.
update public.miembros set cargo = 'Fundador', correo = null where id = 'm1' and usuario is null;
insert into public.miembros (id, nombre, correo, carrera, cargo, desde)
values ('mp', 'Presidencia SCEIME (cuenta oficial)', 'sceime.umsa@gmail.com', '—', 'Presidente', '2027-01-01')
on conflict (id) do nothing;

select id, nombre, correo, cargo from public.miembros order by id;
