<template>
  <div class="ui-table-wrap" :class="[fill ? 'ui-table-wrap--fill' : null, fill || maxHeight ? 'ui-table-wrap--scroll' : null, bare ? 'ui-table-wrap--bare' : null]" :style="maxHeight ? { maxHeight: maxHeight } : null" :tabindex="focusable ? 0 : null" :role="focusable ? 'region' : null" :aria-label="focusable ? caption || null : null" @scroll.passive="onScroll">
    <table class="ui-table" :class="{ 'ui-table--striped': striped && !details, 'ui-table--loading': loading && rows.length > 0, 'ui-table--sm': dense }" :aria-busy="loading ? 'true' : null">
      <caption v-if="caption" class="ui-sr-only">{{ caption }}</caption>
      <thead class="ui-table__head">
        <tr>
          <th v-if="selectable" class="ui-table__th ui-table__cell--fit" scope="col"><ui-checkbox :model-value="isAllSelected" :indeterminate="selected.length > 0 && !isAllSelected" :aria-label="t('selectAll')" :disabled="!keys.length" @update:modelValue="selectAll" /></th>
          <th v-for="column in list" :key="column.key" scope="col" class="ui-table__th" :class="column.classes" :style="column.width ? { width: column.width } : null" :title="column.title || null" :aria-sort="ariaSort(column)">
            <button v-if="column.sortable" type="button" class="ui-table__sort" @click="sortBy(column)">{{ column.label }}<ui-icon :name="sort && sort.key === column.key ? (sort.direction === 'asc' ? 'chevron-up' : 'chevron-down') : 'sort'" size="sm" /></button>
            <slot v-else :name="slotName(slots, 'head-', column.key)" :column="column">{{ column.label }}</slot>
          </th>
        </tr>
      </thead>
      <tbody class="ui-table__body">
        <template v-for="(row, index) in sorted" :key="keyOf(row, index)">
        <tr class="ui-table__row" :class="[rowClasses(row), stripeOf(index)]" :tabindex="canUse(row) ? 0 : null" :title="openable && canUse(row) ? openText || t('openRow') : null" :aria-disabled="isOff(row) ? 'true' : null" @click="onRow('row-click', clickable, row, $event)" @dblclick="onRow('open', openable, row, $event)" @keydown.enter="onEnter(row, $event)">
          <td v-if="selectable" class="ui-table__td ui-table__cell--fit" @click.stop @dblclick.stop><ui-checkbox :model-value="isSelected(row, index)" :aria-label="t('selectRow')" :disabled="isOff(row)" @update:modelValue="selectRow(row, index, $event)" /></td>
          <td v-for="column in list" :key="column.key" class="ui-table__td" :class="column.classes">
            <slot :name="slotName(slots, 'cell-', column.key)" :row="row" :value="row[column.key]" :index="index"><ui-button v-if="column.key === REMOVE" variant="ghost" size="sm" icon="trash" icon-only :label="removeText || t('remove')" @click="$emit('remove', row)" /><template v-else>{{ write(column, row) }}</template><span v-if="column.secondary && row[column.secondary]" class="ui-secondary">{{ row[column.secondary] }}</span></slot>
          </td>
        </tr>
        <tr v-for="(line, position) in details ? details(row) || [] : []" :key="'detail' + position" class="ui-table__row ui-table__row--detail" :class="stripeOf(index)">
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
import { computed, onMounted } from 'vue';
import { writeValue } from '../lib/format.js';
import { t } from '../lib/locale.js';
import { watchScrollbars } from '../lib/scrollbar.js';
import { slotName } from '../lib/slots.js';
import UiButton from './UiButton.vue';
import UiCheckbox from './UiCheckbox.vue';
import UiIcon from './UiIcon.vue';
import UiSpinner from './UiSpinner.vue';

/** The key of the column that `removable` adds. */
const REMOVE = 'ui-remove';

/**
 * columns: {key, label, format: 'money' | 'number' | 'date' | (value, row) => text,
 *   align: 'right' | 'center', decimals, width, nowrap, sortable, secondary, title}.
 *   `decimals` is how many a money (2) or number (0) column shows.
 *   `secondary` is another key of the row, written small under the value.
 * A slot `cell-<key>` draws a cell, `detail-<key>` one of a detail line and
 * `head-<key>` a heading. In a template
 * written in the page, write the key in kebab-case: `cell-status-name`.
 *
 * @end says that the last rows are near, for a page that adds more as one scrolls.
 *
 * With `sort` and @sort the page sorts (on the server, or `clientSort` here).
 */
