import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { nextId } from './instance.js';
import { focusable, focusedAnywhere, focusedNear, isTop, popOverlay, pushOverlay, trapTab } from './overlay.js';

/**
 * What a modal and a drawer do while open: they take the focus and give it
 * back, keep Tab inside, close on Escape (only the one on top) and stop the
 * page behind from scrolling.
 */
export function useOverlay(isOpen, close, canClose) {
  const id = nextId('ui-overlay');
  const box = ref(null);
  let returnTo = null;

  function onKeydown(event) {
    if (!isTop(id) || !box.value) {
      return;
    }
    if (event.key === 'Escape' && !event.defaultPrevented && canClose()) {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab' && !isInPopover(focusedNear(box.value))) {
      trapTab(event, box.value);
    }
  }
  const isInPopover = (element) => Boolean(element && element.closest('.ui-popover'));

  function start() {
    returnTo = focusedAnywhere();
    pushOverlay(id);
    document.addEventListener('keydown', onKeydown);
    nextTick(() => {
      if (!box.value || box.value.contains(focusedNear(box.value))) {
        return;
      }
      const first = box.value.querySelector('[autofocus]') || focusable(box.value).find((element) => !element.matches('.ui-close, .ui-modal__actions *')) || box.value;
      first.focus();
    });
  }
  function stop() {
    document.removeEventListener('keydown', onKeydown);
    popOverlay(id);
    if (returnTo && returnTo.isConnected && returnTo.focus) {
      returnTo.focus();
    }
    returnTo = null;
  }

  watch(isOpen, (value) => (value ? start() : stop()));
  onMounted(() => {
    if (isOpen()) {
      start();
    }
  });
  onBeforeUnmount(() => {
    if (isOpen()) {
      stop();
    }
  });

  return { id, box };
}
