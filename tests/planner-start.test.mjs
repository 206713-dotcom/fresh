// Fresh Planner setup helpers (planner-start.js). Run: node --test tests/planner-start.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const S = createRequire(import.meta.url)('../planner-start.js');
const SUBJECTS = [
  { id: 'maths', name: 'Mathematics', topics: ['Number', 'Algebra | 2', 'Graphs'], papers: ['Paper 2', 'Paper 4'] },
  { id: 'biology', name: 'Biology', topics: ['Cells', 'Enzymes'], papers: ['Paper 2', 'Paper 4', 'Paper 6'] },
];

test('sessions that fit and sessions a plan needs', () => {
  // Monday 7 to Sunday 13 December 2026, steady week: 1 session of 45 minutes on each school day, 3 on Saturday and Sunday
  assert.deepEqual(S.slotsFor(S.PACES.steady, '2026-12-07', '2026-12-14'), { sessions: 11, days: 7 });
  assert.deepEqual(S.slotsFor(S.PACES.light, '2026-12-07', '2026-12-08'), { sessions: 1, days: 1 });
  assert.deepEqual(S.slotsFor(S.PACES.steady, '2026-12-07', '2026-12-07'), { sessions: 0, days: 0 });
  assert.equal(S.needFor(['maths'], SUBJECTS), 4 + 4);   // a big topic counts twice, each paper twice
  assert.equal(S.needFor(['maths', 'biology', 'nope'], SUBJECTS), 8 + 2 + 6);
});

test('a month view is whole weeks from Monday', () => {
  const dec = S.monthCells('2026-12');
  assert.equal(dec.length, 35); assert.equal(dec[0], '2026-11-30'); assert.equal(dec[34], '2027-01-03');
  const aug = S.monthCells('2026-08');   // starts on a Saturday and has 31 days: six weeks
  assert.equal(aug.length, 42); assert.equal(aug[0], '2026-07-27'); assert.ok(aug.includes('2026-08-31'));
  assert.equal(S.addMonths('2026-12', 1), '2027-01'); assert.equal(S.addMonths('2027-01', -1), '2026-12');
});

test('saved answers are checked before they are used', () => {
  assert.equal(S.cleanStart(null, SUBJECTS).done, false);
  const a = S.cleanStart({ done: 1, mode: 'own', mine: ['maths', 'maths', 'x'], plan: ['maths', 'biology'], pri: { maths: 3, biology: 1 }, weak: { maths: ['maths:1', 'maths:9', 'biology:0', 7] }, pace: 'fast', end: 'soon', weeks: 5 }, SUBJECTS);
  assert.deepEqual(a.mine, ['maths']); assert.deepEqual(a.plan, ['maths']); assert.deepEqual(a.pri, { maths: 3 });
  assert.deepEqual(a.weak, { maths: ['maths:1'] });
  assert.equal(a.mode, 'own'); assert.equal(a.pace, 'steady'); assert.equal(a.end, ''); assert.equal(a.weeks, 8);
});

test('the answers go into the revision schedule and keep what it already holds', () => {
  const prev = { v: 2, setup: { len: 60, busy: [{ id: 'b', from: '2026-12-25', to: '2026-12-25', min: 0 }], subs: { maths: { pri: 2, exam: '2027-01-12', papers: [1] }, biology: { pri: 2, exam: '', papers: [0, 1, 2] } } },
    topics: { maths: { 'maths:0': 3, 'maths:2': 1 } }, plan: [{ id: 'k', d: '2026-12-01', s: 'maths', done: true }], goals: [{ id: 'g', text: 'x' }] };
  const o = S.compose(prev, { mode: 'mocks', end: '2027-01-11', pace: 'intense', plan: ['maths'], pri: { maths: 3 }, weak: { maths: ['maths:1'] }, unweak: ['maths:2', 'maths:0'] }, '2026-12-07', SUBJECTS);
  assert.equal(o.setup.from, '2026-12-07'); assert.equal(o.setup.mock, '2027-01-11'); assert.deepEqual(o.setup.days, S.PACES.intense);
  assert.equal(o.setup.len, 60); assert.equal(o.setup.busy.length, 1);                       // kept
  assert.deepEqual(o.setup.subs, { maths: { pri: 3, exam: '2027-01-12', papers: [1] } });      // its mock date and papers kept, biology left out
  assert.deepEqual(o.topics.maths, { 'maths:0': 3, 'maths:1': 1, 'maths:2': 0 });              // hard topic rated stuck, the dropped one cleared, a "got it" left alone
  assert.equal(o.setup.order, 'weak'); assert.equal(o.view, 'setup');
  assert.equal(o.plan.length, 1); assert.equal(o.goals.length, 1);
  assert.equal(prev.setup.subs.biology.pri, 2);                                                // the saved state is not changed in place
  // from nothing, for own study: every paper, no mock date
  const n = S.compose(null, { mode: 'own', end: '2027-02-01', pace: 'light', plan: ['biology'], pri: {} }, '2026-12-07', SUBJECTS);
  assert.deepEqual(n.setup.subs, { biology: { pri: 2, exam: '', papers: [0, 1, 2] } }); assert.equal(n.setup.order, 'syllabus'); assert.equal(n.setup.brk, 10);
});
