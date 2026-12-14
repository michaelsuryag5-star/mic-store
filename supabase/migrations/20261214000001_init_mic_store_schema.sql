-- MIC STORE Schema & Secure RPCs
-- Target: Supabase Postgres (project_id: qytsymptnlonaryonoxx)

create table if not exists public.products (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  category text not null,
  category_label text not null,
  tint text not null,
  delivery_speed text not null,
  eta_text text not null,
  short_desc text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.packages (
  id bigint generated always as identity primary key,
  code text not null unique,
  product_id bigint not null references public.products(id) on delete cascade,
  title text not null,
  account_type text not null check (account_type in ('Private', 'Invite', 'Sharing')),
  duration_months numeric(6,2) not null default 1,
  duration_label text not null,
  base_price integer not null check (base_price >= 0),
  markup_price integer not null default 5000 check (markup_price >= 0),
  price integer generated always as (base_price + markup_price) stored,
  base_original_price integer,
  original_price integer generated always as (
    case
      when base_original_price is not null then base_original_price + markup_price
      else null
    end
  ) stored,
  is_promo boolean not null default false,
  delivery_speed text not null,
  warranty text not null,
  has_warranty boolean not null default false,
  sold integer not null default 0,
  stock integer not null default 0,
  features jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  order_code text not null unique,
  package_id bigint not null references public.packages(id) on delete restrict,
  package_code text not null,
  package_title text not null,
  product_slug text not null,
  product_name text not null,
  account_type text not null,
  qty integer not null check (qty > 0),
  unit_price integer not null check (unit_price >= 0),
  total_price integer not null check (total_price >= 0),
  customer_whatsapp text not null,
  invite_email text,
  payment_method text not null,
  status text not null default 'Menunggu Pembayaran QRIS',
  step_index integer not null default 1,
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.recent_activity (
  id bigint generated always as identity primary key,
  order_code text,
  package_title text not null,
  product_slug text not null,
  qty_label text not null default '1x',
  status text not null default 'Terverifikasi',
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id bigint generated always as identity primary key,
  customer_name text not null,
  city text not null,
  product_slug text not null,
  product_name text not null,
  package_title text not null,
  rating integer not null check (rating between 1 and 5),
  review_date text not null,
  quote text not null,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.blog_posts (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  category text not null,
  badge_title text not null,
  badge_sub text not null,
  gradient text not null,
  publish_date text not null,
  popularity integer not null default 50,
  read_time text not null,
  featured boolean not null default false,
  author text not null default 'Tim MIC STORE',
  excerpt text not null,
  content jsonb not null default '[]'::jsonb,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_free_resources (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  category text not null,
  badge text not null,
  summary text not null,
  steps jsonb not null default '[]'::jsonb,
  url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists packages_product_id_idx on public.packages (product_id);
create index if not exists orders_package_id_idx on public.orders (package_id);
create index if not exists orders_whatsapp_created_idx on public.orders (customer_whatsapp, created_at desc);
create index if not exists recent_activity_created_idx on public.recent_activity (created_at desc);
create index if not exists testimonials_product_slug_idx on public.testimonials (product_slug);
create index if not exists blog_posts_category_pop_idx on public.blog_posts (category, popularity desc);

-- Enable Row Level Security on all tables in public
alter table public.products enable row level security;
alter table public.packages enable row level security;
alter table public.orders enable row level security;
alter table public.recent_activity enable row level security;
alter table public.testimonials enable row level security;
alter table public.blog_posts enable row level security;
alter table public.ai_free_resources enable row level security;

-- Least-privilege table grants
grant usage on schema public to anon, authenticated;

revoke all on public.products from anon, authenticated, public;
revoke all on public.packages from anon, authenticated, public;
revoke all on public.orders from anon, authenticated, public;
revoke all on public.recent_activity from anon, authenticated, public;
revoke all on public.testimonials from anon, authenticated, public;
revoke all on public.blog_posts from anon, authenticated, public;
revoke all on public.ai_free_resources from anon, authenticated, public;

grant select on public.products to anon, authenticated;
grant select on public.packages to anon, authenticated;
grant select on public.recent_activity to anon, authenticated;
grant select on public.testimonials to anon, authenticated;
grant select on public.blog_posts to anon, authenticated;
grant select on public.ai_free_resources to anon, authenticated;

grant all on public.products, public.packages, public.orders, public.recent_activity, public.testimonials, public.blog_posts, public.ai_free_resources to service_role;

-- RLS Policies (public catalog read-only; orders completely inaccessible directly)
drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products"
  on public.products for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public can read active packages" on public.packages;
create policy "Public can read active packages"
  on public.packages for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "Public can read anonymized recent activity" on public.recent_activity;
create policy "Public can read anonymized recent activity"
  on public.recent_activity for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read published testimonials" on public.testimonials;
create policy "Public can read published testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Public can read active AI free resources" on public.ai_free_resources;
create policy "Public can read active AI free resources"
  on public.ai_free_resources for select
  to anon, authenticated
  using (is_active = true);

-- Helper function: normalize Indonesian WhatsApp numbers
create or replace function public.normalize_whatsapp_digits(p_raw text)
returns text
language plpgsql
immutable
set search_path = ''
as $$
declare
  v_digits text;
begin
  v_digits := regexp_replace(coalesce(p_raw, ''), '\D', '', 'g');
  if v_digits = '' then
    return '';
  end if;
  if left(v_digits, 1) = '0' then
    return '62' || substr(v_digits, 2);
  end if;
  if left(v_digits, 2) = '62' then
    return v_digits;
  end if;
  return '62' || v_digits;
end;
$$;

revoke all on function public.normalize_whatsapp_digits(text) from public;
grant execute on function public.normalize_whatsapp_digits(text) to anon, authenticated;

-- Helper function: mask WhatsApp for public order tracking
create or replace function public.mask_whatsapp(p_digits text)
returns text
language plpgsql
immutable
set search_path = ''
as $$
declare
  v_len integer;
begin
  v_len := length(coalesce(p_digits, ''));
  if v_len < 6 then
    return '****';
  end if;
  return '+' || left(p_digits, 5) || '-****-' || right(p_digits, 4);
end;
$$;

revoke all on function public.mask_whatsapp(text) from public;
grant execute on function public.mask_whatsapp(text) to anon, authenticated;

-- Helper function: mask email for public order tracking
create or replace function public.mask_email(p_email text)
returns text
language plpgsql
immutable
set search_path = ''
as $$
declare
  v_parts text[];
  v_local text;
  v_domain text;
begin
  if p_email is null or position('@' in p_email) = 0 then
    return null;
  end if;
  v_parts := string_to_array(p_email, '@');
  v_local := v_parts[1];
  v_domain := v_parts[2];
  return left(v_local, least(2, length(v_local))) || '***@' || v_domain;
end;
$$;

revoke all on function public.mask_email(text) from public;
grant execute on function public.mask_email(text) to anon, authenticated;

-- Secure RPC: Create Order (authoritative pricing, stock check, PII isolation)
create or replace function public.create_store_order(
  p_package_code text,
  p_qty integer,
  p_whatsapp text,
  p_invite_email text default null,
  p_payment_method text default 'QRIS'
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_pkg record;
  v_qty integer;
  v_wa text;
  v_email text;
  v_method text;
  v_order_code text;
  v_total integer;
  v_attempt integer := 0;
  v_inserted record;
begin
  select
    pkg.id,
    pkg.code,
    pkg.title,
    pkg.account_type,
    pkg.price,
    pkg.stock,
    prod.slug as product_slug,
    prod.name as product_name
  into v_pkg
  from public.packages pkg
  join public.products prod on prod.id = pkg.product_id
  where pkg.code = trim(coalesce(p_package_code, ''))
    and pkg.is_active = true
    and prod.is_active = true
  for update of pkg;

  if not found then
    raise exception 'Paket tidak ditemukan atau sedang nonaktif.';
  end if;

  v_qty := coalesce(p_qty, 1);
  if v_qty < 1 or v_qty > v_pkg.stock then
    raise exception 'Jumlah pesanan melebihi stok tersedia (%).', v_pkg.stock;
  end if;

  v_wa := public.normalize_whatsapp_digits(p_whatsapp);
  if length(v_wa) < 10 then
    raise exception 'Nomor WhatsApp aktif tidak valid.';
  end if;

  v_email := nullif(trim(coalesce(p_invite_email, '')), '');
  if v_pkg.account_type = 'Invite' and (v_email is null or position('@' in v_email) = 0) then
    raise exception 'Paket Invite wajib menyertakan alamat email yang valid.';
  end if;

  v_method := coalesce(nullif(trim(coalesce(p_payment_method, '')), ''), 'QRIS');
  v_total := v_pkg.price * v_qty;

  loop
    v_attempt := v_attempt + 1;
    v_order_code := 'MIC-' || lpad((100000 + floor(random() * 899999)::int)::text, 6, '0');
    exit when not exists (select 1 from public.orders o where o.order_code = v_order_code);
    if v_attempt > 15 then
      raise exception 'Gagal membuat kode pesanan unik, silakan coba lagi.';
    end if;
  end loop;

  insert into public.orders (
    order_code,
    package_id,
    package_code,
    package_title,
    product_slug,
    product_name,
    account_type,
    qty,
    unit_price,
    total_price,
    customer_whatsapp,
    invite_email,
    payment_method,
    status,
    step_index,
    note
  ) values (
    v_order_code,
    v_pkg.id,
    v_pkg.code,
    v_pkg.title,
    v_pkg.product_slug,
    v_pkg.product_name,
    v_pkg.account_type,
    v_qty,
    v_pkg.price,
    v_total,
    v_wa,
    v_email,
    v_method,
    'Menunggu Pembayaran QRIS',
    1,
    'Scan QRIS lalu konfirmasi ke WhatsApp admin agar akun segera diaktifkan.'
  )
  returning * into v_inserted;

  update public.packages
  set
    sold = sold + v_qty,
    stock = greatest(0, stock - v_qty)
  where id = v_pkg.id;

  insert into public.recent_activity (
    order_code,
    package_title,
    product_slug,
    qty_label,
    status
  ) values (
    v_inserted.order_code,
    v_inserted.package_title,
    v_inserted.product_slug,
    v_qty::text || 'x',
    'Order Baru'
  );

  return jsonb_build_object(
    'orderCode', v_inserted.order_code,
    'packageId', v_inserted.package_code,
    'packageTitle', v_inserted.package_title,
    'productSlug', v_inserted.product_slug,
    'productName', v_inserted.product_name,
    'accountType', v_inserted.account_type,
    'qty', v_inserted.qty,
    'unitPrice', v_inserted.unit_price,
    'totalPrice', v_inserted.total_price,
    'whatsapp', v_inserted.customer_whatsapp,
    'inviteEmail', v_inserted.invite_email,
    'paymentMethod', v_inserted.payment_method,
    'status', v_inserted.status,
    'stepIndex', v_inserted.step_index,
    'note', v_inserted.note,
    'createdAt', v_inserted.created_at
  );
end;
$$;

revoke all on function public.create_store_order(text, integer, text, text, text) from public;
grant execute on function public.create_store_order(text, integer, text, text, text) to anon, authenticated;

-- Secure RPC: Track single order (returns masked PII)
create or replace function public.track_store_order(p_order_code text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order record;
begin
  select *
  into v_order
  from public.orders
  where upper(order_code) = upper(trim(coalesce(p_order_code, '')))
  limit 1;

  if not found then
    return null;
  end if;

  return jsonb_build_object(
    'orderCode', v_order.order_code,
    'packageId', v_order.package_code,
    'packageTitle', v_order.package_title,
    'productSlug', v_order.product_slug,
    'productName', v_order.product_name,
    'accountType', v_order.account_type,
    'qty', v_order.qty,
    'unitPrice', v_order.unit_price,
    'totalPrice', v_order.total_price,
    'whatsappMasked', public.mask_whatsapp(v_order.customer_whatsapp),
    'inviteEmail', public.mask_email(v_order.invite_email),
    'paymentMethod', v_order.payment_method,
    'status', v_order.status,
    'stepIndex', v_order.step_index,
    'note', v_order.note,
    'createdAt', v_order.created_at
  );
end;
$$;

revoke all on function public.track_store_order(text) from public;
grant execute on function public.track_store_order(text) to anon, authenticated;

-- Secure RPC: Get Member orders by WhatsApp
create or replace function public.get_member_orders(p_whatsapp text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_wa text;
  v_rows jsonb;
begin
  v_wa := public.normalize_whatsapp_digits(p_whatsapp);
  if length(v_wa) < 10 then
    return '[]'::jsonb;
  end if;

  select coalesce(jsonb_agg(item), '[]'::jsonb)
  into v_rows
  from (
    select jsonb_build_object(
      'orderCode', o.order_code,
      'packageId', o.package_code,
      'packageTitle', o.package_title,
      'productSlug', o.product_slug,
      'productName', o.product_name,
      'qty', o.qty,
      'totalPrice', o.total_price,
      'paymentMethod', o.payment_method,
      'status', o.status,
      'stepIndex', o.step_index,
      'note', o.note,
      'createdAt', o.created_at
    ) as item
    from public.orders o
    where o.customer_whatsapp = v_wa
    order by o.created_at desc
    limit 20
  ) sub;

  return v_rows;
end;
$$;

revoke all on function public.get_member_orders(text) from public;
grant execute on function public.get_member_orders(text) to anon, authenticated;

-- Secure RPC: Public Store Stats
create or replace function public.get_store_stats()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_orders_count integer;
  v_products_count integer;
  v_avg_rating numeric(3,1);
begin
  select count(*)::integer into v_orders_count from public.orders;
  select count(*)::integer into v_products_count from public.products where is_active = true;
  select coalesce(round(avg(rating), 1), 5.0) into v_avg_rating from public.testimonials where is_published = true;

  return jsonb_build_object(
    'processedOrders', 26 + v_orders_count,
    'avgRating', to_char(v_avg_rating, 'FM9.0'),
    'activeProducts', v_products_count,
    'activationEta', '1–20 menit'
  );
end;
$$;

revoke all on function public.get_store_stats() from public;
grant execute on function public.get_store_stats() to anon, authenticated;
