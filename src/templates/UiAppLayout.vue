<template>
  <div class="ui-app" :class="{ 'ui-app--folded': isFolded || !hasSidebar, 'ui-app--moving': hasMoved }">
    <slot v-if="!tall" name="navbar" :toggle="toggle" />
    <div class="ui-app__row">
      <aside v-if="hasSidebar" class="ui-app__sidebar"><slot name="sidebar" /></aside>
      <div v-if="hasSidebar" class="ui-app__backdrop" @click="toggle"></div>
      <div v-if="hasSidebar" class="ui-app__edge"><button type="button" class="ui-app__handle" :aria-label="t('toggleMenu')" :title="t('toggleMenu')" :aria-expanded="isFolded ? 'false' : 'true'" @click="toggle"><ui-icon name="chevron-left" size="sm" /></button></div>
      <div class="ui-app__column">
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
import { computed, onMounted, ref, watch } from 'vue';
import { t } from '../lib/locale.js';
import UiIcon from '../components/UiIcon.vue';

/**
 * The frame of the office apps: top bar, menu, toolbar and page. The page
 * stays still and its content scrolls. v-model is true while the menu is
 * folded; without it the frame keeps the state itself, folded on phones, and
 * remembers it in this browser under `storageKey`.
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
    storageKey: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, slots }) {
    const own = ref(false);
    const hasMoved = ref(false);
    const isFolded = computed(() => (props.modelValue === null ? own.value : props.modelValue));
    const isNarrow = () => window.innerWidth <= 900;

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

    return {
      t,
      isFolded,
      hasMoved,
      hasSidebar: Boolean(slots.sidebar),
      toggle() {
        hasMoved.value = true;
        own.value = !isFolded.value;
        emit('update:modelValue', own.value);
      },
    };
  },
};
</script>
