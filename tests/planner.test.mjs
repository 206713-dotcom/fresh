// Fresh Planner helpers (planner.js). Run: node --test tests/planner.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const P = createRequire(import.meta.url)('../planner.js');

test('weeks start on Monday and cross month ends', () => {
  assert.deepEqual(P.weekOf('2026-12-03'), ['2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06']);
  assert.equal(P.mondayOf('2026-12-06'), '2026-11-30');
  assert.equal(P.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(P.daysBetween('2026-12-07', '2027-01-12'), 36);
});

test('minutes are totalled per day and per subject', () => {
  const logs = [{ date: '2026-12-07', subject: 'Biology', min: 30 }, { date: '2026-12-07', subject: 'Chemistry', min: 45 }, { date: '2026-12-08', subject: 'Biology', min: 20 }, { date: '2026-11-01', subject: 'Biology', min: 99 }];
  const week = P.weekOf('2026-12-07');
  assert.equal(P.minutesOn(logs, ['2026-12-07']), 75);
  assert.equal(P.minutesOn(logs, week), 95);
  assert.deepEqual(P.bySubject(logs, week), [['Biology', 50], ['Chemistry', 45]]);
  assert.equal(P.fmtMin(95), '1h 35m');
  assert.equal(P.fmtMin(7), '7m');
});

test('backup data is checked before it is used', () => {
  assert.deepEqual(P.clean(null), { tasks: [], logs: [], timer: null });
  const d = P.clean({ tasks: [{ date: '2026-12-07', text: 'Past paper', subject: 'Biology' }, { date: 'bad', text: 'x' }, { date: '2026-12-07', text: '  ' }],
    logs: [{ date: '2026-12-07', subject: 'Nope', min: 30 }, { date: '2026-12-07', subject: 'Biology', min: -5 }, { date: '2026-12-07', subject: 'Biology', min: 5000 }],
    timer: { subject: 'Biology', acc: 1000, start: 0 } });
  assert.equal(d.tasks.length, 1);
  assert.equal(d.tasks[0].done, false);
  assert.deepEqual(d.logs.map((l) => [l.subject, l.min]), [['Other', 30]]);
  assert.deepEqual(d.timer, { subject: 'Biology', acc: 1000, start: null });
});

test('upcoming exams are sorted and past ones dropped', () => {
  const ex = [{ subject: 'B', date: '2027-01-13' }, { subject: 'A', date: '2027-01-12', time: '13:00' }, { subject: 'C', date: '2027-01-12', time: '09:00' }, { subject: 'Old', date: '2026-01-01' }];
  assert.deepEqual(P.upcoming(ex, '2026-12-07').map((e) => e.subject), ['C', 'A', 'B']);
});
