/* dist/index.d.ts: the types of src/types.d.ts and one for each component, from its props and the texts of the site. */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as api from '../site/content/api.js';
import { components } from '../dist/index.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const names = { String: 'string', Number: 'number', Boolean: 'boolean', Array: 'readonly any[]', Object: 'Record<string, any>', Function: '(...args: any[]) => any' };
const comment = (text) => `/** ${text.en.replace(/\*\//g, '*\\/')} */`;
const key = (name) => (/^[a-z]\w*$/i.test(name) ? name : `'${name}'`);

function typeOf(component, name, definition) {
  const exact = api.lookUp(api.types, component, name);
  if (exact) {
    return exact;
  }
  const values = api.lookUp(api.values, component, name);
  if (values) {
    return values.map((value) => `'${value}'`).join(' | ');
  }
  const type = [].concat(definition.type).map((item) => names[item.name]).map((item) => (item.includes('=>') ? `(${item})` : item)).join(' | ');
  return definition.default === null ? `${type} | null` : type;
}

function write(name, component) {
  const props = Object.entries(component.props || {}).map(([prop, definition]) => `  ${comment(api.lookUp(api.props, name, prop))}\n  ${key(prop)}${definition.required ? '' : '?'}: ${typeOf(name, prop, definition)};`);
  const events = [].concat(component.emits || []).map((event) => {
    const gives = event === 'update:modelValue' ? 'value: any' : api.lookUp(api.payloads, name, event) || '';
    return `  ${comment(api.lookUp(api.events, name, event))}\n  ${key(`on${event[0].toUpperCase()}${event.slice(1).replace(/-(\w)/g, (_, letter) => letter.toUpperCase())}`)}?: (${gives}) => any;`;
  });
  const slots = Object.entries(api.slots[name] || {}).map(([slot, text]) => (slot.includes('<key>') ? `  ${comment(text)}\n  [key: ${slot === '<key>' ? 'string' : `\`${slot.replace('<key>', '${string}')}\``}]: ((props: any) => any) | undefined;` : `  ${comment(text)}\n  ${key(slot)}?: (props: any) => any;`));
  return `export declare const ${name}: UiComponent<{\n${[...props, ...events].join('\n')}\n}, {\n${slots.join('\n')}\n}${name in api.exposed ? `, ${api.exposed[name]}` : ''}>;`;
}

const all = Object.entries(components);
const text = [
  (await readFile(`${root}src/types.d.ts`, 'utf8')).replace(/^\/\*.*\*\/\n/, ''),
  ...all.map(([name, component]) => write(name, component)),
  `/* The names in every template, once the app uses the plugin: app.use(Stylebook). */\ndeclare module 'vue' {\n  interface GlobalComponents {\n${all.map(([name]) => `    ${name}: typeof ${name};`).join('\n')}\n  }\n  interface ComponentCustomProperties {\n    $ui: { toast: typeof toast; confirm: typeof confirm; alert: typeof alert };\n  }\n}`,
].join('\n');
await writeFile(`${root}dist/index.d.ts`, `${text}\n`);
console.log(`dist/index.d.ts ${all.length} components`);
