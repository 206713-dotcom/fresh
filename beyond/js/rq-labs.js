/* Fresh Beyond: the labs of Relativity and Quantum Physics, drawn with js/rq-kit.js.
   warp      change your speed and watch the events move; tap to add one       darkhole  tilt a disc of gas round a black hole
   orbits    throw a planet round a black hole                                 twoslit   send electrons, look at the slits or not
   tunnel    a wave packet meets a wall                                        atom      every shape of the hydrogen atom up to n = 5
   bell      four angles, thousands of pairs, and one number                   Drawn again only when something changes. */
(function () {
  'use strict';
  const L = window.LA; if (!L || !L.lab || !L.rq || !window.Labs) return;
  const { ITEMS } = L, { frame, slider } = Labs, { board } = L.lab, R = L.rq, min = v => String(v).replace('-', '−'), wide = (B, m) => Math.min(B.w - 56, m || 660);
  const chips = (l, on) => `<div class="lab-fns" role="group" aria-label="Examples">${l.map((p, i) => `<button type="button" class="chip${i === on ? ' is-on' : ''}" data-pre="${i}">${p}</button>`).join('')}</div>`;
  const btns = (...l) => `<div class="lab-fns">${l.map(([a, t]) => `<button type="button" class="btn small" data-do="${a}">${t}</button>`).join('')}</div>`;
  const pick = (el, i) => el.querySelectorAll('[data-pre]').forEach((b, k) => b.classList.toggle('is-on', k === i)), knobs = (id, S) => Object.entries(S).map(([k, s]) => slider(id + k, s[0], s[1], s[2], s[3], s[4])).join('');
  function wire(F, el, S, f) { const V = {}; Object.entries(S).forEach(([k, s]) => { const i = el.querySelector('#' + F.uid + k), o = el.querySelector('#' + F.uid + k + '-v'), g = () => { V[k] = +i.value; o.textContent = min(s[5] ? s[5](V[k]) : V[k]); }; g(); i.addEventListener('input', () => { g(); f(k); }); }); return V; }
  const set = (F, el, k, v) => { const e = el.querySelector('#' + F.uid + k); e.value = v; e.dispatchEvent(new Event('input')); };
  const clicks = (F, on) => F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'), d = e.target.closest('[data-do]'); if (p) { pick(F.ctl, +p.dataset.pre); on('pre', +p.dataset.pre); } if (d) on(d.dataset.do); });

  function warp(el) {
    const S = { v: ['Your speed:', -90, 90, 1, 0, v => (v / 100).toFixed(2) + 'c'] }, NAMES = 'ABCDEFGH', CO = ['gold2', 'rose', 'green', 'violet', 'blue', 'lime', 'gold2', 'rose']; let E = [[-1.5, 2], [1.5, 2]];
    const F = frame(el, 'Change your speed, and time moves', 'Each dot is an event: a place and a moment. A and B happen at the same time. Now move the slider. Tap the picture to add an event of your own.', id => knobs(id, S) + btns(['0', 'Back to two events'])), V = wire(F, el, S, () => upd()), X = [-4, 4], Tm = [-1, 5];
    const geo = () => { const H = B.h - 74, W = Math.min(wide(B, 700), H * 1.6); return [B.w / 2 - W / 2, B.h / 2 + 8 + H / 2, W, H]; };
    const B = board(F.canvas, (g, w, h) => { const [, , W, H] = geo(); ITEMS.st(g, { x: X, ct: Tm, w: W, hh: H, cx: w / 2, cy: h / 2 + 8, boost: 1, frame: V.v / 100, cone: [0, 0], hyper: [2], pts: E.map((e, i) => ({ x: e[0], t: e[1], lab: NAMES[i], col: CO[i], flash: i < 2 ? 1 : 0 })) }, 1, 99); }, .66);
    function upd() { const [a, b] = E.map(e => R.boost(V.v / 100, ...e)), d = a[1] - b[1]; F.read.innerHTML = `For you, A is at time <b>${min(a[1].toFixed(2))}</b> and B at <b>${min(b[1].toFixed(2))}</b>. ${Math.abs(d) < .005 ? 'They happen together.' : d < 0 ? 'A happens first.' : 'B happens first.'} The gold lines, the paths of light, never move.`; B.draw(); }
    F.canvas.addEventListener('click', e => { const r = F.canvas.getBoundingClientRect(), [x0, y1, W, H] = geo(), x = X[0] + (e.clientX - r.left - x0) / W * 8, t = Tm[0] + (y1 - e.clientY + r.top) / H * 6; if (Math.abs(x) > 4 || t < -1 || t > 5) return; const p = R.boost(-V.v / 100, x, t); if (E.length > 7) E.splice(2, 1); E.push(p); upd(); });
    clicks(F, () => { E = E.slice(0, 2); set(F, el, 'v', 0); }); upd(); return () => B.destroy();
  }

  function darkhole(el) {
    const S = { t: ['Height above the disc:', 2, 88, 1, 10, v => v + '°'] }, F = frame(el, 'Look at a black hole', 'A flat disc of hot gas goes round a black hole. Every point of this picture is a light ray, followed backwards round the hole. Move up and down, and watch the far side of the disc.', id => chips(['Nearly from the side', 'Half way up', 'From above'], 0) + knobs(id, S)), V = wire(F, el, S, () => upd());
    const it = {}; const B = board(F.canvas, (g, w, h) => { it.w = Math.min(w, 900); it.hh = h; it.cx = w / 2; it.cy = h / 2; it.R = Math.max(20.5, 20.5 * it.w / h / 1.75); it.tilt = 90 - V.t; it.lab = 0; ITEMS.hole(g, it, 1, 99); }, .57);
    function upd() { F.read.innerHTML = V.t < 25 ? 'The arch above is the <b>far</b> side of the disc. Its light went up and was bent over the hole to you. The left side comes towards you, so it is brighter.' : V.t < 65 ? 'The arch sinks back to where the disc really is. The left side is still brighter.' : 'From above, the bending hardly shows. The dark middle ends where gas can no longer circle, and a thin ring of light sits inside it.'; B.draw(); }
    clicks(F, (a, i) => set(F, el, 't', [8, 40, 86][i])); upd(); return () => B.destroy();
  }

  function orbits(el) {
    const S = { r: ['Start at distance', 60, 300, 5, 200, v => (v / 10).toFixed(1)], l: ['Sideways push L =', 30, 60, 1, 42, v => (v / 10).toFixed(1)] }, P = [['A flower', 200, 42], ['Almost caught', 100, 40], ['Falls in', 100, 37], ['Nearly a circle', 120, 40]]; let it, end = 12;
    const F = frame(el, 'Throw a planet round a black hole', 'The planet starts on the right and is pushed sideways. Distances are measured so that the horizon is at 2. Below: the energy hill it moves on.', id => chips(P.map(p => p[0]), 0) + knobs(id, S) + btns(['go', 'Throw it'])), V = wire(F, el, S, k => { pick(F.ctl, -1); make(false); });
    const B = board(F.canvas, (g, w, h, t) => { const up = h * .68, R0 = Math.max(V.r / 10 * 1.12, 9); it.w = Math.min(w - 20, 760); it.hh = up - 14; it.cx = w / 2; it.cy = up / 2 + 4; it.R = R0; const tt = B.on ? t : 999; ITEMS.geod(g, it, 1, tt); const H = h - up - 50, W = wide(B, 700), l = V.l / 10, X1 = Math.max(26, V.r / 10 * 1.15), e = R.veff(V.r / 10, l), mx = Math.max(1.06, Math.min(1.25, e + .03)); ITEMS.fn(g, { x: [2, X1], y: [.86, mx], w: W, hh: H, cx: w / 2, cy: up + H / 2 + 14, ticks: [3, 6, 10, 20].filter(x => x < X1), f: [{ f: 'veff', p: l, col: 'lime' }], hs: [[e, 'blue']] }, 1, 99); if (B.on && t > end + .5) setTimeout(() => B.stop(), 0); }, .92);
    function make(play) { const r = V.r / 10, l = V.l / 10, Q = R.geodesic(1, l, r, 0, 2600, 5200), fell = Q.at(-1)[0] <= 2.001, far = Math.max(...Q.map(p => p[0])), near = Math.min(...Q.map(p => p[0])); it = { orbit: { L: l, r, vr: 0, T: 2600 }, isco: 1, dur: end, _w: .2 }; F.read.innerHTML = fell ? 'It <b>falls in</b>. The blue energy line is above the top of the hill, or there is no hill at all.' : far - near < .3 ? 'It stays on a <b>circle</b>, at the bottom of the valley.' : `It moves between <b>${near.toFixed(1)}</b> and <b>${far.toFixed(1)}</b>, and the ellipse turns a bit every time. Newton's would not turn.`; if (B.on) B.stop(); play && !L.STILL ? B.play() : B.draw(); }
    clicks(F, (a, i) => { if (a === 'pre') { const [, r, l] = P[i]; set(F, el, 'r', r); set(F, el, 'l', l); pick(F.ctl, i); } make(true); }); make(false); return () => B.destroy();
  }

  function twoslit(el) {
    const S = { n: ['Electrons sent:', 0, 100, 1, 40, v => Math.round(4 * (v / 100) ** 2 * 1000)], d: ['Distance of the slits', 15, 50, 1, 30, v => (v / 10).toFixed(1)] }; let m = 0;
    const F = frame(el, 'One electron at a time', 'Every electron makes one dot. Nobody can say where the next one lands. Send more and more. Then look which slit they take, and send them again.', id => chips(['Two slits', 'Two slits, and you look', 'One slit'], 0) + knobs(id, S)), V = wire(F, el, S, k => { if (k === 'd') all(); upd(); }); let D = [], r;
    const o = () => ({ d: V.d / 10, which: m === 1 ? 1 : 0, one: m === 2 ? 1 : 0 }); function all() { r = R.rnd(11 + m); D = []; const q = o(); while (D.length < 4000) { const u = (r() * 2 - 1) * 2.7; if (r() < R.pattern(u, q)) D.push([u, r()]); } }
    const B = board(F.canvas, (g, w, h) => { const n = Math.round(4 * (V.n / 100) ** 2 * 1000); ITEMS.slits(g, { ...o(), _D: D.slice(0, n), n: n || 1, _w: 0, dur: .01, gap: .05 + V.d / 10 * .02, w: wide(B, 820), hh: h - 70, cx: w / 2, cy: h / 2 - 8, _c: B._c }, 1, 9); }, .56);
    function upd() { const n = Math.round(4 * (V.n / 100) ** 2 * 1000); F.read.innerHTML = m === 1 ? 'You know the slit every time, and the <b>stripes are gone</b>. The two chances simply add.' : m === 2 ? 'One slit gives one broad hill, and no stripes.' : n < 60 ? 'Only a few dots. It looks like pure chance.' : 'The stripes appear, although the electrons came <b>one by one</b>. Every single one keeps to the pattern of <b>both</b> slits.'; B.draw(); }
    clicks(F, (a, i) => { m = i; all(); upd(); }); all(); upd(); return () => B.destroy();
  }

  function tunnel(el) {
    const S = { e: ['Energy of the particle', 5, 40, 1, 20, v => (v / 10).toFixed(1)], v: ['Height of the wall', 0, 50, 1, 25, v => (v / 10).toFixed(1)], a: ['Width of the wall', 2, 30, 1, 10, v => (v / 10).toFixed(1)] }; let it, end = 7, tm;
    const F = frame(el, 'Through the wall', 'The gold hill shows where the particle probably is. A ball with too little energy would always bounce back. Press Go.', id => knobs(id, S) + btns(['go', 'Go'])), V = wire(F, el, S, () => { clearTimeout(tm); tm = setTimeout(() => make(false), 60); });
    const B = board(F.canvas, (g, w, h, t) => { it.w = wide(B, 820); it.hh = h - 84; it.cx = w / 2; it.cy = h / 2 - 8; ITEMS.packet(g, it, 1, B.on ? t : L.STILL ? 99 : it.done ? 99 : 0); if (B.on && t > end + .6) setTimeout(() => { it.done = 1; B.stop(); }, 0); }, .52);
    function make(play) { const E = V.e / 10, W = V.v / 10, a = V.a / 10, v = Math.sqrt(2 * E); it = { E, V: W, a, x0: -12, s: 2.4, T: 28 / v, re: 1, cnt: 1, dur: end, _w: .2, vmax: 6.2, max: .32, sub: Math.ceil(6 + 20 / v), done: 0 }; if (B.on) B.stop(); const p = R.passes(E, W, a); F.read.innerHTML = `A long wave with exactly this energy gets through with chance <b>${p < .001 ? p.toExponential(1).replace('e-', ' × 10<sup>−') + '</sup>' : (100 * p).toFixed(1) + '%'}</b>. ${W > E ? 'The wall is higher than the energy, and still the chance is not 0.' : 'The energy is above the wall, and still some of the wave can turn back.'}`; play && !L.STILL ? B.play() : B.draw(); }
    clicks(F, () => make(true)); make(false); return () => B.destroy();
  }

  function atom(el) {
    const S = { n: ['n =', 1, 5, 1, 4], l: ['l =', 0, 4, 1, 2], m: ['m =', 0, 4, 1, 0] }, F = frame(el, 'Every shape of the hydrogen atom', 'A cut through the middle of the atom, with the nucleus in the centre. Bright: the electron is often there. Gold and blue are the two signs of the wave. The graph: how far out it is.', id => knobs(id, S)), V = wire(F, el, S, () => fix()); let it = {};
    const B = board(F.canvas, (g, w, h) => { const D = Math.min(h - 50, w * .5), R0 = V.n * V.n * 1.7 + 4 * V.n; Object.assign(it, { w: D, cx: w * .28, cy: h / 2 - 8 }); ITEMS.orbital(g, it, 1, 99); const W = w * .36, H = Math.min(h * .5, W * 1.1); ITEMS.fn(g, { x: [0, R0], y: [0, .6 / V.n ** 1.35], w: W, hh: H, cx: w * .77, cy: h / 2, lx: 'distance', ly: 'chance', ticks: [Math.round(R0 / 2), Math.round(R0)], f: [{ f: 'radial', p: [V.n, V.l] }] }, 1, 99); }, .56);
    let busy = 0; function fix() { if (busy) return; busy = 1; if (V.l > V.n - 1) set(F, el, 'l', V.n - 1); if (V.m > V.l) set(F, el, 'm', V.l); busy = 0; upd(); }
    function upd() { it = { n: V.n, l: V.l, m: V.m }; const mean = (3 * V.n * V.n - V.l * (V.l + 1)) / 2; F.read.innerHTML = `Energy <b>${min((-13.606 / V.n ** 2).toFixed(2))} eV</b>. Average distance <b>${mean}</b> Bohr radii. ${V.n - V.l - 1} round and ${V.l} other places where the wave is 0, together always n − 1 = ${V.n - 1}.`; B.draw(); }
    upd(); return () => B.destroy();
  }

  function bell(el) {
    const f = v => v + '°', S = { a: ['Alice, setting 1:', 0, 180, 5, 0, f], c: ['Alice, setting 2:', 0, 180, 5, 90, f], b: ['Bob, setting 1:', 0, 180, 5, 45, f], d: ['Bob, setting 2:', 0, 180, 5, 135, f] }; let N = null, seed = 3;
    const F = frame(el, 'Can the world be ordinary?', 'Pairs of electrons fly to Alice and Bob. Each picks one of two angles. S puts the four results together. If every electron carried its answers with it, S could never be more than 2.', id => knobs(id, S) + btns(['go', 'Measure 4000 pairs'])), V = wire(F, el, S, () => { N = null; upd(); });
    const E = (x, y) => -Math.cos((x - y) * Math.PI / 180), Q = () => [[V.a, V.b, 1], [V.a, V.d, -1], [V.c, V.b, 1], [V.c, V.d, 1]], Sx = L => Math.abs(L.reduce((s, e, i) => s + e * Q()[i][2], 0));
    const B = board(F.canvas, (g, w, h) => { const W = wide(B, 720), q = Q(); ITEMS.fn(g, { x: [0, 180], y: [-1.12, 1.12], w: W, hh: h - 90, cx: w / 2, cy: h / 2 + 6, ticks: [45, 90, 135, 180], yticks: [-1, 1], lx: w > 520 ? 'angle between them' : 'angle', ly: 'same or opposite', f: [{ f: 'lcorr', col: 'blue', dash: 1 }, { f: 'qcorr', col: 'gold' }], pts: q.map(([x, y], i) => ({ x: Math.abs(x - y), y: N ? N[i] : E(x, y), col: ['gold2', 'rose', 'green', 'violet'][i] })) }, 1, 99); }, .56);
    function upd() { const s = Sx(N || Q().map(([x, y]) => E(x, y))); F.read.innerHTML = `${N ? 'Measured' : 'Expected'}: S = <b>${s.toFixed(3)}</b>. ${s > 2 ? 'More than 2. No answers written down in advance can do that.' : 'Not more than 2, so this could still be ordinary. Try other angles.'} The largest possible value is 2.828.`; B.draw(); }
    clicks(F, () => { const r = R.rnd(seed += 7); N = Q().map(([x, y]) => { let s = 0; const p = (1 + E(x, y)) / 2; for (let i = 0; i < 1000; i++) s += r() < p ? 1 : -1; return s / 1000; }); upd(); }); upd(); return () => B.destroy();
  }
  Object.entries({ warp, darkhole, orbits, twoslit, tunnel, atom, bell }).forEach(([n, f]) => Labs.add(n, f));
})();
