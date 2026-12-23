<template>
  <div class="ui-empty">
    <ui-icon v-if="icon !== 'none'" class="ui-empty__icon" :name="icon" />
    <strong class="ui-empty__title">{{ title || t('noResults') }}</strong>
    <p v-if="text || slots.default" class="ui-empty__text"><slot>{{ text }}</slot></p>
    <div v-if="slots.actions" class="ui-empty__actions"><slot name="actions" /></div>
  </div>
</template>

<script>
import { t } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';

/** Nothing here yet, and what to do about it. */
export default {
  name: 'UiEmpty',
  components: { UiIcon },
  props: { title: { type: String, default: '' }, text: { type: String, default: '' }, icon: { type: String, default: 'inbox' } },
  setup: (_props, { slots }) => ({ t, slots }),
};
</script>
