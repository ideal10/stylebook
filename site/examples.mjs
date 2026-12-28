/*
 * Writes the code of every example in both languages and both ways of using
 * Vue here:
 *
 *   options: a page with Vue from a script and the template in the page, as
 *            in Financiero (Options API)
 *   sfc:     a .vue file with <script setup>, as in AMS
 *
 * The preview runs the `options` code itself, and the tests run the two.
 */
import { format } from 'prettier';
import { localize } from './content/text.js';

const camel = (name) => name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());
const quote = (text) => JSON.stringify(text);

/** L('español', 'English') in the code of a method, turned into the text of one language. */
const localizeCode = (code, lang) => code.replace(/\bL\(\s*'((?:[^'\\]|\\.)*)',\s*'((?:[^'\\]|\\.)*)'\s*\)/g, (_, es, en) => `'${lang === 'es' ? es : en}'`);

function toSource(value) {
  if (Array.isArray(value)) {
    return `[${value.map(toSource).join(', ')}]`;
  }
  if (typeof value === 'function') {
    return value.toString();
  }
  if (value !== null && typeof value === 'object') {
    return `{ ${Object.entries(value).filter(([, item]) => item !== undefined).map(([key, item]) => `${/^[a-z_$][\w$]*$/i.test(key) ? key : quote(key)}: ${toSource(item)}`).join(', ')} }`;
  }
  return JSON.stringify(value);
}

const pretty = (code, parser) => format(code, {
  parser, singleQuote: true, tabWidth: 4, printWidth: 110, htmlWhitespaceSensitivity: 'ignore', vueIndentScriptAndStyle: false, bracketSameLine: false,
});

function options(example, lang, template) {
  const L = (es, en) => (lang === 'es' ? es : en);
  const data = example.data ? example.data(L) : null;
  const block = (name) => (example[name] ? `${name}: { ${Object.values(example[name]).map((fn) => localizeCode(fn.toString(), lang)).join(', ')} },` : '');
  const component = `{ ${data ? `data() { return ${toSource(data)}; },` : ''} ${block('computed')} ${block('methods')} }`;
  return {
    component,
    code: `<div id="myapp" v-cloak>\n${template}\n</div>\n\n<script>\nVue.createApp(${component}).use(Stylebook).mount('#myapp');\n</script>`,
  };
}

function sfc(example, lang, template) {
  const L = (es, en) => (lang === 'es' ? es : en);
  const data = example.data ? example.data(L) : {};
  const methods = Object.entries(example.methods || {});
  const computed = Object.entries(example.computed || {});
  const code = [...methods, ...computed].map(([, fn]) => localizeCode(fn.toString(), lang)).join('\n');
  const isChanged = (key) => new RegExp(`\\bthis\\.${key} = `).test(code) || new RegExp(`(v-model="${key}"|(["; ]|^)${key} = )`).test(template) || new RegExp(`v-model="${key}\\b`).test(template);
  /* `live` names what changes from the inside, such as a row of a list. */
  const refs = Object.keys(data).filter((key) => isChanged(key) || example.live?.includes(key));
  const services = new Set();
  const loose = new Set();
  const names = new Set([...methods, ...computed].map(([name]) => name));

  const body = (fn) => localizeCode(fn.toString(), lang)
    .replace(/this\.\$ui\.(\w+)/g, (_, name) => { services.add(name); return name; })
    .replace(/this\.([\w$]+)/g, (_, name) => {
      if (refs.includes(name) || (example.computed && name in example.computed)) {
        return `${name}.value`;
      }
      if (!(name in data) && !names.has(name)) {
        loose.add(name);
      }
      return name;
    });
  const lines = [
    ...methods.map(([, fn]) => body(fn).replace(/^(async )?/, (_, isAsync) => `${isAsync || ''}function `)),
  ];
  const derived = computed.map(([name, fn]) => `const ${name} = computed(() => ${body(fn).replace(/^\w+\(\) /, '')});`);
  const state = Object.entries(data).map(([key, value]) => `const ${key} = ${refs.includes(key) ? `ref(${toSource(value)})` : toSource(value)};`);

  const used = new Set();
  const pascal = template.replace(/<(\/?)ui-([a-z-]+)/g, (_, slash, name) => {
    const component = `Ui${camel(`-${name}`)}`;
    used.add(component);
    return `<${slash}${component}`;
  }).replace(/<(Ui\w+)((?:"[^"]*"|[^">])*)><\/\1>/g, '<$1$2 />').replace(/#cell-status-name/g, '#cell-statusName');
  const vue = [refs.length ? 'ref' : '', derived.length ? 'computed' : ''].filter(Boolean).sort();
  const script = [
    vue.length ? `import { ${vue.join(', ')} } from 'vue';` : '',
    `import { ${[...services, ...[...used].sort()].join(', ')} } from '@ideal10/stylebook';`,
    '',
    ...state,
    ...[...loose].map((name) => `let ${name};`),
    ...derived.flatMap((line) => ['', line]),
    ...lines.flatMap((line) => ['', line]),
  ].filter((line, index) => line !== '' || index > 0).join('\n');
  return `<script setup>\n${script}\n</script>\n\n<template>\n${template.trim().startsWith('<') ? pascal : `<p>${pascal}</p>`}\n</template>\n`;
}

/** {component, template, options, sfc} of an example in one language. */
export async function writeExample(example, lang) {
  const template = localize(example.template, lang);
  const page = options(example, lang, template);
  const [html, vue] = await Promise.all([pretty(page.code, 'html'), pretty(sfc(example, lang, template), 'vue')]);
  return { template, component: page.component, options: html.trim(), sfc: vue.trim() };
}

/** Every example, by `Component/id/lang`. */
export async function writeExamples(groups) {
  const all = groups.flatMap((group) => group.items.flatMap((item) => item.examples.flatMap((example) => ['es', 'en'].map(async (lang) => [`${item.component}/${example.id}/${lang}`, await writeExample(example, lang)]))));
  return Object.fromEntries(await Promise.all(all));
}
