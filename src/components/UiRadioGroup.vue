<template>
  <ui-field group :for="uid" :label="label" :hint="hint" :error="error" :required="required">
    <div class="ui-check-group" :class="inline ? 'ui-check-group--inline' : null" role="radiogroup" :aria-labelledby="label ? uid + '-label' : null">
      <label v-for="(option, index) in list" :key="index" class="ui-check" :class="disabled || option.disabled ? 'ui-check--disabled' : null">
        <input type="radio" class="ui-check__input" :name="name || uid" :checked="option.value === modelValue" :disabled="disabled || option.disabled" @change="$emit('update:modelValue', option.value)">
        <span class="ui-check__text">{{ option.label }}<span v-if="option.description" class="ui-check__description">{{ option.description }}</span></span>
      </label>
    </div>
  </ui-field>
</template>

<script>
import { computed } from 'vue';
import { nextId } from '../lib/instance.js';
import { fieldProps, optionProps, readOption } from '../lib/field.js';
import UiField from './UiField.vue';

export default {
  name: 'UiRadioGroup',
  components: { UiField },
  props: {
    ...fieldProps,
    ...optionProps,
    modelValue: { type: [String, Number, Boolean], default: null },
    name: { type: String, default: '' },
    inline: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props) {
    return {
      uid: props.id || nextId('ui-radio'),
      list: computed(() => props.options.map((option) => readOption(option, props.valueKey, props.labelKey))),
    };
  },
};
</script>
