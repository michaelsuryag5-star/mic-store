import { STORE_CONFIG } from '../config.js';
import { TESTIMONIALS, TESTIMONIAL_STATS } from '../data/testimonials.js';
import { PRODUCTS } from '../data/catalog.js';
import { ICONS, renderProductBadge } from '../components/icons.js';
import { buildWhatsAppUrl, escapeHtml } from '../utils/format.js';

let testiFilter = 'all';

export function renderTestimonialsPage() {
  const waOrderUrl = buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya ingin order akun digital.`);
  const filtered =
    testiFilter === 'all'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.productSlug === testiFilter);

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">Testimoni</strong>
      </nav>

      <div style="text-align:center;max-inline-size:680px;margin:0 auto 2rem;">
        <span style="color:var(--accent-teal);font-size:0.85rem;font-weight:700;">Galeri Testimoni</span>
        <h1 style="font-size:clamp(1.7rem,3.4vw,2.45rem);margin:0.3rem 0 0.5rem;">Testimoni Pelanggan ${escapeHtml(STORE_CONFIG.shortName)}</h1>
        <p class="text-secondary">Bukti transaksi dan ulasan asli dari pelanggan yang sudah berlangganan akun premium di MIC STORE.</p>
      </div>

      <div class="surface-card" style="max-inline-size:840px;margin:0 auto 1.5rem;background:linear-gradient(135deg,var(--accent-teal-soft),var(--bg-surface-1));display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
        <div style="display:flex;align-items:center;gap:0.9rem;">
          <span style="inline-size:44px;block-size:44px;border-radius:var(--radius-md);background:var(--accent-teal);color:#ffffff;display:grid;place-items:center;flex-shrink:0;">
            ${ICONS.whatsapp}
          </span>
          <div>
            <span style="font-size:0.78rem;font-weight:700;color:var(--accent-teal);">Saluran WhatsApp Testimoni</span>
            <h2 style="font-size:1.05rem;">Lihat bukti transaksi terbaru langsung di WhatsApp</h2>
            <p class="text-secondary" style="font-size:0.84rem;">Testimoni & bukti aktivasi pelanggan diunggah rutin. Gratis, ikuti saluran tanpa perlu chat.</p>
          </div>
        </div>
        <a href="${STORE_CONFIG.socials.channel}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          Lihat Saluran Testimoni ↗
        </a>
      </div>

      <div class="surface-card" style="max-inline-size:840px;margin:0 auto 1.75rem;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1rem;text-align:center;">
        ${TESTIMONIAL_STATS.map(
          (stat) => `
          <div>
            <strong class="mono" style="font-size:1.35rem;display:block;color:var(--accent-indigo);">${escapeHtml(stat.value)}</strong>
            <span class="text-muted" style="font-size:0.82rem;">${escapeHtml(stat.label)}</span>
          </div>
        `
        ).join('')}
      </div>

      <div style="display:flex;justify-content:center;gap:0.65rem;margin-bottom:2rem;flex-wrap:wrap;">
        <a href="#/pricelist" class="btn btn-primary">Lihat Pricelist →</a>
        <a href="${waOrderUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${ICONS.whatsapp} Order via WhatsApp</a>
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.45rem;margin-bottom:1.5rem;">
        <button type="button" class="chip ${testiFilter === 'all' ? 'is-active' : ''}" data-testi-filter="all">Semua Aplikasi</button>
        ${PRODUCTS.map(
          (p) => `
          <button type="button" class="chip ${testiFilter === p.slug ? 'is-active' : ''}" data-testi-filter="${p.slug}">
            ${escapeHtml(p.name)}
          </button>
        `
        ).join('')}
      </div>

      <div class="blog-grid">
        ${filtered
          .map(
            (item) => `
          <article class="surface-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
            <div style="display:flex;flex-direction:column;gap:0.65rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                <a href="#/produk/${item.productSlug}" style="display:inline-flex;align-items:center;gap:0.45rem;font-weight:700;font-size:0.85rem;">
                  ${renderProductBadge(item.productSlug, 28)}
                  <span>${escapeHtml(item.productName)}</span>
                </a>
                <span style="color:var(--accent-amber);display:inline-flex;gap:0.1rem;" aria-label="${item.rating} dari 5 bintang">
                  ${Array.from({ length: item.rating }, () => ICONS.star).join('')}
                </span>
              </div>
              <p class="text-secondary" style="font-size:0.9rem;">"${escapeHtml(item.quote)}"</p>
            </div>
            <div style="padding-top:0.65rem;border-top:1px solid var(--border-subtle);display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;">
              <div>
                <strong style="display:block;">${escapeHtml(item.customer)} • ${escapeHtml(item.city)}</strong>
                <span class="text-muted">${escapeHtml(item.packageTitle)}</span>
              </div>
              <span class="text-muted mono">${escapeHtml(item.date)}</span>
            </div>
          </article>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

export function bindTestimonialsEvents(rerender) {
  const main = document.getElementById('app-main');
  if (!main) return;

  main.querySelectorAll('[data-testi-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      testiFilter = btn.dataset.testiFilter;
      rerender();
    });
  });
}
