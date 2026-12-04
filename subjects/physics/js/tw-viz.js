/* Twistor — visual lectures, in the spirit of 3Blue1Brown: every idea is a picture that moves, and the equation is
   written only once the picture has shown why it must be true. A topic's visual lecture lives in js/viz/<unit>.js
   (one file per Cambridge syllabus topic, ig1–ig6 for IGCSE 0625 and al1–al25 for 9702) and is loaded with the
   lecture. js/v6.js builds the lecture around it: the question, these visual chapters, then common mistakes, worked
   problems and the summary.
   A scene is { say: [beats], draw(r, S) } as in js/lectures.js: r is the drawing engine (js/manim.js, 960 × 540) and S
   the timing (S.t staged time, S.B beat starts, S.at(k) eases in at beat k, S.since(k), S.D beat lengths).
   WL.vz is the kit the scenes are drawn with: graphs that grow, gradients and areas that explain themselves, and the
   objects of school physics (cars, balls, springs, waves, circuits, rays, fields). */
(function () {
  const WL = (window.WL = window.WL || {});
  const VZ = (WL.vz = WL.vz || {});
  WL.viz = WL.viz || {};
  WL.vizDef = (id, spec) => { WL.viz[id] = spec; };
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
  const ease = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
  VZ.clamp = clamp; VZ.lerp = lerp; VZ.ease = ease;
  const SANS = '"IBM Plex Sans", system-ui, sans-serif';
  const C = () => WL.C;

  /* ---------- which topics have a visual lecture: js/viz/<topic id>.js ---------- */
  VZ.files = new Set(['gcse-suvat', 'gcse-measurement', 'gcse-mass-weight', 'gcse-forces', 'gcse-moments', 'gcse-newton', 'gcse-energy', 'gcse-work-power', 'gcse-resources', 'gcse-pressure', 'gcse-particles', 'gcse-expansion', 'gcse-shc', 'gcse-heat-transfer', 'gcse-waves', 'gcse-reflection-refraction', 'gcse-lenses', 'gcse-em-spectrum', 'gcse-sound', 'gcse-magnets', 'gcse-static', 'gcse-current-pd', 'gcse-circuits', 'gcse-power-cost', 'gcse-series-parallel', 'gcse-safety', 'gcse-induction', 'gcse-electromagnets', 'gcse-magnetism', 'gcse-motor', 'gcse-transformer', 'gcse-atom', 'gcse-radiation', 'gcse-radioactivity', 'gcse-earth-moon', 'gcse-solar-system', 'gcse-stars', 'gcse-orbits', 'al-units', 'al-kinematics', 'al-projectile', 'al-dynamics', 'al-momentum', 'al-equilibrium', 'al-fluids', 'al-energy', 'al-materials', 'al-waves', 'al-doppler', 'al-polarisation', 'al-stationary', 'al-interference', 'al-current', 'al-resistivity', 'al-dc-circuits', 'al-potential-divider', 'al-particles', 'al-circular', 'al-gravfields', 'al-temperature', 'al-ideal-gas', 'al-thermodynamics', 'al-shm', 'al-damping', 'al-efields', 'al-capacitors', 'al-bfields', 'al-induction', 'al-ac', 'al-photons', 'al-photoelectric', 'al-spectra', 'al-nuclear', 'al-decay', 'al-medical', 'al-astro', 'al-cosmology']);
  VZ.V = '1';
  const bundleOf = (id) => (VZ.files.has(id) ? id : null);
  const loading = {};
  WL.vizLoad = (id) => {
    if (WL.viz[id]) return Promise.resolve(WL.viz[id]);
    const f = bundleOf(id); if (!f) return Promise.resolve(null);
    if (!loading[f]) loading[f] = new Promise((res) => { const s = document.createElement('script'); s.src = `js/viz/${f}.js?v=${VZ.V}`; s.onload = () => res(); s.onerror = () => { delete loading[f]; res(); }; document.head.appendChild(s); });
    return loading[f].then(() => WL.viz[id] || null);
  };
  WL.vizHas = (id) => !!bundleOf(id);

  /* ---------- timing ---------- */
  /* physical time that runs in real time from the start of each beat: plan [[beat, from, to], ...] */
  VZ.clock = (S, plan, rate = 1) => { let t = plan[0][1]; plan.forEach(([k, a, b]) => { if (k < S.B.length && S.t >= S.B[k]) t = a + clamp(S.since(k) * rate, 0, b - a); }); return t; };
  /* linear progress from the start of beat k to the start of beat k2 (or the end of the scene) */
  VZ.span = (S, k, k2) => { if (k >= S.B.length) return 0; const t0 = S.B[k], t1 = k2 == null ? (k + 1 < S.B.length ? S.B[k + 1] : S.T) : k2 >= S.B.length ? S.T : S.B[k2]; return clamp((S.t - t0) / Math.max(0.01, t1 - t0)); };
  /* a value that is on from beat k0 until beat k1 starts, easing in and out */
  VZ.on = (S, k0, k1, d = 0.5) => Math.min(S.at(k0, d), k1 == null || k1 >= S.B.length ? 1 : 1 - S.at(k1, d));
  /* is beat k the one being read? (for highlighting) */
  VZ.now = (S, k) => S.b === k;

  /* ---------- board ---------- */
  VZ.head = (r, S, kick, title) => {
    const c = C(), a = S.in(0.05, 0.6);
    if (kick) r.txt(kick, 60, 40, { size: 15, sans: true, c: c.yellow, a });
    r.txt(title, 60, 76, { size: 28, c: c.ink, a });
    r.line(60, 98, 60 + 110 * S.in(0.2, 0.8), 98, { c: c.blue, w: 2 });
  };
  VZ.label = (r, str, x, y, o = {}) => r.txt(str, x, y, { size: o.size || 16, sans: o.serif ? false : true, c: o.c || C().ink, a: o.a, align: o.align || 'left', bold: o.bold, italic: o.italic });
  VZ.eq = (r, S, k, tex, x, y, o = {}) => {
    const K = WL.lec && WL.lec.K; if (!K) return;
    if (o.box) { const a = S.at(k, 0.5) * (o.a == null ? 1 : o.a); if (a > 0) r.rr(x - o.box[0] / 2, y - o.box[1] / 2, o.box[0], o.box[1], 10, { c: o.bc || C().blue, w: 1.5, fill: '#0f141c', fa: 0.92, a }); }
    K.tex(r, S, k, tex, x, y, { size: o.size || 30, c: o.c, out: o.out });
  };
  /* a small panel of live values: rows of [label, value, unit, colour] */
  VZ.readout = (r, x, y, rows, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    const w = o.w || 190, h = 18 + rows.length * 26;
    r.rr(x, y, w, h, 10, { c: 'rgba(236,236,236,0.16)', w: 1, fill: '#0d1118', fa: 0.88, a });
    rows.forEach(([k, v, u, col], i) => {
      const yy = y + 22 + i * 26;
      r.txt(k, x + 14, yy, { size: 14, sans: true, c: c.greyB, a });
      r.txt(`${v}${u ? ' ' + u : ''}`, x + w - 14, yy, { size: 17, sans: true, c: col || c.ink, a, align: 'right' });
    });
  };
  VZ.fmt = (x, dp = 1) => { const v = Math.abs(x) < 1e-9 ? 0 : x; return v.toFixed(dp); };

  /* ---------- graphs: axes that grow, curves that draw themselves, gradients and areas ----------
     o: { x, y (origin, bottom-left, px), w, h, xr: [a, b], yr: [a, b], xt, yt (tick steps), xl, yl (axis titles, 'time / s'),
          grid: true, c } */
  VZ.graph = (r, o) => {
    const c = C(), G = {};
    const xr = o.xr, yr = o.yr;
    G.X = (v) => o.x + ((v - xr[0]) / (xr[1] - xr[0])) * o.w;
    G.Y = (v) => o.y - ((v - yr[0]) / (yr[1] - yr[0])) * o.h;
    G.o = o;
    G.draw = (p = 1, d = {}) => {
      if (p <= 0) return;
      const col = d.c || c.dim, a = d.a == null ? 1 : d.a;
      const gx = (s) => { const out = []; for (let v = Math.ceil(xr[0] / s - 1e-9) * s; v <= xr[1] + 1e-9; v += s) out.push(+v.toFixed(6)); return out; };
      const gy = (s) => { const out = []; for (let v = Math.ceil(yr[0] / s - 1e-9) * s; v <= yr[1] + 1e-9; v += s) out.push(+v.toFixed(6)); return out; };
      const y0 = G.Y(clamp(0, Math.min(...yr), Math.max(...yr))), x0 = G.X(clamp(0, Math.min(...xr), Math.max(...xr)));
      if (o.grid !== false) {
        const ga = 0.11 * ease(p) * a;
        if (o.xt) gx(o.xt).forEach((v) => r.line(G.X(v), o.y, G.X(v), o.y - o.h, { c: `rgba(88,196,221,${ga})`, w: 1 }));
        if (o.yt) gy(o.yt).forEach((v) => r.line(o.x, G.Y(v), o.x + o.w, G.Y(v), { c: `rgba(88,196,221,${ga})`, w: 1 }));
      }
      r.arrow(o.x, y0, o.x + o.w + 16, y0, { c: col, w: 2, p, head: 9, a });
      r.arrow(x0, o.y, x0, o.y - o.h - 16, { c: col, w: 2, p, head: 9, a });
      const ta = clamp(p * 2 - 1) * a; if (ta <= 0) return;
      const fx = o.xfmt || ((v) => String(+v.toFixed(3))), fy = o.yfmt || ((v) => String(+v.toFixed(3)));
      if (o.xt && o.xtl !== false) gx(o.xtl || o.xt).forEach((v) => { if (v === 0 && o.y0lab === false) return; r.line(G.X(v), y0 - 4, G.X(v), y0 + 4, { c: col, w: 1.4, a: ta }); r.txt(fx(v), G.X(v), y0 + 17, { size: 13, sans: true, c: col, align: 'center', a: ta }); });
      if (o.yt && o.ytl !== false) gy(o.ytl || o.yt).forEach((v) => { if (v === 0) return; r.line(x0 - 4, G.Y(v), x0 + 4, G.Y(v), { c: col, w: 1.4, a: ta }); r.txt(fy(v), x0 - 9, G.Y(v), { size: 13, sans: true, c: col, align: 'right', a: ta }); });
      if (o.xl) r.txt(o.xl, o.x + o.w + 24, y0, { size: 14, sans: true, c: o.lc || c.greyB, a: ta });   /* past the arrow tip: clear of curves that end on the axis, and of the captions below */
      if (o.yl) r.txt(o.yl, x0 + 8, o.y - o.h - 22, { size: 14, sans: true, c: o.lc || c.greyB, a: ta });
    };
    /* y = f(x) from a to b, drawn up to progress p (or up to x = upto) */
    G.curve = (f, a, b, d = {}) => {
      const n = d.n || 160, hi = d.upto == null ? b : clamp(d.upto, a, b), pts = [];
      if (hi <= a) return pts;
      for (let i = 0; i <= n; i++) { const x = a + ((hi - a) * i) / n, y = f(x); if (isFinite(y)) pts.push([G.X(x), G.Y(clamp(y, Math.min(...yr) - (yr[1] - yr[0]), Math.max(...yr) + (yr[1] - yr[0])))]); }
      r.poly(pts, { c: d.c || c.yellow, w: d.w || 3, p: d.p == null ? 1 : d.p, a: d.a, dash: d.dash });
      return pts;
    };
    /* straight segments through data points [[x, y], ...] */
    G.lines = (pts, d = {}) => r.poly(pts.map(([x, y]) => [G.X(x), G.Y(y)]), { c: d.c || c.yellow, w: d.w || 3, p: d.p == null ? 1 : d.p, a: d.a, dash: d.dash });
    /* the area between y = f(x) and the x axis, from a to b (or up to x = upto) */
    G.fill = (f, a, b, d = {}) => {
      const hi = d.upto == null ? b : clamp(d.upto, a, b); if (hi <= a) return;
      const n = d.n || 120, pts = [[G.X(a), G.Y(0)]];
      for (let i = 0; i <= n; i++) { const x = a + ((hi - a) * i) / n; pts.push([G.X(x), G.Y(f(x))]); }
      pts.push([G.X(hi), G.Y(0)]);
      r.poly(pts, { fill: d.c || c.blue, fa: d.fa == null ? 0.32 : d.fa, c: d.c || c.blue, w: 0, stroke: false, a: d.a });
    };
    G.dot = (x, y, d = {}) => { r.dot(G.X(x), G.Y(y), { r: d.r || 6, c: d.c || c.yellow, a: d.a }); if (d.glow) r.glow(G.X(x), G.Y(y), 22, d.c || c.yellow, 0.35 * (d.a == null ? 1 : d.a)); };
    /* dashed lines from a point down to the x axis and across to the y axis, with optional labels */
    G.guides = (x, y, d = {}) => {
      const a = d.a == null ? 1 : d.a; if (a <= 0) return; const col = d.c || c.greyB;
      r.line(G.X(x), G.Y(y), G.X(x), G.Y(0), { c: col, w: 1.4, dash: [5, 5], a });
      r.line(G.X(x), G.Y(y), G.X(0), G.Y(y), { c: col, w: 1.4, dash: [5, 5], a });
      if (d.xl) r.txt(d.xl, G.X(x), G.Y(0) + 34, { size: 14, sans: true, c: col, align: 'center', a });
      if (d.yl) r.txt(d.yl, G.X(0) - 12, G.Y(y) - 14, { size: 14, sans: true, c: col, align: 'right', a });
    };
    /* the gradient triangle between two points on a straight piece: run along, then rise */
    G.tri = (x1, y1, x2, y2, d = {}) => {
      const a = d.a == null ? 1 : d.a; if (a <= 0) return;
      const p = d.p == null ? 1 : d.p, cr = d.cr || c.teal, cu = d.cu || c.pink;
      const X1 = G.X(x1), Y1 = G.Y(y1), X2 = G.X(x2), Y2 = G.Y(y2);
      r.line(X1, Y1, X2, Y1, { c: cr, w: 3, p: clamp(p * 2), a });
      r.line(X2, Y1, X2, Y2, { c: cu, w: 3, p: clamp(p * 2 - 1), a });
      if (d.run && p > 0.4) r.txt(d.run, (X1 + X2) / 2, Y1 + (Y2 < Y1 ? 20 : -16), { size: 15, sans: true, c: cr, align: 'center', a: a * clamp(p * 3 - 1) });
      if (d.rise && p > 0.8) r.txt(d.rise, X2 + 10, (Y1 + Y2) / 2, { size: 15, sans: true, c: cu, a: a * clamp(p * 5 - 4) });
    };
    /* a tangent to y = f(x) at x, of half-length len (in x units), with its slope */
    G.tangent = (f, x, d = {}) => {
      const a = d.a == null ? 1 : d.a; if (a <= 0) return null;
      const h = 1e-4 * (xr[1] - xr[0]), m = (f(x + h) - f(x - h)) / (2 * h), L = d.len || (xr[1] - xr[0]) * 0.12;
      const xa = Math.max(xr[0], x - L), xb = Math.min(xr[1], x + L);   /* stays inside the axes */
      r.line(G.X(xa), G.Y(f(x) + m * (xa - x)), G.X(xb), G.Y(f(x) + m * (xb - x)), { c: d.c || c.green, w: 2.5, a });
      return m;
    };
    /* data points as crosses, the first n of them (n can be fractional while they appear) */
    G.pts = (P, d = {}) => { const n = d.n == null ? P.length : d.n; P.forEach(([x, y], i) => { const q = clamp(n - i); if (q > 0) VZ.cross(r, G.X(x), G.Y(y), { c: d.c, a: q * (d.a == null ? 1 : d.a), s: d.s }); }); };
    G.text = (str, x, y, d = {}) => r.txt(str, G.X(x) + (d.dx || 0), G.Y(y) + (d.dy || 0), { size: d.size || 15, sans: true, c: d.c || c.ink, align: d.align || 'left', a: d.a });
    return G;
  };

  /* ---------- motion: a piecewise journey with constant accelerations ----------
     segs: [[duration, acceleration], ...], starting at speed v0. Returns v(t), s(t) and the total time T. */
  VZ.journey = (segs, v0 = 0) => {
    const P = []; let t = 0, v = v0, s = 0;
    segs.forEach(([d, a]) => { P.push({ t0: t, v0: v, s0: s, d, a }); s += v * d + 0.5 * a * d * d; v += a * d; t += d; });
    const seg = (x) => { let q = P[0]; for (const p of P) if (x >= p.t0) q = p; return q; };
    const vAt = (x) => { x = clamp(x, 0, t); const q = seg(x), u = Math.min(x - q.t0, q.d); return q.v0 + q.a * u; };
    const sAt = (x) => { x = clamp(x, 0, t); const q = seg(x), u = Math.min(x - q.t0, q.d); return q.s0 + q.v0 * u + 0.5 * q.a * u * u; };
    return { v: vAt, s: sAt, T: t, S: s, parts: P };
  };

  /* ---------- objects ---------- */
  /* a straight road from x0 to x1 px at height y, marked every `step` metres up to `len` metres */
  VZ.road = (r, x0, x1, y, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, len = o.len || 100, step = o.step || 10, X = (m) => x0 + (m / len) * (x1 - x0);
    if (a <= 0) return X;
    r.rect(x0 - 10, y, x1 - x0 + 20, 26, { fill: '#121822', fa: 1, stroke: false, a });
    r.line(x0 - 10, y, x1 + 10, y, { c: c.greyD, w: 2, a });
    for (let m = 0; m <= len + 1e-9; m += step) {
      r.line(X(m), y + 2, X(m), y + 9, { c: c.dim, w: 1.4, a });
      if (o.labels !== false && (m % (o.lstep || step * 2) === 0)) r.txt(`${m} m`, X(m), y + 19, { size: 11, sans: true, c: c.dim, align: 'center', a });
    }
    return X;
  };
  /* a car whose front bumper is at x, wheels on the line y; dist (m) turns the wheels */
  VZ.car = (r, x, y, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    const s = o.s || 1, col = o.c || c.blue, L = 70 * s, H = 18 * s, w = 9 * s, x0 = x - L;
    r.rr(x0, y - H - w * 0.9, L, H, 6 * s, { fill: col, fa: 0.95, c: col, w: 1, a });
    r.poly([[x0 + L * 0.2, y - H - w * 0.9], [x0 + L * 0.32, y - H - w * 0.9 - 13 * s], [x0 + L * 0.7, y - H - w * 0.9 - 13 * s], [x0 + L * 0.84, y - H - w * 0.9]], { fill: col, fa: 0.75, c: col, w: 1.5, a, close: true });
    r.poly([[x0 + L * 0.36, y - H - w * 0.9 - 2 * s], [x0 + L * 0.4, y - H - w * 0.9 - 10 * s], [x0 + L * 0.66, y - H - w * 0.9 - 10 * s], [x0 + L * 0.74, y - H - w * 0.9 - 2 * s]], { fill: '#0c0e12', fa: 0.8, stroke: false, a, close: true });
    const rot = (o.dist || 0) / (w / 10);
    [x0 + L * 0.22, x0 + L * 0.8].forEach((wx) => {
      r.circle(wx, y - w, w, { c: '#0c0e12', fill: '#1b2230', fa: 1, w: 2.5, a });
      for (let k = 0; k < 2; k++) { const an = rot + (k * Math.PI) / 2; r.line(wx - Math.cos(an) * w * 0.8, y - w - Math.sin(an) * w * 0.8, wx + Math.cos(an) * w * 0.8, y - w + Math.sin(an) * w * 0.8, { c: c.greyB, w: 1.2, a }); }
    });
    if (o.trail) r.line(x0 - o.trail, y - H * 0.6, x0 - 6, y - H * 0.6, { c: col, w: 2, a: a * 0.35, dash: [6, 7] });
  };
  /* a labelled block (a mass, a trolley body, a box) */
  VZ.block = (r, x, y, w, h, label, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    r.rr(x, y, w, h, o.rad == null ? 6 : o.rad, { c: o.c || c.blueD, w: 2, fill: o.fill || o.c || c.blueE, fa: o.fa == null ? 0.55 : o.fa, a });
    if (label) r.txt(label, x + w / 2, y + h / 2 + 1, { size: o.size || 16, sans: true, align: 'center', c: o.lc || c.ink, a });
  };
  /* a trolley: a block on two wheels, its front at x, wheels on the line y */
  VZ.trolley = (r, x, y, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, w = o.w || 90, h = o.h || 34, wr = 8; if (a <= 0) return;
    VZ.block(r, x - w, y - h - 2 * wr + 2, w, h, o.label || '', { a, c: o.c || c.blueD, fill: o.fill, size: o.size || 15 });
    const rot = (o.dist || 0) / wr;
    [x - w * 0.78, x - w * 0.22].forEach((wx) => { r.circle(wx, y - wr, wr, { c: c.greyB, w: 2, fill: '#1b2230', fa: 1, a }); r.line(wx, y - wr, wx + Math.cos(rot) * wr * 0.8, y - wr + Math.sin(rot) * wr * 0.8, { c: c.greyB, w: 1.4, a }); });
  };
  /* vertical bars from a baseline y: items [[label, value, colour]], scaled so that o.max fills o.h px */
  VZ.bars = (r, x, y, items, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, bw = o.bw || 46, gap = o.gap || 26, H = o.h || 160, max = o.max || Math.max(...items.map((i) => Math.abs(i[1])), 1e-9); if (a <= 0) return;
    r.line(x - 10, y, x + items.length * (bw + gap) - gap + 10, y, { c: c.dim, w: 1.6, a });
    items.forEach(([L, v, col], i) => {
      const X = x + i * (bw + gap), h = (Math.max(0, v) / max) * H;
      if (h > 0.5) r.rect(X, y - h, bw, h, { c: col || c.blue, w: 1.5, fill: col || c.blue, fa: 0.55, a });
      r.txt(L, X + bw / 2, y + 16, { size: o.ls || 13, sans: true, align: 'center', c: c.greyB, a });
      if (o.values !== false) r.txt(o.fmt ? o.fmt(v) : String(+v.toFixed(o.dp == null ? 0 : o.dp)), X + bw / 2, y - h - 12, { size: 14, sans: true, align: 'center', c: col || c.ink, a });
    });
  };
  /* a beam from x1 to x2 at height y on a triangular pivot at px; tilt in radians about the pivot */
  VZ.beam = (r, x1, x2, y, px, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, t = o.tilt || 0; if (a <= 0) return;
    const P = (x) => [px + (x - px) * Math.cos(t), y + (x - px) * Math.sin(t)];
    const [ax, ay] = P(x1), [bx, by] = P(x2), nx = -Math.sin(t) * 6, ny = Math.cos(t) * 6;
    r.poly([[ax - nx, ay - ny], [bx - nx, by - ny], [bx + nx, by + ny], [ax + nx, ay + ny]], { fill: c.goldE, fa: 0.6, c: c.gold, w: 1.6, close: true, a });
    r.poly([[px, y + 6], [px - 16, y + 34], [px + 16, y + 34]], { fill: c.greyD, fa: 1, c: c.greyB, w: 1.6, close: true, a });
    r.line(px - 40, y + 34, px + 40, y + 34, { c: c.dim, w: 2, a });
    return P;
  };
  /* a data point drawn as a cross (×), as on an exam graph */
  VZ.cross = (r, x, y, o = {}) => { const s = o.s || 5, a = o.a == null ? 1 : o.a; if (a <= 0) return; r.line(x - s, y - s, x + s, y + s, { c: o.c || C().ink, w: 2, a }); r.line(x - s, y + s, x + s, y - s, { c: o.c || C().ink, w: 2, a }); };
  /* a container of liquid: walls from (x, y) down h px, liquid filled to `level` px */
  VZ.tank = (r, x, y, w, h, level, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    r.rect(x, y + h - level, w, level, { fill: o.col || c.blueE, fa: o.fa == null ? 0.55 : o.fa, stroke: false, a });
    r.line(x, y + h - level, x + w, y + h - level, { c: o.col || c.blue, w: 1.6, a });
    r.poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], { c: c.greyB, w: 2.4, a });
  };
  VZ.ball = (r, x, y, rad, o = {}) => { const c = C(); r.circle(x, y, rad, { c: o.c || c.yellow, fill: o.c || c.yellow, fa: o.fa == null ? 0.9 : o.fa, w: 2, a: o.a }); if (o.glow) r.glow(x, y, rad * 2.4, o.c || c.yellow, 0.3 * (o.a == null ? 1 : o.a)); };
  /* a force arrow from (x, y) of length len px in direction (dx, dy), with a label */
  VZ.force = (r, x, y, dx, dy, len, label, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0 || len < 2) return;
    const L = Math.hypot(dx, dy) || 1, ex = x + (dx / L) * len, ey = y + (dy / L) * len;
    r.arrow(x, y, ex, ey, { c: o.c || c.red, w: o.w || 4, head: 13, a });
    if (label) r.txt(label, ex + (o.lx || 10), ey + (o.ly || 0), { size: o.size || 15, sans: true, c: o.c || c.red, a, align: o.align || 'left' });
  };

  /* ---------- circuits ----------
     VZ.comp(r, type, x1, y1, x2, y2, o): a circuit symbol centred on the segment, with wires to its ends.
     types: cell, battery, supply, resistor, variable, thermistor, ldr, lamp, ammeter, voltmeter, motor, switch (o.closed),
            diode, led, fuse, heater, coil, wire.  o: { c, a, s (half-length), flip, lit (lamp glow 0–1), label, lx, ly } */
  VZ.comp = (r, type, x1, y1, x2, y2, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const P = (u, v) => [mx + ux * u + nx * v, my + uy * u + ny * v], W = { c: c.greyB, w: 2, a }, col = o.c || c.ink, S = { c: col, w: 2, a };
    const ln = (p, q, st = S) => r.line(p[0], p[1], q[0], q[1], st);
    const wires = (u0) => { ln([x1, y1], P(-u0, 0), W); ln(P(u0, 0), [x2, y2], W); };
    const box = (hw, hh) => r.poly([P(-hw, -hh), P(hw, -hh), P(hw, hh), P(-hw, hh)], { c: col, w: 2, close: true, fill: '#0f141c', fa: 1, a });
    const circ = (rad, txt) => { const [cx, cy] = P(0, 0); r.circle(cx, cy, rad, { c: col, w: 2, fill: '#0f141c', fa: 1, a }); if (txt) r.txt(txt, cx, cy + 1, { size: 14, sans: true, align: 'center', c: col, a }); };
    const f = o.flip ? -1 : 1;
    switch (type) {
      case 'cell': wires(4); ln(P(-4 * f, -15), P(-4 * f, 15)); ln(P(4 * f, -8), P(4 * f, 8), { c: col, w: 4, a }); break;
      case 'battery': wires(14); [-14, 2].forEach((u) => { ln(P((u) * f, -15), P((u) * f, 15)); ln(P((u + 8) * f, -8), P((u + 8) * f, 8), { c: col, w: 4, a }); }); ln(P(-2, 0), P(2, 0), { c: col, w: 1.5, a, dash: [2, 2] }); break;
      case 'supply': wires(10); { const [cx, cy] = P(0, 0); r.circle(cx, cy, 10, S); r.txt('~', cx, cy, { size: 15, align: 'center', c: col, a }); } break;
      case 'resistor': wires(20); box(20, 8); break;
      case 'variable': wires(20); box(20, 8); r.arrow(...P(-22, 14), ...P(22, -14), { c: col, w: 1.6, head: 7, a }); break;
      case 'thermistor': wires(20); box(20, 8); ln(P(-22, 14), P(16, -14)); ln(P(16, -14), P(26, -14)); break;
      case 'ldr': wires(20); box(16, 7); { const [cx, cy] = P(0, 0); r.circle(cx, cy, 22, S); r.arrow(...P(-26, -34), ...P(-12, -20), { c: col, w: 1.5, head: 6, a }); r.arrow(...P(-12, -38), ...P(2, -24), { c: col, w: 1.5, head: 6, a }); } break;
      case 'lamp': wires(13); { const [cx, cy] = P(0, 0), g = o.lit || 0; if (g > 0) r.glow(cx, cy, 26 + 18 * g, c.yellow, 0.55 * g * a); r.circle(cx, cy, 13, { c: col, w: 2, fill: g > 0 ? c.yellow : '#0f141c', fa: g > 0 ? 0.25 + 0.5 * g : 1, a }); ln(P(-9, -9), P(9, 9)); ln(P(-9, 9), P(9, -9)); } break;
      case 'ammeter': wires(13); circ(13, 'A'); break;
      case 'voltmeter': wires(13); circ(13, 'V'); break;
      case 'motor': wires(14); circ(14, 'M'); break;
      case 'switch': wires(16); { const [ax, ay] = P(-16, 0), [bx, by] = P(16, 0); r.dot(ax, ay, { r: 3.5, c: col, a }); r.dot(bx, by, { r: 3.5, c: col, a }); if (o.closed) ln([ax, ay], [bx, by]); else ln([ax, ay], P(13, -14)); } break;
      case 'diode': case 'led': wires(12); r.poly([P(-10, -11), P(-10, 11), P(10, 0)], { c: col, w: 2, close: true, fill: col, fa: 0.25, a }); ln(P(10, -11), P(10, 11)); if (type === 'led') { r.arrow(...P(0, -14), ...P(10, -28), { c: col, w: 1.5, head: 6, a }); r.arrow(...P(8, -12), ...P(18, -26), { c: col, w: 1.5, head: 6, a }); } break;
      case 'fuse': wires(18); box(18, 6); ln(P(-18, 0), P(18, 0), { c: col, w: 1.5, a }); break;
      case 'heater': wires(20); box(20, 8); [-10, 0, 10].forEach((u) => ln(P(u, -8), P(u, 8), { c: col, w: 1.5, a })); break;
      case 'coil': wires(22); { const pts = []; for (let k = 0; k <= 60; k++) { const u = -22 + (44 * k) / 60; pts.push(P(u, -8 * Math.abs(Math.sin((Math.PI * 4 * k) / 60)))); } r.poly(pts, S); } break;
      default: ln([x1, y1], [x2, y2], W);
    }
    if (o.label) { const [lx, ly] = P(0, o.ly == null ? -26 : o.ly); r.txt(o.label, lx + (o.lx || 0), ly, { size: o.size || 14, sans: true, align: 'center', c: o.lc || col, a }); }
  };
  /* ---------- magnetism ----------
     VZ.magnet(r, x1, y1, x2, y2, o): bar magnet from (x1, y1) to (x2, y2); N at the (x1, y1) end unless o.flip.  o: { h, a, size }
     VZ.bfield(r, x, y, w, h, o): a field into the page (×) or out of it (o.out: ⊙) on a grid.  o: { gap, c, a }
     VZ.coil(r, x1, x2, y, R, n, o): a helical coil along the x axis, radius R px, n turns; its leads start and end at the top
       (x1, y − R) and (x2, y − R); back strands are dimmed.  o: { c, w, e (perspective), a }
     VZ.meter(r, x, y, v, o): a centre-zero meter; v from −1 to 1 swings the needle.  o: { r, label, c, a } */
  VZ.magnet = (r, x1, y1, x2, y2, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, h = (o.h || 34) / 2, nx = (-(y2 - y1) / L) * h, ny = ((x2 - x1) / L) * h, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, nF = !o.flip;
    const half = (ax, ay, bx, by, col) => r.poly([[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], { fill: col, fa: 0.75, c: c.ink, w: 1.5, close: true, a });
    half(x1, y1, mx, my, nF ? c.red : c.blue); half(mx, my, x2, y2, nF ? c.blue : c.red);
    const t = { size: o.size || 18, align: 'center', c: '#ffffff', a };
    r.txt(nF ? 'N' : 'S', (x1 + mx) / 2, (y1 + my) / 2 + 1, t); r.txt(nF ? 'S' : 'N', (mx + x2) / 2, (my + y2) / 2 + 1, t);
  };
  VZ.bfield = (r, x, y, w, h, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, g = o.gap || 44, col = o.c || c.blueD; if (a <= 0) return;
    for (let X = x + g / 2; X < x + w; X += g) for (let Y = y + g / 2; Y < y + h; Y += g) {
      if (o.out) { r.circle(X, Y, 6, { c: col, w: 1.4, a }); r.dot(X, Y, { r: 2, c: col, a }); }
      else { r.line(X - 5, Y - 5, X + 5, Y + 5, { c: col, w: 1.6, a }); r.line(X - 5, Y + 5, X + 5, Y - 5, { c: col, w: 1.6, a }); }
    }
  };
  VZ.coil = (r, x1, x2, y, R, n, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    const e = o.e == null ? 0.32 : o.e, col = o.c || c.orange, w = o.w || 2.6, steps = Math.max(30, Math.round(n * 40)), runs = [];
    let run = [], front = null;
    for (let i = 0; i <= steps; i++) {
      const t = (n * i) / steps, ph = 2 * Math.PI * t, f = Math.sin(ph) >= 0, p = [x1 + ((x2 - x1) * t) / n + e * R * Math.sin(ph), y - R * Math.cos(ph)];
      if (front !== null && f !== front) { run.push(p); runs.push([front, run]); run = [p]; } else run.push(p);
      front = f;
    }
    runs.push([front, run]);
    runs.forEach(([f, pts]) => { if (!f && pts.length > 1) r.poly(pts, { c: col, w, a: a * 0.3 }); });
    runs.forEach(([f, pts]) => { if (f && pts.length > 1) r.poly(pts, { c: col, w, a }); });
  };
  VZ.meter = (r, x, y, v, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, R = o.r || 38; if (a <= 0) return;
    r.circle(x, y, R, { c: c.greyB, w: 2, fill: '#0f141c', fa: 1, a });
    const px = x, py = y + R * 0.55, L = R * 1.15;
    for (let k = -4; k <= 4; k++) { const th = (k / 4) * 0.9, s = Math.sin(th), q = Math.cos(th), i = k === 0 ? 0.68 : 0.74; r.line(px + s * L * 0.82, py - q * L * 0.82, px + s * L * i, py - q * L * i, { c: c.greyB, w: k === 0 ? 2 : 1.2, a }); }
    const th = clamp(v, -1.15, 1.15) * 0.9; r.line(px, py, px + Math.sin(th) * L * 0.86, py - Math.cos(th) * L * 0.86, { c: o.c || c.red, w: 2.2, a }); r.dot(px, py, { r: 3.5, c: c.ink, a });
    if (o.label) r.txt(o.label, x, y + R + 16, { size: 13, sans: true, align: 'center', c: c.greyB, a });
  };
  /* charges moving along a closed path of points: dots spaced gap px apart moving at speed px/s (current direction) */
  VZ.flow = (r, pts, t, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, sp = o.speed == null ? 60 : o.speed, gap = o.gap || 26; if (a <= 0 || pts.length < 2) return;
    const seg = []; let tot = 0; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); tot += d; }
    const n = Math.floor(tot / gap); for (let k = 0; k < n; k++) { let d = (((t * sp + k * gap) % tot) + tot) % tot, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const u = seg[i] ? d / seg[i] : 0; r.dot(lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u), { r: o.r || 3, c: o.c || c.yellow, a }); }
  };
})();
