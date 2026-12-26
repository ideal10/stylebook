<template>
  <ui-field v-bind="fieldBind" :class="$attrs.class" :style="$attrs.style">
    <div class="ui-input-group">
      <span v-if="symbol" class="ui-input-group__addon">{{ symbol }}</span>
      <input ref="input" v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" type="text" inputmode="decimal" autocomplete="off" :class="[controlClass, 'ui-control--number']" :disabled="disabled" :placeholder="placeholder || zero" :value="text" @input="onInput" @keydown="onKeydown" @paste="onPaste" @blur="onBlur">
      <slot name="after" />
    </div>
  </ui-field>
</template>

<script>
import { computed, ref, watch } from 'vue';
import { fieldProps, useField } from '../lib/field.js';
import { formatNumber, parseNumber, parseTyped, readPasted, typeMoney } from '../lib/format.js';
import { separators } from '../lib/locale.js';
import UiField from './UiField.vue';

/**
 * A money field: v-model is the plain number, the text gets its thousands
 * separators, the ones the user chose, while it is typed. An empty field
 * gives null, not 0.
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
    placeholder: { type: String, default: '' },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const input = ref(null);
    const options = () => ({ decimals: props.decimals, negative: props.negative });
    const isBlank = (value) => value === null || value === undefined || value === '';
    const plain = (value) => (typeof value === 'number' ? value : parseNumber(value));
    const written = (value) => (isBlank(value) ? '' : typeMoney(formatNumber(plain(value), props.decimals), undefined, options()).text);
    const read = () => (text.value === '' || text.value === '-' ? null : parseTyped(text.value));
    const text = ref(written(props.modelValue));

    watch(() => props.modelValue, (value) => {
      if (isBlank(value) ? read() !== null : plain(value) !== read()) {
        text.value = written(value);
      }
    });
    /* The number is what stays when the user changes how it is written. */
    watch(() => separators().thousands, () => { text.value = written(props.modelValue); });

    function set(typed) {
      text.value = typed;
      emit('update:modelValue', read());
    }
    function onInput(event) {
      const element = event.target;
      const typed = typeMoney(element.value, element.selectionStart ?? element.value.length, options());
      element.value = typed.text;
      if (document.activeElement === element) {
        element.setSelectionRange(typed.caret, typed.caret);
      }
      set(typed.text);
    }

    return {
      ...useField(props),
      input,
      text,
      zero: computed(() => formatNumber(0, props.decimals)),
      onInput,
      /** The decimal key of the number pad writes a point on some keyboards and a comma on others. */
      onKeydown(event) {
        const { decimal } = separators();
        if (event.code === 'NumpadDecimal' && event.key !== decimal) {
          event.preventDefault();
          const element = event.target;
          element.setRangeText(decimal, element.selectionStart, element.selectionEnd, 'end');
          onInput(event);
        }
      },
      /** An amount copied from elsewhere may use the other separators. In the middle of a text it goes in as typed. */
      onPaste(event) {
        const element = event.target;
        const isWhole = element.value === '' || (element.selectionStart === 0 && element.selectionEnd === element.value.length);
        const value = isWhole && event.clipboardData ? readPasted(event.clipboardData.getData('text')) : null;
        if (value !== null) {
          event.preventDefault();
          set(written(props.negative ? value : Math.abs(value)));
        }
      },
      /** Leaves the value with all its decimals: 1,500 → 1,500.00. */
      onBlur() {
        text.value = written(read());
      },
    };
  },
};
</script>
