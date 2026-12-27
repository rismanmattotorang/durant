// Writes the text the narrator reads, passage by passage, taken from the built page.
// Usage: serve docs/ on port 8123, then node tools/audio/text.mjs 2 > text.json (the number is the book)
import {createRequire} from 'node:module';
const {chromium} = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch(), page = await browser.newPage();
await page.goto(`http://localhost:8123/book-${process.argv[2] || 1}/`);
console.log(JSON.stringify(await page.evaluate(() => Object.fromEntries(BOOK.chapters.map(c => {
  const kind = x => `${x.tagName}.${x.closest('.lead,.prose,.voice,.age,.people,.link,.since')?.className || ''}`;
  return [c.id, D.passages(document.getElementById(c.id)).map(x => [kind(x), x.textContent])];
}))), null, 1));
await browser.close();
