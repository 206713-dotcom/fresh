// Fresh Squeeze (squeeze/): the quiz sets, the rules of the games, the QR code and the page. Run: node --test tests/squeeze.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const root = new URL('../', import.meta.url), read = f => readFileSync(new URL(f, root), 'utf8'), need = createRequire(import.meta.url);
const G = need('../squeeze/engine.js'), S = need('../squeeze/subjects.js'), P = need('../squeeze/pips.js'), QR = need('../squeeze/qr.js');
const index = JSON.parse(read('squeeze/data/index.json'));

test('every subject has sets, and every question can be played', () => {
  const ids = new Set();
  for (const s of S) {
    assert.ok(index.subjects[s.id]?.length >= 4, s.name + ' has too few sets'); if (s.url) assert.ok(existsSync(new URL(s.url, root)), s.url);
    for (const [id, t, , n] of index.subjects[s.id]) {
      const key = s.id + '/' + id; assert.ok(!ids.has(key), key + ' twice'); ids.add(key); assert.ok(t.trim(), key);
      const set = JSON.parse(read(`squeeze/data/${key}.json`)); assert.equal(set.q.length, n, key); assert.ok(n >= 6, key);
      for (const [q, a, w] of set.q) { assert.ok(q && a.length >= 3 && a.length <= 4 && a.every(x => x && x.length <= 95), key + ': ' + q); assert.equal(new Set(a).size, a.length, key + ': same answer twice: ' + q); assert.doesNotMatch(q + a.join() + w, /\{\{|⟦|\\frac/, key); }
    }
  }
  assert.ok(index.subjects.other.some(x => x[0] === 'christmas') && index.subjects.other.some(x => x[0] === 'easter') && index.subjects.other.some(x => x[0] === 'movies'));
});

const set = { sub: 'x', id: 'y', t: 'T', q: Array.from({ length: 6 }, (_, i) => ['q' + i, ['r', 'a', 'b', 'c'], 'w']) };
function table(mode, n = 3, more = {}) { let t = 1e6; const h = new G.Host({ mode, set, mins: 5, secs: 20, now: () => t, ...more }); const ps = Array.from({ length: n }, (_, i) => { const p = new G.Player('p' + i, m => h.got(JSON.parse(JSON.stringify(m)))); p.op('join', 'Kid', 'lemon'); return p; }); const sync = () => { const s = h.snap(); ps.forEach(p => p.got(s)); return s; }; sync(); return { h, ps, sync, wait: ms => { t += ms; h.tick(); sync(); } }; }

test('names are never the same, and a lost message changes nothing', () => {
  const { h, ps, sync } = table('cups'); assert.deepEqual(h.list.map(p => p.name), ['Kid', 'Kid 2', 'Kid 3']); h.start(); sync();
  const send = ps[0].send; ps[0].send = () => {}; ps[0].op('ans', 0, 0); ps[0].op('cup', 'add', 50); assert.equal(h.players.get('p0').score, 0);
  ps[0].send = send; ps[0].flush(); ps[0].flush(); assert.equal(h.players.get('p0').score, 50); assert.equal(h.players.get('p0').right, 1); sync(); assert.equal(ps[0].ops.length, 0);
});
test('Mystery Cups: stealing and swapping move juice, never make it', () => {
  const { h, ps, sync } = table('cups'); h.start(); ps[0].op('cup', 'add', 100); ps[1].op('cup', 'add', 80); ps[2].op('cup', 'steal', 25, 'p0'); const sum = () => h.list.reduce((n, p) => n + p.score, 0);
  assert.equal(sum(), 180); assert.equal(h.players.get('p2').score, 25); ps[2].op('cup', 'swap', 0, 'p1'); assert.equal(sum(), 180); assert.equal(h.players.get('p2').score, 80); sync(); assert.equal(ps[1].me.hurt[3], 1);
  for (const c of G.cups(true, 100)) assert.doesNotMatch(c[0], /steal|swap/); ps[0].op('cup', 'add', 99999); assert.ok(h.players.get('p0').score <= 75 + 120);
});
test('Quick Squeeze: everyone gets the same question, right beats quick, and it ends', () => {
  const { h, ps, wait, sync } = table('quick', 2, { count: 2 }); h.start(); wait(1600); const i = h.q.i; ps[0].op('ans', i, 1); ps[1].op('ans', i, 0); ps[1].op('ans', i, 0); wait(100); assert.equal(h.phase, 'show');
  assert.equal(h.players.get('p0').score, 0); assert.ok(h.players.get('p1').score >= 600); assert.equal(h.players.get('p1').total, 1); h.next(); sync(); assert.notEqual(h.q.i, i); wait(30000); assert.equal(h.phase, 'show'); h.next(); assert.equal(h.phase, 'end'); assert.equal(h.hard()[0].i, i); assert.equal(h.hard()[0].share, .5);
});
test('Beat the Blender: the whole team wins together, or time runs out', () => {
  const a = table('boss', 2); a.h.start(); for (let i = 0; i < 80; i++) a.ps[i % 2].op('ans', i % 6, 0); assert.equal(a.h.boss.hp, 0); assert.equal(a.h.phase, 'play'); a.wait(12000); assert.equal(a.h.phase, 'end'); assert.equal(a.h.won, true);
  const b = table('boss', 2); b.h.start(); b.wait(6 * 60000); assert.equal(b.h.phase, 'end'); assert.equal(b.h.won, false);
});
test('three right answers load one shot, the host decides which, and it can be changed once', () => {
  for (const mode of ['boss', 'cups', 'stand']) { const { h, ps, sync } = table(mode, 2); h.start(); sync(); const p = ps[0], me = h.players.get('p0'); p.op('fire', 0); assert.equal(h.show3.filter(e => e.k === 'fire').length, 0); for (let i = 0; i < 3; i++) p.op('ans', i, 0); assert.equal(me.load, 3); if (mode === 'cups') { ps[1].op('cup', 'add', 100); } p.op('fire', 1, 50); p.op('fire', 0, 50); const f = h.show3.filter(e => e.k === 'fire'); assert.equal(f.length, 1); assert.equal(f[0].i, G.deal(mode, h.gid, 'p0', 1, 1)); assert.notEqual(f[0].i, G.deal(mode, h.gid, 'p0', 1, 0)); assert.equal(me.load, 0); }
  for (const l of Object.values(G.SHOTS)) assert.equal(l.reduce((n, s) => n + s[3], 0), 100);
});
test('Juice Stand: coins only go up, and machines get dearer', () => {
  const { h, ps } = table('stand', 1); h.start(); ps[0].op('coin', 50); ps[0].op('coin', 20); assert.equal(h.players.get('p0').score, 50); assert.ok(G.price(0, 1) > G.price(0, 0)); assert.equal(G.rate([2, 1]), 6);
});
test('Treetop: right answers climb, a slip stops at the last branch, and the top one helps the lowest', () => {
  const { h, ps } = table('climb', 2), a = h.players.get('p0'), b = h.players.get('p1'); h.start(); ps[0].op('ans', 0, 0); assert.ok(a.score >= 10 && a.score <= 20); ps[1].op('ans', 0, 1); assert.equal(b.score, 0); a.score = 53; ps[0].op('ans', 1, 1); assert.equal(a.score, 50);
  a.score = h.snap().top - 1; ps[0].op('ans', 2, 0); assert.equal(a.score, h.snap().top); const was = b.score; ps[0].op('ans', 3, 0); assert.ok(b.score > was, 'the lowest is pulled up'); assert.equal(a.score, h.snap().top);
});
test('Fruit Salad: the answers are shared out, the right one is always held by one player', () => {
  for (const n of [1, 2, 3, 4, 5]) for (const len of [3, 4]) { const ids = Array.from({ length: n }, (_, i) => 'p' + i), got = Array.from({ length: 40 }, (_, k) => G.split(ids, len, 'g' + k)); for (const g of got) { const all = (Array.isArray(g) ? g : Object.values(g)).flat(); for (let i = 0; i < len; i++) assert.ok(all.includes(i), `answer ${i} of ${len} with ${n}`); } }
  assert.equal(G.MODES.team.need, 2);
});
test('Last Pip Standing: hearts go, two right in a row bring a Pip back, and nobody is ever out of questions', () => {
  const { h, ps, wait } = table('last', 3, { count: 8 }); h.start(); const p1 = h.players.get('p1'); let k = 0; const round = f => { wait(1600); while (h.phase !== 'ask' && k++ < 60) wait(300); const i = h.q.i; ps.forEach((p, j) => p.op('ans', i, f(j))); wait(100); h.next(); }; assert.equal(h.snap().phase !== 'end', true);
  for (let i = 0; i < 3; i++) round(j => j === 1 ? 1 : 0); assert.equal(p1.hearts, 0); round(() => 0); round(() => 0); assert.ok(p1.hearts >= 1, 'back on the raft');
});
test('typed answers: small slips count, other words do not', () => {
  const q = ['Powerhouse of the cell?', ['Mitochondrion', 'Nucleus', 'Ribosome', 'Vacuole'], 'w']; assert.ok(G.typable(q)); assert.ok(G.typedRight(q, ' mitochondrion ')); assert.ok(!G.typedRight(q, 'nucleus')); assert.ok(!G.typedRight(q, ''));
});
test('every game has five shots, drawn and in 3D', () => {
  const things = read('squeeze/things.js'), film = read('squeeze/film-things.js'); for (const m of Object.keys(G.MODES)) { assert.equal(G.SHOTS[m].length, 5, m); assert.ok(read(`squeeze/scene-${m}.js`).includes(`).${m} =`)); assert.ok(read(`squeeze/film-${m}.js`).includes(`).${m} =`)); for (const t of [things, film]) assert.match(t, new RegExp(`${m}: \\[`)); }
});
test('Sticky Fingers: stolen jars are kept by the next right answer, dropped by a miss, and never made or lost', () => {
  const { h, ps, sync, wait } = table('steal', 3), [a, b, c] = ['p0', 'p1', 'p2'].map(x => h.players.get(x)), sum = () => h.list.reduce((n, p) => n + p.score + (p.sack?.n || 0), 0); h.start(); assert.equal(sum(), 3 * G.JARS);
  ps[0].op('grab', 'p1'); assert.equal(a.sack, null, 'only after a right answer'); ps[0].op('ans', 0, 0); ps[0].op('grab', 'p1'); assert.ok(a.sack.n > 0); assert.equal(sum(), 150); assert.equal(b.score, 50 - a.sack.n); sync(); const s = ps[1].s; assert.equal(s.pl[s.pl.find(p => p[0] === 'p0')[13] - 1][0], 'p1'); assert.equal(ps[1].me.hurt[3], 5);
  ps[2].op('ans', 0, 0); ps[2].op('grab', 'p1'); assert.equal(c.sack, null, 'one thief at a time'); assert.equal(c.score, 60); ps[1].op('ans', 0, 0); assert.equal(a.sack, null); assert.equal(b.score, 50); assert.equal(b.caught, 1); ps[1].op('pick'); ps[1].op('pick'); assert.equal(b.score, 60);
  wait(9000); ps[0].op('ans', 1, 0); ps[0].op('grab', 'p2'); const n = a.sack.n; ps[0].op('ans', 2, 1); assert.equal(c.score, 60); wait(9000); ps[0].op('ans', 1, 0); ps[0].op('grab', 'p2'); ps[0].op('ans', 2, 0); assert.equal(a.score, 50 + n); assert.equal(a.stole, n); assert.equal(sum(), 170);
  wait(9000); ps[0].op('grab', 'p1'); assert.ok(a.sack); ps[0].op('leave'); assert.equal(b.score, 60); ps[1].op('ans', 0, 0); ps[1].op('grab', 'p2'); assert.ok(b.sack); h.finish(); assert.equal(b.sack, null); assert.equal(sum(), 60 + c.score);
});
test('Sticky Fingers: tricks take only from shelves with no guard dog', () => {
  const { h } = table('steal', 7), l = h.list; h.start(); l.forEach((p, i) => { p.score = 100 + i * 50; }); const sum = () => l.reduce((n, p) => n + p.score, 0), was = sum(), x = i => { const o = {}; h.trick(l[0], i, o); return o; }; let o = x(0); assert.deepEqual(o.from, [['p6', 40]]); o = x(2); assert.equal(o.from.length, 5); o = x(3); assert.equal(o.from[0][0], 'p6'); assert.equal(sum(), was);
  h.trick(l[6], 1, {}); assert.ok(h.safe(l[6])); l[6].score = 999; assert.notEqual(x(3).from[0][0], 'p6'); l.forEach(p => { p.guard = h.now() + 1e4; }); assert.equal(x(3).d, 60);
});
test('a game kept in the browser carries on, and someone removed stays out', () => {
  const { h, ps } = table('cups'); h.start(); ps[0].op('cup', 'add', 50); const again = new G.Host(h.o, JSON.parse(JSON.stringify(h.save()))); assert.equal(again.players.get('p0').score, 50); assert.equal(again.phase, 'play'); again.kick('p1'); again.got({ id: 'p1', ops: [[1, 'join', 'Kid', 'lemon']] }); assert.equal(again.players.has('p1'), false);
});
test('a missed question comes back soon, and everything is asked', () => {
  const d = new G.Deck(8, 'a'), first = d.next(); d.mark(first, false); const later = [d.next(), d.next(), d.next(), d.next()]; assert.ok(later.includes(first)); const e = new G.Deck(8, 'b'); assert.equal(new Set(Array.from({ length: 8 }, () => e.next())).size, 8);
});
test('the QR code has its three corners, and names and pips are ready-made', () => {
  const M = QR.matrix('https://gisfresh.me/squeeze/#ABC234'); assert.equal(M.length, 29); for (const [r, c] of [[0, 0], [0, 22], [22, 0]]) assert.equal(M[r].slice(c, c + 7).join(''), '1111111');
  for (let i = 0; i < 50; i++) assert.ok(P.okName(P.name())); assert.ok(!P.okName('Bad Word')); assert.equal(P.IDS.length, 20);
});
test('pausing stops every clock, and it goes on from where it was', () => {
  const { h, wait, sync } = table('steal', 2); h.start(); h.players.get('p0').guard = h.now() + 10000; wait(1000); const left = h.left; h.pause(true); assert.equal(sync().pz, 1); wait(9 * 60000); assert.equal(h.phase, 'play'); assert.equal(h.left, left); assert.equal(sync().left, left); const kept = new G.Host(h.o, JSON.parse(JSON.stringify(h.save()))); assert.equal(kept.left, left); h.pause(false); assert.equal(h.left, left); assert.equal(sync().pz, undefined); assert.ok(h.safe(h.players.get('p0')), 'the guard dog waited too'); wait(9500); assert.ok(!h.safe(h.players.get('p0'))); wait(5 * 60000); assert.equal(h.phase, 'end');
  const q = table('quick', 2); q.h.start(); q.wait(1600); q.h.pause(true); q.wait(60000); assert.equal(q.h.phase, 'q'); q.h.pause(false); q.wait(1000); assert.equal(q.h.phase, 'q'); q.wait(21000); assert.equal(q.h.phase, 'show');
});
test('one screen, no phones: the host says who was right, and nothing moves on by itself', () => {
  const { h, wait } = table('quick', 3, { board: 1, count: 5 }); h.start(); wait(10 * 60000); assert.equal(h.phase, 'q'); assert.equal(h.q.k, 0); for (let i = 0; i < 3; i++) h.award(['p0', 'nobody']); assert.equal(h.show3.filter(e => e.k === 'fire' && e.id === 'p0').length, 1); assert.equal(h.q.k, 3); assert.equal(h.players.get('p0').right, 3); assert.equal(h.players.get('p1').score, 0); h.award(['p1']); h.award([]); assert.equal(h.phase, 'end'); assert.equal(h.hard()[0].wrong, 0);
});
test('the page and the homepage are joined up', () => {
  const page = read('squeeze/index.html'), home = read('index.html'); assert.match(page, /href="\.\.\/"[^>]*aria-label="Back to the Fresh homepage"/); for (const m of page.matchAll(/(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"/g)) assert.ok(existsSync(new URL(m[1], new URL('squeeze/', root))), m[1]);
  assert.match(home, /id="squeeze"/); assert.match(home, /href="squeeze\/#host"/); assert.match(read('privacy.html'), /Fresh Squeeze/);
});
