import { describe, expect, it } from 'vitest';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { Stylebook } from '@ideal10/stylebook';
import { groups } from '../site/content/index.js';
import { writeExamples } from '../site/examples.mjs';
import { settle } from './helpers.js';

const examples = Object.entries(await writeExamples(groups)).filter(([name]) => name.endsWith('/es'));

/* The Site of AMS is drawn on the server first. */
describe('on the server', () => {
  it.each(examples)('%s: the browser takes the page over with no difference', async (_name, example) => {
    const create = () => createSSRApp({ ...new Function(`return ${example.component}`)(), template: example.template }).use(Stylebook);
    const server = create();
    server.config.idPrefix = '';
    const html = await renderToString(server);
    expect(html.length).toBeGreaterThan(20);
    document.body.innerHTML = `<div id="app">${html}</div>`;
    const app = create();
    /* What a page with one app has. */
    app.config.idPrefix = '';
    app.mount('#app');
    await settle();
    app.unmount();
  });
});
