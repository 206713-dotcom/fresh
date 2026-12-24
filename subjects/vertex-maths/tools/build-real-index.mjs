// Writes data/real/index.js: the list of real past papers (each paper file's `meta` and question count), so the
// pages can list them without loading every paper. Run after adding or changing a paper (see tools/REAL.md).
import {readdirSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'data', 'real');
const files = readdirSync(DIR).filter(f => f.endsWith('.js') && f !== 'index.js').sort();
const list = [];
for (const f of files) {
  const m = await import(pathToFileURL(join(DIR, f)).href);
  const {id, contest, series, name, short, year, date, level, minutes, style, scoring, org, paper, solutions, permission = true, first = 1} = m.meta;
  list.push({id, contest, series, name, short, year, date, level, minutes, style, n: m.default.length, scoring, org, paper, solutions, permission, ...(first !== 1 ? {first} : {})});
}
const order = {junior: 0, intermediate: 1, senior: 2, olympiad: 3};
// Easiest first; each Challenge before its follow-on Kangaroo; olympiads (BMO, then IMO) last.
const SERIES = ['jmc', 'jk', 'imc', 'grey', 'pink', 'smc', 'sk', 'amc12a', 'amc12b', 'aimei', 'aimeii', 'bmo1', 'bmo2', 'd1', 'd2'];
const rank = p => { const i = SERIES.indexOf(p.series); return i < 0 ? SERIES.length : i; };
list.sort((a, b) => order[a.level] - order[b.level] || rank(a) - rank(b) || a.series.localeCompare(b.series) || b.year - a.year);
writeFileSync(join(DIR, 'index.js'),
  '// Real past papers: written by tools/build-real-index.mjs from data/real/<id>.js. Do not edit by hand.\n' +
  `export const REAL_PAPERS = ${JSON.stringify(list, null, 1)};\n`);
console.log(`${list.length} real papers, ${list.reduce((s, p) => s + p.n, 0)} questions`);
