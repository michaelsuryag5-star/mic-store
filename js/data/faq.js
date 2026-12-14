export const ACCOUNT_TYPES = [
  {
    id: 'private',
    title: 'Akun Private',
    badge: 'Privasi Penuh',
    summary: 'Akun dipakai khusus oleh Anda sendiri dan tidak dibagi dengan pelanggan lain. Detail login dikirim langsung ke WhatsApp beserta panduan pemakaian aman.',
    pros: [
      'Riwayat chat, proyek, dan file 100% milik pribadi',
      'Tidak terbentur batas login perangkat orang lain',
      'Bebas atur preferensi tampilan di dalam aplikasi'
    ],
    note: 'Cocok untuk pekerjaan sensitif atau penggunaan intensif harian.'
  },
  {
    id: 'invite',
    title: 'Invite ke Email Sendiri',
    badge: 'Paling Praktis',
    summary: 'Untuk paket Invite / Family seperti Gemini AI Pro atau Canva Pro, Anda cukup menyertakan alamat email pribadi. Tim MIC STORE mengirimkan undangan resmi tanpa meminta password Anda.',
    pros: [
      'Tidak perlu login ke akun baru atau akun orang lain',
      'Password akun Google/Canva Anda tetap rahasia 100%',
      'Semua proyek dan penyimpanan lama tetap menyatu'
    ],
    note: 'Cukup klik tautan undangan di kotak masuk email lalu status Pro langsung aktif.'
  },
  {
    id: 'sharing',
    title: 'Akun Sharing',
    badge: 'Hemat Maksimal',
    summary: 'Satu akun digunakan bersama beberapa pelanggan dengan profil terpisah sehingga biaya jauh lebih hemat. Email, kata sandi, dan pengaturan akun utama tidak boleh diubah.',
    pros: [
      'Biaya berlangganan paling ekonomis di kelasnya',
      'Fitur premium inti tetap terbuka penuh',
      'Didukung aturan pakai jelas agar semua pengguna nyaman'
    ],
    note: 'Selalu cek label jenis akun (Private / Invite / Sharing) pada setiap nama paket.'
  }
];

export const ORDER_STEPS = [
  {
    step: '01',
    tag: 'PILIH PAKET',
    title: 'Pilih Aplikasi & Durasi',
    description: 'Telusuri katalog MIC STORE, tentukan aplikasi, durasi langganan, dan periksa label garansi masing-masing paket.'
  },
  {
    step: '02',
    tag: 'HUBUNGI WA',
    title: 'Konfirmasi & Bayar via WhatsApp',
    description: 'Masukkan nomor WhatsApp aktif (serta email khusus paket Invite), lalu klik Hubungi WhatsApp untuk menerima detail pembayaran resmi dari admin (DANA, GoPay, OVO, ShopeePay, BCA, BRI, atau QRIS).'
  },
  {
    step: '03',
    tag: 'LANGSUNG AKTIF',
    title: 'Verifikasi & Akun Aktif 1–20 Menit',
    description: 'Admin memverifikasi pembayaran dan mengirim detail akun atau undangan langsung ke WhatsApp Anda (Jam layanan 08.00 – 22.00 WIB).'
  }
];

export const WARRANTY_RULES = [
  'Garansi berlaku penuh selama durasi yang tertera pada kartu paket. Paket bertanda "Tanpa Garansi" selalu ditampilkan jelas sebelum pembayaran.',
  'Jika akun gagal login, status Pro hilang sebelum waktunya, atau fitur premium terkendala, kirim tangkapan layar/video kendala ke WhatsApp admin untuk dibantu atau diganti baru sesuai antrean klaim.',
  'Garansi otomatis gugur apabila aturan pemakaian dilanggar—seperti mengubah email/password akun sharing, keluar dari grup undangan secara manual, atau login melebihi batas perangkat.'
];

