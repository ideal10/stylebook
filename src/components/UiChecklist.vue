<template>
  <ul class="ui-checklist">
    <li v-for="(item, index) in items" :key="index" class="ui-checklist__item" :class="item.done ? 'ui-checklist__item--done' : null">
      <span class="ui-checklist__mark"><ui-icon v-if="item.done" name="check" size="sm" /></span>
      <span class="ui-checklist__text"><span class="ui-sr-only">{{ t(item.done ? 'done' : 'notDone') }}: </span>{{ item.label }}<span v-if="item.detail" class="ui-secondary">{{ item.detail }}</span></span>
    </li>
  </ul>
</template>

<script>
import { t } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';

/** What something needs and what of it is there already, to read. items: {label, detail, done}. */
export default {
  name: 'UiChecklist',
  components: { UiIcon },
  props: { items: { type: Array, required: true } },
  setup: () => ({ t }),
};
</script>
