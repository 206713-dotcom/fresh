// Checks subjects/design-and-technology/site/content/papers.json against content/PAPERS.md.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = path.join(root, 'subjects/design-and-technology/site/content');
const f = path.join(dir, 'papers.json'), problems = [], P = m => problems.push(m);
if (!existsSync(f)) { console.log('papers.json: not written yet'); process.exit(1); }
const lessonIds = new Set(['design', 'systems', 'materials', 'making'].flatMap(u => { try { return JSON.parse(readFileSync(path.join(dir, u + '.json'), 'utf8')).lessons.map(l => l.id); } catch (e) { return []; } }));
let d; try { d = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { console.log('papers.json: invalid JSON ' + e.message); process.exit(1); }
const FORMAT = { '2028-1': [60, 50], '2028-3': [60, 50], '2027-1': [75, 50], '2027-3': [60, 50] }, count = {}, ids = new Set();
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
for (const p of d.papers || []) {
  const at = `paper ${p.id}`, key = `${p.edition}-${p.paper}`;
  if (!FORMAT[key]) { P(`${at}: unknown edition/paper ${key}`); continue; }
  count[key] = (count[key] || 0) + 1;
  if (ids.has(p.id)) P(`${at}: duplicate id`); ids.add(p.id);
  if (p.minutes !== FORMAT[key][0] || p.marks !== FORMAT[key][1]) P(`${at}: should be ${FORMAT[key][0]} minutes and ${FORMAT[key][1]} marks`);
  if (!p.title || !Array.isArray(p.instructions) || !p.instructions.length || !Array.isArray(p.technique) || p.technique.length < 3) P(`${at}: needs title, instructions and at least 3 technique lines`);
  const sections = p.sections || [{ questions: p.questions || [] }];
  let total = 0;
  for (const s of sections) {
    const qs = s.questions || []; if (!qs.length) P(`${at}: an empty section`);
    const qMarks = qs.map(q => {
      let m = 0;
      if (!q.id || !Array.isArray(q.parts) || !q.parts.length) P(`${at}: question ${q.id} has no parts`);
      for (const pt of q.parts || []) {
        if (ids.has(pt.id) || !pt.id) P(`${at}: part id ${pt.id} missing or repeated`); ids.add(pt.id);
        if (!pt.q || !(pt.marks >= 1)) P(`${at}: part ${pt.id} lacks q or marks`);
        m += pt.marks || 0;
        if (pt.type === 'design') { const c = pt.checklist || []; if (!c.length || c.reduce((a, x) => a + (+x[1] || 0), 0) !== pt.marks) P(`${at}: design part ${pt.id} checklist must add up to ${pt.marks}`); }
        else if (!Array.isArray(pt.scheme) || pt.scheme.length < pt.marks) P(`${at}: part ${pt.id} needs at least ${pt.marks} scheme points`);
        if (!pt.model || !pt.tip) P(`${at}: part ${pt.id} needs model and tip`);
        for (const l of pt.lessons || []) if (lessonIds.size && !lessonIds.has(l)) P(`${at}: part ${pt.id} links unknown lesson ${l}`);
        if (/<[a-z]|\*\*/i.test(JSON.stringify(pt))) P(`${at}: markup in part ${pt.id}`);
      }
      return m;
    });
    if (s.choose) { if (new Set(qMarks).size > 1) P(`${at}: questions to choose between must carry equal marks (${qMarks.join(', ')})`); total += qMarks[0] * s.choose; }
    else total += qMarks.reduce((a, b) => a + b, 0);
  }
  if (total !== p.marks) P(`${at}: marks add up to ${total}, not ${p.marks}`);
}
for (const k of Object.keys(FORMAT)) if ((count[k] || 0) < 3) P(`only ${count[k] || 0} mock papers for ${k} (need 3)`);
console.log(Object.entries(count).map(([k, n]) => `${k}: ${n} papers`).join('\n'));
if (problems.length) { console.log('\nPROBLEMS\n' + problems.join('\n')); process.exitCode = 1; } else console.log('\nNo problems.');
