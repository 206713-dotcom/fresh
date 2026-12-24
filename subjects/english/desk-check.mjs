/* Check the Practice Desk bank (desk-bank.mjs, desk-texts.mjs). Run: node subjects/english/desk-check.mjs
   Every task must be complete, its marks must add up, its quotations must be in its text, its model answer must
   fit the word target, and the page's point-spotting must find the model answer's own points (so the patterns work). */
import { TASKS, PARTS, LEVELS, texts } from './desk-bank.mjs';
import { countWords, pointsFound, quotations, copiedRuns, keptWords } from './desk-mark.mjs';

const errors = [], warn = [];
const bad = (t, msg) => errors.push(`${t.id}: ${msg}`);
const range = (s) => { const [lo, hi = lo] = String(s).split('–').map(Number); return [lo, hi]; };
const srcOf = (t) => (t.texts || (t.text ? [t.text] : [])).map((k) => texts[k]?.body || '').join('\n\n');

// levels: bands run from the top mark down to 0 without gaps
for (const [key, l] of Object.entries(LEVELS)) {
  let expect = l.max;
  for (const [r, d] of l.bands) { const [lo, hi] = range(r); if (hi !== expect || lo > hi || !d) errors.push(`LEVELS.${key}: band ${r} should end at ${expect}`); expect = lo - 1; }
  if (expect !== -1) errors.push(`LEVELS.${key}: bands do not reach 0`);
}
for (const [k, x] of Object.entries(texts)) if (!x.title || !x.kind || !x.body || x.body.includes('${')) errors.push(`text ${k}: incomplete`);

const ids = new Set();
for (const t of TASKS) {
  if (ids.has(t.id)) bad(t, 'duplicate id'); ids.add(t.id);
  const part = PARTS.find((p) => p.id === t.part);
  if (!part) { bad(t, 'unknown part ' + t.part); continue; }
  for (const k of t.texts || (t.text ? [t.text] : [])) if (!texts[k]) bad(t, 'unknown text ' + k);
  if (!Array.isArray(t.checklist) || !t.checklist.length) bad(t, 'no checklist');
  const src = srcOf(t);
  if (t.parts) {
    const total = t.parts.reduce((n, p) => n + p.m, 0);
    if (total !== part.marks) bad(t, `parts add up to ${total}, not ${part.marks}`);
    t.parts.forEach((p, i) => {
      if (!p.q || !p.a || !p.pts?.length || !p.m) return bad(t, `part ${i + 1} incomplete`);
      if (!new RegExp(`\\[${p.m}\\]\\s*$`).test(p.q)) bad(t, `part ${i + 1}: the question should end with [${p.m}]`);
      if (p.pts.length < p.m) bad(t, `part ${i + 1}: fewer points than marks`);
      const got = pointsFound(p.a, p.pts).filter(Boolean).length;
      if (got < p.m) bad(t, `part ${i + 1}: the model answer is spotted for ${got} of ${p.m} marks (${p.pts.filter((_, j) => !pointsFound(p.a, p.pts)[j]).map((x) => x.a).join(' / ')})`);
      if (p.avoid) { const kept = keptWords(p.a, p.avoid); if (kept.length) bad(t, `part ${i + 1}: the model keeps the text’s word(s) ${kept.join(', ')}`); }
      const free = pointsFound(p.q, p.pts).filter(Boolean).length;
      if (free) warn.push(`${t.id} part ${i + 1}: copying out the question is spotted for ${free} point(s)`);
      p.pts.forEach((x, j) => { if (!x.a || !x.k?.length) bad(t, `part ${i + 1} point ${j + 1} incomplete`); });
    });
  } else {
    if (!t.levels?.length || !t.prompt || !t.model) { bad(t, 'incomplete'); continue; }
    const max = t.levels.reduce((n, k) => n + (LEVELS[k]?.max ?? NaN), 0);
    if (!t.warmup && max !== part.marks) bad(t, `levels add up to ${max}, not ${part.marks}`);
    if (!new RegExp(`\\[${t.warmup ? max : part.marks}\\]\\s*$`).test(t.prompt)) bad(t, `the prompt should end with [${t.warmup ? max : part.marks}]`);
    const n = countWords(t.model), [lo, hi] = t.target || [0, Infinity];
    const opening = /opening/i.test(t.modelNote || '');
    if (!opening && t.target && (n > hi * 1.12 || n < lo * 0.88)) bad(t, `model answer is ${n} words; target ${t.target.join('–')}`);
    if (t.target?.[0] === 0 && n > hi) bad(t, `summary model is ${n} words, over ${hi}`);
    if (opening && n < 90) bad(t, `model opening is only ${n} words`);
    if (t.points) {
      const found = pointsFound(t.model, t.points), got = found.filter(Boolean).length, need = t.part === 'p1q2a' ? t.points.length - 1 : Math.ceil(t.points.length * 0.6);
      if (got < need) bad(t, `the model answer is spotted for ${got} of ${t.points.length} points (missing: ${t.points.filter((_, j) => !found[j]).map((x) => x.a).join(' / ')})`);
      t.points.forEach((x, j) => { if (!x.a || !x.k?.length) bad(t, `point ${j + 1} incomplete`); });
    }
    if (src) {
      // (an extended response never quotes the text: speech marks there hold the characters' new words)
      if (t.part !== 'p1q4') for (const q of quotations(t.model, src, t.paras)) {
        if (!q.found) bad(t, `quotation not in the text: “${q.q}”`);
        else if (!q.inParas) bad(t, `quotation from paragraph ${q.para}, not ${t.paras.join(' or ')}: “${q.q}”`);
      }
      if (t.need) { const qs = quotations(t.model, src, t.paras).filter((q) => q.found && q.inParas); if (qs.length < t.need) bad(t, `the model quotes ${qs.length} choices; the task asks for ${t.need}`); }
      const copied = copiedRuns(t.model, src, { quotesOk: true });
      if (copied.length) warn.push(`${t.id}: the model repeats the text word for word: ${copied.join(' | ')}`);
    }
    if (t.paras) { const nP = src.split(/\n\s*\n/).length; if (t.paras.some((p) => p > nP)) bad(t, `the text has only ${nP} paragraphs`); }
  }
}
for (const id of ['comprehension', 'summary', 'language', 'extended', 'directed', 'evaluation', 'descriptive', 'narrative', 'attitude', 'short-language'])
  if (!ids.has(id)) errors.push(`missing task ${id} (the Planner and older links open it)`);
for (const p of PARTS) if (!TASKS.some((t) => t.part === p.id)) errors.push(`part ${p.id} has no tasks`);
const all = JSON.stringify(TASKS);
if (all.includes('${')) errors.push('a task contains ${');

for (const w of warn) console.log('note: ' + w);
if (errors.length) { console.error(errors.map((e) => '✗ ' + e).join('\n')); process.exit(1); }
console.log(`Practice Desk: ${TASKS.length} tasks in ${PARTS.length} question parts, ${Object.keys(texts).length} texts. All checks passed.`);
