import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/* A sheet that points nowhere fails in silence: the page is drawn in another font. */
describe('the fonts of the library', () => {
  it.each(['dist/stylebook.css', 'dist/stylebook.min.css', 'src/css/font.css'])('are where %s says', (sheet) => {
    const css = fs.readFileSync(sheet, 'utf8');
    const urls = [...css.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)].map(([, url]) => url);
    expect(urls).toHaveLength(2);
    urls.forEach((url) => expect(fs.readFileSync(path.resolve(path.dirname(sheet), url)).subarray(0, 4).toString()).toBe('wOF2'));
  });

  it('are loaded by the sheet for Tailwind, and are the ones the tokens ask for', () => {
    expect(fs.readFileSync('src/css/tailwind.css', 'utf8')).toContain('@import "./font.css";');
    const tokens = fs.readFileSync('src/css/tokens.css', 'utf8');
    [...fs.readFileSync('src/css/font.css', 'utf8').matchAll(/font-family: ("[^"]+")/g)].forEach(([, family]) => expect(tokens).toContain(`--ui-font: ${family}`));
  });

  it('come with their licenses', () => {
    ['LICENSE', 'LICENSE-inter'].forEach((file) => expect(fs.readFileSync(`dist/fonts/${file}`, 'utf8')).toMatch(/SIL Open Font License/i));
  });
});
