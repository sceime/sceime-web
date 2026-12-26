-- Cargos 2027: ya no hay voluntarios ni pasantes, todos son socios. La primera directiva queda como fundadora de la página web.
alter table public.miembros add column if not exists fundador boolean not null default false;
update public.miembros set cargo = 'Presidente' where cargo not in ('Presidente','Vicepresidente','Sec. General','Sec. Finanzas','Sec. Actas','Vocal 1','Vocal 2','Voluntario','Pasante','Socio');
update public.miembros set cargo = 'Socio' where cargo in ('Voluntario','Pasante');
alter table public.miembros drop constraint if exists miembros_cargo_check;
alter table public.miembros drop constraint if exists miembroscargo;
alter table public.miembros add constraint miembroscargo check (cargo in ('Presidente','Vicepresidente','Sec. General','Sec. Finanzas','Sec. Actas','Vocal 1','Vocal 2','Socio'));
update public.miembros set fundador = true where id in ('m1','m2','m3','m4','m5','m6','m7');

-- Los socios hacen los turnos del aula: ven la lista, registran a quien no está y anotan entradas.
drop policy if exists "miembros ver" on public.miembros;
create policy "miembros ver" on public.miembros for select to authenticated
  using (usuario = auth.uid() or public.puede(array['Presidente','Vicepresidente','Sec. General','Vocal 1','Socio']));
drop policy if exists "miembros agregar" on public.miembros;
create policy "miembros agregar" on public.miembros for insert to authenticated
  with check (public.puede(array['Presidente']) or (public.puede(array['Vicepresidente','Sec. General','Vocal 1','Socio']) and cargo = 'Socio' and not fundador));
drop policy if exists "miembros editar" on public.miembros;
create policy "miembros editar" on public.miembros for update to authenticated
  using (public.puede(array['Presidente'])) with check (public.puede(array['Presidente']));
drop policy if exists "miembros quitar" on public.miembros;
create policy "miembros quitar" on public.miembros for delete to authenticated
  using (public.puede(array['Presidente']) and usuario is distinct from auth.uid());

drop policy if exists "accesos" on public.accesos;
create policy "accesos" on public.accesos for all to authenticated
  using (public.puede(array['Presidente','Vicepresidente','Vocal 1','Socio']))
  with check (public.puede(array['Presidente','Vicepresidente','Vocal 1','Socio']));
drop policy if exists "turnos agregar" on public.turnos;
create policy "turnos agregar" on public.turnos for insert to authenticated
  with check (public.puede(array['Presidente','Vicepresidente']) or (usuario = auth.uid() and public.puede(array['Socio'])));
drop policy if exists "actividad anotar" on public.actividad;
create policy "actividad anotar" on public.actividad for insert to authenticated
  with check (public.micargo() is not null);

select id, nombre, cargo, fundador from public.miembros order by id;