export default {
  name: 'UiTable',
  components: { UiButton, UiCheckbox, UiIcon, UiSpinner },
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
    /** A click chooses the row. */
    clickable: { type: Boolean, default: false },
    /** A double click opens or edits the row; Enter does too. */
    openable: { type: Boolean, default: false },
    /** What the double click does, for who rests the mouse on a row. */
    openText: { type: String, default: '' },
    /** (row) => whether it cannot be chosen, opened or selected. */
    rowDisabled: { type: Function, default: null },
    /** Each row ends with a button that takes it out; what it says, 'Quitar' by default. */
    removable: { type: Boolean, default: false },
    removeText: { type: String, default: '' },
    /** The key of the row that is open or was just seen. */
    current: { type: [String, Number], default: null },
    /** (row) => a tone ('danger', 'warning'…), or nothing. */
    rowTone: { type: Function, default: null },
    /** (row) => the lines it is made of, with the same columns, small under it. */
    details: { type: Function, default: null },
    /** Every other row is gray; with `details`, every other row with its lines. */
    striped: { type: Boolean, default: true },
    dense: { type: Boolean, default: false },
    /** Takes the height left in a column (ui-page, ui-app__content). */
    fill: { type: Boolean, default: false },
    bare: { type: Boolean, default: false },
    maxHeight: { type: String, default: '' },
  },
  emits: ['row-click', 'open', 'remove', 'sort', 'select', 'end'],
  setup(props, { emit, slots }) {
    onMounted(watchScrollbars);
    const write = (column, row) => {
      const value = row[column.key];
      if (typeof column.format === 'function') {
        return column.format(value, row, column);
      }
      return column.format ? writeValue({ value, format: column.format, decimals: column.decimals }) : value;
    };
    const list = computed(() => [...props.columns, ...(props.removable ? [{ key: REMOVE, label: '', fit: true }] : [])].map((column) => {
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
    const isOff = (row) => Boolean(props.rowDisabled && props.rowDisabled(row));
    const canUse = (row) => (props.clickable || props.openable) && !isOff(row);
    /** The ones that can be selected. */
    const keys = computed(() => props.rows.map((row, index) => (isOff(row) ? undefined : keyOf(row, index))).filter((key) => key !== undefined));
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

    /** A click on a link, a button or a field of the row is theirs, not the row's. */
    function onRow(name, isOn, row, event) {
      const control = event.target.closest('a, button, input, select, textarea, label');
      if (isOn && canUse(row) && !(control && event.currentTarget.contains(control))) {
        emit(name, row);
      }
    }

    /** How far from the last row, in pixels, more rows are asked for. */
    const NEAR_END = 300;

    return {
      onScroll({ target }) {
        if (target.scrollTop + target.clientHeight >= target.scrollHeight - NEAR_END) {
          emit('end');
        }
      },
      stripeOf: (index) => (props.striped && props.details && index % 2 === 0 ? 'ui-table__row--stripe' : null),
      t, REMOVE, slots, slotName, list, sorted, keyOf, keys, isAllSelected, isOff, canUse, onRow,
      focusable: computed(() => !props.clickable && !props.openable && !props.bare),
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
          canUse(row) ? 'ui-table__row--clickable' : '',
          isOff(row) ? 'ui-table__row--off' : '',
          tone ? `ui-table__row--toned ui-tone-${tone}` : '',
          props.selected.includes(key) || (props.current !== null && props.current === key) ? 'ui-table__row--selected' : '',
        ];
      },
      isSelected: (row, index) => props.selected.includes(keyOf(row, index)),
      sortBy(column) {
        const isSame = props.sort && props.sort.key === column.key;
        emit('sort', { key: column.key, direction: isSame && props.sort.direction === 'asc' ? 'desc' : 'asc' });
      },
      onEnter: (row, event) => onRow(props.openable ? 'open' : 'row-click', true, row, event),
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
