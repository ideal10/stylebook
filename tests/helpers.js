import * as Vue from 'vue';
import { compileScript, parse } from 'vue/compiler-sfc';
import * as library from '@ideal10/stylebook';

export const { nextTick } = Vue;
export const settle = async (ms = 0) => {
  await new Promise((resolve) => { setTimeout(resolve, ms); });
  await nextTick();
};

/** Runs the page a developer of Financiero writes: the HTML with its template, and then its script. */
export function runPage(code, Stylebook = library) {
  const [, html, script] = code.match(/^([\s\S]*?)<script>([\s\S]*)<\/script>\s*$/);
  document.body.innerHTML = html;
  let app;
  const VueHere = { ...Vue, createApp: (...args) => { app = Vue.createApp(...args); return app; } };
  new Function('Vue', 'Stylebook', script)(VueHere, Stylebook);
  return { root: document.querySelector('#myapp'), app, unmount: () => app.unmount() };
}

/** Compiles and mounts the .vue file a developer of AMS writes. */
export function runSfc(code) {
  const { descriptor, errors } = parse(code, { filename: 'Example.vue' });
  if (errors.length > 0) {
    throw errors[0];
  }
  const { content } = compileScript(descriptor, { id: 'example', inlineTemplate: true });
  const body = content
    .replace(/import \{([^}]*)\} from ['"]([^'"]+)['"];?/g, (_, names, from) => `const {${names.replace(/ as /g, ': ')}} = modules[${JSON.stringify(from)}];`)
    .replace('export default', 'return');
  const component = new Function('modules', body)({ vue: Vue, '@ideal10/stylebook': library });
  const root = document.createElement('div');
  document.body.appendChild(root);
  const app = Vue.createApp(component);
  app.mount(root);
  return { root, app, unmount: () => app.unmount() };
}

const mounted = [];
/** Takes away what the tests before left on the page. */
export const unmountAll = () => mounted.splice(0).forEach((app) => app.unmount());

/** Mounts a template with some data, the short way. */
export function mount(template, { data = {}, ...options } = {}) {
  const root = document.createElement('div');
  document.body.appendChild(root);
  const app = Vue.createApp({ template, data: () => data, ...options });
  app.use(library.Stylebook, { locale: 'es', numberLocale: 'en-US' });
  const vm = app.mount(root);
  mounted.push(app);
  return { root, vm, app, unmount: () => app.unmount() };
}

export const press = (element, key, more = {}) => element.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...more }));
export function type(input, text) {
  input.value = text;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  return nextTick();
}
