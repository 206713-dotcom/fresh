// Checks subjects/biology/site/films2/tNN.json: one film per syllabus subtopic (see site/films2/FORMAT.md).
// Run: node scripts/check-biology-films2.mjs [t09 t11 …]   (no arguments: every topic file that exists)
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = path.join(root, 'subjects/biology/site/films2');
const SYL = JSON.parse(readFileSync(path.join(root, 'subjects/biology/site/extra/syllabus.json'), 'utf8'));
const { lessons } = await import(new URL('../subjects/biology/src/content.js', import.meta.url));
const KINDS = { title: ['title'], list: ['items'], flow: ['steps'], cycle: ['steps'], compare: ['left', 'right'], equation: ['lhs', 'rhs'], graph: ['shape'], bars: ['items'], particles: ['mode'], cell: ['cellType'] };
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const only = process.argv.slice(2), problems = [], summary = [];
const files = only.length ? only : readdirSync(dir).filter(f => /^t\d\d\.json$/.test(f)).map(f => f.slice(0, 3));
for (const t of files) {
  const f = path.join(dir, t + '.json'), P = m => problems.push(`${t}: ${m}`);
  if (!existsSync(f)) { summary.push(`${t}: not written yet`); continue; }
  let d; try { d = JSON.parse(readFileSync(f, 'utf8')); } catch (e) { P(`invalid JSON (${e.message})`); continue; }
  if (d.topic !== t) P(`"topic" is ${d.topic}`);
  const n = String(+t.slice(1)), subs = Object.keys(SYL.subtopics).filter(k => k.split('.')[0] === n);
  let scenes = 0, secs = 0;
  for (const k of subs) {
    const fm = (d.films || []).find(x => x.subtopic === k); if (!fm) { P(`no film for subtopic ${k}`); continue; }
    const at = `film ${k}`, objs = SYL.objectives.filter(o => o.id.startsWith(k + '.')), tier = id => (objs.find(o => o.id === id) || {}).tier;
    if (!fm.title) P(`${at}: no title`);
    const l = lessons.find(x => x.id === fm.lessonId); if (!l) P(`${at}: unknown lessonId ${fm.lessonId}`); else if (l.topicId !== t) P(`${at}: lesson ${fm.lessonId} is not in ${t}`);
    const sc = fm.scenes || []; scenes += sc.length;
    if (sc.length < 10 || sc.length > 16) P(`${at}: ${sc.length} scenes (10–16)`);
    if (sc[0] && sc[0].kind !== 'title') P(`${at}: first scene must be a title`);
    if (sc.length && sc[sc.length - 1].kind !== 'list') P(`${at}: last scene must be a recap list`);
    let run = 1;
    sc.forEach((s, j) => {
      const sat = `${at} scene ${j + 1}`;
      if (!KINDS[s.kind]) P(`${sat}: kind ${s.kind}`); else for (const x of KINDS[s.kind]) if (s[x] == null) P(`${sat}: lacks ${x}`);
      const w = words(s.say); secs += w / 2.6 + 1.2; if (w < 15 || w > 40) P(`${sat}: ${w} words of narration (15–40)`);
      if (!['core', 'supplement'].includes(s.tier)) P(`${sat}: tier`);
      for (const o of s.obj || []) { if (!tier(o)) P(`${sat}: objective ${o} is not in ${k}`); else if (tier(o) === 'supplement' && s.tier === 'core') P(`${sat}: covers Supplement ${o} but is tagged core`); }
      if (j && s.kind === sc[j - 1].kind) { run++; if (run > 3) P(`${sat}: more than three ${s.kind} scenes in a row`); } else run = 1;
      if (/<[a-z]|\*\*/i.test(JSON.stringify(s))) P(`${sat}: markup`);
    });
    for (const o of objs) if (!sc.some(s => (s.obj || []).includes(o.id))) P(`${at}: objective ${o.id} is not taught in any scene`);
    if (!sc.some(s => s.tier === 'core' && s.kind !== 'title' && s.kind !== 'list') && objs.some(o => o.tier === 'core')) P(`${at}: no core teaching scenes`);
  }
  for (const fm of d.films || []) if (!subs.includes(fm.subtopic)) P(`film for unknown subtopic ${fm.subtopic}`);
  summary.push(`${t}: ${(d.films || []).length}/${subs.length} subtopic films, ${scenes} scenes, about ${Math.round(secs / 60)} min`);
}
console.log(summary.join('\n'));
if (problems.length) { console.log('\nPROBLEMS\n' + problems.join('\n')); process.exitCode = 1; } else console.log('\nNo problems.');
