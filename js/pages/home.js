import { STORE_CONFIG } from '../config.js';
import {
  CATEGORIES,
  PRODUCTS,
  RECENT_ACTIVITY,
  getPromoPackages
} from '../data/catalog.js';
import { ACCOUNT_TYPES, FAQS, ORDER_STEPS, WARRANTY_RULES } from '../data/faq.js';
import { ICONS, renderProductBadge, renderSpeedBadge } from '../components/icons.js';
import { openCheckoutModal } from '../components/checkoutModal.js';
import {
  buildWhatsAppUrl,
  escapeHtml,
  formatCountdown,
  formatMonthly,
  formatRupiah
} from '../utils/format.js';

const homeState = {
  search: '',
  category: 'all',
  speed: 'all',
  warrantyOnly: false,
  sort: 'bestseller',
  viewMode: 'grid',
  activeAccountTab: 'private'
};

function getFilteredProducts() {
  const query = homeState.search.trim().toLowerCase();

  const items = PRODUCTS.filter((product) => {
    if (homeState.category === 'promo' && !product.hasPromo) return false;
    if (
      homeState.category !== 'all' &&
      homeState.category !== 'promo' &&
      product.category !== homeState.category
    ) {
      return false;
    }

    if (homeState.speed !== 'all') {
      const hasSpeed = product.packages.some((p) => p.deliverySpeed === homeState.speed);
      if (!hasSpeed) return false;
    }

    if (homeState.warrantyOnly && !product.hasWarranty) return false;

    if (query) {
      const matchName = product.name.toLowerCase().includes(query);
      const matchDesc = product.shortDesc.toLowerCase().includes(query);
      const matchPkg = product.packages.some((p) => p.title.toLowerCase().includes(query));
      if (!matchName && !matchDesc && !matchPkg) return false;
    }

    return true;
  });

  return items.sort((a, b) => {
    if (homeState.sort === 'cheapest') return a.startingPrice - b.startingPrice;
    if (homeState.sort === 'expensive') return b.startingPrice - a.startingPrice;
    return b.totalSold - a.totalSold || a.startingPrice - b.startingPrice;
  });
}

function getCategoryCount(catId) {
  if (catId === 'all') return PRODUCTS.length;
  if (catId === 'promo') return PRODUCTS.filter((p) => p.hasPromo).length;
  return PRODUCTS.filter((p) => p.category === catId).length;
}

