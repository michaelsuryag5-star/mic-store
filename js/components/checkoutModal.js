import { STORE_CONFIG } from '../config.js';
import { getPackageById } from '../data/catalog.js';
import { createOrderInSupabase } from '../services/supabase.js';
import { openModalDialog } from '../utils/dialog.js';
import { saveOrder, getSavedMemberWhatsapp, setSavedMemberWhatsapp } from '../utils/storage.js';
import {
  buildWhatsAppUrl,
  escapeHtml,
  formatRupiah,
  generateOrderCode,
  normalizeWhatsapp
} from '../utils/format.js';
import { ICONS } from './icons.js';
import { showToast } from './toast.js';

let checkoutState = {
  pkg: null,
  qty: 1,
  whatsapp: '',
  inviteEmail: '',
  paymentMethod: STORE_CONFIG.paymentMethods[0],
  order: null,
  submitting: false
};

let lastAutoCopiedOrderCode = '';

function copyTextSync(text, containerEl) {
  const host = containerEl || document.body;
  if (!host) return false;

  const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.readOnly = true;
  textarea.setAttribute('aria-hidden', 'true');
  textarea.style.cssText =
    'position:fixed;top:0;left:0;width:2em;height:2em;padding:0;border:0;outline:none;box-shadow:none;background:transparent;opacity:0;font-size:16px;';
  host.appendChild(textarea);

  let copied = false;
  try {
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    textarea.remove();
    try {
      prevFocus?.focus({ preventScroll: true });
    } catch {
      /* ignore focus restore error */
    }
  }
  return copied;
}

async function copyTextReliable(text, containerEl) {
  if (navigator.clipboard?.writeText && document.hasFocus()) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* fall back to synchronous execCommand copy inside active container */
    }
  }
  return copyTextSync(text, containerEl);
}

export function ensureCheckoutDialogMounted() {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot || document.getElementById('checkout-dialog')) return;

  const dialog = document.createElement('dialog');
  dialog.id = 'checkout-dialog';
  dialog.className = 'app-dialog';
  dialog.setAttribute('closedby', 'any');
  dialog.setAttribute('aria-labelledby', 'checkout-dialog-title');
  modalRoot.appendChild(dialog);
}

export function openCheckoutModal(packageId, prefill = {}) {
  ensureCheckoutDialogMounted();
  const pkg = getPackageById(packageId);
  if (!pkg) return;

  checkoutState = {
    pkg,
    qty: Math.max(1, Number(prefill.qty) || 1),
    whatsapp: prefill.whatsapp || getSavedMemberWhatsapp() || '',
    inviteEmail: prefill.inviteEmail || '',
    paymentMethod: prefill.paymentMethod || STORE_CONFIG.paymentMethods[0],
    order: null,
    submitting: false
  };

  renderCheckoutDialog();
  const dialog = document.getElementById('checkout-dialog');
  openModalDialog(dialog);

  if (prefill.autoSubmit && checkoutState.whatsapp) {
    submitCheckoutForm();
  }
}

async function submitCheckoutForm() {
  const dialog = document.getElementById('checkout-dialog');
  if (!dialog || !checkoutState.pkg || checkoutState.submitting) return;

  const waInput = dialog.querySelector('#checkout-wa');
  const emailInput = dialog.querySelector('#checkout-email');
  const qtyInput = dialog.querySelector('#checkout-qty');

  const rawWa = waInput ? waInput.value.trim() : checkoutState.whatsapp;
  const normalizedWa = normalizeWhatsapp(rawWa);
  if (normalizedWa.length < 10) {
    showToast('Mohon masukkan nomor WhatsApp aktif yang valid.');
    waInput?.focus();
    return;
  }

  const isInvite = checkoutState.pkg.accountType === 'Invite';
  const emailVal = emailInput ? emailInput.value.trim() : checkoutState.inviteEmail;
  if (isInvite && (!emailVal || !emailVal.includes('@'))) {
    showToast('Paket Invite wajib menyertakan alamat email tujuan.');
    emailInput?.focus();
    return;
  }

  const qty = Math.max(1, Math.min(checkoutState.pkg.stock, Number(qtyInput?.value || checkoutState.qty) || 1));
  const paymentMethod = STORE_CONFIG.paymentMethods[0];

  setSavedMemberWhatsapp(normalizedWa);
  checkoutState.submitting = true;

  const submitBtn = dialog.querySelector('#modal-checkout-submit');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Membuat Pesanan...';
  }

  let order;
  try {
    order = await createOrderInSupabase({
      packageCode: checkoutState.pkg.id,
      qty,
      whatsapp: normalizedWa,
      inviteEmail: isInvite ? emailVal : null,
      paymentMethod
    });
  } catch (err) {
    const totalPrice = checkoutState.pkg.price * qty;
    order = {
      orderCode: generateOrderCode(),
      packageId: checkoutState.pkg.id,
      packageTitle: checkoutState.pkg.title,
      productSlug: checkoutState.pkg.productSlug,
      productName: checkoutState.pkg.productName,
      accountType: checkoutState.pkg.accountType,
      qty,
      unitPrice: checkoutState.pkg.price,
      totalPrice,
      whatsapp: normalizedWa,
      inviteEmail: isInvite ? emailVal : '',
      paymentMethod,
      status: 'Menunggu Konfirmasi WhatsApp',
      stepIndex: 1,
      createdAt: new Date().toISOString(),
      note: err?.message
        ? `Mode offline (${err.message})`
        : 'Hubungi admin melalui WhatsApp resmi MIC STORE untuk instruksi pembayaran & aktivasi.'
    };
  }

  saveOrder(order);
  checkoutState = {
    ...checkoutState,
    qty,
    whatsapp: normalizedWa,
    inviteEmail: emailVal,
    paymentMethod,
    order,
    submitting: false
  };
  renderCheckoutDialog();
  showToast(`Pesanan ${order.orderCode} dibuat! Lanjutkan pembayaran lewat WhatsApp.`);
}

