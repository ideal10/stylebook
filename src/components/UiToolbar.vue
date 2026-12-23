<template>
  <div class="ui-toolbar" role="toolbar" :aria-label="label || null">
    <div class="ui-toolbar__actions">
      <ui-button v-for="action in list" :key="action.key" :variant="action.variant || 'outline'" :icon-end="action.icon" :label="action.label" :title="action.title || ''" :href="action.href || ''" :target="action.target || ''" :loading="action.loading || false" :disabled="action.disabled || false" @click="$emit('action', action.key, $event)" />
      <slot />
    </div>
    <div v-if="slots.end" class="ui-toolbar__end"><slot name="end" /></div>
  </div>
</template>

<script>
import { computed } from 'vue';
import { t } from '../lib/locale.js';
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
 * disabled}, which adds to them or makes a new one. Emits `action` with the key.
 */
export default {
  name: 'UiToolbar',
  components: { UiButton },
  props: { actions: { type: Array, default: () => [] }, label: { type: String, default: '' } },
  emits: ['action'],
  setup(props, { slots }) {
    return {
      slots,
      list: computed(() => props.actions.filter(Boolean).map((action) => {
        const own = typeof action === 'string' ? { key: action } : action;
        return { icon: icons[own.key] || '', label: t(`actions.${own.key}`) || own.key, variant: variants[own.key], ...own };
      })),
    };
  },
};
</script>
