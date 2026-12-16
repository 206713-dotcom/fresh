// The Dashboard (dashboard.html) and the homepage read the Planner's files through fresh-progress.js. They must load
// the same versions planner.html loads, or a browser can keep an old copy of the links and count the wrong practice.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');

test('fresh-progress.js loads the Planner files at the versions planner.html loads', () => {
  const planner = read('planner.html'), progress = read('fresh-progress.js');
  const files = JSON.parse(/const FILES = (\[[^\]]+\])/.exec(progress)[1].replace(/'/g, '"'));
  for (const f of files) {
    const name = f.split('?')[0];
    const want = new RegExp(`${name.replace('.', '\\.')}\\?v=\\d+`).exec(planner);
    assert.ok(want, `${name} is in planner.html`);
    assert.equal(f, want[0], `${name}: fresh-progress.js loads ${f}, planner.html loads ${want[0]}`);
  }
});

test('every subject that earns GIS Points is counted under a homepage subject on the Dashboard', () => {
  const points = read('gis-points.js'), progress = read('fresh-progress.js');
  const home = new Set([...progress.matchAll(/^\s+\['([a-z-]+)', '/gm)].map(m => m[1]));
  const list = points.slice(points.indexOf('const subjects = ['), points.indexOf('const subjectIds'));
  const ids = [...list.matchAll(/^\s+\["([a-z-]+)", /gm)].map(m => m[1]);
  const homeIds = JSON.parse(/const homeIds = (\{[^}]+\})/.exec(points)[1]);
  assert.ok(ids.length > 10);
  for (const id of ids) assert.ok(home.has(homeIds[id] || id), `${id} has a homepage subject`);
});

test('every subject the Planner Timer offers is counted under a homepage subject on the Dashboard', () => {
  const timer = JSON.parse(/const SUBJECTS = (\[[^\]]+\])/.exec(read('planner.js'))[1].replace(/'/g, '"'));
  const map = /const TIMER = (\{[^}]+\})/.exec(read('fresh-progress.js'))[1].replace(/'/g, '"');
  const TIMER = JSON.parse(map);
  for (const name of timer) assert.ok(TIMER[name], `the Timer's ${name} has a Dashboard subject`);
});
