# Technical Setup

## Requirements

- A Supabase project.
- A local web server or static hosting over HTTPS.

## Supabase setup

1. Create a Supabase project and open its SQL Editor.
2. Run [`supabase/schema.sql`](./supabase/schema.sql), then [`supabase/account-features.sql`](./supabase/account-features.sql) to add the supplier directory.
3. For an existing installation, run [`supabase/budget-tiers.sql`](./supabase/budget-tiers.sql) and [`supabase/kenyan-provinces.sql`](./supabase/kenyan-provinces.sql), if needed, before the seeds. The budget migration updates legacy tier values and replaces the old constraint.
4. Run [`supabase/kenyan-business-ideas.sql`](./supabase/kenyan-business-ideas.sql) and [`supabase/kenyan-supplier-directory.sql`](./supabase/kenyan-supplier-directory.sql). The idea seed is safe to rerun and adds newly published catalog ideas without duplicating existing slugs.
5. Run [`supabase/member-access-simplification.sql`](./supabase/member-access-simplification.sql). It adds missing setup and image-attribution columns, limits anonymous idea queries to public listing fields, and disables access to legacy marketplace and insight endpoints.
6. Run [`supabase/kenyan-business-idea-images.sql`](./supabase/kenyan-business-idea-images.sql) to populate idea image URLs and attributions.
7. Run [`supabase/idea-setup-guides.sql`](./supabase/idea-setup-guides.sql) to add tailored setup guides. It preserves existing admin notes and can be rerun safely.

On an existing project, run the updated `account-features.sql` first, then `kenyan-business-ideas.sql` to add new catalog ideas, followed by `member-access-simplification.sql`, `kenyan-business-idea-images.sql`, and `idea-setup-guides.sql`.

## Authentication and administrator access

1. Enable email/password authentication in Supabase.
2. Copy the project URL and anon/public key into `SUPABASE_URL` and `SUPABASE_ANON_KEY` in [`supabase-config.js`](./supabase-config.js). The anon key is intended for browser use; never put a service-role key in the site.
3. Create an account on [`account.html`](./account.html).
4. Grant that account administrator access in the Supabase SQL Editor:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'your-admin-email@example.com'
   on conflict (user_id) do nothing;
   ```

5. Manage ideas through [`admin.html`](./admin.html). The admin page is separate from the public site navigation, but uses the same hosting project and Supabase authentication.

## Deployment

- Set the Supabase Auth site URL to your local or deployed site.
- Serve the site over localhost or HTTPS.
- Deploy the static site to the configured hosting provider.
- [`robots.txt`](./robots.txt) and [`sitemap.xml`](./sitemap.xml) provide crawler guidance and the public-page sitemap.

Search text and filter activity are not recorded. The legacy marketplace and market-insight SQL files are no longer part of setup; the cleanup migration revokes access to their database objects but leaves existing rows in place.
