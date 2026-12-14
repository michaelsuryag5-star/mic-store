-- Update orders default status and create_store_order RPC for direct WhatsApp payment flow

alter table public.orders
  alter column status set default 'Menunggu Konfirmasi WhatsApp';

update public.orders
set
  status = 'Menunggu Konfirmasi WhatsApp',
  note = 'Hubungi WhatsApp Business resmi MIC STORE untuk instruksi pembayaran & aktivasi.'
where order_code = 'MIC-260102';

create or replace function public.create_store_order(
  p_package_code text,
  p_qty integer,
  p_whatsapp text,
  p_invite_email text default null,
  p_payment_method text default 'Transfer / E-Wallet via Admin WA'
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

  v_method := coalesce(nullif(trim(coalesce(p_payment_method, '')), ''), 'Transfer / E-Wallet via Admin WA');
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
    'Menunggu Konfirmasi WhatsApp',
    1,
    'Hubungi admin melalui WhatsApp resmi MIC STORE untuk instruksi pembayaran & aktivasi.'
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
