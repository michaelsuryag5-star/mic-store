import { STORE_CONFIG } from '../config.js';
import { getPackageById } from '../data/catalog.js';
import { fetchMemberOrdersFromSupabase } from '../services/supabase.js';
import { openModalDialog } from '../utils/dialog.js';
import { buildWhatsAppUrl, escapeHtml, formatRupiah, normalizeWhatsapp } from '../utils/format.js';
import {
  getFavorites,
  getSavedMemberWhatsapp,
  loadOrders,
  setSavedMemberWhatsapp,
  toggleFavorite
} from '../utils/storage.js';
import { ICONS } from './icons.js';
import { showToast } from './toast.js';

let remoteOrdersCache = null;
let pendingPhone = '';
let pendingOtp = '';
let loggedTab = 'orders';

export function ensureMemberDialogMounted() {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot || document.getElementById('member-dialog')) return;

  const dialog = document.createElement('dialog');
  dialog.id = 'member-dialog';
  dialog.className = 'app-dialog';
  dialog.setAttribute('closedby', 'any');
  dialog.setAttribute('aria-labelledby', 'member-dialog-title');
  modalRoot.appendChild(dialog);
}

export async function openMemberModal() {
  ensureMemberDialogMounted();
  remoteOrdersCache = null;
  pendingPhone = '';
  pendingOtp = '';
  renderMemberDialog();
  const dialog = document.getElementById('member-dialog');
  openModalDialog(dialog);

  const savedWa = getSavedMemberWhatsapp();
  if (savedWa) {
    try {
      remoteOrdersCache = await fetchMemberOrdersFromSupabase(savedWa);
      if (dialog?.open) renderMemberDialog();
    } catch {
      /* ignore network errors */
    }
  }
}

