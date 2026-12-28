<template>
  <div ref="root" class="ui-menu-search" @focusout="onFocusout">
    <input ref="input" v-model="term" type="search" class="ui-control" autocomplete="off" role="combobox" aria-haspopup="listbox" :aria-expanded="isOpen ? 'true' : 'false'" :aria-controls="uid" :aria-activedescendant="isOpen && matches.length ? uid + '-' + active : null" :placeholder="placeholder || t('menuSearch')" :aria-label="placeholder || t('menuSearch')" @focus="isOpen = term !== '' || favorites.length > 0" @input="onInput" @keydown="onKeydown">
    <ul v-if="isOpen" :id="uid" class="ui-menu-search__list" role="listbox">
      <li v-for="(item, index) in matches" :id="uid + '-' + index" :key="item.href + item.label" class="ui-menu-search__option" :class="index === active ? 'ui-menu-search__option--active' : null" role="option" :aria-selected="index === active ? 'true' : 'false'">
        <component :is="linkTag(item.target)" class="ui-menu-search__link" :href="item.href" tabindex="-1" @click="$emit('select', item, $event)">
          <span class="ui-menu-search__name"><span v-for="(part, position) in marked(item.label)" :key="position" :class="part.isMatch ? 'ui-menu-search__mark' : null">{{ part.text }}</span></span>
          <span v-if="item.module" class="ui-menu-search__module">{{ item.module }}</span>
        </component>
        <button v-if="starred" type="button" class="ui-menu-search__star" :class="isFavorite(item) ? 'ui-menu-search__star--on' : null" :aria-label="t('favorite')" :title="t('favorite')" :aria-pressed="isFavorite(item) ? 'true' : 'false'" @mousedown.prevent @click="$emit('favorite', item)"><ui-icon :name="isFavorite(item) ? 'star-filled' : 'star'" /></button>
      </li>
      <li v-if="!matches.length" class="ui-menu-search__empty">{{ t('noResults') }}</li>
    </ul>
  </div>
</template>

<script>
import { computed, ref } from 'vue';
import { nextId } from '../lib/instance.js';
import { matchesWords, normalize } from '../lib/format.js';
import { linkTag, t } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';

/**
 * Finds an option of the menu by name. items: {label, module, href}. With
 * `starred`, each has a star and, before typing, the list shows the favorites
 * (hrefs); the page keeps them, on `favorite`.
 */
export default {
  name: 'UiMenuSearch',
  components: { UiIcon },
  props: {
    items: { type: Array, default: () => [] },
    starred: { type: Boolean, default: false },
    favorites: { type: Array, default: () => [] },
    placeholder: { type: String, default: '' },
    limit: { type: Number, default: 12 },
  },
  emits: ['select', 'favorite'],
  setup(props) {
    const root = ref(null);
    const input = ref(null);
    const term = ref('');
    const isOpen = ref(false);
    const active = ref(0);
    const uid = nextId('ui-menu-search');
    const isFavorite = (item) => props.favorites.includes(item.href);
    const matches = computed(() => (term.value.trim() === '' ? props.items.filter(isFavorite) : props.items.filter((item) => matchesWords(`${item.label} ${item.module || ''}`, term.value))).slice(0, props.limit));

    return {
      t, linkTag, root, input, term, isOpen, active, uid, matches, isFavorite,
      onInput() {
        active.value = 0;
        isOpen.value = term.value.trim() !== '' || props.favorites.length > 0;
      },
      onFocusout(event) {
        /* Taken away with its input focused, the browser still says that the focus went, and `root` is gone. */
        if (!root.value?.contains(event.relatedTarget)) {
          isOpen.value = false;
        }
      },
      onKeydown(event) {
        if (event.key === 'Escape') {
          isOpen.value = false;
        } else if (isOpen.value && matches.value.length > 0 && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
          event.preventDefault();
          active.value = (active.value + (event.key === 'ArrowDown' ? 1 : -1) + matches.value.length) % matches.value.length;
        } else if (isOpen.value && event.key === 'Enter' && matches.value[active.value]) {
          event.preventDefault();
          root.value.querySelectorAll('.ui-menu-search__link')[active.value].click();
        }
      },
      /** The label in parts, so what matches can be marked without writing HTML. */
      marked(label) {
        const words = normalize(term.value).split(/\s+/).filter(Boolean);
        const plain = normalize(label);
        if (words.length === 0 || plain.length !== label.length) {
          return [{ text: label, isMatch: false }];
        }
        const marks = Array(label.length).fill(false);
        words.forEach((word) => {
          for (let at = plain.indexOf(word); at >= 0; at = plain.indexOf(word, at + word.length)) {
            marks.fill(true, at, at + word.length);
          }
        });
        const parts = [];
        [...marks].forEach((isMatch, index) => {
          const last = parts[parts.length - 1];
          if (last && last.isMatch === isMatch) {
            last.text += label[index];
          } else {
            parts.push({ text: label[index], isMatch });
          }
        });
        return parts;
      },
    };
  },
};
</script>
