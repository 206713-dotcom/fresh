// The page around the film: maths typesetting, the hero picture, six figures the student can play with,
// Check yourself, and the chapter bar. Figures redraw only when a slider moves or the page is resized.
(function () {
  'use strict';
  const R = window.RH;
  const C = { bg: '#040b08', ink: '#e9f1ec', soft: '#b9cbc1', dim: '#8ea398', grid: '#ffffff0d', axis: '#ffffff40',
    lime: '#dcef9f', gold: '#f3c77a', mint: '#7fe0c0', coral: '#ff8f7a', sky: '#8ec5ff' };
  const SANS = 'Jost, system-ui, sans-serif';
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const fmt = (n, d = 0) => Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  const $ = (s, r) => (r || document).querySelector(s);

  // ---------- maths typesetting ----------
  function typeset() {
    if (!window.katex) return;
    for (const el of document.querySelectorAll('.m, .md')) {
      if (el.dataset.done) continue;
      try { katex.render(el.textContent, el, { displayMode: el.classList.contains('md'), throwOnError: false }); el.dataset.done = '1'; } catch (e) { /* leave the TeX as text */ }
    }
  }

  // ---------- drawing helpers ----------
  function surface(cv, W, H, draw) {
    const g = cv.getContext('2d');
    let scale = 1;
    function redraw() {
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
      draw(g);
    }
    function size() {
      const w = cv.getBoundingClientRect().width || W;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(w * dpr); cv.height = Math.round(w * dpr * H / W); scale = cv.width / W;
      redraw();
    }
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(cv); else addEventListener('resize', size);
    size();
    return redraw;
  }
  function t(g, s, x, y, o) {
    o = o || {};
    g.font = (o.w || 500) + ' ' + (o.size || 15) + 'px ' + SANS;
    g.fillStyle = o.color || C.ink; g.textAlign = o.align || 'left'; g.textBaseline = 'alphabetic';
    g.fillText(s, x, y);
  }
  function ln(g, x0, y0, x1, y1, col, w, dash) { g.strokeStyle = col; g.lineWidth = w || 1; g.setLineDash(dash || []); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); }
  function poly(g, pts, col, w) { if (pts.length < 4) return; g.strokeStyle = col; g.lineWidth = w || 2; g.lineJoin = 'round'; g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]); g.stroke(); }
  function dot(g, x, y, r, col) { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  function step(range, n) { const raw = range / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p; }
  function frame(g, x0, x1, y0, y1, xa, xb, ya, yb, o) {
    o = o || {};
    const lg = o.logx, L = (v) => (lg ? Math.log10(v) : v);
    const X = (v) => x0 + (L(v) - L(xa)) / (L(xb) - L(xa)) * (x1 - x0), Y = (v) => y0 + (v - ya) / (yb - ya) * (y1 - y0);
    ln(g, x0, y0, x1, y0, C.axis); ln(g, x0, y0, x0, y1, C.axis);
    const xs = o.xticks || (() => { const s = o.xstep || step(xb - xa, 6), a = []; for (let v = Math.ceil(xa / s) * s; v <= xb + 1e-9; v += s) a.push(v); return a; })();
    for (const v of xs) { const x = X(v); ln(g, x, y1, x, y0, C.grid); t(g, o.xf ? o.xf(v) : fmt(v), x, y0 + 20, { size: 13, color: C.dim, align: 'center' }); }
    const ys = o.ystep || step(yb - ya, 5);
    for (let v = Math.ceil(ya / ys) * ys; v <= yb + 1e-9; v += ys) { const y = Y(v); ln(g, x0, y, x1, y, C.grid); t(g, o.yf ? o.yf(v) : fmt(v, ys < 1 ? 1 : 0), x0 - 8, y + 4, { size: 13, color: C.dim, align: 'right' }); }
    return { X, Y };
  }
  function bind(fig, names, redraw) {
    for (const n of names) {
      const inp = $('[name="' + n + '"]', fig);
      if (inp) inp.addEventListener('input', redraw);
    }
  }
  const val = (fig, n) => parseFloat($('[name="' + n + '"]', fig).value);
  const out = (fig, n, s) => { const o = $('output[for="' + n + '"]', fig); if (o) o.textContent = s; };

  // shared numbers, worked out once
  let N = null;
  function nums() {
    if (N) return N;
    const primes = R.sieve(1000000), piCum = new Int32Array(1000001);
    for (let n = 2, j = 0, c = 0; n <= 1000000; n++) { if (primes[j] === n) { c++; j++; } piCum[n] = c; }
    return (N = { primes, piCum, zeros: R.zeros(1450) });
  }

  // ---------- hero: the path of zeta along the critical line ----------
  function hero() {
    const cv = $('.hero-art'); if (!cv) return;
    const pts = []; for (let s = 0; s <= 42; s += 0.03) { const z = R.zeta(0.5, s); pts.push(z); }
    surface(cv, 600, 600, (g) => {
      g.fillStyle = '#0b1c16'; g.fillRect(0, 0, 600, 600);
      const k = 112, ox = 210, oy = 300;
      ln(g, 20, oy, 580, oy, '#ffffff1f'); ln(g, ox, 20, ox, 580, '#ffffff1f');
      const n = pts.length;
      for (let i = 1; i < n; i++) {
        g.strokeStyle = i / n < 0.5 ? C.mint : C.lime; g.globalAlpha = 0.25 + 0.75 * i / n; g.lineWidth = 1.2 + 1.4 * i / n;
        g.beginPath(); g.moveTo(ox + pts[i - 1][0] * k, oy - pts[i - 1][1] * k); g.lineTo(ox + pts[i][0] * k, oy - pts[i][1] * k); g.stroke();
      }
      g.globalAlpha = 1;
      g.strokeStyle = C.gold; g.lineWidth = 2; g.beginPath(); g.arc(ox, oy, 9, 0, 7); g.stroke(); dot(g, ox, oy, 3, C.gold);
      t(g, 'ζ(½ + it),  0 ≤ t ≤ 42', 24, 570, { size: 18, color: C.soft });
      t(g, 'it passes through 0 at every zero', 24, 44, { size: 16, color: C.gold });
    });
  }

  // ---------- F1: the prime staircase ----------
  function figPi(fig) {
    const cv = $('canvas', fig);
    const redraw = surface(cv, 960, 540, (g) => {
      const d = nums(), e = val(fig, 'e'), M = Math.round(Math.pow(10, e));
      out(fig, 'e', fmt(M));
      const ymax = R.Li(M) * 1.12;
      const P = frame(g, 80, 930, 490, 30, 0, M, 0, ymax, {});
      const pts = [P.X(0), P.Y(0)];
      if (M < 3000) { let c = 0; for (const p of d.primes) { if (p > M) break; pts.push(P.X(p), P.Y(c)); c++; pts.push(P.X(p), P.Y(c)); } pts.push(P.X(M), P.Y(c)); }
      else for (let px = 0; px <= 850; px++) pts.push(80 + px, P.Y(d.piCum[Math.floor(M * px / 850)]));
      poly(g, pts, C.lime, 2.2);
      const cur = (f, col) => { const q = []; for (let px = 0; px <= 850; px += 3) { const x = Math.max(2.01, M * px / 850); q.push(80 + px, P.Y(f(x))); } poly(g, q, col, 1.8); };
      cur((x) => x / Math.log(x), C.coral); cur(R.Li, C.gold);
      const pi = d.piCum[M];
      $('.read', fig).innerHTML = 'Up to <b>' + fmt(M) + '</b>: π(x) = <b>' + fmt(pi) + '</b> · x / ln x ≈ ' + fmt(M / Math.log(M)) + ' (' + ((M / Math.log(M)) / pi * 100).toFixed(1) + '%) · Li(x) ≈ ' + fmt(R.Li(M)) + ' (' + (R.Li(M) / pi * 100).toFixed(2) + '%)';
    });
    bind(fig, ['e'], redraw);
  }

  // ---------- F2: arrows n^-s chained tip to tail ----------
  function figArrows(fig) {
    const cv = $('canvas', fig);
    const redraw = surface(cv, 960, 540, (g) => {
      const sg = val(fig, 'sg'), tt = val(fig, 'tt'), n = Math.round(val(fig, 'n'));
      out(fig, 'sg', sg.toFixed(2)); out(fig, 'tt', tt.toFixed(1)); out(fig, 'n', String(n));
      const P = [0, 0]; let re = 0, im = 0;
      for (let k = 1; k <= n; k++) { const m = Math.pow(k, -sg), a = -tt * Math.log(k); re += m * Math.cos(a); im += m * Math.sin(a); P.push(re, im); }
      let z = R.zeta(sg, tt);
      if (!isFinite(z[0]) || !isFinite(z[1])) z = [re, im];
      let x0 = Math.min(0, z[0]), x1 = Math.max(0, z[0]), y0 = Math.min(0, z[1]), y1 = Math.max(0, z[1]);
      for (let i = 0; i < P.length; i += 2) { x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]); y0 = Math.min(y0, P[i + 1]); y1 = Math.max(y1, P[i + 1]); }
      const k = Math.min(860 / Math.max(0.5, x1 - x0), 440 / Math.max(0.5, y1 - y0), 400);
      const cx = 480 - (x0 + x1) / 2 * k, cy = 280 + (y0 + y1) / 2 * k, X = (v) => cx + v * k, Y = (v) => cy - v * k;
      ln(g, 0, Y(0), 960, Y(0), '#ffffff26'); ln(g, X(0), 0, X(0), 540, '#ffffff26');
      const q = []; for (let i = 0; i < P.length; i += 2) q.push(X(P[i]), Y(P[i + 1]));
      poly(g, q, C.mint, 1.6);
      for (let i = 2; i < Math.min(P.length, 40); i += 2) dot(g, X(P[i]), Y(P[i + 1]), 2.2, C.lime);
      dot(g, X(re), Y(im), 4.5, '#fff');
      g.strokeStyle = C.gold; g.lineWidth = 2.4; g.beginPath(); g.arc(X(z[0]), Y(z[1]), 9, 0, 7); g.stroke();
      const pole = sg === 1 && tt === 0;
      const conv = sg > 1 ? 'converges (σ > 1)' : sg === 1 ? 'circles for ever (σ = 1)' : 'diverges (σ < 1)';
      $('.read', fig).innerHTML = 'Partial sum after ' + n + ' terms: <b>' + re.toFixed(3) + (im < 0 ? ' − ' : ' + ') + Math.abs(im).toFixed(3) + 'i</b>' + (pole ? ' · s = 1 is the pole: ζ(s) is infinite there' : ' · ζ(s) = <b style="color:var(--gold)">' + z[0].toFixed(3) + (z[1] < 0 ? ' − ' : ' + ') + Math.abs(z[1]).toFixed(3) + 'i</b>') + ' · the sum ' + (tt === 0 && sg <= 1 ? 'diverges' : conv);
    });
    bind(fig, ['sg', 'tt', 'n'], redraw);
  }

  // ---------- F3: Hardy's Z(t) and the zeros ----------
  function figZ(fig) {
    const cv = $('canvas', fig);
    const redraw = surface(cv, 960, 540, (g) => {
      const d = nums(), a = val(fig, 'a'), b = a + 40;
      out(fig, 'a', a.toFixed(0) + ' – ' + b.toFixed(0));
      let mx = 0; const vals = [];
      for (let i = 0; i <= 900; i++) { const v = R.Z(a + 40 * i / 900); vals.push(v); mx = Math.max(mx, Math.abs(v)); }
      mx = Math.max(2, Math.ceil(mx));
      const P = frame(g, 70, 930, 270, 30, a, b, 0, mx, { xstep: 5, ystep: Math.max(1, Math.round(mx / 3)) });
      const Y = (v) => 270 - v / mx * 240;
      for (let v = -mx; v < 0; v += Math.max(1, Math.round(mx / 3))) { ln(g, 70, Y(v), 930, Y(v), C.grid); t(g, String(v), 62, Y(v) + 4, { size: 13, color: C.dim, align: 'right' }); }
      const q = []; for (let i = 0; i <= 900; i++) q.push(70 + 860 * i / 900, Y(vals[i]));
      poly(g, q, C.sky, 1.8);
      const inside = d.zeros.filter((z) => z >= a && z <= b);
      for (const z of inside) { dot(g, P.X(z), 270, 4, C.gold); }
      t(g, 'Z(t)', 80, 50, { size: 16, color: C.sky, w: 600 });
      const below = d.zeros.filter((z) => z <= b).length;
      $('.read', fig).innerHTML = '<b>' + inside.length + '</b> zeros between t = ' + a.toFixed(0) + ' and ' + b.toFixed(0) + ' · zeros up to ' + b.toFixed(0) + ': <b>' + below + '</b> (Riemann–von Mangoldt predicts ' + (b > 15 ? R.Nzeros(b).toFixed(1) : '0') + ') · ' +
        (inside.length ? 'first in view: ½ + ' + inside[0].toFixed(6) + 'i' : '');
    });
    bind(fig, ['a'], redraw);
  }

  // ---------- F4: the explicit formula ----------
  function figExplicit(fig) {
    const cv = $('canvas', fig);
    const redraw = surface(cv, 960, 540, (g) => {
      const d = nums(), K = Math.round(val(fig, 'k')), xm = val(fig, 'x');
      out(fig, 'k', String(K)); out(fig, 'x', String(xm));
      const top = xm * 1.08;
      const P = frame(g, 70, 930, 490, 30, 1.5, xm, -2, top, {});
      const st = [P.X(1.5), P.Y(0)]; let s = 0;
      const pp = []; for (const p of d.primes) { if (p > xm) break; for (let q = p; q <= xm; q *= p) pp.push([q, Math.log(p)]); }
      pp.sort((x, y) => x[0] - y[0]);
      for (const [q, w] of pp) { st.push(P.X(q), P.Y(s)); s += w; st.push(P.X(q), P.Y(s)); }
      st.push(P.X(xm), P.Y(s));
      g.globalAlpha = 0.5; poly(g, st, '#fff', 1.5); g.globalAlpha = 1;
      const q = []; for (let i = 0; i <= 900; i++) { const x = 1.5 + (xm - 1.5) * i / 900; q.push(P.X(x), clamp(P.Y(R.psiExplicit(x, d.zeros, K)), 10, 520)); }
      poly(g, q, C.lime, 2);
      $('.read', fig).innerHTML = 'Using the first <b>' + K + '</b> zeros (and their mirror images)' + (K ? ', up to height ' + d.zeros[K - 1].toFixed(1) : '') + '. White: the true ψ(x). Green: Riemann’s formula.';
    });
    bind(fig, ['k', 'x'], redraw);
  }

  // ---------- F5: Hasse's theorem, the Riemann Hypothesis for one curve ----------
  function countCurve(p) { // y^2 = x^3 + x + 1 over the integers mod p (p odd): returns a_p = p + 1 - #points
    const sq = new Int8Array(p).fill(-1); sq[0] = 0;
    for (let y = 1; y < p; y++) sq[(y * y) % p] = 1;
    let s = 0;
    for (let x = 0; x < p; x++) s += sq[(((x * x) % p) * x + x + 1) % p];
    return -s || 0;
  }
  function figHasse(fig) {
    const cv = $('canvas', fig);
    const primes = R.sieve(5000).filter((p) => p !== 2 && p !== 31);
    const ap = primes.map(countCurve);
    const redraw = surface(cv, 960, 540, (g) => {
      const P = frame(g, 70, 930, 490, 40, 0, 5000, -1.2, 1.2, { xstep: 1000, ystep: 0.5, yf: (v) => v.toFixed(1) });
      g.fillStyle = '#dcef9f10'; g.fillRect(70, P.Y(1), 860, P.Y(-1) - P.Y(1));
      ln(g, 70, P.Y(1), 930, P.Y(1), C.lime, 1.5, [6, 6]); ln(g, 70, P.Y(-1), 930, P.Y(-1), C.lime, 1.5, [6, 6]);
      for (let i = 0; i < primes.length; i++) dot(g, P.X(primes[i]), P.Y(ap[i] / (2 * Math.sqrt(primes[i]))), 1.6, C.gold);
      t(g, 'aₚ / 2√p for every prime p < 5000', 80, 30, { size: 15, color: C.gold, w: 600 });
      t(g, 'Hasse: always between −1 and 1', 920, 30, { size: 15, color: C.lime, w: 600, align: 'right' });
    });
    const inp = $('[name="p"]', fig), res = $('.read', fig);
    function one() {
      const p = Math.round(+inp.value);
      if (!(p > 2 && p < 200000) || R.sieve(p).pop() !== p) { res.innerHTML = 'Type an odd prime below 200,000.'; return; }
      if (p === 31) { res.innerHTML = 'p = 31 is the one bad prime for this curve (it divides the discriminant, −496), so it is left out.'; return; }
      const a = countCurve(p), r = 1 / Math.sqrt(p);
      res.innerHTML = 'Over the integers mod <b>' + fmt(p) + '</b> the curve has <b>' + fmt(p + 1 - a) + '</b> points (counting the point at infinity), so a<sub>p</sub> = <b>' + a + '</b>. ' +
        'Hasse’s bound: |a<sub>p</sub>| ≤ 2√p = ' + (2 * Math.sqrt(p)).toFixed(3) + ' ✓. The roots of 1 − a<sub>p</sub>T + pT² both have size <b>' + r.toFixed(5) + '</b> = 1/√p, exactly as the Riemann Hypothesis for this curve demands.';
    }
    inp.addEventListener('input', one); one();
    void redraw;
  }

  // ---------- F6: Robin's inequality ----------
  function figRobin(fig) {
    const cv = $('canvas', fig);
    const M = 100000, sig = new Float64Array(M + 1);
    for (let d = 1; d <= M; d++) for (let m = d; m <= M; m += d) sig[m] += d;
    const eg = Math.exp(0.5772156649015329), bad = [];
    for (let n = 3; n <= M; n++) if (sig[n] >= eg * n * Math.log(Math.log(n))) bad.push(n);
    surface(cv, 960, 540, (g) => {
      const P = frame(g, 70, 930, 490, 40, 3, M, 0.6, 3.6, { logx: true, xticks: [3, 10, 100, 1000, 5040, 100000], ystep: 0.5, yf: (v) => v.toFixed(1) });
      for (let n = 3; n <= M; n++) {
        const y = sig[n] / (n * Math.log(Math.log(n)));
        if (y < 1.2 && n > 50) continue; // the many small values are not the story
        dot(g, P.X(n), P.Y(Math.min(y, 3.55)), y >= eg ? 3 : 1.3, y >= eg ? C.coral : C.mint);
      }
      ln(g, 70, P.Y(eg), 930, P.Y(eg), C.gold, 2, [7, 6]);
      t(g, 'e^γ = 1.781…', 920, P.Y(eg) - 8, { size: 15, w: 600, color: C.gold, align: 'right' });
      ln(g, P.X(5040), 40, P.X(5040), 490, C.coral, 1, [4, 5]);
      t(g, 'σ(n) / (n ln ln n)', 80, 30, { size: 15, w: 600, color: C.mint });
    });
    $('.read', fig).innerHTML = 'Up to 100,000 the inequality fails for exactly <b>' + bad.length + '</b> numbers, the largest being <b>' + fmt(bad[bad.length - 1]) + '</b>: ' + bad.join(', ') + '. RH is true exactly when it never fails again.';
  }

  // ---------- Check yourself ----------
  const QUIZ = [
    { q: 'What does π(100) = 25 mean?', o: ['There are 25 primes less than or equal to 100', 'The 100th prime is 25', 'π is about 25 when x = 100'], a: 0, w: 'π(x) counts the primes up to x. The 25 primes up to 100 run from 2 to 97.' },
    { q: 'Why does Euler’s product show there are infinitely many primes?', o: ['Because ζ(2) = π²/6 is irrational', 'With finitely many primes the product at s = 1 would be finite, but 1 + ½ + ⅓ + … diverges', 'Because every product of primes plus 1 is prime'], a: 1, w: 'As s → 1 the product over finitely many primes would tend to a finite number, while ζ(s) → ∞ because the harmonic series diverges.' },
    { q: 'For s = σ + it, how long is the arrow n⁻ˢ?', o: ['n^t', 'n^(−σ)', '1 / (σ + t)'], a: 1, w: 'n⁻ˢ = n^(−σ) · e^(−it ln n), and |e^(iθ)| = 1, so only the real part σ affects the length.' },
    { q: 'Where are the trivial zeros of ζ?', o: ['At s = −2, −4, −6, …', 'On the line Re s = ½', 'At s = 0 and s = 1'], a: 0, w: 'They come from the factor sin(πs/2) in the functional equation. ζ(0) = −½ and s = 1 is a pole, not a zero.' },
    { q: 'Is 1 + 2 + 3 + 4 + … equal to −1/12?', o: ['Yes, exactly', 'No: the sum diverges; −1/12 is the value at s = −1 of the continued function ζ(s)', 'Only on a calculator'], a: 1, w: 'The series only defines ζ(s) for Re s > 1. ζ(−1) = −1/12 is the value of the unique continuation, which the sum never reaches.' },
    { q: 'If ρ = 0.7 + 30i were a zero, which of these would also have to be a zero?', o: ['0.3 + 30i', '0.7 + 60i', '1.7 + 30i'], a: 0, w: 'Zeros reflect across the real axis (ρ̄) and across the line σ = ½ (1 − ρ̄ = 0.3 + 30i). So 0.3 + 30i, 0.7 − 30i and 0.3 − 30i are all zeros.' },
    { q: 'Which result was proved in 1896, and gave the Prime Number Theorem?', o: ['Every zero lies on the critical line', 'No zero lies on the line Re s = 1', 'At least 90% of zeros lie on the critical line'], a: 1, w: 'ζ(1 + it) ≠ 0 (Hadamard, de la Vallée Poussin). By 2020 only a little over 41% of zeros had been proved to be on the line; the whole hypothesis waited for the proof announced in November 2026.' },
    { q: 'What would one zero at 0.8 + 29i do to the primes?', o: ['Nothing measurable', 'Make π(x) − li(x) swing as far as about x^0.8, far beyond √x', 'Make finitely many primes'], a: 1, w: 'In the explicit formula each zero ρ contributes a wave of size about x^Re ρ / |ρ|. Real part 0.8 means waves of size x^0.8.' }
  ];
  function quiz() {
    const ol = $('.quiz'); if (!ol) return;
    let right = 0, done = 0;
    const score = $('.score');
    QUIZ.forEach((item) => {
      const li = document.createElement('li');
      li.innerHTML = '<p class="q"></p><div class="opts"></div><p class="why" hidden></p>';
      li.querySelector('.q').textContent = item.q;
      const why = li.querySelector('.why'); why.textContent = item.w;
      const box = li.querySelector('.opts');
      item.o.forEach((o, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = o;
        b.addEventListener('click', () => {
          for (const x of box.children) x.disabled = true;
          box.children[item.a].classList.add('right');
          if (i !== item.a) b.classList.add('wrong'); else right++;
          done++; why.hidden = false;
          if (score) score.textContent = right + ' out of ' + done + ' so far' + (done === QUIZ.length ? ' · all done' : '');
        });
        box.appendChild(b);
      });
      ol.appendChild(li);
    });
  }

  // ---------- the chapter bar ----------
  function bar() {
    const links = [...document.querySelectorAll('.bar nav a')], prog = $('.bar .progress');
    const secs = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((es) => {
        for (const e of es) if (e.isIntersecting) for (const a of links) a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
      }, { rootMargin: '-45% 0px -50% 0px' });
      secs.forEach((s) => io.observe(s));
    }
    let tick = false;
    addEventListener('scroll', () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => { tick = false; const h = document.documentElement; prog.style.transform = 'scaleX(' + (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) + ')'; });
    }, { passive: true });
  }

  // figures are drawn when they first come near the screen
  function lazy(sel, fn) {
    const fig = $(sel); if (!fig) return;
    if (!('IntersectionObserver' in window)) { fn(fig); return; }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(fig); } }, { rootMargin: '400px 0px' });
    io.observe(fig);
  }

  function start() {
    typeset();
    hero();
    if (window.RHFilm) RHFilm.init($('#film .film'));
    lazy('#fig-pi', figPi); lazy('#fig-arrows', figArrows); lazy('#fig-z', figZ);
    lazy('#fig-explicit', figExplicit); lazy('#fig-hasse', figHasse); lazy('#fig-robin', figRobin);
    quiz(); bar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
