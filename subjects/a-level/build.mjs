// Fresh A Level: checks the lesson text in src/<subject>/ and writes data/<subject>.json (the lesson list a course page
// loads first) and data/index.json (the counts on the first page). Run after changing anything in src/ or figs/:
//   node subjects/a-level/build.mjs            every subject; writes only when there is nothing to fix
//   node subjects/a-level/build.mjs biology    one subject
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const HERE = fileURLToPath(new URL('./', import.meta.url)), require = createRequire(import.meta.url);
const P = require('./js/parse.js');
const byNumber = (a, b) => a.localeCompare(b, 'en', { numeric: true });

export function load(id) {
  const problems = [], topics = [], lessons = new Map();
  for (const file of readdirSync(`${HERE}src/${id}`).filter(f => f.endsWith('.txt')).sort(byNumber)) {
    const warn = [], got = P.parse(readFileSync(`${HERE}src/${id}/${file}`, 'utf8'), warn);
    problems.push(...warn.map(w => `${id}/${file}: ${w}`));
    for (const t of got.topics) topics.push({ ...t, file });
  }
  const figs = existsSync(`${HERE}figs/${id}.js`) ? new Set([...readFileSync(`${HERE}figs/${id}.js`, 'utf8').matchAll(/^\s*F(?:\['([\w-]+)'\]|\.(\w+)) =/gm)].map(m => m[1] || m[2])) : new Set();
  const used = new Set();
  for (const t of topics) for (const g of t.lessons) {
    if (lessons.has(g.id)) problems.push(`${id}: ${g.id} appears twice`);
    lessons.set(g.id, g);
    problems.push(...P.lint(g).map(p => `${id}: ${p}`));
    for (const b of g.b) if (b[0] === 'fig') { used.add(b[1]); if (!figs.has(b[1])) problems.push(`${id}: ${g.id} uses figure ${b[1]}, which figs/${id}.js does not draw`); }
  }
  for (const f of figs) if (!used.has(f)) problems.push(`${id}: figure ${f} is not used`);
  return { topics, lessons, problems };
}
// a Chinese character counts as two thirds of a word: about the pace it is read at
const words = g => { const x = JSON.stringify([g.s, g.b]), han = (x.match(/\p{Script=Han}/gu) || []).length; return x.replace(/\p{Script=Han}+/gu, ' ').split(/\s+/).length + Math.round(han * 2 / 3); };
const outline = topics => topics.map(t => ({ n: t.n, level: t.level, title: t.title, file: t.file,
  lessons: t.lessons.map(g => ({ id: g.id, title: g.title, blurb: g.blurb, mins: Math.max(3, Math.round(words(g) / 180)), q: g.c.length + g.q.length + g.e.length })) }));

export const subjects = () => readdirSync(`${HERE}src`).sort();
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const only = process.argv.slice(2), index = {};
  let failed = 0;
  for (const id of subjects()) {
    if (only.length && !only.includes(id)) continue;
    const { topics, lessons, problems } = load(id);
    const all = [...lessons.values()];
    console.log(`${id}: ${topics.length} topics, ${all.length} lessons, ${all.reduce((n, g) => n + words(g), 0)} words of notes, ${all.reduce((n, g) => n + g.c.length + g.q.length + g.e.length, 0)} questions${problems.length ? `, ${problems.length} to fix` : ''}`);
    problems.forEach(p => console.log('  ' + p)); failed += problems.length;
    if (!problems.length) writeFileSync(`${HERE}data/${id}.json`, JSON.stringify({ topics: outline(topics) }));
    index[id] = { topics: topics.length, lessons: all.length };
  }
  if (!failed && !only.length) writeFileSync(`${HERE}data/index.json`, JSON.stringify(index));
  process.exitCode = failed ? 1 : 0;
}
