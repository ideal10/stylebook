<template>
  <div class="ui-app" :class="{ 'ui-app--folded': isFolded || !hasSidebar, 'ui-app--moving': hasMoved, 'ui-app--detached': detached }">
    <slot v-if="!tall" name="navbar" :toggle="toggle" />
    <div v-if="hasSidebar || !detached" class="ui-app__row">
      <aside v-if="hasSidebar" class="ui-app__sidebar"><slot name="sidebar" /></aside>
      <div v-if="hasSidebar" class="ui-app__backdrop" @click="toggle"></div>
      <div v-if="hasSidebar" class="ui-app__edge"><button type="button" class="ui-app__handle" :aria-label="t('toggleMenu')" :title="t('toggleMenu')" :aria-expanded="isFolded ? 'false' : 'true'" @click="toggle"><ui-icon name="chevron-left" size="sm" /></button></div>
      <div v-if="!detached" class="ui-app__column">
        <slot v-if="tall" name="navbar" :toggle="toggle" />
        <main class="ui-app__main">
          <slot name="toolbar" />
          <div class="ui-app__content" :class="plain ? 'ui-app__content--plain' : null"><slot /></div>
        </main>
      </div>
    </div>
  </div>
</template>

<script>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { t } from '../lib/locale.js';
import { focusedAnywhere, hasOverlay } from '../lib/overlay.js';
import { isNarrow, useNarrowFold } from '../lib/useNarrowFold.js';
import UiIcon from '../components/UiIcon.vue';

/**
 * The frame of the office apps: top bar, menu, toolbar and page. The page
 * stays still and its content scrolls. v-model is true while the menu is
 * folded; without it the frame keeps the state itself, folded on phones, and
 * remembers it in this browser under `storageKey`. On a narrow window the menu
 * goes over the page, and Escape closes it.
 */
export default {
  name: 'UiAppLayout',
  components: { UiIcon },
  props: {
    modelValue: { type: Boolean, default: null },
    /** No white box around the content (a home page). */
    plain: { type: Boolean, default: false },
    /** The menu takes the whole height and the bar goes beside it (the admin panel). */
    tall: { type: Boolean, default: false },
    /** Only the bar, fixed at the top, and the menu, as tall as its box: the page is beside them and not inside. */
    detached: { type: Boolean, default: false },
    storageKey: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, slots }) {
    const own = ref(false);
    const hasMoved = ref(false);
    const isFolded = computed(() => (props.modelValue === null ? own.value : props.modelValue));
    const hasSidebar = Boolean(slots.sidebar);
    let opener = null;

    onMounted(() => {
      if (props.modelValue !== null) {
        return;
      }
      own.value = isNarrow() || (props.storageKey !== '' && localStorage.getItem(props.storageKey) === 'folded');
    });
    watch(own, (value) => {
      if (props.storageKey !== '' && !isNarrow()) {
        localStorage.setItem(props.storageKey, value ? 'folded' : 'open');
      }
    });

    /* With v-model, whoever has the state decides. */
    if (props.modelValue === null) {
      useNarrowFold(own);
    }

    function toggle() {
      hasMoved.value = true;
      opener = isFolded.value ? focusedAnywhere() : null;
      own.value = !isFolded.value;
      emit('update:modelValue', own.value);
    }
    /** A window or a menu that is open over it closes first. */
    function onKeydown(event) {
      if (event.key !== 'Escape' || event.defaultPrevented || !hasSidebar || isFolded.value || !isNarrow() || hasOverlay()) {
        return;
      }
      const back = opener;
      toggle();
      back?.focus();
    }
    onMounted(() => document.addEventListener('keydown', onKeydown));
    onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));

    return { t, isFolded, hasMoved, hasSidebar, toggle };
  },
};
</script>
