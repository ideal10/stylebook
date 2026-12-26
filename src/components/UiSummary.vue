<template>
  <dl class="ui-summary">
    <div v-for="(item, index) in items" :key="index" class="ui-summary__item" :class="item.strong ? 'ui-summary__item--strong' : null">
      <dt class="ui-summary__label">{{ item.label }}</dt>
      <dd class="ui-summary__value">{{ writeValue(item) }}</dd>
    </div>
  </dl>
</template>

<script>
import { writeValue } from '../lib/format.js';

/** The totals of what is on the page, in one strip. items: {label, value, format, decimals, strong}. */
export default {
  name: 'UiSummary',
  props: { items: { type: Array, default: () => [] } },
  setup: () => ({ writeValue }),
};
</script>
