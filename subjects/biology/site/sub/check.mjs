// node subjects/biology/site/sub/check.mjs [t01 …]  — checks site/sub/tNN.json files against FORMAT.md.
// With no arguments it checks every file present. Prints "ok" per file, or the problems. Exit 1 on any error.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url)), site = join(here, '..');
const m = await import(pathToFileURL(join(site, '..', 'src', 'content.js')).href);
const syl = JSON.parse(readFileSync(join(site, 'extra', 'syllabus.json'), 'utf8'));
const unq = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim().toLowerCase();
const ART = {};
for (const f of readdirSync(join(site, 'art')).filter(f => /^(cs|t\d\d)\.js$/.test(f))) {
  try { const A = (await import(pathToFileURL(join(site, 'art', f)).href)).ART || {}; for (const [k, a] of Object.entries(A)) ART[k] = new Set([...String(a.svg).matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(x => unq(x[1]))); } catch (e) { console.log(`(art ${f} not loaded: ${e.message})`); }
}
const args = process.argv.slice(2);
const list = args.length ? args : readdirSync(here).filter(f => /^t\d\d\.json$/.test(f)).map(f => f.slice(0, 3));
let bad = 0;
const BLOCK = /^(## |### |- |\||!def |!key |!warn |!exam |!eq )/;
for (const t of list) {
  const errs = [], warn = [], file = join(here, t + '.json');
  if (!existsSync(file)) { console.log(`${t}: no file`); bad++; continue; }
  let d; try { d = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { console.log(`${t}: invalid JSON: ${e.message}`); bad++; continue; }
  const T = m.topics.find(x => x.id === t), n = String(T.n);
  if (d.topic !== t) errs.push('topic must be ' + t);
  const codes = Object.keys(syl.subtopics).filter(k => k.split('.')[0] === n);
  const subs = d.subtopics || [];
  if (subs.map(s => s.code).join() !== codes.join()) errs.push(`subtopics must be exactly ${codes.join(', ')} in order (got ${subs.map(s => s.code).join(', ')})`);
  const old = m.lessons.filter(l => l.topicId === t).map(l => l.id), used = new Set();
  let words = 0;
  for (const s of subs) {
    const at = s.code;
    if (s.title !== syl.subtopics[s.code]) errs.push(`${at}: title must be "${syl.subtopics[s.code]}"`);
    if (!Array.isArray(s.from) || !s.from.length) errs.push(`${at}: from is empty`);
    for (const id of s.from || []) { if (!old.includes(id)) errs.push(`${at}: from has unknown lesson ${id}`); used.add(id); }
    if (!s.first || s.first.length < 60) errs.push(`${at}: first is missing or too short`);
    if (!Array.isArray(s.notes) || s.notes.length < 8) errs.push(`${at}: notes too short`);
    let h2 = 0, rowLen = null;
    for (const [i, L] of (s.notes || []).entries()) {
      if (typeof L !== 'string' || !L.trim()) { errs.push(`${at}: notes line ${i} empty or not text`); continue; }
      if (/<[a-z/]/i.test(L)) errs.push(`${at}: HTML in notes line ${i}`);
      if (L.startsWith('## ')) h2++;
      if (L.startsWith('|')) { const c = L.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').length; if (rowLen != null && c !== rowLen) errs.push(`${at}: ragged table at line ${i}`); rowLen = c; } else rowLen = null;
      if (L.startsWith('!') && !BLOCK.test(L)) errs.push(`${at}: unknown block "${L.slice(0, 20)}"`);
      if (L.startsWith('!def ') && !L.includes('|')) errs.push(`${at}: !def needs "Term | definition"`);
      if (/^#(?!# |## )/.test(L)) errs.push(`${at}: use "## " or "### " headings`);
      words += L.split(/\s+/).length;
    }
    if (h2 < 3) errs.push(`${at}: needs at least 3 ## sections`);
    if (!(s.watch || []).length) errs.push(`${at}: watch is empty`);
    const mk = s.marks || []; if (mk.length < 6) errs.push(`${at}: marks needs 6–12 [prompt, wording] pairs (has ${mk.length})`);
    for (const [i, x] of mk.entries()) if (!Array.isArray(x) || x.length !== 2 || !x[0] || !x[1]) errs.push(`${at}: marks ${i} must be [prompt, wording]`); else if (!/\*\*[^*]+\*\*/.test(x[1])) errs.push(`${at}: marks ${i} wording needs **scoring words** in bold`);
    if (s.exam) errs.push(`${at}: "exam" is replaced by "marks" (see FORMAT.md)`);
  }
  const miss = old.filter(id => !used.has(id)); if (miss.length) errs.push('old lessons not in any from: ' + miss.join(', '));
  // questions
  const ids = new Set(); let qi = 0, marks = 0;
  for (const q of d.questions || []) {
    qi++; const at = q.id || `question ${qi}`;
    if (!/^e-t\d\d-\d\d$/.test(q.id || '') || !q.id.startsWith('e-' + t + '-')) errs.push(`${at}: id must be e-${t}-NN`);
    if (ids.has(q.id)) errs.push(`${at}: duplicate id`); ids.add(q.id);
    if (!['core', 'supplement'].includes(q.tier)) errs.push(`${at}: tier`);
    for (const c of q.subs || []) if (!codes.includes(c)) errs.push(`${at}: unknown sub ${c}`);
    if (!(q.subs || []).length) errs.push(`${at}: subs empty`);
    if (!q.intro) errs.push(`${at}: intro missing`);
    const figIds = new Set();
    for (const f of q.figs || []) {
      figIds.add(f.id);
      if (!new RegExp(`^(Fig\\.|Table) ${qi}\\.\\d$`).test(f.id || '')) errs.push(`${at}: figure id "${f.id}" should be Fig. ${qi}.x or Table ${qi}.x`);
      if (!f.caption) errs.push(`${at}: ${f.id} caption missing`);
      if (f.kind === 'art') {
        if (!ART[f.key]) errs.push(`${at}: ${f.id} unknown diagram ${f.key}`);
        else for (const [k, v] of Object.entries(f.letters || {})) { if (!/^[A-Z]$/.test(k)) errs.push(`${at}: letter ${k}`); if (!ART[f.key].has(String(v).toLowerCase())) errs.push(`${at}: ${f.key} has no label "${v}"`); }
        for (const v of f.keep || []) if (ART[f.key] && !ART[f.key].has(String(v).toLowerCase())) errs.push(`${at}: ${f.key} has no label "${v}" to keep`);
        if (f.crop && !(f.crop.length === 4 && f.crop.every(Number.isFinite) && f.crop[2] > 0 && f.crop[3] > 0)) errs.push(`${at}: ${f.id} crop must be [x, y, width, height]`);
      } else if (f.kind === 'table') {
        if (!Array.isArray(f.headers) || !Array.isArray(f.rows) || !f.rows.length) errs.push(`${at}: ${f.id} table needs headers and rows`);
        else if (f.rows.some(r => r.length !== f.headers.length)) errs.push(`${at}: ${f.id} ragged table`);
      } else if (f.kind === 'graph') {
        if (!['line', 'bar'].includes(f.type)) errs.push(`${at}: ${f.id} type`);
        const y = f.y || {}; if (!(y.max > y.min) || !(y.step > 0)) errs.push(`${at}: ${f.id} y axis`);
        if (f.type === 'line') { const x = f.x || {}; if (!(x.max > x.min) || !(x.step > 0)) errs.push(`${at}: ${f.id} x axis`); }
        else if (!Array.isArray((f.x || {}).categories)) errs.push(`${at}: ${f.id} bar graph needs x.categories`);
        if (!(f.series || []).length || f.series.length > 3) errs.push(`${at}: ${f.id} needs 1–3 series`);
        for (const s of f.series || []) for (const p of s.points || []) { if (!Array.isArray(p) || p.length !== 2 || !p.every(Number.isFinite)) { errs.push(`${at}: ${f.id} bad point ${JSON.stringify(p)}`); continue; } if (p[1] < y.min || p[1] > y.max) errs.push(`${at}: ${f.id} point off the y axis ${JSON.stringify(p)}`); if (f.type === 'line' && (p[0] < f.x.min || p[0] > f.x.max)) errs.push(`${at}: ${f.id} point off the x axis`); }
      } else errs.push(`${at}: ${f.id} unknown kind ${f.kind}`);
    }
    const parts = q.parts || []; let tot = 0; const labels = new Set();
    if (parts.length < 3) errs.push(`${at}: needs at least 3 parts`);
    for (const p of parts) {
      const pa = `${at} ${p.label}`;
      if (!/^\([a-h]\)(\((i|ii|iii|iv|v)\))?$/.test(p.label || '')) errs.push(`${pa}: label`);
      if (labels.has(p.label)) errs.push(`${pa}: duplicate label`); labels.add(p.label);
      if (!(p.max >= 1 && p.max <= 6)) errs.push(`${pa}: max 1–6`);
      if (/\[\d+\]\s*$/.test(p.stem || '')) errs.push(`${pa}: do not put [n] in the stem`);
      if (!p.stem) errs.push(`${pa}: stem`);
      if (p.fig && !figIds.has(p.fig)) errs.push(`${pa}: fig ${p.fig} not in figs`);
      if (p.type === 'mcq') { if (!Array.isArray(p.options) || p.options.length !== 4 || !(p.correct >= 0 && p.correct < 4)) errs.push(`${pa}: mcq needs 4 options and correct`); if (p.max !== 1) errs.push(`${pa}: mcq max 1`); }
      else { if (!Array.isArray(p.rubric) || p.rubric.length < p.max) errs.push(`${pa}: rubric needs at least ${p.max} points`); }
      if (!p.explanation) errs.push(`${pa}: explanation`);
      tot += p.max || 0;
    }
    if (tot < 5 || tot > 16) warn.push(`${at}: ${tot} marks`);
    marks += tot;
  }
  if ((d.questions || []).length < 4) errs.push('needs at least 4 questions');
  const qsubs = new Set((d.questions || []).flatMap(q => q.subs || [])); const unq2 = codes.filter(c => !qsubs.has(c)); if (unq2.length) warn.push('no question on ' + unq2.join(', '));
  // cards
  const cards = d.cards || [], fronts = new Set();
  if (cards.length < 25) errs.push(`only ${cards.length} cards`);
  for (const [i, c] of cards.entries()) {
    if (!codes.includes(c.sub)) errs.push(`card ${i}: sub ${c.sub}`);
    if (!c.front || !c.back) errs.push(`card ${i}: front and back`);
    if (!['core', 'supplement'].includes(c.tier)) errs.push(`card ${i}: tier`);
    const k = String(c.front).toLowerCase(); if (fronts.has(k)) errs.push(`card ${i}: duplicate front "${c.front}"`); fronts.add(k);
  }
  const cs = codes.filter(c => !cards.some(x => x.sub === c)); if (cs.length) errs.push('no cards for ' + cs.join(', '));
  if (errs.length) { bad++; console.log(`${t}: ${errs.length} problem(s)\n  ` + errs.join('\n  ')); }
  else console.log(`${t}: ok · ${subs.length} subtopics · ${words} words of notes · ${(d.questions || []).length} questions, ${marks} marks · ${cards.length} cards`);
  if (warn.length) console.log('  note: ' + warn.join('\n  note: '));
}
// asks.json (the question that ends each section of a lesson's notes) and where.json (which subtopics a shared item belongs to)
if (!args.length) {
  const errs = [], J = (...f) => JSON.parse(readFileSync(join(site, ...f), 'utf8')), asks = J('sub', 'asks.json'), where = J('sub', 'where.json'), { ART_MAP } = await import(pathToFileURL(join(site, 'art', 'map.js')).href);
  let n = 0, none = 0; const known = new Set();
  for (const T of m.topics) {
    const d = J('sub', T.id + '.json'), x1 = J('extra', T.id + '.json'), x2 = J('extra2', T.id + '.json');
    const qs = [...m.questions.filter(q => q.topicId === T.id && q.type === 'mcq'), ...(x1.questions || []).filter(q => q.type === 'mcq')], all = [...m.questions.filter(q => q.topicId === T.id), ...(x1.questions || [])];
    const items = new Map(), add = (kind, key, id) => { const k = kind + ':' + key; known.add(k); if (!items.has(k)) items.set(k, new Set()); d.subtopics.filter(s => s.from.includes(id)).forEach(s => items.get(k).add(s.code)); };
    for (const l of m.lessons.filter(l => l.topicId === T.id)) {
      (ART_MAP[l.id] || []).forEach(k => add('art', k, l.id)); if (l.visual) add('vis', l.visual, l.id);
      ((x2.diagrams || {})[l.id] || []).forEach(g => add('dia', g.key || g.title, l.id)); ((x2.tables || {})[l.id] || []).forEach(g => add('tab', g.title, l.id));
    }
    all.forEach(q => add('q', q.id, q.lessonId)); (x2.films || []).forEach(f => add('film', f.title, f.lessonId));
    for (const [k, codes] of items) if (where[k] && where[k].some(c => c.split('.')[0] === String(T.n)) && !where[k].some(c => codes.has(c))) errs.push(`where.json: "${k}" would be in no lesson (its subtopics: ${[...codes].join(', ')})`);
    for (const s of d.subtopics) {
      const heads = s.notes.filter(z => z.startsWith('## ')), names = heads.map(z => z.slice(3).replace(/\s*\[Extended\]\s*$/, '')), A = asks[s.code] || {};
      if (new Set(names).size !== names.length) errs.push(`${s.code}: two sections with the same heading`);
      if (!qs.some(q => q.tier !== 'supplement' && s.from.includes(q.lessonId) && (!where['q:' + q.id] || where['q:' + q.id].includes(s.code))) && heads.some(z => !/\[Extended\]\s*$/.test(z))) errs.push(`${s.code}: no Core quick question left`);
      for (const h of Object.keys(A)) if (!names.includes(h)) errs.push(`asks.json ${s.code}: no section "${h}"`);
      heads.forEach((z, i) => {
        const a = A[names[i]], ext = /\[Extended\]\s*$/.test(z); if (!a) { none++; return; } n++;
        const x = a.startsWith('c:') ? d.cards.find(c => c.sub === s.code && c.front === a.slice(2)) : qs.find(q => q.id === a && s.from.includes(q.lessonId));
        if (!x) errs.push(`asks.json ${s.code} "${names[i]}": ${a} is not a card or multiple-choice question of this lesson`);
        else if (x.tier === 'supplement' && !ext) errs.push(`asks.json ${s.code} "${names[i]}": ${a} is Extended, the section is Core`);
      });
    }
  }
  for (const [k, codes] of Object.entries(where)) { if (!known.has(k)) errs.push(`where.json: nothing is called "${k}"`); if (!codes.length || codes.some(c => !syl.subtopics[c])) errs.push(`where.json: "${k}" has an unknown subtopic`); }
  if (errs.length) { bad++; console.log(`asks and where: ${errs.length} problem(s)\n  ` + errs.join('\n  ')); } else console.log(`asks and where: ok · ${n} sections end with a question, ${none} without · ${Object.keys(where).length} shared items placed`);
}
process.exit(bad ? 1 : 0);
