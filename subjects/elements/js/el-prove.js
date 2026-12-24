/* Elements — Prove it: a simulation for every formula taken apart (js/deep).
   Each formula is worked out two ways, side by side: by brute force (measuring a gradient by zooming in, adding up
   thin strips, counting every case, running thousands of random trials) and by the formula. The student moves the
   sliders and the two agree; "Test 100 random cases" tries it everywhere at once. The derivation in the lesson is
   the proof; the simulation shows it holding, case after case.
   Specs live in js/prove/<course>-<unit>.js (the same file names as js/deep), loaded only when a lesson opens:
     EL.prove.add({ '<lesson id>': [ spec for f[0], spec for f[1], … ] })   (null for none)
   A spec:
     v    sliders { name: [min, max, step, start] } (one to four; integers when step is a whole number)
     lab  optional TeX for a slider's label { name: 'TeX' }
     sim  what the simulation does: one or two sentences, text with $…$ maths
     a    the name of the brute-force result ('Gradient measured by zooming in'); b the formula's ('The chain rule')
     run  (v, S) => ({ a, b, fig, note }): a and b numbers (or text, compared exactly), fig a picture (below),
          note an optional line under the results. S holds the tools below; S.rand is seeded, so a run repeats.
     tol  how close a and b must be, relative to max(1, |b|) (default 1e-6); a random simulation needs more
     mc   true when run uses S.rand: "Run again" draws a new sample
     dp   decimal places shown (default 4)
   A picture: { x: [lo, hi], y: [lo, hi] (else fitted), eq: true for equal scales, axes: false to hide them,
     fns: [{ f, c, w, a, b }]  graphs (c a colour 0–5: blue, gold, pink, green, white, grey; a, b a domain),
     pts: [{ x, y, c, r, l }], segs: [{ x1, y1, x2, y2, c, w, d }] (d dashed), arrows: [same as segs],
     polys: [{ p: [[x, y], …], c, fill, open }], circles: [{ x, y, r, c, fill }],
     shade: [{ f, g, a, b, n, c }] the area between f and g (or the axis), as n strips when n is given,
     text: [{ x, y, s, c }], dots: [[x, y, c], …] many small points,
     bars: { l: [labels], a: [values], b: [values] } a bar chart: a as bars, b as marks on them }
   Nothing here runs until a panel is opened, and nothing moves unless the student presses Sweep. */
