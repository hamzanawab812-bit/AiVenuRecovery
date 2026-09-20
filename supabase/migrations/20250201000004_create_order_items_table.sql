create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null check (quantity > 0),
  unit_price numeric not null check (unit_price >= 0),
  total numeric not null check (total >= 0)
);

alter table public.order_items enable row level security;

create policy "Store owners can view their own order items"
  on public.order_items
  for select
  to authenticated
  using (
    exists (
      select 1 from public.orders
      join public.stores on stores.id = orders.store_id
      where orders.id = order_items.order_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can insert their own order items"
  on public.order_items
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.orders
      join public.stores on stores.id = orders.store_id
      where orders.id = order_items.order_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can update their own order items"
  on public.order_items
  for update
  to authenticated
  using (
    exists (
      select 1 from public.orders
      join public.stores on stores.id = orders.store_id
      where orders.id = order_items.order_id
        and stores.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.orders
      join public.stores on stores.id = orders.store_id
      where orders.id = order_items.order_id
        and stores.owner_id = auth.uid()
    )
  );

create policy "Store owners can delete their own order items"
  on public.order_items
  for delete
  to authenticated
  using (
    exists (
      select 1 from public.orders
      join public.stores on stores.id = orders.store_id
      where orders.id = order_items.order_id
        and stores.owner_id = auth.uid()
    )
  );
