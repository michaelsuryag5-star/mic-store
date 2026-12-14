import { STORE_CONFIG } from './config.js';
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { ensureCheckoutDialogMounted } from './components/checkoutModal.js';
import { ensureMemberDialogMounted, openMemberModal } from './components/memberModal.js';
import { bindHomeEvents, renderHomePage } from './pages/home.js';
import { bindProductDetailEvents, renderProductDetailPage } from './pages/productDetail.js';
import { bindPackageDetailEvents, renderPackageDetailPage } from './pages/packageDetail.js';
import { bindPricelistEvents, renderPricelistPage } from './pages/pricelist.js';
import { renderHowToOrderPage } from './pages/howToOrder.js';
import { bindTestimonialsEvents, renderTestimonialsPage } from './pages/testimonials.js';
import { bindBlogEvents, renderBlogDetailPage, renderBlogPage } from './pages/blog.js';
import { bindFaqEvents, renderFaqPage } from './pages/faq.js';
import { renderAboutPage } from './pages/about.js';
import { bindTrackOrderEvents, renderTrackOrderPage, setTrackQueryCode } from './pages/trackOrder.js';
import { bindAiFreeEvents, renderAiFreePage } from './pages/aiFree.js';
import { getPackageById } from './data/catalog.js';
import { incrementPackageViewInSupabase, syncAllFromSupabase } from './services/supabase.js';
import { initTheme, toggleTheme } from './utils/theme.js';
import { bindDialogReset, openModalDialog } from './utils/dialog.js';
import { formatCountdown } from './utils/format.js';

let promoRemainingSeconds = STORE_CONFIG.promoDurationSeconds;
let countdownTimerId = null;