(function () {
  const EL = window.EL;
  const P = (EL.prove = { data: {} }), files = {};
  P.add = (o) => Object.assign(P.data, o);
  P.load = (id) => {
    const t = EL.byId && EL.byId[id]; if (!t) return Promise.resolve(null);
    const f = t.b + '-' + t.ch;
    if (!files[f]) files[f] = EL.script(`js/prove/${f}.js?v=${EL.V}`).catch(() => { delete files[f]; });
    return files[f].then(() => P.data[id] || null);
  };
  P.get = (id, k) => ((P.data[id] || [])[k]) || null;

  /* ---------- tools for the brute force ---------- */
  const mulberry = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const tools = (seed) => {
    const S = {};
    S.rand = mulberry(seed >>> 0 || 1);
    S.int = (a, b) => a + Math.floor(S.rand() * (b - a + 1));
    S.pick = (arr) => arr[Math.floor(S.rand() * arr.length)];
    S.normal = () => { let u = 0; while (!u) u = S.rand(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * S.rand()); };
    S.shuffle = (arr) => { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(S.rand() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
    /* the gradient at x, measured from a chord 2h wide */
    S.slope = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
    S.slope2 = (f, x, h = 1e-4) => (f(x + h) - 2 * f(x) + f(x - h)) / (h * h);
    /* the area under f from a to b, added up in n thin strips (Simpson's weights) */
    S.area = (f, a, b, n = 2000) => { n += n % 2; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
    S.strips = (f, a, b, n) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += f(a + (i + 0.5) * h) * h; return s; };
    S.sum = (a, b, fn) => { let s = 0; for (let k = a; k <= b; k++) s += fn(k); return s; };
    S.prod = (a, b, fn) => { let s = 1; for (let k = a; k <= b; k++) s *= fn(k); return s; };
    S.range = (a, b, st = 1) => { const r = []; for (let x = a; st > 0 ? x <= b + 1e-9 : x >= b - 1e-9; x += st) r.push(x); return r; };
    S.fact = (n) => S.prod(1, n, (k) => k);
    S.nCr = (n, r) => (r < 0 || r > n ? 0 : Math.round(S.prod(1, r, (k) => (n - r + k) / k)));
    S.nPr = (n, r) => (r < 0 || r > n ? 0 : S.prod(n - r + 1, n, (k) => k));
    S.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
    S.lcm = (a, b) => (a && b ? Math.abs(a * b) / S.gcd(a, b) : 0);
    S.mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
    S.vari = (xs) => { const m = S.mean(xs); return xs.reduce((s, x) => s + (x - m) * (x - m), 0) / xs.length; };
    /* the fraction of n random trials for which trial() is true */
    S.mc = (n, trial) => { let k = 0; for (let i = 0; i < n; i++) if (trial(i)) k++; return k / n; };
    /* every arrangement (or selection of r) of a list, for counting by listing */
    S.perms = (arr, r = arr.length) => { const out = [], go = (pre, rest) => { if (pre.length === r) { out.push(pre); return; } rest.forEach((x, i) => go(pre.concat([x]), rest.slice(0, i).concat(rest.slice(i + 1)))); }; go([], arr); return out; };
    S.combs = (arr, r) => { const out = [], go = (st, pre) => { if (pre.length === r) { out.push(pre); return; } for (let i = st; i < arr.length; i++) go(i + 1, pre.concat([arr[i]])); }; go(0, []); return out; };
    /* a root of f between a and b, found by halving the interval */
    S.root = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    /* 2 × 2 and 3 × 3 matrices as nested arrays */
    S.mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
    S.det = (A) => (A.length === 2 ? A[0][0] * A[1][1] - A[0][1] * A[1][0] : A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]));
    S.dot = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
    S.cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    S.len = (u) => Math.hypot(...u);
    /* complex numbers as [re, im] */
    S.cmul = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
    S.cdiv = (z, w) => { const d = w[0] * w[0] + w[1] * w[1]; return [(z[0] * w[0] + z[1] * w[1]) / d, (z[1] * w[0] - z[0] * w[1]) / d]; };
    S.cabs = (z) => Math.hypot(z[0], z[1]);
    S.carg = (z) => Math.atan2(z[1], z[0]);
    /* a step-by-step solution of dy/dx = f(x, y) (or a system, with y an array) in small steps (Runge–Kutta) */
    S.ode = (f, x0, y0, x1, n = 400) => {
      const vec = Array.isArray(y0), add = (y, k, s) => (vec ? y.map((v, i) => v + k[i] * s) : y + k * s);
      let x = x0, y = y0; const h = (x1 - x0) / n;
      for (let i = 0; i < n; i++) {
        const k1 = f(x, y), k2 = f(x + h / 2, add(y, k1, h / 2)), k3 = f(x + h / 2, add(y, k2, h / 2)), k4 = f(x + h, add(y, k3, h));
        y = vec ? y.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])) : y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); x += h;
      }
      return y;
    };
    return S;
  };
  P.tools = tools;
  P.draw = (cv, fig) => draw(cv, fig);

  /* ---------- running a spec ---------- */
  const names = (sp) => Object.keys(sp.v || {});
  const startOf = (sp) => { const v = {}; names(sp).forEach((k) => { const [lo, hi, st, s0] = sp.v[k]; v[k] = s0 != null ? s0 : snap(sp, k, (lo + hi) / 2); }); return v; };
  const snap = (sp, k, x) => { const [lo, hi, st] = sp.v[k]; const n = Math.round((x - lo) / st); return Math.min(hi, Math.max(lo, +(lo + n * st).toFixed(10))); };
  const randomV = (sp, R) => { const v = {}; names(sp).forEach((k) => { const [lo, hi] = sp.v[k]; v[k] = snap(sp, k, lo + R() * (hi - lo)); }); return v; };
  const agree = (sp, r) => {
    if (r.ok != null) return !!r.ok;
    if (typeof r.a === 'number' && typeof r.b === 'number') return Number.isFinite(r.a) && Number.isFinite(r.b) && Math.abs(r.a - r.b) <= (sp.tol != null ? sp.tol : 1e-6) * Math.max(1, Math.abs(r.b));
    return JSON.stringify(r.a) === JSON.stringify(r.b);
  };
  P.run = (sp, v, seed = 1) => sp.run(v, tools(seed));
  P.agree = agree;
  P.startOf = startOf;
  P.randomV = randomV;
  /* run n random cases (used by the panel and by test/prove.js) */
  P.test = (sp, n = 100, seed = 7) => {
    const R = mulberry(seed), out = [];
    for (let i = 0; i < n; i++) { const v = randomV(sp, R); let r; try { r = P.run(sp, v, seed + i * 7919); } catch (e) { r = { a: NaN, b: 0, err: e }; } out.push({ v, r, ok: agree(sp, r) }); }
    return out;
  };

  /* ---------- the panel ---------- */
  const esc = (s) => EL.esc(s);
  const tx = (s, d) => (EL.deep && EL.deep.tx ? EL.deep.tx(s, d) : esc(s));
  const mt = (s) => String(s || '').replace(/\$([^$]+)\$/g, (m, t) => tx(t));
  const fmt = (x, dp = 4) => {
    if (typeof x !== 'number') return mt(String(x));
    if (!Number.isFinite(x)) return '—';
    const a = Math.abs(x);
    if (a >= 1e-3 && Math.abs(x - Math.round(x)) < 1e-9 * Math.max(1, a) && a < 1e15) return String(Math.round(x)).replace('-', '−');
    if (a < 1e-12) return '0';
    const s = a !== 0 && (a < 1e-3 || a >= 1e7) ? x.toExponential(3).replace(/e\+?(-?)(\d+)/, (m, s1, d) => ' × 10<sup>' + (s1 ? '−' : '') + d + '</sup>') : x.toFixed(dp).replace(/0+$/, '').replace(/\.$/, '');
    return s.replace(/^-/, '−');
  };
  const COLS = ['#70c6f4', '#f0c650', '#e3688c', '#5ccf8f', '#e6eaef', 'rgba(230,234,239,.45)'];
  const col = (c) => (typeof c === 'string' ? c : COLS[c == null ? 0 : c] || COLS[0]);

  /* a picture on the black board: graphs, points, shapes, strips and bars, in the lecture's chalk colours */
  function draw(cv, fig) {
    const dpr = Math.min(2, (window.devicePixelRatio || 1) * (cv.currentCSSZoom || 1)), W = cv.clientWidth || 320, H = cv.clientHeight || 220;
    if (cv.width !== Math.round(W * dpr)) cv.width = Math.round(W * dpr);
    if (cv.height !== Math.round(H * dpr)) cv.height = Math.round(H * dpr);
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    if (!fig) return;
    g.font = '12px ' + getComputedStyle(document.body).fontFamily; g.lineCap = g.lineJoin = 'round';
    if (fig.bars) return bars(g, W, H, fig.bars);
    const pad = 26, xr = fig.x || [-5, 5];
    let yr = fig.y;
    if (!yr) {
      let lo = Infinity, hi = -Infinity; const see = (y) => { if (Number.isFinite(y) && Math.abs(y) < 1e6) { lo = Math.min(lo, y); hi = Math.max(hi, y); } };
      (fig.fns || []).forEach((F) => { for (let i = 0; i <= 80; i++) { const a = F.a != null ? F.a : xr[0], b = F.b != null ? F.b : xr[1]; see(F.f(a + (b - a) * i / 80)); } });
      (fig.pts || []).forEach((p) => see(p.y)); (fig.dots || []).forEach((p) => see(p[1]));
      (fig.polys || []).forEach((q) => q.p.forEach((p) => see(p[1]))); (fig.segs || []).concat(fig.arrows || []).forEach((s) => { see(s.y1); see(s.y2); });
      (fig.circles || []).forEach((c) => { see(c.y - c.r); see(c.y + c.r); });
      if (!(hi > lo)) { lo = -1; hi = 1; }
      if (fig.axes !== false) { lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
      const m = (hi - lo) * 0.08; yr = [lo - m, hi + m];
    }
    let sx = (W - 2 * pad) / (xr[1] - xr[0]), sy = (H - 2 * pad) / (yr[1] - yr[0]), ox = pad, oy = pad;
    let x0 = xr[0], y1 = yr[1];
    if (fig.eq) { const s = Math.min(sx, sy); ox += ((W - 2 * pad) - s * (xr[1] - xr[0])) / 2; oy += ((H - 2 * pad) - s * (yr[1] - yr[0])) / 2; sx = sy = s; }
    const X = (x) => ox + (x - x0) * sx, Y = (y) => oy + (y1 - y) * sy;
    const xlo = x0 - (ox - 0) / sx, xhi = x0 + (W - ox) / sx;
    if (fig.axes !== false) {
      g.strokeStyle = 'rgba(230,234,239,.07)'; g.lineWidth = 1;
      const step = (span) => { const r = span / 8, p = Math.pow(10, Math.floor(Math.log10(r))); return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= r); };
      const gx = step(xr[1] - xr[0]), gy = step(yr[1] - yr[0]);
      g.beginPath();
      for (let x = Math.ceil(xlo / gx) * gx; x <= xhi; x += gx) { g.moveTo(X(x), 0); g.lineTo(X(x), H); }
      for (let y = Math.ceil((y1 - H / sy) / gy) * gy; y <= y1 + oy / sy; y += gy) { g.moveTo(0, Y(y)); g.lineTo(W, Y(y)); }
      g.stroke();
      g.strokeStyle = 'rgba(230,234,239,.4)'; g.beginPath(); g.moveTo(0, Y(0)); g.lineTo(W, Y(0)); g.moveTo(X(0), 0); g.lineTo(X(0), H); g.stroke();
      g.fillStyle = 'rgba(230,234,239,.45)'; g.textAlign = 'center';
      for (let x = Math.ceil(xlo / gx) * gx; x <= xhi; x += gx) if (Math.abs(x) > gx / 2) g.fillText(+x.toPrecision(6), X(x), Math.min(H - 4, Math.max(12, Y(0) + 14)));
      g.textAlign = 'right';
      for (let y = Math.ceil((y1 - H / sy) / gy) * gy; y <= y1 + oy / sy; y += gy) if (Math.abs(y) > gy / 2) g.fillText(+y.toPrecision(6), Math.max(26, Math.min(W - 4, X(0) - 5)), Y(y) + 4);
    }
    (fig.shade || []).forEach((s) => {
      const lo = (x) => (s.g ? s.g(x) : 0);
      g.fillStyle = col(s.c != null ? s.c : 0); g.globalAlpha = 0.28; g.strokeStyle = col(s.c != null ? s.c : 0);
      if (s.n) {
        const h = (s.b - s.a) / s.n;
        for (let i = 0; i < s.n; i++) { const xa = s.a + i * h, xm = xa + h / 2, top = s.f(xm), bot = lo(xm); g.fillRect(X(xa), Math.min(Y(top), Y(bot)), h * sx, Math.abs(Y(top) - Y(bot))); if (s.n <= 60) { g.globalAlpha = 0.6; g.strokeRect(X(xa), Math.min(Y(top), Y(bot)), h * sx, Math.abs(Y(top) - Y(bot))); g.globalAlpha = 0.28; } }
      } else {
        g.beginPath(); const N = 120;
        for (let i = 0; i <= N; i++) { const x = s.a + (s.b - s.a) * i / N; i ? g.lineTo(X(x), Y(s.f(x))) : g.moveTo(X(x), Y(s.f(x))); }
        for (let i = N; i >= 0; i--) { const x = s.a + (s.b - s.a) * i / N; g.lineTo(X(x), Y(lo(x))); }
        g.closePath(); g.fill();
      }
      g.globalAlpha = 1;
    });
    (fig.polys || []).forEach((q) => {
      g.beginPath(); q.p.forEach((p, i) => (i ? g.lineTo(X(p[0]), Y(p[1])) : g.moveTo(X(p[0]), Y(p[1])))); if (!q.open) g.closePath();
      if (q.fill) { g.fillStyle = col(q.c); g.globalAlpha = 0.22; g.fill(); g.globalAlpha = 1; }
      g.strokeStyle = col(q.c); g.lineWidth = q.w || 2; g.stroke();
    });
    (fig.circles || []).forEach((c) => {
      g.beginPath(); g.arc(X(c.x), Y(c.y), Math.abs(c.r * sx), 0, 2 * Math.PI);
      if (c.fill) { g.fillStyle = col(c.c); g.globalAlpha = 0.2; g.fill(); g.globalAlpha = 1; }
      g.strokeStyle = col(c.c); g.lineWidth = c.w || 2; g.stroke();
    });
    (fig.dots || []).forEach((p) => { g.fillStyle = col(p[2]); g.fillRect(X(p[0]) - 1.2, Y(p[1]) - 1.2, 2.4, 2.4); });
    (fig.fns || []).forEach((F) => {
      const a = Math.max(F.a != null ? F.a : xlo, xlo), b = Math.min(F.b != null ? F.b : xhi, xhi), N = Math.max(60, Math.round((b - a) * sx / 2));
      g.strokeStyle = col(F.c); g.lineWidth = F.w || 2.2; g.setLineDash(F.d ? [6, 5] : []); g.beginPath(); let pen = false;
      for (let i = 0; i <= N; i++) {
        const x = a + (b - a) * i / N, y = F.f(x), py = Y(y);
        if (!Number.isFinite(y) || py < -H || py > 2 * H) { pen = false; continue; }
        pen ? g.lineTo(X(x), py) : g.moveTo(X(x), py); pen = true;
      }
      g.stroke(); g.setLineDash([]);
    });
    const seg = (s, arrow) => {
      g.strokeStyle = col(s.c != null ? s.c : 4); g.lineWidth = s.w || 2; g.setLineDash(s.d ? [6, 5] : []);
      g.beginPath(); g.moveTo(X(s.x1), Y(s.y1)); g.lineTo(X(s.x2), Y(s.y2)); g.stroke(); g.setLineDash([]);
      if (arrow) {
        const an = Math.atan2(Y(s.y2) - Y(s.y1), X(s.x2) - X(s.x1)), L = 9;
        g.beginPath(); g.moveTo(X(s.x2), Y(s.y2)); g.lineTo(X(s.x2) - L * Math.cos(an - 0.45), Y(s.y2) - L * Math.sin(an - 0.45));
        g.moveTo(X(s.x2), Y(s.y2)); g.lineTo(X(s.x2) - L * Math.cos(an + 0.45), Y(s.y2) - L * Math.sin(an + 0.45)); g.stroke();
      }
    };
    (fig.segs || []).forEach((s) => seg(s, false));
    (fig.arrows || []).forEach((s) => seg(s, true));
    (fig.pts || []).forEach((p) => {
      g.fillStyle = col(p.c != null ? p.c : 1); g.beginPath(); g.arc(X(p.x), Y(p.y), p.r || 4.5, 0, 2 * Math.PI); g.fill();
      if (p.l) { g.fillStyle = 'rgba(230,234,239,.85)'; g.textAlign = 'left'; g.fillText(p.l, X(p.x) + 7, Y(p.y) - 7); }
    });
    (fig.text || []).forEach((t) => { g.fillStyle = col(t.c != null ? t.c : 4); g.textAlign = t.al || 'center'; g.fillText(t.s, X(t.x), Y(t.y)); });
  }
  function bars(g, W, H, B) {
    const n = B.l.length, pad = 22, top = Math.max(1e-9, ...B.a.map(Math.abs), ...(B.b || []).map(Math.abs)) * 1.12, bw = (W - 2 * pad) / n;
    const Y = (v) => H - pad - (H - 2 * pad) * v / top;
    g.strokeStyle = 'rgba(230,234,239,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(pad, H - pad); g.lineTo(W - pad, H - pad); g.stroke();
    g.textAlign = 'center';
    B.l.forEach((l, i) => {
      const x = pad + i * bw;
      g.fillStyle = COLS[0]; g.globalAlpha = 0.75; g.fillRect(x + bw * 0.16, Y(B.a[i]), bw * 0.68, H - pad - Y(B.a[i])); g.globalAlpha = 1;
      if (B.b) { g.strokeStyle = COLS[1]; g.lineWidth = 3; g.beginPath(); g.moveTo(x + bw * 0.08, Y(B.b[i])); g.lineTo(x + bw * 0.92, Y(B.b[i])); g.stroke(); }
      if (n <= 24 || i % Math.ceil(n / 12) === 0) { g.fillStyle = 'rgba(230,234,239,.6)'; g.fillText(String(l), x + bw / 2, H - pad + 14); }
    });
  }

  let uid = 0;
  /* the panel for formula k of a lesson: P.panel(box, F (the deep entry), spec) */
  P.panel = (box, F, sp) => {
    if (!sp) { box.innerHTML = ''; return null; }
    const id = 'pv' + (++uid), keys = names(sp), dp = sp.dp != null ? sp.dp : 4;
    let v = startOf(sp), seed = 1, anim = 0;
    box.innerHTML = `<section class="pv" aria-labelledby="${id}">
      <p class="pv-k">Prove it · a simulation</p>
      <h3 class="pv-n" id="${id}">${mt(F.n)}</h3>
      <div class="pv-f">${tx(F.f, true)}</div>
      <p class="pv-s">${mt(sp.sim)}</p>
      <div class="pv-body">
        <div class="pv-pic"><canvas class="pv-cv" aria-hidden="true"></canvas></div>
        <div class="pv-side">
          ${keys.map((k) => { const [lo, hi, st] = sp.v[k]; return `<label class="pv-sl"><span class="pv-sn">${tx((sp.lab && sp.lab[k]) || k)} = <b data-k="${k}"></b></span><input type="range" min="${lo}" max="${hi}" step="${st}" value="${v[k]}" data-k="${k}"></label>`; }).join('')}
          <div class="pv-r"><p class="pv-rk">${mt(sp.a || 'By brute force')}</p><p class="pv-rv" data-r="a"></p></div>
          <div class="pv-r"><p class="pv-rk">${mt(sp.b || 'By the formula')}</p><p class="pv-rv" data-r="b"></p></div>
          <p class="pv-ok" aria-live="polite"></p>
        </div>
      </div>
      <p class="pv-note"></p>
      <div class="pv-go">
        ${keys.length ? '<button type="button" class="pill quiet pv-sweep">Sweep</button>' : ''}
        ${sp.mc ? '<button type="button" class="pill quiet pv-again">Run again</button>' : ''}
        <button type="button" class="pill quiet pv-test">Test 100 random cases</button>
      </div>
      <div class="pv-t" hidden></div>
      <p class="pv-foot">The derivation is the proof; the simulation shows the formula holding, case after case.</p>
    </section>`;
    const $ = (s) => box.querySelector(s), cv = $('.pv-cv');
    const show = () => {
      keys.forEach((k) => { box.querySelector(`b[data-k="${k}"]`).innerHTML = fmt(v[k], 6); });
      let r; try { r = P.run(sp, v, seed); } catch (e) { r = { a: NaN, b: NaN }; }
      $('[data-r="a"]').innerHTML = fmt(r.a, dp); $('[data-r="b"]').innerHTML = fmt(r.b, dp);
      const ok = agree(sp, r), ok2 = $('.pv-ok');
      ok2.textContent = ok ? (sp.mc ? '✓ They agree, up to the randomness of the trials' : '✓ They agree') : 'They differ here';
      ok2.className = 'pv-ok ' + (ok ? 'yes' : 'no');
      const note = $('.pv-note'); note.innerHTML = r.note ? mt(r.note) : ''; note.hidden = !r.note;
      draw(cv, r.fig);
    };
    box.querySelectorAll('input[type=range]').forEach((inp) => { inp.oninput = () => { v[inp.dataset.k] = snap(sp, inp.dataset.k, +inp.value); show(); }; });
    const sw = $('.pv-sweep');
    if (sw) sw.onclick = () => {
      if (anim) { cancelAnimationFrame(anim); anim = 0; sw.textContent = 'Sweep'; return; }
      const k = keys[0], [lo, hi] = sp.v[k], inp = box.querySelector(`input[data-k="${k}"]`), t0 = performance.now(), T = 4000;
      sw.textContent = 'Stop';
      const step = (now) => {
        if (!box.isConnected) return;
        const u = Math.min(1, (now - t0) / T), x = lo + (hi - lo) * (0.5 - 0.5 * Math.cos(2 * Math.PI * u));
        v[k] = snap(sp, k, x); inp.value = v[k]; show();
        if (u < 1) anim = requestAnimationFrame(step); else { anim = 0; sw.textContent = 'Sweep'; }
      };
      anim = requestAnimationFrame(step);
    };
    const ag = $('.pv-again'); if (ag) ag.onclick = () => { seed = (seed * 48271 + 11) % 2147483647; show(); };
    $('.pv-test').onclick = () => {
      const res = P.test(sp, 100, (Date.now() & 0xffff) + 1), n = res.filter((x) => x.ok).length, out = $('.pv-t');
      const num = res.filter((x) => typeof x.r.a === 'number' && typeof x.r.b === 'number' && Number.isFinite(x.r.a) && Number.isFinite(x.r.b));
      const worst = num.reduce((m, x) => Math.max(m, Math.abs(x.r.a - x.r.b)), 0);
      out.hidden = false;
      out.innerHTML = `<p class="pv-tk"><b>${n} of 100</b> random cases agree${num.length === res.length && n === 100 ? `; the largest difference was ${fmt(worst, 8)}` : ''}${sp.mc && n === 100 ? ', the small differences coming from chance' : ''}.</p>
        <table class="pv-tt"><thead><tr>${keys.map((k) => `<th>${tx((sp.lab && sp.lab[k]) || k)}</th>`).join('')}<th>${mt(sp.a || 'Brute force')}</th><th>${mt(sp.b || 'Formula')}</th><th></th></tr></thead>
        <tbody>${res.slice(0, 6).map((x) => `<tr>${keys.map((k) => `<td>${fmt(x.v[k], 6)}</td>`).join('')}<td>${fmt(x.r.a, dp)}</td><td>${fmt(x.r.b, dp)}</td><td>${x.ok ? '✓' : '✗'}</td></tr>`).join('')}</tbody></table>`;
    };
    let rt = 0; const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { if (box.isConnected) show(); else ro.disconnect(); }, 60); }) : null;
    if (ro) ro.observe(cv);
    show();
    return { stop: () => { if (anim) cancelAnimationFrame(anim); anim = 0; if (ro) ro.disconnect(); } };
  };
})();
