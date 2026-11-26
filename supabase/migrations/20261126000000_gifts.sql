-- Kid Quest Fundraiser: the gift list and who can do what.
--
-- Anyone with the link can:  add a PLEDGED gift, read the wall, read the totals.
-- Only a parent (listed in `admins`) can: see everything, confirm a gift, remove a gift.
-- Card gifts (optional):     added as CONFIRMED by a Stripe webhook using the service key.
--
-- Parents are added by `npm run setup` (scripts/setup-and-check.mjs), using ADMIN_EMAIL.

create table public.gifts (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 40),
  amount integer not null check (amount between 1 and 5000),
  activity_id text not null check (activity_id ~ '^[a-z0-9-]{1,40}$'),
  method text not null check (method in ('card', 'cashapp', 'venmo', 'zelle')),
  status text not null default 'pledged' check (status in ('pledged', 'confirmed')),
  show_amount boolean not null default true,
  message text check (message is null or char_length(message) <= 80),
  created_at timestamptz not null default now()
);

create table public.admins (
  email text primary key check (email = lower(email))
);

alter table public.gifts enable row level security;
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.admins where email = lower(coalesce(auth.jwt() ->> 'email', '')))
$$;

create policy "anyone can pledge" on public.gifts
  for insert to anon, authenticated
  with check (status = 'pledged' and method <> 'card');

create policy "parent reads everything" on public.gifts
  for select to authenticated using (public.is_admin());

create policy "parent confirms" on public.gifts
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "parent removes" on public.gifts
  for delete to authenticated using (public.is_admin());

-- Public wall: hides the amount when the giver asked to.
create view public.wall as
  select id, name,
         case when show_amount then amount end as amount,
         show_amount, activity_id, status, message, created_at
  from public.gifts;

-- Public totals for the progress bars. Hidden amounts still count (givers are told this).
create view public.totals as
  select activity_id,
         coalesce(sum(amount) filter (where status = 'confirmed'), 0)::int as confirmed,
         coalesce(sum(amount) filter (where status = 'pledged'), 0)::int as pledged
  from public.gifts
  group by activity_id;

-- Privileges. Simple views are auto-updatable and run as their owner, so they must be
-- read-only for visitors, or anyone could edit gifts through `wall`.
revoke all on public.wall, public.totals from anon, authenticated;
grant select on public.wall, public.totals to anon, authenticated;

revoke all on public.gifts from anon, authenticated;
grant insert on public.gifts to anon;
grant select, insert, update, delete on public.gifts to authenticated;

revoke all on public.admins from anon, authenticated;
