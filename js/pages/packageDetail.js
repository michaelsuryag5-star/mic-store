import { STORE_CONFIG } from '../config.js';
import { getPackageById, getProductBySlug } from '../data/catalog.js';
import { TESTIMONIALS } from '../data/testimonials.js';
import { openCheckoutModal } from '../components/checkoutModal.js';
import { ICONS, renderProductBadge, renderSpeedBadge } from '../components/icons.js';
import { showToast } from '../components/toast.js';
import { buildWhatsAppUrl, escapeHtml, formatMonthly, formatRupiah } from '../utils/format.js';
import { isFavorite, toggleFavorite } from '../utils/storage.js';

let activeTabByCode = {};

function getAccountTypeExplanation(type) {
  if (type === 'Invite') {
    return 'Invite: aktivasi langsung ke email pribadi Anda melalui tautan undangan resmi, tanpa berbagi password.';
  }
  if (type === 'Sharing') {
    return 'Sharing: akun dipakai bersama secara tertib dengan profil terpisah, dilarang mengubah kredensial utama.';
  }
  return 'Private: dipakai sendiri oleh Anda sepenuhnya, tidak dibagi dengan pembeli lain.';
}

function getPackageTerms(pkg) {
  const warrantyTitle = pkg.hasWarranty ? `GARANSI FULL (${pkg.warranty.toUpperCase()})` : 'PAKET TANPA GARANSI';
  const accountRule =
    pkg.accountType === 'Invite'
      ? 'Pelanggan wajib memberikan alamat email aktif yang belum tergabung dalam grup langganan sejenis.'
      : 'Pelanggan wajib menggunakan detail login sesuai panduan dan menjaga kerahasiaan akun.';

  const warrantyRule = pkg.hasWarranty
    ? `Garansi berlaku selama ${pkg.durationLabel} penuh apabila kendala bukan disebabkan kelalaian pembeli.`
    : 'Paket ini berlabel Tanpa Garansi secara transparan sebelum pembayaran; pastikan memahami ketentuannya sebelum order.';

  return {
    warrantyTitle,
    points: [
      `Pastikan perangkat dan koneksi dalam kondisi normal saat aktivasi ${pkg.productName} dilakukan.`,
      accountRule,
      'Akun tidak boleh mengubah pengaturan penting (email pemulihan, password utama, atau metode pembayaran) selama masa aktif.',
      `Masa aktif (${pkg.durationLabel}) dihitung sejak paket berhasil diaktifkan oleh sistem atau admin.`,
      'Tidak menerima komplain akibat kesalahan input email/data atau pelanggaran aturan pemakaian oleh pelanggan.',
      warrantyRule,
      'Jika terjadi kendala teknis, silakan hubungi WhatsApp admin dengan menyertakan kode pesanan serta screenshot kendala.'
    ]
  };
}

