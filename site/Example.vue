<template>
  <section :id="anchor" class="example">
    <header class="example__head">
      <h3 class="example__title"><a :href="`#/c/${entry.component}/${example.id}`">{{ L(example.title) }}</a></h3>
      <div class="example__tools">
        <ui-segmented v-if="entry.frame && tab === 'view'" v-model="width" :aria-label="L('Ancho', 'Width')" :options="widths" />
        <ui-segmented v-if="!bare" v-model="tab" :aria-label="L('Ver', 'View')" :options="tabs" />
        <ui-button size="sm" variant="ghost" icon="refresh" icon-only :label="L('Empezar de nuevo', 'Start again')" @click="again" />
        <ui-button v-if="entry.frame" size="sm" variant="ghost" icon="external" icon-only :label="L('Abrir sola', 'Open alone')" :href="frame" target="_blank" />
      </div>
    </header>
    <p v-if="example.note" class="example__note"><rich-text :text="L(example.note)" /></p>
    <div v-show="tab === 'view'" class="example__stage" :class="entry.frame ? 'example__stage--frame' : null">
      <iframe v-if="entry.frame" :key="frame + count" class="example__frame" :src="frame" :title="L(example.title)" :style="{ width: width + (width === '100' ? '%' : 'px'), height: example.height + 'px' }" loading="lazy"></iframe>
      <preview v-else ref="preview" :name="name" />
    </div>
    <code-block v-if="tab !== 'view'" :code="code[`${name}/${settings.lang}`][tab]" />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue';
import code from 'virtual:examples';
import CodeBlock from './CodeBlock.vue';
import Preview from './Preview.vue';
import RichText from './RichText.vue';
import { L, query, settings } from './state.js';

const props = defineProps({ entry: { type: Object, required: true }, example: { type: Object, required: true }, bare: { type: Boolean, default: false } });
const tab = ref('view');
const width = ref('100');
const preview = ref(null);
const count = ref(0);

const name = computed(() => `${props.entry.component}/${props.example.id}`);
const anchor = computed(() => name.value.replace('/', '-'));
const frame = computed(() => `#/frame/${name.value}?${query.value}`);
const tabs = computed(() => [{ value: 'view', label: L('Vista', 'Preview') }, { value: 'sfc', label: '.vue (AMS)' }, { value: 'options', label: 'JS / PHP (Financiero)' }]);
const widths = computed(() => [{ value: '100', label: L('Todo', 'Full') }, { value: '768', label: '768' }, { value: '390', label: L('Teléfono', 'Phone') }]);

function again() {
  tab.value = 'view';
  count.value++;
  preview.value?.run();
}
</script>
