-- Sync MIC STORE catalog packages, prices (+5k markup), and content copy with reference screenshots

update public.products
set short_desc = 'Canva Pro Head 3 Bulan siap pakai. Buka jutaan template premium, Brand Kit, Magic Studio, dan Magic Resize.'
where slug = 'canva';

-- Soft-retire removed packages (preserve orders FK integrity)
update public.packages
set is_active = false
where code in ('muse-starter-300m', 'canva-pro-invite-1m', 'canva-pro-invite-12m');

insert into public.packages (
  code,
  product_id,
  title,
  account_type,
  duration_months,
  duration_label,
  base_price,
  markup_price,
  base_original_price,
  is_promo,
  delivery_speed,
  warranty,
  has_warranty,
  sold,
  stock,
  features,
  sort_order,
  is_active
)
values
  (
    'gemini-pro-private-1m',
    (select id from public.products where slug = 'gemini-ai'),
    'GEMINI AI PRO • PRIVATE • 1 BULAN',
    'Private',
    1,
    '1 Bulan',
    75000,
    5000,
    null,
    false,
    'Manual',
    'Garansi 1 Bulan',
    true,
    3,
    1,
    '["Akun Google khusus milik Anda sendiri (bukan sharing)","Akses model Gemini Pro & Deep Research prioritas","Termasuk kapasitas Google One 2 TB selama masa aktif","Full garansi 1 bulan sesuai ketentuan pemakaian"]'::jsonb,
    1,
    true
  ),
  (
    'gemini-pro-invite-1m',
    (select id from public.products where slug = 'gemini-ai'),
    'GEMINI AI PRO • INVITE • 1 BULAN',
    'Invite',
    1,
    '1 Bulan',
    25000,
    5000,
    null,
    false,
    'Manual',
    'Garansi 1 Bulan',
    true,
    5,
    12,
    '["Aktivasi langsung ke email Google pribadi Anda via undangan resmi","Tidak perlu berbagi password akun pribadi ke admin","Riwayat chat, Drive, dan foto tetap aman terpisah","Garansi penuh selama 1 bulan"]'::jsonb,
    2,
    true
  ),
  (
    'gemini-pro-private-3m',
    (select id from public.products where slug = 'gemini-ai'),
    'GEMINI AI PRO • PRIVATE • 3 BULAN',
    'Private',
    3,
    '3 Bulan',
    85000,
    5000,
    null,
    false,
    'Manual',
    'Tanpa Garansi',
    false,
    8,
    6,
    '["Akun private siap pakai dengan akses Gemini AI Pro 3 bulan","Cocok untuk proyek riset, skripsi, dan produktivitas jangka menengah","Estimasi hemat per bulan jauh lebih ekonomis","Status paket Tanpa Garansi tertulis jelas sebelum bayar"]'::jsonb,
    3,
    true
  ),
  (
    'gemini-pro-invite-3m',
    (select id from public.products where slug = 'gemini-ai'),
    'GEMINI AI PRO • INVITE • 3 BULAN',
    'Invite',
    3,
    '3 Bulan',
    35000,
    5000,
    40000,
    true,
    'Manual',
    'Tanpa Garansi',
    false,
    6,
    7,
    '["Paket paling favorit: aktif di email pribadi via sistem invite resmi","Mendapat fasilitas Gemini AI Pro & ruang simpan Google One 2 TB","Harga promo flash sale hemat dibanding beli bulanan","Keterangan Tanpa Garansi tercantum transparan"]'::jsonb,
    4,
    true
  ),
  (
    'gemini-plus-private-12m',
    (select id from public.products where slug = 'gemini-ai'),
    'GEMINI PLUS • PRIVATE • 12 BULAN',
    'Private',
    12,
    '12 Bulan',
    35000,
    5000,
    null,
    false,
    'Instan',
    'Tanpa Garansi',
    false,
    0,
    4,
    '["Pengiriman otomatis instan setelah pembayaran terverifikasi","Akun private durasi panjang hingga 12 bulan","Biaya rata-rata bulanan sangat ringan untuk pemakaian harian","Panduan login lengkap dikirim otomatis"]'::jsonb,
    5,
    true
  ),
  (
    'muse-buff-1b',
    (select id from public.products where slug = 'muse-ai'),
    'BUFF TOKEN MUSE • 1 MILIAR',
    'Invite',
    1,
    '1 Miliar Token',
    6500,
    5000,
    null,
    false,
    'Proses Cepat',
    'Garansi Penuh',
    true,
    2,
    15,
    '["Top up / buff langsung 1 miliar token ke akun Muse AI Anda","Tidak mengubah riwayat workspace yang sudah ada","Garansi penuh sampai token masuk 100%","Ideal untuk heavy user dan tim konten"]'::jsonb,
    1,
    true
  ),
  (
    'muse-pro-1b',
    (select id from public.products where slug = 'muse-ai'),
    'MUSE AI • 1 MILIAR TOKEN',
    'Private',
    1,
    '1 Miliar Token',
    18000,
    5000,
    null,
    false,
    'Proses Cepat',
    'Tanpa Garansi',
    false,
    1,
    10,
    '["Akun siap pakai berkapasitas 1 miliar token penuh","Mendukung pengolahan dokumen panjang & multi-bahasa","Detail login dikirim ke WhatsApp aktif Anda","Status paket Tanpa Garansi tertulis jelas sebelum bayar"]'::jsonb,
    2,
    true
  ),
  (
    'chatgpt-go-private-3m',
    (select id from public.products where slug = 'chatgpt'),
    'CHATGPT GO • 3 BULAN',
    'Private',
    3,
    '3 Bulan',
    85000,
    5000,
    null,
    false,
    'Proses Cepat',
    'Garansi Login',
    true,
    0,
    5,
    '["Akun private milik sendiri selama 3 bulan penuh","Limit pesan lebih lega dibanding versi gratis","Mendukung upload file PDF, gambar, dan analisis cepat","Garansi Login dari MIC STORE saat serah terima akun"]'::jsonb,
    1,
    true
  ),
  (
    'chatgpt-plus-private-1m',
    (select id from public.products where slug = 'chatgpt'),
    'CHATGPT PLUS • 1 BULAN',
    'Private',
    1,
    '1 Bulan',
    110000,
    5000,
    null,
    false,
    'Proses Cepat',
    'Garansi 1 Bulan',
    true,
    0,
    4,
    '["Akun private ChatGPT Plus dengan fitur flagship lengkap","Akses prioritas saat jam sibuk dan Advanced Data Analysis","Riwayat percakapan aman di akun khusus Anda","Garansi aktif 1 bulan penuh"]'::jsonb,
    2,
    true
  ),
  (
    'canva-pro-head-3m',
    (select id from public.products where slug = 'canva'),
    'CANVA PRO • HEAD • 3 BULAN',
    'Private',
    3,
    '3 Bulan',
    16000,
    5000,
    null,
    false,
    'Instan',
    'Garansi 7 Hari',
    true,
    0,
    4,
    '["Akun Head Canva Pro aktif selama 3 bulan penuh","Buka fitur Hapus Background, Magic Studio, Brand Kit, dan aset Pro","Ekspor PNG transparan, SVG, dan PDF resolusi tinggi","Garansi aktif 7 hari dari MIC STORE"]'::jsonb,
    1,
    true
  ),
  (
    'capcut-pro-private-7d',
    (select id from public.products where slug = 'capcut'),
    'CAPCUT PRO • 7 HARI',
    'Private',
    0.25,
    '7 Hari',
    7500,
    5000,
    null,
    false,
    'Proses Cepat',
    'Garansi 7 Hari',
    true,
    0,
    14,
    '["Cocok untuk kejar deadline konten Reels, TikTok, dan Shorts","Bisa login di HP maupun Laptop/Desktop","Bebas ekspor seluruh efek, filter, dan font berlabel Pro","Garansi penuh 7 hari"]'::jsonb,
    1,
    true
  ),
  (
    'capcut-pro-private-1m',
    (select id from public.products where slug = 'capcut'),
    'CAPCUT PRO • 1 BULAN',
    'Private',
    1,
    '1 Bulan',
    35000,
    5000,
    null,
    false,
    'Proses Cepat',
    'Garansi 1 Bulan',
    true,
    1,
    9,
    '["Akun Private CapCut Pro aktif 1 bulan penuh","Fitur AI Auto Captions, Vocal Isolation, dan Retouch terbuka","Cloud space lebih lega untuk sinkronisasi proyek HP–PC","Garansi penuh 1 bulan"]'::jsonb,
    2,
    true
  ),
  (
    'expressvpn-private-1m',
    (select id from public.products where slug = 'express-vpn'),
    'EXPRESS VPN • PREMIUM • 1 BULAN',
    'Private',
    1,
    '1 Bulan',
    34000,
    5000,
    null,
    false,
    'Proses Cepat',
    'Tanpa Garansi',
    false,
    0,
    10,
    '["Akun Private dengan kode aktivasi atau login resmi","Server kencang di Singapura, Jepang, Amerika, dan Eropa","Mendukung Windows, macOS, Android, iOS, dan ekstensi browser","Status paket Tanpa Garansi tertulis jelas sebelum bayar"]'::jsonb,
    1,
    true
  )
