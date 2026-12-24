// The homepage's opening film (home-film.js): the parts that must agree with each other.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const html = read('index.html'), js = read('home-film.js'), css = read('home-film.css');
const scenes = [...js.matchAll(/shape: [A-Z]+, run: ([\d.]+), rest: ([\d.]+),/g)].map((m) => +m[1] + +m[2]);
const window = {};
vm.runInNewContext(read('home-film-art.js'), { window });
const { EARTH, GLYPHS } = window.FreshFilmArt;

test('the page is as long as the film', () => {
  assert.equal(scenes.length, 6);
  const long = scenes.reduce((a, b) => a + b, 0);
  const said = +css.match(/var\(--film, ([\d.]+)\)/)[1];
  assert.ok(Math.abs(long - said) < 1e-6, `home-film.js is ${long.toFixed(2)} screens long, --film in home-film.css says ${said}`);
});

test('every scene has its words, and every link opens something', () => {
  const film = html.slice(html.indexOf('data-film>'), html.indexOf('home-points-area'));
  assert.deepEqual([...film.matchAll(/data-scene="(\d)"/g)].map((m) => +m[1]), scenes.map((_, i) => i));
  const links = [...film.matchAll(/<a[^>]*href="([^"#]+)[^"]*"/g)].map((m) => m[1]);
  assert.equal(links.length, 4);
  for (const link of links) assert.ok(existsSync(new URL(`../${link.replace(/\/$/, '/index.html')}`, import.meta.url)), `${link} is not there`);
});

// (a symbol that is not here is read off the letter itself, so a new subject needs nothing)
test('the hand-drawn symbols are 11 by 11', () => {
  for (const [symbol, glyph] of Object.entries(GLYPHS)) {
    const rows = glyph.split('/');
    assert.ok(rows.length === 11 && rows.every((row) => row.length === 11), symbol);
  }
});

test('the Earth is whole', () => {
  assert.equal(EARTH.length, 36);
  for (const row of EARTH) assert.match(row, /^[.od#]{72}$/);
});

test('without the film the page still opens', () => {
  assert.match(html, /home-film\.js[^>]*onerror=/);
  assert.match(js, /fresh-film-off/);
  assert.match(read('home-opening.js'), /fresh-film-off/);
});
