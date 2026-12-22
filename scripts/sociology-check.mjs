// Checks the Fresh Sociology lecture files and, with --write, refreshes the counts in data/tree.json.
//   node scripts/sociology-check.mjs              check every file listed in tree.json
//   node scripts/sociology-check.mjs src/i1.txt   check only these files (paths relative to subjects/sociology)
//   node scripts/sociology-check.mjs --write      check everything, then write lecture counts into tree.json
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const root = fileURLToPath(new URL('../subjects/sociology/', import.meta.url));
const Guide = require(path.join(root, 'js/parse.js'));
const Mock = require(path.join(root, 'js/mock.js'));

export function loadSociology() {
  const tree = JSON.parse(readFileSync(path.join(root, 'data/tree.json'), 'utf8'));
  const files = tree.stages.flatMap(s => s.files);
  const warn = [], G = {}, byFile = {};
  for (const f of files) {
    const p = path.join(root, f);
    if (!existsSync(p)) { warn.push(`${f}: file missing`); continue; }
    const g = {}; Guide.parseGuides(readFileSync(p, 'utf8'), g, warn);
    byFile[f] = Object.keys(g);
    for (const [k, v] of Object.entries(g)) { if (G[k]) warn.push(`${k}: in more than one file`); G[k] = v; }
  }
  return { tree, G, warn, byFile, files };
}

export function checkSociology({ only } = {}) {
  const { tree, G, warn, byFile } = loadSociology();
  const problems = [...warn];
  for (const S of tree.stages) for (const T of S.topics) for (const L of T.lectures) {
    const f = S.files.find(f => (byFile[f] || []).includes(L.id));
    if (only && !only.includes(f)) continue;
    const g = G[L.id];
    if (!g) { if (!only) problems.push(`${L.id}: no lecture text`); continue; }
    problems.push(...Guide.lint(g));
  }
  const known = new Set(tree.stages.flatMap(S => S.topics.flatMap(T => T.lectures.map(L => L.id))));
  for (const id of Object.keys(G)) if (!known.has(id)) problems.push(`${id}: not in tree.json`);
  return { tree, G, problems: only ? problems.filter(p => only.some(f => (byFile[f] || []).some(id => p.startsWith(id + ':')) || p.startsWith(f))) : problems };
}

