<template>
  <ui-field v-bind="fieldBind" :class="$attrs.class" :style="$attrs.style">
    <div v-if="hasSides" class="ui-input-group">
      <slot name="before"><span v-if="prefix || icon" class="ui-input-group__addon"><ui-icon v-if="icon" :name="icon" />{{ prefix }}</span></slot>
      <input v-bind="controlBind()" :value="modelValue" @input="onInput">
      <ui-button v-if="type === 'password'" :icon="isShown ? 'eye-off' : 'eye'" icon-only :label="isShown ? t('hidePassword') : t('showPassword')" :disabled="disabled" @click="isShown = !isShown" />
      <slot name="after"><span v-if="suffix" class="ui-input-group__addon">{{ suffix }}</span></slot>
    </div>
    <input v-else v-bind="controlBind()" :value="modelValue" @input="onInput">
    <template v-if="counter && maxlength" #foot><span class="ui-field__counter">{{ String(modelValue || '').length }}/{{ maxlength }}</span></template>
  </ui-field>
</template>

<script>
import { computed, ref } from 'vue';
import { fieldProps, useField } from '../lib/field.js';
import { t } from '../lib/locale.js';
import UiButton from './UiButton.vue';
import UiField from './UiField.vue';
import UiIcon from './UiIcon.vue';

/** A one-line text field: text, search, email, tel, number, password, date… */
export default {
  name: 'UiInput',
  components: { UiButton, UiField, UiIcon },
  inheritAttrs: false,
  props: {
    ...fieldProps,
    modelValue: { type: [String, Number], default: '' },
    type: { type: String, default: 'text' },
    icon: { type: String, default: '' },
    prefix: { type: String, default: '' },
    suffix: { type: String, default: '' },
    maxlength: { type: [String, Number], default: null },
    counter: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, slots }) {
    const field = useField(props);
    const isShown = ref(false);
    const hasSides = computed(() => Boolean(props.icon || props.prefix || props.suffix || props.type === 'password' || slots.before || slots.after));

    return {
      ...field,
      t,
      isShown,
      hasSides,
      controlBind: () => ({
        ...field.controlAttrs(),
        ...field.aria.value,
        id: field.inputId.value,
        type: props.type === 'password' && isShown.value ? 'text' : props.type,
        class: field.controlClass.value,
        maxlength: props.maxlength,
        disabled: props.disabled,
      }),
      onInput(event) {
        const { value } = event.target;
        emit('update:modelValue', props.type === 'number' && value !== '' ? Number(value) : value);
      },
    };
  },
};
</script>
