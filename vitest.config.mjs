import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      { find: /^vue$/, replacement: 'vue/dist/vue.esm-bundler.js' },
      { find: '@ideal10/stylebook', replacement: fileURLToPath(new URL('src/index.js', import.meta.url)) },
    ],
  },
  test: { environment: 'jsdom', setupFiles: ['tests/setup.js'], include: ['tests/**/*.test.js'], server: { deps: { inline: [/vue/] } } },
});
