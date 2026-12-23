<template>
  <dl class="ui-details">
    <div v-for="(item, index) in items" :key="index" class="ui-details__item" :class="item.wide ? 'ui-details__item--wide' : null">
      <dt class="ui-details__term">{{ item.label }}</dt>
      <dd class="ui-details__value"><slot :name="item.key ? slotName(slots, '', item.key) : 'item-' + index" :item="item">{{ item.value === null || item.value === undefined || item.value === '' ? '—' : item.value }}</slot></dd>
    </div>
    <slot />
  </dl>
</template>

<script>
import { slotName } from '../lib/slots.js';

/** Data to read, not to write. items: {label, value, wide, key}; a slot named after `key` draws that value. */
export default {
  name: 'UiDetails',
  props: { items: { type: Array, default: () => [] } },
  setup: (_props, { slots }) => ({ slots, slotName }),
};
</script>
