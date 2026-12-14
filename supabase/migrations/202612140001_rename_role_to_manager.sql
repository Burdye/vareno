begin;

-- Rename the application role while preserving every user's existing access.
do $$
declare
  constraint_row record;
  function_row record;
  policy_row record;
  role_targets text;
  policy_sql text;
begin
  -- Temporarily remove checks that only allow the old role name.
  for constraint_row in
    select conname
    from pg_constraint
    where conrelid = 'public.profiles'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) like '%Pemilik%'
  loop
    execute format('alter table public.profiles drop constraint %I', constraint_row.conname);
  end loop;

  -- Update all stored public functions that enforce or describe the role.
  for function_row in
    select p.oid, pg_get_functiondef(p.oid) as definition
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.prokind = 'f'
      and pg_get_functiondef(p.oid) like '%Pemilik%'
  loop
    execute replace(function_row.definition, 'Pemilik', 'Manager');
  end loop;

  -- Update row-level security expressions without changing policy behavior.
  for policy_row in
    select schemaname, tablename, policyname, permissive, roles, cmd,
      replace(qual, 'Pemilik', 'Manager') as qual,
      replace(with_check, 'Pemilik', 'Manager') as with_check
    from pg_policies
    where schemaname = 'public'
      and (coalesce(qual, '') like '%Pemilik%' or coalesce(with_check, '') like '%Pemilik%')
  loop
    execute format('drop policy %I on %I.%I', policy_row.policyname, policy_row.schemaname, policy_row.tablename);
    select string_agg(quote_ident(role_name::text), ', ')
      into role_targets
      from unnest(policy_row.roles) as role_item(role_name);

    policy_sql := format(
      'create policy %I on %I.%I as %s for %s to %s',
      policy_row.policyname,
      policy_row.schemaname,
      policy_row.tablename,
      policy_row.permissive,
      policy_row.cmd,
      role_targets
    );
    if policy_row.qual is not null then
      policy_sql := policy_sql || format(' using (%s)', policy_row.qual);
    end if;
    if policy_row.with_check is not null then
      policy_sql := policy_sql || format(' with check (%s)', policy_row.with_check);
    end if;
    execute policy_sql;
  end loop;

  update public.profiles set role = 'Manager' where role = 'Pemilik';

  alter table public.profiles drop constraint if exists profiles_role_check;
  alter table public.profiles add constraint profiles_role_check
    check (role in ('Manager', 'Admin', 'Pengadaan', 'Gudang', 'Produksi', 'Penjualan', 'Keuangan'));
end;
$$;

commit;
