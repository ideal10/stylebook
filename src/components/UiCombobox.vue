<template>
  <ui-field v-bind="fieldBind" :class="$attrs.class" :style="$attrs.style">
    <div class="ui-combobox">
      <button ref="anchor" v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" type="button" role="combobox" aria-haspopup="listbox" :aria-expanded="isOpen ? 'true' : 'false'" :aria-controls="isOpen ? inputId + '-list' : null" :class="[controlClass, 'ui-combobox__trigger', isOpen ? 'ui-control--focus' : '']" :disabled="disabled" @click="isOpen ? close() : openList()" @keydown.down.prevent="openList" @keydown.up.prevent="openList">
        <span v-if="multiple && chosen.length && chosen.length <= maxTags" class="ui-combobox__tags">
          <span v-for="option in chosen" :key="String(option.value)" class="ui-badge ui-tone-primary">{{ option.label }}</span>
        </span>
        <span v-else-if="chosen.length" class="ui-combobox__value">{{ multiple ? t('selected', chosen.length) : chosen[0].label }}</span>
        <span v-else class="ui-combobox__placeholder">{{ placeholder || t('select') }}</span>
        <span v-if="clearable && chosen.length && !disabled" class="ui-combobox__clear" role="button" :aria-label="t('clear')" :title="t('clear')" @click.stop="clear"><ui-icon name="close" size="sm" /></span>
        <ui-icon name="chevron-down" />
      </button>
      <ui-portal>
        <transition name="ui-fade">
          <div v-if="isOpen" ref="panel" class="ui-popover ui-combobox__panel" @keydown="onKeydown">
            <div v-if="searchable" class="ui-combobox__search">
              <input ref="search" v-model="term" type="search" class="ui-control" autocomplete="off" :placeholder="t('search')" :aria-label="t('search')" :aria-controls="inputId + '-list'" :aria-activedescendant="active >= 0 ? inputId + '-option-' + active : null">
            </div>
            <ul :id="inputId + '-list'" ref="listElement" class="ui-combobox__list" role="listbox" tabindex="-1" :aria-multiselectable="multiple ? 'true' : null" :aria-label="label || placeholder || t('select')">
              <li v-for="(option, index) in shown" :id="inputId + '-option-' + index" :key="String(option.value)" role="option" class="ui-combobox__option" :class="{ 'ui-combobox__option--active': index === active, 'ui-combobox__option--selected': isChosen(option), 'ui-combobox__option--disabled': option.disabled }" :aria-selected="isChosen(option) ? 'true' : 'false'" :aria-disabled="option.disabled ? 'true' : null" @mousemove="active = index" @click="choose(option)">
                <span class="ui-combobox__check"><ui-icon v-if="isChosen(option)" name="check" /></span>
                <span class="ui-combobox__text"><slot name="option" :option="option">{{ option.label }}<span v-if="option.description" class="ui-combobox__description">{{ option.description }}</span></slot></span>
              </li>
            </ul>
            <p v-if="loading || !shown.length || matches.length > shown.length" class="ui-combobox__empty">{{ loading ? t('loading') : shown.length ? t('narrowSearch', shown.length, matches.length) : t('noResults') }}</p>
          </div>
        </transition>
      </ui-portal>
    </div>
  </ui-field>
</template>

<script>
import { computed, nextTick, ref, watch } from 'vue';
import { fieldProps, optionProps, readOption, useField } from '../lib/field.js';
import { matchesWords } from '../lib/format.js';
import { t } from '../lib/locale.js';
import { usePopover } from '../lib/usePopover.js';
import UiField from './UiField.vue';
import UiIcon from './UiIcon.vue';
import UiPortal from './UiPortal.vue';

/**
 * A select to search in, for one value or several (`multiple`: v-model is a
 * list). The words match in any order and without accents. With `remote`,
 * the page searches: it listens to @search and changes `options`.
 */
