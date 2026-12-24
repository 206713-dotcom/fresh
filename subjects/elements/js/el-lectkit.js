/* Elements — the lecture kit. Builds a full lecture for a lesson from its notes, a short spoken script and a
   visual, with worked examples taken from the lesson's practice generator (fixed seeds, so every viewing is the
   same). A lesson file calls
     EL.lec.compose({ id, hook: 'opening paragraph', ideas: ['one paragraph per key idea, in note order'],
                      viz: [type, options], iv: { ideaIndex: [type, options] },
                      examples: [{ q, steps: [TeX], a }]   (only for a lesson without a generator) })
   The plan is stretched to about 17 minutes by the number of examples and the length of the try-it pauses.
   Visual types are in V below; each draws into a box of the 1600 × 900 board. */
(function () {
  const EL = window.EL, LEC = EL.lec, C = LEC.COL, ease = EL.ease, clamp = EL.clamp, lerp = EL.lerp;
  const TAU = Math.PI * 2, SANS = { sans: true };

  /* ---------- reading maths aloud ---------- */
  const GREEK = 'alpha beta gamma delta epsilon varepsilon zeta eta theta vartheta iota kappa lambda mu nu xi pi rho sigma tau phi varphi chi psi omega'.split(' ');
  const UNIT = { m: 'metres', cm: 'centimetres', mm: 'millimetres', km: 'kilometres', kg: 'kilograms', g: 'grams', N: 'newtons', J: 'joules', W: 'watts', kW: 'kilowatts', s: 'seconds', 'N s': 'newton seconds', 'N m': 'newton metres', rad: 'radians' };
  function unitWord(u, e) {
    u = u.trim().replace(/\s+/g, ' ');
    const per = { 'm s': 'metres per second', 'km h': 'kilometres per hour', 'rad s': 'radians per second', 'm/s': 'metres per second', 'km/h': 'kilometres per hour' };
    if (per[u]) return /^-?2$/.test(e || '') ? per[u] + ' squared' : per[u];
    if (u === 'g/cm' || u === 'kg/m') return (u[0] === 'g' ? 'grams per cubic centimetre' : 'kilograms per cubic metre');
    if (!UNIT[u]) return null;
    return e === '2' ? 'square ' + UNIT[u] : e === '3' ? 'cubic ' + UNIT[u] : UNIT[u];
  }
  const ARG = String.raw`(?:\{([^{}]*)\}|(\\[a-zA-Z]+|[^\s{}\\]))`;
  const pick = (a, b) => (a != null ? a : b || '');
  const power = (e) => { e = e.trim(); return e === '2' ? ' squared ' : e === '3' ? ' cubed ' : e === '\\circ' ? ' degrees ' : e === '*' ? ' star ' : e === 'T' ? ' transpose ' : e === '-1' ? ' to the minus one ' : ` to the power ${e}, `; };
  const simple = (s) => !/[+\-=]|\bplus\b|\bminus\b/.test(s.trim()) && s.trim().split(/\s+/).length <= 3;
  LEC.speak = function speak(tex) {
    let s = ' ' + String(tex) + ' ';
    const keep = [];
    const hold = (w) => { keep.push(w); return ` \u0002${keep.length - 1}\u0003 `; };
    s = s.replace(/(\d)\\,(?=\d)/g, '$1').replace(/\\\$\s*([\d.,]+)/g, ' $1 dollars ');
    s = s.replace(new RegExp(String.raw`\\text\{([a-zA-Z/ ]+)\}(?:\s*\^\s*` + ARG + ')?', 'g'), (m, u, e1, e2) => { const w = unitWord(u, pick(e1, e2)); return w ? hold(w) : m; });
    s = s.replace(/\\begin\{([pbv]?)matrix\}([\s\S]*?)\\end\{[pbv]?matrix\}/g, (m, k, a) => {
      const rows = a.split(/\\\\/).map((r) => r.trim()).filter(Boolean);
      if (!/&/.test(a)) return ' the vector ' + rows.join(' , ') + ' , ';
      const rr = rows.map((r) => r.replace(/&/g, ' , '));
      return (k === 'v' ? ' the determinant of the matrix with rows ' : ' the matrix with rows ') + rr.slice(0, -1).join(' ; ') + ' ; and ' + rr[rr.length - 1] + ' , ';
    });
    /* det on its own ("det = 5") is "the determinant"; before a matrix or a letter, "the determinant of" */
    s = s.replace(/\\det\s*(?=[=<>]|\\(?:ne|neq|approx)\b|$)/g, ' the determinant ').replace(/\\det(?![a-zA-Z])/g, ' the determinant of ');
    s = s.replace(/\\operatorname\{Var\}/g, ' the variance of ').replace(/\\operatorname\{([^{}]*)\}/g, (m, a) => ` ${a} `);
    s = s.replace(/\\(?:text|textbf|textit|mathrm)\{([^{}]*)\}/g, (m, a) => hold(a));
    s = s.replace(/\\(?:left|right|big|Big|bigg|Bigg)\s*(\\[{}|]|[()[\]|.])/g, (m, a) => (a === '.' ? ' ' : a));
    s = s.replace(/\\(?:displaystyle|textstyle|limits|nolimits|boxed)/g, ' ').replace(/\\(?:quad|qquad|,|;|:|!| )/g, ' ').replace(/~/g, ' ');
    s = s.replace(/\\mathbf\s*\{?([a-zA-Z0-9])\}?/g, ' $1 ').replace(/\\mathbb\s*\{?([A-Z])\}?/g, (m, a) => ({ R: ' the real numbers ', Z: ' the integers ', N: ' the natural numbers ', Q: ' the rationals ', C: ' the complex numbers ' }[a] || ` ${a} `));
    for (let n = 0; n < 4; n++) {
      s = s.replace(/\\[dtc]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, (m, a, b) => ` ${simple(a) ? a : a + ' all'} over ${simple(b) ? b : 'the quantity ' + b} `);
      s = s.replace(/\\[dtc]?frac\s*(\d)(\d)/g, ' $1 over $2 ').replace(/\\[dtc]?frac\s*(\\[a-zA-Z]+)\s*(?:\{([^{}]*)\}|(\w))/g, (m, a, b, c) => ` ${a} over ${pick(b, c)} `);
      s = s.replace(/\\sqrt\s*\[3\]\s*\{([^{}]*)\}/g, ' the cube root of $1 ').replace(/\\sqrt\s*\[([^\]]*)\]\s*\{([^{}]*)\}/g, ' the $1-th root of $2 ');
      s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, (m, a) => (simple(a) ? ` root ${a} ` : ` the square root of ${a}, `)).replace(/\\sqrt\s*(\w)/g, ' root $1 ');
      s = s.replace(/\\binom\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $1 choose $2 ');
      s = s.replace(/\\overrightarrow\s*\{([^{}]*)\}/g, (m, a) => ' vector ' + a.split('').join(' ') + ' ').replace(/\\vec\s*\{?(\w)\}?/g, ' vector $1 ');
      s = s.replace(/\\(?:bar|overline)\s*\{([^{}]*)\}/g, ' $1 bar ').replace(/\\bar\s*(\w)/g, ' $1 bar ').replace(/\\hat\s*\{?(\w)\}?/g, ' $1 hat ');
      s = s.replace(/\\ddot(?![a-zA-Z])\s*\{?(\w)\}?/g, ' $1 double dot ').replace(/\\dot(?![a-zA-Z])\s*\{?(\w)\}?/g, ' $1 dot ');
      s = s.replace(/\\int\s*_\s*(?:\{([^{}]*)\}|(\S))\s*\^\s*(?:\{([^{}]*)\}|(\\[a-zA-Z]+|\S))/g, (m, a, b, c, d) => ` the integral from ${pick(a, b)} to ${pick(c, d)} of `).replace(/\\int/g, ' the integral of ');
      s = s.replace(/\\sum\s*_\s*(?:\{([^{}]*)\}|(\S))\s*\^\s*(?:\{([^{}]*)\}|(\S))/g, (m, a, b, c, d) => ` the sum from ${pick(a, b)} to ${pick(c, d)} of `).replace(/\\sum/g, ' the sum of ');
      s = s.replace(/\\lim\s*_\s*\{([^{}]*)\}/g, ' the limit as $1 of ');
      s = s.replace(/\(([^()]*)\)\s*\^\s*(?:\{([^{}]*)\}|(\\[a-zA-Z]+|\S))/g, (m, a, b, c) => ` ${a}, all${power(pick(b, c))}`);
      s = s.replace(/\^\s*(?:\{([^{}]*)\}|(\\[a-zA-Z]+|\S))/g, (m, a, b) => power(pick(a, b)));
      s = s.replace(/_\s*(?:\{([^{}]*)\}|(\\[a-zA-Z]+|\S))/g, (m, a, b) => ` ${pick(a, b)} `);
    }
    s = s.replace(/\\lceil|\\rceil/g, ' ').replace(/\\pmod\s*\{([^{}]*)\}/g, ' modulo $1 ').replace(/\\bmod/g, ' mod ');
    const W = [['Rightarrow|implies|therefore', ', so '], ['Leftrightarrow|iff', ' if and only if '], ['leqslant|leq|le', ' is at most '], ['geqslant|geq|ge', ' is at least '], ['neq|ne', ' is not '], ['approx', ' is about '], ['equiv', ' is congruent to '], ['times|cdot', ' times '], ['div', ' divided by '], ['pm', ' plus or minus '], ['mp', ' minus or plus '], ['to|rightarrow', ' to '], ['mapsto', ' maps to '], ['infty', ' infinity '], ['notin', ' is not in '], ['in', ' in '], ['subseteq|subset', ' is a subset of '], ['cap', ' and '], ['cup', ' or '], ['mid', ' given '], ['sim', ' follows '], ['angle', ' angle '], ['triangle', ' triangle '], ['parallel', ' is parallel to '], ['perp', ' is perpendicular to '], ['circ', ' degrees '], ['ldots|dots|cdots|vdots', ' and so on '], ['emptyset|varnothing', ' the empty set '], ['%', ' percent '], ['prime', ' dash '], ['partial', ' partial '], ['nabla', ' del ']];
    W.forEach(([a, b]) => { s = s.replace(new RegExp(String.raw`\\(?:${a})(?![a-zA-Z])`, 'g'), b); });
    const FNW = { lg: 'log', sin: 'sine', cos: 'cos', tan: 'tan', sec: 'sec', csc: 'cosec', cosec: 'cosec', cot: 'cot', sinh: 'shine', cosh: 'cosh', tanh: 'than', arcsin: 'arc sine', arccos: 'arc cos', arctan: 'arc tan', arsinh: 'arc shine', arcosh: 'arc cosh', artanh: 'arc than', ln: 'log', log: 'log', exp: 'exp', arg: 'the argument of', det: 'the determinant of', gcd: 'the highest common factor of', max: 'the maximum of', min: 'the minimum of' };
    s = s.replace(/\\([a-z]+)(?![a-zA-Z])/g, (m, a) => (FNW[a] ? ` ${FNW[a]} ` : m));
    s = s.replace(/\\(Sigma|Delta|Omega|Phi|Gamma|Lambda|Pi|Theta)(?![a-zA-Z])/g, (m, a) => ' ' + a.toLowerCase() + ' ');
    s = s.replace(/\\([a-z]+)(?![a-zA-Z])/g, (m, a) => (GREEK.includes(a) ? ' ' + a.replace(/^var/, '') + ' ' : ' '));
    s = s.replace(/\|([^|]{1,30})\|/g, ' the modulus of $1 ');
    s = s.replace(/\b([PEGF])\s*\(/g, ' $1 of (').replace(/\b([fgh])\s*'\s*\(/g, ' $1 dash of (').replace(/\b([fgh])\s*\(/g, ' $1 of (').replace(/\b([pq])\s*\((\s*[\w.]+\s*)\)/g, ' $1 of $2 ').replace(/'/g, ' dash ');
    /* a number, a lone letter or a bracket written against a bracket multiplies it: 4(2^x) is "4 times 2 to the power x" */
    s = s.replace(/(\d)\s*\(/g, '$1 times (').replace(/\)\s*\(/g, ') times (').replace(/(?<![A-Za-z\\])([a-zA-Z])\s*\(/g, '$1 times (');
    s = s.replace(/\\\\/g, ' ; ').replace(/&/g, ' , ').replace(/\\[{}]/g, ' ').replace(/\\[a-zA-Z]+/g, ' ');
    s = s.replace(/(\d)\s*!/g, '$1 factorial ').replace(/=/g, ' equals ').replace(/\+/g, ' plus ').replace(/[−–-]/g, ' minus ').replace(/×|\*/g, ' times ').replace(/÷/g, ' divided by ');
    s = s.replace(/°/g, ' degrees ').replace(/≤/g, ' is at most ').replace(/≥/g, ' is at least ').replace(/</g, ' is less than ').replace(/>/g, ' is more than ').replace(/±/g, ' plus or minus ').replace(/\//g, ' over ');
    for (let n = 0; n < 3; n++) s = s.replace(/\(([^()]*\b(?:plus|minus)\b[^()]*)\)/g, (m, a) => (/^\s*minus\s+[\w.]+\s*$/.test(a) ? ` ${a} ` : ` , ${a} , `));
    s = s.replace(/[{}()[\]|]/g, ' ').replace(/\u0002(\d+)\u0003/g, (m, k) => keep[k]);
    return s.replace(/\s+([,.;:?])/g, '$1').replace(/,\s*,/g, ',').replace(/\s+/g, ' ').replace(/^[\s,;]+|[\s,;]+$/g, '');
  };
  /* a question or note: words with $maths$ inside, perhaps with HTML */
  LEC.speakText = function (html) {
    let s = String(html).replace(/<table[\s\S]*?<\/table>/g, ' (the table is on the board) ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, ' and ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    s = s.replace(/\b(m|km|rad) (s|h)\s*\$\^\{-1\}\$/g, (m, a, b) => ({ m: 'metres per second', km: 'kilometres per hour', rad: 'radians per second' }[a])).replace(/\bm s\s*\$\^\{-2\}\$/g, 'metres per second squared');
    s = s.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (m, a, b) => ' ' + LEC.speak(a || b) + ' ');
    s = s.replace(/&#36;\s*([\d.,]+)/g, '$1 dollars').replace(/&#\d+;/g, ' ').replace(/\bm\/s\b/g, 'metres per second').replace(/\bkm\/h\b/g, 'kilometres per hour');
    /* "3 s.f." is three significant figures, not three seconds */
    s = s.replace(/\bs\.\s?f\./g, 'significant figures').replace(/\bd\.\s?p\./g, 'decimal places');
    s = s.replace(/(\d)\s+(kg|km|cm|mm|kW|N|J|W|m|s)(?=[\s,;:)]|\.(?![a-zA-Z])|$)/g, (m, d, u) => `${d} ${UNIT[u]}`);
    return s.replace(/\s+([,.;:?])/g, '$1').replace(/\s+/g, ' ').trim();
  };
  /* questions written for the Practise tab end with typing instructions, which a lecture does not need */
  const clean = (h) => String(h).replace(/\s*\(Type[^)]*\)\.?\s*$/, '').replace(/(^|[.?!]\s+)Type\b(?:[^$.]|\$[^$]*\$|\.(?=\S))*\.?\s*$/, '$1').trim();
  const sentences = (p) => String(p || '').trim().replace(/([.?!])\s+(?=[A-Z0-9"‘“])/g, '$1\u0001').split('\u0001').filter(Boolean);

  /* ---------- small helpers for the visuals ---------- */
  const FC = new Map();
  const fx = (src, v = 'x') => {
    const k = v + ':' + src;
    if (!FC.has(k)) { const f = EL.parse(String(src)); FC.set(k, f ? (t) => { try { return f({ [v]: t }); } catch (e) { return NaN; } } : () => NaN); }
    return FC.get(k);
  };
  const fxy = (src) => { const k = 'xy:' + src; if (!FC.has(k)) { const f = EL.parse(String(src)); FC.set(k, (x, y) => { try { return f ? f({ x, y }) : NaN; } catch (e) { return NaN; } }); } return FC.get(k); };
  const num = (v) => (typeof v === 'number' ? v : fx(String(v))(0));
  const fmt = (x) => String(+Number(x).toFixed(2)).replace('-', '−');
  const cache = new Map();
  const memo = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
  const stage = (p, k, n = 1, gap = 0.25) => clamp(p * (1 + gap * n) - k * gap, 0, 1);
  function angleArc(g, P, A, B, r, col, label, p = 1) {
    const a1 = Math.atan2(A[1] - P[1], A[0] - P[0]), a2 = Math.atan2(B[1] - P[1], B[0] - P[0]);
    let d = a2 - a1; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU;
    const ctx = g.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(P[0], P[1], r, a1, a1 + d * clamp(p, 0, 1), d < 0); ctx.stroke(); ctx.restore();
    if (label && p > 0.6) { const m = a1 + d / 2; g.text(label, P[0] + (r + 30) * Math.cos(m), P[1] + (r + 30) * Math.sin(m), { size: 28, col, italic: true, a: (p - 0.6) / 0.4 }); }
  }
  function rightMark(g, P, A, B, s = 22, col = C.ink) {
    const u = norm([A[0] - P[0], A[1] - P[1]]), v = norm([B[0] - P[0], B[1] - P[1]]);
    g.ctx.save(); g.ctx.strokeStyle = col; g.ctx.lineWidth = 2.5; g.ctx.beginPath(); g.ctx.moveTo(P[0] + u[0] * s, P[1] + u[1] * s); g.ctx.lineTo(P[0] + (u[0] + v[0]) * s, P[1] + (u[1] + v[1]) * s); g.ctx.lineTo(P[0] + v[0] * s, P[1] + v[1] * s); g.ctx.stroke(); g.ctx.restore();
  }
  const norm = ([x, y]) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const L = (g, A, B, col, w, p, dash) => g.line(A[0], A[1], B[0], B[1], col, w, p, dash);
  function spline(pts, n = 12) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); }
    }
    out.push(pts[pts.length - 1]); return out;
  }
  const PAL = [C.blue, C.gold, C.pink, C.cyan, C.green];
  const FILL = 'rgba(41,151,255,.22)';

  /* ---------- the visuals ---------- */
  const V = (LEC.viz = {});
  /* graphs: f: ['x^2-4', ...], par: [{x, y, t:[a,b]}], pol: [{r, t:[a,b]}], pts: [[x, y, label]], spline, shade: [k, a, b], region: [[x, y], ...],
     rect: [k, a, b, n], tan: k, cob: [k, x0, n], field: 'expr in x, y', sol: [x0, y0], vl/hl: dashed lines, step: curves per idea */
  V.plot = (g, S, b, o, p, i) => {
    const v = g.view(o.x[0], o.x[1], o.y[0], o.y[1], b.x, b.y, b.w, b.h), [x0, x1] = o.x, span = x1 - x0;
    g.axes(v, { a: ease(p * 2.5), sx: o.sx, sy: o.sy, xl: o.xl, yl: o.yl, nums: o.nums, ticks: o.ticks });
    const fs = (o.f || []).map((s) => fx(s)), show = o.step ? o.step[Math.min(i, o.step.length - 1)] : 99, pal = o.c || PAL;
    (o.vl || []).forEach((x) => g.line(v.X(num(x)), b.y, v.X(num(x)), b.y + b.h, C.dim, 2, ease(p * 2 - 0.5), [10, 10]));
    (o.hl || []).forEach((y) => g.line(b.x, v.Y(num(y)), b.x + b.w, v.Y(num(y)), C.dim, 2, ease(p * 2 - 0.5), [10, 10]));
    if (o.field) {
      const f = fxy(o.field), nx = 15, ny = 10;
      g.alpha(ease(p * 2), () => { for (let a = 0; a <= nx; a++) for (let c = 0; c <= ny; c++) { const x = x0 + (span * a) / nx, y = o.y[0] + ((o.y[1] - o.y[0]) * c) / ny, m = f(x, y); if (!isFinite(m)) continue; const dx = v.X(x + 0.01) - v.X(x), dy = v.Y(y + 0.01 * m) - v.Y(y), [ux, uy] = norm([dx, dy]); g.line(v.X(x) - ux * 13, v.Y(y) - uy * 13, v.X(x) + ux * 13, v.Y(y) + uy * 13, 'rgba(100,210,255,.55)', 2); } });
      if (o.sol) { const pts = memo('sol' + o.field + o.sol, () => { let [x, y] = o.sol.map(num); const out = [[x, y]], h = span / 300; for (let k = 0; k < 300 && x < x1; k++) { const m = f(x, y); if (!isFinite(m)) break; y += h * m; x += h; out.push([x, y]); } return out; }); g.curve(pts.map(([x, y]) => [v.X(x), v.Y(clamp(y, o.y[0] - 1, o.y[1] + 1))]), C.gold, 4, ease(p * 1.5 - 0.4)); }
    }
    if (o.shade) { const [k, a, z] = o.shade; g.alpha(clamp(p * 2 - 0.8, 0, 1), () => g.fillUnder(v, fs[k], num(a), num(z), FILL)); }
    if (o.region) g.alpha(clamp(p * 2 - 0.7, 0, 1), () => { const c = g.ctx; c.save(); c.fillStyle = FILL; c.beginPath(); o.region.forEach(([x, y], k) => (k ? c.lineTo(v.X(x), v.Y(y)) : c.moveTo(v.X(x), v.Y(y)))); c.closePath(); c.fill(); c.restore(); });
    if (o.rect) {
      const [k, a, z, n] = o.rect, A = num(a), Z = num(z), w = (Z - A) / n;
      for (let j = 0; j < n; j++) { const q = clamp(p * 2 - 0.6 - j * 0.04, 0, 1); if (q <= 0) continue; const xm = A + w * (j + 0.5), h = fs[k](xm); g.alpha(q, () => g.rect(v.X(A + w * j), Math.min(v.Y(h), v.Y(0)), v.X(A + w) - v.X(A), Math.abs(v.Y(0) - v.Y(h)), 'rgba(100,210,255,.7)', 'rgba(100,210,255,.14)')); }
    }
    fs.forEach((f, k) => { if (k < show) g.plot(v, f, x0, x1, stage(p, k, fs.length, 0.3), pal[k % pal.length], 4.5); });
    (o.par || []).forEach((c, k) => {
      const pts = memo('par' + c.x + c.y + c.t, () => { const X = fx(c.x, 't'), Y = fx(c.y, 't'), [a, z] = c.t.map(num), out = []; for (let j = 0; j <= 240; j++) { const t = a + ((z - a) * j) / 240, xx = X(t), yy = Y(t); if (isFinite(xx) && isFinite(yy)) out.push([xx, yy]); } return out; });
      g.curve(pts.map(([x, y]) => [v.X(x), v.Y(y)]), pal[(fs.length + k) % pal.length], 4.5, stage(p, k, 2, 0.3));
    });
    (o.pol || []).forEach((c, k) => {
      const pts = memo('pol' + c.r + c.t, () => { const R = fx(c.r, 't'), [a, z] = (c.t || [0, TAU]).map(num), out = []; for (let j = 0; j <= 300; j++) { const t = a + ((z - a) * j) / 300, r = R(t); if (isFinite(r) && r >= 0) out.push([r * Math.cos(t), r * Math.sin(t)]); } return out; });
      g.curve(pts.map(([x, y]) => [v.X(x), v.Y(y)]), pal[k % pal.length], 4.5, stage(p, k, 2, 0.3));
    });
    if (o.pts) {
      if (o.poly) g.curve(o.pts.map(([x, y]) => [v.X(x), v.Y(y)]), C.blue, 4.5, ease(p * 1.6 - 0.3));
      if (o.spline) g.curve(spline(o.pts).map(([x, y]) => [v.X(x), v.Y(y)]), C.blue, 4, ease(p * 1.6 - 0.5));
      o.pts.forEach(([x, y, l], k) => { const q = clamp(p * 2.2 - 0.4 - k * 0.08, 0, 1); if (q <= 0) return; g.alpha(q, () => { g.dot(v.X(x), v.Y(y), 8, C.gold); if (l) g.text(l, v.X(x) + 14, v.Y(y) - 26, { ...SANS, size: 24, col: C.gold, align: 'left', weight: 600 }); }); });
    }
    if (o.cob && p > 0.6) {
      const [k, s0, n] = o.cob, f = fs[k]; g.line(v.X(x0), v.Y(x0), v.X(x1), v.Y(x1), C.dim, 2);
      let x = num(s0); const pts = [[v.X(x), v.Y(0)]]; for (let j = 0; j < n; j++) { const y = f(x); pts.push([v.X(x), v.Y(y)], [v.X(y), v.Y(y)]); x = y; }
      g.curve(pts, C.gold, 3, ease((p - 0.6) * 2.6));
    }
    if (o.tan != null && p >= 1) {
      const f = fs[o.tan], a = o.ta ? num(o.ta[0]) : x0 + span * 0.12, z = o.ta ? num(o.ta[1]) : x1 - span * 0.12, xm = lerp(a, z, 0.5 + 0.5 * Math.sin(S.w * 0.45)), m = (f(xm + 1e-4) - f(xm - 1e-4)) / 2e-4, d = span * 0.16;
      if (isFinite(m)) { g.line(v.X(xm - d), v.Y(f(xm) - m * d), v.X(xm + d), v.Y(f(xm) + m * d), C.pink, 3.5); g.dot(v.X(xm), v.Y(f(xm)), 9, C.pink); if (o.tl !== false) g.text('gradient ' + fmt(m), v.X(xm), v.Y(f(xm)) - 42, { ...SANS, size: 24, col: C.pink, weight: 600 }); }
    } else if (fs[0] && o.trace !== false && p >= 1 && show > 0) {
      const x = x0 + span * ((S.w * 0.07) % 1), y = fs[0](x); if (isFinite(y) && y > o.y[0] && y < o.y[1]) g.dot(v.X(x), v.Y(y), 7, C.cyan);
    }
  };
  /* a number line: a, b, step, m: [[value, label, colour]], seg: [a, b, closedA, closedB], ray: [a, ±1, closed] */
  V.line = (g, S, b, o, p) => {
    const y = b.y + b.h * 0.56, xa = b.x + 40, xb = b.x + b.w - 40, X = (t) => xa + ((t - o.a) / (o.b - o.a)) * (xb - xa), st = o.step || 1;
    g.arrow(xa - 20, y, xb + 30, y, C.dim, 3, ease(p * 2));
    const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' }, lab = (t) => (o.pow ? '10' + String(Math.round(t)).split('').map((c) => SUP[c] || c).join('') : fmt(t));
    g.alpha(clamp(p * 3 - 1, 0, 1), () => { for (let t = Math.ceil(o.a / st) * st; t <= o.b + 1e-9; t += st) { g.line(X(t), y - 10, X(t), y + 10, C.dim, 2); g.text(lab(t), X(t), y + 40, { ...SANS, size: 24, col: C.dim }); } });
    const band = (A, Z, ca, cz, arrowEnd) => { const q = ease(p * 2 - 0.7); g.line(A, y - 50, A + (Z - A) * q, y - 50, C.blue, 7); if (q > 0.98) { [[A, ca], [Z, cz]].forEach(([xx, cl], j) => { if (j && arrowEnd) return; g.circle(xx, y - 50, 11, C.blue, 4); if (cl) g.dot(xx, y - 50, 11, C.blue, false); else g.dot(xx, y - 50, 7, '#000', false); }); if (arrowEnd) g.arrow(Z - 30 * Math.sign(Z - A), y - 50, Z, y - 50, C.blue, 7); } };
    if (o.seg) band(X(num(o.seg[0])), X(num(o.seg[1])), o.seg[2], o.seg[3]);
    if (o.ray) { const A = X(num(o.ray[0])); band(A, o.ray[1] > 0 ? xb + 20 : xa - 20, o.ray[2], false, true); }
    (o.m || []).forEach(([val, lab, col], k) => { const q = clamp(p * 3.6 - 1.2 - k * 0.3, 0, 1); if (q <= 0) return; const xx = X(num(val)), up = 46 + (k % 2) * 38; g.alpha(q, () => { g.line(xx, y, xx, y - up + 18, col || C.gold, 2); g.dot(xx, y, 9, col || C.gold); g.text(lab, xx, y - up, { ...SANS, size: 28, col: col || C.gold, weight: 600 }); }); });
  };
  /* bars: v: [values] or f: 'expr in n' with n bars from n0; l: labels; hl: index to highlight; show: print values */
  V.bars = (g, S, b, o, p) => {
    const vals = o.v || Array.from({ length: o.n || 6 }, (_, k) => fx(o.f, 'n')(k + (o.n0 == null ? 1 : o.n0)));
    const n = vals.length, top = o.max || Math.max(...vals.map(Math.abs)) * 1.15 || 1, base = b.y + b.h - 50, H = b.h - 110, bw = (b.w - 40) / n;
    g.line(b.x + 10, base, b.x + b.w - 10, base, C.dim, 2.5, ease(p * 2));
    vals.forEach((val, k) => {
      const q = ease(p * 1.7 - (k * 0.7) / n), h = (val / top) * H * q, x = b.x + 20 + k * bw + bw * 0.16, w = bw * 0.68, hot = Array.isArray(o.hl) ? o.hl.includes(k) : k === o.hl || (o.hl === -1 && k === n - 1);
      g.rect(x, base - Math.max(h, 0), w, Math.abs(h), null, hot ? 'rgba(255,214,10,.88)' : o.c || 'rgba(41,151,255,.8)');
      if (o.l) g.text(String(o.l[k]), x + w / 2, base + 28, { ...SANS, size: 22, col: C.dim });
      if (o.show && q > 0.95) g.text(fmt(val), x + w / 2, base - h - 22, { ...SANS, size: 22, col: C.ink, weight: 600 });
    });
    if (o.yl) g.text(o.yl, b.x + 16, b.y + 16, { ...SANS, size: 24, col: C.dim, align: 'left' });
  };
  /* a histogram on a number scale: h: [[from, to, frequency density]], ax: [lo, hi, step] */
  V.hist = (g, S, b, o, p) => {
    const [lo, hi, st] = o.ax, top = Math.max(...o.h.map((r) => r[2])) * 1.2, v = g.view(lo, hi, 0, top, b.x + 40, b.y + 20, b.w - 60, b.h - 80);
    g.axes(v, { a: ease(p * 2), sx: st, sy: o.sy || Math.ceil(top / 5), yl: 'f.d.', xl: o.xl || 'x' });
    o.h.forEach(([a, z, d], k) => { const q = ease(p * 1.8 - k * 0.15); g.rect(v.X(a), v.Y(d * q), v.X(z) - v.X(a), v.Y(0) - v.Y(d * q), 'rgba(100,210,255,.9)', k === o.hl ? 'rgba(255,214,10,.6)' : 'rgba(41,151,255,.45)'); });
  };
  /* scatter: n points with correlation r, line: regression line, mean: mark the mean point */
  V.scatter = (g, S, b, o, p) => {
    const pts = memo('sc' + o.r + o.n + o.seed, () => { const r = EL.rng(o.seed || 11), rho = o.r == null ? 0.8 : o.r, out = []; for (let k = 0; k < (o.n || 24); k++) { const x = 0.08 + 0.84 * r(), z = (r() + r() + r() - 1.5) * 0.55; out.push([x, clamp(0.5 + rho * (x - 0.5) * 0.9 + Math.sqrt(1 - rho * rho) * z * 0.5, 0.04, 0.96)]); } return out; });
    const X = (x) => b.x + 40 + x * (b.w - 60), Y = (y) => b.y + b.h - 40 - y * (b.h - 60);
    g.line(X(0), Y(0), X(1), Y(0), C.dim, 2.5, ease(p * 2)); g.line(X(0), Y(0), X(0), Y(1), C.dim, 2.5, ease(p * 2));
    if (o.xl) g.text(o.xl, X(1), Y(0) + 30, { ...SANS, size: 22, col: C.dim, align: 'right' }); if (o.yl) g.text(o.yl, X(0) - 10, Y(1) - 24, { ...SANS, size: 22, col: C.dim, align: 'left' });
    pts.forEach(([x, y], k) => { const q = clamp(p * 2.4 - 0.3 - k * 0.03, 0, 1); if (q > 0) g.alpha(q, () => g.dot(X(x), Y(y), 7, C.cyan, false)); });
    if (o.line || o.mean) {
      const n = pts.length, mx = pts.reduce((s, q) => s + q[0], 0) / n, my = pts.reduce((s, q) => s + q[1], 0) / n, sxy = pts.reduce((s, q) => s + (q[0] - mx) * (q[1] - my), 0), sxx = pts.reduce((s, q) => s + (q[0] - mx) ** 2, 0), m = sxy / sxx;
      if (o.line) L(g, [X(0.02), Y(my + m * (0.02 - mx))], [X(0.98), Y(my + m * (0.98 - mx))], C.gold, 4, ease(p * 2.3 - 1.1));
      if (o.mean && p > 0.8) { g.dot(X(mx), Y(my), 10, C.pink); g.text('(x̄, ȳ)', X(mx) + 16, Y(my) - 28, { ...SANS, size: 24, col: C.pink, align: 'left', weight: 600 }); }
    }
  };
  /* a triangle: p: three points (any units), l: vertex labels, s: side labels (side k joins vertex k and k+1),
     right: vertex index with a right angle, ang: [[vertex, label]], copy: scale factor for a similar copy */
  V.tri = (g, S, b, o, p) => {
    const P = o.p || [[0, 0], [4, 0], [4, 3]], copy = o.copy || 0, wid = copy ? b.w / (1 + copy) - 40 : b.w - 160;
    const xs = P.map((q) => q[0]), ys = P.map((q) => q[1]), mnx = Math.min(...xs), mxx = Math.max(...xs), mny = Math.min(...ys), mxy = Math.max(...ys);
    const draw = (k0, ox, sc0, q) => {
      const sc = sc0 * Math.min(wid / (mxx - mnx || 1), (b.h - 180) / (mxy - mny || 1)), cx = (mnx + mxx) / 2, cy = (mny + mxy) / 2;
      const Q = P.map(([x, y]) => [ox + (x - cx) * sc, b.y + b.h / 2 + 10 - (y - cy) * sc]), G0 = [(Q[0][0] + Q[1][0] + Q[2][0]) / 3, (Q[0][1] + Q[1][1] + Q[2][1]) / 3];
      g.poly(Q, null, `rgba(41,151,255,${(0.1 * ease(q * 2 - 1)).toFixed(3)})`);
      for (let k = 0; k < 3; k++) L(g, Q[k], Q[(k + 1) % 3], k0 ? C.gold : C.ink, 3.5, ease(q * 2.6 - k * 0.5));
      if (q < 0.6) return Q;
      const a = (q - 0.6) / 0.4;
      (o.l || []).forEach((t, k) => { const d = norm([Q[k][0] - G0[0], Q[k][1] - G0[1]]); g.text(t, Q[k][0] + d[0] * 34, Q[k][1] + d[1] * 34, { ...SANS, size: 30, weight: 600, a }); });
      (o.s || []).forEach((t, k) => { if (!t) return; const A = Q[k], B = Q[(k + 1) % 3], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = norm([M[0] - G0[0], M[1] - G0[1]]); g.text(k0 && /^\d+(\.\d+)?$/.test(t) ? fmt(+t * copy) : t, M[0] + d[0] * 36, M[1] + d[1] * 36, { size: 30, italic: true, col: C.cyan, a }); });
      if (o.right != null) { const k = o.right; rightMark(g, Q[k], Q[(k + 1) % 3], Q[(k + 2) % 3], 24); }
      (o.ang || []).forEach(([k, t]) => angleArc(g, Q[k], Q[(k + 1) % 3], Q[(k + 2) % 3], 46, C.gold, t, a));
      if (o.g) { for (let k = 0; k < 3; k++) { const A = Q[k], B = Q[(k + 1) % 3], Cc = Q[(k + 2) % 3]; L(g, A, [(B[0] + Cc[0]) / 2, (B[1] + Cc[1]) / 2], 'rgba(100,210,255,.6)', 2, a, [8, 8]); } g.dot(G0[0], G0[1], 10, C.gold); g.text('G', G0[0] + 22, G0[1] - 22, { ...SANS, size: 28, weight: 700, col: C.gold, a }); }
      return Q;
    };
    if (!copy) draw(0, b.x + b.w / 2, 1, p);
    else { draw(0, b.x + b.w * 0.27, 0.62, p); draw(1, b.x + b.w * 0.7, 0.62 * copy, clamp(p * 1.5 - 0.5, 0, 1)); }
  };
  /* circle theorems and sectors: kind centre | semi | tangent | cyclic | sector | chord | same */
  V.circ = (g, S, b, o, p) => {
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2 + 10, R = Math.min(b.w, b.h) * 0.36, w = S.w * 0.35, P = (a) => [cx + R * Math.cos(a), cy - R * Math.sin(a)], O = [cx, cy], k = o.kind || 'centre', q = ease(p * 2 - 0.8);
    g.circle(cx, cy, R, 'rgba(245,245,247,.55)', 3, ease(p * 2));
    if (p > 0.4) g.dot(cx, cy, 6, C.ink, false);
    const lab = (t, Q, dx = 0, dy = 0) => g.text(t, Q[0] + dx, Q[1] + dy, { ...SANS, size: 28, weight: 600, a: q });
    if (k === 'centre' || k === 'same') {
      const A = P(-2.5), B = P(-0.62), Cc = P(1.6 + 0.75 * Math.sin(w)), D = P(2.6 + 0.3 * Math.sin(w + 1));
      L(g, A, Cc, C.gold, 3, q); L(g, B, Cc, C.gold, 3, q); lab('A', A, -26, 24); lab('B', B, 26, 24); lab('C', Cc, 0, -30);
      if (k === 'centre') { L(g, O, A, C.cyan, 3, q); L(g, O, B, C.cyan, 3, q); lab('O', O, 0, 30); angleArc(g, O, A, B, 40, C.cyan, '2x', q); angleArc(g, Cc, A, B, 50, C.gold, 'x', q); }
      else { L(g, A, D, C.pink, 3, q); L(g, B, D, C.pink, 3, q); lab('D', D, -24, -24); angleArc(g, Cc, A, B, 50, C.gold, 'x', q); angleArc(g, D, A, B, 50, C.pink, 'x', q); }
    } else if (k === 'semi') {
      const A = P(Math.PI), B = P(0), Cc = P(0.35 + 2.45 * (0.5 + 0.5 * Math.sin(w)));
      L(g, A, B, C.cyan, 3, q); L(g, A, Cc, C.gold, 3, q); L(g, B, Cc, C.gold, 3, q); if (q > 0.9) rightMark(g, Cc, A, B, 24, C.gold); lab('A', A, -28); lab('B', B, 28); lab('C', Cc, 0, -30);
    } else if (k === 'tangent') {
      const a = 1.1 + 0.5 * Math.sin(w), T = P(a), d = [-Math.sin(a), -Math.cos(a)];
      L(g, O, T, C.cyan, 3, q); L(g, [T[0] - d[0] * 330, T[1] - d[1] * 330], [T[0] + d[0] * 330, T[1] + d[1] * 330], C.gold, 3.5, q); if (q > 0.9) rightMark(g, T, O, [T[0] + d[0] * 50, T[1] + d[1] * 50], 22, C.gold); lab('O', O, 0, 30); lab('T', T, 24 * Math.cos(a), -24 * Math.sin(a) - 10);
    } else if (k === 'alt') {
      const T = P(-Math.PI / 2), A = P(-0.35), Cc = P(2.25 + 0.35 * Math.sin(w));
      L(g, [T[0] - 360, T[1]], [T[0] + 360, T[1]], C.cyan, 3.5, q); L(g, T, A, C.gold, 3, q); L(g, T, Cc, C.pink, 3, q); L(g, A, Cc, C.pink, 3, q);
      angleArc(g, T, [T[0] + 100, T[1]], A, 56, C.gold, 'x', q); angleArc(g, Cc, T, A, 50, C.pink, 'x', q); lab('T', T, 0, 34); lab('A', A, 28, 16); lab('C', Cc, -26, -20);
    } else if (k === 'cyclic') {
      const pts = [P(2.3 + 0.12 * Math.sin(w)), P(0.6), P(-0.7 + 0.1 * Math.sin(w + 2)), P(-2.4)];
      for (let j = 0; j < 4; j++) L(g, pts[j], pts[(j + 1) % 4], C.gold, 3, q);
      angleArc(g, pts[0], pts[1], pts[3], 44, C.cyan, 'x', q); angleArc(g, pts[2], pts[3], pts[1], 44, C.pink, '180° − x', q);
    } else if (k === 'sector') {
      const th = 1.1 + 0.55 * Math.sin(w), ctx = g.ctx; g.alpha(q, () => { ctx.save(); ctx.fillStyle = FILL; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, 0, -th, true); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, R, 0, -th, true); ctx.stroke(); ctx.restore(); });
      L(g, O, P(0), C.cyan, 3, q); L(g, O, P(th), C.cyan, 3, q); angleArc(g, O, P(0), P(th), 46, C.ink, 'θ', q); g.text('r', cx + R / 2, cy + 26, { size: 30, italic: true, col: C.cyan, a: q });
    } else if (k === 'chord') {
      const A = P(-2.4 + 0.15 * Math.sin(w)), B = P(-0.74 - 0.15 * Math.sin(w)), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      L(g, A, B, C.gold, 3.5, q); L(g, O, M, C.cyan, 3, q, [10, 8]); if (q > 0.9) rightMark(g, M, O, B, 20, C.cyan); lab('A', A, -24, 22); lab('B', B, 24, 22); lab('M', M, 0, 32);
    }
  };
  /* the unit circle; wave: also unroll the sine (or fn: 'cos' | 'tan') graph beside it */
  V.unit = (g, S, b, o, p) => {
    const R = Math.min(b.h * 0.34, o.wave ? b.w * 0.2 : b.w * 0.34), cx = b.x + (o.wave ? R + 50 : b.w / 2), cy = b.y + b.h / 2, th = p < 1 ? p * 0.9 : 0.9 + ((S.w * 0.45) % TAU);
    g.line(cx - R - 30, cy, cx + R + 30, cy, C.dim, 2, ease(p * 2)); g.line(cx, cy + R + 30, cx, cy - R - 30, C.dim, 2, ease(p * 2));
    g.circle(cx, cy, R, 'rgba(245,245,247,.6)', 3, ease(p * 1.6));
    const Pt = [cx + R * Math.cos(th), cy - R * Math.sin(th)], q = ease(p * 2 - 0.6);
    L(g, [cx, cy], Pt, C.ink, 3, q); L(g, [cx, cy], [Pt[0], cy], C.cyan, 5, q); L(g, [Pt[0], cy], Pt, C.gold, 5, q);
    if (q > 0.5) { g.dot(Pt[0], Pt[1], 9, C.ink); angleArc(g, [cx, cy], [cx + 10, cy], Pt, 36, C.dim, 'θ', 1); }
    g.text('cos θ', (cx + Pt[0]) / 2, cy + (Math.sin(th) > 0 ? 30 : -30), { size: 24, italic: true, col: C.cyan, a: q });
    g.text('sin θ', Pt[0] + (Math.cos(th) > 0 ? 50 : -50), (cy + Pt[1]) / 2, { size: 24, italic: true, col: C.gold, a: q });
    if (o.wave) {
      const x0 = cx + R + 70, x1 = b.x + b.w - 10, f = o.fn === 'cos' ? Math.cos : o.fn === 'tan' ? Math.tan : Math.sin, X = (a) => x0 + (a / TAU) * (x1 - x0), Y = (y) => cy - clamp(y, -1.6, 1.6) * R;
      g.line(x0, cy, x1, cy, C.dim, 2, ease(p * 2));
      const pts = []; for (let k = 0; k <= 200; k++) { const a = (TAU * k) / 200, y = f(a); if (o.fn === 'tan' && Math.abs(y) > 1.6) { if (pts.length > 1) g.curve(pts.splice(0), C.blue, 4, q); pts.length = 0; continue; } pts.push([X(a), Y(y)]); }
      g.curve(pts, C.blue, 4, q);
      const a = th % TAU, y = f(a); if (q > 0.9 && Math.abs(y) < 1.6) { g.line(Pt[0], o.fn === 'cos' ? cy - Math.cos(th) * R : Pt[1], X(a), Y(y), 'rgba(255,214,10,.5)', 2, 1, [6, 8]); g.dot(X(a), Y(y), 8, C.gold); }
      [[Math.PI, 'π'], [TAU, '2π']].forEach(([a, t]) => g.text(t, X(a), cy + 30, { size: 24, col: C.dim, a: q }));
    }
  };
  /* vectors on a grid: v: [[x, y, label, colour]], sum: add tip to tail with the resultant, r: half-width */
  V.vec = (g, S, b, o, p) => {
    const ry = o.r || 5, rx = (ry * b.w) / b.h, v = g.view(-rx, rx, -ry, ry, b.x, b.y, b.w, b.h);
    g.alpha(0.5 * ease(p * 2), () => { for (let x = Math.ceil(-rx); x <= rx; x++) g.line(v.X(x), b.y, v.X(x), b.y + b.h, C.grid2, 1.5); for (let y = -ry; y <= ry; y++) g.line(b.x, v.Y(y), b.x + b.w, v.Y(y), C.grid2, 1.5); });
    g.axes(v, { a: ease(p * 2), ticks: false });
    let ox = 0, oy = 0;
    (o.v || []).forEach(([x, y, l, col], k) => {
      const q = stage(p, k, o.v.length, 0.35), sx = o.sum ? ox : 0, sy = o.sum ? oy : 0, c = col || PAL[k % 5];
      g.arrow(v.X(sx), v.Y(sy), v.X(sx + x), v.Y(sy + y), c, 4.5, ease(q * 1.4));
      if (q > 0.7 && l) g.text(l, v.X(sx + x / 2) - 26 * Math.sign(y || 1), v.Y(sy + y / 2) - 26 * Math.sign(x || 1), { size: 30, italic: true, weight: 700, col: c, a: (q - 0.7) / 0.3 });
      ox += x; oy += y;
    });
    if (o.sum && p > 0.7) { const q = ease((p - 0.7) / 0.3); g.arrow(v.X(0), v.Y(0), v.X(ox), v.Y(oy), C.ink, 5, q); if (q > 0.9 && o.rl) g.text(o.rl, v.X(ox / 2) + 30, v.Y(oy / 2) + 30, { size: 30, italic: true, weight: 700 }); }
  };
  /* the Argand diagram: z: [[re, im, label]], arg: show the angle of the first, circ: [re, im, r] locus,
     roots: n (nth roots of unity, slowly turning), conj: reflect the first point */
  V.argand = (g, S, b, o, p) => {
    const ry = o.r || 4, rx = (ry * b.w) / b.h, v = g.view(-rx, rx, -ry, ry, b.x, b.y, b.w, b.h);
    g.axes(v, { a: ease(p * 2), xl: 'Re', yl: 'Im', sx: 1, sy: 1, nums: false });
    if (o.circ) { const [a, c, r] = o.circ.map(num); g.circle(v.X(a), v.Y(c), v.X(r) - v.X(0), C.gold, 3.5, ease(p * 2 - 0.8)); g.dot(v.X(a), v.Y(c), 6, C.gold); }
    if (o.roots) {
      const n = o.roots, R = o.rr || 2.6, t0 = p >= 1 ? S.w * 0.12 : 0, pts = Array.from({ length: n }, (_, k) => [v.X(R * Math.cos(t0 + (TAU * k) / n)), v.Y(R * Math.sin(t0 + (TAU * k) / n))]);
      g.circle(v.X(0), v.Y(0), v.X(R) - v.X(0), 'rgba(245,245,247,.3)', 2, ease(p * 2));
      const q = ease(p * 2 - 0.6); if (q > 0) { g.poly(pts, `rgba(100,210,255,${(0.7 * q).toFixed(2)})`, `rgba(41,151,255,${(0.12 * q).toFixed(2)})`); pts.forEach((P) => g.dot(P[0], P[1], 8, C.gold)); }
    }
    (o.z || []).forEach(([a, c, l], k) => {
      const q = stage(p, k, o.z.length, 0.4), P = [v.X(a), v.Y(c)];
      g.arrow(v.X(0), v.Y(0), P[0], P[1], PAL[k % 5], 4, ease(q * 1.5)); if (q > 0.6) { g.dot(P[0], P[1], 8, PAL[k % 5]); if (l) g.text(l, P[0] + 20, P[1] - 26, { size: 30, italic: true, weight: 700, col: PAL[k % 5], align: 'left' }); }
      if (k === 0 && o.arg && q > 0.8) angleArc(g, [v.X(0), v.Y(0)], [v.X(1), v.Y(0)], P, 54, C.pink, 'θ', (q - 0.8) / 0.2);
      if (k === 0 && o.conj && q > 0.8) { g.line(P[0], P[1], P[0], v.Y(-c), C.dim, 2, 1, [8, 8]); g.dot(P[0], v.Y(-c), 8, C.pink); g.text('z*', P[0] + 20, v.Y(-c) + 28, { size: 30, italic: true, col: C.pink, align: 'left' }); }
    });
  };
  /* a network: n: [[x, y, label]] in 0..1, e: [[i, j, weight]], hl: edges to light in order, dir: arrows */
  V.net = (g, S, b, o, p) => {
    const N = o.n.map(([x, y]) => [b.x + 60 + x * (b.w - 120), b.y + 50 + y * (b.h - 100)]), hl = o.hl || [];
    o.e.forEach(([i, j, wt], k) => {
      const q = clamp(p * 2.2 - k * 0.06, 0, 1), on = hl.indexOf(k), lit = on >= 0 && p > 0.5 + (on * 0.5) / Math.max(1, hl.length), A = N[i], B = N[j], d = norm([B[0] - A[0], B[1] - A[1]]), A2 = [A[0] + d[0] * 26, A[1] + d[1] * 26], B2 = [B[0] - d[0] * 26, B[1] - d[1] * 26];
      if (o.dir) g.arrow(A2[0], A2[1], B2[0], B2[1], lit ? C.gold : 'rgba(245,245,247,.6)', lit ? 5 : 3, q); else L(g, A2, B2, lit ? C.gold : 'rgba(245,245,247,.55)', lit ? 6 : 3, q);
      if (wt != null && q > 0.9) { const M = [(A[0] + B[0]) / 2 - d[1] * 22, (A[1] + B[1]) / 2 + d[0] * 22]; g.text(String(wt), M[0], M[1], { ...SANS, size: 24, weight: 600, col: lit ? C.gold : C.cyan }); }
    });
    if (hl.length && p >= 1) { const k = Math.floor(S.w * 0.6) % hl.length, f = (S.w * 0.6) % 1, [i, j] = o.e[hl[k]]; g.dot(lerp(N[i][0], N[j][0], f), lerp(N[i][1], N[j][1], f), 7, C.gold); }
    N.forEach((P, k) => { const q = clamp(p * 3 - k * 0.1, 0, 1); if (q <= 0) return; g.alpha(q, () => {
      if ((o.bare || []).includes(k)) return g.text(o.n[k][2] || '', P[0], P[1] + 1, { ...SANS, size: 28, weight: 700, col: C.gold });
      if ((o.sq || []).includes(k)) g.rect(P[0] - 24, P[1] - 24, 48, 48, C.cyan, '#0b1830');
      else { g.ctx.save(); g.ctx.fillStyle = '#0b1830'; g.ctx.beginPath(); g.ctx.arc(P[0], P[1], 24, 0, TAU); g.ctx.fill(); g.ctx.restore(); g.circle(P[0], P[1], 24, C.cyan, 3); }
      g.text(o.n[k][2] || '', P[0], P[1] + 1, { ...SANS, size: 24, weight: 700 }); }); });
  };
  /* a two-stage tree: p: [P(A), P(B | A), P(B | not A)], l: ['A', "A'", 'B', "B'"] */
  V.tree = (g, S, b, o, p) => {
    const [pa, pb, pc] = o.p || [0.3, 0.6, 0.2], l = o.l || ['A', "A'", 'B', "B'"], x0 = b.x + 40, x1 = b.x + b.w * 0.42, x2 = b.x + b.w * 0.78, yc = b.y + b.h / 2, dy1 = b.h * 0.25, dy2 = b.h * 0.12;
    const br = (A, B, t, k) => { const q = ease(p * 2.6 - k * 0.3); L(g, A, B, C.ink, 3, q); if (q > 0.9) g.text(t, (A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 22, { ...SANS, size: 24, col: C.cyan, weight: 600 }); };
    const R = [x0, yc], A1 = [x1, yc - dy1], A2 = [x1, yc + dy1];
    br(R, A1, fmt(pa), 0); br(R, A2, fmt(1 - pa), 0);
    [[A1, pb, pa], [A2, pc, 1 - pa]].forEach(([P0, q0, w], j) => {
      const U = [x2, P0[1] - dy2], D = [x2, P0[1] + dy2]; br(P0, U, fmt(q0), 1 + j); br(P0, D, fmt(1 - q0), 1 + j);
      if (p > 0.75) { const a = (p - 0.75) / 0.25; g.text(l[j], P0[0] + 8, P0[1] + (j ? 30 : -30), { ...SANS, size: 26, weight: 700, a }); g.text(`${l[2]}  ${fmt(w * q0)}`, U[0] + 14, U[1], { ...SANS, size: 22, align: 'left', col: C.gold, a }); g.text(`${l[3]}  ${fmt(w * (1 - q0))}`, D[0] + 14, D[1], { ...SANS, size: 22, align: 'left', col: C.dim, a }); }
    });
    g.dot(R[0], R[1], 7, C.ink, false);
  };
  /* a two-set Venn diagram: n: [only A, both, only B, neither], l: ['A', 'B'] */
  V.venn = (g, S, b, o, p) => {
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2, r = Math.min(b.w * 0.26, b.h * 0.36), d = r * 0.62, n = o.n || [], l = o.l || ['A', 'B'], ctx = g.ctx, q = ease(p * 2 - 0.6);
    g.rect(b.x + 20, b.y + 20, b.w - 40, b.h - 40, 'rgba(245,245,247,.5)');
    g.alpha(q, () => { ctx.save(); ctx.beginPath(); ctx.arc(cx - d, cy, r, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(255,214,10,.28)'; ctx.beginPath(); ctx.arc(cx + d, cy, r, 0, TAU); ctx.fill(); ctx.restore(); });
    g.circle(cx - d, cy, r, C.blue, 3.5, ease(p * 2)); g.circle(cx + d, cy, r, C.pink, 3.5, ease(p * 2 - 0.3));
    g.text(l[0], cx - d - r * 0.7, cy - r * 0.86, { ...SANS, size: 32, weight: 700, col: C.blue, a: q }); g.text(l[1], cx + d + r * 0.7, cy - r * 0.86, { ...SANS, size: 32, weight: 700, col: C.pink, a: q });
    [[cx - d - r * 0.45, cy], [cx, cy], [cx + d + r * 0.45, cy], [b.x + 70, b.y + b.h - 60]].forEach((P, k) => n[k] != null && g.text(String(n[k]), P[0], P[1], { ...SANS, size: 34, weight: 600, a: clamp(p * 3 - 1.5 - k * 0.2, 0, 1) }));
  };
  /* a linear transformation of the plane: M: [[a, b], [c, d]], applied and released in a slow loop */
  V.grid = (g, S, b, o, p) => {
    const M = o.M || [[1, 1], [0, 1]], k = p < 1 ? 0 : ease(0.5 - 0.5 * Math.cos(S.w * 0.55)), A = [[lerp(1, M[0][0], k), lerp(0, M[0][1], k)], [lerp(0, M[1][0], k), lerp(1, M[1][1], k)]];
    const ry = o.r || 4, rx = (ry * b.w) / b.h, v = g.view(-rx, rx, -ry, ry, b.x, b.y, b.w, b.h), T = ([x, y]) => [v.X(A[0][0] * x + A[0][1] * y), v.Y(A[1][0] * x + A[1][1] * y)];
    const ctx = g.ctx; ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip();
    g.alpha(ease(p * 2), () => { for (let j = -8; j <= 8; j++) { L(g, T([j, -8]), T([j, 8]), j ? 'rgba(41,151,255,.35)' : 'rgba(245,245,247,.6)', j ? 1.5 : 2.5); L(g, T([-8, j]), T([8, j]), j ? 'rgba(41,151,255,.35)' : 'rgba(245,245,247,.6)', j ? 1.5 : 2.5); } });
    ctx.restore();
    const q = ease(p * 2 - 0.5); g.alpha(q, () => g.poly([T([0, 0]), T([1, 0]), T([1, 1]), T([0, 1])], null, 'rgba(255,214,10,.3)'));
    g.arrow(v.X(0), v.Y(0), ...T([1, 0]), C.gold, 5, q); g.arrow(v.X(0), v.Y(0), ...T([0, 1]), C.pink, 5, q);
    if (q > 0.9) g.text(`det = ${fmt(A[0][0] * A[1][1] - A[0][1] * A[1][0])}`, b.x + b.w - 20, b.y + 30, { ...SANS, size: 26, align: 'right', col: C.gold, weight: 600 });
  };
  /* transformations of a flag shape: kind reflect | rotate | enlarge | translate */
  V.trans = (g, S, b, o, p) => {
    const ry = 6, rx = (ry * b.w) / b.h, v = g.view(-rx, rx, -ry, ry, b.x, b.y, b.w, b.h), k = p < 1 ? 0 : ease(0.5 - 0.5 * Math.cos(S.w * 0.6)), shape = [[1, 1], [3, 1], [3, 2], [2, 2], [2, 4], [1, 4]];
    g.alpha(0.45 * ease(p * 2), () => { for (let x = Math.ceil(-rx); x <= rx; x++) g.line(v.X(x), b.y, v.X(x), b.y + b.h, C.grid2, 1); for (let y = -ry; y <= ry; y++) g.line(b.x, v.Y(y), b.x + b.w, v.Y(y), C.grid2, 1); });
    g.axes(v, { a: ease(p * 2), ticks: false });
    const kind = o.kind || 'reflect', img = ([x, y], t) => {
      if (kind === 'reflect') return [lerp(x, -x, t), y];
      if (kind === 'rotate') { const a = (Math.PI / 2) * t; return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]; }
      if (kind === 'enlarge') { const s = lerp(1, -1, t); return [x * s, y * s]; }
      return [x + lerp(0, -5, t), y + lerp(0, -5, t)];
    };
    const draw = (t, col, fill) => g.poly(shape.map((P) => img(P, t)).map(([x, y]) => [v.X(x), v.Y(y)]), col, fill);
    g.alpha(ease(p * 2 - 0.4), () => draw(0, C.blue, 'rgba(41,151,255,.35)'));
    if (p > 0.6) { g.alpha(0.35, () => draw(1, C.gold, null)); draw(k, C.gold, 'rgba(255,214,10,.3)'); }
    if (kind === 'reflect' && p > 0.6) g.line(v.X(0), b.y, v.X(0), b.y + b.h, C.pink, 3, 1, [12, 8]);
    if ((kind === 'rotate' || kind === 'enlarge') && p > 0.6) g.dot(v.X(0), v.Y(0), 9, C.pink);
  };
  /* a turning wireframe solid: kind cuboid | prism | pyramid | cylinder | cone | sphere | frustum */
  V.solid = (g, S, b, o, p) => {
    const kind = o.kind || 'cuboid', a = (p >= 1 ? S.w * 0.35 : 0) + 0.6, tilt = 0.42, s = Math.min(b.w, b.h) * 0.27, cx = b.x + b.w / 2, cy = b.y + b.h / 2 + 20;
    const pr = ([x, y, z]) => { const X = x * Math.cos(a) + z * Math.sin(a), Z = -x * Math.sin(a) + z * Math.cos(a), Y = y * Math.cos(tilt) - Z * Math.sin(tilt); return [cx + X * s, cy - Y * s]; };
    const segs = [], ring = (y, r, n = 48) => { for (let k = 0; k < n; k++) { const t1 = (TAU * k) / n, t2 = (TAU * (k + 1)) / n; segs.push([[r * Math.cos(t1), y, r * Math.sin(t1)], [r * Math.cos(t2), y, r * Math.sin(t2)]]); } };
    if (kind === 'cuboid' || kind === 'prism' || kind === 'pyramid') {
      const base = kind === 'prism' ? [[-1.2, -0.7, -0.6], [1.2, -0.7, -0.6], [0, -0.7, 0.9]] : [[-1.2, -0.7, -0.8], [1.2, -0.7, -0.8], [1.2, -0.7, 0.8], [-1.2, -0.7, 0.8]];
      base.forEach((P, k) => segs.push([P, base[(k + 1) % base.length]]));
      if (kind === 'pyramid') base.forEach((P) => segs.push([P, [0, 1.1, 0]]));
      else { const top = base.map(([x, , z]) => (kind === 'prism' ? [x, 1, z] : [x, 0.8, z])); top.forEach((P, k) => { segs.push([P, top[(k + 1) % top.length]]); segs.push([P, base[k]]); }); }
    } else if (kind === 'cylinder' || kind === 'cone' || kind === 'frustum') {
      ring(-0.8, 1); if (kind === 'cylinder') ring(0.8, 1); if (kind === 'frustum') ring(0.8, 0.5);
      for (let k = 0; k < 4; k++) { const t = (TAU * k) / 4 + 0.4, P = [Math.cos(t), -0.8, Math.sin(t)]; segs.push([P, kind === 'cone' ? [0, 1, 0] : [P[0] * (kind === 'frustum' ? 0.5 : 1), 0.8, P[2] * (kind === 'frustum' ? 0.5 : 1)]]); }
    } else { for (let k = -2; k <= 2; k++) ring(0.36 * k * 1.1, Math.sqrt(Math.max(0, 1 - (0.4 * k) ** 2)) * 1.05); for (let k = 0; k < 6; k++) { const t = (Math.PI * k) / 6; for (let j = 0; j < 36; j++) { const u1 = (TAU * j) / 36, u2 = (TAU * (j + 1)) / 36; segs.push([[1.05 * Math.sin(u1) * Math.cos(t), 1.05 * Math.cos(u1), 1.05 * Math.sin(u1) * Math.sin(t)], [1.05 * Math.sin(u2) * Math.cos(t), 1.05 * Math.cos(u2), 1.05 * Math.sin(u2) * Math.sin(t)]]); } } }
    const n = segs.length, q = clamp(p * 1.5, 0, 1);
    segs.forEach(([A, B], k) => { if (k / n <= q) L(g, pr(A), pr(B), kind === 'sphere' ? 'rgba(100,210,255,.7)' : C.cyan, kind === 'sphere' ? 2 : 3); });
    if (o.h && p > 0.8) { const top = kind === 'cone' || kind === 'pyramid' ? [0, 1.1, 0] : [0, 0.8, 0]; L(g, pr([0, -0.7, 0]), pr(top), C.gold, 3, 1, [8, 8]); g.text('h', pr([0, 0.1, 0])[0] + 24, pr([0, 0.1, 0])[1], { size: 30, italic: true, col: C.gold }); }
  };
  /* mechanics diagrams: kind incline | hang | pulley | beam | lift | particle */
  V.force = (g, S, b, o, p) => {
    const kind = o.kind || 'incline', q = ease(p * 2 - 0.5), lab = (t, x, y, col) => g.text(t, x, y, { size: 30, italic: true, weight: 600, col, a: q });
    const arrow = (x, y, dx, dy, col, k) => g.arrow(x, y, x + dx, y + dy, col, 4.5, ease(p * 2.2 - 0.6 - k * 0.2));
    if (kind === 'incline') {
      const al = (o.a || 28) * (Math.PI / 180), x0 = b.x + 60, y0 = b.y + b.h - 60, len = b.w - 120, x1 = x0 + len, y1 = y0 - len * Math.tan(al) * 0.55;
      g.poly([[x0, y0], [x1, y0], [x1, y1]], 'rgba(245,245,247,.7)', 'rgba(41,151,255,.1)'); angleArc(g, [x0, y0], [x0 + 50, y0], [x1, y1], 80, C.dim, 'α', ease(p * 2));
      const t = 0.55, P = [lerp(x0, x1, t), lerp(y0, y1, t)], u = norm([x1 - x0, y1 - y0]), nrm = [u[1], -u[0]], c = [P[0] + nrm[0] * 34, P[1] + nrm[1] * 34];
      g.ctx.save(); g.ctx.translate(c[0], c[1]); g.ctx.rotate(Math.atan2(u[1], u[0])); g.ctx.fillStyle = 'rgba(41,151,255,.85)'; g.ctx.fillRect(-46, -34, 92, 68); g.ctx.restore();
      arrow(c[0], c[1], 0, 150, C.pink, 0); lab('mg', c[0] + 26, c[1] + 160, C.pink);
      arrow(c[0], c[1], nrm[0] * 140, nrm[1] * 140, C.cyan, 1); lab('R', c[0] + nrm[0] * 170, c[1] + nrm[1] * 170, C.cyan);
      arrow(c[0], c[1], u[0] * 150, u[1] * 150, C.gold, 2); lab(o.up || 'F', c[0] + u[0] * 186, c[1] + u[1] * 186, C.gold);
    } else if (kind === 'hang') {
      const top = b.y + 50, A = [b.x + b.w * 0.18, top], B = [b.x + b.w * 0.82, top], P = [b.x + b.w * 0.45, b.y + b.h * 0.55];
      g.line(b.x + 40, top, b.x + b.w - 40, top, C.dim, 5); L(g, A, P, C.ink, 3, ease(p * 2)); L(g, B, P, C.ink, 3, ease(p * 2));
      const ua = norm([A[0] - P[0], A[1] - P[1]]), ub = norm([B[0] - P[0], B[1] - P[1]]);
      arrow(P[0], P[1], ua[0] * 130, ua[1] * 130, C.cyan, 0); arrow(P[0], P[1], ub[0] * 130, ub[1] * 130, C.gold, 1); arrow(P[0], P[1], 0, 150, C.pink, 2);
      g.dot(P[0], P[1], 14, C.ink); lab('T₁', P[0] + ua[0] * 160, P[1] + ua[1] * 160 + 10, C.cyan); lab('T₂', P[0] + ub[0] * 160, P[1] + ub[1] * 160 + 10, C.gold); lab('W', P[0] + 30, P[1] + 160, C.pink);
    } else if (kind === 'pulley') {
      const cx = b.x + b.w / 2, cy = b.y + 90, r = 50, d = p >= 1 ? 40 * Math.sin(S.w * 0.7) : 0, la = b.h * 0.42 + d, lb = b.h * 0.42 - d;
      g.circle(cx, cy, r, C.ink, 4, ease(p * 2)); g.line(cx, b.y + 10, cx, cy, C.dim, 4);
      L(g, [cx - r, cy], [cx - r, cy + la], C.ink, 3, ease(p * 2)); L(g, [cx + r, cy], [cx + r, cy + lb], C.ink, 3, ease(p * 2));
      g.rect(cx - r - 40, cy + la, 80, 70, null, 'rgba(41,151,255,.85)'); g.rect(cx + r - 35, cy + lb, 70, 60, null, 'rgba(255,214,10,.85)');
      lab('A', cx - r, cy + la + 36, '#000'); lab('B', cx + r, cy + lb + 31, '#000');
      arrow(cx - r, cy + la, 0, -110, C.cyan, 0); arrow(cx + r, cy + lb, 0, -110, C.cyan, 0); lab('T', cx - r - 34, cy + la - 70, C.cyan); lab('T', cx + r + 34, cy + lb - 70, C.cyan);
      arrow(cx - r, cy + la + 70, 0, 120, C.pink, 1); arrow(cx + r, cy + lb + 60, 0, 100, C.pink, 1);
    } else if (kind === 'ladder') {
      const gy = b.y + b.h - 50, wx = b.x + b.w - 130, foot = [wx - 300, gy], top = [wx, gy - 520], M = [(foot[0] + top[0]) / 2, (foot[1] + top[1]) / 2];
      g.line(b.x + 30, gy, wx + 60, gy, C.dim, 5, ease(p * 2)); g.line(wx, gy, wx, b.y + 20, C.dim, 5, ease(p * 2)); L(g, foot, top, C.gold, 7, ease(p * 2 - 0.2)); angleArc(g, foot, [foot[0] + 60, gy], top, 70, C.dim, '60°', q);
      arrow(foot[0], foot[1], 0, -150, C.cyan, 0); lab('R', foot[0] - 30, foot[1] - 150, C.cyan); arrow(foot[0], foot[1], 130, 0, C.gold, 1); lab('F', foot[0] + 150, foot[1] + 30, C.gold);
      arrow(top[0], top[1], -150, 0, C.cyan, 1.5); lab('S', top[0] - 175, top[1], C.cyan); arrow(M[0], M[1], 0, 150, C.pink, 2); lab('W', M[0] + 30, M[1] + 160, C.pink);
    } else if (kind === 'beam') {
      const y = b.y + b.h * 0.5, x0 = b.x + 60, x1 = b.x + b.w - 60, tilt = 0;
      g.ctx.save(); g.ctx.translate((x0 + x1) / 2, y); g.ctx.rotate(tilt); g.rect(-(x1 - x0) / 2, -14, x1 - x0, 28, null, 'rgba(41,151,255,.8)'); g.ctx.restore();
      [[x0 + 80, C.cyan, 'R₁'], [x1 - 160, C.cyan, 'R₂']].forEach(([x, c, t], k) => { g.poly([[x, y + 16], [x - 26, y + 60], [x + 26, y + 60]], C.dim, null); arrow(x, y - 16, 0, -130, c, k); lab(t, x + 30, y - 120, c); });
      arrow((x0 + x1) / 2, y + 16, 0, 140, C.pink, 2); lab('W', (x0 + x1) / 2 + 30, y + 150, C.pink); arrow(x1 - 40, y + 16, 0, 100, C.gold, 2.5); lab('F', x1 - 10, y + 120, C.gold);
    } else {
      const P = [b.x + b.w / 2, b.y + b.h / 2];
      g.rect(P[0] - 60, P[1] - 60, 120, 120, null, 'rgba(41,151,255,.85)');
      arrow(P[0], P[1] - 60, 0, -150, C.cyan, 0); lab(kind === 'lift' ? 'T' : 'R', P[0] + 30, P[1] - 210, C.cyan); arrow(P[0], P[1] + 60, 0, 150, C.pink, 1); lab('mg', P[0] + 40, P[1] + 210, C.pink);
      if (kind === 'particle') { arrow(P[0] + 60, P[1], 170, 0, C.gold, 2); lab('P', P[0] + 250, P[1], C.gold); arrow(P[0] - 60, P[1], -130, 0, C.dim, 2); lab('F', P[0] - 210, P[1], C.dim); }
      if (kind === 'lift') g.text('a', P[0] + 140, P[1] - 80, { size: 30, italic: true, col: C.gold, a: q });
    }
  };
  /* a projectile: u (m/s) and a (degrees); the ball runs along the path in a loop */
  V.proj = (g, S, b, o, p) => {
    const u = o.u || 20, al = ((o.a || 45) * Math.PI) / 180, T = (2 * u * Math.sin(al)) / 9.8, R = u * Math.cos(al) * T, H = (u * u * Math.sin(al) ** 2) / 19.6, sc = Math.min((b.w - 120) / R, (b.h - 140) / H);
    const X = (x) => b.x + 60 + x * sc, Y = (y) => b.y + b.h - 50 - y * sc, at = (t) => [u * Math.cos(al) * t, u * Math.sin(al) * t - 4.9 * t * t];
    g.line(b.x + 20, Y(0), b.x + b.w - 20, Y(0), C.dim, 3, ease(p * 2));
    const pts = []; for (let k = 0; k <= 120; k++) { const [x, y] = at((T * k) / 120); pts.push([X(x), Y(y)]); }
    g.curve(pts, C.blue, 4, ease(p * 1.6 - 0.3));
    const q = ease(p * 2 - 0.4); g.arrow(X(0), Y(0), X(0) + 150 * Math.cos(al), Y(0) - 150 * Math.sin(al), C.gold, 4.5, q); g.arrow(X(0), Y(0), X(0) + 150 * Math.cos(al), Y(0), C.cyan, 3.5, q); g.arrow(X(0), Y(0), X(0), Y(0) - 150 * Math.sin(al), C.pink, 3.5, q);
    g.text('u', X(0) + 170 * Math.cos(al) + 16, Y(0) - 170 * Math.sin(al), { size: 30, italic: true, col: C.gold, a: q });
    if (p >= 1) { const t = (S.w * 0.35 * T) % (T * 1.15); if (t <= T) { const [x, y] = at(t); g.dot(X(x), Y(y), 11, C.gold); } }
    if (o.h !== false && p > 0.8) { const [xm] = at(T / 2); g.line(X(xm), Y(0), X(xm), Y(H), C.dim, 2, 1, [8, 8]); g.text('H', X(xm) + 22, Y(H / 2), { size: 28, italic: true, col: C.dim }); g.text('R', X(R / 2), Y(0) + 32, { size: 28, italic: true, col: C.dim }); }
  };
  /* oscillation: kind spring | pendulum, with the displacement graph traced beside it */
  V.shm = (g, S, b, o, p) => {
    const t = p >= 1 ? S.w : 0, x = Math.cos(t * 1.4), cy = b.y + b.h / 2, gx0 = b.x + b.w * 0.42, gx1 = b.x + b.w - 10;
    if (o.kind === 'pendulum') {
      const top = [b.x + b.w * 0.2, b.y + 60], th = 0.5 * x, Lp = b.h * 0.62, P = [top[0] + Lp * Math.sin(th), top[1] + Lp * Math.cos(th)];
      g.line(top[0] - 80, top[1], top[0] + 80, top[1], C.dim, 4); L(g, top, P, C.ink, 3, ease(p * 2)); g.dot(P[0], P[1], 18, C.gold);
    } else {
      const wall = b.x + 30, eq = b.x + b.w * 0.2, mx = eq + 80 * x * ease(p * 2), pts = []; for (let k = 0; k <= 24; k++) pts.push([lerp(wall, mx - 40, k / 24), cy + (k % 2 ? -18 : 18) * (k > 0 && k < 24 ? 1 : 0)]);
      g.line(wall, cy - 70, wall, cy + 70, C.dim, 5); g.curve(pts, C.cyan, 3, ease(p * 2)); g.rect(mx - 40, cy - 40, 80, 80, null, 'rgba(255,214,10,.85)'); g.line(eq, cy + 60, eq, cy + 90, C.dim, 2);
    }
    g.line(gx0, cy, gx1, cy, C.dim, 2, ease(p * 2)); g.line(gx0, cy - b.h * 0.32, gx0, cy + b.h * 0.32, C.dim, 2, ease(p * 2));
    const pts = []; for (let k = 0; k <= 160; k++) { const tt = t - (k / 160) * 9; pts.push([gx0 + (k / 160) * (gx1 - gx0), cy - b.h * 0.26 * Math.cos(tt * 1.4) * (o.damp ? Math.exp(-0.08 * (9 - (k / 160) * 9)) : 1)]); }
    g.curve(pts, C.blue, 4, ease(p * 1.6 - 0.3)); g.text('x', gx0 - 20, cy - b.h * 0.34, { size: 26, italic: true, col: C.dim }); g.text('t', gx1, cy + 28, { size: 26, italic: true, col: C.dim });
  };
  /* a direct collision on a line: m: [m1, m2], u: [u1, u2], e; the two blocks meet and separate in a loop */
  V.collide = (g, S, b, o, p) => {
    const [m1, m2] = o.m || [2, 1], [u1, u2] = o.u || [6, 0], e = o.e == null ? 0.5 : o.e, v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2), v2 = v1 + e * (u1 - u2);
    const y = b.y + b.h * 0.55, cx = b.x + b.w / 2, sc = (b.w * 0.36) / Math.max(Math.abs(u1), Math.abs(u2), Math.abs(v1), Math.abs(v2), 1) / 1.6, w1 = 50 + 18 * Math.sqrt(m1), w2 = 50 + 18 * Math.sqrt(m2);
    const tc = 1.6, t = p >= 1 ? (S.w * 0.8) % (2 * tc + 0.8) : tc * 0.4, after = t >= tc, dt = Math.min(t, 2 * tc) - tc, x1 = cx + (after ? v1 : u1) * dt * sc, x2 = cx + (after ? v2 : u2) * dt * sc;
    g.line(b.x + 10, y + Math.max(w1, w2) / 2, b.x + b.w - 10, y + Math.max(w1, w2) / 2, C.dim, 3, ease(p * 2));
    g.alpha(ease(p * 2 - 0.3), () => { g.rect(x1 - w1, y + Math.max(w1, w2) / 2 - w1, w1, w1, null, 'rgba(41,151,255,.85)'); g.rect(x2, y + Math.max(w1, w2) / 2 - w2, w2, w2, null, 'rgba(255,214,10,.85)'); g.text(`${m1} kg`, x1 - w1 / 2, y + Math.max(w1, w2) / 2 - w1 / 2, { ...SANS, size: 22, weight: 700, col: '#000' }); g.text(`${m2} kg`, x2 + w2 / 2, y + Math.max(w1, w2) / 2 - w2 / 2, { ...SANS, size: 22, weight: 700, col: '#000' }); });
    const q = ease(p * 2 - 0.8), row = (lab, a1, a2, yy) => { g.text(lab, b.x + 20, yy, { ...SANS, size: 24, col: C.dim, align: 'left', a: q }); g.text(`${fmt(a1)} m/s`, cx - 150, yy, { ...SANS, size: 26, col: C.blue, weight: 600, a: q }); g.text(`${fmt(a2)} m/s`, cx + 150, yy, { ...SANS, size: 26, col: C.gold, weight: 600, a: q }); };
    row('before', u1, u2, b.y + 40); row(`after (e = ${fmt(e)})`, v1, v2, b.y + 90);
  };
  /* an oblique impact with a smooth wall: a (degrees to the wall), e */
  V.wall = (g, S, b, o, p) => {
    const al = ((o.a || 60) * Math.PI) / 180, e = o.e == null ? 0.5 : o.e, wx = b.x + b.w * 0.72, hy = b.y + b.h * 0.55, L0 = b.h * 0.55, din = [Math.sin(al), -Math.cos(al)], dout = [-e * Math.sin(al), -Math.cos(al)], A = [wx - din[0] * L0, hy - din[1] * L0], Bq = [wx + dout[0] * L0, hy + dout[1] * L0];
    g.line(wx, b.y + 10, wx, b.y + b.h - 10, C.ink, 6, ease(p * 2)); for (let k = 0; k < 12; k++) g.line(wx, b.y + 20 + k * (b.h - 40) / 12, wx + 24, b.y + 4 + k * (b.h - 40) / 12, C.dim, 2, ease(p * 2));
    L(g, A, [wx, hy], 'rgba(41,151,255,.5)', 3, ease(p * 2 - 0.3), [10, 8]); L(g, [wx, hy], Bq, 'rgba(255,214,10,.5)', 3, ease(p * 2 - 0.7), [10, 8]);
    angleArc(g, [wx, hy], [wx, hy + 100], A, 60, C.blue, `${o.a || 60}°`, ease(p * 2 - 0.6));
    if (p >= 1) { const t = (S.w * 0.45) % 2.4; if (t < 1) g.dot(lerp(A[0], wx, t), lerp(A[1], hy, t), 14, C.blue); else if (t < 2) g.dot(lerp(wx, Bq[0], t - 1), lerp(hy, Bq[1], t - 1), 14, C.gold); }
    g.text(`e = ${fmt(e)}`, b.x + 30, b.y + 40, { ...SANS, size: 28, weight: 600, col: C.dim, align: 'left', a: ease(p * 2 - 1) });
  };
  /* motion in a circle: velocity along the tangent, acceleration towards the centre */
  V.orbit = (g, S, b, o, p) => {
    const cx = b.x + b.w / 2, cy = b.y + b.h / 2, R = Math.min(b.w, b.h) * 0.34, th = p >= 1 ? S.w * 0.7 : 0.6, P = [cx + R * Math.cos(th), cy - R * Math.sin(th)], q = ease(p * 2 - 0.6);
    g.circle(cx, cy, R, 'rgba(245,245,247,.4)', 2.5, ease(p * 2)); g.dot(cx, cy, 6, C.ink, false); L(g, [cx, cy], P, C.dim, 2.5, q, [8, 8]);
    g.arrow(P[0], P[1], P[0] - Math.sin(th) * 160, P[1] - Math.cos(th) * 160, C.gold, 4.5, q); g.arrow(P[0], P[1], P[0] + (cx - P[0]) * 0.45, P[1] + (cy - P[1]) * 0.45, C.pink, 4.5, q);
    g.dot(P[0], P[1], 13, C.blue); g.text('v = rω', P[0] - Math.sin(th) * 200, P[1] - Math.cos(th) * 200, { size: 28, italic: true, col: C.gold, a: q }); g.text('rω²', P[0] + (cx - P[0]) * 0.62, P[1] + (cy - P[1]) * 0.62 - 26, { size: 28, italic: true, col: C.pink, a: q });
  };
  /* a box plot on a scale: v: [min, Q1, median, Q3, max], ax: [lo, hi, step], out: [outliers] */
  V.box = (g, S, b, o, p) => {
    const [lo, hi, st] = o.ax, X = (t) => b.x + 40 + ((t - lo) / (hi - lo)) * (b.w - 80), y = b.y + b.h * 0.45, h = 90, [m0, q1, md, q3, m1] = o.v, q = ease(p * 2 - 0.4);
    g.line(X(lo), y + 130, X(hi), y + 130, C.dim, 2.5, ease(p * 2));
    for (let t = lo; t <= hi + 1e-9; t += st) { g.line(X(t), y + 124, X(t), y + 136, C.dim, 2); g.text(fmt(t), X(t), y + 164, { ...SANS, size: 22, col: C.dim, a: ease(p * 2) }); }
    g.alpha(q, () => { g.rect(X(q1), y - h / 2, X(q3) - X(q1), h, C.blue, 'rgba(41,151,255,.25)'); g.line(X(md), y - h / 2, X(md), y + h / 2, C.gold, 5); g.line(X(m0), y, X(q1), y, C.ink, 3); g.line(X(q3), y, X(m1), y, C.ink, 3); [m0, m1].forEach((t) => g.line(X(t), y - 26, X(t), y + 26, C.ink, 3)); });
    (o.out || []).forEach((t) => q > 0.9 && g.text('×', X(t), y, { ...SANS, size: 34, col: C.pink }));
    if (q > 0.9) [['Q₁', q1], ['median', md], ['Q₃', q3]].forEach(([t, v]) => g.text(t, X(v), y - h / 2 - 28, { ...SANS, size: 22, col: C.dim }));
  };
  /* a fraction bar: n parts shaded out of d, with the decimal and the percentage */
  V.frac = (g, S, b, o, p) => {
    const n = o.n || 3, d = o.d || 8, x0 = b.x + 40, w = b.w - 80, y = b.y + b.h * 0.36, h = 110;
    for (let k = 0; k < d; k++) { const q = clamp(p * 2.5 - k * 0.08, 0, 1); g.alpha(q, () => g.rect(x0 + (w * k) / d + 3, y, w / d - 6, h, C.cyan, k < n ? 'rgba(41,151,255,.75)' : null)); }
    const q = ease(p * 2 - 1); g.text(`${n}/${d}  =  ${fmt(n / d)}  =  ${fmt((100 * n) / d)}%`, b.x + b.w / 2, y + h + 90, { ...SANS, size: 40, weight: 600, a: q });
    const pc = x0 + w * (n / d); g.line(pc, y - 30, pc, y + h + 30, C.gold, 3, q); g.text('0', x0, y - 40, { ...SANS, size: 24, col: C.dim, a: q }); g.text('1', x0 + w, y - 40, { ...SANS, size: 24, col: C.dim, a: q });
  };
  /* a table drawn on the board: h: header row, r: rows, hl: [[row, col]] cells to light (rows count from 0 after the header) */
  V.table = (g, S, b, o, p) => {
    const rows = [o.h].concat(o.r), nr = rows.length, nc = Math.max(...rows.map((r) => r.length)), cw = Math.min(170, (b.w - 40) / nc), rh = Math.min(70, (b.h - 40) / nr), x0 = b.x + (b.w - cw * nc) / 2, y0 = b.y + (b.h - rh * nr) / 2;
    rows.forEach((r, i) => r.forEach((c, j) => {
      const q = clamp(p * 2.4 - (i + j) * 0.08, 0, 1); if (q <= 0) return; const hot = (o.hl || []).some(([a, z]) => a === i - 1 && z === j), head = i === 0 || (o.side && j === 0);
      g.alpha(q, () => { g.rect(x0 + j * cw, y0 + i * rh, cw, rh, 'rgba(245,245,247,.35)', hot ? 'rgba(255,214,10,.35)' : head ? 'rgba(41,151,255,.18)' : null); g.text(String(c), x0 + j * cw + cw / 2, y0 + i * rh + rh / 2, { ...SANS, size: 26, weight: head ? 700 : 500, col: hot ? C.gold : C.ink }); });
    }));
  };
  /* a Gantt chart: a: [[label, start, duration, critical]] */
  V.gantt = (g, S, b, o, p) => {
    const end = Math.max(...o.a.map((r) => r[1] + r[2])), X = (t) => b.x + 70 + (t / end) * (b.w - 100), rh = Math.min(64, (b.h - 70) / o.a.length);
    const top = b.y + Math.max(10, (b.h - o.a.length * rh - 60) / 2), ax = top + o.a.length * rh + 14; /* the chart sits in the middle, its time axis just below it */
    g.line(X(0), ax, X(end), ax, C.dim, 2, ease(p * 2));
    for (let t = 0; t <= end; t += Math.max(1, Math.round(end / 8))) g.text(String(t), X(t), ax + 26, { ...SANS, size: 22, col: C.dim, a: ease(p * 2) });
    o.a.forEach(([l, s, d, cr], k) => { const q = ease(p * 2 - k * 0.12), y = top + k * rh; g.text(l, b.x + 40, y + rh / 2, { ...SANS, size: 24, weight: 700, a: q }); g.rect(X(s), y + 6, (X(s + d) - X(s)) * q, rh - 12, null, cr ? 'rgba(255,214,10,.85)' : 'rgba(41,151,255,.7)'); });
  };
  /* the normal curve: m, s, shade between a and b (in x units; omit for none) */
  V.normal = (g, S, b, o, p) => {
    const m = o.m || 0, s = o.s || 1, f = (x) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(TAU)), top = f(m) * 1.25, v = g.view(m - 3.6 * s, m + 3.6 * s, 0, top, b.x + 20, b.y + 20, b.w - 40, b.h - 70);
    g.line(b.x + 10, v.Y(0), b.x + b.w - 10, v.Y(0), C.dim, 2.5, ease(p * 2));
    for (let k = -3; k <= 3; k++) g.text(k === 0 ? (o.ml || 'μ') : `${o.ml || 'μ'}${k > 0 ? '+' : '−'}${Math.abs(k) === 1 ? '' : Math.abs(k)}${o.sl || 'σ'}`, v.X(m + k * s), v.Y(0) + 30, { size: 22, italic: true, col: C.dim, a: ease(p * 2) });
    if (o.a != null || o.b != null) { const a = o.a == null ? m - 3.6 * s : num(o.a), z = o.b == null ? m + 3.6 * s : num(o.b), wob = p >= 1 && o.move ? 0.25 * s * Math.sin(S.w * 0.6) : 0; g.alpha(clamp(p * 2 - 0.8, 0, 1), () => g.fillUnder(v, f, a, z + wob, 'rgba(255,214,10,.32)')); }
    g.plot(v, f, m - 3.6 * s, m + 3.6 * s, ease(p * 1.6), C.blue, 4.5);
    g.line(v.X(m), v.Y(0), v.X(m), v.Y(f(m)), C.dim, 2, ease(p * 2 - 0.6), [8, 8]);
  };
  /* a pie chart: v: [values], l: [labels] */
  V.pie = (g, S, b, o, p) => {
    const tot = o.v.reduce((s, x) => s + x, 0), cx = b.x + b.w * 0.34, cy = b.y + b.h / 2, r = Math.min(b.w * 0.28, b.h * 0.4), ctx = g.ctx; let a0 = -Math.PI / 2;
    o.v.forEach((x, k) => { const a1 = a0 + (TAU * x) / tot, q = ease(p * 1.6 - k * 0.12), col = PAL[k % 5]; ctx.save(); ctx.globalAlpha *= 0.85 * q; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, a0, a0 + (a1 - a0) * q); ctx.closePath(); ctx.fill(); ctx.restore(); if (q > 0.9 && o.l) { g.rect(b.x + b.w * 0.68, b.y + 80 + k * 52, 26, 26, null, col); g.text(`${o.l[k]}  ${Math.round((360 * x) / tot)}°`, b.x + b.w * 0.68 + 40, b.y + 93 + k * 52, { ...SANS, size: 24, align: 'left' }); } a0 = a1; });
  };
  /* polygons and angle facts: kind polygon (n sides, exterior angles) | parallel (alternate and corresponding angles) | triangle (angle sum) */
  V.angles = (g, S, b, o, p) => {
    const kind = o.kind || 'polygon', cx = b.x + b.w / 2, cy = b.y + b.h / 2, q = ease(p * 2 - 0.6);
    if (kind === 'polygon') {
      const n = o.n || 6, R = Math.min(b.w, b.h) * 0.34, t0 = p >= 1 ? S.w * 0.08 : 0, P = Array.from({ length: n }, (_, k) => [cx + R * Math.cos(t0 + (TAU * k) / n), cy + R * Math.sin(t0 + (TAU * k) / n)]);
      for (let k = 0; k < n; k++) L(g, P[k], P[(k + 1) % n], C.ink, 3.5, ease(p * 2.4 - k * 0.15));
      if (q > 0) P.forEach((A, k) => { const B = P[(k + 1) % n], d = norm([B[0] - A[0], B[1] - A[1]]), E = [B[0] + d[0] * 90, B[1] + d[1] * 90]; L(g, B, E, C.gold, 2.5, q, [8, 6]); angleArc(g, B, E, P[(k + 2) % n], 34, C.gold, k === 0 ? `${fmt(360 / n)}°` : '', q); });
    } else if (kind === 'parallel') {
      const y1 = cy - 110, y2 = cy + 110, sw = p >= 1 ? 50 * Math.sin(S.w * 0.5) : 0, A = [cx - 120 - sw, y1], B = [cx + 120 + sw, y2];
      g.line(b.x + 40, y1, b.x + b.w - 40, y1, C.ink, 3, ease(p * 2)); g.line(b.x + 40, y2, b.x + b.w - 40, y2, C.ink, 3, ease(p * 2));
      [y1, y2].forEach((y) => g.text('›', b.x + b.w / 2 + 200, y, { ...SANS, size: 40, col: C.dim }));
      const d = norm([B[0] - A[0], B[1] - A[1]]); L(g, [A[0] - d[0] * 200, A[1] - d[1] * 200], [B[0] + d[0] * 200, B[1] + d[1] * 200], C.cyan, 3, ease(p * 2 - 0.4));
      angleArc(g, A, [A[0] + 100, A[1]], B, 44, C.gold, 'a', q); angleArc(g, B, [B[0] - 100, B[1]], A, 44, C.gold, 'a', q); angleArc(g, B, [B[0] + 100, B[1]], A, 44, C.pink, 'b', q);
    } else {
      const P = [[cx - 280, cy + 160], [cx + 300, cy + 160], [cx + 40 + 60 * (p >= 1 ? Math.sin(S.w * 0.4) : 0), cy - 200]];
      for (let k = 0; k < 3; k++) L(g, P[k], P[(k + 1) % 3], C.ink, 3.5, ease(p * 2.4 - k * 0.3));
      angleArc(g, P[0], P[1], P[2], 50, C.gold, 'a', q); angleArc(g, P[1], P[2], P[0], 50, C.pink, 'b', q); angleArc(g, P[2], P[0], P[1], 50, C.cyan, 'c', q);
      g.text('a + b + c = 180°', cx, b.y + b.h - 20, { ...SANS, size: 30, weight: 600, a: clamp(p * 2 - 1.2, 0, 1) });
    }
  };
  /* compass constructions: kind bisector (of a segment) | angle (bisector of an angle) | bearing */
  V.construct = (g, S, b, o, p) => {
    const kind = o.kind || 'bisector', cx = b.x + b.w / 2, cy = b.y + b.h / 2;
    if (kind === 'bearing') {
      const N = [cx, cy], br = ((o.deg || 125) * Math.PI) / 180, R = Math.min(b.w, b.h) * 0.36, P = [cx + R * Math.sin(br), cy - R * Math.cos(br)];
      g.arrow(cx, cy, cx, cy - R - 50, C.ink, 3, ease(p * 2)); g.text('N', cx, cy - R - 76, { ...SANS, size: 30, weight: 700, a: ease(p * 2) });
      L(g, N, P, C.gold, 4, ease(p * 2 - 0.5)); g.dot(cx, cy, 8, C.ink); g.dot(P[0], P[1], 9, C.gold);
      const ctx = g.ctx, q = ease(p * 2 - 0.9); ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 70, -Math.PI / 2, -Math.PI / 2 + br * q); ctx.stroke(); ctx.restore();
      g.text(`${String(o.deg || 125).padStart(3, '0')}°`, cx + 110 * Math.sin(br / 2), cy - 110 * Math.cos(br / 2), { ...SANS, size: 30, weight: 600, col: C.cyan, a: q });
      return;
    }
    const A = [cx - 220, cy + 60], B = [cx + 220, cy + 60], r = 300, h = Math.sqrt(r * r - 220 * 220);
    L(g, A, B, C.ink, 4, ease(p * 2)); g.dot(A[0], A[1], 8, C.gold); g.dot(B[0], B[1], 8, C.gold); g.text('A', A[0] - 26, A[1] + 26, { ...SANS, size: 28, weight: 700 }); g.text('B', B[0] + 26, B[1] + 26, { ...SANS, size: 28, weight: 700 });
    const arc = (P, a0, a1, q) => { const ctx = g.ctx; ctx.save(); ctx.strokeStyle = 'rgba(100,210,255,.8)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(P[0], P[1], r, a0, a0 + (a1 - a0) * q); ctx.stroke(); ctx.restore(); };
    const t = Math.atan2(h, 220); arc(A, -t - 0.25, -t + 0.25, ease(p * 2 - 0.4)); arc(A, t - 0.25, t + 0.25, ease(p * 2 - 0.6)); arc(B, Math.PI + t - 0.25, Math.PI + t + 0.25, ease(p * 2 - 0.8)); arc(B, Math.PI - t - 0.25, Math.PI - t + 0.25, ease(p * 2 - 1));
    const q = ease(p * 2.4 - 1.2); L(g, [cx, cy + 60 - h - 60], [cx, cy + 60 + h + 60], C.gold, 3.5, q); if (q > 0.9) rightMark(g, [cx, cy + 60], A, [cx, cy - 100], 22, C.gold);
  };

  /* ---------- the lecture itself ---------- */
  const BOOK = { ig: 'IGCSE Mathematics', ic: 'IGCSE Core Mathematics', am: 'Additional Mathematics', ma: 'A Level Mathematics', fm: 'Further Mathematics' };
  const T = (b, tex, x, y, o) => [b, tex, x, y, o || {}];
  const drawViz = (spec, g, S, box, p, i) => { if (!spec) return; const f = V[spec[0]]; if (f) f(g, S, box, spec[1] || {}, clamp(p, 0, 1), i || 0); };
  /* a still of a key idea's picture for the notes in Learn: the part of the board the idea draws on */
  LEC.ideaStill = function (canvas, id, i, w = 2.5) {
    const Lz = (LEC.specs || {})[id]; if (!Lz) return false;
    const v = (Lz.iv && Lz.iv[i]) || Lz.viz; if (!v) return false;
    const box = { x: 60, y: 120, w: 780, h: 660 }, r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d'), g = LEC.board(ctx), k = Math.min(W / (box.w + 40), H / (box.h + 40));
    ctx.setTransform(k, 0, 0, k, (W - box.w * k) / 2 - box.x * k, (H - box.h * k) / 2 - box.y * k);
    g.clear();
    const S = { t: 999, w, b: 0, B: [0], T: 999, D: [999], at: () => 1, since: () => 999 };
    try { drawViz(v, g, S, box, 1, i); } catch (e) { return false; }
    return true;
  };
  /* the same picture drawn t seconds into a video scene (js/vx: the video's pictures): it draws itself in over the
     first few seconds, as on the board; i is the key idea, or -1 for the lesson's opening picture */
  LEC.ideaDraw = function (canvas, id, i, t) {
    const Lz = (LEC.specs || {})[id]; if (!Lz) return false;
    const v = i >= 0 ? (Lz.iv && Lz.iv[i]) || Lz.viz : Lz.viz; if (!v) return false;
    const box = { x: 60, y: 120, w: 780, h: 660 }, r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d'), g = LEC.board(ctx), k = Math.min(W / (box.w + 40), H / (box.h + 40));
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
    ctx.setTransform(k, 0, 0, k, (W - box.w * k) / 2 - box.x * k, (H - box.h * k) / 2 - box.y * k);
    const at = (b, d = 1, delay = 0) => (b > 0 ? 1 : EL.ease((t - delay) / d));
    const S = { t, w: t, b: 0, B: [0], T: 999, D: [999], at, since: () => t };
    try { drawViz(v, g, S, box, at(0, 3.2), Math.max(0, i)); } catch (e) { return false; }
    return true;
  };
  const STEP = ['First', 'Then', 'Next', 'So', 'Now', 'Then', 'Next', 'So'];
  function stepSay(tex, j, n) {
    const w = LEC.speak(tex); if (!w) return '';
    const lead = j === 0 ? 'First, ' : j === n - 1 && n > 2 ? 'Finally, ' : STEP[j % STEP.length] + ', ';
    const body = lead + w.replace(/^equals\s/, 'that equals ').replace(/^[A-Z](?![A-Z])/, (c) => c.toLowerCase());
    return /[.?!:]$/.test(body) ? body : body + '.';
  }
  const ansSay = (a) => { const w = LEC.speak(a); return w ? `So the answer is ${w}.` : "And that's our answer."; };
  const qLines = (html) => { const text = String(html).replace(/<table[\s\S]*?<\/table>/g, '').replace(/<[^>]+>/g, '').replace(/\$[^$]*\$/g, (m) => 'x'.repeat(Math.max(1, Math.round(m.length * 0.45)))); const rows = (String(html).match(/<tr/g) || []).length; return { lines: Math.max(1, Math.ceil(text.length / 70)), rows }; };

  /* a working line that is mostly words: the words as text and the maths between them typeset, so it can wrap */
  function mixed(tex) {
    let out = '', math = '', i = 0, depth = 0;
    const flush = () => { if (math.trim()) out += EL.tex(math.trim(), false); math = ''; };
    while (i < tex.length) {
      if (depth === 0 && tex.startsWith('\\text{', i)) { flush(); let j = i + 6, d = 1; while (j < tex.length && d) { if (tex[j] === '{') d++; else if (tex[j] === '}') d--; j++; } out += ' ' + EL.esc(tex.slice(i + 6, j - 1)) + ' '; i = j; continue; }
      const c = tex[i]; if (c === '{') depth++; else if (c === '}') depth--; math += c; i++;
    }
    flush(); return out.replace(/\s+/g, ' ').trim();
  }
  const wordy = (tex) => /\\text\{/.test(tex) && tex.replace(/\\[a-zA-Z]+|[{}]/g, '').length > 44;
  const ring = (g, S, b, pause, col, label) => {
    if (S.b !== b) return; const f = clamp(S.since(b) / pause, 0, 1), cx = 800, cy = 560, a = Math.min(1, S.since(b) / 0.5);
    g.alpha(a, () => { g.circle(cx, cy, 66, 'rgba(245,245,247,.14)', 7, 1); g.circle(cx, cy, 66, col, 7, 1 - f); g.text(String(Math.ceil(pause * (1 - f))), cx, cy + 3, { ...SANS, size: 44, weight: 700, col }); if (label) g.text(label, cx, cy - 104, { ...SANS, size: 28, col, weight: 600 }); });
  };

  /* the extra height of a question line holding a matrix (each row past the first) or a built-up fraction */
  const tallOf = (h) => { let x = 0; String(h).replace(/\\begin\{[pbv]?matrix\}([\s\S]*?)\\end\{[pbv]?matrix\}/g, (m, a) => { x = Math.max(x, (a.split(/\\\\/).filter((r) => r.trim()).length - 1) * 4.6); return m; }); if (/\\dfrac|\\frac\s*\{[^{}]*\}\s*\{/.test(h)) x = Math.max(x, 2.6); return x; };
  /* one worked example (or exam question): question at the top, a timed pause, then the working line by line */
  function exampleScene(q, n, label, pause, exam) {
    const { lines, rows } = qLines(q.q), qh = lines * 5.2 + rows * 6.4 + tallOf(q.q), top = 13, stepY = top + qh + 9, steps = q.sol || [], gap = steps.length > 5 ? 8.2 : 9.4, fit = Math.max(2, Math.floor((86 - stepY) / gap) + 1);
    const say = [exam ? `${label}.` : `${label}. ${LEC.speakText(q.q)}`];
    if (!exam) { say.push(pause > 0 ? "Have a go at this one before you watch. Pause the video if you need a bit longer." : "Let's see how it works."); if (pause > 0) say.push(pause); say.push("Right, let's work through it."); }
    const s0 = say.length, tex = [T(0, `<p class="lx-qn">${label}</p>${EL.mtext(q.q)}`, 7, top, { html: true, cls: 'lx-q', still: true })];
    steps.forEach((st, j) => {
      say.push((q.say && q.say[j]) || stepSay(st, j, steps.length) || 'Look at the next line.');
      const slot = j % fit, rep = j + fit < steps.length ? s0 + j + fit : null, o = rep != null ? { until: rep } : {};
      tex.push(wordy(st) ? T(s0 + j, mixed(st), 50, stepY + slot * gap, { ...o, html: true, cls: 'lx-wide' }) : T(s0 + j, st, 50, stepY + slot * gap, o));
    });
    say.push(ansSay(q.a), 1);
    tex.push(T(say.length - 2, q.a, 50, Math.min(92, stepY + Math.min(steps.length, fit) * gap + 2), { cls: 'gold box', still: true }));
    const pb = exam ? -1 : say.indexOf(pause);
    return {
      say, tex, vx: { kind: exam ? 'sol' : 'ex', label, q: q.q, steps, a: q.a, seed: q.seed },
      draw: (g, S) => {
        g.text(`${n}`, 1540, 62, { ...SANS, size: 22, col: C.dim, align: 'right' });
        if (pb >= 0) ring(g, S, pb, pause, C.gold, 'Try it first');
      }
    };
  }

  function quickScene(q, k, n, pause) {
    const say = [`Quick fire ${k + 1}. ${LEC.speakText(q.q)}`, pause, `Answer: ${LEC.speak(q.a) || 'as shown'}.`, 0.6], { lines, rows } = qLines(q.q);
    return {
      vx: { kind: 'quick', q: q.q, a: q.a, seed: q.seed },
      say, tex: [T(0, `<p class="lx-qn">Quick fire ${k + 1} of ${n}</p>${EL.mtext(q.q)}`, 7, 13, { html: true, cls: 'lx-q', still: true }), T(2, q.a, 50, Math.min(80, 13 + lines * 5.2 + rows * 6.4 + 22), { cls: 'gold box big', still: true })],
      draw: (g, S) => ring(g, S, 1, pause, C.cyan, '')
    };
  }

  /* for the videos (js/vx/build.js): the same sentences for any question */
  LEC.kit = { exampleScene, stepSay, ansSay };
  LEC.compose = function (Lz) {
    const t = EL.byId[Lz.id]; if (!t) return;
    (LEC.specs = LEC.specs || {})[Lz.id] = Lz;   /* Learn reads the hook, the ideas and the worked examples from here */
    const gen = EL.gens[Lz.id], book = BOOK[t.b], viz = Lz.viz, ideas = Lz.ideas || [];
    const box = { x: 60, y: 120, w: 780, h: 660 }, full = { x: 170, y: 110, w: 1260, h: 680 }, hero = { x: 250, y: 395, w: 1100, h: 450 };
    /* worked examples: from the generator with fixed seeds, or written out in the lesson file */
    const pool = [];
    const shape = (q) => String(q.q).replace(/-?\d+(\.\d+)?/g, '#');
    /* the lecture takes its examples from the first 30; the videos take more from the next 30 (`more`) */
    const spare = [];
    if (gen) { const seen = new Set(); for (let s = 1; spare.length < 30 && s < 640; s++) { if (pool.length < 30 && s >= 260) continue; let q; try { q = gen(EL.rng(4099 * s + 17)); } catch (e) { continue; } q = { ...q, q: clean(q.q), seed: 4099 * s + 17 }; if (seen.has(q.q)) continue; seen.add(q.q); (pool.length < 30 ? pool : spare).push(q); } }
    const authored = (Lz.examples || []).map((e) => ({ q: e.q, sol: e.steps, a: e.a, say: e.say }));
    /* examples: authored ones first, then generated ones, at most two of each kind of question */
    const makePool = (cap) => { const used = {}, ex = authored.slice(), others = []; pool.forEach((q) => { const k = shape(q); if ((used[k] || 0) < cap && ex.length < 9 + authored.length) { used[k] = (used[k] || 0) + 1; ex.push(q); } else others.push(q); }); return [ex, others]; };
    let [exPool, rest] = makePool(2);
    const build = (nEx, pause, nQ) => {
      const open = [
        { vx: { kind: 'hook', viz }, say: [...sentences(Lz.hook), 1], draw: (g, S) => { drawViz(viz, g, S, hero, S.at(0, 4, 1.2), 0); g.write(t.title, 800, 170, { size: t.title.length > 34 ? 62 : t.title.length > 24 ? 74 : 90, weight: 700, sans: true }, S.at(0, 1.6, 0.2)); g.text(t.ref, 800, 250, { ...SANS, size: 28, weight: 500, col: C.cyan, a: S.at(0, 1, 1) }); g.text(`${book} · Elements`, 800, 296, { ...SANS, size: 22, col: C.dim, a: S.at(0, 1, 1.5) }); } },
        { say: [`Here's the plan. First, we'll go through the ${t.k.length} key ideas, one at a time. Then ${nEx} worked examples, and you'll have a go at each one before I show you the working.`, `After that, some exam-style questions for you to do on your own, a quick-fire round, and a short summary, with the trap that catches most people.`, 0.5],
          draw: (g, S) => { [['The key ideas', `${t.k.length}`], ['Worked examples', `${nEx}`], ['Exam practice', `${exQ.length || (!gen && EL.written && EL.written[Lz.id] ? EL.written[Lz.id].length : 0)}`], ['Quick fire', `${quick.length}`], ['Summary', '']].forEach(([a, z], k) => { const q = S.at(k < 2 ? 0 : 1, 0.8, k < 2 ? k * 0.5 : (k - 2) * 0.5), y = 200 + k * 120; g.alpha(q, () => { g.circle(480, y, 40, C.blue, 3); g.text(String(k + 1), 480, y + 2, { ...SANS, size: 34, weight: 700, col: C.blue }); g.text(a, 560, y, { ...SANS, size: 46, weight: 600, align: 'left' }); if (z) g.text(z, 1120, y, { ...SANS, size: 40, col: C.dim, align: 'right' }); }); }); } }
      ];
      const ideaScenes = t.k.map((k, i) => {
        const v = (Lz.iv && Lz.iv[i]) || viz, words = ideas[i] ? sentences(ideas[i]) : [LEC.speakText(k)];
        return {
          vx: { kind: 'idea', i, k, viz: v }, say: [...words, 1.2], thumb: i === 0 ? { b: 0, len: 9 } : undefined,
          tex: [T(0, `<p class="lx-kn">Key idea ${i + 1} of ${t.k.length}</p>${EL.mtext(k)}`, 73, 50, { html: true, cls: 'lx-note', still: true })],
          draw: (g, S) => drawViz(v, g, S, box, S.at(0, 3.2), i)
        };
      });
      const ex = exPool.slice(0, nEx).map((q, k) => exampleScene(q, `${k + 1} / ${nEx}`, `Example ${k + 1}`, pause, false));
      const left = exPool.slice(nEx).concat(rest), exQ = left.slice(0, 2), quick = left.slice(2, 2 + nQ);
      const exam = exQ.map((q, k) => [
        { vx: { kind: 'examq', q: q.q, a: q.a, seed: q.seed }, say: [`Exam question ${k + 1}. ${LEC.speakText(q.q)}`, "Grab some paper and work it out. When you've got an answer, press continue, and we'll see exactly where the marks go.", 0.5], tex: [T(0, `<p class="lx-qn">Exam question ${k + 1}</p>${EL.mtext(q.q)}`, 7, 13, { html: true, cls: 'lx-q', still: true })], ask: { q: q.q, a: `Answer: $${q.a}$` }, draw: (g) => g.text('Your turn', 1540, 62, { ...SANS, size: 22, col: C.gold, align: 'right' }) },
        exampleScene(q, 'Solution', `Exam question ${k + 1}: the working`, 0, true)
      ]).flat();
      /* a lesson without a generator uses its written questions, with the model answer read out afterwards */
      const wr = !exam.length && !gen && EL.written && EL.written[Lz.id] ? EL.written[Lz.id] : [];
      wr.forEach((w, k) => exam.push(
        { say: [`Exam question ${k + 1}. ${LEC.speakText(w.q)}`, "Write your answer down. When you're ready, press continue, and compare it with a model answer.", 0.5], tex: [T(0, `<p class="lx-qn">Exam question ${k + 1}</p>${EL.mtext(w.q)}`, 7, 13, { html: true, cls: 'lx-q', still: true })], ask: { q: w.q, a: w.a }, draw: (g) => g.text('Your turn', 1540, 62, { ...SANS, size: 22, col: C.gold, align: 'right' }) },
        { say: ["Here's a model answer.", ...sentences(LEC.speakText(w.a)), 1], tex: [T(0, `<p class="lx-qn">A model answer</p>${EL.mtext(w.a)}`, 7, 13, { html: true, cls: 'lx-q', still: true })], draw: () => {} }));
      const qf = quick.map((q, k) => quickScene(q, k, quick.length, 12));
      const trap = t.x ? [{ vx: { kind: 'trap', x: t.x }, say: ["Now, before we finish, here's the mistake that costs people the most marks.", ...sentences(Lz.trap || LEC.speakText(t.x)), 1], tex: [T(0, `<p class="lx-kn">The usual trap</p>${EL.mtext(t.x)}`, 50, 50, { html: true, cls: 'lx-note lx-trap', still: true })], draw: (g, S) => g.alpha(0.14, () => drawViz(viz, g, S, full, 1, 0)) }] : [];
      const sum = { vx: { kind: 'sum', k: t.k }, say: ["So let's put it all in one place.", ...sentences(LEC.speakText(t.s)), "Next, have a read of the notes in Learn, then practise until you get eight answers right at eighty percent or better. That's mastery. See you in the next one.", 1],
        tex: [T(0, `<ol class="lx-sumlist">${t.k.map((k) => `<li>${EL.mtext(k)}</li>`).join('')}</ol>`, 50, 53, { html: true, cls: 'lx-sum', still: true })],
        draw: (g, S) => { g.text('Summary', 800, 92, { ...SANS, size: 34, weight: 700, col: C.cyan, a: S.at(0) }); } };
      return { id: Lz.id, topic: Lz.id, title: t.title, more: left.slice(2 + quick.length).concat(spare), chapters: [['Overview', open], ['Key ideas', ideaScenes], ['Worked examples', ex], ['Exam practice', exam], ['Quick fire', qf], ['Summary', trap.concat([sum])]].filter((c) => c[1].length) };
    };
    /* about 17 minutes: add examples until the plan is long enough, then fit the pauses */
    const len = () => LEC.length(Lz.id);
    let nEx = Math.min(4, exPool.length), pause = 30, nQ = 5, spec;
    const make = () => { spec = build(nEx, pause, nQ); LEC.def(spec); return len(); };
    make();
    while (len() < 990 && nEx < exPool.length) { nEx++; make(); }
    for (const cap of [3, 4]) if (len() < 990) { [exPool, rest] = makePool(cap); while (len() < 990 && nEx < exPool.length) { nEx++; make(); } }
    while (len() < 990 && nQ < 8 && exPool.length + rest.length - nEx > nQ + 2) { nQ++; make(); }
    for (let k = 0; k < 6 && (len() < 990 || len() > 1050) && nEx > 0; k++) {
      const p2 = Math.round(clamp(pause + (1020 - len()) / nEx, 24, 45)); if (p2 === pause) break; pause = p2; make();
    }
    spec.composed = true;
    return spec;
  };
})();
