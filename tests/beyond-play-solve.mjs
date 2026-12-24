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
  swing: [r => { r.set('b', 0); for (let i = 0; i < 12; i++) { let was = r.S.a; r.act('p'); r.run(1); while (!(was < 0 && r.S.a >= 0)) { was = r.S.a; r.run(1 / 60); } } r.run(2); }, r => { r.set('b', 0); r.set('T', 3.8).run(120); }, r => { r.set('b', 5); r.set('T', 2.6).run(60); }],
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
export default { ...S1, ...S2, ...S3 };
