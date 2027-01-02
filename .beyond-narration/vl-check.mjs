// Checks Beyond video-lesson scripts (beyond/vl/<id>.js, FORMAT.md §7): structure, KaTeX, narration a voice can read,
// every drawn item (run against a stand-in canvas at many moments), and the expected length.
// Run: node .beyond-narration/vl-check.mjs <id> [<id> ...]   (no ids: every file in beyond/vl). Prints "No problems" when clean.
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const require = createRequire(import.meta.url);
const ROOT = fileURLToPath(new URL('../', import.meta.url));
const katex = require(ROOT + 'beyond/js/katex.min.js');
const BMath = require(ROOT + 'beyond/js/mathexpr.js');
const win = { BMath, katex, BVL_DEBUG: [], Path2D: class { constructor(d) { if (!/^\s*[Mm]/.test(d || '') || /NaN|undefined/.test(d)) throw Error('not an SVG path: ' + String(d).slice(0, 40)); } } };
const ctx = vm.createContext(Object.assign(win, { window: win, location: { hostname: 'localhost' }, console, Math, JSON, Object, Array, String, Number, Map, Set, WeakMap, isFinite, parseFloat, parseInt, Infinity, NaN, Promise, setTimeout }));
for (const f of ['la', 'ps', 'geo', 'pr', 'de', 'rq', 'cx', 'vl'].map(k => `beyond/js/${k}-kit.js`).concat('beyond/js/vl-core.js', 'beyond/js/video-lessons.js')) vm.runInContext(readFileSync(ROOT + f, 'utf8'), ctx, { filename: f });
const Core = win.BVLCore, BVL = win.BVL;
const LIB = {}; BVL.add = (id, v) => { LIB[id] = v; };

const ids = process.argv.slice(2).length ? process.argv.slice(2) : readdirSync(ROOT + 'beyond/vl').filter(f => /\.js$/.test(f)).map(f => f.slice(0, -3));
const KINDS = new Set(['pts', 'def', 'eq', 'draw', 'fx', 'calc', 'q', 'xq', 'tip', 'tbl', 'sum']);
const ITEMS = { line: ['x1', 'y1', 'x2', 'y2'], arrow: ['x1', 'y1', 'x2', 'y2'], path: ['pts'], circle: ['x', 'y', 'r'], rect: ['x', 'y', 'w', 'h'], text: ['x', 'y', 's'], tex: ['x', 'y', 's'], charge: ['x', 'y'], field: ['charges'], equip: ['charges'], plates: ['x', 'y', 'w', 'h'], bfield: ['x', 'y', 'w', 'h'], sym: ['x', 'y'], wirefield: ['x', 'y'], solenoid: ['x', 'y', 'w', 'h'], circuit: ['parts'], flow: ['pts'], graph: ['x', 'y', 'w', 'h', 'xr', 'yr'], phasor: ['x', 'y', 'r'], particle: ['x', 'y', 'r'], mover: ['x', 'y'], magnet: ['x', 'y'], coil: ['x', 'y', 'w', 'h'], meter: ['x', 'y'], drift: ['x', 'y', 'w', 'h'], hl: ['x', 'y', 'w', 'h'], strike: ['x1', 'y1', 'x2', 'y2'], brace: ['x1', 'y1', 'x2', 'y2'], angle: ['x', 'y', 'a0', 'a1'] };
Object.assign(ITEMS, { art: ['x', 'y', 'paths'], boxes: ['list'], chart: ['x', 'y', 'w', 'h', 'vals'], cells: ['x', 'y', 'rows'], people: ['x', 'y', 'n'], years: ['x', 'y', 'w', 'from', 'to', 'ev'], person: ['x', 'y'], say: ['x', 'y', 's'] });
const LAI = new Set(Object.keys(win.LA.ITEMS).filter(k => !ITEMS[k]));
const PARTS = new Set(['wire', 'cell', 'battery', 'res', 'var', 'lamp', 'cap', 'switch', 'A', 'V', 'G', 'ind', 'ac', 'diode', 'fuse', 'node']);
const WPS = 2.75;   // the recorded voice reads about 165 words a minute

