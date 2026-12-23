<template>
  <label class="ui-check" :class="[disabled ? 'ui-check--disabled' : null, $attrs.class]" :style="$attrs.style">
    <input ref="input" v-bind="controlAttrs()" type="checkbox" class="ui-check__input" :checked="isChecked" :disabled="disabled" @change="onChange">
    <span class="ui-check__text"><slot>{{ label }}</slot><span v-if="description" class="ui-check__description">{{ description }}</span></span>
  </label>
</template>

<script>
import { computed, onMounted, ref, watch } from 'vue';
import { useForward } from '../lib/instance.js';

/** v-model is a boolean, or a list that `value` is added to and taken from. */
export default {
  name: 'UiCheckbox',
  inheritAttrs: false,
  props: {
    modelValue: { type: [Boolean, Array], default: false },
    value: { type: [String, Number, Boolean, Object], default: null },
    label: { type: String, default: '' },
    description: { type: String, default: '' },
    indeterminate: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const input = ref(null);
    const isChecked = computed(() => (Array.isArray(props.modelValue) ? props.modelValue.includes(props.value) : props.modelValue === true));
    const paint = () => { input.value.indeterminate = props.indeterminate; };
    onMounted(paint);
    watch(() => [props.indeterminate, props.modelValue], paint, { flush: 'post' });

    return {
      ...useForward(),
      input,
      isChecked,
      onChange(event) {
        const { checked } = event.target;
        if (!Array.isArray(props.modelValue)) {
          emit('update:modelValue', checked);
        } else {
          const rest = props.modelValue.filter((item) => item !== props.value);
          emit('update:modelValue', checked ? [...rest, props.value] : rest);
        }
        // The parent may refuse the change: the box shows the model, not the click.
        Promise.resolve().then(() => {
          if (input.value) {
            input.value.checked = isChecked.value;
            paint();
          }
        });
      },
    };
  },
};
</script>
