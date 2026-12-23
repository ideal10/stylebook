<template>
  <section v-if="rows.length" class="api">
    <h3 class="api__title">{{ title }}</h3>
    <div class="ui-table-wrap" tabindex="0" role="region" :aria-label="title">
      <table class="ui-table">
        <thead class="ui-table__head"><tr><th v-for="column in columns" :key="column" class="ui-table__th" scope="col">{{ column }}</th></tr></thead>
        <tbody class="ui-table__body">
          <tr v-for="row in rows" :key="row.name" class="ui-table__row">
            <td class="ui-table__td api__name"><code>{{ row.name }}</code><span v-if="row.required" class="api__required" :title="L('Obligatorio', 'Required')">*</span></td>
            <td v-if="row.type !== undefined" class="ui-table__td api__type"><code>{{ row.type }}</code></td>
            <td v-if="row.fallback !== undefined" class="ui-table__td api__type"><code v-if="row.fallback">{{ row.fallback }}</code></td>
            <td class="ui-table__td api__text"><rich-text :text="row.text" /></td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import RichText from './RichText.vue';
import { L } from './state.js';

defineProps({ title: { type: String, required: true }, columns: { type: Array, required: true }, rows: { type: Array, required: true } });
</script>
