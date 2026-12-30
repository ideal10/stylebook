<template>
  <li class="ui-list__item">
    <component
      :is="tag"
      class="ui-list__link"
      :type="tag === 'button' ? 'button' : null"
      :href="item.href || null"
      :target="item.target || null"
      :tabindex="skipped && tag !== 'div' ? -1 : null"
      @click="$emit('select', item, $event)"
    ><img v-if="item.image" class="ui-list__image" :src="item.image" alt="" loading="lazy"><ui-icon v-if="item.icon" :name="item.icon" /><span v-if="item.date" class="ui-list__date">{{ formatDate(item.date) }}</span><span class="ui-list__text" :title="item.label">{{ item.label }}</span><ui-badge v-if="item.badge" :tone="item.tone || 'neutral'" :label="item.badge" /><span v-if="item.meta" class="ui-list__meta">{{ item.meta }}</span></component>
  </li>
</template>

<script>
import { computed } from 'vue';
import { formatDate } from '../lib/format.js';
import { linkTag } from '../lib/locale.js';
import UiBadge from './UiBadge.vue';
import UiIcon from './UiIcon.vue';

/** One line of UiList and UiRotatingList. `skipped` leaves it out of the way of the Tab key. For the library only. */
export default {
  name: 'UiListLine',
  components: { UiBadge, UiIcon },
  props: { item: { type: Object, required: true }, clickable: { type: Boolean, default: false }, skipped: { type: Boolean, default: false } },
  emits: ['select'],
  setup: (props) => ({ formatDate, tag: computed(() => (props.item.href ? linkTag(props.item.target) : props.clickable ? 'button' : 'div')) }),
};
</script>
