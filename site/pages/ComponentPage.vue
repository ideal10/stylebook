<template>
  <article class="page">
    <header class="page__head">
      <p v-if="!entry.screen" class="page__kicker">{{ entry.kind === 'function' ? entry.component + '()' : entry.component }}</p>
      <h1 class="page__title">{{ L(entry.title) }}</h1>
      <p class="page__lead"><rich-text :text="L(entry.summary)" /></p>
    </header>

    <div v-if="entry.use || entry.avoid" class="advice">
      <div v-if="entry.use" class="advice__box ui-tone-success"><h2 class="advice__title"><ui-icon name="check" />{{ L('Cuándo y cómo', 'When and how') }}</h2><ul><li v-for="(item, index) in entry.use" :key="index"><rich-text :text="L(item)" /></li></ul></div>
      <div v-if="entry.avoid" class="advice__box ui-tone-danger"><h2 class="advice__title"><ui-icon name="ban" />{{ L('Evite', 'Avoid') }}</h2><ul><li v-for="(item, index) in entry.avoid" :key="index"><rich-text :text="L(item)" /></li></ul></div>
    </div>

    <example v-for="item in entry.examples" :key="entry.component + item.id" :entry="entry" :example="item" />

    <api-table :title="L('Atributos', 'Props')" :columns="[L('Nombre', 'Name'), L('Tipo', 'Type'), L('Si falta', 'Default'), L('Para qué', 'What for')]" :rows="props" />
    <p v-if="hasField" class="example__note">{{ L('Lo demás que se le ponga (name, autocomplete, maxlength…) pasa al control; class y style, al campo completo.', 'Anything else put on it (name, autocomplete, maxlength…) goes to the control; class and style, to the whole field.') }}</p>
    <api-table :title="L('Eventos', 'Events')" :columns="[L('Nombre', 'Name'), L('Cuándo', 'When')]" :rows="events" />
    <api-table :title="L('Ranuras', 'Slots')" :columns="[L('Nombre', 'Name'), L('Qué va', 'What goes in it')]" :rows="slots" />
  </article>
</template>

<script setup>
import { computed } from 'vue';
import { components } from '@ideal10/stylebook';
import ApiTable from '../ApiTable.vue';
import Example from '../Example.vue';
import RichText from '../RichText.vue';
import * as api from '../content/api.js';
import { L } from '../state.js';

const { entry } = defineProps({ entry: { type: Object, required: true } });
const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
const component = computed(() => components[entry.component] || {});
const hasField = computed(() => component.value.inheritAttrs === false && 'hint' in (component.value.props || {}));

function typeOf(name, definition) {
  const values = api.lookUp(api.values, entry.component, name);
  if (values) {
    return values.filter(Boolean).join(' | ');
  }
  return [].concat(definition.type).map((type) => ({ [String]: 'text', [Number]: 'number', [Boolean]: 'yes', [Array]: 'list', [Object]: 'object', [Function]: 'function' })[type]).map((key) => ({ text: L('texto', 'text'), number: L('número', 'number'), yes: L('sí o no', 'yes or no'), list: L('lista', 'list'), object: L('objeto', 'object'), function: L('función', 'function') })[key]).join(' | ');
}
function fallbackOf(definition) {
  const value = typeof definition.default === 'function' ? definition.default() : definition.default;
  if (definition.required || value === undefined || value === null || value === '') {
    return '';
  }
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

const props = computed(() => Object.entries(component.value.props || {}).map(([name, definition]) => ({
  name: name === 'modelValue' ? 'v-model' : kebab(name), type: typeOf(name, definition), fallback: fallbackOf(definition), required: definition.required, text: L(api.lookUp(api.props, entry.component, name)),
})));
const events = computed(() => [].concat(component.value.emits || []).filter((name) => name !== 'update:modelValue').map((name) => ({ name: `@${name}`, text: L(api.lookUp(api.events, entry.component, name)) })));
const slots = computed(() => Object.entries(api.slots[entry.component] || {}).map(([name, text]) => ({ name: name === 'default' ? L('(el contenido)', '(the content)') : `#${name}`, text: L(text) })));
</script>
