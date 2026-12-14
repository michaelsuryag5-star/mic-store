import { STORE_CONFIG } from '../config.js';
import { ACCOUNT_TYPES, ORDER_STEPS, WARRANTY_RULES } from '../data/faq.js';
import { ICONS } from '../components/icons.js';
import { buildWhatsAppUrl, escapeHtml } from '../utils/format.js';

export function renderHowToOrderPage() {
  const waUrl = buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya butuh bantuan proses pemesanan.`);

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">Cara Order</strong>
      </nav>

      <div style="margin-bottom:2rem;">
        <span class="badge badge-cepat" style="margin-bottom:0.5rem;">${ICONS.bolt} Aktivasi ${escapeHtml(STORE_CONFIG.activationEta)}</span>
        <h1 style="font-size:clamp(1.6rem,3vw,2.3rem);margin-bottom:0.4rem;">Panduan Pemesanan di MIC STORE</h1>
        <p class="text-secondary" style="max-inline-size:60ch;">Proses cepat, aman, dan transparan. Seluruh detail akun atau tautan undangan dikirim langsung ke WhatsApp aktif Anda.</p>
      </div>

      <div class="split-guide-grid">
        <ol class="timeline-list">
          ${ORDER_STEPS.map(
            (item) => `
            <li class="timeline-step">
              <span class="timeline-num">${escapeHtml(item.step)}</span>
              <div>
                <span style="font-size:0.74rem;font-weight:700;color:var(--accent-amber);">${escapeHtml(item.tag)}</span>
                <h2 style="font-size:1.05rem;margin:0.15rem 0 0.3rem;">${escapeHtml(item.title)}</h2>
                <p class="text-secondary" style="font-size:0.9rem;">${escapeHtml(item.description)}</p>
              </div>
            </li>
          `
          ).join('')}
        </ol>

        <div style="display:flex;flex-direction:column;gap:1rem;">
          <div class="surface-card">
            <h2 style="font-size:1.15rem;margin-bottom:0.6rem;">Pembayaran Dipandu Admin WhatsApp</h2>
            <p class="text-secondary" style="font-size:0.88rem;margin-bottom:0.85rem;">
              Seluruh pembayaran dialihkan langsung ke WhatsApp resmi <strong>${escapeHtml(STORE_CONFIG.name)}</strong> agar admin bisa mengirim instruksi rekening/QRIS yang tepat dan langsung mengaktifkan pesanan Anda:
            </p>
            <div class="payment-badges" style="margin-bottom:0.85rem;">
              ${STORE_CONFIG.paymentMethods.map((m) => `<span class="pay-tag">${escapeHtml(m)}</span>`).join('')}
            </div>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              ${ICONS.whatsapp} Hubungi WhatsApp Sekarang →
            </a>
          </div>

          <div class="surface-card">
            <h2 style="font-size:1.15rem;margin-bottom:0.75rem;">Tiga Cara Akun Dikirim</h2>
            <div style="display:flex;flex-direction:column;gap:0.75rem;">
              ${ACCOUNT_TYPES.map(
                (acc) => `
                <div style="padding:0.85rem;border-radius:var(--radius-md);background:var(--bg-surface-2);">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.25rem;">
                    <strong>${escapeHtml(acc.title)}</strong>
                    <span class="badge badge-instan">${escapeHtml(acc.badge)}</span>
                  </div>
                  <p class="text-secondary" style="font-size:0.84rem;">${escapeHtml(acc.summary)}</p>
                </div>
              `
              ).join('')}
            </div>
          </div>

          <div class="surface-card">
            <h2 style="font-size:1.1rem;margin-bottom:0.6rem;display:flex;align-items:center;gap:0.4rem;">
              ${ICONS.shield} Aturan Garansi & Klaim
            </h2>
            <ul style="display:flex;flex-direction:column;gap:0.45rem;font-size:0.86rem;" class="text-secondary">
              ${WARRANTY_RULES.map((r) => `<li>• ${escapeHtml(r)}</li>`).join('')}
            </ul>
            <div style="margin-top:1rem;display:flex;gap:0.65rem;flex-wrap:wrap;">
              <a href="#/pricelist" class="btn btn-primary btn-sm">Pilih Paket Sekarang</a>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${ICONS.whatsapp} Hubungi Admin</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
