<template>
  <div ref="frame" class="ui-site-logos" :class="[moving ? 'ui-site-logos--row' : null, runs ? 'ui-site-logos--runs' : null, held ? 'ui-site-logos--held' : null]" @focusin="hold" @focusout="release">
    <div class="ui-site-logos__track" :style="runs ? { animationDuration: duration } : null">
      <ul v-for="copy in runs ? 2 : 1" :key="copy" :ref="copy === 1 ? 'list' : undefined" class="ui-site-logos__list" :aria-hidden="copy === 2 ? 'true' : null" :aria-label="copy === 1 && ariaLabel ? ariaLabel : null">
        <li v-for="(item, index) in items" :key="item.id || index" class="ui-site-logos__item">
          <component :is="item.href ? 'a' : 'span'" class="ui-site-logos__logo" :href="item.href || null" :target="item.href ? '_blank' : null" :rel="item.href ? 'noopener' : null" :tabindex="item.href && copy === 2 ? -1 : null">
            <img v-if="item.image" class="ui-site-logos__image" :src="item.image" alt="" width="64" height="64" :loading="moving ? null : 'lazy'"><ui-icon v-else class="ui-site-logos__image" name="building" />
            <span class="ui-site-logos__name">{{ item.name }}</span>
          </component>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import UiIcon from './UiIcon.vue';

const PIXELS_PER_SECOND = 40;

/**
 * The entities that trust one, with their shield. With `moving` they go in a
 * row that passes by itself when it does not fit, and stops under the mouse or
 * with the keyboard. items: {name, image, href}.
 */
export default {
  name: 'UiSiteLogos',
  components: { UiIcon },
  props: {
    items: { type: Array, default: () => [] },
    moving: { type: Boolean, default: false },
    ariaLabel: { type: String, default: '' },
  },
  setup(props) {
    const frame = ref(null);
    const runs = ref(false);
    const held = ref(false);
    const duration = ref('');
    /* The list in a v-for gives an array. */
    const list = ref(null);

    function measure() {
      if (!frame.value) {
        return;
      }
      const width = [].concat(list.value)[0].scrollWidth;
      runs.value = props.moving && width > frame.value.clientWidth + 1;
      duration.value = `${Math.round(width / PIXELS_PER_SECOND)}s`;
    }
    /* With the keyboard it goes back to its start, and the one with the focus is always in sight. */
    async function hold({ target }) {
      if (!runs.value || !target.matches(':focus-visible')) {
        return;
      }
      held.value = true;
      await nextTick();
      if (!frame.value) {
        return;
      }
      const logo = target.getBoundingClientRect();
      const box = frame.value.getBoundingClientRect();
      frame.value.scrollLeft += Math.min(0, logo.left - box.left) + Math.max(0, logo.right - box.right);
    }
    function release({ relatedTarget }) {
      if (held.value && !frame.value.contains(relatedTarget)) {
        held.value = false;
        frame.value.scrollLeft = 0;
      }
    }
    let observer = null;
    onMounted(() => {
      measure();
      if (props.moving && typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(measure);
        observer.observe(frame.value);
      }
    });
    watch(() => [props.items, props.moving], () => nextTick(measure), { deep: true });
    watch(runs, () => { frame.value.scrollLeft = 0; });
    onBeforeUnmount(() => observer?.disconnect());
    return { frame, list, runs, held, duration, hold, release };
  },
};
</script>
