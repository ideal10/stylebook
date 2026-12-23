<template>
  <ui-status :tone="dirty ? 'warning' : tone" :pulse="dirty" :label="text" />
</template>

<script>
import { computed } from 'vue';
import { t } from '../lib/locale.js';
import UiStatus from './UiStatus.vue';

/** Whether a form creates or edits, and whether it has changes that are not saved. */
export default {
  name: 'UiFormStatus',
  components: { UiStatus },
  props: {
    mode: { type: String, default: 'creating', validator: (value) => ['creating', 'editing', 'open', 'closed'].includes(value) },
    dirty: { type: Boolean, default: false },
  },
  setup(props) {
    return {
      tone: computed(() => ({ creating: 'success', editing: 'info', open: 'success', closed: 'danger' })[props.mode]),
      text: computed(() => (props.dirty ? `${t(props.mode)} · ${t('unsaved')}` : t(props.mode))),
    };
  },
};
</script>