export default {
  name: 'UiCombobox',
  components: { UiField, UiIcon, UiPortal },
  inheritAttrs: false,
  props: {
    ...fieldProps,
    ...optionProps,
    modelValue: { type: [String, Number, Boolean, Array], default: null },
    placeholder: { type: String, default: '' },
    multiple: { type: Boolean, default: false },
    searchable: { type: Boolean, default: true },
    clearable: { type: Boolean, default: false },
    remote: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    /** More chosen than these show as a count. */
    maxTags: { type: Number, default: 3 },
    /** Options drawn at once; the rest needs a narrower search. */
    limit: { type: Number, default: 200 },
  },
  emits: ['update:modelValue', 'search'],
  setup(props, { emit }) {
    const popover = usePopover({ matchWidth: true });
    const search = ref(null);
    const listElement = ref(null);
    const term = ref('');
    const active = ref(-1);
    /** Options already seen, so a remote search does not lose the label of what is chosen. */
    const known = new Map();

    const list = computed(() => props.options.map((option) => {
      const read = readOption(option, props.valueKey, props.labelKey);
      known.set(read.value, read);
      return read;
    }));
    const matches = computed(() => (props.remote || term.value.trim() === '' ? list.value : list.value.filter((option) => matchesWords(`${option.label} ${option.description || ''}`, term.value))));
    const shown = computed(() => matches.value.slice(0, props.limit));
    const values = computed(() => {
      if (props.multiple) {
        return Array.isArray(props.modelValue) ? props.modelValue : [];
      }
      return props.modelValue === null || props.modelValue === undefined || props.modelValue === '' ? [] : [props.modelValue];
    });
    const chosen = computed(() => {
      const current = list.value;
      return values.value.map((value) => current.find((option) => option.value === value) || known.get(value) || { value, label: String(value) });
    });
    const isChosen = (option) => values.value.includes(option.value);

    function reveal() {
      nextTick(() => {
        const element = listElement.value && listElement.value.children[active.value];
        if (element && element.scrollIntoView) {
          element.scrollIntoView({ block: 'nearest' });
        }
      });
    }
    function step(by) {
      const count = shown.value.length;
      for (let tries = 0, index = active.value; tries < count; tries++) {
        index = (index + by + count) % count;
        if (!shown.value[index].disabled) {
          active.value = index;
          break;
        }
      }
      reveal();
    }
    function openList() {
      if (props.disabled || popover.isOpen.value) {
        return;
      }
      term.value = '';
      popover.open();
      active.value = shown.value.findIndex(isChosen);
      nextTick(() => {
        popover.place();
        (search.value || listElement.value).focus();
        reveal();
      });
    }
    function closeAndReturn() {
      popover.close();
      popover.anchor.value.focus();
    }
    function choose(option) {
      if (option.disabled) {
        return;
      }
      if (props.multiple) {
        emit('update:modelValue', isChosen(option) ? values.value.filter((value) => value !== option.value) : [...values.value, option.value]);
        nextTick(popover.place);
      } else {
        emit('update:modelValue', option.value);
        closeAndReturn();
      }
    }

    watch(term, (value) => {
      active.value = value.trim() === '' ? -1 : 0;
      if (popover.isOpen.value) {
        emit('search', value);
        nextTick(popover.place);
      }
    });

    return {
      ...useField(props),
      ...popover,
      t, search, listElement, term, active, matches, shown, chosen, isChosen, openList, choose,
      clear: () => emit('update:modelValue', props.multiple ? [] : null),
      onKeydown(event) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          step(event.key === 'ArrowDown' ? 1 : -1);
        } else if (event.key === 'Enter') {
          event.preventDefault();
          if (shown.value[active.value]) {
            choose(shown.value[active.value]);
          }
        } else if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          closeAndReturn();
        } else if (event.key === 'Tab') {
          closeAndReturn();
        }
      },
    };
  },
};
</script>
