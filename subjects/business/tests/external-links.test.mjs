import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

const pages = ['404.html', 'legacy.html'].map((p) => [p, read(p)]);
const misc = read('js/views/misc.js');
const all = [...pages, ['js/views/misc.js', misc]];

// Source Serif 4 italic axis tuple was malformed (HTTP 400).
const badFont = 'Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400;1,600';
const goodFont = 'Source+Serif+4:opsz,wght@8..60,400..700';

test('404 and legacy pages load the working Google Fonts stylesheet', () => {
  for (const [name, html] of pages) {
    assert.ok(!html.includes(badFont), `${name} still has the malformed italic Source Serif 4 request`);
    // legacy.html is now only a redirect to the study site and loads no fonts
    if (name !== 'legacy.html') assert.ok(html.includes(goodFont), `${name} is missing the working Source Serif 4 request`);
  }
});

test('study-space ambience uses only working sound URLs', () => {
  for (const [name, text] of all) {
    for (const dead of [
      'sounds/v1/weather/rain_heavy.ogg',
      'sounds/v1/ambiences/fireplace.ogg',
      'sounds/v1/ambiences/forest_birds.ogg'
    ]) {
      assert.ok(!text.includes(dead), `${name} still references dead URL ${dead}`);
    }
  }
  for (const live of [
    'sounds/v1/weather/rain_on_roof.ogg',
    'sounds/v1/ambiences/coffee_shop.ogg',
    'sounds/v1/ambiences/fire.ogg',
    'sounds/v1/ambiences/spring_day_forest.ogg'
  ]) {
    assert.ok(misc.includes(live), `misc.js is missing working sound URL ${live}`);
  }
});
