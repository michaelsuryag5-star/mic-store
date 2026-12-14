import { STORE_CONFIG } from '../config.js';

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return `Rp${num.toLocaleString('id-ID')}`;
}

export function formatMonthly(amount) {
  if (!amount) return '';
  return `±${formatRupiah(amount)}/bulan`;
}

export function formatCountdown(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = String(Math.floor(safe / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((safe % 3600) / 60)).padStart(2, '0');
  const seconds = String(safe % 60).padStart(2, '0');
  return { hours, minutes, seconds };
}

export function normalizeWhatsapp(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('62')) return digits;
  return `62${digits}`;
}

export function buildWhatsAppUrl(message = '') {
  const base = `https://wa.me/${STORE_CONFIG.whatsappNumber}`;
  const trimmed = String(message || '').trim();
  return trimmed ? `${base}?text=${encodeURIComponent(trimmed)}` : base;
}

export function generateOrderCode() {
  const suffix = String(Math.floor(100000 + Math.random() * 899999));
  return `MIC-${suffix}`;
}

export function generateQrisSvg(seedText) {
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const size = 21;
  const cells = [];
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (isFinder(r, c)) {
        const localR = r >= size - 7 ? r - (size - 7) : r;
        const localC = c >= size - 7 ? c - (size - 7) : c;
        const border = localR === 0 || localR === 6 || localC === 0 || localC === 6;
        const inner = localR >= 2 && localR <= 4 && localC >= 2 && localC <= 4;
        if (border || inner) {
          cells.push(`<rect x="${c}" y="${r}" width="1" height="1" />`);
        }
      } else {
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        if ((hash >>> 0) % 2 === 0) {
          cells.push(`<rect x="${c}" y="${r}" width="1" height="1" />`);
        }
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ${size + 2} ${size + 2}" width="176" height="176" shape-rendering="crispEdges" role="img" aria-label="Kode QRIS pembayaran ${escapeHtml(seedText)}">
    <rect x="-1" y="-1" width="${size + 2}" height="${size + 2}" fill="#ffffff" />
    <g fill="#111827">${cells.join('')}</g>
  </svg>`;
}
