<template>
  <ol class="ui-breadcrumb" :class="leading ? null : 'ui-breadcrumb--start'">
    <li v-for="(item, index) in list" :key="index" class="ui-breadcrumb__item">
      <component :is="linkTag(item.target)" v-if="item.href && index < list.length - 1" class="ui-breadcrumb__link" :href="item.href">{{ item.label }}</component>
      <span v-else :class="index === list.length - 1 ? 'ui-breadcrumb__current' : 'ui-breadcrumb__link'" :aria-current="index === list.length - 1 ? 'page' : null">{{ item.label }}</span>
    </li>
  </ol>
</template>

<script>
import { computed } from 'vue';
import { linkTag } from '../lib/locale.js';

/** Where the page is. items: texts or {label, href}. `leading` puts the separator before the first too, after a title. */
export default {
  name: 'UiBreadcrumb',
  props: { items: { type: Array, default: () => [] }, leading: { type: Boolean, default: false } },
  setup: (props) => ({ linkTag, list: computed(() => props.items.map((item) => (typeof item === 'string' ? { label: item } : item))) }),
};
</script>
