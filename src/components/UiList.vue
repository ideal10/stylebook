<template>
  <ul class="ui-list">
    <ui-list-line v-for="(item, index) in items" :key="item.id || index" :item="item" :clickable="clickable" @select="select" />
  </ul>
</template>

<script>
import UiListLine from './UiListLine.vue';

/** Tasks, notices or results in short lines. items: {label, date, image, meta, href, icon, badge, tone}. */
export default {
  name: 'UiList',
  components: { UiListLine },
  props: { items: { type: Array, default: () => [] }, clickable: { type: Boolean, default: false } },
  emits: ['select'],
  setup(props, { emit }) {
    const select = (item, event) => (props.clickable ? emit('select', item, event) : undefined);
    return { select };
  },
};
</script>
