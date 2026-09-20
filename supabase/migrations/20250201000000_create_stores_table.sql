create table public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  slug text not null unique,
  description text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.stores enable row level security;

create policy "Users can view their own store"
  on public.stores
  for select
  to authenticated
  using (auth.uid() = owner_id);

create policy "Users can insert their own store"
  on public.stores
  for insert
  to authenticated
  with check (auth.uid() = owner_id);

create policy "Users can update their own store"
  on public.stores
  for update
  to authenticated
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Public can view active store products"
  on public.stores
  for select
  to anon, authenticated
  using (true);
