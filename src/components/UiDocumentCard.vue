<template>
  <section class="ui-doc ui-fold" :class="[status ? 'ui-tone-' + (status.tone || 'neutral') : null, isFolded ? 'ui-fold--folded' : null]" :aria-label="label || t('document')">
    <div v-show="!isFolded" class="ui-doc__body">
      <div v-if="number !== null" class="ui-doc__number">
        <span v-if="label" class="ui-details__term">{{ label }}</span>
        <ui-stepper :model-value="number" :max="lastNumber || undefined" :previous="previous" :next="next" :label="label" @update:modelValue="$emit('go', $event)" />
      </div>
      <ui-details class="ui-doc__data" :items="items">
        <template v-for="name in names" #[name]="cell"><slot :name="name" v-bind="cell" /></template>
      </ui-details>
    </div>
    <ui-fold-handle :label="t('toggleDocument')" :folded="isFolded" @click="toggle" />
  </section>
</template>

<script>
import { computed } from 'vue';
import { useFold } from '../lib/fold.js';
import { t } from '../lib/locale.js';
import UiDetails from './UiDetails.vue';
import UiFoldHandle from './UiFoldHandle.vue';
import UiStepper from './UiStepper.vue';

/**
 * The document that is open, in a card under the title of the page: its
 * number between the arrows, its status (which colors the top line) and the
 * data that identifies it. A tab folds it, as the filters; v-model is true
 * while it is folded, and without it the card keeps the state itself.
 */
export default {
  name: 'UiDocumentCard',
  components: { UiDetails, UiFoldHandle, UiStepper },
  props: {
    modelValue: { type: Boolean, default: null },
    label: { type: String, default: '' },
    number: { type: Number, default: null },
    lastNumber: { type: Number, default: 0 },
    /** The numbers the arrows go to, null when there is none; without them, one less and one more. */
    previous: { type: Number, default: undefined },
    next: { type: Number, default: undefined },
    /** {label, tone} */
    status: { type: Object, default: null },
    /** The items of <ui-details>. */
    data: { type: Array, default: () => [] },
  },
  emits: ['update:modelValue', 'go'],
  setup(props, { emit, slots }) {
    return {
      t,
      ...useFold(props, emit),
      names: Object.keys(slots),
      items: computed(() => [...(props.status ? [{ label: t('status'), value: props.status.label, tone: props.status.tone || 'neutral' }] : []), ...props.data]),
    };
  },
};
</script>