const ctxDrawn = { n: 0 };
// a canvas that checks every number it is given
function mockCanvas(errs, where) {
  const state = {};
  const fn = name => (...a) => { if (/^(stroke|fill|fillText|fillRect|strokeRect|drawImage|putImageData)$/.test(name)) ctxDrawn.n++; if (name === 'measureText') return { width: String(a[0]).length * 9 }; if (/Gradient$/.test(name)) return { addColorStop() { } }; if (a.some(x => typeof x === 'number' && !isFinite(x)) && name !== 'arc' && name !== 'ellipse') errs.push(`${where}: ${name}(${a.map(x => typeof x === 'number' ? +x.toFixed(1) : typeof x).join(', ')})`); if ((name === 'arc' || name === 'ellipse') && a.slice(0, 5).some(x => !isFinite(x))) errs.push(`${where}: ${name} with a non-number`); };
  return new Proxy({}, { get: (o, p) => p in state ? state[p] : typeof p === 'string' && /^[a-z]/.test(p) && !['globalAlpha', 'lineWidth', 'fillStyle', 'strokeStyle', 'font', 'textAlign', 'textBaseline', 'lineCap', 'lineJoin'].includes(p) ? fn(p) : undefined, set: (o, p, v) => { state[p] = v; return true; } });
}
const texOk = (s, display, errs, where) => { try { katex.renderToString(s, { displayMode: !!display, throwOnError: true, strict: false }); } catch (e) { errs.push(`${where}: KaTeX: ${e.message.slice(0, 120)}`); } };
const inlineOk = (s, errs, where) => { if (s == null) return; const str = String(s); if ((str.match(/\$/g) || []).length % 2) errs.push(`${where}: odd number of $ in "${str.slice(0, 60)}"`); str.replace(/\$([^$]+)\$/g, (m, t) => { texOk(t, false, errs, where); return m; }); if (/\$\{/.test(str)) errs.push(`${where}: \${ in text`); };
// narration must be plain spoken English
const BAD = /[$\\=^_×÷<>~*{}[\]|ΩμεπθλρσφωτΔ²³⁰¹⁴⁵⁶⁷⁸⁹⁻₀₁₂₃∫√∝≈≠≤≥→⇒]/;
function sayOk(s, errs, where) {
  if (s == null) return; const t = String(s);
  const m = BAD.exec(t); if (m) errs.push(`${where}: narration has "${m[0]}" (write it in words): "${t.slice(Math.max(0, m.index - 30), m.index + 30)}"`);
  if (/\b(e\.g|i\.e|etc|vs|approx|eqn|Fig)\./i.test(t)) errs.push(`${where}: abbreviation in narration ("${t.match(/\b(e\.g|i\.e|etc|vs|approx|eqn|Fig)\./i)[0]}")`);
  const u = /\b\d+(\.\d+)?\s?(V|A|C|F|J|N|W|T|H|Hz|m|cm|mm|nm|km|s|ms|kg|g|K|eV|mA|kV|kW|MHz|kHz|uF|pF|nF|mT|Wb)\b/.exec(t); if (u) errs.push(`${where}: unit after a number in narration ("${u[0]}"): spell it out`);
  if (/\d[eE][-+]?\d/.test(t) || /10\^/.test(t)) errs.push(`${where}: powers of ten must be spoken ("times ten to the minus six")`);
  Core.sentences(t).forEach(x => { if (Core.words(x) > 42) errs.push(`${where}: a ${Core.words(x)}-word sentence (keep each under 40): "${x.slice(0, 60)}…"`); });
}

// a lesson written by the pen (`ink`, FORMAT.md section 7b): the boards themselves, the words, the questions and the length
function inkCheck(raw, errs, warn) {
  if (!win.BVLInk) for (const f of ['ink-font', 'vl-ink']) vm.runInContext(readFileSync(ROOT + `beyond/js/${f}.js`, 'utf8'), ctx, { filename: f });
  (raw.chapters || []).forEach((c, ci) => { if (!c.t || !(c.s || []).length) errs.push(`ch${ci + 1}: needs t and s`); (c.s || []).forEach((s, i) => { const at = `ch${ci + 1}.${i + 1}`; if (!s.n) { errs.push(`${at}: no words (n)`); return; } sayOk(s.n, errs, at); const w = Core.words(s.n); if (w > 40) warn.push(`${at}: ${w} words in one go (8 to 30 is best)`); if (!(s.w || []).length && !s.ask) warn.push(`${at}: the pen does nothing`); (s.w || []).forEach(o => { if (o.ty) inlineOk(o.ty, errs, at); }); if (s.ask) { inlineOk(s.ask.q, errs, at); (s.ask.o || []).forEach(o => inlineOk(o, errs, at)); if (s.ask.o && !(s.ask.c >= 0 && s.ask.c < s.ask.o.length)) errs.push(`${at}: c must name the right answer`); } }); });
  const v = Core.prepare(raw), q = v.scenes.filter(s => s.ask).length, words = v.scenes.reduce((a, s) => a + Core.words(s.n), 0); errs.push(...win.BVLInk.check(v)); if (v.dur < 480) errs.push(`only ${(v.dur / 60).toFixed(1)} minutes (8 or more)`); if (q < 4) errs.push(`${q} questions to stop at (4 or more)`);
  const g = mockCanvas(errs, 'pen'); v.scenes.forEach((s, i) => { const B = win.BVLInk.enter(v, i); for (let t = 0; t <= s.d; t += 0.5) { win.BVL_DEBUG.length = 0; win.BVLInk.paint(g, B, t, s.t0 + t, 1); win.BVL_DEBUG.forEach(e => errs.push(`scene ${i}: ${e}`)); } });
  return `about ${(v.dur / 60).toFixed(1)} min · ${words} words · ${v.chapters.length} chapters · ${v.scenes.length} scenes · ${q} questions · written by the pen`;
}
let bad = 0;
for (const id of ids) {
  const errs = [], warn = [];
  try { vm.runInContext(readFileSync(ROOT + `beyond/vl/${id}.js`, 'utf8'), ctx, { filename: id }); } catch (e) { console.log(`${id}: does not run: ${e.message}`); bad++; continue; }
  const raw = LIB[id]; if (!raw) { console.log(`${id}: BVL.add('${id}', …) not called`); bad++; continue; }
  if (!raw.title) errs.push('no title'); if (!raw.intro) errs.push('no intro');
  if (raw.ink) { let m = ''; try { m = inkCheck(raw, errs, warn); } catch (e) { errs.push(e.message); } console.log(`${id}: ${m}`); [...new Set(errs)].forEach(e => console.log(`  ✗ ${e}`)); [...new Set(warn)].forEach(e => console.log(`  ! ${e}`)); if (errs.length) bad++; continue; }
  if (!Array.isArray(raw.chapters) || raw.chapters.length < 5) errs.push(`only ${(raw.chapters || []).length} chapters (5 to 9)`);
  const n = { q: 0, mcq: 0, calc: 0, xq: 0, warn: 0, oly: 0, exam: 0, draw: 0, sum: 0, words: 0 };
  (raw.chapters || []).forEach((c, ci) => {
    const W = `ch${ci + 1}`;
    if (!c.t) errs.push(`${W}: no title`); if (!Array.isArray(c.s) || !c.s.length) errs.push(`${W}: no scenes`); sayOk(c.n, errs, W);
    (c.s || []).forEach((s, si) => {
      const at = `${W}.${si + 1} (${s.k})`;
      if (!KINDS.has(s.k)) { errs.push(`${at}: unknown kind`); return; }
      ['h', 'term', 'text', 'note', 'q', 'a', 'ctx', 'p', 'wrong'].forEach(k => { if (typeof s[k] === 'string') inlineOk(s[k], errs, at + '.' + k); });
      ['p', 'w', 'o'].forEach(k => { if (Array.isArray(s[k])) s[k].forEach((x, i) => inlineOk(x, errs, `${at}.${k}[${i}]`)); });
      if (s.k === 'eq') { if (!Array.isArray(s.lines) || !s.lines.length) errs.push(`${at}: no lines`); else s.lines.forEach((l, i) => texOk(l, true, errs, `${at}.lines[${i}]`)); }
      if (s.k === 'tbl') (s.rows || []).forEach((r, i) => r.forEach((x, j) => inlineOk(x, errs, `${at}.rows[${i}][${j}]`)));
      if (s.k === 'pts' || s.k === 'sum') { if (!Array.isArray(s.p) || !s.p.length) errs.push(`${at}: no points`); else if (s.p.length > 6) warn.push(`${at}: ${s.p.length} points (6 at most fit well)`); }
      if (s.k === 'def' && (!s.term || !s.text)) errs.push(`${at}: needs term and text`);
      if (s.k === 'tip') { if (!s.h || !s.p) errs.push(`${at}: needs h and p`); if (s.warn) n.warn++; else if (s.oly || s.more) n.oly++; else n.exam++; }
      if (['pts', 'def', 'eq', 'draw', 'fx', 'tip', 'tbl', 'sum'].includes(s.k)) { if (!s.n) errs.push(`${at}: no narration n`); sayOk(s.n, errs, at); }
      if (s.k === 'draw' || s.k === 'fx') n.draw++; if (s.k === 'sum') n.sum++;
      if (s.k === 'q') {
        n.q++; if (!s.q || !s.a || !s.an) errs.push(`${at}: needs q, a and an`); if (/\$/.test(s.q || '') && !s.qn) errs.push(`${at}: q has maths, so it needs qn (the spoken question)`);
        if (!Array.isArray(s.w) || !s.w.length) errs.push(`${at}: needs w, the reasons why`); sayOk(s.qn || s.q, errs, at + '.qn'); sayOk(s.an, errs, at + '.an');
        if (s.o) { n.mcq++; if (!Array.isArray(s.o) || s.o.length < 3 || s.o.length > 5) errs.push(`${at}: 3 to 5 options`); if (!(s.c >= 0 && s.c < (s.o || []).length)) errs.push(`${at}: c must index the right option`); }
      }
      if (s.k === 'calc') {
        n.calc++; if (!s.q) errs.push(`${at}: no q`); if (/\$/.test(s.q || '') && !s.qn) errs.push(`${at}: q has maths, so it needs qn`); sayOk(s.qn || s.q, errs, at + '.qn');
        if (!Array.isArray(s.steps) || s.steps.length < 3) errs.push(`${at}: at least 3 steps`); else { if (s.steps.length > 8) warn.push(`${at}: ${s.steps.length} steps (8 at most fit the board)`); s.steps.forEach((p, i) => { if (!p.s || !p.n) errs.push(`${at}.steps[${i}]: needs s and n`); inlineOk(p.s, errs, `${at}.steps[${i}].s`); inlineOk(p.why, errs, `${at}.steps[${i}].why`); sayOk(p.n, errs, `${at}.steps[${i}].n`); }); }
      }
      if (s.k === 'xq') {
        n.xq++; if (!s.ctx || !Array.isArray(s.parts) || !s.parts.length) errs.push(`${at}: needs ctx and parts`); sayOk(s.ctxn || s.ctx, errs, at + '.ctxn'); if (/\$/.test(s.ctx || '') && !s.ctxn) errs.push(`${at}: ctx has maths, so it needs ctxn`);
        (s.parts || []).forEach((p, i) => {
          const pa = `${at}.parts[${i}]`; if (!p.q || !p.m || !p.a || !p.an) errs.push(`${pa}: needs q, m, a, an`); if (/\$/.test(p.q || '') && !p.qn) errs.push(`${pa}: q has maths, so it needs qn`);
          inlineOk(p.q, errs, pa + '.q'); inlineOk(p.w, errs, pa + '.w'); [].concat(p.a || []).forEach((x, j) => inlineOk(x, errs, `${pa}.a[${j}]`)); sayOk(p.qn || p.q, errs, pa + '.qn'); sayOk(p.an, errs, pa + '.an');
          const marks = [].concat(p.a || []).reduce((t, x) => { const m = /^[MABC](\d)\s/.exec(x); return t + (m ? +m[1] : 0); }, 0); if (marks !== p.m) errs.push(`${pa}: mark scheme gives ${marks} marks but the part is worth ${p.m} (start each point with M1, A1, B1 or C1)`);
        });
      }
      // drawn items
      const items = s.k === 'draw' || s.k === 'fx' ? s.items : s.fig;
      if ((s.k === 'draw') && (!Array.isArray(items) || !items.length)) errs.push(`${at}: a draw scene needs items`);
      if (items) items.forEach((it, i) => {
        const ia = `${at}.items[${i}] (${it.t})`; if (LAI.has(it.t)) return; if (!ITEMS[it.t]) { errs.push(`${ia}: unknown item`); return; }
        ITEMS[it.t].forEach(k => { if (it[k] == null) errs.push(`${ia}: needs ${k}`); });
        ['x', 'y', 'x1', 'y1', 'x2', 'y2', 'r', 'f'].forEach(k => { if (typeof it[k] === 'string') { try { BMath.fn(it[k], ['t']); } catch (e) { errs.push(`${ia}.${k}: "${it[k]}" is not an expression in t (${e.message})`); } } });
        if (it.t === 'text' || it.t === 'tex') { if (it.t === 'tex') texOk(it.s, false, errs, ia); else inlineOk(it.s, errs, ia); }
        if (it.lab) inlineOk(it.lab, errs, ia + '.lab');
        if (it.t === 'graph') (it.fns || []).forEach((F, j) => { try { BMath.fn(F.f, ['x']); } catch (e) { errs.push(`${ia}.fns[${j}]: "${F.f}" is not an expression in x (${e.message})`); } });
        if (it.t === 'graph' && it.trace && typeof it.trace.x === 'string') { try { BMath.fn(it.trace.x, ['t']); } catch (e) { errs.push(`${ia}.trace.x: ${e.message}`); } }
        if (it.t === 'circuit') it.parts.forEach((p, j) => { if (!PARTS.has(p.t)) errs.push(`${ia}.parts[${j}]: unknown part "${p.t}"`); if (!p.a || (p.t !== 'node' && !p.b)) errs.push(`${ia}.parts[${j}]: needs a and b`); });
        ['x', 'y', 'x1', 'x2'].forEach(k => { if (typeof it[k] === 'number' && (it[k] < -20 || it[k] > 980)) warn.push(`${ia}: ${k} = ${it[k]} is outside the 960 × 540 frame`); });
        ['y', 'y1', 'y2'].forEach(k => { if (typeof it[k] === 'number' && (it[k] < -20 || it[k] > 560)) warn.push(`${ia}: ${k} = ${it[k]} is outside the 960 × 540 frame`); });
      });
      if (s.k === 'draw' && s.h && items) items.forEach((it, i) => { const y = it.y != null ? it.y : it.y1; if (typeof y === 'number' && y < 96 && it.t !== 'graph') warn.push(`${at}.items[${i}] (${it.t}): y = ${y} is under the heading (keep y ≥ 100 when the scene has h)`); });
      if (s.k === 'draw' && items && s.n) { const ns = Core.sentences(s.n).length; items.forEach((it, i) => { if (it.at != null && it.at >= ns) errs.push(`${at}.items[${i}]: at = ${it.at} but the narration has only ${ns} sentences (count from 0)`); }); }
      if (s.fig && s.k !== 'draw') s.fig.forEach((it, i) => { const x = it.x != null ? it.x : it.x1; if (typeof x === 'number' && x < 540) warn.push(`${at}.fig[${i}]: x = ${x}; a figure beside a question or example belongs on the right (x ≥ 560)`); });
    });
  });
  // the expanded scenes: narration length, and every drawing run at many moments
  let v; try { v = Core.prepare(raw); } catch (e) { errs.push('prepare failed: ' + e.message); }
  if (v) {
    let secs = 0;
    v.scenes.forEach((s, i) => {
      const w = Core.words(s.n); n.words += w; secs += 0.3 + w / WPS + s.sen.length * 0.3 + 0.45 + (s.m0 || 0) + (s.k === 'title' ? 0.6 : 0);
      if (w > 95 && !(s.k === 'xq' && !s.phase)) warn.push(`scene ${i + 1} (${s.k}): ${w} words in one scene (aim for 15 to 80; split it)`);
      if (s.k !== 'title' && w < 5) warn.push(`scene ${i + 1} (${s.k}): only ${w} words of narration`);
      const items = s.k === 'draw' || s.k === 'fx' ? s.items : s.fig;
      if (items) { const g = mockCanvas(errs, `scene ${i + 1} (${s.k})`); items.forEach((it, j) => { it._t0 = s.k === 'draw' ? Core.uAt(s, it.at != null ? it.at : j * s.sen.length / items.length) * s.d : 0; it._t1 = it.until != null ? Core.uAt(s, it.until) * s.d : null; BVL.time(s, it); }); items.forEach((it, j) => { if (it.t === 'text' || it.t === 'tex' || it._t0 > s.d) return; ctxDrawn.n = 0; for (const t of [it._t0 + 1.3, s.d]) BVL._paint(g, s, [it], t); if (!ctxDrawn.n && !(it._t1 < s.d)) errs.push(`scene ${i + 1} item ${j} (${it.t}): draws nothing`); }); for (let t = 0; t <= s.d + 0.01; t += 0.37) { win.BVL_DEBUG.length = 0; BVL._paint(g, s, items, t); win.BVL_DEBUG.forEach(e => errs.push(`scene ${i + 1}: ${e[0]} failed: ${e[1]}`)); } }
    });
    const mins = secs / 60;
    if (mins < 10.5) errs.push(`about ${mins.toFixed(1)} minutes: it must run 10.5 minutes or more (add teaching, not padding)`);
    const least = /^(ofm|calc|linalg|prob|de|rq|cx|oly)/.test(id) ? 3 : 2; if (n.calc < least) errs.push(`${n.calc} worked examples (${least} or more)`); if (n.q < 5) errs.push(`${n.q} questions (5 or more)`); if (n.mcq < 3) errs.push(`${n.mcq} multiple-choice questions (3 or more, OFM style)`);
    if (n.xq < 1) errs.push('no exam-style question (xq)'); if (n.warn < 1) errs.push('no common mistake (tip with warn: true)'); if (n.oly < 1) errs.push('no Olympiad corner (tip with oly: true) or Going further (more: true)'); if (n.sum < 1) errs.push('no summary (sum)'); if (n.draw < 5) errs.push(`${n.draw} drawn scenes (5 or more: show the physics)`);
    const last = raw.chapters[raw.chapters.length - 1], ls = last.s[last.s.length - 1]; if (ls.k !== 'sum') errs.push('the lesson must end with the sum scene');
    console.log(`${id}: about ${mins.toFixed(1)} min · ${n.words} words · ${v.chapters.length} chapters · ${v.scenes.length} scenes · ${n.draw} drawn · ${n.calc} worked examples · ${n.q} questions (${n.mcq} MCQ) · ${n.xq} exam-style · tips ${n.warn}/${n.exam}/${n.oly}`);
  }
  [...new Set(errs)].forEach(e => console.log(`  ✗ ${e}`)); [...new Set(warn)].forEach(e => console.log(`  ! ${e}`));
  if (errs.length) bad++;
}
console.log(bad ? `${bad} lesson(s) with problems` : 'No problems');
process.exit(bad ? 1 : 0);
