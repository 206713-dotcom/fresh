// Checks every real past paper in data/real/ (format in tools/REAL.md): meta, scoring lists, one answer per
// question in range, five options, images present, topic ids real, every piece of TeX renders.
//   node tools/check-real.mjs [id …]
import {readdirSync, existsSync, readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const katex = require(join(ROOT, 'vendor/katex/katex.min.js'));
const {allTopics} = await import(pathToFileURL(join(ROOT, 'js/catalog.js')).href);
const {TEX_MACROS} = await import(pathToFileURL(join(ROOT, 'js/tex.js')).href).catch(() => ({}));
const TOPICS = new Set(allTopics().map(t => t.id));
const CONTESTS = ['amc', 'aime', 'usamo', 'ukmt', 'kangaroo', 'australian', 'euclid', 'imo'];
const DIR = join(ROOT, 'data/real');
const only = process.argv.slice(2);
const files = readdirSync(DIR).filter(f => f.endsWith('.js') && f !== 'index.js' && (!only.length || only.includes(f.slice(0, -3))));

let bad = 0, total = 0;
const imgFile = n => (/\.svg$/.test(n) ? n : `${n}.png`);   // a redrawn diagram is named with .svg
const err = (id, msg) => { bad++; console.log(`✗ ${id}: ${msg}`); };

function tex(id, where, s) {
  if (typeof s !== 'string') return;
  // Display maths $$…$$ first, then inline $…$ in what is left.
  const pieces = [];
  const rest = s.replace(/(?<!\\)\$\$([\s\S]*?)(?<!\\)\$\$/g, (m, x) => { pieces.push([x, true]); return ' '; });
  const parts = rest.split(/(?<!\\)\$/);
  if (parts.length % 2 === 0) return err(id, `${where}: odd number of $`);
  for (let i = 1; i < parts.length; i += 2) pieces.push([parts[i], false]);
  for (const [x, displayMode] of pieces) {
    try { katex.renderToString(x, {throwOnError: true, displayMode, macros: {...(TEX_MACROS || {})}}); }
    catch (e) { err(id, `${where}: TeX "${x}" — ${e.message.split('\n')[0]}`); }
  }
}

for (const f of files) {
  const m = await import(pathToFileURL(join(DIR, f)).href);
  const meta = m.meta, qs = m.default, id = f.slice(0, -3);
  if (!meta || meta.id !== id) { err(id, 'meta.id must match the file name'); continue; }
  if (!/^\/\/ .+/.test(readFileSync(join(DIR, f), 'utf8'))) err(id, 'first line must be a comment naming the paper and organiser');
  for (const k of ['contest', 'series', 'name', 'short', 'year', 'date', 'level', 'minutes', 'style', 'scoring', 'org', 'paper']) if (meta[k] == null || meta[k] === '') err(id, `meta.${k} missing`);
  if (!CONTESTS.includes(meta.contest)) err(id, `contest ${meta.contest}?`);
  if (!['junior', 'intermediate', 'senior', 'olympiad'].includes(meta.level)) err(id, `level ${meta.level}?`);
  if (!['choice', 'integer', 'proof'].includes(meta.style)) err(id, `style ${meta.style}?`);
  if (!/^\d{4}-\d\d-\d\d$/.test(meta.date ?? '')) err(id, 'date must be YYYY-MM-DD');
  if (!Array.isArray(qs) || !qs.length) { err(id, 'no questions'); continue; }
  total += qs.length;
  for (const k of ['start', 'correct', 'wrong', 'blank']) {
    const v = meta.scoring?.[k];
    if (v == null) continue;
    if (Array.isArray(v) ? v.length !== qs.length || v.some(x => typeof x !== 'number') : typeof v !== 'number') err(id, `scoring.${k} must be a number or ${qs.length} numbers`);
  }
  if (meta.scoring?.correct == null) err(id, 'scoring.correct missing');
  const imgDir = join(ROOT, 'img/real', id);
  qs.forEach((q, i) => {
    const w = `Q${i + 1}`;
    if (typeof q.q !== 'string' || q.q.length < 8) err(id, `${w}: question text missing`);
    tex(id, w, q.q);
    if (q.img && !existsSync(join(imgDir, imgFile(q.img)))) err(id, `${w}: img/real/${id}/${imgFile(q.img)} missing`);
    if (!TOPICS.has(q.t)) err(id, `${w}: topic ${q.t}?`);
    const st = q.style || meta.style;
    if (q.style && (meta.style === 'proof' || !['choice', 'integer'].includes(q.style))) err(id, `${w}: style ${q.style}? (only choice or integer, on a choice or integer paper)`);
    if (st === 'choice') {
      if (!Array.isArray(q.c) || q.c.length !== 5) err(id, `${w}: needs five options`);
      else q.c.forEach((c, k) => {
        if (typeof c === 'string') { if (!c.trim()) err(id, `${w}${'ABCDE'[k]}: empty option`); tex(id, `${w}${'ABCDE'[k]}`, c); }
        else if (!c?.img || !existsSync(join(imgDir, imgFile(c.img)))) err(id, `${w}${'ABCDE'[k]}: option image missing`);
      });
      if (!Number.isInteger(q.a) || q.a < 0 || q.a > 4) err(id, `${w}: a must be 0 to 4`);
    } else if (st === 'integer') {
      if (q.c) err(id, `${w}: a typed answer has no options`);
      if (![].concat(q.a).every(a => Number.isInteger(a) && a >= 0)) err(id, `${w}: a must be a whole number (or a list of accepted ones)`);
    }
    if (meta.style === 'proof') { if (q.s != null && !(Array.isArray(q.s) && q.s.every(x => typeof x === 'string'))) err(id, `${w}: s must be a list of paragraphs`); (q.s || []).forEach((x, k) => tex(id, `${w} solution ${k + 1}`, x)); }
    else { if (typeof q.s !== 'string' || !q.s.trim()) err(id, `${w}: short solution missing`); tex(id, `${w} solution`, q.s); }
  });
  if (meta.style === 'choice') {
    const mc = qs.filter(q => (q.style || meta.style) === 'choice'), counts = [0, 0, 0, 0, 0]; mc.forEach(q => counts[q.a]++);
    if (Math.max(...counts) > mc.length * 0.5) err(id, `answers look lopsided: ${counts.join('/')}`);
  }
}
const idx = join(DIR, 'index.js');
if (existsSync(idx)) {
  const {REAL_PAPERS} = await import(pathToFileURL(idx).href + `?t=${Date.now()}`);
  const listed = new Set(REAL_PAPERS.map(p => p.id));
  for (const f of files) if (!listed.has(f.slice(0, -3))) err(f, 'not in index.js: run node tools/build-real-index.mjs');
}
console.log(bad ? `${bad} problem(s)` : `ok: ${files.length} papers, ${total} questions`);
process.exit(bad ? 1 : 0);
