import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

/* A sheet that points nowhere fails in silence: the page is drawn in another font. */
describe('the font of the library', () => {
  it.each(['dist/stylebook.css', 'dist/stylebook.min.css', 'src/css/font.css'])('is where %s says', (sheet) => {
    const css = fs.readFileSync(sheet, 'utf8');
    const urls = [...css.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)].map(([, url]) => url);
    expect(urls).toHaveLength(1);
    expect(fs.readFileSync(path.resolve(path.dirname(sheet), urls[0])).subarray(0, 4).toString()).toBe('wOF2');
  });

  it('is loaded by the sheet for Tailwind, and is the one the tokens ask for', () => {
    expect(fs.readFileSync('src/css/tailwind.css', 'utf8')).toContain('@import "./font.css";');
    const [, family] = fs.readFileSync('src/css/font.css', 'utf8').match(/font-family: ("[^"]+")/);
    expect(fs.readFileSync('src/css/tokens.css', 'utf8')).toContain(`--ui-font: ${family}`);
  });

  it('comes with its license', () => {
    expect(fs.readFileSync('dist/fonts/LICENSE', 'utf8')).toContain('SIL Open Font License');
  });
});
