<template>
  <div class="ui-dropdown">
    <span ref="anchor" class="ui-dropdown" @click="toggle" @keydown.down.prevent="openAndFocus" @keydown.esc="onTriggerEscape">
      <slot name="trigger" :open="isOpen">
        <ui-button :variant="variant" :size="size" :icon="icon" :icon-end="iconOnly ? '' : 'chevron-down'" :icon-only="iconOnly" :label="label" aria-haspopup="menu" :aria-expanded="isOpen ? 'true' : 'false'" />
      </slot>
    </span>
    <ui-portal>
      <transition name="ui-fade">
        <div v-if="isOpen" ref="panel" class="ui-popover ui-menu" role="menu" @keydown="onKeydown">
          <slot name="header" />
          <div v-for="(item, index) in items" :key="index" role="none">
            <hr v-if="item.divider" class="ui-menu__divider">
            <span v-else-if="item.heading" class="ui-menu__group">{{ item.heading }}</span>
            <component
              :is="item.href ? linkTag(item.target) : 'button'"
              v-else
              class="ui-menu__item"
              :class="[item.danger ? 'ui-menu__item--danger' : null, item.active ? 'ui-menu__item--active' : null]"
              :aria-current="item.active ? 'page' : null"
              role="menuitem"
              :type="item.href ? null : 'button'"
              :href="item.href || null"
              :target="item.target || null"
              :rel="item.target === '_blank' ? 'noopener' : null"
              :disabled="item.disabled ? true : null"
              @click="choose(item, $event)"
            >
              <ui-icon v-if="item.icon" :name="item.icon" />
              <span class="ui-menu__label">{{ item.label }}</span>
            </component>
          </div>
          <slot :close="close" />
        </div>
      </transition>
    </ui-portal>
  </div>
</template>

<script>
import { nextTick } from 'vue';
import { linkTag } from '../lib/locale.js';
import { focusable, focusedNear } from '../lib/overlay.js';
import { usePopover } from '../lib/usePopover.js';
import UiButton from './UiButton.vue';
import UiIcon from './UiIcon.vue';
import UiPortal from './UiPortal.vue';

/** A button that opens a menu. items: {label, icon, href, target, danger, disabled, active}, {divider: true} or {heading}. */
export default {
  name: 'UiDropdown',
  components: { UiButton, UiIcon, UiPortal },
  props: {
    label: { type: String, default: '' },
    icon: { type: String, default: '' },
    iconOnly: { type: Boolean, default: false },
    variant: { type: String, default: 'outline' },
    size: { type: String, default: 'md' },
    items: { type: Array, default: () => [] },
    align: { type: String, default: 'start', validator: (value) => ['start', 'end'].includes(value) },
  },
  emits: ['select'],
  setup(props, { emit }) {
    const popover = usePopover(() => ({ align: props.align }));

    function focusItem(step) {
      const items = focusable(popover.panel.value);
      if (items.length === 0) {
        return;
      }
      const index = items.indexOf(focusedNear(popover.panel.value));
      items[(index + step + items.length) % items.length].focus();
    }
    function openAndFocus() {
      popover.open();
      nextTick(() => {
        popover.place();
        const items = focusable(popover.panel.value);
        if (items.length > 0) {
          items[0].focus();
        }
      });
    }
    function closeAndReturn() {
      popover.close();
      const back = focusable(popover.anchor.value)[0];
      if (back) {
        back.focus();
      }
    }
    function onKeydown(event) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        focusItem(event.key === 'ArrowDown' ? 1 : -1);
      } else if (event.key === 'Escape') {
        event.stopPropagation();
        closeAndReturn();
      } else if (event.key === 'Tab') {
        popover.close();
      }
    }
    /** Opened with the mouse, the focus is still on the button. It closes the menu and not the window around it. */
    function onTriggerEscape(event) {
      if (popover.isOpen.value) {
        event.stopPropagation();
        popover.close();
      }
    }
    /* The focus goes back first: a window the choice opens returns it there when it closes. */
    function choose(item, event) {
      if (item.href) {
        popover.close();
      } else {
        closeAndReturn();
      }
      emit('select', item, event);
    }

    return { ...popover, linkTag, openAndFocus, onKeydown, onTriggerEscape, choose };
  },
};
</script>
