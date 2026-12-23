<template>
  <span class="ui-status" :class="['ui-tone-' + tone, pulse ? 'ui-status--pulse' : null]">
    <span class="ui-status__dot"></span><slot>{{ label }}</slot>
  </span>
</template>

<script>
import { toneProp } from '../lib/tones.js';

/** The state of a document: a dot and its name. `pulse` for what is still going on. */
export default {
  name: 'UiStatus',
  props: { tone: toneProp, label: { type: String, default: '' }, pulse: { type: Boolean, default: false } },
};
</script>
