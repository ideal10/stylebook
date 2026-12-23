<template>
  <div class="ui-stepper" role="group" :aria-label="label || t('number')">
    <ui-button icon="chevron-left" icon-only :label="t('previous')" :disabled="disabled || modelValue <= min" @click="go(modelValue - 1)" />
    <input type="text" inputmode="numeric" class="ui-control ui-stepper__input" :value="modelValue" :readonly="readonly" :disabled="disabled" :aria-label="label || t('number')" :title="readonly ? null : t('goToNumber')" @change="onChange">
    <ui-button icon="chevron-right" icon-only :label="t('next')" :disabled="disabled || modelValue >= max" @click="go(modelValue + 1)" />
  </div>
</template>

<script>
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
    return {
      t,
      go,
      onChange(event) {
        const typed = parseInt(event.target.value.replace(/\D/g, ''), 10);
        const value = Number.isNaN(typed) ? props.modelValue : Math.min(props.max, Math.max(props.min, typed));
        event.target.value = value;
        go(value);
      },
    };
  },
};
</script>
