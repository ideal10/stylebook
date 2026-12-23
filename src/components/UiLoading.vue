<template>
  <div v-if="active" class="ui-loading" :class="inline ? 'ui-loading--inline' : null" role="status" :aria-label="t('loading')">
    <p class="ui-loading__text" :data-text="text || t('brand')" aria-hidden="true">{{ text || t('brand') }}</p>
  </div>
</template>

<script>
import { t } from '../lib/locale.js';

/** The "IDEAL 10" that fills in while a request is under way: over the page, or `inline` over its box (which needs position: relative). */
export default {
  name: 'UiLoading',
  props: { active: { type: Boolean, default: true }, inline: { type: Boolean, default: false }, text: { type: String, default: '' } },
  setup: () => ({ t }),
};
</script>