export const FAQS = [
  {
    id: 'faq-1',
    category: 'Proses & Pengiriman',
    question: 'Berapa lama proses aktivasi setelah pembayaran dilakukan?',
    answer: 'Untuk paket berlabel Instan, aktivasi berlangsung otomatis dalam 1–5 menit. Untuk paket Proses Cepat dan Manual, tim admin MIC STORE memproses pesanan dalam 1–20 menit pada jam operasional 08.00 – 22.00 WIB.'
  },
  {
    id: 'faq-2',
    category: 'Garansi & Klaim',
    question: 'Apakah ada garansi untuk setiap pembelian di MIC STORE?',
    answer: 'Mayoritas paket di MIC STORE dilengkapi garansi resmi (mulai dari 7 hari, 14 hari, 1 bulan, hingga 6 bulan) sesuai keterangan masing-masing paket. Paket tertentu yang berlabel "Tanpa Garansi" akan selalu ditandai secara transparan sebelum checkout.'
  },
  {
    id: 'faq-3',
    category: 'Pembayaran',
    question: 'Bagaimana sistem pembayaran di MIC STORE?',
    answer: 'Seluruh pembayaran diarahkan dan dipandu langsung melalui WhatsApp Business resmi MIC STORE. Admin mendukung pembayaran via DANA, GoPay, OVO, ShopeePay, BCA, BRI, QRIS admin, dan transfer m-banking lainnya.'
  },
  {
    id: 'faq-4',
    category: 'Jenis Akun',
    question: 'Apa bedanya paket Private, Invite, dan Sharing?',
    answer: 'Paket Private memberi Anda satu akun penuh untuk dipakai sendiri. Paket Invite mengaktifkan fitur Pro langsung ke email pribadi Anda via undangan tanpa meminta password. Paket Sharing membagi penggunaan satu akun secara tertib dengan harga lebih terjangkau.'
  },
  {
    id: 'faq-5',
    category: 'Keamanan',
    question: 'Apakah MIC STORE meminta password email pribadi saya untuk paket Invite?',
    answer: 'Tidak pernah. Untuk paket Invite seperti Gemini AI Pro atau Canva Pro, admin hanya membutuhkan alamat email aktif untuk mengirimkan tautan undangan resmi.'
  },
  {
    id: 'faq-6',
    category: 'Garansi & Klaim',
    question: 'Bagaimana cara klaim garansi jika akun bermasalah?',
    answer: 'Simpan kode pesanan (contoh: MIC-260101), ambil screenshot atau video kendala, lalu kirim ke WhatsApp admin MIC STORE. Tim kami akan memeriksa status pesanan dan melakukan perbaikan atau penggantian akun sesuai antrean klaim.'
  },
  {
    id: 'faq-7',
    category: 'Proses & Pengiriman',
    question: 'Bagaimana jika saya memesan di luar jam operasional 22.00 WIB?',
    answer: 'Pesanan di luar jam 08.00 – 22.00 WIB tetap tercatat di sistem (dan paket Instan tetap diproses). Untuk paket Manual/Proses Cepat, pesanan akan diprioritaskan paling awal saat admin kembali online pukul 08.00 WIB.'
  },
  {
    id: 'faq-8',
    category: 'Produk',
    question: 'Apakah paket Gemini AI Pro Invite sudah termasuk Google One 2 TB?',
    answer: 'Ya, paket Gemini AI Pro via sistem invite family/workspace pada umumnya menyertakan akses penyimpanan Google One 2 TB selama masa langganan aktif, dan seluruh data tetap terpisah privat per akun Google.'
  }
];

export const TERMS_SECTIONS = [
  {
    title: '1. Ketentuan Umum Pemesanan',
    items: [
      'Pembeli wajib memastikan nomor WhatsApp yang diisi pada formulir checkout aktif dan benar karena detail akun dan notifikasi klaim dikirim melalui WhatsApp tersebut.',
      'Untuk produk bertipe Invite, pembeli wajib menuliskan alamat email yang valid dan belum tergabung dalam grup langganan sejenis yang masih aktif.'
    ]
  },
  {
    title: '2. Aturan Pemakaian Akun',
    items: [
      'Dilarang mengubah alamat email pemulihan, kata sandi, atau metode pembayaran pada akun Private maupun Sharing tanpa izin tertulis dari admin.',
      'Pembeli tidak diperkenankan membagikan detail login akun kepada pihak lain atau login melebihi batas perangkat yang ditentukan.',
      'Untuk paket Invite, dilarang keluar dari grup undangan sebelum masa langganan berakhir karena dapat memutus status Pro dan tidak dapat diundang ulang pada slot yang sama.'
    ]
  },
  {
    title: '3. Kebijakan Garansi & Pengembalian Dana',
    items: [
      'Garansi hanya berlaku sesuai label durasi garansi yang tercantum pada halaman produk saat transaksi dilakukan.',
      'Klaim garansi diproses dalam bentuk perbaikan akses atau penggantian akun baru sesuai sisa masa aktif. Pengembalian dana (refund) hanya dilakukan apabila stok pengganti kosong dalam waktu 2x24 jam.',
      'Kesalahan input email atau kelalaian pembeli yang melanggar aturan pemakaian tidak termasuk dalam cakupan garansi.'
    ]
  }
];
