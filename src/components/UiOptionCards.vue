<template>
  <ui-field group :for="uid" :label="label" :hint="hint" :error="error" :required="required">
    <div class="ui-option-cards" role="radiogroup" :aria-label="label ? null : ariaLabel || null" :aria-labelledby="label ? uid + '-label' : null" @keydown="onKeydown">
      <button v-for="(option, index) in list" :key="index" type="button" role="radio" class="ui-option-card" :class="option.value === modelValue ? 'ui-option-card--active' : null" :aria-checked="option.value === modelValue ? 'true' : 'false'" :tabindex="index === tabStop ? 0 : -1" :disabled="disabled || option.disabled" @click="$emit('update:modelValue', option.value)">
        <span class="ui-option-card__title"><ui-icon v-if="option.icon" :name="option.icon" /> {{ option.label }}</span>
        <span v-if="option.description" class="ui-option-card__text">{{ option.description }}</span>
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

/** The choice that changes the rest of the form, as cards with a description. */
export default {
  name: 'UiOptionCards',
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
      uid: props.id || nextId('ui-cards'),
      list,
      tabStop: computed(() => Math.max(0, list.value.findIndex((option) => option.value === props.modelValue))),
      onKeydown: (event) => moveChoice(event, (index) => emit('update:modelValue', list.value[index].value)),
    };
  },
};
</script>
