# Technical Setup

## Requirements

- A Supabase project.
- A local web server or static hosting over HTTPS.

## Supabase setup

1. Create a Supabase project and open its SQL Editor.
2. Run [`supabase/schema.sql`](./supabase/schema.sql), then [`supabase/account-features.sql`](./supabase/account-features.sql) to add the supplier directory.
3. Run [`supabase/admin-management.sql`](./supabase/admin-management.sql) to enable primary-admin and admin roles. On an existing installation, it promotes the earliest existing admin to primary admin if no owner is set.
4. For an existing installation, run [`supabase/budget-tiers.sql`](./supabase/budget-tiers.sql) and [`supabase/kenyan-provinces.sql`](./supabase/kenyan-provinces.sql), if needed, before the seeds. The budget migration updates legacy tier values and replaces the old constraint.
5. Run [`supabase/kenyan-business-ideas.sql`](./supabase/kenyan-business-ideas.sql) and [`supabase/kenyan-supplier-directory.sql`](./supabase/kenyan-supplier-directory.sql). The idea seed is safe to rerun and adds newly published catalog ideas without duplicating existing slugs.
6. Run [`supabase/member-access-simplification.sql`](./supabase/member-access-simplification.sql). It adds missing setup and image-attribution columns, limits anonymous idea queries to public listing fields, and disables access to legacy marketplace and insight endpoints.
7. Run [`supabase/kenyan-business-idea-images.sql`](./supabase/kenyan-business-idea-images.sql) to populate idea image URLs and attributions.
8. Run [`supabase/idea-setup-guides.sql`](./supabase/idea-setup-guides.sql) to add tailored setup guides. It preserves existing admin notes and can be rerun safely.

On an existing project, run the updated `account-features.sql` and [`admin-management.sql`](./supabase/admin-management.sql) before the idea seed. Then run `kenyan-business-ideas.sql`, `member-access-simplification.sql`, `kenyan-business-idea-images.sql`, and `idea-setup-guides.sql` as needed.

## Authentication and administrator access

1. Enable email/password authentication in Supabase.
2. Copy the project URL and anon/public key into `SUPABASE_URL` and `SUPABASE_ANON_KEY` in [`supabase-config.js`](./supabase-config.js). The anon key is intended for browser use; never put a service-role key in the site.
3. Create an account on [`account.html`](./account.html).
4. On a new project, grant your own account primary-admin access in the Supabase SQL Editor:

   ```sql
   insert into public.admin_users (user_id, role)
   select id, 'owner' from auth.users where email = 'your-admin-email@example.com'
   on conflict (user_id) do update set role = 'owner';
   ```

   On an older project, the migration promotes the earliest existing admin automatically. Verify that this is your account before granting anyone else admin access. If the migration promoted another existing admin, transfer ownership to your existing admin account:

   ```sql
   do $$
   declare
     target_user_id uuid;
   begin
     select id into target_user_id
     from auth.users
     where email = 'your-admin-email@example.com';

     if target_user_id is null or not exists (
       select 1 from public.admin_users where user_id = target_user_id
     ) then
       raise exception 'The selected account must already be an admin';
     end if;

     update public.admin_users set role = 'admin' where role = 'owner';
     update public.admin_users set role = 'owner' where user_id = target_user_id;
   end;
   $$;
   ```

5. Manage ideas through [`admin.html`](./admin.html). Admins can add, edit, approve, and reject ideas. Approved and rejected ideas are hidden from the default lists 12 days after review, but remain available through admin search; pending ideas stay visible. The primary admin can add up to three other existing accounts as admins and remove their access.

## Deployment

- Set the Supabase Auth site URL to your local or deployed site.
- Serve the site over localhost or HTTPS.
- Deploy the static site to the configured hosting provider.
- [`robots.txt`](./robots.txt) and [`sitemap.xml`](./sitemap.xml) provide crawler guidance and the public-page sitemap.

Search text and filter activity are not recorded. The legacy marketplace and market-insight SQL files are no longer part of setup; the cleanup migration revokes access to their database objects but leaves existing rows in place.