on conflict (code) do update set
  title = excluded.title,
  account_type = excluded.account_type,
  duration_months = excluded.duration_months,
  duration_label = excluded.duration_label,
  base_price = excluded.base_price,
  markup_price = excluded.markup_price,
  base_original_price = excluded.base_original_price,
  is_promo = excluded.is_promo,
  delivery_speed = excluded.delivery_speed,
  warranty = excluded.warranty,
  has_warranty = excluded.has_warranty,
  sold = excluded.sold,
  stock = excluded.stock,
  features = excluded.features,
  sort_order = excluded.sort_order,
  is_active = true;

-- Sync secondary content tables
update public.recent_activity
set package_title = 'CANVA PRO • HEAD • 3 BULAN'
where order_code = 'SEED-ACT-4';

update public.ai_free_resources
set
  summary = 'Kombinasikan elemen gratis Canva, palet warna kustom, dan alat kompresi eksternal sebelum memutuskan upgrade ke Canva Pro Head 3 Bulan Rp21.000 di MIC STORE.',
  steps = '["Filter pencarian elemen Canva dengan mengetik keyword + free","Gunakan fitur Styles untuk mengunci konsistensi warna dan font","Jika butuh Hapus Background atau Magic Resize instan, upgrade ke Canva Pro Head 3 Bulan hanya Rp21.000"]'::jsonb
