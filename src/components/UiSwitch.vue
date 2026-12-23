<template>
  <label class="ui-switch" :class="[disabled ? 'ui-switch--disabled' : null, $attrs.class]" :style="$attrs.style">
    <input v-bind="controlAttrs()" type="checkbox" role="switch" class="ui-switch__input" :checked="modelValue" :disabled="disabled" @change="$emit('update:modelValue', $event.target.checked)">
    <span class="ui-switch__track"></span>
    <span class="ui-switch__text"><slot>{{ label }}</slot></span>
  </label>
</template>

<script>
import { useForward } from '../lib/instance.js';

export default {
  name: 'UiSwitch',
  inheritAttrs: false,
  props: {
    modelValue: { type: Boolean, default: false },
    label: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup: () => useForward(),
};
</script>
