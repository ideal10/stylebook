/*
 * examples/obligaciones-crear.html: a whole page of Financiero in one file that
 * needs no server. It joins the parts in examples/src with the library in dist,
 * so it always shows the current style. Run it after `npm run build:lib`.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (file, encoding = 'utf8') => readFile(root + file, encoding);
const part = (file) => read(`examples/src/obligaciones-crear/${file}`);
/** Inside a <script>, its own closing tag would end it. */
const script = (code) => `<script>\n${code.replaceAll('</script', '<\\/script')}\n</script>`;

const font = `data:font/woff2;base64,${await read('dist/fonts/noto-sans-condensed.woff2', 'base64')}`;
const logo = `data:image/jpeg;base64,${await read('site/assets/logo_ideal.jpeg', 'base64')}`;
/* The page does not offer the other font, so its file is left out. */
const css = (await read('dist/stylebook.min.css')).replace(/@font-face\s*\{[^}]*inter\.woff2[^}]*\}/g, '').replace(/url\((["']?)[^)"']*noto-sans-condensed\.woff2\1\)/g, () => `url(${font})`);
const scripts = await Promise.all([read('node_modules/vue/dist/vue.global.prod.js'), read('dist/stylebook.global.js'), part('data.js'), part('calculo.js'), part('app.js')]);

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>IDEAL 10 - Tesorería</title>
<style>
${css}
</style>
<style>
${await part('page.css')}</style>
</head>
<body class="ui-root">
<div id="app" v-cloak></div>

<script type="text/x-template" id="page">
${(await part('page.html')).replace('%LOGO%', () => logo)}</script>

${scripts.map(script).join('\n')}
</body>
</html>
`;
await writeFile(root + 'examples/obligaciones-crear.html', html);
console.log(`examples/obligaciones-crear.html ${(html.length / 1024).toFixed(1)} kB`);
