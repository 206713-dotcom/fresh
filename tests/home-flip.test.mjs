// The homepage's first screen flips between pages (home-flip.js): node --test tests/home-flip.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), home = read('index.html');
const deck = home.slice(home.indexOf('<div class="flip"'), home.indexOf('<section class="directory"'));

test('the first screen holds three pages, and only the main one is open at the start', () => {
  const pages = [...deck.matchAll(/<section class="([^"]*\bflip-p\b[^"]*)"([^>]*)>/g)];
  assert.deepEqual(pages.map(p => p[2].match(/data-flip="([^"]+)"/)[1]), ['Main page', 'Fresh Squeeze', 'Notes']);
  pages.forEach((p, i) => { assert.equal(/\bis-on\b/.test(p[1]), i === 0); assert.equal(/\binert\b/.test(p[2]), i > 0); if (i) assert.match(p[2], /\bid="/); });
  assert.match(deck, /flip-prev/); assert.match(deck, /flip-next/); assert.match(deck, /flip-dots/);
});
test('Fresh Squeeze is on its own page, not on the main one', () => {
  const main = deck.slice(0, deck.indexOf('id="squeeze"'));
  assert.doesNotMatch(main, /href="(squeeze\/|#squeeze)/); assert.doesNotMatch(home, /sqz-tag/);
});
test('the Notes page opens Key Notes, at groups that exist', () => {
  const kn = read('subjects/key-notes/kn.js'), areas = [...deck.matchAll(/subjects\/key-notes\/#([a-z]+)/g)].map(m => m[1]);
  assert.equal(areas.length, 6); areas.forEach(a => assert.ok(kn.includes(`['${a}',`), a));
  for (const m of deck.matchAll(/<img[^>]* src="([^"]+)"/g)) assert.ok(existsSync(new URL('../' + m[1], import.meta.url)), m[1]);
});
