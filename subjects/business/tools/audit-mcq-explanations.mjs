/* Audit every Business MCQ explanation for option-letter claims.
 *
 * Why this exists: the 60-second challenge and the boss battle rebuild the
 * option list and shuffle it, so "Option D is correct because ..." points at
 * the wrong letter as soon as the correct answer lands somewhere else. Every
 * explanation must therefore stand on its own wording, not on a letter.
 *
 * Usage:
 *   node subjects/business/tools/audit-mcq-explanations.mjs
 * Exit code 1 when any explanation still names a letter, so it works as a gate.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { stripLetterClaim } from './strip-mcq-letter-claims.mjs';

const DATA = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
const LETTERS = ['A', 'B', 'C', 'D'];

/* A claim anywhere in the sentence, not just at the start: "For a hotel in
 * Edinburgh, the correct answer is D." is just as shuffle-fragile. */
/* Case-sensitive on the letter: "the answer is a decimal fraction" must not
 * read as a claim that A is correct. */
const CLAIM_ANYWHERE = [
  /\boption\s+([A-D])(?![A-Za-z])\s+is\s+(?:the\s+)?(?:correct|right|best)\b/g,
  /\b(?:correct|right|best)\s+(?:answer|option|choice)\s+is\s+(?:option\s+)?([A-D])(?![A-Za-z])/g,
  /\banswer\s+is\s+(?:option\s+)?([A-D])(?![A-Za-z])/g,
  /\b([A-D])(?![A-Za-z])\s+is\s+the\s+correct\s+(?:answer|option|choice)\b/g,
];

export function letterClaims(text) {
  const s = String(text == null ? '' : text);
  const found = new Set();
  for (const re of CLAIM_ANYWHERE) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(s)) !== null) found.add(m[1].toUpperCase());
  }
  const leading = stripLetterClaim(s).letter;
  if (leading) found.add(leading);
  return [...found];
}

export function loadBanks(dir = DATA) {
  const out = [];
  for (const file of readdirSync(dir).filter(f => /^mcq-section\d+\.json$/.test(f)).sort()) {
    for (const q of JSON.parse(readFileSync(join(dir, file), 'utf8'))) out.push({ file, q });
  }
  return out;
}

/* Every explanation string a student can be shown, with a label. */
export function explanationStrings(q) {
  const ex = q.explanation;
  if (!ex) return [];
  if (typeof ex === 'string') return [{ where: 'explanation', text: ex }];
  const out = [{ where: 'correct_reason', text: ex.correct_reason || '' }];
  const d = ex.distractor_reasons || {};
  for (const k of Object.keys(d)) out.push({ where: 'distractor_reasons.' + k, text: d[k] || '' });
  return out.filter(x => String(x.text).trim());
}

export function audit(banks) {
  const claims = [];
  const wrongLetter = [];
  const brokenKey = [];
  for (const { file, q } of banks) {
    const key = String(q.correctOption || '').trim().toUpperCase();
    if (!LETTERS.includes(key)) continue;
    if (String(q.options && q.options[key] || '').trim() !== String(q.correctAnswer || '').trim()) {
      brokenKey.push({ file, id: q.id, key });
    }
    for (const { where, text } of explanationStrings(q)) {
      const letters = letterClaims(text);
      if (!letters.length) continue;
      claims.push({ file, id: q.id, where, key, letters, text: String(text) });
      if (letters.some(l => l !== key)) wrongLetter.push({ file, id: q.id, where, key, letters, text: String(text) });
    }
  }
  return { claims, wrongLetter, brokenKey };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const banks = loadBanks();
  const { claims, wrongLetter, brokenKey } = audit(banks);
  console.log(`Scanned ${banks.length} Business MCQs.`);
  if (brokenKey.length) {
    console.log(`\nFAIL — ${brokenKey.length} question(s) whose correctAnswer is not options[correctOption]:`);
    for (const b of brokenKey.slice(0, 10)) console.log(`  ${b.id} (${b.file}) key=${b.key}`);
  }
  if (wrongLetter.length) {
    console.log(`\nFAIL — ${wrongLetter.length} explanation(s) name a letter other than the answer key:`);
    for (const w of wrongLetter.slice(0, 20)) console.log(`  ${w.id} ${w.where} key=${w.key} claims=${w.letters.join('/')}`);
  }
  if (claims.length) {
    console.log(`\nFAIL — ${claims.length} explanation(s) still name an option letter (breaks when options are shuffled):`);
    for (const c of claims.slice(0, 20)) console.log(`  ${c.id} ${c.where}: ${c.text.slice(0, 110)}`);
  }
  if (!claims.length && !wrongLetter.length && !brokenKey.length) {
    console.log('PASS — no explanation names an option letter and every answer key matches its option text.');
    process.exit(0);
  }
  process.exit(1);
}