// The parts of a question on 0495 papers for 2025 to 2027: Paper 1 Question 1, then every other question. [part, marks, kind]
const METHODS = [['a(i)', 2, 'pts'], ['a(ii)', 4, 'dev'], ['a(iii)', 6, 'dev'], ['b', 2, 'pts'], ['c', 4, 'dev'], ['d', 10, 'lev'], ['e', 12, 'plan']];
const OTHER = [['a(i)', 2, 'pts'], ['a(ii)', 2, 'pts'], ['b', 2, 'pts'], ['c', 6, 'dev'], ['d', 6, 'dev'], ['e', 8, 'lev'], ['f', 14, 'lev']];
export function checkMocks() {
  const { tree, G } = loadSociology(), known = new Set(tree.stages.find(s => s.id === 'igcse').topics.flatMap(T => T.lectures.map(L => L.id))), problems = [], papers = [];
  for (const m of Mock.PAPERS) {
    const file = path.join(root, `src/mocks/${m.id}.txt`), bad = s => problems.push(`${m.id}: ${s}`);
    if (!existsSync(file)) { bad('file missing'); continue; }
    const P = Mock.parse(readFileSync(file, 'utf8'), Guide, problems); papers.push(P);
    if (P.id !== m.id || P.paper !== m.paper || P.letter !== m.letter) bad('its first line does not match PAPERS in js/mock.js');
    const topics = P.qs.map(q => q.topic).join(), want = m.paper === 1 ? '1,2,3' : '4,5,6';
    if (topics !== want) bad(`topics ${topics}, not ${want}`);
    P.qs.forEach((q, i) => {
      if (q.n !== i + 1) bad('questions out of order');
      const shape = q.topic === 1 ? METHODS : OTHER, got = q.parts.map(p => [p.l, p.k, p.kind]);
      if (JSON.stringify(got) !== JSON.stringify(shape)) bad(`question ${q.n} does not have the parts and marks of the real paper`);
      if (q.parts.reduce((a, p) => a + p.k, 0) !== 40) bad(`question ${q.n} is not worth 40 marks`);
      if ((q.topic === 1) !== !!q.src) bad(`question ${q.n}: only research methods has a source, and it must have one`);
      for (const p of q.parts) {
        const at = `question ${p.key}`, model = p.a.join(' '), copied = 'I do not know. ' + p.q.replace(/\*\*/g, '');
        if (!p.a.length) bad(`${at} has no model answer`);
        if (!p.L.length) bad(`${at} links to no lecture`);
        for (const id of p.L) if (!known.has(id)) bad(`${at} links to ${id}, which is not an IGCSE lecture`); else if (!G[id]) bad(`${at} links to ${id}, which has no text`);
        if (p.kind === 'pts' || p.kind === 'dev') {
          if (p.pts.length < (p.kind === 'pts' ? p.k : p.k / 2)) bad(`${at} has too few points in its mark scheme`);
          if (p.k === 4 && q.topic === 1 && p.l === 'c' && !['s', 'l'].every(g => p.pts.some(x => x[4] === g))) bad(`${at} needs strengths and limitations`);
          const r = Mock.markPart(p, model, Guide); if (r.score !== p.k) bad(`${at} model answer only scores ${r.score}/${p.k}`);
          if (Mock.markPart(p, copied, Guide).score) bad(`${at} gives marks for copying the question`);
        } else {
          const need = { 8: 3, 10: 2, 14: 3 }[p.k];
          if (p.kind === 'lev') { if (p.f.length < need || (p.k !== 8 && p.x.length < need)) bad(`${at} needs at least ${need} points a side`); if (p.k !== 8 && !p.j) bad(`${at} has no judgement`); if (!Mock.LEVELS[p.k]) bad(`${at} has no levels`); }
          else if (p.inc.length < 4) bad(`${at} does not say what the plan needs`);
          for (const list of [p.f, p.x, p.inc]) {
            Mock.covered(list, model, Guide).forEach((h, k) => { if (!h) bad(`${at} model answer misses "${list[k][0].slice(0, 60)}"`); });
            Mock.covered(list, copied, Guide).forEach((h, k) => { if (h) bad(`${at} ticks "${list[k][0].slice(0, 60)}" for copying the question`); });
          }
        }
      }
    });
  }
  for (const [k, L] of Object.entries(Mock.LEVELS)) { const all = L.flatMap(l => Array.from({ length: l[2] - l[1] + 1 }, (_, i) => l[1] + i)).sort((a, b) => a - b); if (all.join() !== Array.from({ length: +k + 1 }, (_, i) => i).join()) problems.push(`mock levels for ${k} marks do not cover every mark once`); }
  return { papers, problems };
}

const words = g => JSON.stringify(g.b).split(/\s+/).length + g.s.split(/\s+/).length;
export function counts(g) {
  return {
    mins: Math.max(3, Math.round(words(g) / 190)),
    ns: g.b.filter(b => b[0] === 'h2').length,
    nd: g.b.filter(b => b[0] === 'def').length,
    nst: g.b.filter(b => b[0] === 'study').length,
    q: g.c.length + g.q.length + g.e.length,
  };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const args = process.argv.slice(2), write = args.includes('--write'), only = args.filter(a => !a.startsWith('--'));
  const mocks = checkMocks();
  const { tree, G, problems } = checkSociology({ only: only.length ? only.map(f => f.replace(/\\/g, '/').replace(/^.*?(src\/)/, '$1')) : null });
  problems.push(...mocks.problems);
  const lects = Object.values(G);
  console.log(`${lects.length} lectures parsed · ${lects.reduce((a, g) => a + g.c.length, 0)} multiple choice · ${lects.reduce((a, g) => a + g.q.length, 0)} written · ${lects.reduce((a, g) => a + g.e.length, 0)} extended · ${lects.reduce((a, g) => a + g.b.filter(b => b[0] === 'study').length, 0)} key studies · ${lects.reduce((a, g) => a + g.b.filter(b => b[0] === 'def').length, 0)} definitions · ${mocks.papers.length} mock papers`);
  if (problems.length) { console.log(`\n${problems.length} problem(s):`); for (const p of problems) console.log('  ' + p); }
  else console.log('No problems.');
  if (write) {
    for (const S of tree.stages) for (const T of S.topics) for (const L of T.lectures) if (G[L.id]) Object.assign(L, counts(G[L.id]));
    const out = JSON.stringify(tree).replace(/\{"id":"[a-z0-9]+","hash"/g, '\n$&').replace(/\{"n":"/g, '\n $&').replace(/\{"id":"[a-z0-9]+-\d+-\d+"/g, '\n  $&');
    writeFileSync(path.join(root, 'data/tree.json'), out + '\n');
    console.log('Counts written to data/tree.json');
  }
  process.exitCode = problems.length ? 1 : 0;
}