where slug = 'canva-free-aset-trik';

update public.ai_free_resources
set
  steps = '["Buka capcut.com atau aplikasi CapCut Desktop versi gratis","Gunakan Auto Cut untuk menyusun potongan video awal secara cepat","Upgrade ke CapCut Pro 7 Hari Rp12.500 saat perlu ekspor efek Pro tanpa watermark"]'::jsonb
where slug = 'capcut-web-free-edit';

update public.blog_posts
set
  excerpt = 'Mengupas paket Buff Token 1 Miliar hingga Muse AI 1 Miliar Token untuk mempercepat penulisan artikel dan riset.',
  content = '["Muse AI dirancang bagi penulis, mahasiswa, dan tim riset yang membutuhkan kuota token raksasa tanpa cemas cepat habis di tengah proyek.","Di MIC STORE tersedia paket Buff Token Muse 1 Miliar langsung ke akun Muse AI Anda maupun akun siap pakai Muse AI 1 Miliar Token.","Dengan kapasitas tersebut, Anda bisa menyusun kerangka tulisan panjang, merangkum transkrip wawancara, dan menerjemahkan materi teknis dalam satu ruang kerja."]'::jsonb
where slug = 'mengenal-muse-ai-premium';

update public.testimonials
set
  package_title = 'CANVA PRO • HEAD • 3 BULAN',
  quote = 'Langsung aktif untuk 3 bulan, semua desain tugas kuliahku lancar diekspor tanpa watermark. Admin WhatsApp juga gercep banget.'
where customer_name = 'Nadia Kusuma' and product_slug = 'canva';

update public.testimonials
set
  package_title = 'CANVA PRO • HEAD • 3 BULAN',
  quote = 'Murah meriah untuk kebutuhan presentasi dan desain 3 bulan ke depan. Sekali konfirmasi WhatsApp admin langsung beres.'
where customer_name = 'Tania Lestari' and product_slug = 'canva';

update public.testimonials
set package_title = 'BUFF TOKEN MUSE • 1 MILIAR'
where customer_name = 'Dimas Wijaya' and product_slug = 'muse-ai';

update public.testimonials
set package_title = 'CAPCUT PRO • 1 BULAN'
where customer_name = 'Salsa Maharani' and product_slug = 'capcut';

update public.testimonials
set package_title = 'CHATGPT PLUS • 1 BULAN'
where customer_name = 'Fajar Ramadhan' and product_slug = 'chatgpt';

update public.testimonials
set
  package_title = 'EXPRESS VPN • PREMIUM • 1 BULAN',
  quote = 'Dipakai buat kerja remote dan akses server luar negeri stabil banget. Koneksi kencang dan detail paketnya dijelaskan transparan sebelum order.'
where customer_name = 'Aulia Putri' and product_slug = 'express-vpn';
