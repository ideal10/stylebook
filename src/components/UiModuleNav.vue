<template>
  <nav class="ui-module-nav" :class="compact ? 'ui-module-nav--compact' : null" :aria-label="t('menu')">
    <template v-if="!compact">
      <component :is="linkTag()" class="ui-module-nav__brand" :href="homeHref" :title="t('home')" @click="$emit('navigate', { href: homeHref }, $event)"><span class="ui-module-nav__mark" aria-hidden="true">{{ mark || product.slice(0, 1) }}</span><strong class="ui-module-nav__name">{{ product }}</strong></component>
      <ui-dropdown v-if="modules.length" :items="moduleItems" @select="follow">
        <template #trigger="{ open }"><button type="button" class="ui-module-nav__link ui-module-nav__link--module" aria-haspopup="menu" :aria-expanded="open ? 'true' : 'false'"><ui-icon :name="current ? current.icon : 'grid'" /><span class="ui-module-nav__label">{{ current ? current.label : t('modules') }}</span><ui-icon name="chevron-down" size="sm" /></button></template>
      </ui-dropdown>
    </template>
    <div ref="area" class="ui-module-nav__area">
      <ul class="ui-module-nav__list">
        <li v-for="(item, index) in shown" :key="keyOf(item, index)" class="ui-module-nav__item">
          <ui-dropdown v-if="hasChildren(item)" :items="flat(item.children)" @select="follow">
            <template #trigger="{ open }"><button type="button" class="ui-module-nav__link" :class="holds(item) ? 'ui-module-nav__link--active' : null" aria-haspopup="menu" :aria-expanded="open ? 'true' : 'false'">{{ item.label }}<ui-icon name="chevron-down" size="sm" /></button></template>
          </ui-dropdown>
          <component :is="linkTag(item.target)" v-else class="ui-module-nav__link" :class="holds(item) ? 'ui-module-nav__link--active' : null" :href="item.href || '#'" :target="item.target || null" :aria-current="holds(item) ? 'page' : null" @click="$emit('navigate', item, $event)">{{ item.label }}</component>
        </li>
        <li v-if="rest.length" class="ui-module-nav__item">
          <ui-dropdown :items="flat(rest)" align="end" @select="follow">
            <template #trigger="{ open }"><button type="button" class="ui-module-nav__link ui-module-nav__link--more" :class="rest.some(holds) ? 'ui-module-nav__link--active' : null" aria-haspopup="menu" :aria-expanded="open ? 'true' : 'false'" :aria-label="shown.length ? null : t('menu')"><ui-icon v-if="!shown.length" name="menu" /><template v-else>{{ t('more') }}<ui-icon name="chevron-down" size="sm" /></template></button></template>
          </ui-dropdown>
        </li>
      </ul>
      <div ref="ruler" class="ui-module-nav__list ui-module-nav__ruler" aria-hidden="true"><span v-for="(item, index) in items" :key="keyOf(item, index)" class="ui-module-nav__link">{{ item.label }}<ui-icon v-if="hasChildren(item)" name="chevron-down" size="sm" /></span><span class="ui-module-nav__link">{{ t('more') }}<ui-icon name="chevron-down" size="sm" /></span></div>
    </div>
    <div class="ui-module-nav__end">
      <button v-if="searchable" type="button" class="ui-module-nav__link ui-module-nav__search" :title="t('menuSearch')" @click="$emit('search')"><ui-icon name="search" /><span class="ui-module-nav__hint">{{ t('goTo') }}</span><kbd class="ui-kbd ui-module-nav__hint">Ctrl+K</kbd></button>
      <slot name="end" />
      <template v-if="!compact && user">
        <span class="ui-module-nav__user">{{ user.name }}</span>
        <ui-button size="sm" class="ui-module-nav__logout" :label="t('signOut')" @click="$emit('logout')" />
      </template>
    </div>
  </nav>
</template>

<script>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { linkTag, t } from '../lib/locale.js';
import UiButton from './UiButton.vue';
import UiDropdown from './UiDropdown.vue';
import UiIcon from './UiIcon.vue';

/**
 * The bar of an app whose menu goes on top, as in AMS: the module, its
 * entries, the search and the user. The entries that do not fit go into
 * "Más", all of them on a phone, so the bar never takes two lines. `compact`
 * is the one shown inside another app, which already says who and where.
 */
export default {
  name: 'UiModuleNav',
  components: { UiButton, UiDropdown, UiIcon },
  props: {
    product: { type: String, default: 'IDEAL 10' },
    mark: { type: String, default: '' },
    homeHref: { type: String, default: '/' },
    /** [{key, label, icon, href}] */
    modules: { type: Array, default: () => [] },
    /** The key of the module the page is in. */
    module: { type: String, default: '' },
    /** [{label, href, children}] */
    items: { type: Array, default: () => [] },
    active: { type: String, default: '' },
    user: { type: Object, default: null },
    searchable: { type: Boolean, default: false },
    compact: { type: Boolean, default: false },
  },
  emits: ['navigate', 'search', 'logout'],
  setup(props, { emit }) {
    const area = ref(null);
    const ruler = ref(null);
    const count = ref(Infinity);
    const hasChildren = (item) => Boolean(item.children && item.children.length > 0);
    const holds = (item) => Boolean((props.active && item.href === props.active) || (hasChildren(item) && item.children.some(holds)));
    /** A menu has one level: a group becomes a heading and its entries. */
    const flat = (items) => items.flatMap((item) => (hasChildren(item) ? [{ heading: item.label }, ...flat(item.children)] : [{ ...item, active: holds(item) }]));

    function fit() {
      const room = area.value ? area.value.clientWidth : 0;
      if (room === 0) {
        return;
      }
      const widths = [...ruler.value.children].map((item) => item.offsetWidth + 2);
      const more = widths.pop();
      if (widths.reduce((sum, width) => sum + width, 0) <= room) {
        count.value = Infinity;
        return;
      }
      let used = more;
      let fits = 0;
      while (fits < widths.length && used + widths[fits] <= room) {
        used += widths[fits];
        fits++;
      }
      count.value = fits;
    }
    function onKeydown(event) {
      if (props.searchable && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        emit('search');
      }
    }
    let observer = null;
    onMounted(() => {
      fit();
      document.addEventListener('keydown', onKeydown);
      if (typeof ResizeObserver !== 'undefined') {
        observer = new ResizeObserver(fit);
        observer.observe(area.value);
        observer.observe(ruler.value);
      }
    });
    watch(() => props.items, () => nextTick(fit));
    onBeforeUnmount(() => {
      document.removeEventListener('keydown', onKeydown);
      if (observer) {
        observer.disconnect();
      }
    });

    return {
      t, linkTag, area, ruler, hasChildren, holds, flat,
      keyOf: (item, index) => item.key || `${index}:${item.label}`,
      follow: (item, event) => emit('navigate', item, event),
      shown: computed(() => props.items.slice(0, count.value)),
      rest: computed(() => (count.value === Infinity ? [] : props.items.slice(count.value))),
      current: computed(() => props.modules.find((item) => item.key === props.module)),
      moduleItems: computed(() => [{ label: t('homeAll'), icon: 'grid', href: props.homeHref, active: props.module === '' }, { divider: true }, ...props.modules.map((item) => ({ ...item, active: item.key === props.module }))]),
    };
  },
};
</script>
