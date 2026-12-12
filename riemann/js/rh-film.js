// The film: thirteen short scenes, each drawn live on a canvas from the real mathematics (nothing is a recording).
// Captions sit under the picture, a phrase at a time. It plays only when the student presses play, and it rests
// whenever it is paused, hidden or scrolled away.
(function () {
  'use strict';
  const R = window.RH;
  const W = 1280, H = 720;
  const C = { bg: '#040b08', ink: '#e9f1ec', soft: '#b9cbc1', dim: '#8ea398', faint: '#ffffff16', grid: '#ffffff0b',
    lime: '#dcef9f', gold: '#f3c77a', mint: '#7fe0c0', coral: '#ff8f7a', sky: '#8ec5ff', violet: '#b9a4ff' };
  const SANS = 'Jost, system-ui, sans-serif', SERIF = "'Source Serif 4', Georgia, serif";

  // ---------- small tools ----------
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const seg = (u, a, b) => clamp((u - a) / (b - a));
  const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const eo = (x) => 1 - Math.pow(1 - x, 3);
  const lerp = (a, b, f) => a + (b - a) * f;
  const fmt = (n, d = 0) => Number(n).toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  function txt(g, s, x, y, o) {
    o = o || {};
    g.font = (o.italic ? 'italic ' : '') + (o.w || 500) + ' ' + (o.size || 20) + 'px ' + (o.serif ? SERIF : SANS);
    g.fillStyle = o.color || C.ink;
    g.textAlign = o.align || 'left';
    g.textBaseline = o.base || 'alphabetic';
    g.globalAlpha = o.alpha == null ? 1 : clamp(o.alpha);
    g.fillText(s, x, y);
    g.globalAlpha = 1;
  }
  function line(g, x0, y0, x1, y1, col, w, dash, a) {
    g.strokeStyle = col; g.lineWidth = w || 1; g.globalAlpha = a == null ? 1 : clamp(a);
    g.setLineDash(dash || []); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  }
  function dot(g, x, y, r, col, a) { g.fillStyle = col; g.globalAlpha = a == null ? 1 : clamp(a); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1; }
  function ring(g, x, y, r, col, w, a) { g.strokeStyle = col; g.lineWidth = w || 1.5; g.globalAlpha = a == null ? 1 : clamp(a); g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.globalAlpha = 1; }
  // a plot box: data (xa..xb, ya..yb) onto pixels (x0..x1, y0..y1); y0 is the bottom
  function box(x0, x1, y0, y1, xa, xb, ya, yb, logx) {
    const lx = logx ? Math.log10 : (v) => v;
    const A = lx(xa), B = lx(xb);
    return { x0, x1, y0, y1, xa, xb, ya, yb, X: (v) => x0 + (lx(v) - A) / (B - A) * (x1 - x0), Y: (v) => y0 + (v - ya) / (yb - ya) * (y1 - y0) };
  }
  function niceStep(range, n) {
    const raw = range / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p;
  }
  function axes(g, b, o) {
    o = o || {};
    const a = o.alpha == null ? 1 : o.alpha;
    line(g, b.x0, b.y0, b.x1, b.y0, '#ffffff40', 1, null, a);
    line(g, b.x0, b.y0, b.x0, b.y1, '#ffffff40', 1, null, a);
    if (o.xt !== false) {
      const st = o.xstep || niceStep(b.xb - b.xa, 6);
      for (let v = Math.ceil(b.xa / st) * st; v <= b.xb + 1e-9; v += st) {
        const x = b.X(v); line(g, x, b.y0, x, b.y0 + 6, '#ffffff40', 1, null, a);
        txt(g, o.xf ? o.xf(v) : fmt(v), x, b.y0 + 24, { size: 14, color: C.dim, align: 'center', alpha: a });
        if (o.grid) line(g, x, b.y0, x, b.y1, C.grid, 1, null, a);
      }
    }
    if (o.yt !== false) {
      const st = o.ystep || niceStep(b.yb - b.ya, 5);
      for (let v0 = Math.ceil(b.ya / st) * st; v0 <= b.yb + 1e-9; v0 += st) {
        const v = Math.abs(v0) < 1e-9 ? 0 : v0, y = b.Y(v); line(g, b.x0 - 6, y, b.x0, y, '#ffffff40', 1, null, a);
        txt(g, o.yf ? o.yf(v) : fmt(v), b.x0 - 10, y + 5, { size: 14, color: C.dim, align: 'right', alpha: a });
        if (o.grid) line(g, b.x0, y, b.x1, y, C.grid, 1, null, a);
      }
    }
    if (o.xl) txt(g, o.xl, b.x1, b.y0 - 10, { size: 16, color: C.soft, align: 'right', alpha: a, serif: true, italic: true });
    if (o.yl) txt(g, o.yl, b.x0 + 10, b.y1 + 16, { size: 16, color: C.soft, alpha: a, serif: true, italic: true });
  }
  function path(g, pts, col, w, a) { // pts: flat [x, y, x, y, ...]
    if (pts.length < 4) return;
    g.strokeStyle = col; g.lineWidth = w || 2; g.globalAlpha = a == null ? 1 : clamp(a); g.lineJoin = 'round';
    g.beginPath(); g.moveTo(pts[0], pts[1]);
    for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
    g.stroke(); g.globalAlpha = 1;
  }
  function panel(g, x, y, w, h, a) { g.globalAlpha = a == null ? 1 : clamp(a); g.fillStyle = '#071510e6'; g.strokeStyle = '#ffffff1a'; g.lineWidth = 1; g.beginPath(); g.roundRect(x, y, w, h, 12); g.fill(); g.stroke(); g.globalAlpha = 1; }

  // ---------- the numbers behind the pictures (worked out once, on demand) ----------
  let D = null;
  function data() {
    if (D) return D;
    const MAXN = 1000000;
    const primes = R.sieve(MAXN);
    const piCum = new Int32Array(MAXN + 1);
    for (let n = 2, j = 0, c = 0; n <= MAXN; n++) { if (primes[j] === n) { c++; j++; } piCum[n] = c; }
    const spf = new Uint16Array(101);
    for (let n = 2; n <= 100; n++) for (const p of primes) if (n % p === 0) { spf[n] = p; break; }
    const Hn = new Float64Array(100001); for (let n = 1; n <= 100000; n++) Hn[n] = Hn[n - 1] + 1 / n;
    const zeros = R.zeros(1450);
    const DT = 0.02, curve = [], Zs = [];
    for (let t = 0; t <= 56.0001; t += DT) { const z = R.zeta(0.5, t); curve.push(z[0], z[1]); Zs.push(R.Z(t)); }
    // normalised gaps between neighbouring zeros
    const gaps = [];
    for (let i = 0; i + 1 < zeros.length; i++) gaps.push((zeros[i + 1] - zeros[i]) * Math.log(zeros[i] / (2 * Math.PI)) / (2 * Math.PI));
    // prime powers up to 60 with their weights ln p, for the staircase psi(x)
    const pp = [];
    for (const p of primes) { if (p > 60) break; for (let q = p; q <= 60; q *= p) pp.push([q, Math.log(p)]); }
    pp.sort((a, b) => a[0] - b[0]);
    return (D = { primes, piCum, spf, Hn, zeros, DT, curve: Float64Array.from(curve), Zs: Float64Array.from(Zs), gaps, pp });
  }

  // ---------- the zeta landscape, coloured in a worker ----------
  const LAND = { s0: -10, s1: 6, t0: -6, t1: 56, pxu: 28 };
  let land = null, landProgress = 0, landAsked = false, onLand = null;
  function askLand() {
    if (landAsked || !window.Worker) return; landAsked = true;
    try {
      const wk = new Worker(new URL('rh-colour-worker.js?v=1', SCRIPT_SRC || location.href));
      wk.onmessage = (e) => {
        if (e.data.progress != null) { landProgress = e.data.progress; if (onLand) onLand(); return; }
        const { w, h, buf } = e.data, cv = document.createElement('canvas');
        cv.width = w; cv.height = h; cv.getContext('2d').putImageData(new ImageData(buf, w, h), 0, 0);
        land = cv; wk.terminate(); if (onLand) onLand();
      };
      wk.postMessage(LAND);
    } catch (e) { /* no landscape: the scene says so */ }
  }
  const SCRIPT_SRC = document.currentScript && document.currentScript.src;

  // ---------- scenes ----------
  const P4 = [[2, C.coral], [3, C.sky], [5, C.violet], [7, C.gold]];
  const SCENES = [
    { title: 'Counting primes', eq: '\\pi(x) = \\#\\{\\,p \\le x : p \\text{ prime}\\,\\}', at: 'tr', from: 0.5,
      caps: ['A prime is a whole number bigger than 1 whose only factors are 1 and itself.',
        'To find them, write out the numbers and cross off every multiple of 2…',
        '…then every multiple of 3, then of 5, then of 7. Whatever survives is prime.',
        'Below 100, exactly 25 numbers survive.',
        'Now walk along the number line and count. Each prime lifts the count by one step.',
        'This staircase is π(x), the number of primes up to x. Its steps come at irregular, unpredictable places.',
        'The question behind the Riemann Hypothesis is simple to ask: what shape is this staircase?'],
      draw(g, u) {
        const d = data(), cell = 50, gx = 90, gy = 135;
        const win = { 2: [0.1, 0.2], 3: [0.2, 0.28], 5: [0.28, 0.34], 7: [0.34, 0.39] };
        const cursor = 100 * ease(seg(u, 0.5, 0.93));
        for (let n = 1; n <= 100; n++) {
          const i = n - 1, x = gx + (i % 10) * cell + cell / 2, y = gy + Math.floor(i / 10) * cell + cell / 2;
          const appear = eo(seg(u, (i % 10) * 0.004 + Math.floor(i / 10) * 0.004, 0.06 + (i % 10) * 0.004 + Math.floor(i / 10) * 0.004));
          let col = C.soft, alpha = appear, fill = null;
          if (n === 1) alpha *= 0.35;
          const p = d.spf[n];
          if (n > 1 && p && p !== n && p <= 7) {
            const w = win[p], multiples = Math.floor(100 / p) - 1, k = n / p - 2;
            const tc = w[0] + (w[1] - w[0]) * (0.18 + 0.75 * k / Math.max(1, multiples));
            const f = seg(u, tc, tc + 0.012);
            if (f > 0) {
              const pc = P4.find((q) => q[0] === p)[1];
              alpha *= 1 - 0.72 * f;
              line(g, x - 15, y + 13, lerp(x - 15, x + 15, f), lerp(y + 13, y - 13, f), pc, 2, null, 0.85 * appear);
            }
          }
          const isP = n > 1 && d.spf[n] === n;
          if (isP && n <= 7) { const w = win[n]; const f = seg(u, w[0] - 0.02, w[0]); if (f > 0) ring(g, x, y, 19, P4.find((q) => q[0] === n)[1], 2, f); }
          if (isP) {
            const f = seg(u, 0.4 + n * 0.0006, 0.44 + n * 0.0006);
            if (f > 0) fill = f;
            if (cursor >= n && cursor < n + 3.5) { const pulse = 1 - (cursor - n) / 3.5; dot(g, x, y, 22 + 6 * pulse, C.lime, 0.28 * pulse); }
          }
          if (fill) { dot(g, x, y, 18, C.lime, 0.16 * fill); col = C.lime; }
          txt(g, String(n), x, y + 7, { size: 20, w: isP && fill ? 600 : 400, color: col, align: 'center', alpha });
        }
        const cnt = seg(u, 0.44, 0.48);
        if (cnt > 0) txt(g, '25 primes below 100', gx + 250, gy + 530, { size: 22, color: C.lime, align: 'center', alpha: cnt * (1 - seg(u, 0.93, 1)) });
        // the staircase
        const a = seg(u, 0.46, 0.52);
        if (a > 0) {
          const b = box(700, 1200, 600, 190, 0, 100, 0, 27);
          axes(g, b, { alpha: a, xstep: 20, ystep: 5, xl: 'x', yl: 'π(x)' });
          const pts = [b.X(0), b.Y(0)];
          let c = 0;
          for (const p of d.primes) { if (p > cursor) break; pts.push(b.X(p), b.Y(c)); c++; pts.push(b.X(p), b.Y(c)); }
          pts.push(b.X(cursor), b.Y(c));
          path(g, pts, C.lime, 2.5, a);
          if (cursor > 0) {
            dot(g, b.X(cursor), b.Y(c), 5, '#fff', a);
            txt(g, 'π(' + Math.floor(cursor) + ') = ' + c, 1200, 170, { size: 30, w: 600, color: C.lime, align: 'right', alpha: a, serif: true });
          }
        }
      } },

    { title: "Gauss's guess", eq: '\\pi(x) \\approx \\operatorname{Li}(x) = \\int_2^x \\frac{dt}{\\ln t}', at: 'br2', from: 0.62,
      caps: ['Zoom out, and something surprising happens.',
        'Up to a hundred thousand, the staircase stops looking random and turns into a smooth curve.',
        'As a teenager in the 1790s, Gauss noticed that near x, about one number in every ln x is prime.',
        'That suggests π(x) ≈ x / ln x, the coral curve. It has the right shape, but it lags behind.',
        'Adding up that density, 1 / ln t, gives a far better guess: the logarithmic integral Li(x), in gold.',
        'At one million, π(x) = 78,498 while Li(x) ≈ 78,627. The error is tiny compared with x.',
        'How big can that error ever get? That is exactly what the Riemann Hypothesis predicts.'],
      draw(g, u) {
        const d = data();
        const N = 100 * Math.pow(10, 3 * ease(seg(u, 0.08, 0.7)));
        const ymax = R.Li(N) * 1.14;
        const b = box(150, 1180, 620, 120, 0, N, 0, ymax);
        axes(g, b, { grid: true, xl: 'x', yl: 'π(x)' });
        const pts = [b.X(0), b.Y(0)];
        if (N < 2500) {
          let c = 0;
          for (const p of d.primes) { if (p > N) break; pts.push(b.X(p), b.Y(c)); c++; pts.push(b.X(p), b.Y(c)); }
          pts.push(b.X(N), b.Y(c));
        } else {
          for (let px = 0; px <= 1030; px += 1.5) { const x = N * px / 1030; pts.push(150 + px, b.Y(d.piCum[Math.floor(x)])); }
        }
        const a1 = seg(u, 0.4, 0.47), a2 = seg(u, 0.56, 0.63);
        const curve = (f, col, a) => { const q = []; for (let px = 0; px <= 1030; px += 4) { const x = Math.max(2.01, N * px / 1030); q.push(150 + px, b.Y(f(x))); } path(g, q, col, 2, a); };
        if (a1 > 0) curve((x) => x / Math.log(x), C.coral, a1);
        if (a2 > 0) curve(R.Li, C.gold, a2);
        path(g, pts, C.lime, 2.6);
        panel(g, 190, 140, 330, 160, 0.95);
        const P = d.piCum[Math.floor(N)];
        txt(g, 'x = ' + fmt(Math.floor(N)), 212, 176, { size: 22, w: 600 });
        txt(g, 'π(x) = ' + fmt(P), 212, 210, { size: 20, color: C.lime });
        txt(g, 'x / ln x ≈ ' + fmt(N / Math.log(N)), 212, 240, { size: 20, color: C.coral, alpha: 0.25 + 0.75 * a1 });
        txt(g, 'Li(x) ≈ ' + fmt(R.Li(N)), 212, 270, { size: 20, color: C.gold, alpha: 0.25 + 0.75 * a2 });
      } },

    { title: 'Infinite sums', eq: '\\zeta(s) = 1 + \\frac{1}{2^s} + \\frac{1}{3^s} + \\cdots = \\sum_{n=1}^{\\infty} \\frac{1}{n^s}', at: 'bc', from: 0.62,
      caps: ['To understand primes, Euler studied sums over all the whole numbers.',
        'Add 1 + ½ + ⅓ + ¼ + … This harmonic series grows forever, but painfully slowly, like ln n.',
        'Square the denominators instead, 1 + ¼ + ⅑ + …, and the total settles down.',
        'In 1734 Euler proved the limit is π² / 6 = 1.6449…: a circle constant hiding in the whole numbers.',
        'For any power s, write ζ(s) = 1 + 1/2ˢ + 1/3ˢ + … This is the zeta function.',
        'It converges whenever s is bigger than 1, and blows up as s comes down to 1.'],
      draw(g, u) {
        const d = data();
        const seq = (y, n, scale, sq, label, col1, col2, a) => {
          let x = 150;
          const shown = Math.min(n, 240);
          for (let k = 1; k <= shown; k++) {
            const wv = (sq ? 1 / (k * k) : 1 / k) * scale;
            g.fillStyle = k % 2 ? col1 : col2; g.globalAlpha = a * (k === n ? 1 : 0.85);
            g.fillRect(x, y, Math.max(0.6, wv - (wv > 3 ? 1 : 0)), 44);
            x += wv;
          }
          let tail = 0;
          if (n > shown) { tail = sq ? (1 / shown - 1 / n) : (d.Hn[Math.min(n, 100000)] - d.Hn[shown]); g.fillStyle = col2; g.globalAlpha = a * 0.6; g.fillRect(x, y, tail * scale, 44); x += tail * scale; }
          g.globalAlpha = 1;
          txt(g, label, 150, y - 16, { size: 20, color: C.soft, alpha: a, serif: true, italic: true });
          return x;
        };
        // harmonic
        const nh = Math.max(1, Math.floor(Math.exp(11.4 * ease(seg(u, 0.06, 0.42)))));
        const ah = seg(u, 0.02, 0.08);
        const bh = box(150, 1110, 300, 300, 0, 12, 0, 1);
        axes(g, bh, { yt: false, xstep: 1, alpha: ah });
        const xe = seq(235, nh, 80, false, '1 + 1/2 + 1/3 + 1/4 + …', C.coral, '#c96a5a', ah);
        txt(g, 'n = ' + fmt(nh) + '   sum = ' + d.Hn[Math.min(nh, 100000)].toFixed(3), Math.min(xe + 14, 900), 265, { size: 20, w: 600, color: C.coral, alpha: ah });
        // Basel
        const nb = Math.max(1, Math.floor(Math.exp(6.2 * ease(seg(u, 0.4, 0.72)))));
        const ab = seg(u, 0.38, 0.44);
        if (ab > 0) {
          const bb = box(150, 1140, 580, 580, 0, 1.8, 0, 1);
          axes(g, bb, { yt: false, xstep: 0.2, xf: (v) => v.toFixed(1), alpha: ab });
          let s = 0; for (let k = 1; k <= nb; k++) s += 1 / (k * k);
          const xe2 = seq(515, nb, 550, true, '1 + 1/4 + 1/9 + 1/16 + …', C.lime, '#9fb86a', ab);
          const am = seg(u, 0.55, 0.62), xm = bb.X(Math.PI * Math.PI / 6);
          line(g, xm, 470, xm, 585, C.gold, 2, [6, 6], am);
          txt(g, 'π²/6 = 1.6449…', xm, 456, { size: 22, w: 600, color: C.gold, align: 'center', alpha: am });
          txt(g, 'n = ' + fmt(nb) + '   sum = ' + s.toFixed(4), 150, 640, { size: 20, w: 600, color: C.lime, alpha: ab });
          void xe2;
        }
      } },

    { title: "Euler's golden key", eq: '\\zeta(s) = \\prod_{p \\text{ prime}} \\frac{1}{1 - p^{-s}}', at: 'tr', from: 0.8,
      caps: ['Here is ζ(s) drawn as bars: the n-th bar has height 1/nˢ.',
        'Multiply by (1 − 1/2ˢ). That takes away 1/2ˢ + 1/4ˢ + 1/6ˢ + …: every even bar disappears.',
        'Multiply by (1 − 1/3ˢ): the multiples of 3 that are left disappear too.',
        'Then 5, then 7. Each prime removes exactly the bars whose smallest prime factor it is.',
        'Go through every prime, and only the first bar, 1, survives.',
        'So ζ(s) multiplied by (1 − p⁻ˢ) for every prime p is exactly 1.',
        "That is Euler's product: ζ is built from the primes alone. Every fact about ζ is a fact about primes."],
      draw(g, u) {
        const d = data();
        const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37];
        const win = (p) => { const i = PR.indexOf(p); if (i < 4) return [[0.12, 0.27], [0.27, 0.39], [0.39, 0.48], [0.48, 0.56]][i]; const a = 0.56 + (i - 4) * 0.025; return [a, a + 0.045]; };
        const colOf = (p) => (P4.find((q) => q[0] === p) || [0, C.mint])[1];
        const spf = (n) => { for (const p of PR) if (n % p === 0) return p; return n; };
        const base = 620, x0 = 112, step = 26.6;
        g.save(); g.beginPath(); g.rect(0, 0, W, base); g.clip();
        for (let n = 1; n <= 40; n++) {
          const h = 360 * Math.pow(n, -0.55), x = x0 + (n - 1) * step;
          let dy = 0, a = eo(seg(u, n * 0.002, 0.05 + n * 0.002)), col = n === 1 ? C.lime : C.soft;
          if (n > 1) {
            const p = spf(n), w = win(p), f1 = seg(u, w[0], w[0] + (w[1] - w[0]) * 0.35), f2 = seg(u, w[0] + (w[1] - w[0]) * 0.35, w[1]);
            if (f1 > 0) col = colOf(p);
            dy = 260 * f2 * f2; a *= 1 - f2;
          }
          if (n === 1 && u > 0.78) col = C.gold;
          if (a <= 0.01) continue;
          g.globalAlpha = a; g.fillStyle = col; g.fillRect(x, base - h + dy, 17, h); g.globalAlpha = 1;
        }
        g.restore();
        line(g, 100, base, 1180, base, '#ffffff30', 1);
        for (let n = 1; n <= 40; n++) {
          let a = eo(seg(u, n * 0.002, 0.05 + n * 0.002));
          if (n > 1) { const w = win(spf(n)); a *= 1 - seg(u, w[0] + (w[1] - w[0]) * 0.35, w[1]); }
          if (a > 0.01) txt(g, String(n), x0 + (n - 1) * step + 8.5, base + 24, { size: 13, color: C.dim, align: 'center', alpha: a });
        }
        // the product so far
        let s = 'ζ(s)', live = null;
        for (const p of PR) { const w = win(p); if (u >= w[0]) { if (p <= 7) s += ' (1 − 1/' + p + 'ˢ)'; else if (!s.endsWith('…')) s += ' …'; live = p; } }
        txt(g, s, 112, 112, { size: 26, color: C.ink, serif: true });
        const sw = g.measureText(s).width;
        if (live && u < 0.75) txt(g, 'removing multiples of ' + live, 112, 150, { size: 20, w: 600, color: colOf(live) });
        const fin = seg(u, 0.78, 0.84);
        if (fin > 0) { txt(g, '= 1', 112 + sw + 20, 112, { size: 30, w: 600, color: C.gold, alpha: fin, serif: true }); txt(g, 'only 1 is left', 160, 250, { size: 22, w: 600, color: C.gold, alpha: fin }); }
      } },

    { title: 'Spinning arrows', eq: 'n^{-s} = n^{-\\sigma}\\, e^{-it\\ln n}, \\quad s = \\sigma + it', at: 'tr', from: 0.06,
      caps: ['Riemann’s great leap, in 1859, was to let s be a complex number: s = σ + it.',
        'Then each term n⁻ˢ is an arrow. Its length is n^(−σ), and it turns through an angle of −t ln n.',
        'Chain the arrows tip to tail. With s = 2 they all point the same way, and the chain ends at π²/6.',
        'Raise t, and the chain curls into a spiral, but it still homes in on one point: ζ(s), in gold.',
        'Now slide σ down to 1. The arrows shrink too slowly, and the chain circles the gold point for ever.',
        'Below 1 it spirals outwards. The sum means nothing here, yet the gold point is still there.',
        'That gold point is the value of ζ(s) that the sum cannot reach. Where does it come from?'],
      draw(g, u) {
        let sg = 2, t = 0;
        t = 7 * ease(seg(u, 0.24, 0.5));
        sg = 2 - ease(seg(u, 0.52, 0.72)) - 0.5 * ease(seg(u, 0.74, 0.92));
        const N = Math.max(1, Math.floor(1 + 399 * ease(seg(u, 0.03, 0.22))));
        const P = new Float64Array(2 * (N + 1));
        let re = 0, im = 0, mnx = 0, mxx = 0, mny = 0, mxy = 0;
        for (let n = 1; n <= N; n++) {
          const m = Math.pow(n, -sg), a = -t * Math.log(n);
          re += m * Math.cos(a); im += m * Math.sin(a);
          P[2 * n] = re; P[2 * n + 1] = im;
          if (re < mnx) mnx = re; if (re > mxx) mxx = re; if (im < mny) mny = im; if (im > mxy) mxy = im;
        }
        const z = R.zeta(sg, t);
        mnx = Math.min(mnx, z[0]); mxx = Math.max(mxx, z[0]); mny = Math.min(mny, z[1]); mxy = Math.max(mxy, z[1]);
        const k = Math.min(1000 / Math.max(0.6, mxx - mnx), 520 / Math.max(0.6, mxy - mny), 420);
        const cx = 640 - (mnx + mxx) / 2 * k, cy = 390 + (mny + mxy) / 2 * k;
        const X = (v) => cx + v * k, Y = (v) => cy - v * k;
        line(g, 40, Y(0), 1240, Y(0), '#ffffff22', 1); line(g, X(0), 110, X(0), 700, '#ffffff22', 1);
        txt(g, 'Re', 1236, Y(0) - 8, { size: 15, color: C.dim, align: 'right' });
        txt(g, 'Im', X(0) + 8, 126, { size: 15, color: C.dim });
        // the tail as a thin line, the first arrows drawn as arrows
        const tail = [];
        for (let n = 24; n <= N; n++) tail.push(X(P[2 * n]), Y(P[2 * n + 1]));
        path(g, tail, C.mint, 1.4, 0.75);
        for (let n = 1; n <= Math.min(N, 24); n++) {
          const xa = X(P[2 * n - 2]), ya = Y(P[2 * n - 1]), xb = X(P[2 * n]), yb = Y(P[2 * n + 1]);
          const L = Math.hypot(xb - xa, yb - ya);
          const col = n === 1 ? C.lime : n < 6 ? '#cfe9a0' : C.mint;
          line(g, xa, ya, xb, yb, col, n < 6 ? 2.6 : 1.8);
          if (L > 10) {
            const an = Math.atan2(yb - ya, xb - xa), hl = Math.min(12, L * 0.35);
            g.fillStyle = col; g.beginPath(); g.moveTo(xb, yb);
            g.lineTo(xb - hl * Math.cos(an - 0.4), yb - hl * Math.sin(an - 0.4)); g.lineTo(xb - hl * Math.cos(an + 0.4), yb - hl * Math.sin(an + 0.4)); g.fill();
          }
        }
        dot(g, X(P[2 * N]), Y(P[2 * N + 1]), 4, '#fff');
        if (isFinite(z[0])) { ring(g, X(z[0]), Y(z[1]), 11, C.gold, 2.5); dot(g, X(z[0]), Y(z[1]), 3, C.gold); }
        panel(g, 40, 560, 380, 126, 0.95);
        txt(g, 's = ' + sg.toFixed(2) + (t >= 0 ? ' + ' : ' − ') + Math.abs(t).toFixed(2) + 'i', 62, 598, { size: 24, w: 600, color: C.ink });
        txt(g, 'arrows chained: ' + N, 62, 630, { size: 18, color: C.mint });
        if (isFinite(z[0])) txt(g, 'ζ(s) = ' + z[0].toFixed(3) + (z[1] >= 0 ? ' + ' : ' − ') + Math.abs(z[1]).toFixed(3) + 'i', 62, 660, { size: 18, color: C.gold });
        const zone = sg > 1.001 ? 'σ > 1: the chain converges' : sg > 0.999 ? 'σ = 1: it circles for ever' : 'σ < 1: it spirals away';
        txt(g, zone, 1240, 676, { size: 20, w: 600, color: sg > 1.001 ? C.lime : C.coral, align: 'right', alpha: seg(u, 0.2, 0.25) });
      } },

    { title: 'Continuing the map', eq: '\\zeta(s) = \\frac{1}{1 - 2^{1-s}} \\left(1 - \\frac{1}{2^s} + \\frac{1}{3^s} - \\frac{1}{4^s} + \\cdots\\right)', at: 'tc', from: 0.16, to: 0.42,
      caps: ['Colour every point s by the direction ζ(s) points in, with rings that show its size. Right of the line σ = 1, the sum works.',
        'But ζ is so rigid that there is only one smooth way to continue it. Here it is, across the whole plane.',
        'The bright point at s = 1 is a pole: there ζ(s) shoots off to infinity.',
        'Every colour meets at −2, −4, −6, …: the trivial zeros, where ζ(s) = 0.',
        'Between σ = 0 and σ = 1 lies the critical strip. Let’s travel up it.',
        'At height 14.13 all the colours meet again: a zero. Then at 21.02, 25.01, 30.42…',
        'Every one of them sits exactly on the line σ = ½.'],
      draw(g, u) {
        askLand();
        const d = data(), k = 80, sc = -2;
        const tc = 48 * ease(seg(u, 0.5, 0.94));
        const X = (s) => 640 + (s - sc) * k, Y = (t) => 360 - (t - tc) * k;
        if (!land) {
          txt(g, 'Drawing the landscape of ζ…', 640, 340, { size: 24, w: 600, color: C.soft, align: 'center' });
          g.fillStyle = '#ffffff1a'; g.fillRect(440, 370, 400, 6); g.fillStyle = C.lime; g.fillRect(440, 370, 400 * landProgress, 6);
          return;
        }
        const reveal = ease(seg(u, 0.14, 0.36));
        const left = lerp(X(1), 0, reveal);
        const top = tc + 360 / k, pxu = LAND.pxu;
        const sy = (LAND.t1 - top) * pxu, sh = (720 / k) * pxu;
        g.save(); g.beginPath(); g.rect(left, 0, 1280 - left, 720); g.clip();
        g.imageSmoothingEnabled = true;
        g.drawImage(land, 0, sy, (LAND.s1 - LAND.s0) * pxu, sh, X(LAND.s0), 0, (LAND.s1 - LAND.s0) * k, 720);
        g.restore();
        if (reveal < 1) {
          txt(g, 'the sum diverges here', left / 2, 360, { size: 22, color: C.dim, align: 'center', alpha: 1 - reveal * 2 });
          line(g, left, 0, left, 720, '#fff', 2, null, 0.8);
        }
        const a0 = 1 - seg(u, 0.36, 0.42);
        if (a0 > 0) txt(g, 'σ = 1', X(1) + 10, 690, { size: 18, w: 600, color: '#fff', alpha: a0 });
        // axes
        line(g, 0, Y(0), 1280, Y(0), '#ffffffaa', 1, null, 0.5);
        // pole
        const ap = seg(u, 0.25, 0.3) * (1 - seg(u, 0.55, 0.62));
        if (ap > 0) { ring(g, X(1), Y(0), 16, '#fff', 2, ap); txt(g, 'pole at s = 1', X(1) + 24, Y(0) - 18, { size: 18, w: 600, color: '#fff', alpha: ap }); }
        const at = seg(u, 0.31, 0.36) * (1 - seg(u, 0.55, 0.62));
        if (at > 0) for (let n = 2; n <= 8; n += 2) { ring(g, X(-n), Y(0), 9, '#fff', 2, at); txt(g, '−' + n, X(-n), Y(0) + 32, { size: 18, w: 600, color: '#fff', align: 'center', alpha: at }); }
        if (at > 0) txt(g, 'trivial zeros', X(-5), Y(0) - 24, { size: 18, w: 600, color: '#fff', align: 'center', alpha: at });
        const as = seg(u, 0.42, 0.48);
        if (as > 0) {
          line(g, X(0), 0, X(0), 720, '#fff', 1.5, [8, 8], as * 0.8);
          line(g, X(1), 0, X(1), 720, '#fff', 1.5, [8, 8], as * 0.8);
          line(g, X(0.5), 0, X(0.5), 720, C.lime, 2, null, as * 0.9);
          txt(g, 'σ = ½', X(0.5) + 10, 36, { size: 18, w: 600, color: C.lime, alpha: as });
          for (const z of d.zeros) {
            if (z > 56) break;
            const y = Y(z); if (y < -20 || y > 740) continue;
            const az = as * clamp((tc + 3 - z) / 1.5);
            if (az <= 0) continue;
            ring(g, X(0.5), y, 10, '#fff', 2.5, az); dot(g, X(0.5), y, 3, '#fff', az);
            panel(g, X(0.5) + 20, y - 16, 128, 32, az * 0.9);
            txt(g, '½ + ' + z.toFixed(2) + 'i', X(0.5) + 32, y + 7, { size: 18, w: 600, color: C.lime, alpha: az });
          }
          txt(g, 'height t = ' + tc.toFixed(1), 1250, 700, { size: 18, color: '#fff', align: 'right', alpha: as });
        }
      } },

    { title: 'The critical line', eq: '\\zeta\\left(\\tfrac12 + it\\right) = 0 \\ \\text{ at } \\ t = 14.1347\\ldots,\\ 21.0220\\ldots,\\ 25.0108\\ldots', at: 'tc', from: 0.1,
      caps: ['Ride up the line s = ½ + it and watch where ζ(s) goes.',
        'The value traces a looping path. Each time it passes through 0, we have found a zero.',
        'The first comes at t = 14.1347…, then 21.0220…, then 25.0108…',
        'On the right is Hardy’s function Z(t). It is real, and its size equals |ζ(½ + it)|, so its sign changes are the zeros.',
        'Each time Z crosses the axis, the path on the left passes through the origin.',
        'Up to height 50 there are ten zeros, and every one is exactly on the line.'],
      draw(g, u) {
        const d = data();
        const T = 50 * seg(u, 0.04, 0.96), n = Math.floor(T / d.DT);
        const k = 104, ox = 268, oy = 400;
        const X = (v) => ox + v * k, Y = (v) => oy - v * k;
        line(g, 60, oy, 660, oy, '#ffffff22', 1); line(g, ox, 140, ox, 680, '#ffffff22', 1);
        for (let v = -1; v <= 3; v++) if (v) txt(g, String(v), X(v), oy + 20, { size: 13, color: C.dim, align: 'center' });
        txt(g, 'ζ(½ + it)', 70, 160, { size: 22, w: 600, color: C.mint, serif: true });
        // the whole path so far, faint, then the last stretch bright
        const pts = []; for (let i = 0; i <= n; i += 2) pts.push(X(d.curve[2 * i]), Y(d.curve[2 * i + 1]));
        path(g, pts, C.mint, 1.2, 0.35);
        const back = Math.floor(3 / d.DT);
        for (let j = Math.max(0, n - back); j < n; j += 6) {
          const e = Math.min(n, j + 6), q = [];
          for (let i = j; i <= e; i++) q.push(X(d.curve[2 * i]), Y(d.curve[2 * i + 1]));
          path(g, q, C.lime, 2.6, (j - (n - back)) / back);
        }
        if (n >= 0) dot(g, X(d.curve[2 * n]), Y(d.curve[2 * n + 1]), 5.5, '#fff');
        // pulses at the origin for each zero passed
        let found = 0, last = -9;
        for (const z of d.zeros) { if (z > T) break; found++; last = z; }
        const since = T - last;
        if (since < 1.6) { const f = since / 1.6; ring(g, ox, oy, 8 + 50 * f, C.gold, 3, 1 - f); }
        dot(g, ox, oy, 4, C.gold);
        txt(g, 'zeros found: ' + found, 70, 660, { size: 22, w: 600, color: C.gold });
        // Hardy's Z on the right
        const b = box(740, 1220, 400, 400, 0, 50, 0, 1);
        const sy = 52;
        line(g, 740, 400, 1220, 400, '#ffffff40', 1);
        for (let v = 0; v <= 50; v += 10) txt(g, String(v), b.X(v), 460, { size: 13, color: C.dim, align: 'center' });
        txt(g, 'Z(t)', 750, 170, { size: 22, w: 600, color: C.sky, serif: true });
        txt(g, 't', 1222, 388, { size: 16, color: C.soft, serif: true, italic: true, align: 'right' });
        const q = []; for (let i = 0; i <= n; i += 2) q.push(b.X(i * d.DT), 400 - d.Zs[i] * sy);
        path(g, q, C.sky, 2);
        if (n >= 0) dot(g, b.X(n * d.DT), 400 - d.Zs[n] * sy, 5, '#fff');
        let i = 0;
        for (const z of d.zeros) {
          if (z > T) break;
          dot(g, b.X(z), 400, 4, C.gold);
          if (i < 3) txt(g, z.toFixed(2), b.X(z), i % 2 ? 380 : 432, { size: 14, w: 600, color: C.gold, align: 'center' });
          i++;
        }
      } },

    { title: 'The hypothesis', eq: '\\xi(s) = \\xi(1-s)', at: 'tl', from: 0.3, to: 0.62,
      caps: ['Riemann proved that the zeros in the strip come in mirror images.',
        'ζ of the conjugate is the conjugate of ζ, so the zeros reflect across the real axis.',
        'His functional equation, ξ(s) = ξ(1 − s), reflects them across the line σ = ½ as well.',
        'So if a zero ever strayed off the line, say at 0.8 + 29i, it would bring three partners: 0.8 − 29i, 0.2 + 29i and 0.2 − 29i.',
        'The Riemann Hypothesis says this never happens.',
        'Every non-trivial zero of ζ has real part exactly ½.'],
      draw(g, u) {
        const d = data();
        const X = (s) => 300 + (s + 1) * 230, Y = (t) => 380 - t * 6.4;
        const a0 = seg(u, 0, 0.06);
        g.globalAlpha = a0; g.fillStyle = '#dcef9f10'; g.fillRect(X(0), 70, X(1) - X(0), 620); g.globalAlpha = 1;
        line(g, X(0), 70, X(0), 690, '#ffffff66', 1.5, [6, 6], a0); line(g, X(1), 70, X(1), 690, '#ffffff66', 1.5, [6, 6], a0);
        line(g, X(-1), Y(0), X(2), Y(0), '#ffffff55', 1, null, a0);
        line(g, X(0.5), 70, X(0.5), 690, C.lime, 2, null, a0);
        txt(g, '0', X(0), Y(0) + 22, { size: 15, color: C.dim, align: 'center', alpha: a0 });
        txt(g, '1', X(1), Y(0) + 22, { size: 15, color: C.dim, align: 'center', alpha: a0 });
        txt(g, 'σ = ½', X(0.5), 62, { size: 18, w: 600, color: C.lime, align: 'center', alpha: a0 });
        txt(g, 'critical strip', X(1) + 16, 100, { size: 18, color: C.soft, alpha: a0 });
        let i = 0;
        for (const z of d.zeros) {
          if (z > 47) break;
          const f = seg(u, 0.02 + i * 0.012, 0.06 + i * 0.012); i++;
          dot(g, X(0.5), Y(z), 5, '#fff', f); dot(g, X(0.5), Y(-z), 5, '#fff', f);
        }
        // the real-axis mirror
        const m1 = seg(u, 0.18, 0.3) * (1 - seg(u, 0.4, 0.46));
        if (m1 > 0) {
          line(g, X(-0.8), Y(0), X(1.8), Y(0), C.sky, 3, null, m1);
          txt(g, 'mirror in the real axis', X(1.85), Y(0) + 6, { size: 20, w: 600, color: C.sky, alpha: m1 });
        }
        const m2 = seg(u, 0.3, 0.38) * (1 - seg(u, 0.46, 0.5));
        if (m2 > 0) txt(g, 'mirror in the line σ = ½', X(0.5), 712, { size: 20, w: 600, color: C.lime, align: 'center', alpha: m2 });
        // a zero off the line, and the partners it would bring
        const rho = [0.8, 29], a1 = seg(u, 0.46, 0.5);
        if (a1 > 0) {
          const fade = 1 - 0.65 * seg(u, 0.82, 0.88);
          const show = (sx, st, lab, f) => { if (f <= 0) return; dot(g, X(sx), Y(st), 7, C.coral, f * fade); ring(g, X(sx), Y(st), 13, C.coral, 2, f * fade); txt(g, lab, X(sx) + (sx > 0.5 ? 22 : -22), Y(st) + 7, { size: 22, w: 600, color: C.coral, align: sx > 0.5 ? 'left' : 'right', alpha: f * fade, serif: true }); };
          show(rho[0], rho[1], 'ρ = 0.8 + 29i ?', a1);
          const f2 = ease(seg(u, 0.52, 0.6));
          if (f2 > 0) { line(g, X(rho[0]), Y(rho[1]), X(rho[0]), Y(lerp(rho[1], -rho[1], f2)), C.coral, 1.5, [5, 5], 0.6 * fade); show(rho[0], lerp(rho[1], -rho[1], f2), f2 > 0.95 ? '0.8 − 29i' : '', 1); }
          const f3 = ease(seg(u, 0.6, 0.68));
          if (f3 > 0) { line(g, X(rho[0]), Y(rho[1]), X(lerp(rho[0], 1 - rho[0], f3)), Y(rho[1]), C.coral, 1.5, [5, 5], 0.6 * fade); show(lerp(rho[0], 1 - rho[0], f3), rho[1], f3 > 0.95 ? '0.2 + 29i' : '', 1); }
          const f4 = ease(seg(u, 0.68, 0.76));
          if (f4 > 0) { line(g, X(rho[0]), Y(-rho[1]), X(lerp(rho[0], 1 - rho[0], f4)), Y(-rho[1]), C.coral, 1.5, [5, 5], 0.6 * fade); show(lerp(rho[0], 1 - rho[0], f4), -rho[1], f4 > 0.95 ? '0.2 − 29i' : '', 1); }
          const x = seg(u, 0.82, 0.88);
          if (x > 0) for (const p of [[rho[0], rho[1]], [rho[0], -rho[1]], [1 - rho[0], rho[1]], [1 - rho[0], -rho[1]]]) {
            line(g, X(p[0]) - 14, Y(p[1]) - 14, X(p[0]) + 14, Y(p[1]) + 14, C.coral, 3, null, x);
            line(g, X(p[0]) + 14, Y(p[1]) - 14, X(p[0]) - 14, Y(p[1]) + 14, C.coral, 3, null, x);
          }
        }
        const fin = seg(u, 0.86, 0.92);
        if (fin > 0) {
          panel(g, 760, 520, 470, 130, fin);
          txt(g, 'The Riemann Hypothesis', 785, 560, { size: 20, w: 600, color: C.gold, alpha: fin });
          txt(g, 'Every non-trivial zero has', 785, 596, { size: 24, color: C.ink, alpha: fin, serif: true });
          txt(g, 'real part exactly ½.', 785, 628, { size: 24, color: C.lime, alpha: fin, serif: true });
        }
      } },

    { title: 'The music of the primes', eq: '\\psi(x) = x - \\sum_{\\rho} \\frac{x^{\\rho}}{\\rho} - \\ln 2\\pi - \\tfrac12 \\ln\\!\\left(1 - x^{-2}\\right)', at: 'tc', from: 0.14,
      caps: ['Why should the primes care where ζ is zero? Because of Riemann’s explicit formula.',
        'Count primes with weights: ψ(x) adds ln p for every prime power pᵏ up to x. Its jumps sit on the primes.',
        'The smooth main term of the formula is simply x. Now add one wave for each zero.',
        'The zero ½ + iγ gives a wave that wobbles like cos(γ ln x), with size about √x / γ.',
        'One zero, then two, then ten: corners start to appear.',
        'With hundreds of zeros the waves conspire to build the staircase, step by step, exactly at the primes.',
        'The primes are the music; the zeros are its notes.'],
      draw(g, u) {
        const d = data();
        const b = box(130, 1180, 520, 130, 1.5, 50, -2, 52);
        axes(g, b, { xstep: 10, ystep: 10, xl: 'x', yl: 'ψ(x)', grid: true });
        // true staircase
        const st = [b.X(1.5), b.Y(0)]; let s = 0;
        for (const [q, w] of d.pp) { if (q > 50) break; st.push(b.X(q), b.Y(s)); s += w; st.push(b.X(q), b.Y(s)); }
        st.push(b.X(50), b.Y(s));
        path(g, st, '#ffffff', 1.6, 0.45);
        const v = seg(u, 0.2, 0.92);
        const K = u < 0.2 ? 0 : Math.min(300, Math.max(1, Math.round(Math.pow(300, v))));
        const S = this._s || (this._s = { K: -1, pts: null });
        if (S.K !== K) {
          const pts = [];
          for (let i = 0; i <= 700; i++) { const x = 1.5 + 48.5 * i / 700; pts.push(b.X(x), b.Y(R.psiExplicit(x, d.zeros, K))); }
          S.K = K; S.pts = pts;
        }
        g.save(); g.beginPath(); g.rect(130, 110, 1050, 430); g.clip();
        path(g, S.pts, C.lime, 2.4);
        g.restore();
        panel(g, 190, 150, 300, 92);
        txt(g, 'zeros used: ' + K, 210, 186, { size: 24, w: 600, color: C.lime });
        txt(g, K ? 'newest: ½ + ' + d.zeros[K - 1].toFixed(3) + 'i' : 'just the main term x', 210, 220, { size: 18, color: C.gold });
        // the newest wave on its own
        const a = seg(u, 0.18, 0.24);
        if (K > 0 && a > 0) {
          const gm = d.zeros[K - 1], q = []; let mx = 0; const vals = [];
          for (let i = 0; i <= 500; i++) { const x = 1.5 + 48.5 * i / 500, L = Math.log(x); const w = -2 * Math.sqrt(x) * (0.5 * Math.cos(gm * L) + gm * Math.sin(gm * L)) / (0.25 + gm * gm); vals.push(w); mx = Math.max(mx, Math.abs(w)); }
          for (let i = 0; i <= 500; i++) q.push(b.X(1.5 + 48.5 * i / 500), 640 - vals[i] / mx * 42);
          line(g, 130, 640, 1180, 640, '#ffffff22', 1, null, a);
          path(g, q, C.gold, 1.6, a);
          txt(g, 'the wave from zero number ' + K + ' (enlarged)', 130, 708, { size: 16, color: C.gold, alpha: a });
        }
      } },

    { title: 'Why ½ matters', eq: '\\text{RH} \\iff \\left|\\pi(x) - \\operatorname{li}(x)\\right| \\le \\frac{\\sqrt{x}\\,\\ln x}{8\\pi} \\ \\text{ for all } x \\ge 2657', at: 'tc', from: 0.3,
      caps: ['A zero with real part β makes a wave of size about x to the power β.',
        'On the critical line β = ½, so every wave grows no faster than √x.',
        'In gold is the gap between Gauss’s guess and the truth, li(x) − π(x), for x up to a million, on a log scale.',
        'If RH is true, that gap stays inside the green band, √x ln x / 8π, for every x from 2657 on (Schoenfeld, 1976).',
        'One zero off the line, at 0.8 + 29i, would add the coral wave, of size x^0.8. It bursts straight out of the band.',
        'So RH says the primes are as regular as they could possibly be: the error is about √x and no bigger.'],
      draw(g, u) {
        const d = data();
        const b = box(150, 1180, 640, 140, 3000, 1000000, -600, 600, true);
        axes(g, b, { xt: false, ystep: 200 });
        for (const v of [3000, 10000, 30000, 100000, 300000, 1000000]) { txt(g, fmt(v), b.X(v), 664, { size: 14, color: C.dim, align: 'center' }); line(g, b.X(v), 640, b.X(v), 140, C.grid, 1); }
        line(g, 150, b.Y(0), 1180, b.Y(0), '#ffffff40', 1);
        const lg0 = Math.log10(3000), lg1 = 6;
        const at = (i, n) => Math.pow(10, lg0 + (lg1 - lg0) * i / n);
        // the band
        const e = ease(seg(u, 0.1, 0.4)), up = [], dn = [];
        for (let i = 0; i <= 300 * e; i++) { const x = at(i, 300), bd = Math.sqrt(x) * Math.log(x) / (8 * Math.PI); up.push(b.X(x), b.Y(bd)); dn.push(b.X(x), b.Y(-bd)); }
        if (up.length > 2) {
          g.globalAlpha = 0.14; g.fillStyle = C.lime; g.beginPath(); g.moveTo(up[0], up[1]);
          for (let i = 2; i < up.length; i += 2) g.lineTo(up[i], up[i + 1]);
          for (let i = dn.length - 2; i >= 0; i -= 2) g.lineTo(dn[i], dn[i + 1]);
          g.fill(); g.globalAlpha = 1;
          path(g, up, C.lime, 1.6, 0.9); path(g, dn, C.lime, 1.6, 0.9);
          txt(g, '± √x ln x / 8π', 1170, b.Y(560), { size: 18, w: 600, color: C.lime, align: 'right', alpha: seg(u, 0.35, 0.4) });
        }
        // the true gap
        const f = ease(seg(u, 0.32, 0.6)), q = [];
        for (let i = 0; i <= 900 * f; i++) { const x = at(i, 900); q.push(b.X(x), b.Y(R.li(x) - d.piCum[Math.floor(x)])); }
        path(g, q, C.gold, 2.2);
        if (f > 0.98) txt(g, 'li(x) − π(x) = ' + fmt(R.li(1e6) - d.piCum[1000000], 1) + ' at x = 10⁶', 1170, b.Y(120), { size: 18, w: 600, color: C.gold, align: 'right', alpha: seg(u, 0.6, 0.64) });
        // one zero off the line
        const h = ease(seg(u, 0.66, 0.9));
        if (h > 0) {
          const w = [], r = Math.hypot(0.8, 29);
          for (let i = 0; i <= 1600 * h; i++) { const x = at(i, 1600); w.push(b.X(x), b.Y(2 * Math.pow(x, 0.8) * Math.cos(29 * Math.log(x)) / r)); }
          g.save(); g.beginPath(); g.rect(150, 130, 1040, 520); g.clip(); path(g, w, C.coral, 1.5, 0.9); g.restore();
          txt(g, 'one zero at 0.8 + 29i', 170, 170, { size: 20, w: 600, color: C.coral });
        }
      } },

    { title: 'What is proven', eq: '\\zeta(1 + it) \\ne 0 \\ \\Longrightarrow\\ \\pi(x) \\sim \\frac{x}{\\ln x}', at: 'tr', from: 0.22, to: 0.5,
      caps: ['So what do we actually know?',
        'No zeros to the right of σ = 1: Euler’s product rules them out.',
        'None on the line σ = 1 itself: Hadamard and de la Vallée Poussin, 1896. That proves the Prime Number Theorem.',
        'Hardy, 1914: infinitely many zeros lie on the critical line.',
        'Selberg showed a positive proportion do; Levinson more than a third; Conrey more than two-fifths; and since 2020, more than five-twelfths.',
        'Computers have checked the first ten trillion zeros. Every one is on the line.',
        'But 41.7% is not 100%, and ten trillion is not infinity.',
        'The last step waited until November 2026: a proof by Levent Alpöge, working with Claude, checked line by line by computer.'],
      draw(g, u) {
        const d = data();
        const X = (s) => 100 + (s + 0.25) * 230, Y = (t) => 660 - t * 5.2;
        line(g, X(-0.25), Y(0), X(1.6), Y(0), '#ffffff55', 1);
        g.fillStyle = '#dcef9f'; g.globalAlpha = 0.1 * seg(u, 0.08, 0.14); g.fillRect(X(1), Y(100), X(1.6) - X(1), Y(0) - Y(100)); g.globalAlpha = 1;
        line(g, X(0), Y(0), X(0), Y(100), '#ffffff55', 1, [5, 5]);
        line(g, X(0.5), Y(0), X(0.5), Y(100), C.lime, 1.6);
        txt(g, '0', X(0), Y(0) + 22, { size: 14, color: C.dim, align: 'center' });
        txt(g, '½', X(0.5), Y(0) + 22, { size: 14, color: C.dim, align: 'center' });
        txt(g, '1', X(1), Y(0) + 22, { size: 14, color: C.dim, align: 'center' });
        for (const z of d.zeros) { if (z > 100) break; dot(g, X(0.5), Y(z), 3.2, '#fff', 0.9); }
        const a1 = seg(u, 0.08, 0.14);
        txt(g, 'no zeros', X(1.3), Y(70), { size: 18, w: 600, color: C.lime, align: 'center', alpha: a1 });
        txt(g, 'Euler 1737', X(1.3), Y(70) + 22, { size: 15, color: C.dim, align: 'center', alpha: a1 });
        const a2 = seg(u, 0.16, 0.22);
        if (a2 > 0) {
          line(g, X(1), Y(0), X(1), Y(100), C.gold, 3, null, a2);
          // the zero-free region (its width is drawn much larger than it really is)
          const q = []; for (let t = 0; t <= 100; t += 2) q.push(X(1 - 0.22 / Math.log(t + 3)), Y(t));
          path(g, q, C.gold, 1.4, a2 * 0.8);
          txt(g, 'none on σ = 1', X(1.3), Y(40), { size: 18, w: 600, color: C.gold, align: 'center', alpha: a2 });
          txt(g, '1896', X(1.3), Y(40) + 22, { size: 15, color: C.dim, align: 'center', alpha: a2 });
          txt(g, 'zero-free region (drawn wider)', X(0.98), Y(4), { size: 13, color: C.gold, align: 'right', alpha: a2 * 0.9 });
        }
        const a3 = seg(u, 0.3, 0.36);
        if (a3 > 0) { txt(g, 'infinitely many', X(0.5), Y(100) - 30, { size: 18, w: 600, color: C.lime, align: 'center', alpha: a3 }); txt(g, 'on this line: Hardy 1914', X(0.5), Y(100) - 8, { size: 15, color: C.dim, align: 'center', alpha: a3 }); }
        // the share of zeros proved to be on the line
        const rows = [['Selberg 1942', 0.02, 'some (> 0%)'], ['Levinson 1974', 0.3474, '> 34%'], ['Conrey 1989', 0.4077, '> 40%'], ['Pratt, Robles, Zaharescu, Zeindler 2020', 0.4172, '> 41.7%']];
        const bx = 640, bw = 560;
        const ah = seg(u, 0.4, 0.45);
        txt(g, 'Share of zeros proved to lie on the line', bx, 150, { size: 20, w: 600, color: C.ink, alpha: ah });
        rows.forEach((r, i) => {
          const f = ease(seg(u, 0.44 + i * 0.06, 0.5 + i * 0.06)), y = 190 + i * 62;
          if (f <= 0) return;
          txt(g, r[0], bx, y, { size: 16, color: C.soft, alpha: f });
          g.fillStyle = '#ffffff12'; g.fillRect(bx, y + 8, bw, 18);
          g.fillStyle = i === 3 ? C.lime : C.mint; g.globalAlpha = f; g.fillRect(bx, y + 8, bw * r[1] * f, 18); g.globalAlpha = 1;
          txt(g, r[2], bx + bw * r[1] * f + 10, y + 23, { size: 16, w: 600, color: i === 3 ? C.lime : C.mint, alpha: f });
        });
        const ag = seg(u, 0.68, 0.72);
        const fin = ease(seg(u, 0.88, 0.96));
        if (fin > 0) { g.fillStyle = C.gold; g.globalAlpha = 0.85; g.fillRect(bx, 190 + 4 * 62 + 8, bw * fin, 18); g.globalAlpha = 1; txt(g, '2026: proof announced, checked in Lean', bx + bw, 190 + 4 * 62, { size: 15, w: 600, color: C.gold, align: 'right', alpha: fin }); }
        if (ag > 0) { g.strokeStyle = C.gold; g.globalAlpha = ag; g.setLineDash([6, 6]); g.strokeRect(bx, 190 + 4 * 62 + 8, bw, 18); g.setLineDash([]); g.globalAlpha = 1; txt(g, 'RH: all of them (100%)', bx, 190 + 4 * 62, { size: 16, w: 600, color: C.gold, alpha: ag }); }
        const c = seg(u, 0.74, 0.9);
        if (c > 0) {
          panel(g, bx, 520, bw, 120, seg(u, 0.74, 0.77));
          txt(g, 'zeros checked by computer', bx + 22, 556, { size: 17, color: C.soft });
          txt(g, fmt(Math.round(1e13 * Math.pow(eo(c), 3))), bx + 22, 600, { size: 36, w: 600, color: C.lime });
          txt(g, 'Gourdon, 2004: all on the line', bx + 22, 628, { size: 15, color: C.dim });
        }
      } },

    { title: 'Zeros that repel', eq: 'p_{\\mathrm{GUE}}(s) \\approx \\frac{32}{\\pi^2}\\, s^2\\, e^{-4s^2/\\pi}', at: 'tr', from: 0.55,
      caps: ['Look at the gaps between neighbouring zeros, scaled so the average gap is 1.',
        'Here are the first thousand zeros, computed on this page as you watch.',
        'If the zeros were scattered at random, tiny gaps would be the most common: the dashed curve.',
        'Instead the zeros repel each other. Their gaps follow the gold curve…',
        '…the same curve that describes the energy levels of heavy atomic nuclei, from random matrix theory.',
        'Montgomery and Dyson noticed this over tea in 1972. It hints that the zeros are the energy levels of some hidden system.',
        'If that system were found, and shown to have real energies, RH would follow. That is the Hilbert–Pólya dream.'],
      draw(g, u) {
        const d = data();
        const n = Math.floor(d.gaps.length * ease(seg(u, 0.08, 0.7)));
        // the stream of zeros on the left
        const k = Math.max(0, n - 1), base = d.zeros[k] || 14;
        line(g, 130, 60, 130, 700, C.lime, 1.4, null, 0.7);
        for (let j = Math.max(0, k - 30); j < Math.min(d.zeros.length, k + 30); j++) {
          const y = 380 - (d.zeros[j] - base) * 44;
          if (y < 50 || y > 710) continue;
          dot(g, 130, y, j === k ? 6 : 3.5, j === k ? C.gold : '#fff', j <= k ? 1 : 0.25);
        }
        txt(g, 't = ' + base.toFixed(2), 150, 386, { size: 16, color: C.gold });
        txt(g, 'zero #' + (k + 1), 150, 408, { size: 14, color: C.dim });
        const b = box(340, 1200, 620, 150, 0, 3, 0, 1.05);
        axes(g, b, { xstep: 0.5, ystep: 0.2, xf: (v) => v.toFixed(1), yf: (v) => v.toFixed(1), xl: 'gap ÷ average gap' });
        const bins = new Float64Array(30);
        for (let i = 0; i < n; i++) { const j = Math.floor(d.gaps[i] / 0.1); if (j < 30) bins[j]++; }
        const last = n > 0 ? Math.floor(d.gaps[n - 1] / 0.1) : -1;
        for (let j = 0; j < 30; j++) {
          const h = n ? bins[j] / (n * 0.1) : 0;
          g.fillStyle = j === last && u < 0.72 ? C.gold : C.lime; g.globalAlpha = 0.5;
          g.fillRect(b.X(j * 0.1) + 1, b.Y(h), b.X(0.1) - b.X(0) - 2, b.Y(0) - b.Y(h)); g.globalAlpha = 1;
        }
        const curve = (f, col, a, dash) => { const q = []; for (let s = 0; s <= 3; s += 0.02) q.push(b.X(s), b.Y(f(s))); g.setLineDash(dash || []); path(g, q, col, 2.6, a); g.setLineDash([]); };
        const ap = seg(u, 0.34, 0.4), ag = seg(u, 0.5, 0.56);
        if (ap > 0) { curve((s) => Math.exp(-s), C.coral, ap, [8, 7]); txt(g, 'random (Poisson)', b.X(0.12), b.Y(0.97), { size: 18, w: 600, color: C.coral, alpha: ap }); }
        if (ag > 0) { curve(R.wigner, C.gold, ag); txt(g, 'random matrices (GUE)', b.X(1.25), b.Y(0.92), { size: 18, w: 600, color: C.gold, alpha: ag }); }
        txt(g, n + ' gaps', 1200, 170, { size: 20, w: 600, color: C.lime, align: 'right' });
      } },

    { title: 'The door opens', eq: '\\text{RH:}\\quad \\zeta(\\rho) = 0,\\ 0 < \\operatorname{Re}\\rho < 1 \\ \\Longrightarrow\\ \\operatorname{Re}\\rho = \\tfrac12', at: 'tc', from: 0.82,
      caps: ['In 1859 Riemann wrote that it is “very probable” that all the zeros lie on the line.',
        'He added that he had set the search for a proof aside.',
        'In 1900 Hilbert put it on his list of the great problems for the new century.',
        'In 2000 the Clay Mathematics Institute offered a million dollars for a proof.',
        'On 20 November 2026 Levent Alpöge announced a proof, found working with the AI Claude, and checked by the Lean proof assistant.',
        'Mathematicians are now reading it, to understand why it is true. Below, every step you have just seen is explained.'],
      draw(g, u) {
        const d = data();
        const tc = 1400 * Math.pow(seg(u, 0, 0.95), 2.3) + 10, ky = Math.max(7, 46 / (1 + tc / 25));
        const X = (s) => 820 + (s - 0.5) * 300, Y = (t) => 380 - (t - tc) * ky;
        g.fillStyle = '#dcef9f0c'; g.fillRect(X(0), 0, 300, 720);
        line(g, X(0), 0, X(0), 720, '#ffffff33', 1, [6, 6]); line(g, X(1), 0, X(1), 720, '#ffffff33', 1, [6, 6]);
        line(g, X(0.5), 0, X(0.5), 720, C.lime, 1.6, null, 0.8);
        let shown = 0;
        for (const z of d.zeros) {
          const y = Y(z); if (y < -10) break; if (y > 730) continue;
          dot(g, X(0.5), y, ky > 12 ? 3.4 : 2.6, '#fff', 0.92); shown++;
          if (ky > 8) txt(g, z.toFixed(3), X(0.5) + 14, y + 5, { size: 13, color: C.dim });
        }
        txt(g, 'height ' + fmt(tc, 0), X(1) + 14, 700, { size: 16, color: C.dim });
        const items = [['1859', 'Riemann: “very probably”', 0.02], ['1900', 'Hilbert’s 8th problem', 0.28], ['2000', 'Clay Millennium Prize: $1,000,000', 0.48], ['2026', 'a proof, checked by computer', 0.68]];
        items.forEach(([y, s, at], i) => {
          const f = seg(u, at, at + 0.06);
          if (f <= 0) return;
          txt(g, y, 80, 200 + i * 110, { size: 40, w: 600, color: i === 3 ? C.lime : C.gold, alpha: f });
          txt(g, s, 80, 236 + i * 110, { size: 22, color: C.ink, alpha: f, serif: true });
        });
        void shown;
      } }
  ];

  // ---------- timing ----------
  function capDur(s) { return Math.max(2.8, Math.min(8, 1 + s.split(/\s+/).length * 0.36)); }
  // the drawings are timed to these silent caption times (cap0, dur0); the narration, when it loads, sets capT and dur
  for (const sc of SCENES) {
    sc.cap0 = [];
    let t = 0.6;
    for (const c of sc.caps) { sc.cap0.push(t); t += capDur(c); }
    sc.dur0 = t + 0.8; sc.capT = sc.cap0; sc.dur = sc.dur0;
  }
  let TOTAL = 0;
  function layout() { TOTAL = 0; for (const sc of SCENES) { sc.start = TOTAL; TOTAL += sc.dur; } }
  layout();
  // a moment of a narrated chapter → the moment of the silent one, caption by caption, so each picture stays with its words
  function design(sc, lt) {
    if (sc.capT === sc.cap0) return lt;
    const a = [0, ...sc.capT, sc.dur], b = [0, ...sc.cap0, sc.dur0];
    let k = 0; while (k < a.length - 2 && lt >= a[k + 1]) k++;
    return b[k] + clamp((lt - a[k]) / (a[k + 1] - a[k])) * (b[k + 1] - b[k]);
  }
  // the captions' signature: a recording is used only for the words it was made from
  function sig() {
    const s = SCENES.map((sc) => sc.caps.join('\n')).join('\n\n'); let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }

  // ---------- the score (played by rh-cinema.js): each chapter's chords, the beat of its piano notes and how many fall ----------
  const MUSIC = [
    { ch: ['Am', 'F', 'C', 'G'], beat: 1.6, p: 0.45 },            // counting primes
    { ch: ['F', 'C', 'Dm', 'Bb'], beat: 1.8, p: 0.45 },           // Gauss's guess
    { ch: ['C', 'G', 'Am', 'F'], beat: 1.5, p: 0.5 },             // infinite sums
    { ch: ['D', 'Bm', 'G', 'A'], beat: 1.6, p: 0.5 },             // Euler's golden key
    { ch: ['Em', 'C', 'G', 'D'], beat: 1.4, p: 0.5 },             // spinning arrows
    { ch: ['Dm9', 'BbM7', 'F', 'Csus'], beat: 2.2, p: 0.4 },      // continuing the map
    { ch: ['Am', 'F', 'C', 'Gsus'], beat: 2, p: 0.45 },           // the critical line
    { ch: ['Dm9', 'BbM7'], beat: 2.6, p: 0.35 },                  // the hypothesis
    { ch: ['C', 'Am', 'F', 'G'], beat: 1.2, p: 0.6 },             // the music of the primes
    { ch: ['Gm', 'Eb', 'Bb', 'F'], beat: 1.8, p: 0.45 },          // why ½ matters
    { ch: ['Cm', 'Ab', 'Eb', 'Bb'], beat: 2, p: 0.4 },            // what is proven
    { ch: ['Em', 'C', 'G', 'D'], beat: 1.5, p: 0.5 },             // zeros that repel
    { ch: ['Bm', 'G', 'D', 'A', 'Dadd9'], beat: 1.6, p: 0.5 }     // the door opens
  ];

  // ---------- the player ----------
  function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function tex(s) { try { return window.katex ? katex.renderToString(s, { throwOnError: false, displayMode: false }) : s; } catch (e) { return s; } }

  function init(root) {
    const stage = root.querySelector('.film-stage'), cv = stage.querySelector('canvas'), g = cv.getContext('2d');
    const chap = root.querySelector('.film-chap'), eqEl = root.querySelector('.film-eq'), big = root.querySelector('.film-big');
    const cap = root.querySelector('.film-cap'), playB = root.querySelector('[data-play]'), timeEl = root.querySelector('.film-time');
    const track = root.querySelector('.film-track'), fill = root.querySelector('.film-fill'), knob = root.querySelector('.film-knob');
    const ccB = root.querySelector('[data-cc]'), fullB = root.querySelector('[data-full]'), list = root.querySelector('.film-chapters');
    const sndB = root.querySelector('[data-sound]'), musB = root.querySelector('[data-music]');
    // the cinema: grain and a light vignette (the graphs reach the edges), and the music, quieter under the voice
    const CIN = window.RHCinema;
    const fx = CIN ? CIN.look({ edge: 0.45, grain: 0.035 }) : null;
    const mus = CIN ? CIN.music({ scenes: SCENES, table: MUSIC, button: musB, key: 'rh-film-music', level: () => (voiceOn() ? 0.26 : 0.45) })
      : { start() {}, stop() {}, tick() {}, relevel() {} };
    if (!CIN && musB) musB.hidden = true;
    let T = 0, started = false, playing = false, last = 0, raf = 0, cur = -1, capIdx = -1, scale = 1, visible = true;
    // chapter ticks and list
    const ticks = [];
    SCENES.forEach((sc, i) => {
      if (i) { const tk = document.createElement('span'); tk.className = 'film-tick'; track.appendChild(tk); ticks.push(tk); }
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.innerHTML = '<i>' + String(i + 1).padStart(2, '0') + '</i><span></span><small></small>';
      b.querySelector('span').textContent = sc.title;
      b.addEventListener('click', () => { seek(SCENES[i].start + 0.01); if (!playing) play(); });
      li.appendChild(b); list.appendChild(li);
    });
    const chapBtns = list.querySelectorAll('button');
    function marks() {
      ticks.forEach((tk, j) => { tk.style.left = (SCENES[j + 1].start / TOTAL * 100) + '%'; });
      chapBtns.forEach((b, j) => { b.querySelector('small').textContent = mmss(SCENES[j].start); });
      big.querySelector('small').textContent = mmss(TOTAL) + ' · 13 chapters · ' + (au ? 'narrated, with music' : 'with music and captions');
      timeEl.textContent = mmss(T) + ' / ' + mmss(TOTAL);
      track.setAttribute('aria-valuemax', Math.round(TOTAL));
    }

    // ---------- the narration: one recording (Kokoro, af_heart) from the media site, used only if it matches the captions ----------
    const MEDIA = 'https://junyi-chai.github.io/fresh-media/riemann/audio/film.mp3';
    let au = null, wait = 0, sound = true;
    try { sound = localStorage.getItem('rh-film-sound') !== 'off'; } catch (e) { /* private mode */ }
    function soundUI() { sndB.textContent = sound ? '🔊' : '🔇'; sndB.setAttribute('aria-pressed', String(sound)); sndB.setAttribute('aria-label', sound ? 'Sound on' : 'Sound off'); }
    const voiceOn = () => au && sound;
    function voicePlay() { if (!voiceOn() || !playing) return; if (Math.abs(au.currentTime - T) > 0.25) au.currentTime = T; wait = 0; au.play().catch(() => {}); }
    fetch(new URL('../audio/film.json', SCRIPT_SRC || location.href)).then((r) => (r.ok ? r.json() : null)).then((n) => {
      if (!n || n.sig !== sig() || !n.d || n.d.length !== SCENES.length || n.c.some((c, i) => c.length !== SCENES[i].caps.length)) return;
      const i = sceneAt(T), lt = T - SCENES[i].start, frac = lt / SCENES[i].dur;
      SCENES.forEach((sc, j) => { sc.dur = n.d[j]; sc.capT = n.c[j]; });
      layout(); T = Math.min(TOTAL - 0.001, SCENES[i].start + frac * SCENES[i].dur);
      au = new Audio(); au.preload = 'none'; au.src = MEDIA;
      au.addEventListener('error', () => { au = null; sndB.hidden = true; marks(); });
      sndB.hidden = false; soundUI(); marks(); render(); voicePlay(); mus.relevel();
    }).catch(() => {});
    sndB.addEventListener('click', () => {
      sound = !sound; soundUI();
      try { localStorage.setItem('rh-film-sound', sound ? 'on' : 'off'); } catch (e) { /* private mode */ }
      if (sound) voicePlay(); else if (au) au.pause();
      mus.relevel();
    });
    marks();

    function size() {
      const r = stage.getBoundingClientRect();
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (r.width * dpr > 2400) dpr = 2400 / r.width;
      cv.width = Math.max(320, Math.round(r.width * dpr)); cv.height = Math.round(cv.width * 9 / 16);
      scale = cv.width / W;
      render();
    }
    function sceneAt(t) { for (let i = SCENES.length - 1; i >= 0; i--) if (t >= SCENES[i].start) return i; return 0; }
    function render() {
      if (!D || !started) { poster(); return; }
      const i = sceneAt(T), sc = SCENES[i], lt = T - sc.start, u = clamp(design(sc, lt) / sc.dur0);
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
      try { sc.draw(g, u, lt); } catch (e) { console.error(e); }
      g.setTransform(scale, 0, 0, scale, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      // the chapter's title card, over its first moments
      card(i, sc, lt);
      // a dip to black between chapters
      const edge = Math.min(lt, sc.dur - lt);
      if (edge < 0.7) { g.fillStyle = '#000'; g.globalAlpha = 1 - edge / 0.7; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
      if (fx) fx.draw(g, W, H, playing);
      if (i !== cur) {
        cur = i;
        chap.innerHTML = '<b>' + String(i + 1).padStart(2, '0') + '</b>';
        chap.appendChild(document.createTextNode(sc.title));
        eqEl.className = 'film-eq ' + sc.at;
        eqEl.innerHTML = tex(sc.eq);
        chapBtns.forEach((b, j) => b.classList.toggle('on', j === i));
        capIdx = -1;
      }
      eqEl.classList.toggle('show', u > sc.from && u < (sc.to || 0.97));
      let ci = -1; for (let j = 0; j < sc.capT.length; j++) if (lt >= sc.capT[j]) ci = j;
      if (ci !== capIdx) { capIdx = ci; cap.textContent = ci >= 0 ? sc.caps[ci] : ' '; }
      const f = T / TOTAL * 100;
      fill.style.width = f + '%'; knob.style.left = f + '%';
      timeEl.textContent = mmss(T) + ' / ' + mmss(TOTAL);
      track.setAttribute('aria-valuenow', Math.round(T)); track.setAttribute('aria-valuetext', mmss(T) + ', ' + sc.title);
    }
    // a title card: the chapter's number and name, which give way to the picture
    function card(i, sc, lt) {
      const a = 1 - seg(lt, 1.5, 2.6);
      if (a <= 0) return;
      g.fillStyle = '#020604'; g.globalAlpha = 0.82 * a; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
      const ls = (v) => { if ('letterSpacing' in g) g.letterSpacing = v; };
      const r = eo(seg(lt, 0.15, 1.1));
      ls('8px'); txt(g, 'CHAPTER ' + String(i + 1).padStart(2, '0'), 640, 318, { size: 17, w: 500, color: C.gold, align: 'center', alpha: a * r }); ls('0px');
      txt(g, sc.title, 640, 386 + (1 - r) * 8, { size: 58, serif: true, color: C.ink, align: 'center', alpha: a * r });
      line(g, 640 - 150 * r, 420, 640 + 150 * r, 420, C.gold, 1.2, null, 0.7 * a);
    }
    // before the first play: a still from chapter 7, once the numbers are ready
    function poster() {
      g.setTransform(scale, 0, 0, scale, 0, 0);
      g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
      if (D) { try { SCENES[6].draw(g, 0.86, 0); } catch (e) { /* plain poster */ } }
      g.setTransform(scale, 0, 0, scale, 0, 0); g.globalAlpha = 1;
      if (fx) g.drawImage(fx.vignette(), 0, 0, W, H);
      cap.textContent = 'Press play: thirteen chapters, from counting primes to the edge of what is proven.';
    }
    function loop(now) {
      const dt = Math.min(0.1, (now - last) / 1000); last = now;
      // the voice keeps the time while it plays; while it loads, the film waits for it (a few seconds at most)
      if (voiceOn() && !au.paused && au.readyState >= 3) { const a = au.currentTime; if (Math.abs(a - T - dt) < 0.4) T = a; else { T += dt; au.currentTime = T; } wait = 0; }
      else if (voiceOn() && !au.paused && !au.ended && (wait += dt) < 6) { /* hold */ }
      else T += dt;
      if (T >= TOTAL) { T = TOTAL - 0.001; pause(); render(); return; }
      render();
      mus.tick(T);
      raf = requestAnimationFrame(loop);
    }
    function play() {
      if (playing) return;
      if (T >= TOTAL - 0.01) T = 0;
      data(); started = true;
      playing = true; big.hidden = true;
      playB.textContent = '❚❚'; playB.setAttribute('aria-label', 'Pause');
      if (au && au.preload === 'none') au.preload = 'auto';
      voicePlay(); mus.start();
      last = performance.now(); raf = requestAnimationFrame(loop);
    }
    function pause() {
      playing = false; cancelAnimationFrame(raf);
      if (au) au.pause();
      mus.stop(T >= TOTAL - 0.01 ? 4 : 0.5);
      playB.textContent = '▶'; playB.setAttribute('aria-label', 'Play');
    }
    function seek(t) { T = clamp(t, 0, TOTAL - 0.001); data(); started = true; big.hidden = true; render(); if (au && playing) { au.currentTime = T; wait = 0; } }
    big.addEventListener('click', play);
    playB.addEventListener('click', () => (playing ? pause() : play()));
    ccB.addEventListener('click', () => { const on = ccB.getAttribute('aria-pressed') !== 'true'; ccB.setAttribute('aria-pressed', String(on)); cap.classList.toggle('off', !on); });
    fullB.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
    });
    document.addEventListener('fullscreenchange', () => setTimeout(size, 50));
    // scrubbing
    let drag = false;
    const at = (e) => { const r = track.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width) * TOTAL; };
    track.addEventListener('pointerdown', (e) => { drag = true; track.setPointerCapture(e.pointerId); seek(at(e)); });
    track.addEventListener('pointermove', (e) => { if (drag) seek(at(e)); });
    track.addEventListener('pointerup', () => { drag = false; });
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { seek(T + 5); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { seek(T - 5); e.preventDefault(); }
    });
    root.addEventListener('keydown', (e) => {
      if ((e.key === ' ' || e.key === 'k') && e.target.tagName !== 'BUTTON') { e.preventDefault(); playing ? pause() : play(); }
    });
    // rest when hidden or scrolled away
    document.addEventListener('visibilitychange', () => { if (document.hidden && playing) pause(); });
    if ('IntersectionObserver' in window) new IntersectionObserver((es) => { for (const e of es) { visible = e.isIntersecting; if (!visible && playing && !document.fullscreenElement) pause(); } }, { threshold: 0.15 }).observe(stage);
    if ('ResizeObserver' in window) new ResizeObserver(size).observe(stage); else window.addEventListener('resize', size);
    onLand = () => { if (!playing && cur === 5) render(); };
    // start the landscape a little after the page settles, so it is ready by chapter 6
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
    idle(() => { data(); render(); askLand(); });
    size();
  }

  window.RHFilm = { init, scenes: SCENES, total: () => TOTAL, sig };
  void SCRIPT_SRC;
})();
