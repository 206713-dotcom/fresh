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
  const { tree, G, problems } = checkSociology({ only: only.length ? only.map(f => f.replace(/\\/g, '/').replace(/^.*?(src\/)/, '$1')) : null });
  const lects = Object.values(G);
  console.log(`${lects.length} lectures parsed · ${lects.reduce((a, g) => a + g.c.length, 0)} multiple choice · ${lects.reduce((a, g) => a + g.q.length, 0)} written · ${lects.reduce((a, g) => a + g.e.length, 0)} extended · ${lects.reduce((a, g) => a + g.b.filter(b => b[0] === 'study').length, 0)} key studies · ${lects.reduce((a, g) => a + g.b.filter(b => b[0] === 'def').length, 0)} definitions`);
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
