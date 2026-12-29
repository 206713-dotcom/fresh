/* Business MCQ explanations must not point at an option letter.
 *
 * The 60-second challenge (learn/site/tools.js) and the boss battle
 * (learn/site/boss-canvas.js) rebuild the option list from the answer text and
 * shuffle it. An explanation that says "Option D is correct because ..." then
 * points at the wrong letter: the student sees the tick on A and the feedback
 * naming D. That was the reported reshoring (4.6) bug.
 *
 * The banks now carry the reasoning only, so the check is on the data: no
 * explanation may name a letter, and every answer key must still match its own
 * option text. The reshoring case is pinned by name.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadBanks, audit, letterClaims } from '../tools/audit-mcq-explanations.mjs';
import { stripLetterClaim, stripInlineClaim } from '../tools/strip-mcq-letter-claims.mjs';

const banks = loadBanks();
const byId = new Map(banks.map(b => [b.q.id, b.q]));

test('every bank was loaded', () => {
  assert.ok(banks.length >= 11965, 'expected the six section banks (11,965 after de-duplication), got ' + banks.length);
  assert.equal(new Set(banks.map(b => b.file)).size, 6, 'six section banks');
});

test('no explanation names an option letter', () => {
  const { claims, wrongLetter, brokenKey } = audit(banks);
  const detail = claims.slice(0, 10).map(c => `${c.id} ${c.where}: ${c.text.slice(0, 90)}`).join('\n');
  assert.deepEqual(brokenKey, [], 'every correctAnswer must equal options[correctOption]');
  assert.deepEqual(wrongLetter, [], 'no explanation may name a letter other than the key');
  assert.deepEqual(claims, [], `${claims.length} explanation(s) still name a letter:\n${detail}`);
});

test('the reshoring MCQ (4.6) explains itself without a letter', () => {
  const q = byId.get('P1_U4_MCQ_826');
  assert.ok(q, 'the reshoring question is in the section 4 bank');
  assert.match(q.chapter, /^4\.6/, 'it is the topic 4.6 location-decisions question');
  assert.equal(q.correctOption, 'D', 'the answer key is unchanged');
  assert.equal(q.correctAnswer, q.options.D, 'the key still matches its option text');
  const reason = q.explanation.correct_reason;
  assert.deepEqual(letterClaims(reason), [], 'the explanation names no letter');
  assert.match(reason, /reshoring means bringing previously offshored production back/i, 'it still says what reshoring is');
  assert.match(reason, /freight costs/i, 'it still gives the reason production came back');
  assert.deepEqual(letterClaims(q.explanation.distractor_reasons.D), [], 'the correct slot is letter-free too');
});

test('the detector is not vacuous', () => {
  /* The exact shape of the reported bug: key A, explanation names D. */
  assert.deepEqual(letterClaims('Option D is correct because freight costs fell.'), ['D']);
  assert.deepEqual(letterClaims('..., so option D is correct.'), ['D']);
  assert.deepEqual(letterClaims('For Kirmani Rugs, option D is correct: £8,500.'), ['D']);
  assert.deepEqual(letterClaims('Option D is right'), ['D']);
  assert.deepEqual(letterClaims('Rising freight costs have narrowed the wage advantage.'), []);
  /* "the answer is a decimal fraction" must not read as a claim that A is right */
  assert.deepEqual(letterClaims('... so the answer is a decimal fraction rather than a percentage.'), []);
});

test('the migration is idempotent on already-clean text', () => {
  const clean = 'Reshoring means bringing production back home.';
  assert.deepEqual(stripLetterClaim(clean), { text: clean, letter: null });
  assert.deepEqual(stripInlineClaim(clean, 'anything'), { text: clean, letters: [] });
  /* and it still does the job it was written for */
  assert.equal(stripLetterClaim('Option B is correct because added value is the gap.').text, 'Added value is the gap.');
  assert.equal(stripInlineClaim('... equals 30%, so option A is correct.', '30%').text, '... equals 30%.');
  assert.equal(stripInlineClaim('For Jarrah Foods, option A is correct: £35,000.', '£35,000').text, 'For Jarrah Foods, the answer is £35,000.');
});
