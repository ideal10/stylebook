<template>
  <span class="ui-btn-group">
    <ui-button :variant="variant" :size="size" :icon="icon" :icon-only="iconOnly" :label="label" :disabled="disabled" :loading="loading" @click="isAsking = true" />
    <ui-confirm v-model="isAsking" :title="title || label" :message="message" :tone="tone" :confirm-text="confirmText || label" @confirm="$emit('confirm')" />
  </span>
</template>

<script>
import { ref } from 'vue';
import { toneProp } from '../lib/tones.js';
import UiButton from './UiButton.vue';
import UiConfirm from './UiConfirm.vue';

/** A button that asks before it acts: it emits `confirm` only after the yes. */
export default {
  name: 'UiConfirmButton',
  components: { UiButton, UiConfirm },
  props: {
    label: { type: String, required: true },
    title: { type: String, default: '' },
    message: { type: String, default: '' },
    confirmText: { type: String, default: '' },
    variant: { type: String, default: 'danger-outline' },
    tone: { ...toneProp, default: 'danger' },
    size: { type: String, default: 'md' },
    icon: { type: String, default: '' },
    iconOnly: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
  },
  emits: ['confirm'],
  setup: () => ({ isAsking: ref(false) }),
};
</script>
