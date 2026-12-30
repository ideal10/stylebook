<template>
  <article class="page">
    <header class="page__head">
      <p class="page__kicker">{{ guide.kicker }}</p>
      <h1 class="page__title">{{ L(guide.title) }}</h1>
      <p class="page__lead"><rich-text :text="L(guide.lead)" /></p>
    </header>
    <section v-for="section in guide.sections" :key="section.title.es">
      <h2 class="page__subtitle">{{ L(section.title) }}</h2>
      <template v-for="(block, index) in section.blocks" :key="index">
        <h3 v-if="block.label" class="page__label"><rich-text :text="L(block.label)" /></h3>
        <p v-if="block.text"><rich-text :text="L(block.text)" /></p>
        <ul v-if="block.list" class="page__list"><li v-for="item in block.list" :key="item.es"><rich-text :text="L(item)" /></li></ul>
        <code-block v-if="block.code" :code="localize(block.code, settings.lang)" />
        <div v-if="block.compare" class="compare">
          <div v-for="side in sides" :key="side.key"><p class="compare__name">{{ L(side.name) }}</p><code-block :code="localize(block.compare[side.key], settings.lang)" /></div>
        </div>
        <div v-if="block.table" class="page__table"><table class="ui-table">
          <thead class="ui-table__head"><tr><th v-for="name in block.table.head" :key="name.es" scope="col" class="ui-table__th">{{ L(name) }}</th></tr></thead>
          <tbody class="ui-table__body"><tr v-for="row in block.table.rows" :key="row[0].es"><td v-for="(cell, position) in row" :key="position" class="ui-table__td"><rich-text :text="L(cell)" /></td></tr></tbody>
        </table></div>
        <div v-if="block.advice" class="advice">
          <section class="advice__box ui-tone-success"><h3 class="advice__title"><ui-icon name="check" />{{ L('Haga', 'Do') }}</h3><ul><li v-for="item in block.advice.good" :key="item.es"><rich-text :text="L(item)" /></li></ul></section>
          <section class="advice__box ui-tone-danger"><h3 class="advice__title"><ui-icon name="close" />{{ L('Evite', 'Avoid') }}</h3><ul><li v-for="item in block.advice.bad" :key="item.es"><rich-text :text="L(item)" /></li></ul></section>
        </div>
      </template>
    </section>
  </article>
</template>

<script setup>
import CodeBlock from '../CodeBlock.vue';
import { localize, x } from '../content/text.js';
import RichText from '../RichText.vue';
import { L, settings } from '../state.js';

/** A guide of site/guides: sections made of blocks, each with a label, text, list, code, compare, table or advice. */
defineProps({ guide: { type: Object, required: true } });
const sides = [{ key: 'before', name: x('Antes', 'Before') }, { key: 'after', name: x('Ahora', 'Now') }];
</script>
