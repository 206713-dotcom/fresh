// Fresh Beyond content check. Run: node scripts/check-beyond.mjs
// Reads beyond/data/courses.json, every tree-<part>.json, the src files they list and beyond/films/<part>.json, with the
// site's own beyond/js/parse.js and beyond/js/mathexpr.js, and KaTeX from beyond/js/katex.min.js. Prints "No problems"
// when everything is clean; otherwise lists each problem and exits with status 1.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { counts } from './beyond-counts.mjs';

const root = fileURLToPath(new URL('../', import.meta.url)), B = path.join(root, 'beyond');
const require = createRequire(import.meta.url);
const Guide = require(path.join(B, 'js/parse.js')), M = require(path.join(B, 'js/mathexpr.js')), katex = require(path.join(B, 'js/katex.min.js'));
const warn0 = console.warn; console.warn = (...a) => { if (!/No character metrics/.test(String(a[0]))) warn0(...a); };   // KaTeX's note about characters such as ¼ (they still render)
const MIN_Q = 20, MIN_WX = 4, MIN_W = 2, FILM_COVER = 0.8, SCENES = [8, 16], SAY = [14, 95], HEAD = 44, LAK = ['plane', 'space3', 'matmul', 'pix', 'net', 'scatter', 'flow2', 'bars', 'mat', 'board', 'tromino', 'gnomon', 'stairs', 'graph', 'holes', 'fall', 'flips', 'numline', 'geo', 'dice', 'tree', 'crowd', 'hist', 'pdf', 'galton', 'paths', 'square', 'doors', 'mosaic', 'darts', 'cloud', 'nets', 'slopes', 'phase', 'flowline', 'cobweb', 'orbit', 'bif', 'lorenz', 'pend', 'spring', 'fourier', 'heat', 'string', 'drum', 'mandel', 'koch', 'st', 'lclock', 'lift', 'funnel', 'geod', 'hole', 'slits', 'qbox', 'packet', 'orbital', 'bloch', 'magnets', 'levels', 'fn', 'cplane', 'colour', 'cmap', 'loop', 'riem', 'shape', 'table', 'strands', 'fifteen', 'beads', 'wall', 'braid'];
const problems = [], note = s => problems.push(s);
const readJSON = f => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch (e) { note(`${path.relative(root, f)}: ${existsSync(f) ? 'not valid JSON (' + e.message + ')' : 'missing'}`); return null; } };

/* ---------- KaTeX ---------- */
const texErr = (src, display) => { try { katex.renderToString(src, { displayMode: !!display, throwOnError: true, strict: 'ignore' }); return null; } catch (e) { return String(e.message || e).replace(/^KaTeX parse error: /, '').slice(0, 120); } };
function texIn(where, s) {
  if (s == null) return; s = String(s);
  const n = (s.match(/(?<!\\)\$/g) || []).length; if (n % 2) { note(`${where}: an odd number of $ signs in "${s.slice(0, 70)}"`); return; }
  for (const m of s.matchAll(/\$([^$]+)\$/g)) { const e = texErr(m[1], false); if (e) note(`${where}: KaTeX cannot render $${m[1].slice(0, 60)}$ (${e})`); }
}

