// Checks subjects/biology/site/extra/tNN.json against FORMAT.md and the real Biology lessons.
// Run: node scripts/check-biology-extra.mjs   (exit code 1 if anything is wrong)
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const { topics, lessons } = await import(new URL('../subjects/biology/src/content.js', import.meta.url));
const KINDS = { title: ['title'], list: ['items'], flow: ['steps'], cycle: ['steps'], compare: ['left', 'right'], equation: ['lhs', 'rhs'], graph: ['shape'], particles: ['mode'], cell: ['cellType'], bars: ['items'] };
const problems = [], summary = [];
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
for (const t of topics) {
  const f = path.join(root, 'subjects/biology/site/extra', t.id + '.json');
  if (!existsSync(f)) { summary.push(`${t.id}: not written yet`); continue; }
  let d; try { d = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { problems.push(`${t.id}: invalid JSON (${e.message})`); continue; }
  const P = m => problems.push(`${t.id}: ${m}`);
  if (d.topic !== t.id) P(`"topic" is ${d.topic}`);
  const ids = new Set(lessons.filter(l => l.topicId === t.id).map(l => l.id));
  const notes = d.notes || {};
  for (const [lid, secs] of Object.entries(notes)) {
    if (!ids.has(lid)) P(`notes for unknown lesson ${lid}`);
    if (!Array.isArray(secs) || !secs.length) P(`notes for ${lid} are empty`);
    for (const s of secs || []) { if (!s.h || !Array.isArray(s.p) || !s.p.length) P(`a section in ${lid} lacks h or p`); if (!['core', 'supplement'].includes(s.tier)) P(`bad tier in ${lid}: ${s.tier}`); if (/<[a-z]|\*\*/i.test(JSON.stringify(s))) P(`markup in ${lid}`); }
  }
  const missing = [...ids].filter(id => !notes[id]); if (missing.length) P(`${missing.length} lessons have no notes`);
  const qids = new Set(); let mcq = 0, wr = 0;
  for (const q of d.questions || []) {
    if (qids.has(q.id)) P(`duplicate question id ${q.id}`); qids.add(q.id);
    if (!new RegExp(`^x-${t.id}-\\d+$`).test(q.id)) P(`bad question id ${q.id}`);
    if (!ids.has(q.lessonId)) P(`${q.id}: unknown lesson ${q.lessonId}`);
    if (!['core', 'supplement'].includes(q.tier)) P(`${q.id}: bad tier`);
    if (q.type === 'mcq') { mcq++; if (!Array.isArray(q.options) || q.options.length !== 4 || new Set(q.options).size !== 4) P(`${q.id}: needs 4 different options`); if (!Number.isInteger(q.correct) || q.correct < 0 || q.correct > 3) P(`${q.id}: bad correct index`); if (!q.explanation) P(`${q.id}: no explanation`); }
    else if (q.type === 'written') { wr++; const m = /\[(\d+)\]\s*$/.exec(q.stem || ''); if (!m || +m[1] !== q.max) P(`${q.id}: [n] in stem does not match max`); if (!Array.isArray(q.rubric) || q.rubric.length !== q.max) P(`${q.id}: rubric length ${q.rubric && q.rubric.length} ≠ max ${q.max}`); }
    else P(`${q.id}: unknown type ${q.type}`);
  }
  const sc = (d.film && d.film.scenes) || [];
  if (sc.length < 6 || sc.length > 10) P(`film has ${sc.length} scenes`);
  sc.forEach((s, i) => { if (!KINDS[s.kind]) P(`film scene ${i + 1}: unknown kind ${s.kind}`); else for (const k of KINDS[s.kind]) if (s[k] == null) P(`film scene ${i + 1} (${s.kind}) lacks ${k}`); const w = words(s.say); if (w < 12 || w > 48) P(`film scene ${i + 1}: ${w} words of narration`); });
  const answers = (d.questions || []).filter(q => q.type === 'mcq').map(q => q.correct), spread = [0, 1, 2, 3].map(k => answers.filter(a => a === k).length);
  summary.push(`${t.id}: ${Object.keys(notes).length}/${ids.size} lessons, ${Object.values(notes).flat().length} sections, ${mcq} MCQ (answers A-D ${spread.join('/')}), ${wr} written, ${sc.length} scenes`);
}
console.log(summary.join('\n'));
if (problems.length) { console.log('\nPROBLEMS\n' + problems.join('\n')); process.exitCode = 1; } else console.log('\nNo problems.');
