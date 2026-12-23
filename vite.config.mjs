/* The stylebook site. The library itself is built by scripts/build.mjs. */
import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import { examples, singleFile } from './site/plugins.mjs';

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: here('site'),
  base: './',
  plugins: [vue(), examples(), singleFile()],
  resolve: {
    alias: [
      /* The examples are templates compiled in the browser, as in Financiero. */
      { find: /^vue$/, replacement: 'vue/dist/vue.esm-bundler.js' },
      { find: '@ideal10/stylebook', replacement: here('src/index.js') },
    ],
  },
  build: { outDir: here('dist/site'), emptyOutDir: true, assetsInlineLimit: 1e6, cssCodeSplit: false, modulePreload: false, chunkSizeWarningLimit: 2000, target: 'es2020' },
});
