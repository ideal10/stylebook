<template>
  <ui-field group :for="uid" :label="label" :hint="hint" :error="error" :required="required">
    <div class="ui-segmented" role="radiogroup" :aria-label="label ? null : ariaLabel || null" :aria-labelledby="label ? uid + '-label' : null" @keydown="onKeydown">
      <button v-for="(option, index) in list" :key="index" type="button" role="radio" class="ui-segmented__option" :class="option.value === modelValue ? 'ui-segmented__option--active' : null" :aria-checked="option.value === modelValue ? 'true' : 'false'" :tabindex="index === tabStop ? 0 : -1" :disabled="disabled || option.disabled" @click="$emit('update:modelValue', option.value)">
        <ui-icon v-if="option.icon" :name="option.icon" />{{ option.label }}<span v-if="option.count !== undefined" class="ui-segmented__count">({{ option.count }})</span>
      </button>
    </div>
  </ui-field>
</template>

<script>
import { computed } from 'vue';
import { nextId } from '../lib/instance.js';
import { fieldProps, optionProps, readOption } from '../lib/field.js';
import { moveChoice } from '../lib/choices.js';
import UiField from './UiField.vue';
import UiIcon from './UiIcon.vue';

/** A few options as joined buttons, such as the statuses of a search with how many there are in each (`count`). */
export default {
  name: 'UiSegmented',
  components: { UiField, UiIcon },
  props: {
    ...fieldProps,
    ...optionProps,
    modelValue: { type: [String, Number, Boolean], default: null },
    ariaLabel: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const list = computed(() => props.options.map((option) => readOption(option, props.valueKey, props.labelKey)));
    return {
      uid: props.id || nextId('ui-segmented'),
      list,
      tabStop: computed(() => Math.max(0, list.value.findIndex((option) => option.value === props.modelValue))),
      onKeydown: (event) => moveChoice(event, (index) => emit('update:modelValue', list.value[index].value)),
    };
  },
};
</script>
