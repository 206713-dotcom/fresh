/* Fresh Mathematics: the live models. Each one is a small graph or shape with sliders: change a number, see what moves.
   Registered with Widgets.add(name, fn, [title, group], [lecture ids]); they appear at the top of those lectures,
   on the home page and on the Simulations page. */
(function () {
  'use strict';
  const K = Widgets.kit, { cv, loop, frame, id, fmt, TAU, INK, INK2, INK3, BLUE, SUN, LINE } = K;
  const TEAL = '#0c9a8a', PURPLE = '#7a46d8', minus = v => String(v).replace('-', '−'), nn = (v, d) => minus((+v).toFixed(d === undefined ? 2 : d).replace(/\.?0+$/, '') || '0');
  // a slider row: <label><span>name <b>value</b></span><input type=range></label>
  const slider = (name, min, max, val, step) => { const i = id('s'); return `<label for="${i}"><span>${name} <b></b></span><input id="${i}" type="range" min="${min}" max="${max}" value="${val}" step="${step || 1}"></label>`; };
  const layout = (body, ctl) => { body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${ctl}<div class="read"></div></div></div>`; return { c: body.querySelector('canvas'), ins: [...body.querySelectorAll('input[type=range]')], outs: [...body.querySelectorAll('label b')], read: body.querySelector('.read'), body }; };
  // axes for a window [x0, x1] × [y0, y1] on a canvas; returns the two mapping functions
  function axes(g, w, h, x0, x1, y0, y1, o) {
    o = o || {}; const pl = 30, pr = 10, pt = 10, pb = 22, X = x => pl + (x - x0) / (x1 - x0) * (w - pl - pr), Y = y => h - pb - (y - y0) / (y1 - y0) * (h - pt - pb);
    g.clearRect(0, 0, w, h); g.lineWidth = 1; g.font = '11px Jost, system-ui, sans-serif'; g.fillStyle = INK3; g.textAlign = 'center'; g.textBaseline = 'top';
    const sx = o.sx || 1, sy = o.sy || 1;
    for (let v = Math.ceil(x0 / sx) * sx; v <= x1 + 1e-9; v += sx) { g.strokeStyle = LINE; g.beginPath(); g.moveTo(X(v), pt); g.lineTo(X(v), h - pb); g.stroke(); if (Math.abs(v) > 1e-9 || y0 >= 0) g.fillText(o.xl ? o.xl(v) : nn(v), X(v), Math.min(h - pb + 4, Math.max(pt, Y(0) + 4))); }
    g.textAlign = 'right'; g.textBaseline = 'middle';
    for (let v = Math.ceil(y0 / sy) * sy; v <= y1 + 1e-9; v += sy) { g.strokeStyle = LINE; g.beginPath(); g.moveTo(pl, Y(v)); g.lineTo(w - pr, Y(v)); g.stroke(); if (Math.abs(v) > 1e-9) g.fillText(nn(v), Math.max(pl - 4, Math.min(w - pr, X(0) - 5)), Y(v)); }
    g.strokeStyle = INK; g.lineWidth = 1.4; const ax = Math.max(pt, Math.min(h - pb, Y(0))), ay = Math.max(pl, Math.min(w - pr, X(0)));
    g.beginPath(); g.moveTo(pl, ax); g.lineTo(w - pr, ax); g.moveTo(ay, pt); g.lineTo(ay, h - pb); g.stroke();
    return { X, Y, clip() { g.save(); g.beginPath(); g.rect(pl, pt, w - pl - pr, h - pt - pb); g.clip(); }, unclip() { g.restore(); } };
  }
  function curve(g, A, f, x0, x1, col, lw, dash) { A.clip(); g.strokeStyle = col; g.lineWidth = lw || 2.4; g.setLineDash(dash || []); g.beginPath(); let pen = false; for (let i = 0; i <= 240; i++) { const x = x0 + (x1 - x0) * i / 240, y = f(x); if (!isFinite(y) || Math.abs(y) > 1e4) { pen = false; continue; } if (pen) g.lineTo(A.X(x), A.Y(y)); else g.moveTo(A.X(x), A.Y(y)); pen = true; } g.stroke(); g.setLineDash([]); A.unclip(); }
  const dot = (g, A, x, y, col) => { g.beginPath(); g.arc(A.X(x), A.Y(y), 5, 0, TAU); g.fillStyle = col || INK; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); };
  const rows = pairs => pairs.map(p => p.length === 1 ? `<span class="big">${p[0]}</span>` : `<span><b>${p[0]}</b> ${p[1]}</span>`).join('');
  const live = (U, draw) => { U.ins.forEach(i => i.addEventListener('input', draw)); window.addEventListener('resize', draw); draw(); };
  const sgn = (v, d) => (v < 0 ? '− ' : '+ ') + nn(Math.abs(v), d);

  /* ---------- y = mx + c ---------- */
  Widgets.add('line', root => {
    const U = layout(frame(root, 'The straight line y = mx + c', 'Move m and the line turns about the point where it crosses the y-axis. Move c and the whole line slides up or down without turning.'), slider('Gradient m', -4, 4, 1.5, 0.25) + slider('y-intercept c', -5, 5, 1, 0.5));
    live(U, () => { const { g, w, h } = cv(U.c, 300), m = +U.ins[0].value, c = +U.ins[1].value, A = axes(g, w, h, -6, 6, -6, 6); U.outs[0].textContent = nn(m); U.outs[1].textContent = nn(c);
      curve(g, A, x => m * x + c, -6, 6, BLUE); g.strokeStyle = SUN; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(A.X(0), A.Y(c)); g.lineTo(A.X(1), A.Y(c)); g.lineTo(A.X(1), A.Y(c + m)); g.stroke(); g.setLineDash([]); dot(g, A, 0, c, SUN);
      U.read.innerHTML = rows([[`y = ${m === 0 ? '' : (m === 1 ? '' : m === -1 ? '−' : nn(m)) + 'x '}${m === 0 ? nn(c) : c === 0 ? '' : sgn(c)}`], ['Gradient:', `${nn(m)} (${m > 0 ? 'uphill' : m < 0 ? 'downhill' : 'flat'}): 1 across, ${nn(Math.abs(m))} ${m < 0 ? 'down' : 'up'}`], ['Crosses the y-axis at:', `(0, ${nn(c)})`], ['Crosses the x-axis at:', m === 0 ? (c === 0 ? 'every point' : 'nowhere') : `(${nn(-c / m)}, 0)`]]); });
  }, ['The line y = mx + c', 'Graphs'], ['mi-3-5', 'mi-3-3', 'mi-3-2', 'mi-3-6', 'ms-3-1']);

  /* ---------- y = ax² + bx + c ---------- */
  Widgets.add('quadratic', root => {
    const U = layout(frame(root, 'The quadratic y = ax² + bx + c', 'a decides which way up the curve is and how narrow. c is where it crosses the y-axis. The roots are where it crosses the x-axis: there can be two, one or none.'), slider('a', -3, 3, 1, 0.25) + slider('b', -6, 6, -2, 0.5) + slider('c', -8, 8, -3, 0.5));
    live(U, () => { const { g, w, h } = cv(U.c, 320), a = +U.ins[0].value, b = +U.ins[1].value, c = +U.ins[2].value, A = axes(g, w, h, -6, 6, -10, 10, { sy: 2 }); U.outs[0].textContent = nn(a); U.outs[1].textContent = nn(b); U.outs[2].textContent = nn(c);
      curve(g, A, x => a * x * x + b * x + c, -6, 6, BLUE); const D = b * b - 4 * a * c; let rt = 'not a quadratic when a = 0', tp = '';
      if (a !== 0) { const vx = -b / (2 * a), vy = c - b * b / (4 * a); g.strokeStyle = INK3; g.setLineDash([4, 4]); g.lineWidth = 1.4; g.beginPath(); g.moveTo(A.X(vx), A.Y(-10)); g.lineTo(A.X(vx), A.Y(10)); g.stroke(); g.setLineDash([]); dot(g, A, vx, vy, SUN); tp = `(${nn(vx)}, ${nn(vy)}), a ${a > 0 ? 'minimum' : 'maximum'}`;
        if (D > 1e-9) { const r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a); dot(g, A, r1, 0, TEAL); dot(g, A, r2, 0, TEAL); rt = `x = ${nn(Math.min(r1, r2))} and x = ${nn(Math.max(r1, r2))}`; } else if (Math.abs(D) <= 1e-9) { dot(g, A, vx, 0, TEAL); rt = `one repeated root, x = ${nn(vx)}`; } else rt = 'none: the curve does not reach the x-axis'; }
      dot(g, A, 0, c, PURPLE);
      U.read.innerHTML = rows([[`y = ${a === 1 ? '' : a === -1 ? '−' : nn(a)}x² ${sgn(b)}x ${sgn(c)}`], ['Shape:', a > 0 ? 'U (a is positive)' : a < 0 ? '∩ (a is negative)' : 'a straight line'], ['Roots:', rt], ['Turning point:', tp || '–'], ['b² − 4ac =', `${nn(D)} (${D > 1e-9 ? 'positive: two roots' : Math.abs(D) <= 1e-9 ? 'zero: one root' : 'negative: no roots'})`], ['Line of symmetry:', a ? `x = ${nn(-b / (2 * a))}` : '–']]); });
  }, ['The quadratic graph', 'Graphs'], ['mi-2-11', 'mi-2-10', 'mi-2-5', 'ms-1-1', 'ms-1-2']);

  /* ---------- the gradient of a curve ---------- */
  Widgets.add('tangent', root => {
    const F = [['x²', x => x * x, x => 2 * x, '2x'], ['x³ − 3x', x => x * x * x - 3 * x, x => 3 * x * x - 3, '3x² − 3'], ['4x − x²', x => 4 * x - x * x, x => 4 - 2 * x, '4 − 2x']]; let k = 1;
    const U = layout(frame(root, 'The tangent and the gradient', 'Slide the point along the curve. The orange line is the tangent: it has the same steepness as the curve at that point. Where the tangent is flat, the gradient is 0 and the curve has a turning point.'), `<div class="seg" role="group" aria-label="Curve">${F.map((f, i) => `<button type="button" data-v="${i}" class="${i === k ? 'is-on' : ''}">y = ${f[0]}</button>`).join('')}</div>` + slider('x', -3, 4, 1.5, 0.05));
    const draw = () => { const { g, w, h } = cv(U.c, 320), x = +U.ins[0].value, f = F[k], y = f[1](x), m = f[2](x), A = axes(g, w, h, -4, 5, -6, 8, { sy: 2 }); U.outs[0].textContent = nn(x);
      curve(g, A, f[1], -4, 5, BLUE); curve(g, A, t => y + m * (t - x), -4, 5, SUN, 2, [6, 4]); dot(g, A, x, y, INK);
      U.read.innerHTML = rows([[`gradient = ${nn(m)}`], ['Curve:', `y = ${f[0]}`], ['Derivative:', `dy/dx = ${f[3]}`], ['Point:', `(${nn(x)}, ${nn(y)})`], ['The curve is', Math.abs(m) < 0.06 ? 'flat here: a turning point' : m > 0 ? 'going uphill' : 'going downhill']]); };
    K.seg(U.body.querySelector('.seg'), v => { k = +v; draw(); }); live(U, draw);
  }, ['Tangents and gradients', 'Calculus'], ['mi-2-12', 'ms-7-1', 'ms-7-2', 'ms-7-3']);

  /* ---------- sine, cosine and the circle ---------- */
  Widgets.add('unitcircle', root => {
    const U = layout(frame(root, 'Sine and cosine from a circle', 'A point goes round a circle of radius 1. Its height is sin θ and its distance across is cos θ. Unroll the height as the angle grows and you get the sine wave.'), slider('Angle θ', 0, 360, 50, 1));
    live(U, () => { const { g, w, h } = cv(U.c, 300), th = +U.ins[0].value, r = th * Math.PI / 180, s = Math.sin(r), c = Math.cos(r); U.outs[0].textContent = th + '°'; g.clearRect(0, 0, w, h);
      const R = Math.min(h * 0.38, w * 0.2), cx = R + 26, cy = h / 2, gx0 = cx + R + 34, gw = w - gx0 - 12;
      g.strokeStyle = LINE; g.lineWidth = 1; g.beginPath(); g.moveTo(cx - R - 12, cy); g.lineTo(cx + R + 12, cy); g.moveTo(cx, cy - R - 12); g.lineTo(cx, cy + R + 12); g.stroke();
      g.strokeStyle = INK; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
      const px = cx + R * c, py = cy - R * s; g.strokeStyle = INK2; g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, py); g.stroke();
      g.strokeStyle = SUN; g.lineWidth = 3; g.beginPath(); g.moveTo(px, cy); g.lineTo(px, py); g.stroke(); g.strokeStyle = TEAL; g.beginPath(); g.moveTo(cx, cy); g.lineTo(px, cy); g.stroke();
      g.strokeStyle = PURPLE; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, 16, 0, -r, true); g.stroke(); g.beginPath(); g.arc(px, py, 5, 0, TAU); g.fillStyle = INK; g.fill();
      if (gw > 80) { g.strokeStyle = LINE; g.lineWidth = 1; g.beginPath(); g.moveTo(gx0, cy); g.lineTo(gx0 + gw, cy); g.stroke(); g.fillStyle = INK3; g.font = '11px Jost, sans-serif'; g.textAlign = 'center'; [0, 90, 180, 270, 360].forEach(a => { const x = gx0 + a / 360 * gw; g.fillText(a + '°', x, cy + 14); g.beginPath(); g.moveTo(x, cy - 3); g.lineTo(x, cy + 3); g.stroke(); });
        g.strokeStyle = SUN; g.lineWidth = 2.2; g.beginPath(); for (let a = 0; a <= 360; a += 2) { const x = gx0 + a / 360 * gw, y = cy - R * Math.sin(a * Math.PI / 180); if (a) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke();
        g.strokeStyle = TEAL; g.lineWidth = 1.6; g.setLineDash([5, 4]); g.beginPath(); for (let a = 0; a <= 360; a += 2) { const x = gx0 + a / 360 * gw, y = cy - R * Math.cos(a * Math.PI / 180); if (a) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
        const gx = gx0 + th / 360 * gw; g.strokeStyle = INK3; g.lineWidth = 1; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(px, py); g.lineTo(gx, py); g.stroke(); g.setLineDash([]); g.beginPath(); g.arc(gx, py, 5, 0, TAU); g.fillStyle = SUN; g.fill(); }
      U.read.innerHTML = rows([[`θ = ${th}°`], ['sin θ =', `${nn(s, 3)} (orange: the height)`], ['cos θ =', `${nn(c, 3)} (teal: the distance across)`], ['tan θ =', Math.abs(c) < 1e-9 ? 'not defined' : nn(s / c, 3)], ['Quadrant:', th % 90 === 0 ? 'on an axis' : ['1st: all positive', '2nd: only sin positive', '3rd: only tan positive', '4th: only cos positive'][Math.floor(th / 90) % 4]]]); });
  }, ['Sine and cosine from a circle', 'Trigonometry'], ['mi-6-4', 'mi-6-3', 'ms-5-1', 'ms-5-3']);

  /* ---------- Pythagoras ---------- */
  Widgets.add('pythagoras', root => {
    const U = layout(frame(root, "Pythagoras' theorem", 'A square is drawn on each side of a right-angled triangle. Whatever the two short sides are, the two small squares together have exactly the area of the big one.'), slider('Side a', 1, 8, 3, 0.5) + slider('Side b', 1, 8, 4, 0.5));
    live(U, () => { const { g, w, h } = cv(U.c, 320), a = +U.ins[0].value, b = +U.ins[1].value, c = Math.hypot(a, b); U.outs[0].textContent = nn(a); U.outs[1].textContent = nn(b); g.clearRect(0, 0, w, h);
      const span = a + b + Math.max(a, b) * 0.2, s = Math.min((w - 20) / (a + b + b * 0.02 + a), (h - 20) / (a + b)) * 0.98, ox = 10 + a * s, oy = h - 10 - a * s;   // right angle at (ox, oy); b to the right, a upwards
      const P = (x, y) => [ox + x * s, oy - y * s], poly = (pts, fill, stroke) => { g.beginPath(); pts.forEach((p, i) => { const q = P(p[0], p[1]); if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = stroke; g.lineWidth = 1.6; g.stroke(); };
      poly([[0, 0], [0, a], [-a, a], [-a, 0]], 'rgba(12,154,138,.18)', TEAL); poly([[0, 0], [b, 0], [b, -b], [0, -b]], 'rgba(122,70,216,.16)', PURPLE); poly([[b, 0], [0, a], [a, a + b], [a + b, b]], 'rgba(240,154,46,.2)', SUN); poly([[0, 0], [b, 0], [0, a]], '#fff', INK);
      g.fillStyle = INK; g.font = '500 13px Jost, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; let q = P(-a / 2, a / 2); g.fillText(`a² = ${nn(a * a)}`, q[0], q[1]); q = P(b / 2, -b / 2); g.fillText(`b² = ${nn(b * b)}`, q[0], q[1]); q = P((a + b) / 2, (a + b) / 2); g.fillText(`c² = ${nn(c * c)}`, q[0], q[1]);
      U.read.innerHTML = rows([[`c = ${nn(c, 3)}`], ['a² + b² =', `${nn(a * a)} + ${nn(b * b)} = ${nn(a * a + b * b)}`], ['c² =', nn(c * c)], ['So c =', `√${nn(a * a + b * b)} = ${nn(c, 3)}`], ['', Number.isInteger(c) ? 'A whole-number triple.' : 'Try 3 and 4, 6 and 8, or 5 and 12 (not on this slider: 5, 12, 13).']]); });
  }, ["Pythagoras' theorem", 'Geometry'], ['mi-6-1', 'mi-3-4']);

  /* ---------- exponential growth and decay ---------- */
  Widgets.add('growth', root => {
    const U = layout(frame(root, 'Growth and decay by a percentage', 'The same percentage change every year. The blue curve is compound change: each year\'s change is worked out on the new amount. The broken line is simple change: the same amount every year.'), slider('Change each year', -30, 30, 8, 1) + slider('Years', 2, 30, 15, 1));
    live(U, () => { const { g, w, h } = cv(U.c, 300), r = +U.ins[0].value, n = +U.ins[1].value, m = 1 + r / 100, end = 100 * Math.pow(m, n), top = Math.max(120, Math.ceil(Math.max(end, 100 + r * n, 100) / 50) * 50); U.outs[0].textContent = (r > 0 ? '+' : '') + r + '%'; U.outs[1].textContent = n;
      const A = axes(g, w, h, 0, n, 0, top, { sx: n <= 10 ? 1 : n <= 20 ? 2 : 5, sy: top <= 200 ? 25 : top <= 500 ? 50 : top <= 1200 ? 100 : 500 }); curve(g, A, x => 100 + r * x, 0, n, INK3, 1.6, [6, 4]); curve(g, A, x => 100 * Math.pow(m, x), 0, n, r >= 0 ? BLUE : SUN); for (let y = 0; y <= n; y++) if (n <= 15) dot(g, A, y, 100 * Math.pow(m, y), r >= 0 ? BLUE : SUN);
      U.read.innerHTML = rows([[`100 → ${nn(end, 1)}`], ['Multiplier:', `${nn(m)} each year`], ['Calculation:', `100 × ${nn(m)}^${n}`], ['Compound:', `${nn(end, 2)} (${end >= 100 ? '+' : '−'}${nn(Math.abs(end - 100), 1)}%)`], ['Simple, for comparison:', `${nn(100 + r * n, 1)}`], ['', r > 0 ? `It doubles after about ${nn(Math.log(2) / Math.log(m), 1)} years.` : r < 0 ? `It halves after about ${nn(Math.log(0.5) / Math.log(m), 1)} years, and never reaches 0.` : 'No change.']]); });
  }, ['Growth and decay', 'Number'], ['mi-1-17', 'mi-1-13', 'ms-6-3']);

  /* ---------- relative frequency ---------- */
  Widgets.add('dice', root => {
    const body = frame(root, 'Probability in the long run', 'Roll a fair dice many times. With a few rolls the results are uneven. As the number of rolls grows, the fraction of sixes settles close to the probability, 1/6.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><div class="seg" role="group" aria-label="Roll"><button type="button" data-v="1">Roll 1</button><button type="button" data-v="10">Roll 10</button><button type="button" data-v="100">Roll 100</button><button type="button" data-v="1000">Roll 1000</button><button type="button" data-v="0">Reset</button></div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), read = body.querySelector('.read'); let counts = [0, 0, 0, 0, 0, 0], hist = [], n = 0, last = 0;
    const draw = () => { const { g, w, h } = cv(c, 300); g.clearRect(0, 0, w, h); const bw = (w - 40) / 6, base = h * 0.5, mx = Math.max(1, ...counts);
      g.font = '500 12px Jost, sans-serif'; g.textAlign = 'center'; counts.forEach((v, i) => { const bh = v / mx * (base - 28), x = 20 + i * bw + 6; g.fillStyle = i === 5 ? 'rgba(240,154,46,.75)' : 'rgba(37,154,118,.55)'; g.fillRect(x, base - bh, bw - 12, bh); g.fillStyle = INK; g.fillText(i + 1, x + (bw - 12) / 2, base + 14); g.fillStyle = INK2; g.fillText(v, x + (bw - 12) / 2, base - bh - 6); });
      const y0 = h - 18, top = base + 34, Y = p => y0 - Math.min(p, 0.5) / 0.5 * (y0 - top), X = k => 30 + (hist.length < 2 ? 0 : k / (hist.length - 1)) * (w - 44); g.strokeStyle = LINE; g.lineWidth = 1; g.beginPath(); g.moveTo(30, top); g.lineTo(30, y0); g.lineTo(w - 12, y0); g.stroke();
      g.strokeStyle = TEAL; g.setLineDash([5, 4]); g.beginPath(); g.moveTo(30, Y(1 / 6)); g.lineTo(w - 12, Y(1 / 6)); g.stroke(); g.setLineDash([]); g.fillStyle = TEAL; g.textAlign = 'left'; g.fillText('1/6', 4, Y(1 / 6) + 4);
      if (hist.length > 1) { g.strokeStyle = SUN; g.lineWidth = 2; g.beginPath(); hist.forEach((p, k) => { if (k) g.lineTo(X(k), Y(p)); else g.moveTo(X(k), Y(p)); }); g.stroke(); }
      read.innerHTML = rows([[n ? `${n} roll${n === 1 ? '' : 's'}` : 'Press a button to roll'], ['Last roll:', last || '–'], ['Sixes:', `${counts[5]} of ${n}`], ['Relative frequency of a six:', n ? nn(counts[5] / n, 3) : '–'], ['Probability of a six:', '1/6 = 0.167'], ['Expected number of sixes:', n ? nn(n / 6, 1) : '–']]); };
    K.seg(body.querySelector('.seg'), v => { const k = +v; if (!k) { counts = [0, 0, 0, 0, 0, 0]; hist = []; n = 0; last = 0; } else { const step = Math.max(1, Math.floor(k / 50)); for (let i = 0; i < k; i++) { last = 1 + Math.floor(Math.random() * 6); counts[last - 1]++; n++; if (i % step === 0 || i === k - 1) hist.push(counts[5] / n); } if (hist.length > 400) hist = hist.filter((x, i) => i % 2 === 0); } body.querySelectorAll('.seg button').forEach(b => b.classList.remove('is-on')); draw(); });
    window.addEventListener('resize', draw); draw();
  }, ['Probability in the long run', 'Probability and statistics'], ['mi-8-2', 'mi-8-1']);

  /* ---------- arcs and sectors ---------- */
  Widgets.add('sector', root => {
    const U = layout(frame(root, 'Arcs and sectors', 'A sector is a slice of a circle. Its arc and its area are the same fraction of the whole circle as its angle is of 360°.'), slider('Radius r (cm)', 1, 10, 6, 0.5) + slider('Angle θ', 5, 360, 80, 5));
    live(U, () => { const { g, w, h } = cv(U.c, 300), r = +U.ins[0].value, th = +U.ins[1].value, a = th * Math.PI / 180; U.outs[0].textContent = nn(r); U.outs[1].textContent = th + '°'; g.clearRect(0, 0, w, h); const R = Math.min(w, h) * 0.42 * (0.45 + 0.55 * r / 10), cx = w / 2, cy = h / 2;
      g.strokeStyle = LINE; g.lineWidth = 1.5; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, 0, -a, true); g.closePath(); g.fillStyle = 'rgba(37,154,118,.16)'; g.fill(); g.strokeStyle = BLUE; g.lineWidth = 1.8; g.stroke();
      g.strokeStyle = SUN; g.lineWidth = 4; g.beginPath(); g.arc(cx, cy, R, 0, -a, true); g.stroke(); g.strokeStyle = PURPLE; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, 20, 0, -a, true); g.stroke();
      U.read.innerHTML = rows([[`${nn(th / 360, 3)} of the circle`], ['Arc length (orange):', `${th}/360 × 2π × ${nn(r)} = ${nn(th / 360 * TAU * r, 2)} cm`], ['Sector area (blue):', `${th}/360 × π × ${nn(r)}² = ${nn(th / 360 * Math.PI * r * r, 2)} cm²`], ['Whole circumference:', `${nn(TAU * r, 2)} cm`], ['Whole area:', `${nn(Math.PI * r * r, 2)} cm²`], ['Angle in radians:', `${nn(a, 3)} (so arc = rθ = ${nn(r * a, 2)})`]]); });
  }, ['Arcs and sectors', 'Geometry'], ['mi-5-3', 'ms-4-1']);

  /* ---------- transforming a graph ---------- */
  Widgets.add('transform', root => {
    const F = [['x²', x => x * x], ['sin x', x => 3 * Math.sin(x)], ['x³ − 3x', x => x * x * x - 3 * x]]; let k = 0;
    const U = layout(frame(root, 'Transforming a graph', 'The grey curve is y = f(x). The blue curve is y = a·f(x − p) + q. p slides it sideways (the opposite way to the sign inside the bracket), q slides it up, and a stretches it away from the x-axis; a negative a turns it upside down.'), `<div class="seg" role="group" aria-label="Function">${F.map((f, i) => `<button type="button" data-v="${i}" class="${i === k ? 'is-on' : ''}">f(x) = ${f[0]}</button>`).join('')}</div>` + slider('p (right)', -4, 4, 2, 0.5) + slider('q (up)', -5, 5, 1, 0.5) + slider('a (stretch)', -3, 3, 1, 0.25));
    const draw = () => { const { g, w, h } = cv(U.c, 320), p = +U.ins[0].value, q = +U.ins[1].value, a = +U.ins[2].value, f = F[k][1], A = axes(g, w, h, -7, 7, -8, 8, { sy: 2 }); U.outs[0].textContent = nn(p); U.outs[1].textContent = nn(q); U.outs[2].textContent = nn(a);
      curve(g, A, f, -7, 7, INK3, 1.8, [5, 4]); curve(g, A, x => a * f(x - p) + q, -7, 7, BLUE);
      U.read.innerHTML = rows([[`y = ${a === 1 ? '' : a === -1 ? '−' : nn(a)}f(x ${sgn(-p)}) ${sgn(q)}`], ['Translation:', `${nn(Math.abs(p))} ${p >= 0 ? 'right' : 'left'} and ${nn(Math.abs(q))} ${q >= 0 ? 'up' : 'down'}`], ['Stretch:', `scale factor ${nn(Math.abs(a))} from the x-axis${a < 0 ? ', and a reflection in the x-axis' : ''}`], ['Watch out:', 'f(x − 2) moves the graph 2 to the right, not left.']]); };
    K.seg(U.body.querySelector('.seg'), v => { k = +v; draw(); }); live(U, draw);
  }, ['Transforming a graph', 'Graphs'], ['ms-2-3', 'mi-2-11']);

  /* ---------- the mean, the median and an outlier ---------- */
  Widgets.add('averages', root => {
    const U = layout(frame(root, 'Mean, median and one extreme value', 'Seven values. Six are fixed; drag the slider to move the seventh. The median barely notices an extreme value. The mean is pulled towards it.'), slider('The seventh value', 0, 60, 14, 1));
    live(U, () => { const { g, w, h } = cv(U.c, 220), v = +U.ins[0].value, d = [6, 8, 9, 11, 12, 15, v], s = d.slice().sort((a, b) => a - b), mean = d.reduce((a, b) => a + b, 0) / 7, med = s[3]; U.outs[0].textContent = v; g.clearRect(0, 0, w, h);
      const X = x => 20 + x / 60 * (w - 40), y = h * 0.55; g.strokeStyle = INK; g.lineWidth = 1.4; g.beginPath(); g.moveTo(X(0), y); g.lineTo(X(60), y); g.stroke(); g.font = '11px Jost, sans-serif'; g.textAlign = 'center'; g.fillStyle = INK3; for (let t = 0; t <= 60; t += 10) { g.beginPath(); g.moveTo(X(t), y - 4); g.lineTo(X(t), y + 4); g.stroke(); g.fillText(t, X(t), y + 18); }
      const seen = {}; d.forEach((x, i) => { const k = seen[x] = (seen[x] || 0) + 1; g.beginPath(); g.arc(X(x), y - 12 - (k - 1) * 14, 6, 0, TAU); g.fillStyle = i === 6 ? SUN : BLUE; g.fill(); });
      const mark = (x, col, txt, up) => { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(X(x), y + 26); g.lineTo(X(x), y + 44); g.stroke(); g.fillStyle = col; g.font = '500 12px Jost, sans-serif'; g.fillText(txt, X(x), y + (up ? 58 : 72)); }; mark(mean, PURPLE, 'mean ' + nn(mean, 1), true); mark(med, TEAL, 'median ' + med, false);
      U.read.innerHTML = rows([[`mean ${nn(mean, 2)} · median ${med}`], ['In order:', s.join(', ')], ['Range:', `${s[6]} − ${s[0]} = ${s[6] - s[0]}`], ['', v > 25 ? 'The extreme value drags the mean up. The median is the fairer average here.' : 'With no extreme value, the mean and the median are close.']]); });
  }, ['Mean, median and outliers', 'Probability and statistics'], ['mi-9-3', 'mi-9-2', 'ms-9-2']);
})();
