<template>
  <div class="ui-stat" :class="'ui-tone-' + tone">
    <span class="ui-stat__label">{{ label }}</span>
    <strong class="ui-stat__value" :title="String(text)"><slot>{{ text }}</slot></strong>
    <span v-if="note" class="ui-stat__note">{{ note }}</span>
  </div>
</template>

<script>
import { computed } from 'vue';
import { writeValue } from '../lib/format.js';
import { toneProp } from '../lib/tones.js';

/** One figure. Put several in <div class="ui-stats">. */
export default {
  name: 'UiStat',
  props: { label: { type: String, required: true }, value: { type: [String, Number], default: '' }, note: { type: String, default: '' }, tone: toneProp,
    /** 'money', 'number' or 'date' writes the value so. */
    format: { type: String, default: '' },
    decimals: { type: Number, default: undefined },
  },
  setup: (props) => ({ text: computed(() => writeValue(props)) }),
};
</script>
