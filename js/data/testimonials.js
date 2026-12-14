export const TESTIMONIAL_STATS = [
  { value: '10.000+', label: 'Pelanggan Aktif' },
  { value: '4.9 / 5', label: 'Rating Kepuasan' },
  { value: 'Garansi', label: 'Ganti Akun Baru' },
  { value: '1–20 mnt', label: 'Rata-rata Aktivasi' }
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    customer: 'Raka Pratama',
    city: 'Bandung',
    productSlug: 'gemini-ai',
    productName: 'GEMINI AI',
    packageTitle: 'GEMINI AI PRO • INVITE • 3 BULAN',
    rating: 5,
    date: '08 Des 2026',
    quote: 'Proses invite cepat banget, nggak sampai 10 menit email pribadi sudah aktif Gemini AI Pro plus bonus storage 2 TB. Harga di MIC STORE tetap paling masuk akal!'
  },
  {
    id: 'rev-2',
    customer: 'Nadia Kusuma',
    city: 'Surabaya',
    productSlug: 'canva',
    productName: 'CANVA',
    packageTitle: 'CANVA PRO • HEAD • 3 BULAN',
    rating: 5,
    date: '06 Des 2026',
    quote: 'Langsung aktif untuk 3 bulan, semua desain tugas kuliahku lancar diekspor tanpa watermark. Admin WhatsApp juga gercep banget.'
  },
  {
    id: 'rev-3',
    customer: 'Dimas Wijaya',
    city: 'Jakarta Selatan',
    productSlug: 'muse-ai',
    productName: 'MUSE AI',
    packageTitle: 'BUFF TOKEN MUSE • 1 MILIAR',
    rating: 5,
    date: '05 Des 2026',
    quote: 'Sudah langganan buff token Muse AI dua kali di MIC STORE. Token masuk utuh 1 miliar dan adminnya responsif bantu cek kalau ada kendala.'
  },
  {
    id: 'rev-4',
    customer: 'Salsa Maharani',
    city: 'Yogyakarta',
    productSlug: 'capcut',
    productName: 'CAPCUT',
    packageTitle: 'CAPCUT PRO • 1 BULAN',
    rating: 5,
    date: '03 Des 2026',
    quote: 'Akhirnya bisa ekspor video klien 4K tanpa watermark dan pakai auto-caption Pro dengan lancar. Akun private jadi lebih tenang.'
  },
  {
    id: 'rev-5',
    customer: 'Fajar Ramadhan',
    city: 'Medan',
    productSlug: 'chatgpt',
    productName: 'CHATGPT',
    packageTitle: 'CHATGPT PLUS • 1 BULAN',
    rating: 5,
    date: '01 Des 2026',
    quote: 'ChatGPT Plus private lancar buat bantu coding dan analisis CSV kerjaan kantor. Panduan pemakaian dari admin juga jelas.'
  },
  {
    id: 'rev-6',
    customer: 'Aulia Putri',
    city: 'Semarang',
    productSlug: 'express-vpn',
    productName: 'EXPRESS VPN',
    packageTitle: 'EXPRESS VPN • PREMIUM • 1 BULAN',
    rating: 5,
    date: '28 Nov 2026',
    quote: 'Dipakai buat kerja remote dan akses server luar negeri stabil banget. Koneksi kencang dan detail paketnya dijelaskan transparan sebelum order.'
  },
  {
    id: 'rev-7',
    customer: 'Bagas Setiawan',
    city: 'Malang',
    productSlug: 'gemini-ai',
    productName: 'GEMINI AI',
    packageTitle: 'GEMINI AI PRO • PRIVATE • 1 BULAN',
    rating: 5,
    date: '25 Nov 2026',
    quote: 'Pernah ada kendala verifikasi login sekali, langsung dibantu admin sampai beres dalam 5 menit. Pelayanan MIC STORE mantap!'
  },
  {
    id: 'rev-8',
    customer: 'Tania Lestari',
    city: 'Makassar',
    productSlug: 'canva',
    productName: 'CANVA',
    packageTitle: 'CANVA PRO • HEAD • 3 BULAN',
    rating: 5,
    date: '22 Nov 2026',
    quote: 'Murah meriah untuk kebutuhan presentasi dan desain 3 bulan ke depan. Sekali konfirmasi WhatsApp admin langsung beres.'
  }
];

export function applyLiveTestimonials(rows) {
  if (!Array.isArray(rows) || !rows.length) return;
  const mapped = rows.map((row) => ({
    id: `rev-${row.id}`,
    customer: row.customer_name,
    city: row.city,
    productSlug: row.product_slug,
    productName: row.product_name,
    packageTitle: row.package_title,
    rating: Number(row.rating || 5),
    date: row.review_date,
    quote: row.quote
  }));
  TESTIMONIALS.splice(0, TESTIMONIALS.length, ...mapped);
}
