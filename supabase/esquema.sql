-- Base de datos del panel de la SCEIME (Supabase / Postgres).
-- Cada tabla tiene seguridad por filas (RLS): cada cargo solo lee y escribe lo suyo.
-- Los nombres propios no usan guion bajo; los que aparecen son de Postgres o Supabase.

create extension if not exists pgcrypto;

-- ---------- Tablas ----------
create table if not exists public.miembros (
  id text primary key default gen_random_uuid()::text,
  usuario uuid unique references auth.users(id) on delete set null,
  nombre text not null,
  correo text,
  carrera text not null default '—',
  cargo text not null default 'Socio' check (cargo in ('Presidente','Vicepresidente','Sec. General','Sec. Finanzas','Sec. Actas','Vocal 1','Vocal 2','Voluntario','Pasante','Socio')),
  desde date not null default current_date
);
create unique index if not exists miembroscorreo on public.miembros (lower(correo)) where correo is not null;

create table if not exists public.accesos (
  id text primary key default gen_random_uuid()::text,
  persona text not null, motivo text, entrada bigint not null, salida bigint, registro text,
  creado timestamptz not null default now()
);
create table if not exists public.turnos (
  id text primary key default gen_random_uuid()::text,
  persona text not null, fecha date not null default current_date, horas numeric not null check (horas > 0 and horas <= 24),
  tarea text, usuario uuid default auth.uid()
);
create table if not exists public.cursos (
  id text primary key default gen_random_uuid()::text,
  tipo text not null default 'Curso', titulo text not null, fecha date, cupos int not null default 20,
  inscritos int not null default 0, precio numeric not null default 0, estado text not null default 'Borrador'
);
create table if not exists public.pagos (
  id text primary key default gen_random_uuid()::text,
  persona text not null, concepto text not null, monto numeric not null check (monto >= 0),
  fecha date not null default current_date, estado text not null default 'Pendiente' check (estado in ('Pendiente','Aprobado','Rechazado'))
);
create table if not exists public.equipos (
  id text primary key default gen_random_uuid()::text,
  nombre text not null, tipo text, estado text not null default 'Disponible', reservas jsonb not null default '[]'::jsonb
);
create table if not exists public.avisos (
  id text primary key default gen_random_uuid()::text,
  titulo text not null, texto text, fecha date not null default current_date, publicado boolean not null default false
);
create table if not exists public.actas (
  id text primary key default gen_random_uuid()::text,
  fecha date not null default current_date, tema text not null, asistentes int not null default 0, acuerdos text
);
create table if not exists public.actividad (
  id bigint generated always as identity primary key,
  t bigint not null, quien text not null, que text not null
);

-- ---------- Cargo del usuario que consulta ----------
create or replace function public.micargo() returns text
language sql stable security definer set search_path = public as $$
  select cargo from public.miembros where usuario = auth.uid() limit 1
$$;
create or replace function public.puede(cargos text[]) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.micargo() = any(cargos), false)
$$;

-- ---------- Enlace de la cuenta al confirmar el correo ----------
-- Si el correo confirmado ya figura en miembros (p. ej. la directiva), la cuenta toma ese cargo.
-- Si no, entra como Socio sin permisos. Solo se enlaza con el correo CONFIRMADO, para que nadie se haga pasar por otro.
create or replace function public.vincularusuario() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.email_confirmed_at is null then return new; end if;
  if tg_op = 'UPDATE' and old.email_confirmed_at is not null then return new; end if;
  if exists (select 1 from public.miembros where usuario = new.id) then return new; end if;
  update public.miembros set usuario = new.id
    where usuario is null and correo is not null and lower(correo) = lower(new.email);
  if not found then
    insert into public.miembros (usuario, nombre, correo, cargo)
    values (new.id, coalesce(nullif(new.raw_user_meta_data->>'nombre', ''), split_part(new.email, '@', 1)), new.email, 'Socio');
  end if;
  return new;
end $$;
drop trigger if exists alconfirmar on auth.users;
create trigger alconfirmar after insert or update of email_confirmed_at on auth.users
  for each row execute function public.vincularusuario();

-- ---------- Seguridad por filas ----------
alter table public.miembros enable row level security;
alter table public.accesos enable row level security;
alter table public.turnos enable row level security;
alter table public.cursos enable row level security;
alter table public.pagos enable row level security;
alter table public.equipos enable row level security;
alter table public.avisos enable row level security;
alter table public.actas enable row level security;
alter table public.actividad enable row level security;

-- Miembros: cada uno ve su fila; Presidencia, Vicepresidencia y Secretaría General ven a todos.
-- Solo el Presidente cambia cargos o quita miembros; Secretaría General puede agregar socios.
drop policy if exists "miembros ver" on public.miembros;
create policy "miembros ver" on public.miembros for select to authenticated
  using (usuario = auth.uid() or public.puede(array['Presidente','Vicepresidente','Sec. General']));
drop policy if exists "miembros agregar" on public.miembros;
create policy "miembros agregar" on public.miembros for insert to authenticated
  with check (public.puede(array['Presidente']) or (public.puede(array['Sec. General']) and cargo = 'Socio'));
drop policy if exists "miembros editar" on public.miembros;
create policy "miembros editar" on public.miembros for update to authenticated
  using (public.puede(array['Presidente'])) with check (public.puede(array['Presidente']));
drop policy if exists "miembros quitar" on public.miembros;
create policy "miembros quitar" on public.miembros for delete to authenticated
  using (public.puede(array['Presidente']) and usuario is distinct from auth.uid());

drop policy if exists "accesos" on public.accesos;
create policy "accesos" on public.accesos for all to authenticated
  using (public.puede(array['Presidente','Vicepresidente','Vocal 1','Voluntario','Pasante']))
  with check (public.puede(array['Presidente','Vicepresidente','Vocal 1','Voluntario','Pasante']));

