<template>
  <div class="ui-stepper" role="group" :aria-label="label || t('number')">
    <ui-button icon="chevron-left" icon-only :label="t('previous')" :disabled="disabled || !before" @click="go(before.value)" />
    <input type="text" inputmode="numeric" class="ui-control ui-stepper__input" :value="modelValue" :readonly="readonly" :disabled="disabled" :aria-label="label || t('number')" :title="readonly ? null : t('goToNumber')" @change="onChange">
    <ui-button icon="chevron-right" icon-only :label="t('next')" :disabled="disabled || !after" @click="go(after.value)" />
  </div>
</template>

<script>
import { computed } from 'vue';
import { showModel } from '../lib/field.js';
import { t } from '../lib/locale.js';
import UiButton from './UiButton.vue';

/** The number of a document between its arrows. It changes on Enter or on leaving the field, not while typing. */
export default {
  name: 'UiStepper',
  components: { UiButton },
  props: {
    modelValue: { type: Number, default: 1 },
    min: { type: Number, default: 1 },
    max: { type: Number, default: Infinity },
    /** The numbers the arrows go to, when not every number exists: null when there is none. */
    previous: { type: Number, default: undefined },
    next: { type: Number, default: undefined },
    label: { type: String, default: '' },
    readonly: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const go = (value) => {
      if (value !== props.modelValue) {
        emit('update:modelValue', value);
      }
    };
    /** Without a number of its own an arrow moves by one, and gives false at the end. */
    const arrow = (given, value) => (given === undefined ? value >= props.min && value <= props.max && { value } : given !== null && { value: given });
    return {
      t,
      go,
      before: computed(() => arrow(props.previous, props.modelValue - 1)),
      after: computed(() => arrow(props.next, props.modelValue + 1)),
      onChange(event) {
        const typed = parseInt(event.target.value.replace(/\D/g, ''), 10);
        const value = Number.isNaN(typed) ? props.modelValue : Math.min(props.max, Math.max(props.min, typed));
        go(value);
        showModel(() => { event.target.value = props.modelValue; });
      },
    };
  },
};
</script>
