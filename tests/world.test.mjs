// Fresh World: the web page says what the Roblox game says, and has everything it shows.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { PLACES } from '../world/js/places.js';
const at = (p) => new URL('../' + p, import.meta.url), read = (p) => readFileSync(at(p), 'utf8');

test('the page lists the same islands, games and words as the game', () => {
  const src = read('world/roblox/src/shared/World.luau');
  assert.equal(PLACES.length, [...src.matchAll(/\{ id = "/g)].length);
  for (const p of PLACES) for (const k of ['id', 'name', 'about', 'game', 'how']) assert.ok(src.includes(`${k} = "${p[k]}"`), `${p.id}: "${p[k]}" is not in World.luau (build again and copy places.js)`);
});
test('every island has its picture, its parts and a link that opens', () => {
  const parts = JSON.parse(read('world/world.json')), named = new Set(parts.map((p) => p[7])), tour = read('world/js/tour.js');
  for (const p of PLACES) { assert.ok(existsSync(at(`world/img/${p.id}.webp`)), p.id); assert.ok(named.has(p.id), `${p.id} has no parts in world.json`); assert.match(tour, new RegExp(`VIEW = \\{[^\\n]*\\b${p.id}: \\[`), `${p.id}: nowhere to look from`); }
  for (const [, href] of tour.match(/SITE = \{(.*)\};/)[1].matchAll(/'\.\.\/([^'#]*)/g)) assert.ok(existsSync(at(href + 'index.html')), href);
  for (const [, f] of read('world/index.html').matchAll(/(?:src|href)="(?!https|#)([^"?]+)/g)) assert.ok(existsSync(new URL(f, at('world/index.html'))), f);
});
test('nothing in the game leaves Roblox or names a school', () => {
  for (const f of ['shared/World', 'shared/Questions', 'server/Main', 'client/Main', 'client/Hud']) assert.doesNotMatch(read(`world/roblox/src/${f}.luau`), /https?:|gisfresh|garden international|HttpService/i, f);
});
