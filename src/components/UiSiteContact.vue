<template>
  <section class="ui-site ui-site-contact">
    <div ref="part" class="ui-site__inner" :class="revealClass">
      <div class="ui-site-contact__box ui-site__split">
        <div>
          <h2 class="ui-site__heading">{{ title }}</h2>
          <p v-if="text" class="ui-site__text">{{ text }}</p>
          <div v-if="$slots.actions" class="ui-site__actions"><slot name="actions" /></div>
        </div>
        <ul v-if="items.length" class="ui-site-contact__list">
          <li v-for="(item, index) in items" :key="index">
            <component :is="item.href ? 'a' : 'span'" class="ui-site-contact__way" :href="item.href || null" :target="item.target || null" :rel="item.target === '_blank' ? 'noopener nofollow' : null">
              <span class="ui-site-card__icon"><slot name="icon" :item="item"><ui-icon :name="item.icon || 'phone'" /></slot></span>
              <span class="ui-site-contact__words"><span class="ui-site-contact__label">{{ item.label }}</span><span class="ui-site-contact__value">{{ item.value }}</span></span>
              <ui-icon v-if="item.href" name="arrow-right" class="ui-site-contact__arrow" />
            </component>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
import { useReveal } from '../lib/reveal.js';
import UiIcon from './UiIcon.vue';

/** How to reach the entity, near the end of a public page. items: {label, value, icon, href, target}. */
export default {
  name: 'UiSiteContact',
  components: { UiIcon },
  props: {
    title: { type: String, required: true },
    text: { type: String, default: '' },
    items: { type: Array, default: () => [] },
    still: { type: Boolean, default: false },
  },
  setup: (props) => useReveal(() => props.still),
};
</script>
