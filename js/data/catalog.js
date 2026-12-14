import { PRICE_MARKUP } from '../config.js';

export const CATEGORIES = [
  { id: 'all', label: 'Semua Produk' },
  { id: 'promo', label: 'Lagi Diskon' },
  { id: 'ai-tools', label: 'AI Tools' },
  { id: 'desain-editing', label: 'Desain & Editing' },
  { id: 'vpn-keamanan', label: 'VPN & Keamanan' },
  { id: 'streaming', label: 'Streaming' },
  { id: 'produktivitas', label: 'Produktivitas' }
];

const RAW_PRODUCTS = [
  {
    slug: 'gemini-ai',
    name: 'GEMINI AI',
    category: 'ai-tools',
    categoryLabel: 'AI Tools',
    tint: 'rgba(79, 70, 229, 0.14)',
    deliverySpeed: 'Manual',
    etaText: 'Aktivasi 1–20 menit',
    shortDesc: 'Akses Gemini AI Pro, Deep Research, dan penyimpanan Google One 2 TB dengan paket Private atau Invite.',
    packages: [
      {
        id: 'gemini-pro-private-1m',
        title: 'GEMINI AI PRO • PRIVATE • 1 BULAN',
        accountType: 'Private',
        durationMonths: 1,
        durationLabel: '1 Bulan',
        basePrice: 75000,
        deliverySpeed: 'Manual',
        warranty: 'Garansi 1 Bulan',
        hasWarranty: true,
        sold: 3,
        stock: 1,
        features: [
          'Akun Google khusus milik Anda sendiri (bukan sharing)',
          'Akses model Gemini Pro & Deep Research prioritas',
          'Termasuk kapasitas Google One 2 TB selama masa aktif',
          'Full garansi 1 bulan sesuai ketentuan pemakaian'
        ]
      },
      {
        id: 'gemini-pro-invite-1m',
        title: 'GEMINI AI PRO • INVITE • 1 BULAN',
        accountType: 'Invite',
        durationMonths: 1,
        durationLabel: '1 Bulan',
        basePrice: 25000,
        deliverySpeed: 'Manual',
        warranty: 'Garansi 1 Bulan',
        hasWarranty: true,
        sold: 5,
        stock: 12,
        features: [
          'Aktivasi langsung ke email Google pribadi Anda via undangan resmi',
          'Tidak perlu berbagi password akun pribadi ke admin',
          'Riwayat chat, Drive, dan foto tetap aman terpisah',
          'Garansi penuh selama 1 bulan'
        ]
      },
      {
        id: 'gemini-pro-private-3m',
        title: 'GEMINI AI PRO • PRIVATE • 3 BULAN',
        accountType: 'Private',
        durationMonths: 3,
        durationLabel: '3 Bulan',
        basePrice: 85000,
        deliverySpeed: 'Manual',
        warranty: 'Tanpa Garansi',
        hasWarranty: false,
        sold: 8,
        stock: 6,
        features: [
          'Akun private siap pakai dengan akses Gemini AI Pro 3 bulan',
          'Cocok untuk proyek riset, skripsi, dan produktivitas jangka menengah',
          'Estimasi hemat per bulan jauh lebih ekonomis',
          'Status paket Tanpa Garansi tertulis jelas sebelum bayar'
        ]
      },
      {
        id: 'gemini-pro-invite-3m',
        title: 'GEMINI AI PRO • INVITE • 3 BULAN',
        accountType: 'Invite',
        durationMonths: 3,
        durationLabel: '3 Bulan',
        basePrice: 35000,
        baseOriginalPrice: 40000,
        isPromo: true,
        deliverySpeed: 'Manual',
        warranty: 'Tanpa Garansi',
        hasWarranty: false,
        sold: 5,
        stock: 8,
        features: [
          'Paket paling favorit: aktif di email pribadi via sistem invite resmi',
          'Mendapat fasilitas Gemini AI Pro & ruang simpan Google One 2 TB',
          'Harga promo flash sale hemat dibanding beli bulanan',
          'Keterangan Tanpa Garansi tercantum transparan'
        ]
      },
      {
        id: 'gemini-plus-private-12m',
        title: 'GEMINI PLUS • PRIVATE • 12 BULAN',
        accountType: 'Private',
        durationMonths: 12,
        durationLabel: '12 Bulan',
        basePrice: 35000,
        deliverySpeed: 'Instan',
        warranty: 'Tanpa Garansi',
        hasWarranty: false,
        sold: 0,
        stock: 4,
        features: [
          'Pengiriman otomatis instan setelah pembayaran terverifikasi',
          'Akun private durasi panjang hingga 12 bulan',
          'Biaya rata-rata bulanan sangat ringan untuk pemakaian harian',
          'Panduan login lengkap dikirim otomatis'
        ]
      }
    ]
  },
  {
    slug: 'muse-ai',
    name: 'MUSE AI',
    category: 'ai-tools',
    categoryLabel: 'AI Tools',
    tint: 'rgba(13, 148, 136, 0.14)',
    deliverySpeed: 'Proses Cepat',
    etaText: 'Aktivasi 1–15 menit',
    shortDesc: 'Asisten AI riset dan penulisan dengan kuota token besar untuk artikel, ringkasan dokumen, dan coding.',
    packages: [
      {
        id: 'muse-starter-300m',
        title: 'MUSE AI • STARTER PACK • 300 JUTA TOKEN',
        accountType: 'Private',
        durationMonths: 1,
        durationLabel: '300 Juta Token',
        basePrice: 6500,
        deliverySpeed: 'Proses Cepat',
        warranty: 'Garansi 7 Hari',
        hasWarranty: true,
        sold: 2,
        stock: 15,
        features: [
          'Kuota 300 juta token siap pakai untuk riset & drafting',
          'Diproses cepat oleh admin dalam hitungan menit',
          'Cocok untuk pengguna baru yang ingin mencoba performa Muse AI',
          'Garansi aktivasi dan fungsi 7 hari'
        ]
      },
      {
        id: 'muse-buff-1b',
        title: 'BUFF TOKEN MUSE • 1 MILIAR TOKEN',
        accountType: 'Invite',
        durationMonths: 1,
        durationLabel: '1 Miliar Token',
        basePrice: 15000,
        deliverySpeed: 'Proses Cepat',
        warranty: 'Garansi Proses',
        hasWarranty: true,
        sold: 1,
        stock: 12,
        features: [
          'Top up / buff langsung 1 miliar token ke akun Muse AI Anda',
          'Tidak mengubah riwayat workspace yang sudah ada',
          'Garansi proses sampai token masuk 100%',
          'Ideal untuk heavy user dan tim konten'
        ]
      },
      {
        id: 'muse-pro-1b',
        title: 'MUSE AI • 1 MILIAR TOKEN',
        accountType: 'Private',
        durationMonths: 1,
        durationLabel: '1 Miliar Token',
        basePrice: 18000,
        deliverySpeed: 'Proses Cepat',
        warranty: 'Garansi 14 Hari',
        hasWarranty: true,
        sold: 1,
        stock: 10,
        features: [
          'Akun siap pakai berkapasitas 1 miliar token penuh',
          'Mendukung pengolahan dokumen panjang & multi-bahasa',
          'Detail login dikirim ke WhatsApp aktif Anda',
          'Garansi penggantian selama 14 hari'
        ]
      }
    ]
  },
  {
    slug: 'chatgpt',
    name: 'CHATGPT',
    category: 'ai-tools',
    categoryLabel: 'AI Tools',
    tint: 'rgba(16, 185, 129, 0.14)',
    deliverySpeed: 'Proses Cepat',
    etaText: 'Aktivasi 5–20 menit',
    shortDesc: 'Langganan ChatGPT Go & ChatGPT Plus Private dengan akses model flagship, analisis data, dan pembuatan gambar.',
    packages: [
      {
        id: 'chatgpt-go-private-3m',
        title: 'CHATGPT GO • PRIVATE • 3 BULAN',
        accountType: 'Private',
        durationMonths: 3,
        durationLabel: '3 Bulan',
        basePrice: 85000,
        deliverySpeed: 'Proses Cepat',
        warranty: 'Garansi 1 Bulan',
        hasWarranty: true,
        sold: 0,
        stock: 5,
        features: [
          'Akun private milik sendiri selama 3 bulan penuh',
          'Limit pesan lebih lega dibanding versi gratis',
          'Mendukung upload file PDF, gambar, dan analisis cepat',
          'Garansi 1 bulan penuh dari MIC STORE'
        ]
      },
      {
        id: 'chatgpt-plus-private-1m',
        title: 'CHATGPT PLUS • PRIVATE • 1 BULAN',
        accountType: 'Private',
        durationMonths: 1,
        durationLabel: '1 Bulan',
        basePrice: 110000,
        deliverySpeed: 'Proses Cepat',
        warranty: 'Garansi 1 Bulan',
        hasWarranty: true,
        sold: 0,
        stock: 4,
        features: [
          'Akun private ChatGPT Plus dengan fitur flagship lengkap',
          'Akses prioritas saat jam sibuk dan Advanced Data Analysis',
          'Riwayat percakapan aman di akun khusus Anda',
          'Garansi aktif 1 bulan penuh'
        ]
      }
    ]
  },
  {
    slug: 'canva',
    name: 'CANVA',
    category: 'desain-editing',
    categoryLabel: 'Desain & Editing',
    tint: 'rgba(124, 58, 237, 0.14)',
    deliverySpeed: 'Instan',
    etaText: 'Aktivasi 1–5 menit',
    shortDesc: 'Canva Pro via Invite langsung ke email Anda. Buka jutaan template premium, Brand Kit, dan Magic Resize.',
    packages: [
      {
        id: 'canva-pro-invite-1m',
        title: 'CANVA PRO • INVITE • 1 BULAN',
        accountType: 'Invite',
        durationMonths: 1,
        durationLabel: '1 Bulan',
        basePrice: 100,
        deliverySpeed: 'Instan',
        warranty: 'Garansi 1 Bulan',
        hasWarranty: true,
        sold: 2,
        stock: 25,
        features: [
          'Invite langsung ke akun Canva pribadi milik Anda',
          'Buka fitur Hapus Background, Magic Studio, dan aset Pro',
          'Semua desain lama Anda tetap tersimpan rapi',
          'Garansi penuh selama 1 bulan'
        ]
      },
      {
        id: 'canva-pro-invite-12m',
        title: 'CANVA PRO • INVITE • 1 TAHUN',
        accountType: 'Invite',
        durationMonths: 12,
        durationLabel: '1 Tahun',
        basePrice: 10000,
        deliverySpeed: 'Instan',
        warranty: 'Garansi 6 Bulan',
        hasWarranty: true,
        sold: 0,
        stock: 15,
        features: [
          'Paket super hemat untuk kebutuhan desain selama 1 tahun',
          'Aktif di email sendiri tanpa perlu pindah akun',
          'Ekspor PNG transparan, SVG, dan PDF resolusi cetak',
          'Garansi pemakaian 6 bulan'
        ]
      }
    ]
  },
  {
    slug: 'capcut',
    name: 'CAPCUT',
    category: 'desain-editing',
    categoryLabel: 'Desain & Editing',
    tint: 'rgba(245, 158, 11, 0.15)',
    deliverySpeed: 'Proses Cepat',
    etaText: 'Aktivasi 5–15 menit',
    shortDesc: 'CapCut Pro Private untuk ekspor video 4K bebas watermark, Auto Captions akurat, dan efek transisi premium.',
    packages: [
      {
        id: 'capcut-pro-private-7d',
        title: 'CAPCUT PRO • PRIVATE • 7 HARI',
        accountType: 'Private',
        durationMonths: 0.25,
        durationLabel: '7 Hari',
        basePrice: 7500,
        deliverySpeed: 'Proses Cepat',
        warranty: 'Garansi 7 Hari',
        hasWarranty: true,
        sold: 1,
        stock: 14,
        features: [
          'Cocok untuk kejar deadline konten Reels, TikTok, dan Shorts',
          'Bisa login di HP maupun Laptop/Desktop',
          'Bebas ekspor seluruh efek, filter, dan font berlabel Pro',
          'Garansi penuh 7 hari'
        ]
      },
      {
        id: 'capcut-pro-private-1m',
        title: 'CAPCUT PRO • PRIVATE • 1 BULAN',
        accountType: 'Private',
        durationMonths: 1,
        durationLabel: '1 Bulan',
        basePrice: 35000,
        deliverySpeed: 'Proses Cepat',
        warranty: 'Garansi 1 Bulan',
        hasWarranty: true,
        sold: 0,
        stock: 9,
        features: [
          'Akun Private CapCut Pro aktif 1 bulan penuh',
          'Fitur AI Auto Captions, Vocal Isolation, dan Retouch terbuka',
          'Cloud space lebih lega untuk sinkronisasi proyek HP–PC',
          'Garansi penuh 1 bulan'
        ]
      }
    ]
  },
  {
    slug: 'express-vpn',
    name: 'EXPRESS VPN',
    category: 'vpn-keamanan',
    categoryLabel: 'VPN & Keamanan',
    tint: 'rgba(225, 29, 72, 0.14)',
    deliverySpeed: 'Proses Cepat',
    etaText: 'Aktivasi 5–15 menit',
    shortDesc: 'Koneksi VPN super cepat dan terenkripsi di 105 negara untuk privasi browsing, kerja remote, dan streaming global.',
    packages: [
      {
        id: 'expressvpn-private-1m',
        title: 'EXPRESS VPN • PRIVATE • 1 BULAN',
        accountType: 'Private',
        durationMonths: 1,
        durationLabel: '1 Bulan',
        basePrice: 34000,
        deliverySpeed: 'Proses Cepat',
        warranty: 'Garansi 1 Bulan',
        hasWarranty: true,
        sold: 0,
        stock: 7,
        features: [
          'Akun Private dengan kode aktivasi atau login resmi',
          'Server kencang di Singapura, Jepang, Amerika, dan Eropa',
          'Mendukung Windows, macOS, Android, iOS, dan ekstensi browser',
          'Garansi aktif 1 bulan'
        ]
      }
    ]
  }
];

