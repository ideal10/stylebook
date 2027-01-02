import fs from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { mount, settle, unmountAll } from './helpers.js';

const read = (file) => fs.readFileSync(`src/css/${file}`, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
/** The variables of every rule one of whose selectors is asked for, in the order of the sheet. */
function values(...given) {
  /* What <html> has when nobody chose a font. */
  const asked = given.includes(':root') ? [...given, ':root:where(:not([data-ui-font="noto"]))'] : given;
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
  it('are two, the default with more room, and the dense one keeps its text readable', () => {
    const [dense, normal] = [values('[data-ui-density="dense"]'), values(':root')];
    ['control-h', 'cell-y', 'pad', 'gap', 'text-base'].forEach((name) => {
      expect([name, rem(dense[name]) < rem(normal[name])]).toEqual([name, true]);
    });
    expect([...new Set(read('tokens.css').match(/data-ui-density="\w+"/g))]).toEqual(['data-ui-density="normal"', 'data-ui-density="dense"']);
    expect(rem(dense['text-base'])).toBeGreaterThanOrEqual(0.8125);
    expect(rem(dense['control-h-sm'])).toBeGreaterThanOrEqual(1.5);
  });
});

describe('the proposed colors', () => {
  const proposed = values(':root', '[data-ui-colors="proposed"]');
  it('can be read, white on its green and on its amber too', () => {
    const asked = [...pairs, ['on-primary', 'primary-solid'], ['on-warning', 'warning'], ['on-warning', 'warning-hover'], ['nav', 'surface'], ['nav', 'primary-soft']];
    const color = (name) => (name.startsWith('#') ? name : proposed[name]);
    expect(asked.map(([text, back]) => [`${text} on ${back}`, contrast(color(text), color(back))]).filter(([, ratio]) => ratio < 4.5)).toEqual([]);
  });
  it('leave no green of the current scheme', () => {
    expect(Object.entries(proposed).filter(([, value]) => /^#(00bc7d|d0fae5|009966|006045)$/i.test(value))).toEqual([]);
    expect(read('components/look.css')).not.toMatch(/#(00bc7d|d0fae5)/i);
  });
  it('leave the dark mode its own', () => {
    const sheet = read('tokens.css');
    expect(sheet.indexOf('[data-ui-colors="proposed"]')).toBeLessThan(sheet.indexOf('[data-ui-mode="dark"]'));
  });
});

describe('the font', () => {
  const inter = values(':root', '[data-ui-text]');
  it('is Inter, at 14px in the normal density, in its own ink', () => {
    expect(inter.font).toMatch(/^"Inter"/);
    const [base] = inter['text-base'].match(/[\d.]+(?=rem)/);
    const [up] = inter['text-up'].match(/[\d.]+(?=px)/);
    expect(Number(base) * 16 + Number(up)).toBe(14);
    expect([inter.text, inter.ink]).toEqual(['#243247', '#243247']);
  });
  it('can be read on every background', () => {
    expect([['ink', 'surface'], ['head-text', 'head-bg'], ['primary-strong', 'primary-soft'], ['success-cell-text', 'success-cell']].filter(([text, back]) => contrast(inter[text], inter[back]) < 4.5)).toEqual([]);
  });
  it('gives way to Noto Sans, whose values are the ones of :root', () => {
    expect(read('tokens.css')).toMatch(/:root \{[^}]*--ui-font: "Noto Sans Condensed"/);
    expect(values('[data-ui-font="inter"]')).toEqual(values(':root:where(:not([data-ui-font="noto"]))'));
  });
  it('leaves the colors of the dark mode to it', () => {
    const sheet = read('tokens.css');
    expect(sheet.indexOf('[data-ui-font="inter"]')).toBeLessThan(sheet.indexOf('[data-ui-mode="dark"]'));
  });
});

describe('the sizes of the text', () => {
  it('are five: two less, one less, the default, one more and two more', () => {
    const step = (...size) => values(':root', '[data-ui-text]', ...size)['text-step'];
    expect([step('[data-ui-text="smaller"]'), step('[data-ui-text="small"]'), step(), step('[data-ui-text="large"]'), step('[data-ui-text="larger"]')]).toEqual(['-2px', '-1px', '0px', '1px', '2px']);
    expect(values(':root')['text-up']).toBe('calc(0.5px + var(--ui-text-step))');
  });
  it('are the same with every font', () => {
    const rules = [...read('tokens.css').matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, selectors]) => selectors.includes('data-ui-font'));
    expect(rules.length).toBeGreaterThan(0);
    expect(rules.filter(([, , body]) => /--ui-(text-(up|step|xs|sm|base|lg|xl)|control-h)/.test(body))).toEqual([]);
  });
  it.each([':root', '[data-ui-density="dense"]'])('make the controls of %s grow too', (density) => {
    const found = values(density);
    ['control-h', 'control-h-sm', 'control-h-lg'].forEach((name) => expect(found[name]).toContain('var(--ui-text-step)'));
  });
});

describe('the scope of a density', () => {
  afterEach(unmountAll);
  it('goes with what is drawn at the end of the page', async () => {
    mount('<div data-ui-density="dense" data-ui-text="large"><ui-modal :model-value="true" title="Uno">Dos</ui-modal></div>');
    await settle();
    expect(document.querySelector('.ui-portal').getAttribute('data-ui-density')).toBe('dense');
    expect(document.querySelector('.ui-portal').getAttribute('data-ui-text')).toBe('large');
  });
});

describe('the side menu', () => {
  const rules = [...read('components/navigation.css').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => [selector.trim(), body]).filter(([selector]) => selector.includes('.ui-sidebar'));
  const size = (end) => rules.filter(([selector]) => selector.endsWith(end)).flatMap(([, body]) => body.match(/\btext-(body|note|caption)\b/g) ?? []);
  it('has the sizes of the text of the page, and none of its own', () => {
    expect([size('.ui-sidebar__link'), size('.ui-sidebar__link::before'), size('.ui-sidebar__badge'), size('.ui-sidebar__group')]).toEqual([['text-body'], ['text-note'], ['text-caption'], ['text-caption']]);
    expect(rules.filter(([, body]) => /font-size:(?!\s*inherit)/.test(body))).toEqual([]);
  });
  it('follows the density of the page', () => {
    const own = [...read('tokens.css').matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, selector]) => selector.includes('.ui-sidebar'));
    expect(own).toEqual([]);
  });
});

