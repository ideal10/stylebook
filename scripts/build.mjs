/*
 * dist/index.js, the ES module for apps with Vite, and
 * dist/stylebook.global.js, the script for pages that load Vue the same way:
 * it leaves window.Stylebook. Vue is never inside: the app brings its own.
 */
import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { build } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));

const library = (options) => build({
  root,
  configFile: false,
  logLevel: 'warn',
  plugins: [vue()],
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    target: 'es2020',
    rollupOptions: { external: ['vue'], output: { globals: { vue: 'Vue' }, exports: 'named' } },
    ...options,
  },
});

await library({ minify: false, lib: { entry: 'src/index.js', formats: ['es'], fileName: () => 'index.js' } });
await library({ minify: 'esbuild', lib: { entry: 'src/index.js', name: 'Stylebook', formats: ['iife'], fileName: () => 'stylebook.global.js' } });
