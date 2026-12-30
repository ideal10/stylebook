<template>
  <div ref="bar" class="ui-toolbar" role="toolbar" :aria-label="label || null">
    <div class="ui-toolbar__actions">
      <template v-for="action in list" :key="action.key">
        <ui-dropdown v-if="action.items" :label="action.label" :variant="action.variant || 'outline'" :items="action.items" @select="(item, event) => $emit('action', item.key, event)" />
        <ui-button v-else :variant="action.variant || 'outline'" :icon-end="action.icon" :title="titleOf(action)" :data-key="action.key" :aria-keyshortcuts="action.shortcut ? action.shortcut.replace('Ctrl', 'Control') : null" :href="action.href || ''" :target="action.target || ''" :loading="action.loading || false" :disabled="action.disabled || false" @click="$emit('action', action.key, $event)">{{ action.label }}</ui-button>
      </template>
      <slot />
    </div>
    <div v-if="slots.end" class="ui-toolbar__end"><slot name="end" /></div>
  </div>
</template>

<script>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { t } from '../lib/locale.js';
import { hasOverlay } from '../lib/overlay.js';
import { isShortcut } from '../lib/shortcut.js';
import UiButton from './UiButton.vue';
import UiDropdown from './UiDropdown.vue';

const icons = {
  new: 'add', save: 'save', search: 'search', upload: 'upload', edit: 'edit', void: 'ban', delete: 'trash', toggle: 'power', mirror: 'mirror',
  window: 'window', duplicate: 'copy', print: 'print', pdf: 'pdf', excel: 'excel', csv: 'csv', refresh: 'refresh', back: 'undo',
};
const variants = { pdf: 'danger-outline', delete: 'danger-outline', void: 'danger-outline' };

/**
 * The actions of a screen, in the order given. Each is a known name ('new',
 * 'save', 'search', 'edit', 'void', 'delete', 'pdf', 'excel', 'back'…), which
 * brings its text and icon, or {key, label, icon, variant, href, loading,
 * disabled, shortcut}, which adds to them or makes a new one. A shortcut
 * ("Alt+G") presses its button and is told in its tooltip. With `items`, more
 * actions, it is a menu: {key: 'export', items: ['pdf', 'excel']}. Emits
 * `action` with the key, the one of the item in a menu.
 */
export default {
  name: 'UiToolbar',
  components: { UiButton, UiDropdown },
  props: { actions: { type: Array, default: () => [] }, label: { type: String, default: '' } },
  emits: ['action'],
  setup(props, { slots }) {
    const bar = ref(null);
    const complete = (actions) => actions.filter(Boolean).map((action) => {
      const own = typeof action === 'string' ? { key: action } : action;
      return { icon: icons[own.key] || '', label: t(`actions.${own.key}`) || own.key, variant: variants[own.key], ...own, ...(own.items ? { items: complete(own.items) } : {}) };
    });
    const list = computed(() => complete(props.actions));
    function onKeydown(event) {
      const action = event.defaultPrevented || event.repeat ? null : list.value.find((item) => item.shortcut && isShortcut(event, item.shortcut));
      /* What is behind an open window does not answer. */
      if (!action || !bar.value || (hasOverlay() && !bar.value.closest('[aria-modal="true"]'))) {
        return;
      }
      event.preventDefault();
      [...bar.value.querySelectorAll('[data-key]')].find((button) => button.dataset.key === action.key)?.click();
    }
    onMounted(() => document.addEventListener('keydown', onKeydown));
    onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));
    return { slots, bar, list, titleOf: (action) => [action.title || action.label, action.shortcut ? `(${action.shortcut})` : ''].filter(Boolean).join(' ') };
  },
};
</script>
