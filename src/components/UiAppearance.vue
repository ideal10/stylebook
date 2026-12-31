<template>
  <ui-drawer :model-value="modelValue" size="sm" :title="t('appearance')" @update:model-value="$emit('update:modelValue', $event)">
    <component :is="isList ? 'ui-select' : 'ui-segmented'" v-for="{ key, isList, ...field } in fields" :key="key" v-bind="field" :model-value="chosen[key]" @update:model-value="choose(key, $event)" />
    <template #footer><ui-button icon="undo" :label="t('restore')" @click="restore" /></template>
  </ui-drawer>
</template>

<script>
import { computed, reactive, watch } from 'vue';
import { t } from '../lib/locale.js';
import UiButton from './UiButton.vue';
import UiDrawer from './UiDrawer.vue';
import UiSegmented from './UiSegmented.vue';
import UiSelect from './UiSelect.vue';

/**
 * What each one is without a choice. The key is the data attribute of <html>
 * and the name in localStorage, where the choices of the users already are:
 * a change here loses them.
 */
export const INITIAL = { uiFont: 'inter', uiColors: 'current', uiText: 'normal', uiDensity: 'normal' };

/**
 * How each user wants to see the app, kept in this browser. The page puts the
 * choices on <html> before it paints; this only changes them. For the library
 * only: UiAppFrame opens it from the menu of the user.
 */
export default {
  name: 'UiAppearance',
  components: { UiButton, UiDrawer, UiSegmented, UiSelect },
  props: { modelValue: { type: Boolean, required: true } },
  emits: ['update:modelValue'],
  setup(props) {
    const chosen = reactive({ ...INITIAL });
    const option = (value, text) => ({ value, label: text });
    const fields = computed(() => [
      { key: 'uiFont', label: t('font'), options: [option('inter', 'Inter'), option('noto', 'Noto Sans')] },
      { key: 'uiColors', label: t('colors'), options: [option('current', t('colorsCurrent')), option('proposed', t('colorsProposed'))] },
      /* More than fit side by side. */
      { key: 'uiText', isList: true, label: t('textSize'), options: [option('smaller', t('textSmaller')), option('small', t('textSmall')), option('normal', t('textNormal')), option('large', t('textLarge')), option('larger', t('textLarger'))] },
      { key: 'uiDensity', label: t('density'), hint: t('densityHint'), options: [option('normal', t('densityNormal')), option('dense', t('densityDense'))] },
    ]);

    /** What the page has; a value that is not offered counts as the initial one. */
    function read() {
      fields.value.forEach(({ key, options }) => {
        const value = document.documentElement.dataset[key];
        chosen[key] = options.some((offered) => offered.value === value) ? value : INITIAL[key];
      });
    }
    watch(() => props.modelValue, (isOpen) => isOpen && read(), { immediate: true });

    function choose(key, value) {
      chosen[key] = value;
      document.documentElement.dataset[key] = value;
      try {
        localStorage.setItem(key, value);
      } catch {
        // A browser with storage off keeps nothing; the page changes the same.
      }
    }
    return { t, fields, chosen, choose, restore: () => Object.entries(INITIAL).forEach(([key, value]) => choose(key, value)) };
  },
};
</script>
