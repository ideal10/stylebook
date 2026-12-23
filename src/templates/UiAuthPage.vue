<template>
  <div class="ui-auth" data-ui-theme="portal" data-ui-density="comfortable">
    <main class="ui-auth__card">
      <header class="ui-auth__head"><p v-if="kicker" class="ui-auth__kicker">{{ kicker }}</p><h1 class="ui-auth__title">{{ title }}</h1></header>
      <div class="ui-auth__body">
        <img v-if="logo" class="ui-auth__logo" :src="logo" :alt="logoAlt">
        <p v-if="lead" class="ui-auth__lead">{{ lead }}</p>
        <ui-alert v-if="error" tone="danger" :message="error" />
        <slot>
          <form class="ui-auth__form" @submit.prevent="$emit('submit', { user: user, password: password })">
            <ui-input v-model="user" name="username" autocomplete="username" required :label="userLabel || t('user')" />
            <ui-input v-model="password" name="password" type="password" autocomplete="current-password" required :label="t('password')" />
            <ui-button type="submit" variant="primary" size="lg" block icon="login" :label="t('signIn')" :loading="loading" :disabled="user === '' || password === ''" />
          </form>
        </slot>
        <slot name="links" />
        <p v-if="foot" class="ui-auth__foot">{{ foot }}</p>
      </div>
    </main>
  </div>
</template>

<script>
import { ref } from 'vue';
import { t } from '../lib/locale.js';
import UiAlert from '../components/UiAlert.vue';
import UiButton from '../components/UiButton.vue';
import UiInput from '../components/UiInput.vue';

/** The sign-in page. It brings its own form, or takes the page's (one button for the shared sign-in, a password reset) in the slot. */
export default {
  name: 'UiAuthPage',
  components: { UiAlert, UiButton, UiInput },
  props: {
    title: { type: String, required: true },
    kicker: { type: String, default: 'IDEAL 10' },
    logo: { type: String, default: '' },
    logoAlt: { type: String, default: '' },
    lead: { type: String, default: '' },
    error: { type: String, default: '' },
    userLabel: { type: String, default: '' },
    foot: { type: String, default: '' },
    loading: { type: Boolean, default: false },
  },
  emits: ['submit'],
  setup: () => ({ t, user: ref(''), password: ref('') }),
};
</script>
