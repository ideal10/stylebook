<template>
  <form class="ui-page" novalidate @submit.prevent="$emit('submit')">
    <ui-document-header :title="title" :section="section" :icon="icon" :action="action" :number="number" :last-number="lastNumber" :status="status" :data="data" @go="$emit('go', $event)" />
    <div v-if="note || slots.note || mode" class="ui-page__bar">
      <ui-alert v-if="note || slots.note" :tone="noteTone"><slot name="note">{{ note }}</slot></ui-alert>
      <ui-form-status v-if="mode" :mode="mode" :dirty="dirty" />
    </div>
    <div class="ui-page__body">
      <slot name="top" />
      <ui-panels :single="!slots.aside"><div class="ui-page__column"><slot /></div><div v-if="slots.aside" class="ui-page__column"><slot name="aside" /></div></ui-panels>
      <slot name="bottom" />
    </div>
    <footer v-if="slots.footer" class="ui-page__footer"><slot name="footer" /></footer>
  </form>
</template>

<script>
import UiAlert from '../components/UiAlert.vue';
import UiDocumentHeader from '../components/UiDocumentHeader.vue';
import UiFormStatus from '../components/UiFormStatus.vue';
import UiPanels from '../components/UiPanels.vue';

/**
 * A Crear, Editar or Ver screen: the header, a note that says what can be
 * done, whether there are changes to save, and the panels. The form goes in
 * the default slot and its summary in `aside`; long tables go in `bottom`.
 */
export default {
  name: 'UiFormPage',
  components: { UiAlert, UiDocumentHeader, UiFormStatus, UiPanels },
  props: {
    title: { type: String, required: true },
    section: { type: String, default: '' },
    icon: { type: String, default: 'receipt' },
    action: { type: String, default: '' },
    number: { type: Number, default: null },
    lastNumber: { type: Number, default: 0 },
    status: { type: Object, default: null },
    data: { type: Array, default: () => [] },
    note: { type: String, default: '' },
    noteTone: { type: String, default: 'warning' },
    /** 'creating', 'editing', 'open', 'closed', or '' to leave the state out. */
    mode: { type: String, default: '' },
    dirty: { type: Boolean, default: false },
  },
  emits: ['submit', 'go'],
  setup: (_props, { slots }) => ({ slots }),
};
</script>
