<template>
  <div class="ui-field">
    <component :is="group ? 'span' : 'label'" v-if="label" :id="group ? $props.for + '-label' : null" class="ui-field__label" :for="group ? null : $props.for || null" :title="label">{{ label }}<span v-if="required" class="ui-field__required" aria-hidden="true">*</span></component>
    <slot />
    <div v-if="errors.length || hint || slots.foot" class="ui-field__foot">
      <ul v-if="errors.length" :id="$props.for + '-error'" class="ui-field__error" role="alert">
        <li v-for="(message, index) in errors" :key="index" class="ui-field__error-item">{{ message }}</li>
      </ul>
      <p v-else-if="hint" :id="$props.for + '-hint'" class="ui-field__hint">{{ hint }}</p>
      <slot name="foot" />
    </div>
  </div>
</template>

<script>
import { computed } from 'vue';
import { errorList } from '../lib/field.js';

/** The label, hint and errors around a control. The library's own controls already include it. */
export default {
  name: 'UiField',
  props: {
    for: { type: String, default: '' },
    label: { type: String, default: '' },
    hint: { type: String, default: '' },
    error: { type: [String, Array], default: '' },
    required: { type: Boolean, default: false },
    /** For a set of controls (radios, buttons): the label names the set instead of one input. */
    group: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    return { slots, errors: computed(() => errorList(props.error)) };
  },
};
</script>
