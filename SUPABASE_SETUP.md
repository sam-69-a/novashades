# Supabase admin setup

The site uses Supabase Auth for admin sign-in and Postgres Row Level Security (RLS) for authorization. The frontend uses only the project's publishable key. Never add a service-role key or database password to frontend variables.

## 1. Create the Supabase project

Create a project in Supabase, then copy its **Project URL** and **publishable key** from the project API settings. Set these in the deployment environment as:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

For local development, copy `.env.example` to `.env.local` and fill in those two values. `.env.local` is ignored by Git.

## 2. Apply the database migration

In the Supabase SQL Editor, run [`supabase/migrations/20261211000100_shared_admin_auth.sql`](supabase/migrations/20261211000100_shared_admin_auth.sql). It creates:

- `site_config`, publicly readable for rendering the website and writable only by an allow-listed admin.
- `site_admins`, where an authenticated user can read only their own membership. No client can insert or promote an admin.
- RLS policies that enforce the rules in the database, including when someone calls the Data API directly.

## 3. Create and allow-list the first admin

In Supabase **Authentication → Users**, invite the admin email or create the user from the dashboard. Keep public sign-ups disabled. Then run this query in the SQL Editor, replacing the email with the invited user's exact email:

```sql
insert into public.site_admins (user_id)
select id
from auth.users
where lower(email) = lower('ADMIN_EMAIL_HERE')
on conflict (user_id) do nothing;
```

The email must match an existing Supabase Auth user. The dashboard or Supabase's password recovery flow manages passwords; the website has no public registration form.

## 4. Deploy and sign in

Set both `VITE_SUPABASE_*` variables in the Lovable/deployment environment, redeploy, and open `/admin`. Sign in with the invited account. The admin page can update the shared phone, email, service area, availability, and homepage hero copy.

Sessions use Supabase's SSR-compatible cookie storage. The database remains the security boundary: `site_config` updates require the authenticated user's ID to exist in `site_admins`. UI checks are only for presentation; RLS enforces authorization.

## Admin access changes

To grant access, insert an existing user's UUID into `public.site_admins` from the SQL Editor. To revoke access, delete that row. Do not expose credentials or run admin SQL from the browser.
