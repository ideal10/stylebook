import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import { placePanel } from './overlay.js';

/**
 * A panel that opens next to its anchor and closes on Escape, on a click
 * outside or when its anchor scrolls out of the window.
 *
 * @param {object} options for placePanel(), or a function that gives them
 */
export function usePopover(options = {}) {
  const isOpen = ref(false);
  const anchor = ref(null);
  const panel = ref(null);
  const element = (target) => (target.value && target.value.$el) || target.value;

  function place() {
    const anchorElement = element(anchor);
    const panelElement = element(panel);
    if (anchorElement && panelElement) {
      placePanel(anchorElement, panelElement, typeof options === 'function' ? options() : options);
    }
  }
  function onScroll(event) {
    const panelElement = element(panel);
    if (panelElement && event.target instanceof Node && panelElement.contains(event.target)) {
      return;
    }
    const box = element(anchor) ? element(anchor).getBoundingClientRect() : null;
    if (box && (box.bottom < 0 || box.top > window.innerHeight)) {
      close();
    } else {
      place();
    }
  }
  function onPointerDown(event) {
    /* The path, and not the target: from outside a shadow root, the target is always its host. */
    const path = event.composedPath();
    const inside = [anchor, panel].some((target) => path.includes(element(target)));
    if (!inside) {
      close();
    }
  }
  function listen(on) {
    const method = on ? 'addEventListener' : 'removeEventListener';
    document[method]('mousedown', onPointerDown, true);
    document[method]('touchstart', onPointerDown, true);
    window[method]('scroll', onScroll, true);
    window[method]('resize', place);
  }
  const open = () => { isOpen.value = true; };
  const close = () => { isOpen.value = false; };
  const toggle = () => { isOpen.value = !isOpen.value; };

  watch(isOpen, (value) => {
    listen(value);
    if (value) {
      nextTick(place);
    }
  });
  onBeforeUnmount(() => listen(false));

  return { isOpen, anchor, panel, open, close, toggle, place };
}
