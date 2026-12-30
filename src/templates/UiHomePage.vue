<template>
  <div class="ui-page__body">
    <slot name="top" />
    <div class="ui-modules"><ui-module-card v-for="module in modules" :key="module.name" v-bind="module" /></div>
    <div v-if="panels.length || slots.default" class="ui-home-panels">
      <ui-panel v-for="panel in panels" :key="panel.title" :title="panel.title" :icon="panel.icon || ''" :count="panel.items.length">
        <ui-rotating-list v-if="panel.items.length && panel.rotate" bare :aria-label="panel.title" :items="panel.limit ? panel.items.slice(0, panel.limit) : panel.items" />
        <ui-list v-else-if="panel.items.length" :items="panel.items.slice(0, panel.limit || 5)" />
        <p v-else class="ui-field__hint">{{ panel.empty }}</p>
        <template v-if="panel.href" #footer><component :is="linkTag()" class="ui-link" :href="panel.href">{{ panel.more }}</component></template>
      </ui-panel>
      <slot />
    </div>
  </div>
</template>

<script>
import { linkTag } from '../lib/locale.js';
import UiList from '../components/UiList.vue';
import UiModuleCard from '../components/UiModuleCard.vue';
import UiPanel from '../components/UiPanel.vue';
import UiRotatingList from '../components/UiRotatingList.vue';

/** The home page: the modules and, under them, tasks, agenda and notices. panels: {title, icon, items, empty, href, more, limit, rotate}. */
export default {
  name: 'UiHomePage',
  components: { UiList, UiModuleCard, UiPanel, UiRotatingList },
  props: { modules: { type: Array, default: () => [] }, panels: { type: Array, default: () => [] } },
  setup: (_props, { slots }) => ({ slots, linkTag }),
};
</script>