describe('an app without a style sheet of its own', () => {
  it('has no margin with ui-root on its body', () => {
    expect(read('components/base.css')).toMatch(/body\.ui-root \{ margin: 0; \}/);
    expect(fs.readFileSync('site/index.html', 'utf8')).toContain('<body class="ui-root">');
    ['site/site.css', 'examples/src/obligaciones-crear/page.css'].forEach((file) => expect(fs.readFileSync(file, 'utf8')).not.toMatch(/(^|\})\s*body\b/));
  });
});

describe('the heading of a table', () => {
  it('is lower in the dense density', () => {
    const room = (file) => Number(read(`components/${file}`).match(/\.ui-table__th \{[^}]*?\bpy-([\d.]+)/)[1]);
    expect([room('data.css'), room('dense.css')]).toEqual([1, 0.5]);
  });
});

describe('the header of a window', () => {
  it('keeps the cross at the end, also when a page writes the header by hand', () => {
    expect(read('components/feedback.css')).toMatch(/\.ui-modal__header \{[^}]*\bjustify-between\b/);
  });
});

describe('the messages and the notices', () => {
  const sheet = read('components/feedback.css');
  it('go one over the other, whichever comes first on the page', () => {
    [['toaster', 'notices'], ['notices', 'toaster']].forEach(([box, other]) => {
      expect(sheet).toMatch(new RegExp(`\\.ui-${box} \\{[^}]*bottom: anchor\\(--ui-${other} top, 0\\.5rem\\)`));
      expect(sheet).toContain(`.ui-${box}:has(.ui-toast) { anchor-name: --ui-${box}; }`);
    });
  });
  it('fit together in the window', () => {
    const most = (box) => Number(sheet.match(new RegExp(`\\.ui-${box} \\{[^}]*max-height: (?:calc\\()?(\\d+)dvh`))[1]);
    expect(most('toaster') + most('notices')).toBeLessThanOrEqual(100);
  });
  it('set their font and leave toast() its own box', () => {
    expect(sheet).toMatch(/\.ui-toaster, \.ui-notices \{[^}]*font-ui/);
    const page = fs.readFileSync('site/pages/ClassesPage.vue', 'utf8');
    expect(page).toContain('class="ui-notices"');
    expect(page).not.toMatch(/class="[^"]*ui-toaster/);
  });
});

describe('a column with fit', () => {
  it('keeps a long value on one line', () => {
    expect(read('components/data.css')).toMatch(/\.ui-table__cell--fit \{[^}]*whitespace-nowrap/);
  });
});

describe('the scroll bar of a table', () => {
  it('is always in sight, and nothing hides it until the mouse comes', () => {
    const css = read('components/data.css');
    expect(css).toMatch(/\.ui-table-wrap::-webkit-scrollbar \{ width: 0\.75rem; height: 0\.75rem; \}/);
    expect(css).not.toMatch(/scrollbar-width: none|data-ui-bar|::-webkit-scrollbar \{ width: 0;/);
  });
});
