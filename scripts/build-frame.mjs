/*
 * dist/stylebook.frame.js: the bar and the menu for a page of another style,
 * in one file with Vue, the styles and the icons it draws. See src/frame.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import tailwind from '@tailwindcss/postcss';
import vue from '@vitejs/plugin-vue';
import postcss from 'postcss';
import { build, transformWithEsbuild } from 'vite';
import { paths } from '../src/icons/paths.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const FILE = `${root}dist/stylebook.frame.js`;

/** The drawings of the icons are left for the end, when it is known which ones it uses. */
const iconsLater = { name: 'icons-later', load: (id) => (id === `${root}src/icons/paths.js` ? 'export const paths = __FRAME_ICONS__;' : null) };

await build({
  root,
  configFile: false,
  logLevel: 'warn',
  plugins: [iconsLater, vue()],
  publicDir: false,
  define: { 'process.env.NODE_ENV': '"production"', __VUE_OPTIONS_API__: 'false', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false' },
  build: { outDir: 'dist', emptyOutDir: false, target: 'es2020', minify: 'esbuild', lib: { entry: 'src/frame/index.js', name: 'StylebookFrame', formats: ['iife'], fileName: () => 'stylebook.frame.js' } },
});
const script = await readFile(FILE, 'utf8');

const words = new Set([...script.matchAll(/(["'`])([a-z-]+)\1/g)].map(([, , word]) => word));
const icons = Object.fromEntries(Object.entries(paths).filter(([name]) => words.has(name)));

/** 'ui-btn--' + variant names every class that starts so, and the name of a <transition> the ones it goes through. */
const classes = [...new Set(script.match(/ui-[\w-]+/g))];
const isDrawn = (name) => classes.some((known) => known === name.replace(/-(enter|leave)-(active|from|to)$/, '') || (known.endsWith('-') && name.startsWith(known)));
const namesIn = (selector) => (selector.match(/\.ui-[\w-]+/g) ?? []).map((name) => name.slice(1));
const GROUP = /:(is|not)\(((?:[^()]|\([^()]*\))*)\)/g;
/** Every class of the selector is drawn: of the ones in :is() one is enough, and the ones in :not() do not count. */
function canMatch(selector) {
  const groups = [...selector.matchAll(GROUP)].filter(([, kind]) => kind === 'is').map(([, , inside]) => namesIn(inside));
  return namesIn(selector.replace(GROUP, '')).every(isDrawn) && groups.every((names) => names.length === 0 || names.some(isDrawn));
}

const forShadowRoot = {
  postcssPlugin: 'for-shadow-root',
  OnceExit(sheet) {
    /* A shadow root ignores @property: every element gets the first value of each, as if it did not inherit. */
    const initial = [];
    sheet.walkAtRules('property', (rule) => {
      let value = 'initial';
      rule.walkDecls('initial-value', (declaration) => { ({ value } = declaration); });
      initial.push(`${rule.params}: ${value}`);
      rule.remove();
    });
    /* The same, by Tailwind, for browsers without @property. */
    sheet.walkAtRules('layer', (rule) => { rule.remove(); });
    sheet.walkRules((rule) => {
      if (rule.parent.name?.endsWith('keyframes')) {
        return;
      }
      const kept = rule.selectors.filter(canMatch);
      if (kept.length === 0) {
        rule.remove();
      } else {
        rule.selectors = kept.map((selector) => selector.replaceAll(':root', '.ui-frame'));
      }
    });
    sheet.prepend(postcss.parse(`*, ::before, ::after { ${initial.join('; ')} }`));
  },
};
const from = `${root}src/css/frame.css`;
const { css } = await postcss([tailwind({ base: `${root}src/css`, optimize: { minify: false } }), forShadowRoot]).process(await readFile(from, 'utf8'), { from });
const styles = (await transformWithEsbuild(css, from, { loader: 'css', minify: true })).code.trim();

const whole = script.replaceAll('__FRAME_CSS__', () => JSON.stringify(styles)).replaceAll('__FRAME_ICONS__', () => JSON.stringify(icons));
await writeFile(FILE, whole);
console.log(`dist/stylebook.frame.js ${(whole.length / 1024).toFixed(1)} kB (${(gzipSync(whole).length / 1024).toFixed(1)} kB gzip), of them ${(styles.length / 1024).toFixed(1)} kB of styles and ${Object.keys(icons).length} icons`);