drop policy if exists "turnos ver" on public.turnos;
create policy "turnos ver" on public.turnos for select to authenticated
  using (usuario = auth.uid() or public.puede(array['Presidente','Vicepresidente']));
drop policy if exists "turnos agregar" on public.turnos;
create policy "turnos agregar" on public.turnos for insert to authenticated
  with check (public.puede(array['Presidente','Vicepresidente']) or (usuario = auth.uid() and public.puede(array['Voluntario','Pasante'])));
drop policy if exists "turnos editar" on public.turnos;
create policy "turnos editar" on public.turnos for update to authenticated
  using (public.puede(array['Presidente','Vicepresidente'])) with check (public.puede(array['Presidente','Vicepresidente']));
drop policy if exists "turnos quitar" on public.turnos;
create policy "turnos quitar" on public.turnos for delete to authenticated
  using (public.puede(array['Presidente','Vicepresidente']));

drop policy if exists "cursos ver" on public.cursos;
create policy "cursos ver" on public.cursos for select to anon, authenticated
  using (estado <> 'Borrador' or public.puede(array['Presidente','Vicepresidente','Sec. General','Sec. Finanzas','Vocal 2']));
drop policy if exists "cursos gestionar" on public.cursos;
create policy "cursos gestionar" on public.cursos for all to authenticated
  using (public.puede(array['Presidente','Vicepresidente','Sec. General','Sec. Finanzas','Vocal 2']))
  with check (public.puede(array['Presidente','Vicepresidente','Sec. General','Sec. Finanzas','Vocal 2']));

drop policy if exists "pagos" on public.pagos;
create policy "pagos" on public.pagos for all to authenticated
  using (public.puede(array['Presidente','Vicepresidente','Sec. Finanzas']))
  with check (public.puede(array['Presidente','Vicepresidente','Sec. Finanzas']));

drop policy if exists "equipos" on public.equipos;
create policy "equipos" on public.equipos for all to authenticated
  using (public.puede(array['Presidente','Vicepresidente','Vocal 1']))
  with check (public.puede(array['Presidente','Vicepresidente','Vocal 1']));

drop policy if exists "avisos ver" on public.avisos;
create policy "avisos ver" on public.avisos for select to anon, authenticated
  using (publicado or public.puede(array['Presidente','Vicepresidente','Sec. General','Vocal 2']));
drop policy if exists "avisos gestionar" on public.avisos;
create policy "avisos gestionar" on public.avisos for all to authenticated
  using (public.puede(array['Presidente','Vicepresidente','Sec. General','Vocal 2']))
  with check (public.puede(array['Presidente','Vicepresidente','Sec. General','Vocal 2']));

drop policy if exists "actas" on public.actas;
create policy "actas" on public.actas for all to authenticated
  using (public.puede(array['Presidente','Vicepresidente','Sec. General','Sec. Actas']))
  with check (public.puede(array['Presidente','Vicepresidente','Sec. General','Sec. Actas']));

drop policy if exists "actividad ver" on public.actividad;
create policy "actividad ver" on public.actividad for select to authenticated
  using (public.puede(array['Presidente','Vicepresidente']));
drop policy if exists "actividad anotar" on public.actividad;
create policy "actividad anotar" on public.actividad for insert to authenticated
  with check (coalesce(public.micargo(), 'Socio') <> 'Socio');

-- ---------- Permisos de la API ----------
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.miembros, public.accesos, public.turnos, public.cursos, public.pagos, public.equipos, public.avisos, public.actas to authenticated;
grant select, insert on public.actividad to authenticated;
grant select on public.cursos, public.avisos to anon;
grant execute on function public.micargo(), public.puede(text[]) to anon, authenticated;

-- ---------- Datos oficiales: Mesa Directiva 2027 (Acta del 11/12/2026) ----------
-- El Presidente entra con el correo de la sociedad; los demás correos los anota el Presidente en el panel.
insert into public.miembros (id, nombre, correo, carrera, cargo, desde) values
  ('m1', 'Daniel Valle Julian', 'sceime.umsa@gmail.com', 'MTR', 'Presidente', '2027-01-01'),
  ('m2', 'José Fernando Carvajal Zambrana', null, '—', 'Vicepresidente', '2027-01-01'),
  ('m3', 'Eva Luna Gutiérrez', null, '—', 'Sec. General', '2027-01-01'),
  ('m4', 'Alex Tito Condori Calle', null, '—', 'Sec. Finanzas', '2027-01-01'),
  ('m5', 'Brian Andrade', null, '—', 'Sec. Actas', '2027-01-01'),
  ('m6', 'Isabel Gerónima Mujica Yujra', null, '—', 'Vocal 1', '2027-01-01'),
  ('m7', 'Fabricio Álvarez', null, '—', 'Vocal 2', '2027-01-01')
on conflict (id) do nothing;

insert into public.actas (id, fecha, tema, asistentes, acuerdos) values
  ('ac1', '2026-12-11', 'Elección de la Mesa Directiva 2027', 0,
   'Presidente: Daniel Valle Julian (9 votos frente a 5). Vicepresidente: José Fernando Carvajal Zambrana (9 frente a 6). Secretaria General: Eva Luna Gutiérrez (11 frente a 5). Secretario de Actas: Brian Andrade (7 votos). Secretario de Finanzas: Alex Tito Condori Calle (único postulante). Vocales: Fabricio Álvarez e Isabel Gerónima Mujica Yujra (únicos postulantes). Visto bueno: Ing. José Antonio Siñani Vilte, Director a.i. del IIME.')
on conflict (id) do nothing;
