<template>
  <ui-field v-bind="fieldBind" :class="$attrs.class" :style="$attrs.style">
    <select v-model="inner" v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" :class="[controlClass, isEmpty && placeholder ? 'ui-control--placeholder' : '']" :disabled="disabled">
      <option v-if="placeholder" value="" :disabled="required">{{ placeholder }}</option>
      <option v-for="(option, index) in list" :key="index" :value="option.value" :disabled="option.disabled">{{ option.label }}</option>
      <slot />
    </select>
  </ui-field>
</template>

<script>
import { computed } from 'vue';
import { fieldProps, optionProps, readOption, useField } from '../lib/field.js';
import UiField from './UiField.vue';

/** The browser's own select. For long lists, or to search in them, use <ui-combobox>. */
export default {
  name: 'UiSelect',
  components: { UiField },
  inheritAttrs: false,
  props: {
    ...fieldProps,
    ...optionProps,
    modelValue: { type: [String, Number, Boolean], default: '' },
    placeholder: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    return {
      ...useField(props),
      list: computed(() => props.options.map((option) => readOption(option, props.valueKey, props.labelKey))),
      isEmpty: computed(() => props.modelValue === '' || props.modelValue === null),
      inner: computed({
        get: () => (props.modelValue === null ? '' : props.modelValue),
        set: (value) => emit('update:modelValue', value),
      }),
    };
  },
};
</script>
