<template>
  <form class="ui-filters ui-fold" :class="isFolded ? 'ui-fold--folded' : null" role="search" @submit.prevent="$emit('search')">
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
    <ui-fold-handle :label="t('toggleFilters')" :folded="isFolded" @click="toggle" />
  </form>
</template>

<script>
import { useFold } from '../lib/fold.js';
import { t } from '../lib/locale.js';
import UiButton from './UiButton.vue';
import UiButtonGroup from './UiButtonGroup.vue';
import UiFoldHandle from './UiFoldHandle.vue';
import UiFormRow from './UiFormRow.vue';

/**
 * The filters of a search or a report, with Buscar and Limpiar. Enter in any
 * field searches. A tab folds them so the table gets the height; v-model is
 * true while they are folded, and without it they keep the state themselves.
 */
export default {
  name: 'UiFilters',
  components: { UiButton, UiBtnGroup: UiButtonGroup, UiFoldHandle, UiFormRow },
  props: {
    modelValue: { type: Boolean, default: null },
    buttons: { type: Boolean, default: true },
    loading: { type: Boolean, default: false },
  },
  emits: ['update:modelValue', 'search', 'clear'],
  setup: (props, { emit }) => ({ t, ...useFold(props, emit) }),
};
</script>
