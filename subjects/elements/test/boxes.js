/* Elements: the IGCSE answer boxes (js/el-answer.js) against every IGCSE question. Run from the repo root:
   node subjects/elements/test/boxes.js [seeds] [--show]
   For each number answer that gets boxes, the written answer's own numbers are typed into the boxes, and the line
   the boxes write must be accepted by the answer checker. Prints how many answers get boxes and how many keep the
   one typed line. Exit code 1 if anything fails. */
global.window = global; global.document = { createElement: () => ({}), head: { appendChild() {} } };
global.location = { href: '' }; global.addEventListener = () => {}; global.localStorage = { getItem: () => null, setItem: () => {} };
const fs = require('fs'), vm = require('vm'), path = require('path'), D = path.join(__dirname, '..') + '/';
global.katex = require(D + 'katex/katex.min.js');
for (const f of ['js/el-core.js', 'js/el-curriculum.js', 'js/el-practice.js', 'js/el-answer.js', 'js/el-q.js']) vm.runInThisContext(fs.readFileSync(D + f, 'utf8'), { filename: f });
for (const f of fs.readdirSync(D + 'js/xq')) vm.runInThisContext(fs.readFileSync(D + 'js/xq/' + f, 'utf8'), { filename: f });
for (const f of fs.readdirSync(D + 'js/bank').filter((f) => f !== 'index.js')) vm.runInThisContext(fs.readFileSync(D + 'js/bank/' + f, 'utf8'), { filename: f });
const N = +process.argv[2] || 8, SHOW = process.argv.includes('--show');
const { shapeOf, line } = EL._ans, count = {}, fails = [], shown = {};
function test(id, p, qtext) {
  if (!p.n && !p.e) return;
  const sh = shapeOf(p, true), kind = p.e ? 'expression' : sh.k === 'boxes' ? 'boxes: ' + sh.boxes.map((b) => b.k).join(' ') : 'one line';
  count[kind] = (count[kind] || 0) + 1;
  if (SHOW && !shown[p.a] && Object.keys(shown).length < 400) { shown[p.a] = 1; console.log(kind.padEnd(26), JSON.stringify(p.a)); }
  if (sh.k !== 'boxes') return;
  const raw = [].concat(...sh.boxes.map((b) => (b.k === 'num' ? [b.neg ? b.r[0].replace(/^-/, '') : b.r[0]] : b.r)));
  const typed = line(sh, raw).text;
  if (!EL.checkPart(Object.assign({}, p, { q: qtext }), typed)) fails.push(`${id}: ${JSON.stringify(p.a)} → ${typed}  (n ${JSON.stringify(p.n)}, sf ${p.sf}, dp ${p.dp})`);
}
const ig = (id) => EL.byId[id] && EL.boxed(EL.byId[id].b);
for (const id of Object.keys(EL.gens)) if (ig(id)) for (let s = 1; s <= N * 4; s++) {
  const q = EL.gens[id](EL.rng(s * 104729 + 17));
  if (q) test(id + ':gen.' + s, { n: q.nums, e: q.expr, vars: q.vars, tol: q.tol, sf: q.sf, dp: q.dp, ord: q.ordered, pm: q.pm, a: q.a }, q.q);
}
for (const id of Object.keys(EL.byId)) if (ig(id)) for (const t of EL.xq.T[id] || []) for (let s = 1; s <= N; s++) {
  const qid = `${id}:x${t.k}.${s * 7919}`, x = EL.bank.q[qid]; if (!x) continue;
  (x.p || [x]).forEach((p, j) => test(qid + '#' + j, p, [x.p && x.p.length > 1 ? '' : x.q, p.q].filter(Boolean).join(' ')));
}
for (const [qid, x] of Object.entries(EL.bank.q)) if (!/:x/.test(qid) && ig(x.t)) (x.p || [x]).forEach((p, j) => test(qid + '#' + j, p, [x.p && x.p.length > 1 ? '' : x.q, p.q].filter(Boolean).join(' ')));
Object.entries(count).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log(String(n).padStart(6), k));
if (fails.length) { console.log(`\n${fails.length} box answers refused`); fails.slice(0, 20).forEach((f) => console.log('  ' + f)); }
console.log(fails.length ? '' : '\nall good');
process.exit(fails.length ? 1 : 0);
