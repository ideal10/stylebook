<template>
  <ul class="ui-list">
    <li v-for="(item, index) in items" :key="item.id || index" class="ui-list__item">
      <component :is="item.href ? linkTag(item.target) : 'div'" class="ui-list__link" :href="item.href || null" :target="item.target || null"><ui-icon v-if="item.icon" :name="item.icon" /><span class="ui-list__text" :title="item.label">{{ item.label }}</span><ui-badge v-if="item.badge" :tone="item.tone || 'neutral'" :label="item.badge" /><span v-if="item.meta" class="ui-list__meta">{{ item.meta }}</span></component>
    </li>
  </ul>
</template>

<script>
import { linkTag } from '../lib/locale.js';
import UiBadge from './UiBadge.vue';
import UiIcon from './UiIcon.vue';

/** Tasks, notices or results in short lines. items: {label, meta, href, icon, badge, tone}. */
export default { name: 'UiList', components: { UiBadge, UiIcon }, props: { items: { type: Array, default: () => [] } }, setup: () => ({ linkTag }) };
</script>
