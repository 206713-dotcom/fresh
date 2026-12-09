#!/usr/bin/env node
/* audit-mcq-distractors.mjs
 *
 * Flags MCQs where the correct answer's LENGTH gives the answer away — the
 * classic "long careful sentence beats three one-word distractors" defect.
 * This tool only reports; it never edits a bank.
 *
 * Two independent heuristics, then their union:
 *
 *   RULE 1 — the correct answer is 60+ characters long AND at least 3x longer
 *            than EVERY one of the three distractors.
 *   RULE 2 — the correct answer is 8+ words AND at least two of the three
 *            distractors are only 1 or 2 words long.
 *
 * "Length" is the trimmed character count. "Words" are whitespace-split
 * tokens of the trimmed string. "Distractors" are the three options whose key
 * is not correctOption.
 *
 * Run from the repo root:
 *   node subjects/business/tools/audit-mcq-distractors.mjs
 *
 * Exit code is 0 always: this is an audit, not a gate.
 */

import { readFileSync } from 'node:fs';

const SECTIONS = [1, 2, 3, 4, 5, 6];
const bankPath = n =>
  new URL(`../data/mcq-section${n}.json`, import.meta.url);

/* Length = trimmed character count. Words = whitespace-split tokens. */
const charLen = s => String(s ?? '').trim().length;
const wordCount = s => {
  const t = String(s ?? '').trim();
  return t === '' ? 0 : t.split(/\s+/).length;
};

/* The three options that are NOT the correct one, with their keys kept so
   the worst-offender report can say which distractor was the longest. */
const distractorsOf = q =>
  Object.entries(q.options ?? {})
    .filter(([key]) => key !== q.correctOption)
    .map(([key, text]) => ({ key, text, len: charLen(text), words: wordCount(text) }));

function evaluate(q) {
  const correctLen = charLen(q.correctAnswer);
  const correctWords = wordCount(q.correctAnswer);
  const ds = distractorsOf(q);

  /* RULE 1: long correct answer, and 3x every distractor. */
  const rule1 =
    correctLen >= 60 &&
    ds.length === 3 &&
    ds.every(d => correctLen >= 3 * d.len);

  /* RULE 2: wordy correct answer, and at least two 1-2 word distractors. */
  const shortOnes = ds.filter(d => d.words >= 1 && d.words <= 2).length;
  const rule2 = correctWords >= 8 && shortOnes >= 2;

  /* Ratio drives the "worst offenders" list for rule 1. Guard against a
     zero-length distractor (shouldn't exist, but avoid dividing by 0). */
  const longest = ds.reduce((m, d) => Math.max(m, d.len), 0);
  const ratio = longest === 0 ? Infinity : correctLen / longest;

  return { rule1, rule2, correctLen, correctWords, ratio, longest, ds };
}

/* ------------------------------------------------------------------ */
/* Load and evaluate every question, bucketed by section.             */
/* ------------------------------------------------------------------ */

const perSection = new Map(); // section number -> { rule1: [], rule2: [], all: [] }
const records = [];           // every question's evaluation, for the total + worst list

for (const n of SECTIONS) {
  const questions = JSON.parse(readFileSync(bankPath(n), 'utf8'));
  const bucket = { rule1: [], rule2: [], all: [] };
  perSection.set(n, bucket);

  for (const q of questions) {
    const ev = evaluate(q);
    const rec = { id: q.id, section: String(n), ...ev };
    records.push(rec);
    bucket.all.push(rec);
    if (ev.rule1) bucket.rule1.push(q.id);
    if (ev.rule2) bucket.rule2.push(q.id);
  }
}

const sortIds = ids => [...ids].sort((a, b) => a.localeCompare(b, 'en'));
const unionIds = recs => sortIds(recs.filter(r => r.rule1 || r.rule2).map(r => r.id));
const overlapIds = recs => sortIds(recs.filter(r => r.rule1 && r.rule2).map(r => r.id));

/* ------------------------------------------------------------------ */
/* Report.                                                            */
/* ------------------------------------------------------------------ */

const pad = (s, n) => String(s).padEnd(n);
const line = n => '-'.repeat(n);

console.log('MCQ distractor-length audit — Cambridge IGCSE Business (0264)');
console.log('Rule 1: correct >=60 chars and >=3x every distractor');
console.log('Rule 2: correct >=8 words and >=2 distractors of 1-2 words');
console.log();

console.log(pad('section', 9) + pad('rule1', 7) + pad('rule2', 7) + pad('union', 7) + pad('overlap', 9) + 'questions');
console.log(line(48));
for (const n of SECTIONS) {
  const b = perSection.get(n);
  const u = unionIds(b.all);
  const o = overlapIds(b.all);
  console.log(
    pad('U' + n, 9) + pad(b.rule1.length, 7) + pad(b.rule2.length, 7) +
    pad(u.length, 7) + pad(o.length, 9) + b.all.length
  );
}
const totalRule1 = records.filter(r => r.rule1).length;
const totalRule2 = records.filter(r => r.rule2).length;
const totalUnion = unionIds(records);
const totalOverlap = overlapIds(records);
console.log(line(48));
console.log(
  pad('TOTAL', 9) + pad(totalRule1, 7) + pad(totalRule2, 7) +
  pad(totalUnion.length, 7) + pad(totalOverlap.length, 9) + records.length
);
console.log();

/* Full id lists, per rule and for the union. */
function printIdBlock(title, ids) {
  console.log(`${title} (${ids.length})`);
  if (ids.length === 0) {
    console.log('  (none)');
  } else {
    for (const id of ids) console.log('  ' + id);
  }
  console.log();
}

for (const n of SECTIONS) {
  const b = perSection.get(n);
  console.log(`===== SECTION ${n} =====`);
  printIdBlock(`Rule 1 ids, U${n}`, sortIds(b.rule1));
  printIdBlock(`Rule 2 ids, U${n}`, sortIds(b.rule2));
  printIdBlock(`Union ids, U${n}`, unionIds(b.all));
}

console.log('===== TOTAL =====');
printIdBlock('Rule 1 ids (total)', sortIds(records.filter(r => r.rule1).map(r => r.id)));
printIdBlock('Rule 2 ids (total)', sortIds(records.filter(r => r.rule2).map(r => r.id)));
printIdBlock('Union ids (total)', totalUnion);
printIdBlock('Overlap ids (rule 1 AND rule 2)', totalOverlap);

/* Worst offenders by ratio (correct length / longest distractor length),
   restricted to rule 1 hits — the ones where the giveaway is strongest. */
const worst = records
  .filter(r => r.rule1)
  .sort((a, b) => (b.ratio - a.ratio) || a.id.localeCompare(b.id, 'en'))
  .slice(0, 20);

console.log('Worst rule-1 offenders by ratio (correct chars / longest distractor chars)');
console.log(pad('ratio', 8) + pad('correct', 9) + pad('longest', 9) + 'id');
console.log(line(48));
for (const r of worst) {
  console.log(
    pad(r.ratio.toFixed(2) + 'x', 8) + pad(r.correctLen, 9) + pad(r.longest, 9) + r.id
  );
}
