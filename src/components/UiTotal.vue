<template>
  <div class="ui-total">
    <div class="ui-total__main">
      <span class="ui-total__label">{{ label }}</span>
      <strong class="ui-total__value">{{ writeValue({ value, format, decimals }) }}</strong>
      <span v-if="note" class="ui-total__note">{{ note }}</span>
    </div>
    <dl v-if="items.length" class="ui-total__parts">
      <div v-for="(item, index) in items" :key="index" class="ui-total__part">
        <dt class="ui-total__name"><a v-if="item.href" class="ui-link" :href="item.href" target="_blank" rel="noopener">{{ item.label }}</a><template v-else>{{ item.label }}</template><span v-if="item.detail" class="ui-secondary">{{ item.detail }}</span></dt>
        <dd class="ui-total__amount">{{ writeValue({ format, decimals, ...item }) }}</dd>
      </div>
    </dl>
  </div>
</template>

<script>
import { writeValue } from '../lib/format.js';

/**
 * What a document is worth, in large, and beside it where it comes from.
 * One for each document, where it is read whole; <ui-summary> is for several
 * totals in a line. items: {label, detail, value, format, decimals, href}; href opens in another tab.
 */
export default {
  name: 'UiTotal',
  props: {
    label: { type: String, required: true },
    value: { type: [String, Number], default: 0 },
    format: { type: String, default: 'money', validator: (value) => ['money', 'number'].includes(value) },
    decimals: { type: Number, default: undefined },
    note: { type: String, default: '' },
    items: { type: Array, default: () => [] },
  },
  setup: () => ({ writeValue }),
};
</script>
