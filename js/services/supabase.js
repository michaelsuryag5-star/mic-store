import { STORE_CONFIG } from '../config.js';
import { applyLiveCatalog } from '../data/catalog.js';
import { applyLiveTestimonials } from '../data/testimonials.js';
import { applyLiveBlogPosts } from '../data/blog.js';
import { FALLBACK_AI_FREE_RESOURCES } from '../data/aiFree.js';

let supabaseCfg = {
  url: STORE_CONFIG.supabase.url,
  publishableKey: STORE_CONFIG.supabase.publishableKey
};

let configPromise = null;

export const liveStoreState = {
  connected: false,
  lastSyncedAt: null,
  stats: {
    processedOrders: 28,
    avgRating: '5.0',
    activeProducts: 6,
    activationEta: '1–20 menit'
  },
  aiFreeResources: [...FALLBACK_AI_FREE_RESOURCES]
};

export async function initSupabaseConfig() {
  if (configPromise) return configPromise;
  configPromise = (async () => {
    try {
      const res = await fetch('/api/config', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data?.supabaseUrl && data?.supabasePublishableKey) {
          supabaseCfg = {
            url: data.supabaseUrl,
            publishableKey: data.supabasePublishableKey
          };
        }
      }
    } catch {
      /* keep fallback STORE_CONFIG.supabase */
    }
    return supabaseCfg;
  })();
  return configPromise;
}

async function supabaseRest(path, options = {}) {
  const cfg = await initSupabaseConfig();
  const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
    method: options.method || 'GET',
    headers: {
      apikey: cfg.publishableKey,
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  if (!res.ok) {
    let errText = `HTTP ${res.status}`;
    try {
      const errJson = await res.json();
      errText = errJson?.message || errJson?.hint || errText;
    } catch {
      /* ignore json parse error */
    }
    throw new Error(errText);
  }

  if (res.status === 204) return null;
  return res.json();
}

function formatRelativeTime(isoString) {
  const diffMs = Math.max(0, Date.now() - new Date(isoString).getTime());
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Baru saja';
  if (mins < 60) return `${mins} menit lalu`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.floor(hours / 24);
  return `${days} hari lalu`;
}

export async function syncAllFromSupabase() {
  try {
    const [productsRows, packagesRows, activityRows, testimonialsRows, blogRows, aiFreeRows, statsData] =
      await Promise.all([
        supabaseRest('products?select=*&is_active=eq.true&order=sort_order.asc'),
        supabaseRest('packages?select=*&is_active=eq.true&order=sort_order.asc'),
        supabaseRest('recent_activity?select=package_title,product_slug,qty_label,status,created_at&order=created_at.desc&limit=6'),
        supabaseRest('testimonials?select=*&is_published=eq.true&order=id.asc'),
        supabaseRest('blog_posts?select=*&is_published=eq.true&order=popularity.desc'),
        supabaseRest('ai_free_resources?select=*&is_active=eq.true&order=sort_order.asc'),
        supabaseRest('rpc/get_store_stats', { method: 'POST', body: {} })
      ]);

    if (Array.isArray(productsRows) && Array.isArray(packagesRows) && productsRows.length) {
      const mappedActivity = Array.isArray(activityRows)
        ? activityRows.map((a) => ({
            packageTitle: a.package_title,
            qty: a.qty_label || '1x',
            status: a.status || 'Terverifikasi',
            timeAgo: formatRelativeTime(a.created_at),
            slug: a.product_slug
          }))
        : null;

      applyLiveCatalog(productsRows, packagesRows, mappedActivity);
    }

    if (Array.isArray(testimonialsRows) && testimonialsRows.length) {
      applyLiveTestimonials(testimonialsRows);
    }

    if (Array.isArray(blogRows) && blogRows.length) {
      applyLiveBlogPosts(blogRows);
    }

    if (Array.isArray(aiFreeRows) && aiFreeRows.length) {
      liveStoreState.aiFreeResources = aiFreeRows.map((r) => ({
        slug: r.slug,
        title: r.title,
        category: r.category,
        badge: r.badge,
        summary: r.summary,
        steps: Array.isArray(r.steps) ? r.steps : [],
        url: r.url || null
      }));
    }

    if (statsData && typeof statsData === 'object') {
      liveStoreState.stats = statsData;
    }

    liveStoreState.connected = true;
    liveStoreState.lastSyncedAt = new Date().toISOString();
    return true;
  } catch {
    liveStoreState.connected = false;
    return false;
  }
}

export async function createOrderInSupabase({ packageCode, qty, whatsapp, inviteEmail, paymentMethod }) {
  const order = await supabaseRest('rpc/create_store_order', {
    method: 'POST',
    body: {
      p_package_code: packageCode,
      p_qty: qty,
      p_whatsapp: whatsapp,
      p_invite_email: inviteEmail || null,
      p_payment_method: paymentMethod || STORE_CONFIG.paymentMethods[0]
    }
  });
  // Refresh catalog stock & store stats in the background
  syncAllFromSupabase().catch(() => {});
  return order;
}

export async function trackOrderInSupabase(orderCode) {
  return supabaseRest('rpc/track_store_order', {
    method: 'POST',
    body: { p_order_code: orderCode }
  });
}

export async function fetchMemberOrdersFromSupabase(whatsapp) {
  const rows = await supabaseRest('rpc/get_member_orders', {
    method: 'POST',
    body: { p_whatsapp: whatsapp }
  });
  return Array.isArray(rows) ? rows : [];
}

export async function incrementPackageViewInSupabase(packageCode) {
  try {
    const nextViews = await supabaseRest('rpc/increment_package_view', {
      method: 'POST',
      body: { p_package_code: packageCode }
    });
    return Number(nextViews || 0);
  } catch {
    return null;
  }
}