export function renderPackageDetailPage(code) {
  const pkg = getPackageById(code);
  const product = pkg ? getProductBySlug(pkg.productSlug) : null;

  if (!pkg || !product) {
    return `
      <div class="container section-block">
        <div class="surface-card" style="text-align:center;padding:3rem 1.5rem;">
          <h1 style="margin-bottom:0.5rem;">Paket Tidak Ditemukan</h1>
          <p class="text-secondary" style="margin-bottom:1.25rem;">Paket yang Anda cari tidak tersedia atau telah dinonaktifkan.</p>
          <a href="#/pricelist" class="btn btn-primary">Lihat Semua Pricelist</a>
        </div>
      </div>
    `;
  }

  const activeTab = activeTabByCode[pkg.id] || 'deskripsi';
  const favorited = isFavorite(pkg.id);
  const terms = getPackageTerms(pkg);
  const matchingReviews = TESTIMONIALS.filter(
    (t) => t.packageTitle.toUpperCase() === pkg.title.toUpperCase()
  );

  const waUrl = buildWhatsAppUrl(
    `Halo admin ${STORE_CONFIG.name}, saya ingin bertanya/order paket *${pkg.title}* (${formatRupiah(pkg.price)}).`
  );

  const whyBuyItems = [
    { icon: ICONS.bolt, title: 'Proses aktivasi cepat', desc: `${STORE_CONFIG.activationEta} setelah bayar` },
    { icon: ICONS.shield, title: pkg.hasWarranty ? 'Bergaransi' : 'Harga transparan', desc: pkg.hasWarranty ? 'Sesuai durasi paket' : 'Tanpa biaya tersembunyi' },
    { icon: ICONS.message, title: 'Admin responsif', desc: 'Siap membantu 08.00 – 22.00 WIB' },
    { icon: ICONS.checkCircle, title: 'Aman & terpercaya', desc: 'Ribuan transaksi sukses' }
  ];

  const specRows = [
    { label: 'Masa aktif', value: pkg.durationLabel },
    { label: 'Jenis akun', value: getAccountTypeExplanation(pkg.accountType) },
    { label: 'Garansi', value: pkg.hasWarranty ? `Garansi penuh (${pkg.warranty})` : 'Tanpa Garansi (tertulis jelas sebelum order)' },
    { label: 'Harga', value: formatRupiah(pkg.price), isMono: true },
    { label: 'Waktu aktivasi', value: `${STORE_CONFIG.activationEta} setelah pembayaran, admin online 08.00 – 22.00 WIB` },
    { label: 'Pengiriman', value: 'Detail akun atau undangan aktivasi dikirim langsung ke WhatsApp aktif Anda' },
    { label: 'Pembayaran', value: 'Seluruh pembayaran dipandu langsung melalui WhatsApp resmi MIC STORE (Transfer Bank, E-Wallet, & QRIS admin)' }
  ];

  return `
    <div class="container section-block">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:1.25rem;">
        <nav class="breadcrumb" aria-label="Breadcrumb" style="margin:0;">
          <a href="#/">Beranda</a>
          <span aria-hidden="true">›</span>
          <a href="#/produk/${product.slug}">${escapeHtml(product.name)}</a>
          <span aria-hidden="true">›</span>
          <strong style="color:var(--text-primary);">${escapeHtml(pkg.title)}</strong>
        </nav>

        <button
          type="button"
          class="btn btn-outline btn-sm favorite-btn ${favorited ? 'is-favorited' : ''}"
          id="pkg-favorite-btn"
          aria-pressed="${favorited}"
        >
          ${favorited ? ICONS.heartFilled : ICONS.heart}
          <span>${favorited ? 'Difavoritkan' : 'Favorit'}</span>
        </button>
      </div>

      <section class="pkg-detail-hero">
        <div class="pkg-showcase-panel" style="background:linear-gradient(145deg,${product.tint},var(--bg-surface-1));">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
            ${renderSpeedBadge(pkg.deliverySpeed)}
            <span class="pay-tag">${escapeHtml(pkg.accountType)} • ${escapeHtml(pkg.durationLabel)}</span>
          </div>

          <div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:0.85rem;margin-block:0.5rem;">
            ${renderProductBadge(product.slug, 76)}
            <div>
              <span style="font-size:0.76rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">${escapeHtml(product.categoryLabel)}</span>
              <h2 style="font-size:1.35rem;margin-top:0.2rem;">${escapeHtml(product.name)}</h2>
              <p class="text-secondary" style="font-size:0.86rem;max-inline-size:36ch;margin-top:0.3rem;">${escapeHtml(product.shortDesc)}</p>
            </div>
          </div>

          <div style="display:flex;justify-content:center;gap:0.45rem;flex-wrap:wrap;">
            <span class="pay-tag">${escapeHtml(product.etaText)}</span>
            <span class="pay-tag">${escapeHtml(pkg.warranty)}</span>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:1.1rem;justify-content:center;">
          <h1 style="font-size:clamp(1.45rem,2.7vw,2.05rem);">${escapeHtml(pkg.title)}</h1>

          <div class="surface-card" style="display:flex;flex-direction:column;gap:0.6rem;">
            <div class="tier-price-row">
              <strong class="mono" style="font-size:2rem;font-weight:800;color:var(--accent-indigo);">${formatRupiah(pkg.price)}</strong>
              ${pkg.originalPrice ? `<span class="mono price-strike" style="font-size:1rem;">${formatRupiah(pkg.originalPrice)}</span>` : ''}
              ${pkg.isPromo ? `<span class="badge badge-promo">Hemat -${pkg.discountPercent}%</span>` : ''}
            </div>
            ${pkg.monthlyEstimate ? `<div class="mono text-secondary" style="font-size:0.84rem;">${escapeHtml(formatMonthly(pkg.monthlyEstimate))}</div>` : ''}

            <div style="font-size:0.86rem;font-weight:600;color:${pkg.hasWarranty ? 'var(--accent-teal)' : 'var(--text-muted)'};display:flex;align-items:center;gap:0.4rem;">
              ${ICONS.shield} <span>${escapeHtml(pkg.warranty)}</span>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:0.85rem;font-size:0.82rem;color:var(--text-secondary);padding-top:0.35rem;border-top:1px solid var(--border-subtle);">
              <span style="display:inline-flex;align-items:center;gap:0.35rem;">
                <span class="pulse-dot" aria-hidden="true"></span> Stok: <strong class="mono">${pkg.stock}</strong>
              </span>
              <span class="mono">${pkg.sold} terjual</span>
              <span style="display:inline-flex;align-items:center;gap:0.3rem;" class="mono">
                ${ICONS.eye} <span id="pkg-views-count">${pkg.views}</span> dilihat
              </span>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:0.75rem;">
            <button type="button" class="btn btn-primary" id="pkg-buy-now-btn" style="padding-block:0.85rem;">
              ${ICONS.whatsapp} Beli Sekarang via WhatsApp
            </button>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="padding-block:0.85rem;">
              ${ICONS.message} Hubungi WhatsApp
            </a>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:1rem;font-size:0.82rem;color:var(--text-secondary);">
            <span style="display:inline-flex;align-items:center;gap:0.35rem;">${ICONS.bolt} Aktif ${escapeHtml(STORE_CONFIG.activationEta)}</span>
            <span style="display:inline-flex;align-items:center;gap:0.35rem;">${ICONS.shield} ${pkg.hasWarranty ? 'Bergaransi' : 'Jelas & Transparan'}</span>
            <span style="display:inline-flex;align-items:center;gap:0.35rem;">${ICONS.checkCircle} Terpercaya</span>
          </div>

          <div>
            <a href="#/produk/${product.slug}" style="color:var(--accent-indigo);font-weight:700;font-size:0.88rem;">
              Lihat semua paket ${escapeHtml(product.name)} ›
            </a>
          </div>
        </div>
      </section>

      <section class="surface-card" style="margin-bottom:2rem;padding:0;overflow:clip;" aria-label="Deskripsi dan syarat paket">
        <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid var(--border-subtle);" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected="${activeTab === 'deskripsi'}"
            data-pkg-tab="deskripsi"
            style="padding:1rem;border:0;background:${activeTab === 'deskripsi' ? 'var(--accent-indigo-soft)' : 'transparent'};color:${activeTab === 'deskripsi' ? 'var(--accent-indigo)' : 'var(--text-secondary)'};font-weight:700;font-size:0.85rem;letter-spacing:0.06em;border-bottom:2px solid ${activeTab === 'deskripsi' ? 'var(--accent-indigo)' : 'transparent'};cursor:pointer;"
          >DESKRIPSI</button>
          <button
            type="button"
            role="tab"
            aria-selected="${activeTab === 'snk'}"
            data-pkg-tab="snk"
            style="padding:1rem;border:0;background:${activeTab === 'snk' ? 'var(--accent-indigo-soft)' : 'transparent'};color:${activeTab === 'snk' ? 'var(--accent-indigo)' : 'var(--text-secondary)'};font-weight:700;font-size:0.85rem;letter-spacing:0.06em;border-bottom:2px solid ${activeTab === 'snk' ? 'var(--accent-indigo)' : 'transparent'};cursor:pointer;"
          >S &amp; K</button>
        </div>

        <div style="padding:1.35rem;">
          ${
            activeTab === 'deskripsi'
              ? `
            <div style="display:flex;flex-direction:column;gap:0.75rem;font-size:0.9375rem;" class="text-secondary">
              <p style="color:var(--text-primary);font-weight:600;">
                Nikmati pengalaman menggunakan ${escapeHtml(product.name)} dengan akses ${escapeHtml(pkg.accountType.toUpperCase())} selama ${escapeHtml(pkg.durationLabel)}.
              </p>
              <strong style="color:var(--text-primary);">Keunggulan:</strong>
              <ul style="display:flex;flex-direction:column;gap:0.45rem;">
                ${pkg.features
                  .map(
                    (feat) =>
                      `<li style="display:flex;gap:0.5rem;align-items:start;"><span style="color:var(--accent-teal);flex-shrink:0;">${ICONS.check}</span><span>${escapeHtml(feat)}</span></li>`
                  )
                  .join('')}
                <li style="display:flex;gap:0.5rem;align-items:start;">
                  <span style="color:var(--accent-teal);flex-shrink:0;">${ICONS.check}</span>
                  <span>Masa aktif ${escapeHtml(pkg.durationLabel)} dengan proses aktivasi ${escapeHtml(pkg.deliverySpeed)}.</span>
                </li>
              </ul>
            </div>
          `
              : `
            <div style="display:flex;flex-direction:column;gap:0.65rem;font-size:0.9rem;" class="text-secondary">
              <strong style="color:var(--text-primary);">${escapeHtml(terms.warrantyTitle)}</strong>
              <ol style="display:flex;flex-direction:column;gap:0.45rem;">
                ${terms.points.map((pt, idx) => `<li>${idx + 1}. ${escapeHtml(pt)}</li>`).join('')}
              </ol>
            </div>
          `
          }
        </div>
      </section>

      <section style="margin-bottom:2rem;" aria-labelledby="pkg-spec-heading">
        <h2 id="pkg-spec-heading" style="font-size:1.3rem;margin-bottom:0.85rem;">Detail paket ${escapeHtml(pkg.title)}</h2>
        <dl class="spec-list">
          ${specRows
            .map(
              (row) => `
            <div class="spec-row">
              <dt class="spec-label">${escapeHtml(row.label)}</dt>
              <dd class="spec-value ${row.isMono ? 'mono' : ''}" style="margin:0;">${escapeHtml(row.value)}</dd>
            </div>
          `
            )
            .join('')}
        </dl>
      </section>

      <section class="surface-card" style="margin-bottom:2rem;" aria-labelledby="pkg-reviews-heading">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.35rem;">
          <h2 id="pkg-reviews-heading" style="font-size:1.1rem;display:flex;align-items:center;gap:0.45rem;">
            <span style="color:var(--accent-amber);">${ICONS.star}</span>
            <span>Rating &amp; Ulasan Pembeli</span>
          </h2>
          <a href="#/testimoni" style="font-size:0.84rem;color:var(--accent-indigo);font-weight:600;">Lihat semua testimoni →</a>
        </div>
        <p class="text-muted" style="font-size:0.84rem;margin-bottom:1rem;">Ulasan khusus untuk paket ini dari pembeli yang sudah melakukan transaksi di ${escapeHtml(STORE_CONFIG.name)}.</p>

        ${
          matchingReviews.length
            ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:0.85rem;">
            ${matchingReviews
              .map(
                (rev) => `
              <article style="padding:1rem;border-radius:var(--radius-md);background:var(--bg-surface-2);border:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:0.5rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:0.88rem;">${escapeHtml(rev.customer)} • ${escapeHtml(rev.city)}</strong>
                  <span style="color:var(--accent-amber);display:inline-flex;gap:0.1rem;">${Array.from({ length: rev.rating }, () => ICONS.star).join('')}</span>
                </div>
                <p class="text-secondary" style="font-size:0.86rem;">"${escapeHtml(rev.quote)}"</p>
                <span class="text-muted mono" style="font-size:0.76rem;">${escapeHtml(rev.date)}</span>
              </article>
            `
              )
              .join('')}
          </div>
        `
            : `
          <div style="padding:1.25rem;border-radius:var(--radius-md);background:var(--bg-surface-2);border:1px dashed var(--border-strong);text-align:center;color:var(--text-muted);font-size:0.88rem;">
            Belum ada ulasan pembeli untuk paket ini.
          </div>
        `
        }
      </section>

      <section aria-labelledby="why-micstore-heading">
        <h2 id="why-micstore-heading" style="font-size:1.3rem;margin-bottom:1rem;">Kenapa beli di ${escapeHtml(STORE_CONFIG.shortName)}?</h2>
        <div class="why-grid">
          ${whyBuyItems
            .map(
              (item) => `
            <article class="surface-card" style="display:flex;flex-direction:column;gap:0.45rem;">
              <span style="inline-size:2.2rem;block-size:2.2rem;border-radius:var(--radius-sm);background:var(--accent-indigo-soft);color:var(--accent-indigo);display:grid;place-items:center;">
                ${item.icon}
              </span>
              <strong style="font-size:0.95rem;margin-top:0.2rem;">${escapeHtml(item.title)}</strong>
              <p class="text-muted" style="font-size:0.84rem;">${escapeHtml(item.desc)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </section>
    </div>
  `;
}

export function bindPackageDetailEvents(code, rerender) {
  const main = document.getElementById('app-main');
  const pkg = getPackageById(code);
  if (!main || !pkg) return;

  main.querySelector('#pkg-buy-now-btn')?.addEventListener('click', () => {
    openCheckoutModal(pkg.id);
  });

  main.querySelector('#pkg-favorite-btn')?.addEventListener('click', () => {
    const added = toggleFavorite(pkg.id);
    showToast(added ? `${pkg.title} disimpan ke Favorit.` : `${pkg.title} dihapus dari Favorit.`);
    rerender();
  });

  main.querySelectorAll('[data-pkg-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTabByCode[pkg.id] = btn.dataset.pkgTab;
      rerender();
    });
  });
}
