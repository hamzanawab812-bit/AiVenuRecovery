alter table public.stores
  add column if not exists logo text,
  add column if not exists hero_title text default '',
  add column if not exists hero_description text default '';