/* ---------- courses, trees, text ---------- */
const C = readJSON(path.join(B, 'data/courses.json')); if (!C) { console.log(problems.join('\n')); process.exit(1); }
const BY = new Map(), REC = {}, partsOf = [], stats = { lectures: 0, q: 0, x: 0, n: 0, c: 0, w: 0, films: 0, scenes: 0, words: 0 };
const notices = [];
for (const c of C.courses.filter(c => !c.soon)) {
  if (!(c.parts || []).some(p => existsSync(path.join(B, `data/tree-${p}.json`)))) { notices.push(`${c.title}: no parts written yet (shown as "Being written")`); continue; }
  for (const p of c.parts || []) {
    const t = readJSON(path.join(B, `data/tree-${p}.json`)); if (!t) continue; partsOf.push([c, p, t]);
    if (t.course !== c.id) note(`tree-${p}.json: "course" is ${JSON.stringify(t.course)}, expected "${c.id}"`);
    if (t.part !== p) note(`tree-${p}.json: "part" is ${JSON.stringify(t.part)}, expected "${p}"`);
    if (!Array.isArray(t.files) || !t.files.length) note(`tree-${p}.json: no "files"`);
    for (const T of t.topics || []) {
      if (!T.n || !T.title) note(`tree-${p}.json: a topic without n or title`);
      for (const L of T.lectures || []) {
        if (!/^[a-z0-9-]+$/.test(L.id || '')) note(`tree-${p}.json: bad lecture id ${JSON.stringify(L.id)}`);
        if (BY.has(L.id)) note(`${L.id}: listed twice in the trees`);
        for (const k of ['code', 'title', 'blurb']) if (!L[k]) note(`${L.id}: no "${k}" in tree-${p}.json`);
        if (L.mins != null && !(L.mins > 0)) note(`${L.id}: "mins" should be a positive number`);
        BY.set(L.id, { L, c, p, t, T });
      }
    }
    for (const f of t.files || []) {
      const file = path.join(B, f); if (!existsSync(file)) { note(`tree-${p}.json lists ${f}, which does not exist`); continue; }
      const warn = [], G = {}; Guide.parseGuides(readFileSync(file, 'utf8'), G, warn);
      warn.forEach(w => note(`${f}: ${w}`));
      for (const id of Object.keys(G)) { if (REC[id]) note(`${id}: written in two files`); REC[id] = Object.assign(G[id], { file: f, part: p }); }
    }
  }
}
for (const [id, x] of BY) if (!REC[id]) note(`${id}: in tree-${x.p}.json but not in any of its src files`);
for (const id of Object.keys(REC)) { if (!BY.has(id)) note(`${id}: in ${REC[id].file} but not in any tree`); else if (BY.get(id).p !== REC[id].part) note(`${id}: written in ${REC[id].file}, which is not a file of its part ${BY.get(id).p}`); }