export function renderHomePage(remainingPromoSeconds) {
  const promo = getPromoPackages()[0];
  const cd = formatCountdown(remainingPromoSeconds);
  const filteredProducts = getFilteredProducts();
  const minStorePriceRaw = Math.min(
    ...PRODUCTS.map((p) => Number(p.startingPrice || 0)).filter((v) => v > 0)
  );
  const minStorePrice = Number.isFinite(minStorePriceRaw) ? minStorePriceRaw : 11500;
  const waUrl = buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya ingin bertanya soal stok & paket produk.`);

  return `
    <section class="hero-section">
      <div class="container bento-hero">
        <div class="hero-editorial">
          <div style="display:flex;flex-direction:column;gap:0.9rem;position:relative;z-index:1;">
            <span class="hero-kicker">
              ${ICONS.star} Produk Digital Resmi & Bergaransi
            </span>
            <h1 class="hero-title">
              Langganan Digital <span class="accent-gradient-text">Hemat</span> & Bergaransi
            </h1>
            <p class="hero-lead">
              Canva Pro, Gemini AI, Muse AI, ChatGPT, CapCut Pro, hingga ExpressVPN — mulai
              <strong class="mono">${formatRupiah(minStorePrice)}</strong>. Aktivasi cepat 1–20 menit langsung melalui WhatsApp resmi dengan garansi jelas di setiap paket.
            </p>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.85rem;position:relative;z-index:1;">
            <form class="hero-search-form" id="hero-search-form" role="search">
              ${ICONS.search}
              <label for="hero-search-input" class="sr-only">Cari produk digital</label>
              <input
                id="hero-search-input"
                type="search"
                placeholder="Cari aplikasi atau paket (mis. Gemini, Canva, ChatGPT)..."
                value="${escapeHtml(homeState.search)}"
              >
              <button type="submit" class="btn btn-primary btn-sm">Cari</button>
            </form>

            <div class="hero-quick-chips" aria-label="Pencarian populer">
              <span class="text-muted" style="font-size:0.78rem;">Populer:</span>
              ${PRODUCTS.slice(0, 5)
                .map(
                  (p) =>
                    `<a href="#/produk/${p.slug}" class="chip">${escapeHtml(p.name)} • ${formatRupiah(p.startingPrice)}</a>`
                )
                .join('')}
            </div>

            <div class="hero-cta-row">
              <a href="#katalog-workbench" class="btn btn-primary">Jelajahi Katalog ↓</a>
              <a href="#/pricelist" class="btn btn-outline">Pricelist Lengkap</a>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">
                ${ICONS.whatsapp} Tanya Admin
              </a>
            </div>
          </div>
        </div>

        <div class="hero-bento-right">
          ${
            promo
              ? `
          <article class="bento-spotlight">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <span class="badge badge-promo">${ICONS.bolt} FLASH PROMO • -${promo.discountPercent}%</span>
              <div class="mono" style="font-size:0.78rem;background:rgba(255,255,255,0.1);padding:0.25rem 0.6rem;border-radius:var(--radius-pill);" data-promo-countdown>
                Berakhir <span data-cd-hours>${cd.hours}</span>:<span data-cd-mins>${cd.minutes}</span>:<span data-cd-secs>${cd.seconds}</span>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:0.85rem;">
              ${renderProductBadge(promo.productSlug, 48)}
              <div>
                <h2 style="font-size:1.05rem;"><a href="#/paket/${promo.id}">${escapeHtml(promo.title)}</a></h2>
                <p style="font-size:0.82rem;color:#cbd5e1;">${escapeHtml(formatMonthly(promo.monthlyEstimate))} • Stok: ${promo.stock}</p>
              </div>
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;padding-top:0.35rem;border-top:1px solid rgba(255,255,255,0.14);">
              <div class="tier-price-row">
                <strong class="mono" style="font-size:1.4rem;color:#fbbf24;">${formatRupiah(promo.price)}</strong>
                <span class="mono" style="font-size:0.85rem;text-decoration:line-through;color:#94a3b8;">${formatRupiah(promo.originalPrice)}</span>
              </div>
              <button type="button" class="btn btn-amber btn-sm" data-quick-order="${promo.id}">
                Pesan Promo →
              </button>
            </div>
          </article>
          `
              : ''
          }

          <div class="bento-tile">
            <span class="badge badge-garansi">${ICONS.shield} Terpercaya</span>
            <div>
              <div class="mono" style="font-size:1.45rem;font-weight:800;">10.000+</div>
              <p class="text-secondary" style="font-size:0.82rem;">Pelanggan puas dengan garansi ganti baru.</p>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);padding-top:0.4rem;border-top:1px solid var(--border-subtle);">
              <span>Rating 4.9★</span>
              <span>Proses 1–20 mnt</span>
            </div>
          </div>

          <div class="bento-tile">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.78rem;font-weight:700;color:var(--accent-teal);display:inline-flex;align-items:center;gap:0.3rem;">
                <span class="pulse-dot" aria-hidden="true"></span> Order Terbaru
              </span>
              <a href="#/lacak" style="font-size:0.75rem;color:var(--accent-indigo);font-weight:600;">Lacak →</a>
            </div>
            <ul style="display:flex;flex-direction:column;gap:0.45rem;">
              ${RECENT_ACTIVITY.slice(0, 3)
                .map(
                  (act) => `
                <li style="font-size:0.78rem;display:flex;justify-content:space-between;gap:0.4rem;align-items:center;">
                  <a href="#/produk/${act.slug}" style="font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(act.packageTitle)}</a>
                  <span class="text-muted" style="flex-shrink:0;">${escapeHtml(act.timeAgo)}</span>
                </li>
              `
                )
                .join('')}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" id="katalog-workbench">
      <div class="container">
        <div style="margin-bottom:1.35rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:0.75rem;">
          <div>
            <h2 style="font-size:clamp(1.4rem,2.4vw,1.85rem);">Katalog Aplikasi & Layanan</h2>
            <p class="text-secondary" style="font-size:0.9375rem;">Filter kategori, kecepatan pengiriman, atau langsung bandingkan paket per aplikasi.</p>
          </div>
          <a href="#/pricelist" class="btn btn-outline btn-sm">Buka Tabel Pricelist →</a>
        </div>

        <div class="workbench-layout">
          <aside class="workbench-sidebar" aria-label="Filter katalog">
            <div class="sidebar-panel">
              <div class="field-group">
                <label for="sidebar-search">Cari Cepat</label>
                <input
                  id="sidebar-search"
                  class="input-control"
                  type="search"
                  placeholder="Ketik nama aplikasi..."
                  value="${escapeHtml(homeState.search)}"
                >
              </div>

              <div>
                <p style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.5rem;">Kategori</p>
                <div class="sidebar-cat-list">
                  ${CATEGORIES.map(
                    (cat) => `
                    <button
                      type="button"
                      class="sidebar-cat-btn ${homeState.category === cat.id ? 'is-active' : ''}"
                      data-filter-category="${cat.id}"
                    >
                      <span>${escapeHtml(cat.label)}</span>
                      <span class="count-pill">${getCategoryCount(cat.id)}</span>
                    </button>
                  `
                  ).join('')}
                </div>
              </div>

              <div>
                <p style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.5rem;">Kecepatan Proses</p>
                <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
                  ${['all', 'Instan', 'Proses Cepat', 'Manual']
                    .map(
                      (spd) => `
                    <button
                      type="button"
                      class="chip ${homeState.speed === spd ? 'is-active' : ''}"
                      data-filter-speed="${spd}"
                    >${spd === 'all' ? 'Semua' : escapeHtml(spd)}</button>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <label style="display:flex;align-items:center;gap:0.55rem;font-size:0.875rem;font-weight:600;cursor:pointer;">
                <input type="checkbox" id="warranty-only-toggle" ${homeState.warrantyOnly ? 'checked' : ''} style="accent-color:var(--accent-indigo);inline-size:1rem;block-size:1rem;">
                <span>Hanya tampilkan bergaransi</span>
              </label>

              ${
                homeState.category !== 'all' || homeState.speed !== 'all' || homeState.warrantyOnly || homeState.search
                  ? `<button type="button" class="btn btn-outline btn-sm" id="reset-catalog-filters">Reset Filter</button>`
                  : ''
              }
            </div>

            <div class="sidebar-panel" style="background:linear-gradient(145deg,var(--accent-indigo-soft),var(--bg-surface-1));">
              <strong style="font-size:0.9rem;">Pembayaran via WhatsApp Resmi</strong>
              <p class="text-secondary" style="font-size:0.8rem;">Seluruh proses pembayaran dan konfirmasi pesanan dilakukan langsung melalui WhatsApp Business resmi MIC STORE.</p>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                ${ICONS.whatsapp} Hubungi WhatsApp
              </a>
            </div>
          </aside>

          <div class="workbench-main">
            <div class="workbench-toolbar">
              <span class="text-secondary" style="font-size:0.875rem;">
                Menampilkan <strong>${filteredProducts.length}</strong> aplikasi
              </span>

              <div style="display:flex;align-items:center;gap:0.65rem;flex-wrap:wrap;">
                <label for="catalog-sort-select" class="sr-only">Urutkan produk</label>
                <select id="catalog-sort-select" class="input-control" style="inline-size:auto;padding:0.4rem 0.75rem;font-size:0.84rem;">
                  <option value="bestseller" ${homeState.sort === 'bestseller' ? 'selected' : ''}>Terlaris</option>
                  <option value="cheapest" ${homeState.sort === 'cheapest' ? 'selected' : ''}>Harga Termurah</option>
                  <option value="expensive" ${homeState.sort === 'expensive' ? 'selected' : ''}>Harga Tertinggi</option>
                </select>

                <div style="display:inline-flex;gap:0.25rem;" role="group" aria-label="Mode tampilan">
                  <button type="button" class="icon-btn" data-view-mode="grid" aria-pressed="${homeState.viewMode === 'grid'}" title="Tampilan Grid">${ICONS.grid}</button>
                  <button type="button" class="icon-btn" data-view-mode="list" aria-pressed="${homeState.viewMode === 'list'}" title="Tampilan Baris">${ICONS.list}</button>
                </div>
              </div>
            </div>

            ${
              filteredProducts.length
                ? `
              <div class="catalog-grid ${homeState.viewMode === 'list' ? 'is-list' : ''}">
                ${filteredProducts
                  .map(
                    (product) => `
                  <article class="brand-card" style="--card-tint:${product.tint};">
                    <div class="brand-card-visual">
                      <div style="display:flex;align-items:center;gap:0.75rem;">
                        ${renderProductBadge(product.slug, 44)}
                        <div>
                          <span style="font-size:0.72rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;">${escapeHtml(product.categoryLabel)}</span>
                          <h3 style="font-size:1.05rem;">${escapeHtml(product.name)}</h3>
                        </div>
                      </div>
                      ${product.hasPromo ? `<span class="badge badge-promo">Diskon</span>` : renderSpeedBadge(product.deliverySpeed)}
                    </div>

                    <div class="brand-card-body">
                      <p class="text-secondary" style="font-size:0.86rem;">${escapeHtml(product.shortDesc)}</p>
                      <div style="display:flex;flex-wrap:wrap;gap:0.4rem;font-size:0.76rem;color:var(--text-muted);">
                        <span class="pay-tag">${product.packages.length} pilihan paket</span>
                        <span class="pay-tag">${product.totalSold} terjual</span>
                        <span class="pay-tag">Stok ${product.totalStock}</span>
                      </div>
                    </div>

                    <div class="brand-card-footer">
                      <div>
                        <span style="font-size:0.72rem;color:var(--text-muted);display:block;">Mulai dari</span>
                        <strong class="mono" style="font-size:1.12rem;color:var(--accent-indigo);">${formatRupiah(product.startingPrice)}</strong>
                      </div>
                      <a href="#/produk/${product.slug}" class="btn btn-primary btn-sm">Pilih Paket →</a>
                    </div>
                  </article>
                `
                  )
                  .join('')}
              </div>
            `
                : `
              <div class="surface-card" style="text-align:center;padding:2.5rem 1.5rem;">
                <h3 style="margin-bottom:0.4rem;">Tidak ada produk yang cocok</h3>
                <p class="text-secondary" style="margin-bottom:1rem;">Coba ubah kata kunci pencarian atau pilih kategori Lainnya / Semua Produk.</p>
                <button type="button" class="btn btn-primary btn-sm" id="empty-reset-btn">Tampilkan Semua Produk</button>
              </div>
            `
            }
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" style="border-block-start:1px solid var(--border-subtle);">
      <div class="container split-guide-grid">
        <div>
          <span class="badge badge-cepat" style="margin-bottom:0.65rem;">Alur Pemesanan</span>
          <h2 style="font-size:clamp(1.35rem,2.3vw,1.8rem);margin-bottom:0.4rem;">Cara Order di MIC STORE</h2>
          <p class="text-secondary" style="margin-bottom:1.25rem;font-size:0.9375rem;">
            Tiga langkah ringkas dari pemilihan paket hingga detail akun diterima di WhatsApp Anda.
          </p>

          <ol class="timeline-list">
            ${ORDER_STEPS.map(
              (item) => `
              <li class="timeline-step">
                <span class="timeline-num">${escapeHtml(item.step)}</span>
                <div>
                  <span style="font-size:0.72rem;font-weight:700;color:var(--accent-amber);letter-spacing:0.05em;">${escapeHtml(item.tag)}</span>
                  <h3 style="font-size:1rem;margin:0.15rem 0 0.25rem;">${escapeHtml(item.title)}</h3>
                  <p class="text-secondary" style="font-size:0.86rem;">${escapeHtml(item.description)}</p>
                </div>
              </li>
            `
            ).join('')}
          </ol>
        </div>

        <div class="surface-card" style="display:flex;flex-direction:column;gap:1.1rem;">
          <div>
            <span class="badge badge-instan" style="margin-bottom:0.5rem;">Edukasi Layanan</span>
            <h2 style="font-size:1.35rem;margin-bottom:0.3rem;">Kenali Jenis Akun & Garansi</h2>
            <p class="text-secondary" style="font-size:0.875rem;">Setiap produk di MIC STORE mencantumkan jenis akses dan cakupan garansi secara transparan.</p>
          </div>

          <div class="tabs-bar" role="tablist" aria-label="Perbandingan jenis akun">
            ${ACCOUNT_TYPES.map(
              (acc) => `
              <button
                type="button"
                role="tab"
                class="tab-btn"
                aria-selected="${homeState.activeAccountTab === acc.id}"
                data-account-tab="${acc.id}"
              >${escapeHtml(acc.title)}</button>
            `
            ).join('')}
          </div>

          <div id="account-tab-panel">
            ${renderAccountTabContent(homeState.activeAccountTab)}
          </div>

          <div style="padding:1rem;border-radius:var(--radius-md);background:var(--bg-surface-2);border:1px solid var(--border-subtle);">
            <h3 style="font-size:0.95rem;margin-bottom:0.5rem;display:flex;align-items:center;gap:0.4rem;">
              ${ICONS.shield} Ringkasan Garansi & Klaim
            </h3>
            <ul style="display:flex;flex-direction:column;gap:0.45rem;font-size:0.84rem;" class="text-secondary">
              ${WARRANTY_RULES.map((rule) => `<li style="display:flex;gap:0.45rem;"><span>•</span><span>${escapeHtml(rule)}</span></li>`).join('')}
            </ul>
            <div style="margin-top:0.8rem;display:flex;gap:1rem;font-size:0.84rem;font-weight:600;color:var(--accent-indigo);">
              <a href="#/tentang#syarat">Syarat & Ketentuan →</a>
              <a href="#/tentang">Tentang MIC STORE →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" style="border-block-start:1px solid var(--border-subtle);">
      <div class="container split-faq-grid">
        <div class="faq-sticky-intro">
          <span class="badge badge-manual" style="inline-size:fit-content;">Pusat Bantuan</span>
          <h2 style="font-size:clamp(1.35rem,2.3vw,1.8rem);">Pertanyaan Umum (FAQ)</h2>
          <p class="text-secondary" style="font-size:0.9375rem;">
            Jawaban cepat seputar aktivasi, pembayaran via WhatsApp admin, perbedaan paket, dan klaim garansi di MIC STORE.
          </p>
          <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
            <a href="#/faq" class="btn btn-outline btn-sm">Semua FAQ →</a>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              ${ICONS.whatsapp} Hubungi Admin
            </a>
          </div>
        </div>

        <section class="accordion" aria-label="Pertanyaan umum seputar MIC STORE">
          ${FAQS.slice(0, 5)
            .map(
              (item) => `
            <details>
              <summary>${escapeHtml(item.question)}</summary>
              <div class="accordion-body">
                <p>${escapeHtml(item.answer)}</p>
              </div>
            </details>
          `
            )
            .join('')}
        </section>
      </div>
    </section>
  `;
}

function renderAccountTabContent(tabId) {
  const active = ACCOUNT_TYPES.find((a) => a.id === tabId) || ACCOUNT_TYPES[0];
  return `
    <div style="display:flex;flex-direction:column;gap:0.65rem;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
        <strong style="font-size:1rem;">${escapeHtml(active.title)}</strong>
        <span class="badge badge-cepat">${escapeHtml(active.badge)}</span>
      </div>
      <p class="text-secondary" style="font-size:0.875rem;">${escapeHtml(active.summary)}</p>
      <ul style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.84rem;">
        ${active.pros
          .map(
            (pro) =>
              `<li style="display:flex;align-items:start;gap:0.45rem;"><span style="color:var(--accent-teal);">${ICONS.check}</span><span>${escapeHtml(pro)}</span></li>`
          )
          .join('')}
      </ul>
      <p class="text-muted" style="font-size:0.8rem;font-style:italic;">${escapeHtml(active.note)}</p>
    </div>
  `;
}

export function bindHomeEvents(rerender) {
  const main = document.getElementById('app-main');
  if (!main) return;

  main.querySelector('#hero-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = main.querySelector('#hero-search-input')?.value || '';
    homeState.search = val;
    rerender();
    document.getElementById('katalog-workbench')?.scrollIntoView({ behavior: 'smooth' });
  });

  main.querySelector('#sidebar-search')?.addEventListener('input', (e) => {
    homeState.search = e.target.value;
    rerender();
    const nextInput = document.getElementById('sidebar-search');
    if (nextInput) {
      nextInput.focus();
      const len = nextInput.value.length;
      nextInput.setSelectionRange(len, len);
    }
  });

  main.querySelectorAll('[data-filter-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      homeState.category = btn.dataset.filterCategory;
      rerender();
    });
  });

  main.querySelectorAll('[data-filter-speed]').forEach((btn) => {
    btn.addEventListener('click', () => {
      homeState.speed = btn.dataset.filterSpeed;
      rerender();
    });
  });

  main.querySelector('#warranty-only-toggle')?.addEventListener('change', (e) => {
    homeState.warrantyOnly = e.target.checked;
    rerender();
  });

  main.querySelector('#catalog-sort-select')?.addEventListener('change', (e) => {
    homeState.sort = e.target.value;
    rerender();
  });

  main.querySelectorAll('[data-view-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      homeState.viewMode = btn.dataset.viewMode;
      rerender();
    });
  });

  const resetAll = () => {
    homeState.search = '';
    homeState.category = 'all';
    homeState.speed = 'all';
    homeState.warrantyOnly = false;
    rerender();
  };

  main.querySelector('#reset-catalog-filters')?.addEventListener('click', resetAll);
  main.querySelector('#empty-reset-btn')?.addEventListener('click', resetAll);

  main.querySelectorAll('[data-quick-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openCheckoutModal(btn.dataset.quickOrder);
    });
  });

  main.querySelectorAll('[data-account-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      homeState.activeAccountTab = btn.dataset.accountTab;
      main.querySelectorAll('[data-account-tab]').forEach((el) => {
        el.setAttribute('aria-selected', String(el.dataset.accountTab === homeState.activeAccountTab));
      });
      const panel = main.querySelector('#account-tab-panel');
      if (panel) {
        panel.innerHTML = renderAccountTabContent(homeState.activeAccountTab);
      }
    });
  });
}

export function resetHomeSearch(query) {
  homeState.search = query;
}
