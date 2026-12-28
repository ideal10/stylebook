<template>
  <div class="ui-portal-page" data-ui-density="normal">
    <slot name="navbar" />
    <section v-if="title" class="ui-portal-page__hero"><div class="ui-portal-page__inner"><p v-if="kicker" class="ui-portal-page__kicker">{{ kicker }}</p><h1 class="ui-portal-page__title">{{ title }}</h1><p v-if="lead" class="ui-portal-page__lead">{{ lead }}</p><slot name="hero" /></div></section>
    <main class="ui-portal-page__inner ui-portal-page__main"><slot /></main>
    <slot name="footer" />
  </div>
</template>

<script>
/** A page for citizens: public bar, a heading and the content, with the portal look and the normal sizes, whatever the density of the app. */
export default {
  name: 'UiPortalPage',
  props: { kicker: { type: String, default: '' }, title: { type: String, default: '' }, lead: { type: String, default: '' } },
};
</script>
