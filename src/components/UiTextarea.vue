<template>
  <ui-field v-bind="fieldBind" :class="$attrs.class" :style="$attrs.style">
    <textarea v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" :class="controlClass" :rows="rows" :disabled="disabled" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)"></textarea>
    <template v-if="max" #foot><span class="ui-field__counter" :class="length > max ? 'ui-field__counter--over' : null">{{ length }}/{{ max }}</span></template>
  </ui-field>
</template>

<script>
import { computed } from 'vue';
import { fieldProps, useField } from '../lib/field.js';
import UiField from './UiField.vue';

export default {
  name: 'UiTextarea',
  components: { UiField },
  inheritAttrs: false,
  props: {
    ...fieldProps,
    modelValue: { type: String, default: '' },
    rows: { type: [String, Number], default: 3 },
    /** Counts the characters against this limit and marks what goes over, without cutting it. */
    max: { type: Number, default: 0 },
  },
  emits: ['update:modelValue'],
  setup(props) {
    return { ...useField(props), length: computed(() => String(props.modelValue || '').length) };
  },
};
</script>
