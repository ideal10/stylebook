<template>
  <div ref="bar" class="ui-toolbar" role="toolbar" :aria-label="label || null">
    <div class="ui-toolbar__actions">
      <ui-button v-for="action in list" :key="action.key" :variant="action.variant || 'outline'" :icon-end="action.icon" :title="titleOf(action)" :data-key="action.key" :aria-keyshortcuts="action.shortcut ? action.shortcut.replace('Ctrl', 'Control') : null" :href="action.href || ''" :target="action.target || ''" :loading="action.loading || false" :disabled="action.disabled || false" @click="$emit('action', action.key, $event)">{{ action.label }}<kbd v-if="action.shortcut" class="ui-kbd ui-btn__keys" aria-hidden="true">{{ action.shortcut }}</kbd></ui-button>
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
 * ("Alt+G") presses its button; the dense mode shows it on the button. Emits
 * `action` with the key.
 */
export default {
  name: 'UiToolbar',
  components: { UiButton },
  props: { actions: { type: Array, default: () => [] }, label: { type: String, default: '' } },
  emits: ['action'],
  setup(props, { slots }) {
    const bar = ref(null);
    const list = computed(() => props.actions.filter(Boolean).map((action) => {
      const own = typeof action === 'string' ? { key: action } : action;
      return { icon: icons[own.key] || '', label: t(`actions.${own.key}`) || own.key, variant: variants[own.key], ...own };
    }));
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
