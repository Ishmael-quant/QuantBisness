begin;

alter table public.admin_users
  add column if not exists role text not null default 'admin';

alter table public.admin_users
  drop constraint if exists admin_users_role_check;

alter table public.admin_users
  add constraint admin_users_role_check
  check (role in ('owner', 'admin'));

do $$
begin
  if not exists (
    select 1
    from public.admin_users
    where role = 'owner'
  ) then
    update public.admin_users
    set role = 'owner'
    where user_id = (
      select user_id
      from public.admin_users
      order by created_at, user_id
      limit 1
    );
  end if;
end;
$$;

create unique index if not exists admin_users_single_owner_idx
  on public.admin_users (role)
  where role = 'owner';

create or replace function public.is_primary_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
      and role = 'owner'
  );
$$;

create or replace function public.get_admin_team()
returns table (
  user_id uuid,
  email text,
  role text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_primary_admin() then
    raise exception 'Only the primary admin can view the admin team'
      using errcode = '42501';
  end if;

  return query
  select admins.user_id, users.email::text, admins.role, admins.created_at
  from public.admin_users as admins
  join auth.users as users on users.id = admins.user_id
  order by case when admins.role = 'owner' then 0 else 1 end,
           admins.created_at,
           users.email;
end;
$$;

create or replace function public.add_admin_by_email(p_email text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_user_id uuid;
begin
  if not public.is_primary_admin() then
    raise exception 'Only the primary admin can add admins'
      using errcode = '42501';
  end if;

  if nullif(pg_catalog.btrim(p_email), '') is null then
    raise exception 'Enter the email address of an existing account'
      using errcode = '22023';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(86321044);

  select users.id
  into target_user_id
  from auth.users as users
  where pg_catalog.lower(users.email) = pg_catalog.lower(pg_catalog.btrim(p_email))
  limit 1;

  if target_user_id is null then
    raise exception 'No account was found for that email address'
      using errcode = 'P0002';
  end if;

  if exists (
    select 1
    from public.admin_users
    where user_id = target_user_id
  ) then
    raise exception 'That account is already an admin'
      using errcode = '23505';
  end if;

  if (
    select count(*)
    from public.admin_users
    where role = 'admin'
  ) >= 3 then
    raise exception 'The primary admin can add up to three other admins'
      using errcode = '54000';
  end if;

  insert into public.admin_users (user_id, role)
  values (target_user_id, 'admin');
end;
$$;

create or replace function public.remove_admin(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_primary_admin() then
    raise exception 'Only the primary admin can remove admins'
      using errcode = '42501';
  end if;

  if p_user_id = (select auth.uid()) then
    raise exception 'The primary admin cannot remove their own account'
      using errcode = '22023';
  end if;

  delete from public.admin_users
  where user_id = p_user_id
    and role = 'admin';

  if not found then
    raise exception 'That admin account was not found'
      using errcode = 'P0002';
  end if;
end;
$$;

drop policy if exists "Users can view their own admin role" on public.admin_users;
create policy "Users can view their own admin role"
  on public.admin_users for select to authenticated
  using (
    user_id = (select auth.uid())
    or (select public.is_primary_admin())
  );

revoke all on function public.is_primary_admin() from public, anon;
revoke all on function public.get_admin_team() from public, anon;
revoke all on function public.add_admin_by_email(text) from public, anon;
revoke all on function public.remove_admin(uuid) from public, anon;
grant execute on function public.is_primary_admin() to authenticated;
grant execute on function public.get_admin_team() to authenticated;
grant execute on function public.add_admin_by_email(text) to authenticated;
grant execute on function public.remove_admin(uuid) to authenticated;

commit;
