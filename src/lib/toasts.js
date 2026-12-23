import { reactive } from 'vue';

export const toasts = reactive([]);

const timers = new Map();
let count = 0;

export function dismiss(id) {
  clearTimeout(timers.get(id));
  timers.delete(id);
  const index = toasts.findIndex((item) => item.id === id);
  if (index >= 0) {
    toasts.splice(index, 1);
  }
}

/** While the mouse is on it, a toast stays. */
export const hold = (item) => clearTimeout(timers.get(item.id));

export function release(item) {
  if (item.duration > 0) {
    timers.set(item.id, setTimeout(() => dismiss(item.id), item.duration));
  }
}

export function addToast(options) {
  const tone = options.tone || 'success';
  const item = { title: '', message: '', action: null, duration: tone === 'danger' ? 0 : 5000, ...options, tone, id: ++count };
  toasts.push(item);
  release(item);
  return item.id;
}
