/*
 * The scroll bar of a table: hidden until the mouse reaches the edge where it
 * goes. Then a strip opens for it beside the table, which gives up that room,
 * and closes when the mouse goes away. One listener serves every table of the
 * page, also those written by hand with the classes. Touch screens keep the
 * bar of the browser: the style sheet hides it only where there is a mouse.
 */
const TABLES = '.ui-table-wrap--scroll, .ui-table-wrap--fill';
/** How near the edge opens the strip, and how far from it closes it, in pixels. */
const OPENS = 12;
const CLOSES = 28;
const MOTION = { duration: 160, easing: 'ease-out' };

let open = null;
let isWatching = false;

/** The table is laid out once; what is seen moving is a transform, so a long one moves as easily as a short one. */
function toggle(wrap, isOpen) {
  const table = wrap.querySelector('.ui-table');
  const before = table ? table.offsetWidth : 0;
  wrap.toggleAttribute('data-ui-bar', isOpen);
  open = isOpen ? wrap : null;
  const after = table ? table.offsetWidth : 0;
  if (after > 0 && before !== after && table.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    table.animate([{ transform: `scaleX(${before / after})`, transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], MOTION);
  }
}

/** Whether the mouse is by the edge of a bar that is needed: the right one, or the one below in a wide table. */
function isBy(wrap, { clientX, clientY }, margin) {
  const { left, right, top, bottom } = wrap.getBoundingClientRect();
  if (clientX < left || clientX > right || clientY < top || clientY > bottom) {
    return false;
  }
  return (wrap.scrollHeight > wrap.clientHeight && clientX >= right - margin) || (wrap.scrollWidth > wrap.clientWidth && clientY >= bottom - margin);
}

function onMove(event) {
  /* With a button pressed the bar is being dragged, and the mouse may leave it. */
  if (event.pointerType === 'touch' || event.buttons !== 0) {
    return;
  }
  if (open && (!open.isConnected || !isBy(open, event, CLOSES))) {
    toggle(open, false);
  }
  const wrap = open ? null : event.target instanceof Element && event.target.closest(TABLES);
  if (wrap && isBy(wrap, event, OPENS)) {
    toggle(wrap, true);
  }
}

/** Starts it, once for the page. */
export function watchScrollbars() {
  if (!isWatching && typeof document !== 'undefined') {
    isWatching = true;
    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', (event) => {
      if (open && event.buttons === 0) {
        toggle(open, false);
      }
    });
  }
}
