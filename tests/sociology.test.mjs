import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { checkSociology, counts } from '../scripts/sociology-check.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const soc = path.join(root, 'subjects/sociology');
const read = f => readFileSync(path.join(root, f), 'utf8');

test('every Sociology lecture parses with no problems', () => {
  const { tree, G, problems } = checkSociology();
  assert.deepEqual(problems, []);
  const ids = tree.stages.flatMap(S => S.topics.flatMap(T => T.lectures.map(L => L.id)));
  assert.equal(new Set(ids).size, ids.length, 'lecture ids are unique');
  for (const id of ids) assert.ok(G[id], `${id} has lecture text`);
});

test('lecture counts in tree.json match the lecture text', () => {
  const { tree, G } = checkSociology();
  for (const S of tree.stages) for (const T of S.topics) for (const L of T.lectures) {
    const c = counts(G[L.id]);
    for (const k of ['ns', 'nd', 'nst', 'q']) assert.equal(L[k], c[k], `${L.id} ${k}: run node scripts/sociology-check.mjs --write`);
  }
});

test('each stage has the parts the page promises', () => {
  const { tree, G } = checkSociology();
  for (const S of tree.stages) for (const T of S.topics) for (const L of T.lectures) {
    const g = G[L.id];
    assert.ok(g.c.length >= 5, `${L.id}: five multiple-choice questions`);
    assert.ok(g.q.length >= 2, `${L.id}: two written questions`);
    assert.ok(g.b.filter(b => b[0] === 'def').length >= 2, `${L.id}: definitions`);
    assert.ok(g.b.some(b => ['flow', 'cycle', 'pyramid', 'scale', 'bar'].includes(b[0])), `${L.id}: a diagram`);
    if (S.id !== 'ks3') {
      assert.ok(g.e.length >= 1, `${L.id}: an extended question`);
      assert.ok(g.b.filter(b => b[0] === 'study').length >= 2, `${L.id}: key studies`);
    }
  }
});

test('live models and films point at real lectures', () => {
  const { tree } = checkSociology();
  const ids = new Set(tree.stages.flatMap(S => S.topics.flatMap(T => T.lectures.map(L => L.id))));
  const w2 = readFileSync(path.join(soc, 'js/widgets2.js'), 'utf8');
  const mapText = w2.slice(w2.indexOf('const MAP = {'), w2.indexOf('const NAMES = {'));
  const names = w2.slice(w2.indexOf('const NAMES = {'), w2.indexOf('window.Widgets'));
  for (const [, id] of mapText.matchAll(/'([a-z0-9]+-\d+-\d+)'/g)) assert.ok(ids.has(id), `model map: ${id}`);
  for (const [, m] of mapText.matchAll(/\['([a-z]+)'/g)) assert.ok(names.includes(m + ':'), `model ${m} is named`);
  const films = readFileSync(path.join(soc, 'js/films.js'), 'utf8');
  for (const [, list] of films.matchAll(/lectures: \[([^\]]*)\]/g)) for (const [, id] of list.matchAll(/'([^']+)'/g)) assert.ok(ids.has(id), `film lecture ${id}`);
});

test('Sociology is linked from Fresh and earns GIS Points', () => {
  assert.ok(existsSync(path.join(root, 'subjects/sociology.html')));
  assert.match(read('index.html'), /href="subjects\/sociology\.html"/);
  assert.match(read('gis-points.js'), /\["sociology", "Sociology"/);
  assert.match(read('build.mjs'), /"sociology"/);
  const app = readFileSync(path.join(soc, 'js/app.js'), 'utf8');
  assert.match(app, /FreshPoints\.earn\('Sociology'/);
  assert.doesNotMatch(read('subjects/sociology/index.html'), /classroom|For teachers/i, 'no teacher feature yet');
});