function hydratePackage(pkg, product) {
  const price = pkg.basePrice + PRICE_MARKUP;
  const originalPrice = pkg.baseOriginalPrice ? pkg.baseOriginalPrice + PRICE_MARKUP : null;
  const discountPercent = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;
  const monthlyEstimate =
    pkg.durationMonths >= 3 ? Math.round(price / pkg.durationMonths / 100) * 100 : null;

  return {
    ...pkg,
    views: Number(pkg.views ?? 9),
    productSlug: product.slug,
    productName: product.name,
    category: product.category,
    categoryLabel: product.categoryLabel,
    price,
    originalPrice,
    discountPercent,
    monthlyEstimate
  };
}

export const PRODUCTS = RAW_PRODUCTS.map((product) => {
  const packages = product.packages.map((pkg) => hydratePackage(pkg, product));
  const prices = packages.map((p) => p.price);
  const totalSold = packages.reduce((sum, p) => sum + p.sold, 0);
  const totalStock = packages.reduce((sum, p) => sum + p.stock, 0);
  const hasPromo = packages.some((p) => p.isPromo);
  const hasWarranty = packages.some((p) => p.hasWarranty);

  return {
    ...product,
    packages,
    startingPrice: Math.min(...prices),
    totalSold,
    totalStock,
    hasPromo,
    hasWarranty
  };
});

