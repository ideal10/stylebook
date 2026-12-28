<template>
  <span class="ui-status" :class="['ui-tone-' + tone, pulse ? 'ui-status--pulse' : null]"><slot>{{ label }}</slot></span>
</template>

<script>
import { toneProp } from '../lib/tones.js';

/**
 * The state of a document: its name, centered on its color. In a cell of a
 * table it is a box that fills the cell, with the same gap on every side. `pulse` is for what is still going on.
 */
export default {
  name: 'UiStatus',
  props: { tone: toneProp, label: { type: String, default: '' }, pulse: { type: Boolean, default: false } },
};
</script>
