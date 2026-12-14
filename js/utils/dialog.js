export function installClosedByFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
  if (dialog.dataset.closedByBound === 'true') return;
  dialog.dataset.closedByBound = 'true';

  const isOutside = (event) => {
    const r = dialog.getBoundingClientRect();
    return (
      event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom
    );
  };

  let pressedOutside = false;
  dialog.addEventListener('pointerdown', (event) => {
    pressedOutside = isOutside(event);
  });
  dialog.addEventListener('pointerup', (event) => {
    if (pressedOutside && isOutside(event) && dialog.getAttribute('closedby') === 'any') {
      dialog.close();
    }
  });
}

export function bindDialogReset(dialog) {
  if (!dialog || dialog.dataset.resetBound === 'true') return;
  dialog.dataset.resetBound = 'true';
  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });
  installClosedByFallback(dialog);
}

export function openModalDialog(dialog) {
  if (!dialog) return;
  bindDialogReset(dialog);
  if (!dialog.open) {
    dialog.showModal();
  }
}

export function closeModalDialog(dialog) {
  if (dialog && dialog.open) {
    dialog.close();
  }
}
