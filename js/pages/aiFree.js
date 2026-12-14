import { STORE_CONFIG } from '../config.js';
import { PRODUCTS } from '../data/catalog.js';
import { liveStoreState } from '../services/supabase.js';
import { ICONS } from '../components/icons.js';
import { buildWhatsAppUrl, escapeHtml, formatRupiah } from '../utils/format.js';

let selectedAiFreeCategory = 'all';

export function renderAiFreePage() {
  const resources = liveStoreState.aiFreeResources || [];
  const categories = ['all', ...new Set(resources.map((r) => r.category))];
  const minStorePriceRaw = Math.min(
    ...PRODUCTS.map((p) => Number(p.startingPrice || 0)).filter((v) => v > 0)
  );
  const minStorePrice = Number.isFinite(minStorePriceRaw) ? minStorePriceRaw : 11500;
  const filtered =
    selectedAiFreeCategory === 'all'
      ? resources
      : resources.filter((r) => r.category === selectedAiFreeCategory);

  const waUrl = buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya ingin konsultasi paket AI Pro setelah membaca info Bansos AI Free.`);

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">Bansos AI Free</strong>
      </nav>

      <div class="surface-card" style="margin-bottom:1.75rem;padding:clamp(1.5rem,3.5vw,2.35rem);background:linear-gradient(135deg,var(--accent-teal-soft),var(--accent-indigo-soft));">
        <span class="badge badge-cepat" style="margin-bottom:0.6rem;">${ICONS.bolt} Sharing Gratis & Update AI</span>
        <h1 style="font-size:clamp(1.65rem,3vw,2.3rem);margin-bottom:0.45rem;">Bansos AI Free — ${escapeHtml(STORE_CONFIG.name)}</h1>
        <p class="text-secondary" style="max-inline-size:64ch;font-size:0.96rem;">
          Kumpulan tools AI gratis resmi, panduan riset tanpa biaya, serta trik pemakaian hemat untuk pelajar, mahasiswa, dan kreator di Indonesia.
        </p>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-bottom:1.5rem;">
        ${categories
          .map(
            (cat) => `
          <button type="button" class="chip ${selectedAiFreeCategory === cat ? 'is-active' : ''}" data-aifree-cat="${escapeHtml(cat)}">
            ${cat === 'all' ? 'Semua Topik' : escapeHtml(cat)}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="blog-grid">
        ${filtered
          .map(
            (item) => `
          <article class="brand-card" style="--card-tint:var(--accent-teal-soft);">
            <div class="brand-card-visual">
              <div>
                <span style="font-size:0.72rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;">${escapeHtml(item.category)}</span>
                <h2 style="font-size:1.05rem;margin-top:0.15rem;">${escapeHtml(item.title)}</h2>
              </div>
              <span class="badge badge-cepat">${escapeHtml(item.badge)}</span>
            </div>

            <div class="brand-card-body">
              <p class="text-secondary" style="font-size:0.875rem;">${escapeHtml(item.summary)}</p>
              ${
                item.steps?.length
                  ? `
                <ol style="display:flex;flex-direction:column;gap:0.35rem;font-size:0.82rem;margin-top:0.25rem;" class="text-secondary">
                  ${item.steps
                    .map(
                      (step, idx) =>
                        `<li style="display:flex;gap:0.45rem;"><span class="mono" style="color:var(--accent-indigo);font-weight:700;">0${idx + 1}</span><span>${escapeHtml(step)}</span></li>`
                    )
                    .join('')}
                </ol>
              `
                  : ''
              }
            </div>

            <div class="brand-card-footer">
              ${
                item.url
                  ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Buka Situs Resmi ↗</a>`
                  : `<span class="text-muted" style="font-size:0.78rem;">Panduan internal MIC STORE</span>`
              }
              <a href="#/pricelist" class="btn btn-primary btn-sm">Upgrade Pro →</a>
            </div>
          </article>
        `
          )
          .join('')}
      </div>

      <div class="surface-card" style="margin-top:2rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
        <div>
          <h2 style="font-size:1.15rem;margin-bottom:0.25rem;">Butuh Limit Lebih Besar atau Fitur Pro Penuh?</h2>
          <p class="text-secondary" style="font-size:0.88rem;">Lihat paket Gemini AI Pro, ChatGPT Plus, Muse AI, dan Canva Pro mulai ${formatRupiah(minStorePrice)} di katalog MIC STORE.</p>
        </div>
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
          <a href="#/produk/gemini-ai" class="btn btn-primary btn-sm">Paket Gemini AI</a>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${ICONS.whatsapp} Tanya Admin</a>
        </div>
      </div>
    </div>
  `;
}

export function bindAiFreeEvents(rerender) {
  const main = document.getElementById('app-main');
  if (!main) return;

  main.querySelectorAll('[data-aifree-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedAiFreeCategory = btn.dataset.aifreeCat;
      rerender();
    });
  });
}
