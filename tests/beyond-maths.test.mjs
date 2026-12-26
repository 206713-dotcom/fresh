// Fresh Beyond: the drawing kits behind Linear Algebra, Probability, Differential Equations and Chaos, Relativity and Quantum Physics, Complex Numbers and Symmetry, The Proof Toolkit and Olympiad Problem Solving are exact.
// node --test tests/beyond-maths.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const B = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'beyond');
const read = f => readFileSync(path.join(B, f), 'utf8').replace(/\r\n/g, '\n');   // Windows checkouts use CRLF
const box = vm.createContext({ console, Math }); box.globalThis = box;
for (const f of ['js/la-kit.js', 'js/ps-kit.js', 'js/geo-kit.js', 'js/pr-kit.js', 'js/de-kit.js', 'js/rq-kit.js', 'js/cx-kit.js']) vm.runInContext(read(f), box, { filename: f });
const LA = box.LA, near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} is not ${b}`);
const plain = x => JSON.parse(JSON.stringify(x));

test('la-kit: products, determinants, eigenvalues, singular values', () => {
  assert.deepEqual(plain(LA.mul([[1, 2], [3, 4]], [[0, 1], [1, 0]])), [[2, 1], [4, 3]]);
  near(LA.det3([[2, 0, 1], [1, 3, 2], [0, 1, 1]]), 3);
  const e = LA.eig2([[2, 1], [1, 2]]).map(x => x.l).sort(); near(e[0], 1); near(e[1], 3);
  assert.equal(LA.eig2([[0, -1], [1, 0]]), null);
  const M = LA.between([[1, 0], [0, 1]], LA.rot(Math.PI / 2), .5); near(M[0][0], Math.SQRT1_2); near(M[1][0], Math.SQRT1_2);   // a turn is shown as a turn
});

test('ps-kit: the tromino tiling covers every square but the missing one, once', () => {
  for (const [k, r, c] of [[1, 0, 1], [2, 3, 0], [3, 1, 2], [4, 9, 9]]) {
    const n = 2 ** k, seen = new Map(); LA.trominoes(k, r, c).forEach(t => t.cells.forEach(q => seen.set(q.join(), (seen.get(q.join()) || 0) + 1)));
    assert.equal(seen.size, n * n - 1); assert.ok(!seen.has(`${r},${c}`)); assert.ok([...seen.values()].every(v => v === 1));
  }
});

test('geo-kit: constructions come out exactly, wherever the points are', () => {
  const { solve, value } = LA.geo, tri = [['A', 'xy', -90, 165], ['B', 'xy', -205, -120], ['C', 'xy', 205, -120]];
  for (const set of [{}, { A: [40, 150] }, { A: [170, 90] }, { A: [-150, 60] }]) {
    const P = solve([...tri, ['O', 'circum', 'A', 'B', 'C'], ['G', 'centroid', 'A', 'B', 'C'], ['H', 'ortho', 'A', 'B', 'C'], ['I', 'incentre', 'A', 'B', 'C'], ['D', 'bis', 'A', 'B', 'C']], set);
    near(value(P, 'GH/OG', 40), 2, 1e-6); near(value(P, 'OA/OB', 40), 1); near(value(P, 'BD/DC', 40), value(P, 'AB/AC', 40)); near(value(P, '<BAI', 40), value(P, '<IAC', 40));
  }
  for (const a of [40, 95, 160]) {
    const P = solve([['O', 'xy', 0, 0], ['c', 'rad', 'O', 180], ['A', 'on', 'c', 215], ['B', 'on', 'c', 325], ['P', 'on', 'c', 95], ['Q', 'xy', -260, 40], ['X', 'again', 'Q', 'P', 'c'], ['T', 'tan', 'Q', 'c', 1]], { P: a });
    near(value(P, '<APB', 40), 55); near(value(P, 'QX*QP', 40), value(P, 'QT*QT', 40), 1e-5);
  }
});

test('every picture in the notes uses a kind that exists', () => {
  const w = {}; vm.runInNewContext(read('js/sketch.js'), { window: w });   // the printed diagrams
  const ok = new Set([...Object.keys(LA.ITEMS), 'text', 'tex', ...Object.keys(w.Sketch.KINDS)]), bad = [];
  for (const c of JSON.parse(read('data/courses.json')).courses) for (const p of c.parts || []) {
    for (const f of JSON.parse(read(`data/tree-${p}.json`)).files) for (const m of read(f.split('?')[0]).matchAll(/^!fig (\{.*\}) \|/gm)) { const o = JSON.parse(m[1]); for (const i of o.items || [o]) if (!ok.has(i.t)) bad.push(`${f}: ${i.t}`); }
  }
  assert.deepEqual(bad, []);
});

test('pr-kit: distributions add up to one, sums of dice are right, and chance repeats itself', () => {
  const P = LA.pr, sum = a => a.reduce((x, y) => x + y, 0);
  near(sum(P.binom(12, .3)), 1); near(P.binom(10, .5)[5], 252 / 1024); near(sum(P.poisson(3, 40)), 1); near(P.poisson(1.4, 3)[0], Math.exp(-1.4));
  const die = Array(6).fill(1 / 6), two = P.sums(die, 2); near(two[5], 6 / 36); near(P.mean(two, 2), 7); near(P.variance(two), 35 / 6);
  for (const [f, a, b] of [[['normal', 1, 2], -20, 22], [['exp', .5], 0, 60], [['unif', 1, 3], 0, 4], [['tri', 0, 2], 0, 2], [['lin'], 0, 1], [['hump'], 0, 1], [['gamma', 3, 2], 0, 40]]) {
    const d = P.dens(f), n = 40000; let s = 0; for (let i = 0; i < n; i++) s += d(a + (b - a) * (i + .5) / n); near(s * (b - a) / n, 1, 2e-4);
  }
  const area = f => { let s = 0; for (let i = 0; i < 400; i++) for (let j = 0; j < 400; j++) s += f((i + .5) / 400, (j + .5) / 400); return s / 160000; };
  near(area(P.RULE.meet(.25)), 7 / 16, 3e-3); near(area(P.RULE.stick()), 1 / 4, 3e-3); near(area(P.RULE.circle()), Math.PI / 4, 3e-3); near(area(P.RULE.prod(.25)), (1 + Math.log(4)) / 4, 3e-3);
  assert.deepEqual(plain(P.sample({ n: 30, m: 2, seed: 7 })), plain(P.sample({ n: 30, m: 2, seed: 7 })));
});

test('de-kit: paths, waves, heat, drums and fractals are worked out exactly enough', () => {
  const D = LA.de, end = (f, s, T, n) => plain(D.path(f, s, T, n)).at(-1);
  const c = end(s => D.F2.lin(s, [[0, 1], [-1, 0]]), [1, 0], 2 * Math.PI, 700); near(c[0], 1, 1e-6); near(c[1], 0, 1e-6);
  const y = plain(D.curve1('line', null, 0, 2, 1)).at(-1)[1]; near(y, 3 * Math.exp(-1), 1e-6);   // y' = x − y, y(0) = 2
  const E = ([a, b, u, v]) => u * u + v * v / 2 + u * v * Math.cos(a - b) - 9.81 * (2 * Math.cos(a) + Math.cos(b)); near(E(end(D.two, [2.2, 2.6, 0, 0], 14, 3360)), E([2.2, 2.6, 0, 0]), 1e-3);   // no friction: the energy stays
  assert.deepEqual(plain(D.roots(v => D.F1.harvest(0, v, .16), -.1, 1.2)).map(v => +v.toFixed(6)), [.2, .8]); assert.equal(D.roots(v => D.F1.harvest(0, v, .26), -.1, 1.2).length, 0);
  const o = plain(D.logi(3.2, .3, 400)).slice(-2).sort(); near(o[0], .513045, 1e-5); near(o[1], .799455, 1e-5);
  for (const w of ['square', 'saw', 'tri']) near(D.partial(w, 4001, 1), D.wave(w, 1), 1e-3);
  near(D.J(0, D.ZERO[0][0]), 0, 1e-5); near(D.J(3, D.ZERO[3][2]), 0, 1e-5); near(D.J(1, 2), .576725, 1e-5);
  near(D.heatAt(plain(D.sine(() => 1, 60)), .5, .1), .474486, 1e-4);
  assert.equal(D.esc(0, 0, -1, 0, 500), 500); assert.ok(D.esc(0, 0, 1, 0, 500) < 10); assert.ok(D.inside(-.7, 0) && D.inside(-1, .2) && !D.inside(.3, 0));
  const K = plain(D.koch(3)), len = K.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - K[i][0], p[1] - K[i][1]), 0); assert.equal(K.length, 65); near(len, (4 / 3) ** 3);
});

test('rq-kit: black holes, wave packets and hydrogen come out of the equations', () => {
  const R = LA.rq;
  const [x, t] = plain(R.boost(.6, 3, 5)); near(x, 0, 1e-12); near(t, 4, 1e-12);
  near(R.bend(1000) * 1000, 4, 3e-2); assert.equal(R.bend(5.19), Infinity); assert.ok(R.bend(5.2) > 2);   // 4M/b far out; caught inside 3√3 M
  let l = 0, m = 9; for (let r = 5; r < 7; r += .001) { const L2 = r * r / (r - 3), E = R.veff(r, Math.sqrt(L2)); if (E < m) { m = E; l = r; } } near(l, 6, 2e-3); near(1 - Math.sqrt(m), .0572, 1e-4);   // the last stable circle, and what falling to it gives away
  for (const [n, k] of [[1, 0], [2, 1], [3, 2], [4, 1]]) { let s = 0; for (let r = .005; r < 90; r += .01) s += R.F.radial(r, [n, k]) * .01; near(s, 1, 1e-4); }
  const w = R.evolve({ x: [-30, 30], x0: -12, s: 3, E: 2, V: 2.5, a: 1, T: 13 }), all = w.P.at(-1).reduce((s, v) => s + v * w.dx, 0); near(all, 1, 1e-6); near(w.right(w.P.length - 1), R.passes(2, 2.5, 1), .03);
  near(R.passes(2, 2.5, 1), .317, 2e-3);
});

test('cx-kit: integrals, groups, rings, wallpaper and moving roots are exact', () => {
  const X = LA.cx, F = X.F, end = (f, z) => plain(X.integral(f, z, 2000)).at(-1), round = z => Array.from({ length: 2001 }, (_, i) => z(i / 2000));
  let v = end(F.inv, X.circle([0, 0], 1)); near(v[0], 0, 1e-5); near(v[1], 2 * Math.PI, 1e-5);
  v = end(F.inv, X.circle([1.1, .4], .7)); near(Math.hypot(...v), 0, 1e-9);
  v = end(z => F.rat(z, { p: [[0, 1], [0, -1]] }), X.half(4)); near(v[0], Math.PI, 1e-5); near(v[1], 0, 1e-5);   // the line and the big arc round i
  near(X.winding(round(s => F.rat(X.circle([0, 0], 1.2)(s), { z: [[.4, .3], [-.5, -.2]] }))), 2, 1e-9); near(X.winding(round(s => F.inv(X.circle([0, 0], 1)(s)))), -1, 1e-9);
  for (const g of ['D3', 'D4', 'D6', 'Z6', 'U7', 'V4']) { const G = X.group(g), n = G.names.length, all = [...Array(n).keys()]; for (const a of all) { assert.equal(G.op(0, a), a); assert.equal(new Set(all.map(b => G.op(a, b))).size, n); for (const b of all) for (const c of all) assert.equal(G.op(G.op(a, b), c), G.op(a, G.op(b, c))); } }
  assert.deepEqual(plain(X.cosets(X.group('Z6'), [0, 3])), [0, 1, 2, 0, 1, 2]);
  for (const [n, c, flip, k] of [[4, 2, 0, 6], [6, 2, 0, 14], [6, 2, 1, 13], [5, 3, 1, 39], [6, 3, 0, 130]]) { assert.equal(X.count(n, c, flip), k); const R = plain(X.rings(n, c, flip)); assert.equal(R.length, k); assert.equal(R.reduce((s, r) => s + r.size, 0), c ** n); }
  assert.equal(X.sign([3, 0, 4, 1, 2]), 5);
  // the moves of each of the 17 patterns, one after the other, give a move of the pattern again
  const W = plain(X.WALL), m1 = x => +(((x % 1) + 1 + 1e-9) % 1).toFixed(6), key = o => [o[0], o[1], o[2], o[3], m1(o[4]), m1(o[5])].map(x => x + 0).join(); assert.equal(Object.keys(W).length, 17);
  for (const [g, [, ops]] of Object.entries(W)) { const S = new Set(ops.map(key)); assert.equal(S.size, ops.length, g); for (const a of ops) for (const b of ops) assert.ok(S.has(key([a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3], a[0] * b[4] + a[1] * b[5] + a[4], a[2] * b[4] + a[3] * b[5] + a[5]])), g); }
  const moved = (f, l) => plain(X.track(f, l).perm).filter((p, i) => p !== i).length; assert.equal(moved('sq', [1]), 2); assert.equal(moved('quint', [1]), 2); assert.equal(moved('quint', [1, -1]), 0); assert.equal(moved('quint', [1, 2, -1, -2]), 3);
});

// What a caption or a voice says about a picture made by chance must be what the picture shows.
test('Probability: the pictures made by chance show what is said about them', () => {
  const films = JSON.parse(read('films/prob-b.json')).films, items = f => f.scenes.flatMap(s => (s.items || [s]).filter(q => q.t === 'nets' || q.t === 'paths')), of = id => items(films.find(f => f.lecture === id));
  const nets = of('pr-4-2').find(q => q.t === 'nets'); assert.equal(plain(LA.pr.intervals(nets)).filter(e => Math.abs(e) > 1.96).length, 1, 'one interval in twenty misses');
  const far = of('pr-4-3').find(q => q.env); for (const w of plain(LA.pr.sample(far))) assert.ok(Math.abs(w.at(-1)) <= 2 * Math.sqrt(far.n), 'the walks end inside the dashed curve');
});

test('a lecture with a lab says so in its tree, so its Lab tag shows and no other lab is guessed from its title', () => {
  for (const part of ['linalg-a', 'linalg-b', 'proof-a', 'proof-b', 'ps-a', 'ps-b', 'prob-a', 'prob-b', 'de-a', 'de-b', 'rq-a', 'rq-b', 'cx-a', 'cx-b']) {
    const t = JSON.parse(read(`data/tree-${part}.json`)), text = t.files.map(read).join('\n');
    for (const l of t.topics.flatMap(q => q.lectures)) { const body = text.split(`== ${l.id}\n`)[1].split('\n== ')[0], m = body.match(/^!lab (\w+)/m); if (m) assert.ok([].concat(l.lab || []).includes(m[1]), `${l.id} has the lab ${m[1]}`); }
  }
});
