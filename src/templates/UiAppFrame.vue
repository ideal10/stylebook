<template>
  <ui-app-layout :model-value="isFolded" :detached="detached" @update:model-value="fold">
    <template #navbar="{ toggle }">
      <ui-navbar :menu-toggle="Boolean(frame.menu)" :help="Boolean(readHelp && frame.user)" :logo="frame.logo" :home-href="frame.home" :module="frame.module.name" :trail="frame.trail" :entity="frame.entity" :user="frame.user" :login="frame.login" :user-menu="userMenu" @toggle-menu="toggle" @help="openHelp" @user-menu="onUserMenu">
        <template v-if="notice" #actions>
          <div class="ui-navbar__notice" :class="{ 'ui-navbar__notice--closable': notice.dismissible }" :title="notice.title || notice.message">
            <ui-alert :key="noticeKey" :tone="notice.tone" icon="none" :dismissible="Boolean(notice.dismissible)" @close="closeNotice">
              <button type="button" class="ui-navbar__notice-open" aria-haspopup="dialog" @click="isNoticeOpen = true"><ui-icon :name="toneIcons[notice.tone] || 'info'" /><span class="ui-navbar__notice-text">{{ notice.message }}</span></button>
            </ui-alert>
          </div>
        </template>
      </ui-navbar>
      <ui-modal :model-value="isNoticeOpen && Boolean(notice)" size="sm" :title="t('notice')" @update:model-value="isNoticeOpen = $event">
        <strong>{{ notice?.message }}</strong>
        <p v-if="notice?.details || notice?.title" class="ui-navbar__notice-details">{{ notice.details || notice.title }}</p>
      </ui-modal>
      <ui-appearance v-model="isAppearanceOpen" />
      <ui-drawer v-model="isHelpOpen" size="sm" :title="help?.title || t('help')">
        <p v-if="helpNote" role="status">{{ helpNote }}</p>
        <ui-list :items="articles" />
        <template #footer><ui-button :href="help?.url || frame.links.help" target="_blank" icon-end="external" :label="t('helpCenter')" /></template>
      </ui-drawer>
    </template>
    <template v-if="frame.menu" #sidebar><ui-sidebar ref="sidebar" :items="items" /></template>
    <template #toolbar><slot name="toolbar" /></template>
    <slot />
  </ui-app-layout>
</template>

<script>
import { computed, ref, watch } from 'vue';
import { t } from '../lib/locale.js';
import { toneIcons } from '../lib/tones.js';
import { useNarrowFold } from '../lib/useNarrowFold.js';
import UiAlert from '../components/UiAlert.vue';
import UiAppearance from '../components/UiAppearance.vue';
import UiButton from '../components/UiButton.vue';
import UiDrawer from '../components/UiDrawer.vue';
import UiIcon from '../components/UiIcon.vue';
import UiList from '../components/UiList.vue';
import UiModal from '../components/UiModal.vue';
import UiNavbar from '../components/UiNavbar.vue';
import UiSidebar from '../components/UiSidebar.vue';
import UiAppLayout from './UiAppLayout.vue';

const NO_BADGE = { badge: '', badgeTitle: '' };
/** As the server cuts them: over it, 99+. */
const MAX_BADGE = 99;

const optionsIn = (items) => items.flatMap((item) => (item.children ? optionsIn(item.children) : [item]));

/** The badge of a menu, from the ones of the options in it. */
function sum(items) {
  const counted = optionsIn(items).filter(({ badge }) => parseInt(badge, 10) > 0);
  if (counted.length < 2) {
    return counted.length ? { badge: counted[0].badge, badgeTitle: counted[0].badgeTitle } : NO_BADGE;
  }
  const total = counted.reduce((before, { badge }) => before + parseInt(badge, 10), 0);
  return { badge: total > MAX_BADGE ? `${MAX_BADGE}+` : String(total), badgeTitle: '' };
}

