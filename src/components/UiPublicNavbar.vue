<template>
  <header class="ui-public-nav">
    <div class="ui-public-nav__inner">
      <component :is="linkTag()" class="ui-public-nav__brand" :href="homeHref">
        <img v-if="logo" class="ui-public-nav__logo" :src="logo" alt="">
        <span v-else class="ui-public-nav__mark"><ui-icon name="building" /></span>
        <span class="ui-public-nav__title"><span class="ui-public-nav__name">{{ name }}</span><span v-if="detail" class="ui-public-nav__detail">{{ detail }}</span></span>
      </component>
      <ui-button class="ui-public-nav__toggle" :icon="isOpen ? 'close' : 'menu'" icon-only :label="t('menu')" :aria-expanded="isOpen ? 'true' : 'false'" :aria-controls="uid" @click="isOpen = !isOpen" />
      <nav :id="uid" class="ui-public-nav__menu" :class="isOpen ? 'ui-public-nav__menu--open' : null" :aria-label="t('menu')">
        <template v-for="(link, index) in links" :key="index">
          <ui-dropdown v-if="link.children" :items="link.children">
            <template #trigger="{ open }"><button type="button" class="ui-public-nav__link" :class="link.active ? 'ui-public-nav__link--active' : null" aria-haspopup="menu" :aria-expanded="open ? 'true' : 'false'"><ui-icon v-if="link.icon" :name="link.icon" />{{ link.label }}<ui-icon name="chevron-down" size="sm" /></button></template>
          </ui-dropdown>
          <component :is="linkTag(link.target)" v-else class="ui-public-nav__link" :class="link.active ? 'ui-public-nav__link--active' : null" :href="link.href" :target="link.target || null" :aria-current="link.active ? 'page' : null" @click="isOpen = false"><ui-icon v-if="link.icon" :name="link.icon" />{{ link.label }}</component>
        </template>
        <slot />
      </nav>
    </div>
  </header>
</template>

<script>
import { ref } from 'vue';
import { nextId } from '../lib/instance.js';
import { linkTag, t } from '../lib/locale.js';
import UiButton from './UiButton.vue';
import UiDropdown from './UiDropdown.vue';
import UiIcon from './UiIcon.vue';

/** The bar of the pages citizens see. links: {label, href, icon, active, children}; the slot takes the sign-in buttons. On a phone it folds into a button. */
export default {
  name: 'UiPublicNavbar',
  components: { UiButton, UiDropdown, UiIcon },
  props: {
    name: { type: String, required: true },
    detail: { type: String, default: '' },
    logo: { type: String, default: '' },
    homeHref: { type: String, default: '/' },
    links: { type: Array, default: () => [] },
  },
  setup: () => ({ t, linkTag, isOpen: ref(false), uid: nextId('ui-public-nav') }),
};
</script>
