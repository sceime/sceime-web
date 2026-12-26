-- Webmaster: cargo técnico fijo de la plataforma.
-- Quien está en esta tabla pasa todas las reglas, y ningún cargo puede editarlo ni quitarlo del panel.
create table if not exists public.webmaster (usuario uuid primary key references auth.users on delete cascade);
alter table public.webmaster enable row level security;
drop policy if exists "webmaster ver" on public.webmaster;
create policy "webmaster ver" on public.webmaster for select to authenticated using (true);
grant select on public.webmaster to authenticated;

create or replace function public.eswebmaster(u uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.webmaster where usuario = u)
$$;
create or replace function public.puede(cargos text[]) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(public.eswebmaster(auth.uid()) or public.micargo() = any(cargos), false)
$$;
grant execute on function public.eswebmaster(uuid) to authenticated;

drop policy if exists "miembros editar" on public.miembros;
create policy "miembros editar" on public.miembros for update to authenticated
  using (public.puede(array['Presidente']) and (public.eswebmaster(auth.uid()) or not public.eswebmaster(usuario)))
  with check (public.puede(array['Presidente']));
drop policy if exists "miembros quitar" on public.miembros;
create policy "miembros quitar" on public.miembros for delete to authenticated
  using (public.puede(array['Presidente']) and usuario is distinct from auth.uid() and not public.eswebmaster(usuario));

insert into public.webmaster (usuario) select usuario from public.miembros where id = 'm1' and usuario is not null on conflict do nothing;
select count(*) as webmaster from public.webmaster;
