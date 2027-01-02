/* Fresh Beyond: the pen. Board lessons in the manner of Khan Academy (asked for by Linze, 2 January 2027): a black board,
   and one pen that writes and draws everything live, in colour, while the voice thinks aloud. Nothing appears by itself.
   A lesson with `ink: 1` uses it (format: beyond/FORMAT.md section 7b); video-lessons.js plays it with the same player.
   Letters are single pen strokes (ink-font.js), so a word is really written, not uncovered. Loaded with the page. */
(function (root) {
  'use strict';
  const F = root.InkFont, TAU = Math.PI * 2, W = 960, H = 540;
  const C = { white: '#f5f5f0', yellow: '#ffe56b', pink: '#ff8fbb', green: '#8df2a0', blue: '#7ccbff', orange: '#ffb36b', purple: '#c7acff', grey: '#a3a8ad', red: '#ff7f76' };
  const col = c => C[c] || c || C.white, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const seeded = n => { let s = (n * 2654435761) >>> 0 || 1; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  /* ---------- letters the font has not got: strokes in the font's own units (y up, x-height about 450, capitals 690) ---------- */
  const arc = (x, y, rx, ry, a, b, n = 18) => { const o = []; for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * Math.PI / 180; o.push(x + rx * Math.cos(t), y + ry * Math.sin(t)); } return o; };
  const EX = {
    theta: [430, arc(215, 345, 140, 345, 80, 445, 26), [85, 350, 345, 365]],
    omega: [640, [...arc(190, 190, 125, 250, 115, 290, 12), ...arc(330, 300, 60, 200, 240, 360, 6), ...arc(440, 190, 125, 250, 250, 425, 12)]],
    pi: [560, [60, 400, 110, 445, 500, 455], [205, 440, 190, 200, 130, 10], [385, 450, 375, 130, 400, 20, 460, 20]],
    lambda: [480, [90, 690, 160, 670, 250, 400, 400, 10], [245, 390, 80, 10]],
    mu: [560, [130, 440, 120, 100, 70, -230], [122, 130, 180, 20, 290, 20, 385, 130, 400, 440], [400, 440, 400, 80, 450, 10, 510, 40]],
    rho: [500, [60, -230, 130, 200, ...arc(290, 230, 165, 220, 185, -170, 20)]],
    alpha: [560, [500, 440, 400, 200, 270, 20, 150, 20, 80, 130, 90, 300, 180, 440, 290, 430, 390, 220, 440, 40, 510, 20]],
    beta: [480, [60, -220, 130, 300, 190, 640, 300, 690, 380, 620, 350, 480, 210, 390, 380, 340, 420, 190, 330, 30, 200, 20, 120, 90]],
    gamma: [480, [50, 400, 120, 445, 200, 320, 240, 60, 200, -200, 160, -120, 260, 120, 420, 440]],
    phi: [560, arc(280, 220, 200, 220, 90, 450, 24), [330, 690, 230, -220]],
    epsilon: [430, [360, 400, 230, 450, 110, 380, 130, 270, 270, 245, 110, 210, 80, 90, 200, 10, 370, 60]],
    sigma: [560, [500, 430, 280, 440, ...arc(250, 220, 180, 215, 75, 440, 22)]],
    tau: [460, [60, 400, 120, 445, 420, 450], [245, 445, 220, 120, 260, 20, 340, 40]],
    eta: [500, [70, 420, 120, 440, 130, 10], [130, 280, 220, 430, 330, 430, 390, 320, 370, -220]],
    Delta: [660, [330, 690, 60, 10, 610, 15, 330, 690]],
    Omega: [700, [70, 15, 250, 15, 240, 100, ...arc(350, 400, 240, 290, 235, -55, 24), 460, 100, 450, 15, 630, 15]],
    Phi: [660, arc(330, 345, 240, 210, 90, 450, 24), [330, 700, 330, -10]],
    sum: [620, [540, 620, 540, 690, 80, 690, 330, 350, 70, 10, 550, 10, 550, 80]],
    infty: [800, [400, 250, 250, 400, 110, 360, 70, 250, 110, 130, 250, 100, 400, 250, 550, 400, 690, 360, 730, 250, 690, 130, 550, 100, 400, 250]],
    approx: [600, [70, 300, 170, 370, 300, 320, 430, 280, 530, 350], [70, 160, 170, 230, 300, 180, 430, 140, 530, 210]],
    sim: [600, [70, 230, 170, 310, 300, 250, 430, 190, 530, 270]],
    le: [560, [480, 520, 90, 320, 480, 130], [90, 40, 480, 30]], ge: [560, [90, 520, 480, 320, 90, 130], [90, 40, 480, 30]],
    ne: [560, [80, 330, 480, 340], [80, 170, 480, 180], [400, 500, 170, 20]], pm: [560, [280, 560, 280, 180], [90, 370, 470, 375], [90, 60, 470, 65]],
    propto: [640, [570, 420, 450, 400, 300, 200, 180, 110, 90, 180, 90, 320, 180, 400, 300, 300, 450, 120, 570, 90]],
    to: [800, [70, 260, 700, 265], [560, 390, 705, 265, 560, 140]], so: [800, [60, 330, 620, 335], [60, 200, 620, 205], [520, 470, 720, 268, 520, 70]],
    cdot: [300, [140, 250, 160, 255]], times: [520, [90, 420, 430, 90], [430, 420, 90, 90]], div: [560, [90, 260, 470, 265], [280, 450, 285, 445], [280, 80, 285, 75]],
    minus: [560, [90, 255, 470, 262]], perp: [560, [280, 560, 280, 40], [80, 40, 480, 45]], ang: [560, [460, 560, 80, 40, 500, 45]], half: null,
    tick: [620, [70, 260, 220, 40, 560, 660]], bad: [560, [90, 600, 470, 60], [470, 600, 90, 60]], dots: [620, [100, 30, 110, 35], [290, 30, 300, 35], [480, 30, 490, 35]], deg: [300, arc(150, 590, 85, 90, 90, 450, 14)]
  };
  const SYM = { 'θ': 'theta', 'ω': 'omega', 'π': 'pi', 'λ': 'lambda', 'μ': 'mu', 'ρ': 'rho', 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'φ': 'phi', 'ε': 'epsilon', 'σ': 'sigma', 'τ': 'tau', 'η': 'eta', 'Δ': 'Delta', 'Ω': 'Omega', 'Φ': 'Phi', 'Σ': 'sum', '∞': 'infty', '≈': 'approx', '~': 'sim', '≤': 'le', '≥': 'ge', '≠': 'ne', '±': 'pm', '∝': 'propto', '→': 'to', '⇒': 'so', '·': 'cdot', '×': 'times', '÷': 'div', '−': 'minus', '-': 'minus', '–': 'minus', '⊥': 'perp', '✓': 'tick', '✗': 'bad', '…': 'dots', '°': 'deg', '’': "'", '‘': "'", '“': '"', '”': '"' };

  /* ---------- writing: a little TeX (^ _ \frac{}{} \sqrt{} \vec{} \theta …), laid out as pen strokes ---------- */
  function parse(s) {
    let i = 0;
    const group = () => { if (s[i] === '{') { i++; const r = seq('}'); i++; return r; } return [atom()]; };
    const atom = () => {
      const c = s[i];
      if (c === '\\') { const m = /^\\([A-Za-z]+) ?/.exec(s.slice(i)); if (!m) { i += 2; return { c: s[i - 1] }; } i += m[0].length; const n = m[1]; if (n === 'frac') return { f: group(), d: group() }; if (n === 'sqrt') return { r: group() }; if (n === 'vec' || n === 'bar') return { o: n, b: group() }; if (EX[n]) return { e: n }; if (/^(sin|cos|tan|log|ln)$/.test(n)) return { g: [...n].map(c => ({ c })) }; throw Error('the pen does not know \\' + n); }
      if (c === '{') return { g: group() };
      i++; if (SYM[c]) return EX[SYM[c]] ? { e: SYM[c] } : { c: SYM[c] }; if (!F[c]) throw Error('the pen cannot write "' + c + '"'); return { c };
    };
    const seq = end => { const o = []; while (i < s.length && s[i] !== end) { if (s[i] === '^' || s[i] === '_') { const k = s[i++]; o.push({ [k === '^' ? 'u' : 'l']: group() }); } else o.push(atom()); } return o; };
    return seq();
  }
  function set(nodes, px, R) {   // → { w, up, dn, st: strokes at (0, 0), y down }
    const st = [], k = px / 1000; let x = 0, up = 0.2 * px, dn = 0, back = null;
    const put = (b, dx, dy) => b.st.forEach(q => st.push(q.map((v, i) => i % 2 ? v + dy : v + dx)));
    const ext = (u, d) => { up = Math.max(up, u); dn = Math.max(dn, d); };
    nodes.forEach((n, ni) => {
      if (n.u || n.l) { const b = set(n.u || n.l, Math.max(px * 0.66, 17), R), dy = n.u ? -px * 0.38 : px * 0.2, x0 = back != null ? back : x; put(b, x0 + px * 0.02, dy); ext(b.up - dy, b.dn + dy); if (back == null) back = x; x = Math.max(x, x0 + b.w + px * 0.06); return; }
      back = null;
      if (n.g) { const b = set(n.g, px, R); put(b, x, 0); ext(b.up, b.dn); x += b.w; return; }
      if (n.f) { const a = set(n.f, px * 0.84, R), b = set(n.d, px * 0.84, R), w = Math.max(a.w, b.w) + px * 0.3, mid = -px * 0.26; put(a, x + (w - a.w) / 2, mid - a.dn - px * 0.13); st.push([x + px * 0.05, mid, x + w / 2, mid - 1, x + w - px * 0.02, mid]); put(b, x + (w - b.w) / 2, mid + b.up + px * 0.15); ext(-mid + a.dn + a.up + px * 0.13, mid + b.up + b.dn + px * 0.15); x += w + px * 0.1; return; }
      if (n.r) { const b = set(n.r, px, R), u = b.up + px * 0.1; st.push([x, -px * 0.25, x + px * 0.1, -px * 0.32, x + px * 0.22, b.dn + 2, x + px * 0.36, -u, x + px * 0.42 + b.w, -u - 1]); put(b, x + px * 0.42, 0); ext(u, b.dn); x += b.w + px * 0.5; return; }
      if (n.o) { const b = set(n.b, px, R), y = -b.up - px * 0.1; put(b, x, 0); st.push([x + 2, y, x + b.w, y]); if (n.o === 'vec') st.push([x + b.w - px * 0.14, y - px * 0.09, x + b.w + 2, y, x + b.w - px * 0.14, y + px * 0.09]); ext(b.up + px * 0.22, b.dn); x += b.w + px * 0.06; return; }
      if (n.c === ' ') { x += px * 0.27; return; }
      const gl = n.e ? EX[n.e] : F[n.c], a = (R() - 0.5) * 0.035, s = 1 + (R() - 0.5) * 0.05, oy = (R() - 0.5) * px * 0.03, lo = n.e ? 0 : 0;
      for (let q = 1; q < gl.length; q++) { const p = [], g = gl[q]; for (let i = 0; i < g.length; i += 2) { const X = g[i] * k * s, Y = -g[i + 1] * k * s + lo; p.push(x + X + Y * a, oy + Y - X * a); if (Y > 2) dn = Math.max(dn, Y); up = Math.max(up, -Y); } st.push(n.e && g.length > 8 ? smooth(p, 3) : p); }
      x += gl[0] * k + px * 0.035;
    });
    return { w: x, up, dn, st };
  }
  // a smooth line through points (Catmull–Rom)
  function smooth(p, n = 8) { const P = []; for (let i = 0; i < p.length; i += 2) P.push([p[i], p[i + 1]]); const o = [P[0][0], P[0][1]], A = (i) => P[cl(i, 0, P.length - 1)]; for (let i = 0; i < P.length - 1; i++) { const a = A(i - 1), b = A(i), c = A(i + 1), d = A(i + 2); for (let j = 1; j <= n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t, h = q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3); o.push(h(0), h(1)); } } return o; }
  // a straight line by hand: a very slight bow and tremble
  function hand(x1, y1, x2, y2, R) { const L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(L / 14)), nx = -(y2 - y1) / (L || 1), ny = (x2 - x1) / (L || 1), b = (R() - 0.5) * Math.min(5, L * 0.016), f = 2 + R() * 2, ph = R() * 6, o = []; for (let i = 0; i <= n; i++) { const t = i / n, d = b * 4 * t * (1 - t) + 0.55 * Math.sin(ph + t * f * TAU) * Math.min(1, L / 90); o.push(x1 + (x2 - x1) * t + nx * d, y1 + (y2 - y1) * t + ny * d); } return o; }
  const flat = p => Array.isArray(p[0]) ? p.flat() : p;
  const lenOf = p => { let L = 0; for (let i = 2; i < p.length; i += 2) L += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); return L; };
  const box = st => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; st.forEach(p => { for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); c = Math.max(c, p[i]); b = Math.min(b, p[i + 1]); d = Math.max(d, p[i + 1]); } }); return [a, b, c, d]; };
  const tips = (x, y, a, s) => [[x - s * Math.cos(a - 0.5), y - s * Math.sin(a - 0.5), x, y, x - s * Math.cos(a + 0.5), y - s * Math.sin(a + 0.5)]];

  /* ---------- one thing the pen does → its strokes ---------- */
  function build(o, ids, seed) {
    const R = seeded(seed + 7), E = { o, c: col(o.c), lw: o.lw || 3.3, st: [], text: o.w != null, fast: 1 };
    const ref = k => { const e = ids[k]; if (!e) throw Error('no "' + k + '" on this board'); return e.bb; };
    if (o.w != null) {
      const px = o.px || 36, b = set(parse(String(o.w)), px, R); let x = o.x || 0, y = o.y || 0;
      if (o.rt) { const q = ids[o.rt]; if (!q) throw Error('no "' + o.rt + '" on this board'); x = q.bb[2] + (o.dx != null ? o.dx : px * 0.4); y = (q.base != null ? q.base : (q.bb[1] + q.bb[3]) / 2 + px * 0.25) + (o.dy || 0); }
      if (o.bl) { const q = ref(o.bl); x = (o.x != null ? o.x : q[0]) + (o.dx || 0); y = q[3] + b.up + (o.dy != null ? o.dy : px * 0.35); }
      if (o.al === 'c') x -= b.w / 2; else if (o.al === 'r') x -= b.w;
      E.base = y; E.st = b.st.map(p => p.map((v, i) => i % 2 ? v + y : v + x)); E.bb = [x, y - b.up, x + b.w, y + b.dn]; E.lw = o.lw || Math.max(2.5, px * 0.088);
    } else if (o.ln) { const p = o.ln; if (o.dash) { const L = Math.hypot(p[2] - p[0], p[3] - p[1]), n = Math.max(1, Math.round(L / 20)); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 0.55) / n; E.st.push([p[0] + (p[2] - p[0]) * a, p[1] + (p[3] - p[1]) * a, p[0] + (p[2] - p[0]) * b, p[1] + (p[3] - p[1]) * b]); } } else E.st = [hand(...p, R)]; }
    else if (o.ar) { const p = o.ar, a = Math.atan2(p[3] - p[1], p[2] - p[0]), s = o.hs || Math.min(17, 7 + Math.hypot(p[2] - p[0], p[3] - p[1]) * 0.1); E.st = [hand(...p, R), ...tips(p[2], p[3], a, s)]; if (o.both) E.st.push(...tips(p[0], p[1], a + Math.PI, s)); E.lw = o.lw || 3.8; }
    else if (o.cv) { const p = smooth(flat(o.cv), 9); E.st = [p]; if (o.tip) { const n = p.length; E.st.push(...tips(p[n - 2], p[n - 1], Math.atan2(p[n - 1] - p[n - 5], p[n - 2] - p[n - 6]), 15)); } }
    else if (o.pl) { const p = flat(o.pl).slice(); if (o.close) p.push(p[0], p[1]); const q = []; for (let i = 0; i < p.length - 2; i += 2) { const h = hand(p[i], p[i + 1], p[i + 2], p[i + 3], R); q.push(...(i ? h.slice(2) : h)); } E.st = [q]; }
    else if (o.ci) { const [x, y, r, ry] = o.ci, n = Math.max(20, Math.round(r / 3)), a0 = -1.9, wob = R() * 6, q = []; for (let i = 0; i <= n + 1; i++) { const a = a0 + i / n * TAU, m = 1 + 0.006 * Math.sin(2 * a + wob) + (i > n ? 0.012 : 0); q.push(x + r * m * Math.cos(a), y + (ry || r) * m * Math.sin(a)); } if (o.dash) { for (let i = 0; i + 4 < q.length; i += 6) E.st.push(q.slice(i, i + 4)); } else E.st = [q]; }
    else if (o.ac) { const [x, y, r, a, b] = o.ac, n = Math.max(8, Math.round(Math.abs(b - a) * r / 600)), q = []; for (let i = 0; i <= n; i++) { const t = (a + (b - a) * i / n) * Math.PI / 180; q.push(x + r * Math.cos(t), y - r * Math.sin(t)); } E.st = [q]; if (o.tip) { const t = b * Math.PI / 180, d = b > a ? 1 : -1; E.st.push(...tips(x + r * Math.cos(t), y - r * Math.sin(t), Math.atan2(-d * Math.cos(t), -d * Math.sin(t)), 14)); } }
    else if (o.re) { const [x, y, w, h] = o.re; E.st = [[...hand(x, y, x + w, y, R), ...hand(x + w, y, x + w, y + h, R), ...hand(x + w, y + h, x, y + h, R), ...hand(x, y + h, x, y, R)]]; }
    else if (o.fn) { const g = o.fn, n = g.n || 60, q = []; for (let i = 0; i <= n; i++) { const X = g.a + (g.b - g.a) * i / n; q.push(g.ox + X * g.sx, g.oy - g.f(X) * g.sy); } if (o.dash) { for (let i = 0; i + 4 < q.length; i += 6) E.st.push(q.slice(i, i + 4)); } else E.st = [q]; }
    else if (o.ax) { const [x, y, w, h, a, b] = o.ax; E.st = [hand(x, y, x, y - h, R), ...tips(x, y - h, -Math.PI / 2, 12), hand(x, y, x + w, y, R), ...tips(x + w, y, 0, 12)]; const px = o.px || 28; if (b) { const t = set(parse(b), px, R); E.st.push(...t.st.map(p => p.map((v, i) => i % 2 ? v + y - h + 8 : v + x + 16))); } if (a) { const t = set(parse(a), px, R); E.st.push(...t.st.map(p => p.map((v, i) => i % 2 ? v + y + 34 : v + x + w - t.w))); } E.lw = 2.8; E.bb = [x, y - h, x + w, y]; }
    else if (o.sh) { const [x, y, w, h] = o.sh, s = o.gap || 13, q = []; let f = 0; for (let d = s; d < w + h; d += s) { const a = [x + Math.min(d, w), y + Math.max(0, d - w)], b = [x + Math.max(0, d - h), y + Math.min(d, h)]; q.push(...(f ? [...a, ...b] : [...b, ...a])); f = !f; } E.st = [q]; E.lw = 2; E.al = 0.55; E.fast = 2.2; }
    else if (o.dot) { const [x, y, r] = o.dot, q = []; for (let i = 0; i <= 34; i++) { const a = i * 0.75, m = Math.max(0, r - 1.6) * (1 - i / 36); q.push(x + m * Math.cos(a), y + m * Math.sin(a)); } E.st = [q]; E.lw = 3.4; E.fast = 1.6; }
    else if (o.un) { const b = ref(o.un); E.st = [hand(b[0] - 3, b[3] + 8, b[2] + 4, b[3] + 6, R)]; if (o.two) E.st.push(hand(b[0] + 6, b[3] + 15, b[2], b[3] + 13, R)); }
    else if (o.bx) { const b = ref(o.bx), m = o.m || 12; E.st = [[...hand(b[0] - m, b[1] - m, b[2] + m, b[1] - m, R), ...hand(b[2] + m, b[1] - m, b[2] + m, b[3] + m, R), ...hand(b[2] + m, b[3] + m, b[0] - m, b[3] + m, R), ...hand(b[0] - m, b[3] + m, b[0] - m, b[1] - m, R)]]; }
    else if (o.ro) { const b = ref(o.ro), m = o.m || 12, X = (b[0] + b[2]) / 2, Y = (b[1] + b[3]) / 2, opt = /^[A-E]$/.test(o.ro), rx = (b[2] - b[0]) / 2 * (opt ? 1.03 : 1.12) + m, ry = (b[3] - b[1]) / 2 * 1.2 + m, q = []; for (let i = 0; i <= 44; i++) { const a = -2.2 + i / 41 * TAU, g = 1 + i * 0.0012; q.push(X + rx * g * Math.cos(a), Y + ry * g * Math.sin(a)); } E.st = [q]; }
    else if (o.st) { const b = ref(o.st), y = (b[1] + b[3]) / 2; E.st = [hand(b[0] - 5, y + 5, b[2] + 6, y - 5, R)]; E.c = col(o.c || 'red'); E.lw = 4; }
    else if (o.ck || o.cr) { const [x, y] = o.ck || o.cr, s = (o.px || 40) / 40; E.st = o.ck ? [[x - 12 * s, y, x - 3 * s, y + 11 * s, x + 16 * s, y - 17 * s]] : [[x - 12 * s, y - 12 * s, x + 12 * s, y + 12 * s], [x + 12 * s, y - 12 * s, x - 12 * s, y + 12 * s]]; E.c = col(o.c || (o.ck ? 'green' : 'red')); E.lw = 4.6; }
    else if (o.rub || o.live || o.ty != null) { E.none = 1; if (o.ty != null) { const n = String(o.ty).replace(/\$|\\[a-z]+|[{}]/g, '').length, px = o.px || 25, w = o.wd || 880; E.bb = [o.x || 40, o.y || 30, (o.x || 40) + Math.min(w, n * px * 0.5), (o.y || 30) + Math.ceil(n * px * 0.47 / w) * px * 1.35]; E.text = 1; } }
    else throw Error('the pen has nothing to do: ' + JSON.stringify(o));
    E.L = E.st.map(lenOf); E.len = E.L.reduce((a, b) => a + b, 0) + E.st.length * 7; if (!E.bb && !E.none) E.bb = box(E.st);
    // a quick, sure hand: about ten letters a second, longer things faster
    E.dur = E.none ? 0 : Math.min(o.for || 9, cl(E.len / ((E.text ? 640 : 900) * E.fast), 0.1, E.text ? 2.6 : 1.7));
    return E;
  }

  /* ---------- a board: every scene since it was last wiped ---------- */
  const firstOf = (S, i) => { while (i > 0 && !S[i].clear && S[i - 1].ch === S[i].ch && S[i - 1].k === 'ink') i--; return i; };
  const OPT = a => ({ x: a.ox != null ? a.ox : 40, y: a.oy != null ? a.oy : 150, w: a.ow || 400, h: a.oh || 52 });
  function when(s, at, from) {   // the moment a phrase is said
    const L = s.ss || []; if (typeof at === 'number') return at;
    const lo = s.n.toLowerCase(), i = lo.indexOf(String(at).toLowerCase(), from[0]); if (i < 0) { const j = lo.indexOf(String(at).toLowerCase()); if (j < 0) throw Error(`"${at}" is not said in "${s.n.slice(0, 60)}"`); throw Error(`"${at}" comes before the thing drawn before it, in "${s.n.slice(0, 60)}"`); }
    from[0] = i; let p = 0; for (let j = 0; j < s.sen.length; j++) { const k = s.n.indexOf(s.sen[j], p), e = k + s.sen[j].length; if (i < e || j === s.sen.length - 1) { const r = L[j] || [0, s.d]; return r[0] + (r[1] - r[0]) * cl((i - k) / (e - k)); } p = e; } return 0;
  }
  function plan(s, els) {   // when the pen does each thing: with the words, one thing at a time, and done before the scene ends
    let k = 1, end = 0; const lim = s.d - 0.08, from = [0]; const at = els.map(E => E.o.at != null ? when(s, E.o.at, from) : null);
    for (let r = 0; r < 9; r++, k *= 1.3) { let free = 0.05; end = 0; els.forEach((E, i) => { const side = E.o.live || E.o.ty != null; E.t0 = Math.max(at[i] != null ? at[i] - (side ? 0 : 0.12) : 0, side ? (at[i] != null ? 0 : free) : free); E.t1 = E.t0 + E.dur / k; if (!side) free = E.t1 + 0.07 / k; end = Math.max(end, E.t1); }); if (end <= lim) break; }
    s._k = k; s._end = end; return k;
  }
  function board(v, i) {
    const S = v.scenes, a = firstOf(S, i), ids = {}, all = []; let y = 0, y0 = 0, ask = null;
    for (let j = a; j <= i; j++) {
      const s = S[j]; y0 = y; if (s.y != null) y = s.y; if (s.ask && !ask) { ask = s.ask; if (ask.o) { const q = OPT(ask); ask.o.forEach((_, n) => { ids['ABCDE'[n]] = { bb: [q.x, q.y + n * q.h, q.x + q.w, q.y + n * q.h + q.h - 8] }; }); } }
      const els = (s.w || []).map((o, n) => { const E = build(o, ids, j * 131 + n); if (o.id) ids[o.id] = E; return E; });
      plan(s, els); els.forEach(E => { E.s = j; if (j < i) E.t0 = E.t1 = -1; E.liveAt = S[j].t0 + (j < i ? 0 : 0); all.push(E); });
      els.forEach(E => { if (E.o.rub) [].concat(E.o.rub).forEach(k => { const e = ids[k]; if (!e) throw Error('no "' + k + '" to rub out'); e.off = j < i ? -1 : E.t0; }); });
    }
    return { all, ids, y0, y: S[i].y != null ? S[i].y : y, ask, first: a === i };
  }
  const T0 = new WeakMap();
  function enter(v, i) { const B = board(v, i), s = v.scenes[i]; B.s = s; B.i = i; B.all.forEach(E => { if (E.o.live) { const q = v.scenes[E.s]; let w = 0; try { const f = [0]; w = E.o.at != null ? when(q, E.o.at, f) : 0; } catch (e) { } E.born = q.t0 + w; } }); return B; }

  /* ---------- drawing ---------- */
  function stroke(g, E, k) {   // the first k (0…1) of everything in it; gives back where the pen is
    let left = k >= 1 ? 1e9 : k * E.len, tip = null; g.strokeStyle = E.c; g.lineWidth = E.lw * LW; g.globalAlpha = E.al || 1; g.beginPath();
    for (let q = 0; q < E.st.length && left > 0; q++) {
      const p = E.st[q]; g.moveTo(p[0], p[1]); tip = [p[0], p[1]];
      if (left >= E.L[q]) { for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); if (E.L[q] < 6) g.lineTo(p[p.length - 2] + 0.4, p[p.length - 1]); tip = [p[p.length - 2], p[p.length - 1]]; left -= E.L[q] + 7; }
      else { for (let i = 2; i < p.length; i += 2) { const d = Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]); if (d <= left) { g.lineTo(p[i], p[i + 1]); left -= d; } else { const f = left / (d || 1); tip = [p[i - 2] + (p[i] - p[i - 2]) * f, p[i - 1] + (p[i + 1] - p[i - 1]) * f]; g.lineTo(...tip); left = 0; break; } } left = 0; }
    }
    g.stroke(); g.globalAlpha = 1; return tip;
  }
  let LW = 1; const words = new Map();
  const K = (g) => ({ g, C, col, TAU, W, H,
    line(x1, y1, x2, y2, c, w) { g.strokeStyle = col(c); g.lineWidth = (w || 3.3) * LW; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); },
    circ(x, y, r, c, w) { g.strokeStyle = col(c); g.lineWidth = (w || 3.3) * LW; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); },
    dot(x, y, r, c) { g.fillStyle = col(c); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); },
    arrow(x1, y1, x2, y2, c, w) { const a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), s = Math.min(16, L * 0.4); this.line(x1, y1, x2, y2, c, w || 3.8); this.line(x2, y2, x2 - s * Math.cos(a - 0.5), y2 - s * Math.sin(a - 0.5), c, w || 3.8); this.line(x2, y2, x2 - s * Math.cos(a + 0.5), y2 - s * Math.sin(a + 0.5), c, w || 3.8); },
    poly(p, c, w, close) { g.strokeStyle = col(c); g.lineWidth = (w || 3.3) * LW; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); if (close) g.closePath(); g.stroke(); },
    write(s, x, y, px, c, al) { const k = s + '|' + px; let b = words.get(k); if (!b) { b = set(parse(s), px || 30, seeded(5)); words.set(k, b); if (words.size > 300) words.clear(); } const ox = al === 'c' ? x - b.w / 2 : al === 'r' ? x - b.w : x; g.strokeStyle = col(c); g.lineWidth = Math.max(2.5, (px || 30) * 0.088) * LW; g.beginPath(); b.st.forEach(p => { for (let i = 0; i < p.length; i += 2) i ? g.lineTo(ox + p[i], y + p[i + 1]) : g.moveTo(ox + p[0], y + p[1]); }); g.stroke(); } });
  const ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const scrollAt = (B, t) => B.first ? B.y : B.y0 + (B.y - B.y0) * ease(t / 0.7);
  function paint(g, B, t, T, txt) {
    LW = 1 + (Math.min(1.6, txt || 1) - 1) * 0.5; g.fillStyle = '#060708'; g.fillRect(0, 0, W, H);
    const sy = scrollAt(B, t); let tip = null, tc = null; g.save(); g.translate(0, -sy); g.lineCap = g.lineJoin = 'round'; const k = K(g);
    B.all.forEach(E => {
      const a = E.off == null ? 1 : 1 - cl((t - E.off) / 0.25); if (a <= 0 || t < E.t0) return;
      if (E.o.live) { if (T >= E.born) { g.save(); g.globalAlpha = a; try { E.o.live(k, T - E.born, t); } catch (e) { if (root.BVL_DEBUG) BVL_DEBUG.push('live: ' + e.message); } g.restore(); } return; }
      if (E.none) return; g.save(); if (a < 1) { const o = E.al; E.al = (o || 1) * a; stroke(g, E, 1); E.al = o; } else { const u = E.t1 > E.t0 ? cl((t - E.t0) / (E.t1 - E.t0)) : 1, p = stroke(g, E, u); if (u < 1 && p) { tip = p; tc = E.c; } else if (E.t1 > 0 && t - E.t1 < 0.9 && p) { tip = p; tc = E.c; } } g.restore();
    });
    if (tip) { g.fillStyle = tc; g.beginPath(); g.arc(tip[0], tip[1], 5.5, 0, TAU); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.6; g.beginPath(); g.arc(tip[0], tip[1], 8.5, 0, TAU); g.stroke(); }
    g.restore(); return sy;
  }
  // the printed parts: the question as an exercise would show it, and its answers to tap
  function overlay(B, inl, pick) {
    const P = x => (x / W * 100).toFixed(2) + '%', Y = y => (y / H * 100).toFixed(2) + '%', a = B.ask, s = B.s; let h = '';
    if (a) { h += `<div class="ink-q" style="left:${P(40)};top:${Y(26)};width:${P(a.wd || 880)}">${inl(a.q)}</div>`; if (a.o) { const q = OPT(a); a.o.forEach((o, n) => { h += `<button type="button" class="vl-opt ink-opt${pick === n ? ' is-pick' : ''}${s.phase && pick === n && n !== a.c ? ' is-wrong' : ''}" data-opt="${n}"${s.phase ? ' tabindex="-1" disabled' : ''} style="left:${P(q.x)};top:${Y(q.y + n * q.h)};width:${P(q.w)};height:${Y(q.h - 8)}"><b>${'ABCDE'[n]}</b><span>${inl(o)}</span></button>`; }); } }
    B.all.forEach((E, n) => { const o = E.o; if (o.ty != null) h += `<div class="ink-q" data-ink="${n}" style="left:${P(o.x || 40)};top:${Y(o.y || 30)};width:${P(o.wd || 880)};font-size:${(o.px || 25) / 16}em;color:${col(o.c)}">${inl(o.ty)}</div>`; });
    return `<div class="ink-page">${h}</div>`;
  }
  // everything the pen would get wrong, for the checker
  function check(v) {
    const bad = [], S = v.scenes, seen = new Set();
    S.forEach((s, i) => {
      if (s.k !== 'ink') return; let B; try { B = board(v, i); } catch (e) { bad.push(`scene ${i}: ${e.message}`); return; }
      if (s._k > 2.3) bad.push(`scene ${i}: too much to write in the time (pen ${s._k.toFixed(1)} times as fast): "${s.n.slice(0, 50)}"`);
      const y = B.y, live = B.all.filter(E => E.bb && !(E.off != null)), tx = live.filter(E => E.text);
      if (B.ask) { const q = B.ask; if (q.o) Object.keys(B.ids).filter(k => /^[A-E]$/.test(k)).forEach(k => tx.push({ bb: B.ids[k].bb, o: { w: 'option ' + k }, s: -1 })); const n = String(q.q).replace(/\\[a-z]+|[${}]/g, '').length, w = q.wd || 880; tx.push({ bb: [40, 26, 40 + Math.min(w, n * 12.5), 26 + Math.ceil(n * 12 / w) * 34], o: { w: 'the question' }, s: -1 }); }
      const name = E => '"' + String(E.o.w != null ? E.o.w : E.o.ty || 'drawing').slice(0, 26) + '"', say = m => { if (!seen.has(m)) { seen.add(m); bad.push(`scene ${i}: ${m}`); } };
      live.filter(E => E.s === i).forEach(E => { const b = E.bb; if (b[0] < 8 || b[2] > W - 8 || b[1] - y < 4 || b[3] - y > H - 6) say(`${name(E)} runs off the board (${b.map(Math.round)})`); });
      tx.forEach((A, n) => tx.slice(n + 1).forEach(D => { const a = A.bb, b = D.bb, w = Math.min(a[2], b[2]) - Math.max(a[0], b[0]), h = Math.min(a[3], b[3]) - Math.max(a[1], b[1]); if (w > 5 && h > 5) say(`${name(A)} and ${name(D)} overlap`); }));
      tx.filter(A => A.o.w && A.st).forEach(A => live.forEach(E => { if (E.text || E.o.sh || E.o.un || E.o.bx || E.o.ro || E.o.st || A.o.over || E.o.over) return; const a = A.bb; let hit = 0; E.st.forEach(p => { for (let j = 0; j < p.length; j += 2) if (p[j] > a[0] + 3 && p[j] < a[2] - 3 && p[j + 1] > a[1] + 5 && p[j + 1] < a[3] - 3) hit++; }); if (hit > 1) say(`${name(A)} has a line through it`); }));
    });
    return bad;
  }
  root.BVLInk = { enter, paint, overlay, scrollAt, check, firstOf, set, parse, C };
})(typeof window !== 'undefined' ? window : globalThis);
