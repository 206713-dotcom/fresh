// Fresh Squeeze (squeeze/): the quiz sets, the rules of the four games, the QR code and the page. Run: node --test tests/squeeze.test.mjs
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
test('the page and the homepage are joined up', () => {
  const page = read('squeeze/index.html'), home = read('index.html'); assert.match(page, /href="\.\.\/"[^>]*aria-label="Back to the Fresh homepage"/); for (const m of page.matchAll(/(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"/g)) assert.ok(existsSync(new URL(m[1], new URL('squeeze/', root))), m[1]);
  assert.match(home, /id="squeeze"/); assert.match(home, /href="squeeze\/#host"/); assert.match(read('privacy.html'), /Fresh Squeeze/);
});
