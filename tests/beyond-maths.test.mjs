// Fresh Beyond: the drawing kits behind Linear Algebra, Probability, The Proof Toolkit and Olympiad Problem Solving are exact.
// node --test tests/beyond-maths.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const B = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'beyond');
const read = f => readFileSync(path.join(B, f), 'utf8');
const box = vm.createContext({ console, Math }); box.globalThis = box;
for (const f of ['js/la-kit.js', 'js/ps-kit.js', 'js/geo-kit.js', 'js/pr-kit.js']) vm.runInContext(read(f), box, { filename: f });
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
  const ok = new Set([...Object.keys(LA.ITEMS), 'text', 'tex']), bad = [];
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

// What a caption or a voice says about a picture made by chance must be what the picture shows.
test('Probability: the pictures made by chance show what is said about them', () => {
  const films = JSON.parse(read('films/prob-b.json')).films, items = f => f.scenes.flatMap(s => (s.items || [s]).filter(q => q.t === 'nets' || q.t === 'paths')), of = id => items(films.find(f => f.lecture === id));
  const nets = of('pr-4-2').find(q => q.t === 'nets'); assert.equal(plain(LA.pr.intervals(nets)).filter(e => Math.abs(e) > 1.96).length, 1, 'one interval in twenty misses');
  const far = of('pr-4-3').find(q => q.env); for (const w of plain(LA.pr.sample(far))) assert.ok(Math.abs(w.at(-1)) <= 2 * Math.sqrt(far.n), 'the walks end inside the dashed curve');
});

test('a lecture with a lab says so in its tree, so its Lab tag shows and no other lab is guessed from its title', () => {
  for (const part of ['linalg-a', 'linalg-b', 'proof-a', 'proof-b', 'ps-a', 'ps-b', 'prob-a', 'prob-b']) {
    const t = JSON.parse(read(`data/tree-${part}.json`)), text = t.files.map(read).join('\n');
    for (const l of t.topics.flatMap(q => q.lectures)) { const body = text.split(`== ${l.id}\n`)[1].split('\n== ')[0], m = body.match(/^!lab (\w+)/m); if (m) assert.ok([].concat(l.lab || []).includes(m[1]), `${l.id} has the lab ${m[1]}`); }
  }
});
