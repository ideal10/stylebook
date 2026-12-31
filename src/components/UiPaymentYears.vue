<template>
  <div class="ui-years" :style="{ '--ui-years-columns': columns.length }">
    <div class="ui-years__row ui-years__row--head">
      <div class="ui-years__name"><ui-checkbox :model-value="isAllSelected" :indeterminate="chosen.length > 0 && !isAllSelected" :disabled="disabled || !keys.length" :label="t('selectAll')" @update:modelValue="selectAll" /></div>
      <div class="ui-years__amounts" aria-hidden="true">
        <span v-for="column in list" :key="column.key" class="ui-years__heading">{{ column.label }}</span>
      </div>
    </div>
    <ul class="ui-years__list">
      <li v-for="item in items" :key="item.year" class="ui-years__item" :class="[isSelected(item) ? 'ui-years__item--selected' : null, isOpen(item) ? 'ui-years__item--open' : null]">
        <div class="ui-years__row">
          <div class="ui-years__name">
            <ui-checkbox :model-value="isSelected(item)" :disabled="disabled || item.disabled" :label="String(item.year)" :description="item.detail" @update:modelValue="selectYear(item, $event)" />
            <ui-badge v-if="item.badge" :tone="item.badge.tone" :label="item.badge.label" />
          </div>
          <dl class="ui-years__amounts">
            <div v-for="amount in amountsOf(item)" :key="amount.key" class="ui-years__amount" :class="amount.classes"><dt>{{ amount.label }}</dt><dd>{{ amount.text }}</dd></div>
          </dl>
          <button v-if="hasLines(item) || columns.length" type="button" class="ui-years__toggle" :class="hasLines(item) ? null : 'ui-years__toggle--amounts'" :aria-label="t('yearDetail', item.year)" :title="t('yearDetail', item.year)" :aria-expanded="isOpen(item) ? 'true' : 'false'" :aria-controls="hasLines(item) ? `${uid}-${item.year}` : null" @click="toggle(item)"><ui-icon name="chevron-down" /></button>
        </div>
        <ul v-if="hasLines(item)" v-show="isOpen(item)" :id="`${uid}-${item.year}`" class="ui-years__lines">
          <li v-for="(line, index) in item.lines" :key="index" class="ui-years__row ui-years__row--line">
            <div class="ui-years__name"><slot name="line" :line="line" :item="item">{{ line.label }}<span v-if="line.detail" class="ui-secondary">{{ line.detail }}</span></slot></div>
            <dl class="ui-years__amounts">
              <div v-for="amount in amountsOf(line)" :key="amount.key" class="ui-years__amount" :class="amount.classes"><dt>{{ amount.label }}</dt><dd>{{ amount.text }}</dd></div>
            </dl>
          </li>
        </ul>
      </li>
    </ul>
    <div class="ui-years__foot">
      <div class="ui-years__row ui-years__row--foot" role="status">
        <span class="ui-years__name">{{ t('yearsSelected', chosen.length, items.length) }}</span>
        <dl class="ui-years__amounts">
          <div v-for="amount in amountsOf(sums, totalLabel || t('totalToPay'))" :key="amount.key" class="ui-years__amount" :class="amount.classes"><dt>{{ amount.label }}</dt><dd>{{ amount.text }}</dd></div>
        </dl>
      </div>
      <div v-if="$slots.actions" class="ui-years__actions"><slot name="actions" :total="sums.total" :selected="modelValue" /></div>
    </div>
  </div>
</template>

<script>
import { computed, ref } from 'vue';
import { formatMoney, parseNumber } from '../lib/format.js';
import { nextId } from '../lib/instance.js';
import { t } from '../lib/locale.js';
import UiBadge from './UiBadge.vue';
import UiCheckbox from './UiCheckbox.vue';
import UiIcon from './UiIcon.vue';

/**
 * The years someone chooses to pay, with what each one is made of and the
 * total always in sight. v-model is the list of the years chosen.
 *
 * With room it is a table; on a phone, each year is a line with its total, and
 * the rest shows when it opens. It looks at the room it has, not at the screen.
 *
 * items: {year, detail, badge: {label, tone}, disabled, total, lines, …amounts},
 *   and each line {label, detail, total, …amounts}. The amounts go by the key of
 *   their column. null says that one does not apply.
 * columns: {key, label, sum}, the amounts before the total. `sum: false` is for
 *   one that is not added up, such as the assessment of a property.
 */
export default {
  name: 'UiPaymentYears',
  components: { UiBadge, UiCheckbox, UiIcon },
  props: {
    modelValue: { type: Array, default: () => [] },
    items: { type: Array, required: true },
    columns: { type: Array, default: () => [] },
    totalLabel: { type: String, default: '' },
    decimals: { type: Number, default: 2 },
    disabled: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const opened = ref([]);
    const list = computed(() => [...props.columns, { key: 'total', label: 'Total' }]);
    const isSelected = (item) => props.modelValue.includes(item.year);
    const chosen = computed(() => props.items.filter(isSelected));
    /** The ones that can be selected. */
    const keys = computed(() => props.items.filter((item) => !item.disabled).map((item) => item.year));
    const isAllSelected = computed(() => keys.value.length > 0 && keys.value.every((year) => props.modelValue.includes(year)));
    const sums = computed(() => Object.fromEntries(list.value
      .filter((column) => column.sum !== false)
      .map(({ key }) => [key, chosen.value.reduce((sum, item) => sum + parseNumber(item[key]), 0)])));
    const isOpen = (item) => opened.value.includes(item.year);
    /** In the order of the page, however they were pressed. */
    const choose = (years) => emit('update:modelValue', props.items.map((item) => item.year).filter((year) => years.includes(year)));

    return {
      t, uid: nextId('ui-years'), list, chosen, keys, isAllSelected, sums, isSelected, isOpen,
      hasLines: (item) => Boolean(item.lines && item.lines.length),
      amountsOf: (source, totalLabel = '') => list.value.map(({ key, label }) => {
        const value = source[key];
        const isMissing = value === null || value === undefined || value === '';
        return {
          key,
          label: key === 'total' && totalLabel ? totalLabel : label,
          text: value === null ? '—' : isMissing ? '' : formatMoney(value, props.decimals),
          classes: [key === 'total' ? 'ui-years__amount--total' : null, isMissing ? 'ui-years__amount--none' : null],
        };
      }),
      toggle: (item) => { opened.value = isOpen(item) ? opened.value.filter((year) => year !== item.year) : [...opened.value, item.year]; },
      selectYear: (item, isOn) => choose(isOn ? [...props.modelValue, item.year] : props.modelValue.filter((year) => year !== item.year)),
      selectAll: (isOn) => {
        const others = props.modelValue.filter((year) => !keys.value.includes(year));
        choose(isOn ? [...others, ...keys.value] : others);
      },
    };
  },
};
</script>
