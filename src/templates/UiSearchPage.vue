<template>
  <div class="ui-page">
    <ui-page-title v-if="title" :title="title" :icon="icon"><template v-if="slots.actions" #actions><slot name="actions" /></template></ui-page-title>
    <slot name="note" />
    <ui-filters v-model="isFolded" :loading="loading" @search="$emit('search')" @clear="$emit('clear')">
      <slot name="filters" />
      <template #more>
        <ui-segmented v-if="statuses.length" :model-value="status" :options="statuses" :aria-label="t('status')" @update:modelValue="$emit('status', $event)" />
        <slot name="more-filters" />
      </template>
    </ui-filters>
    <div class="ui-page__results">
      <h2 class="ui-page__title">{{ resultsTitle || t('results', total === null ? rows.length : total) }}</h2>
      <slot name="summary"><ui-legend v-if="legend.length" :items="legend" /></slot>
    </div>
    <slot name="results">
      <ui-table fill :dense="dense" :columns="columns" :rows="rows" :row-key="rowKey" :loading="loading" :sort="sort" :totals="totals" :row-tone="rowTone" :current="current" :empty="empty" :caption="title" :openable="openable" @sort="$emit('sort', $event)" @open="$emit('open', $event)" @end="$emit('end')">
        <template v-for="name in cells" #[name]="cell"><slot :name="name" v-bind="cell" /></template>
      </ui-table>
    </slot>
    <ui-pagination v-if="pages > 0" :page="page" :pages="pages" :per-page="perPage" :per-page-options="perPageOptions" @change="$emit('page', $event)" @per-page="$emit('per-page', $event)" />
  </div>
</template>

<script>
import { ref } from 'vue';
import { t } from '../lib/locale.js';
import UiFilters from '../components/UiFilters.vue';
import UiLegend from '../components/UiLegend.vue';
import UiPageTitle from '../components/UiPageTitle.vue';
import UiPagination from '../components/UiPagination.vue';
import UiSegmented from '../components/UiSegmented.vue';
import UiTable from '../components/UiTable.vue';

/**
 * A Buscar screen: title, filters, statuses with how many there are in each,
 * results and pages. A double click opens a row. The page owns the data; this draws it and says what was
 * asked. `cell-<key>` slots go on to the table.
 */
export default {
  name: 'UiSearchPage',
  components: { UiFilters, UiLegend, UiPageTitle, UiPagination, UiSegmented, UiTable },
  props: {
    title: { type: String, default: '' },
    /** The one of <ui-page-title>. */
    icon: { type: String, default: 'receipt' },
    loading: { type: Boolean, default: false },
    /** [{value, label, count}] */
    statuses: { type: Array, default: () => [] },
    status: { type: [String, Number], default: '' },
    legend: { type: Array, default: () => [] },
    resultsTitle: { type: String, default: '' },
    total: { type: Number, default: null },
    columns: { type: Array, default: () => [] },
    rows: { type: Array, default: () => [] },
    rowKey: { type: [String, Function], default: 'id' },
    rowTone: { type: Function, default: null },
    current: { type: [String, Number], default: null },
    openable: { type: Boolean, default: true },
    dense: { type: Boolean, default: false },
    sort: { type: Object, default: null },
    totals: { type: Object, default: null },
    empty: { type: String, default: '' },
    page: { type: Number, default: 1 },
    pages: { type: Number, default: 0 },
    perPage: { type: Number, default: null },
    /** The sizes to choose from; 0 is all the rows. */
    perPageOptions: { type: Array, default: () => [25, 50, 100, 250] },
  },
  emits: ['search', 'clear', 'status', 'sort', 'open', 'end', 'page', 'per-page'],
  setup(_props, { slots }) {
    return { t, slots, isFolded: ref(false), cells: Object.keys(slots).filter((name) => /^(cell|head)-/.test(name)) };
  },
};
</script>
