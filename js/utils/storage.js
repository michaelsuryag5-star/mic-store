const ORDERS_KEY = 'micstore_orders_v1';
const MEMBER_WA_KEY = 'micstore_member_wa_v1';
const FAVORITES_KEY = 'micstore_favorites_v1';

const SEED_ORDERS = [
  {
    orderCode: 'MIC-260101',
    packageId: 'gemini-pro-invite-3m',
    packageTitle: 'GEMINI AI PRO • INVITE • 3 BULAN',
    productSlug: 'gemini-ai',
    productName: 'GEMINI AI',
    accountType: 'Invite',
    qty: 1,
    unitPrice: 40000,
    totalPrice: 40000,
    whatsapp: '6281200001122',
    inviteEmail: 'pelanggan.demo@gmail.com',
    paymentMethod: 'Hubungi WhatsApp Admin',
    status: 'Selesai — Akun Aktif',
    stepIndex: 3,
    createdAt: '2026-12-13T14:20:00+07:00',
    note: 'Undangan Gemini AI Pro berhasil diterima pada email tujuan.'
  },
  {
    orderCode: 'MIC-260102',
    packageId: 'canva-pro-head-3m',
    packageTitle: 'CANVA PRO • HEAD • 3 BULAN',
    productSlug: 'canva',
    productName: 'CANVA',
    accountType: 'Private',
    qty: 1,
    unitPrice: 21000,
    totalPrice: 21000,
    whatsapp: '6281399994455',
    inviteEmail: null,
    paymentMethod: 'Hubungi WhatsApp Admin',
    status: 'Menunggu Konfirmasi WhatsApp',
    stepIndex: 1,
    createdAt: '2026-12-14T11:45:00+07:00',
    note: 'Silakan hubungi WhatsApp Business resmi MIC STORE untuk menyelesaikan pembayaran.'
  }
];

export function loadOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(SEED_ORDERS));
      return [...SEED_ORDERS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : [...SEED_ORDERS];
  } catch {
    return [...SEED_ORDERS];
  }
}

export function saveOrder(order) {
  const existing = loadOrders();
  const updated = [order, ...existing.filter((item) => item.orderCode !== order.orderCode)];
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
  } catch {
    /* ignore storage quota errors */
  }
  return order;
}

export function findOrderByCode(code) {
  const normalized = String(code || '').trim().toUpperCase();
  if (!normalized) return null;
  return loadOrders().find((o) => o.orderCode.toUpperCase() === normalized) || null;
}

export function getSavedMemberWhatsapp() {
  try {
    return localStorage.getItem(MEMBER_WA_KEY) || '';
  } catch {
    return '';
  }
}

export function setSavedMemberWhatsapp(wa) {
  try {
    if (wa) {
      localStorage.setItem(MEMBER_WA_KEY, wa);
    } else {
      localStorage.removeItem(MEMBER_WA_KEY);
    }
  } catch {
    /* ignore storage errors */
  }
}

export function getFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isFavorite(packageId) {
  return getFavorites().includes(packageId);
}

export function toggleFavorite(packageId) {
  const list = getFavorites();
  const exists = list.includes(packageId);
  const next = exists ? list.filter((id) => id !== packageId) : [packageId, ...list];
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  } catch {
    /* ignore storage errors */
  }
  return !exists;
}
