begin;

alter table public.profiles
  add column if not exists email text;

update public.profiles as profile
set email = auth_user.email
from auth.users as auth_user
where profile.id = auth_user.id
  and profile.email is distinct from auth_user.email;

create or replace function public.populate_profile_email_from_auth()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  select auth_user.email into new.email
  from auth.users as auth_user
  where auth_user.id = new.id;
  return new;
end;
$$;

drop trigger if exists populate_profile_email_from_auth on public.profiles;
create trigger populate_profile_email_from_auth
  before insert on public.profiles
  for each row execute function public.populate_profile_email_from_auth();

create or replace function public.sync_profile_email_from_auth()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.profiles
  set email = new.email
  where id = new.id
    and email is distinct from new.email;
  return new;
end;
$$;

drop trigger if exists sync_profile_email_from_auth on auth.users;
create trigger sync_profile_email_from_auth
  after update of email on auth.users
  for each row execute function public.sync_profile_email_from_auth();

commit;
