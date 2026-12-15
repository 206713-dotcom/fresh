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
  assert.equal(S.needFor(['maths'], SUBJECTS), 3 + 4);   // one session per topic, whatever its size, and each paper twice
  assert.equal(S.needFor(['maths', 'biology', 'nope'], SUBJECTS), 7 + 2 + 6);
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
  const a = S.cleanStart({ done: 1, mode: 'own', mine: ['maths', 'maths', 'x'], plan: ['maths', 'biology'], pri: { maths: 3, biology: 1 }, weak: { maths: ['maths:1', 'maths:9', 'biology:0', 7] }, conf: { 'maths:0': 3, 'maths:2': 5, 'maths:7': 1, 'biology:0': 2 }, checked: ['maths', 'biology', 'x'], pace: 'fast', end: 'soon', weeks: 5 }, SUBJECTS);
  assert.deepEqual(a.mine, ['maths']); assert.deepEqual(a.plan, ['maths']); assert.deepEqual(a.pri, { maths: 3 });
  assert.deepEqual(a.conf, { 'maths:1': 1, 'maths:0': 3 });   // a topic picked as hard before ratings existed is weak; ratings for real topics of planned subjects only
  assert.deepEqual(a.checked, ['maths']);
  assert.equal(a.mode, 'own'); assert.equal(a.pace, 'steady'); assert.equal(a.end, ''); assert.equal(a.weeks, 8);
});

test('the answers go into the revision schedule and keep what it already holds', () => {
  const prev = { v: 2, setup: { len: 60, busy: [{ id: 'b', from: '2026-12-25', to: '2026-12-25', min: 0 }], subs: { maths: { pri: 2, exam: '2027-01-12', papers: [1] }, biology: { pri: 2, exam: '', papers: [0, 1, 2] } } },
    topics: { maths: { 'maths:0': 3, 'maths:2': 1 } }, plan: [{ id: 'k', d: '2026-12-01', s: 'maths', done: true }], goals: [{ id: 'g', text: 'x' }] };
  const o = S.compose(prev, { mode: 'mocks', end: '2027-01-11', pace: 'intense', plan: ['maths'], pri: { maths: 3 } }, '2026-12-07', SUBJECTS);
  assert.equal(o.setup.from, '2026-12-07'); assert.equal(o.setup.mock, '2027-01-11'); assert.deepEqual(o.setup.days, S.PACES.intense);
  assert.equal(o.setup.len, 60); assert.equal(o.setup.busy.length, 1);                       // kept
  assert.deepEqual(o.setup.subs, { maths: { pri: 3, exam: '2027-01-12', papers: [1] } });      // its mock date and papers kept, biology left out
  assert.deepEqual(o.topics.maths, { 'maths:0': 3, 'maths:2': 1 });                            // question 4 not reached: the topic ratings are left alone
  assert.equal(o.view, 'setup'); assert.equal(o.picked, undefined);
  assert.equal(o.plan.length, 1); assert.equal(o.goals.length, 1);
  assert.equal(prev.setup.subs.biology.pri, 2);                                                // the saved state is not changed in place
  // from nothing, for own study: every paper, no mock date
  const n = S.compose(null, { mode: 'own', end: '2027-02-01', pace: 'light', plan: ['biology'], pri: {} }, '2026-12-07', SUBJECTS);
  assert.deepEqual(n.setup.subs, { biology: { pri: 2, exam: '', papers: [0, 1, 2] } }); assert.equal(n.setup.order, 'syllabus'); assert.equal(n.setup.brk, 10);
});

