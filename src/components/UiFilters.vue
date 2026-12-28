<template>
  <form class="ui-filters" :class="isFolded ? 'ui-filters--folded' : null" role="search" @submit.prevent="$emit('search')">
    <div v-show="!isFolded" class="ui-filters__body">
      <ui-form-row>
        <slot />
        <ui-btn-group v-if="buttons" class="ui-span-auto">
          <ui-button type="submit" variant="primary" icon="search" :label="t('search')" :loading="loading" />
          <ui-button :label="t('clear')" @click="$emit('clear')" />
        </ui-btn-group>
      </ui-form-row>
      <slot name="more" />
    </div>
    <div class="ui-filters__edge"><button type="button" class="ui-filters__handle" :aria-label="t('toggleFilters')" :title="t('toggleFilters')" :aria-expanded="isFolded ? 'false' : 'true'" @click="toggle"><ui-icon name="chevron-up" size="sm" /></button></div>
  </form>
</template>

<script>
import { computed, ref } from 'vue';
import { t } from '../lib/locale.js';
import UiButton from './UiButton.vue';
import UiButtonGroup from './UiButtonGroup.vue';
import UiFormRow from './UiFormRow.vue';
import UiIcon from './UiIcon.vue';

/**
 * The filters of a search or a report, with Buscar and Limpiar. Enter in any
 * field searches. A tab folds them so the table gets the height; v-model is
 * true while they are folded, and without it they keep the state themselves.
 */
export default {
  name: 'UiFilters',
  components: { UiButton, UiBtnGroup: UiButtonGroup, UiFormRow, UiIcon },
  props: {
    modelValue: { type: Boolean, default: null },
    buttons: { type: Boolean, default: true },
    loading: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'search', 'clear'],
  setup(props, { emit }) {
    const own = ref(false);
    const isFolded = computed(() => (props.modelValue === null ? own.value : props.modelValue));
    return {
      t,
      isFolded,
      toggle() {
        own.value = !isFolded.value;
        emit('update:modelValue', own.value);
      },
    };
  },
};
</script>
