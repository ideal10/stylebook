<template>
  <div class="ui-form-status" role="status"><span v-if="dirty" class="ui-form-status__text"><ui-icon name="warning" />{{ t('unsaved') }}</span></div>
</template>

<script>
import { t } from '../lib/locale.js';
import UiIcon from './UiIcon.vue';

/** Says that a form has changes that are not saved, and nothing while it has none. <ui-page-title> brings it. */
export default {
  name: 'UiFormStatus',
  components: { UiIcon },
  props: { dirty: { type: Boolean, default: false } },
  setup: () => ({ t }),
};
</script>
