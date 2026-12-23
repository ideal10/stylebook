<template>
  <div class="ui-toaster" aria-live="polite">
    <transition-group name="ui-slide" tag="div" class="ui-toaster__list">
      <div v-for="item in toasts" :key="item.id" class="ui-toast" :class="'ui-tone-' + item.tone" :role="item.tone === 'danger' ? 'alert' : 'status'" @mouseenter="hold(item)" @mouseleave="release(item)">
        <ui-icon class="ui-toast__icon" :name="toneIcons[item.tone]" />
        <div class="ui-toast__content"><strong v-if="item.title" class="ui-toast__title">{{ item.title }}</strong>{{ item.message }}
          <a v-if="item.action" class="ui-link" :href="item.action.href">{{ item.action.label }}</a>
        </div>
        <button type="button" class="ui-close" :aria-label="t('close')" @click="dismiss(item.id)"><ui-icon name="close" size="sm" /></button>
      </div>
    </transition-group>
  </div>
</template>

<script>
import { t } from '../lib/locale.js';
import { dismiss, hold, release, toasts } from '../lib/toasts.js';
import { toneIcons } from '../lib/tones.js';
import UiIcon from './UiIcon.vue';

/** Where the toasts show. toast() puts one on the page by itself; place it by hand only to move it. */
export default {
  name: 'UiToaster',
  components: { UiIcon },
  setup: () => ({ t, toneIcons, toasts, dismiss, hold, release }),
};
</script>
