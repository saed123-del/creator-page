-- =====================================================================
-- Creator Page: database setup
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- It is safe to run more than once.
-- =====================================================================

-- 1. PRODUCTS TABLE ----------------------------------------------------
create table if not exists public.products (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  slug             text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  name             text not null check (char_length(name) between 2 and 100),
  description      text not null check (char_length(description) between 10 and 3000),
  price            numeric(12, 2) not null check (price >= 0 and price < 10000000000),
  currency         text not null check (currency ~ '^[A-Z]{3}$'),
  product_type     text not null check (product_type in ('physical', 'digital')),
  purchase_method  text not null check (purchase_method in ('whatsapp', 'payment_link', 'contact')),
  whatsapp_number  text check (whatsapp_number is null or whatsapp_number ~ '^[0-9]{7,15}$'),
  checkout_url     text check (checkout_url is null or checkout_url ~* '^https?://'),
  contact_email    text check (contact_email is null or char_length(contact_email) <= 200),
  seller_name      text not null check (char_length(seller_name) between 2 and 80),
  instagram_url    text check (instagram_url is null or instagram_url ~* '^https?://'),
  tiktok_url       text check (tiktok_url is null or tiktok_url ~* '^https?://'),
  youtube_url      text check (youtube_url is null or youtube_url ~* '^https?://'),
  website_url      text check (website_url is null or website_url ~* '^https?://'),
  image_path       text not null,
  view_count       integer not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  -- the chosen purchase method must have what it needs
  constraint whatsapp_needs_number check (purchase_method <> 'whatsapp' or whatsapp_number is not null),
  constraint link_needs_url check (purchase_method <> 'payment_link' or checkout_url is not null)
);

create index if not exists products_user_id_idx on public.products (user_id, created_at desc);

-- keep updated_at fresh on every edit
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at before update on public.products
  for each row execute function public.set_updated_at();

-- Table permissions. Newer Supabase projects don't grant these automatically.
-- Row Level Security (below) still decides WHICH rows each person can touch.
grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

-- 2. SECURITY RULES (Row Level Security) ------------------------------
-- Anyone may READ product pages (they are public sales pages).
-- Only the owner may create, change or delete their own products.
alter table public.products enable row level security;

drop policy if exists "Product pages are public" on public.products;
create policy "Product pages are public" on public.products
  for select using (true);

drop policy if exists "Owners create products" on public.products;
create policy "Owners create products" on public.products
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Owners update products" on public.products;
create policy "Owners update products" on public.products
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Owners delete products" on public.products;
create policy "Owners delete products" on public.products
  for delete to authenticated using ((select auth.uid()) = user_id);

-- 3. PAGE VIEW COUNTER ------------------------------------------------
-- Visitors can't edit products, so this small function is the only way
-- to add +1 to a page's view count. It can do nothing else.
create or replace function public.increment_product_view(p_slug text) returns void
language sql security definer set search_path = '' as $$
  update public.products set view_count = view_count + 1 where slug = p_slug;
$$;

revoke all on function public.increment_product_view(text) from public;
grant execute on function public.increment_product_view(text) to anon, authenticated;

-- 4. IMAGE STORAGE ----------------------------------------------------
-- A public bucket for product photos: max 5 MB, images only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Each user may only upload/replace/delete files inside their own folder
-- (folder name = their user id). Everyone can view images.
drop policy if exists "Users upload own product images" on storage.objects;
create policy "Users upload own product images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Users update own product images" on storage.objects;
create policy "Users update own product images" on storage.objects
  for update to authenticated
  using (bucket_id = 'product-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

drop policy if exists "Users delete own product images" on storage.objects;
create policy "Users delete own product images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'product-images' and (storage.foldername(name))[1] = (select auth.uid())::text);
