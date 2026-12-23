<template>
  <div class="ui-progress" :class="'ui-tone-' + tone">
    <div v-if="label || showValue" class="ui-progress__top"><span class="ui-progress__label">{{ label }}</span><span v-if="showValue" class="ui-progress__value">{{ percent }}%</span></div>
    <div class="ui-progress__track" role="progressbar" :aria-label="label || null" aria-valuemin="0" aria-valuemax="100" :aria-valuenow="percent"><span class="ui-progress__bar" :style="{ width: percent + '%' }"></span></div>
  </div>
</template>

<script>
import { computed } from 'vue';
import { toneProp } from '../lib/tones.js';

export default {
  name: 'UiProgress',
  props: {
    value: { type: Number, default: 0 },
    max: { type: Number, default: 100 },
    label: { type: String, default: '' },
    showValue: { type: Boolean, default: false },
    tone: { ...toneProp, default: 'success' },
  },
  setup: (props) => ({ percent: computed(() => (props.max > 0 ? Math.round(Math.min(100, Math.max(0, (props.value / props.max) * 100))) : 0)) }),
};
</script>