function parseRoute() {
  const rawHash = window.location.hash || '#/';
  const [hashPath, queryString] = rawHash.split('?');
  const cleanPath = hashPath.replace(/^#/, '') || '/';
  const params = new URLSearchParams(queryString || '');
  return { rawHash, cleanPath, params };
}

function updateLiveCountdowns() {
  const cd = formatCountdown(promoRemainingSeconds);
  document.querySelectorAll('[data-promo-countdown]').forEach((el) => {
    const h = el.querySelector('[data-cd-hours]');
    const m = el.querySelector('[data-cd-mins]');
    const s = el.querySelector('[data-cd-secs]');
    if (h) h.textContent = cd.hours;
    if (m) m.textContent = cd.minutes;
    if (s) s.textContent = cd.seconds;
  });
}

function startPromoTimer() {
  if (countdownTimerId) clearInterval(countdownTimerId);
  countdownTimerId = setInterval(() => {
    promoRemainingSeconds = promoRemainingSeconds > 0 ? promoRemainingSeconds - 1 : STORE_CONFIG.promoDurationSeconds;
    updateLiveCountdowns();
  }, 1000);
}

function renderApp({ scrollTop = false } = {}) {
  const { rawHash, cleanPath, params } = parseRoute();
  const main = document.getElementById('app-main');
  if (!main) return;

  renderHeader(rawHash);
  bindHeaderInteractiveControls();

  if (cleanPath === '/' || cleanPath === '') {
    document.title = `${STORE_CONFIG.name} — Produk Digital Premium, Hemat & Bergaransi`;
    main.innerHTML = renderHomePage(promoRemainingSeconds);
    bindHomeEvents(() => renderApp());
  } else if (cleanPath.startsWith('/produk/')) {
    const slug = cleanPath.replace('/produk/', '').split('/')[0];
    document.title = `${slug.toUpperCase()} — ${STORE_CONFIG.name}`;
    main.innerHTML = renderProductDetailPage(slug);
    bindProductDetailEvents(slug, () => renderApp());
  } else if (cleanPath.startsWith('/paket/')) {
    const code = cleanPath.replace('/paket/', '').split('/')[0];
    const pkg = getPackageById(code);
    document.title = `${pkg ? pkg.title : code.toUpperCase()} — ${STORE_CONFIG.name}`;
    main.innerHTML = renderPackageDetailPage(code);
    bindPackageDetailEvents(code, () => renderApp());
    if (pkg && !renderApp._viewedCodes?.has(code)) {
      renderApp._viewedCodes = renderApp._viewedCodes || new Set();
      renderApp._viewedCodes.add(code);
      incrementPackageViewInSupabase(code).then((nextViews) => {
        if (nextViews != null && nextViews > 0) {
          pkg.views = nextViews;
          const el = document.getElementById('pkg-views-count');
          if (el) el.textContent = String(nextViews);
        }
      });
    }
  } else if (cleanPath === '/pricelist') {
    document.title = `Pricelist — ${STORE_CONFIG.name}`;
    main.innerHTML = renderPricelistPage();
    bindPricelistEvents(() => renderApp());
  } else if (cleanPath === '/cara-order') {
    document.title = `Cara Order — ${STORE_CONFIG.name}`;
    main.innerHTML = renderHowToOrderPage();
  } else if (cleanPath === '/testimoni') {
    document.title = `Testimoni — ${STORE_CONFIG.name}`;
    main.innerHTML = renderTestimonialsPage();
    bindTestimonialsEvents(() => renderApp());
  } else if (cleanPath === '/blog') {
    document.title = `Blog & Tutorial — ${STORE_CONFIG.name}`;
    main.innerHTML = renderBlogPage();
    bindBlogEvents(() => renderApp());
  } else if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '').split('/')[0];
    document.title = `Artikel — ${STORE_CONFIG.name}`;
    main.innerHTML = renderBlogDetailPage(slug);
  } else if (cleanPath === '/faq') {
    document.title = `FAQ — ${STORE_CONFIG.name}`;
    main.innerHTML = renderFaqPage();
    bindFaqEvents(() => renderApp());
  } else if (cleanPath === '/tentang') {
    document.title = `Tentang & Ketentuan — ${STORE_CONFIG.name}`;
    main.innerHTML = renderAboutPage();
  } else if (cleanPath === '/ai-free') {
    document.title = `Bansos AI Free — ${STORE_CONFIG.name}`;
    main.innerHTML = renderAiFreePage();
    bindAiFreeEvents(() => renderApp());
  } else if (cleanPath === '/lacak') {
    if (params.get('code')) {
      setTrackQueryCode(params.get('code'));
    }
    document.title = `Lacak Pesanan — ${STORE_CONFIG.name}`;
    main.innerHTML = renderTrackOrderPage();
    bindTrackOrderEvents(() => renderApp());
  } else {
    document.title = `${STORE_CONFIG.name} — Produk Digital Premium`;
    main.innerHTML = renderHomePage(promoRemainingSeconds);
    bindHomeEvents(() => renderApp());
  }

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function bindHeaderInteractiveControls() {
  const headerRoot = document.getElementById('app-header');
  if (!headerRoot) return;

  headerRoot.querySelectorAll('[data-action="toggle-theme"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleTheme();
    });
  });

  headerRoot.querySelectorAll('[data-action="open-member"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openMemberModal();
    });
  });

  const drawer = document.getElementById('mobile-nav-dialog');
  if (drawer) bindDialogReset(drawer);

  headerRoot.querySelectorAll('[data-action="open-mobile-drawer"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModalDialog(drawer);
    });
  });

  headerRoot.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => {
      if (drawer?.open) drawer.close();
    });
  });

  headerRoot.querySelectorAll('[data-close-popover]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = document.getElementById(el.dataset.closePopover);
      if (target && typeof target.hidePopover === 'function') {
        try {
          target.hidePopover();
        } catch {
          /* ignore */
        }
      }
    });
  });

  headerRoot.querySelector('#quick-search-btn')?.addEventListener('click', () => {
    if (window.location.hash && window.location.hash !== '#/') {
      window.location.hash = '#/';
      setTimeout(() => document.getElementById('hero-search-input')?.focus(), 80);
    } else {
      document.getElementById('hero-search-input')?.focus();
    }
  });
}

async function init() {
  initTheme();
  ensureCheckoutDialogMounted();
  ensureMemberDialogMounted();
  renderFooter();
  renderApp({ scrollTop: false });
  startPromoTimer();

  const synced = await syncAllFromSupabase();
  if (synced) {
    renderApp({ scrollTop: false });
  }

  window.addEventListener('hashchange', () => {
    renderApp({ scrollTop: true });
  });

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (window.location.hash && window.location.hash !== '#/') {
        window.location.hash = '#/';
        setTimeout(() => document.getElementById('hero-search-input')?.focus(), 80);
      } else {
        document.getElementById('hero-search-input')?.focus();
      }
    }
  });
}

init();
