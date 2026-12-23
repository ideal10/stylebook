/* What the site needs from Vite: the code of the examples, and one HTML file at the end. */
import { fileURLToPath, pathToFileURL } from 'node:url';

const ID = 'virtual:examples';

/** `virtual:examples`: the code of every example, written from site/content. */
export function examples() {
  const folder = fileURLToPath(new URL('content', import.meta.url));
  let isDev = false;
  return {
    name: 'stylebook-examples',
    configResolved(config) { isDev = config.command === 'serve'; },
    resolveId: (id) => (id === ID ? `\0${ID}` : null),
    async load(id) {
      if (id !== `\0${ID}`) {
        return null;
      }
      const { writeExamples } = await import('./examples.mjs');
      const { groups } = await import(pathToFileURL(`${folder}/index.js`));
      return `export default ${JSON.stringify(await writeExamples(groups))};`;
    },
    /* Node keeps the modules it imported: after a change to an example, the server starts again. */
    configureServer(server) {
      server.watcher.add(folder);
      server.watcher.on('change', (file) => {
        if (isDev && file.startsWith(folder)) {
          server.config.logger.info('An example changed: run npm run dev again to see its code.', { timestamp: true });
        }
      });
    },
  };
}

/** Puts the script and the styles inside the page, so the site is one file that opens from anywhere. */
export function singleFile() {
  return {
    name: 'stylebook-single-file',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const page = Object.values(bundle).find((item) => item.fileName.endsWith('.html'));
      let html = String(page.source);
      Object.values(bundle).forEach((item) => {
        if (item.type === 'chunk') {
          html = html.replace(/<script type="module"[^>]*><\/script>/, '').replace('</body>', () => `<script type="module">${item.code.replace(/<\/script/g, '<\\/script')}</script>\n</body>`);
        } else if (item.fileName.endsWith('.css')) {
          html = html.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${item.source}</style>`);
        } else {
          return;
        }
        delete bundle[item.fileName];
      });
      page.source = html;
    },
  };
}
