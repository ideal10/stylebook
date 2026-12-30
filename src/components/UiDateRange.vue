<template>
  <ui-field group :for="uid" :label="label" :hint="hint" :error="error" :required="required">
    <div class="ui-date-range" role="group" :aria-labelledby="label ? uid + '-label' : null">
      <ui-date-input :model-value="modelValue.from" :max="modelValue.to" :quick="quick" :disabled="disabled" :size="size" :aria-label="t('from')" @update:modelValue="set('from', $event)" />
      <span class="ui-date-range__dash" aria-hidden="true">–</span>
      <ui-date-input :model-value="modelValue.to" :min="modelValue.from" :quick="quick" :disabled="disabled" :size="size" :aria-label="t('to')" @update:modelValue="set('to', $event)" />
    </div>
  </ui-field>
</template>

<script>
import { nextId } from '../lib/instance.js';
import { fieldProps } from '../lib/field.js';
import { t } from '../lib/locale.js';
import UiDateInput from './UiDateInput.vue';
import UiField from './UiField.vue';

/** Two dates. v-model: {from: 'Y-m-d', to: 'Y-m-d'}. `quick` puts Ayer and Hoy in both calendars. */
export default {
  name: 'UiDateRange',
  components: { UiDateInput, UiField },
  props: {
    ...fieldProps,
    modelValue: { type: Object, default: () => ({ from: '', to: '' }) },
    quick: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return {
      t,
      uid: props.id || nextId('ui-range'),
      set: (key, value) => emit('update:modelValue', { ...props.modelValue, [key]: value }),
    };
  },
};
</script>
