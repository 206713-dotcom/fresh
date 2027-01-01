/* The MCQ answer keys must never move.
 *
 * The distractor-repair pass (tools/audit-mcq-distractors.mjs) rewrites the
 * short wrong options in 64 questions so their length no longer gives the
 * answer away. That pass must not touch the question, the correctOption or the
 * correctAnswer. This test pins all 11,965 keys with a single SHA-256 so any
 * future edit to a key, or a key that drifts out of step with its option text,
 * fails loudly.
 *
 * The hash is over `id \0 correctOption \0 correctAnswer`, one line per
 * question, sorted by id, joined with "\n", encoded UTF-8. It covers only the
 * answer key — distractor wording may change without breaking this test, which
 * is the point.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

/* Recorded after both follow-ups: the 17 chapter 1.4 questions whose correct
 * answer was the out-of-syllabus "public corporation" were replaced with 0264
 * business forms (main), and this branch's 0264 replacements for the debt
 * factoring questions, filler-tail cleanup and duplicate-text removal are in.
 * Pinned again so no later run can move an answer key. */
const BASELINE_HASH = 'f2562349f48a130cdf1b72fe854df8916d1337376ef7ffc3409372cbaedc21ec';

const SECTIONS = [1, 2, 3, 4, 5, 6];
const banks = SECTIONS.map(n =>
  JSON.parse(readFileSync(new URL(`../data/mcq-section${n}.json`, import.meta.url), 'utf8'))
);
const questions = banks.flat();

const byId = (a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
const keyPayload = qs =>
  qs.map(q => `${q.id}\u0000${q.correctOption}\u0000${q.correctAnswer}`).join('\n');

/* Questions were rechapthered across the section banks, so the counts are no
 * longer 2,000 each; after the duplicate texts were removed it holds 11,965 keys. */
const EXPECTED_PER_SECTION = [2007, 2000, 2008, 2165, 1991, 1794];

test('all 11,965 questions are present across the six banks', () => {
  assert.equal(banks.length, 6, 'six section banks');
  for (let i = 0; i < banks.length; i++) {
    assert.equal(banks[i].length, EXPECTED_PER_SECTION[i], `section ${SECTIONS[i]} has ${EXPECTED_PER_SECTION[i]} questions`);
  }
  assert.equal(questions.length, 11965, '11,965 questions in total');
});

test('every correctAnswer equals its options[correctOption]', () => {
  const broken = questions
    .filter(q => q.correctAnswer !== q.options?.[q.correctOption])
    .map(q => q.id);
  assert.deepEqual(broken, [], 'correctAnswer must match the option its key points at');
});

test('the answer keys still hash to the recorded baseline', () => {
  const hash = createHash('sha256')
    .update(keyPayload([...questions].sort(byId)), 'utf8')
    .digest('hex');
  assert.equal(hash, BASELINE_HASH, 'the id/correctOption/correctAnswer set must not change');
});
