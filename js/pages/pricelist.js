import { ALL_PACKAGES, CATEGORIES } from '../data/catalog.js';
import { openCheckoutModal } from '../components/checkoutModal.js';
import { ICONS, renderProductBadge, renderSpeedBadge } from '../components/icons.js';
import { escapeHtml, formatMonthly, formatRupiah } from '../utils/format.js';

const pricelistState = {
  search: '',
  category: 'all',
  sort: 'price-asc'
};

export function renderPricelistPage() {
  const query = pricelistState.search.trim().toLowerCase();

  const rows = ALL_PACKAGES.filter((pkg) => {
    if (pricelistState.category === 'promo' && !pkg.isPromo) return false;
    if (
      pricelistState.category !== 'all' &&
      pricelistState.category !== 'promo' &&
      pkg.category !== pricelistState.category
    ) {
      return false;
    }
    if (query) {
      return (
        pkg.title.toLowerCase().includes(query) ||
        pkg.productName.toLowerCase().includes(query) ||
        pkg.warranty.toLowerCase().includes(query)
      );
    }
    return true;
  }).sort((a, b) => {
    if (pricelistState.sort === 'price-desc') return b.price - a.price;
    if (pricelistState.sort === 'sold-desc') return b.sold - a.sold;
    return a.price - b.price;
  });

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">Pricelist</strong>
      </nav>

      <div style="margin-bottom:1.5rem;">
        <h1 style="font-size:clamp(1.6rem,3vw,2.25rem);margin-bottom:0.35rem;">Pricelist Lengkap MIC STORE</h1>
        <p class="text-secondary">Daftar harga terbaru seluruh paket akun digital resmi & bergaransi — bandingkan durasi, tipe akun, dan stok secara langsung.</p>
      </div>

      <div class="workbench-toolbar" style="margin-bottom:1.15rem;">
        <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
          ${CATEGORIES.slice(0, 5)
            .map(
              (cat) => `
            <button type="button" class="chip ${pricelistState.category === cat.id ? 'is-active' : ''}" data-pl-cat="${cat.id}">
              ${escapeHtml(cat.label)}
            </button>
          `
            )
            .join('')}
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;">
          <input id="pl-search" class="input-control" type="search" placeholder="Cari paket..." value="${escapeHtml(pricelistState.search)}" style="inline-size:210px;">
          <select id="pl-sort" class="input-control" style="inline-size:auto;">
            <option value="price-asc" ${pricelistState.sort === 'price-asc' ? 'selected' : ''}>Termurah</option>
            <option value="price-desc" ${pricelistState.sort === 'price-desc' ? 'selected' : ''}>Termahal</option>
            <option value="sold-desc" ${pricelistState.sort === 'sold-desc' ? 'selected' : ''}>Terlaris</option>
          </select>
        </div>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Aplikasi</th>
              <th>Nama Paket</th>
              <th>Jenis</th>
              <th>Proses</th>
              <th>Garansi</th>
              <th>Stok</th>
              <th>Harga</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${
              rows.length
                ? rows
                    .map(
                      (pkg) => `
              <tr>
                <td>
                  <a href="#/produk/${pkg.productSlug}" style="display:inline-flex;align-items:center;gap:0.55rem;font-weight:700;">
                    ${renderProductBadge(pkg.productSlug, 28)}
                    <span>${escapeHtml(pkg.productName)}</span>
                  </a>
                </td>
                <td>
                  <a href="#/paket/${pkg.id}" style="font-weight:600;color:var(--text-primary);display:block;">${escapeHtml(pkg.title)}</a>
                  ${pkg.monthlyEstimate ? `<span class="text-muted mono" style="font-size:0.75rem;">${escapeHtml(formatMonthly(pkg.monthlyEstimate))}</span>` : ''}
                </td>
                <td><span class="pay-tag">${escapeHtml(pkg.accountType)}</span></td>
                <td>${renderSpeedBadge(pkg.deliverySpeed)}</td>
                <td style="font-size:0.82rem;color:${pkg.hasWarranty ? 'var(--accent-teal)' : 'var(--text-muted)'};">${escapeHtml(pkg.warranty)}</td>
                <td class="mono">${pkg.stock}</td>
                <td>
                  <strong class="mono" style="color:var(--accent-indigo);">${formatRupiah(pkg.price)}</strong>
                  ${pkg.originalPrice ? `<div class="mono text-muted" style="font-size:0.75rem;text-decoration:line-through;">${formatRupiah(pkg.originalPrice)}</div>` : ''}
                </td>
                <td>
                  <button type="button" class="btn btn-primary btn-sm" data-pl-order="${pkg.id}">
                    ${ICONS.bolt} Pesan
                  </button>
                </td>
              </tr>
            `
                    )
                    .join('')
                : `<tr><td colspan="8" style="text-align:center;padding:2rem;" class="text-secondary">Tidak ada paket yang cocok dengan filter.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function bindPricelistEvents(rerender) {
  const main = document.getElementById('app-main');
  if (!main) return;

  main.querySelectorAll('[data-pl-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      pricelistState.category = btn.dataset.plCat;
      rerender();
    });
  });

  main.querySelector('#pl-search')?.addEventListener('input', (e) => {
    pricelistState.search = e.target.value;
    rerender();
    const el = document.getElementById('pl-search');
    if (el) {
      el.focus();
      const l = el.value.length;
      el.setSelectionRange(l, l);
    }
  });

  main.querySelector('#pl-sort')?.addEventListener('change', (e) => {
    pricelistState.sort = e.target.value;
    rerender();
  });

  main.querySelectorAll('[data-pl-order]').forEach((btn) => {
    btn.addEventListener('click', () => openCheckoutModal(btn.dataset.plOrder));
  });
}
