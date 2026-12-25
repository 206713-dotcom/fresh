// A way to every goal of every machine of Fresh Beyond's Play (beyond/js/play), for tests/beyond-play.test.mjs.
// r is a student: set(slider or choice, value), act(button), drag(handle, x, y), drop(handle), tap(x, y), run(seconds). S is the machine's state.
const S1 = {
  cannon: [r => { r.S.v = 24.7; r.S.a = 45; r.act('fire').run(20); }, r => { r.S.v = 26.5; r.S.a = 60; r.act('fire').run(20); }, r => { r.set('g', 1.62); r.S.v = 10; r.S.a = 45; r.act('fire').run(40); }],
  drive: [r => { r.S.v = r.S.v.map((_, i) => i < 100 ? 5 : 0); r.act('go').run(20); }, r => { r.S.v = r.S.v.map((_, i) => i < 50 ? 4 : i === 50 ? 0 : -4); r.act('go').run(20); }, r => { r.S.v = r.S.v.map(() => 11); r.act('go').run(20); }],
  crash: [r => r.act('go').run(20), r => { r.set('u', 5); r.set('U', -5); r.set('e', 0); r.act('go').run(20); }, r => { r.set('m', 10); r.set('M', 1); r.set('u', 6); r.act('go').run(20); }],
  slope: [r => slip(r, 20), r => { slip(r, 20); r.set('m', 15); r.drag('a', 700, 390); slip(r, 20); }, r => { r.set('f', .8); slip(r, 41); }],
  coaster: [r => r.act('go').run(40), r => { r.S.y = [30, 6, 16, 4, 12, 2]; r.act('go').run(40); }, r => { r.S.y[2] = 29; r.act('go').run(40); }],
  loop: [r => { r.S.H = 2.7; r.act('go').run(40); }, r => { r.S.H = 2.2; r.act('go').run(40); }, r => { r.S.H = 2.52; r.act('go').run(40); }],
  orbit: [r => { r.S.vx = 1.1; r.act('go').run(40); }, r => { r.S.vx = 1; r.act('go').run(40); }, r => { r.S.vx = 1.6; r.act('go').run(40); }],
  race: [r => { r.set('bet', 's'); r.act('go').run(20); }, r => { r.set('M', 9); r.act('go').run(20); }, r => { r.set('R', 11); r.act('go').run(20); }],
  skater: [r => { r.drag('r', r.w / 2 + 20, 100).run(1); }, r => { r.set('m', 5); r.drag('r', r.w / 2 + 20, 100).run(1); }, r => { r.drag('r', r.w / 2 + 20, 100).run(1); r.drag('r', r.w / 2 + 170, 100).run(1); }],
  seesaw: [r => bal(r, [-2, 3]), r => { r.set('n', 2); bal(r, [-3, .5, 3.25]); }, r => { r.set('n', 3); r.S.X = 6; bal(r, [-2, 3]); }],
  stretch: [r => { r.S.m = 'steel'; pull(r, .1); r.drop('e'); }, r => { pull(r, .5); r.drop('e'); }, r => { r.set('m', 'glass'); pull(r, .5); r.set('m', 'steel'); pull(r, 1); }],
  gas: [r => { r.drag('L', 20 + .35 * r.w * .7, 100).run(1); }, r => { r.set('T', 600); r.drag('L', 20 + 1 * r.w * .7, 100).run(1); }, r => { r.set('T', 900); r.drag('L', 20 + .3 * r.w * .7, 100).run(1); }],
  engine: [r => { r.S.q = [[.5, 4.5], [4.5, 4.5], [4.5, .5], [.5, .5]]; r.D.calc(r.S); r.look(); }, r => r.set('dir', -1), r => { r.S.q = [[1, 4], [3, 4], [3, 4], [1, 4]]; r.D.calc(r.S); r.look(); }],
  boat: [r => { r.set('r', 500); r.S.run = 1; r.run(30); }, r => { r.set('r', 2700); r.set('hol', 80); r.run(30); }, r => { r.set('r', 1000); r.run(30); }],
  carousel: [r => { r.set('n', 0); r.act('go').run(9); }, r => aim(r, 1.5), r => { r.set('see', 'in'); aim(r, 1.5); }],
  rocket: [r => { r.set('ve', 4.4); r.set('n', 3); r.act('go').run(20); }, r => { r.set('n', 4); r.set('F', 90); r.act('go').run(20); }, r => { r.set('ve', 4.4); r.set('n', 3); r.set('F', 85); r.act('go').run(20); }],
  house: [r => { r.set('d', 6); heat(r); }, r => { r.set('d', 12); r.set('win', 2.8); heat(r); }, r => { r.set('d', 30); r.set('win', .8); heat(r); }],
};
const S2 = {
  hockey: [r => puck(r, 1), r => puck(r, 2), r => puck(r, 3)],
  flash: [r => { r.drag('d', r.w * .38 + 9, 100); r.set('V', 12).run(9); r.act('f').run(1); }, r => { r.set('k', 80); r.drag('d', r.w * .38 + 9, 100); r.set('V', 12).run(9); r.act('f').run(1); }, r => { r.drag('d', r.w * .38 + 18, 100).run(5); r.set('sw', 'off'); r.drag('d', r.w * .38 + 80, 100).run(1); }],
  lamps: [r => { sw(r, 0); sw(r, 2); }, r => sw(r, 0), r => sw(r, 2)],
  match: [r => r.set('R', 4), r => { r.set('R', 4); r.set('r', 7); r.set('R', 7); }, r => r.set('R', 20)],
  bend: [r => cup(r, 12), r => cup(r, 14), r => cup(r, 238)],
  dynamo: [r => { r.set('n', 40); wave(r); }, r => { r.set('n', 40); wave(r); }, r => { r.drag('x', r.w / 2, 100).run(3); }],
  radio: [r => tune(r, 702), r => { tune(r, 702); tune(r, 1053); tune(r, 1440); }, r => { r.set('R', 4); tune(r, 1053); }],
  swing: [r => { r.set('b', 0); for (let i = 0; i < 12; i++) { let was = r.S.a; r.act('p'); r.run(1); while (r.S.run && !(was < 0 && r.S.a >= 0)) { was = r.S.a; r.run(1 / 60); } } r.run(2); }, r => { r.set('b', 0); r.set('T', 3.8).run(120); }, r => { r.set('b', 5); r.set('T', 2.6).run(60); }],
  string: [r => r.set('f', 6).run(2), r => r.set('f', 24).run(2), r => { r.set('T', 4); r.set('f', 36).run(2); }],
  siren: [r => r.set('v', .5).run(60), r => r.set('v', 1).run(60), r => r.set('v', 1.5).run(60)],
  lens: [r => { r.drag('u', r.w * .5 - 28 * r.w / 100, 100); }, r => r.drag('u', r.w * .5 - 21 * r.w / 100, 100), r => r.drag('u', r.w * .5 - 8 * r.w / 100, 100)],
  grating: [r => { r.set('d', 2.8); }, r => r.set('N', 24), r => { r.set('src', '?'); r.set('l', r.S.X); }],
  photo: [r => r.set('b', 10).run(5), r => { r.set('l', 400); r.set('b', 1).run(5); }, r => { r.set('l', 400); r.set('U', .9).run(5); }],
  jump: [r => { r.set('E', 12.09); r.act('go').run(2); }, r => { r.set('E', 12.09); r.act('go').run(2); r.act('down').run(2); }, r => { r.set('E', 14); r.act('go').run(2); }],
  reactor: [r => run(r, 4.5), r => run(r, 6, 14), r => { run(r, 6, 3); r.set('rod', 100).run(60); }],
  gravity: [r => { for (let i = 0; i < 5; i++) r.act('m').run(20); }, r => { r.set('n', 20); r.set('L', 2); for (let i = 0; i < 9; i++) r.act('m').run(60); }, r => { r.set('n', 20); for (let i = 0; i < 12; i++) { r.set('L', i % 2 ? 2 : .5); r.act('m').run(60); } }],
};
const S3 = {
  duel: [r => duel(r, 3), r => duel(r, 6), r => { duel(r, 6); r.set('d', .1); r.act('next'); r.act('next'); }],
  gears: [r => { r.set('c', 8); }, r => { r.set('c', 24); }, r => { r.set('a', 8); r.set('c', 32); }],
  ladder: [r => r.set('x', 3.54), r => r.set('x', 3), r => r.set('x', 4.99)],
  box: [r => cut(r, 3.92), r => cut(r, 6), r => cut(r, 9.5)],
  newton: [r => { r.S.X = [1.5]; for (let i = 0; i < 4; i++) r.act('s'); }, r => { r.set('f', 1); r.S.X = [0]; for (let i = 0; i < 14; i++) r.act('s'); }, r => { r.set('f', 2); for (const x of [2.5, .1, -2.5]) { r.S.X = [x]; for (let i = 0; i < 9 && r.S.res !== 'yes'; i++) r.act('s'); r.S.res = ''; } }],
  smooth: [r => r.act('go').run(9), r => { r.set('c', 1); r.act('go').run(9); }, r => { r.set('c', 1); r.set('m', 2); r.act('go').run(9); }],
  potter: [r => { for (let a = .3; a < 3.4 && !r.done[0]; a += .005) { r.S.r = r.S.r.map(() => a); r.S.touch = 1; r.look(); } }, r => { r.S.r = [3.4, 3.4, 3.4, 3.4, 3.4]; r.look(); }, r => { r.set('n', 5); r.S.r = [2, 2, 2, 2, 2]; r.S.touch = 1; r.look(); }],
  steps: [r => { r.set('n', 1); r.act('go').run(9); }, r => { r.set('n', 16); r.act('go').run(9); }, r => { r.set('n', 60); r.act('go').run(9); }],
  slide: [r => { r.S.y = [.6, .85, 1, 1.05]; r.act('go').run(9); }, r => { const c = r.D.cyc().P, at = x => { const i = c.findIndex(p => p[0] >= x); return c[i][1]; }; r.S.y = [.2, .4, .6, .8].map(at); r.act('go').run(9); }, r => { r.S.y = [.6, .9, 1.1, 1.1]; r.act('go').run(9); }],
  overhang: [r => { r.set('n', 1); stack(r, [.45]); }, r => stack(r, [.12, .28, .51, .97]), r => { r.set('n', 6); stack(r, [.08, .17, .29, .45, .69, 1.17]); }],
  petals: [r => r.set('k', 3).run(9), r => r.set('k', 4).run(9), r => { r.set('k', 1); r.set('a', .5).run(9); }],
  fog: [r => climb(r, [-1.5, -1]), r => climb(r, [1, -.1]), r => { let b = null, m = 9; for (let x = -1; x < 1; x += .02) for (let y = -1; y < 1.4; y += .02) { const g = Math.hypot(...r.D.slope(x, y)); if (g < m) { m = g; b = [x, y]; } } r.S.p = [[b[0] + .1, b[1]]]; r.D.go(r.S, ...b); r.look(); }],
  fence: [r => round(r), r => round(r), r => round(r)],
  wind: [r => loop(r, 1), r => loop(r, -1), r => { r.set('f', 1); loop(r, 1); }],
  paddle: [r => { wheel(r, -1.2, 1.5); wheel(r, -1.2, -1.5); }, r => wheel(r, 0, 0), r => { r.set('f', 2); wheel(r, 1.4, .5); }],
};
const duel = (r, n) => { for (let i = 0; i < n; i++) { for (let d = 1; d > 0 && !r.S.good; d -= .01) r.set('d', Math.round(d * 100) / 100); r.act('next'); } };
const cut = (r, c) => { const G = r.D.G(r.w, r.h); r.drag('c', G.x + c * G.u, G.y + c * G.u); };
const stack = (r, X) => { const G = r.D.G(r.w, r.h, r.S.n); for (let i = X.length - 1; i >= 0; i--) { const d = X[i] - (X[i - 1] || 0), x0 = G.e + (r.S.x[i] - .5) * G.u; r.drag(i, x0, 100); r.drag(i, x0 + d * G.u, 100); r.drop(i); } };
const climb = (r, p) => { r.S.p = [p]; for (let i = 0; i < 60; i++) r.act('a'); };
const round = r => { const B = r.D.B(r.w, r.h); for (let a = 0; a < 6.3; a += .01) r.drag('a', B.X(.1 + 1.45 * Math.cos(a)), B.Y(.1 + 1.45 * Math.sin(a))); };
const loop = (r, s) => { const B = r.D.B(r.w, r.h); for (let i = 0; i <= 70; i++) { const a = s * i / 70 * 2 * Math.PI; r.tap(B.X(1.2 * Math.cos(a)), B.Y(1.2 * Math.sin(a)), i ? 0 : 1); } };
const wheel = (r, x, y) => { const B = r.D.B(r.w, r.h); r.drag('p', B.X(x), B.Y(y)).run(1); };
const puck = (r, lev) => { r.set('lev', lev); const ways = { 1: [[.069, .498, 1], [.326, .08, -1], [.249, .302, 1], [.516, .868, 1], [.563, .811, 1]], 2: [[.053, .453, 1], [.405, .734, -1], [.409, .279, 1], [1, .224, 1]], 3: [[.053, .491, 1], [.864, .274, 1], [.394, .364, -1], [.402, .079, 1]] };
  r.S.Q = ways[lev].map(q => q.slice()); r.act('go').run(16); };
