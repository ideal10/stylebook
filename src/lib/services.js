/* What a page calls from its code instead of drawing: toast(), confirm(), alert(). */
import UiConfirmHost from '../components/UiConfirmHost.vue';
import UiToaster from '../components/UiToaster.vue';
import { mountDetached } from './instance.js';
import { addToast, dismiss } from './toasts.js';

/**
 * A message that goes away by itself after 5 seconds, except the errors,
 * which stay until they are closed.
 *
 *   toast('Recibo guardado');
 *   toast.error('No se pudo guardar', { title: 'Error' });
 *
 * @param {string | {message: string, title?: string, tone?: string, duration?: number, action?: {label: string, href: string}}} options
 * @returns {number} the id for toast.dismiss()
 */
export function toast(options, more = {}) {
  if (document.querySelector('.ui-toaster') === null) {
    mountDetached(UiToaster);
  }
  return addToast({ ...(typeof options === 'string' ? { message: options } : options), ...more });
}
toast.success = (message, more) => toast(message, { ...more, tone: 'success' });
toast.error = (message, more) => toast(message, { ...more, tone: 'danger' });
toast.warning = (message, more) => toast(message, { ...more, tone: 'warning' });
toast.info = (message, more) => toast(message, { ...more, tone: 'info' });
toast.dismiss = dismiss;

/**
 * Asks and waits:
 *
 *   if (await confirm({ title: '¿Anular el recibo 1204?', tone: 'danger', confirmText: 'Anular' })) { … }
 *
 * @returns {Promise<boolean>}
 */
export function confirm(options) {
  return new Promise((resolve) => {
    const remove = mountDetached(UiConfirmHost, {
      options: typeof options === 'string' ? { title: options } : options,
      onSettle: resolve,
      onGone: () => remove(),
    });
  });
}

/** The same window with one button: says something and waits until it is read. */
export function alert(options) {
  return confirm({ tone: 'info', ...(typeof options === 'string' ? { title: options } : options), alert: true });
}
