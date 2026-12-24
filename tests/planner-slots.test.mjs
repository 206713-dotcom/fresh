// Fresh Planner time slots (planner-slots.js). Run: node --test tests/planner-slots.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const S = createRequire(import.meta.url)('../planner-slots.js');
const day = '2026-12-09', other = '2026-12-10';
const plan = (...xs) => xs.map(([id, at, d]) => ({ id, d: d || day, ...(at == null ? {} : { at }) }));

test('a day has one slot an hour from 7am, and the last ends at midnight', () => {
  assert.equal(S.SLOTS.length, 17);
  assert.equal(S.clock(S.SLOTS[0]), '07:00'); assert.equal(S.clock(S.SLOTS[16]), '23:00');
  assert.ok(S.isSlot(17 * 60)); assert.ok(!S.isSlot(17 * 60 + 30)); assert.ok(!S.isSlot(6 * 60)); assert.ok(!S.isSlot(undefined)); assert.ok(!S.isSlot('1020'));
  assert.equal(S.say(7 * 60), '7am'); assert.equal(S.say(12 * 60), '12pm'); assert.equal(S.say(23 * 60), '11pm');
});

test('sessions nobody has placed fill the hours from the start time', () => {
  // school days start at 16:30: the first whole hour after that is 17:00
  assert.deepEqual(S.times(plan(['a'], ['b'], ['c']), day, 16 * 60 + 30), { a: 1020, b: 1080, c: 1140 });
  assert.deepEqual(S.times(plan(['a'], ['b']), day, 10 * 60), { a: 600, b: 660 });
  // only that day's sessions
  assert.deepEqual(S.times(plan(['a'], ['z', null, other]), day, 600), { a: 600 });
  // a start before 7am or after 11pm is brought into the day
  assert.deepEqual(S.times(plan(['a']), day, 5 * 60), { a: 420 });
  assert.deepEqual(S.times(plan(['a'], ['b']), day, 23 * 60 + 30), { a: 1380, b: 420 });
});

test('a placed session keeps its slot and the others go round it', () => {
  assert.deepEqual(S.times(plan(['a'], ['b', 1020], ['c']), day, 16 * 60 + 30), { b: 1020, a: 1080, c: 1140 });
  assert.deepEqual(S.times(plan(['a', 480], ['b'], ['c']), day, 16 * 60 + 30), { a: 480, b: 1020, c: 1080 });
  // a late evening that is full carries on from the morning
  assert.deepEqual(S.times(plan(['a'], ['b'], ['c']), day, 22 * 60), { a: 1320, b: 1380, c: 420 });
  // two sessions saved in one slot: the second takes the next free one; a time that is not a slot is ignored
  assert.deepEqual(S.times(plan(['a', 1020], ['b', 1020], ['c', 1050]), day, 17 * 60), { a: 1020, b: 1080, c: 1140 });
});

test('moving a session into a slot, and swapping two', () => {
  const p = plan(['a'], ['b'], ['c']);
  assert.deepEqual(S.place(p, day, 16 * 60 + 30, 'a', 480), { a: 480, b: 1080, c: 1140 });   // an empty slot: nothing else moves
  assert.deepEqual(S.place(p, day, 16 * 60 + 30, 'a', 1140), { a: 1140, b: 1080, c: 1020 });   // a taken slot: the two swap
  assert.deepEqual(S.place(p, day, 16 * 60 + 30, 'a', 999), { a: 1020, b: 1080, c: 1140 });   // not a slot: as it was
  assert.deepEqual(S.place(p, day, 16 * 60 + 30, 'nope', 480), { a: 1020, b: 1080, c: 1140 });
});

test('a day in slot order, and more sessions than slots', () => {
  const p = plan(['a', 1140], ['b', 480], ['c']);
  assert.deepEqual(S.inOrder(p, S.times(p, day, 1020)).map((x) => x.id), ['b', 'c', 'a']);
  const many = plan(...Array.from({ length: 19 }, (_, i) => ['s' + i])), at = S.times(many, day, 420);
  assert.equal(new Set(Object.values(at)).size, 17); assert.equal(at.s18, 1380);
});

test('ratings set how much time topics get, and subjects rated the same get about the same', () => {
  const items = (n, state = 0) => Array.from({ length: n }, (_, i) => ({ id: `s:${i}`, state }));
  const at = (pri, n) => S.topicSessions(pri, items(n), n);
  // a subject that needs work gets more than one that is getting there, and that more than one the student is confident in
  for (const n of [9, 18, 39]) assert.ok(at(3, n) > at(2, n) && at(2, n) > at(1, n), `${n} topics`);
  // a long topic list does not get several times the time of a short one rated the same
  assert.ok(at(2, 39) / at(2, 9) < 2.5, 'long and short lists rated the same');
  // topics rated the same in a subject get the same time; stuck more, nearly there less
  const p = S.topicPlan(2, items(18), 18);
  assert.equal(p.learn.length, 18); assert.ok(p.learn.every((t) => t.length === 1)); assert.equal(p.more.length, 0);
  assert.ok(S.per(2, 1, 18) > S.per(2, 0, 18) && S.per(2, 0, 18) > S.per(2, 2, 18));
  // a topic worth less than a session shares one, and one already covered needs nothing more
  assert.deepEqual(S.topicPlan(1, items(4), 18).learn, [['s:0', 's:1'], ['s:2', 's:3']]);
  assert.deepEqual(S.topicPlan(2, [{ id: 'a', state: 0, had: 1 }], 18), { learn: [], more: [] });
});
