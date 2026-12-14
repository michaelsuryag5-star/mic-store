import { STORE_CONFIG } from '../config.js';
import { buildWhatsAppUrl, escapeHtml } from '../utils/format.js';
import { ICONS, renderMicLogo } from './icons.js';

export function renderFooter() {
  const host = document.getElementById('app-footer');
  if (!host) return;

  const waUrl = buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya butuh bantuan memilih paket produk digital.`);

  host.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="prefooter-banner">
          <div>
            <h2 style="font-size:1.2rem;margin-bottom:0.25rem;">Butuh Rekomendasi Paket atau Tanya Stok?</h2>
            <p class="text-secondary" style="font-size:0.9rem;">Admin ${escapeHtml(STORE_CONFIG.name)} siap membantu memilih paket paling hemat sesuai kebutuhan Anda.</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;">
            <a href="#/pricelist" class="btn btn-outline">Lihat Pricelist</a>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              ${ICONS.whatsapp} Chat Admin WA
            </a>
          </div>
        </div>

        <div class="footer-columns">
          <div style="display:flex;flex-direction:column;gap:0.85rem;">
            <a href="#/" class="brand-mark">
              ${renderMicLogo(36)}
              <span class="brand-wordmark">
                <strong>${escapeHtml(STORE_CONFIG.name)}</strong>
                <span>Digital Premium Resmi</span>
              </span>
            </a>
            <p class="text-secondary" style="font-size:0.875rem;max-inline-size:34ch;">
              Produk digital premium • Proses cepat • Admin siap membantu. Proses cepat semi-otomatis & garansi sesuai keterangan tiap paket.
            </p>
            <div class="social-links-row" aria-label="Media sosial ${escapeHtml(STORE_CONFIG.name)}">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="social-circle-link" aria-label="WhatsApp ${escapeHtml(STORE_CONFIG.name)}" title="WhatsApp">
                ${ICONS.whatsapp}
              </a>
              <a href="${escapeHtml(STORE_CONFIG.socials.facebook)}" target="_blank" rel="noopener noreferrer" class="social-circle-link" aria-label="Facebook ${escapeHtml(STORE_CONFIG.name)}" title="Facebook">
                ${ICONS.facebook}
              </a>
              <a href="${escapeHtml(STORE_CONFIG.socials.instagram)}" target="_blank" rel="noopener noreferrer" class="social-circle-link" aria-label="Instagram ${escapeHtml(STORE_CONFIG.name)}" title="Instagram">
                ${ICONS.instagram}
              </a>
              <a href="${escapeHtml(STORE_CONFIG.socials.tiktok)}" target="_blank" rel="noopener noreferrer" class="social-circle-link" aria-label="TikTok ${escapeHtml(STORE_CONFIG.name)}" title="TikTok">
                ${ICONS.tiktok}
              </a>
            </div>
          </div>

          <div>
            <h3 style="font-size:0.85rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:0.85rem;">Belanja</h3>
            <ul style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.875rem;">
              <li><a href="#/pricelist" class="text-secondary">Pricelist</a></li>
              <li><a href="#/cara-order" class="text-secondary">Cara Order</a></li>
              <li><a href="#/testimoni" class="text-secondary">Testimoni</a></li>
              <li><a href="#/faq" class="text-secondary">FAQ</a></li>
              <li><a href="#/lacak" class="text-secondary">Lacak Pesanan</a></li>
            </ul>
          </div>

          <div>
            <h3 style="font-size:0.85rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);margin-bottom:0.85rem;">Info</h3>
            <ul style="display:flex;flex-direction:column;gap:0.5rem;font-size:0.875rem;">
              <li><a href="#/tentang" class="text-secondary">Tentang Kami</a></li>
              <li><a href="#/blog" class="text-secondary">Blog</a></li>
              <li><a href="#/ai-free" class="text-secondary">Bansos AI Free</a></li>
              <li><a href="#/tentang#syarat" class="text-secondary">Syarat & Ketentuan</a></li>
            </ul>
          </div>

          <div style="display:flex;flex-direction:column;gap:0.75rem;">
            <h3 style="font-size:0.85rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--text-muted);">Hubungi Kami</h3>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:0.45rem;font-weight:600;color:var(--accent-teal);">
              ${ICONS.whatsapp} ${escapeHtml(STORE_CONFIG.whatsappDisplay)}
            </a>
            <p class="text-secondary" style="font-size:0.84rem;display:inline-flex;align-items:center;gap:0.45rem;">
              ${ICONS.clock} ${escapeHtml(STORE_CONFIG.hours)}
            </p>
            <div>
              <p style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-bottom:0.4rem;">PEMBAYARAN VIA ADMIN WA</p>
              <div class="payment-badges">
                ${STORE_CONFIG.paymentMethods.slice(1).map((m) => `<span class="pay-tag">${escapeHtml(m)}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 ${escapeHtml(STORE_CONFIG.name)}. Semua hak dilindungi undang-undang.</span>
          <span>Powered by Supabase & Vercel Ready</span>
        </div>
      </div>
    </footer>
  `;
}
