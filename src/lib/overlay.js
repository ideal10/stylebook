/* What modals, drawers and popovers share: focus, Escape, scroll and position. */

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const focusable = (root) => [...root.querySelectorAll(FOCUSABLE)].filter((element) => element.closest('[hidden]') === null);

/** The focused element of the tree `near` is in. Inside a shadow root (src/frame), the document only knows its host. */
export const focusedNear = (near) => near.getRootNode().activeElement;

/** The focused element in whatever tree it is, to give the focus back to it. */
export function focusedAnywhere() {
  let element = document.activeElement;
  while (element?.shadowRoot?.activeElement) {
    element = element.shadowRoot.activeElement;
  }
  return element;
}

const stack = [];
let bodyOverflow = '';

/** A modal or a drawer is open. */
export const hasOverlay = () => stack.length > 0;

/** Only the overlay on top answers to Escape and holds the focus. */
export const isTop = (id) => stack[stack.length - 1] === id;

export function pushOverlay(id) {
  if (stack.length === 0) {
    bodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  stack.push(id);
}

export function popOverlay(id) {
  const index = stack.lastIndexOf(id);
  if (index < 0) {
    return;
  }
  stack.splice(index, 1);
  if (stack.length === 0) {
    document.body.style.overflow = bodyOverflow;
  }
}

/** Keeps Tab inside root. */
export function trapTab(event, root) {
  const items = focusable(root);
  if (items.length === 0) {
    event.preventDefault();
    root.focus();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = focusedNear(root);
  if (event.shiftKey && (active === first || active === root)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

/** Puts a fixed panel next to its anchor: below if it fits, above if not, inside the window. */
export function placePanel(anchor, panel, { align = 'start', matchWidth = false, gap = 4, side = 'bottom' } = {}) {
  const box = anchor.getBoundingClientRect();
  if (matchWidth) {
    panel.style.minWidth = `${box.width}px`;
    panel.style.maxWidth = `${Math.max(box.width, Math.min(480, window.innerWidth - 16))}px`;
  }
  const { offsetWidth: width, offsetHeight: height } = panel;
  const below = window.innerHeight - box.bottom - gap;
  const above = box.top - gap;
  const goesUp = side === 'top' ? above >= height || above > below : below < height && above > below;
  const top = goesUp ? box.top - gap - height : box.bottom + gap;
  let left = box.left;
  if (align === 'end') {
    left = box.right - width;
  } else if (align === 'center') {
    left = box.left + (box.width - width) / 2;
  }
  panel.style.top = `${Math.max(4, Math.min(top, window.innerHeight - height - 4))}px`;
  panel.style.left = `${Math.max(8, Math.min(left, window.innerWidth - width - 8))}px`;
}
