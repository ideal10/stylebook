<template>
  <ui-field v-bind="fieldBind" :class="$attrs.class" :style="$attrs.style">
    <select ref="select" v-model="inner" v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" :class="[controlClass, isEmpty && placeholder ? 'ui-control--placeholder' : '']" :disabled="disabled">
      <option v-if="placeholder" value="" :disabled="required">{{ placeholder }}</option>
      <option v-for="(option, index) in list" :key="index" :value="option.value" :disabled="option.disabled">{{ option.label }}</option>
      <slot />
    </select>
  </ui-field>
</template>

<script>
import { computed, ref } from 'vue';
import { fieldProps, optionProps, readOption, showModel, useField } from '../lib/field.js';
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
    const select = ref(null);
    const shown = () => (props.modelValue === null ? '' : props.modelValue);
    /* Vue keeps in _value the value of an option that is not a text. */
    const paint = () => {
      if (select.value) {
        select.value.selectedIndex = [...select.value.options].findIndex((option) => String('_value' in option ? option._value : option.value) === String(shown()));
      }
    };
    return {
      ...useField(props),
      select,
      list: computed(() => props.options.map((option) => readOption(option, props.valueKey, props.labelKey))),
      isEmpty: computed(() => props.modelValue === '' || props.modelValue === null),
      inner: computed({
        get: shown,
        set(value) {
          emit('update:modelValue', value);
          showModel(paint);
        },
      }),
    };
  },
};
</script>
