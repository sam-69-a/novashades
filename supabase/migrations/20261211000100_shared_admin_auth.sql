create table if not exists public.site_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  granted_at timestamptz not null default now()
);

alter table public.site_admins enable row level security;
revoke all on table public.site_admins from anon, authenticated;
grant select on table public.site_admins to authenticated;

drop policy if exists "Admins can read their own membership" on public.site_admins;
create policy "Admins can read their own membership"
  on public.site_admins
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create table if not exists public.site_config (
  id text primary key check (id = 'main'),
  config jsonb not null check (jsonb_typeof(config) = 'object'),
  updated_at timestamptz not null default now()
);

alter table public.site_config enable row level security;
revoke all on table public.site_config from anon, authenticated;
grant select on table public.site_config to anon, authenticated;
grant update (config) on table public.site_config to authenticated;

drop policy if exists "Anyone can read public site config" on public.site_config;
create policy "Anyone can read public site config"
  on public.site_config
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can update site config" on public.site_config;
create policy "Admins can update site config"
  on public.site_config
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.site_admins
      where user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.site_admins
      where user_id = (select auth.uid())
    )
  );

create or replace function public.touch_site_config_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.touch_site_config_updated_at() from public, anon, authenticated;

drop trigger if exists site_config_touch_updated_at on public.site_config;
create trigger site_config_touch_updated_at
  before update on public.site_config
  for each row execute function public.touch_site_config_updated_at();

insert into public.site_config (id, config)
values (
  'main',
  '{
    "phone": "0700 377 733",
    "email": "novashades@gmail.com",
    "address": "Serving clients across Kenya",
    "hours": "Reach out any time - we book site visits 7 days a week.",
    "heroTag": "Kenya''s Premium Fabricators",
    "heroTitleA": "Shades, Fencing, Gates & Steelwork.",
    "heroTitleB": "Fabricated for every corner of Kenya.",
    "heroDescription": "Nova Shades & Fabricators designs and installs cantilever & curved car shades, tensile canopies, clearview fencing, modern gates, doors, windows, in-house stairs and balcony grills for clients across Kenya."
  }'::jsonb
)
on conflict (id) do nothing;
