// Fresh course kit: builds a site from its site.mjs and its lesson text, and checks the text. Run after changing anything in a site's site.mjs, src/ or mocks/:
//   node subjects/course-kit/build.mjs            every site
//   node subjects/course-kit/build.mjs french     one
// Writes <site>/data/tree.json (the lesson list), <site>/data/mocks/<id>.json (the practice papers) and <site>/index.html. No warnings allowed.
// site.mjs says what the site is called, its stages, topics and lessons ([id, title]), its menu, tools and papers. Raise v there when text, art.js, tools.js, world.js or
// look.css change, and KIT here when a file in this folder changes, so browsers fetch them again. Never rename a lesson's id: saved work and the Planner go by it.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const KIT = '1', here = new URL('.', import.meta.url), require = createRequire(import.meta.url), Guide = require('./parse.js'), Mock = require('./mock.js');
export const SITES = ['french', 'spanish', 'malay', 'psychology', 'photography', 'art', 'esl'];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const I = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON = { tools: 'M5 19l9-9M14 10l-2-2 5-5 4 4-5 5zM5 19l-1-3 3-3', mocks: 'M6 3.5h9l3.500 3.500v13.500H6zM9 12l2 2 4-4M9 17h6', cards: 'M8 7h12v13H8zM5 16V4h11', plan: 'M4 7.500a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 10h16M8.500 3.500v4M15.500 3.500v4', menu: 'M4 7h16M4 12h16M4 17h16', find: 'm16 16 4.500 4.500M11 4.500a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13z' };
const first = s => { const t = String(s).replace(/\*\*|[{}]/g, ''), m = /^(.*?[.!?])(\s|$)/.exec(t); return (m ? m[1] : t).slice(0, 170); };

