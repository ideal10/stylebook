<template>
  <component :is="href ? linkTag() : 'button'" class="ui-record" :type="href ? null : 'button'" :href="href || null" @click="$emit('open', $event)">
    <span class="ui-record__top">
      <span class="ui-record__head">
        <span v-if="code" class="ui-record__code"><ui-icon v-if="icon" :name="icon" />{{ code }}</span>
        <strong class="ui-record__title">{{ title }}</strong>
      </span>
      <ui-badge v-if="status" pill dot :tone="status.tone || 'neutral'" :label="status.label" />
    </span>
    <span v-for="(line, index) in lines" :key="index" class="ui-record__line"><ui-icon v-if="line.icon" :name="line.icon" />{{ line.text }}</span>
    <span v-if="foot" class="ui-record__foot"><ui-icon v-if="foot.icon" :name="foot.icon" />{{ foot.text }}</span>
  </component>
</template>

<script>
import { linkTag } from '../lib/locale.js';
import UiBadge from './UiBadge.vue';
import UiIcon from './UiIcon.vue';

/** One result of a search, when a row falls short: a property, a taxpayer. Put them in <div class="ui-records">. */
export default {
  name: 'UiRecordCard',
  components: { UiBadge, UiIcon },
  props: {
    title: { type: String, required: true },
    code: { type: String, default: '' },
    icon: { type: String, default: '' },
    /** [{icon, text}] */
    lines: { type: Array, default: () => [] },
    /** {icon, text} */
    foot: { type: Object, default: null },
    /** {label, tone} */
    status: { type: Object, default: null },
    href: { type: String, default: '' },
  },
  emits: ['open'],
  setup: () => ({ linkTag }),
};
</script>
