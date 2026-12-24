// The mock papers (js/mocks/*.js): marks add up to the real papers, every model answer scores full marks, a copy of the question does not,
// the numbers in the questions agree with the data the figures draw, every figure, lesson and case study exists.
// Run: node subjects/geography/test/mocks.js
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..'), at = f => path.join(dir, f);
const KW = require(at('js/kw.js')), M = require(at('js/mock.js')); globalThis.GeoMock = M;
fs.readdirSync(at('js/mocks')).filter(f => f.endsWith('.js')).forEach(f => require(at('js/mocks/' + f)));
require(at('js/fig.js')); const FIG = globalThis.GeoFig; ['m1', 'm2', 'm4'].forEach(f => require(at(`js/figs/${f}.js`)));
globalThis.window = {}; require(at('data/index.js')); const GEO = globalThis.window.GEO; globalThis.GEO = GEO;
const tree = JSON.parse(fs.readFileSync(at('data/tree.json'), 'utf8')), lessons = new Set(tree.stages.flatMap(s => s.topics.flatMap(t => t.lectures.map(l => l.id))));
let bad = 0, n = 0; const err = (w, m) => { bad++; console.log(w + ': ' + m); }, ok = (w, c, m) => c || err(w, m);

// what each paper must look like: marks of every part, from the 2027 syllabus and specimen papers
const SHAPE = { p1: { mins: 105, marks: 75, qs: [[1, 1, 2, 2, 4, 3, 5, 7], [1, 2, 3, 4, 3, 5, 7], [1, 2, 3, 4, 3, 5, 7], [1, 2, 3, 4, 3, 5, 7]] }, p2: { mins: 105, marks: 75, qs: [[1, 2, 1, 2, 2, 4, 5, 1, 7], [1, 2, 3, 4, 3, 5, 7], [1, 2, 3, 4, 3, 5, 7], [1, 2, 3, 4, 3, 5, 7]] }, p4: { mins: 90, marks: 60, qs: [30, 30] } };
const figs = new Set();
for (const [id, S] of Object.entries(SHAPE)) {
  const P = M.PAPERS[id]; if (!P) { err(id, 'missing'); continue; }
  ok(id, P.mins === S.mins && P.marks === S.marks && P.qs.length === S.qs.length, 'time, marks or number of questions');
  P.qs.forEach((Q, i) => { const k = M.parts(Q).map(x => x.k), sum = k.reduce((a, b) => a + b, 0); if (Array.isArray(S.qs[i])) ok(`${id} Q${Q.n}`, k.join() === S.qs[i].join(), 'parts are worth ' + k.join(' + ')); ok(`${id} Q${Q.n}`, sum === (id === 'p4' ? 30 : 25), 'adds up to ' + sum); });
  const A = P.qs.filter(q => q.sec === 'A').length; ok(id, id === 'p4' ? A === 2 : A === 1, 'Section A');
  if (JSON.stringify(P).includes('—')) err(id, 'has a long dash'); if (JSON.stringify(P).includes('${')) err(id, 'has ${');
  const ids = new Set();
  P.qs.forEach(Q => Q.items.forEach(it => {
    if (it.fig) { figs.add(it.fig); ok(it.fig, FIG.DEFS[it.fig], 'figure not defined'); ok(it.fig, it.fig.startsWith('m' + P.n + '-'), 'figure in the wrong file'); return; }
    if (it.tb) { const rows = it.rows || P.data[it.from]; ok(`${id} ${it.tb}`, rows && rows.every(r => r.length === it.head.length), 'ragged table'); return; }
    if (!it.id) return; n++; const W = `${id} ${it.id}`;
    ok(W, !ids.has(it.id), 'id used twice'); ids.add(it.id); ok(W, lessons.has(it.L), 'no lesson ' + it.L); ok(W, [1, 2, 3].includes(it.ao), 'ao'); ok(W, it.q && it.lab, 'no question or label');
    if (it.pick) { ok(W, it.a.length && it.k === it.a.length && it.why, 'tick boxes'); ok(W, M.mark(it, it.a, null, KW).got === it.k, 'right ticks do not score'); return; }
    if (it.num) { ok(W, it.num.length === it.k && it.work, 'numbers'); ok(W, M.mark(it, it.num.map(f => `${f.v} ${f.u || ''}`), null, KW).got === it.k, 'right numbers do not score'); ok(W, M.mark(it, it.num.map(f => typeof f.v === 'string' ? 'none' : f.v * 1.5 + 1), null, KW).got === 0, 'wrong numbers score'); return; }
    if (it.plot) { ok(W, it.plot.length === it.k && it.work, 'plot'); ok(W, Q.items.some(x => x.fig === it.on), 'figure ' + it.on + ' is not in the question'); return; }
    if (it.lvl) {
      const max = Math.max(...M.LEVELS[it.lvl].flatMap(l => l[1])), all = M.LEVELS[it.lvl].flatMap(l => l[1]).sort((a, b) => a - b); ok(W, max === it.k && all.every((m, i) => m === i), 'levels do not cover 0 to ' + it.k);
      if (it.dse) {
        const d = GEO.dse.find(x => x.ref === it.dse); if (!ok(W, d, 'no example ' + it.dse) && !d) return;
        d.options.forEach(o => { new Function('window', 'GEO', fs.readFileSync(at(`data/cases/${o}.js`), 'utf8'))(globalThis.window, GEO); it.use.forEach(i => ok(W, GEO.cases[o].parts[i] && GEO.cases[o].parts[i].items.length >= 3, `case study ${o} has too little for part ${i}`)); });
        ok(W, it.name, 'no name line');
      } else { ok(W, it.ind.length >= 4 && [it.L1, it.L2, it.L3].every(l => l && l[0] && l[1]), 'content or answers at each level'); const w = [it.L1, it.L2, it.L3].map(l => l[0].split(/\s+/).length); ok(W, w[0] < w[1] && w[1] < w[2], 'answers should grow with the level'); }
      return;
    }
    // points: the model scores full marks by key words, and a copied question does not
    ok(W, it.p.length >= it.k || it.k === 1, 'fewer points than marks'); ok(W, it.p.every(p => p[0] && p[1]), 'a point with no key words'); ok(W, !!it.res === it.p.some(p => p[2] === 'r'), 'reserved mark not explained');
    const hits = t => it.p.map(p => KW.hit(KW.norm(t), p[1])), h = hits(it.a), s = M.tally(it, h);
    if (s < it.k) err(W, `model answer scores ${s} of ${it.k}; misses: ${it.p.filter((p, i) => !h[i]).map(p => p[0]).join(' | ')}`);
    ok(W, M.tally(it, hits(it.q)) < it.k, 'a copy of the question scores full marks');
    ok(W, M.tally(it, it.p.map(() => true)) === it.k, 'every point ticked is not full marks'); if (it.res) ok(W, M.tally(it, it.p.map(p => p[2] !== 'r')) <= it.k - 1, 'full marks without the reserved mark');
    ok(W, M.mark(it, '', null, KW).got === 0, 'a blank answer scores');
  }));
}
Object.keys(FIG.DEFS).forEach(f => ok(f, figs.has(f), 'figure not used in a paper'));

