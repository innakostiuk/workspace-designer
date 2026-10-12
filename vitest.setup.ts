import '@testing-library/jest-dom/vitest';

import { cleanup } from '@testing-library/react';
import { MotionGlobalConfig } from 'framer-motion';
import { afterEach } from 'vitest';

// Without Vitest globals, Testing Library can't register its own cleanup.
afterEach(cleanup);

// Finish Framer Motion animations instantly, so exits complete at once.
MotionGlobalConfig.skipAnimations = true;

// jsdom ships <dialog> without showModal()/close() or Escape handling.
// This shim follows the browser's behaviour closely enough for our code:
// Escape fires a cancelable "cancel" event and only closes if nobody
// called preventDefault().
HTMLDialogElement.prototype.showModal = function showModal() {
  this.setAttribute('open', '');
};
HTMLDialogElement.prototype.close = function close() {
  if (!this.open) return;
  this.removeAttribute('open');
  this.dispatchEvent(new Event('close'));
};
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const dialog = document.querySelector('dialog[open]');
  if (!dialog) return;
  const cancel = new Event('cancel', { cancelable: true });
  if (dialog.dispatchEvent(cancel)) (dialog as HTMLDialogElement).close();
});
