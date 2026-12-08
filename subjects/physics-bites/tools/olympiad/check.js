/* Physics Bites: checks Olympiad lesson sources before they are built.
   node tools/olympiad/check.js [id ...]      (no ids: every file in src/)
   Checks the shape of every part, then makes 60 questions from every generator template and marks each model answer
   (it must be right) and a wrong one (×1.37, it must be wrong). Exam parts with numbers are marked the same way. */
const fs = require('fs'), path = require('path');
const SRC = path.join(__dirname, 'src'), GEN = path.join(__dirname, 'gen'), JS = path.join(__dirname, '..', '..', 'js');
global.window = global; global.PB = {};
require(path.join(JS, 'gen-kit.js')); require(path.join(JS, 'grade.js'));
const ids = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(SRC).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3));
const errs = [], warn = [];
const E = (id, m) => errs.push(id + ': ' + m), W = (id, m) => warn.push(id + ': ' + m);
const str = (x) => typeof x === 'string' && x.trim().length > 0;
const tagsOk = (id, where, s) => {
  if (typeof s !== 'string') return;
  if (s.includes('${')) E(id, where + ' contains ${');
  const open = (s.match(/<span\b/g) || []).length, close = (s.match(/<\/span>/g) || []).length;
  if (open !== close) E(id, `${where}: ${open} <span> but ${close} </span>`);
  for (const t of ['i', 'b', 'sub', 'sup']) { const o = (s.match(new RegExp('<' + t + '>', 'g')) || []).length, c = (s.match(new RegExp('</' + t + '>', 'g')) || []).length; if (o !== c) E(id, `${where}: unbalanced <${t}>`); }
};
const walk = (id, where, x) => { if (typeof x === 'string') tagsOk(id, where, x); else if (Array.isArray(x)) x.forEach((y, i) => walk(id, where + '[' + i + ']', y)); else if (x && typeof x === 'object') for (const k in x) walk(id, where + '.' + k, x[k]); };
const sciAns = (n, u) => PB.sf(n, 3).replace(' × 10', 'e').replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/, (m) => m.split('').map((c) => '-0123456789'['⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)]).join('')) + (u ? ' ' + u : '');

for (const id of ids) {
  let m; try { m = require(path.join(SRC, id + '.js')); } catch (e) { E(id, 'src does not load: ' + e.message); continue; }
  walk(id, 'src', m);
  const ix = m.index || {};
  if (!/^[MTEWQ]$/.test(ix.s || '')) E(id, 'index.s must be one of M T E W Q');
  if (!str(ix.t) || !str(ix.d)) E(id, 'index needs t and d');
  const D = m.data || {};
  if (!Array.isArray(D.ideas) || D.ideas.length < 4) E(id, 'data.ideas: at least 4');
  (D.ideas || []).forEach((x, i) => {
    if (!str(x.h) || !Array.isArray(x.p) || !x.p.length) E(id, `ideas[${i}] needs h and p[]`);
    if (x.x && (!str(x.x.q) || !Array.isArray(x.x.s) || !str(x.x.a))) E(id, `ideas[${i}].x needs q, s[], a`);
  });
  if ((D.ideas || []).filter((x) => x.x).length < 3) E(id, 'at least 3 ideas need a worked example x');
  if (!Array.isArray(D.qs) || D.qs.length < 3) E(id, 'data.qs: at least 3');
  (D.qs || []).forEach((q, i) => {
    if (!str(q.q) || !Array.isArray(q.o) || q.o.length !== 4) E(id, `qs[${i}] needs q and 4 options`);
    if (!(q.a >= 0 && q.a < 4) || q.a !== Math.floor(q.a)) E(id, `qs[${i}].a must be 0-3`);
    if (!Array.isArray(q.w) || q.w.length !== 4 || q.w[q.a] !== '' || q.w.some((w, j) => j !== q.a && !str(w))) E(id, `qs[${i}].w: 4 lines, '' for the right one, a reason for each wrong one`);
    if (!str(q.e)) E(id, `qs[${i}] needs e`);
    if (new Set(q.o).size !== 4) E(id, `qs[${i}] options repeat`);
  });
  const L = m.lesson || {};
  if (!str(L.big)) E(id, 'lesson.big');
  if (!Array.isArray(L.sec) || L.sec.length < 4) E(id, 'lesson.sec: at least 4');
  (L.sec || []).forEach((s, i) => { if (!str(s.h) || !Array.isArray(s.p) || !s.p.length) E(id, `sec[${i}] needs h and p[]`); });
  if (!Array.isArray(L.derive)) E(id, 'lesson.derive must be an array');
  (L.derive || []).forEach((d, i) => { if (!str(d.say)) E(id, `derive[${i}].say`); });
  if (!Array.isArray(L.keys) || L.keys.length < 3) E(id, 'lesson.keys: at least 3');
  if (!Array.isArray(L.worked) || L.worked.length < 2) E(id, 'lesson.worked: at least 2');
  (L.worked || []).forEach((w, i) => { if (!str(w.q) || !Array.isArray(w.steps) || !str(w.ans)) E(id, `worked[${i}] needs q, steps[], ans`); });
  if (!Array.isArray(L.mistakes) || L.mistakes.length < 3 || L.mistakes.some((x) => !Array.isArray(x) || x.length !== 2)) E(id, 'lesson.mistakes: at least 3 [wrong, fix] pairs');
  if (!Array.isArray(L.exam) || L.exam.length < 1) E(id, 'lesson.exam: at least 1');
  (L.exam || []).forEach((x, i) => { if (!str(x.q) || !(x.m > 0) || !Array.isArray(x.sol)) E(id, `exam[${i}] needs q, m, sol[]`); });
  const B = m.bank;
  if (!Array.isArray(B) || B.length < 8) E(id, 'bank: at least 8 questions');
  else {
    if (B.filter((x) => x.t === 'sq').length < 4) E(id, 'bank: at least 4 structured (sq) questions');
    if (!B.some((x) => x.t === 'sq' && x.p.some((p) => !p.n))) E(id, 'bank: at least one sq part must be a written explanation (no n)');
  }
  (B || []).forEach((x, i) => {
    if (![1, 2, 3].includes(x.d)) E(id, `bank[${i}].d must be 1, 2 or 3`);
    if (x.t === 'mc') {
      if (!str(x.q) || !Array.isArray(x.o) || x.o.length !== 4 || new Set(x.o).size !== 4) E(id, `bank[${i}] mc needs q and 4 different options`);
      if (!(x.k >= 0 && x.k < 4)) E(id, `bank[${i}].k must be 0-3`);
      if (!str(x.w)) E(id, `bank[${i}] mc needs w`);
    } else if (x.t === 'sq') {
      if (!str(x.q) || !Array.isArray(x.p) || !x.p.length) E(id, `bank[${i}] sq needs q and p[]`);
      (x.p || []).forEach((p, j) => {
        const at = `bank[${i}].p[${j}]`;
        if (!str(p.q) || !(p.m >= 1) || p.m !== Math.floor(p.m)) E(id, at + ' needs q and whole marks m');
        if (!Array.isArray(p.ms) || !p.ms.length) E(id, at + ' needs ms[]');
        else {
          const tot = p.ms.reduce((a, s) => { const r = String(s).match(/^\s*[BMACP](\d)/); return a + (r ? +r[1] : 0); }, 0);
          if (tot !== p.m) E(id, `${at}: mark scheme adds to ${tot}, part is worth ${p.m}`);
        }
        if (p.n != null) {
          if (!Array.isArray(p.n) || !p.n.length || p.n.some((v) => typeof v !== 'number' || !isFinite(v))) E(id, at + '.n must be an array of numbers');
          else if (p.n.length === 1) {
            const r = PB.grade.num(sciAns(p.n[0], p.u), p.n[0], p.u); if (!r.ok) E(id, `${at}: model answer "${sciAns(p.n[0], p.u)}" marked wrong (${r.note || ''})`);
            const w = PB.grade.num(sciAns(p.n[0] * 1.37, p.u), p.n[0], p.u); if (w.ok) E(id, `${at}: a wrong answer is marked right`);
          } else {
            const r = PB.grade.nums(p.n.map((v) => sciAns(v, p.u)).join(', '), p.n, p.u, p.ord); if (r.got !== r.of) W(id, `${at}: the listed values mark ${r.got}/${r.of}`);
          }
        }
      });
    } else E(id, `bank[${i}].t must be mc or sq`);
  });
  // generators
  const gf = path.join(GEN, id + '.js');
  if (!fs.existsSync(gf)) { E(id, 'no gen/' + id + '.js'); continue; }
  delete PB.gens[id];
  try { new Function('PB', fs.readFileSync(path.join(__dirname, 'gen-head.js'), 'utf8') + '\n' + fs.readFileSync(gf, 'utf8') + '\n})();')(PB); } catch (e) { E(id, 'gen does not load: ' + e.message); continue; }
  const T = PB.gens[id] || [];
  if (T.length < 6) E(id, `gen: ${T.length} templates, need at least 6`);
  for (const d of [1, 2, 3]) if (!T.some((t) => t.d === d)) E(id, 'gen: no template of difficulty ' + d);
  if (T.filter((t) => { const q = PB.buildQ(id, T.indexOf(t), 3); return q && q.n != null; }).length < 4) E(id, 'gen: at least 4 numeric templates');
  T.forEach((t, i) => {
    const seen = new Set(); let fails = 0, first = '';
    for (let s = 1; s <= 60; s++) {
      const q = PB.buildQ(id, i, s);
      if (!q) { fails++; first = first || 'make() threw or returned nothing (seed ' + s + ')'; continue; }
      seen.add(q.q);
      walk(id, `gen[${i}]`, q.q);
      if (q.o) {
        if (q.o.length !== 4 || new Set(q.o).size !== 4 || !(q.k >= 0 && q.k < 4)) { fails++; first = first || 'choice needs 4 different options and k'; }
        continue;
      }
      if (typeof q.n !== 'number' || !isFinite(q.n)) { fails++; first = first || 'n is not a finite number: ' + q.n; continue; }
      if (!Array.isArray(q.steps) || !q.steps.length || !str(q.w)) { fails++; first = first || 'needs steps[] and w'; }
      const r = PB.grade.num(sciAns(q.n, q.u), q.n, q.u);
      if (!r.ok) { fails++; first = first || `model answer "${sciAns(q.n, q.u)}" marked wrong (${r.note || ''})`; }
      const w = PB.grade.num(sciAns(q.n * 1.37, q.u), q.n, q.u);
      if (w.ok) { fails++; first = first || 'a wrong answer (×1.37) is marked right'; }
      if (/NaN|undefined|Infinity/.test(q.q + q.steps.join(' '))) { fails++; first = first || 'NaN/undefined/Infinity in text'; }
    }
    if (fails) E(id, `gen[${i}] (d${t.d}): ${fails}/60 failed, e.g. ${first}`);
    if (seen.size < 8) W(id, `gen[${i}]: only ${seen.size} different questions in 60 seeds`);
  });
}
console.log(warn.length ? 'Warnings:\n  ' + warn.join('\n  ') : 'No warnings.');
console.log(errs.length ? 'ERRORS (' + errs.length + '):\n  ' + errs.join('\n  ') : 'All checks passed for ' + ids.join(', ') + '.');
process.exitCode = errs.length ? 1 : 0;