test('what is in the mocks and the ratings go into the topic checklist', () => {
  const SUBJ = [{ id: 'bio', name: 'Biology', topics: ['Cells', 'Enzymes | 2', 'Reproduction', 'Inheritance', 'Ecology'], papers: ['Paper 2', 'Paper 4', 'Paper 6'] }];
  const a = { mode: 'mocks', end: '2027-01-11', pace: 'steady', plan: ['bio'], pri: { bio: 2 }, papers: { bio: [0, 1, 9] },
    skip: ['bio:3', 'bio:3.0', 'bio:3.1', 'bio:2.1', 'other:0'], conf: { 'bio:0': 1, 'bio:1': 2, 'bio:2': 3, 'bio:3': 1, 'bio:4': 2 }, conf0: {} };
  const o = S.compose(null, a, '2026-12-07', SUBJ);
  // weak is "stuck" (1), OK is not started (0), strong is "nearly" (2), a topic or a part left out is 4
  assert.deepEqual(o.topics.bio, { 'bio:3.0': 4, 'bio:3.1': 4, 'bio:2.1': 4, 'bio:0': 1, 'bio:1': 0, 'bio:2': 2, 'bio:3': 4, 'bio:4': 0 });
  assert.deepEqual(o.setup.subs.bio.papers, [0, 1]); assert.equal(o.setup.order, 'weak'); assert.equal(o.picked, true);
  // later: Cells was revised and rated "got it" (3), Ecology ticked off (2). The same answers again keep that progress;
  // a part put back in and a rating that changed are taken, and a topic put back in starts from its rating
  o.topics.bio['bio:0'] = 3; o.topics.bio['bio:4'] = 2;
  const b = S.compose(o, { ...a, skip: ['bio:2.0'], conf: { ...a.conf, 'bio:1': 1 }, conf0: { 'bio:0': 1, 'bio:1': 2, 'bio:2': 3, 'bio:3': 1, 'bio:4': 2 }, papers: { bio: [] } }, '2026-12-08', SUBJ);
  assert.deepEqual(b.topics.bio, { 'bio:2.0': 4, 'bio:0': 3, 'bio:1': 1, 'bio:2': 2, 'bio:3': 1, 'bio:4': 2 });
  assert.deepEqual(b.setup.subs.bio.papers, [0, 1]);   // no paper sent: the papers saved before
  // all the same rating: syllabus order stays
  assert.equal(S.compose(null, { ...a, skip: [], conf: { 'bio:0': 2, 'bio:1': 2 } }, '2026-12-07', SUBJ).setup.order, 'syllabus');
});

test('free days: the calendar, a drag, and what is saved', () => {
  // Tuesday 8 December 2026 up to the mocks on Monday 11 January: 34 days, shown as five whole weeks
  const cells = S.freeCells('2026-12-08', '2027-01-11');
  assert.equal(cells.length, 35); assert.equal(cells[0], ''); assert.equal(cells[1], '2026-12-08'); assert.equal(cells[34], '2027-01-10');
  assert.equal(S.daysIn('2026-12-08', '2027-01-11').length, 34); assert.equal(S.freeCells('2026-12-08', '2026-12-08').length, 0);
  assert.equal(S.daysIn('2026-12-08', '2028-12-08').length, 26 * 7);   // a far-off date: the first 26 weeks
  // a drag covers every day between its two ends, either way round
  assert.deepEqual(S.span('2026-12-30', '2027-01-02'), ['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02']);
  assert.deepEqual(S.span('2027-01-02', '2026-12-30'), S.span('2026-12-30', '2027-01-02')); assert.deepEqual(S.span('2026-12-30', '2026-12-30'), ['2026-12-30']);
  // 3 hours a day is 3 sessions; days taken off give none
  assert.deepEqual(S.slotsFor(Array(7).fill(180), '2026-12-07', '2026-12-14', 45, 10, ['2026-12-08', '2026-12-09']), { sessions: 15, days: 5 });
  S.HOURS.forEach((h) => assert.equal(S.slotsFor(Array(7).fill(h * 60), '2026-12-07', '2026-12-08').sessions, h));
  // saved answers
  const a = S.cleanStart({ plan: [], off: ['2026-12-25', '2026-12-25', 'x', 7, '2026-12-24'], hours: 4, spread: false }, SUBJECTS);
  assert.deepEqual(a.off, ['2026-12-24', '2026-12-25']); assert.equal(a.hours, 4); assert.equal(a.spread, false);
  const b = S.cleanStart({ pace: 'intense', hours: 9, spread: 'no' }, SUBJECTS);   // made before free days: the hours come from the old pace
  assert.deepEqual(b.off, []); assert.equal(b.hours, 3); assert.equal(b.spread, true);
  // into the schedule: the same hours every day, the days off inside the plan, packed in or spread out
  const o = S.compose(null, { mode: 'mocks', end: '2027-01-11', pace: 'steady', hours: 4, spread: false, off: ['2026-12-25', '2026-12-01', '2027-01-11', '2026-12-24'], plan: ['maths'], pri: {} }, '2026-12-07', SUBJECTS);
  assert.deepEqual(o.setup.days, Array(7).fill(240)); assert.deepEqual(o.setup.off, ['2026-12-24', '2026-12-25']); assert.equal(o.setup.pack, true);
  assert.equal(S.compose(o, { mode: 'mocks', end: '2027-01-11', pace: 'steady', hours: 2, spread: true, off: [], plan: ['maths'], pri: {} }, '2026-12-07', SUBJECTS).setup.pack, false);
});
