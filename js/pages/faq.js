import { STORE_CONFIG } from '../config.js';
import { FAQS } from '../data/faq.js';
import { ICONS } from '../components/icons.js';
import { buildWhatsAppUrl, escapeHtml } from '../utils/format.js';

let faqSearch = '';

export function renderFaqPage() {
  const query = faqSearch.trim().toLowerCase();
  const filtered = query
    ? FAQS.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.answer.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      )
    : FAQS;

  const waUrl = buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya memiliki pertanyaan di luar daftar FAQ.`);

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">FAQ</strong>
      </nav>

      <div class="split-faq-grid">
        <div class="faq-sticky-intro">
          <span class="badge badge-cepat" style="inline-size:fit-content;">Pusat Bantuan</span>
          <h1 style="font-size:clamp(1.6rem,3vw,2.2rem);">Pertanyaan Umum (FAQ)</h1>
          <p class="text-secondary">Temukan jawaban seputar proses order, keamanan paket Invite, pembayaran via WhatsApp admin, dan klaim garansi di MIC STORE.</p>

          <div class="field-group">
            <label for="faq-search-input">Cari topik pertanyaan</label>
            <input id="faq-search-input" class="input-control" type="search" placeholder="Mis. garansi, QRIS, invite..." value="${escapeHtml(faqSearch)}">
          </div>

          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="inline-size:fit-content;">
            ${ICONS.whatsapp} Tanya Admin Langsung
          </a>
        </div>

        <section class="accordion" aria-label="Daftar pertanyaan umum">
          ${
            filtered.length
              ? filtered
                  .map(
                    (item, idx) => `
            <details ${idx === 0 && !query ? 'open' : ''}>
              <summary>${escapeHtml(item.question)}</summary>
              <div class="accordion-body">
                <p style="margin-bottom:0.4rem;">${escapeHtml(item.answer)}</p>
                <span class="badge badge-manual">${escapeHtml(item.category)}</span>
              </div>
            </details>
          `
                  )
                  .join('')
              : `<div class="surface-card"><p class="text-secondary">Tidak ditemukan pertanyaan yang cocok dengan "${escapeHtml(faqSearch)}".</p></div>`
          }
        </section>
      </div>
    </div>
  `;
}

export function bindFaqEvents(rerender) {
  const input = document.getElementById('faq-search-input');
  input?.addEventListener('input', (e) => {
    faqSearch = e.target.value;
    rerender();
    const next = document.getElementById('faq-search-input');
    if (next) {
      next.focus();
      const l = next.value.length;
      next.setSelectionRange(l, l);
    }
  });
}
