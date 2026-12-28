<template>
  <dl class="ui-details">
    <div v-for="(item, index) in items" :key="index" class="ui-details__item" :class="[item.wide ? 'ui-details__item--wide' : null, item.accent ? 'ui-details__item--accent' : null]">
      <dt class="ui-details__term">{{ item.label }}</dt>
      <dd class="ui-details__value" :class="item.tone ? 'ui-details__value--toned ui-tone-' + item.tone : null"><slot :name="item.key ? slotName(slots, '', item.key) : 'item-' + index" :item="item">{{ writeValue(item) === '' ? '—' : writeValue(item) }}</slot></dd>
    </div>
    <slot />
  </dl>
</template>

<script>
import { writeValue } from '../lib/format.js';
import { slotName } from '../lib/slots.js';

/** Data to read, not to write. items: {label, value, format, decimals, wide, accent, tone, key}; a slot named after `key` draws that value. */
export default {
  name: 'UiDetails',
  props: { items: { type: Array, default: () => [] } },
  setup: (_props, { slots }) => ({ slots, slotName, writeValue }),
};
</script>
