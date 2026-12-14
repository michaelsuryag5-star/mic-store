import { STORE_CONFIG } from '../config.js';
import { ICONS, renderMicLogo } from './icons.js';
import { buildWhatsAppUrl, escapeHtml } from '../utils/format.js';

const PRIMARY_NAV = [
  { route: '#/', label: 'Beranda', match: /^#\/?$/ },
  { route: '#/pricelist', label: 'Pricelist', match: /^#\/pricelist/ },
  { route: '#/cara-order', label: 'Cara Order', match: /^#\/cara-order/ },
  { route: '#/testimoni', label: 'Testimoni', match: /^#\/testimoni/ },
  { route: '#/faq', label: 'FAQ', match: /^#\/faq/ },
  { route: '#/blog', label: 'Blog', match: /^#\/blog/ },
  { route: '#/tentang', label: 'Tentang', match: /^#\/tentang/ }
];

const EXTRA_SERVICES = [
  {
    route: '#/ai-free',
    title: 'Bansos AI Free',
    desc: 'Sharing seputar tools AI, info gratis, tips, dan update terbaru dunia AI.',
    external: false
  },
  {
    route: '#/lacak',
    title: 'Lacak Pesanan',
    desc: 'Cek status order & estimasi proses secara realtime.',
    external: false
  },
  {
    route: null,
    title: 'Tanya Admin (WhatsApp)',
    desc: 'Konsultasi paket, cek stok, dan klaim garansi resmi.',
    external: true
  }
];

export function renderHeader(currentHash = '#/') {
  const host = document.getElementById('app-header');
  if (!host) return;

  const waUrl = buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya ingin konsultasi paket atau cek stok produk.`);
  const isExtraActive =
    currentHash.startsWith('#/ai-free') || currentHash.startsWith('#/lacak');

  host.innerHTML = `
    <div class="announcement-bar">
      <div class="container announcement-inner">
        <span class="announcement-status">
          <span class="pulse-dot" aria-hidden="true"></span>
          Admin Online • ${escapeHtml(STORE_CONFIG.hours)} • Aktivasi ${escapeHtml(STORE_CONFIG.activationEta)}
        </span>
        <a class="announcement-promo-link" href="#/produk/gemini-ai">
          ${ICONS.bolt} Flash Promo: Gemini AI Pro 3 Bln Rp40.000 →
        </a>
      </div>
    </div>

    <header class="site-header">
      <div class="container navbar-row">
        <a href="#/" class="brand-mark" aria-label="Beranda ${escapeHtml(STORE_CONFIG.name)}">
          ${renderMicLogo(38)}
          <span class="brand-wordmark">
            <strong>${escapeHtml(STORE_CONFIG.name)}</strong>
            <span>Digital Premium Studio</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="Navigasi utama">
          ${PRIMARY_NAV.map((item) => {
            const active = item.match.test(currentHash);
            return `<a href="${item.route}" class="nav-link ${active ? 'is-active' : ''}" ${active ? 'aria-current="page"' : ''}>${escapeHtml(item.label)}</a>`;
          }).join('')}

          <button type="button" class="nav-link ${isExtraActive ? 'is-active' : ''}" popovertarget="guide-nav-popover" id="guide-popover-trigger">
            Layanan Lainnya ${ICONS.chevronDown}
          </button>
          <div id="guide-nav-popover" popover class="nav-popover" aria-label="Menu layanan lainnya">
            ${EXTRA_SERVICES.map((svc) => {
              const href = svc.external ? waUrl : svc.route;
              const active = !svc.external && currentHash.startsWith(svc.route);
              return `
                <a
                  href="${href}"
                  class="popover-card-link ${active ? 'is-active' : ''}"
                  ${svc.external ? 'target="_blank" rel="noopener noreferrer"' : 'data-close-popover="guide-nav-popover"'}
                >
                  <div class="popover-card-head">
                    <span>${escapeHtml(svc.title)}</span>
                    <span class="text-muted">${ICONS.external}</span>
                  </div>
                  <span class="popover-card-desc">${escapeHtml(svc.desc)}</span>
                </a>
              `;
            }).join('')}
          </div>
        </nav>

        <div class="header-actions">
          <button type="button" class="icon-btn" id="quick-search-btn" title="Cari produk (Ctrl+K)" aria-label="Cari produk">
            ${ICONS.search}
          </button>

          <button type="button" class="icon-btn theme-toggle" data-action="toggle-theme" aria-label="Ubah tema warna">
            <span class="theme-icon-light">${ICONS.sun}</span>
            <span class="theme-icon-dark">${ICONS.moon}</span>
          </button>

          <button type="button" class="btn btn-outline btn-sm" data-action="open-member">
            ${ICONS.user}
            <span>Masuk</span>
          </button>

          <button type="button" class="icon-btn mobile-menu-btn" data-action="open-mobile-drawer" aria-label="Buka menu navigasi">
            ${ICONS.menu}
          </button>
        </div>
      </div>
    </header>

    <dialog id="mobile-nav-dialog" class="drawer-dialog" closedby="any" aria-labelledby="mobile-nav-title">
      <div class="dialog-head">
        <h1 id="mobile-nav-title">${escapeHtml(STORE_CONFIG.name)}</h1>
        <form method="dialog">
          <button type="submit" class="icon-btn" aria-label="Tutup menu">${ICONS.close}</button>
        </form>
      </div>
      <div class="dialog-body">
        <nav aria-label="Navigasi seluler" style="display:flex;flex-direction:column;gap:0.35rem;">
          ${[
            ...PRIMARY_NAV,
            { route: '#/ai-free', label: 'Bansos AI Free' },
            { route: '#/lacak', label: 'Lacak Pesanan' }
          ]
            .map((item) => {
              const active = item.match ? item.match.test(currentHash) : currentHash.startsWith(item.route);
              return `<a href="${item.route}" class="nav-link ${active ? 'is-active' : ''}" data-close-drawer>${escapeHtml(item.label)}</a>`;
            })
            .join('')}
        </nav>
        <hr style="border:0;border-top:1px solid var(--border-subtle);margin:0.5rem 0;">
        <button type="button" class="btn btn-primary" data-action="open-member" data-close-drawer>
          ${ICONS.user} Masuk / Cek Riwayat
        </button>
      </div>
    </dialog>
  `;
}
