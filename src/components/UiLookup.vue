<template>
  <div class="ui-field" :class="$attrs.class" :style="$attrs.style">
    <button ref="trigger" v-bind="{ ...controlAttrs(), ...aria }" :id="inputId" type="button" class="ui-lookup" :class="{ 'ui-lookup--chosen': modelValue !== null, 'ui-lookup--invalid': invalid }" aria-haspopup="dialog" :disabled="disabled" @click="open">
      <span class="ui-lookup__label">{{ label }}<span v-if="required" class="ui-field__required" aria-hidden="true">*</span></span>
      <span v-if="modelValue !== null" class="ui-lookup__value" :title="codeOf(modelValue) + ' ' + nameOf(modelValue)"><span class="ui-lookup__code">{{ codeOf(modelValue) }}</span>{{ nameOf(modelValue) }}</span>
      <span v-else class="ui-lookup__empty">{{ disabled ? t('lookupLocked') : placeholder || t('lookupEmpty') }}</span>
    </button>
    <ul v-if="errors.length" :id="inputId + '-error'" class="ui-field__error" role="alert"><li v-for="(text, index) in errors" :key="index">{{ text }}</li></ul>
    <p v-else-if="hint" :id="inputId + '-hint'" class="ui-field__hint">{{ hint }}</p>

    <ui-modal v-model="isOpen" :title="title || label" size="xl">
      <ui-form-row>
        <ui-input v-model="term" class="ui-span-2" type="search" icon="search" autofocus autocomplete="off" :label="t('search')" :placeholder="searchPlaceholder || t('lookupPlaceholder')" @keydown.enter.prevent="chooseWithEnter" />
        <slot name="filters" :search="run" />
      </ui-form-row>
      <div class="ui-page__results">
        <span class="ui-field__hint">{{ message || t('results', count) + (count > rows.length ? ' · ' + t('narrowSearch', rows.length, count) : '') + ' · ' + t('lookupHint') }}</span>
        <ui-button v-if="clearable && modelValue !== null" size="sm" icon="close" :label="t('remove')" @click="choose(null)" />
      </div>
      <ui-table :columns="columns" :rows="rows" :row-key="rowKey || codeKey" :loading="isLoading" :current="modelValue ? modelValue[rowKey || codeKey] : null" clickable :row-disabled="rowDisabled" :row-tone="rowTone" max-height="50vh" @row-click="choose" />
    </ui-modal>
  </div>
</template>

<script>
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { errorList, fieldProps, useField } from '../lib/field.js';
import { matchesWords } from '../lib/format.js';
import { t } from '../lib/locale.js';
import UiButton from './UiButton.vue';
import UiFormRow from './UiFormRow.vue';
import UiInput from './UiInput.vue';
import UiModal from './UiModal.vue';
import UiTable from './UiTable.vue';

/**
 * A value picked from a catalog in a search window: a third party, an
 * account, a property. v-model is the chosen row, or null.
 *
 * Give it `items` to search in, or `search`: a function that takes the text
 * and returns (a promise of) a list or {rows, total}. Enter picks the exact
 * code, if only one free row has it, or the only row left.
 */
export default {
  name: 'UiLookup',
  components: { UiButton, UiFormRow, UiInput, UiModal, UiTable },
  inheritAttrs: false,
  props: {
    ...fieldProps,
    modelValue: { type: Object, default: null },
    title: { type: String, default: '' },
    placeholder: { type: String, default: '' },
    searchPlaceholder: { type: String, default: '' },
    columns: { type: Array, required: true },
    items: { type: Array, default: () => [] },
    search: { type: Function, default: null },
    codeKey: { type: String, default: 'code' },
    nameKey: { type: String, default: 'name' },
    /** The field that tells rows apart, when the code repeats. */
    rowKey: { type: String, default: '' },
    clearable: { type: Boolean, default: false },
    /** (row) => whether it cannot be chosen, and its tone, as in <ui-table>. */
    rowDisabled: { type: Function, default: null },
    rowTone: { type: Function, default: null },
    /** Milliseconds without typing before it searches. */
    delay: { type: Number, default: 300 },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const isOpen = ref(false);
    const isLoading = ref(false);
    const term = ref('');
    const found = ref([]);
    const total = ref(0);
    const message = ref('');
    let request = 0;
    let timer = null;

    const local = computed(() => props.items.filter((item) => term.value.trim() === '' || matchesWords(props.columns.map((column) => item[column.key]).join(' '), term.value)));
    const rows = computed(() => (props.search ? found.value : local.value.slice(0, 200)));

    /** Resolves to true if its answer is the one on screen. */
    async function run() {
      clearTimeout(timer);
      if (!props.search) {
        return true;
      }
      const mine = ++request;
      isLoading.value = true;
      message.value = '';
      let answer = [];
      let failure = '';
      try {
        answer = await props.search(term.value);
      } catch (error) {
        failure = error && error.message ? error.message : String(error);
      }
      if (mine !== request) {
        return false;
      }
      found.value = Array.isArray(answer) ? answer : (answer && answer.rows) || [];
      total.value = answer && answer.total !== undefined ? answer.total : found.value.length;
      message.value = failure;
      isLoading.value = false;
      return true;
    }
    function choose(row) {
      emit('update:modelValue', row);
      isOpen.value = false;
    }

    watch(term, () => {
      clearTimeout(timer);
      if (isOpen.value && props.search) {
        timer = setTimeout(run, props.delay);
      }
    });
    onBeforeUnmount(() => clearTimeout(timer));

    return {
      ...useField(props),
      t, isOpen, isLoading, term, rows, message, run, choose,
      count: computed(() => (props.search ? total.value : local.value.length)),
      errors: computed(() => errorList(props.error)),
      codeOf: (row) => row[props.codeKey],
      nameOf: (row) => row[props.nameKey],
      open() {
        term.value = '';
        isOpen.value = true;
        run();
      },
      async chooseWithEnter() {
        const typed = term.value.trim();
        if (typed === '' || !(await run())) {
          return;
        }
        const exact = rows.value.filter((row) => String(row[props.codeKey]) === typed);
        const free = (exact.length ? exact : rows.value).filter((row) => !props.rowDisabled || !props.rowDisabled(row));
        if (free.length === 1 && (exact.length || rows.value.length === 1)) {
          choose(free[0]);
        }
      },
    };
  },
};
</script>
