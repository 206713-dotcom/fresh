// node subjects/biology/test/marks.mjs [-v] — checks the short-answer marker (site/bmark.js) on every written question
// of up to 3 marks: an answer made of the mark-scheme points scores full marks, a copy of the question scores 0, and a
// point said only after "not" does not count. Prints a summary; exit 1 if a check falls below its line.
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url)), bio = join(here, '..'), site = join(bio, 'site');
globalThis.LocalMarker = createRequire(import.meta.url)(join(bio, '..', 'local-marker.js'));
const { keyMark, canCheck, isNote, altsOf } = await import(pathToFileURL(join(site, 'bmark.js')).href);
const C = await import(pathToFileURL(join(bio, 'src', 'content.js')).href);
const verbose = process.argv.includes('-v');

const all = C.questions.filter(q => q.type === 'written');
for (const d of ['extra']) for (const f of readdirSync(join(site, d)).filter(f => /^t\d\d\.json$/.test(f)))
  for (const q of JSON.parse(readFileSync(join(site, d, f), 'utf8')).questions || []) if (q.type === 'written' && Array.isArray(q.rubric)) all.push({ ...q, max: q.max || q.rubric.length });
for (const f of readdirSync(join(site, 'sub')).filter(f => /^t\d\d\.json$/.test(f)))
  for (const q of JSON.parse(readFileSync(join(site, 'sub', f), 'utf8')).questions || []) for (const p of q.parts || [])
    if (p.type !== 'mcq' && Array.isArray(p.rubric)) all.push({ id: q.id + ' ' + p.label, type: 'written', stem: p.stem, max: p.max, rubric: p.rubric, explanation: p.explanation || '' });
const qs = all.filter(canCheck);

// a student's version of a point: its first way of earning it (site/bmark.js reads the mark scheme), without brackets
const say = p => (altsOf(p)[0] || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
let full = 0, copy0 = 0, negN = 0, neg0 = 0; const fails = [];
for (const q of qs) {
  const pts = q.rubric.filter(p => !isNote(p)), need = Math.min(q.max, pts.length);
  const r = keyMark(q, pts.map(say).join('. ') + '.');
  if (r.score >= need) full++; else fails.push(`model ${r.score}/${need}${r.flag ? " [" + r.flag + "]" : ""}  ${q.id}: ${pts.map(say).join(" | ")}`);
  if (keyMark(q, q.stem.replace(/\s*\[\d+\]\s*$/, '')).score === 0) copy0++; else fails.push(`copy scored  ${q.id}: ${q.stem}`);
  for (const p of pts) {
    if (/\b(?:not|no|never|cannot|nor|none)\b|n't/i.test(p) || /\d/.test(p) || /^\s*\(?[A-H]\)?\s/.test(p)) continue;
    negN++; const n = keyMark({ ...q, rubric: [p], max: 1 }, 'It is not true that ' + say(p).toLowerCase().replace(/[,:;]/g, ' ').replace(/\b(?:but|whereas|however|although|though|instead|while|which)\b/g, ' ') + '.');
    if (n.score === 0) neg0++; else fails.push(`negated scored  ${q.id}: ${say(p)}`);
  }
}
// answers a student might write, with the mark each should get
const E = (stem, max, rubric) => ({ id: stem.slice(0, 30), type: 'written', stem, max, rubric });
const enz = E('Explain why enzyme activity falls above the optimum temperature.', 2, ['enzyme is denatured ;', 'active site changes shape ;']);
const lab = E('Identify the parts labelled A, B and C on Fig. 1.1.', 3, ['A substrate ;', 'B active site ;', 'C product(s) ;']);
const tubes = E('Which tubes contained starch?', 1, ['W and Y ;']);
const pct = E('Calculate the percentage increase in the heart rate.', 2, ['(134 − 64) ÷ 64 × 100 ;', '109 (%) ; A 109.4']);
const mol = E('State the type of molecule that all enzymes are made of.', 1, ['protein ;']);
const fit = E('Suggest which student is fitter. Give two reasons from Fig. 2.1.', 3, ['student R ;', 'lower resting heart rate ;', 'returns to resting rate faster ;', 'max 3']);
const heart = E('Describe coronary heart disease.', 3, ['blockage / narrowing of coronary arteries ;', 'by fatty deposits / blood clot ;', 'less blood / oxygen / glucose reaches heart muscle ;', 'max 3']);
const CASES = [
  [enz, 'The enzyme is denatured so the active site changes shape.', 2], [enz, 'The enzyme is not denatured, but the active site changes shape.', 1],
  [enz, 'The enzymes get denaturation and the shape of the active site is changed.', 2], [enz, 'Explain why enzyme activity falls above the optimum temperature', 0],
  [lab, 'A is the substrate, B is the active site and C is the products', 3], [lab, 'A active site, B substrate, C products', 1], [lab, 'substrate, active site, products', 3],
  [tubes, 'W and Y', 1], [tubes, 'W, X and Y', 0], [pct, '109%', 2], [pct, '(134 - 64) / 64 x 100 = 109.4 %', 2], [pct, '70', 0],
  [mol, 'protein', 1], [mol, 'carbohydrate', 0], [fit, 'Student R, because R has a lower resting heart rate and returns to resting rate faster.', 3],
  [fit, 'Student S has a lower resting heart rate.', 1], [heart, 'Fatty deposits narrow the coronary arteries so less oxygen reaches the heart muscle.', 3],
  [heart, 'The heart muscle gets oxygen.', 0]
];
let cases = 0;
for (const [q, a, want] of CASES) { const got = keyMark(q, a).score; if (got === want) cases++; else fails.push(`case ${got}/${q.max}, want ${want}: ${a}`); }
const pc = (a, b) => (100 * a / b).toFixed(1) + '%';
console.log(`${qs.length} short written questions (of ${all.length} written)`);
console.log(`model answers full marks: ${full}/${qs.length} (${pc(full, qs.length)})`);
console.log(`question copies scoring 0: ${copy0}/${qs.length} (${pc(copy0, qs.length)})`);
console.log(`points said after "not" scoring 0: ${neg0}/${negN} (${pc(neg0, negN)})`);
console.log(`answers a student might write: ${cases}/${CASES.length}`);
if (verbose) fails.forEach(f => console.log('  ' + f));
const ok = full / qs.length >= 0.97 && copy0 === qs.length && neg0 / negN >= 0.99 && cases === CASES.length;
if (!ok) { if (!verbose) fails.slice(0, 15).forEach(f => console.log('  ' + f)); process.exit(1); }
console.log('ok');
