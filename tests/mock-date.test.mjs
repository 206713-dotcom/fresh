// Fresh mock countdown (mock-date.js). Run: node --test tests/mock-date.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const M = require('../mock-date.js');
const S = require('../planner-start.js');

// a calendar day in Kuala Lumpur: noon there, so the instant is never near a day boundary
const kl = (k) => new Date(`${k}T12:00:00+08:00`);

test('days to the first mock, counted in Kuala Lumpur', () => {
  assert.equal(M.daysToMock(kl('2026-12-12')), 30);
  assert.equal(M.daysToMock(kl('2026-12-31')), 11);
  assert.equal(M.daysToMock(kl('2027-01-10')), 1);
  assert.equal(M.daysToMock(kl('2027-01-11')), 0);
  assert.equal(M.daysToMock(kl('2027-01-22')), -11);
});

test('the status and the words for each part of the window', () => {
  const at = (k) => [M.status(kl(k)), M.label(kl(k))];
  assert.deepEqual(at('2026-12-12'), ['future', '30 days to mock']);
  assert.deepEqual(at('2027-01-10'), ['future', '1 day to mock']);
  assert.deepEqual(at('2027-01-11'), ['today', 'Today']);
  assert.deepEqual(at('2027-01-15'), ['during', 'Mocks have started']);
  assert.deepEqual(at('2027-01-22'), ['during', 'Mocks have started']);
  assert.deepEqual(at('2027-01-23'), ['past', 'Mocks are over']);
});

test('the count follows Kuala Lumpur, not the device timezone', () => {
  // 23:59 on 11 December in KL is still the 11th: 31 days; one minute later is the 12th: 30 days
  assert.equal(M.todayKey(new Date('2026-12-11T15:59:00Z')), '2026-12-11');
  assert.equal(M.daysToMock(new Date('2026-12-11T15:59:00Z')), 31);
  assert.equal(M.todayKey(new Date('2026-12-11T16:00:00Z')), '2026-12-12');
  assert.equal(M.daysToMock(new Date('2026-12-11T16:00:00Z')), 30);
});

test('the Planner reads the same mock window', () => {
  assert.deepEqual(S.GIS_MOCKS, M.span);
});
