// Checks subjects/biology/site/quick/tNN.json: quick revision notes for every syllabus subtopic.
// Run: node scripts/check-biology-quick.mjs [t05 t06 …]   (no arguments: every topic; exit code 1 on problems)
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const { topics } = await import(new URL('../subjects/biology/src/content.js', import.meta.url));
const SYL = JSON.parse(readFileSync(path.join(root, 'subjects/biology/site/extra/syllabus.json'), 'utf8'));
const only = process.argv.slice(2), problems = [], summary = [];
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
for (const t of topics) {
  if (only.length && !only.includes(t.id)) continue;
  const f = path.join(root, 'subjects/biology/site/quick', t.id + '.json');
  if (!existsSync(f)) { summary.push(`${t.id}: not written yet`); continue; }
  let d; try { d = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { problems.push(`${t.id}: invalid JSON (${e.message})`); continue; }
  const P = m => problems.push(`${t.id}: ${m}`);
  if (d.topic !== t.id) P(`"topic" is ${d.topic}`);
  const subs = Object.keys(SYL.subtopics).filter(k => k.split('.')[0] === String(t.n));
  let np = 0;
  for (const k of subs) {
    const q = (d.subtopics || {})[k]; if (!q) { P(`subtopic ${k} is missing`); continue; }
    const objs = SYL.objectives.filter(o => o.id.startsWith(k + '.')), pts = q.points || [];
    if (pts.length < 4 || pts.length > 10) P(`${k} has ${pts.length} points (4–10)`);
    np += pts.length;
    for (const p of pts) {
      if (!p.t || words(p.t) > 32) P(`${k}: a point is empty or over 32 words: "${String(p.t).slice(0, 50)}"`);
      if (!['core', 'supplement'].includes(p.tier)) P(`${k}: bad tier`);
      for (const o of p.obj || []) { const so = objs.find(x => x.id === o); if (!so) P(`${k}: point cites ${o}, not in this subtopic`); else if (so.tier === 'supplement' && p.tier === 'core') P(`${k}: point covers Supplement ${o} but is tagged core`); }
      if (/<[a-z]|\*\*/i.test(p.t)) P(`${k}: markup in a point`);
    }
    for (const o of objs) if (!pts.some(p => (p.obj || []).includes(o.id))) P(`${k}: objective ${o.id} is not covered by any point`);
    const text = pts.map(p => p.t).join(' ').toLowerCase();
    if (!Array.isArray(q.terms) || q.terms.length < 3 || q.terms.length > 8) P(`${k}: needs 3–8 terms`);
    for (const w of q.terms || []) if (!text.includes(String(w).toLowerCase())) P(`${k}: term "${w}" is not in its points`);
    if (!q.watch || words(q.watch) > 30) P(`${k}: "watch" (one common mistake, at most 30 words) is missing or too long`);
  }
  for (const k of Object.keys(d.subtopics || {})) if (!subs.includes(k)) P(`unknown subtopic ${k}`);
  summary.push(`${t.id}: ${subs.length} subtopics, ${np} points`);
}
console.log(summary.join('\n'));
if (problems.length) { console.log('\nPROBLEMS\n' + problems.join('\n')); process.exitCode = 1; } else console.log('\nNo problems.');
