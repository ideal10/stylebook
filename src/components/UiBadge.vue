<template>
  <span class="ui-badge" :class="['ui-tone-' + tone, solid ? 'ui-badge--solid' : null, pill ? 'ui-badge--pill' : null]">
    <span v-if="dot" class="ui-badge__dot" aria-hidden="true"></span><ui-icon v-if="icon" :name="icon" size="sm" /><slot>{{ label }}</slot>
    <button v-if="removable" type="button" class="ui-badge__remove" :aria-label="t('remove') + ' ' + label" @click="$emit('remove')"><ui-icon name="close" size="sm" /></button>
  </span>
</template>

<script>
import { t } from '../lib/locale.js';
import { toneProp } from '../lib/tones.js';
import UiIcon from './UiIcon.vue';

export default {
  name: 'UiBadge',
  components: { UiIcon },
  props: {
    tone: toneProp,
    label: { type: [String, Number], default: '' },
    icon: { type: String, default: '' },
    dot: { type: Boolean, default: false },
    solid: { type: Boolean, default: false },
    pill: { type: Boolean, default: false },
    removable: { type: Boolean, default: false },
  },
  emits: ['remove'],
  setup: () => ({ t }),
};
</script>
