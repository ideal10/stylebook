<template>
  <div v-if="!isClosed" class="ui-alert" :class="'ui-tone-' + tone" :role="tone === 'danger' ? 'alert' : 'status'">
    <ui-icon v-if="icon !== 'none'" class="ui-alert__icon" :name="icon || toneIcons[tone]" />
    <div class="ui-alert__content"><strong v-if="title" class="ui-alert__title">{{ title }}</strong><slot>{{ message }}</slot></div>
    <div v-if="slots.actions" class="ui-alert__actions"><slot name="actions" /></div>
    <button v-if="dismissible" type="button" class="ui-close" :aria-label="t('close')" @click="close"><ui-icon name="close" size="sm" /></button>
  </div>
</template>

<script>
import { ref } from 'vue';
import { t } from '../lib/locale.js';
import { toneIcons, toneProp } from '../lib/tones.js';
import UiIcon from './UiIcon.vue';

/** A note on the page: what can be done here (`warning`), why something cannot be (`danger`), how it went. */
export default {
  name: 'UiAlert',
  components: { UiIcon },
  props: {
    tone: { ...toneProp, default: 'info' },
    title: { type: String, default: '' },
    message: { type: String, default: '' },
    icon: { type: String, default: '' },
    dismissible: { type: Boolean, default: false },
  },
  emits: ['close'],
  setup(_props, { emit, slots }) {
    const isClosed = ref(false);
    return {
      t, slots, toneIcons, isClosed,
      close() {
        isClosed.value = true;
        emit('close');
      },
    };
  },
};
</script>
