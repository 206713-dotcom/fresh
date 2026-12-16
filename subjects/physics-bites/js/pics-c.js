/* Physics Bites: pictures for the videos (see js/pics.js), part three: A Level (asked for by Linze, December 2026).
   Their words are narrower than IGCSE's, so they are tried first ('early'). Each draws in a 100 × 100 box. */
(function () {
  const P = window.PB.pics, k = P.K, C = k.C;
  const { line, circ, rect, poly, arrow, text, alpha, at, ph, lin, cyc, lerp, cl, arc, path } = k;
  const def = (id, re, draw) => P.def(id, re, draw, 'early');
  const g = () => k.ctx;
  const TAU = Math.PI * 2;
  const wave = (x0, x1, y, A, lam, phase, col, w) => path((c) => { for (let x = x0; x <= x1 + 0.01; x += 0.8) { const yy = y - A * Math.sin((x - x0) / lam * TAU - phase); x === x0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } }, col || C.blue, w || 0.8);
  const curve = (f, x0, x1, col, w, dash) => path((c) => { for (let i = 0; i <= 80; i++) { const x = x0 + (x1 - x0) * i / 80, y = f(x); i ? c.lineTo(x, y) : c.moveTo(x, y); } }, col, w, dash);
  const axes = (x0, y0, w, h, xl, yl) => { arrow(x0, y0, x0 + w, y0, C.soft, 0.4, 1.6); arrow(x0, y0, x0, y0 - h, C.soft, 0.4, 1.6); if (xl) text(xl, x0 + w, y0 + 4, C.soft, 2.8, 'right'); if (yl) text(yl, x0 + 1.5, y0 - h - 1, C.soft, 2.8, 'left'); };
  const note = (s, y, col, size) => text(s, 50, y, col || C.ink, size || 3.3);
  const formula = (s, y, a) => alpha(a == null ? 1 : a, () => { rect(18, y - 5.5, 64, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text(s, 50, y, C.green, 3.8, 'center', 600); });
  const fieldDots = (x, y, w, h, gap) => { for (let i = x + gap / 2; i < x + w; i += gap) for (let j = y + gap / 2; j < y + h; j += gap) { circ(i, j, 0.9, null, 'rgba(127,180,255,.55)', 0.3); circ(i, j, 0.25, 'rgba(127,180,255,.7)'); } };

  /* ================= measurement ================= */
  def('homog', /homogene|base units|si base|check(ing)? (an|the) equation .{0,20}units|units on (both|each) side|every term (has|comes out)/, (t) => {
    text('v²  =  u²  +  2as', 50, 18, C.ink, 6, 'center', 600);
    [[25, 'm² s⁻²'], [51, 'm² s⁻²'], [77, '(m s⁻²)(m)']].forEach(([x, u], i) => alpha(ph(t, 0.5 + i * 0.8, 1.1 + i * 0.8), () => { arrow(x, 25, x, 36, C.soft, 0.4, 1.4); text(u, x, 42, C.blue, 3.6, 'center', 600); }));
    alpha(ph(t, 3, 3.6), () => text('= m² s⁻²', 77, 49, C.blue, 3.6, 'center', 600));
    alpha(ph(t, 3.8, 4.6), () => { text('every term: m² s⁻²  ✓', 50, 64, C.green, 4.2, 'center', 600); note('a wrong equation shows a mismatch at once', 74, C.soft, 3); note('(but units cannot catch a missing ½ or 2π)', 81, C.soft, 3); });
  });
  def('prefix', /prefix|\bpico|\bnano|\bmicro\b|\bgiga|\btera\b|10⁻¹²|square millimetre|mm²|cm³ is 10|cubic centimetre/, (t, s) => {
    const rows = [['T', 'tera', '10¹²'], ['G', 'giga', '10⁹'], ['M', 'mega', '10⁶'], ['k', 'kilo', '10³'], ['', '', '10⁰'], ['m', 'milli', '10⁻³'], ['μ', 'micro', '10⁻⁶'], ['n', 'nano', '10⁻⁹'], ['p', 'pico', '10⁻¹²']];
    const hi = Math.floor(t * 1.2) % rows.length;
    rows.forEach(([sym, n, v], i) => { const y = 10 + i * 8.4, on = i === hi; rect(6, y - 3.4, 40, 6.8, on ? 'rgba(127,180,255,.2)' : 'rgba(255,255,255,.03)', on ? C.blue : C.faint, 0.4, 1.5); text(sym, 11, y, on ? C.blue : C.ink, 3.6, 'center', 700); text(n, 16, y, C.soft, 3, 'left'); text(v, 44, y, on ? C.blue : C.ink, 3.4, 'right', 600); });
    if (/mm²|square|squared|cubic|cm³/.test(s)) { alpha(ph(t, 1, 2), () => { text('1 mm = 10⁻³ m', 74, 30, C.ink, 3.6); text('1 mm² = (10⁻³ m)²', 74, 42, C.ink, 3.6); text('= 10⁻⁶ m²', 74, 50, C.green, 4, 'center', 600); text('square the prefix too', 74, 64, C.orange, 3.2); }); }
    else alpha(ph(t, 1, 2), () => { text('each step: × 1000', 74, 40, C.ink, 3.6); text('write 0.000 002 m', 74, 52, C.soft, 3.2); text('as 2 μm', 74, 59, C.green, 4, 'center', 600); });
  });
  def('uncert', /uncertaint|± ?\d|percentage error|fractional uncertainty|error bars?|absolute uncertainty/, (t, s) => {
    if (/multipl|divid|power|fractional|percentage/.test(s)) {
      note('multiply or divide: add the percentages', 10, C.ink, 3.4);
      [['length', 1, C.blue], ['width', 2, C.orange], ['area', 3, C.green]].forEach(([n, pc, col], i) => alpha(ph(t, 0.4 + i * 0.9, 1 + i * 0.9), () => { const y = 26 + i * 18; text(n, 22, y, C.ink, 3.4, 'right'); rect(26, y - 3, pc * 18 * ph(t, 0.4 + i * 0.9, 1.4 + i * 0.9), 6, col, null, 0, 1); text(pc + '%', 30 + pc * 18, y, col, 3.6, 'left', 600); if (i === 1) line(24, y + 8, 84, y + 8, C.soft, 0.4); }));
      alpha(ph(t, 3.4, 4), () => note('a power n: multiply the percentage by n', 88, C.soft, 3)); return;
    }
    axes(10, 70, 84, 50, 'reading', '');
    const v = 50, e = 8 * ph(t, 0.6, 1.6);
    line(10 + v, 70, 10 + v, 40, C.faint, 0.3, [1, 1]); circ(10 + v, 46, 1.6, C.blue);
    line(10 + v - e, 46, 10 + v + e, 46, C.blue, 0.6); line(10 + v - e, 43, 10 + v - e, 49, C.blue, 0.6); line(10 + v + e, 43, 10 + v + e, 49, C.blue, 0.6);
    alpha(ph(t, 1.6, 2.4), () => { text('2.00 ± 0.02 m', 60, 34, C.ink, 4, 'center', 600); text('absolute: 0.02 m', 60, 80, C.soft, 3.2); text('percentage: 0.02 ÷ 2.00 = 1%', 60, 87, C.green, 3.4); });
  });

  /* ================= motion ================= */
  def('tangent', /tangent (to|at|on) the (curve|graph|line)|draw the tangent|instantaneous (velocity|speed|rate|gradient)|large triangle/, (t) => {
    axes(10, 82, 84, 70, 'time', 'displacement');
    const f = (x) => 82 - 0.011 * (x - 10) * (x - 10) - 2;
    curve(f, 10, 86, C.blue, 0.9);
    const px = 30 + 40 * (0.5 - 0.5 * Math.cos(t * 0.8)), py = f(px), m = -0.022 * (px - 10);
    line(px - 22, py - 22 * m, px + 22, py + 22 * m, C.orange, 0.6); circ(px, py, 1.4, C.orange);
    line(px - 14, py - 14 * m, px + 14, py - 14 * m, C.green, 0.4, [1, 1]); line(px + 14, py - 14 * m, px + 14, py + 14 * m, C.green, 0.4, [1, 1]);
    note('gradient of the tangent = velocity at that instant', 92, C.ink, 3.2);
  });
  def('projectile', /projectile|horizontal (component|velocity|part|motion|distance)|vertical (component|velocity|part|motion)|launch(ed)? (at|velocity|speed)|time of flight|maximum height|horizontal range|range of the (ball|projectile|stone)|parabol|above the horizontal|thrown horizontally|rolls? off/, (t) => {
    const R = 76, H = 40, p = cyc(t, 4.6) * 1.08, q = Math.min(p, 1);
    const pos = (u) => [10 + R * u, 80 - H * 4 * u * (1 - u)];
    line(4, 80, 96, 80, C.dim, 0.5);
    for (let i = 1; i <= 9; i++) { const u = i / 10; if (u <= q) { const [x, y] = pos(u); circ(x, y, 1, 'rgba(255,184,107,.4)'); line(x, y, x, 80, C.faint, 0.25, [0.8, 1]); } }
    const [x, y] = pos(q); circ(x, y, 2.4, C.orange);
    if (p < 1) { const vy = (1 - 2 * q) * 1.6; arrow(x, y, x + 10, y, C.green, 0.8, 2); arrow(x, y, x, y - vy * 10, C.blue, 0.8, 2); }
    text('across: the same speed all the way', 70, 8, C.green, 3.1); text('up and down: changed by g', 70, 14, C.blue, 3.1);
    alpha(q > 0.45 && q < 0.6 ? 1 : 0, () => text('at the top: vertical velocity 0', pos(0.5)[0], pos(0.5)[1] - 6, C.blue, 3));
    note('the path is a parabola', 92, C.soft, 3.2);
  });

  /* ================= forces and materials ================= */
  def('equilib', /triangle of forces|closed triangle|three forces|resolv(e|ed|ing)|components? of (a|the) (force|weight|tension)|tension in (the|each) (string|rope|cable|line)|washing line|\bcouple\b(?! of)|torque/, (t, s) => {
    if (/couple|torque/.test(s)) {
      const a = t * 0.8; circ(50, 46, 24, null, C.ink, 1.2); circ(50, 46, 3, C.soft); at(50, 46, a, () => { line(-24, 0, 24, 0, C.ink, 0.8); });
      const x1 = 50 + Math.cos(a) * 24, y1 = 46 + Math.sin(a) * 24, x2 = 50 - Math.cos(a) * 24, y2 = 46 - Math.sin(a) * 24;
      arrow(x1, y1, x1 - Math.sin(a) * 14, y1 + Math.cos(a) * 14, C.orange, 1, 2.4); arrow(x2, y2, x2 + Math.sin(a) * 14, y2 - Math.cos(a) * 14, C.orange, 1, 2.4);
      note('a couple: equal, opposite forces not in line', 82, C.ink, 3.2); note('it turns the wheel without moving it along', 89, C.soft, 3); return;
    }
    const p = ph(t, 1.4, 3), O = [50, 44];
    line(14, 12, 86, 12, C.soft, 1); line(26, 12, O[0], O[1], C.ink, 0.5); line(74, 12, O[0], O[1], C.ink, 0.5); rect(44, 46, 12, 10, C.metal, null, 0, 1); line(50, 44, 50, 46, C.ink, 0.5);
    const T1 = [-12, -16], T2 = [12, -16], W = [0, 32];
    arrow(O[0], O[1], O[0] + W[0] * 0.7, O[1] + W[1] * 0.7, C.green, 0.9, 2);
    const a1 = [lerp(O[0], O[0] + W[0] * 0.7, p), lerp(O[1], O[1] + W[1] * 0.7, p)];
    arrow(a1[0], a1[1], a1[0] + T2[0] * 0.7, a1[1] + T2[1] * 0.7, C.blue, 0.9, 2);
    const a2 = [lerp(O[0], O[0] + W[0] * 0.7 + T2[0] * 0.7, p), lerp(O[1], O[1] + W[1] * 0.7 + T2[1] * 0.7, p)];
    arrow(a2[0], a2[1], a2[0] + T1[0] * 0.7, a2[1] + T1[1] * 0.7, C.orange, 0.9, 2);
    text('weight', 54, 66, C.green, 3, 'left');
    alpha(ph(t, 3.2, 4), () => { note('in equilibrium the forces join nose to tail', 86, C.ink, 3.2); note('into a closed triangle: no resultant', 92, C.soft, 3); });
  });
  def('upthrust', /upthrust|archimedes|(weight|mass) of (the )?(fluid|liquid|water) displaced|displaced (fluid|liquid|water)|load lines?|plimsoll|δp ?= ?ρ ?g ?δh|delta p equals rho g delta h/, (t) => {
    rect(14, 22, 72, 66, 'rgba(90,160,255,.22)', C.blue, 0.4, 1);
    const y = 40 + Math.sin(t) * 1.5; rect(38, y, 24, 22, C.wood, null, 0, 1);
    for (let i = 0; i < 4; i++) { arrow(41 + i * 6, y - 6, 41 + i * 6, y - 0.5, C.orange, 0.5, 1.4); arrow(41 + i * 6, y + 30, 41 + i * 6, y + 22.5, C.orange, 0.8, 1.8); }
    text('less pressure on top', 72, y - 3, C.orange, 2.8, 'left'); text('more pressure below', 72, y + 26, C.orange, 2.8, 'left');
    arrow(50, y + 11, 50, y + 11 - 14 * ph(t, 1, 2), C.green, 1.2, 2.6);
    alpha(ph(t, 2, 3), () => { note('upthrust = weight of the fluid pushed aside', 8, C.green, 3.4); note('Δp = ρ g Δh between top and bottom', 15, C.soft, 3); });
  });
  def('stress', /young.?s? modulus|\bstress\b|\bstrain\b|tensile|plastic deformation|elastic deformation|brittle|ductile|searle|micrometer|breaking (stress|point)|necking/, (t, s) => {
    const p = cyc(t, 8), load = ph(p, 0, 0.8);
    line(4, 8, 30, 8, C.soft, 1); line(16, 8, 16, 60 + load * 6, C.ink, 0.4); rect(11, 60 + load * 6, 10, 8 + load * 6, C.metal, null, 0, 1); text('load', 16, 84, C.soft, 2.8);
    const x0 = 40, y0 = 82, gw = 54, gh = 66; axes(x0, y0, gw, gh, 'strain', 'stress');
    const brittle = /brittle|glass/.test(s);
    const f = brittle ? (u) => Math.min(u, 0.55) * 1.5 : (u) => (u < 0.25 ? u * 3.2 : 0.8 + 0.18 * Math.sin(Math.min(1, (u - 0.25) / 0.6) * Math.PI * 0.62));
    const end = brittle ? 0.37 : 0.85, q = load * end;
    path((c) => { for (let i = 0; i <= 60; i++) { const u = q * i / 60; const px = x0 + u * gw, py = y0 - f(u) * gh * 0.9; i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.orange, 0.9);
    if (!brittle) { alpha(load > 0.3 ? 1 : 0, () => text('elastic: gradient = E', x0 + 6, y0 - 50, C.green, 2.8, 'left')); alpha(load > 0.6 ? 1 : 0, () => text('plastic', x0 + 34, y0 - 60, C.purple, 2.8)); alpha(load > 0.8 ? 1 : 0, () => text('UTS', x0 + 30, y0 - 70, C.yellow, 2.8)); }
    if (load > 0.98) text('✕ breaks', x0 + end * gw + 1, y0 - f(end) * gh * 0.9, C.red, 3, 'left', 600);
    note('stress = F/A   strain = x/L   E = stress ÷ strain', 94, C.ink, 3);
  });

  /* ================= waves ================= */
  def('polar', /polari[sz]|analyser|malus|cos² ?θ|cos squared theta|crossed (filters|polaroids)/, (t) => {
    const R = k.seeded(3);
    for (let i = 0; i < 5; i++) { const x = 10 + i * 5, a = R() * Math.PI; at(x, 40, a + t * 0.6 * (i % 2 ? 1 : -1), () => arrow(0, -6, 0, 6, C.yellow, 0.5, 1.4)); }
    text('unpolarised', 20, 26, C.soft, 3);
    rect(36, 24, 5, 32, 'rgba(255,255,255,.06)', C.ink, 0.5); for (let y = 27; y < 55; y += 3) line(38.5, y, 38.5, y + 1.6, C.ink, 0.5);
    wave(42, 62, 40, 6, 10, t * 5, C.yellow, 0.7); text('polarised', 52, 26, C.soft, 3);
    const th = (Math.PI / 2) * (0.5 - 0.5 * Math.cos(t * 0.7)), c2 = Math.cos(th) ** 2;
    at(66, 40, th, () => { rect(-2.5, -16, 5, 32, 'rgba(255,255,255,.06)', C.ink, 0.5); for (let y = -13; y < 15; y += 3) line(0, y, 0, y + 1.6, C.ink, 0.5); });
    wave(70, 94, 40, 6 * Math.cos(th), 10, t * 5, C.yellow, 0.7);
    text('analyser at ' + Math.round(th * 57.3) + '°', 66, 62, C.ink, 3.2, 'center', 600);
    rect(70, 70, 24, 4, 'rgba(255,255,255,.05)', C.faint, 0.3); rect(70, 70, 24 * c2, 4, C.yellow); text(Math.round(c2 * 100) + '% through', 82, 79, C.yellow, 3);
    formula('I = I₀ cos² θ', 90);
  });
  def('stationary', /stationary wave|standing wave|\bnodes?\b|antinodes?|harmonics?|fundamental (frequency|mode)|resonance tube|closed (at one end|pipe)|open (at both ends|pipe)|\bfrets?\b|octave|f ?= ?nv ?\/ ?2l|v ?= ?√ ?\(?t ?\/ ?μ/, (t, s) => {
    if (/pipe|tube|closed|bottle|air column/.test(s)) {
      rect(14, 30, 72, 24, 'rgba(255,255,255,.03)', C.ink, 0.6); line(14, 30, 14, 54, C.ink, 1.6); text('closed', 14, 60, C.soft, 2.8); text('open', 86, 60, C.soft, 2.8);
      const A = 10 * Math.cos(t * 4);
      curve((x) => 42 - A * Math.sin((x - 14) / 72 * Math.PI / 2), 14, 86, C.blue, 0.7); curve((x) => 42 + A * Math.sin((x - 14) / 72 * Math.PI / 2), 14, 86, C.blue, 0.7);
      text('N', 18, 42, C.orange, 3.4, 'center', 700); text('A', 82, 42, C.green, 3.4, 'center', 700);
      note('closed end: a node (the air cannot move)', 74, C.ink, 3.1); note('open end: an antinode. L = λ/4, 3λ/4 …', 81, C.soft, 3); return;
    }
    const n = 1 + Math.floor(t / 3.2) % 3, L = 80, x0 = 10, y = 42, A = 12 * Math.cos(t * 5);
    line(x0, y - 16, x0, y + 16, C.soft, 1); line(x0 + L, y - 16, x0 + L, y + 16, C.soft, 1);
    curve((x) => y - A * Math.sin(n * Math.PI * (x - x0) / L), x0, x0 + L, C.blue, 0.9);
    alpha(0.25, () => { curve((x) => y - 12 * Math.sin(n * Math.PI * (x - x0) / L), x0, x0 + L, C.blue, 0.4, [1, 1]); curve((x) => y + 12 * Math.sin(n * Math.PI * (x - x0) / L), x0, x0 + L, C.blue, 0.4, [1, 1]); });
    for (let i = 0; i <= n; i++) { circ(x0 + i * L / n, y, 1.3, C.orange); text('N', x0 + i * L / n, y + 6, C.orange, 3, 'center', 600); }
    for (let i = 0; i < n; i++) text('A', x0 + (i + 0.5) * L / n, y - 18, C.green, 3, 'center', 600);
    text(['1st harmonic (fundamental)', '2nd harmonic', '3rd harmonic'][n - 1], 50, 70, C.ink, 3.6, 'center', 600);
    note('node to node = λ/2', 80, C.soft, 3.2); note('fₙ = n v ÷ 2L', 88, C.green, 3.6);
  });
  def('grating', /diffraction grating|lines per (mm|millimetre|metre|cm)|(first|second|third|zeroth|higher).order|orders? of (the )?(spectrum|diffraction)|d ?sin ?θ ?= ?n ?λ|d sin theta equals n lambda/, (t) => {
    rect(30, 14, 3, 72, 'rgba(255,255,255,.12)', C.ink, 0.4); for (let y = 16; y < 86; y += 2) line(30, y, 33, y, C.ink, 0.2);
    line(4, 50, 30, 50, C.yellow, 1); text('laser', 10, 45, C.soft, 2.8);
    const q = ph(cyc(t, 5), 0, 0.5);
    [[0, 'n = 0'], [0.35, 'n = 1'], [-0.35, 'n = 1'], [0.78, 'n = 2'], [-0.78, 'n = 2']].forEach(([a, n], i) => { const L = 56 * q, x = 33 + Math.cos(a) * L, y = 50 - Math.sin(a) * L; line(33, 50, x, y, C.yellow, 0.6); if (q > 0.95) { circ(x, y, 1.4, C.yellow); text(n, x + 2, y + (a >= 0 ? -3 : 3), C.soft, 2.8, 'left'); } });
    alpha(ph(t, 2.6, 3.4), () => formula('d sin θ = n λ', 92));
  });
  def('interfere', /interference|young.s (double|slits?|experiment|fringes)|double.slit|two slits|fringes?|path difference|coherent|superposition|constructive|destructive|antiphase|phase difference|w ?= ?λ ?d ?\/ ?d|noise.cancell/, (t) => {
    const S1 = [16, 40], S2 = [16, 60], lam = 8, ph0 = (t * 10) % lam;
    rect(12, 10, 3, 80, '#222'); rect(12, 38, 3, 4, '#000'); rect(12, 58, 3, 4, '#000');
    k.clip(15, 4, 70, 92, () => { for (let r = ph0; r < 90; r += lam) { arc(S1[0], S1[1], r, -1.4, 1.4, 'rgba(127,180,255,.35)', 0.5); arc(S2[0], S2[1], r, -1.4, 1.4, 'rgba(255,184,107,.35)', 0.5); } });
    line(86, 6, 86, 94, C.ink, 0.6);
    for (let y = 6; y < 94; y += 1) { const d = Math.hypot(86 - S2[0], y - S2[1]) - Math.hypot(86 - S1[0], y - S1[1]), I = Math.cos(Math.PI * d / lam) ** 2; line(87, y, 87 + I * 6, y, `rgba(255,211,107,${0.25 + 0.7 * I})`, 1); }
    const py = 50 + 30 * Math.sin(t * 0.5), d = Math.hypot(86 - S2[0], py - S2[1]) - Math.hypot(86 - S1[0], py - S1[1]), nl = d / lam;
    line(S1[0], S1[1], 86, py, C.blue, 0.4); line(S2[0], S2[1], 86, py, C.orange, 0.4); circ(86, py, 1.2, C.ink);
    const near = Math.abs(nl - Math.round(nl)), bright = near < 0.12, dark = Math.abs(near - 0.5) < 0.12;
    text('path difference ' + Math.abs(nl).toFixed(1) + ' λ' + (bright ? ': bright' : dark ? ': dark' : ''), 50, 97, bright ? C.yellow : dark ? C.soft : C.ink, 3.2);
  });
  def('doppler', /doppler|siren|approaching|receding|sonic boom|moving source|source (is )?moving|pitch (rises|drops|falls)|red ?shift.{0,20}v ?\/ ?c/, (t) => {
    const v = 0.55, P = 0.5, sx = 12 + ((t * 10 * v) % 64);
    for (let i = 0; i < 7; i++) { const age = (t % P) + i * P, ex = sx - age * 10 * v; if (ex < 8) continue; const r = age * 10; circ(ex, 48, r, null, `rgba(127,180,255,${0.7 - i * 0.08})`, 0.5); }
    car(sx);
    text('ahead: waves bunched, higher pitch', 72, 14, C.green, 3); text('behind: spread out, lower pitch', 28, 84, C.orange, 3);
    note('f = fₛ v ÷ (v ∓ vₛ)', 94, C.ink, 3.4);
    function car(x) { rect(x - 5, 45, 10, 5, C.red, null, 0, 1.2); circ(x - 3, 51, 1.2, '#111', C.ink, 0.3); circ(x + 3, 51, 1.2, '#111', C.ink, 0.3); circ(x, 44, 1, (Math.floor(t * 4) % 2) ? C.blue : C.red); }
  });

  /* ================= electricity ================= */
  def('drift', /drift (speed|velocity)|charge carriers?|number of (free )?(electrons|carriers) per|carrier density|i ?= ?n ?a ?v ?q|anvq|nAvq/i, (t) => {
    rect(6, 32, 88, 30, 'rgba(255,255,255,.03)', C.metal, 0.7, 6);
    const R = k.seeded(4); for (let i = 0; i < 60; i++) { const x0 = R() * 88, y = 35 + R() * 24, x = 6 + ((x0 + t * 3) % 88); circ(x + Math.sin(t * 9 + i) * 0.7, y + Math.cos(t * 7 + i) * 0.7, 0.8, C.blue); }
    const s = 30 + ((t * 3) % 30); rect(s, 32, 12, 30, 'rgba(255,211,107,.12)', C.yellow, 0.4); text('v t', s + 6, 68, C.yellow, 3); text('area A', 98, 47, C.soft, 2.8, 'right');
    arrow(36, 24, 60, 24, C.blue, 0.6, 1.8); text('electrons drift slowly: mm per second', 50, 18, C.blue, 3);
    formula('I = n A v q', 82);
  });
  def('resistivity', /resistivity|cross.sectional area|r ?= ?ρ ?l ?\/ ?a|r equals rho l over a|longer wire|thicker wire/, (t) => {
    [[16, 30, 1, 'L, A', 'R'], [40, 60, 1, '2L, A', '2R'], [64, 30, 2, 'L, 2A', 'R ÷ 2']].forEach(([y, len, w, lbl, r], i) => alpha(ph(t, i * 0.9, 0.6 + i * 0.9), () => { rect(10, y - w, len, w * 2, C.orange, null, 0, 1); circ(10, y, 1.2, C.ink); circ(10 + len, y, 1.2, C.ink); text(lbl, 10, y - 6, C.soft, 3, 'left'); text(r, 92, y, C.green, 4, 'right', 600); }));
    alpha(ph(t, 3, 3.8), () => formula('R = ρ L ÷ A', 88));
  });
  def('kirchhoff', /kirchhoff|junction rule|loop rule|sum of (the )?(currents|e\.?m\.?f)|currents? (into|entering) a junction|conservation of charge/, (t) => {
    const n = (x0, y0, x1, y1, off) => { for (let i = 0; i < 4; i++) { const f = ((t * 0.5 + i / 4 + off) % 1); circ(lerp(x0, x1, f), lerp(y0, y1, f), 0.9, C.yellow); } };
    line(10, 50, 50, 50, C.ink, 0.7); line(50, 50, 88, 24, C.ink, 0.7); line(50, 50, 88, 76, C.ink, 0.7); circ(50, 50, 1.6, C.ink);
    n(10, 50, 50, 50, 0); n(50, 50, 88, 24, 0.1); n(50, 50, 88, 76, 0.3);
    text('3.0 A in', 26, 44, C.blue, 3.4, 'center', 600); text('1.0 A', 76, 26, C.blue, 3.4, 'center', 600); text('2.0 A', 76, 76, C.blue, 3.4, 'center', 600);
    alpha(ph(t, 1.2, 2), () => { note('current in = current out (charge is conserved)', 92, C.ink, 3.1); });
  });
  def('internal', /internal resistance|terminal (p\.?d\.?|voltage|potential)|lost volts|e ?= ?i ?\( ?r ?\+ ?r ?\)|e ?= ?v ?\+ ?ir/, (t) => {
    const I = 0.5 - 0.5 * Math.cos(t * 0.8), E = 1, r = 0.4, V = E - I * r;
    rect(6, 18, 34, 22, 'rgba(255,255,255,.03)', C.soft, 0.4, 2, [1, 1]); k.cell(16, 29, 8); rect(25, 27, 8, 4, '#0d0d0f', C.ink, 0.5); text('r', 29, 24, C.soft, 2.8); text('the cell', 23, 14, C.soft, 2.8);
    line(6, 29, 6, 50, C.ink, 0.5); line(40, 29, 44, 29, C.ink, 0.5); line(44, 29, 44, 50, C.ink, 0.5); line(6, 50, 44, 50, C.ink, 0.5); text('R', 25, 47, C.soft, 2.8); rect(20, 48, 10, 4, '#0d0d0f', C.ink, 0.5);
    const x0 = 56, y0 = 56, w = 38, h = 40; axes(x0, y0, w, h, 'I', 'V');
    line(x0, y0 - h * 0.9, x0 + w * 0.95, y0 - h * 0.9 * (1 - 0.95 * r), C.orange, 0.8); circ(x0 + I * w * 0.95, y0 - h * 0.9 * V, 1.4, C.orange);
    text('E', x0 - 2, y0 - h * 0.9, C.orange, 3, 'right'); text('gradient −r', x0 + 26, y0 - 26, C.soft, 2.8);
    text('terminal p.d. ' + (V * 6).toFixed(1) + ' V of 6.0 V', 50, 72, C.ink, 3.4, 'center', 600);
    note('more current: more volts lost inside the cell', 82, C.soft, 3); formula('E = V + I r', 92);
  });
  def('efield', /electric field|coulomb.s law|\bε₀|epsilon 0|parallel plates|point charge|equipotential|electric potential|e ?= ?v ?\/ ?d|between (the )?plates|1 ?\/ ?\(?4 ?π/, (t, s) => {
    if (/point charge|coulomb|radial|4 ?π|4 pi|r ?squared|r²/.test(s) && !/plates/.test(s)) {
      circ(40, 50, 5, 'rgba(255,143,138,.4)', C.red, 0.6); text('+', 40, 50, C.red, 5, 'center', 700);
      for (let i = 0; i < 12; i++) { const a = i * TAU / 12; arrow(40 + Math.cos(a) * 7, 50 + Math.sin(a) * 7, 40 + Math.cos(a) * 30, 50 + Math.sin(a) * 30, 'rgba(255,143,138,.5)', 0.4, 1.4); }
      const r = 12 + 22 * (0.5 - 0.5 * Math.cos(t * 0.9)); circ(40 + r, 50, 2, C.red); text('+', 40 + r, 50, '#000', 2.6, 'center', 700); arrow(42 + r, 50, 42 + r + 220 / (r * r) * 4, 50, C.green, 0.8, 1.8);
      text('r = ' + (r / 10).toFixed(1), 40 + r, 44, C.soft, 2.8);
      note('twice as far: a quarter of the force', 86, C.ink, 3.2); formula('F = Qq ÷ 4πε₀r²', 94, 0.95); return;
    }
    rect(16, 18, 68, 3, C.red); rect(16, 72, 68, 3, C.blue); for (let x = 20; x <= 80; x += 6) text('+', x, 14, C.red, 3.4, 'center', 700); for (let x = 20; x <= 80; x += 6) text('−', x, 80, C.blue, 3.4, 'center', 700);
    for (let x = 22; x <= 78; x += 8) arrow(x, 23, x, 69, 'rgba(255,255,255,.25)', 0.35, 1.4);
    const q = cyc(t, 3.4), x = 6 + q * 90, y = 30 + 0.006 * Math.max(0, x - 16) ** 2;
    if (y < 70) { circ(x, y, 1.6, C.orange); text('+', x, y, '#000', 2.4, 'center', 700); }
    path((c) => { c.moveTo(6, 30); for (let xx = 6; xx <= x; xx += 1) { const yy = 30 + 0.006 * Math.max(0, xx - 16) ** 2; if (yy < 70) c.lineTo(xx, yy); } }, 'rgba(255,184,107,.4)', 0.4, [1, 1]);
    note('uniform field: E = V ÷ d; the path bends like a thrown ball', 90, C.ink, 3);
  });
  def('capacitor', /capacitors?|capacitance|farads?\b|time constant|\brc\b|τ ?= ?rc|discharging|discharge (curve|graph|time)|q ?= ?cv|c ?= ?q ?\/ ?v|e ?= ?½ ?qv/, (t) => {
    const p = cyc(t, 10), charging = p < 0.5, u = charging ? p * 2 : (p - 0.5) * 2, V = charging ? 1 - Math.exp(-u * 5) : Math.exp(-u * 5);
    line(10, 20, 10, 44, C.ink, 0.5); line(10, 20, 44, 20, C.ink, 0.5); line(10, 44, 44, 44, C.ink, 0.5); rect(22, 18, 10, 4, '#0d0d0f', C.ink, 0.5); text('R', 27, 14, C.soft, 2.8);
    line(44, 20, 44, 29, C.ink, 0.5); line(44, 35, 44, 44, C.ink, 0.5); line(38, 29, 50, 29, C.ink, 0.9); line(38, 35, 50, 35, C.ink, 0.9);
    const n = Math.round(V * 5); for (let i = 0; i < n; i++) { text('+', 39 + i * 2.6, 26.5, C.red, 2.4, 'center', 700); text('−', 39 + i * 2.6, 37.8, C.blue, 2.6, 'center', 700); }
    if (charging) { k.cell(10, 32, 8); } else line(10, 28, 10, 36, C.ink, 0.5);
    text(charging ? 'charging' : 'discharging', 27, 52, charging ? C.green : C.orange, 3.4, 'center', 600);
    const x0 = 56, y0 = 50, w = 38, h = 36; axes(x0, y0, w, h, 'time', 'V');
    path((c) => { for (let i = 0; i <= 50; i++) { const uu = u * i / 50, vv = charging ? 1 - Math.exp(-uu * 5) : Math.exp(-uu * 5); const px = x0 + uu * w, py = y0 - vv * h * 0.9; i ? c.lineTo(px, py) : c.moveTo(px, py); } }, charging ? C.green : C.orange, 0.8);
    line(x0 + w / 5, y0, x0 + w / 5, y0 - h, C.faint, 0.3, [1, 1]); text('RC', x0 + w / 5, y0 + 4, C.soft, 2.8);
    text(charging ? 'after RC: 63% full' : 'after RC: 37% left', 75, 60, C.soft, 3);
    formula(charging ? 'V = V₀ (1 − e^(−t/RC))' : 'V = V₀ e^(−t/RC)', 80); note('each RC, it falls by the same fraction', 93, C.soft, 3);
  });
  def('bqv', /bqv|b ?q ?v|bev|moving charge|charged particles? (in|moving|enters?|travel)|circular path|hall (effect|voltage|probe)|velocity selector|mass spectrometer|cyclotron|fleming.{0,30}charge/, (t, s) => {
    if (/hall/.test(s)) {
      rect(18, 30, 64, 30, 'rgba(255,255,255,.04)', C.metal, 0.6); fieldDots(18, 30, 64, 30, 8); text('B out of the page', 50, 70, C.blue, 3);
      const n = Math.min(10, Math.floor(t * 2)); for (let i = 0; i < n; i++) text('−', 24 + i * 6, 57.5, C.blue, 3.4, 'center', 700); for (let i = 0; i < n; i++) text('+', 24 + i * 6, 33, C.red, 3, 'center', 700);
      const R = k.seeded(2); for (let i = 0; i < 6; i++) { const x = 82 - ((R() * 64 + t * 12) % 64), y = 36 + Math.min(18, ((82 - x) / 64) * 22); circ(x, y, 0.9, C.blue); }   // electrons move against I and are pushed down
      arrow(8, 45, 18, 45, C.orange, 0.7, 1.8); text('I', 8, 40, C.orange, 3); k.meter(50, 18, 'V', null, C.green); line(50, 22.6, 50, 30, C.ink, 0.4);
      note('carriers pushed to one side: the Hall voltage', 82, C.ink, 3.1); note('V_H = B I ÷ n t q', 89, C.soft, 3); return;
    }
    rect(30, 10, 64, 80, 'rgba(127,180,255,.05)', C.faint, 0.3); fieldDots(30, 10, 64, 80, 8); text('B out of the page', 62, 96, C.blue, 3);
    const p = cyc(t, 5), r = 22, cx = 30, cy = 50 + r;   // a positive charge moving right, B out of the page: pushed down
    let x, y, a;
    if (p < 0.2) { x = 6 + p / 0.2 * 24; y = 50; a = 0; } else { a = Math.min(Math.PI, (p - 0.2) / 0.6 * Math.PI); x = cx + Math.sin(a) * r; y = cy - Math.cos(a) * r; }
    path((c) => { c.moveTo(6, 50); c.lineTo(30, 50); if (p >= 0.2) for (let b = 0; b <= a; b += 0.05) c.lineTo(cx + Math.sin(b) * r, cy - Math.cos(b) * r); }, 'rgba(255,184,107,.45)', 0.5, [1, 1]);
    circ(x, y, 1.8, C.orange); text('+', x, y, '#000', 2.4, 'center', 700);
    if (p >= 0.2 && a < Math.PI) { arrow(x, y, x + (cx - x) * 0.5, y + (cy - y) * 0.5, C.green, 0.8, 1.8); arrow(x, y, x + Math.cos(a) * 10, y + Math.sin(a) * 10, C.blue, 0.7, 1.8); }
    formula('F = B Q v   so   r = m v ÷ B Q', 6);
  });
  def('flux', /magnetic flux|flux linkage|\bweber|φ ?= ?ba|Φ ?= ?ba|bacos|ba ?cos|nΦ|faraday.?s law|lenz.?s law|ε ?= ?blv|emf ?= ?blv|epsilon equals blv|rate of change of flux/, (t) => {
    for (let y = 14; y <= 62; y += 8) arrow(6, y, 94, y, 'rgba(127,180,255,.3)', 0.4, 1.4);
    const a = t * 1.2, w = 20 * Math.abs(Math.cos(a));
    rect(50 - w, 16, 2 * w, 44, 'rgba(255,184,107,.12)', C.orange, 0.9);
    text('B', 92, 10, C.blue, 3.4);
    const x0 = 10, y0 = 84, gw = 80;
    line(x0, y0, x0 + gw, y0, C.faint, 0.3);
    path((c) => { for (let i = 0; i <= 80; i++) { const tt = t - 4 + i / 20; const px = x0 + i, py = y0 - 9 * Math.cos(tt * 1.2); i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.blue, 0.6);
    path((c) => { for (let i = 0; i <= 80; i++) { const tt = t - 4 + i / 20; const px = x0 + i, py = y0 - 9 * Math.sin(tt * 1.2); i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.green, 0.7);
    text('flux NΦ', 4, 72, C.blue, 2.8, 'left'); text('emf = rate of change', 96, 72, C.green, 2.8, 'right');
    note('Φ = B A cos θ', 66, C.ink, 3.6);
  });
  def('rms', /\br\.?m\.?s\.?\b|root mean square|peak (value|current|voltage)|rectif|smoothing|ripple (voltage|on the)|bridge rectifier|i₀ ?\/ ?√2|0\.707/, (t, s) => {
    const x0 = 8, y0 = 48, w = 84, A = 26;
    line(x0, y0, x0 + w, y0, C.faint, 0.4);
    const kind = /half.wave|single diode/.test(s) ? 'half' : /full.wave|bridge/.test(s) ? 'full' : /smooth|ripple|capacitor/.test(s) ? 'smooth' : 'rms';
    const f = (x) => { const v = Math.sin((x - x0) / 28 * TAU - t * 2); return kind === 'half' ? Math.max(0, v) : kind === 'full' || kind === 'smooth' ? Math.abs(v) : v; };
    curve((x) => y0 - A * f(x), x0, x0 + w, C.orange, 0.8);
    if (kind === 'smooth') { let held = 0; path((c) => { for (let x = x0; x <= x0 + w; x += 0.5) { held = Math.max(f(x), held * 0.985); const py = y0 - A * held; x === x0 ? c.moveTo(x, py) : c.lineTo(x, py); } }, C.green, 0.8); note('a capacitor tops up and holds: a small ripple', 88, C.ink, 3.1); return; }
    if (kind !== 'rms') { note(kind === 'half' ? 'one diode: only one half of each cycle' : 'four diodes: both halves, one way', 88, C.ink, 3.1); return; }
    line(x0, y0 - A, x0 + w, y0 - A, C.soft, 0.3, [1, 1]); text('peak I₀', x0 + w, y0 - A - 3, C.soft, 2.8, 'right');
    alpha(ph(t, 1, 2), () => { line(x0, y0 - A * 0.707, x0 + w, y0 - A * 0.707, C.green, 0.6); text('r.m.s. = 0.707 I₀', x0 + w, y0 - A * 0.707 + 4, C.green, 3, 'right'); });
    note('the steady current that heats the same', 82, C.ink, 3.2); formula('I_rms = I₀ ÷ √2', 92);
  });

  /* ================= fields, motion in circles, oscillations ================= */
  def('radian', /radians?\b|angular (speed|velocity|displacement|frequency)|ω ?= ?2π|omega equals|v ?= ?r ?ω|v equals r omega/, (t) => {
    const a = (t * 0.9) % TAU, r = 28, cx = 40, cy = 50;
    circ(cx, cy, r, null, C.faint, 0.5); line(cx, cy, cx + r, cy, C.soft, 0.5);
    k.ctx.beginPath(); k.ctx.moveTo(cx, cy); k.ctx.arc(cx, cy, r, 0, -a, true); k.ctx.closePath(); k.ctx.fillStyle = 'rgba(127,180,255,.14)'; k.ctx.fill();
    arc(cx, cy, r, -a, 0, C.blue, 1.2); line(cx, cy, cx + Math.cos(a) * r, cy - Math.sin(a) * r, C.ink, 0.6); circ(cx + Math.cos(a) * r, cy - Math.sin(a) * r, 2, C.orange);
    text('θ = ' + a.toFixed(2) + ' rad', 82, 30, C.blue, 3.6, 'center', 600); text('= arc ÷ radius', 82, 37, C.soft, 3);
    text('full turn: 2π rad', 82, 56, C.ink, 3.2); text('ω = 2π ÷ T', 82, 66, C.green, 3.6, 'center', 600); text('v = r ω', 82, 74, C.green, 3.6, 'center', 600);
  });
  def('geostat', /geostationary|geosynchronous|same point (above|on)|orbits? .{0,20}24 hours|above the equator/, (t) => {
    const a = t * 0.6; circ(50, 50, 12, 'rgba(90,160,255,.75)'); circ(50, 50, 36, null, C.faint, 0.4);
    const px = 50 + Math.cos(a) * 12, py = 50 + Math.sin(a) * 12; circ(px, py, 1.4, C.orange);
    const sx = 50 + Math.cos(a) * 36, sy = 50 + Math.sin(a) * 36; line(px, py, sx, sy, C.orange, 0.3, [1, 1]); rect(sx - 2, sy - 1.4, 4, 2.8, C.metal); line(sx - 5, sy, sx + 5, sy, C.blue, 0.8);
    note('one orbit every 24 hours, turning with the Earth', 92, C.ink, 3.1); note('so it stays over the same place', 98, C.soft, 3);
  });
  def('gravfield', /gravitational field|pair of masses|masses attract|attract each other with|potential (to be |is )?(zero|about −)|law of gravitation|gmm|g ?= ?gm|gm ?\/ ?r|gravitational potential(?! energy)|escape (speed|velocity)|inverse.square|potential well|6\.67/, (t, s) => {
    if (/potential|escape/.test(s)) {
      const x0 = 8, w = 86; line(x0, 20, x0 + w, 20, C.faint, 0.4); text('0 (far away)', x0 + w, 16, C.soft, 2.8, 'right');
      const f = (x) => 20 + 360 / (x - x0 + 6); curve(f, x0 + 6, x0 + w, C.blue, 0.8);
      const q = cyc(t, 5), x = x0 + 8 + q * 70; circ(x, f(x) - 2, 2, C.orange);
      note('potential is negative, rising to zero far away', 82, C.ink, 3.1); note('escape: enough kinetic energy to reach zero', 89, C.soft, 3); formula('φ = −G M ÷ r', 64); return;
    }
    circ(30, 50, 12, 'rgba(90,160,255,.75)');
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; arrow(30 + Math.cos(a) * 30, 50 + Math.sin(a) * 30, 30 + Math.cos(a) * 14, 50 + Math.sin(a) * 14, 'rgba(255,255,255,.3)', 0.4, 1.4); }
    const x0 = 56, y0 = 80, w = 38, h = 50; axes(x0, y0, w, h, 'r', 'g');
    curve((x) => y0 - h * 0.9 * Math.min(1, 25 / ((x - x0 + 5) ** 2) * 1.0), x0 + 5, x0 + w, C.green, 0.8);
    const q = 0.5 - 0.5 * Math.cos(t), r = 16 + q * 30; const sx = 30 + r; circ(sx, 50, 1.6, C.orange); arrow(sx, 50, sx - 160 / (r * r) * 10, 50, C.green, 0.7, 1.6);
    formula('g = G M ÷ r²', 92);
  });
  def('shm', /simple harmonic|\bshm\b|a ?= ?−ω²x|a = -ω²x|minus omega squared x|restoring force|proportional to (the )?displacement|x ?= ?a ?cos|x = a cos|shadow of (a|the) (ball|peg|bob)|maximum speed ωa|ωa\b/, (t) => {
    const w = 1.6, A = 14, a = t * w, cx = 22, cy = 30;
    circ(cx, cy, A, null, C.faint, 0.4); const px = cx + A * Math.cos(a), py = cy - A * Math.sin(a); circ(px, py, 1.6, C.orange); line(cx, cy, px, py, C.soft, 0.4);
    line(px, py, px, 56, C.orange, 0.3, [1, 1]); line(4, 60, 40, 60, C.faint, 0.4); rect(px - 3, 56, 6, 6, C.metal, null, 0, 1);
    text('the shadow moves in SHM', 22, 70, C.soft, 2.8);
    const x0 = 48, y0 = 30, gw = 46; axes(x0, y0 + 18, gw, 36, 'time', 'x');
    path((c) => { for (let i = 0; i <= 60; i++) { const tt = t - 3 + i / 20, px2 = x0 + i * gw / 60, py2 = y0 - A * 0.9 * Math.cos(tt * w); i ? c.lineTo(px2, py2) : c.moveTo(px2, py2); } }, C.orange, 0.7);
    formula('a = −ω² x', 84); note('pulled back harder the further it goes', 94, C.soft, 3);
  });
  def('damping', /damp(ing|ed)|resonan|natural frequency|driving frequency|forced oscillation|shock absorbers?|critically damped/, (t, s) => {
    if (/resonan|driving|forced/.test(s)) {
      const x0 = 10, y0 = 80, w = 82, h = 64; axes(x0, y0, w, h, 'driving frequency', 'amplitude');
      const R = (f, b) => 1 / Math.sqrt((1 - f * f) ** 2 + (b * f) ** 2);
      curve((x) => y0 - Math.min(h, R((x - x0) / w * 2, 0.25) * 14), x0, x0 + w, C.orange, 0.8); curve((x) => y0 - Math.min(h, R((x - x0) / w * 2, 0.8) * 14), x0, x0 + w, C.blue, 0.7);
      const f = 0.5 - 0.5 * Math.cos(t * 0.6), fx = x0 + f * w; line(fx, y0, fx, y0 - Math.min(h, R(f * 2, 0.25) * 14), C.faint, 0.3, [1, 1]); circ(fx, y0 - Math.min(h, R(f * 2, 0.25) * 14), 1.4, C.orange);
      text('light damping: tall, sharp', 64, 20, C.orange, 3); text('heavier: lower, broader', 74, 52, C.blue, 3);
      note('biggest at the natural frequency: resonance', 92, C.ink, 3.1); return;
    }
    const x0 = 8, y0 = 46, w = 86;
    line(x0, y0, x0 + w, y0, C.faint, 0.3);
    const tt = Math.min(1, t / 6);
    path((c) => { for (let i = 0; i <= 200 * tt; i++) { const u = i / 200, py = y0 - 26 * Math.exp(-u * 3) * Math.cos(u * 40); i ? c.lineTo(x0 + u * w, py) : c.moveTo(x0 + u * w, py); } }, C.orange, 0.7);
    alpha(0.5, () => { curve((x) => y0 - 26 * Math.exp(-((x - x0) / w) * 3), x0, x0 + w, C.soft, 0.4, [1, 1]); curve((x) => y0 + 26 * Math.exp(-((x - x0) / w) * 3), x0, x0 + w, C.soft, 0.4, [1, 1]); });
    note('light damping: each swing a fixed fraction smaller', 82, C.ink, 3.1); note('critical damping: back to rest fastest, no overshoot', 89, C.soft, 3);
  });

  /* ================= thermal physics ================= */
  def('thermeq', /thermal equilibrium|thermometers?|from a region of higher temperature|fixed points|thermocouple|zeroth law/, (t) => {
    const p = ph(t, 0.3, 6), Th = lerp(80, 50, p), Tc = lerp(20, 50, p);
    rect(14, 34, 34, 30, `rgb(${120 + Th},${90},${90})`, null, 0, 1); rect(52, 34, 34, 30, `rgb(${90},${100},${120 + Tc * 1.6})`, null, 0, 1);
    text(Math.round(Th) + ' °C', 31, 49, '#fff', 4.4, 'center', 600); text(Math.round(Tc) + ' °C', 69, 49, '#fff', 4.4, 'center', 600);
    if (p < 0.97) for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.3, 1); arrow(42 + q * 8, 40 + i * 9, 46 + q * 8, 40 + i * 9, C.yellow, 0.6, 1.6); }
    note(p < 0.97 ? 'energy flows from hotter to colder' : 'same temperature: no net flow — thermal equilibrium', 80, p < 0.97 ? C.yellow : C.green, 3.2);
  });
  def('idealgas', /ideal gas|pv ?= ?nrt|pv equals nrt|\bnrt\b|\bnkt\b|kinetic theory|boltzmann|avogadro|\bmoles?\b|r\.?m\.?s\.? speed|c rms|mean (square )?(speed|kinetic energy)|3 ?\/ ?2 ?kt|3 over 2 kt|molar gas constant/, (t) => {
    rect(10, 8, 46, 40, 'rgba(255,255,255,.03)', C.ink, 0.6, 1);
    const R = k.seeded(5); for (let i = 0; i < 26; i++) { const sx = R() * 200, sy = R() * 200, sp = 0.5 + R(), vx = (R() - 0.5) * 50 * sp, vy = (R() - 0.5) * 50 * sp; circ(k.bounce(sx + vx * t, 12, 54), k.bounce(sy + vy * t, 10, 46), 1, sp > 1.2 ? C.orange : C.blue); }
    text('pV = nRT', 78, 20, C.ink, 4.6, 'center', 600); text('T in kelvin', 78, 30, C.soft, 3);
    const x0 = 12, y0 = 84, w = 80, h = 26; axes(x0, y0, w, h, 'speed', 'number');
    const T = 1 + 0.4 * Math.sin(t * 0.5), f = (x) => { const v = (x - x0) / w * 4; return v * v * Math.exp(-v * v / T) / (T * 0.7); };
    for (let x = x0 + 1; x < x0 + w; x += 2) rect(x, y0 - f(x) * h * 0.8, 1.6, f(x) * h * 0.8, 'rgba(127,180,255,.5)');
    const vr = Math.sqrt(1.5 * T) * w / 4 + x0; line(vr, y0, vr, y0 - h, C.green, 0.5, [1, 1]); text('c_rms', vr, y0 - h - 3, C.green, 3);
    text('½ m ⟨c²⟩ = 3/2 kT', 78, 40, C.green, 3.4, 'center', 600);
  });
  def('firstlaw', /first law of thermodynamics|internal energy|δu|delta u|w ?= ?p ?δv|p delta v|work done (on|by) (the |a )?gas|isothermal|adiabatic|constant volume|constant pressure|isobaric/, (t) => {
    const p = cyc(t, 7), q = ph(p, 0.1, 0.6);
    rect(24, 20, 30, 56, 'rgba(255,255,255,.03)', C.ink, 0.7); const py = 44 - q * 14; rect(24, py, 30, 4, C.metal); line(39, py, 39, 8, C.metal, 1.4);
    rect(24.4, py + 4, 29.2, 76 - py - 4, `rgba(255,143,138,${0.15 + q * 0.2})`);
    for (let i = 0; i < 3; i++) poly([[30 + i * 7, 88], [32 + i * 7, 80 - 3 * Math.sin(t * 7 + i)], [34 + i * 7, 88]], i % 2 ? C.orange : C.red);
    arrow(14, 84, 22, 76, C.red, 0.8, 2); text('Q = +500 J in', 12, 90, C.red, 3, 'left');
    alpha(q, () => { arrow(46, py - 2, 46, py - 12, C.blue, 0.8, 2); text('gas does 200 J of work', 58, py - 8, C.blue, 3, 'left'); text('W = −200 J', 58, py - 2, C.blue, 3, 'left'); });
    alpha(ph(p, 0.65, 0.8), () => { rect(60, 44, 36, 20, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('ΔU = Q + W', 78, 50, C.green, 3.6, 'center', 600); text('= 500 − 200 = +300 J', 78, 58, C.green, 3); });
  });

  /* ================= quantum and nuclear ================= */
  def('photoelec', /photoelectric|work function|threshold frequency|photoelectrons?|stopping (potential|voltage)|electrons (are )?(emitted|released|ejected)|hf ?= ?φ|hf equals phi/, (t) => {
    const p = cyc(t, 8), uv = p >= 0.5, col = uv ? C.purple : C.red;
    rect(14, 70, 72, 8, C.metal, null, 0, 1); text('metal (work function φ)', 50, 84, C.soft, 3);
    const n = uv ? 3 : 8; for (let i = 0; i < n; i++) { const q = cyc(t + i * 0.37, 1.2), x = 20 + (i * 47 % 60), y = lerp(6, 70, q); wave(x - 4, x + 4, y, 1.2, uv ? 2.2 : 4.6, t * 9, col, 0.6); }
    if (uv) { const R = k.seeded(Math.floor(t * 2)); for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.4, 1.2), x = 22 + i * 22 + q * 14 * (R() - 0.3), y = 68 - q * 40; circ(x, y, 1.3, C.blue); text('e⁻', x + 3, y, C.blue, 2.6, 'left'); } }
    text(uv ? 'ultraviolet, dim: electrons fly out at once' : 'red light, very bright: no electrons at all', 50, 6, uv ? C.green : C.red, 3.2);
    formula('h f = φ + ½ m v²max', 94);
  });
  def('debroglie', /de broglie|electron diffraction|wave.particle|matter waves?|λ ?= ?h ?\/ ?p|lambda equals h over p|graphite|rings? (pattern|on the screen)/, (t) => {
    rect(4, 44, 12, 12, '#222', C.soft, 0.4); text('electrons', 10, 62, C.soft, 2.8);
    line(16, 50, 40, 50, 'rgba(127,180,255,.5)', 1.4); rect(40, 40, 2, 20, C.soft); text('graphite', 41, 36, C.soft, 2.8);
    line(84, 10, 84, 90, C.ink, 0.4);
    circ(68, 50, 26, 'rgba(255,255,255,.03)', C.faint, 0.4);
    const R = k.seeded(7), n = Math.min(400, Math.floor(t * 70));
    for (let i = 0; i < n; i++) { const ring = R() < 0.55 ? 9 : 18, rr = ring + (R() - 0.5) * 3, a = R() * TAU; circ(68 + Math.cos(a) * rr, 50 + Math.sin(a) * rr, 0.45, C.green); }
    note('one dot at a time, the rings build up: electrons act as waves', 86, C.ink, 3); formula('λ = h ÷ p', 95, 0.95);
  });
  def('levels', /energy levels?|ground state|excited state|emission spectr|absorption spectr|spectral lines?|line spectr|ionisation energy|hf ?= ?e ?1|electron (drops|falls|jumps)|−13\.6/, (t) => {
    const L = [[1, -13.6], [2, -3.4], [3, -1.51], [4, -0.85]], y = (E) => 22 - E * 4.4;
    L.forEach(([n, E]) => { line(12, y(E), 56, y(E), C.soft, 0.5); text('n=' + n, 10, y(E), C.soft, 2.8, 'right'); text(E + ' eV', 58, y(E), C.soft, 2.6, 'left'); });
    const jumps = [[3, 2, '#ff6b6b'], [4, 2, '#7fd6ff'], [2, 1, C.purple]], j = jumps[Math.floor(t / 2.4) % 3], q = (t % 2.4) / 2.4;
    const a = L[j[0] - 1][1], b = L[j[1] - 1][1], ey = q < 0.4 ? y(a) : lerp(y(a), y(b), ph(q, 0.4, 0.6));
    circ(34, ey, 1.8, C.blue);
    if (q > 0.55) wave(36, 36 + (q - 0.55) * 70, (y(a) + y(b)) / 2, 1.4, 3, t * 9, j[2], 0.6);
    text('photon: hf = ' + (a - b).toFixed(2).replace('-', '') + ' eV', 50, 8, j[2], 3.4, 'center', 600);
    rect(66, 84, 30, 6, '#050505', C.faint, 0.3); [['#ff6b6b', 0.9], ['#7fd6ff', 0.55], ['#9b8cff', 0.35]].forEach(([c2, f]) => line(66 + f * 30, 84, 66 + f * 30, 90, c2, 0.8));
    text('line spectrum', 81, 95, C.soft, 2.6);
  });
  def('photon', /photons?\b|quanta|quantum|planck|e ?= ?hf|e equals hf|hc ?\/ ?λ|hc over lambda|electronvolts?|\bev\b/, (t) => {
    k.lamp(10, 50, 1, 4);
    const cols = [C.red, C.yellow, C.green, C.blue, C.purple];
    for (let i = 0; i < 6; i++) { const q = cyc(t * 0.5 + i / 6, 1), x = 16 + q * 74, col = cols[i % 5], lam = 5 - (i % 5) * 0.7; path((c) => { for (let s = -6; s <= 6; s += 0.3) { const yy = 50 + (i - 2.5) * 7 - Math.exp(-(s * s) / 10) * 2.2 * Math.sin(s / lam * TAU * 1.4); s === -6 ? c.moveTo(x + s, yy) : c.lineTo(x + s, yy); } }, col, 0.6); }
    note('light comes in packets: photons', 14, C.ink, 3.4); note('bluer: higher frequency, more energy each', 22, C.soft, 3);
    formula('E = h f = h c ÷ λ', 88);
  });
  def('binding', /binding energy|mass defect|e ?= ?m ?c²|e equals mc squared|δe ?= ?δm|atomic mass units?|1 u ?=|per nucleon|iron.?56|most stable/, (t, s) => {
    if (/mass defect|mc|δm|atomic mass unit/.test(s) && !/per nucleon/.test(s)) {
      const tilt = 0.12 * ph(t, 0.6, 1.6);
      poly([[46, 80], [54, 80], [50, 52]], 'rgba(255,255,255,.06)', C.ink, 0.5);
      at(50, 52, -tilt, () => { line(-34, 0, 34, 0, C.ink, 0.8); line(-30, 0, -30, 8, C.soft, 0.4); line(30, 0, 30, 8, C.soft, 0.4); line(-38, 8, -22, 8, C.ink, 0.8); line(22, 8, 38, 8, C.ink, 0.8);
        at(-30, 8, tilt, () => { circ(-2, -3, 2, C.red); circ(2, -3, 2, C.metal); circ(0, -6, 2, C.red); circ(0, -1.5, 2, C.metal); });
        at(30, 8, tilt, () => { [[-6, C.red], [-2, C.metal], [2, C.red], [6, C.metal]].forEach(([x, c2]) => circ(x, -2.2, 1.8, c2)); }); });
      text('nucleus', 20, 36, C.ink, 3); text('separate nucleons', 80, 36, C.ink, 3);
      alpha(ph(t, 1.8, 2.6), () => { note('the separate nucleons have more mass', 88, C.ink, 3.2); note('the difference, Δm, became energy: E = Δm c²', 95, C.green, 3.1); }); return;
    }
    const x0 = 10, y0 = 80, w = 84, h = 64; axes(x0, y0, w, h, 'nucleon number', 'binding energy per nucleon');
    const f = (x) => { const A = (x - x0) / w * 240 + 1; return 8.8 * (1 - Math.exp(-A / 9)) - 0.008 * Math.max(0, A - 56); };
    curve((x) => y0 - f(x) / 9.5 * h, x0 + 1, x0 + w, C.orange, 0.9);
    const fe = x0 + 55 / 240 * w; circ(fe, y0 - f(fe) / 9.5 * h, 1.6, C.yellow); text('iron-56: most stable', fe + 3, y0 - f(fe) / 9.5 * h + 6, C.yellow, 3, 'left');
    alpha(ph(t, 1, 2), () => { arrow(x0 + 4, y0 - 20, x0 + 14, y0 - 46, C.green, 0.7, 2); text('fusion', x0 + 6, y0 - 12, C.green, 3, 'left'); arrow(x0 + w - 4, y0 - 52, x0 + w - 24, y0 - 56, C.blue, 0.7, 2); text('fission', x0 + w - 2, y0 - 46, C.blue, 3, 'right'); });
  });
  def('expdecay', /decay constant|λ ?n|lambda n|a ?= ?λn|dn ?\/ ?dt|n ?= ?n ?0 ?e|n equals n 0e|e to the power ?−? ?lambda|ln ?2 ?\/ ?λ|exponential(ly)? (decay|falls?)|falls exponentially/, (t) => {
    const x0 = 8, y0 = 44, w = 40, h = 34; axes(x0, y0, w, h, 't', 'N');
    const q = Math.min(1, t / 4); path((c) => { for (let i = 0; i <= 60 * q; i++) { const u = i / 60; const px = x0 + u * w, py = y0 - h * 0.9 * Math.exp(-u * 3); i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.orange, 0.8);
    const X0 = 56, Y0 = 44; axes(X0, Y0, w, h, 't', 'ln N');
    path((c) => { for (let i = 0; i <= 60 * q; i++) { const u = i / 60; const px = X0 + u * w, py = Y0 - h * 0.9 * (1 - u * 0.8); i ? c.lineTo(px, py) : c.moveTo(px, py); } }, C.green, 0.8);
    alpha(q > 0.95 ? 1 : 0, () => text('straight: gradient −λ', X0 + w / 2 + 6, Y0 - h * 0.5, C.green, 3, 'left'));
    formula('N = N₀ e^(−λt)', 62); formula('t½ = ln 2 ÷ λ', 78); note('the rate of decay is proportional to what is left', 92, C.soft, 3);
  });
  def('quarks', /quarks?|hadrons?|baryons?|mesons?|leptons?|neutrinos?|antiparticles?|antimatter|annihilat|positrons?|strong nuclear force|strong interaction|weak (interaction|force)|w (boson|particle)|feynman|baryon number|lepton number|up quark|down quark/, (t, s) => {
    if (/annihilat|positron|antiparticle|antimatter/.test(s)) {
      const p = cyc(t, 4), q = ph(p, 0, 0.45);
      if (p < 0.5) { circ(lerp(10, 47, q), 50, 3, C.blue); text('e⁻', lerp(10, 47, q), 43, C.blue, 3.2); circ(lerp(90, 53, q), 50, 3, C.red); text('e⁺', lerp(90, 53, q), 43, C.red, 3.2); }
      else { const d = (p - 0.5) * 90; wave(50, 50 + d, 50 - d * 0.6, 1.4, 3, t * 9, C.yellow, 0.6); wave(50 - d, 50, 50 + d * 0.6, 1.4, 3, t * 9, C.yellow, 0.6); text('two γ photons', 50, 80, C.yellow, 3.4); }
      note('a particle and its antiparticle become pure energy', 92, C.ink, 3.1); return;
    }
    const p = cyc(t, 6), beta = p > 0.5;
    circ(32, 42, 16, 'rgba(255,255,255,.04)', C.soft, 0.5); text(beta ? 'proton' : 'neutron', 32, 64, C.ink, 3.4, 'center', 600);
    const qs = beta ? [['u', C.red], ['u', C.red], ['d', C.blue]] : [['u', C.red], ['d', C.blue], ['d', C.blue]];
    qs.forEach(([n, col], i) => { const a = i * TAU / 3 + t * 0.6; circ(32 + Math.cos(a) * 7, 42 + Math.sin(a) * 7, 4, col); text(n, 32 + Math.cos(a) * 7, 42 + Math.sin(a) * 7, '#000', 3.6, 'center', 700); });
    if (beta) { const d = (p - 0.5) * 60; circ(52 + d, 32 - d * 0.3, 1.6, C.blue); text('e⁻', 56 + d, 30 - d * 0.3, C.blue, 3); circ(52 + d, 52 + d * 0.3, 1, C.green); text('ν̄', 56 + d, 54 + d * 0.3, C.green, 3); }
    text(beta ? 'β⁻ decay: a d quark becomes a u' : 'neutron: u d d', 72, 12, C.ink, 3.2);
    note('charge, baryon number and lepton number are conserved', 86, C.soft, 3);
  });
  def('medical', /acoustic impedance|\bz ?= ?ρ ?c|attenuat|x.ray (image|tube|beam|imaging)|ct scan|computed tomography|\bpet\b|tracer|gamma camera|piezo|coupling gel|\bgel\b|ultrasound/, (t, s) => {
    if (/pet\b|tracer|gamma camera|positron/.test(s)) {
      circ(50, 48, 32, null, C.soft, 2); for (let i = 0; i < 24; i++) { const a = i * TAU / 24; rect(50 + Math.cos(a) * 32 - 1.4, 48 + Math.sin(a) * 32 - 1.4, 2.8, 2.8, C.metal); }
      const a = (Math.floor(t / 1.5) * 1.3) % Math.PI, q = (t % 1.5) / 1.5; circ(50, 48, 8, 'rgba(255,143,138,.2)', C.red, 0.4);
      const d = q * 32; line(50, 48, 50 + Math.cos(a) * d, 48 + Math.sin(a) * d, C.yellow, 0.7); line(50, 48, 50 - Math.cos(a) * d, 48 - Math.sin(a) * d, C.yellow, 0.7);
      note('two gamma photons fly apart; the ring catches both', 90, C.ink, 3); return;
    }
    if (/ultrasound|impedance|gel|piezo|z ?=/.test(s)) {
      rect(10, 10, 14, 10, C.metal, null, 0, 2); rect(8, 20, 18, 2, 'rgba(127,180,255,.5)'); text('gel', 30, 21, C.blue, 2.8, 'left');
      rect(4, 22, 92, 30, 'rgba(255,184,107,.14)'); rect(4, 52, 92, 34, 'rgba(255,255,255,.12)'); text('soft tissue', 92, 30, C.orange, 2.8, 'right'); text('bone', 92, 70, C.ink, 2.8, 'right');
      const q = cyc(t, 2.4), y = q < 0.5 ? lerp(22, 52, q * 2) : lerp(52, 22, (q - 0.5) * 2); arc(17, y, 5, 0.3, Math.PI - 0.3, q < 0.5 ? C.yellow : C.green, 0.7);
      note('the bigger the change in Z = ρc, the stronger the echo', 94, C.ink, 3); return;
    }
    rect(4, 40, 10, 20, '#333', C.soft, 0.4); text('X-rays', 9, 36, C.soft, 2.8);
    rect(30, 26, 22, 48, 'rgba(255,184,107,.18)'); rect(52, 26, 14, 48, 'rgba(255,255,255,.3)'); text('tissue', 41, 22, C.orange, 2.8); text('bone', 59, 22, C.ink, 2.8);
    const I = (x) => x < 30 ? 1 : x < 52 ? Math.exp(-(x - 30) * 0.03) : x < 66 ? Math.exp(-22 * 0.03) * Math.exp(-(x - 52) * 0.11) : Math.exp(-22 * 0.03 - 14 * 0.11);
    curve((x) => 90 - 30 * I(x), 14, 94, C.yellow, 0.8); text('intensity', 96, 64, C.yellow, 2.6, 'right');
    for (let i = 0; i < 5; i++) { const q = cyc(t + i * 0.2, 1), x = 14 + q * 80; circ(x, 32 + i * 9, 0.9, `rgba(255,211,107,${I(x)})`); }
    formula('I = I₀ e^(−μx)', 8);
  });

  /* ================= stars and the universe ================= */
  def('blackbody', /black.?body|wien|λ ?max|lambda max|peak wavelength|stefan|σ ?t⁴|sigma t⁴|4πr²σ|surface temperature of (a|the) star|star.s surface temperature/, (t) => {
    const x0 = 10, y0 = 78, w = 84, h = 62; axes(x0, y0, w, h, 'wavelength', 'intensity');
    const T = 0.7 + 0.5 * (0.5 - 0.5 * Math.cos(t * 0.6)), B = (x, TT) => { const l = (x - x0) / w * 3 + 0.05; return (1 / l ** 5) / (Math.exp(1.4 / (l * TT)) - 1); };
    const norm = B(x0 + (0.29 / 1.2 - 0.05) / 3 * w, 1.2) * 1.05;
    [[0.7, C.red], [1.2, C.blue]].forEach(([TT, col]) => alpha(0.35, () => curve((x) => y0 - Math.min(h, B(x, TT) / norm * h), x0 + 1, x0 + w, col, 0.5)));
    curve((x) => y0 - Math.min(h, B(x, T) / norm * h), x0 + 1, x0 + w, C.yellow, 0.9);
    const lm = x0 + (0.29 / T - 0.05) / 3 * w; line(lm, y0, lm, y0 - Math.min(h, B(lm, T) / norm * h), C.green, 0.4, [1, 1]); text('λmax', lm, y0 + 4, C.green, 2.8);
    text('hotter: peak moves to shorter λ, much brighter', 52, 10, C.ink, 3.1); formula('λmax T = 2.9 × 10⁻³ m K', 92);
  });
  def('lum', /luminosity|radiant flux|flux density|standard candles?|cepheids?|apparent brightness|w m⁻²|f ?= ?l ?\/ ?4π|i ?= ?p ?\/ ?4π|intensity (falls|drops|is)|spreads? (the same )?power/, (t) => {
    circ(10, 46, 5, 'rgba(255,211,107,.9)');
    const s1 = 3 / 26;   // the cone's slope: 3 units out at distance d (26), 6 at 2d (52)
    line(10, 46, 90, 46 - s1 * 80, 'rgba(255,211,107,.3)', 0.4); line(10, 46, 90, 46 + s1 * 80, 'rgba(255,211,107,.3)', 0.4);
    const q = 0.6 + 0.4 * Math.sin(t * 2);
    rect(34, 43, 6, 6, `rgba(255,211,107,${0.8 * q})`, C.yellow, 0.3); text('d', 37, 36, C.ink, 3.4, 'center', 600); text('1 square', 37, 56, C.soft, 2.8);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) rect(60 + i * 6, 40 + j * 6, 6, 6, `rgba(255,211,107,${0.2 * q})`, C.yellow, 0.3); text('2d', 66, 33, C.ink, 3.4, 'center', 600); text('4 squares', 66, 58, C.soft, 2.8);
    text('the same light over 4× the area: ¼ the flux', 50, 72, C.ink, 3.2);
    formula('F = L ÷ 4πd²', 86);
  });
  def('hubbleplot', /hubble.?s? (law|constant|graph)|v ?= ?h ?0 ?d|v equals h 0d|age of the universe|1 ?\/ ?h ?0|1 over h 0|recession (speed|velocity)/, (t) => {
    const x0 = 12, y0 = 82, w = 80, h = 66; axes(x0, y0, w, h, 'distance', 'recession speed');
    const R = k.seeded(9), n = Math.min(14, Math.floor(t * 4));
    for (let i = 0; i < 14; i++) { const d = 0.08 + R() * 0.85, v = d * (1 + (R() - 0.5) * 0.25); if (i < n) circ(x0 + d * w, y0 - v * h * 0.9, 1.3, C.purple); }
    alpha(ph(t, 3.8, 4.6), () => { line(x0, y0, x0 + w, y0 - h * 0.9, C.green, 0.6); text('gradient = H₀', x0 + w * 0.55, y0 - h * 0.62, C.green, 3.2, 'right'); });
    formula('v = H₀ d    age ≈ 1 ÷ H₀', 94);
  });
})();
