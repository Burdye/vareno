begin;

create or replace function public.has_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    public.current_user_role() = 'Admin'
    or public.current_user_role() = any(allowed_roles),
    false
  );
$$;

-- Admin has broad operational access, but owner-level profile management stays exclusive to Pemilik.
drop policy if exists "owner creates profiles" on public.profiles;
create policy "owner creates profiles" on public.profiles for insert to authenticated
  with check (public.current_user_role() = 'Pemilik');

drop policy if exists "owner updates profiles" on public.profiles;
create policy "owner updates profiles" on public.profiles for update to authenticated
  using (public.current_user_role() = 'Pemilik')
  with check (public.current_user_role() = 'Pemilik');

commit;
