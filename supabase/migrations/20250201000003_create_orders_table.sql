create table public.orders (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  status text not null default 'pending',
  payment_status text not null default 'simulated',
  subtotal numeric not null default 0 check (subtotal >= 0),
  shipping numeric not null default 0 check (shipping >= 0),
  total numeric not null default 0 check (total >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Store owners can view their own orders"
  on public.orders
  for select
  to authenticated
  using (
    exists (
      select 1 from public.stores
      where stores.id = orders.store_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can insert their own orders"
  on public.orders
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.stores
      where stores.id = orders.store_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can update their own orders"
  on public.orders
  for update
  to authenticated
  using (
    exists (
      select 1 from public.stores
      where stores.id = orders.store_id
        and stores.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.stores
      where stores.id = orders.store_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can delete their own orders"
  on public.orders
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.stores
      where stores.id = orders.store_id
        and stores.owner_id = auth.uid()
    )
  );