const sw = (r, i) => r.tap(...r.D.pts(r.w, r.h)[i]);
const cup = (r, m) => { r.set('m', m); const B = 4.553 * Math.sqrt(m * r.S.U) / 70; r.set('B', Math.round(B * 50) / 50); r.act('go').run(20); };
const wave = r => { for (let i = 0; i < 3; i++) { for (let x = .1; x < .9; x += .03) r.drag('x', x * r.w, 100).run(1 / 60); for (let x = .9; x > .1; x -= .03) r.drag('x', x * r.w, 100).run(1 / 60); } };
const tune = (r, f) => { r.set('st', f); r.set('C', Math.round(1e12 / (1.6e-4 * (2 * Math.PI * f * 1000) ** 2))).run(1); };
const run = (r, P, hold = 0) => { r.set('rod', 30); r.act('n'); for (let t = 0; t < 40 + hold && !(r.S.P >= P && !hold); t += .1) { r.set('rod', Math.max(0, Math.min(100, Math.round(100 * (1.32 - (r.S.T - 20) / 9000 - 1 - .1 * (P - r.S.P) / P) / .55)))).run(.1); } };
const slip = (r, a) => { const L = r.w * .72; for (let t = 0; t <= a; t += .5) { const x = r.w * .12 + L * Math.cos(t * Math.PI / 180), y = r.h - 50 - L * Math.sin(t * Math.PI / 180); r.drag('a', x, y).run(.2); } r.run(10); };
const bal = (r, X) => { X.forEach((x, i) => r.drag(i, r.w / 2 + x * r.w * .088, 100)); r.run(60); };
const pull = (r, e) => r.drag('e', r.w * .2, r.h * .36 + e * r.h * .3 + 40);
const aim = (r, n) => { r.set('n', n); for (let a = -1.35; a <= 1.35 && !r.done[1]; a += .02) { r.S.a = a; r.act('go').run(6); if (r.S.res === 'yes') break; } };
const heat = r => { for (let P = 0; P <= 12; P += .25) { r.set('P', P).run(60); if (r.S.T >= 19) break; } };
const S4 = {
  fruit: [r => teach(r, [[.7, .3, 0], [.3, .7, 1]]), r => teach(r, [[.62, .38, 0], [.38, .62, 1]]), r => teach(r, [[.3, .7, 0], [.7, .3, 1]])],
  neuron: [r => { const f = x => .75 - .5 * x; ends(r, [[.1, f(.1)], [.9, f(.9)]]); }, r => { r.set('d', 1); r.act('go').run(10); if (!r.done[1]) r.act('go').run(10); }, r => { r.set('d', 2); r.act('go').run(12); }],
  downhill: [r => { r.S.x = -3; r.act('go').run(20); }, r => { r.act('go').run(20); }, r => { r.set('r', 1.2); r.act('go').run(20); }],
  wiggle: [r => r.set('d', 11), r => { for (const d of [3, 4, 5, 6]) r.set('d', d); }, r => { r.set('n', 60); r.set('d', 11); }],
  brain: [r => net(r, 0), r => net(r, 1), r => net(r, 2)],
  filter: [r => bars(r, [[5, -1]]), r => bars(r, [[-1, 5]]), r => bars(r, [[4, -1], [-1, 8]])],
  mouse: [r => r.act('go').run(20), r => r.act('go').run(20), r => { r.act('go').run(20); const g = r.D.G(r.w, r.h); r.tap(g.x + 3.5 * g.q, g.y + .5 * g.q); for (let i = 0; i < 4; i++) r.act('go').run(20); }],
  nextword: [r => { r.act('ten'); r.act('ten'); }, r => { r.set('t', 0); for (let i = 0; i < 5; i++) r.act('ten'); }, r => { r.set('b', 2); for (let i = 0; i < 5; i++) r.act('ten'); }],
  wordmap: [r => words(r, [[.12, .2], [.12, .46], [.4, .24]]), r => words(r, [[.62, .72], [.86, .8], [.6, .9]]), r => words(r, [[.12, .2], [.6, .9], [.84, .98]])],
  attention: [r => look(r, 0, 1), r => look(r, 1, 6), r => look(r, 2, 1)],
  unfair: [r => r.set('p', 50), r => r.set('p', 100), r => r.set('tell', true)],
};
const teach = (r, A) => { const B = r.D.B(r.w, r.h); for (const [x, y, c] of A) { r.set('c', c); r.tap(B[0] + x * B[2], B[1] + (1 - y) * B[3]); } };
const ends = (r, A) => A.forEach((p, i) => r.drag(i, 20 + p[0] * (r.w - 40), r.h - 20 - p[1] * (r.h - 40)));
const net = (r, d) => { r.set('d', d); for (const h of [8, 7, 6, 5]) { r.set('h', h); r.act('go').run(17); if (r.done[d]) return; } };
const bars = (r, A) => { const g = r.D.G(r.w, r.h), q = g.r / 14; for (const [x, y] of A) for (let i = 0; i < 14; i++) r.tap(g.x + ((x < 0 ? i : x) + .5) * q, g.y + ((y < 0 ? i : y) + .5) * q, i ? 0 : 1); };
const words = (r, A) => A.forEach(p => r.tap(...r.D.X(p, r.w, r.h)));
const look = (r, s, i) => { r.set('s', s); const o = r.D.lay(r.S, r.w)[i]; for (let j = 0; j < 3; j++) r.tap(o[0] + 10, r.D.top(r.h) + o[1] * 62); };
const S5 = {
  search: [r => { while (!r.S.won) r.act('mid'); }, r => { r.set('n', 1000); while (!r.S.won) r.act('mid'); }, r => { r.set('n', 1000000); while (!r.S.won) r.act('mid'); }],
  sorting: [r => { for (const m of ['bubble', 'insert', 'merge', 'quick']) { r.set('m', m); r.act('go').run(20); } }, r => { r.set('n', 100); r.set('m', 'merge'); r.act('go').run(20); }, r => { r.set('n', 60); r.set('s', 1); r.set('m', 'insert'); r.act('go').run(20); }],
  grow: [r => r.set('L', 2), r => r.set('L', 6.5), r => r.set('L', 8)],
  route: [r => r.act('go').run(20), r => { r.act('wipe'); for (const s of [22, 37, 97, 112]) sq(r, s); r.set('m', 1); r.act('go').run(20); }, r => { r.act('wipe'); for (const c of [3, 5, 7, 9, 11, 13]) for (let j = 0; j < 9; j++) if (j !== (c % 4 === 3 ? 0 : 8) && !(c === 13 && j === 4)) sq(r, j * 15 + c); r.act('go').run(20); }],
  backpack: [r => pack(r, 200), r => pack(r, 207), r => pack(r, 220)],
  salesman: [r => tour(r), r => tour(r), r => tour(r)],
  bits: [r => byte(r, 42), r => byte(r, 70), r => byte(r, 255)],
  squash: [r => join(r), r => join(r), r => { r.set('t', 1); join(r); }],
  parity: [r => spot(r, 1), r => spot(r, 3), r => { r.set('m', 1); for (const s of [0, 1, 6, 7]) card(r, s); }],
  caesar: [r => r.set('s', 7), r => { r.set('m', 1); r.set('s', 19); }, r => { r.set('m', 2); r.set('s', 11); }],
  secret: [r => { for (let a = 1; a < 23; a++) r.set('a', a); for (let i = 0; i < 40 && !r.done[0]; i++) { r.again(); for (let a = 1; a < 23; a++) r.set('a', a); } }, r => { for (let g = 0; g < 23; g++) r.set('g', g); }, r => { r.set('p', 2039); r.act('spy').run(20); }],
  padlock: [r => r.set('m', 10), r => { for (let x = 3; x < 60; x += 2) r.set('x', x); }, r => { r.set('i', 27); r.set('j', 28); r.act('spy').run(20); }],
};
const sq = (r, s) => { const g = r.D.G(r.w, r.h); r.tap(g.x + (s % 15 + .5) * g.q, g.y + ((s / 15 | 0) + .5) * g.q); };
const pack = (r, v) => { for (let m = 0; m < 512; m++) { r.S.on = r.S.on.map((_, i) => !(m >> i & 1)); r.look(); const p = r.D.xy(0, r.w, r.h); r.tap(...p); if (r.S.v >= v) return; r.tap(...p); if (r.S.v >= v) return; } };
const tour = r => { const n = r.S.C.length; const go = T => { r.S.T = []; T.forEach(i => r.tap(r.S.C[i][0] * r.w, r.S.C[i][1] * r.h)); }; let T = [...Array(n).keys()], len = t => r.D.len(r.S, t), up = 1; while (up) { up = 0; for (let i = 0; i < n - 1; i++) for (let j = i + 1; j < n; j++) { const q = [...T.slice(0, i), ...T.slice(i, j + 1).reverse(), ...T.slice(j + 1)]; if (len(q) < len(T) - 1e-6) { T = q; up = 1; } } } go(T); for (let s = 0; s < 4000 && !r.done[2]; s++) { let q = T.slice().sort(() => Math.sin(s * 7 + 1) * Math.random() - .3); up = 1; while (up) { up = 0; for (let i = 0; i < n - 1; i++) for (let j = i + 1; j < n; j++) { const z = [...q.slice(0, i), ...q.slice(i, j + 1).reverse(), ...q.slice(j + 1)]; if (len(z) < len(q) - 1e-6) { q = z; up = 1; } } } if (len(q) < r.S.b * 1.0001) go(q); } };
const byte = (r, v) => { for (let i = 0; i < 8; i++) if (r.S.B[i] !== (v >> 7 - i & 1)) r.tap(16 + (i + .5) * (r.w - 32) / 8, 40); };
const join = r => { while (r.S.N.length > 1) { const o = r.S.N.map((t, i) => [t.n, i]).sort((a, b) => a[0] - b[0]), L = r.D.lay(r.S, r.w); r.tap(L[o[0][1]][0] + 3, 30); r.tap(L[o[1][1]][0] + 3, 30); } };
const card = (r, s) => { const g = r.D.G(r.w, r.h); r.tap(g.x + (s % 6 + .5) * g.q, g.y + ((s / 6 | 0) + .5) * g.q); };
const spot = (r, n) => { for (let i = 0; i < n; i++) { r.act('flip'); const o = a => [0, 1, 2, 3, 4, 5].findIndex(q => r.D[a](r.S, q) % 2); card(r, o('row') * 6 + o('col')); } };
const S6 = {
  tinysun: [r => sweep(r, 'D', 0), r => r.set('D', 30), r => sweep(r, 'D', 2)],
  seasons: [r => { r.set('p', 80); goto(r, 'e', Math.PI, 0); }, r => { for (let a = 1.4; a < 1.75; a += .005) goto(r, 'e', a, 1); }, r => r.set('t', 0)],
  moon: [r => goto2(r, 0), r => goto2(r, Math.PI / 2), r => { r.set('n', 0); goto2(r, Math.PI); }],
  starlight: [r => { r.set('T', 5800); r.set('R', 0); }, r => { r.set('T', 3500); r.set('R', 2); }, r => { r.set('T', 12000); r.set('R', -2); }],
  starlife: [r => r.act('go').run(9), r => { r.set('m', 1.1); r.act('go').run(9); }, r => { r.set('m', 1.5); r.act('go').run(9); }],
  parallax: [r => { const c = r.D.C(r.w, r.h); r.drag('e', c[0], c[1] - c[3]); r.drag('e', c[0], c[1] + c[3]); }, r => { r.set('m', 1); r.set('d', 11.4); }, r => r.set('d', 40)],
  transit: [r => r.set('R', 11), r => { r.set('P', 60); r.set('i', 6); }, r => { r.set('m', 1); r.set('R', 11); r.set('P', 12); }],
  water: [r => { r.set('d', 0); r.set('g', 33); }, r => { r.set('L', -2.2); r.set('d', -1.1); r.set('g', 33); }, r => { r.set('d', .18); r.set('g', 80); }],
  crush: [r => sweep(r, 'x', 0), r => sweep(r, 'x', 1), r => { r.set('o', 'sun'); sweep(r, 'x', 2); }],
  expand: [r => { r.set('a', 1.2); const p = r.D.XY(r.S, 3, r.w, r.h); r.tap(...p); r.set('a', .8); }, r => r.set('a', .1), r => sweep(r, 'H', 2)],
  darkhalo: [r => sweep(r, 'M', 0), r => r.set('M', 13), r => { r.set('M', 6.5); r.set('V', 230); }],
  drake: [r => { r.set('l', -5); r.set('i', -5); }, r => { r.set('l', 0); r.set('i', 0); r.set('L', 6); }, r => { r.set('p', 0); r.set('l', -1); r.set('i', 0); r.set('c', 0); }],
};
const sweep = (r, n, g) => { const c = r.D.ctl[n]; for (let i = 0; i <= Math.round((c[2] - c[1]) / c[3]) && !r.done[g]; i++) r.set(n, c[1] + i * c[3]); };
const goto = (r, id, a) => { const c = r.D.C(r.w, r.h); r.drag(id, c[0] + c[2] * Math.cos(a), c[1] - c[3] * Math.sin(a)); };
const goto2 = (r, a) => { const c = r.D.C(r.w, r.h); r.drag('m', c[0] + c[2] * Math.cos(a), c[1] - c[2] * Math.sin(a)); };
const S7 = {
  dilemma: [r => press(r, 'cccccccccc'), r => { r.set('o', 'nice'); press(r, 'dddddddddd'); }, r => press(r, 'cccccccccd')],
  village: [r => r.act('go').run(9), r => { r.set('n', 12); r.act('go').run(9); }, r => { r.set('n', 20); r.set('s', 80); r.act('go').run(9); }],
  nim: [r => stones(r), r => { r.set('m', 1); stones(r); }, r => { r.set('m', 1); r.set('x', 4); stones(r); }],
  penalty: [r => { for (let i = 0; i < 20; i++) { const g = r.D.guess(r.S); r.act(g === 'l' ? 'r' : 'l'); } }, r => r.act('dice'), r => press(r, 'llllllllllll')],
  cake: [r => knife(r, .359), r => knife(r, .60), r => knife(r, .85)],
  ballot: [r => counts(r), r => counts(r), r => { r.set('m', 'one'); for (const c of [2, 3, 4]) { r.tap(16 + (c + .5) * (r.w - 32) / 5, r.h * .8); } }],
  interest: [r => { r.set('r', 8); r.set('y', 30); }, r => { r.set('m', 0); r.set('r', 6.25); r.set('y', 12); }, r => { r.set('m', 1000); r.set('r', 7); r.set('y', 40); }],
  market: [r => r.set('p', 7), r => { for (const e of [1, 2]) { r.set('e', e); for (let p = 1; p <= 14; p += .5) r.set('p', p); } }, r => r.set('p', 1)],
  auction: [r => { r.set('b', 60); r.act('go'); }, r => { r.set('m', 2); r.set('b', 80); r.act('go'); }, r => { r.set('b', 95); r.act('go'); }],
  casino: [r => { for (let i = 0; i < 5; i++) r.act('go').run(4); }, r => { r.set('n', 4); r.act('go').run(4); }, r => { r.set('m', 1); r.set('n', 3); r.act('go').run(4); }],
  fishpond: [r => { r.set('c', 125); r.act('go').run(20); }, r => r.act('go').run(20), r => { r.act('go').run(20, q => { if (q.S.F.at(-1) < 250) q.set('c', 0); }); }],
  shortcut: [r => { r.S.run = 1; r.run(3); }, r => r.set('o', 1).run(9), r => { r.set('n', 1500); r.set('o', 1).run(9); }],
};
const press = (r, s) => { for (const c of s) r.act(c); };
const stones = r => { while (!r.S.w) { const b = r.S.k % (r.S.x + 1); r.act(String(b || 1)); } };
const knife = (r, x) => r.drag('x', r.w * .08 + x * r.w * .84, 50);
const counts = r => { for (const m of ['one', 'two', 'out', 'pts', 'duel']) r.set('m', m); };
const S8 = {
  moths: [r => { r.set('bark', 25); for (let i = 0; i < 30; i++) r.act('auto'); }, r => { r.set('bark', 75); for (let i = 0; i < 30; i++) r.act('auto'); }, r => { r.set('m', 0); for (let i = 0; i < 7; i++) r.act('auto'); }],
  codon: [r => base(r, 5, 'T'), r => base(r, 19, 'T'), r => base(r, 18, 'T')],
  epidemic: [r => { r.set('r', 5); for (let i = 0; i < 3; i++) r.act('go').run(60); }, r => { r.set('v', 75); for (let i = 0; i < 4; i++) r.act('go').run(60); }, r => { r.set('r', .8); r.act('go').run(60); }],
  foxes: [r => { for (const g of [.8, 1.2]) for (const c of [1.5, 2]) { r.set('g', g); r.set('c', c); r.act('go').run(20); } }, r => { r.set('c', .5); r.set('f', 5); r.set('r', 50); r.act('go').run(20); }, r => { for (const c of [.6, .8, 1]) for (const f of [40, 60, 80, 100]) for (const x of [400, 600, 800, 1000]) { r.set('c', c); r.set('f', f); r.set('r', x); r.act('go').run(20); } }],
  spike: [r => { for (let i = 8; i < 40; i++) r.set('i', i).act('go').run(8); }, r => r.set('i', 40).act('go').run(8), r => { r.set('l', 1); r.set('i', 40); r.S.run = 1; r.run(15); }],
  reflex: [r => light(r, .4), r => { r.set('m', 'pick'); light(r, .4); }, r => light(r, .25)],
  forget: [r => r.set('n', 3), r => { r.set('n', 3); r.S.D = [3, 11, 24, 4, 5]; r.set('n', 3); r.drag('r0', 0, 0); r.S.D = [3, 11, 24, 4, 5]; }, r => { r.set('n', 1); for (let d = 1; d < 30; d++) r.drag('r0', 46 + d / 30 * (r.w - 68), 9); }],
  illusion: [r => { for (const m of ['len', 'grey', 'size']) { r.set('m', m); r.act('check'); } }, r => r.act('check'), r => { r.set('x', 101); r.act('check'); }],
  giant: [r => r.set('x', 2), r => { for (let x = 1; x < 1.8; x += .05) r.set('x', x); }, r => { r.set('x', 2.7); r.set('l', 6); }],
  flock: [r => { r.set('a', 10); r.S.run = 1; r.run(24); }, r => { r.set('a', 0); r.S.run = 1; r.run(20); }, r => { r.set('a', 10); r.S.run = 1; r.run(20); r.tap(r.w / 2, r.h / 2); r.S.run = 1; r.run(24); }],
  cells: [r => { r.set('p', 'none'); for (const [x, y] of [[5, 5], [6, 5], [5, 6], [6, 6]]) r.tap((x + .5) * r.w / 40, (y + .5) * r.w / 40); r.act('one'); r.act('one'); }, r => { r.set('p', 'glider'); r.act('go').run(8); }, r => { r.set('p', 'r'); r.act('go').run(40); }],
  cones: [r => light3(r, 'y', [100, 95, 0]), r => { light3(r, 'p', [100, 40, 70]); light3(r, 'w', [100, 100, 100]); }, r => light3(r, 'b', [55, 25, 5])],
};
const base = (r, i, to) => { for (let q = 0; q < 4 && r.S.q[i] !== to; q++) { const [x, y] = r.D.geo(i, r.w, r.h); r.tap(x, y); } };
const light3 = (r, t, m) => { r.set('t', t); 'rgb'.split('').forEach((c, i) => r.set(c, m[i])); };
const light = (r, sec) => { let T = 0; const old = r.D.now; r.D.now = () => T; for (let n = 0; n < 60 && r.S.T.length < 5; n++) { r.act('go'); while (r.S.run && r.S.s === 'wait') { T += 1000 / 60; r.run(1 / 60); } if (r.S.c === 'green') { T += sec * 1000; r.tap(r.w * .3, r.h * .4); } else while (r.S.run) { T += 1000 / 60; r.run(1 / 60); } } r.D.now = old; };
const ring = (r, i) => { const [x, y, q] = r.D.geo(i, r.w, r.h); r.drag(i, x + r.S.D[i] * 8 * q, y); };
const place = r => { const q = r.w / 600; r.tap(r.S.E[0] * q, r.S.E[1] * r.h / 370); };
const moon = (r, a) => { const [x, y, q] = r.D.L(r.w, r.h); r.drag('m', x + q * Math.cos(a), y - q * Math.sin(a)); };
const atHour = (r, i, t) => { const [x, y, q] = r.D.G(r.w, r.h), a = t / 24 * Math.PI * 2 - Math.PI / 2; r.drag(i, x + q * Math.cos(a), y + q * Math.sin(a)); };
const S9 = {
  quake: [r => ring(r, 0), r => { [0, 1, 2].forEach(i => ring(r, i)); place(r); }, r => { place(r); r.act('new'); place(r); }],
  drift: [r => { r.set('v', 4); r.set('t', 125); }, r => { r.set('v', 3.8); r.set('t', 130); }, r => { r.set('v', 10); r.set('t', 50); }],
  hotspot: [r => r.act('go').run(9), r => { r.set('v', 10); r.act('go').run(9); }, r => { r.act('go').run(3); r.act('turn'); r.run(9); }],
  rain: [r => { r.set('r', 80); r.set('H', 2500); r.act('go').run(6); }, r => { r.set('r', 10); r.set('T', 30); r.set('H', 3000); r.act('go').run(6); }, r => { r.set('r', 80); r.set('H', 4000); r.act('go').run(6); }],
  storm: [r => { r.set('l', 40); r.act('go').run(12); }, r => { r.set('l', -40); r.act('go').run(12); }, r => { r.set('l', 0); r.act('go').run(12); }],
  tide: [r => moon(r, 0), r => moon(r, Math.PI / 2), r => { moon(r, 0); moon(r, Math.PI); }],
  tsunami: [r => { r.set('dd', 5500); r.act('go').run(6); }, r => { r.set('dd', 4000); r.set('D', 3000); r.act('go').run(6); }, r => { r.set('dd', 3500); r.act('go').run(6); }],
  climate: [r => r.set('g', 0), r => { for (let g = 60; g < 90; g++) r.set('g', g); }, r => { r.set('s', 90); for (let g = 80; g <= 100; g++) r.set('g', g); }],
  snowball: [r => { r.set('s', 88); r.run(60); }, r => { r.set('s', 88); r.run(60); r.set('s', 100); r.run(60); }, r => { r.set('s', 88); r.run(60); r.set('s', 148); r.run(90); }],
  tub: [r => r.act('go').run(20), r => { r.set('e', 15); r.act('go').run(20); }, r => { r.set('e', 0); r.act('go').run(20); }],
  dating: [r => { r.set('a', 3.72); r.act('check'); }, r => { r.set('o', 'ash'); r.set('a', 7.82); r.act('check'); }, r => { r.set('o', 'zir'); r.set('a', 9.64); r.act('check'); }],
  oneday: [r => { [0, 1, 2].forEach(i => atHour(r, i, r.D.h(i))); r.act('check'); }, r => { [0, 1, 2, 3, 4].forEach(i => atHour(r, i, r.D.h(i))); r.act('check'); }],
};
const beam = (r, i) => { const D = r.D, b = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 4], [1, 5], [2, 6], [3, 7], [1, 6], [5, 2], [2, 7], [6, 3]][i], A = D.pt(b[0], r.w, r.h), B = D.pt(b[1], r.w, r.h), t = i > 10 ? .3 : .5; r.tap(A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])); };
const gate = (r, want) => want.forEach((g, i) => { for (let n = 0; n < 5 && r.S.g[i] !== g; n++) { const p = r.D.G(r.w, r.h).g[i]; r.tap(...p); } });
const here = r => { r.set('e', Math.round(r.S.t * 10) / 10); r.tap(r.S.p[0] * r.w, r.S.p[1] * r.h); };
const S10 = {
  aerofoil: [r => { for (let v = 20; v < 50; v += .5) r.set('v', v); }, r => r.set('a', 20), r => { r.set('a', 15); for (let v = 20; v < 26; v += .5) r.set('v', v); }],
  bike: [r => { for (let g = 1; g < 4.4; g += .1) r.set('g', g); }, r => { r.set('h', 10); r.set('g', .6); }, r => { r.set('h', 18); r.set('g', 4.4); }],
  truss: [r => { beam(r, 12); beam(r, 13); }, r => { beam(r, 12); beam(r, 13); beam(r, 8); beam(r, 10); r.set('m', 10); }, r => { for (const i of [11, 12, 13, 14]) beam(r, i); r.set('m', 14); }],
  press: [r => { r.set('R', 40); r.act('p'); }, r => { r.set('R', 40); r.set('r', 1); r.set('F', 5); r.act('p'); }, r => { r.set('r', 6); r.set('R', 30); r.set('F', 60); for (let i = 0; i < 3; i++) r.act('ten'); }],
  gates: [r => gate(r, ['or', 'nand', 'and']), r => gate(r, ['and', 'nor', 'or']), r => gate(r, ['and', 'nand', 'or'])],
  sample: [r => { r.set('s', 20); r.set('b', 8); }, r => { r.set('f', 15); r.set('s', 16); }, r => { r.set('f', 20); r.set('s', 44); r.set('b', 8); }],
  quiet: [r => { r.set('a', 100); r.set('l', 5); }, r => { r.set('a', 100); r.set('l', 2.5); }, r => { r.set('n', 'mix'); r.set('a', 100); r.set('l', 0); }],
  gps: [r => r.set('e', Math.round(r.S.t * 10) / 10), r => here(r), r => { here(r); r.act('new'); here(r); }],
  pilot: [r => { r.set('p', 3); r.act('go').run(12); }, r => { r.set('p', 5); r.set('v', 4); r.set('i', .5); r.act('go').run(12); }, r => { for (const p of [4, 6, 8, 10]) for (const v of [4, 5, 6, 7]) for (const i of [.5, 1, 2]) { if (r.done[2]) return; r.set('p', p); r.set('v', v); r.set('i', i); r.act('go').run(12); } }],
  jam: [r => { r.act('b'); r.run(20); }, r => { r.set('a', 3); r.act('b'); r.run(30); }, r => { r.set('n', 16); r.act('b'); r.run(39); }],
  fridge: [r => { r.set('c', 10); r.set('h', 30); }, r => { r.set('c', -30); r.set('h', 70); }, r => { r.set('c', -18); r.set('h', 25); }],
  queue: [r => { r.set('c', 6); r.act('go').run(9); }, r => { r.set('l', 120); r.act('go').run(9); }, r => { r.act('go').run(9); r.set('m', 'own'); r.act('go').run(9); }],
};
const beat = r => { const G = r.D.G(r.w, r.h); for (let i = 0; i < 8; i++) if (r.S.x[i] === r.S.L[i][i]) r.tap(G.x + (i + .5) * G.q, G.y + 9.6 * G.q); };
const roles = (r, want) => { want.forEach((v, i) => { if (r.S.r[i] !== v) r.tap(r.D.X(r.S, i, r.w), r.h * .6); }); r.act('c'); };
const paintMap = r => { const L = r.D.land(r.S.m), c = L.Z.map(() => -1), go = i => i === c.length || [0, 1, 2, 3].some(q => { if ([...L.N[i]].some(j => c[j] === q)) return false; c[i] = q; if (go(i + 1)) return true; c[i] = -1; return false; }); go(0); c.forEach((q, i) => { for (let n = 0; n <= q; n++) r.tap(r.w * .02 + L.Z[i][0] * r.w * .96, r.h * .04 + L.Z[i][1] * r.w * .96); }); };
const walk = (r, P) => P.forEach(i => r.tap(...r.D.P(r.D.WK[r.S.m].V[i], r.w, r.h)));
const pal = (r, ...E) => E.forEach(([a, b]) => { r.tap(...r.D.V(a, r.w, r.h)); r.tap(...r.D.V(b, r.w, r.h)); });
const S11 = {
  hotel: [r => r.act('one').run(3), r => { r.set('m', 'ten'); r.act('ten').run(3); }, r => { r.set('m', 'bus'); r.act('dbl').run(3); }],
  diagonal: [r => beat(r), r => { beat(r); r.act('add'); beat(r); }],
  zeno: [r => { for (let i = 0; i < 6; i++) r.act('s'); }, r => r.set('t', 11.11), r => r.set('v', 11)],
  flake: [r => r.set('n', 6), r => { r.set('m', 'in'); r.set('n', 5); }],
  knights: [r => roles(r, [0, 1]), r => { r.set('p', 2); roles(r, [1, 0]); r.set('p', 3); roles(r, [0, 1, 0]); }, r => { r.set('p', 4); r.act('no'); }],
  hail: [r => r.set('n', 27), r => r.set('n', 27), r => r.set('n', 80)],
  fourcol: [r => paintMap(r), r => { r.set('m', 2); paintMap(r); }],
  euler: [r => walk(r, [0, 1, 2, 3, 0, 2, 4, 3, 1]), r => { r.set('m', 'kon'); r.act('no'); }, r => { r.set('m', 'plus'); walk(r, [2, 0, 2, 1, 2, 3, 0, 1, 3]); }],
  birthday: [r => { r.set('n', 60); r.act('one'); }, r => { r.set('n', 23); r.act('many'); }, r => { r.set('n', 70); r.act('many'); }],
  oddice: [r => r.act('3'), r => { for (let m = 0; m < 4; m++) { r.set('m', m); r.act(String((m + 3) % 4)); } }],
  friends: [r => { r.act('clr'); pal(r, [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7]); }, r => { r.act('clr'); pal(r, [0, 1], [2, 3], [4, 5], [6, 7]); }],
  simpson: [r => { r.set('a', 100); r.set('b', 0); }, r => { r.set('a', 100); r.set('b', 0); }, r => { r.set('a', 0); r.set('b', 100); }],
};
export default { ...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8, ...S9, ...S10, ...S11 };
