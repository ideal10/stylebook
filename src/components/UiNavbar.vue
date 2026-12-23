<template>
  <header class="ui-navbar">
    <div class="ui-navbar__start">
      <ui-button v-if="menuToggle" variant="primary" icon="menu" icon-only :label="t('toggleMenu')" @click="$emit('toggle-menu')" />
      <component :is="linkTag()" v-if="logo" class="ui-navbar__home" :href="homeHref" :title="t('home')"><img class="ui-navbar__logo" :src="logo" :alt="product"></component>
      <div class="ui-navbar__title">
        <span v-if="module && product" class="ui-navbar__product">{{ product }}</span>
        <span class="ui-navbar__heading"><strong class="ui-navbar__module">{{ module || product }}</strong><ui-breadcrumb v-if="trail.length" :items="trail" leading /></span>
      </div>
      <slot name="start" />
    </div>
    <div class="ui-navbar__end">
      <slot name="actions" />
      <ui-button v-if="help" variant="ghost" icon="help" icon-only :label="t('help')" @click="$emit('help')" />
      <template v-if="entity">
        <span class="ui-navbar__divider" aria-hidden="true"></span>
        <div class="ui-navbar__who" :title="entity.name + (entity.detail ? ' · ' + entity.detail : '')">
          <img v-if="entity.logo" class="ui-navbar__shield" :src="entity.logo" alt="">
          <div class="ui-navbar__text"><span class="ui-navbar__name">{{ entity.name }}</span><span class="ui-navbar__detail">{{ entity.detail }}</span></div>
        </div>
      </template>
      <template v-if="user">
        <span class="ui-navbar__divider" aria-hidden="true"></span>
        <div class="ui-navbar__who">
          <div class="ui-navbar__text ui-navbar__text--end"><span class="ui-navbar__name">{{ user.name }}</span><span class="ui-navbar__detail">{{ user.detail }}</span></div>
          <ui-dropdown :items="userMenu" align="end" @select="$emit('user-menu', $event)">
            <template #trigger="{ open }"><button type="button" class="ui-navbar__user" aria-haspopup="menu" :aria-expanded="open ? 'true' : 'false'" :aria-label="t('myAccount')" :title="t('myAccount')"><ui-avatar :name="user.name" :src="user.photo || ''" /></button></template>
            <template v-if="user.note" #header><div class="ui-menu__heading">{{ user.note }}</div></template>
          </ui-dropdown>
        </div>
      </template>
      <slot name="end" />
    </div>
  </header>
</template>

<script>
import { linkTag, t } from '../lib/locale.js';
import UiAvatar from './UiAvatar.vue';
import UiBreadcrumb from './UiBreadcrumb.vue';
import UiButton from './UiButton.vue';
import UiDropdown from './UiDropdown.vue';

/** The top bar of the office apps. Left, where the user is; right, for which entity and who. */
export default {
  name: 'UiNavbar',
  components: { UiAvatar, UiBreadcrumb, UiButton, UiDropdown },
  props: {
    product: { type: String, default: 'IDEAL 10' },
    logo: { type: String, default: '' },
    homeHref: { type: String, default: '/' },
    module: { type: String, default: '' },
    /** Group, section and option of the page: texts or {label, href}. */
    trail: { type: Array, default: () => [] },
    menuToggle: { type: Boolean, default: false },
    help: { type: Boolean, default: false },
    /** {name, detail, logo} */
    entity: { type: Object, default: null },
    /** {name, detail, photo, note} */
    user: { type: Object, default: null },
    /** The items of <ui-dropdown>. */
    userMenu: { type: Array, default: () => [] },
  },
  emits: ['toggle-menu', 'help', 'user-menu'],
  setup: () => ({ t, linkTag }),
};
</script>
