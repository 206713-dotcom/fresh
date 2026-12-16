/* Physics Bites: pictures for the videos (see js/pics.js), part four: Olympiad (asked for by Linze, December 2026).
   In an Olympiad video they are tried before every other picture ('oly'); elsewhere only after the IGCSE and A Level
   ones. Each draws in a 100 × 100 box. */
(function () {
  const P = window.PB.pics, k = P.K, C = k.C;
  const { line, circ, rect, poly, arrow, text, alpha, at, ph, lerp, cyc, cl, arc, path, ease, bounce } = k;
  const def = (id, re, draw) => P.def(id, re, draw, 'oly');
  const TAU = Math.PI * 2;
  const curve = (f, x0, x1, col, w, dash, n) => path((c) => { n = n || 80; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = f(x); i ? c.lineTo(x, y) : c.moveTo(x, y); } }, col, w, dash);
  const axes = (x0, y0, w, h, xl, yl) => { arrow(x0, y0, x0 + w, y0, C.soft, 0.4, 1.6); arrow(x0, y0, x0, y0 - h, C.soft, 0.4, 1.6); if (xl) text(xl, x0 + w, y0 + 4, C.soft, 2.8, 'right'); if (yl) text(yl, x0 + 1.5, y0 - h - 1, C.soft, 2.8, 'left'); };
  const note = (s, y, col, size) => text(s, 50, y, col || C.ink, size || 3.2);
  const formula = (s, y, a) => alpha(a == null ? 1 : a, () => { rect(14, y - 5.5, 72, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text(s, 50, y, C.green, 3.7, 'center', 600); });
  const spring = (x1, x2, y, n, col) => path((c) => { c.moveTo(x1, y); const L = x2 - x1; for (let i = 1; i < n * 2; i++) c.lineTo(x1 + L * (0.1 + 0.8 * i / (n * 2)), y + (i % 2 ? -2.4 : 2.4)); c.lineTo(x2, y); }, col || C.soft, 0.5);
  const dots = (x, y, w, h, gap, col) => { for (let i = x + gap / 2; i < x + w; i += gap) for (let j = y + gap / 2; j < y + h; j += gap) { circ(i, j, 0.8, null, col || 'rgba(127,180,255,.5)', 0.3); circ(i, j, 0.22, col || 'rgba(127,180,255,.7)'); } };
  const loop = (t, p) => ease(bounce(t / p, 0, 1));     // 0 → 1 → 0, eased, every 2p seconds

  /* ================= dimensions and frames ================= */
  def('dims', /dimension|\[[mlt]\]|m l t\b|l t to the (power|minus)|power usually comes out|list every quantity|could depend on|scales? as/, (t) => {
    const a = 0.35 * Math.sin(t * 2.2), px = 18 + 22 * Math.sin(a), py = 14 + 22 * Math.cos(a);
    line(6, 14, 30, 14, C.soft, 0.5); line(18, 14, px, py, C.ink, 0.4); circ(px, py, 2.6, C.orange);
    text('l', 13, 26, C.blue, 3.6, 'center', 600); text('m', px + 5, py + 0.5, C.orange, 3.4, 'left', 600); arrow(32, 30, 32, 42, C.green, 0.6, 1.6); text('g', 35, 36, C.green, 3.4, 'left', 600);
    text('T = k lᵃ gᵇ mᶜ', 70, 12, C.ink, 4, 'center', 600);
    alpha(ph(t, 0.6, 1.2), () => text('T¹ = Lᵃ (L T⁻²)ᵇ Mᶜ', 70, 22, C.soft, 3.6));
    [['M:   c = 0', C.orange], ['T:   −2b = 1', C.green], ['L:   a + b = 0', C.blue]].forEach(([s, col], i) => alpha(ph(t, 1.4 + i * 0.7, 2 + i * 0.7), () => text(s, 58, 36 + i * 8, col, 3.6, 'left', 600)));
    alpha(ph(t, 3.6, 4.2), () => text('so b = −½, a = ½', 70, 62, C.ink, 3.6));
    formula('T = k √(l / g)', 77, ph(t, 4.2, 4.8));
    note('dimensions give the form, never the number k', 92, C.soft, 3);
  });
  def('pseudo', /pseudo.?force|fictitious|non.?inertial|accelerat(ing|ed) frame|frame .{0,25}accelerat|g_?eff|g eff|effective gravity|plumb line|centrifugal force|helium balloon/, (t) => {
    const A = 0.35, th = A * (1 - Math.exp(-t * 0.9) * Math.cos(t * 3));
    const gnd = 66, off = (0.5 * 6 * t * t) % 10;
    line(2, gnd, 98, gnd, C.dim, 0.5); for (let x = -off; x < 100; x += 10) line(x, gnd + 2, x + 4, gnd + 2, C.faint, 0.5);
    rect(20, 38, 52, 22, 'rgba(127,180,255,.08)', C.blue, 0.6, 3); rect(52, 41, 16, 8, 'rgba(255,255,255,.05)', C.faint, 0.4, 1);
    circ(30, 61, 4, '#111', C.ink, 0.6); circ(62, 61, 4, '#111', C.ink, 0.6);
    const sx = 40, sy = 39, L = 14, bx = sx - L * Math.sin(th), by = sy + L * Math.cos(th);
    line(sx, sy, bx, by, C.ink, 0.4); circ(bx, by, 1.8, C.orange);
    arrow(bx, by, bx, by + 9, C.blue, 0.6, 1.6); arrow(bx, by, bx - 7, by, C.orange, 0.6, 1.6);
    alpha(0.8, () => line(sx, sy, sx - 22 * Math.sin(A), sy + 22 * Math.cos(A), C.green, 0.4, [1, 1]));
    arrow(48, 30, 70, 30, C.green, 0.8, 2); text('a', 59, 26, C.green, 3.6, 'center', 600);
    text('mg', bx + 2.5, by + 8, C.blue, 3, 'left'); text('−ma', bx - 8, by - 3, C.orange, 3, 'right');
    note('in the car add a pseudo-force −ma to every body', 78, C.ink, 3.1); note('the plumb line hangs along g_eff, tilted back', 86, C.soft, 3);
  });
  def('relvel', /relative to (the )?(water|bank|ground|car|river|train|air|frame)|relative velocit|velocity of a relative|vector triangle|\briver|rain (falls|relative)|frame of the water|v a,c|v a,b|galilean|x′ ?= ?x ?− ?vt|drops by v|smoothly moving train|changing frame/, (t) => {
    rect(4, 14, 92, 40, 'rgba(90,160,255,.12)', null, 0, 0); line(4, 14, 96, 14, C.wood, 0.8); line(4, 54, 96, 54, C.wood, 0.8);
    for (let i = 0; i < 6; i++) { const x = 4 + ((i * 17 + t * 8) % 92); arrow(x, 24 + (i % 3) * 12, x + 6, 24 + (i % 3) * 12, 'rgba(127,180,255,.5)', 0.4, 1.2); }
    const p = cyc(t, 5), by = lerp(50, 18, p);
    line(50, 54, 50, 14, C.green, 0.3, [1, 1]);
    at(50, by, -0.55, () => poly([[0, -4], [1.8, 2], [-1.8, 2]], C.orange, C.ink, 0.3));
    text('v(A,C) = v(A,B) + v(B,C)', 50, 7, C.ink, 3.4, 'center', 600);
    const ox = 46, oy = 95, tx = 32, ty = 70;
    alpha(ph(t, 0.4, 1), () => { arrow(ox, oy, tx, ty, C.orange, 0.7, 1.8); text('boat rel. water', 37, 86, C.orange, 2.9, 'right'); });
    alpha(ph(t, 1, 1.6), () => { arrow(tx, ty, ox, ty, C.blue, 0.7, 1.8); text('water rel. bank', 39, 65, C.blue, 2.9); });
    alpha(ph(t, 1.6, 2.2), () => { arrow(ox, oy, ox, ty + 0.5, C.green, 0.8, 1.8); text('boat rel. bank', 49, 84, C.green, 2.9, 'left'); });
  });

  /* ================= collisions and rotation ================= */
  def('cmframe', /cm frame|cm.frame|frame of the centre of mass|centre.of.mass frame|zero.momentum frame|restitution|rebound|bounc(es|ing) ball|reverse and scale|on a circle of radius v/, (t) => {
    const e = 0.6, r1 = 4, r2 = 3, m1 = 1, m2 = 1.8, p = cyc(t, 4);
    const d = p < 0.5 ? (0.5 - p) * 2 : (p - 0.5) * 2 * e;
    const x1 = 50 - r1 - d * 34 * (m2 / (m1 + m2)) * 2, x2 = 50 + r2 + d * 34 * (m1 / (m1 + m2)) * 2;
    line(50, 26, 50, 54, C.green, 0.4, [1, 1]); text('CM', 50, 23, C.green, 3, 'center', 600);
    line(4, 46, 96, 46, C.faint, 0.3); circ(x1, 40, r1, C.orange); circ(x2, 40, r2, C.blue);
    const s = p < 0.5 ? 1 : -e, L1 = 12 * s * (m2 / (m1 + m2)) * 2, L2 = -12 * s * (m1 / (m1 + m2)) * 2;
    arrow(x1, 32, x1 + L1, 32, C.orange, 0.6, 1.6); arrow(x2, 32, x2 + L2, 32, C.blue, 0.6, 1.6);
    text('centre-of-mass frame: total momentum zero', 50, 9, C.ink, 3.2);
    text(p < 0.5 ? 'before: they close in' : 'after: each velocity reversed, × e', 50, 60, p < 0.5 ? C.soft : C.ink, 3.2);
    formula('v = (1 + e)V − eu', 76); note('then add the CM velocity V back on', 89, C.soft, 3);
  });
  def('cmass', /centre of mass|center of mass|σmr|Σmr|walks? .{0,40}boat|boat (slides|moves)|cannot move|does not accelerate|mv equals σ|m dv over dt/, (t) => {
    const pr = 4 + 30 * loop(t, 3.5), xb = 22 - (pr - 4) / 3, cm = (70 * (22 + 4) + 140 * (22 + 20)) / 210;
    rect(0, 56, 100, 20, 'rgba(90,160,255,.14)', null, 0, 0); line(0, 56, 100, 56, C.blue, 0.4);
    poly([[xb, 50], [xb + 40, 50], [xb + 36, 58], [xb + 4, 58]], C.wood, C.ink, 0.4);
    const px = xb + pr; circ(px, 34, 2, null, C.ink, 0.6); line(px, 36, px, 44, C.ink, 0.6); line(px, 44, px - 2.5, 50, C.ink, 0.6); line(px, 44, px + 2.5, 50, C.ink, 0.6); line(px - 3, 39, px + 3, 39, C.ink, 0.6);
    line(cm, 18, cm, 70, C.green, 0.5, [1.2, 1]); circ(cm, 48, 1.4, C.green); text('centre of mass', cm, 14, C.green, 3, 'center', 600);
    text('70 kg', px, 28, C.soft, 2.8); text('140 kg', xb + 20, 66, C.soft, 2.8);
    note('the person walks forward, the boat slides back', 82, C.ink, 3.1); note('no outside force: the centre of mass stays put', 89, C.soft, 3);
  });
  def('moi', /moment of inertia|parallel axis|perpendicular axis|\bi ?= ?(m|σ|∑|½|i ?cm)|i equals (mr|i cm|σ)|\bmr ?(²|squared)|hoop|solid sphere|hollow sphere|thin shell|stack of discs|set of rings|hard to spin|i z equals|ml ?(²|squared) ?\/ ?(3|12)/, (t, s) => {
    const sh = [['hoop', 'MR²'], ['disc', '½MR²'], ['sphere', '⅖MR²'], ['rod', 'ML²/12']], a = t * 1.6;
    const named = [/\b(hoop|ring)s?\b/, /\b(disc|cylinder)s?\b/, /\bspheres?\b/, /\brods?\b/].map((re, i) => [s.search(re), i]).filter(([at0]) => at0 >= 0).sort((x, y) => x[0] - y[0]);
    const on = named.length ? named[0][1] : Math.floor(t / 1.5) % 4;
    sh.forEach(([n, f], i) => {
      const x = 14 + i * 24, y = 32, hi = i === on, col = hi ? C.orange : C.soft;
      if (i === 0) { circ(x, y, 9, null, col, 0.9); circ(x + 9 * Math.cos(a), y + 9 * Math.sin(a), 1.2, col); }
      if (i === 1) { circ(x, y, 9, hi ? 'rgba(255,184,107,.25)' : 'rgba(255,255,255,.06)', col, 0.5); line(x, y, x + 9 * Math.cos(a), y + 9 * Math.sin(a), col, 0.5); }
      if (i === 2) { circ(x, y, 9, hi ? 'rgba(255,184,107,.2)' : 'rgba(255,255,255,.05)', col, 0.5); at(x, y, 0, () => { const g = k.ctx; g.strokeStyle = col; g.lineWidth = 0.35; g.beginPath(); g.ellipse(0, 0, 9 * Math.abs(Math.cos(a)), 9, 0, 0, TAU); g.stroke(); }); }
      if (i === 3) { line(x - 10 * Math.cos(a), y - 10 * Math.sin(a), x + 10 * Math.cos(a), y + 10 * Math.sin(a), col, 1.2); circ(x, y, 0.9, C.ink); }
      text(n, x, 47, hi ? C.ink : C.soft, 3.2); text(f, x, 54, col, 3.6, 'center', 600);
    });
    if (/parallel axis/.test(s)) formula('I = I_cm + M d²', 74);
    else if (/perpendicular axis|i z equals/.test(s)) formula('I_z = I_x + I_y  (flat bodies)', 74);
    else formula('I = Σ m r²', 74);
    note('mass further from the axis: harder to spin', 89, C.soft, 3);
  });
  def('rolling', /roll(s|ing)? without slipping|rolling|v ?= ?ωr|v equals omega r|contact point|slips? as well|yo.?yo|unwinds|kinetic friction .{0,25}spin/, (t) => {
    const R = 13, gnd = 68, x = 14 + 72 * cyc(t, 5), cy = gnd - R, ang = (x - 14) / R;
    line(2, gnd, 98, gnd, C.dim, 0.5);
    circ(x, cy, R, 'rgba(255,255,255,.04)', C.ink, 0.7);
    for (let i = 0; i < 4; i++) { const a = ang + i * Math.PI / 2; line(x, cy, x + R * Math.cos(a), cy + R * Math.sin(a), C.soft, 0.35); }
    arrow(x, cy - R, x + 16, cy - R, C.orange, 0.8, 1.8); text('2v', x + 18, cy - R, C.orange, 3.2, 'left', 600);
    arrow(x, cy, x + 8, cy, C.blue, 0.8, 1.8); text('v', x + 10, cy, C.blue, 3.2, 'left', 600);
    circ(x, gnd, 1.3, C.green); text('0', x, gnd + 4.5, C.green, 3.2, 'center', 600);
    formula('v = ωr', 82); note('the contact point is at rest for an instant', 94, C.soft, 3);
  });
  def('kepler', /kepler|ellipse|semi.major|equal areas|perihelion|aphelion|eccentric|sweeps? (out )?equal|da over dt|vis.viva|centrifugal barrier|effective potential|area swept/, (t) => {
    const a = 34, b = 24, c0 = Math.sqrt(a * a - b * b), e = c0 / a, cx = 46, cy = 40, sx = cx + c0;
    const pos = (M) => { let E = M; for (let i = 0; i < 8; i++) E = M + e * Math.sin(E); return [cx + a * Math.cos(E), cy + b * Math.sin(E)]; };
    const g = k.ctx; g.strokeStyle = C.faint; g.lineWidth = 0.4; g.beginPath(); g.ellipse(cx, cy, a, b, 0, 0, TAU); g.stroke();
    [[0, C.orange], [Math.PI, C.blue]].forEach(([M0, col]) => { const pts = [[sx, cy]]; for (let i = 0; i <= 12; i++) pts.push(pos(M0 - 0.35 + 0.7 * i / 12)); alpha(0.35, () => poly(pts, col)); });
    circ(sx, cy, 3, C.yellow); const [px, py] = pos(t * TAU / 7); circ(px, py, 1.8, C.blue); line(sx, cy, px, py, C.soft, 0.3);
    text('equal times, equal areas', 50, 74, C.ink, 3.4, 'center', 600); text('fastest when closest', 50, 81, C.soft, 3);
    formula('T² ∝ a³', 91);
  });
  def('angmom', /angular momentum|l ?= ?iω|\biω\b|i omega|skater pulling|spins? faster|\barms? in\b|conserv(ed|ation of) angular/, (t) => {
    const Lx = lerp(22, 7, loop(t, 2.5)), I = (L) => 6 + 0.12 * L * L, w0 = 1.2, I0 = I(22);
    let ang = 0; for (let tt = 0; tt < t; tt += 0.04) { const L = lerp(22, 7, loop(tt, 2.5)); ang += w0 * I0 / I(L) * 0.04; }
    const w = w0 * I0 / I(Lx), cx = 50, cy = 38;
    arc(cx, cy, 28, ang - 1.2, ang - 0.2, C.faint, 0.5);
    line(cx - Lx * Math.cos(ang), cy - Lx * Math.sin(ang), cx + Lx * Math.cos(ang), cy + Lx * Math.sin(ang), C.ink, 0.9);
    circ(cx + Lx * Math.cos(ang), cy + Lx * Math.sin(ang), 1.6, C.orange); circ(cx - Lx * Math.cos(ang), cy - Lx * Math.sin(ang), 1.6, C.orange);
    circ(cx, cy, 4.2, '#1a1a1d', C.ink, 0.6);
    text('seen from above', 50, 6, C.soft, 2.8);
    rect(20, 71, 60 * cl(w / (w0 * 5)), 3, C.orange, null, 0, 1); text('spin ω × ' + (w / w0).toFixed(1), 82, 72.5, C.orange, 3, 'left', 600);
    formula('L = I ω stays the same', 85); note('arms in: smaller I, faster spin', 96, C.soft, 3);
  });

  /* ================= oscillations ================= */
  def('equipart', /equipartition|degrees? of freedom|quadratic term|½ ?kt|a half kt|\bcv ?=|c v equals|diatomic|monatomic/, (t) => {
    const cols = [[18, '3 × ½kT', 'monatomic'], [50, '5 × ½kT', 'diatomic'], [82, '7 × ½kT', 'hot: vibrating too']];
    cols.forEach(([x, f, n], i) => {
      const y = 34;
      if (i === 0) { circ(x, y, 3.4, C.blue); [[1, 0], [0, -1], [-0.6, 0.6]].forEach(([dx, dy]) => arrow(x, y, x + dx * 10, y + dy * 10, C.soft, 0.4, 1.4)); }
      else {
        const a = i === 1 ? t * 1.4 : t * 1.1, L = i === 2 ? 6 + 1.6 * Math.sin(t * 9) : 6;
        const ax = Math.cos(a) * L, ay = Math.sin(a) * L * 0.5;
        if (i === 2) spring(x - ax, x + ax, y, 4, C.soft); else line(x - ax, y - ay, x + ax, y + ay, C.soft, 0.6);
        circ(x - ax, y - (i === 2 ? 0 : ay), 3, C.orange); circ(x + ax, y + (i === 2 ? 0 : ay), 3, C.orange);
        arc(x, y, 12, -2.4, -0.7, C.faint, 0.4);
      }
      text(n, x, 52, C.soft, 2.9); text(f, x, 59, C.ink, 3.6, 'center', 600);
    });
    formula('each quadratic term holds ½kT', 78); note('more ways to hold energy: bigger heat capacity', 91, C.soft, 3);
  });
  def('potwell', /potential energy u\b|u\(x\)|u′|u″|u'|u''|bottom of (the|a) (well|potential)|small oscillations?|equilibrium is where|stable equilibrium|unstable|higher powers|a half kx|½kx²|½ ?k ?x ?squared/, (t) => {
    const x0 = 50, y0 = 60, u = (x) => { const d = x - x0; return 0.018 * d * d - 0.00022 * d * d * d; };
    axes(8, 70, 86, 62, 'x', 'U(x)');
    curve((x) => y0 - u(x), 12, 90, C.blue, 0.9);
    alpha(ph(t, 1, 2), () => curve((x) => y0 - 0.018 * (x - x0) ** 2, 30, 70, C.green, 0.6, [1.2, 1]));
    const bx = x0 + 12 * Math.sin(t * 2.2); circ(bx, y0 - u(bx) - 1.8, 1.8, C.orange);
    alpha(ph(t, 1, 2), () => text('near the bottom: ½Kx²', 55, 22, C.green, 3, 'left'));
    formula('ω² = U″(x₀) / m', 82); note('any well, small swings: simple harmonic', 94, C.soft, 3);
  });
  def('modes', /normal modes?|coupled|symmetric mode|antisymmetric|in each mode|every part moves at the same frequency/, (t) => {
    const anti = Math.floor(t / 5) % 2 === 1, w = anti ? 3.2 : 1.9, A = 4.5, d = A * Math.sin(t * w);
    const x1 = 34 + d, x2 = 66 + (anti ? -d : d), y = 36;
    rect(4, 26, 3, 20, C.faint); rect(93, 26, 3, 20, C.faint);
    spring(7, x1 - 4, y, 5); spring(x1 + 4, x2 - 4, y, 4, anti ? C.orange : C.soft); spring(x2 + 4, 93, y, 5);
    rect(x1 - 4, y - 4, 8, 8, C.blue, null, 0, 1); rect(x2 - 4, y - 4, 8, 8, C.blue, null, 0, 1);
    text(anti ? 'opposite: middle spring works hard, ω higher' : 'in step: middle spring never stretched', 50, 56, anti ? C.orange : C.green, 3.1);
    text(anti ? 'mode 2' : 'mode 1', 50, 14, C.ink, 3.6, 'center', 600);
    note('any motion is a mix of the normal modes', 76, C.ink, 3.1); note('in each mode every part shares one frequency', 84, C.soft, 3);
  });
  def('physpend', /physical pendulum|compound pendulum|mgd over i|mgd ?\/ ?i|swinging (rod|ruler|bar)/, (t) => {
    const th = 0.45 * Math.sin(t * 2), px = 50, py = 12, L = 52, dx = Math.sin(th), dy = Math.cos(th);
    line(38, py, 62, py, C.soft, 0.5); circ(px, py, 1.2, C.ink);
    line(px, py, px + L * dx, py + L * dy, C.wood, 2.4);
    const cx = px + L / 2 * dx, cy = py + L / 2 * dy; circ(cx, cy, 1.6, C.green);
    line(px + 4 * dy, py - 4 * dx, cx + 4 * dy, cy - 4 * dx, C.orange, 0.4); text('d', (px + cx) / 2 + 6, (py + cy) / 2, C.orange, 3.4, 'center', 600);
    arrow(cx, cy, cx, cy + 10, C.blue, 0.6, 1.6); text('mg', cx + 3, cy + 9, C.blue, 3, 'left');
    formula('ω² = mgd / I', 80); note('I about the pivot: I_cm + md²', 92, C.soft, 3);
  });

  /* ================= fluids ================= */
  let flowT = null;
  const hOf = (x) => x < 36 ? 24 : x < 48 ? lerp(24, 10, (x - 36) / 12) : x < 66 ? 10 : x < 78 ? lerp(10, 24, (x - 66) / 12) : 24;
  def('bernoulli', /bernoulli|venturi|continuity|\bav ?= ?const|narrow(ing|er) (pipe|part|section)|flow speeds up|streamlines?|torricelli|empty a tank|√ ?\(?2gh|root 2gh|pressure drop at a narrowing/, (t, s) => {
    if (/tank|torricelli|2gh/.test(s)) {
      const h = lerp(46, 18, loop(t, 4)), top = 70 - h;
      rect(14, 20, 30, 50, null, C.ink, 0.6); rect(14.3, top, 29.4, 70 - top - 0.3, 'rgba(90,160,255,.3)');
      const v = Math.sqrt(h) * 2.4; curve((x) => 66 + (x - 44) * (x - 44) / (v * v) * 6, 44, 44 + v * 3.2, C.blue, 0.9);
      line(48, top, 48, 66, C.orange, 0.4, [1, 1]); text('h', 51, (top + 66) / 2, C.orange, 3.4, 'left', 600);
      formula('v = √(2gh)', 84); note('as h falls the jet slows, so the tank empties ever slower', 95, C.soft, 2.9); return;
    }
    if (!flowT) { flowT = [0]; for (let x = 6; x < 94; x += 0.5) flowT.push(flowT[flowT.length - 1] + 0.5 * hOf(x + 0.25) / 24); }
    const total = flowT[flowT.length - 1], cy = 48;
    path((c) => { for (let x = 6; x <= 94; x += 1) { const y = cy - hOf(x) / 2; x === 6 ? c.moveTo(x, y) : c.lineTo(x, y); } }, C.ink, 0.6);
    path((c) => { for (let x = 6; x <= 94; x += 1) { const y = cy + hOf(x) / 2; x === 6 ? c.moveTo(x, y) : c.lineTo(x, y); } }, C.ink, 0.6);
    for (let i = 0; i < 24; i++) {
      const tt = ((t * 12 + i * total / 24) % total), j = flowT.findIndex((v) => v >= tt), x = 6 + Math.max(0, j) * 0.5, lane = (i % 3 - 1) * 0.3;
      circ(x, cy + lane * hOf(x), 0.7, C.blue);
    }
    [[20, 24], [57, 10]].forEach(([x, hh]) => { const col = hh > 20 ? 26 : 12; rect(x - 2, cy - hh / 2 - 34, 4, 34, null, C.faint, 0.4); rect(x - 1.7, cy - hh / 2 - col, 3.4, col, 'rgba(90,160,255,.4)'); });
    text('slow: high pressure', 20, 72, C.soft, 2.9); text('fast: low pressure', 57, 64, C.orange, 2.9);
    formula('p + ½ρv² + ρgh = constant', 84);
  });
  def('surftens', /surface tension|capillar|meniscus|soap (film|bubble)|contact angle|laplace pressure|surface energy|fewer neighbours|creating surface/, (t) => {
    rect(6, 58, 52, 26, 'rgba(90,160,255,.22)', null, 0, 0); line(6, 58, 58, 58, C.blue, 0.4); rect(6, 58, 52, 26, null, C.ink, 0.4);
    [[16, 6, 14], [32, 4, 21], [46, 2.4, 35]].forEach(([x, w, h], i) => { const hh = h * ph(t, 0.3 + i * 0.3, 2 + i * 0.3); rect(x - w / 2, 22, w, 50, null, C.ink, 0.4); rect(x - w / 2 + 0.3, 58 - hh, w - 0.6, hh + 13, 'rgba(90,160,255,.4)'); arc(x, 58 - hh + w / 2, w / 2, Math.PI, 0, C.blue, 0.4); });
    text('narrower tube: higher rise', 32, 16, C.ink, 3);
    circ(80, 44, 11, 'rgba(90,160,255,.2)', C.blue, 0.5);
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8; arrow(80 + 11 * Math.cos(a), 44 + 11 * Math.sin(a), 80 + 6 * Math.cos(a), 44 + 6 * Math.sin(a), C.orange, 0.4, 1.2); }
    text('surface pulled in', 80, 61, C.orange, 2.9);
    formula('h = 2γ cos θ / ρgr', 90);
  });
  def('rotfluid', /spin(ning)? (a )?bucket|rotating (fluid|bucket|liquid|water)|paraboloid|omega squaredr squared over 2g|ω ?² ?r ?² ?\/ ?2g|free surface/, (t) => {
    const d = 9 * ph(t, 0.3, 2.6), f = (x) => 50 + d - 2 * d * ((x - 50) / 24.7) ** 2;
    rect(25, 24, 50, 56, null, C.ink, 0.7);
    path((c) => { c.moveTo(25.3, 79.7); for (let x = 25.3; x <= 74.7; x += 1) c.lineTo(x, f(x)); c.lineTo(74.7, 79.7); c.closePath(); c.fillStyle = 'rgba(90,160,255,.3)'; c.fill(); }, C.blue, 0.4);
    line(50, 18, 50, 84, C.faint, 0.3, [1, 1]);
    const g = k.ctx; g.strokeStyle = C.orange; g.lineWidth = 0.5; g.beginPath(); g.ellipse(50, 18, 10, 2.4, 0, 0.3, Math.PI * 1.7); g.stroke();
    const a = t * 3; circ(50 + 10 * Math.cos(a), 18 + 2.4 * Math.sin(a), 0.9, C.orange); text('ω', 64, 17, C.orange, 3.4, 'left', 600);
    alpha(ph(t, 2.6, 3.2), () => text('middle drops, edge rises', 50, 8, C.ink, 3));
    formula('z = ω²r² / 2g', 92);
  });
  def('viscous', /viscosity|viscous|stokes.?s? (law|drag)|6πηrv|6 pi eta|laminar|turbulen|reynolds/, (t, s) => {
    if (/stokes|sphere|6π|6 pi/.test(s)) {
      rect(30, 8, 40, 76, 'rgba(255,211,107,.12)', C.ink, 0.5); const y = 14 + ((t * 9) % 64); circ(50, y, 3.4, C.metal);
      arrow(50, y + 4, 50, y + 12, C.blue, 0.6, 1.6); arrow(50, y - 4, 50, y - 11, C.orange, 0.6, 1.6); text('drag', 54, y - 9, C.orange, 3, 'left'); text('weight − upthrust', 54, y + 10, C.blue, 3, 'left');
      formula('F = 6πηrv', 92); return;
    }
    line(10, 20, 90, 20, C.ink, 1); line(10, 70, 90, 70, C.ink, 1); arrow(60, 15, 80, 15, C.orange, 0.7, 1.8); text('top plate pulled', 40, 15, C.orange, 3);
    for (let i = 0; i < 6; i++) { const y = 66 - i * 9, v = i / 5; arrow(14, y, 14 + v * 26, y, C.blue, 0.5, 1.3); for (let j = 0; j < 3; j++) circ(10 + ((j * 27 + t * v * 14) % 80), y, 0.9, 'rgba(127,180,255,.6)'); }
    text('each layer drags the next', 66, 46, C.soft, 3);
    formula('F = ηA v / d', 84);
  });

  /* ================= thermal ================= */
  def('cycle', /carnot|isotherms?|adiabats?|heat engine|refrigerator|heat pump|p.?v diagram|area (inside|enclosed)|entropy|second law of thermo|heat rejected|engine cycle|cycle of (an|the) engine|the cycle (takes|gives|does)/, (t) => {
    const X = (V) => 14 + (V - 0.6) * 14, Y = (p) => 80 - p * 15, g5 = 5 / 3;
    const seg = [[1, 2, (V) => 4 / V, C.orange], [2, 5.65, (V) => 2 * Math.pow(2, g5) / Math.pow(V, g5), C.soft], [5.65, 2.83, (V) => 2 / V, C.blue], [2.83, 1, (V) => 4 / Math.pow(V, g5), C.soft]];
    axes(12, 82, 82, 70, 'V', 'p');
    const pts = []; seg.forEach(([a, b, f]) => { for (let i = 0; i <= 20; i++) { const V = a + (b - a) * i / 20; pts.push([X(V), Y(f(V))]); } });
    alpha(0.25, () => poly(pts, 'rgba(134,227,182,.5)'));
    seg.forEach(([a, b, f, col]) => curve((x) => Y(f((x - 14) / 14 + 0.6)), X(Math.min(a, b)), X(Math.max(a, b)), col, 0.9));
    const q = cyc(t, 8) * pts.length, i = Math.floor(q) % pts.length; circ(pts[i][0], pts[i][1], 1.6, C.ink);
    text('hot: takes in Q_H', X(1.5) + 4, Y(4 / 1.5) - 3, C.orange, 3, 'left'); text('cold: gives out Q_C', X(4) - 2, Y(2 / 4) + 5, C.blue, 3);
    text('shaded area = work done', 52, 54, C.green, 3, 'left'); line(51, 55, 42, 61, C.green, 0.3);
    formula('η = 1 − T_C / T_H', 92);
  });
  def('wallhit', /bouncing back and forth|hits? the (right.hand )?wall|cube of side|2mv_?x|momentum 2m|delivers momentum|v_?x ?\/ ?2l|v x over 2l|mean free path/, (t, s) => {
    if (/mean free path/.test(s)) {
      const R = k.seeded(7); const pts = []; for (let i = 0; i < 26; i++) pts.push([8 + R() * 84, 8 + R() * 64]); pts.forEach(([x, y]) => circ(x, y, 1.6, 'rgba(127,180,255,.45)'));
      const R2 = k.seeded(3); let x = 12, y = 40; const n = Math.floor(t * 1.5) % 12 + 1; path((c) => { c.moveTo(x, y); for (let i = 0; i < n; i++) { x = cl(x + (R2() - 0.3) * 30, 8, 92); y = cl(y + (R2() - 0.5) * 30, 8, 72); c.lineTo(x, y); } }, C.orange, 0.6); circ(x, y, 1.5, C.orange);
      formula('λ ≈ 1 / (n σ)', 86); note('average distance between collisions', 96, C.soft, 3); return;
    }
    rect(18, 16, 64, 52, null, C.ink, 0.6);
    const x = bounce(t * 30, 20.5, 79.5), y = bounce(t * 13 + 10, 18.5, 65.5); circ(x, y, 1.8, C.orange);
    const near = cl(1 - (79.5 - x) / 6); alpha(near, () => { rect(81, 16, 2, 52, C.orange); arrow(84, y, 92, y, C.orange, 0.7, 1.6); text('2mvₓ', 93, y - 4, C.orange, 3, 'center', 600); });
    line(18, 72, 82, 72, C.soft, 0.3); text('L', 50, 75.5, C.soft, 3);
    note('each hit: Δp = 2mvₓ; back again every 2L / vₓ', 84, C.ink, 3.1);
    formula('p = ⅓ ρ ⟨c²⟩', 94);
  });
  def('maxwell', /maxwell|distribution of speeds|most probable|long tail|boltzmann factor|e to the power minus e over kt|e ?\^ ?\(?−e ?\/ ?kt|barometric/, (t, s) => {
    axes(10, 78, 84, 64, 'speed', 'number');
    const f = (v, a) => (v * v) / (a * a * a) * Math.exp(-(v * v) / (a * a));
    const aC = 16, aH = lerp(16, 30, loop(t, 3));
    curve((x) => 78 - 900 * f(x - 10, aC), 10, 94, C.blue, 0.8); curve((x) => 78 - 900 * f(x - 10, aH), 10, 94, C.orange, 0.9);
    const vp = 10 + aH; line(vp, 78, vp, 78 - 900 * f(aH, aH), C.orange, 0.3, [1, 1]); text('most probable', vp + 2, 78 - 900 * f(aH, aH) - 3.5, C.orange, 2.8, 'left');
    text('cold', 10 + aC - 2, 78 - 900 * f(aC, aC) - 3.5, C.blue, 2.8, 'right');
    note('rises from zero, peaks, then a long tail', 88, C.ink, 3.1); note('hotter: the peak moves right and flattens', 95, C.soft, 3);
  });

  /* ================= electricity and magnetism ================= */
  def('image', /image charge|method of images|earthed (plane|sphere|conduct)|mirror point|induced charges?/, (t) => {
    const q1 = [50, 30], q2 = [50, 86], gy = 58;
    rect(4, gy, 92, 3, C.metal); for (let x = 6; x < 96; x += 4) line(x, gy + 3, x - 3, gy + 7, C.faint, 0.4);
    const E = (x, y) => { const d1 = [x - q1[0], y - q1[1]], d2 = [x - q2[0], y - q2[1]], r1 = Math.hypot(...d1) ** 3, r2 = Math.hypot(...d2) ** 3; return [d1[0] / r1 - d2[0] / r2, d1[1] / r1 - d2[1] / r2]; };
    const p = ph(t, 0.2, 2.4);
    for (let i = 0; i < 12; i++) {
      const a = (i + 0.5) * TAU / 12; let x = q1[0] + 3 * Math.cos(a), y = q1[1] + 3 * Math.sin(a);
      path((c) => { c.moveTo(x, y); for (let s = 0; s < 260 * p; s++) { const [ex, ey] = E(x, y), m = Math.hypot(ex, ey) || 1; x += ex / m * 0.5; y += ey / m * 0.5; if (y >= gy || x < 2 || x > 98 || y < 2) break; c.lineTo(x, y); } }, 'rgba(255,184,107,.65)', 0.4);
    }
    circ(q1[0], q1[1], 2.6, C.red); text('+q', q1[0] + 5, q1[1], C.red, 3.4, 'left', 600);
    alpha(ph(t, 2.4, 3.2), () => { circ(q2[0], 72, 2.4, null, C.blue, 0.5); text('image −q', 56, 72, C.blue, 3.2, 'left', 600); line(50, 34, 50, 70, C.faint, 0.3, [1, 1]); });
    text('earthed plane', 8, gy - 3, C.soft, 2.8, 'left');
    note('field lines meet the metal at right angles', 92, C.soft, 3);
  });
  def('conductor', /conductor in equilibrium|hollow conductor|inside (a|the) (hollow )?conductor|inside the metal|faraday cage|electrostatic shielding|charges? (sit|sits|reside|lives?) on the (outer )?surface|field (is )?zero inside/, (t) => {
    const cx = 50, cy = 42, rx = 26, ry = 17, R = k.seeded(11), p = ph(t, 0.3, 2.4);
    const g = k.ctx; g.fillStyle = 'rgba(185,194,207,.14)'; g.strokeStyle = C.metal; g.lineWidth = 0.7; g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, TAU); g.fill(); g.stroke();
    for (let i = 0; i < 16; i++) {
      const a = i * TAU / 16, sx = cx + (R() - 0.5) * rx, sy = cy + (R() - 0.5) * ry, ex = cx + (rx - 2) * Math.cos(a), ey = cy + (ry - 2) * Math.sin(a);
      text('+', lerp(sx, ex, p), lerp(sy, ey, p), C.red, 3.6, 'center', 700);
      alpha(ph(t, 2.4, 3), () => { const nx = Math.cos(a) / rx, ny = Math.sin(a) / ry, m = Math.hypot(nx, ny); arrow(cx + rx * Math.cos(a), cy + ry * Math.sin(a), cx + rx * Math.cos(a) + nx / m * 8, cy + ry * Math.sin(a) + ny / m * 8, C.orange, 0.4, 1.3); });
    }
    alpha(ph(t, 2.4, 3), () => text('E = 0 inside', cx, cy, C.green, 3.6, 'center', 600));
    note('charge moves until it all sits on the surface', 80, C.ink, 3.1); note('outside, the field meets the surface at right angles', 88, C.soft, 3);
  });
  def('gauss', /gauss|closed surface|enclosed charge|q ?_?enc|catches the same lines|same flux|spherical symmetry|cylindrical|planar|three such symmetries|flux through/, (t, s) => {
    if (/plan(e|ar)|sheet/.test(s) && !/spher/.test(s)) {
      line(50, 8, 50, 76, C.red, 1); for (let y = 12; y < 76; y += 6) text('+', 46.5, y, C.red, 3, 'center', 700);
      for (let y = 14; y < 76; y += 10) { arrow(52, y, 72, y, C.orange, 0.5, 1.4); arrow(48, y, 28, y, C.orange, 0.5, 1.4); }
      rect(36, 34, 28, 12, null, C.green, 0.5, 1); text('pillbox', 50, 52, C.green, 2.8);
      formula('E = σ / 2ε₀', 88); return;
    }
    const cx = 40, cy = 42, m = loop(t, 3);
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; arrow(cx + 3 * Math.cos(a), cy + 3 * Math.sin(a), cx + 34 * Math.cos(a), cy + 34 * Math.sin(a), 'rgba(255,184,107,.7)', 0.4, 1.3); }
    path((c) => { for (let i = 0; i <= 80; i++) { const a = i * TAU / 80, r = 16 + m * (6 * Math.sin(3 * a + 0.5) + 3 * Math.cos(5 * a)); const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); i ? c.lineTo(x, y) : c.moveTo(x, y); } }, C.green, 0.6, [1.4, 1]);
    circ(cx, cy, 2.6, C.red); text('+Q', cx, cy - 5.5, C.red, 3, 'center', 600);
    text('12 lines out,', 82, 34, C.ink, 3); text('whatever the', 82, 40, C.ink, 3); text('surface\'s shape', 82, 46, C.ink, 3);
    formula('Φ = Q_enc / ε₀', 88);
  });
  def('resnet', /symmetry (of the network|swaps|says)|the symmetry (that )?swaps|antisymmetry|cube of (resistors|wires)|resistors? on (the|each) edges?|face diagonal|body diagonal|infinite (ladder|network|grid|chain)|ladder|inject a current|same potential|equal potential|balanced bridge/, (t, s) => {
    if (/ladder|infinite/.test(s)) {
      line(6, 30, 94, 30, C.ink, 0.5); line(6, 62, 94, 62, C.ink, 0.5);
      for (let i = 0; i < 5; i++) { const x = 14 + i * 17, a = i ? 1 - i * 0.18 : 1; alpha(a, () => { rect(x - 4, 28, 8, 4, '#1a1a1d', i ? C.soft : C.orange, 0.5); rect(x + 6.5, 42, 4, 8, '#1a1a1d', i ? C.soft : C.orange, 0.5); }); }
      text('…', 96, 46, C.soft, 4); circ(6, 30, 1, C.ink); circ(6, 62, 1, C.ink);
      alpha(ph(t, 1, 1.8), () => { rect(26, 22, 70, 46, null, C.green, 0.4, 2); text('still R∞', 62, 20, C.green, 3); });
      text('take one section off: the rest is the same ladder', 50, 74, C.ink, 3);
      formula('R∞ = r + (r ∥ R∞)', 88); return;
    }
    const F = [[28, 64], [62, 64], [62, 30], [28, 30]], B = F.map(([x, y]) => [x + 16, y - 14]), V = F.concat(B);
    const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
    E.forEach(([a, b]) => { line(V[a][0], V[a][1], V[b][0], V[b][1], C.soft, 0.5); const mx = (V[a][0] + V[b][0]) / 2, my = (V[a][1] + V[b][1]) / 2; circ(mx, my, 1, '#1a1a1d', C.soft, 0.4); });
    const A = 0, Bn = 6, g1 = [1, 3, 4], g2 = [2, 5, 7];
    E.forEach(([a, b]) => { const [p, q] = a === A || b === Bn ? [a, b] : g1.includes(a) && g2.includes(b) ? [a, b] : g1.includes(b) && g2.includes(a) ? [b, a] : [a, b]; const u = cyc(t, 2); circ(lerp(V[p][0], V[q][0], u), lerp(V[p][1], V[q][1], u), 0.7, C.yellow); });
    circ(...V[A], 2, C.red); circ(...V[Bn], 2, C.green); g1.forEach((i) => circ(...V[i], 1.6, C.orange)); g2.forEach((i) => circ(...V[i], 1.6, C.blue));
    text('in', V[A][0] - 4, V[A][1] + 3, C.red, 3); text('out', V[Bn][0] + 4, V[Bn][1] - 2, C.green, 3, 'left');
    text('same colour: same potential', 50, 76, C.ink, 3.1);
    formula('body diagonal: R = 5r / 6', 89);
  });
  def('lc', /\blc\b|inductors?\b|inductance|self.induc|½ ?li|a half li|\bl ?di ?\/ ?dt|l di over dt|\bl over r\b|lc circuit/, (t) => {
    const w = 1.6, q = Math.cos(t * w), i = Math.sin(t * w);
    line(16, 20, 84, 20, C.ink, 0.5); line(16, 60, 84, 60, C.ink, 0.5); line(16, 20, 16, 36, C.ink, 0.5); line(16, 44, 16, 60, C.ink, 0.5);
    line(10, 36, 22, 36, C.ink, 0.8); line(10, 44, 22, 44, C.ink, 0.8);
    const n = Math.round(Math.abs(q) * 4); for (let j = 0; j < n; j++) { text(q > 0 ? '+' : '−', 11 + j * 3.4, 33, C.red, 3, 'center', 700); text(q > 0 ? '−' : '+', 11 + j * 3.4, 47.5, C.blue, 3, 'center', 700); }
    line(84, 20, 84, 28, C.ink, 0.5); line(84, 52, 84, 60, C.ink, 0.5); for (let j = 0; j < 4; j++) arc(84, 31 + j * 6, 3, -Math.PI / 2, Math.PI / 2, C.ink, 0.6);
    for (let j = 0; j < 4; j++) { const u = (cyc(t, 3) * (i >= 0 ? 1 : -1) + j / 4 + 1) % 1; circ(lerp(20, 80, u), 60, 0.9, C.yellow); }
    text('C', 4, 40, C.soft, 3.4); text('L', 92, 40, C.soft, 3.4);
    rect(26, 68, 46 * q * q, 3.6, C.blue, null, 0, 1); text('electric', 24, 70, C.blue, 2.8, 'right');
    rect(26, 75, 46 * i * i, 3.6, C.orange, null, 0, 1); text('magnetic', 24, 77, C.orange, 2.8, 'right');
    formula('ω = 1 / √(LC)', 90);
  });
  def('helix', /helix|spirals?\b|cycloid|e ?× ?b|e cross b|drift(s|ing)? sideways|v ?_?drift|v drift|q ?\( ?e ?\+ ?v|crossed fields|auroral?|magnetic bottle|component along b|along the field is unaffected/, (t, s) => {
    if (/cycloid|drift|e ?× ?b|e over b|crossed/.test(s)) {
      dots(4, 14, 92, 62, 9); arrow(92, 70, 92, 54, C.orange, 0.7, 1.8); text('E', 95, 62, C.orange, 3.4, 'left', 600); text('B out of the page', 6, 10, C.blue, 2.8, 'left');
      const R = 7, ph2 = t * 2.4, X = (p) => 8 + R * (p - Math.sin(p)) * 0.9, Y = (p) => 72 - R * (1 - Math.cos(p)) * 1.4;
      path((c) => { for (let p = 0; p <= ph2; p += 0.08) { const x = X(p); if (x > 90) break; p ? c.lineTo(x, Y(p)) : c.moveTo(x, Y(p)); } }, C.green, 0.7);
      if (X(ph2) < 90) circ(X(ph2), Y(ph2), 1.4, C.red);
      formula('drift speed = E / B', 88); return;
    }
    arrow(6, 70, 94, 70, C.blue, 0.7, 2); text('B', 94, 74, C.blue, 3.4, 'right', 600);
    const L = 76 * cyc(t, 6), r = 14;
    for (let u = 0; u < L; u += 0.25) { const a = u * 0.42, z = Math.sin(a); circ(12 + u + 6 * z, 40 + r * Math.cos(a), 0.35, z > 0 ? C.green : 'rgba(134,227,182,.3)'); }
    const a = L * 0.42; circ(12 + L + 6 * Math.sin(a), 40 + r * Math.cos(a), 1.6, C.red);
    note('circles across B, slides along B: a helix', 82, C.ink, 3.1); formula('r = m v⊥ / qB', 92);
  });
  def('biot', /biot|savart|ampère|ampere.s law|μ ?₀ ?i|mu 0 i|field of a (long|straight) wire|circles? round (the|a) wire|piece of current|current loop|loop of current/, (t) => {
    line(50, 6, 50, 92, C.ink, 1); arrow(50, 60, 50, 40, C.yellow, 1, 2.4); text('I', 54, 46, C.yellow, 3.6, 'left', 600);
    const g = k.ctx; [9, 18, 28].forEach((rx, i) => { g.strokeStyle = `rgba(127,180,255,${0.7 - i * 0.18})`; g.lineWidth = 0.5; g.beginPath(); g.ellipse(50, 50, rx, rx * 0.3, 0, 0, TAU); g.stroke(); const a = -t * 2.4 / (i + 1); circ(50 + rx * Math.cos(a), 50 + rx * 0.3 * Math.sin(a), 1, C.blue); });
    text('weaker further out', 82, 30, C.soft, 3);
    formula('B = μ₀I / 2πr', 82); note('each bit of wire adds dB ∝ I dl sin θ / r²', 94, C.soft, 2.9);
  });
  def('railrod', /rails?\b|sliding rod|rod (slid|mov)|motional|disc spinning|spinning disc|faraday disc|homopolar|axial field|bωr|b omega r/, (t, s) => {
    if (/disc|homopolar|axial/.test(s)) {
      dots(14, 10, 72, 62, 9); circ(50, 40, 24, 'rgba(185,194,207,.14)', C.metal, 0.7);
      const a = t * 2; line(50, 40, 50 + 24 * Math.cos(a), 40 + 24 * Math.sin(a), C.orange, 0.8); circ(50, 40, 1.4, C.ink);
      text('centre to rim', 50, 72, C.orange, 3); formula('ε = ½ B ω r²', 86); return;
    }
    const x = 26 + 56 * cyc(t, 4);
    dots(12, 22, 84, 46, 9);
    rect(12, 22, x - 12, 46, 'rgba(134,227,182,.08)');
    line(8, 22, 96, 22, C.metal, 1); line(8, 68, 96, 68, C.metal, 1); line(10, 22, 10, 68, C.ink, 0.5); rect(8, 40, 4, 10, '#1a1a1d', C.ink, 0.5);
    line(x, 18, x, 72, C.orange, 1.6); arrow(x, 45, x + 10, 45, C.green, 0.7, 1.8); text('v', x + 12, 45, C.green, 3.2, 'left', 600);
    text('B out of the page', 12, 14, C.blue, 2.8, 'left'); text('L', x - 4, 30, C.orange, 3.2, 'center', 600);
    note('the loop\'s area, so its flux, grows every second', 80, C.ink, 3.1); formula('ε = B L v', 91);
  });

  /* ================= waves and optics ================= */
  def('wavestring', /piece of string|small piece|tension pulls|wave equation|∂²|√ ?\(?t ?\/ ?μ|t over mu|keeps its shape|flick sent/, (t) => {
    const xc = 4 + 92 * cyc(t, 4), y0 = 40, f = (x) => y0 - 14 * Math.exp(-(((x - xc) / 9) ** 2));
    curve(f, 2, 98, C.blue, 0.8, null, 120);
    const x1 = xc - 9, x2 = xc - 4; path((c) => { for (let x = x1; x <= x2; x += 0.5) x === x1 ? c.moveTo(x, f(x)) : c.lineTo(x, f(x)); }, C.orange, 1.6);
    const sl = (x) => (f(x + 0.2) - f(x - 0.2)) / 0.4, T = (x, s) => { const m = Math.hypot(1, sl(x)); arrow(x, f(x), x + s * 9 / m, f(x) + s * 9 * sl(x) / m, C.orange, 0.5, 1.4); };
    if (x1 > 4 && x2 < 96) { T(x1, -1); T(x2, 1); }
    note('the two tension pulls differ in direction: a net sideways force', 66, C.ink, 3); formula('v = √(T / μ)', 80);
    note('a pulse keeps its shape as it travels', 92, C.soft, 3);
  });
  def('beats', /beats?\b|beat frequency|f ?1 ?− ?f ?2|f 1 minus f 2|group velocity|phase velocity|dispersion|wave packet|envelope/, (t, s) => {
    const f1 = 1.0, f2 = 1.12, sh = t * 6;
    if (/group|phase velocity|dispersion|packet/.test(s)) {
      const xc = 10 + (t * 8) % 80, ph1 = t * 14;
      curve((x) => 40 - 14 * Math.exp(-(((x - xc) / 12) ** 2)) * Math.cos((x * 0.9) - ph1), 2, 98, C.blue, 0.7, null, 160);
      curve((x) => 40 - 14 * Math.exp(-(((x - xc) / 12) ** 2)), 2, 98, C.orange, 0.4, [1, 1]);
      text('ripples move at the phase velocity', 50, 64, C.blue, 3); text('the envelope (energy) at the group velocity', 50, 71, C.orange, 3);
      formula('v_g = dω / dk', 86); return;
    }
    curve((x) => 18 - 5 * Math.sin((x + sh) * f1), 4, 96, 'rgba(127,180,255,.8)', 0.5, null, 160);
    curve((x) => 34 - 5 * Math.sin((x + sh) * f2), 4, 96, 'rgba(255,184,107,.8)', 0.5, null, 160);
    curve((x) => 60 - 5 * (Math.sin((x + sh) * f1) + Math.sin((x + sh) * f2)), 4, 96, C.ink, 0.6, null, 200);
    curve((x) => 60 - 10 * Math.abs(Math.cos((x + sh) * (f2 - f1) / 2)), 4, 96, C.green, 0.4, [1, 1]);
    text('add them:', 4, 46, C.soft, 2.8, 'left');
    formula('beat frequency = f₁ − f₂', 86);
  });
  def('fermat', /fermat|optical path|least time|travel time is stationary|time is stationary|lifeguard|mirage/, (t) => {
    rect(4, 8, 92, 40, 'rgba(255,211,107,.08)'); rect(4, 48, 92, 40, 'rgba(90,160,255,.16)'); line(4, 48, 96, 48, C.soft, 0.4);
    const A = [16, 16], B = [80, 80], tt = (x) => Math.hypot(x - A[0], 48 - A[1]) / 2 + Math.hypot(B[0] - x, B[1] - 48);
    const cands = [30, 48, 66, 80], best = 61.4, on = Math.floor(t / 1.2);
    cands.forEach((x, i) => alpha(on >= i ? 0.6 : 0.15, () => { line(A[0], A[1], x, 48, C.soft, 0.35); line(x, 48, B[0], B[1], C.soft, 0.35); if (on >= i) text(tt(x).toFixed(0), x, 45, C.soft, 2.6); }));
    alpha(ph(t, 5, 5.8), () => { line(A[0], A[1], best, 48, C.green, 0.8); line(best, 48, B[0], B[1], C.green, 0.8); text(tt(best).toFixed(0) + ': quickest', best + 2, 52, C.green, 2.8, 'left'); });
    circ(...A, 1.8, C.orange); circ(...B, 1.8, C.red); text('start', 16, 12, C.orange, 2.8); text('end', 86, 84, C.red, 2.8, 'left');
    text('sand: fast', 90, 14, C.soft, 2.8, 'right'); text('water: slow', 90, 58, C.soft, 2.8, 'right');
    formula('light takes the path of stationary time', 94);
  });
  def('fibre', /fibres?\b|fibers?\b|numerical aperture|acceptance (angle|cone)|cladding|modal dispersion|steepest trapped ray|smear into/, (t) => {
    rect(4, 30, 92, 24, 'rgba(127,180,255,.14)'); rect(4, 24, 92, 6, 'rgba(255,255,255,.05)'); rect(4, 54, 92, 6, 'rgba(255,255,255,.05)');
    text('core', 8, 42, C.soft, 2.6, 'left'); text('cladding', 8, 21, C.soft, 2.6, 'left');
    const zig = (slope, col, sp) => { const pts = []; let x = 4, y = 42, dy = slope; while (x < 96) { const yt = dy > 0 ? 54 : 30, dx = Math.abs((yt - y) / dy); pts.push([x, y]); x += dx; y = yt; dy = -dy; } pts.push([Math.min(x, 96), y]);
      const L = (t * 22 * sp) % 130; let s = 0; path((c) => { c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const sg = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (s + sg > L) { const u = (L - s) / sg; c.lineTo(lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)); break; } s += sg; c.lineTo(pts[i][0], pts[i][1]); } }, col, 0.6); };
    line(4, 42, Math.min(96, 4 + (t * 22) % 130), 42, C.green, 0.6); zig(0.6, C.orange, 1);
    text('straight ray', 50, 66, C.green, 3); text('steep ray: further to go, arrives later', 50, 73, C.orange, 3);
    formula('NA = √(n₁² − n₂²)', 88);
  });
  def('apparent', /apparent depth|looks? (closer|shallow)|appears higher|real depth|d apparent|pool looks/, (t) => {
    rect(4, 40, 92, 50, 'rgba(90,160,255,.18)'); line(4, 40, 96, 40, C.blue, 0.5);
    const O = [38, 80], S = [56, 40], Eye = [86, 10];
    const p = ph(t, 0.3, 2);
    line(O[0], O[1], lerp(O[0], S[0], p), lerp(O[1], S[1], p), C.orange, 0.7);
    alpha(ph(t, 1.8, 2.4), () => { arrow(S[0], S[1], Eye[0], Eye[1], C.orange, 0.7, 1.8); });
    const dirx = Eye[0] - S[0], diry = Eye[1] - S[1], u = (O[0] - S[0]) / dirx, ay = S[1] + diry * u;
    alpha(ph(t, 2.6, 3.2), () => { line(S[0], S[1], O[0], ay, C.soft, 0.4, [1, 1]); circ(O[0], ay, 1.8, null, C.soft, 0.5); text('looks here', O[0] - 3, ay, C.soft, 3, 'right'); });
    circ(O[0], O[1], 2, C.yellow); text('really here', O[0] - 3, O[1], C.yellow, 3, 'right'); k.eye(Eye[0], Eye[1], -1, 3);
    line(S[0], 30, S[0], 52, C.faint, 0.3, [1, 1]);
    formula('apparent depth = real depth / n', 95);
  });
  def('thinfilm', /thin film|soap film|oil (film|on water)|newton.s rings|anti.?reflect|coating|2nt|phase change of|half.wavelength (shift|flip)/, (t) => {
    rect(4, 40, 92, 10, 'rgba(196,155,255,.22)'); line(4, 40, 96, 40, C.purple, 0.4); line(4, 50, 96, 50, C.purple, 0.4);
    const p = ph(t, 0.2, 1.4);
    line(12, 10, lerp(12, 36, p), lerp(10, 40, p), C.yellow, 0.7);
    alpha(ph(t, 1.2, 1.8), () => { arrow(36, 40, 58, 12, C.yellow, 0.6, 1.6); line(36, 40, 44, 50, C.yellow, 0.5); line(44, 50, 52, 40, C.yellow, 0.5); arrow(52, 40, 74, 12, C.orange, 0.6, 1.6); });
    alpha(ph(t, 1.8, 2.4), () => { text('top', 54, 22, C.yellow, 2.8, 'right'); text('bottom', 78, 22, C.orange, 2.8, 'left'); text('extra path ≈ 2nt', 50, 58, C.ink, 3.2); });
    const hue = (t * 40) % 360; rect(84, 60, 10, 10, `hsl(${hue},70%,60%)`, null, 0, 1.5); text('colour', 89, 74, C.soft, 2.6);
    note('the two reflections add or cancel', 74, C.ink, 3.1); note('reflection off the denser side flips half a wave', 81, C.soft, 2.9); formula('bright: 2nt = (m + ½)λ', 92);
  });
  def('slit', /single slit|central maximum|a ?sin ?θ ?= ?λ|a sin theta equals|rayleigh|resolv(e|ing) (two|power)|airy|just resolved|aperture of width/, (t, s) => {
    if (/rayleigh|resolv|airy/.test(s)) {
      axes(8, 76, 86, 60, 'angle', 'intensity'); const sep = lerp(26, 12, loop(t, 3));
      const sinc = (x) => (x === 0 ? 1 : (Math.sin(x) / x) ** 2);
      curve((x) => 76 - 52 * sinc((x - 50 + sep / 2) / 4.2), 8, 94, C.blue, 0.6, null, 200); curve((x) => 76 - 52 * sinc((x - 50 - sep / 2) / 4.2), 8, 94, C.orange, 0.6, null, 200);
      text(sep < 14 ? 'too close: one blur' : 'two peaks: resolved', 50, 12, C.ink, 3.2);
      formula('θ ≈ 1.22 λ / D', 88); return;
    }
    line(4, 20, 46, 20, C.ink, 1.2); line(54, 20, 96, 20, C.ink, 1.2);
    for (let i = 0; i < 3; i++) { const y = 6 + ((t * 6 + i * 4.5) % 13); line(20, y, 80, y, 'rgba(127,180,255,.5)', 0.4); }
    for (let i = 0; i < 4; i++) { const r = ((t * 6 + i * 8) % 32); alpha(1 - r / 32, () => arc(50, 20, r, 0.2, Math.PI - 0.2, 'rgba(127,180,255,.6)', 0.4)); }
    const sinc = (x) => (x === 0 ? 1 : (Math.sin(x) / x) ** 2); line(4, 82, 96, 82, C.soft, 0.4);
    curve((x) => 82 - 26 * sinc((x - 50) / 5), 4, 96, C.yellow, 0.8, null, 200);
    text('central maximum: twice as wide', 50, 54, C.ink, 3);
    formula('first minimum: a sin θ = λ', 93);
  });

  /* ================= relativity ================= */
  def('lightclock', /light clock|time dilation|moving clocks?|run slow|lorentz factor|proper time|muons?|twin/, (t) => {
    const P = 2.2, q = cyc(t, P), yb = 56, yt = 16, y = q < 0.5 ? lerp(yb, yt, q * 2) : lerp(yt, yb, (q - 0.5) * 2);
    line(10, yt, 30, yt, C.metal, 1); line(10, yb, 30, yb, C.metal, 1); circ(20, y, 1.4, C.yellow); text('at rest', 20, 64, C.soft, 3);
    const v = 9, qq = cyc(t, P * 1.5), mx = 46 + ((v * t) % 40);
    line(mx - 8, yt, mx + 8, yt, C.metal, 1); line(mx - 8, yb, mx + 8, yb, C.metal, 1);
    const half = P * 1.5 / 2, start = mx - qq * P * 1.5 * v, mid = start + half * v;
    path((c) => { c.moveTo(start, yb); const ux = qq < 0.5 ? lerp(start, mid, qq * 2) : mid; c.lineTo(ux, qq < 0.5 ? lerp(yb, yt, qq * 2) : yt); if (qq >= 0.5) c.lineTo(mx, lerp(yt, yb, (qq - 0.5) * 2)); }, 'rgba(255,211,107,.5)', 0.4);
    circ(mx, qq < 0.5 ? lerp(yb, yt, qq * 2) : lerp(yt, yb, (qq - 0.5) * 2), 1.4, C.yellow); arrow(mx - 6, 66, mx + 6, 66, C.green, 0.6, 1.6); text('moving', mx, 70.5, C.soft, 3);
    note('same speed c, longer path: fewer ticks', 80, C.ink, 3.1); formula('Δt = γ Δt₀', 91);
  });
  def('contract', /length contraction|contracted|squashed|proper length|mark both ends|moving rod/, (t) => {
    const b = 0.95 * loop(t, 3), g = 1 / Math.sqrt(1 - b * b), L0 = 60, L = L0 / g;
    rect(20, 22, L0, 6, C.blue, null, 0, 1); for (let i = 0; i <= 6; i++) line(20 + i * 10, 22, 20 + i * 10, 28, '#000', 0.3); text('at rest: L₀', 50, 16, C.blue, 3);
    rect(50 - L / 2, 46, L, 6, C.orange, null, 0, 1); for (let i = 0; i <= 6; i++) line(50 - L / 2 + i * L / 6, 46, 50 - L / 2 + i * L / 6, 52, '#000', 0.3);
    arrow(50 + L / 2 + 2, 49, 50 + L / 2 + 10, 49, C.green, 0.6, 1.6); text('v = ' + b.toFixed(2) + ' c', 50, 60, C.ink, 3.4, 'center', 600); text('γ = ' + g.toFixed(2), 50, 66, C.soft, 3);
    formula('L = L₀ / γ', 82); note('only along the motion', 93, C.soft, 3);
  });
  def('spacetime', /lorentz transformation|spacetime|space.time|minkowski|world.?lines?|light cones?|simultane|coordinates of one event|ct ?′|\binterval\b|x ?′ ?= ?γ/, (t) => {
    const ox = 18, oy = 78, L = 64, b = 0.55 * loop(t, 3), a = Math.atan(b);
    arrow(ox, oy, ox + L + 6, oy, C.soft, 0.5, 1.8); arrow(ox, oy, ox, oy - L - 6, C.soft, 0.5, 1.8); text('x', ox + L + 6, oy + 4, C.soft, 3.2); text('ct', ox - 4, oy - L - 4, C.soft, 3.2);
    line(ox, oy, ox + L, oy - L, C.yellow, 0.5, [1.2, 1]); text('light', ox + L - 4, oy - L + 2, C.yellow, 2.8, 'right');
    arrow(ox, oy, ox + L * Math.cos(a), oy - L * Math.sin(a), C.orange, 0.7, 1.8); arrow(ox, oy, ox + L * Math.sin(a), oy - L * Math.cos(a), C.orange, 0.7, 1.8);
    text('x′', ox + L * Math.cos(a) + 3, oy - L * Math.sin(a), C.orange, 3.2, 'left'); text('ct′', ox + L * Math.sin(a) + 2, oy - L * Math.cos(a) - 3, C.orange, 3.2, 'left');
    text('v = ' + b.toFixed(2) + ' c', 76, 30, C.ink, 3.2);
    formula('x′ = γ(x − vt)', 92);
  });
  def('relmom', /e ?² ?= ?\(?pc|e squared equals|rest energy|four.?momentum|relativistic (momentum|energy|mass|kinetic)|γmc|gamma mc|γmv|gamma mv|threshold energy|invariant mass|pc ?= ?√/, (t) => {
    const mc = 26, pc = 52 * loop(t, 3), E = Math.hypot(mc, pc), ox = 20, oy = 70;
    line(ox, oy, ox + pc, oy, C.blue, 1); line(ox + pc, oy, ox + pc, oy - mc, C.green, 1); line(ox, oy, ox + pc, oy - mc, C.orange, 1.1);
    text('pc', ox + pc / 2, oy + 5, C.blue, 3.4, 'center', 600); text('mc²', ox + pc + 3, oy - mc / 2, C.green, 3.4, 'left', 600); text('E', ox + pc / 2 - 3, oy - mc / 2 - 4, C.orange, 3.6, 'center', 600);
    text(pc < 3 ? 'at rest: E = mc²' : 'faster: E grows, mc² stays', 50, 18, C.ink, 3.2);
    formula('E² = (pc)² + (mc²)²', 86);
  });

  /* ================= quantum ================= */
  def('compton', /compton|scattered (photon|x.ray)|recoil(ing|s)? electron|1 ?− ?cos ?θ|1 minus cos theta|radiation pressure|momentum at a rate|p ?\/ ?c\b|p over c/, (t, s) => {
    if (/radiation pressure|momentum at a rate|p ?\/ ?c|p over c/.test(s)) {
      const x = 70 + 3 * ph(t, 1, 4);
      for (let i = 0; i < 5; i++) { const xx = ((t * 30 + i * 13) % 60) + 6; if (xx < x - 2) k.path((c) => { for (let u = 0; u <= 8; u += 0.5) { const px = xx + u, py = 26 + i * 8 - 1.5 * Math.sin(u * 1.6); u ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.yellow, 0.5); }
      rect(x, 20, 4, 44, C.metal); arrow(x + 6, 42, x + 16, 42, C.orange, 0.8, 1.8); text('pushed', x + 11, 36, C.orange, 3);
      formula('F = P / c   (2P / c if reflected)', 86); return;
    }
    const p = cyc(t, 5), ex = 52, ey = 46;
    if (p < 0.4) { const x = lerp(4, ex - 4, p / 0.4); path((c) => { for (let u = 0; u <= 14; u += 0.4) { const px = x - 14 + u, py = ey - 2 * Math.sin(u * 1.4); u ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.yellow, 0.6); circ(ex, ey, 1.8, C.blue); }
    else {
      const q = (p - 0.4) / 0.6, th = 0.7, d = q * 40;
      at(ex + d * Math.cos(th), ey - d * Math.sin(th), -th, () => path((c) => { for (let u = -14; u <= 0; u += 0.4) { const py = -2 * Math.sin(u * 0.95); u === -14 ? c.moveTo(u, py) : c.lineTo(u, py); } }, C.orange, 0.6));
      const ed = q * 26; circ(ex + ed * Math.cos(0.8), ey + ed * Math.sin(0.8), 1.8, C.blue); arrow(ex, ey, ex + 16 * Math.cos(0.8), ey + 16 * Math.sin(0.8), 'rgba(127,180,255,.5)', 0.4, 1.4);
      arc(ex, ey, 10, -th, 0, C.soft, 0.4); line(ex, ey, ex + 14, ey, C.faint, 0.3, [1, 1]); text('θ', ex + 13, ey - 4, C.soft, 3);
      text('longer λ: less energy', 80, 14, C.orange, 3); text('electron recoils', 70, 76, C.blue, 3);
    }
    formula('λ′ − λ = (h / mₑc)(1 − cos θ)', 90);
  });
  def('pbox', /particle in a box|infinite (square )?well|box of (width|length)|n ?² ?h ?²|n squared h squared|8ml|zero.point|quanti[sz]ed energ/, (t) => {
    line(20, 8, 20, 84, C.ink, 1); line(80, 8, 80, 84, C.ink, 1); line(20, 84, 80, 84, C.ink, 0.6);
    [[1, 76], [2, 58], [3, 28]].forEach(([n, y]) => { line(20, y, 80, y, C.faint, 0.3, [1, 1]); const A = 6 * Math.cos(t * n * n * 0.8); curve((x) => y - A * Math.sin(n * Math.PI * (x - 20) / 60), 20, 80, n === 1 ? C.blue : n === 2 ? C.green : C.orange, 0.8); text('n = ' + n, 84, y, C.soft, 3, 'left'); });
    text('E ∝ n²', 50, 12, C.ink, 3.4, 'center', 600);
    formula('Eₙ = n²h² / 8mL²', 93);
  });
  def('uncertp', /uncertainty principle|heisenberg|δx ?δp|delta x delta p|ħ ?\/ ?2|h.?bar over 2|δe ?δt/, (t) => {
    const w = lerp(4, 16, loop(t, 3));
    axes(6, 56, 40, 40, 'x', ''); axes(56, 56, 40, 40, 'p', '');
    curve((x) => 56 - 30 * Math.exp(-(((x - 26) / w) ** 2)) * (0.6 + 0.4 * Math.cos((x - 26) * 1.4 - t * 6)), 6, 46, C.blue, 0.7, null, 120);
    curve((x) => 56 - 30 * (4 / w) * 0.9 * Math.exp(-(((x - 76) * w / 22) ** 2)), 56, 96, C.orange, 0.8, null, 120);
    text('where it is', 26, 62, C.blue, 3); text('its momentum', 76, 62, C.orange, 3);
    note('pin down x and p spreads out, and back', 74, C.ink, 3.1); formula('Δx Δp ≥ ħ / 2', 88);
  });
  def('tunnel', /tunnel(l)?ing|potential barrier|barrier (higher|of height|width)|through (a|the) barrier|decays? exponentially inside|evanescent/, (t) => {
    rect(46, 22, 12, 48, 'rgba(255,143,138,.18)', C.red, 0.4); text('barrier', 52, 18, C.red, 3);
    const ph0 = t * 4, y0 = 50, k0 = 0.5;
    curve((x) => y0 - 10 * Math.sin(k0 * x - ph0), 4, 46, C.blue, 0.8, null, 100);
    const a46 = 10 * Math.sin(k0 * 46 - ph0);
    curve((x) => y0 - a46 * Math.exp(-(x - 46) * 0.16), 46, 58, C.blue, 0.8);
    curve((x) => y0 - 10 * Math.exp(-12 * 0.16) * Math.sin(k0 * x - ph0 - 0.0), 58, 96, C.blue, 0.8, null, 100);
    text('dies away inside', 52, 76, C.soft, 2.9); text('a little gets through', 78, 40, C.green, 2.9);
    formula('T ≈ e^(−2κd)', 90);
  });
})();
