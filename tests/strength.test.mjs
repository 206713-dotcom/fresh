// Fresh Planner · Strength test helpers (strength.js) and its question bank (strength-data.js).
// Run: node --test tests/strength.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const S = createRequire(import.meta.url)('../strength.js');
const win = {};
for (const f of ['../revision-data.js', '../strength-data.js']) vm.runInNewContext(fs.readFileSync(new URL(f, import.meta.url), 'utf8'), { window: win });
const SUBJ = win.FRESH_REVISION_SUBJECTS, BANK = win.FRESH_STRENGTH;

test('a score suggests a confidence tier', () => {
  assert.equal(S.tierFor(10, 10), 1);
  assert.equal(S.tierFor(8, 10), 1);
  assert.equal(S.tierFor(7, 10), 2);
  assert.equal(S.tierFor(5, 10), 2);
  assert.equal(S.tierFor(4, 10), 3);
  assert.equal(S.tierFor(0, 0), 3);
});

test('missed topics become stuck, right ones nearly, and "got it" is kept', () => {
  const qs = [['q', ['a', 'b', 'c', 'd'], [0], 'why'], ['q', ['a', 'b', 'c', 'd'], [1, 2], 'why'], ['q', ['a', 'b', 'c', 'd'], [2], 'why'], ['q', ['a', 'b', 'c', 'd'], [3], 'why'], ['q', ['a', 'b', 'c', 'd'], [4], 'why']];
  const out = S.ratingsFrom('chemistry', qs, [true, false, true, true, true], { 'chemistry:3': 3, 'chemistry:4': 4, 'chemistry:1': 3 });
  assert.deepEqual(out, { 'chemistry:1': 1, 'chemistry:2': 1, 'chemistry:0': 2 });   // topic 2 was in a right and a wrong answer: missed wins
});

test('saved results are checked before they are used', () => {
  assert.deepEqual(S.cleanResults(null, ['biology']), {});
  const out = S.cleanResults({ biology: { d: '2026-12-07', right: 7, total: 12, weak: [1, 'x', -2, 5] }, chemistry: { d: 'bad', right: 1, total: 2 }, physics: { d: '2026-12-07', right: 9, total: 4 }, other: { d: '2026-12-07', right: 1, total: 2 } }, ['biology', 'chemistry', 'physics']);
  assert.deepEqual(out, { biology: { d: '2026-12-07', right: 7, total: 12, weak: [1, 5] } });
});

test('every subject has questions with four different answers, real topics and an explanation', () => {
  assert.ok(Object.keys(BANK).length >= 16);
  for (const s of SUBJ.filter((x) => BANK[x.id])) {   // the subjects with a Strength test
    const qs = BANK[s.id];
    assert.ok(Array.isArray(qs) && qs.length >= 8, `${s.id} has at least 8 questions`);
    qs.forEach((q, i) => {
      const at = `${s.id} question ${i + 1}`;
      assert.equal(q.length, 4, at);
      assert.ok(typeof q[0] === 'string' && q[0].length > 10, at);
      assert.equal(q[1].length, 4, at);
      assert.equal(new Set(q[1].map((a) => String(a).trim().toLowerCase())).size, 4, `${at}: answers differ`);
      assert.ok(q[2].length > 0 && q[2].every((t) => Number.isInteger(t) && t >= 0 && t < s.topics.length), `${at}: topics exist`);
      assert.ok(typeof q[3] === 'string' && q[3].length > 20, `${at}: has an explanation`);
    });
  }
  assert.deepEqual(Object.keys(BANK).filter((id) => !SUBJ.some((s) => s.id === id)), []);
});