// the answers against the data
const { p1, p2, p4 } = M.PAPERS, D1 = p1.data, D2 = p2.data, D4 = p4.data, part = (P, id) => P.qs.flatMap(M.parts).find(x => x.id === id), eq = (w, a, b) => ok(w, Math.abs(a - b) < 1e-9, `${a} is not ${b}`), sum = a => a.reduce((x, y) => x + y, 0);
const qk = Object.fromEntries(D1.quakes.map(q => [q[0], q]));
ok('1aiii', D1.quakes.every(q => q[0] === 'B' || q[3] < qk.B[3]), 'B is not the strongest'); eq('1aiii', qk.F[2] - qk.B[2], part(p1, '1aiii').num[1].v);
eq('2aii', Math.max(...D1.channel.map(c => c[0])), part(p1, '2aii').num[0].v); eq('2aii', Math.max(...D1.channel.map(c => c[1])), part(p1, '2aii').num[1].v);
const peak = h => h.reduce((a, b) => b[1] > a[1] ? b : a), rain = D1.rain.indexOf(Math.max(...D1.rain)) + 1; eq('hydro', peak(D1.hydro.before)[1], 48); eq('hydro', peak(D1.hydro.after)[1], 75); eq('lag before', peak(D1.hydro.before)[0] - rain, 13); eq('lag after', peak(D1.hydro.after)[0] - rain, 6); ok('hydro', 48 < D1.hydro.bank && 75 > D1.hydro.bank, 'bankfull');
eq('retreat', +(D1.retreat[4][2] - D1.retreat[4][1]).toFixed(1), 1.4); ok('ghg', D1.ghg.every(r => r[0] === 'USA' || r[1] < 6.2) && D1.ghg.every(r => (r[2] > r[1]) === ['China', 'India'].includes(r[0])), 'emissions'); ok('ghg', 15.5 / 3.7 > 4 && 15.5 / 3.7 < 4.4, 'about four times');
ok('ghg', D1.ghg.every(r => r[0] === 'EU27' || r[1] - r[2] < 1.7), 'largest fall');
const sea = Object.fromEntries(D1.sea); eq('sea', sea[2025], 15); eq('sea', sea[2005] - sea[1995], 3); eq('sea', sea[2025] - sea[2015], 7);
eq('map distance', +Math.hypot(D2.map.station[0] - D2.map.church[0], D2.map.station[1] - D2.map.church[1]).toFixed(2), part(p2, '1aiii').num[0].v);
ok('map references', part(p2, '1aii').q.includes('344126') && D2.map.hospital.join() === '34.4,12.6' && part(p2, '1aii').q.includes('360116') && D2.map.industry.join() === '36,11.6', 'hospital or estate');
eq('urban gap', D2.urban.M[0] - D2.urban.N[0], 58); eq('urban gap', D2.urban.M[3] - D2.urban.N[3], 38);
['R', 'S'].forEach(k => { eq('pyramid ' + k, +(sum(D2[k].m) + sum(D2[k].f)).toFixed(1), 100); ok('pyramid ' + k, D2[k].m.length === 16 && D2[k].f.length === 16, 'groups'); });
{ const m = D2.migration, i = y => m.years.indexOf(y), up = m.years.every((y, k) => !k || m.in[k] > m.in[k - 1]);
  const truth = [m.out[0] > m.in[0], up, m.in[i(1995)] < m.out[i(1995)] && m.in[i(2000)] > m.out[i(2000)], m.out[7] === 2 * m.out[0], m.in[7] - m.out[7] === 70, m.out[7] > m.out[0]]; ok('2bi', truth.map((t, k) => t ? k : -1).filter(k => k >= 0).join() === part(p2, '2bi').a.join(), 'true statements are ' + truth); }
