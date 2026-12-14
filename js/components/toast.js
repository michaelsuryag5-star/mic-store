import { escapeHtml } from '../utils/format.js';
import { ICONS } from './icons.js';

let hideTimer = null;

export function showToast(message) {
  const root = document.getElementById('toast-root');
  if (!root) return;

  root.innerHTML = `<div class="toast-card">${ICONS.check}<span>${escapeHtml(message)}</span></div>`;

  if (typeof root.showPopover === 'function') {
    try {
      if (!root.matches(':popover-open')) {
        root.showPopover();
      }
    } catch {
      root.classList.add(':popover-open');
    }
  } else {
    root.classList.add(':popover-open');
  }

  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    if (typeof root.hidePopover === 'function') {
      try {
        root.hidePopover();
      } catch {
        root.classList.remove(':popover-open');
      }
    } else {
      root.classList.remove(':popover-open');
    }
  }, 3200);
}