function renderCheckoutDialog() {
  const dialog = document.getElementById('checkout-dialog');
  if (!dialog || !checkoutState.pkg) return;

  const { pkg, qty, whatsapp, inviteEmail, paymentMethod, order } = checkoutState;
  const total = pkg.price * qty;

  if (order) {
    const waMessage = [
      `Halo admin ${STORE_CONFIG.name}, saya ingin melakukan pembayaran & aktivasi pesanan:`,
      `Kode Order: ${order.orderCode}`,
      `Paket: ${order.packageTitle} (${order.qty}x)`,
      `Total: ${formatRupiah(order.totalPrice)}`,
      order.inviteEmail ? `Email Invite: ${order.inviteEmail}` : null,
      `No WA: +${order.whatsapp || whatsapp}`,
      `Mohon info detail pembayarannya ya admin, terima kasih.`
    ]
      .filter(Boolean)
      .join('\n');

    dialog.innerHTML = `
      <div class="dialog-head">
        <h1 id="checkout-dialog-title">Lanjutkan ke WhatsApp • ${escapeHtml(order.orderCode)}</h1>
        <form method="dialog">
          <button type="submit" class="icon-btn" aria-label="Tutup modal">${ICONS.close}</button>
        </form>
      </div>
      <div class="dialog-body">
        <div class="surface-card" style="background:var(--bg-surface-2);display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">
          <div>
            <div style="font-size:0.78rem;color:var(--text-muted);">Paket Dipilih (${order.qty}x)</div>
            <strong style="font-size:0.95rem;">${escapeHtml(order.packageTitle)}</strong>
          </div>
          <span class="mono" style="font-size:1.15rem;font-weight:700;color:var(--accent-indigo);">${formatRupiah(order.totalPrice)}</span>
        </div>

        <div class="surface-card" style="padding:0.9rem;display:flex;flex-direction:column;gap:0.55rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
            <strong style="font-size:0.84rem;">Format Pesanan Siap Kirim</strong>
            <span class="badge badge-cepat" id="copy-status-badge">Pembayaran via Admin WA</span>
          </div>
          <pre id="order-wa-preview" title="Klik untuk menyalin format pesanan" style="margin:0;white-space:pre-wrap;font-family:var(--font-mono);font-size:0.76rem;line-height:1.45;padding:0.65rem;border-radius:var(--radius-sm);background:var(--bg-surface-2);color:var(--text-primary);cursor:pointer;">${escapeHtml(waMessage)}</pre>
        </div>

        <a
          href="${buildWhatsAppUrl(waMessage)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary"
          id="open-wa-payment-btn"
          style="inline-size:100%;padding-block:0.85rem;"
        >
          ${ICONS.whatsapp} Hubungi WhatsApp untuk Pembayaran →
        </a>

        <div class="qris-box" style="padding:0.9rem;">
          <strong style="font-size:0.82rem;color:#111827;">Scan QR WhatsApp Business ${escapeHtml(STORE_CONFIG.shortName)}</strong>
          <img
            src="${escapeHtml(STORE_CONFIG.waQrImage)}"
            alt="QR Code WhatsApp Business MIC STORE"
            width="240"
            height="240"
            style="inline-size:min(240px,100%);block-size:auto;aspect-ratio:1/1;border-radius:0.75rem;border:1px solid #e5e7eb;object-fit:contain;"
          >
          <span style="font-size:0.75rem;color:#4b5563;text-align:center;">
            Klik tombol WhatsApp di atas agar format pesanan langsung terisi otomatis di chat WhatsApp (dan juga tersalin ke clipboard).
          </span>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;">
          <button type="button" class="btn btn-outline" id="copy-order-code-btn">
            Salin Format Pesanan
          </button>
          <a href="#/lacak?code=${encodeURIComponent(order.orderCode)}" class="btn btn-outline" id="track-created-order-btn">
            Lacak Pesanan
          </a>
        </div>
      </div>
    `;

    const statusBadge = dialog.querySelector('#copy-status-badge');
    const copyBtn = dialog.querySelector('#copy-order-code-btn');
    const waBtn = dialog.querySelector('#open-wa-payment-btn');
    const previewEl = dialog.querySelector('#order-wa-preview');
    let copyResetTimer = null;

    const markCopiedUI = () => {
      if (statusBadge) statusBadge.textContent = '✓ Format Tersalin';
      if (copyBtn) {
        copyBtn.textContent = '✓ Format Tersalin!';
        clearTimeout(copyResetTimer);
        copyResetTimer = setTimeout(() => {
          copyBtn.textContent = 'Salin Format Pesanan';
        }, 2500);
      }
    };

    if (lastAutoCopiedOrderCode !== order.orderCode) {
      lastAutoCopiedOrderCode = order.orderCode;
      if (copyTextSync(waMessage, dialog)) {
        markCopiedUI();
      } else {
        copyTextReliable(waMessage, dialog).then((ok) => {
          if (ok) markCopiedUI();
        });
      }
    }

    const handleManualCopy = async () => {
      const ok = await copyTextReliable(waMessage, dialog);
      if (ok) {
        markCopiedUI();
        showToast('Format pesanan tersalin — tinggal tempel (Paste) di chat WhatsApp!');
      } else {
        showToast('Silakan pilih teks format pesanan lalu tekan Ctrl+C / Salin.');
      }
    };

    copyBtn?.addEventListener('click', handleManualCopy);
    previewEl?.addEventListener('click', handleManualCopy);

    waBtn?.addEventListener('click', async (e) => {
      const targetUrl = e.currentTarget?.href || buildWhatsAppUrl(waMessage);
      if (copyTextSync(waMessage, dialog)) {
        markCopiedUI();
        showToast('Format pesanan tersalin — tinggal tempel (Paste) di chat WhatsApp!');
        return;
      }

      e.preventDefault();
      const asyncCopied = await copyTextReliable(waMessage, dialog);
      if (asyncCopied) {
        markCopiedUI();
        showToast('Format pesanan tersalin — tinggal tempel (Paste) di chat WhatsApp!');
      } else {
        showToast(`Kode pesanan Anda: ${order.orderCode}`);
      }
      const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = targetUrl;
      }
    });

    dialog.querySelector('#track-created-order-btn')?.addEventListener('click', () => {
      dialog.close();
    });
    return;
  }

  const isInvite = pkg.accountType === 'Invite';

  dialog.innerHTML = `
    <div class="dialog-head">
      <h1 id="checkout-dialog-title">Order via WhatsApp • ${escapeHtml(STORE_CONFIG.name)}</h1>
      <form method="dialog">
        <button type="submit" class="icon-btn" aria-label="Tutup modal">${ICONS.close}</button>
      </form>
    </div>

    <form class="dialog-body" id="modal-checkout-form">
      <div class="surface-card" style="background:var(--bg-surface-2);display:flex;flex-direction:column;gap:0.35rem;">
        <div style="display:flex;justify-content:space-between;align-items:start;gap:0.75rem;">
          <strong style="font-size:0.95rem;">${escapeHtml(pkg.title)}</strong>
          <span class="mono" style="font-weight:700;color:var(--accent-indigo);">${formatRupiah(pkg.price)}</span>
        </div>
        <span style="font-size:0.8rem;color:var(--text-secondary);">
          ${escapeHtml(pkg.deliverySpeed)} • ${escapeHtml(pkg.warranty)} • Stok tersedia: ${pkg.stock}
        </span>
      </div>

      <div style="display:grid;grid-template-columns:1fr 110px;gap:0.75rem;">
        <div class="field-group">
          <label for="checkout-wa">Nomor WhatsApp Aktif</label>
          <input id="checkout-wa" class="input-control" type="tel" required autofocus placeholder="0812xxxxxxxx" value="${escapeHtml(whatsapp)}">
        </div>
        <div class="field-group">
          <label for="checkout-qty">Jumlah</label>
          <input id="checkout-qty" class="input-control mono" type="number" min="1" max="${pkg.stock}" value="${qty}">
        </div>
      </div>

      ${
        isInvite
          ? `
        <div class="field-group">
          <label for="checkout-email">Email Pribadi (Untuk Invite Resmi)</label>
          <input id="checkout-email" class="input-control" type="email" required placeholder="nama@gmail.com" value="${escapeHtml(inviteEmail)}">
        </div>
      `
          : ''
      }

      <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.5rem;border-top:1px solid var(--border-subtle);">
        <span class="text-secondary" style="font-size:0.9rem;">Total Pembayaran</span>
        <strong class="mono" id="checkout-total-display" style="font-size:1.25rem;color:var(--accent-indigo);">${formatRupiah(total)}</strong>
      </div>

      <button type="submit" id="modal-checkout-submit" class="btn btn-primary" style="inline-size:100%;">
        ${ICONS.whatsapp} Buat Pesanan &amp; Hubungi WhatsApp
      </button>
    </form>
  `;

  const qtyEl = dialog.querySelector('#checkout-qty');
  const totalEl = dialog.querySelector('#checkout-total-display');
  qtyEl?.addEventListener('input', () => {
    const nextQty = Math.max(1, Math.min(pkg.stock, Number(qtyEl.value) || 1));
    if (totalEl) totalEl.textContent = formatRupiah(pkg.price * nextQty);
  });

  dialog.querySelector('#modal-checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitCheckoutForm();
  });
}
