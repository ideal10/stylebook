<template>
  <span ref="anchor" class="ui-tooltip" @mouseenter="show" @mouseleave="close" @focusin="show" @focusout="close" @keydown.esc="close">
    <slot />
    <ui-portal>
      <span v-if="isOpen && text" ref="panel" class="ui-tooltip__bubble" role="tooltip">{{ text }}</span>
    </ui-portal>
  </span>
</template>

<script>
import { usePopover } from '../lib/usePopover.js';
import UiPortal from './UiPortal.vue';

/** A few words on hover or focus. What people need to read goes on the page, not here. */
export default {
  name: 'UiTooltip',
  components: { UiPortal },
  props: { text: { type: String, default: '' }, side: { type: String, default: 'top', validator: (value) => ['top', 'bottom'].includes(value) } },
  setup(props) {
    const popover = usePopover(() => ({ align: 'center', side: props.side, gap: 6 }));
    return { ...popover, show: popover.open };
  },
};
</script>
