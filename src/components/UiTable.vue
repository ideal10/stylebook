<template>
  <div class="ui-table-wrap" :class="[fill ? 'ui-table-wrap--fill' : null, bare ? 'ui-table-wrap--bare' : null]" :style="maxHeight ? { maxHeight: maxHeight } : null" :tabindex="focusable ? 0 : null" :role="focusable ? 'region' : null" :aria-label="focusable ? caption || null : null">
    <table class="ui-table" :class="{ 'ui-table--striped': striped && !details, 'ui-table--loading': loading && rows.length > 0, 'ui-table--sm': dense }" :aria-busy="loading ? 'true' : null">
      <caption v-if="caption" class="ui-sr-only">{{ caption }}</caption>
      <thead class="ui-table__head">
        <tr>
          <th v-if="selectable" class="ui-table__th ui-table__cell--fit" scope="col"><ui-checkbox :model-value="isAllSelected" :indeterminate="selected.length > 0 && !isAllSelected" :aria-label="t('selectAll')" :disabled="!rows.length" @update:modelValue="selectAll" /></th>
          <th v-for="column in list" :key="column.key" scope="col" class="ui-table__th" :class="column.classes" :style="column.width ? { width: column.width } : null" :title="column.title || null" :aria-sort="ariaSort(column)">
            <button v-if="column.sortable" type="button" class="ui-table__sort" @click="sortBy(column)">{{ column.label }}<ui-icon :name="sort && sort.key === column.key ? (sort.direction === 'asc' ? 'chevron-up' : 'chevron-down') : 'sort'" size="sm" /></button>
            <slot v-else :name="slotName(slots, 'head-', column.key)" :column="column">{{ column.label }}</slot>
          </th>
        </tr>
      </thead>
      <tbody class="ui-table__body">
        <template v-for="(row, index) in sorted" :key="keyOf(row, index)">
        <tr class="ui-table__row" :class="rowClasses(row)" :tabindex="clickable ? 0 : null" @click="onRow('row-click', row, $event)" @dblclick="onRow('row-dblclick', row, $event)" @keydown.enter="onRow('row-click', row, $event)">
          <td v-if="selectable" class="ui-table__td ui-table__cell--fit" @click.stop><ui-checkbox :model-value="isSelected(row, index)" :aria-label="t('selectRow')" @update:modelValue="selectRow(row, index, $event)" /></td>
          <td v-for="column in list" :key="column.key" class="ui-table__td" :class="column.classes">
            <slot :name="slotName(slots, 'cell-', column.key)" :row="row" :value="row[column.key]" :index="index">{{ write(column, row) }}<span v-if="column.secondary && row[column.secondary]" class="ui-secondary">{{ row[column.secondary] }}</span></slot>
          </td>
        </tr>
        <tr v-for="(line, position) in details ? details(row) || [] : []" :key="'detail' + position" class="ui-table__row ui-table__row--detail">
          <td v-if="selectable" class="ui-table__td ui-table__cell--fit"></td>
          <td v-for="column in list" :key="column.key" class="ui-table__td" :class="column.classes"><slot :name="slotName(slots, 'detail-', column.key)" :row="line" :value="line[column.key]">{{ writeDetail(column, line) }}<span v-if="column.secondary && line[column.secondary]" class="ui-secondary">{{ line[column.secondary] }}</span></slot></td>
        </tr>
        </template>
        <tr v-if="!rows.length" class="ui-table__row">
          <td class="ui-table__td ui-table__cell--empty" :colspan="list.length + (selectable ? 1 : 0)"><ui-spinner v-if="loading" /> <slot v-if="!loading" name="empty">{{ empty || t('noResults') }}</slot><span v-else>{{ t('loading') }}</span></td>
        </tr>
      </tbody>
      <tfoot v-if="rows.length && (slots.foot || totals)" class="ui-table__foot">
        <slot name="foot">
          <tr>
            <td v-if="selectable" class="ui-table__td"></td>
            <td v-for="column in list" :key="column.key" class="ui-table__td" :class="column.classes">{{ totals[column.key] === undefined ? '' : write(column, totals) }}</td>
          </tr>
        </slot>
      </tfoot>
    </table>
  </div>
</template>

<script>
import { computed } from 'vue';
import { writeValue } from '../lib/format.js';
import { t } from '../lib/locale.js';
import { slotName } from '../lib/slots.js';
import UiCheckbox from './UiCheckbox.vue';
import UiIcon from './UiIcon.vue';
import UiSpinner from './UiSpinner.vue';


/**
 * columns: {key, label, format: 'money' | 'number' | 'date' | (value, row) => text,
 *   align: 'right' | 'center', decimals, width, nowrap, sortable, secondary, title}.
 *   `decimals` is how many a money (2) or number (0) column shows.
 *   `secondary` is another key of the row, written small under the value.
 * A slot `cell-<key>` draws a cell, `detail-<key>` one of a detail line and
 * `head-<key>` a heading. In a template
 * written in the page, write the key in kebab-case: `cell-status-name`.
 *
 * With `sort` and @sort the page sorts (on the server, or `clientSort` here).
 */
