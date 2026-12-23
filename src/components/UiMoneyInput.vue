<template>
  <ui-field v-bind="fieldBind" :class="$attrs.class" :style="$attrs.style">
    <div class="ui-input-group">
      <span v-if="symbol" class="ui-input-group__addon">{{ symbol }}</span>
      <input ref="input" v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" type="text" inputmode="decimal" autocomplete="off" :class="[controlClass, 'ui-control--number']" :disabled="disabled" :placeholder="placeholder" :value="text" @input="onInput" @blur="onBlur">
      <slot name="after" />
    </div>
  </ui-field>
</template>

<script>
import { ref, watch } from 'vue';
import { fieldProps, useField } from '../lib/field.js';
import { parseNumber, typeMoney } from '../lib/format.js';
import UiField from './UiField.vue';

/**
 * A money field: v-model is the plain number, the text gets its thousands
 * commas while it is typed. An empty field gives null, not 0.
 */
export default {
  name: 'UiMoneyInput',
  components: { UiField },
  inheritAttrs: false,
  props: {
    ...fieldProps,
    modelValue: { type: [Number, String], default: null },
    symbol: { type: String, default: '$' },
    decimals: { type: Number, default: 2 },
    negative: { type: Boolean, default: false },
    placeholder: { type: String, default: '0.00' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const input = ref(null);
    const options = () => ({ decimals: props.decimals, negative: props.negative });
    const isBlank = (value) => value === null || value === undefined || value === '';
    const plain = (value) => (typeof value === 'number' ? value : parseNumber(value));
    const written = (value) => (isBlank(value) ? '' : typeMoney(plain(value).toFixed(props.decimals), undefined, options()).text);
    const text = ref(written(props.modelValue));

    watch(() => props.modelValue, (value) => {
      const current = text.value === '' ? null : parseNumber(text.value);
      if (isBlank(value) ? current !== null : plain(value) !== current) {
        text.value = written(value);
      }
    });

    return {
      ...useField(props),
      input,
      text,
      onInput(event) {
        const element = event.target;
        const typed = typeMoney(element.value, element.selectionStart ?? element.value.length, options());
        element.value = typed.text;
        if (document.activeElement === element) {
          element.setSelectionRange(typed.caret, typed.caret);
        }
        text.value = typed.text;
        emit('update:modelValue', typed.text === '' || typed.text === '-' ? null : parseNumber(typed.text));
      },
      /** Leaves the value with all its decimals: 1,500 → 1,500.00. */
      onBlur() {
        text.value = written(text.value === '' || text.value === '-' ? null : parseNumber(text.value));
      },
    };
  },
};
</script>