function renderMemberDialog() {
  const dialog = document.getElementById('member-dialog');
  if (!dialog) return;

  const savedWa = getSavedMemberWhatsapp();

  if (!savedWa) {
    const isOtpStep = Boolean(pendingPhone && pendingOtp);

    dialog.innerHTML = `
      <div class="dialog-head" style="border-bottom:0;padding-bottom:0.25rem;">
        <div>
          <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;color:var(--accent-teal);text-transform:uppercase;display:block;margin-bottom:0.2rem;">
            ${escapeHtml(STORE_CONFIG.name)} • AKUN PEMBELI
          </span>
          <h1 id="member-dialog-title">Masuk dengan WhatsApp</h1>
        </div>
        <form method="dialog">
          <button type="submit" class="icon-btn" aria-label="Tutup modal">${ICONS.close}</button>
        </form>
      </div>

      <div class="dialog-body">
        <div class="surface-card" style="background:var(--bg-surface-2);display:flex;gap:0.85rem;align-items:start;">
          <span style="inline-size:2.35rem;block-size:2.35rem;border-radius:var(--radius-sm);background:var(--accent-teal-soft);color:var(--accent-teal);display:grid;place-items:center;flex-shrink:0;">
            ${ICONS.shield}
          </span>
          <div>
            <strong style="font-size:0.95rem;display:block;margin-bottom:0.15rem;">Masuk Cepat Tanpa Password</strong>
            <p class="text-secondary" style="font-size:0.83rem;">
              Gunakan nomor WhatsApp yang sama saat order—seluruh riwayat pesanan sebelumnya otomatis tersambung.
            </p>
          </div>
        </div>

        ${
          !isOtpStep
            ? `
          <form id="member-wa-form" style="display:flex;flex-direction:column;gap:0.85rem;">
            <div class="field-group">
              <label for="member-wa-input">
                Nomor WhatsApp Aktif • <span style="color:var(--accent-rose);">wajib</span>
              </label>
              <input id="member-wa-input" class="input-control mono" type="tel" required autofocus placeholder="0812xxxxxxxx" value="">
              <span class="text-muted" style="font-size:0.78rem;">Kode verifikasi 6 digit akan dikirim langsung ke WhatsApp Anda.</span>
            </div>

            <button type="submit" class="btn btn-primary" style="inline-size:100%;padding-block:0.8rem;">
              Kirim Kode Verifikasi
            </button>
          </form>
        `
            : `
          <form id="member-otp-form" style="display:flex;flex-direction:column;gap:0.85rem;">
            <div class="surface-card" style="padding:0.85rem;background:var(--accent-indigo-soft);border-color:color-mix(in srgb,var(--accent-indigo) 35%,transparent);font-size:0.84rem;">
              Kode verifikasi 6 digit untuk <strong>+${escapeHtml(pendingPhone)}</strong> telah dibuat:
              <strong class="mono" style="color:var(--accent-indigo);font-size:0.95rem;margin-inline-start:0.35rem;">${escapeHtml(pendingOtp)}</strong>
            </div>

            <div class="field-group">
              <label for="member-otp-input">Masukkan Kode 6 Digit</label>
              <input id="member-otp-input" class="input-control mono" type="text" inputmode="numeric" maxlength="6" required autofocus placeholder="Contoh: ${escapeHtml(pendingOtp)}">
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;">
              <button type="button" class="btn btn-outline" id="member-back-wa">Ganti Nomor</button>
              <button type="submit" class="btn btn-primary">Verifikasi & Masuk</button>
            </div>

            <a href="${buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, saya login member dengan nomor +${pendingPhone}.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm" style="inline-size:100%;">
              ${ICONS.whatsapp} Butuh bantuan login? Chat Admin
            </a>
          </form>
        `
        }
      </div>
    `;

    dialog.querySelector('#member-wa-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = dialog.querySelector('#member-wa-input')?.value || '';
      const norm = normalizeWhatsapp(val);
      if (norm.length < 10) {
        showToast('Masukkan nomor WhatsApp aktif minimal 10 digit.');
        return;
      }
      pendingPhone = norm;
      pendingOtp = String(Math.floor(100000 + Math.random() * 899999));
      showToast(`Kode verifikasi Anda: ${pendingOtp}`);
      renderMemberDialog();
    });

    dialog.querySelector('#member-back-wa')?.addEventListener('click', () => {
      pendingPhone = '';
      pendingOtp = '';
      renderMemberDialog();
    });

    dialog.querySelector('#member-otp-form')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const entered = (dialog.querySelector('#member-otp-input')?.value || '').trim();
      if (entered !== pendingOtp) {
        showToast('Kode 6 digit tidak sesuai, silakan periksa kembali.');
        return;
      }
      setSavedMemberWhatsapp(pendingPhone);
      pendingPhone = '';
      pendingOtp = '';
      try {
        remoteOrdersCache = await fetchMemberOrdersFromSupabase(getSavedMemberWhatsapp());
      } catch {
        remoteOrdersCache = [];
      }
      showToast('Berhasil masuk! Riwayat pesanan tersambung.');
      renderMemberDialog();
    });
    return;
  }

  // Logged-in view: Riwayat Pesanan & Favorit Saya
  const localOrders = loadOrders();
  let filteredOrders = localOrders.filter(
    (o) => normalizeWhatsapp(o.whatsapp) === normalizeWhatsapp(savedWa)
  );

  if (Array.isArray(remoteOrdersCache) && remoteOrdersCache.length) {
    const mergedMap = new Map();
    for (const r of remoteOrdersCache) mergedMap.set(r.orderCode, r);
    for (const l of filteredOrders) {
      if (!mergedMap.has(l.orderCode)) mergedMap.set(l.orderCode, l);
    }
    filteredOrders = [...mergedMap.values()];
  }

  const favIds = getFavorites();
  const favPackages = favIds.map((id) => getPackageById(id)).filter(Boolean);

  dialog.innerHTML = `
    <div class="dialog-head">
      <div>
        <span style="font-size:0.72rem;font-weight:700;letter-spacing:0.08em;color:var(--accent-teal);text-transform:uppercase;display:block;">
          ${escapeHtml(STORE_CONFIG.name)} • AKUN PEMBELI
        </span>
        <h1 id="member-dialog-title" class="mono" style="font-size:1.05rem;">+${escapeHtml(savedWa)}</h1>
      </div>
      <div style="display:flex;align-items:center;gap:0.45rem;">
        <button type="button" class="btn btn-outline btn-sm" id="member-logout-btn">Keluar</button>
        <form method="dialog">
          <button type="submit" class="icon-btn" aria-label="Tutup modal">${ICONS.close}</button>
        </form>
      </div>
    </div>

    <div class="dialog-body">
      <div class="tabs-bar" role="tablist">
        <button type="button" role="tab" class="tab-btn" aria-selected="${loggedTab === 'orders'}" data-member-tab="orders">
          Riwayat Pesanan (${filteredOrders.length})
        </button>
        <button type="button" role="tab" class="tab-btn" aria-selected="${loggedTab === 'favorites'}" data-member-tab="favorites">
          Favorit (${favPackages.length})
        </button>
      </div>

      ${
        loggedTab === 'orders'
          ? `
        <div style="display:flex;flex-direction:column;gap:0.65rem;max-block-size:320px;overflow-y:auto;">
          ${
            filteredOrders.length
              ? filteredOrders
                  .slice(0, 10)
                  .map(
                    (order) => `
            <div class="surface-card" style="padding:0.9rem;display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
              <div style="min-inline-size:0;">
                <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                  <strong class="mono" style="font-size:0.85rem;">${escapeHtml(order.orderCode)}</strong>
                  <span class="badge badge-cepat">${escapeHtml(order.status)}</span>
                </div>
                <div style="font-size:0.84rem;font-weight:600;margin-top:0.2rem;">${escapeHtml(order.packageTitle)}</div>
                <div class="text-muted mono" style="font-size:0.78rem;">${formatRupiah(order.totalPrice)} • ${escapeHtml(order.paymentMethod)}</div>
              </div>
              <a href="#/lacak?code=${encodeURIComponent(order.orderCode)}" class="btn btn-outline btn-sm" data-close-member>Lacak</a>
            </div>
          `
                  )
                  .join('')
              : `<p class="text-secondary" style="font-size:0.9rem;">Belum ada transaksi tercatat untuk nomor ini. Pesanan baru akan otomatis tampil di sini.</p>`
          }
        </div>
      `
          : `
        <div style="display:flex;flex-direction:column;gap:0.65rem;max-block-size:320px;overflow-y:auto;">
          ${
            favPackages.length
              ? favPackages
                  .map(
                    (pkg) => `
            <div class="surface-card" style="padding:0.9rem;display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
              <div style="min-inline-size:0;">
                <a href="#/paket/${pkg.id}" data-close-member style="font-size:0.86rem;font-weight:700;display:block;">${escapeHtml(pkg.title)}</a>
                <span class="mono" style="font-size:0.82rem;color:var(--accent-indigo);font-weight:700;">${formatRupiah(pkg.price)}</span>
              </div>
              <div style="display:flex;gap:0.35rem;">
                <a href="#/paket/${pkg.id}" class="btn btn-primary btn-sm" data-close-member>Detail</a>
                <button type="button" class="icon-btn" data-remove-fav="${pkg.id}" aria-label="Hapus favorit">${ICONS.close}</button>
              </div>
            </div>
          `
                  )
                  .join('')
              : `<p class="text-secondary" style="font-size:0.9rem;">Belum ada paket favorit. Klik tombol Favorit di halaman detail paket untuk menyimpannya.</p>`
          }
        </div>
      `
      }
    </div>
  `;

  dialog.querySelector('#member-logout-btn')?.addEventListener('click', () => {
    setSavedMemberWhatsapp('');
    remoteOrdersCache = null;
    showToast('Anda telah keluar dari akun pembeli.');
    renderMemberDialog();
  });

  dialog.querySelectorAll('[data-member-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      loggedTab = btn.dataset.memberTab;
      renderMemberDialog();
    });
  });

  dialog.querySelectorAll('[data-remove-fav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleFavorite(btn.dataset.removeFav);
      renderMemberDialog();
    });
  });

  dialog.querySelectorAll('[data-close-member]').forEach((link) => {
    link.addEventListener('click', () => dialog.close());
  });
}
