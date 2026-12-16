/* Physics Bites: pictures for the videos (see js/pics.js), part two: waves, light, sound, electricity, magnetism,
   electromagnetism, the atom and radioactivity, and space. Each draws in a 100 × 100 box. */
(function () {
  const P = window.PB.pics, k = P.K, C = k.C;
  const { line, circ, rect, poly, arrow, text, alpha, at, ph, lin, cyc, lerp, cl, arc, path } = k;
  const def = P.def;
  const wave = (x0, x1, y, A, lam, phase, col, w) => path((g) => { for (let x = x0; x <= x1; x += 0.8) { const yy = y - A * Math.sin((x - x0) / lam * Math.PI * 2 - phase); x === x0 ? g.moveTo(x, yy) : g.lineTo(x, yy); } }, col || C.blue, w || 0.8);
  const ray = (pts, col, q) => { // a ray along the points, drawn up to fraction q of its length, with a head where it stops
    let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let left = L * cl(q == null ? 1 : q);
    for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / seg[i - 1]), [a, b] = [pts[i - 1], pts[i]], x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
      if (f < 1 || i === pts.length - 1) arrow(a[0], a[1], x, y, col || C.yellow, 0.7, 2); else line(a[0], a[1], x, y, col || C.yellow, 0.7); left -= seg[i - 1]; }
  };
  const wire = (pts, col) => poly(pts, null, col || C.ink, 0.6, true);
  const flow = (pts, t, n, col, speed) => { // dots running round a circuit
    let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { seg.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); L += seg[i - 1]; }
    for (let j = 0; j < n; j++) { let d = ((t * (speed || 12) + j * L / n) % L + L) % L; for (let i = 1; i < pts.length; i++) { if (d <= seg[i - 1]) { const f = d / seg[i - 1]; circ(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f, 0.8, col || C.yellow); break; } d -= seg[i - 1]; } }
  };
  const resistor = (x, y, vert, lbl) => { if (vert) rect(x - 2, y - 5, 4, 10, '#0d0d0f', C.ink, 0.6); else rect(x - 5, y - 2, 10, 4, '#0d0d0f', C.ink, 0.6); if (lbl) text(lbl, x, vert ? y : y - 5, C.soft, 2.8); };
  const magnet = (x, y, w, h, rot) => at(x, y, rot || 0, () => { rect(-w / 2, -h / 2, w / 2, h, 'rgba(255,143,138,.85)'); rect(0, -h / 2, w / 2, h, 'rgba(127,180,255,.85)'); text('N', -w / 4, 0, '#000', h * 0.55, 'center', 700); text('S', w / 4, 0, '#000', h * 0.55, 'center', 700); });
  const sun = (x, y, r) => circ(x, y, r, 'rgba(255,211,107,.9)');

  /* ================= waves ================= */
  def('slinky', /transverse|longitudinal|slinky|compressions?|rarefactions?|vibrat\w+ (at right angles|along|parallel)/, (t) => {
    text('transverse', 50, 8, C.ink, 3.6, 'center', 600); wave(8, 92, 26, 8, 28, t * 4, C.blue, 0.8);
    const mx = 36; circ(mx, 26 - 8 * Math.sin((mx - 8) / 28 * Math.PI * 2 - t * 4), 1.6, C.orange); arrow(mx + 4, 22, mx + 4, 30, C.orange, 0.4, 1.4); arrow(mx + 4, 30, mx + 4, 22, C.orange, 0.4, 1.4);
    text('the coils move up and down; the wave moves along', 50, 42, C.soft, 2.9);
    text('longitudinal', 50, 54, C.ink, 3.6, 'center', 600);
    for (let i = 0; i < 46; i++) { const x0 = 8 + i * 1.85, x = x0 + 2.2 * Math.sin(x0 / 22 * Math.PI * 2 - t * 4); line(x, 64, x, 76, i === 15 ? C.orange : C.blue, i === 15 ? 0.7 : 0.4); }
    text('compression', 8 + 0.25 * 22 + (t * 4 / (Math.PI * 2) * 22) % 22, 82, C.soft, 2.6);
    text('the coils move back and forth along the wave', 50, 92, C.soft, 2.9);
  });

  def('ripple', /ripple tank|diffract|gap|spread(s)? out (as|after|through)|edge of a barrier|plane waves?/, (t) => {
    rect(4, 4, 92, 92, 'rgba(90,160,255,.1)', C.faint, 0.4, 2);
    const ph0 = (t * 8) % 10;
    for (let i = 0; i < 4; i++) { const x = 8 + i * 10 + ph0; if (x < 46) line(x, 8, x, 92, C.blue, 0.7); }
    rect(46, 4, 3, 38, C.ink); rect(46, 58, 3, 38, C.ink);
    for (let i = 0; i < 5; i++) { const r = i * 10 + ph0; if (r > 2 && r < 46) arc(49, 50, r, -1.3, 1.3, C.blue, 0.7); }
    text('waves spread out after the gap', 72, 96, C.soft, 2.9);
  });

  def('vfl', /v ?= ?f ?λ|v ?= ?fλ|frequency (is|=|of)|wavelength|amplitude|crests?|troughs?|wave ?speed|hertz|\bhz\b|wavefronts?|period of (a|the) wave/, (t) => {
    wave(6, 94, 46, 14, 30, t * 3, C.blue, 0.9); line(6, 46, 94, 46, C.faint, 0.4, [1, 1]);
    const pk = 6 + 7.5 + ((t * 3) / (Math.PI * 2)) * 30 % 30;
    alpha(ph(t, 0.4, 1.2), () => { line(pk, 28, pk + 30, 28, C.orange, 0.5); line(pk, 25, pk, 31, C.orange, 0.5); line(pk + 30, 25, pk + 30, 31, C.orange, 0.5); text('wavelength λ', pk + 15, 23, C.orange, 3.2); });
    alpha(ph(t, 1.4, 2.2), () => { arrow(10, 46, 10, 32.5, C.green, 0.5, 1.6); text('amplitude', 12, 38, C.green, 3, 'left'); });
    alpha(ph(t, 2.4, 3.2), () => { rect(18, 70, 64, 20, 'rgba(255,255,255,.04)', C.faint, 0.4, 2); text('wave speed = frequency × wavelength', 50, 76, C.soft, 3.1); text('v = f λ', 50, 84, C.ink, 4.4, 'center', 600); });
  });

  /* ================= light ================= */
  def('tir', /total internal reflection|critical angle|optical fib|endoscope/, (t, s) => {
    if (/fib|endoscope/.test(s)) {
      path((g) => { g.moveTo(4, 40); g.bezierCurveTo(40, 40, 50, 70, 96, 64); }, 'rgba(127,180,255,.5)', 14); path((g) => { g.moveTo(4, 40); g.bezierCurveTo(40, 40, 50, 70, 96, 64); }, 'rgba(10,10,12,.9)', 11);
      const q = cyc(t, 3); const pts = [[4, 40], [22, 45], [38, 36], [52, 56], [66, 66], [82, 58], [96, 64]]; ray(pts, C.yellow, q);
      text('the light reflects off the inside wall again and again', 50, 90, C.ink, 3.1); return;
    }
    rect(10, 50, 80, 40, 'rgba(160,200,255,.14)', C.soft, 0.4); text('glass', 82, 85, C.soft, 3); line(50, 30, 50, 90, C.faint, 0.4, [1, 1]);
    const a = lerp(0.3, 0.95, cyc(t, 6)), crit = 0.73, L = 34, sx = 50 - Math.sin(a) * L, sy = 50 + Math.cos(a) * L;
    ray([[sx, sy], [50, 50]], C.yellow);
    if (a < crit) { const r = Math.asin(Math.min(1, 1.5 * Math.sin(a))); ray([[50, 50], [50 + Math.sin(r) * 34, 50 - Math.cos(r) * 34]], C.yellow); alpha(0.35, () => ray([[50, 50], [50 + Math.sin(a) * 30, 50 + Math.cos(a) * 30]], C.yellow)); text('refracts out', 72, 20, C.yellow, 3.2); }
    else { ray([[50, 50], [50 + Math.sin(a) * L, 50 + Math.cos(a) * L]], C.yellow); text('past the critical angle: all reflected', 50, 20, C.green, 3.4); }
    text('angle ' + Math.round(a * 57.3) + '° (critical 42°)', 50, 96, C.soft, 3);
  });

  def('mirror', /mirror|reflect(s|ion|ed)?|angle of incidence (equals|=)|normal line/, (t) => {
    line(14, 70, 86, 70, C.metal, 1.4); for (let x = 16; x < 86; x += 4) line(x, 70, x - 2, 73, C.faint, 0.4);
    line(50, 20, 50, 70, C.soft, 0.4, [1.2, 1]); text('normal', 50, 16, C.soft, 3);
    const q = cyc(t, 4); ray([[18, 32], [50, 70], [82, 32]], C.yellow, q * 1.2);
    alpha(q > 0.5 ? 1 : 0, () => { arc(50, 70, 12, -Math.PI / 2 - 0.7, -Math.PI / 2, C.orange, 0.5); arc(50, 70, 12, -Math.PI / 2, -Math.PI / 2 + 0.7, C.green, 0.5); text('i', 44, 54, C.orange, 3.6); text('r', 56, 54, C.green, 3.6); text('angle i = angle r', 50, 86, C.ink, 3.8, 'center', 600); });
  });

  def('prism', /prism|dispersion|spectrum of (colours|light)|rainbow|white light (is )?(split|made)/, (t) => {
    poly([[50, 22], [30, 74], [70, 74]], 'rgba(160,200,255,.12)', C.soft, 0.5);
    const q = ph(cyc(t, 5), 0, 0.5); ray([[6, 52], [40, 48]], '#fff', q * 2);
    const cols = ['#ff6b6b', '#ffb86b', '#ffd36b', '#86e3b6', '#7fb4ff', '#9b8cff', '#c49bff'];
    if (q > 0.5) cols.forEach((c2, i) => { const f = (q - 0.5) * 2; ray([[40, 48], [60, 52 + i * 1.2], [94, 58 + i * 4.4]], c2, f); });
    text('white light splits: violet bends the most', 50, 92, C.ink, 3.2);
  });

  def('lens', /converging lens|diverging lens|lens(es)?\b|focal (length|point)|principal focus|real image|virtual image|magnif/, (t) => {
    line(6, 50, 94, 50, C.faint, 0.4); path((g) => { g.moveTo(50, 22); g.quadraticCurveTo(57, 50, 50, 78); g.quadraticCurveTo(43, 50, 50, 22); }, C.blue, 0.6);
    circ(64, 50, 1, C.orange); circ(36, 50, 1, C.orange); text('F', 64, 55, C.orange, 3); text('F', 36, 55, C.orange, 3);
    const q = cyc(t, 4); line(20, 50, 20, 36, C.green, 1); poly([[18, 38], [20, 34], [22, 38]], C.green);
    ray([[20, 36], [50, 36], [88, 74]], C.yellow, q); ray([[20, 36], [50, 50], [88, 72.7]], C.yellow, q);
    alpha(q > 0.8 ? 1 : 0, () => { line(77, 50, 77, 66, C.green, 1); poly([[75, 64], [77, 68], [79, 64]], C.green); text('real, upside-down image', 77, 82, C.green, 3); });
    text('object', 20, 30, C.green, 3);
  });

  def('eyesight', /short.?sight|long.?sight|retina|corrective|glasses|spectacles/, (t, s) => {
    const short = !/long/.test(s), glasses = cyc(t, 6) > 0.5, F = glasses ? 80 : short ? 70 : 90;
    circ(60, 50, 20, 'rgba(255,255,255,.03)', C.soft, 0.6); path((g) => { g.moveTo(42, 40); g.quadraticCurveTo(46, 50, 42, 60); g.quadraticCurveTo(38, 50, 42, 40); }, C.blue, 0.6);
    arc(60, 50, 20, -0.9, 0.9, C.red, 1); text('retina', 84, 36, C.red, 3, 'left');
    if (glasses) path((g) => { if (short) { g.moveTo(21, 38); g.quadraticCurveTo(25, 50, 21, 62); g.lineTo(28, 62); g.quadraticCurveTo(24, 50, 28, 38); g.closePath(); } else { g.moveTo(25, 38); g.quadraticCurveTo(30, 50, 25, 62); g.quadraticCurveTo(20, 50, 25, 38); } }, C.green, 0.6);
    [42, 58].forEach((y) => { const end = [80, y + (50 - y) * (80 - 42) / (F - 42)]; ray(F < 80 ? [[6, y], [42, y], [F, 50], end] : [[6, y], [42, y], end], C.yellow); });
    text(short ? 'short sight: the light focuses before the retina' : 'long sight: the light would focus behind the retina', 50, 10, C.ink, 3.1);
    if (glasses) text(short ? 'a diverging lens moves the focus back' : 'a converging lens brings the focus forward', 50, 92, C.green, 3.2);
  });

  def('refract', /refract|glass block|bends? (towards|away from) the normal|refractive index|snell|slows? down (in|when it enters)|n ?= ?sin/, (t) => {
    rect(30, 34, 40, 34, 'rgba(160,200,255,.14)', C.soft, 0.5); text('glass', 64, 64, C.soft, 3);
    const q = cyc(t, 4) * 1.15; line(38, 22, 38, 46, C.faint, 0.4, [1, 1]); line(56, 56, 56, 80, C.faint, 0.4, [1, 1]);
    ray([[16, 18], [38, 34], [50, 68], [72, 84]], C.yellow, q);
    alpha(q > 0.4 ? 1 : 0, () => text('bends towards the normal (slows down)', 50, 28, C.ink, 2.9));
    alpha(q > 0.8 ? 1 : 0, () => text('and away again as it leaves', 50, 92, C.ink, 2.9));
  });

  def('emspec', /electromagnetic (spectrum|waves?|radiation)|radio waves|microwaves?|ultraviolet|visible light|em (waves|spectrum)/, (t) => {
    const names = ['radio', 'micro', 'IR', 'visible', 'UV', 'X-ray', 'gamma'], cols = [C.red, C.orange, '#ff8f8a', C.yellow, C.purple, C.blue, C.green];
    names.forEach((n, i) => { const x = 8 + i * 13; alpha(ph(t, i * 0.3, i * 0.3 + 0.5), () => { rect(x, 50, 12, 10, i === 3 ? 'rgba(255,211,107,.3)' : 'rgba(255,255,255,.05)', cols[i], 0.4, 1); text(n, x + 6, 55, C.ink, 2.8); }); });
    path((g) => { for (let x = 8; x <= 92; x += 0.4) { const f = (x - 8) / 84, lam = 18 * Math.pow(0.08, f); const y = 32 - 6 * Math.sin((x * 6) / lam - t * 3); x === 8 ? g.moveTo(x, y) : g.lineTo(x, y); } }, C.blue, 0.5);
    arrow(14, 70, 86, 70, C.soft, 0.5, 2); text('shorter wavelength, higher frequency, more energy →', 50, 76, C.soft, 2.8);
    text('all travel at 3 × 10⁸ m/s in a vacuum', 50, 88, C.ink, 3.3);
  });

  /* ================= sound ================= */
  def('belljar', /bell jar|vacuum (pump|jar)|needs? a medium|cannot travel through (a )?vacuum|sound .{0,20}vacuum/, (t) => {
    const p = ph(cyc(t, 8), 0.2, 0.7);
    path((g) => { g.moveTo(30, 80); g.lineTo(30, 30); g.quadraticCurveTo(50, 10, 70, 30); g.lineTo(70, 80); }, C.soft, 0.6); line(24, 80, 76, 80, C.ink, 1);
    circ(50, 50, 6, C.yellow); line(50, 30, 50, 44, C.soft, 0.4);
    for (let i = 0; i < 3; i++) { const r = 8 + ((t * 10 + i * 8) % 24); arc(50, 50, r, -0.6, 0.6, `rgba(127,180,255,${(1 - p) * (1 - r / 32)})`, 0.6); arc(50, 50, r, Math.PI - 0.6, Math.PI + 0.6, `rgba(127,180,255,${(1 - p) * (1 - r / 32)})`, 0.6); }
    const R = k.seeded(5); for (let i = 0; i < Math.round(30 * (1 - p)); i++) circ(34 + R() * 32, 30 + R() * 48, 0.5, C.faint);
    line(70, 76, 88, 76, C.ink, 0.6); text('to pump', 88, 72, C.soft, 2.8);
    text(p < 0.5 ? 'air in the jar: we hear the bell' : 'air pumped out: silence, though the bell still rings', 50, 92, C.ink, 3);
  });

  def('echo', /echo|sonar|reflected sound|ultrasound|depth of the sea|distance = speed × time ÷ 2/, (t) => {
    rect(4, 30, 92, 60, 'rgba(90,160,255,.16)'); line(4, 30, 96, 30, C.blue, 0.5);
    poly([[30, 30], [34, 24], [56, 24], [62, 30]], 'rgba(255,255,255,.12)', C.ink, 0.5);
    for (let x = 4; x < 96; x += 6) circ(x + 3, 88, 3, 'rgba(200,149,90,.3)'); line(4, 86, 96, 86, C.wood, 0.6);
    const q = cyc(t, 3); const y = q < 0.5 ? lerp(32, 85, q * 2) : lerp(85, 32, (q - 0.5) * 2);
    arc(46, y, 6, 0.2, Math.PI - 0.2, q < 0.5 ? C.yellow : C.orange, 0.7);
    text(q < 0.5 ? 'pulse goes down' : 'echo comes back', 70, 50, q < 0.5 ? C.yellow : C.orange, 3.2);
    text('depth = speed × time ÷ 2 (there and back)', 50, 14, C.ink, 3.3);
  });

  def('pitch', /pitch|loud(er|ness)?|quiet(er)?|oscilloscope|audible|20 ?hz|20 ?000|high.frequency sound|low.frequency/, (t) => {
    [['quiet, low', 22, 5, 26], ['loud, low', 46, 12, 26], ['quiet, high', 70, 5, 10]].forEach(([n, y, A, lam], i) => alpha(ph(t, i * 0.7, i * 0.7 + 0.6), () => { rect(8, y - 10, 70, 20, '#0b120d', 'rgba(134,227,182,.3)', 0.4, 1); wave(10, 76, y, A * 0.75, lam, t * 4, C.green, 0.6); text(n, 82, y, C.ink, 3, 'left'); }));
    text('taller: louder.  squeezed: higher pitch', 50, 94, C.soft, 3);
  });

  def('speaker', /sound waves?|loudspeaker|speed of sound|vibrating (object|source)|air particles|sound travels/, (t) => {
    rect(10, 40, 8, 20, '#222', C.ink, 0.5); poly([[18, 40], [26, 30], [26, 70], [18, 60]], 'rgba(255,255,255,.08)', C.ink, 0.5);
    const cone = 26 + Math.sin(t * 10) * 1.2; line(cone, 30, cone, 70, C.ink, 0.8);
    const R = k.seeded(4); for (let i = 0; i < 140; i++) { const x0 = 30 + R() * 66, y = 28 + R() * 44; const x = x0 + 1.8 * Math.sin(x0 / 14 * Math.PI * 2 - t * 10); circ(x, y, 0.55, C.blue); }
    text('the air particles only move back and forth; the sound moves on', 50, 86, C.ink, 2.9);
    text('about 340 m/s in air', 50, 93, C.soft, 3);
  });

  /* ================= electricity ================= */
  def('charge', /static|charged by friction|rub(bed|bing)?|electrons? (are )?transferred|polythene|acetate|attract(s|ion)?|repel(s|led)?|like charges|unlike charges|electric field/, (t, s) => {
    if (/like charges|repel|unlike|attract/.test(s) && !/rub/.test(s)) {
      const p = 0.5 - 0.5 * Math.cos(t * 1.2);
      [[24, 'like charges repel', 1], [64, 'unlike charges attract', -1]].forEach(([y, lbl, sgn]) => { const gap = sgn > 0 ? 14 + p * 8 : 14 - p * 6;
        circ(50 - gap, y, 5, 'rgba(255,143,138,.3)', C.red, 0.6); text('+', 50 - gap, y, C.red, 5, 'center', 700);
        circ(50 + gap, y, 5, sgn > 0 ? 'rgba(255,143,138,.3)' : 'rgba(127,180,255,.3)', sgn > 0 ? C.red : C.blue, 0.6); text(sgn > 0 ? '+' : '−', 50 + gap, y, sgn > 0 ? C.red : C.blue, 5, 'center', 700);
        text(lbl, 50, y + 11, C.ink, 3.2); });
      return;
    }
    const p = cyc(t, 6), rub = Math.sin(t * 9) * 5 * (p < 0.5 ? 1 : 0);
    rect(20, 44, 50, 8, 'rgba(255,255,255,.18)', C.ink, 0.5, 4); text('polythene rod', 45, 40, C.soft, 3);
    rect(40 + rub, 52, 18, 12, 'rgba(200,149,90,.45)', C.wood, 0.4, 2); text('cloth', 49 + rub, 70, C.wood, 3);
    const n = Math.floor(8 * ph(p, 0.05, 0.45)); for (let i = 0; i < n; i++) text('−', 24 + i * 5.6, 48, C.blue, 4, 'center', 700);
    for (let i = 0; i < n; i++) text('+', 42 + (i % 4) * 4 + rub, 58 + Math.floor(i / 4) * 4, C.red, 3.4, 'center', 700);
    text('rubbing moves electrons from the cloth to the rod', 50, 86, C.ink, 3); text('only electrons move', 50, 92, C.soft, 3);
  });

  def('ohm', /ohm.s law|i.v (graph|characteristic)|v ?= ?ir|v ?= ?i ?r|resistance (is|=|of)|resistors?|ohms?\b|filament lamp|thermistor|ldr|light.dependent/, (t, s) => {
    const kind = /filament|lamp/.test(s) ? 'lamp' : /diode/.test(s) ? 'diode' : 'ohm';
    const x0 = 50, y0 = 50, f = kind === 'lamp' ? (x) => Math.sign(x) * Math.pow(Math.abs(x), 0.55) * 0.9 : kind === 'diode' ? (x) => (x > 0.35 ? (x - 0.35) * 2.2 : 0) : (x) => x * 0.8;
    arrow(8, y0, 92, y0, C.soft, 0.4, 1.6); arrow(x0, 92, x0, 8, C.soft, 0.4, 1.6); text('V', 92, y0 + 4, C.soft, 3); text('I', x0 + 3, 9, C.soft, 3);
    const q = ph(t, 0.2, 2.6); path((g) => { for (let i = 0; i <= 80 * q; i++) { const x = -1 + i / 40, y = cl(f(x), -1, 1); i ? g.lineTo(x0 + x * 40, y0 - y * 40) : g.moveTo(x0 + x * 40, y0 - y * 40); } }, C.orange, 0.9);
    text(kind === 'lamp' ? 'filament lamp: hotter, more resistance, it curves' : kind === 'diode' ? 'diode: current one way only' : 'resistor: straight line, V = I R', 50, 96, C.ink, 3.2);
  });

  def('series', /in series|series circuit|same current (everywhere|through)|voltages? (add|share)|potential differences? (add|share)/, (t) => {
    const pts = [[14, 30], [86, 30], [86, 74], [14, 74], [14, 30]]; wire(pts); flow(pts, t, 14);
    rect(10, 46, 8, 12, '#0b0b0d'); k.cell(14, 52, 10); text('6 V', 8, 52, C.ink, 3, 'right');
    k.lamp(40, 30, 0.8, 4); k.lamp(66, 30, 0.8, 4);
    k.meter(50, 74, 'A', '0.2 A', C.blue);
    text('3 V', 40, 22, C.green, 3.2); text('3 V', 66, 22, C.green, 3.2);
    text('one path: the same current everywhere; the 6 V is shared', 50, 92, C.ink, 3);
  });

  def('parallel', /in parallel|parallel circuit|branch(es)?|junction|currents? (add|split)|splits? (up )?at/, (t) => {
    wire([[14, 20], [86, 20], [86, 74], [14, 74], [14, 20]]); wire([[30, 20], [30, 74]]); wire([[50, 20], [50, 74]]);
    flow([[86, 74], [14, 74], [14, 20], [30, 20], [30, 74], [86, 74]], t, 6, C.yellow, 10);
    flow([[14, 20], [50, 20], [50, 74]], t, 4, C.yellow, 10); flow([[14, 20], [86, 20], [86, 74]], t, 4, C.yellow, 10);
    rect(10, 42, 8, 12, '#0b0b0d'); k.cell(14, 48, 10);
    k.lamp(50, 48, 0.85, 4); k.lamp(86, 48, 0.85, 4);
    text('2 A', 22, 16, C.blue, 3.2); text('1 A', 54, 36, C.blue, 3, 'left'); text('1 A', 90, 36, C.blue, 3, 'left');
    text('the current splits at a junction and joins again', 50, 88, C.ink, 3); text('each branch gets the full voltage', 50, 94, C.soft, 3);
  });

  def('voltmeter', /voltmeter|potential difference|p\.?d\.?\b|volts?\b|emf|e\.m\.f|energy per (unit )?charge|cells? and batter/, (t) => {
    const pts = [[16, 34], [84, 34], [84, 70], [16, 70], [16, 34]]; wire(pts); flow(pts, t, 12);
    rect(12, 46, 8, 12, '#0b0b0d'); k.cell(16, 52, 10); resistor(50, 34, false);
    wire([[42, 34], [42, 16], [46, 16]]); wire([[54, 16], [58, 16], [58, 34]]); k.meter(50, 16, 'V', null, C.green); text('6 V', 64, 14, C.green, 3.4, 'left');
    text('a voltmeter goes across (in parallel with) the part', 50, 84, C.ink, 3); text('it measures the energy each coulomb gives up', 50, 90, C.soft, 2.9);
  });

  def('current', /electric current|ammeter|amperes?|amps?\b|flow of charge|coulombs?|q ?= ?it|electrons? (flow|move|drift)|conventional current/, (t) => {
    const pts = [[16, 30], [84, 30], [84, 72], [16, 72], [16, 30]]; wire(pts); flow(pts, -t, 18, C.blue, 9);
    rect(12, 44, 8, 12, '#0b0b0d'); k.cell(16, 50, 10); k.lamp(84, 51, 0.9, 4.4); k.meter(50, 30, 'A', '0.5 A', C.blue);
    arrow(36, 24, 46, 24, C.orange, 0.6, 1.8); text('conventional current: + to −', 30, 18, C.orange, 2.8);
    arrow(60, 78, 50, 78, C.blue, 0.6, 1.8); text('electrons flow the other way', 66, 84, C.blue, 2.8);
    text('an ammeter goes in the loop (in series)', 50, 94, C.ink, 3);
  });

  def('kwh', /kilowatt.?hours?|kwh|electricity bill|cost of (using|running)|units? of electricity|e ?= ?pt|p ?= ?iv|power (rating|of the)/, (t) => {
    rect(14, 38, 26, 34, 'rgba(255,255,255,.08)', C.ink, 0.6, 3); rect(18, 30, 18, 8, '#333', C.soft, 0.4, 2); line(40, 46, 48, 42, C.ink, 0.8);
    for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.4, 1.6); circ(24 + i * 3, 30 - q * 14, 1 + q * 2, `rgba(255,255,255,${0.4 * (1 - q)})`); }
    text('2 kW kettle', 27, 80, C.ink, 3.2);
    rect(54, 30, 40, 16, '#0d0d0f', C.ink, 0.5, 2); const h = cl(t / 6) * 0.5; text((2 * h).toFixed(2) + ' kWh', 74, 38, C.yellow, 4.2, 'center', 600);
    text('on for ' + Math.round(h * 60) + ' min', 74, 54, C.soft, 3);
    alpha(ph(t, 6, 7), () => { rect(52, 62, 44, 18, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('2 kW × 0.5 h = 1 kWh', 74, 68, C.green, 3.2); text('× 30p = 30p', 74, 75, C.green, 3.2); });
  });

  def('plug', /plug|fuse|earth wire|live wire|neutral|circuit breaker|double insulat|mains (electricity|supply)|electric shock/, (t) => {
    rect(20, 20, 60, 62, 'rgba(255,255,255,.04)', C.ink, 0.6, 6);
    path((g) => { g.moveTo(50, 82); g.lineTo(50, 66); g.quadraticCurveTo(50, 40, 50, 30); }, '#86e3b6', 1.4); path((g) => { g.moveTo(50, 30); g.lineTo(50, 22); }, '#ffd36b', 1.4); text('earth (green/yellow)', 52, 26, C.green, 2.8, 'left');
    path((g) => { g.moveTo(44, 82); g.lineTo(44, 70); g.quadraticCurveTo(30, 60, 30, 52); }, '#3b7bff', 1.4); text('neutral (blue)', 24, 50, C.blue, 2.8, 'right');
    path((g) => { g.moveTo(56, 82); g.lineTo(56, 70); g.quadraticCurveTo(68, 62, 68, 56); }, '#a0602a', 1.4); text('live (brown)', 76, 66, C.wood, 2.8, 'left');
    const blow = cyc(t, 6) > 0.6; rect(64, 40, 8, 16, blow ? 'rgba(255,143,138,.3)' : 'rgba(255,255,255,.1)', C.ink, 0.5, 2); text('fuse', 80, 46, C.ink, 2.8, 'left');
    if (blow) { line(66, 47, 70, 49, C.red, 0.6); text('too much current: the fuse melts and cuts the live wire', 50, 94, C.red, 2.8); } else text('the fuse sits in the live wire', 50, 94, C.ink, 3);
  });

  def('divider', /potential divider|potentiometer|variable resistor|rheostat|sensing circuit/, (t) => {
    wire([[20, 14], [20, 86]]); wire([[20, 14], [60, 14]]); wire([[20, 86], [60, 86]]); wire([[60, 14], [60, 24]]); wire([[60, 76], [60, 86]]);
    rect(12, 44, 16, 10, '#0b0b0d'); k.cell(20, 49, 10); text('6 V', 8, 49, C.ink, 3, 'right');
    resistor(60, 34, true, ''); text('R1', 66, 34, C.soft, 3, 'left'); wire([[60, 39], [60, 61]]);
    const r2 = 1 + Math.sin(t * 0.9) * 0.8; resistor(60, 66, true, ''); line(54, 72, 66, 60, C.orange, 0.5); text('R2', 66, 66, C.soft, 3, 'left');
    const vout = 6 * r2 / (1 + r2); wire([[60, 50], [80, 50]]); wire([[60, 86], [80, 86]]); k.meter(80, 68, 'V', vout.toFixed(1) + ' V', C.green);
    text('bigger share of the resistance, bigger share of the voltage', 50, 96, C.ink, 2.9);
  });

  def('acdc', /alternating|direct current|\ba\.?c\.?\b|\bd\.?c\.?\b|50 hz|changes direction/, (t) => {
    text('direct current', 26, 14, C.ink, 3.4, 'center', 600); text('alternating current', 74, 14, C.ink, 3.4, 'center', 600);
    line(6, 50, 46, 50, C.faint, 0.4); line(54, 50, 94, 50, C.faint, 0.4);
    path((g) => { g.moveTo(6, 34); g.lineTo(46, 34); }, C.blue, 0.8); wave(54, 94, 50, 16, 20, t * 4, C.orange, 0.8);
    text('one way, steady', 26, 70, C.soft, 3); text('back and forth, 50 times a second', 74, 70, C.soft, 3);
  });

  /* ================= magnetism and electromagnetism ================= */
  def('transformer', /transformers?|step.up|step.down|national grid|turns ratio|vp ?\/ ?vs|high voltage(s)? (for|to reduce)|transmission/, (t, s) => {
    if (/grid|transmission|pylon/.test(s)) {
      rect(4, 50, 14, 20, 'rgba(255,255,255,.06)', C.ink, 0.5); text('power station', 11, 76, C.soft, 2.6);
      [[24, 'step up'], [72, 'step down']].forEach(([x, n]) => { rect(x - 4, 52, 8, 14, 'rgba(127,180,255,.2)', C.blue, 0.5); text(n, x, 72, C.blue, 2.6); });
      [38, 56].forEach((x) => { line(x, 70, x - 4, 40, C.soft, 0.5); line(x, 70, x + 4, 40, C.soft, 0.5); line(x - 6, 44, x + 6, 44, C.soft, 0.5); });
      line(28, 56, 76, 56, C.faint, 0.4); path((g) => { g.moveTo(28, 50); g.quadraticCurveTo(47, 56, 68, 50); }, C.ink, 0.4);
      for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.25, 1); circ(lerp(28, 68, q), 50 + Math.sin(q * Math.PI) * 3, 0.8, C.yellow); }
      text('400 000 V: small current, little heat lost', 48, 30, C.ink, 3); rect(86, 54, 10, 12, 'rgba(255,255,255,.06)', C.ink, 0.5); text('homes 230 V', 91, 72, C.soft, 2.6); return;
    }
    rect(30, 26, 40, 48, null, C.metal, 4);
    for (let i = 0; i < 5; i++) line(24, 34 + i * 8, 36, 36 + i * 8, C.orange, 1);
    for (let i = 0; i < 10; i++) line(64, 30 + i * 4, 76, 32 + i * 4, C.green, 0.8);
    wave(4, 22, 50, 6, 18, t * 4, C.orange, 0.6); wave(78, 96, 50, 12, 18, t * 4, C.green, 0.6);
    text('100 turns', 30, 20, C.orange, 3); text('200 turns', 70, 20, C.green, 3); text('230 V', 12, 64, C.orange, 3); text('460 V', 88, 70, C.green, 3);
    text('Vp / Vs = Np / Ns', 50, 88, C.ink, 4, 'center', 600); text('it works only with a.c.', 50, 95, C.soft, 3);
  });

  def('induction', /induc(ed|tion)|generator effect|dynamo|electromagnetic induction|magnet (is )?(moved|pushed) into|cuts? (the )?field lines|faraday|lenz/, (t) => {
    for (let i = 0; i < 7; i++) path((g) => { g.ellipse(48 + i * 4, 50, 2.4, 10, 0, 0, Math.PI * 2); }, C.orange, 0.9);
    const x = 26 + Math.sin(t * 1.6) * 16, v = Math.cos(t * 1.6);
    magnet(x - 4, 50, 22, 8);
    wire([[48, 60], [48, 80], [60, 80]]); wire([[72, 60], [72, 80], [62, 80]]);
    at(60, 80, 0, () => { circ(0, 0, 7, '#0d0d0f', C.ink, 0.6); line(0, 3, v * 5, -4, C.green, 0.6); });
    text(Math.abs(v) < 0.2 ? 'magnet still: no current' : 'moving magnet: a current is induced', 50, 14, C.ink, 3.2);
    text('faster: bigger; the other way: reversed', 50, 94, C.soft, 3);
  });

  def('motor', /motor effect|electric motor|commutator|split.ring|fleming|left.hand rule|force on a (current|wire)|bil|f ?= ?bil|catapult field|coil (turns|rotates|spins)/, (t, s) => {
    if (/coil|motor|commutator|split/.test(s)) {
      rect(6, 30, 14, 40, 'rgba(255,143,138,.8)'); rect(80, 30, 14, 40, 'rgba(127,180,255,.8)'); text('N', 13, 50, '#000', 5, 'center', 700); text('S', 87, 50, '#000', 5, 'center', 700);
      const a = t * 2.4, w = 26 * Math.cos(a); poly([[50 - w, 34], [50 + w, 34], [50 + w, 66], [50 - w, 66]], null, C.orange, 1);
      arrow(50 - w, 40, 50 - w, 40 + (Math.cos(a) > 0 ? -1 : 1) * 10, C.green, 0.7, 1.8); arrow(50 + w, 60, 50 + w, 60 + (Math.cos(a) > 0 ? 1 : -1) * 10, C.green, 0.7, 1.8);
      text('forces on the two sides turn the coil', 50, 84, C.ink, 3); text('the commutator flips the current every half turn', 50, 91, C.soft, 2.8); return;
    }
    rect(10, 26, 26, 48, 'rgba(255,143,138,.8)'); rect(64, 26, 26, 48, 'rgba(127,180,255,.8)'); text('N', 23, 50, '#000', 5, 'center', 700); text('S', 77, 50, '#000', 5, 'center', 700);
    for (let y = 32; y <= 68; y += 9) arrow(36, y, 64, y, 'rgba(255,255,255,.3)', 0.4, 1.4);
    const jump = Math.max(0, Math.sin(t * 2)) * 10; circ(50, 50 - jump, 3, '#0d0d0f', C.orange, 0.8); circ(50, 50 - jump, 0.8, C.orange);
    arrow(56, 50 - jump, 56, 36 - jump, C.green, 0.9, 2); text('force', 60, 34 - jump, C.green, 3, 'left');
    text('current out of the page, field N → S: the wire is pushed up', 50, 88, C.ink, 2.8); text('F = B I L', 50, 95, C.soft, 3.2);
  });

  def('solenoid', /solenoid|electromagnet|coil of wire|iron core|relay|electric bell|magnetic field (around|of) a (wire|current)|right.hand grip/, (t, s) => {
    if (/around a (straight )?wire|straight wire|grip/.test(s)) {
      circ(50, 50, 3, '#0d0d0f', C.orange, 0.8); circ(50, 50, 0.9, C.orange); text('current out of the page', 50, 92, C.orange, 3);
      for (let r = 10; r <= 34; r += 8) { arc(50, 50, r, 0, Math.PI * 2, C.faint, 0.5); const a = -t * 0.8 + r; arrow(50 + Math.cos(a) * r, 50 + Math.sin(a) * r, 50 + Math.cos(a - 0.2) * r, 50 + Math.sin(a - 0.2) * r, C.blue, 0.6, 1.8); }
      text('circles round the wire', 50, 8, C.blue, 3.2); return;
    }
    rect(28, 42, 44, 16, 'rgba(185,194,207,.3)', C.metal, 0.4, 1); text('iron core', 50, 50, C.soft, 2.6);
    for (let i = 0; i < 10; i++) path((g) => g.ellipse(30 + i * 4.4, 50, 2, 11, 0, 0, Math.PI * 2), C.orange, 0.8);
    const on = cyc(t, 6) < 0.6;
    if (on) { for (let r = 1; r <= 3; r++) path((g) => g.ellipse(50, 50, 24 + r * 6, 8 + r * 7, 0, 0, Math.PI * 2), 'rgba(127,180,255,.4)', 0.5); text('N', 78, 50, C.red, 4, 'center', 700); text('S', 22, 50, C.blue, 4, 'center', 700); }
    const clipY = on ? 64 : 84; rect(46, clipY, 8, 3, C.metal); text(on ? 'switch on: it picks up the clip' : 'switch off: it drops it', 50, 94, on ? C.green : C.soft, 3.2);
  });

  def('magnet', /magnets?\b|magnetic (field|poles?|materials?|lines)|north pole|south pole|compass(es)?|field lines|induced magnetism|soft iron/, (t) => {
    magnet(50, 50, 30, 10);
    for (let i = 1; i <= 3; i++) { const h = 8 + i * 9; path((g) => { g.moveTo(36, 48); g.bezierCurveTo(30, 48 - h * 1.6, 70, 48 - h * 1.6, 64, 48); }, 'rgba(255,255,255,.28)', 0.5); path((g) => { g.moveTo(36, 52); g.bezierCurveTo(30, 52 + h * 1.6, 70, 52 + h * 1.6, 64, 52); }, 'rgba(255,255,255,.28)', 0.5); }
    const field = (x, y) => { let bx = 0, by = 0; [[38, 1], [62, -1]].forEach(([px, q]) => { const dx = x - px, dy = y - 50, r3 = Math.pow(dx * dx + dy * dy, 1.5); bx += q * dx / r3; by += q * dy / r3; }); return Math.atan2(by, bx); };
    [[20, 30], [50, 22], [80, 30], [20, 70], [50, 78], [80, 70], [12, 50], [88, 50]].forEach(([x, y], i) => {
      const a = field(x, y) + 1.2 * Math.exp(-t * 1.2) * Math.sin(t * 5 + i * 1.7);
      at(x, y, a, () => { circ(0, 0, 4, '#0d0d0f', C.soft, 0.4); poly([[3.2, 0], [0, -0.9], [0, 0.9]], C.red); poly([[-3.2, 0], [0, -0.9], [0, 0.9]], C.blue); }); });
    text('field lines run from N to S; each compass needle lines up with them', 50, 95, C.ink, 2.8);
  });

  /* ================= the atom and radioactivity ================= */
  def('rutherford', /rutherford|gold foil|alpha.particle scattering|scattering experiment|plum pudding|nucleus is (tiny|small)|mostly empty space/, (t) => {
    rect(54, 10, 3, 80, 'rgba(255,211,107,.4)'); text('gold foil', 55, 96, C.yellow, 3);
    const R = k.seeded(8);
    for (let i = 0; i < 9; i++) { const y = 14 + i * 9, q = cyc(t * 0.5 + R(), 1), x = 4 + q * 96, hit = i === 4, deflect = i === 3 || i === 5;
      if (hit) { const xb = q < 0.5 ? 4 + q * 2 * 50 : 54 - (q - 0.5) * 2 * 50; circ(xb, y, 1.2, C.red); }
      else if (deflect && x > 55) circ(x, y + (i === 3 ? -1 : 1) * (x - 55) * 0.6, 1.2, C.orange);
      else circ(x, y, 1.2, C.green); }
    circ(55.5, 50, 1, C.ink);
    text('most go straight through; a very few bounce back', 50, 4, C.ink, 3.1);
  });

  def('isotope', /isotopes?|same number of protons|nucleon number|proton number|mass number|atomic number|neutrons?\b/, (t) => {
    [[28, 6, 'carbon-12'], [72, 8, 'carbon-14']].forEach(([x, n, lbl], j) => { const R = k.seeded(3 + j); for (let i = 0; i < 6 + n; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * 7; circ(x + Math.cos(a) * r, 46 + Math.sin(a) * r, 2, i < 6 ? C.red : C.metal, '#000', 0.2); }
      text(lbl, x, 66, C.ink, 3.6, 'center', 600); text('6 protons, ' + n + ' neutrons', x, 72, C.soft, 3); });
    text('same element, different numbers of neutrons', 50, 88, C.ink, 3.3);
  });

  def('fission', /fission|chain reaction|uranium|control rods?|moderator|nuclear reactor/, (t) => {
    const q = cyc(t, 5), x = lerp(4, 36, ph(q, 0, 0.3));
    circ(40, 50, 8, 'rgba(185,194,207,.3)', C.metal, 0.5); if (q < 0.32) { text('U-235', 40, 50, C.ink, 3); circ(x, 50, 1.4, C.blue); }
    else { const f = ph(q, 0.32, 0.7); circ(40 + f * 24, 50 - f * 22, 6, 'rgba(255,184,107,.4)', C.orange, 0.5); circ(40 + f * 24, 50 + f * 22, 5, 'rgba(255,184,107,.4)', C.orange, 0.5);
      for (let i = 0; i < 3; i++) circ(40 + f * 50, 50 + (i - 1) * f * 12, 1.4, C.blue);
      alpha(f, () => { [[90, 38], [90, 50], [90, 62]].forEach(([nx, ny]) => circ(nx, ny, 5, 'rgba(185,194,207,.2)', C.metal, 0.4)); text('each neutron can split another nucleus', 50, 88, C.ink, 3); }); }
    text('a neutron splits a big nucleus: energy and 2 or 3 neutrons', 50, 8, C.ink, 3);
  });

  def('fusion', /fusion|fuse|hydrogen nuclei (join|combine)|stars? (are|is) powered|core of the sun/, (t) => {
    const q = cyc(t, 4), f = ph(q, 0, 0.45);
    if (q < 0.5) { circ(lerp(16, 46, f), 50, 4, C.red); circ(lerp(84, 54, f), 50, 4, C.red); text('H', lerp(16, 46, f), 50, '#000', 3.4, 'center', 700); text('H', lerp(84, 54, f), 50, '#000', 3.4, 'center', 700); }
    else { circ(50, 50, 6, C.orange); text('He', 50, 50, '#000', 3.4, 'center', 700); const r = (q - 0.5) * 60; circ(50, 50, r, null, `rgba(255,211,107,${1 - (q - 0.5) * 2})`, 0.8); }
    text('light nuclei join: a little mass becomes a lot of energy', 50, 84, C.ink, 3); text('it needs huge temperatures, as in the Sun', 50, 91, C.soft, 3);
  });

  def('penetrate', /penetrat|stopped by|absorbed by|sheet of paper|aluminium|thick lead|ionising|alpha|beta|gamma/, (t) => {
    const q = cyc(t, 4);
    rect(36, 16, 2, 70, 'rgba(255,255,255,.75)'); rect(58, 16, 5, 70, C.metal); rect(80, 16, 10, 70, '#6b7280');
    text('paper', 37, 12, C.soft, 2.8); text('aluminium', 60.5, 12, C.soft, 2.8); text('lead', 85, 12, C.soft, 2.8);
    [[30, 'α', C.red, 35], [52, 'β', C.blue, 57], [74, 'γ', C.green, 84]].forEach(([y, n, col, stop]) => { const x = Math.min(stop, 8 + q * 100);
      text(n, 6, y, col, 5, 'center', 700); if (n === 'γ') wave(10, x, y, 1.6, 4, t * 8, col, 0.6); else { line(10, y, x, y, col, 0.4, [1, 1]); circ(x, y, n === 'α' ? 2.2 : 1.2, col); } });
    text('gamma is weakened by thick lead, never quite stopped', 50, 94, C.soft, 2.9);
  });

  def('halflife', /half.?li(fe|ves)|decay curve|activity (halves|falls)|becquerels?|count rate|radioactive decay|decays? randomly|random (process|decay)/, (t) => {
    const T = 1.6, q = Math.min(t, 6.4), left = Math.pow(0.5, q / T);
    const R = k.seeded(6); let n = 0;
    for (let i = 0; i < 64; i++) { const life = -Math.log(R()) * T / Math.LN2, x = 10 + (i % 8) * 5, y = 20 + Math.floor(i / 8) * 7; const alive = life > q; circ(x, y, 1.8, alive ? C.orange : 'rgba(255,255,255,.12)'); if (alive) n++; }
    text(n + ' of 64 left', 27, 80, C.ink, 3.4);
    k.graph(56, 76, 38, 52, (x) => Math.pow(0.5, x * 4), q / 6.4, C.orange, 'time', 'nuclei left');
    [0.5, 0.25].forEach((v, i) => alpha(q > T * (i + 1) ? 1 : 0, () => { line(56, 76 - v * 52, 56 + (i + 1) * 9.5, 76 - v * 52, C.green, 0.4, [1, 1]); line(56 + (i + 1) * 9.5, 76, 56 + (i + 1) * 9.5, 76 - v * 52, C.green, 0.4, [1, 1]); }));
    text('every half-life, half of what is left decays', 50, 92, C.green, 3.2);
  });

  def('geiger', /geiger|background radiation|detector|count(s)? per (minute|second)|radon|cosmic rays/, (t) => {
    rect(12, 44, 34, 12, 'rgba(255,255,255,.1)', C.ink, 0.5, 6); rect(46, 40, 22, 22, '#0d0d0f', C.ink, 0.5, 2);
    const R = k.seeded(Math.floor(t * 6)); const click = R() < 0.25; if (click) circ(12, 50, 4, 'rgba(255,211,107,.35)');
    text(String(Math.floor(t * 1.5 + (click ? 1 : 0))), 57, 51, C.green, 5, 'center', 600); text('counts', 57, 68, C.soft, 3);
    text('clicks at random, even with no source near', 50, 84, C.ink, 3); text('background: rocks, radon, space, food', 50, 91, C.soft, 2.9);
  });

  def('atom', /atoms?\b|nucleus|nuclei|protons?|electrons? orbit|shells?|nuclear model/, (t) => {
    for (let i = 0; i < 3; i++) path((g) => g.ellipse(50, 48, 30, 11, i * 1.047, 0, Math.PI * 2), C.faint, 0.5);
    const R = k.seeded(2); for (let i = 0; i < 7; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * 3.6; circ(50 + Math.cos(a) * r, 48 + Math.sin(a) * r, 1.6, i < 3 ? C.red : C.metal); }
    for (let i = 0; i < 3; i++) { const a = t * (1.4 + i * 0.3) + i * 2, rot = i * 1.047; const ex = Math.cos(a) * 30, ey = Math.sin(a) * 11; circ(50 + ex * Math.cos(rot) - ey * Math.sin(rot), 48 + ex * Math.sin(rot) + ey * Math.cos(rot), 1.4, C.blue); }
    text('protons (red) and neutrons in a tiny nucleus', 50, 84, C.ink, 3.1); text('electrons (blue) far outside', 50, 91, C.soft, 3);
  }, true);

  /* ================= space ================= */
  def('seasons', /seasons?|tilt(ed)?|axis (is )?tilted|summer|winter|23\.5/, (t) => {
    sun(50, 50, 7); path((g) => g.ellipse(50, 50, 38, 20, 0, 0, Math.PI * 2), C.faint, 0.5);
    const a = t * 0.8, x = 50 + Math.cos(a) * 38, y = 50 + Math.sin(a) * 20;
    circ(x, y, 4, 'rgba(90,160,255,.8)'); line(x - 3, y + 6, x + 3, y - 6, C.ink, 0.6);
    text(Math.cos(a) < -0.7 ? 'north tilted towards the Sun: northern summer' : Math.cos(a) > 0.7 ? 'north tilted away: northern winter' : 'the tilt stays pointing the same way', 50, 90, C.ink, 3);
  });

  def('moonphase', /phases? of the moon|new moon|full moon|crescent|moon orbits|lunar month|27 days|29 days/, (t) => {
    circ(50, 50, 6, 'rgba(90,160,255,.8)'); text('Earth', 50, 60, C.soft, 2.8); arrow(4, 10, 16, 10, C.yellow, 0.6, 1.8); text('sunlight', 6, 5, C.yellow, 2.8, 'left');
    const a = t * 0.7, x = 50 + Math.cos(a) * 30, y = 50 + Math.sin(a) * 30; circ(50, 50, 30, null, C.faint, 0.4);
    circ(x, y, 4, '#2a2a2e'); k.ctx.beginPath(); k.ctx.arc(x, y, 4, Math.PI / 2, Math.PI * 1.5); k.ctx.closePath(); k.ctx.fillStyle = '#eee'; k.ctx.fill();
    at(84, 84, 0, () => { const g = k.ctx, f = Math.cos(a), side = Math.sin(a) > 0 ? 1 : -1; circ(0, 0, 8, '#2a2a2e');
      g.beginPath(); g.arc(0, 0, 8, -Math.PI / 2, Math.PI / 2, side < 0); g.closePath(); g.fillStyle = '#eee'; g.fill();
      g.beginPath(); g.ellipse(0, 0, Math.abs(f) * 8, 8, 0, 0, Math.PI * 2); g.fillStyle = f > 0 ? '#eee' : '#2a2a2e'; g.fill(); });
    text('what we see', 84, 96, C.soft, 2.8);
  });

  def('daynight', /day and night|spins? on its axis|rotates? (once|on)|24 hours|sunrise|sunset/, (t) => {
    arrow(4, 50, 26, 50, C.yellow, 0.7, 2); arrow(4, 38, 26, 38, C.yellow, 0.7, 2); arrow(4, 62, 26, 62, C.yellow, 0.7, 2);
    circ(54, 50, 22, 'rgba(90,160,255,.7)'); k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(54, 50, 22, -Math.PI / 2, Math.PI / 2); k.ctx.fillStyle = 'rgba(0,0,0,.55)'; k.ctx.fill(); k.ctx.restore();
    const a = t * 0.6; const px = 54 + Math.sin(a) * 22, vis = Math.cos(a) > 0; circ(px, 40, 1.6, vis ? C.orange : 'rgba(255,184,107,.4)');
    text(Math.sin(a) < 0 ? 'day for the dot' : 'night for the dot', 54, 84, C.ink, 3.2); text('one turn every 24 hours', 54, 91, C.soft, 3);
  });

  def('orbit', /orbit(s|al)?|elliptical|comets?|satellites?|gravity (keeps|holds)|orbital speed|v ?= ?2πr|2 ?π ?r ?\/ ?t/, (t, s) => {
    if (/comet|ellip/.test(s)) {
      const A = 34, B = 18, c = Math.sqrt(A * A - B * B), e = c / A, cx = 22 + c; sun(22, 50, 4);
      path((g) => g.ellipse(cx, 50, A, B, 0, 0, Math.PI * 2), C.faint, 0.5);
      const M = t * 0.9; let E = M; for (let i = 0; i < 8; i++) E = M + e * Math.sin(E);
      const x = cx - A * Math.cos(E), y = 50 + B * Math.sin(E), d = Math.hypot(x - 22, y - 50); circ(x, y, 1.6, C.blue);
      if (d < 22) line(x, y, x + (x - 22) / d * (24 - d), y + (y - 50) / d * (24 - d), 'rgba(255,255,255,.45)', 0.8);
      text('fastest when closest to the Sun', 50, 90, C.ink, 3.1); return;
    }
    sun(40, 50, 5); circ(40, 50, 28, null, C.faint, 0.5); const a = t * 0.9, x = 40 + Math.cos(a) * 28, y = 50 + Math.sin(a) * 28; circ(x, y, 2.6, C.blue);
    arrow(x, y, x - Math.sin(a) * 14, y + Math.cos(a) * 14, C.green, 0.7, 2); arrow(x, y, x + (40 - x) * 0.35, y + (50 - y) * 0.35, C.orange, 0.7, 2);
    text('gravity pulls in', 86, 20, C.orange, 3); text('speed along', 86, 26, C.green, 3); text('v = 2πr ÷ T', 86, 80, C.ink, 3.6, 'center', 600);
  });

  def('lightyear', /light.?years?|light takes|8 minutes|astronomical unit|distance(s)? to (the )?stars?/, (t) => {
    sun(10, 50, 5); circ(90, 50, 3, 'rgba(90,160,255,.9)'); text('Sun', 10, 60, C.soft, 2.8); text('Earth', 90, 58, C.soft, 2.8);
    const q = cyc(t, 5); const x = 16 + q * 70; line(16, 50, x, 50, C.yellow, 0.6); circ(x, 50, 1, C.yellow);
    text(Math.round(q * 8.3 * 10) / 10 + ' min', x, 44, C.yellow, 3);
    text('light from the Sun takes about 8 minutes to reach us', 50, 80, C.ink, 3); text('a light-year is how far light goes in a year', 50, 87, C.soft, 3);
  });

  def('starlife', /life cycle|red giant|white dwarf|supernova|neutron star|black hole|main sequence|nebula|protostar/, (t) => {
    const st = [['nebula', 'rgba(196,155,255,.4)', 9], ['protostar', C.orange, 5], ['main sequence', C.yellow, 6], ['red giant', C.red, 11], ['white dwarf', '#fff', 2.4]];
    st.forEach(([n, col, r], i) => { const x = 10 + i * 20, on = ph(t, i * 0.8, i * 0.8 + 0.6); alpha(on, () => { if (i === 0) { const R = k.seeded(4); for (let j = 0; j < 30; j++) circ(x + (R() - 0.5) * 16, 46 + (R() - 0.5) * 16, 0.6, col); } else circ(x, 46, r, col); text(n, x, 64, C.ink, 2.7); if (i) arrow(x - 13, 46, x - 9, 46, C.soft, 0.4, 1.4); }); });
    alpha(ph(t, 4.6, 5.4), () => text('much heavier stars: supernova, then a neutron star or black hole', 50, 84, C.soft, 2.8));
  });

  def('redshift', /red.?shift|expanding universe|universe is expanding|galaxies (are )?moving away|big bang|hubble|cosmic microwave|cmb/, (t) => {
    const s = 1 + 0.3 * cyc(t, 6);
    circ(50, 50, 30 * s, 'rgba(255,255,255,.03)', C.faint, 0.5);
    [[-14, -8], [10, -16], [16, 8], [-6, 16], [-20, 10]].forEach(([x, y], i) => { circ(50 + x * s, 50 + y * s, 1.8, C.purple); if (i) line(50 - 14 * s, 50 - 8 * s, 50 + x * s, 50 + y * s, C.faint, 0.3, [1, 1]); });
    text('the balloon grows: every galaxy moves away from every other', 50, 90, C.ink, 2.9);
    path((g) => { for (let x = 6; x <= 40; x += 0.4) { const y = 10 - 3 * Math.sin((x - 6) / (4 * s) * Math.PI * 2); x === 6 ? g.moveTo(x, y) : g.lineTo(x, y); } }, s > 1.15 ? C.red : C.orange, 0.5);
    text('light stretched: redshift', 70, 10, C.red, 3);
  });

  def('solarsys', /solar system|planets?\b|the sun is a star|galax(y|ies)|milky way|the universe|asteroid/, (t) => {
    sun(14, 50, 7);
    [[24, 0.8, 1.6, C.soft], [32, 0.6, 2.2, C.orange], [42, 0.5, 2.4, C.blue], [52, 0.4, 1.8, C.red], [66, 0.22, 5, C.orange], [80, 0.16, 4.4, C.yellow]].forEach(([r, w, sz, col], i) => { arc(14, 50, r, -0.6, 0.6, C.faint, 0.4); const a = Math.sin(t * w + i) * 0.45; circ(14 + Math.cos(a) * r, 50 + Math.sin(a) * r, sz, col); });
    text('eight planets orbit the Sun', 50, 90, C.ink, 3.2);
  }, true);
})();
