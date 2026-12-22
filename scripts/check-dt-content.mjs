// Checks subjects/design-and-technology/site/content/<unit>.json against content/FORMAT.md.
// Run: node scripts/check-dt-content.mjs [design systems materials making]   (exit code 1 on problems)
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = path.join(root, 'subjects/design-and-technology/site/content');
const SYL = JSON.parse(readFileSync(path.join(root, 'subjects/design-and-technology/site/data/syllabus.json'), 'utf8')).editions;
const UNITS = { design: ['1.1', '1.2', '1.3'], systems: ['1.4', '1.5', '1.6', '1.7', '1.8'], materials: ['2.1'], making: ['2.2', '2.3', '2.4', '2.5'] };
const KINDS = { title: ['title'], list: ['items'], flow: ['steps'], cycle: ['steps'], compare: ['left', 'right'], equation: ['lhs', 'rhs'], graph: ['shape'], bars: ['items'], parts: ['items'] };
const LABS = 'sketch projection materials joints processes tools mechanisms structures electronics'.split(' ');
const ids = {}; for (const ed of Object.keys(SYL)) { ids[ed] = new Set(); for (const s of SYL[ed].subtopics) { ids[ed].add(s.id); for (const p of s.points) ids[ed].add(p.id); } }
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const only = process.argv.slice(2), problems = [], summary = [], seen = new Set();
const covered = { 2028: new Set(), 2027: new Set() };
for (const unit of Object.keys(UNITS)) {
  if (only.length && !only.includes(unit)) continue;
  const f = path.join(dir, unit + '.json');
  if (!existsSync(f)) { summary.push(`${unit}: not written yet`); continue; }
  let d; try { d = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { problems.push(`${unit}: invalid JSON (${e.message})`); continue; }
  const P = m => problems.push(`${unit}: ${m}`);
  if (d.unit !== unit) P(`"unit" is ${d.unit}`);
  const L = d.lessons || []; let n = { mcq: 0, written: 0, cards: 0, films: 0, tables: 0, diagrams: 0 };
  if (L.length < 4) P(`only ${L.length} lessons`);
  for (const l of L) {
    const at = `lesson ${l.id}`;
    if (!/^[a-z0-9-]+$/.test(l.id || '')) P(`${at}: bad id`); if (seen.has(l.id)) P(`${at}: duplicate id`); seen.add(l.id);
    if (!l.title || !l.summary) P(`${at}: needs title and summary`);
    if (!Array.isArray(l.editions) || !l.editions.length || l.editions.some(e => !SYL[e])) P(`${at}: bad editions`);
    for (const [ed, list] of Object.entries(l.syllabus || {})) { if (!SYL[ed]) { P(`${at}: syllabus edition ${ed}`); continue; } for (const x of list) { if (!ids[ed].has(x)) P(`${at}: ${ed} syllabus id ${x} does not exist`); covered[ed].add(x); } }
    if (!Object.keys(l.syllabus || {}).length) P(`${at}: no syllabus mapping`);
    const secs = l.sections || []; if (secs.length < 5 || secs.length > 10) P(`${at}: ${secs.length} sections (5–10)`);
    for (const s of secs) { if (!s.h || !Array.isArray(s.p) || !s.p.length) P(`${at}: a section lacks h or p`); const w = words(s.p.join(' ')); if (w < 70 || w > 240) P(`${at}: section "${s.h}" is ${w} words (70–240)`); if (/<[a-z]|\*\*/i.test(JSON.stringify(s))) P(`${at}: markup in "${s.h}"`); }
    secs.forEach(s => {
      let n = 0; for (const p of s.p || []) { const m = /^(\d+)\. /.exec(p); if (m) { if (+m[1] !== n + 1) P(`${at}: step ${m[1]} out of order in "${s.h}"`); n = +m[1]; } else n = 0; }
      if (s.ask == null) return;
      if (typeof s.ask === 'string' ? !(l.mcq || []).some(q => q.id === s.ask) : !(Number.isInteger(s.ask) && (l.cards || [])[s.ask])) P(`${at}: "${s.h}" asks ${s.ask}, which is not one of the lesson's MCQs or cards`);
    });
    const asked = secs.map(s => s.ask).filter(x => x != null); if (new Set(asked).size !== asked.length) P(`${at}: two sections ask the same question`);
    for (const x of [...(l.tables || []), ...(l.diagrams || [])]) if (x.after != null && !(Number.isInteger(x.after) && secs[x.after])) P(`${at}: "${x.title}" goes after section ${x.after}, which does not exist`);
    const text = [l.summary, ...secs.flatMap(s => [s.h, ...s.p]), ...(l.tables || []).flatMap(t => t.rows.flat())].join(' ').toLowerCase();
    if ((l.tables || []).length < 1) P(`${at}: no table`);
    for (const t of l.tables || []) { n.tables++; if (!t.title || !Array.isArray(t.headers) || !Array.isArray(t.rows) || !t.rows.length) P(`${at}: bad table`); else for (const r of t.rows) if (!Array.isArray(r) || r.length !== t.headers.length) P(`${at}: table "${t.title}" has a row of the wrong length`); }
    if ((l.diagrams || []).length < 1) P(`${at}: no diagram`);
    for (const g of l.diagrams || []) { n.diagrams++; if (!KINDS[g.kind]) P(`${at}: diagram kind ${g.kind}`); else for (const k of KINDS[g.kind]) if (g[k] == null) P(`${at}: diagram "${g.title}" lacks ${k}`); if (!g.title || !g.caption) P(`${at}: diagram lacks title or caption`); }
    const kw = l.keywords || []; if (kw.length < 6 || kw.length > 14) P(`${at}: ${kw.length} key words`); for (const k of kw) if (!text.includes(String(k).toLowerCase())) P(`${at}: key word "${k}" not in the text`);
    const mq = l.mcq || []; if (mq.length < 6) P(`${at}: ${mq.length} MCQs (at least 6)`);
    for (const q of mq) { n.mcq++; if (!q.id || !q.q || !Array.isArray(q.options) || q.options.length !== 4 || !(q.answer >= 0 && q.answer < 4) || !q.why) P(`${at}: bad MCQ ${q.id}`); }
    const wr = l.written || []; if (wr.length < 3) P(`${at}: ${wr.length} written questions (at least 3)`);
    for (const q of wr) { n.written++; if (!q.id || !q.q || !(q.marks >= 1 && q.marks <= 12) || !Array.isArray(q.scheme) || q.scheme.length < q.marks || !q.model) P(`${at}: bad written question ${q.id}`); }
    const cs = l.cards || []; if (cs.length < 8) P(`${at}: ${cs.length} cards (at least 8)`); for (const c of cs) { n.cards++; if (!c.front || !c.back) P(`${at}: a card lacks front or back`); }
    for (const fm of l.films || []) { n.films++; const sc = fm.scenes || []; if (!fm.title || sc.length < 6 || sc.length > 10) P(`${at}: film "${fm.title}" has ${sc.length} scenes`); sc.forEach((s, j) => { if (!KINDS[s.kind] || s.kind === 'parts') P(`${at}: film scene ${j + 1} kind ${s.kind}`); else for (const k of KINDS[s.kind]) if (s[k] == null) P(`${at}: film scene ${j + 1} lacks ${k}`); const w = words(s.say); if (w < 10 || w > 40) P(`${at}: film scene ${j + 1} narration is ${w} words`); }); }
    if (l.lab && !LABS.includes(l.lab)) P(`${at}: unknown lab ${l.lab}`);
  }
  if (n.films < Math.ceil(L.length / 2)) P(`${n.films} films for ${L.length} lessons (need at least half)`);
  const subs = SYL['2028'].subtopics.filter(s => UNITS[unit].some(u => s.id === u || s.id.startsWith(u + '.')) && (s.points.length || !SYL['2028'].subtopics.some(o => o.id.startsWith(s.id + '.'))));
  for (const s of subs) { const q = (d.quick || {})[s.id]; if (!q) { P(`quick notes missing for ${s.id}`); continue; } if (!Array.isArray(q.points) || q.points.length < 7 || q.points.length > 14) P(`quick ${s.id}: ${q.points ? q.points.length : 0} points (7–14)`); for (const p of q.points || []) if (words(p) > 32) P(`quick ${s.id}: a point is over 32 words`); const qt = (q.points || []).join(' ').toLowerCase(); for (const w of q.terms || []) if (!qt.includes(String(w).toLowerCase())) P(`quick ${s.id}: term "${w}" not in its points`); if (!q.watch) P(`quick ${s.id}: no watch line`); }
  summary.push(`${unit}: ${L.length} lessons, ${n.mcq} MCQs, ${n.written} written, ${n.cards} cards, ${n.tables} tables, ${n.diagrams} diagrams, ${n.films} films, ${Object.keys(d.quick || {}).length} quick-note subtopics`);
}
if (!only.length) for (const s of SYL['2027'].subtopics) for (const p of s.points) if (!covered['2027'].has(p.id) && !covered['2027'].has(s.id)) problems.push(`2027 point ${p.id} (${p.text.slice(0, 60)}) is not mapped to any lesson`);
if (!only.length) for (const s of SYL['2028'].subtopics) for (const p of s.points) if (!covered['2028'].has(p.id) && !covered['2028'].has(s.id)) problems.push(`2028 point ${p.id} is not mapped to any lesson`);
if (!only.length) for (const s of SYL['2028'].subtopics) { if (s.points.length && !s.points.some(p => covered['2028'].has(p.id)) && !covered['2028'].has(s.id)) problems.push(`2028 subtopic ${s.id} ${s.title} is not taught by any lesson`); }
console.log(summary.join('\n'));
if (problems.length) { console.log('\nPROBLEMS\n' + problems.join('\n')); process.exitCode = 1; } else console.log('\nNo problems.');
