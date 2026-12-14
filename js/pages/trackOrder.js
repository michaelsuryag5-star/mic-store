import { STORE_CONFIG } from '../config.js';
import { trackOrderInSupabase } from '../services/supabase.js';
import { ICONS } from '../components/icons.js';
import { buildWhatsAppUrl, escapeHtml, formatRupiah } from '../utils/format.js';
import { findOrderByCode, loadOrders } from '../utils/storage.js';

let searchedOrderCode = '';
let remoteTrackedOrder = undefined;
let remoteTrackedForCode = '';

export function setTrackQueryCode(code) {
  const next = (code || '').trim().toUpperCase();
  if (next !== searchedOrderCode) {
    remoteTrackedOrder = undefined;
    remoteTrackedForCode = '';
  }
  searchedOrderCode = next;
}

export function renderTrackOrderPage() {
  const allOrders = loadOrders();
  const activeCode = (searchedOrderCode || allOrders[0]?.orderCode || 'MIC-260101').toUpperCase();
  const order =
    remoteTrackedForCode === activeCode && remoteTrackedOrder !== undefined
      ? remoteTrackedOrder
      : findOrderByCode(activeCode);

  const steps = ['Pesanan Dibuat', 'Bayar via WhatsApp', 'Proses Admin', 'Akun Aktif'];

  return `
    <div class="container section-block">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#/">Beranda</a>
        <span aria-hidden="true">›</span>
        <strong style="color:var(--text-primary);">Lacak Pesanan</strong>
      </nav>

      <div style="max-inline-size:780px;margin:0 auto;">
        <div class="surface-card" style="margin-bottom:1.5rem;">
          <h1 style="font-size:clamp(1.5rem,2.8vw,2rem);margin-bottom:0.35rem;">Lacak Status Pesanan</h1>
          <p class="text-secondary" style="font-size:0.9rem;margin-bottom:1rem;">Masukkan kode pesanan (contoh: <span class="mono">MIC-260101</span>) atau klik salah satu riwayat di bawah.</p>

          <form id="track-order-form" style="display:flex;gap:0.6rem;flex-wrap:wrap;">
            <label for="track-code-input" class="sr-only">Kode Pesanan</label>
            <input id="track-code-input" class="input-control mono" type="text" placeholder="MIC-XXXXXX" value="${escapeHtml(activeCode)}" style="flex:1;min-inline-size:200px;text-transform:uppercase;">
            <button type="submit" class="btn btn-primary">${ICONS.search} Cek Status</button>
          </form>

          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.85rem;align-items:center;">
            <span class="text-muted" style="font-size:0.78rem;">Riwayat terbaru:</span>
            ${allOrders
              .slice(0, 4)
              .map(
                (item) => `
              <button type="button" class="chip mono ${item.orderCode === activeCode ? 'is-active' : ''}" data-pick-order="${escapeHtml(item.orderCode)}">
                ${escapeHtml(item.orderCode)}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        ${
          order
            ? `
          <div class="surface-card" style="display:flex;flex-direction:column;gap:1.25rem;">
            <div style="display:flex;justify-content:space-between;align-items:start;gap:1rem;flex-wrap:wrap;">
              <div>
                <span class="mono text-muted" style="font-size:0.82rem;">KODE PESANAN</span>
                <h2 class="mono" style="font-size:1.35rem;">${escapeHtml(order.orderCode)}</h2>
              </div>
              <span class="badge badge-cepat">${escapeHtml(order.status)}</span>
            </div>

            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:0.65rem;">
              ${steps
                .map((label, idx) => {
                  const done = idx <= order.stepIndex;
                  return `
                <div style="padding:0.75rem;border-radius:var(--radius-md);border:1px solid ${done ? 'var(--accent-indigo)' : 'var(--border-subtle)'};background:${done ? 'var(--accent-indigo-soft)' : 'var(--bg-surface-2)'};">
                  <div class="mono" style="font-size:0.74rem;font-weight:700;color:${done ? 'var(--accent-indigo)' : 'var(--text-muted)'};">TAHAP 0${idx + 1}</div>
                  <div style="font-size:0.86rem;font-weight:700;margin-top:0.2rem;">${escapeHtml(label)}</div>
                </div>
              `;
                })
                .join('')}
            </div>

            <div style="padding:1rem;border-radius:var(--radius-md);background:var(--bg-surface-2);display:grid;gap:0.45rem;font-size:0.88rem;">
              <div style="display:flex;justify-content:space-between;gap:1rem;">
                <span class="text-muted">Paket</span>
                <strong>${escapeHtml(order.packageTitle)} (${order.qty}x)</strong>
              </div>
              <div style="display:flex;justify-content:space-between;gap:1rem;">
                <span class="text-muted">Total Pembayaran</span>
                <strong class="mono" style="color:var(--accent-indigo);">${formatRupiah(order.totalPrice)}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;gap:1rem;">
                <span class="text-muted">Metode</span>
                <span>${escapeHtml(order.paymentMethod)}</span>
              </div>
              ${
                order.whatsappMasked
                  ? `
              <div style="display:flex;justify-content:space-between;gap:1rem;">
                <span class="text-muted">WhatsApp</span>
                <span class="mono">${escapeHtml(order.whatsappMasked)}</span>
              </div>
              `
                  : ''
              }
              ${
                order.inviteEmail
                  ? `
              <div style="display:flex;justify-content:space-between;gap:1rem;">
                <span class="text-muted">Email Tujuan</span>
                <span>${escapeHtml(order.inviteEmail)}</span>
              </div>
              `
                  : ''
              }
              <div style="display:flex;justify-content:space-between;gap:1rem;">
                <span class="text-muted">Keterangan</span>
                <span style="text-align:end;">${escapeHtml(order.note)}</span>
              </div>
            </div>

            <a href="${buildWhatsAppUrl(`Halo admin ${STORE_CONFIG.name}, mohon cek status pesanan saya dengan kode ${order.orderCode}.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="inline-size:fit-content;">
              ${ICONS.whatsapp} Konfirmasi / Tanya Admin
            </a>
          </div>
        `
            : `
          <div class="surface-card" style="text-align:center;padding:2rem;">
            <h2 style="font-size:1.15rem;margin-bottom:0.35rem;">Kode Pesanan Tidak Ditemukan</h2>
            <p class="text-secondary" style="font-size:0.9rem;">Pastikan penulisan kode seperti <strong>MIC-260101</strong> sudah benar atau hubungi admin WhatsApp.</p>
          </div>
        `
        }
      </div>
    </div>
  `;
}

export function bindTrackOrderEvents(rerender) {
  const main = document.getElementById('app-main');
  if (!main) return;

  const activeCode = (searchedOrderCode || loadOrders()[0]?.orderCode || 'MIC-260101').toUpperCase();
  if (remoteTrackedForCode !== activeCode) {
    trackOrderInSupabase(activeCode)
      .then((res) => {
        remoteTrackedForCode = activeCode;
        if (res) {
          remoteTrackedOrder = res;
          rerender();
        }
      })
      .catch(() => {
        remoteTrackedForCode = activeCode;
      });
  }

  main.querySelector('#track-order-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    setTrackQueryCode(main.querySelector('#track-code-input')?.value || '');
    rerender();
  });

  main.querySelectorAll('[data-pick-order]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTrackQueryCode(btn.dataset.pickOrder);
      rerender();
    });
  });
}
