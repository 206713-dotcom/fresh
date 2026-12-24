/* Fresh Beyond: the labs of Differential Equations and Chaos, drawn with js/de-kit.js.
   field    tap anywhere in a slope field and the solution through that point appears      plane   four sliders, and the phase plane of a linear system
   logmap   x → rx(1 − x): the cobweb, the years and the bifurcation diagram together       wing    two Lorenz points that start a hair apart; drag to turn
   waves    build a wave from sines, one more at a time                                    rod     draw your own temperature and let it cool
   Everything is drawn again only when something changes; an animation stops by itself. */
(function () {
  'use strict';
  const L = window.LA; if (!L || !L.lab || !L.de || !window.Labs) return;
  const { C, ITEMS, num } = L, { frame, slider } = Labs, { board, drag } = L.lab, D = L.de;
  const chips = (l, on) => `<div class="lab-fns" role="group" aria-label="Examples">${l.map((p, i) => `<button type="button" class="chip${i === on ? ' is-on' : ''}" data-pre="${i}">${p}</button>`).join('')}</div>`;
  const btns = (...l) => `<div class="lab-fns">${l.map(([a, t]) => `<button type="button" class="btn small" data-do="${a}">${t}</button>`).join('')}</div>`;
  const pick = (el, i) => el.querySelectorAll('[data-pre]').forEach((b, k) => b.classList.toggle('is-on', k === i));
  const knobs = (id, S) => Object.entries(S).map(([k, s]) => slider(id + k, s[0], s[1], s[2], s[3], s[4])).join('');
  function wire(F, el, S, f) { const V = {}; Object.entries(S).forEach(([k, s]) => { const i = el.querySelector('#' + F.uid + k), o = el.querySelector('#' + F.uid + k + '-v'), g = () => { V[k] = +i.value; o.textContent = String(s[5] ? s[5](V[k]) : V[k]).replace('-', '−'); }; g(); i.addEventListener('input', () => { g(); f(k); }); }); return V; }
  const set = (F, el, k, v) => { const e = el.querySelector('#' + F.uid + k); e.value = v; e.dispatchEvent(new Event('input')); };
  const clicks = (F, on) => F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'), d = e.target.closest('[data-do]'); if (p) { pick(F.ctl, +p.dataset.pre); on('pre', +p.dataset.pre); } if (d) on(d.dataset.do); });
  const wide = (B, m) => Math.min(B.w - 56, m || 660), min = v => String(v).replace('-', '−');

  function field(el) {
    const FS = [['y′ = x − y', 'line', [-4, 4], [-3, 3], 'Whatever you tap, the curve ends up beside the line y = x − 1.'], ['y′ = y(1 − y)', 'logistic', [0, 8], [-.5, 1.7], 'Start above 0 and you are pulled to 1. Start below 0 and you fall away.'], ['y′ = −x/y', 'circle', [-4, 4], [-3, 3], 'Every solution is part of a circle round the origin.'], ['y′ = sin x − y/2', 'sin', [0, 14], [-3, 3], 'The start is forgotten. In the end, every solution keeps the beat of sin x.'], ['y′ = y²', 'blow', [-4, 4], [-3, 3], 'Start above 0 and the curve runs away to infinity in a finite time.']];
    let s = 0, P = []; const F = frame(el, 'Tap a slope field', 'Each small line shows the slope an equation asks for at that point. Tap anywhere: the curve through your point follows the lines both ways.', () => chips(FS.map(f => f[0]), 0) + btns(['0', 'Clear the curves']));
    const geo = () => { const W = wide(B), H = B.h - 60; return [B.w / 2 - W / 2, B.h / 2 + H / 2, W, H]; };
    const B = board(F.canvas, (g, w, h) => { const [, , W, H] = geo(), q = FS[s]; ITEMS.slopes(g, { f: q[1], x: q[2], y: q[3], w: W, hh: H, cx: w / 2, cy: h / 2, nx: w < 520 ? 14 : 22, sols: P, lx: 'x', ly: 'y' }, 1, 99); }, .6);
    const upd = () => { F.read.innerHTML = P.length ? `Through (${min(P.at(-1).x.toFixed(2))}, ${min(P.at(-1).y.toFixed(2))}) the slope is <b>${min(D.F1[FS[s][1]](P.at(-1).x, P.at(-1).y).toFixed(2))}</b>. ${FS[s][4]}` : 'Tap the field to drop your first solution.'; B.draw(); };
    F.canvas.addEventListener('click', e => { const r = F.canvas.getBoundingClientRect(), [x0, y1, W, H] = geo(), q = FS[s], x = q[2][0] + (e.clientX - r.left - x0) / W * (q[2][1] - q[2][0]), y = q[3][0] + (y1 - e.clientY + r.top) / H * (q[3][1] - q[3][0]); if (x < q[2][0] || x > q[2][1] || y < q[3][0] || y > q[3][1]) return; if (P.length > 7) P.shift(); P.push({ x, y, col: ['gold', 'blue', 'rose', 'green', 'violet', 'lime'][(P.n = (P.n || 0) + 1) % 6] }); upd(); });
    clicks(F, (a, i) => { if (a === 'pre') s = i; P = []; upd(); }); upd(); return () => B.destroy();
  }

  function plane(el) {
    const S = { a: ['a =', -2, 2, .1, 0], b: ['b =', -2, 2, .1, 1], c: ['c =', -2, 2, .1, -1], d: ['d =', -2, 2, .1, 0] }, PRE = [['Round and round', [0, 1, -1, 0]], ['Spiral in', [-.3, 1, -1, -.3]], ['Straight in', [-1.5, .5, .5, -1]], ['Saddle', [1, .5, .5, -1]], ['Spiral out', [.3, 1, -1, .3]]];
    let own = null; const F = frame(el, 'Four numbers decide everything', 'x′ = ax + by and y′ = cx + dy. Move the sliders and watch how the flow changes. Tap the picture to follow one point.', id => chips(PRE.map(p => p[0]), 0) + knobs(id, S)), V = wire(F, el, S, () => { pick(F.ctl, -1); upd(); });
    const R = 3, geo = () => { const H = Math.min(B.h - 44, B.w - 40), W = Math.min(B.w - 40, H * 1.5); return [W, H]; };
    const B = board(F.canvas, (g, w, h) => { const [W, H] = geo(), X = R * W / H; ITEMS.phase(g, { A: [[V.a, V.b], [V.c, V.d]], x: [-X, X], y: [-R, R], w: W, hh: H, cx: w / 2, cy: h / 2, nx: w < 520 ? 13 : 19, T: 14, back: own ? 0 : 1, heads: own ? 0 : 0, starts: own ? [own] : [[2.4, 0, 'gold'], [0, 1.6, 'blue'], [-1.2, -.4, 'rose']], lx: 'x', ly: 'y' }, 1, 99); if (own) { g.globalAlpha = 1; g.fillStyle = C.gold2; g.beginPath(); g.arc(w / 2 + own[0] * H / 2 / R, h / 2 - own[1] * H / 2 / R, 7, 0, 7); g.fill(); } }, .62);
    function upd() { const tr = V.a + V.d, dt = V.a * V.d - V.b * V.c, q = tr * tr - 4 * dt, z = Math.abs(tr) < 1e-9, n = v => num(Math.round(v * 100) / 100); let k = Math.abs(dt) < 1e-9 ? 'One eigenvalue is 0: a whole line of resting points.' : dt < 0 ? 'A <b>saddle</b>: in along one line, out along the other.' : q < -1e-9 ? z ? 'A <b>centre</b>: round and round, for ever.' : `A <b>spiral ${tr < 0 ? 'in' : 'out'}</b>.` : `A <b>${tr < 0 ? 'stable' : 'unstable'} node</b>: straight ${tr < 0 ? 'in' : 'out'}, no turning.`; F.read.innerHTML = `Eigenvalues: <b>${q < -1e-9 ? `${z ? '' : n(tr / 2) + ' '}± ${n(Math.sqrt(-q) / 2).replace(/^1$/, "")}i` : `${n((tr + Math.sqrt(Math.max(0, q))) / 2)} and ${n((tr - Math.sqrt(Math.max(0, q))) / 2)}`}</b>. ${k}`; B.draw(); }
    F.canvas.addEventListener('click', e => { const r = F.canvas.getBoundingClientRect(), [, H] = geo(); own = [(e.clientX - r.left - B.w / 2) / H * 2 * R, (r.top + B.h / 2 - e.clientY) / H * 2 * R, 'gold']; B.draw(); });
    clicks(F, (a, i) => { own = null;['a', 'b', 'c', 'd'].forEach((k, j) => set(F, el, k, PRE[i][1][j])); pick(F.ctl, i); }); upd(); return () => B.destroy();
  }

  function logmap(el) {
    const S = { r: ['Growth r =', 1, 4, .01, 2.8], x: ['First year x₀ =', .01, .99, .01, .2] }, PRE = [['Settles', 2.8], ['Two values', 3.2], ['Four values', 3.5], ['Chaos', 3.9], ['Three values', 3.84]]; const bg = { r: [1, 4], ticks: [2, 3, 4], lx: 0 };
    const F = frame(el, 'One short rule, and then chaos', 'Next year = r × x × (1 − x). Top: the population year by year. The blue points start only 0.001 away. Below: where the values end up for every r. Tap it to choose r.', id => chips(PRE.map(p => p[0]), 0) + knobs(id, S)), V = wire(F, el, S, () => { pick(F.ctl, PRE.findIndex(p => p[1] === V.r)); upd(); });
    const B = board(F.canvas, (g, w, h) => { const W = wide(B), H = (h - 118) / 2; ITEMS.orbit(g, { r: V.r, x0: V.x, two: .001, n: 50, w: W, hh: H, cx: w / 2, cy: 30 + H / 2, lab: 0 }, 1, 999); if (bg.w !== W || bg.hh !== H) { bg._c = null; bg.w = W; bg.hh = H; } bg.cx = w / 2; bg.cy = h - 34 - H / 2; ITEMS.bif(g, bg, 1, 999); const x = w / 2 - W / 2 + (V.r - 1) / 3 * W; g.globalAlpha = 1; g.strokeStyle = C.rose; g.lineWidth = 2; g.beginPath(); g.moveTo(x, h - 34); g.lineTo(x, h - 34 - H); g.stroke(); }, .8);
    function upd() { const P = D.logi(V.r, .4, 4000).slice(-64); let n = 0; for (let k = 1; k <= 16 && !n; k++) if (P.slice(0, 40).every((v, i) => Math.abs(v - P[i + k]) < 1e-4)) n = k; const q = [...new Set(P.slice(0, n || 1).map(v => v.toFixed(3)))]; F.read.innerHTML = n === 1 ? `Settles at <b>${q[0]}</b>.${V.r > 1 ? ` The formula says 1 − 1/r = ${(1 - 1 / V.r).toFixed(3)}.` : ''}` : n ? `Repeats every <b>${n} years</b>${n <= 4 ? ': ' + q.join(', ') : ''}.` : 'No pattern up to sixteen years. The two starts part company, however close they were.'; B.draw(); }
    F.canvas.addEventListener('click', e => { const r = F.canvas.getBoundingClientRect(), W = wide(B); if (e.clientY - r.top < B.h / 2) return; const v = 1 + 3 * (e.clientX - r.left - B.w / 2 + W / 2) / W; if (v >= 1 && v <= 4) set(F, el, 'r', v.toFixed(2)); });
    clicks(F, (a, i) => set(F, el, 'r', PRE[i][1])); upd(); return () => B.destroy();
  }

  function wing(el) {
    const S = { d: ['Starting distance: 1 in', 1, 6, 1, 3, v => (10 ** v).toLocaleString('en-GB')] }, St = { yaw: -.5 }, T = 40, N = 6000; let it, end = 24;
    const F = frame(el, 'Two butterflies', 'Two points follow the same three equations. They start almost together. Press Go and watch when they part. Drag sideways to turn the picture.', id => knobs(id, S) + btns(['go', 'Go'], ['all', 'Show the whole path'])), V = wire(F, el, S, () => make(false));
    const B = board(F.canvas, (g, w, h, t) => { it.cx = w / 2; it.cy = h / 2; it.s = Math.min(w / 62, h / 54); it.yaw = St.yaw; ITEMS.lorenz(g, it, 1, B.on ? t : 999); if (B.on && t > end + .6) setTimeout(() => B.stop(), 0); }, .66);
    function make(play) { const e = 10 ** -V.d; it = { starts: [[1, 1, 20, 'gold'], [1 + e, 1, 20, 'blue']], T, steps: N, spin: 0, dur: end, _w: .3 }; const A = D.path(D.lorenz3, [1, 1, 20], T, N), Q = D.path(D.lorenz3, [1 + e, 1, 20], T, N), i = A.findIndex((p, k) => Math.hypot(p[0] - Q[k][0], p[1] - Q[k][1], p[2] - Q[k][2]) > 5); F.read.innerHTML = i < 0 ? 'They stay together for the whole run.' : `They are more than 5 apart for the first time at time <b>${(i * T / N).toFixed(1)}</b>. Make the start ten times closer and you win only a few more units of time.`; if (B.on) B.stop(); play && !L.STILL ? B.play() : B.draw(); }
    let d = null; F.canvas.style.touchAction = 'pan-y'; F.canvas.addEventListener('pointerdown', e => { d = [e.clientX, St.yaw]; }); F.canvas.addEventListener('pointermove', e => { if (!d) return; St.yaw = d[1] + (e.clientX - d[0]) * .01; if (!B.on) B.draw(); });['pointerup', 'pointercancel', 'pointerleave'].forEach(n => F.canvas.addEventListener(n, () => { d = null; }));
    clicks(F, a => make(a === 'go')); make(false); return () => B.destroy();
  }

  function series(el) {
    const S = { n: ['Waves up to number', 1, 60, 1, 5] }, W = [['Square', 'square'], ['Sawtooth', 'saw'], ['Triangle', 'tri']]; let s = 0; const F = frame(el, 'Build it from sines', 'Dashed: the shape you want. Gold: the sum of sine waves so far. Thin lines: the waves in the sum. Add more and look at the corners.', id => chips(W.map(w => w[0]), 0) + knobs(id, S)), V = wire(F, el, S, () => upd());
    const B = board(F.canvas, (g, w, h) => ITEMS.fourier(g, { wave: W[s][1], n: V.n, parts: V.n <= 12 ? 1 : 0, w: wide(B, 760), hh: h - 76, cx: w / 2, cy: h / 2 + 6, turns: 1.5 }, 1, 99), .56);
    function upd() { let e = 0, m = 0; const w = W[s][1]; for (let i = 0; i < 2000; i++) { const x = -Math.PI + (i + .5) / 2000 * 2 * Math.PI, v = D.partial(w, V.n, x); e += (v - D.wave(w, x)) ** 2 / 2000; m = Math.max(m, v); } F.read.innerHTML = `Highest point of the sum: <b>${m.toFixed(3)}</b>. Average squared gap to the target: <b>${e.toFixed(4)}</b>. ${w === 'tri' ? 'A shape without jumps needs only a few waves.' : 'The spike at the jump gets thinner, but it never gets lower.'}`; B.draw(); }
    clicks(F, (a, i) => { s = i; upd(); }); upd(); return () => B.destroy();
  }

  function rod(el) {
    const S = { t: ['Time:', 0, 100, 1, 0, v => ((v / 100) ** 2 * .2).toFixed(4)] }, P = [['A hot middle', 'step'], ['A hot spot', 'spike'], ['Two warm patches', 'two'], ['One smooth hill', 'one']], M = 80; let own = Array.from({ length: M + 1 }, (_, i) => D.START.step(i / M)), BB;
    const F = frame(el, 'Draw a temperature, let it cool', 'A metal rod with both ends in ice. Drag across the picture to draw how hot each place is. Then move the time.', id => chips(P.map(p => p[0]), 0) + knobs(id, S)), V = wire(F, el, S, () => upd());
    const f0 = x => { const q = x * M, i = Math.min(M - 1, Math.floor(q)); return own[i] + (own[i + 1] - own[i]) * (q - i); }, geo = () => { const W = wide(B, 760), H = B.h - 96; return [B.w / 2 - W / 2, B.h / 2 - 18 + H / 2 - 20, W, H * .86]; };
    const B = board(F.canvas, (g, w, h) => { const H = h - 96; ITEMS.heat(g, { from: f0, _B: BB, T: (V.t / 100) ** 2 * .2 || 1e-9, _w: 0, dur: 1, w: wide(B, 760), hh: H, cx: w / 2, cy: h / 2 - 18 }, 1, 99); }, .56);
    const calc = () => { BB = D.sine(f0, 60); }; function upd() { const t = (V.t / 100) ** 2 * .2, y = x => t < 2e-4 ? f0(x) : D.heatAt(BB, x, t); let m = 0, a = 0; for (let i = 0; i < 200; i++) { const v = y((i + .5) / 200); m = Math.max(m, v); a += v / 200; } F.read.innerHTML = `Hottest place: <b>${m.toFixed(3)}</b>. Average: <b>${a.toFixed(3)}</b>. ${t > .06 ? 'Whatever you drew, only one smooth hill is left. The fast wiggles died first.' : 'Sharp corners go first.'}`; B.draw(); }
    let last = null; drag(F.canvas, (x, y) => { const [x0, y1, W, H] = geo(); return x > x0 && x < x0 + W && y < y1 + 10 && y > y1 - H - 20 ? 'pen' : null; }, (n, x, y) => { const [x0, y1, W, H] = geo(), i = Math.max(1, Math.min(M - 1, Math.round((x - x0) / W * M))), v = Math.max(0, Math.min(1, (y1 - y) / H)); if (V.t) set(F, el, 't', 0); if (last == null) last = [i, v]; const [a, b] = last, st = Math.abs(i - a) || 1; for (let k = 0; k <= st; k++) own[a + Math.round((i - a) * k / st)] = b + (v - b) * k / st; own[0] = own[M] = 0; last = [i, v]; pick(F.ctl, -1); calc(); upd(); }, () => { last = null; });
    F.canvas.style.touchAction = 'pan-y'; clicks(F, (a, i) => { own = own.map((_, j) => D.START[P[i][1]](j / M)); own[0] = own[M] = 0; calc(); set(F, el, 't', 0); }); calc(); upd(); return () => B.destroy();
  }
  Object.entries({ field, plane, logmap, wing, waves: series, rod }).forEach(([n, f]) => Labs.add(n, f));
})();