export async function build(name, write = true) {
  const dir = new URL(`../${name}/`, here), C = (await import(new URL('site.mjs', dir))).default, warn = [], read = f => existsSync(new URL(f, dir)) ? readFileSync(new URL(f, dir), 'utf8') : (warn.push(f + ' is missing'), '');
  const art = {}; { const w = { document: undefined }; try { new Function('window', read('../course-kit/draw.js') + '\n' + read('art.js'))(w); Object.assign(art, w.CKArt || {}); } catch (e) { warn.push('art.js: ' + e.message); } }
  const toolIds = new Set([...read('tools.js').matchAll(/CKTool\.def\('([^']+)'/g)].map(m => m[1])), ids = new Set(), picOk = (id, where) => { if (art.pic && !art.has(id)) warn.push(`${where}: no picture for ${id}`); };
  const lang = !!C.langName, dash = (x, w) => { if (JSON.stringify(x).includes('—')) warn.push(w + ': has a long dash'); };
  const G = {}; for (const S of C.stages) S.files.forEach(f => Guide.parseGuides(read(f), G, warn));
  const stages = C.stages.map(S => { picOk(S.pic, S.id); return { ...S, files: S.files.map(f => `${f}?v=${C.v}`), topics: S.topics.map(([title, ls], ti) => ({ n: ti + 1, title, lectures: ls.map(([id, t]) => {
    if (ids.has(id)) warn.push(id + ' is used twice'); ids.add(id); picOk(id, id); const g = G[id], code = id.replace(/^[a-z]+/, '').replace('-', '.'); if (!g) { warn.push(id + ': no text'); return { id, code, title: t, blurb: '', mins: 1, q: 0 }; }
    if (!g.s) warn.push(id + ': no first look'); const ns = g.b.filter(b => b[0] === 'h2').length; if (ns < 2) warn.push(id + ': fewer than 2 ideas'); if (g.b[0] && g.b[0][0] !== 'h2') warn.push(id + ': notes must start with a ## heading');
    g.b.forEach(b => { if (b[0] === 'tool' && !toolIds.has(b[1])) warn.push(`${id}: no tool called ${b[1]}`); if (['v', 'verb', 'talk', 'build'].includes(b[0]) && !lang) warn.push(id + ': ' + b[0] + ' is for language sites'); if (b[0] === 'build') { const w = b[2].split(' '); if (w.length < 3) warn.push(id + ': !build is too short'); } if (b[0] === 'verb') b[1].forEach(v => { if (C.persons && v[3].length !== C.persons.length && v[3].length !== C.persons.length - 1 && !/imperative|commands|participle/i.test(v[2])) warn.push(`${id}: ${v[0]} (${v[2]}) has ${v[3].length} forms`); }); });
    g.c.forEach((c, i) => { const r = c.o[c.a].length, m = Math.max(...c.o.filter((x, k) => k !== c.a).map(x => x.length)); if (r > 1.35 * m && r - m > 10) warn.push(`${id}: question ${i + 1}, the right answer is far longer than the others`); if (new Set(c.o).size < 4) warn.push(`${id}: question ${i + 1} repeats an option`); if (!c.y) warn.push(`${id}: question ${i + 1} has no reason`); });
    const q = g.c.length + g.g.length + g.q.length; if (q < (C.minQ || 6)) warn.push(`${id}: only ${q} questions`);
    const KW = require('./kw.js'); g.q.forEach((x, i) => { if (!x.a) warn.push(`${id}: written question ${i + 1} has no model answer`); if (x.p.length < x.k) warn.push(`${id}: written question ${i + 1} has fewer points than marks`); const t = KW.norm(x.a); const got = x.p.filter(p => KW.hit(t, p[1])).length; if (got < x.k) warn.push(`${id}: written question ${i + 1}, the model answer scores ${got} of ${x.k}: ${x.p.filter(p => !KW.hit(t, p[1])).map(p => p[1]).join(' // ')}`); if (!/Read:/.test(x.q) && KW.hit(KW.norm(x.q), x.p[0][1]) && x.p.every(p => KW.hit(KW.norm(x.q), p[1]))) warn.push(`${id}: written question ${i + 1}: copying the question would score`); });
    dash(g, id); const words = JSON.stringify(g.b).split(/\s+/).length + g.m.length * 12; return { id, code, title: t, blurb: first(g.s), mins: Math.max(3, Math.round(words / 170)), q };
  }) })) }; });
  Object.keys(G).forEach(id => { if (!ids.has(id)) warn.push(id + ': in the text but not in site.mjs'); });
  C.tools.forEach(t => { picOk(t[2], 'tool ' + t[0]); if (!toolIds.has(t[0])) warn.push('tool ' + t[0] + ' is not in tools.js'); }); toolIds.forEach(t => { if (!C.tools.some(x => x[0] === t)) warn.push('tool ' + t + ' is not listed in site.mjs'); }); C.ctas.forEach(c => picOk(c[1], 'cta'));
  C.marks.r.forEach(m => { if (!ids.has(m[0]) && !/^(mocks|tools|mock\/|tool\/)/.test(m[0]) && !C.stages.some(S => m[0].startsWith(S.hash))) warn.push('marks: ' + m[0] + ' is not a page'); });
  const mocks = C.mocks.map(m => { picOk(m.pic, 'paper ' + m.id); const P = Mock.parse(read(`mocks/${m.id}.txt`), warn, m.id); P.secs.forEach(s => s.items.forEach(q => { if (q.k === 'c' && q.o.some(o => o[0] === '@')) q.o.forEach(o => picOk(o.slice(1).split(' ')[0], `${m.id}: ${q.n}`)); if (q.les && !ids.has(q.les)) warn.push(`${m.id} question ${q.n}: no lesson ${q.les}`); })); const got = Mock.total(P); if (got !== m.marks) warn.push(`${m.id}: the questions add up to ${got}, not ${m.marks}`); dash(P, m.id); if (write) { mkdirSync(new URL('data/mocks/', dir), { recursive: true }); writeFileSync(new URL(`data/mocks/${m.id}.json`, dir), JSON.stringify(P)); } return m; });
  const { menu, look, ...rest } = C, tree = { ...rest, stages, mocks }; dash(rest, 'site.mjs');
  if (write) { mkdirSync(new URL('data/', dir), { recursive: true }); writeFileSync(new URL('data/tree.json', dir), JSON.stringify(tree)); writeFileSync(new URL('index.html', dir), page(name, C)); }
  const all = stages.flatMap(s => s.topics.flatMap(t => t.lectures)), words = Object.values(G).reduce((a, g) => a + g.b.filter(b => b[0] === 'v').reduce((x, b) => x + b[1].length, 0) + g.b.filter(b => b[0] === 'def').length, 0);
  return { name, warn, tree, G, line: `${name}: ${all.length} lessons, ${words} words or terms, ${all.reduce((a, l) => a + l.q, 0)} questions, ${C.tools.length} tools, ${mocks.length} papers` };
}

const page = (name, C) => { const v = C.v, tool = (h, icon, t) => `<a class="tool" href="${h}" title="${esc(t)}">${I(ICON[icon])}<span>${esc(t)}</span></a>`; return `<!DOCTYPE html>
<!-- Written by subjects/course-kit/build.mjs from ${name}/site.mjs. Change those, not this file. -->
<html lang="en" data-v="${v}" data-site="${name}">
<head>
<link rel="stylesheet" href="../../gis-points.css?v=9">
<script src="../../gis-points.js?v=26"></script>
<meta charset="utf-8">
<link rel="icon" href="../../fresh.svg" type="image/svg+xml">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="${C.theme}">
<meta name="description" content="${esc(C.desc)}">
<title>${esc(C.name)} | Fresh</title>
<link rel="stylesheet" href="../chemistry/fonts.css?v=quilio-2711">
<link rel="stylesheet" href="../course-kit/base.css?v=${KIT}">
<link rel="stylesheet" href="../science-loading.css?v=1">
<link rel="stylesheet" href="../../fresh-subject-header.css?v=2">
<link rel="stylesheet" href="../format.css?v=3">
<link rel="stylesheet" href="../course-kit/kit.css?v=${KIT}">
<link rel="stylesheet" href="../nav.css?v=1">
<link rel="stylesheet" href="../wow.css?v=1">
<link rel="stylesheet" href="look.css?v=${v}">
</head>
<body>
<nav class="fresh-subject-bar fresh-subject-course" aria-label="Fresh navigation">
  <a class="fresh-subject-logo" href="../../" aria-label="Fresh homepage" title="Back to Fresh"><img src="../../fresh-bright.svg" width="36" height="36" alt=""></a>
  <a class="fresh-subject-title" href="#home">${esc(C.name)}</a>
</nav>
<div class="science-loading" id="science-loading" data-subject="${esc(C.name)}">
  <div>
    <span class="science-spinner" aria-hidden="true"></span>
    <h1>Opening ${esc(C.name)}</h1>
    <p role="status">Loading the lessons…</p>
    <div class="science-loading-actions" hidden>
      <button type="button">Try again</button>
      <a href="../../">Back to Fresh</a>
    </div>
  </div>
</div>
<noscript><style>#science-loading { display: none; }</style><p>Enable JavaScript to use ${esc(C.name)}. <a href="../../">Back to Fresh</a></p></noscript>
<script src="../science-loading.js?v=1"></script>
<header class="bar" id="bar">
  <nav class="tabs" id="tabs" aria-label="Parts of the course">${C.stages.map(S => `<a href="#${S.hash}" style="--hue:var(--${S.id})">${esc(S.label)}</a>`).join('')}</nav>
  <div class="search" role="search">${I(ICON.find)}<input id="q" type="search" placeholder="Search" autocomplete="off" enterkeyhint="search" aria-label="Search ${esc(C.name)}"><div class="results" id="results" hidden></div></div>
  ${tool('#tools', 'tools', C.toolsName)}
  ${C.mocks.length ? tool('#mocks', 'mocks', 'Papers') : ''}
  ${tool('#flashcards', 'cards', 'Flashcards')}
  ${C.planner === false ? '' : tool('../../planner.html', 'plan', 'Planner')}
  <button type="button" class="tool menu-btn" id="menuBtn" aria-haspopup="dialog" aria-expanded="false" aria-controls="menu">${I(ICON.menu)}<span>Menu</span></button>
</header>
<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Everything in ${esc(C.name)}" hidden>
  <div class="menu-in">
    <section><h2>Learn</h2><a href="#course">All lessons</a>${C.stages.map(S => `<a href="#${S.hash}">${esc(S.name)}</a>`).join('')}</section>
    <section><h2>Practise</h2><a href="#tools">${esc(C.toolsName)}</a>${C.mocks.length ? '<a href="#mocks">Practice papers</a>' : ''}<a href="#flashcards">Flashcards</a></section>
    <section><h2>Look up</h2>${C.keynotes ? `<a href="../key-notes/#${C.keynotes}">Key notes</a>` : ''}<a href="#glossary">${C.langName ? 'Word list' : 'Glossary'}</a>${C.planner === false ? '' : '<a href="../../planner.html">Planner</a>'}<a href="#about">About this site</a></section>
    <p><a href="../../">All Fresh subjects</a><button type="button" class="chip" data-close>Close</button></p>
  </div>
</div>
<main id="view" tabindex="-1"></main>
<script defer src="../course-kit/parse.js?v=${KIT}"></script>
<script defer src="../course-kit/kw.js?v=${KIT}"></script>
<script defer src="../course-kit/say.js?v=${KIT}"></script>
<script defer src="../course-kit/draw.js?v=${KIT}"></script>
<script defer src="art.js?v=${v}"></script>
<script defer src="../nav.js?v=1"></script>
<script defer src="../course-kit/app.js?v=${KIT}"></script>
<script defer src="../wow.js?v=1"></script>
</body>
</html>
`; };

if (process.argv[1] && import.meta.url === new URL('file://' + process.argv[1]).href) {
  const only = process.argv.slice(2), want = SITES.filter(s => (!only.length || only.includes(s)) && existsSync(new URL(`../${s}/site.mjs`, here))); let bad = 0;
  for (const s of want) { const r = await build(s); console.log(r.line); if (r.warn.length) { bad++; console.log(`  ${r.warn.length} warnings\n  ` + r.warn.slice(0, 40).join('\n  ')); } }
  if (bad) process.exitCode = 1;
}
