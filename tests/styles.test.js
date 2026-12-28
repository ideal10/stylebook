import fs from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { mount, settle, unmountAll } from './helpers.js';

const read = (file) => fs.readFileSync(`src/css/${file}`, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
/** The variables of every rule one of whose selectors is asked for, in the order of the sheet. */
function values(...asked) {
  const found = {};
  [...read('tokens.css').matchAll(/([^{}]+)\{([^{}]*)\}/g)].forEach(([, selectors, body]) => {
    if (selectors.split(',').some((selector) => asked.includes(selector.trim()))) {
      [...body.matchAll(/(--ui-[\w-]+):\s*([^;]+);/g)].forEach(([, name, value]) => { found[name.slice(5)] = value.trim(); });
    }
  });
  return found;
}
function light(hex) {
  const [r, g, b] = hex.match(/[\da-f]{2}/gi).map((part) => parseInt(part, 16) / 255).map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (one, other) => {
  const [low, high] = [light(one), light(other)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
};

const pairs = [
  /* The hovered main button is light: its text is ink, set in components/look.css. */
  ['#0f172a', 'primary-hover'],
  ['ink', 'surface'], ['text', 'surface'], ['muted', 'surface'], ['subtle', 'surface'], ['subtle', 'sunken'], ['muted', 'page'], ['muted', 'neutral-soft'],
  ['head-text', 'head-bg'], ['primary-strong', 'primary-soft'], ['primary-strong', 'primary-tint'], ['primary-text', 'surface'], ['primary-text', 'primary-tint'], ['calendar-text', 'primary-soft'],
  ['success-text', 'success-soft'], ['success-cell-text', 'success-cell'], ['warning-text', 'warning-soft'], ['danger-text', 'danger-soft'], ['info-text', 'info-soft'],
];
const modes = [['light', []], ['dark', ['[data-ui-mode="dark"]']]];

describe('the style', () => {
  it.each(modes)('can be read in %s', (_mode, more) => {
    const found = values(':root', ...more);
    const color = (name) => (name.startsWith('#') ? name : found[name]);
    expect(pairs.map(([text, back]) => [`${text} on ${back}`, contrast(color(text), color(back))]).filter(([, ratio]) => ratio < 4.5)).toEqual([]);
  });

  it.each(modes)('writes in white on its primary in %s, by choice', (_mode, more) => {
    const found = values(':root', ...more);
    expect([found['on-primary'], found['primary-solid']]).toEqual(['#ffffff', '#00bc7d']);
  });

  const greens = ['#00bc7d', '#d0fae5'];
  const isGreen = (hex) => { const [r, g, b] = hex.match(/[\da-f]{2}/gi).map((part) => parseInt(part, 16)); return g > r + 8 && g > b + 8; };
  /* The side menu and the calendar write in the greens of Financiero's, the only exceptions. */
  it.each(modes)('has two greens and no other in %s', (_mode, more) => {
    expect(Object.entries(values(':root', ...more)).filter(([name, value]) => !['nav', 'calendar-text'].includes(name) && /^#[\da-f]{6}$/i.test(value) && isGreen(value) && !greens.includes(value))).toEqual([]);
  });
});

describe('the densities', () => {
  const rem = (value) => parseFloat(value.replace('calc(', ''));
  it('are two, from less to more room, and the dense one, the default, keeps its text readable', () => {
    const [dense, compact] = [values(':root'), values('[data-ui-density="compact"]')];
    ['control-h', 'cell-y', 'pad', 'gap', 'text-base'].forEach((name) => {
      expect([name, rem(dense[name]) < rem(compact[name])]).toEqual([name, true]);
    });
    expect([...new Set(read('tokens.css').match(/data-ui-density="\w+"/g))]).toEqual(['data-ui-density="dense"', 'data-ui-density="compact"']);
    expect(rem(dense['text-base'])).toBeGreaterThanOrEqual(0.8125);
    expect(rem(dense['control-h-sm'])).toBeGreaterThanOrEqual(1.5);
  });
});

describe('the sizes of the text', () => {
  it('are four: one less, the default, one more and two more', () => {
    const step = (...size) => values(':root', '[data-ui-text]', ...size)['text-step'];
    expect([step('[data-ui-text="small"]'), step(), step('[data-ui-text="large"]'), step('[data-ui-text="larger"]')]).toEqual(['-1px', '0px', '1px', '2px']);
    expect(values(':root')['text-up']).toBe('calc(1.5px + var(--ui-text-step))');
  });
  it.each([':root', '[data-ui-density="compact"]'])('make the controls of %s grow too', (density) => {
    const found = values(density);
    ['control-h', 'control-h-sm', 'control-h-lg'].forEach((name) => expect(found[name]).toContain('var(--ui-text-step)'));
  });
});

describe('the scope of a density', () => {
  afterEach(unmountAll);
  it('goes with what is drawn at the end of the page', async () => {
    mount('<div data-ui-density="compact" data-ui-text="large"><ui-modal :model-value="true" title="Uno">Dos</ui-modal></div>');
    await settle();
    expect(document.querySelector('.ui-portal').getAttribute('data-ui-density')).toBe('compact');
    expect(document.querySelector('.ui-portal').getAttribute('data-ui-text')).toBe('large');
  });
});
