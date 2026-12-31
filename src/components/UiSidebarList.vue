<template>
  <ul class="ui-sidebar__list">
    <li v-for="(item, index) in items" :key="item.key || item.label + index" class="ui-sidebar__item">
      <span v-if="item.group" class="ui-sidebar__group">{{ item.label }}</span>
      <button v-else-if="hasChildren(item)" type="button" class="ui-sidebar__link" :class="isOpen(item, index) ? 'ui-sidebar__link--open' : null" :aria-expanded="isOpen(item, index) ? 'true' : 'false'" @click="toggle(item, index)">
        <ui-icon v-if="item.icon" :name="item.icon" /><span class="ui-sidebar__label">{{ item.label }}</span><span v-if="item.badge" class="ui-sidebar__badge" :title="item.badgeTitle || null">{{ item.badge }}</span><ui-icon class="ui-sidebar__caret" :class="isOpen(item, index) ? 'ui-sidebar__caret--open' : null" name="caret-down" />
      </button>
      <component :is="linkTag(item.target)" v-else class="ui-sidebar__link" :class="isActive(item) ? 'ui-sidebar__link--active' : null" :href="item.href || '#'" :target="item.target || null" :aria-current="isActive(item) ? 'page' : null" @click="$emit('navigate', item, $event)">
        <ui-icon v-if="item.icon" :name="item.icon" /><span class="ui-sidebar__label">{{ item.label }}</span><span v-if="item.badge" class="ui-sidebar__badge" :title="item.badgeTitle || null">{{ item.badge }}</span>
      </component>
      <ui-sidebar-list v-if="hasChildren(item) && isOpen(item, index)" :items="item.children" :active="active" @navigate="forward" />
    </li>
  </ul>
</template>

<script>
import { ref, watch } from 'vue';
import { linkTag } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';

/** One level of the sidebar; it draws the next one inside. */
export default {
  name: 'UiSidebarList',
  components: { UiIcon },
  props: { items: { type: Array, default: () => [] }, active: { type: String, default: '' } },
  emits: ['navigate'],
  setup(props, { emit }) {
    /** What the user opened or closed; until then, the branch of the current page is open. */
    const state = ref({});
    /* On another page, its branch opens again, also when opening another one had closed it. */
    watch(() => props.active, () => { state.value = {}; });
    const hasChildren = (item) => Boolean(item.children && item.children.length > 0);
    const isActive = (item) => Boolean(item.active || (props.active && item.href === props.active));
    const holdsActive = (item) => isActive(item) || (hasChildren(item) && item.children.some(holdsActive));
    const keyOf = (item, index) => item.key || `${index}:${item.label}`;
    const isOpen = (item, index) => (keyOf(item, index) in state.value ? state.value[keyOf(item, index)] : holdsActive(item));
    return {
      linkTag, hasChildren, isActive, isOpen,
      forward: (item, event) => emit('navigate', item, event),
      /** Opening one closes the ones beside it. */
      toggle(item, index) {
        const opens = !isOpen(item, index);
        const beside = opens ? props.items.map((other, at) => [keyOf(other, at), false]) : [];
        state.value = { ...state.value, ...Object.fromEntries(beside), [keyOf(item, index)]: opens };
      },
    };
  },
};
</script>
