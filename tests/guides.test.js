import { parse } from '@vue/compiler-dom';
import { describe, expect, it } from 'vitest';
import { components } from '@ideal10/stylebook';
import { version } from '../package.json';
import { icons } from '../src/icons/index.js';
import { localize } from '../site/content/text.js';
import { guides } from '../site/guides/index.js';

const pascal = (tag) => tag.replace(/(^|-)(\w)/g, (_, _dash, letter) => letter.toUpperCase());
const camel = (name) => name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase());

/** What a template asks of the library that the library does not have. */
function unknownIn(code) {
  const wrong = [];
  const walk = (node) => {
    if (node.tag?.startsWith('ui-')) {
      const component = components[pascal(node.tag)];
      const known = { prop: Object.keys(component?.props || {}), event: [].concat(component?.emits || []) };
      node.props.forEach((prop) => {
        const [kind, name] = prop.type === 6 ? ['prop', prop.name] : [{ bind: 'prop', on: 'event' }[prop.name], prop.arg?.content];
        if (!component || (kind === 'prop' && name !== 'class' && !known.prop.includes(camel(name)) && name !== 'type') || (kind === 'event' && !known.event.includes(name))) {
          wrong.push(`${node.tag} ${name}`);
        }
        if (name === 'icon' && prop.type === 6 && prop.value.content && !(prop.value.content in icons)) {
          wrong.push(`icon ${prop.value.content}`);
        }
      });
    }
    (node.children || []).forEach(walk);
  };
  walk(parse(localize(code, 'es')));
  return wrong;
}

describe.each(Object.entries(guides))('the guide %s', (name, guide) => {
  const blocks = guide.sections.flatMap((section) => section.blocks);
  it('shows only what the library has', () => {
    const codes = blocks.flatMap((block) => [block.check && block.code, block.compare?.after]).filter(Boolean);
    expect(codes.length).toBeGreaterThan(1);
    expect(codes.flatMap(unknownIn)).toEqual([]);
  });
  it('has every text in both languages', () => {
    const missing = [];
    const walk = (value) => {
      if (value && typeof value === 'object') {
        if ('es' in value && !(value.es && value.en)) {
          missing.push(value);
        }
        Object.values(value).forEach(walk);
      }
    };
    walk(guide);
    expect(missing).toEqual([]);
  });
  it('names only components that exist', () => {
    const named = [...JSON.stringify(guide).matchAll(/`(ui-[a-z-]+)`/g)].map(([, tag]) => tag).filter((tag) => !tag.endsWith('-') && !['ui-heading', 'ui-root', 'ui-toast'].includes(tag));
    expect(named.filter((tag) => !components[pascal(tag)])).toEqual([]);
  });
  if (name === 'updates') {
    it('reaches this version', () => {
      const [major, minor] = version.split('.');
      expect(guide.sections.some(({ title }) => title.es.endsWith(` a ${major}.${minor}`))).toBe(true);
    });
  }
});
