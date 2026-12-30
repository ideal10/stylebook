<template>
  <div class="ui-rotating" :class="[bare ? 'ui-rotating--bare' : null, moving ? 'ui-rotating--moving' : null, held ? 'ui-rotating--held' : null]" @focusin="hold" @focusout="release">
    <div ref="frame" class="ui-rotating__window" :style="{ maxHeight: height }">
      <div class="ui-rotating__track" :style="moving ? { animationDuration: duration } : null">
        <ul ref="list" class="ui-list" :aria-label="ariaLabel || null">
          <ui-list-line v-for="(item, index) in items" :key="item.id || index" :item="item" :clickable="clickable" @select="select" />
        </ul>
        <ul v-if="moving" class="ui-list ui-rotating__copy" aria-hidden="true">
          <ui-list-line v-for="(item, index) in items" :key="item.id || index" :item="item" :clickable="clickable" skipped @select="select" />
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import UiListLine from './UiListLine.vue';

const PIXELS_PER_SECOND = 18;
const SHORTEST = 8;

/**
 * A list in a low frame that goes up by itself and starts again, such as the
 * publications of the home page. It only moves when it does not fit: a copy of
 * the list goes under it, and both go up until the copy is where the list was,
 * so the turn has no jump. It stops under the mouse. With the keyboard it goes
 * back to its start, so the line with the focus is always in sight.
 */
export default {
  name: 'UiRotatingList',
  components: { UiListLine },
  props: {
    items: { type: Array, default: () => [] },
    height: { type: String, default: '7rem' },
    clickable: { type: Boolean, default: false },
    bare: { type: Boolean, default: false },
    ariaLabel: { type: String, default: '' },
  },
  emits: ['select'],
  setup(props, { emit }) {
    const frame = ref(null);
    const list = ref(null);
    const moving = ref(false);
    const held = ref(false);
    const duration = ref('');

    function measure() {
      if (!frame.value) {
        return;
      }
      const height = list.value.offsetHeight;
      moving.value = height > frame.value.clientHeight + 1;
      duration.value = `${Math.max(SHORTEST, height / PIXELS_PER_SECOND)}s`;
    }
    async function hold({ target }) {
      /* The focus a click leaves does not count: the mouse already stops it. */
      if (!moving.value || !target.matches(':focus-visible')) {
        return;
      }
      /* A window opened from the copy gives the focus back to it: it goes to the same line of the list. */
      const copied = target.closest('.ui-rotating__copy');
      if (copied) {
        const index = [...copied.children].indexOf(target.closest('.ui-list__item'));
        list.value.children[index].querySelector('.ui-list__link').focus({ preventScroll: true });
        return;
      }
      held.value = true;
      await nextTick();
      if (!frame.value) {
        return;
      }
      const line = target.getBoundingClientRect();
      const box = frame.value.getBoundingClientRect();
      frame.value.scrollTop += Math.min(0, line.top - box.top) + Math.max(0, line.bottom - box.bottom);
    }
    function release({ relatedTarget }) {
      if (held.value && !frame.value.contains(relatedTarget)) {
        held.value = false;
        frame.value.scrollTop = 0;
      }
    }

    let observer = null;
    onMounted(() => {
      measure();
      if (typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(measure);
        observer.observe(frame.value);
        observer.observe(list.value);
      }
    });
    watch(() => [props.items, props.height], () => nextTick(measure), { deep: true });
    /* It starts, and stops, at the top, wherever it had been scrolled to. */
    watch(moving, () => { frame.value.scrollTop = 0; });
    onBeforeUnmount(() => observer?.disconnect());

    const select = (item, event) => (props.clickable ? emit('select', item, event) : undefined);
    return { frame, list, moving, held, duration, hold, release, select };
  },
};
</script>
