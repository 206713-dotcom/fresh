// Fresh PE: AQA GCSE Physical Education (8582). The topic files in subjects/physical-education/data are checked
// for shape: every quiz question has four different options and a reason, every exam question a mark scheme
// with enough points, and every topic the app lists has its file.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync } from 'node:fs';

const dir = new URL('../subjects/physical-education/', import.meta.url);
const read = (p) => readFileSync(new URL(p, dir), 'utf8');
const app = read('pe.js');
const ids = [...app.matchAll(/^  \['([a-z]+)', '(?:\d\.\d+|D)', [012], /gm)].map((m) => m[1]);
const index = JSON.parse(read('data/index.json'));

test('the app lists the 23 AQA topics and each has its content', () => {
  assert.equal(ids.length, 23);
  assert.equal(new Set(ids).size, 23);
  assert.deepEqual(Object.keys(index.topics).sort(), [...ids].sort());
  for (const id of ids) assert.ok(existsSync(new URL(`data/topics/${id}.json`, dir)), id);
});

test('every topic has notes, key terms, 12 quiz questions and 8 exam questions in the right shape', () => {
  for (const id of ids) {
    const t = JSON.parse(read(`data/topics/${id}.json`));
    assert.equal(t.id, id);
    assert.ok(t.look.length > 60 && t.notes.length >= 5, id);
    assert.ok(t.notes.every((n) => n.h && n.p), id);
    assert.ok(t.terms.length >= 8 && t.terms.every(([a, b]) => a && b), id);
    assert.equal(t.mcq.length, 12, id);
    for (const q of t.mcq) {
      assert.equal(new Set(q.o).size, 4, `${id}: ${q.q}`);
      assert.ok([0, 1, 2, 3].includes(q.a) && q.why, `${id}: ${q.q}`);
    }
    assert.equal(t.exam.length, 8, id);
    assert.ok(t.exam.some((q) => q.ext), `${id}: an extended question`);
    for (const q of t.exam) {
      assert.ok(q.q && q.cmd && q.ans, `${id}: ${q.q}`);
      if (q.ext) assert.ok([6, 9].includes(q.m) && q.ms.length >= 6, `${id}: ${q.q}`);
      else assert.ok(q.m <= 5 && q.ms.length >= q.m, `${id}: ${q.q}`);
    }
    assert.ok(!/Cambridge|0413|IGCSE/.test(JSON.stringify(t)), `${id} is AQA content`);
    const meta = index.topics[id];
    assert.equal(meta.nMcq, 12); assert.equal(meta.nExam, 8); assert.equal(meta.terms.length, t.terms.length);
  }
});

test('old 0413 page addresses still lead into the site', () => {
  for (const page of ['learn.html', 'quiz.html', 'mock.html', 'written.html', 'studio.html', 'coursework.html']) assert.match(read(page), /location\.replace\('index\.html/);
  assert.match(readFileSync(new URL('../subjects/physical-education.html', import.meta.url), 'utf8'), /physical-education\/index\.html/);
  // the app sends every old lesson number to a topic it has
  const old = Object.fromEntries([...app.match(/const OLD = \{([^}]+)\}/)[1].matchAll(/'([\d-]+)': '([a-z]+)'/g)].map((m) => [m[1], m[2]]));
  assert.equal(Object.keys(old).length, 26);
  for (const id of Object.values(old)) assert.ok(ids.includes(id), id);
});
