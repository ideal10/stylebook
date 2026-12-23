<template>
  <div class="ui-tabs">
    <div class="ui-tabs__list" role="tablist" :aria-label="label || null" @keydown="onKeydown">
      <button v-for="tab in tabs" :id="uid + '-tab-' + tab.key" :key="tab.key" type="button" role="tab" class="ui-tabs__tab" :class="{ 'ui-tabs__tab--active': tab.key === current, 'ui-tabs__tab--error': tab.error }" :aria-selected="tab.key === current ? 'true' : 'false'" :aria-controls="uid + '-panel-' + tab.key" :tabindex="tab.key === current ? 0 : -1" :disabled="tab.disabled" @click="$emit('update:modelValue', tab.key)">
        <ui-icon v-if="tab.error || tab.icon" :name="tab.error ? 'error' : tab.icon" /><span class="ui-tabs__text">{{ tab.label }}</span><span v-if="tab.count !== undefined" class="ui-count">{{ tab.count }}</span>
      </button>
    </div>
    <div v-for="tab in tabs" v-show="tab.key === current" :id="uid + '-panel-' + tab.key" :key="'p-' + tab.key" class="ui-tabs__panel" role="tabpanel" :aria-labelledby="uid + '-tab-' + tab.key">
      <slot v-if="!lazy || tab.key === current" :name="slotName(slots, 'panel-', tab.key)" :tab="tab" />
    </div>
  </div>
</template>

<script>
import { computed } from 'vue';
import { moveChoice } from '../lib/choices.js';
import { nextId } from '../lib/instance.js';
import { slotName } from '../lib/slots.js';
import UiIcon from './UiIcon.vue';

/**
 * tabs: {key, label, icon, count, error, disabled}. The slot `panel-<key>`
 * holds each one. They all stay in the page, so a form keeps what was typed;
 * `lazy` draws only the open one.
 */
export default {
  name: 'UiTabs',
  components: { UiIcon },
  props: {
    modelValue: { type: String, default: '' },
    tabs: { type: Array, required: true },
    label: { type: String, default: '' },
    lazy: { type: Boolean, default: false },
  },
  emits: ['update:modelValue'],
  setup(props, { emit, slots }) {
    return {
      slots,
      slotName,
      uid: nextId('ui-tabs'),
      current: computed(() => props.modelValue || (props.tabs[0] ? props.tabs[0].key : '')),
      onKeydown: (event) => moveChoice(event, (index) => emit('update:modelValue', props.tabs[index].key)),
    };
  },
};
</script>
