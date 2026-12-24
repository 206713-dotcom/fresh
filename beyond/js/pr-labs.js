/* Fresh Beyond: the labs of the Probability course, drawn with js/pr-kit.js. Here chance is real: every roll is a new one.
   roll     throw 1 to 5 dice again and again, against the exact chances      bayes   a test, 1000 people, three sliders
   monty    three doors: stay or switch, by hand or a hundred times           pegs    a Galton board with a slope
   clt      the average of n numbers from any shape you like                  ruin    a gambler between nothing and the goal
   Everything is drawn again only when something changes; an animation stops by itself. */
(function () {
  'use strict';
  const L = window.LA; if (!L || !L.lab || !L.pr || !window.Labs) return;
  const { C, col, alpha, ITEMS } = L, { frame, slider } = Labs, { board } = L.lab, P = L.pr;
  const chips = (l, on) => `<div class="lab-fns" role="group" aria-label="Examples">${l.map((p, i) => `<button type="button" class="chip${i === on ? ' is-on' : ''}" data-pre="${i}">${p}</button>`).join('')}</div>`;
  const btns = (...l) => `<div class="lab-fns">${l.map(([a, t]) => `<button type="button" class="btn small" data-do="${a}">${t}</button>`).join('')}</div>`;
  const pick = (el, i) => el.querySelectorAll('[data-pre]').forEach((b, k) => b.classList.toggle('is-on', k === i));
  const f3 = v => (Math.round(v * 1000) / 1000).toFixed(3), pct = v => (v * 100).toFixed(1) + '%', many = n => n.toLocaleString('en-GB');
  // sliders: { key: [label, min, max, step, start, how to show it] }
  const knobs = (id, S) => Object.entries(S).map(([k, s]) => slider(id + k, s[0], s[1], s[2], s[3], s[4])).join('');
  function wire(F, el, S, f) { const V = {}; Object.entries(S).forEach(([k, s]) => { const i = el.querySelector('#' + F.uid + k), o = el.querySelector('#' + F.uid + k + '-v'), g = () => { V[k] = +i.value; o.textContent = s[5] ? s[5](V[k]) : V[k]; }; g(); i.addEventListener('input', () => { g(); f(k); }); }); return V; }
  const clicks = (F, on) => F.ctl.addEventListener('click', e => { const p = e.target.closest('[data-pre]'), d = e.target.closest('[data-do]'); if (p) { pick(F.ctl, +p.dataset.pre); on('pre', +p.dataset.pre); } if (d) on(d.dataset.do); });
  const wide = B => Math.min(B.w - 40, 620);

  function roll(el) {
    const S = { n: ['Dice n =', 1, 5, 1, 2] }; let c, N, last = []; const F = frame(el, 'Throw them yourself', 'Bars: how often each total really came. Rose dots: the exact chance. With ten throws they disagree. With ten thousand they do not.', id => knobs(id, S) + btns(['1', 'Throw once'], ['100', '100 times'], ['10000', '10,000 times'], ['0', 'Start again'])), V = wire(F, el, S, () => reset());
    const B = board(F.canvas, (g, w, h) => { const p = P.sums(Array(6).fill(1 / 6), V.n), q = c.map(v => N ? v / N : 0), mx = Math.max(...p, ...q) * 1.12, W = wide(B), H = h - 74; ITEMS.hist(g, { p: q, x0: V.n, w: W, hh: H, max: mx, cx: w / 2, cy: h / 2 - 10, step: V.n > 3 && w < 520 ? 3 : V.n > 2 ? 2 : 1 }, 1, 99); p.forEach((v, i) => { g.globalAlpha = 1; g.fillStyle = C.rose; g.beginPath(); g.arc(w / 2 - W / 2 + (i + .5) * W / p.length, h / 2 - 10 + H / 2 - 4 - H * v / mx, 5, 0, 7); g.fill(); }); }, .56);
    const reset = () => { c = Array(5 * V.n + 1).fill(0); N = 0; last = []; upd(); };
    function upd() { const m = c.reduce((s, v, i) => s + v * (i + V.n), 0) / (N || 1); F.read.innerHTML = N ? `${N === 1 || last.length ? `Last throw: <b>${last.join(' + ')}${V.n > 1 ? ' = ' + last.reduce((a, b) => a + b, 0) : ''}</b>. ` : ''}${many(N)} throw${N === 1 ? '' : 's'}, average <b>${m.toFixed(3)}</b>. Expected: ${(3.5 * V.n).toFixed(1)}.` : 'Nothing thrown yet. Which total do you think comes most often?'; B.draw(); }
    clicks(F, a => { if (a === '0') return reset(); for (let i = 0; i < +a; i++) { last = Array.from({ length: V.n }, () => 1 + Math.floor(Math.random() * 6)); c[last.reduce((x, y) => x + y, 0) - V.n]++; } N += +a; if (+a > 1) last = []; upd(); }); reset(); return () => B.destroy();
  }

  function bayes(el) {
    const S = { a: ['Ill, out of 1000 people:', 1, 500, 1, 10], s: ['Test finds an ill person:', .5, 1, .01, .9, pct], f: ['False alarm for a healthy one:', 0, .3, .01, .09, pct] };
    const F = frame(el, 'You tested positive. Are you ill?', 'A thousand people. Gold: ill and found. Blue: healthy, but the test rang. Rose: ill and missed. You are one of the gold or blue ones. Which is more likely?', id => chips(['Rare illness', 'Common illness', 'A better test'], 0) + knobs(id, S)), V = wire(F, el, S, () => upd());
    const B = board(F.canvas, (g, w, h) => { const [tp, fn, fp] = cnt(), per = w < 520 ? 32 : 40, rows = Math.ceil(1000 / per); ITEMS.crowd(g, { n: 1000, per, r: Math.min((w - 20) / per, (h - 20) / rows) * .4, cx: w / 2, cy: h / 2, marks: [{ n: tp, from: 0, col: 'gold' }, { n: fn, from: tp, col: 'rose' }, { n: fp, from: tp + fn, col: 'blue' }] }, 1, 99); }, .66);
    const cnt = () => { const tp = Math.round(V.a * V.s); return [tp, V.a - tp, Math.round((1000 - V.a) * V.f)]; };
    function upd() { const [tp, fn, fp] = cnt(), p = V.a * V.s / (V.a * V.s + (1000 - V.a) * V.f); F.read.innerHTML = `Positive: <b>${tp}</b> ill and <b>${fp}</b> healthy. So a positive test means ill with a chance of <b>${isFinite(p) ? pct(p) : 'nothing: no one tests positive'}</b>.${fn ? ` ${fn} ill ${fn === 1 ? 'person was' : 'people were'} missed.` : ''}`; B.draw(); }
    clicks(F, (a, i) => { const q = [[10, .9, .09], [300, .9, .09], [10, .99, .01]][i];['a', 's', 'f'].forEach((k, j) => { const e = el.querySelector('#' + F.uid + k); e.value = q[j]; e.dispatchEvent(new Event('input')); }); }); upd(); return () => B.destroy();
  }

  function monty(el) {
    let st, W = { stay: [0, 0], swap: [0, 0] }; const F = frame(el, 'Three doors', 'Behind one door is a car, behind the others are goats. Tap a door. The host, who knows where the car is, opens another one with a goat. Then you choose: stay or switch.', () => btns(['stay', 'Stay'], ['swap', 'Switch'], ['100', 'Play 100 games each way'], ['0', 'New game']));
    const s = () => Math.min(150, (B.w - 30) / 3.4), B = board(F.canvas, (g, w, h) => { ITEMS.doors(g, { cx: w / 2, cy: h / 2 - 6, s: s(), car: st.car, seq: [{ pick: st.pick, open: st.open }] }, 1, 99); }, .56);
    const other = (a, b) => [0, 1, 2].find(i => i !== a && i !== b), host = (c, p) => { const f = [0, 1, 2].filter(i => i !== c && i !== p); return f[Math.floor(Math.random() * f.length)]; };
    const reset = () => { st = { car: Math.floor(Math.random() * 3), pick: null, open: [], end: null }; upd(); };
    const line = (k, n) => W[k][1] ? `${n}: ${W[k][0]} of ${W[k][1]} won (<b>${pct(W[k][0] / W[k][1])}</b>)` : '';
    function upd() { const o = F.ctl.querySelectorAll('[data-do]'); o[0].disabled = o[1].disabled = st.pick == null || !!st.end; const t = [line('stay', 'Staying'), line('swap', 'Switching')].filter(Boolean).join('. '); F.read.innerHTML = (st.end ? (st.end === 'won' ? '<b>A car.</b> ' : '<b>A goat.</b> ') : st.pick == null ? 'Tap a door. ' : `Door ${st.open[0] + 1} has a goat. Stay with door ${st.pick + 1}, or switch? `) + t + (t ? '.' : ''); B.draw(); }
    F.canvas.addEventListener('click', e => { if (st.end) return reset(); if (st.pick != null) return; const r = F.canvas.getBoundingClientRect(), i = Math.round((e.clientX - r.left - B.w / 2) / (s() * 1.18)) + 1; if (i < 0 || i > 2) return; st.pick = i; st.open = [host(st.car, i)]; upd(); });
    clicks(F, a => { if (a === '0') return reset(); if (a === '100') { for (let i = 0; i < 100; i++) { W.stay[1]++; W.swap[1]++; if (Math.random() < 1 / 3) W.stay[0]++; const c = Math.floor(Math.random() * 3), p = Math.floor(Math.random() * 3); if (other(p, host(c, p)) === c) W.swap[0]++; } return upd(); } if (st.pick == null || st.end) return; if (a === 'swap') st.pick = other(st.pick, st.open[0]); st.end = st.pick === st.car ? 'won' : 'lost'; W[a][1]++; if (st.end === 'won') W[a][0]++; st.open = [0, 1, 2]; upd(); });
    reset(); return () => B.destroy();
  }

  function pegs(el) {
    const S = { r: ['Rows of pegs:', 2, 12, 1, 8], p: ['Chance of going right:', .1, .9, .05, .5] }; let it, end = 0; const N = 200;
    const F = frame(el, 'A board full of pegs', 'Each ball hits one peg in every row and goes left or right. Nobody steers it. Look at the pile.', id => knobs(id, S) + btns(['go', 'Drop 200 balls'])), V = wire(F, el, S, () => make(false));
    const B = board(F.canvas, (g, w, h, t) => { it.s = Math.min((w - 20) / (V.r + 1), h * .5 / V.r / .62, 54); it.hh = h * .28; it.cx = w / 2; it.cy = h / 2 - 8; ITEMS.galton(g, it, 1, B.on ? t : 999); if (B.on && t > end) setTimeout(() => B.stop(), 0); }, .72);
    function make(play) { it = { rows: V.r, p: V.p, n: N, seed: Math.random() * 1e9 | 0, gap: .03, dt: .11, curve: 1, vals: 1 }; end = .5 + N * .03 + V.r * .11 + 1.6; const D = it._B = P.drops(N, V.r, V.p, it.seed), m = D.reduce((s, b) => s + b.reduce((x, y) => x + y, 0), 0) / N; F.read.innerHTML = `Average number of steps to the right: <b>${m.toFixed(2)}</b>. Expected: ${V.r} × ${V.p} = ${(V.r * V.p).toFixed(2)}. Standard deviation: √(${V.r} × ${V.p} × ${+(1 - V.p).toFixed(2)}) = ${Math.sqrt(V.r * V.p * (1 - V.p)).toFixed(2)}.`; if (B.on) B.stop(); if (play && !L.STILL) B.play(); else B.draw(); }
    clicks(F, () => make(true)); make(false); return () => B.destroy();
  }

  function clt(el) {
    const U = Math.random, SH = [['Flat', () => U(), .5, 1 / 12, ['unif', 0, 1], 1], ['Leaning', () => Math.sqrt(U()), 2 / 3, 1 / 18, ['lin'], 1], ['Long tail', () => -Math.log(1 - U()), 1, 1, ['exp', 1], 4], ['Two lumps', () => (U() < .5 ? 0 : .8) + .2 * U(), .5, .16 + .01 / 3, null, 1]];
    const S = { n: ['Numbers in each average n =', 1, 40, 1, 1] }; let s = 0, h = [], lo, hi; const M = 6000, K = 48, F = frame(el, 'Average anything', 'Pick a shape. Take n random numbers from it and write down their average. Do that six thousand times. The bars show the averages, the rose curve is the normal one with the same centre and width.', id => chips(SH.map(x => x[0]), 0) + knobs(id, S) + btns(['go', 'Take new numbers'])), V = wire(F, el, S, () => make());
    const B = board(F.canvas, (g, w, H) => { const W = wide(B), hh = H - 66, [, , m, v] = SH[s], sd = Math.sqrt(v / V.n), N = P.dens(['normal', m, sd]), dx = (hi - lo) / K, mx = Math.max(...h, N(m) * dx) * 1.12; ITEMS.hist(g, { p: h, w: W, hh, max: mx, cx: w / 2, cy: H / 2 - 8, labs: 0 }, 1, 99); g.strokeStyle = C.rose; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 160; i++) { const x = lo + (hi - lo) * i / 160, y = H / 2 - 8 + hh / 2 - 4 - hh * N(x) * dx / mx; i ? g.lineTo(w / 2 - W / 2 + W * i / 160, y) : g.moveTo(w / 2 - W / 2, y); } g.stroke(); [0, .5, 1].forEach(q => L.text(g, L.num(lo + (hi - lo) * q), w / 2 - W / 2 + W * q, H / 2 - 8 + hh / 2 + 18, C.dim, 16, 'center', '500')); }, .54);
    function make() { const [, f, m, v, , r] = SH[s]; lo = 0; hi = r === 1 ? 1 : 4; h = Array(K).fill(0); let a = 0, b = 0; for (let i = 0; i < M; i++) { let x = 0; for (let j = 0; j < V.n; j++) x += f(); x /= V.n; a += x; b += x * x; const k = Math.floor((x - lo) / (hi - lo) * K); if (k >= 0 && k < K) h[k] += 1 / M; } a /= M; F.read.innerHTML = `Averages of ${V.n}: centre <b>${f3(a)}</b>, spread <b>${f3(Math.sqrt(b / M - a * a))}</b>. The theory says ${f3(m)} and ${f3(Math.sqrt(v))} / √${V.n} = ${f3(Math.sqrt(v / V.n))}.`; B.draw(); }
    clicks(F, (a, i) => { if (a === 'pre') s = i; make(); }); make(); return () => B.destroy();
  }

  function ruin(el) {
    const S = { a: ['You start with', 1, 19, 1, 10], p: ['Chance to win a round:', .4, .6, .005, .5, pct] }; let it, R = [0, 0, 0]; const G = 20, F = frame(el, 'All or nothing', 'Each round you win or lose one coin. You stop at 20 coins, or at nothing. Try 48.5%, which is about red at a roulette table.', id => knobs(id, S) + btns(['go', 'Play six evenings'], ['1000', '1000 evenings'])), V = wire(F, el, S, () => { R = [0, 0, 0]; make(false); });
    const ex = () => { const r = (1 - V.p) / V.p; return Math.abs(r - 1) < 1e-9 ? V.a / G : (1 - r ** V.a) / (1 - r ** G); }, B = board(F.canvas, (g, w, h, t) => { it.w = w - 70; it.hh = h - 50; it.cx = w / 2 + 14; it.cy = h / 2; ITEMS.paths(g, it, 1, B.on ? t : 99); if (B.on && t > it.dur + .8) setTimeout(() => B.stop(), 0); }, .56);
    function upd() { F.read.innerHTML = `Chance to reach 20 before nothing: <b>${pct(ex())}</b>.${R[1] ? ` Tried ${many(R[1])} times: ${pct(R[0] / R[1])}, after ${Math.round(R[2] / R[1])} rounds on average.` : ''}`; }
    function make(play) { it = { src: 'pm', p: V.p, n: 200, m: 6, y: [0, G], from: V.a, wall: [0, G], seed: Math.random() * 1e9 | 0, dur: 5, lines: [{ v: G, lab: '20', col: 'green' }, { v: 0, lab: '0', col: 'red' }] }; upd(); if (B.on) B.stop(); if (play && !L.STILL) B.play(); else B.draw(); }
    clicks(F, a => { if (a === 'go') return make(true); for (let i = 0; i < 1000; i++) { let s = V.a, k = 0; while (s > 0 && s < G) { s += Math.random() < V.p ? 1 : -1; k++; } R[0] += s === G; R[1]++; R[2] += k; } upd(); }); make(false); return () => B.destroy();
  }

  Object.entries({ roll, bayes, monty, pegs, clt, ruin }).forEach(([k, f]) => Labs.add(k, f));
})();
