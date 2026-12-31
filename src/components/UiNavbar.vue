<template>
  <header class="ui-navbar">
    <div class="ui-navbar__start">
      <button v-if="menuToggle" type="button" class="ui-btn ui-btn--primary ui-btn--icon ui-navbar__toggle" :title="t('toggleMenu')" :aria-label="t('toggleMenu')" @click="$emit('toggle-menu')">
        <!-- The one of Financiero. Font Awesome Free v7.3.1, https://fontawesome.com/license/free, copyright 2026 Fonticons, Inc. -->
        <svg class="ui-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" aria-hidden="true" focusable="false"><path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z" /></svg>
      </button>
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
        <div class="ui-navbar__who" :title="entity.title || entity.name + (entity.detail ? ' · ' + entity.detail : '')">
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
      <template v-else-if="login">
        <span class="ui-navbar__divider" aria-hidden="true"></span>
        <div class="ui-navbar__who">
          <div class="ui-navbar__text"><span class="ui-navbar__detail">{{ t('sessionClosed') }}</span></div>
          <ui-button :href="login.href" size="sm" :label="t('startSession')" />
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
    /** {name, detail, logo, title}; `title` is the whole name, when `name` is a short one. */
    entity: { type: Object, default: null },
    /** {name, detail, photo, note} */
    user: { type: Object, default: null },
    /** {href}, where to sign in: shown while there is no `user`. */
    login: { type: Object, default: null },
    /** The items of <ui-dropdown>. */
    userMenu: { type: Array, default: () => [] },
  },
  emits: ['toggle-menu', 'help', 'user-menu'],
  setup: () => ({ t, linkTag }),
};
</script>
