/* Strip option-letter claims from Business MCQ explanations.
 *
 * "Option D is correct because rising freight costs ..." is only true while the
 * options keep the bank's order. The 60-second challenge and the boss battle
 * rebuild and shuffle the options, so the same sentence then points at the
 * wrong letter. The substance of the sentence is the part that survives a
 * shuffle, so keep it and drop the claim.
 *
 *   Option B is correct because added value is the difference between ...
 *   -> Added value is the difference between ...
 *   ... equals 30%, so option A is correct.
 *   -> ... equals 30%.
 *   For Jarrah Foods, option A is correct: £35,000.
 *   -> For Jarrah Foods, the answer is £35,000.
 *
 * "Incorrect because ..." distractor reasons and sentences that name the answer
 * by its text are untouched. Idempotent: a second run changes nothing.
 *
 * Usage:
 *   node subjects/business/tools/strip-mcq-letter-claims.mjs --dry
 *   node subjects/business/tools/strip-mcq-letter-claims.mjs
 *   node subjects/business/tools/compress-data.mjs   (regenerate data/gz)
 *
 * The exported helpers are also used by audit-mcq-explanations.mjs, so the
 * migration and the gate can never disagree about what a claim looks like.
 */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const DATA = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');

export const LEADING_CLAIM = /^option\s+([A-D])\s+is\s+(?:the\s+)?(?:correct|right|best)(?:\s*(?:because|since|as)\b[\s,]*)?/i;

/* Keep the substance, drop a leading claim.
 * Returns { text, letter } where letter is the letter the claim named. */
export function stripLetterClaim(text) {
  const s = String(text == null ? '' : text).trim();
  const m = s.match(LEADING_CLAIM);
  if (!m) return { text: s, letter: null };
  const rest = s.slice(m[0].length).trim();
  const out = rest ? rest.charAt(0).toUpperCase() + rest.slice(1) : '';
  return { text: out, letter: m[1].toUpperCase() };
}

/* Claims in the middle or at the end of a sentence, where the letter is doing
 * the pointing. `optionText` is the text of the option the claim names, used
 * when the claim carries no value of its own. */
export function stripInlineClaim(text, optionText) {
  let s = String(text == null ? '' : text);
  const letters = [];

  /* "..., so option A is correct." — the sentence already proved the point, so
   * the trailing claim is pure redundancy. */
  s = s.replace(/,?\s*(?:so|and)\s+option\s+([A-D])(?![A-Za-z])\s+is\s+(?:the\s+)?(?:correct|right|best)\s*\./g,
    (m, letter) => { letters.push(letter); return '.'; });

  /* "..., option A is correct: £35,000." — keep the value, drop the letter. */
  s = s.replace(/\boption\s+([A-D])(?![A-Za-z])\s+is\s+(?:the\s+)?(?:correct|right|best)\s*:\s*/g,
    (m, letter) => { letters.push(letter); return 'the answer is '; });

  /* Anything left ("so option C is correct", "option B is the correct number of
   * years") becomes a statement about the option's own text. */
  s = s.replace(/\boption\s+([A-D])(?![A-Za-z])\s+is\s+(?:the\s+)?(?:correct|right|best)\b/g,
    (m, letter) => {
      letters.push(letter);
      const own = String(optionText == null ? '' : optionText).trim();
      return own ? 'the correct answer is ' + own : 'that is the correct answer';
    });

  return { text: s.replace(/\s{2,}/g, ' ').trim(), letters };
}

function run() {
  const DRY = process.argv.includes('--dry');
  const files = readdirSync(DATA).filter(f => /^mcq-section\d+\.json$/.test(f)).sort();
  let rewritten = 0, emptied = 0, mismatched = 0, touched = 0, inline = 0;

  for (const file of files) {
    const path = join(DATA, file);
    const bank = JSON.parse(readFileSync(path, 'utf8'));
    let localCount = 0;

    for (const q of bank) {
      const ex = q.explanation;
      if (!ex || typeof ex !== 'object') continue;
      const key = String(q.correctOption || '').toUpperCase();
      const own = q.options && q.options[key];

      const main = stripLetterClaim(ex.correct_reason);
      if (main.letter) {
        if (main.letter !== key) { mismatched++; console.log(`  ! ${q.id} claims ${main.letter} but the key is ${key}`); }
        if (!main.text) { emptied++; continue; }
        ex.correct_reason = main.text;
        localCount++;
      }

      const inlineMain = stripInlineClaim(ex.correct_reason, own);
      if (inlineMain.letters.length) { ex.correct_reason = inlineMain.text; inline++; localCount++; }

      /* The correct option's own distractor slot duplicates correct_reason; keep
       * it in step so the file never contradicts itself. */
      const d = ex.distractor_reasons;
      if (d && typeof d === 'object') {
        for (const k of Object.keys(d)) {
          const before = String(d[k] == null ? '' : d[k]);
          const lead = stripLetterClaim(before);
          let after = lead.letter ? lead.text : before;
          const mid = stripInlineClaim(after, k === key ? own : (q.options && q.options[k]));
          if (mid.letters.length) inline++;
          after = mid.text;
          if (after !== before) {
            if (after) d[k] = after; else delete d[k];
            localCount++;
          }
        }
      }
    }

    if (localCount) {
      touched++;
      rewritten += localCount;
      if (!DRY) writeFileSync(path, JSON.stringify(bank), 'utf8');
      console.log(`${file.padEnd(20)} ${localCount} explanation(s) rewritten`);
    }
  }

  console.log(`${DRY ? '[dry run] ' : ''}${rewritten} explanation(s) across ${touched} bank(s); ${inline} inline claim(s) removed; ${emptied} left empty (skipped); ${mismatched} claim(s) named a letter other than the key.`);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) run();