export default {
  name: 'UiTable',
  components: { UiCheckbox, UiIcon, UiSpinner },
  props: {
    columns: { type: Array, required: true },
    rows: { type: Array, default: () => [] },
    /** The field that tells rows apart, or a function that gives it. */
    rowKey: { type: [String, Function], default: 'id' },
    caption: { type: String, default: '' },
    empty: { type: String, default: '' },
    loading: { type: Boolean, default: false },
    /** {column key: value} for a row of totals that stays at the bottom. */
    totals: { type: Object, default: null },
    /** {key, direction: 'asc' | 'desc'} */
    sort: { type: Object, default: null },
    clientSort: { type: Boolean, default: false },
    selectable: { type: Boolean, default: false },
    /** Keys of the selected rows. */
    selected: { type: Array, default: () => [] },
    clickable: { type: Boolean, default: false },
    /** The key of the row that is open or was just seen. */
    current: { type: [String, Number], default: null },
    /** (row) => a tone ('danger', 'warning'…), or nothing. */
    rowTone: { type: Function, default: null },
    /** (row) => the lines it is made of, with the same columns, small under it. */
    details: { type: Function, default: null },
    striped: { type: Boolean, default: true },
    dense: { type: Boolean, default: false },
    /** Takes the height left in a column (ui-page, ui-app__content). */
    fill: { type: Boolean, default: false },
    bare: { type: Boolean, default: false },
    maxHeight: { type: String, default: '' },
  },
  emits: ['row-click', 'row-dblclick', 'sort', 'select'],
  setup(props, { emit, slots }) {
    const write = (column, row) => {
      const value = row[column.key];
      if (typeof column.format === 'function') {
        return column.format(value, row, column);
      }
      return column.format ? writeValue({ value, format: column.format, decimals: column.decimals }) : value;
    };
    const list = computed(() => props.columns.map((column) => {
      const isNumber = column.format === 'money' || column.format === 'number';
      const align = column.align || (isNumber ? 'right' : '');
      return {
        ...column,
        classes: [
          align ? `ui-table__cell--${align}` : '',
          isNumber ? 'ui-table__cell--money' : '',
          column.nowrap || column.format === 'date' ? 'ui-table__cell--nowrap' : '',
          column.fit ? 'ui-table__cell--fit' : '',
        ].filter(Boolean),
      };
    }));
    const keyOf = (row, index) => {
      const key = typeof props.rowKey === 'function' ? props.rowKey(row) : row[props.rowKey];
      return key === undefined || key === null ? index : key;
    };
    const keys = computed(() => props.rows.map(keyOf));
    const sorted = computed(() => {
      if (!props.clientSort || !props.sort) {
        return props.rows;
      }
      const { key, direction } = props.sort;
      const compare = (a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a ?? '').localeCompare(String(b ?? ''), 'es', { numeric: true }));
      const rows = [...props.rows].sort((a, b) => compare(a[key], b[key]));
      return direction === 'desc' ? rows.reverse() : rows;
    });
    const isAllSelected = computed(() => keys.value.length > 0 && keys.value.every((key) => props.selected.includes(key)));

    return {
      t, slots, slotName, list, sorted, keyOf, isAllSelected,
      focusable: computed(() => !props.clickable && !props.bare),
      write,
      /** A line has only some of the columns; '—' says that one does not apply. */
      writeDetail(column, line) {
        const value = line[column.key];
        return value === undefined ? '' : value === null ? '—' : write(column, line);
      },
      ariaSort: (column) => {
        if (!column.sortable) {
          return null;
        }
        return props.sort && props.sort.key === column.key ? `${props.sort.direction}ending` : 'none';
      },
      rowClasses: (row) => {
        const tone = props.rowTone ? props.rowTone(row) : '';
        const key = keyOf(row, props.rows.indexOf(row));
        return [
          props.clickable ? 'ui-table__row--clickable' : '',
          tone ? `ui-table__row--toned ui-tone-${tone}` : '',
          props.selected.includes(key) || (props.current !== null && props.current === key) ? 'ui-table__row--selected' : '',
        ];
      },
      isSelected: (row, index) => props.selected.includes(keyOf(row, index)),
      sortBy(column) {
        const isSame = props.sort && props.sort.key === column.key;
        emit('sort', { key: column.key, direction: isSame && props.sort.direction === 'asc' ? 'desc' : 'asc' });
      },
      /** A click on a link, a button or a field of the row is theirs, not the row's. */
      onRow(name, row, event) {
        const control = event.target.closest('a, button, input, select, textarea, label');
        if (props.clickable && !(control && event.currentTarget.contains(control))) {
          emit(name, row);
        }
      },
      selectRow(row, index, isOn) {
        const key = keyOf(row, index);
        emit('select', isOn ? [...props.selected, key] : props.selected.filter((item) => item !== key));
      },
      selectAll(isOn) {
        const others = props.selected.filter((key) => !keys.value.includes(key));
        emit('select', isOn ? [...others, ...keys.value] : others);
      },
    };
  },
};
</script>
