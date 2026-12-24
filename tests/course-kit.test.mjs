// The seven sites made with the course kit (subjects/course-kit): every lesson, question, tool and paper reads with no warnings, and the built files match the text.
// Run: node --test tests/course-kit.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { build, SITES } from '../subjects/course-kit/build.mjs';

const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

for (const s of SITES) test(`${s}: reads with no warnings, and tree.json is up to date`, async () => {
  const { warn, tree } = await build(s, false);
  assert.deepEqual(warn, []);
  assert.deepEqual(JSON.parse(JSON.stringify(tree)), JSON.parse(read(`subjects/${s}/data/tree.json`)), `run node subjects/course-kit/build.mjs ${s}`);
});

test('each site is on the homepage, has a way back to Fresh and GIS Points (which brings Freshly)', () => {
  const home = read('index.html');
  for (const s of SITES) {
    const page = read(`subjects/${s}/index.html`);
    assert.ok(home.includes(`subjects/${s}/`), `${s} is on the homepage`);
    for (const f of ['gis-points.js', 'href="../../']) assert.ok(page.includes(f), `${s}: ${f}`);
  }
});