/** The items with the badges that changed. A menu that has a `badge`, even an empty one, follows its options. */
function withBadges(items, badges) {
  return items.map((item) => {
    if (!item.children) {
      return item.href in badges ? { ...item, ...badges[item.href] } : item;
    }
    const children = withBadges(item.children, badges);
    return children.every((child, index) => child === item.children[index]) ? item : { ...item, children, ...('badge' in item ? sum(children) : {}) };
  });
}

/**
 * The bar and the menu of an app from the data its server gives (`UiFrame` in
 * types.d.ts), with the menu of the user, the help and the appearance. The
 * same one is around a screen of the library and, through
 * dist/stylebook.frame.js, on a page of another style (`detached`).
 *
 * A `ref` to it has `menu`, the element that scrolls (null without a menu), and
 * `setBadge(href, value, title)`, for a count that changes with the page open.
 */
export default {
  name: 'UiAppFrame',
  components: { UiAlert, UiAppearance, UiAppLayout, UiButton, UiDrawer, UiIcon, UiList, UiModal, UiNavbar, UiSidebar },
  props: {
    frame: { type: Object, required: true },
    /** How the menu starts; from there on the frame keeps it and `fold` tells. */
    folded: { type: Boolean, default: false },
    /** Gives a promise of {status, title, url, articles: [{title, url}], message}. Without it there is no help. */
    readHelp: { type: Function, default: null },
    detached: { type: Boolean, default: false },
  },
  emits: ['fold', 'close-notice'],
  setup(props, { emit }) {
    const isFolded = ref(props.folded);
    watch(() => props.folded, (value) => { isFolded.value = value; });
    useNarrowFold(isFolded);

    const sidebar = ref(null);
    const badges = ref({});

    /* By what it says and not by the object: the same notice, sent again by the server, stays closed. */
    const closedNotice = ref('');
    const isNoticeOpen = ref(false);
    const noticeKey = computed(() => (props.frame.notice ? JSON.stringify([props.frame.notice.tone, props.frame.notice.message]) : ''));

    const isAppearanceOpen = ref(false);
    const isHelpOpen = ref(false);
    const help = ref(null);
    let isReading = false;
    const articles = computed(() => (help.value?.articles ?? []).map(({ title, url }) => ({ label: title, href: url, icon: 'book', target: '_blank' })));

    return {
      t, toneIcons, noticeKey, isNoticeOpen, isFolded, sidebar, isAppearanceOpen, isHelpOpen, help, articles,
      items: computed(() => withBadges(props.frame.menu ?? [], badges.value)),
      menu: computed(() => sidebar.value?.$el ?? null),
      setBadge(href, value, title = '') {
        badges.value = { ...badges.value, [href]: { badge: value, badgeTitle: title } };
      },
      userMenu: computed(() => [
        { label: t('myProfile'), icon: 'user', href: props.frame.links.profile },
        { key: 'appearance', label: t('appearance'), icon: 'settings' },
        { divider: true },
        { label: t('signOut'), icon: 'logout', href: props.frame.links.logout },
        ...(props.frame.version ? [{ heading: props.frame.version }] : []),
      ]),
      onUserMenu(item) {
        isAppearanceOpen.value = item.key === 'appearance';
      },
      notice: computed(() => (noticeKey.value === closedNotice.value ? null : props.frame.notice)),
      closeNotice() {
        closedNotice.value = noticeKey.value;
        emit('close-notice');
      },
      fold(value) {
        isFolded.value = value;
        emit('fold', value);
      },
      helpNote: computed(() => {
        if (help.value === null) {
          return t('loading');
        }
        return help.value.status ? (articles.value.length ? '' : t('helpEmpty')) : help.value.message || t('helpUnavailable');
      }),
      /** Read the first time it opens, and again only if it failed. */
      async openHelp() {
        isHelpOpen.value = true;
        if (isReading || help.value?.status) {
          return;
        }
        isReading = true;
        help.value = null;
        try {
          help.value = await props.readHelp();
        } catch {
          help.value = { status: false };
        }
        isReading = false;
      },
    };
  },
};
</script>
