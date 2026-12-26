import fs from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { mount, settle, unmountAll } from './helpers.js';

const read = (file) => fs.readFileSync(`src/css/${file}`, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
/** The variables of every rule one of whose selectors is asked for, in the order of the sheets. */
function values(...asked) {
  const found = {};
  [...`${read('tokens.css')}${read('styles.css')}${read('modes.css')}`.matchAll(/([^{}]+)\{([^{}]*)\}/g)].forEach(([, selectors, body]) => {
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
  ['#ffffff', 'primary-solid'], ['#ffffff', 'primary-hover'],
  ['ink', 'surface'], ['text', 'surface'], ['muted', 'surface'], ['subtle', 'surface'], ['subtle', 'sunken'], ['muted', 'page'], ['muted', 'neutral-soft'],
  ['head-text', 'head-bg'], ['primary-strong', 'primary-soft'], ['primary-strong', 'primary-tint'], ['primary-text', 'surface'], ['primary-text', 'primary-tint'],
  ['success-text', 'success-soft'], ['warning-text', 'warning-soft'], ['danger-text', 'danger-soft'], ['info-text', 'info-soft'],
];

describe.each(['1', '2', '3', '4', '5', '6'])('style %s', (style) => {
  it.each(['light', 'dark'])('can be read in %s', (mode) => {
    const found = values(':root', '[data-ui-style]', `[data-ui-style="${style}"]`, ...(mode === 'dark' ? ['[data-ui-mode="dark"]'] : []));
    const color = (name) => (name.startsWith('#') ? name : found[name]);
    expect(pairs.map(([text, back]) => [`${text} on ${back}`, contrast(color(text), color(back))]).filter(([, ratio]) => ratio < 4.5)).toEqual([]);
  });
});

describe('the font of style 6', () => {
  /* The last rule that applies wins: they all weigh the same or come in order of weight. */
  const fontOf = (...asked) => values(...asked).font;
  it('is Plex for who works all day and Noto for the rest', () => {
    expect(fontOf('[data-ui-style="6"]')).toBe('var(--ui-font-plex)');
    expect(fontOf('[data-ui-style="6"]', '[data-ui-style="6"] [data-ui-density="comfortable"]')).toBe('var(--ui-font-noto)');
    expect(fontOf('[data-ui-style="6"]', '[data-ui-style="6"] [data-ui-density="comfortable"]', '[data-ui-style="6"][data-ui-font="plex"] [data-ui-density]')).toBe('var(--ui-font-plex)');
  });
});

describe('the dense density', () => {
  it.each(['1', '2', '3', '4', '5', '6'])('takes less room than style %s and keeps its text readable', (style) => {
    const own = values(':root', '[data-ui-style]', `[data-ui-style="${style}"]`);
    const dense = values('[data-ui-density="dense"]');
    ['control-h', 'cell-y', 'pad', 'gap'].forEach((name) => expect([name, parseFloat(dense[name]) < parseFloat(own[name])]).toEqual([name, true]));
    expect(parseFloat(dense['text-base'])).toBeGreaterThanOrEqual(0.8125);
    expect(parseFloat(dense['control-h-sm'])).toBeGreaterThanOrEqual(1.5);
  });
});

describe('the scope of a style', () => {
  afterEach(unmountAll);
  it('goes with what is drawn at the end of the page', async () => {
    mount('<div data-ui-style="3"><ui-modal :model-value="true" title="Uno">Dos</ui-modal></div>');
    await settle();
    expect(document.querySelector('.ui-portal').getAttribute('data-ui-style')).toBe('3');
  });
});
