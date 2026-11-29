// Checks subjects/biology/site/extra2/tNN.json (pass 2: syllabus audit, tables, diagrams, key words, films).
// Run: node scripts/check-biology-extra2.mjs [t05 t06 …]   (no arguments: every topic; exit code 1 on problems)
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const { topics, lessons } = await import(new URL('../subjects/biology/src/content.js', import.meta.url));
const SYL = JSON.parse(readFileSync(path.join(root, 'subjects/biology/site/extra/syllabus.json'), 'utf8')).objectives;
const KINDS = { title: ['title'], list: ['items'], flow: ['steps'], cycle: ['steps'], compare: ['left', 'right'], equation: ['lhs', 'rhs'], graph: ['shape'], particles: ['mode'], cell: ['cellType'], bars: ['items'], parts: ['items'], gis: ['key'] };
const GIS = 'plant-cell animal-cell bacterial-cell leaf root-stem digestive tooth villus enzyme heart vessels lungs alveolus urinary nephron reflex synapse eye skin flower wind-flower male female fetus dna carbon nitrogen fermenter growth-curve'.split(' ');
const only = process.argv.slice(2);
const problems = [], summary = [];
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
for (const t of topics) {
  if (only.length && !only.includes(t.id)) continue;
  const f = path.join(root, 'subjects/biology/site/extra2', t.id + '.json');
  if (!existsSync(f)) { summary.push(`${t.id}: not written yet`); continue; }
  let d; try { d = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { problems.push(`${t.id}: invalid JSON (${e.message})`); continue; }
  const P = m => problems.push(`${t.id}: ${m}`);
  if (d.topic !== t.id) P(`"topic" is ${d.topic}`);
  const ids = new Set(lessons.filter(l => l.topicId === t.id).map(l => l.id));
  const objs = SYL.filter(o => o.id.split('.')[0] === String(t.n)), map = d.objectives || {};
  for (const o of objs) { const ls = map[o.id]; if (!Array.isArray(ls) || !ls.length) P(`objective ${o.id} is not mapped to a lesson`); else for (const l of ls) if (!ids.has(l)) P(`objective ${o.id}: unknown lesson ${l}`); }
  for (const k of Object.keys(map)) if (!objs.some(o => o.id === k)) P(`objective ${k} is not in the syllabus for topic ${t.n}`);
  const tierOf = id => (objs.find(o => o.id === id) || {}).tier;
  for (const [lid, secs] of Object.entries(d.notes || {})) { if (!ids.has(lid)) P(`notes for unknown lesson ${lid}`); for (const s of secs) { if (!s.h || !Array.isArray(s.p) || !s.p.length) P(`a note in ${lid} lacks h or p`); if (!['core', 'supplement'].includes(s.tier)) P(`bad tier in ${lid}`); for (const o of s.obj || []) { if (!tierOf(o)) P(`note in ${lid} cites unknown objective ${o}`); else if (tierOf(o) === 'supplement' && s.tier === 'core') P(`note in ${lid} covers Supplement ${o} but is tagged core`); } if (/<[a-z]|\*\*/i.test(JSON.stringify(s))) P(`markup in ${lid}`); } }
  let nt = 0, nd = 0;
  for (const lid of ids) {
    const tb = (d.tables || {})[lid] || [], dg = (d.diagrams || {})[lid] || [];
    if (!tb.length) P(`lesson ${lid} has no table`); if (!dg.length) P(`lesson ${lid} has no diagram`);
    for (const x of tb) { nt++; if (!x.title || !Array.isArray(x.headers) || !Array.isArray(x.rows) || !x.rows.length) P(`bad table in ${lid}`); else for (const r of x.rows) if (!Array.isArray(r) || r.length !== x.headers.length) P(`table "${x.title}" in ${lid} has a row of the wrong length`); }
    for (const x of dg) { nd++; if (!KINDS[x.kind]) P(`diagram in ${lid}: unknown kind ${x.kind}`); else for (const k of KINDS[x.kind]) if (x[k] == null) P(`diagram "${x.title}" in ${lid} lacks ${k}`); if (!x.title || !x.caption) P(`diagram in ${lid} lacks title or caption`); if (x.kind === 'gis' && !GIS.includes(x.key)) P(`diagram in ${lid}: unknown gis key ${x.key}`); }
  }
  for (const k of Object.keys(d.tables || {}).concat(Object.keys(d.diagrams || {}), Object.keys(d.keywords || {}))) if (!ids.has(k)) P(`unknown lesson ${k}`);
  const extra1 = (() => { try { return JSON.parse(readFileSync(path.join(root, 'subjects/biology/site/extra', t.id + '.json'), 'utf8')); } catch (e) { return {}; } })();
  for (const lid of ids) {
    const kw = (d.keywords || {})[lid] || []; if (kw.length < 4) P(`lesson ${lid} has ${kw.length} key words`);
    const l = lessons.find(x => x.id === lid), text = [l.body, ...(l.sections || []).map(s => s[1]), ...((extra1.notes || {})[lid] || []).flatMap(s => s.p), ...((d.notes || {})[lid] || []).flatMap(s => s.p)].join(' ').toLowerCase();
    for (const k of kw) if (!text.includes(String(k).toLowerCase())) P(`key word "${k}" is not in the text of ${lid}`);
  }
  const films = d.films || [];
  if (films.length < 3) P(`${films.length} films (need 3)`);
  films.forEach((fm, i) => { if (!ids.has(fm.lessonId)) P(`film ${i + 1}: unknown lesson ${fm.lessonId}`); const sc = fm.scenes || []; if (sc.length < 6 || sc.length > 10) P(`film ${i + 1} has ${sc.length} scenes`); sc.forEach((s, j) => { if (!KINDS[s.kind] || s.kind === 'parts' || s.kind === 'gis') P(`film ${i + 1} scene ${j + 1}: kind ${s.kind}`); else for (const k of KINDS[s.kind]) if (s[k] == null) P(`film ${i + 1} scene ${j + 1} lacks ${k}`); const w = words(s.say); if (w < 10 || w > 40) P(`film ${i + 1} scene ${j + 1}: ${w} words`); }); });
  summary.push(`${t.id}: ${objs.length} objectives mapped, ${Object.values(d.notes || {}).flat().length} new notes, ${nt} tables, ${nd} diagrams, ${Object.values(d.keywords || {}).flat().length} key words, ${films.length} films`);
}
console.log(summary.join('\n'));
if (problems.length) { console.log('\nPROBLEMS\n' + problems.join('\n')); process.exitCode = 1; } else console.log('\nNo problems.');
