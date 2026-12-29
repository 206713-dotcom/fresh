/* MCQ options must come from the question's own bank entry.
 *
 * Regression guard for the boss battle / 60-second challenge bug: the four
 * cards used to be built from the correctAnswer padded with correctAnswers
 * lifted from OTHER questions, so a card read "£810 / Growth / Sale of
 * unwanted assets / <the real answer>".
 *
 * Part 1 checks the bank itself: six sections, 11,965 questions, four distinct
 * options, and correctAnswer exactly equal to options[correctOption].
 * Part 2 scans every .js under learn/site for the two source patterns that
 * introduced the bug, and names the file and line if either comes back.
 *
 * Reads the six JSON files once; no VM, no DOM.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';

const root = new URL('../', import.meta.url);
const rootPath = fileURLToPath(root);
const read = (p) => readFileSync(new URL(p, root), 'utf8');

/* ---------------------------------------------------------------- the bank */

const SECTIONS = 6;
/* Rechapthering moved questions between section banks, so the six sections are
 * no longer 2,000 each; the 35 duplicate texts were removed, leaving 11,965. */
const PER_SECTION = [2007, 2000, 2008, 2165, 1991, 1794];
const TOTAL = 11965;

const banks = [];
for (let i = 1; i <= SECTIONS; i++) {
  banks.push(JSON.parse(read(`data/mcq-section${i}.json`)));
}

test('MCQ bank: six sections make 11,965 unique questions', () => {
  assert.equal(banks.length, SECTIONS, 'six section files loaded');
  let total = 0;
  banks.forEach((bank, idx) => {
    const n = idx + 1;
    assert.ok(Array.isArray(bank), `section ${n} is an array`);
    assert.equal(bank.length, PER_SECTION[idx], `section ${n} holds ${PER_SECTION[idx]} questions`);
    total += bank.length;
  });
  assert.equal(total, TOTAL, `all sections add up to ${TOTAL} questions`);
});

test('MCQ bank: every question has four distinct options and a matching answer', () => {
  let checked = 0;
  for (let s = 0; s < banks.length; s++) {
    const bank = banks[s];
    for (const q of bank) {
      const where = `section ${s + 1} ${q && q.id ? q.id : `#${checked}`}`;
      assert.ok(q && typeof q === 'object', `${where}: question is an object`);

      /* question text */
      assert.equal(typeof q.question, 'string', `${where}: question text is a string`);
      assert.ok(q.question.trim().length > 0, `${where}: question text is not empty`);

      /* exactly four option keys */
      assert.ok(q.options && typeof q.options === 'object', `${where}: options object exists`);
      const keys = Object.keys(q.options);
      assert.equal(keys.length, 4, `${where}: exactly 4 option keys, got ${keys.length} (${keys.join(',')})`);

      /* four distinct texts after trimming */
      const texts = keys.map((k) => String(q.options[k]).trim());
      assert.equal(new Set(texts).size, 4,
        `${where}: the 4 option texts must be distinct — got ${JSON.stringify(texts)}`);

      /* correctOption names one of the keys */
      assert.ok(keys.includes(q.correctOption),
        `${where}: correctOption ${JSON.stringify(q.correctOption)} is not one of ${keys.join(',')}`);

      /* correctAnswer is a string equal to that option, exactly */
      assert.equal(typeof q.correctAnswer, 'string', `${where}: correctAnswer is a string`);
      assert.equal(q.correctAnswer, q.options[q.correctOption],
        `${where}: correctAnswer must equal options[${q.correctOption}] exactly`);

      checked++;
    }
  }
  assert.equal(checked, TOTAL, `checked all ${TOTAL} questions`);
});

/* ------------------------------------------------------------ source guard */

const SITE_DIR = join(rootPath, 'learn', 'site');

function walkJs(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (entry.isFile() && entry.name.endsWith('.js')) out.push(full);
  }
  return out;
}

/* The two patterns that built the broken cards:
   - lifting answers out of other questions with `[q.correctAnswer].concat(`
   - a helper named buildDistractors */
const FORBIDDEN = [
  { pattern: '.correctAnswer].concat(', label: 'borrows other questions\' answers (.correctAnswer].concat()' },
  { pattern: 'buildDistractors', label: 'buildDistractors helper' },
];

test('MCQ source: no site JS rebuilds options from other questions\' answers', () => {
  const files = walkJs(SITE_DIR);
  assert.ok(files.length > 0, `found JS files under ${relative(rootPath, SITE_DIR)}`);

  const offenders = [];
  for (const file of files) {
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);
    lines.forEach((line, idx) => {
      for (const rule of FORBIDDEN) {
        if (line.includes(rule.pattern)) {
          offenders.push(`${relative(rootPath, file)}:${idx + 1} — ${rule.label}\n    ${line.trim()}`);
        }
      }
    });
  }

  assert.equal(offenders.length, 0,
    `option-building pattern reintroduced in site JS:\n  ${offenders.join('\n  ')}`);
});
