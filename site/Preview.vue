<template>
  <div ref="host" class="preview"></div>
</template>

<script setup>
import { createApp, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Stylebook } from '@ideal10/stylebook';
import code from 'virtual:examples';
import logo from './assets/logo_ideal.jpeg';
import { settings } from './state.js';

/** Runs the code of an example as an app of its own, the same code that is shown; only the logo, a file of the app, is put in its place. */
const props = defineProps({ name: { type: String, required: true } });
const host = ref(null);
let app = null;

function stop() {
  if (app) {
    app.unmount();
    app = null;
  }
}
function run() {
  stop();
  const example = code[`${props.name}/${settings.lang}`];
  app = createApp({ ...new Function(`return ${example.component}`)(), template: example.template.replaceAll('/assets/img/logo_ideal.jpeg', logo) });
  app.use(Stylebook, { locale: settings.lang });
  app.mount(host.value);
}
onMounted(run);
watch(() => [props.name, settings.lang], run);
onBeforeUnmount(stop);
defineExpose({ run });
</script>
