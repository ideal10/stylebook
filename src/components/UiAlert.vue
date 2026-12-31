<template>
  <div v-if="!isClosed" class="ui-alert" :class="['ui-tone-' + tone, { 'ui-alert--hint': hint }]" :role="tone === 'danger' ? 'alert' : 'status'">
    <ui-icon v-if="shownIcon" class="ui-alert__icon" :name="shownIcon" />
    <div class="ui-alert__content"><strong v-if="title" class="ui-alert__title">{{ title }}</strong><slot>{{ message }}</slot></div>
    <div v-if="slots.actions" class="ui-alert__actions"><slot name="actions" /></div>
    <button v-if="dismissible" type="button" class="ui-close" :aria-label="t('close')" @click="close"><ui-icon name="close" size="sm" /></button>
  </div>
</template>

<script>
import { computed, ref } from 'vue';
import { t } from '../lib/locale.js';
import { toneIcons, toneProp } from '../lib/tones.js';
import UiIcon from './UiIcon.vue';

/** A note on the page: what can be done here (`warning`), why something cannot be (`danger`), how it went. The amber one is slim and has no icon, as the notes of Financiero. */
export default {
  name: 'UiAlert',
  components: { UiIcon },
  props: {
    tone: { ...toneProp, default: 'info' },
    title: { type: String, default: '' },
    message: { type: String, default: '' },
    icon: { type: String, default: '' },
    /** The note says how the page works: in italics. */
    hint: { type: Boolean, default: false },
    dismissible: { type: Boolean, default: false },
  },
  emits: ['close'],
  setup(props, { emit, slots }) {
    const isClosed = ref(false);
    const shownIcon = computed(() => {
      if (props.icon) {
        return props.icon === 'none' ? '' : props.icon;
      }
      return props.tone === 'warning' ? '' : toneIcons[props.tone];
    });
    return {
      t, slots, shownIcon, isClosed,
      close() {
        isClosed.value = true;
        emit('close');
      },
    };
  },
};
</script>
