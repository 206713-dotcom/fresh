import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const lab = new URL('../subjects/chemistry/lab/', import.meta.url);
const read = f => readFileSync(new URL(f, lab), 'utf8');

test('the lab page loads the 3D view after the bench engine, only when ?view=3d', () => {
  const html = read('index.html');
  assert.match(html, /<link rel="stylesheet" href="3d\/lab3d\.css/);
  assert.ok(html.indexOf('3d/lab3d.js') > html.indexOf('boot.js'), '3D module must come after boot.js');
  assert.match(html, /get\('view'\) === '3d'[^\n]*s\.type = 'module'; s\.src = '3d\/lab3d\.js/);
});

test('three.js is the copy already in the site, not a new download', () => {
  for (const f of ['3d/lab3d.js', '3d/models.js', '3d/hands.js']) {
    const m = /from '([^']*three\.module\.js)'/.exec(read(f));
    assert.ok(m, f + ' imports three');
    assert.ok(existsSync(new URL(m[1], new URL('3d/', lab))), f + ' points at a file that exists');
  }
});

test('every piece of apparatus has "how it is used" notes', async () => {
  const { USAGE } = await import(new URL('3d/usage.js', lab));
  const ids = ['core.js', 'equipment.js', 'chemicals.js', 'ext.js', 'cond.js', 'real.js', 'toolkit.js']
    .flatMap(f => [...read(f).matchAll(/register\(\{id:'([\w-]+)'/g)].map(m => m[1]));
  assert.ok(ids.length >= 60, 'found the apparatus list');
  for (const id of new Set(ids)) {
    const u = USAGE[id];
    assert.ok(u, 'notes for ' + id);
    assert.ok(u.steps.length >= 3 && u.steps.length <= 5 && u.care, 'steps and a care line for ' + id);
  }
});
