create table public.customers (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  name text not null,
  email text not null,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(store_id, email)
);

alter table public.customers enable row level security;

create policy "Store owners can view their own customers"
  on public.customers
  for select
  to authenticated
  using (
    exists (
      select 1 from public.stores
      where stores.id = customers.store_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can insert their own customers"
  on public.customers
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.stores
      where stores.id = customers.store_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can update their own customers"
  on public.customers
  for update
  to authenticated
  using (
    exists (
      select 1 from public.stores
      where stores.id = customers.store_id
        and stores.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.stores
      where stores.id = customers.store_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can delete their own customers"
  on public.customers
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.stores
      where stores.id = customers.store_id
        and stores.owner_id = auth.uid()
    )
  );
