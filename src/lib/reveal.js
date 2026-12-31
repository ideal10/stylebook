import { onBeforeUnmount, onMounted, ref } from 'vue';

/**
 * Makes a part of a public page appear as one scrolls to it. The server draws
 * it in sight, so it is never lost without scripts; what is on the screen when
 * the page opens stays as it is, to avoid a flash. Returns the ref for the part
 * and its class.
 */
export function useReveal(isStill) {
  const part = ref(null);
  const revealClass = ref('');
  let observer = null;
  onMounted(() => {
    if (isStill() || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const { top, bottom } = part.value.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) {
      return;
    }
    revealClass.value = 'ui-reveal';
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        revealClass.value = 'ui-reveal ui-reveal--shown';
        observer.disconnect();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    observer.observe(part.value);
  });
  onBeforeUnmount(() => observer?.disconnect());
  return { part, revealClass };
}
