<template>
  <div class="ui-stat" :class="'ui-tone-' + tone">
    <span class="ui-stat__label">{{ label }}</span>
    <strong class="ui-stat__value" :title="String(value)"><slot>{{ value }}</slot></strong>
    <span v-if="note" class="ui-stat__note">{{ note }}</span>
  </div>
</template>

<script>
import { toneProp } from '../lib/tones.js';

/** One figure. Put several in <div class="ui-stats">. */
export default {
  name: 'UiStat',
  props: { label: { type: String, required: true }, value: { type: [String, Number], default: '' }, note: { type: String, default: '' }, tone: toneProp },
};
</script>