export const ALL_PACKAGES = PRODUCTS.flatMap((product) => product.packages);

export function getProductBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

export function getPackageById(id) {
  return ALL_PACKAGES.find((p) => p.id === id) || null;
}

export function getPromoPackages() {
  return ALL_PACKAGES.filter((p) => p.isPromo);
}

export const RECENT_ACTIVITY = [
  {
    packageTitle: 'GEMINI AI PRO • INVITE • 3 BULAN',
    qty: '2x',
    status: 'Terverifikasi',
    timeAgo: '17 jam lalu',
    slug: 'gemini-ai'
  },
  {
    packageTitle: 'BUFF TOKEN MUSE • 1 MILIAR',
    qty: '2x',
    status: 'Terverifikasi',
    timeAgo: '20 jam lalu',
    slug: 'muse-ai'
  },
  {
    packageTitle: 'MUSE AI • 1 MILIAR TOKEN',
    qty: '1x',
    status: 'Terverifikasi',
    timeAgo: '3 hari lalu',
    slug: 'muse-ai'
  },
  {
    packageTitle: 'CANVA PRO • INVITE • 1 BULAN',
    qty: '1x',
    status: 'Terverifikasi',
    timeAgo: '4 hari lalu',
    slug: 'canva'
  }
];

export function applyLiveCatalog(productRows, packageRows, activityRows = null) {
  const pkgByProductId = new Map();
  for (const row of packageRows) {
    const list = pkgByProductId.get(row.product_id) || [];
    list.push(row);
    pkgByProductId.set(row.product_id, list);
  }

  const nextProducts = productRows.map((prod) => {
    const prodPackagesRaw = (pkgByProductId.get(prod.id) || []).map((pkg) => {
      const price = Number(pkg.price ?? Number(pkg.base_price) + Number(pkg.markup_price ?? PRICE_MARKUP));
      const originalPrice =
        pkg.original_price != null
          ? Number(pkg.original_price)
          : pkg.base_original_price != null
            ? Number(pkg.base_original_price) + Number(pkg.markup_price ?? PRICE_MARKUP)
            : null;
      const durationMonths = Number(pkg.duration_months || 1);
      const discountPercent = originalPrice
        ? Math.round(((originalPrice - price) / originalPrice) * 100)
        : 0;
      const monthlyEstimate =
        durationMonths >= 3 ? Math.round(price / durationMonths / 100) * 100 : null;

      return {
        id: pkg.code,
        title: pkg.title,
        accountType: pkg.account_type,
        durationMonths,
        durationLabel: pkg.duration_label,
        basePrice: Number(pkg.base_price),
        baseOriginalPrice: pkg.base_original_price != null ? Number(pkg.base_original_price) : null,
        isPromo: Boolean(pkg.is_promo),
        deliverySpeed: pkg.delivery_speed,
        warranty: pkg.warranty,
        hasWarranty: Boolean(pkg.has_warranty),
        sold: Number(pkg.sold || 0),
        stock: Number(pkg.stock || 0),
        views: Number(pkg.views || 0),
        features: Array.isArray(pkg.features) ? pkg.features : [],
        productSlug: prod.slug,
        productName: prod.name,
        category: prod.category,
        categoryLabel: prod.category_label,
        price,
        originalPrice,
        discountPercent,
        monthlyEstimate
      };
    });

    const prices = prodPackagesRaw.map((p) => p.price);
    return {
      slug: prod.slug,
      name: prod.name,
      category: prod.category,
      categoryLabel: prod.category_label,
      tint: prod.tint,
      deliverySpeed: prod.delivery_speed,
      etaText: prod.eta_text,
      shortDesc: prod.short_desc,
      packages: prodPackagesRaw,
      startingPrice: prices.length ? Math.min(...prices) : 0,
      totalSold: prodPackagesRaw.reduce((sum, p) => sum + p.sold, 0),
      totalStock: prodPackagesRaw.reduce((sum, p) => sum + p.stock, 0),
      hasPromo: prodPackagesRaw.some((p) => p.isPromo),
      hasWarranty: prodPackagesRaw.some((p) => p.hasWarranty)
    };
  });

  if (nextProducts.length) {
    PRODUCTS.splice(0, PRODUCTS.length, ...nextProducts);
    ALL_PACKAGES.splice(0, ALL_PACKAGES.length, ...nextProducts.flatMap((p) => p.packages));
  }

  if (Array.isArray(activityRows) && activityRows.length) {
    RECENT_ACTIVITY.splice(0, RECENT_ACTIVITY.length, ...activityRows);
  }
}
