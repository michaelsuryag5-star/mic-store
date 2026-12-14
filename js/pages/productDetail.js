import { STORE_CONFIG } from '../config.js';
import { getProductBySlug } from '../data/catalog.js';
import { ICONS, renderProductBadge, renderSpeedBadge } from '../components/icons.js';
import { openCheckoutModal } from '../components/checkoutModal.js';
import { escapeHtml, formatMonthly, formatRupiah } from '../utils/format.js';
import { getSavedMemberWhatsapp } from '../utils/storage.js';

let selectedPackageBySlug = {};

export function renderProductDetailPage(slug) {
  const product = getProductBySlug(slug);
  if (!product) {
    return `
      <div class="container section-block">
        <div class="surface-card" style="text-align:center;padding:3rem 1.5rem;">
          <h1 style="margin-bottom:0.5rem;">Produk Tidak Ditemukan</h1>
          <p class="text-secondary" style="margin-bottom:1.25rem;">Aplikasi yang Anda cari belum tersedia atau tautan berubah.</p>
          <a href="#/" class="btn btn-primary">Kembali ke Beranda</a>
        </div>
      </div>
    `;
  }

  const currentPkgId = selectedPackageBySlug[slug] || product.packages[0].id;
  const selectedPkg = product.packages.find((p) => p.id === currentPkgId) || product.packages[0];
  selectedPackageBySlug[slug] = selectedPkg.id;

  const savedWa = getSavedMemberWhatsapp();

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <span>${escapeHtml(product.categoryLabel)}</span>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">${escapeHtml(product.name)}</strong>
      </nav>

      <div class="surface-card" style="margin-bottom:1.5rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;background:linear-gradient(135deg,${product.tint},var(--bg-surface-1));">
        <div style="display:flex;align-items:center;gap:1rem;">
          ${renderProductBadge(product.slug, 56)}
          <div>
            <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.25rem;">
              <h1 style="font-size:clamp(1.45rem,2.6vw,2rem);">${escapeHtml(product.name)}</h1>
              <span class="badge badge-cepat">${ICONS.bolt} ${escapeHtml(product.etaText)}</span>
            </div>
            <p class="text-secondary" style="font-size:0.9375rem;max-inline-size:62ch;">${escapeHtml(product.shortDesc)}</p>
            <p class="text-muted" style="font-size:0.82rem;margin-top:0.35rem;">
              ${product.packages.length} pilihan paket • Mulai dari <strong class="mono">${formatRupiah(product.startingPrice)}</strong>
            </p>
          </div>
        </div>
        <a href="#/" class="btn btn-outline btn-sm">‹ Semua Aplikasi</a>
      </div>

      <div class="product-detail-layout">
        <div style="display:flex;flex-direction:column;gap:1rem;">
          <h2 style="font-size:1.15rem;">Pilih Varian Paket</h2>
          <div class="package-tiers-grid">
            ${product.packages
              .map((pkg) => {
                const isSelected = pkg.id === selectedPkg.id;
                return `
              <label class="tier-card ${isSelected ? 'is-selected' : ''}" data-select-pkg="${pkg.id}">
                <input type="radio" name="selected_package" value="${pkg.id}" ${isSelected ? 'checked' : ''} class="sr-only">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                  ${renderSpeedBadge(pkg.deliverySpeed)}
                  ${pkg.isPromo ? `<span class="badge badge-promo">-${pkg.discountPercent}%</span>` : `<span class="pay-tag">${escapeHtml(pkg.accountType)}</span>`}
                </div>

                <h3 style="font-size:0.98rem;line-height:1.35;">${escapeHtml(pkg.title)}</h3>

                <div>
                  <div class="tier-price-row">
                    <span class="price-current">${formatRupiah(pkg.price)}</span>
                    ${pkg.originalPrice ? `<span class="price-strike">${formatRupiah(pkg.originalPrice)}</span>` : ''}
                  </div>
                  ${pkg.monthlyEstimate ? `<div class="mono text-secondary" style="font-size:0.78rem;">${escapeHtml(formatMonthly(pkg.monthlyEstimate))}</div>` : ''}
                </div>

                <ul style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.82rem;" class="text-secondary">
                  ${pkg.features
                    .slice(0, 3)
                    .map(
                      (feat) =>
                        `<li style="display:flex;gap:0.4rem;align-items:start;"><span style="color:var(--accent-teal);flex-shrink:0;">${ICONS.check}</span><span>${escapeHtml(feat)}</span></li>`
                    )
                    .join('')}
                </ul>

                <div style="margin-top:auto;padding-top:0.65rem;border-top:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;gap:0.5rem;">
                  <span style="font-weight:600;color:${pkg.hasWarranty ? 'var(--accent-teal)' : 'var(--text-muted)'};">
                    ${pkg.hasWarranty ? ICONS.shield : ''} ${escapeHtml(pkg.warranty)}
                  </span>
                  <a href="#/paket/${pkg.id}" data-pkg-detail-link style="color:var(--accent-indigo);font-weight:700;">Detail &amp; S&amp;K →</a>
                </div>
                <div class="text-muted mono" style="font-size:0.74rem;">${pkg.sold} terjual • Stok ${pkg.stock} • ${pkg.views} dilihat</div>
              </label>
            `;
              })
              .join('')}
          </div>
        </div>

        <aside id="order-payment-box" class="sticky-configurator surface-card" aria-label="Konfigurator pesanan">
          <form id="inline-order-form" style="display:flex;flex-direction:column;gap:0.95rem;">
            <div>
              <span class="badge badge-instan" style="margin-bottom:0.4rem;">Order Cepat</span>
              <h2 style="font-size:1.1rem;" id="cfg-pkg-title">${escapeHtml(selectedPkg.title)}</h2>
              <p class="text-muted" style="font-size:0.8rem;" id="cfg-pkg-meta">
                ${escapeHtml(selectedPkg.warranty)} • Stok: ${selectedPkg.stock}
              </p>
            </div>

            <div style="display:grid;grid-template-columns:1fr 95px;gap:0.65rem;">
              <div class="field-group">
                <label for="cfg-wa">Nomor WhatsApp</label>
                <input id="cfg-wa" class="input-control" type="tel" required placeholder="0812xxxxxxxx" value="${escapeHtml(savedWa)}">
              </div>
              <div class="field-group">
                <label for="cfg-qty">Jumlah</label>
                <input id="cfg-qty" class="input-control mono" type="number" min="1" max="${selectedPkg.stock}" value="1">
              </div>
            </div>

            <div class="field-group" id="cfg-email-group" style="${selectedPkg.accountType === 'Invite' ? '' : 'display:none;'}">
              <label for="cfg-email">Email Pribadi (Wajib untuk Invite)</label>
              <input id="cfg-email" class="input-control" type="email" ${selectedPkg.accountType === 'Invite' ? 'required' : ''} placeholder="nama@gmail.com">
            </div>

            <div style="padding:0.85rem;border-radius:var(--radius-md);background:var(--bg-surface-2);display:flex;justify-content:space-between;align-items:center;">
              <span class="text-secondary" style="font-size:0.875rem;">Total Bayar</span>
              <strong class="mono" id="cfg-total" style="font-size:1.25rem;color:var(--accent-indigo);">${formatRupiah(selectedPkg.price)}</strong>
            </div>

            <button type="submit" class="btn btn-primary" style="inline-size:100%;">
              ${ICONS.whatsapp} Pesan &amp; Bayar via WhatsApp
            </button>
            <a href="#/paket/${selectedPkg.id}" class="btn btn-outline btn-sm" style="inline-size:100%;">
              Lihat Detail, S&amp;K &amp; Ulasan Paket →
            </a>
          </form>
        </aside>
      </div>
    </div>
  `;
}

export function bindProductDetailEvents(slug, rerender) {
  const main = document.getElementById('app-main');
  const product = getProductBySlug(slug);
  if (!main || !product) return;

  main.querySelectorAll('[data-pkg-detail-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  });

  main.querySelectorAll('[data-select-pkg]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('[data-pkg-detail-link]')) return;
      if (e.target.tagName === 'INPUT') return;
      e.preventDefault();
      selectedPackageBySlug[slug] = card.dataset.selectPkg;
      rerender();
      requestAnimationFrame(() => {
        const paymentBox = document.getElementById('order-payment-box');
        if (!paymentBox) return;
        const rect = paymentBox.getBoundingClientRect();
        const isMobile = window.matchMedia('(max-width: 960px)').matches;
        const isOutOfView = rect.top < 72 || rect.bottom > window.innerHeight;
        if (isMobile || isOutOfView) {
          paymentBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  });

  const qtyInput = main.querySelector('#cfg-qty');
  const totalEl = main.querySelector('#cfg-total');
  const currentPkg =
    product.packages.find((p) => p.id === selectedPackageBySlug[slug]) || product.packages[0];

  qtyInput?.addEventListener('input', () => {
    const q = Math.max(1, Math.min(currentPkg.stock, Number(qtyInput.value) || 1));
    if (totalEl) totalEl.textContent = formatRupiah(currentPkg.price * q);
  });

  main.querySelector('#inline-order-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const wa = main.querySelector('#cfg-wa')?.value || '';
    const email = main.querySelector('#cfg-email')?.value || '';
    const qty = Number(main.querySelector('#cfg-qty')?.value || 1);
    const paymentMethod = STORE_CONFIG.paymentMethods[0];

    openCheckoutModal(currentPkg.id, {
      whatsapp: wa,
      inviteEmail: email,
      qty,
      paymentMethod,
      autoSubmit: true
    });
  });
}