/* ---------- each lecture ---------- */
for (const [id, rec] of Object.entries(REC)) {
  if (!BY.has(id)) continue; stats.lectures++;
  const at = `${id} (${rec.file})`, light = BY.get(id).c.track === 'discover';   // Discover lessons are short: a guess first, a machine to play with, at least 8 questions
  if (!rec.s) note(`${at}: no S: first look`); texIn(at + ' S:', rec.s);
  if (!rec.b.length) note(`${at}: no notes (<<< … >>>)`);
  const wx = rec.b.filter(b => b[0] === 'h3' && /^worked example\b/i.test(b[1])).length;
  if (light) { if (!rec.b.some(b => b[0] === 'guess')) note(`${at}: no !guess question`); if (!rec.b.some(b => b[0] === 'lab')) note(`${at}: no !lab machine`); } else if (wx < MIN_WX) note(`${at}: ${wx} worked examples ("### Worked example …"), at least ${MIN_WX} needed`);
  if (!rec.b.some(b => b[0] === 'h2')) note(`${at}: no ## sections in the notes`);
  for (const b of rec.b) {
    if (b[0] === 'eq') { const e = texErr(b[1], true); if (e) note(`${at}: KaTeX cannot render $$${b[1].slice(0, 60)}$$ (${e})`); }
    else if (b[0] === 'ul' || b[0] === 'ol') b[1].forEach(x => texIn(at, x));
    else if (b[0] === 'tb') b[1].forEach(r => r.forEach(x => texIn(at + ' table', x)));
    else if (b[0] === 'fig') { const k = b[1].lastIndexOf('} | '); try { JSON.parse(k < 0 ? b[1] : b[1].slice(0, k + 1)); } catch (e) { note(`${at}: figure is not valid JSON (${e.message}) ${b[1].slice(0, 60)}`); } if (k >= 0) texIn(at, b[1].slice(k + 4)); }
    else if (b[0] === 'guess') { texIn(at + ' !guess', b[1].q); b[1].o.forEach(o => texIn(at + ' !guess', o)); texIn(at + ' !guess', b[1].y); }
    else if (b[0] === 'def' || b[0] === 'thm') { texIn(at, b[1]); texIn(at, b[2]); }
    else texIn(at, b[1]);
  }
  if (!rec.f.length && !light) note(`${at}: no F: formulas`);
  rec.f.forEach(f => { if (f[2]) { texIn(at + ' F:', f[0]); texIn(at + ' F:', f[1]); return; } const e = texErr(f[0], false); if (e) note(`${at}: F: KaTeX cannot render "${f[0].slice(0, 60)}" (${e})`); texIn(at + ' F:', f[1]); });
  if (rec.w.length < MIN_W) note(`${at}: ${rec.w.length} W: watch-outs, at least ${MIN_W} needed`); rec.w.forEach(w => texIn(at + ' W:', w));
  const nq = Guide.nQ(rec); stats.q += nq; stats.c += rec.c.length; stats.n += rec.n.length; stats.x += rec.x.length; stats.w += rec.q.length;
  if (nq < (light ? 8 : MIN_Q)) note(`${at}: ${nq} questions, at least ${light ? 8 : MIN_Q} needed`);
  rec.c.forEach((q, i) => { texIn(`${at} C${i + 1}`, q.q); q.o.forEach(o => texIn(`${at} C${i + 1} option`, o)); texIn(`${at} C${i + 1} reason`, q.y); if (new Set(q.o.map(o => o.trim())).size !== 4) note(`${at} C${i + 1}: two options are the same`); });
  rec.n.forEach((q, i) => {
    const w = `${at} N${i + 1}`; texIn(w, q.q); (q.st || []).forEach(s => texIn(w + ' step', s)); texIn(w + ' A:', q.m);
    if (!isFinite(M.number(q.a))) note(`${w}: the answer "${q.a}" is not a number`);
    if (q.tol && !(M.number(q.tol) >= 0)) note(`${w}: the tolerance "${q.tol}" is not a number`);
  });
  rec.x.forEach((q, i) => {
    const w = `${at} X${i + 1}`; texIn(w, q.q); (q.st || []).forEach(s => texIn(w + ' step', s)); texIn(w + ' A:', q.m);
    const vs = q.vs || [q.v];
    if (vs.length > 1 && q.c) note(`${w}: "(+C)" is not used with several variables`);
    try { M.parse(q.a, { vars: vs, plusC: true }); } catch (e) { note(`${w}: the answer "${q.a}" cannot be read in ${vs.join(', ')}: ${e.message}`); return; }
    const r = M.equivalent(q.a, q.a, { vars: vs, plusC: q.c });
    if (!r.ok) note(`${w}: the answer "${q.a}" ${r.why === 'nodomain' ? 'is undefined at almost every test point' : 'does not check against itself (' + r.why + ')'}`);
    try { const e = texErr(M.toTex(q.a, { vars: vs }), true); if (e) note(`${w}: the answer does not typeset (${e})`); } catch (e) { note(`${w}: ${e.message}`); }
    if (/\(\+\s*C\)/i.test(q.q) || /\(in [a-z]\)/i.test(q.q)) note(`${w}: "(+C)" or "(in …)" left in the question text`);
  });
  rec.m.forEach((q, i) => { const w = `${at} M${i + 1}`; stats.m = (stats.m || 0) + 1; texIn(w, q.q); (q.st || []).forEach(s => texIn(w + ' step', s)); texIn(w + ' A:', q.m); q.a.flat().forEach(x => { if (!isFinite(M.number(x))) note(`${w}: the entry "${x}" is not a number`); }); if (q.up && q.a.flat().every(x => !M.number(x))) note(`${w}: a zero vector has no multiples`); });
  rec.q.forEach((q, i) => { const w = `${at} Q${i + 1}`; texIn(w, q.q); texIn(w + ' A:', q.a); q.p.forEach(p => texIn(w + ' point', p[0])); if (!q.p.length) note(`${w}: no + marking points`); if (!q.a) note(`${w}: no A: model answer`); });
}

