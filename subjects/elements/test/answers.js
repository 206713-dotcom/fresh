/* Elements: the answer checker against every question. Run from the repo root:  node subjects/elements/test/answers.js [seeds]
   For each generated practice question, each past-paper style template and each written bank question:
   1. the model answer, typed as a student would (rounded as asked, the written answer's TeX as typed), must be accepted;
   2. where the question asks to factorise, expand or simplify, a copy of the question's own expression must be refused.
   3. the same answer in the other ways students write it must be accepted, and near misses and wrong forms refused.
   Run it after changing el-core.js, el-q.js, el-practice.js, js/xq or js/bank. Exit code 1 if anything fails. */
global.window = global; global.document = { createElement: () => ({}), head: { appendChild() {} } };
global.location = { href: '' }; global.addEventListener = () => {}; global.localStorage = { getItem: () => null, setItem: () => {} };
const fs = require('fs'), vm = require('vm'), path = require('path'), D = path.join(__dirname, '..') + '/';
global.katex = require(D + 'katex/katex.min.js');
for (const f of ['js/el-core.js', 'js/el-curriculum.js', 'js/el-practice.js', 'js/el-q.js']) vm.runInThisContext(fs.readFileSync(D + f, 'utf8'), { filename: f });
for (const f of fs.readdirSync(D + 'js/xq')) vm.runInThisContext(fs.readFileSync(D + 'js/xq/' + f, 'utf8'), { filename: f });
for (const f of fs.readdirSync(D + 'js/bank').filter((f) => f !== 'index.js')) vm.runInThisContext(fs.readFileSync(D + 'js/bank/' + f, 'utf8'), { filename: f });
const N = +process.argv[2] || 12;
const typedNum = (p) => p.n.map((w) => {
  if (p.dp != null) { const r = EL.round(w, p.dp); return Math.abs(r - w) < 1e-9 * Math.max(1, Math.abs(w)) ? String(+w.toFixed(10)) : r.toFixed(p.dp); }
  if (p.sf) { const s = w.toPrecision(p.sf); return /e/.test(s) ? s.replace(/e\+?/, ' x 10^') : s; }   // 4.60 x 10^24, zeros kept
  return String(+w.toPrecision(12));
}).join(', ');
/* where the question asks for a form (an exact value, a cancelled fraction, standard form), the answer typed in that form */
const inForm = (p) => {
  const dec = p.n.map((w) => String(+w.toPrecision(12)));
  if (!EL.numIssue(p, dec, p.n)) return null;
  const rat = (v) => { for (let d = 1; d <= 3000; d++) { const n = Math.round(v * d); if (Math.abs(n / d - v) < 1e-10) return [n, d]; } return null; };
  const over = ([n, d], k) => (d === 1 ? `${n}${k}` : `${n}${k}/${d}`);
  const one = (w) => {
    if (/standard form/i.test(p.q)) { const e = Math.floor(Math.log10(Math.abs(w)) + 1e-12); return `${+(w / 10 ** e).toPrecision(9)} x 10^${e}`; }
    const r = rat(w); if (r) return over(r, '');
    const q = rat(w / Math.PI); if (q) return over(q, 'pi');
    for (const b of [2, 3, 5, 6, 7, 10, 11, 13, 14, 15]) { const s = rat(w / Math.sqrt(b)); if (s && s[1] < 200) return over(s, ` sqrt(${b})`).replace(/^(-?)1 sqrt/, '$1sqrt'); }
    return null;
  };
  const out = p.n.map(one); return out.every(Boolean) ? out.join(', ') : EL.texToTyped(String(p.a).replace(/\\sqrt(\d)/g, '\\sqrt{$1}').replace(/\\[dt]?frac(\d)(\d)/g, '\\frac{$1}{$2}').replace(/\\ln\s*(\\[dt]?frac\{[^{}]*\}\{[^{}]*\}|\\[dt]?frac\{[^{}]*\}\d)/g, (m, f) => `\\ln(${f.replace(/\}(\d)$/, '}{$1}')})`)).replace(/\\pm/g, '±');
};
const VERB = /\b(factori[sz]e|expand|multiply out|simplify)\b/i;
const fails = {}, seen = { model: 0, copy: 0 };
const fail = (k, id, msg) => { (fails[k] = fails[k] || []).push(id + ': ' + msg); };
function test(id, p, qtext) {
  const part = Object.assign({}, p, { q: qtext });
  if (p.n && p.n.length && p.n.every(Number.isFinite)) {
    seen.model++; const v = inForm(part) || typedNum(p);
    if (!EL.checkPart(part, v)) fail('model answer refused', id, `${v}  (dp ${p.dp}, sf ${p.sf}, tol ${p.tol}) ${qtext.slice(0, 70)}`);
  }
  if (p.e) {
    const typed = p.a ? EL.texToTyped(p.a).replace(/^[a-z](\([a-z]\))?=/i, '') : '';
    const ok = typed && EL.parse(typed) && EL.sameExpr(typed, p.e, p.vars || ['x']);
    seen.model++;
    if (ok && !EL.checkPart(part, typed)) fail('model answer refused', id, `${typed}  [${EL.formIssue(part, typed)}]  ${qtext.slice(0, 70)}`);
    const m = VERB.exec(qtext);
    if (m) {
      const after = qtext.slice(m.index), x = /\$([^$]+)\$/.exec(after);
      if (x) {
        const copy = EL.texToTyped(x[1].replace(/\\displaystyle/g, '')).replace(/=.*$/, '');
        if (EL.parse(copy) && EL.sameExpr(copy, p.e, p.vars || ['x'])) { seen.copy++; if (EL.checkPart(part, copy)) fail('copy of the question accepted', id, `${copy}  ${qtext.slice(0, 70)}`); }
      }
    }
  }
}
for (const id of Object.keys(EL.gens)) for (let s = 1; s <= N * 4; s++) {
  let q; try { q = EL.gens[id](EL.rng(s * 104729 + 17)); } catch (e) { fail('generator error', id, String(e)); break; }
  if (q) test(id + ':gen.' + s, { n: q.nums, e: q.expr, vars: q.vars, tol: q.tol, sf: q.sf, dp: q.dp, ord: q.ordered, pm: q.pm, diffConst: q.diffConst, a: q.a }, q.q);
}
for (const id of Object.keys(EL.byId)) for (const t of EL.xq.T[id] || []) for (let s = 1; s <= N; s++) {
  const qid = `${id}:x${t.k}.${s * 7919}`, x = EL.bank.q[qid]; if (!x) continue;
  (x.p || [x]).forEach((p, j) => test(qid + '#' + j, p, [x.p && x.p.length > 1 ? '' : x.q, p.q].filter(Boolean).join(' ')));
}
for (const [qid, x] of Object.entries(EL.bank.q)) if (!/:x/.test(qid)) (x.p || [x]).forEach((p, j) => test(qid + '#' + j, p, [x.p && x.p.length > 1 ? '' : x.q, p.q].filter(Boolean).join(' ')));
/* one answer, written in other ways: [part, right, wrong] */
const FORMS = [
  [{ e: '12*cos(4x)' }, ['12cos(4x)', '12cos4x', '12 cos 4x'], ['12cos4*x', '12sin4x', '12cosx']],
  [{ e: '12/cos(4x)^2' }, ['12sec^2(4x)', '12sec²4x', '12(sec4x)^2', '12/cos^2(4x)'], ['12sec4x^2']],
  [{ e: '3x^2+(10)x+(-9)' }, ['3x^2+10x-9', '3x²+10x−9', 'dy/dx=3x^2+10x-9'], ['3x^2+10x+9', '3x+10x-9']],
  [{ e: '5n+3', vars: ['n'] }, ['5n+3', 'T_n=5n+3', 'nth term = 5n+3'], ['5n-3', 'n+5']],
  [{ e: '(x+3)/2' }, ['(x+3)/2', 'f^-1(x)=(x+3)/2', '½(x+3)', 'x/2+3/2'], ['x+3/2', '(x-3)/2']],
  [{ n: [1.5] }, ['1 1/2', '3/2', '1½', 'x=1.5'], ['1.4', '11/2']],
  [{ n: [10080] }, ['10080', '10,080', '10 080'], ['10083', '1008']],
  [{ n: [4, -4] }, ['±4', '4 and -4', 'x=-4, x=4'], ['4', '4, 4']],
  [{ n: [-4, -4], q: 'Solve $x^2 + 8x + 16 = 0$' }, ['-4', '-4, -4', 'x=-4'], ['4', '-4, 4']],
  [{ n: [30] }, ['30 cm^2', '30°', '30.0'], ['30.2', '-30']],
  [{ n: [600] }, ['$600', '600.00'], ['599.8', '60']],
  [{ n: [71.5], q: 'What percentage of the fish are longer?' }, ['71.5%', '71.5'], ['0.715', '72']],
  [{ n: [5 / 14], tol: 1e-4 }, ['5/14', '0.357', '0.3571'], ['0.36', '0.358']],
  [{ n: [Math.PI * 2 / 3], q: 'Write $120°$ in radians, as a multiple of $\\pi$.' }, ['2pi/3', '2π/3'], ['2.094', 'pi/3']],
  [{ n: [Math.sqrt(3) / 2], q: 'Find the exact value' }, ['√3/2', 'sqrt(3)/2'], ['0.866']],
  [{ n: [7 / 6], a: '\\frac{7}{6}', q: 'giving your answer as a fraction in its simplest form' }, ['7/6', '1 1/6'], ['14/12', '1.167']],
  [{ n: [2.09e7], a: '2.09 \\times 10^{7}', tol: 1e-6, q: 'Give your answer in standard form.' }, ['2.09x10^7', '2.09 × 10^7', '2.09e7'], ['20.9x10^6', '20900000', '2.1x10^7']],
  [{ n: [3.1], dp: 2 }, ['3.10', '3.1'], ['3.097', '3.11']],
  [{ n: [3.0968], dp: 2 }, ['3.10'], ['3.1', '3.097']],
  [{ n: [3, 10], ord: 1, ordered: true }, ['(3, 10)', 'x=3, y=10', '3 10'], ['10, 3']]
];
let forms = 0;
for (const [p, right, wrong] of FORMS) {
  const part = Object.assign({ q: '', a: '' }, p), id = JSON.stringify(p.e || p.n);
  right.forEach((s) => { forms++; if (!EL.checkPart(part, s)) fail('right answer refused', id, s); });
  wrong.forEach((s) => { forms++; if (EL.checkPart(part, s)) fail('wrong answer accepted', id, s); });
}
console.log(`model answers tried ${seen.model}, question copies tried ${seen.copy}, other ways of writing them ${forms}`);
let bad = 0;
for (const [k, list] of Object.entries(fails)) { bad += list.length; console.log(`\n${k}: ${list.length}`); list.slice(0, 12).forEach((l) => console.log('  ' + l)); }
console.log(bad ? `\n${bad} problems` : '\nall good');
process.exit(bad ? 1 : 0);
