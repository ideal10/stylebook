<template>
  <nav class="ui-sidebar" :aria-label="label || t('menu')">
    <slot name="header" />
    <ui-sidebar-list :items="items" :active="active" @navigate="forward" />
    <slot name="footer" />
  </nav>
</template>

<script>
import { t } from '../lib/locale.js';
import UiSidebarList from './UiSidebarList.vue';

/**
 * The menu of a module, in as many levels as it has. items: {label, href,
 * icon, badge, badgeTitle, target, active, children}. The branch of the current page
 * (`active`, its href) opens by itself, and opening another closes it. Inside
 * a menu each entry carries its number (1, 2, 2.1…), which the style sheet
 * writes. {group: true, label} is a heading over the ones that follow. `navigate` gives the item and the
 * click, so a page can stop it and move without reloading.
 */
export default {
  name: 'UiSidebar',
  components: { UiSidebarList },
  props: { items: { type: Array, default: () => [] }, active: { type: String, default: '' }, label: { type: String, default: '' } },
  emits: ['navigate'],
  setup: (_props, { emit }) => ({ t, forward: (item, event) => emit('navigate', item, event) }),
};
</script>