/* ---------- films ---------- */
const nums2 = v => Array.isArray(v) && v.length === 2 && v.every(x => typeof x === 'number' && isFinite(x)) && v[0] < v[1];
const fnOk = (w, s, vars) => { try { M.fn(String(s), vars); return true; } catch (e) { note(`${w}: cannot read "${s}" (${e.message})`); return false; } };
// kinds of scene added by other files with Films.kind('name', …): their own files check them, here only the words
const EXTRA = new Set(readdirSync(path.join(B, 'js')).filter(f => f.endsWith('.js')).flatMap(f => [...readFileSync(path.join(B, 'js', f), 'utf8').matchAll(/Films\.kind\('([a-z]+)'/g)].map(m => m[1])));
// what the voice reads is written in words: no symbols, no digits
const spoken = (v, s, lo, hi) => { s = String(s || ''); const n = s.split(/\s+/).filter(Boolean).length; stats.words += n; if (n < lo || n > hi) note(`${v}: ${n} spoken words, ${lo}–${hi} expected`); const m = /[$\\^_=+*/<>|{}\d√²³π∞×−]/.exec(s); if (m) note(`${v}: the voice would have to read "${m[0]}" (write it in words): "${s.slice(Math.max(0, m.index - 20), m.index + 20)}"`); };
const SHOW = /^(tangent -?[\d.]+|secant -?[\d.]+ -?[\d.]+|area -?[\d.]+ -?[\d.]+|riemann -?[\d.]+ -?[\d.]+ \d+ (left|right|mid)|point -?[\d.]+|asymptote [xy] ?= ?-?[\d./a-z()]+|hole -?[\d.]+|limit -?[\d.]+|taylor -?[\d.]+ \d+|slopefield)$/;
for (const [c, p] of partsOf) {
  if ((c.films === false || c.track === 'discover') && !existsSync(path.join(B, `films/${p}.json`))) { notices.push(`${c.title}: no films yet`); continue; }
  const F = readJSON(path.join(B, `films/${p}.json`)); if (!F) continue;
  if (F.part !== p) note(`films/${p}.json: "part" is ${JSON.stringify(F.part)}, expected "${p}"`);
  const mine = [...BY.values()].filter(x => x.p === p).map(x => x.L.id), seen = new Set();
  for (const [k, f] of (F.films || []).entries()) {
    const w = `films/${p}.json film ${k + 1} (${f.lecture})`; stats.films++;
    if (!BY.has(f.lecture)) note(`${w}: lecture "${f.lecture}" does not exist`); else if (BY.get(f.lecture).p !== p) note(`${w}: lecture "${f.lecture}" belongs to part ${BY.get(f.lecture).p}`);
    seen.add(f.lecture); if (!f.title) note(`${w}: no title`);
    const unseen = existsSync(path.join(B, `vl/${f.lecture}.js`));   // a lecture with a video lesson shows that instead: only its pictures are checked
    const S = f.scenes || []; if (S.length < SCENES[0] || S.length > SCENES[1]) note(`${w}: ${S.length} scenes, ${SCENES[0]}–${SCENES[1]} expected`);
    S.forEach((s, j) => {
      const v = `${w} scene ${j + 1} (${s.kind || s.k})`; stats.scenes++;
      if (s.k === 'q') {   // a question the player stops at
        for (const k of ['q', 'a']) if (!s[k]) note(`${v}: no "${k}"`); else texIn(v, s[k]);
        if (!Array.isArray(s.w) || !s.w.length) note(`${v}: needs w, the reasons why`); if (s.o) { s.o.forEach(x => texIn(v, x)); if (!(s.c >= 0 && s.c < s.o.length)) note(`${v}: c must be the number of the right option`); } (s.w || []).forEach(x => texIn(v, x));
        spoken(v + ' qn', s.qn, 3, SAY[1]); spoken(v + ' an', s.an, 8, SAY[1]); return;
      }
      if (!unseen) spoken(v, s.say, SAY[0], SAY[1]);
      if (!unseen && s.kind !== 'title' && !(s.kind === 'la' && s.title) && !s.h) note(`${v}: no heading h`); if (s.h) { texIn(v, s.h); if (s.h.length > HEAD) note(`${v}: the heading is longer than ${HEAD} characters`); }
      if (s.at != null && !(Array.isArray(s.at) && s.at.every(x => x == null || typeof x === 'number'))) note(`${v}: at must be a list of sentence numbers`);
      switch (s.kind) {
        case 'title': if (!s.title) note(`${v}: no title`); texIn(v, s.title); texIn(v, s.sub); break;
        case 'list': if (!Array.isArray(s.items) || !s.items.length) note(`${v}: no items`); (s.items || []).forEach(x => texIn(v, x)); break;
        case 'steps': if (!Array.isArray(s.steps) || !s.steps.length || s.steps.length > 6) note(`${v}: steps must be 1–6 items`); (s.steps || []).forEach(x => texIn(v, x)); break;
        case 'compare': for (const side of ['left', 'right']) { const o = s[side]; if (!o || !o.title || !Array.isArray(o.items)) note(`${v}: ${side} needs title and items`); else { texIn(v, o.title); o.items.forEach(x => texIn(v, x)); } } break;
        case 'equation': if (!Array.isArray(s.lines) || !s.lines.length) note(`${v}: no lines`); (s.lines || []).forEach(x => { const e = texErr(x, true); if (e) note(`${v}: KaTeX cannot render "${String(x).slice(0, 60)}" (${e})`); }); break;
        case 'graph': {
          const show = [].concat(s.show || []).map(x => String(x).trim()), field = show.includes('slopefield'), fns = String(s.fn || '').split(';').map(x => x.trim()).filter(Boolean);
          if (!fns.length) note(`${v}: no fn`); fns.forEach((x, i) => fnOk(v, x, field && i === 0 ? ['x', 'y'] : ['x']));
          if (!nums2(s.x) || !nums2(s.y)) note(`${v}: x and y must be [min, max] with min < max`);
          show.forEach(x => { if (!SHOW.test(x)) note(`${v}: unknown show item "${x}"`); });
          if (show.some(x => x !== 'slopefield' && !x.startsWith('asymptote')) && field && fns.length < 2) note(`${v}: overlays need a curve after the slope field`);
          if (s.label) texIn(v, /[\\^_{}]/.test(s.label) ? '$' + s.label + '$' : s.label);
          break;
        }
        case 'series': fnOk(v, s.term, ['n']); if (!(s.n >= 2 && s.n <= 200)) note(`${v}: n should be 2–200`); if (s.show && !['partial', 'terms', 'both'].includes(s.show)) note(`${v}: show must be partial, terms or both`); if (s.limit != null && typeof s.limit !== 'number') note(`${v}: limit must be a number`); break;
        case 'param': fnOk(v, s.x, ['t']); fnOk(v, s.y, ['t']); if (!nums2(s.t)) note(`${v}: t must be [min, max]`); break;
        case 'polar': fnOk(v, s.r, ['t']); if (!nums2(s.t)) note(`${v}: t must be [min, max]`); break;
        case 'surface': {
          fnOk(v, s.fn, ['x', 'y']); if (!nums2(s.x) || !nums2(s.y)) note(`${v}: x and y must be [min, max]`); if (s.z != null && !nums2(s.z)) note(`${v}: z must be [lo, hi]`);
          [].concat(s.show || []).forEach(x => { if (!/^(contours|point -?[\d.]+ -?[\d.]+|tangentplane -?[\d.]+ -?[\d.]+|gradient -?[\d.]+ -?[\d.]+|slice [xy] ?= ?-?[\d.]+)$/.test(String(x).trim())) note(`${v}: unknown show item "${x}"`); });
          break;
        }
        case 'contour': {
          fnOk(v, s.fn, ['x', 'y']); if (!nums2(s.x) || !nums2(s.y)) note(`${v}: x and y must be [min, max]`); if (s.levels != null && !(s.levels >= 2 && s.levels <= 24)) note(`${v}: levels should be 2–24`);
          [].concat(s.show || []).forEach(x => { x = String(x).trim(); if (x.startsWith('constraint ')) fnOk(v, x.slice(11), ['x', 'y']); else if (!/^(point -?[\d.]+ -?[\d.]+|gradient -?[\d.]+ -?[\d.]+|gradients)$/.test(x)) note(`${v}: unknown show item "${x}"`); });
          break;
        }
        case 'field': {
          fnOk(v, s.p, ['x', 'y']); fnOk(v, s.q, ['x', 'y']); if (!nums2(s.x) || !nums2(s.y)) note(`${v}: x and y must be [min, max]`);
          [].concat(s.show || []).forEach(x => { x = String(x).trim(); if (x === 'flow') return; if (!x.startsWith('curve ') || !x.includes(';')) { note(`${v}: unknown show item "${x}"`); return; } const body = x.slice(6), k = body.indexOf(';'), rest = body.slice(k + 1).trim().split(/\s+/), t1 = rest.pop(), t0 = rest.pop(); fnOk(v, body.slice(0, k).trim(), ['t']); fnOk(v, rest.join(' '), ['t']); if (!isFinite(M.number(t0)) || !isFinite(M.number(t1))) note(`${v}: curve needs t0 and t1 after the y component`); });
          break;
        }
        case 'space': {
          fnOk(v, s.x, ['t']); fnOk(v, s.y, ['t']); fnOk(v, s.z, ['t']); if (!nums2(s.t)) note(`${v}: t must be [min, max]`);
          [].concat(s.show || []).forEach(x => { x = String(x).trim(); const m = /^(tangent|frame) (\S+)$/.exec(x); if (!m || !isFinite(M.number(m[2]))) note(`${v}: unknown show item "${x}"`); });
          break;
        }
        case 'region': {
          if (s.polar) { fnOk(v, s.inner || '0', ['t']); fnOk(v, s.outer, ['t']); if (!nums2(s.t)) note(`${v}: t must be [min, max]`); }
          else { fnOk(v, s.lower, ['x']); fnOk(v, s.upper, ['x']); if (!nums2(s.x)) note(`${v}: x must be [a, b]`); if (s.show && !['strips-x', 'strips-y'].includes(String(s.show))) note(`${v}: show must be strips-x or strips-y`); }
          break;
        }
        case 'la': { const L = s.items || [s]; L.forEach(it => { if (it.t !== 'text' && !LAK.includes(it.t)) note(`${v}: unknown picture "${it.t}"`); }); [].concat(s.side || [], s.title || [], s.sub || [], s.h || [], s.label || []).forEach(x => texIn(v, x)); break; }   // drawn by js/la-kit.js
        default: if (!EXTRA.has(s.kind)) note(`${v}: unknown kind "${s.kind}"`);
      }
    });
  }
  const cover = mine.length ? mine.filter(id => seen.has(id)).length / mine.length : 1;
  if (cover < FILM_COVER) note(`films/${p}.json: films for ${Math.round(cover * 100)}% of the part's lectures, at least ${FILM_COVER * 100}% expected`);
}

// the opening puzzles of the older lectures
{ const w = {}; new Function('window', readFileSync(path.join(B, 'js/guess.js'), 'utf8'))(w); for (const [k, q] of Object.entries(w.BGUESS)) if (!BY.has(k)) note(`js/guess.js: no lecture ${k}`); else if (q.o.length < 3 || new Set(q.o).size < q.o.length || !q.o[q.a] || !q.y) note(`js/guess.js ${k}: needs three or more different answers and a reason`); }
// the numbers on the home page and the course cards
if (JSON.stringify(counts()) !== readFileSync(path.join(B, 'data/counts.json'), 'utf8').trim()) note('data/counts.json is out of date: run node scripts/beyond-counts.mjs');
if (problems.length) { console.log(problems.join('\n')); console.log(`\n${problems.length} problem${problems.length === 1 ? '' : 's'}.`); process.exit(1); }
console.log(`Checked ${stats.lectures} lectures (${stats.q} questions: ${stats.c} C, ${stats.n} N, ${stats.x} X, ${stats.m || 0} M, ${stats.w} Q) and ${stats.films} films (${stats.scenes} scenes).`);
notices.forEach(n => console.log('Note: ' + n));
console.log('No problems');