D2.jobs.forEach(r => eq('jobs ' + r[0], sum(r.slice(1)), 100)); Object.values(D2.exports).forEach(r => eq('exports', sum(r), 100)); eq('4ai', D2.jobs[1][2], part(p2, '4ai').num[0].v);
ok('tourists', sum(D2.tourists.P) > sum(D2.tourists.Q) && Math.max(...D2.tourists.P) === D2.tourists.P[7] && Math.max(...D2.tourists.Q) === D2.tourists.Q[1], 'peaks');
eq('float', sum(D4.float) / 3, 25); eq('velocity', 10 / 25, D4.river[4][4]); eq('v5', part(p4, '1dii').plot[0].v, D4.river[4][4]); eq('b6', part(p4, '1eii').plot[0].v, D4.river[5][5]);
part(p4, '2ci').plot.forEach((x, i) => eq(x.key, x.v, D4.town[4 + i][2])); eq('bi-polar 4', sum(D4.bipolar.s4), D4.town[3][3]); eq('bi-polar 7', sum(D4.bipolar.s7), D4.town[6][3]); eq('2di', part(p4, '2di').num[0].v, D4.town[3][3]); part(p4, '2dii').plot.forEach((x, i) => eq(x.key, x.v, D4.bipolar.s7[i]));
// a few answers a student might really give
const say = (P, id, t, want) => { const g = M.mark(part(P, id), t, null, KW).got; ok(`${P.id} ${id} "${t}"`, g === want, `scores ${g}, not ${want}`); };
say(p1, '1aii', '12N 149E', 1); say(p1, '1aii', '12°S 149°E', 0); say(p1, '1aii', '12 degrees north, 149 degrees east', 1); say(p1, '2ai', 'river cliff', 0); say(p1, '3aii', 'east to west', 0); say(p1, '4ai', 'China', 0); say(p1, '4ai', 'United States', 1); say(p2, '3ai', 'Z', 1); say(p2, '3ai', 'Country X', 0); say(p2, '1aii', 'industrial estate and hospital', 2);
ok('minus', M.near({ v: -6, tol: 0 }, '−6') && M.near({ v: -6, tol: 0 }, '- 6'.replace(' ', '')) && !M.near({ v: -6, tol: 0 }, '6'), 'minus signs'); ok('0.4', M.near({ v: .4, tol: .001 }, '.4 m/s') && M.near({ v: .4, tol: .001 }, '0.40'), 'decimals');
console.log(`${Object.keys(M.PAPERS).length} papers, ${n} question parts, ${figs.size} figures, ${bad} problems`);
if (bad) process.exitCode = 1;
