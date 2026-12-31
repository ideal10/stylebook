import { onBeforeUnmount, onMounted } from 'vue';

/** The width up to which the menu goes over the page. The same one is in layout.css and navigation.css. */
export const isNarrow = () => window.innerWidth <= 900;

/**
 * Folds the menu when the window gets narrow with it open, or it would cover
 * the page, and leaves it as it was when there is room again. It is not a
 * choice of the user, so the caller does not keep it.
 *
 * @param {import('vue').Ref<boolean>} isFolded
 */
export function useNarrowFold(isFolded) {
  let wasNarrow = false;
  let before = null;

  function onResize() {
    if (isNarrow() === wasNarrow) {
      return;
    }
    wasNarrow = !wasNarrow;
    if (wasNarrow) {
      before = isFolded.value;
      isFolded.value = true;
    } else if (before !== null) {
      isFolded.value = before;
    }
  }
  onMounted(() => {
    wasNarrow = isNarrow();
    window.addEventListener('resize', onResize);
  });
  onBeforeUnmount(() => window.removeEventListener('resize', onResize));
}
