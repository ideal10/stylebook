<template>
  <header class="ui-doc" :class="status ? 'ui-tone-' + (status.tone || 'neutral') : null">
    <div class="ui-doc__top">
      <ui-icon class="ui-doc__icon" :name="icon" />
      <div>
        <span v-if="section" class="ui-doc__section">{{ section }}</span>
        <h1 class="ui-doc__title">{{ title }}</h1>
      </div>
      <div class="ui-doc__end">
        <slot name="actions" />
        <span v-if="action" class="ui-doc__action">{{ action }}</span>
        <ui-stepper v-if="number !== null" :model-value="number" :max="lastNumber || undefined" :label="t('number')" @update:modelValue="$emit('go', $event)" />
      </div>
    </div>
    <dl v-if="status || data.length" class="ui-doc__data">
      <div v-if="status" class="ui-doc__datum">
        <dt class="ui-details__term">{{ t('status') }}</dt>
        <dd class="ui-details__value ui-doc__status">{{ status.label }}</dd>
      </div>
      <div v-for="(item, index) in data" :key="index" class="ui-doc__datum">
        <dt class="ui-details__term">{{ item.label }}</dt>
        <dd class="ui-details__value">{{ writeValue(item) }}</dd>
      </div>
    </dl>
  </header>
</template>

<script>
import { writeValue } from '../lib/format.js';
import { t } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';
import UiStepper from './UiStepper.vue';

/**
 * What a screen opens with: which form it is and what it does (Buscar,
 * Crear), or which document, its number between arrows, its status (which
 * colors the top line) and the data that identifies it.
 */
export default {
  name: 'UiDocumentHeader',
  components: { UiIcon, UiStepper },
  props: {
    title: { type: String, required: true },
    section: { type: String, default: '' },
    icon: { type: String, default: 'receipt' },
    action: { type: String, default: '' },
    number: { type: Number, default: null },
    lastNumber: { type: Number, default: 0 },
    /** {label, tone} */
    status: { type: Object, default: null },
    /** [{label, value, format, decimals}] */
    data: { type: Array, default: () => [] },
  },
  emits: ['go'],
  setup: () => ({ t, writeValue }),
};
</script>
