<template>
  <button type="button" class="ui-status ui-status--toggle" :class="'ui-tone-' + (modelValue ? onTone : offTone)" :disabled="disabled" :title="disabled ? null : t('changeTo', modelValue ? texts.off : texts.on)" @click="change">
    <span class="ui-status__texts"><span :class="{ 'ui-status__other': !modelValue }">{{ texts.on }}</span><span :class="{ 'ui-status__other': modelValue }">{{ texts.off }}</span></span>
    <ui-icon v-if="!disabled" name="mirror" size="sm" />
  </button>
</template>

<script>
import { computed } from 'vue';
import { t } from '../lib/locale.js';
import { confirm } from '../lib/services.js';
import { toneProp } from '../lib/tones.js';
import UiIcon from './UiIcon.vue';

/**
 * A state with two values that a click changes, such as Activo and Inactivo.
 * It looks like UiStatus, with a border and two arrows. Both texts keep their
 * room, so the column does not move. The page changes the value, so it can ask first.
 */
export default {
  name: 'UiStatusToggle',
  components: { UiIcon },
  props: {
    modelValue: { type: Boolean, default: false },
    /** 'Activo' by default. */
    onLabel: { type: String, default: '' },
    /** 'Inactivo' by default. */
    offLabel: { type: String, default: '' },
    onTone: { ...toneProp, default: 'success' },
    offTone: toneProp,
    /** What it means to turn it off. With it, the toggle asks before doing so. */
    askOff: { type: String, default: '' },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const texts = computed(() => ({ on: props.onLabel || t('active'), off: props.offLabel || t('inactive') }));
    async function change() {
      const next = !props.modelValue;
      const mustAsk = !next && props.askOff;
      if (!mustAsk || await confirm({ title: t('askChange', texts.value.off), message: props.askOff, tone: 'warning', confirmText: t('changeTo', texts.value.off) })) {
        emit('update:modelValue', next);
      }
    }
    return { t, texts, change };
  },
};
</script>
