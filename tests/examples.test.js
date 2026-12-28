import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import { components } from '@ideal10/stylebook';
import { events, lookUp, props, slots } from '../site/content/api.js';
import { entries, groups } from '../site/content/index.js';
import { writeExamples } from '../site/examples.mjs';
import { runPage, runSfc, settle } from './helpers.js';

const examples = await writeExamples(groups);

describe.each(Object.entries(examples))('%s', (_name, example) => {
  /* What the two leave on the page, without the ids and what Vue leaves in it. */
  const clean = (root) => root.innerHTML.replace(/<!--[\s\S]*?-->/g, '').replace(/-v\d*-\d+/g, '').replace(/\s+/g, ' ').replace(/> | </g, (part) => part.trim());

  it('runs as a page with its template in the HTML and as a .vue file, and both draw the same', async () => {
    const page = runPage(example.options);
    await settle();
    const fromPage = clean(page.root);
    page.unmount();
    document.body.innerHTML = '';

    const sfc = runSfc(example.sfc);
    await settle();
    const fromSfc = clean(sfc.root);
    sfc.unmount();

    expect(fromPage.length).toBeGreaterThan(20);
    expect(fromSfc).toBe(fromPage);
  });
});

describe('the stylebook covers the library', () => {
  const internal = [];
  it('has an entry for every component', () => {
    const shown = entries.filter((entry) => !entry.screen).map((entry) => entry.component);
    expect(Object.keys(components).filter((name) => !shown.includes(name) && !internal.includes(name))).toEqual([]);
    expect(new Set(shown).size).toBe(shown.length);
  });

  it('explains every prop, event and slot', () => {
    const missing = [];
    Object.entries(components).forEach(([name, component]) => {
      Object.keys(component.props || {}).filter((prop) => !lookUp(props, name, prop)).forEach((prop) => missing.push(`${name}.${prop}`));
      [].concat(component.emits || []).filter((event) => !lookUp(events, name, event)).forEach((event) => missing.push(`${name} @${event}`));
      const folder = fs.existsSync(`src/components/${name}.vue`) ? 'components' : 'templates';
      const source = fs.readFileSync(`src/${folder}/${name}.vue`, 'utf8').split('<script>')[0];
      const told = Object.keys(slots[name] || {});
      const drawn = [...source.matchAll(/<slot\b((?:"[^"]*"|[^">])*)>/g)].map(([, attributes]) => {
        const bound = attributes.match(/:name="([^"]*)"/);
        if (bound) {
          return bound[1].match(/'(cell-|head-|panel-|detail-)'/)?.[1] ?? '<';
        }
        return attributes.match(/(?:^|\s)name="([^"]*)"/)?.[1] ?? 'default';
      });
      drawn.filter((slot) => !told.some((key) => key === slot || (/-$|^<$/.test(slot) && key.startsWith(slot)))).filter((slot) => !(['UiFormPage', 'UiSearchPage'].includes(name) && slot === '<')).forEach((slot) => missing.push(`${name} #${slot}`));
      told.filter((key) => !key.includes('<') && !drawn.includes(key)).forEach((key) => missing.push(`${name} #${key} is not in the component`));
    });
    expect(missing).toEqual([]);
  });

  it('says everything in both languages', () => {
    const missing = [];
    const walk = (value, path) => {
      if (value && typeof value === 'object') {
        if ('es' in value || 'en' in value) {
          if (!value.es || !value.en) {
            missing.push(path);
          }
          return;
        }
        Object.entries(value).forEach(([key, item]) => walk(item, `${path}.${key}`));
      }
    };
    walk(groups, 'groups');
    walk({ props, events, slots }, 'api');
    expect(missing).toEqual([]);
  });
});
