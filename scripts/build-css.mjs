/*
 * dist/stylebook.css: every token and component class, ready for a page that
 * has no Tailwind. dist/components.css: the classes alone, for tailwind.css.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwind from '@tailwindcss/postcss';

const root = fileURLToPath(new URL('..', import.meta.url));

/**
 * Gives every rule of a component one class more of weight, all by the same
 * amount, so the order among them stays. Financiero has rules such as
 * `p:not(.text-loading)` and `input[type="text"]` that beat a single class.
 */
const firmer = {
  postcssPlugin: 'firmer',
  OnceExit(sheet) {
    sheet.walkRules((rule) => {
      rule.selectors = rule.selectors.map((selector) => selector
        .replace(/\.ui-[\w-]+/, '$&$&')
        .replace(/^\[class[\^*]="? ?ui-"?\]/, '$&[class]'));
    });
  },
};

export async function compileCss(from, { minify = false, firm = false } = {}) {
  const plugin = tailwind({ base: root + 'src/css', optimize: { minify } });
  const result = await postcss(firm ? [plugin, firmer] : [plugin]).process(await readFile(from, 'utf8'), { from });
  return result.css;
}

await mkdir(root + 'dist', { recursive: true });
for (const [entry, file, minify] of [
  ['standalone.css', 'stylebook.css', false],
  ['standalone.css', 'stylebook.min.css', true],
  ['components-only.css', 'components.css', false],
]) {
  const css = await compileCss(root + 'src/css/' + entry, { minify, firm: entry === 'standalone.css' });
  await writeFile(root + 'dist/' + file, css);
  console.log(`dist/${file} ${(css.length / 1024).toFixed(1)} kB`);
}
