import { STORE_CONFIG } from '../config.js';
import { fetchMemberOrdersFromSupabase } from '../services/supabase.js';
import { openModalDialog } from '../utils/dialog.js';
import { escapeHtml, formatRupiah, normalizeWhatsapp } from '../utils/format.js';
import { getSavedMemberWhatsapp, loadOrders, setSavedMemberWhatsapp } from '../utils/storage.js';
import { ICONS } from './icons.js';
import { showToast } from './toast.js';

let remoteOrdersCache = null;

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
  const localOrders = loadOrders();

  let filteredOrders = savedWa
    ? localOrders.filter((o) => normalizeWhatsapp(o.whatsapp) === normalizeWhatsapp(savedWa))
    : localOrders;

  if (Array.isArray(remoteOrdersCache) && remoteOrdersCache.length) {
    const mergedMap = new Map();
    for (const r of remoteOrdersCache) mergedMap.set(r.orderCode, r);
    for (const l of filteredOrders) {
      if (!mergedMap.has(l.orderCode)) mergedMap.set(l.orderCode, l);
    }
    filteredOrders = [...mergedMap.values()];
  }

  dialog.innerHTML = `
    <div class="dialog-head">
      <h1 id="member-dialog-title">Riwayat Pesanan • ${escapeHtml(STORE_CONFIG.name)}</h1>
      <form method="dialog">
        <button type="submit" class="icon-btn" aria-label="Tutup modal">${ICONS.close}</button>
      </form>
    </div>
    <div class="dialog-body">
      <form id="member-wa-form" style="display:flex;gap:0.5rem;align-items:end;">
        <div class="field-group" style="flex:1;">
          <label for="member-wa-input">Filter Nomor WhatsApp Anda</label>
          <input id="member-wa-input" class="input-control" type="tel" autofocus placeholder="Contoh: 0812xxxxxxxx" value="${escapeHtml(savedWa)}">
        </div>
        <button type="submit" class="btn btn-primary">Simpan</button>
        ${savedWa ? `<button type="button" class="btn btn-outline" id="member-reset-wa">Reset</button>` : ''}
      </form>

      <div style="display:flex;flex-direction:column;gap:0.65rem;max-block-size:300px;overflow-y:auto;">
        ${
          filteredOrders.length
            ? filteredOrders
                .slice(0, 8)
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
            : `<p class="text-secondary" style="font-size:0.9rem;">Belum ada transaksi untuk nomor ini. Pesanan baru akan langsung muncul di sini.</p>`
        }
      </div>
    </div>
  `;

  dialog.querySelector('#member-wa-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = dialog.querySelector('#member-wa-input')?.value || '';
    const norm = normalizeWhatsapp(val);
    setSavedMemberWhatsapp(norm);
    remoteOrdersCache = null;
    if (norm) {
      try {
        remoteOrdersCache = await fetchMemberOrdersFromSupabase(norm);
      } catch {
        /* ignore */
      }
    }
    showToast(norm ? 'Nomor WhatsApp member diperbarui.' : 'Menampilkan semua riwayat lokal.');
    renderMemberDialog();
  });

  dialog.querySelector('#member-reset-wa')?.addEventListener('click', () => {
    setSavedMemberWhatsapp('');
    remoteOrdersCache = null;
    renderMemberDialog();
  });

  dialog.querySelectorAll('[data-close-member]').forEach((link) => {
    link.addEventListener('click', () => dialog.close());
  });
}
