<template>
  <nav class="ui-pagination" :aria-label="t('pagination')">
    <span class="ui-pagination__summary"><template v-if="total !== null">{{ t('results', total) }} · </template>{{ t('page', page, pages) }}</span>
    <ul v-if="pages > 1" class="ui-pagination__pages">
      <li class="ui-pagination__item"><button type="button" class="ui-pagination__page" :disabled="page <= 1" :aria-label="t('first')" :title="t('first')" @click="go(1)"><ui-icon name="first" size="sm" /></button></li>
      <li class="ui-pagination__item"><button type="button" class="ui-pagination__page" :disabled="page <= 1" :aria-label="t('previous')" :title="t('previous')" @click="go(page - 1)"><ui-icon name="chevron-left" size="sm" /></button></li>
      <li v-for="number in around" :key="number" class="ui-pagination__item"><button type="button" class="ui-pagination__page" :class="number === page ? 'ui-pagination__page--active' : null" :aria-label="t('goToPage', number)" :aria-current="number === page ? 'page' : null" @click="go(number)">{{ number }}</button></li>
      <li class="ui-pagination__item"><button type="button" class="ui-pagination__page" :disabled="page >= pages" :aria-label="t('next')" :title="t('next')" @click="go(page + 1)"><ui-icon name="chevron-right" size="sm" /></button></li>
      <li class="ui-pagination__item"><button type="button" class="ui-pagination__page" :disabled="page >= pages" :aria-label="t('last')" :title="t('last')" @click="go(pages)"><ui-icon name="last" size="sm" /></button></li>
    </ul>
    <label v-if="perPage !== null" class="ui-pagination__size"><span class="ui-pagination__size-label">{{ t('perPage') }}</span>
      <select class="ui-control ui-control--sm" :value="perPage" @change="$emit('per-page', Number($event.target.value))"><option v-for="size in perPageOptions" :key="size" :value="size" :selected="size === perPage">{{ size || t('all') }}</option></select>
    </label>
  </nav>
</template>

<script>
import { computed } from 'vue';
import { t } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';

/** Emits `change` with the page and `per-page` with the size. Draws up to five pages around the current one. The size 0 is all the rows. */
export default {
  name: 'UiPagination',
  components: { UiIcon },
  props: {
    page: { type: Number, required: true },
    pages: { type: Number, required: true },
    total: { type: Number, default: null },
    perPage: { type: Number, default: null },
    perPageOptions: { type: Array, default: () => [25, 50, 100, 250] },
  },
  emits: ['change', 'per-page'],
  setup(props, { emit }) {
    return {
      t,
      around: computed(() => {
        const start = Math.max(1, Math.min(props.page - 2, props.pages - 4));
        return Array.from({ length: Math.min(props.pages, start + 4) - start + 1 }, (_, index) => start + index);
      }),
      go(page) {
        if (page !== props.page && page >= 1 && page <= props.pages) {
          emit('change', page);
        }
      },
    };
  },
};
</script>
