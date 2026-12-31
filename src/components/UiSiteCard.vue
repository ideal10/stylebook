<template>
  <component :is="href ? linkTag(target) : 'div'" class="ui-site-card" :class="href ? 'ui-site-card--link' : null" :href="href || null" :target="target || null" :rel="target === '_blank' ? 'noopener' : null">
    <span v-if="icon || $slots.icon" class="ui-site-card__icon"><slot name="icon"><ui-icon :name="icon" /></slot></span>
    <h3 class="ui-site-card__title">{{ title }}</h3>
    <p v-if="text" class="ui-site-card__text">{{ text }}</p>
    <slot />
  </component>
</template>

<script>
import { linkTag } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';

/** A service, a module or a value of the entity. With `href` the whole card is the link. */
export default {
  name: 'UiSiteCard',
  components: { UiIcon },
  props: {
    icon: { type: String, default: '' },
    title: { type: String, required: true },
    text: { type: String, default: '' },
    href: { type: String, default: '' },
    target: { type: String, default: '' },
  },
  setup: () => ({ linkTag }),
};
</script>
