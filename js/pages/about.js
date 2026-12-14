import { STORE_CONFIG } from '../config.js';
import { TERMS_SECTIONS, WARRANTY_RULES } from '../data/faq.js';
import { liveStoreState } from '../services/supabase.js';
import { ICONS } from '../components/icons.js';
import { buildWhatsAppUrl, escapeHtml } from '../utils/format.js';

export function renderAboutPage() {
  const waUrl = buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya ingin bekerja sama atau bertanya seputar layanan.`);
  const stats = liveStoreState.stats;

  const pillars = [
    {
      icon: ICONS.tag,
      title: 'Harga transparan',
      desc: 'Semua harga tampil terbuka di etalase utama dan detail paket tanpa harus chat terlebih dahulu. Harga selalu dibaca langsung dari database terbaru.'
    },
    {
      icon: ICONS.bolt,
      title: 'Proses cepat',
      desc: `Aktivasi umumnya ${STORE_CONFIG.activationEta} setelah pembayaran terkonfirmasi selama jam operasional admin (08.00 – 22.00 WIB). Order di luar jam operasional diproses segera saat admin online kembali.`
    },
    {
      icon: ICONS.shield,
      title: 'Bergaransi',
      desc: 'Setiap paket mencantumkan keterangan durasi & garansinya sendiri. Bila akun bermasalah bukan karena pelanggaran aturan pemakaian, tim kami bantu perbaiki atau ganti dengan akun baru.'
    },
    {
      icon: ICONS.key,
      title: 'Tidak pernah minta password',
      desc: 'Kami hanya membutuhkan data aktivasi sesuai paket (seperti email tujuan, nomor, atau username). Admin tidak pernah meminta password akun pribadimu.'
    }
  ];

  const aboutSteps = [
    'Pilih produk di etalase utama, lalu buka detailnya untuk melihat pilihan paket, durasi, dan garansi.',
    'Klik tombol Pesan atau Konfigurator — detail pesanan, email invite (jika perlu), dan kode order otomatis dibuat.',
    'Klik Hubungi WhatsApp untuk Pembayaran agar diarahkan langsung ke WhatsApp Business resmi MIC STORE.',
    'Setelah pembayaran terkonfirmasi oleh admin di WhatsApp, akses akun beserta panduan langsung dikirimkan.'
  ];

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">Tentang Kami</strong>
      </nav>

      <div style="margin-bottom:2rem;">
        <span style="color:var(--accent-teal);font-size:0.85rem;font-weight:700;">Tentang Kami</span>
        <h1 style="font-size:clamp(1.75rem,3.4vw,2.5rem);margin:0.3rem 0 0.65rem;">Tentang ${escapeHtml(STORE_CONFIG.shortName)}</h1>
        <p class="text-secondary" style="max-inline-size:66ch;font-size:1rem;margin-bottom:1.35rem;">
          ${escapeHtml(STORE_CONFIG.name)} adalah toko online produk dan layanan digital premium untuk kebutuhan di Indonesia: AI & produktivitas, aplikasi desain dan editing, streaming film & musik, hingga utilitas digital. Pemesanan praktis lewat website dan seluruh pembayaran dipandu langsung melalui WhatsApp resmi, akun aktif ${escapeHtml(STORE_CONFIG.activationEta)} dan bergaransi sesuai durasi paket.
        </p>

        <div class="surface-card" style="max-inline-size:680px;display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:1rem;">
          <div>
            <strong class="mono" style="font-size:1.35rem;display:block;color:var(--accent-indigo);">${escapeHtml(stats.processedOrders)}+</strong>
            <span class="text-muted" style="font-size:0.8rem;">Pesanan diproses</span>
          </div>
          <div>
            <strong class="mono" style="font-size:1.35rem;display:block;color:var(--accent-amber);">${escapeHtml(stats.avgRating)}/5</strong>
            <span class="text-muted" style="font-size:0.8rem;">Rating pelanggan</span>
          </div>
          <div>
            <strong class="mono" style="font-size:1.35rem;display:block;color:var(--accent-teal);">${escapeHtml(stats.activationEta)}</strong>
            <span class="text-muted" style="font-size:0.8rem;">Aktivasi</span>
          </div>
          <div>
            <strong class="mono" style="font-size:1.35rem;display:block;">${escapeHtml(stats.activeProducts)}</strong>
            <span class="text-muted" style="font-size:0.8rem;">Produk aktif</span>
          </div>
        </div>
      </div>

      <section style="margin-bottom:2rem;" aria-labelledby="pillars-title">
        <h2 id="pillars-title" style="font-size:1.35rem;margin-bottom:1rem;">Yang kami pegang</h2>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1rem;">
          ${pillars
            .map(
              (pillar) => `
            <article class="surface-card" style="display:flex;flex-direction:column;gap:0.45rem;">
              <h3 style="font-size:1rem;display:flex;align-items:center;gap:0.5rem;">
                <span style="color:var(--accent-teal);display:inline-flex;">${pillar.icon}</span>
                <span>${escapeHtml(pillar.title)}</span>
              </h3>
              <p class="text-secondary" style="font-size:0.875rem;">${escapeHtml(pillar.desc)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </section>

      <section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1rem;margin-bottom:2rem;" aria-label="Informasi operasional dan layanan">
        <article class="surface-card" style="display:flex;flex-direction:column;gap:0.75rem;">
          <h2 style="font-size:1.1rem;">Cara order</h2>
          <ol style="display:flex;flex-direction:column;gap:0.65rem;">
            ${aboutSteps
              .map(
                (text, idx) => `
              <li style="display:grid;grid-template-columns:1.65rem minmax(0,1fr);gap:0.6rem;align-items:start;font-size:0.875rem;" class="text-secondary">
                <span class="mono" style="inline-size:1.55rem;block-size:1.55rem;border-radius:50%;background:var(--accent-indigo-soft);color:var(--accent-indigo);font-weight:700;font-size:0.78rem;display:grid;place-items:center;">${idx + 1}</span>
                <span>${escapeHtml(text)}</span>
              </li>
            `
              )
              .join('')}
          </ol>
        </article>

        <article class="surface-card" style="display:flex;flex-direction:column;gap:0.75rem;">
          <h2 style="font-size:1.1rem;">Garansi & klaim</h2>
          <ul style="display:flex;flex-direction:column;gap:0.55rem;font-size:0.875rem;" class="text-secondary">
            ${WARRANTY_RULES.map(
              (rule) =>
                `<li style="display:flex;gap:0.5rem;align-items:start;"><span style="color:var(--accent-teal);flex-shrink:0;">${ICONS.check}</span><span>${escapeHtml(rule)}</span></li>`
            ).join('')}
            <li style="display:flex;gap:0.5rem;align-items:start;">
              <span style="color:var(--accent-teal);flex-shrink:0;">${ICONS.check}</span>
              <span>Hubungi admin lewat WhatsApp dan sertakan kode pesanan serta screenshot atau video kendalanya.</span>
            </li>
          </ul>
          <a href="#/tentang#syarat" style="color:var(--accent-indigo);font-weight:600;font-size:0.85rem;margin-top:auto;">Baca Syarat & Ketentuan lengkap ↓</a>
        </article>

        <article class="surface-card" style="display:flex;flex-direction:column;gap:0.65rem;">
          <h2 style="font-size:1.1rem;">Pembayaran via WhatsApp</h2>
          <p class="text-secondary" style="font-size:0.875rem;display:flex;gap:0.5rem;align-items:start;">
            <span style="color:var(--accent-teal);flex-shrink:0;">${ICONS.check}</span>
            <span><strong>Konfirmasi Admin WA:</strong> Seluruh transaksi pembayaran diarahkan langsung ke WhatsApp Business resmi MIC STORE (mendukung DANA, OVO, GoPay, ShopeePay, BCA, BRI, dan QRIS admin).</span>
          </p>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="inline-size:fit-content;">
            ${ICONS.whatsapp} Hubungi WhatsApp Pembayaran →
          </a>
        </article>

        <article class="surface-card" style="display:flex;flex-direction:column;gap:0.55rem;">
          <h2 style="font-size:1.1rem;">Jam operasional & kontak</h2>
          <p class="text-secondary" style="font-size:0.875rem;display:flex;align-items:center;gap:0.45rem;">
            ${ICONS.clock} ${escapeHtml(STORE_CONFIG.hours)}
          </p>
          <div style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.875rem;">
            <div><strong>WhatsApp admin:</strong> <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-teal);font-weight:600;">${escapeHtml(STORE_CONFIG.whatsappLocalDisplay)}</a></div>
            <div><strong>Instagram:</strong> <a href="${escapeHtml(STORE_CONFIG.socials.instagram)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-indigo);">${escapeHtml(STORE_CONFIG.socialHandles.instagram)}</a></div>
            <div><strong>TikTok:</strong> <a href="${escapeHtml(STORE_CONFIG.socials.tiktok)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-indigo);">${escapeHtml(STORE_CONFIG.socialHandles.tiktok)}</a></div>
            <div><strong>Facebook:</strong> <a href="${escapeHtml(STORE_CONFIG.socials.facebook)}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-indigo);">${escapeHtml(STORE_CONFIG.socialHandles.facebook)}</a></div>
          </div>
        </article>
      </section>

      <section id="syarat" class="surface-card" style="padding:clamp(1.5rem,3vw,2.25rem);">
        <h2 style="font-size:1.45rem;margin-bottom:0.4rem;">Syarat & Ketentuan Layanan</h2>
        <p class="text-secondary" style="margin-bottom:1.5rem;font-size:0.92rem;">Dengan melakukan pemesanan di ${escapeHtml(STORE_CONFIG.name)}, pembeli dianggap telah membaca dan menyetujui ketentuan berikut:</p>

        <div style="display:flex;flex-direction:column;gap:1.25rem;">
          ${TERMS_SECTIONS.map(
            (sec) => `
            <div>
              <h3 style="font-size:1.05rem;margin-bottom:0.5rem;">${escapeHtml(sec.title)}</h3>
              <ul style="display:flex;flex-direction:column;gap:0.4rem;" class="text-secondary">
                ${sec.items.map((item) => `<li style="font-size:0.9rem;">• ${escapeHtml(item)}</li>`).join('')}
              </ul>
            </div>
          `
          ).join('')}
        </div>

        <div style="margin-top:1.75rem;display:flex;gap:0.75rem;flex-wrap:wrap;">
          <a href="#/" class="btn btn-primary">Lihat Katalog Produk</a>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${ICONS.whatsapp} Hubungi Admin</a>
        </div>
      </section>
    </div>
  `;
}
