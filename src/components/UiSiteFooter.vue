<template>
  <footer class="ui-site ui-site-footer">
    <div class="ui-site__inner ui-site-footer__top">
      <div>
        <component :is="linkTag()" class="ui-site-footer__brand" :href="homeHref"><img v-if="logo" class="ui-site-footer__logo" :src="logo" :alt="name"><template v-else>{{ name }}</template></component>
        <p v-if="text" class="ui-site-footer__text">{{ text }}</p>
      </div>
      <div v-for="(column, index) in columns" :key="index">
        <h2 class="ui-site-footer__title"><ui-icon v-if="column.icon" :name="column.icon" size="sm" />{{ column.title }}</h2>
        <ul class="ui-site-footer__list"><li v-for="(item, position) in column.items" :key="position"><component :is="item.href ? linkOf(item) : 'span'" :class="item.href ? 'ui-site-footer__link' : null" :href="item.href || null" :target="item.target || null" :rel="item.target === '_blank' ? 'noopener' : null">{{ item.label }}</component></li></ul>
      </div>
    </div>
    <div v-if="legal || links.length" class="ui-site-footer__bottom">
      <div class="ui-site__inner ui-site-footer__legal">
        <span>{{ legal }}</span>
        <nav v-if="links.length" class="ui-site-footer__links" :aria-label="legal || name"><component :is="linkOf(link)" v-for="(link, index) in links" :key="index" class="ui-site-footer__link" :href="link.href" :target="link.target || null">{{ link.label }}</component></nav>
      </div>
    </div>
  </footer>
</template>

<script>
import { linkTag } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';

/** The end of a public site: who one is, how to be reached and the legal line. <ui-footer> is the short one of the portals. columns: {title, icon, items: {label, href, target}}. */
export default {
  name: 'UiSiteFooter',
  components: { UiIcon },
  props: {
    name: { type: String, required: true },
    /** For a dark background. */
    logo: { type: String, default: '' },
    homeHref: { type: String, default: '/' },
    text: { type: String, default: '' },
    columns: { type: Array, default: () => [] },
    legal: { type: String, default: '' },
    links: { type: Array, default: () => [] },
  },
  /* tel:, mailto: and other sites are not pages of the app. */
  setup: () => ({ linkTag, linkOf: ({ href, target }) => (/^[a-z][a-z\d+.-]*:|^\/\//i.test(href) ? 'a' : linkTag(target)) }),
};
</script>
