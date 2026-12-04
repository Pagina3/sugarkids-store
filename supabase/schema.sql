-- =====================================================================
-- SugarKids – Dulce Infancia | Esquema SQL para Supabase (PostgreSQL)
-- Ejecuta este script en el SQL Editor de tu proyecto Supabase.
-- =====================================================================

-- Extensión para UUIDs
create extension if not exists "pgcrypto";

-- 1. Categorías
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  subtitle text not null default '',
  description text not null default '',
  image_url text not null default '',
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Productos
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category_id uuid references public.categories(id) on delete set null,
  short_description text not null default '',
  description text not null default '',
  price_clp integer,
  sale_price_clp integer,
  hide_price boolean not null default false,
  images jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  materials jsonb not null default '[]'::jsonb,
  dimensions text not null default '',
  availability text not null default 'a_pedido' check (availability in ('disponible', 'a_pedido', 'agotado')),
  crafting_time text not null default '',
  care_instructions text not null default '',
  safety_warning text not null default '',
  is_featured boolean not null default false,
  is_new boolean not null default false,
  is_customizable boolean not null default true,
  is_active boolean not null default true,
  customization_config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Colores y estampados (telas)
create table if not exists public.fabrics_and_colors (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('color', 'estampado')),
  name text not null,
  hex_color text,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Banners promocionales
create table if not exists public.banners (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text not null default '',
  badge_text text not null default '',
  cta_label text not null default 'Ver productos',
  cta_href text not null default '/productos',
  image_url text not null,
  theme text not null default 'navidad',
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Opiniones de clientes (ocultas mientras no existan publicaciones aprobadas)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  commune text not null default '',
  rating int not null default 5 check (rating between 1 and 5),
  comment text not null,
  product_name text not null default '',
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Pedidos registrados (WhatsApp y futuras pasarelas)
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null default '',
  region text not null,
  commune text not null,
  address text not null default '',
  delivery_notes text not null default '',
  items jsonb not null default '[]'::jsonb,
  subtotal_clp integer not null default 0,
  has_consult_items boolean not null default false,
  payment_method text not null default 'whatsapp',
  status text not null default 'pendiente' check (status in ('pendiente', 'confirmado', 'en_confeccion', 'despachado', 'entregado', 'cancelado')),
  created_at timestamptz not null default now()
);

-- 7. Configuración general del sitio (textos, barra superior, WhatsApp, Instagram, NEXO Studio, páginas legales)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- =====================================================================
-- Row Level Security (RLS)
-- =====================================================================
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.fabrics_and_colors enable row level security;
alter table public.banners enable row level security;
alter table public.reviews enable row level security;
alter table public.orders enable row level security;
alter table public.site_settings enable row level security;

-- Lectura pública para tienda
create policy "Public read active categories" on public.categories for select using (is_active = true);
create policy "Public read active products" on public.products for select using (is_active = true);
create policy "Public read active fabrics" on public.fabrics_and_colors for select using (is_active = true);
create policy "Public read active banners" on public.banners for select using (is_active = true);
create policy "Public read published reviews" on public.reviews for select using (is_published = true);
create policy "Public read site settings" on public.site_settings for select using (true);

-- Creación pública de pedidos (desde checkout WhatsApp)
create policy "Public insert orders" on public.orders for insert with check (true);

-- Acceso total para usuarios autenticados (administradores)
create policy "Admin all categories" on public.categories for all to authenticated using (true) with check (true);
create policy "Admin all products" on public.products for all to authenticated using (true) with check (true);
create policy "Admin all fabrics" on public.fabrics_and_colors for all to authenticated using (true) with check (true);
create policy "Admin all banners" on public.banners for all to authenticated using (true) with check (true);
create policy "Admin all reviews" on public.reviews for all to authenticated using (true) with check (true);
create policy "Admin all orders" on public.orders for all to authenticated using (true) with check (true);
create policy "Admin all site settings" on public.site_settings for all to authenticated using (true) with check (true);

-- =====================================================================
-- Bucket de almacenamiento para fotografías de productos, telas y banners
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('sugarkids-media', 'sugarkids-media', true)
on conflict (id) do nothing;

create policy "Public read media" on storage.objects for select using (bucket_id = 'sugarkids-media');
create policy "Auth upload media" on storage.objects for insert to authenticated with check (bucket_id = 'sugarkids-media');
create policy "Auth update media" on storage.objects for update to authenticated using (bucket_id = 'sugarkids-media');
create policy "Auth delete media" on storage.objects for delete to authenticated using (bucket_id = 'sugarkids-media');
