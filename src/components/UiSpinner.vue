<template>
  <span class="ui-spinner" :class="size === 'lg' ? 'ui-spinner--lg' : null" role="status" :aria-label="label || t('loading')"></span>
</template>

<script>
import { t } from '../lib/locale.js';

export default {
  name: 'UiSpinner',
  props: { size: { type: String, default: '' }, label: { type: String, default: '' } },
  setup: () => ({ t }),
};
</script>
