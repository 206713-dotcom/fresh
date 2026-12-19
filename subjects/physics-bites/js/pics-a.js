/* Physics Bites: pictures for the videos (see js/pics.js), part one: measuring, motion, forces, moments, momentum, energy,
   power, energy resources, pressure, particles, expansion and thermal physics. Each draws in a 100 × 100 box.
   A picture beside a sentence that gives its own numbers draws that example (read from the sentence), and keeps it while
   it stays on through the next sentences; where it cannot draw the sentence's numbers it shows the idea in words instead,
   so it never shows a different worked example from the one being spoken (asked for by Linze, December 2026: "the
   animation is not showing what it is telling"). */
(function () {
  const P = window.PB.pics, k = P.K, C = k.C;
  const { line, circ, rect, poly, arrow, text, alpha, at, ph, lin, cyc, lerp, cl, arc, path } = k;
  const def = P.def;
  const ground = (y, x0, x1) => { line(x0 == null ? 4 : x0, y, x1 == null ? 96 : x1, y, C.dim, 0.5); for (let x = (x0 == null ? 4 : x0) + 2; x < (x1 == null ? 96 : x1); x += 4) line(x, y, x - 2, y + 2, C.faint, 0.4); };
  const label = (s, x, y, a, col, size) => alpha(a == null ? 1 : a, () => text(s, x, y, col || C.ink, size || 4));
  const box = (x, y, w, h, col, lbl) => { rect(x, y, w, h, 'rgba(255,255,255,.06)', col || C.ink, 0.6, 1); if (lbl) text(lbl, x + w / 2, y + h / 2, col || C.ink, 3.6); };
  const car = (x, y, col, s) => { s = s || 1; at(x, y, 0, () => { rect(-9 * s, -6 * s, 18 * s, 5 * s, col || C.blue, null, 0, 1.5 * s); poly([[-5 * s, -6 * s], [-2.5 * s, -9.5 * s], [4 * s, -9.5 * s], [6 * s, -6 * s]], col || C.blue); circ(-5.5 * s, -1 * s, 2 * s, '#111', C.ink, 0.5); circ(5.5 * s, -1 * s, 2 * s, '#111', C.ink, 0.5); }); };
  const person = (x, yf, h, col) => { const u = h / 15; circ(x, yf - 13.2 * u, 1.8 * u, col); line(x, yf - 11.4 * u, x, yf - 5 * u, col, 0.8); line(x, yf - 5 * u, x - 2 * u, yf, col, 0.7); line(x, yf - 5 * u, x + 2 * u, yf, col, 0.7); line(x - 3 * u, yf - 9 * u, x + 3 * u, yf - 9 * u, col, 0.6); };
  const panel = (lines, y, col, size) => { const sz = size || 3.3, h = lines.length * (sz + 2.6) + 3; rect(6, y, 88, h, 'rgba(134,227,182,.1)', col || C.green, 0.4, 2); lines.forEach((l, i) => text(l, 50, y + 2.9 + sz / 2 + i * (sz + 2.6), i === 0 && lines.length > 1 && l.slice(-1) === ':' ? C.soft : (col || C.green), sz)); };
  const ruler = (x, y, len, vert, unit, from, n) => {   // a ruler: unit = drawing units per cm; n cm long
    at(x, y, vert ? -Math.PI / 2 : 0, () => {
      rect(0, 0, len, 7, 'rgba(255,211,107,.16)', C.yellow, 0.5, 0.8);
      for (let i = 0; i * unit / 10 <= len - 0.5; i++) { const px = i * unit / 10, big = i % 10 === 0, mid = i % 5 === 0; if (unit / 10 < 1.1 && !mid) continue; line(px, 0, px, big ? 3.6 : mid ? 2.6 : 1.6, C.yellow, big ? 0.45 : 0.3); if (big) text(String((from || 0) + i / 10), px, 5.2, C.yellow, 2.6); }
    });
  };

  /* ---- reading the sentence's own numbers. s is the sentence in lower case with tags removed (its spoken copy follows it,
     with units in words, so unit patterns read the written one). '#' in a pattern stands for a number as the lessons
     write it: 12, 0.40, 30 000, −18. ---- */
  const NUM = '(−?\\d{1,3}(?: \\d{3})+(?![\\d.])|−?\\d+(?:\\.\\d+)?)';
  const rx = (src, fl) => new RegExp(src.replace(/#/g, NUM), fl);
  const val = (x) => parseFloat(String(x).replace(/ /g, '').replace('−', '-'));
  const one = (s, src) => { const m = s.match(rx(src)); return m ? val(m[1]) : null; };
  const oneT = (s, src) => { const m = s.match(rx(src)); return m ? m[1] : null; };
  const every = (s, src) => [...s.matchAll(rx(src, 'g'))];
  const hasNum = (s) => /\d/.test(s);
  const gOf = (s) => (/9\.81/.test(s) ? 9.81 : 9.8);
  // a number written the way the lessons write them: 0.60, 1.5, 2.0, 19.6, 294, 15 000
  const nf = (x) => {
    if (x == null || !isFinite(x)) return '?';
    const a = Math.abs(x); let s;
    if (a < 1e-9) s = '0';
    else if (a < 1) s = a.toPrecision(2);
    else if (a < 10) s = a.toFixed(2).replace(/0$/, '');
    else if (a < 100) s = a.toFixed(1).replace(/\.0$/, '');
    else s = String(Math.round(a));
    if (a >= 10000 && !/e/.test(s)) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return (x < 0 && a >= 1e-9 ? '−' : '') + s;
  };
  const sf2 = (x) => nf(Number(x.toPrecision(2)));
  const sf3 = (x) => nf(Number(x.toPrecision(3)));
  // 2.0 × 10⁵, 1.0 × 10⁻⁴
  const sci = (x, d) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9); return (x / Math.pow(10, e)).toFixed(d == null ? 1 : d) + ' × 10' + String(e).replace(/[-\d]/g, (c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])); };
  // what a sentence says, read once per sentence
  const LAST = {};
  const cached = (key, s, f) => { let c = LAST[key]; if (!c || c.s !== s) c = LAST[key] = { s, v: f(s) }; return c.v; };
  // ... and remembered while the same picture stays on through the sentences after it (t keeps growing); forgotten when the
  // picture starts again
  const MEM = {};
  const read = (id, t, s, f) => { const v = cached(id, s, f); let m = MEM[id]; if (!m || t + 1e-6 < m.t) m = MEM[id] = { t, v: null }; m.t = t; if (v) m.v = v; return m.v; };
  const nice = (x, list) => (list || [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 4, 5, 10, 20, 25, 50, 100]).find((n) => n >= x) || x;

  /* ================= measuring ================= */
  def('paper', /stack of \d+ sheets|thickness of (one|a) sheet|\d+ sheets of (printer )?paper|(ream|pack) of (\d+ )?(sheets|paper)/, (t, s) => {
    const n = k.num(s, 'sheets', 200), cm = one(s, '# ?cm thick') || n * 0.01, H = 40, unit = H / cm, y0 = 80, shown = Math.round(40 * ph(t, 0, 2.6));
    ground(y0, 10, 70);
    for (let i = 0; i < shown; i++) { const y = y0 - 1 - i * (H / 40); line(24, y, 54, y, i % 2 ? C.ink : C.soft, 0.55); }
    rect(24, y0 - H * (shown / 40), 30, H * (shown / 40), 'rgba(255,255,255,.05)');
    const rx0 = lerp(98, 58, ph(t, 2.8, 4.2));
    ruler(rx0, y0, H * 1.5, true, unit, 0);
    alpha(ph(t, 4.4, 5.2), () => { line(22, y0 - H, 57, y0 - H, C.green, 0.4, [1, 1]); arrow(20, y0 - H / 2, 20, y0 - H + 1, C.green, 0.5, 1.6); arrow(20, y0 - H / 2, 20, y0 - 1, C.green, 0.5, 1.6); text(n + ' sheets', 39, y0 - H - 4, C.ink, 3.6); text(cm.toFixed(1) + ' cm', 13, y0 - H / 2, C.green, 3.6, 'right'); });
    alpha(ph(t, 5.8, 6.8), () => { rect(8, 6, 84, 12, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('one sheet = ' + cm.toFixed(1) + ' cm ÷ ' + n + ' = ' + nf(cm * 10 / n) + ' mm', 50, 12, C.green, 3.9); });
  });

  def('wire', /wound turns|turns of (the |a )?thin wire|diameter of a thin wire|thin wire .{0,40}\d+ (tightly )?(wound )?turns|\d+ tightly wound turns/, (t, s) => {
    const n = Math.min(40, k.num(s, '(tightly )?(wound )?turns', 30)), w = 2.4, x0 = 50 - n * w / 2, shown = Math.round(n * ph(t, 0.3, 3.4));
    rect(6, 38, 88, 8, 'rgba(200,149,90,.35)', C.wood, 0.5, 1); poly([[94, 38], [99, 42], [94, 46]], C.wood);
    for (let i = 0; i < shown; i++) { const x = x0 + i * w + w / 2; k.ctx.strokeStyle = C.orange; k.ctx.lineWidth = w * 0.85; k.ctx.beginPath(); k.ctx.ellipse(x, 42, w * 0.42, 5.4, 0, 0, Math.PI * 2); k.ctx.stroke(); }
    const ry = lerp(100, 52, ph(t, 3.6, 4.8)), unit = (n * w) / (n * 0.05);
    ruler(x0, ry, n * w + 12, false, unit, 0);
    alpha(ph(t, 5, 5.8), () => { line(x0, 34, x0, 50, C.green, 0.4, [1, 1]); line(x0 + n * w, 34, x0 + n * w, 50, C.green, 0.4, [1, 1]); arrow(50, 30, x0, 30, C.green, 0.5, 1.6); arrow(50, 30, x0 + n * w, 30, C.green, 0.5, 1.6); text(n + ' turns = ' + (n * 0.05).toFixed(1) + ' cm', 50, 25, C.ink, 3.8); });
    alpha(ph(t, 6.2, 7), () => { rect(10, 72, 80, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('diameter = ' + (n * 0.05).toFixed(1) + ' cm ÷ ' + n + ' = 0.5 mm', 50, 77.5, C.green, 3.8); });
  });

  def('errors', /random errors?|systematic errors?|scatter readings|readings scatter|zero error|averag(e|ing) (repeats|readings)|\baccura(te|cy)\b|\bimprecise\b|precise but|precision is|runs (\d+ percent )?fast/, (t) => {
    const R = k.seeded(5);
    [[28, 'random', 0, 0, 7], [72, 'systematic', 9, -7, 1.8]].forEach(([cx, name, dx, dy, sp], j) => {
      for (let r = 14; r > 0; r -= 4.6) circ(cx, 48, r, null, j ? C.faint : C.faint, 0.5); circ(cx, 48, 1, C.ink);
      const shown = Math.floor(8 * ph(t, 0.5 + j * 2.2, 2.2 + j * 2.2));
      for (let i = 0; i < 8; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * sp; if (i < shown) circ(cx + dx + Math.cos(a) * r, 48 + dy + Math.sin(a) * r, 1.2, j ? C.orange : C.blue); }
      text(name, cx, 72, j ? C.orange : C.blue, 4, 'center', 600);
      text(j ? 'every reading pushed the same way' : 'readings scatter both ways', cx, 78, C.soft, 2.8);
      text(j ? 'fix: find the cause (worn end, zero error)' : 'fix: repeat and average', cx, 84, C.green, 2.8);
    });
  });

  // a reading on a measuring cylinder; a stone lowered in is the displacement picture below
  def('cylinder', /^(?!.*(stone|rises from|displacement)).*(meniscus|measuring cylinder|volume of a liquid)/, (t, s) => {
    const lv = 45 * ph(t, 0.2, 2.6), top = 86 - lv * 1.3, own = hasNum(s);
    rect(22, 14, 22, 72, k.C.glass, C.ink, 0.6, 1); line(18, 86, 48, 86, C.ink, 0.8);
    for (let v = 10; v <= 50; v += 10) { const y = 86 - v * 1.3; line(22, y, 28, y, C.soft, 0.4); if (!own) text(String(v), 31, y, C.soft, 2.6, 'left'); }
    for (let v = 5; v <= 55; v += 10) { const y = 86 - v * 1.3; line(22, y, 25, y, C.faint, 0.3); }
    k.ctx.save(); k.ctx.beginPath(); k.ctx.rect(22.3, 0, 21.4, 85.7); k.ctx.clip();
    path((g) => { g.moveTo(22, top - 1.6); g.quadraticCurveTo(33, top + 1.4, 44, top - 1.6); g.lineTo(44, 86); g.lineTo(22, 86); g.closePath(); }, C.blue, 0.5);
    k.ctx.fillStyle = C.water; k.ctx.fill(); k.ctx.restore();
    alpha(ph(t, 3, 4), () => {   // the close-up
      circ(72, 42, 18, '#08080a', C.soft, 0.5); line(46, top, 56, 38, C.faint, 0.4);
      k.clip(54, 24, 36, 36, () => { k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(72, 42, 18, 0, 6.3); k.ctx.clip();
        path((g) => { g.moveTo(54, 36); g.quadraticCurveTo(72, 50, 90, 36); g.lineTo(90, 62); g.lineTo(54, 62); g.closePath(); }, C.blue, 0.8); k.ctx.fillStyle = C.water; k.ctx.fill();
        line(54, 43, 90, 43, C.green, 0.5, [1.2, 1]); k.ctx.restore(); });
      k.eye(lerp(94, 92, 0), 43, -1, 2.4); text('read the bottom', 72, 66, C.green, 3.4); text(own ? 'with your eye level with it' : 'at eye level: ' + Math.round(lv) + ' cm³', 72, 71, C.green, 3.4);
    });
  });

  // a stone lowered into a measuring cylinder: its volume is the rise in level (the sentence's own readings when it gives them)
  def('displace', /^(?!.*(lamina|plumb|irregularly|particles)).*(irregular (solid|object|shape)|rise in (the )?level|displacement can|overflow can|lowered in|lower a stone|stone into a measuring|rises from \d+(\.\d+)? ?cm³|volume of (a|an|the) (stone|solid|object)|by displacement)/, (t, s) => {
    const v = read('displace', t, s, (s) => { const m = s.match(rx('from # ?cm³ to # ?cm³')); return m ? { a: m[1], b: m[2] } : null; });
    const bare = !v && hasNum(s), A = v ? val(v.a) : 50, B = v ? val(v.b) : 62, dp = v ? Math.max((v.a.split('.')[1] || '').length, (v.b.split('.')[1] || '').length) : 0;
    const top = Math.ceil((B + 8) / 10) * 10, sc = 66 / top, step = top > 80 ? 20 : 10;
    const dip = ph(t, 1.2, 3.2), lv = A + (B - A) * ph(t, 2.4, 3.4), ytop = 86 - lv * sc, yA = 86 - A * sc, yB = 86 - B * sc;
    rect(30, 16, 24, 70, k.C.glass, C.ink, 0.6, 1); line(26, 86, 58, 86, C.ink, 0.8);
    for (let q = step; q <= top; q += step) { const y = 86 - q * sc; line(30, y, 35, y, C.soft, 0.4); if (!bare) text(String(q), 37, y, C.soft, 2.6, 'left'); }
    rect(30.3, ytop, 23.4, 86 - ytop, C.water);
    const sy = lerp(6, Math.min(80, yB + 12), dip); line(42, 0, 42, sy - 4, C.soft, 0.4); poly([[37, sy - 4], [46, sy - 5], [48, sy + 1], [44, sy + 5], [37, sy + 3]], '#8a8f99', C.ink, 0.5);
    alpha(ph(t, 0, 0.6), () => { line(56, yA, 64, yA, C.soft, 0.4, [1, 1]); text(bare ? 'before' : A.toFixed(dp) + ' cm³', 66, yA, C.soft, 3.2, 'left'); });
    alpha(ph(t, 3.6, 4.4), () => { line(56, yB, 64, yB, C.green, 0.5); text(bare ? 'after' : B.toFixed(dp) + ' cm³', 66, yB, C.green, 3.4, 'left'); });
    alpha(ph(t, 4.8, 5.8), () => { rect(8, 4, 84, 10, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text(bare ? 'volume of the stone = level after − level before' : 'volume of the stone = ' + B.toFixed(dp) + ' − ' + A.toFixed(dp) + ' = ' + (B - A).toFixed(dp) + ' cm³', 50, 9, C.green, 3.5); });
  });

  def('parallax', /^(?!.*radio).*(parallax|from an angle|eye (is )?level with|directly above|line of sight)/, (t, s) => {
    const own = hasNum(s);
    ruler(10, 62, 80, false, 10, 0);
    rect(30, 40, 33, 4, C.purple, null, 0, 1); poly([[63, 40], [68, 42], [63, 44]], C.purple); text('pencil', 46, 36, C.purple, 3.2);
    const ang = ph(t, 3.5, 5.5), ex = lerp(36, 68, ang), ey = 10;
    k.eye(ex, ey, 1, 3);
    const tx = 68, ty = 42, hitX = tx + (tx - ex) * ((62 - ty) / (ty - ey));
    line(ex, ey, hitX, 62, ang < 0.98 ? C.red : C.green, 0.45, [1.2, 1]);
    circ(hitX, 62, 1, ang < 0.98 ? C.red : C.green);
    text(ang < 0.98 ? (own ? 'looking at an angle: a wrong reading  ✗' : 'looking at an angle: reads ' + ((hitX - 10) / 10).toFixed(1) + ' cm  ✗') : (own ? 'eye straight above: the right reading  ✓' : 'eye straight above: reads 5.8 cm  ✓'), 50, 84, ang < 0.98 ? C.red : C.green, 3.8);
  });

  // timing many swings of a pendulum: the sentence's own period and number of swings when it gives them
  const WORDN = { one: 1, ten: 10, twenty: 20, thirty: 30, forty: 40, fifty: 50, nineteen: 19, hundred: 100 };
  const swingRead = (s) => {
    const nm = s.match(/\b(\d+|one|ten|twenty|thirty|forty|fifty|nineteen|hundred) (swings|oscillations)\b/) || s.match(/time (twenty|20|ten|10) /);
    const n = nm ? (WORDN[nm[1]] || parseInt(nm[1], 10)) : null;
    const T = one(s, '(?:period (?:of|is) (?:about |only )?|swing (?:of a pendulum )?takes (?:about )?|that lasts |lasts )# ?s\\b');
    const tot = one(s, '# ?s,? (?:which is )?(?:roughly |about )?\\w+ swings') ?? one(s, '(?:swings|instead),? about # ?s\\b');
    const rt = one(s, '# ?s (?:reaction|timing error)');
    if (n == null && T == null && tot == null) return null;
    const N = n || 20, per = T != null ? T : tot != null ? tot / N : 1.52;
    return { n: N, T: per, rt };
  };
  def('stopwatch', /^(?!.*(thinking|braking|driver|needle|compass|lowest point|bob let go|conical)).*(stopwatch|reaction time|time (twenty|20|ten|10) |\b(\d+|ten|twenty|thirty|forty|fifty|nineteen) swings|\b(one|single|a) swing\b|swings? of a pendulum|pendulum)/, (t, s) => {
    const v = read('stopwatch', t, s, swingRead), bare = !v && hasNum(s);
    if (!v && !/swing|pendulum|oscillat|period/.test(s)) {   // timing by hand: the stopwatch alone
      const gate = /light gate|data logger|automatic/.test(s);
      at(50, 40, 0, () => { circ(0, 0, 20, '#0d0d0f', C.ink, 0.7); rect(-3.5, -25, 7, 5, C.ink, null, 0, 1); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(Math.cos(a) * 17, Math.sin(a) * 17, Math.cos(a) * 19, Math.sin(a) * 19, C.soft, 0.4); }
        const a = -Math.PI / 2 + cyc(t, 6) * Math.PI * 2; line(0, 0, Math.cos(a) * 15, Math.sin(a) * 15, C.orange, 0.8); circ(0, 0, 1.2, C.orange); });
      alpha(ph(t, 0.6, 1.4), () => { text(gate ? 'a light gate starts and stops the clock itself' : 'started and stopped by hand', 50, 74, C.ink, 3.4); text(gate ? 'no reaction time' : 'your reaction time adds an error at each end', 50, 81, gate ? C.green : C.soft, 3.1); });
      if (!gate) alpha(ph(t, 2, 2.8), () => text('so time something long, or many swings', 50, 88, C.green, 3.1));
      return;
    }
    const n = v ? Math.min(60, v.n) : k.num(s, '(swings|oscillations)', 20), Tp = v ? v.T : 1.52, rt = v && v.rt != null ? v.rt : 0.3;
    const dps = Tp < 10 ? 2 : 1, tdp = n * Tp < 100 ? 1 : 0;
    const Ta = Math.max(0.3, 6 / n), a = 0.42 * Math.cos(t * Math.PI * 2 / Ta), px = 30, py = 12, L = 50;
    line(14, py, 46, py, C.soft, 0.8); line(px, py, px + Math.sin(a) * L, py + Math.cos(a) * L, C.ink, 0.45); circ(px + Math.sin(a) * L, py + Math.cos(a) * L, 3.4, C.orange);
    line(px, py, px, py + L + 6, C.faint, 0.4, [1, 1]);
    const count = Math.min(n, Math.floor(t / Ta)); text(bare ? 'count the swings' : 'swings: ' + count, px, 78, C.ink, bare ? 3.4 : 4.2, 'center', 600);
    at(74, 40, 0, () => { circ(0, 0, 16, '#0d0d0f', C.ink, 0.7); rect(-3, -20, 6, 4, C.ink, null, 0, 1); const r = cl(count / n); arc(0, 0, 13, -Math.PI / 2, -Math.PI / 2 + r * Math.PI * 2, C.green, 1.2); if (!bare) text((count * Tp).toFixed(tdp) + ' s', 0, 0, C.ink, 5, 'center', 600); });
    alpha(count >= n ? 1 : 0, () => { rect(54, 64, 42, 22, 'rgba(134,227,182,.1)', C.green, 0.4, 2);
      if (bare) { text('time for all the swings', 75, 70.5, C.ink, 3.2); text('÷ the number of swings', 75, 78.5, C.green, 3.2); }
      else { text(n + ' swings: ' + (n * Tp).toFixed(tdp) + ' s', 75, 70.5, C.ink, 3.4); text('one swing: ' + (n * Tp).toFixed(tdp) + ' ÷ ' + n + ' = ' + Tp.toFixed(dps) + ' s', 75, 78.5, C.green, 3.2); } });
    alpha(count < n ? 0.85 : 0, () => text(bare ? 'your reaction time is shared out over all the swings' : 'reaction time ±' + nf(rt) + ' s is shared out over ' + n + ' swings', 75, 64, C.soft, 2.7));
  });

  // a walk: distance against displacement (the sentence's own legs), or one lap of a track
  def('walk', /km east|east then|north.?east|walking \d|distance of \d+ ?km|displacement is only|\blap\b/, (t, s) => {
    if (/\blap\b/.test(s)) {
      const lap = cached('walk-lap', s, (s) => ({ d: oneT(s, '# ?m (?:lap|track)'), T: oneT(s, '\\bin # ?s\\b') }));
      const q = ph(t, 0.4, 5), ang = -Math.PI / 2 + q * Math.PI * 2, cx = 50, cy = 46, rxx = 32, ryy = 20;
      k.ctx.save(); k.ctx.beginPath(); k.ctx.ellipse(cx, cy, rxx, ryy, 0, 0, Math.PI * 2); k.ctx.strokeStyle = C.faint; k.ctx.lineWidth = 4; k.ctx.stroke(); k.ctx.restore();
      k.ctx.save(); k.ctx.beginPath(); k.ctx.ellipse(cx, cy, rxx, ryy, 0, -Math.PI / 2, ang); k.ctx.strokeStyle = C.blue; k.ctx.lineWidth = 0.9; k.ctx.stroke(); k.ctx.restore();
      line(cx - 2, cy - ryy - 3, cx - 2, cy - ryy + 3, C.ink, 0.5); text('start and finish', cx, cy - ryy - 5, C.soft, 2.8);
      circ(cx + Math.cos(ang) * rxx, cy + Math.sin(ang) * ryy, 2, C.orange);
      alpha(ph(t, 5.2, 6), () => { const D = lap.d ? lap.d + ' m' : 'one lap'; text('distance: ' + D + ' (scalar)', 50, 78, C.ink, 3.4); text('displacement: 0, back where she started (vector)', 50, 84, C.green, 3.2);
        if (lap.d && lap.T) text('average speed = ' + lap.d + ' ÷ ' + lap.T + ' = ' + nf(val(lap.d) / val(lap.T)) + ' m/s; average velocity = 0', 50, 92, C.soft, 2.9); });
      return;
    }
    const v = read('walk', t, s, (s) => { const e = oneT(s, '# ?km east'), n = oneT(s, '# ?km north'); return e && n ? { e, n } : null; }), bare = !v && hasNum(s);
    const E = v ? val(v.e) : 3, N = v ? val(v.n) : 4, et = v ? v.e : '3', nt = v ? v.n : '4', u = Math.min(12, 60 / E, 64 / N);
    for (let x = 14; x <= 86; x += 12) line(x, 10, x, 90, C.faint, 0.3); for (let y = 10; y <= 90; y += 12) line(14, y, 86, y, C.faint, 0.3);
    const sx = 20, sy = 80, e = ph(t, 0.4, 2.4), nn = ph(t, 2.6, 4.6);
    arrow(sx, sy, sx + E * u * e, sy, C.blue, 1, 2.6); if (e > 0.98) { arrow(sx + E * u, sy, sx + E * u, sy - N * u * nn, C.orange, 1, 2.6); text(bare ? 'east' : et + ' km east', sx + E * u / 2, sy + 5, C.blue, 3.4); }
    if (nn > 0.98) text(bare ? 'north' : nt + ' km north', sx + E * u + 3, sy - N * u / 2, C.orange, 3.4, 'left');
    const wx = e < 0.98 ? sx + E * u * e : sx + E * u, wy = e < 0.98 ? sy : sy - N * u * nn; circ(wx, wy, 1.8, C.ink);
    const D = Math.hypot(E, N);
    alpha(ph(t, 5, 6), () => { arrow(sx, sy, sx + E * u, sy - N * u, C.green, 0.9, 2.6); text(bare ? 'displacement' : 'displacement ' + nf(D) + ' km', sx + E * u / 2 - 2, sy - N * u / 2 - 3, C.green, 3.4, 'right'); });
    alpha(ph(t, 6.4, 7.2), () => { text(bare ? 'distance walked: add the legs (scalar)' : 'distance walked: ' + et + ' + ' + nt + ' = ' + nf(E + N) + ' km (scalar)', 50, 6, C.ink, 3.4); text(bare ? 'displacement: start to finish, with a direction (vector)' : 'displacement: ' + nf(D) + ' km, north-east-ish (vector)', 50, 96, C.green, 3.4); });
  });

  def('carry', /^(?!.*(magnet|charge|current|flux|orbit|heat|wire)).*(carrying (a|the) (heavy )?bag|carrying it along|at right angles to the (motion|movement|direction)|holding .{0,20}(still|bag)|no movement, no work|does (almost )?no work)/, (t) => {
    const x = 10 + cyc(t, 6) * 70;
    ground(80); circ(x, 40, 3, C.ink); line(x, 43, x, 62, C.ink, 1); line(x, 62, x - 3 + Math.sin(t * 6) * 2, 79, C.ink, 0.9); line(x, 62, x + 3 - Math.sin(t * 6) * 2, 79, C.ink, 0.9); line(x, 48, x + 6, 56, C.ink, 0.8);
    rect(x + 4, 56, 8, 9, C.orange, null, 0, 1);
    arrow(x + 8, 70, x + 8, 50, C.green, 1, 2.4); text('your force: up', x + 11, 50, C.green, 3, 'left');
    arrow(x - 2, 88, x + 14, 88, C.blue, 1, 2.4); text('motion', x + 6, 93, C.blue, 3);
    text('force at 90° to the motion: no work done on the bag', 50, 14, C.ink, 3.4);
  });

  // two forces at right angles added nose to tail (the sentence's own pair when it gives them)
  def('vecadd', /nose to tail|resultant (runs|vector|of two)|(two )?(vectors|forces) at right angles|pythagoras|scale drawing/, (t, s) => {
    const v = read('vecadd', t, s, (s) => { const a = oneT(s, '# ?n (?:east|to the right|horizontally)'), b = oneT(s, '# ?n (?:north|up|upwards|vertically)'); return a && b ? { a, b } : null; }), bare = !v && hasNum(s);
    const A = v ? val(v.a) : 3, B = v ? val(v.b) : 4, sc = Math.min(40 / A, 52 / B, 12), a = A * sc, b = B * sc, o = [18, 82], slide = ph(t, 1.4, 3);
    const R = Math.hypot(A, B), th = Math.atan2(B, A) * 180 / Math.PI;
    arrow(o[0], o[1], o[0] + a, o[1], C.blue, 1, 2.8); text(bare ? 'F₁' : (v ? v.a : '3') + ' N', o[0] + a / 2, o[1] + 5, C.blue, 3.6);
    const bx = lerp(o[0], o[0] + a, slide); arrow(bx, o[1], bx, o[1] - b, C.orange, 1, 2.8); text(bare ? 'F₂' : (v ? v.b : '4') + ' N', bx + 3, o[1] - b / 2, C.orange, 3.6, 'left');
    alpha(ph(t, 3.4, 4.6), () => { arrow(o[0], o[1], o[0] + a, o[1] - b, C.green, 1.1, 3); text('resultant', o[0] + a / 2 - 6, o[1] - b / 2 - 3, C.green, 3.6, 'right'); });
    alpha(ph(t, 4.8, 5.6), () => { arc(o[0], o[1], 9, -Math.atan2(b, a), 0, C.soft, 0.5); text('θ', o[0] + 11, o[1] - 4, C.soft, 3.4); });
    alpha(ph(t, 5.8, 6.8), () => { rect(44, 8, 54, 22, 'rgba(134,227,182,.1)', C.green, 0.4, 2);
      if (bare) { text('size = √(F₁² + F₂²)', 71, 15, C.green, 3.5); text('tan θ = F₂ ÷ F₁', 71, 23, C.green, 3.5); }
      else { const at_ = v ? v.a : '3', bt = v ? v.b : '4'; text('size = √(' + at_ + '² + ' + bt + '²) = ' + nf(R) + ' N', 71, 15, C.green, 3.4); text('tan θ = ' + bt + ' ÷ ' + at_ + ', θ = ' + Math.round(th) + '°', 71, 23, C.green, 3.4); } });
  });

  def('scalar', /\bscalars?\b|has a size \(magnitude\) only|magnitude and (a )?direction/, (t) => {
    const items = [['20 kg', 'mass'], ['8 s', 'time'], ['15 °C', 'temperature']];
    text('scalar: a size only', 26, 12, C.ink, 4, 'center', 600); text('vector: size and direction', 74, 12, C.ink, 4, 'center', 600); line(50, 18, 50, 92, C.faint, 0.4);
    items.forEach(([v, n], i) => alpha(ph(t, 0.4 + i * 0.6, 1 + i * 0.6), () => { rect(10, 26 + i * 22, 32, 14, 'rgba(255,255,255,.05)', C.soft, 0.4, 2); text(v, 26, 31 + i * 22, C.ink, 4.4, 'center', 600); text(n, 26, 37 + i * 22, C.soft, 2.8); }));
    const vs = [[0, '20 N', C.orange], [-0.6, '15 m/s', C.blue], [Math.PI / 2, '9.8 N', C.green]];
    vs.forEach(([ang, v, col], i) => alpha(ph(t, 2.4 + i * 0.6, 3 + i * 0.6), () => { const cx = 66, cy = 33 + i * 22, L = 18 * ph(t, 2.4 + i * 0.6, 3.2 + i * 0.6); arrow(cx - Math.cos(ang) * 0, cy, cx + Math.cos(ang) * L, cy + Math.sin(ang) * L * (i === 2 ? 0.5 : 1), col, 1, 2.4); text(v, 90, cy, col, 3.4, 'right'); }));
  });

  // measuring a length (a rule balanced on a pivot or a finger is the moments picture)
  def('ruler', /^(?!.*(pivot|balanc|centre of gravity|plastic ruler|knife edge)).*(metre rule|ruler|nearest millimetre|worn end|zero mark|measure (the |a )?length)/, (t) => {
    const ox = 22, len = 52;
    rect(ox, 36, len, 7, 'rgba(196,155,255,.25)', C.purple, 0.5, 2); text('a leaf, a pencil, a wire…', 48, 28, C.soft, 3.2);
    const rx0 = lerp(110, ox - 10, ph(t, 0.4, 2));
    ruler(rx0, 44, 80, false, 10, 0);
    alpha(ph(t, 2.4, 3.2), () => { line(ox, 32, ox, 54, C.green, 0.45, [1, 1]); line(ox + len, 32, ox + len, 54, C.green, 0.45, [1, 1]); });
    alpha(ph(t, 3.4, 4.2), () => { circ(ox + len, 66, 13, '#08080a', C.soft, 0.5); k.clip(ox + len - 13, 53, 26, 26, () => { at(ox + len, 66, 0, () => { k.ctx.scale(3, 3); for (let i = -4; i <= 4; i++) line(i, -3, i, i % 5 === 0 ? -0.6 : -1.6, C.yellow, 0.18); line(0, -5, 0, 1, C.green, 0.25); }); }); });
    alpha(ph(t, 4.4, 5.2), () => { text('from 1.0 cm to ' + (1 + len / 10).toFixed(1) + ' cm', 50, 82, C.soft, 3.4); text('length = ' + (len / 10).toFixed(1) + ' cm, to the nearest mm', 50, 89, C.green, 3.8); });
  });

  /* ================= motion ================= */
  // a distance–time or velocity–time graph; a journey in stages (ride, wait, ride) is drawn from the sentence's own numbers
  const legRead = (s) => {
    const ev = [];
    for (const m of s.matchAll(rx('(?:rides|runs|walks|drives|cycles) # ?m in # ?s\\b', 'g'))) ev.push([m.index, val(m[1]), val(m[2])]);
    for (const m of s.matchAll(rx('waits # ?s\\b', 'g'))) ev.push([m.index, 0, val(m[1])]);
    if (ev.length < 2) return null;
    return ev.sort((a, b) => a[0] - b[0]).map((e) => ({ d: e[1], T: e[2] }));
  };
  def('vtgraph', /velocity.time graph|speed.time graph|v.t (graph|line)|area under (a |the )?(straight )?(v.t|velocity|speed)|area under the line|area underneath|gradient of (a|the) (velocity|speed|distance|displacement)|distance.time graph|d.t graph/, (t, s) => {
    const x0 = 14, y0 = 80, gw = 72, gh = 56;
    const legs = read('vtgraph', t, s, legRead);
    if (legs && /distance|average|gradient|graph|stop|wait/.test(s)) {
      const D = legs.reduce((a, l) => a + l.d, 0), T = legs.reduce((a, l) => a + l.T, 0), q = ph(t, 0.3, 3.4);
      k.graph(x0, y0, gw, gh, () => 0, 0, 'rgba(0,0,0,0)', 'time', 'distance');
      let tx = 0, dx = 0; const pts = [[x0, y0]];
      legs.forEach((l) => { tx += l.T; dx += l.d; pts.push([x0 + gw * tx / T, y0 - gh * dx / D]); });
      path((g) => { const n = 80, m = Math.round(n * q); for (let i = 0; i <= m; i++) { const tt = (i / n) * T; let a = 0, d = 0, x = 0; for (const l of legs) { if (tt <= a + l.T) { x = d + l.d * (tt - a) / l.T; break; } a += l.T; d += l.d; x = d; } const px = x0 + gw * tt / T, py = y0 - gh * x / D; i ? g.lineTo(px, py) : g.moveTo(px, py); } }, C.blue, 0.9);
      alpha(ph(t, 3.6, 4.4), () => { tx = 0; dx = 0; legs.forEach((l) => { const xm = x0 + gw * (tx + l.T / 2) / T, ym = y0 - gh * (dx + l.d / 2) / D; text(l.d ? nf(l.d / l.T) + ' m/s' : 'waiting', xm - 2, ym - 3, l.d ? C.orange : C.soft, 3.2, 'right'); tx += l.T; dx += l.d; }); });
      alpha(ph(t, 4.6, 5.4), () => { text(nf(D) + ' m in ' + nf(T) + ' s', x0 + gw, y0 - gh - 4, C.soft, 3, 'right'); });
      if (/average/.test(s)) alpha(ph(t, 5.4, 6.4), () => { line(x0, y0, x0 + gw, y0 - gh, C.green, 0.5, [1.2, 1]); text('average speed = ' + nf(D) + ' ÷ ' + nf(T) + ' = ' + nf(D / T) + ' m/s', 50, 92, C.green, 3.4); });
      return;
    }
    const dt = /distance.time|d.t graph/.test(s);
    k.graph(x0, y0, gw, gh, dt ? (x) => x * x * 0.9 + 0.05 * x : (x) => (x < 0.6 ? 0.25 + x * 1.1 : 0.91), ph(t, 0.3, 2.6), C.blue, 'time', dt ? 'distance' : 'velocity');
    if (!dt) {
      alpha(ph(t, 3, 3.8), () => { line(x0 + 0.1 * gw, y0 - 0.36 * gh, x0 + 0.5 * gw, y0 - 0.36 * gh, C.orange, 0.5, [1, 1]); line(x0 + 0.5 * gw, y0 - 0.36 * gh, x0 + 0.5 * gw, y0 - 0.8 * gh, C.orange, 0.5, [1, 1]); text('gradient = acceleration', x0 + 0.52 * gw, y0 - 0.58 * gh, C.orange, 3.4, 'left'); });
      alpha(ph(t, 4.6, 5.6) * 0.9, () => { path((g) => { g.moveTo(x0, y0); for (let i = 0; i <= 60; i++) { const x = i / 60; g.lineTo(x0 + x * gw, y0 - (x < 0.6 ? 0.25 + x * 1.1 : 0.91) * gh); } g.lineTo(x0 + gw, y0); g.closePath(); }, 'rgba(0,0,0,0)', 0.1); k.ctx.fillStyle = 'rgba(134,227,182,.18)'; k.ctx.fill(); text('area under the line = distance', x0 + gw * 0.5, y0 - 0.15 * gh, C.green, 3.4); });
    } else alpha(ph(t, 3, 4), () => text('steeper line = faster', x0 + gw * 0.5, y0 - 0.7 * gh, C.orange, 3.4));
  });

  // a ball falling freely: from the sentence's own height (how long it takes, how fast it lands), or the first two seconds
  const ffRead = (s) => {
    if (/first second/.test(s)) return { secs: 1 };
    const f = s.match(rx('fallen # ?m after # ?s')); if (f) return { H: val(f[1]), T: val(f[2]) };
    const Ht = oneT(s, '(?:dropped|drop|drops|falls?|falling)\\b[^.]{0,30}?(?:from|through) (?:a |an |the )?(?:\\w+ )?# ?m\\b(?![\\/²])'), T = oneT(s, '(?:time|takes|in) # ?s\\b');
    const H = Ht != null ? val(Ht) : null;
    return H != null ? (T != null ? { H, Ht, T: val(T), Tt: T, meas: 1 } : { H }) : null;
  };
  def('freefall', /^(?!.*(kinetic energy|potential energy|\d ?j\b|joules|pressure|power|\d ?w\b|light gate|thrust|rocket|scales)).*(free fall|falls? freely|falls with|everything (near earth('s surface)? )?falls|\bdropped (from|through)|drop (a|an) (stone|ball|object)|dropped stone|accelerat\w* (of free fall|due to gravity)|gains? 9\.8 m\/s (every|each) second|g = 9\.8 m\/s²|g ≈ 9\.81|a = g = 9\.8|in the first second)/, (t, s) => {
    const v = read('freefall', t, s, ffRead), bare = !v && hasNum(s), g = v && v.meas ? Number((2 * v.H / (v.T * v.T)).toPrecision(3)) : gOf(s);
    const Tf = v ? (v.secs ? 2 : v.T || Math.sqrt(2 * v.H / g)) : 1.4, H = 0.5 * g * Tf * Tf, ky = 76 / H;
    const dt = v && v.secs ? 1 : nice(Tf / 6, [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2]), tdp = dt < 0.1 ? 2 : dt < 1 ? 1 : 0;
    const p = cyc(t, 4), tt = Math.min(1, p / 0.8) * Tf, y = 10 + 0.5 * g * tt * tt * ky;
    line(30, 8, 30, 90, C.faint, 0.4);
    for (let i = 0; i * dt <= Tf + 1e-9; i++) { const ti = i * dt, yy = 10 + 0.5 * g * ti * ti * ky; if (ti <= tt + 1e-9) { circ(30, yy, 2.4, 'rgba(255,184,107,.22)'); if (!bare) text(ti.toFixed(tdp) + ' s' + (v && v.secs && i ? ': fallen ' + nf(0.5 * g * ti * ti) + ' m' : ''), 26, yy, C.soft, 2.8, 'right'); } }
    circ(30, y, 3, C.orange); arrow(36, y, 36, y + 2 + 9.8 * (tt / Tf) * 1.4 * 1.2, C.green, 0.8, 2); if (!bare) text('v = ' + (g * tt).toFixed(1) + ' m/s', 40, y + 2, C.green, 3.3, 'left');
    rect(56, 18, 40, 24, 'rgba(255,255,255,.04)', C.faint, 0.4, 2); text('every second', 76, 25, C.soft, 3.2); text(bare ? 'g faster' : '+' + g + ' m/s faster', 76, 33, C.ink, 4, 'center', 600);
    text('the gaps grow: it is speeding up', 76, 52, C.soft, 2.9);
    if (v && tt >= Tf - 1e-6) alpha(ph(p, 0.82, 0.9), () => { rect(56, 60, 40, 20, 'rgba(134,227,182,.1)', C.green, 0.4, 2);
      if (v.secs) { text('1st second: ' + nf(0.5 * g) + ' m', 76, 66, C.green, 3.1); text('2nd second: ' + nf(1.5 * g) + ' m', 76, 73, C.green, 3.1); }
      else if (v.meas) { text('falls ' + v.Ht + ' m in ' + v.Tt + ' s', 76, 66, C.green, 3.1); text('g = 2 × ' + v.Ht + ' ÷ ' + v.Tt + '² = ' + nf(2 * v.H / (v.T * v.T)) + ' m/s²', 76, 73, C.green, 2.8); }
      else { text('falls ' + nf(H) + ' m in ' + (Tf < 1 ? Tf.toFixed(2) : Tf.toFixed(1)) + ' s', 76, 66, C.green, 3.1); text('lands at ' + nf(g * Tf) + ' m/s', 76, 73, C.green, 3.1); } });
  });

  // a car braking: thinking distance then braking distance (the sentence's own distances when it gives them)
  def('stopping', /stopping distance|thinking distance|braking distance|thinking time|brakes? (are )?(applied|on)|\bicy\b|wet road|glances at a phone/, (t, s) => {
    const v = read('stopping', t, s, (s) => { const T = one(s, 'thinking distance (?:is |doubles to |of )?# ?m\\b') ?? one(s, 'travels # ?m before'), B = one(s, 'braking distance (?:is |quadruples to |of )?# ?m\\b'); return T != null && B != null ? { T, B } : null; });
    const fr = v ? v.T / (v.T + v.B) : 0.35, y = 64, p = lin(t, 0.3, 6.4), think = fr, xs = 8, xB = 82, xT = xs + (xB - xs) * fr;
    ground(y + 1);
    let x; if (p < think) x = lerp(xs, xT, p / think); else { const q = (p - think) / (1 - think); x = xT + (xB - xT) * (1 - (1 - q) * (1 - q)); }
    car(x, y, C.blue);
    alpha(t > 0.3 ? 1 : 0, () => { circ(92, y - 14, 4, C.red); text('!', 92, y - 14, '#000', 5, 'center', 700); });
    alpha(p > 0.02 ? 1 : 0, () => { rect(xs, 76, Math.min(x, xT) - xs, 5, 'rgba(255,211,107,.6)'); text(v ? 'thinking ' + nf(v.T) + ' m' : 'thinking', (xs + Math.min(x, xT)) / 2, 86, C.yellow, 3.2); });
    alpha(p > think ? 1 : 0, () => { rect(xT, 76, x - xT, 5, 'rgba(255,143,138,.6)'); text(v ? 'braking ' + nf(v.B) + ' m' : 'braking', (xT + x) / 2, 86, C.red, 3.2); });
    alpha(ph(t, 6.6, 7.4), () => text(v ? 'stopping distance = ' + nf(v.T) + ' + ' + nf(v.B) + ' = ' + nf(v.T + v.B) + ' m' : 'stopping distance = thinking + braking', 50, 20, C.ink, 3.8));
  });

  // a ball thrown straight up: the sentence's own launch speed, with the clock and the velocity's sign
  def('throwup', /thrown (straight )?up|throw a ball up|projected upwards?|direction matters|taken as positive|taking up as positive|(up|upwards|down) (is|as) positive|sign tells|negative (velocity|displacement|acceleration)/, (t, s) => {
    const v = read('throwup', t, s, (s) => { const u = one(s, '(?:up|upwards) at # ?m\\/s') ?? one(s, '\\bu = \\+?# ?m\\/s') ?? one(s, '\\bu (?:as|becomes) [+−-]?# ?m\\/s'); return u != null ? { u: Math.abs(u) } : null; });
    const bare = !v && hasNum(s), down = /down (is|as) positive/.test(s), g = gOf(s), u = v ? v.u : 10, Tf = 2 * u / g, hm = u * u / (2 * g);
    const p = cyc(t, 5), tt = Math.min(1, p / 0.9) * Tf, h = u * tt - 0.5 * g * tt * tt, y = 82 - h / hm * 60, vv = u - g * tt, sv = down ? -vv : vv;
    ground(86, 20, 80); circ(46, y, 3, C.orange);
    arrow(54, y, 54, y - (vv / u) * 14, vv >= 0 ? C.blue : C.red, 0.9, 2.2);
    text(bare ? 'v: ' + (sv >= 0 ? '+' : '−') : 'v = ' + (sv >= 0 ? '+' : '−') + Math.abs(sv).toFixed(1) + ' m/s', 58, y - (vv / u) * 7, vv >= 0 ? C.blue : C.red, 3.3, 'left');
    arrow(36, y - 4, 36, y + 8, C.green, 0.8, 2); text(bare ? 'a = ' + (down ? '+g' : '−g') : 'a = ' + (down ? '+' : '−') + g, 33, y + 4, C.green, 3, 'right');
    if (!bare) text('t = ' + tt.toFixed(1) + ' s', 8, 12, C.soft, 3.4, 'left');
    rect(70, 10, 26, 22, 'rgba(255,255,255,.04)', C.faint, 0.4, 2); arrow(76, 27, 76, 14, down ? C.red : C.blue, 0.7, 1.8); text(down ? '− up' : '+ up', 86, 16, down ? C.red : C.blue, 3.2); arrow(76, 22, 76, 30, down ? C.blue : C.red, 0.7, 1.8); text(down ? '+ down' : '− down', 86, 26, down ? C.blue : C.red, 3.2);
  });

  // a car speeding up, cruising or braking: the sentence's own speeds and times, stage by stage
  const carRead = (s) => {
    const ev = [], add = (src, f) => { for (const m of s.matchAll(rx(src, 'g'))) ev.push([m.index, f(m)]); };
    add('from rest to # ?m\\/s in # ?s\\b', (m) => ({ from0: 1, to: val(m[1]), T: val(m[2]) }));
    add('reaches # ?m\\/s in # ?s\\b', (m) => ({ to: val(m[1]), T: val(m[2]) }));
    add('from # ?m\\/s to rest in # ?s\\b', (m) => ({ u: val(m[1]), to: 0, T: val(m[2]) }));
    add('at # ?m\\/s accelerates at # ?m\\/s² for # ?s\\b', (m) => ({ u: val(m[1]), a: val(m[2]), T: val(m[3]) }));
    add('cruises for # ?s\\b', (m) => ({ a: 0, T: val(m[1]) }));
    add('stops in # ?s\\b', (m) => ({ to: 0, T: val(m[1]) }));
    if (!ev.length) return null;
    ev.sort((a, b) => a[0] - b[0]);
    let v = 0; const st = [];
    for (const [, e] of ev) { if (e.u != null) v = e.u; else if (e.from0) v = 0; if (!(e.T > 0)) continue; const a = e.a != null ? e.a : (e.to - v) / e.T; st.push({ u: v, a, T: e.T, given: e.a != null }); v += a * e.T; }
    return st.length ? st : null;
  };
  const carAt = (st, tt) => { let x = 0, a0 = 0; for (const p of st) { const d = Math.min(p.T, Math.max(0, tt - a0)); if (tt <= a0 + p.T) return { x: x + p.u * d + 0.5 * p.a * d * d, v: p.u + p.a * d, a: p.a }; x += p.u * p.T + 0.5 * p.a * p.T * p.T; a0 += p.T; } const l = st[st.length - 1]; return { x, v: l.u + l.a * l.T, a: l.a }; };
  def('car', /^(?!.*(\blight\b|evaporat|frame|orbit|burns?\b|field|charge|shm|cycle|ω|omega|graph|rotat|tunnel|roundabout|circle|loop|centre|oscillat|displacement|electron|proton|photon|wave|uniform)).*(accelerat|decelerat|speeds? up|slows? down|initial velocity|final velocity|constant velocity|pulls away|from rest to|cruises)/, (t, s) => {
    const st = read('car', t, s, carRead), bare = !st && hasNum(s);
    ground(62);
    if (!st) {
      const p = cyc(t, 6), a = 1, tt = p * 6, x = 8 + Math.min(80, 0.5 * a * tt * tt * 4.4), v = a * tt;
      for (let i = 0; i <= Math.floor(tt); i++) { const xi = 8 + Math.min(80, 0.5 * a * i * i * 4.4); circ(xi, 68, 1, C.yellow); if (!bare) text(i + ' s', xi, 73, C.soft, 2.6); }
      car(x, 61, C.blue);
      at(50, 28, 0, () => { arc(0, 0, 12, Math.PI, Math.PI * 2, C.soft, 0.6); const ang = Math.PI + cl(v / 6) * Math.PI; line(0, 0, Math.cos(ang) * 10, Math.sin(ang) * 10, C.orange, 0.8); circ(0, 0, 1.2, C.orange); if (!bare) text((v * 2).toFixed(0) + ' m/s', 0, 6, C.ink, 3.6, 'center', 600); });
      text(bare ? 'the dots, at equal times, spread out: it is speeding up' : 'the dots, one each second, spread out: it is speeding up', 50, 86, C.soft, 3);
      return;
    }
    const Tt = st.reduce((a, p) => a + p.T, 0), D = carAt(st, Tt).x || 1, vmax = Math.max(...st.map((p) => Math.max(p.u, p.u + p.a * p.T))) || 1;
    const p = cyc(t, 7.5), tt = Math.min(1, p / 0.8) * Tt, now = carAt(st, tt), X = (x) => 8 + 80 * x / D, dtk = nice(Tt / 8, [0.5, 1, 2, 4, 5, 10, 20, 25, 50, 100]);
    let lastL = -99;
    for (let i = 0; i * dtk <= tt + 1e-9; i++) { const xi = X(carAt(st, i * dtk).x); circ(xi, 68, 1, C.yellow); if (xi - lastL > 6) { text(nf(i * dtk) + ' s', xi, 73, C.soft, 2.4); lastL = xi; } }
    car(X(now.x), 61, C.blue);
    at(50, 40, 0, () => { arc(0, 0, 9, Math.PI, Math.PI * 2, C.soft, 0.6); const ang = Math.PI + cl(now.v / vmax) * Math.PI; line(0, 0, Math.cos(ang) * 7.5, Math.sin(ang) * 7.5, C.orange, 0.8); circ(0, 0, 1, C.orange); text(nf(now.v) + ' m/s', 0, 5, C.ink, 3.4, 'center', 600); });
    // what each stage works out to, shown as the car finishes it
    const lines = []; let a0 = 0;
    st.forEach((q) => { const v1 = q.u + q.a * q.T; const l = q.given ? 'v = u + a t = ' + nf(q.u) + ' + ' + nf(q.a) + ' × ' + nf(q.T) + ' = ' + nf(v1) + ' m/s' : q.a === 0 ? nf(a0) + '–' + nf(a0 + q.T) + ' s: a steady ' + nf(q.u) + ' m/s, a = 0' : 'a = ' + (q.u ? '(' + nf(v1) + ' − ' + nf(q.u) + ')' : nf(v1)) + ' ÷ ' + nf(q.T) + ' = ' + nf(q.a) + ' m/s²'; lines.push([a0 + q.T, l]); a0 += q.T; });
    const ds = st.map((q) => q.u * q.T + 0.5 * q.a * q.T * q.T);
    lines.push([Tt, st.length > 1 ? 'distance = ' + ds.map(nf).join(' + ') + ' = ' + nf(D) + ' m' : 'distance = ½ × (' + nf(st[0].u) + ' + ' + nf(st[0].u + st[0].a * st[0].T) + ') × ' + nf(st[0].T) + ' = ' + nf(D) + ' m']);
    lines.forEach(([tEnd, l], i) => alpha(tt >= tEnd - 1e-6 ? 1 : 0, () => text(l, 50, 6 + i * 5.6, i === lines.length - 1 ? C.green : C.ink, 3.1)));
    text(now.a > 0 ? 'speeding up: the dots spread out' : now.a < 0 ? 'slowing down: the dots bunch up' : 'steady speed: the dots are evenly spaced', 50, 84, C.soft, 3.1);
    text('a dot every ' + nf(dtk) + ' s', 50, 90, C.faint, 2.7);
  }, true);

  /* ================= Newton's first and third laws, falling with drag (before the general force words) ================= */
  def('terminal', /terminal velocity|skydiver|parachut|drag equals (its|the) weight|drag (grows|increases) with speed|air resistance grows|raindrop (falling|reaches)/, (t) => {
    const p = cyc(t, 9), tt = p * 9, open = tt > 5.2, v = open ? 8 + 34 * Math.exp(-(tt - 5.2) * 1.6) : 42 * (1 - Math.exp(-tt * 0.7)), drag = open ? Math.min(1.6, (v / 8) * (v / 8) * 0.9) : (v / 42) * (v / 42);
    const x = 30, y = 40;
    if (open) { arc(x, y - 16, 12, Math.PI, 2 * Math.PI, C.orange, 1); line(x - 12, y - 16, x - 2, y - 3, C.soft, 0.3); line(x + 12, y - 16, x + 2, y - 3, C.soft, 0.3); }
    circ(x, y - 2, 2.2, C.ink); line(x, y, x, y + 8, C.ink, 0.8); line(x - 5, y + 2, x + 5, y + 2, C.ink, 0.7); line(x, y + 8, x - 3, y + 13, C.ink, 0.7); line(x, y + 8, x + 3, y + 13, C.ink, 0.7);
    arrow(x + 8, y + 4, x + 8, y + 22, C.green, 1, 2.4); text('weight', x + 10, y + 18, C.green, 3, 'left');
    arrow(x - 8, y + 4, x - 8, y + 4 - 18 * Math.min(1.2, drag), C.red, 1, 2.4); text('drag', x - 10, y - 6, C.red, 3, 'right');
    const gx = 56, gy = 70; k.graph(gx, gy, 38, 40, (q) => { const T = q * 9; return T > 5.2 ? (8 + 34 * Math.exp(-(T - 5.2) * 1.6)) / 46 : 42 * (1 - Math.exp(-T * 0.7)) / 46; }, p, C.blue, 'time', 'speed');
    text(open ? 'parachute open: more drag, a slower steady speed' : drag > 0.95 ? 'drag = weight: steady terminal velocity' : 'speeding up: drag grows', 50, 90, C.ink, 3.2);
  });

  def('inertia', /^(?!.*(\d ?k?w\b|power|frame|thermodynam|first law also|centrifugal|roundabout|turning car)).*(inertia|first law|keeps? (on )?(moving|going)|stays? at rest|remains? at rest|continues? (to move|at)|no resultant force|resultant force (on an object )?is zero|lurch)/, (t) => {
    const p = cyc(t, 6), x = 6 + p * 90;
    rect(4, 60, 92, 6, 'rgba(160,200,255,.12)'); text('ice: almost no friction', 50, 72, C.soft, 3);
    for (let i = 0; i < 10; i++) { const xi = 6 + i * 9; if (xi < x) circ(xi, 56, 0.9, C.yellow); }
    circ(x, 55, 4, C.orange); arrow(x + 5, 55, x + 15, 55, C.blue, 0.8, 2);
    text('no resultant force: same speed, same direction', 50, 24, C.ink, 3.6);
    text('the dots are evenly spaced', 50, 31, C.soft, 3.2);
  });

  def('pairs', /^(?!.*(pressure|charges|current|induced|atmosphere|latent|wires?\b|field)).*(third.law|(force|forces) (come )?in pairs|equal and opposite|pushes? back|reaction force|newton.s third|act on different objects)/, (t) => {
    const p = cyc(t, 5), push = p < 0.2, d = push ? 0 : (p - 0.2) * 40;
    ground(76);
    const fig = (x, col, dir) => { circ(x, 46, 3, col); line(x, 49, x, 63, col, 1); line(x, 63, x - 3, 75, col, 0.9); line(x, 63, x + 3, 75, col, 0.9); line(x, 53, x + dir * 6, 53, col, 0.9); };
    fig(44 - d, C.blue, 1); fig(56 + d, C.orange, -1);
    if (push || p < 0.3) { arrow(50, 40, 64, 40, C.orange, 1, 2.4); arrow(50, 40, 36, 40, C.blue, 1, 2.4); text('A pushes B', 62, 34, C.orange, 3); text('B pushes A', 38, 34, C.blue, 3); }
    text('the two forces are equal in size and opposite in direction', 50, 88, C.ink, 3.2); text('and act on different objects', 50, 94, C.soft, 3);
  });

  /* ================= mass, weight, density ================= */
  // the same mass weighed on Earth and on the Moon (the sentence's own mass when it gives one)
  const massRead = (s) => { const m = oneT(s, '# ?kg\\b'); if (m) return { m: val(m), mt: m + ' kg' }; const g = oneT(s, '# ?g (?:of|bag|apple|mass|book)'); return g ? { m: val(g) / 1000, mt: g + ' g' } : null; };
  def('moon', /^(?!.*beam balance).*((on|to) the moon.{0,80}(weigh|\bg\b|mass|n\/kg|1\.6)|(weigh|mass|\bg\b|n\/kg).{0,80}(on|to) the moon|weigh(s)? less|same mass .{0,30}(moon|planet))/, (t, s) => {
    const v = read('moon', t, s, massRead), bare = !v && hasNum(s), m = v ? v.m : 10, gE = gOf(s), gM = /1\.62/.test(s) ? 1.62 : 1.6;
    [[28, 'Earth', gE, C.blue], [72, 'Moon', gM, C.soft]].forEach(([x, n, g, col], j) => {
      const p = ph(t, 0.5 + j * 1.6, 1.8 + j * 1.6);
      text(n + ': g = ' + g + ' N/kg', x, 12, col, 3.6, 'center', 600);
      line(x, 20, x, 30, C.soft, 0.4); rect(x - 4, 30, 8, 18, '#0d0d0f', C.ink, 0.5, 1); const ext = 4 + 10 * p * g / 9.8; line(x, 34, x, 34 + ext, C.ink, 0.4); rect(x - 2.5, 34 + ext, 5, 1, C.orange);
      line(x, 48, x, 54, C.soft, 0.4); rect(x - 8, 54, 16, 12, C.metal, null, 0, 1); text(bare ? 'mass m' : v ? v.mt : '10 kg', x, 60, '#000', 3.1, 'center', 600);
      arrow(x, 67, x, 67 + 14 * p * g / 9.8, C.green, 0.9, 2.2);
      alpha(p, () => text(bare ? 'weight m × ' + g : 'weight ' + nf(m * g) + ' N', x, 88, C.green, 3.6, 'center', 600));
    });
    alpha(ph(t, 4, 5), () => text('the mass does not change; the weight does', 50, 96, C.ink, 3.4));
  });

  def('weight', /^(?!.*(thrust|rocket|staging|momentum|slope|pulley|loop|paper clip|third.law|pair\b|partner|tension|ladder)).*(\bweight\b|newtons? per kilogram|n\/kg|gravitational field strength|w ?= ?mg|pull of gravity)/, (t, s) => {
    const v = read('weight', t, s, massRead), bare = !v && hasNum(s), g = gOf(s), m = v ? v.m : 2, W = m * g, def0 = !v && !bare;
    const p = ph(t, 0.4, 2);
    line(40, 6, 40, 14, C.soft, 0.5); rect(34, 14, 12, 30, '#0d0d0f', C.ink, 0.6, 1.5); for (let i = 0; i <= 5; i++) { line(34, 17 + i * 5, 37, 17 + i * 5, C.soft, 0.3); if (def0) text(String(i * 5), 32, 17 + i * 5, C.soft, 2.4, 'right'); }
    const ext = 1 + p * 19.6; line(40, 16, 40, 16 + ext * 0.98, C.ink, 0.4); rect(36, 16 + ext, 8, 1.2, C.orange);
    line(40, 44, 40, 50 + p * 2, C.soft, 0.4); rect(31, 50 + p * 2, 18, 13, C.metal, null, 0, 1.5); text(bare ? 'm' : v ? v.mt : '2 kg', 40, 56.5 + p * 2, '#000', 3.3, 'center', 600);
    arrow(40, 64 + p * 2, 40, 64 + p * 2 + 16 * p, C.green, 1, 2.6); alpha(p, () => text('weight', 44, 74, C.green, 3.4, 'left'));
    alpha(ph(t, 2.4, 3.4), () => { rect(52, 22, 46, 26, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('W = m × g', 75, 29, C.ink, 3.8, 'center', 600);
      if (bare) text('weight in N = mass in kg × g in N/kg', 75, 37, C.green, 2.7);
      else { text('= ' + (v ? v.mt : '2 kg') + ' × ' + g + ' N/kg', 75, 36, C.green, 3.3); text('= ' + nf(W) + ' N', 75, 43, C.green, 3.8, 'center', 600); } });
  }, true);

  def('balance', /beam balance|top.pan|kitchen scales|compares? (an unknown mass|two masses|masses)|balances it against/, (t) => {
    const p = ph(t, 1.2, 2.6), tilt = lerp(0.22, 0, p) + 0.02 * Math.sin(t * 2.4) * (1 - p);
    poly([[46, 80], [54, 80], [50, 46]], 'rgba(255,255,255,.08)', C.ink, 0.5); ground(80, 30, 70);
    at(50, 46, tilt, () => { line(-34, 0, 34, 0, C.ink, 1); [[-30, 1], [30, -1]].forEach(([x]) => { line(x, 0, x - 6, 12, C.soft, 0.4); line(x, 0, x + 6, 12, C.soft, 0.4); line(x - 8, 12, x + 8, 12, C.ink, 0.8); });
      at(-30, 12, -tilt, () => { circ(0, -4, 4, C.purple); text('?', 0, -4, '#000', 3.6, 'center', 700); });
      at(30, 12, -tilt, () => { rect(-5, -5, 4, 5, C.metal); if (p > 0.05) rect(1, -4 * p, 3, 4 * p, C.metal); }); });
    alpha(ph(t, 2.8, 3.6), () => text('level: the two masses are equal', 50, 92, C.green, 3.6));
  });

  // density: three blocks of the same volume, or the sentence's own block (mass and volume) or its own list of densities
  const RHOS = ['water', 'aluminium', 'iron', 'gold', 'steel', 'copper', 'cork', 'air', 'wood', 'lead', 'ice'];
  const densRead = (s) => {
    const mm = s.match(rx('# ?(kg|g)\\b(?![\\/a-z])')), vv = s.match(rx('# ?(cm³|m³)')), rr = s.match(rx('# ?(kg\\/m³|g\\/cm³)'));
    if (mm && vv) { const m = val(mm[1]), V = val(vv[1]), mg = vv[2] === 'cm³' ? (mm[2] === 'kg' ? m * 1000 : m) : (mm[2] === 'g' ? m / 1000 : m); const rho = mg / V; return { one: 1, mt: mm[1] + ' ' + mm[2], Vt: vv[1] + ' ' + vv[2], rho, ru: vv[2] === 'cm³' ? 'g/cm³' : 'kg/m³' }; }
    if (rr && vv) { const rho = val(rr[1]), V = val(vv[1]); return { find: 1, rt: rr[1] + ' ' + rr[2], Vt: vv[1] + ' ' + vv[2], m: rho * V, mu: rr[2] === 'g/cm³' ? 'g' : 'kg' }; }
    const list = []; for (const m of s.matchAll(rx('\\b(' + RHOS.join('|') + ')(?:’s)?(?: is| about|,)* # ?(kg\\/m³)?', 'g'))) list.push([m[1], val(m[2])]);
    if (list.length >= 2 && /kg\/m³/.test(s)) return { list: list.slice(0, 3) };
    return null;
  };
  def('density', /^(?!.*(settle|honey|energy density|field|lines|ideal|molecule|\bre\b|hydrometer|floats?\b|average density|submarine|displace|pressure|depth)).*(density|densities|kg\/m³|g\/cm³|mass per unit volume|ρ ?= ?m ?\/ ?v)/, (t, s) => {
    const v = read('density', t, s, densRead), bare = !v && hasNum(s);
    if (v && (v.one || v.find)) {
      const p = ph(t, 0.4, 1.4);
      ground(72, 30, 70); alpha(p, () => { rect(38, 46, 24, 26, C.metal, null, 0, 1); text(v.one ? v.mt : '?', 50, 57, '#000', 3.4, 'center', 600); text(v.Vt, 50, 64, '#000', 3, 'center'); });
      alpha(ph(t, 1.8, 2.8), () => { rect(10, 14, 80, 18, 'rgba(134,227,182,.1)', C.green, 0.4, 2);
        if (v.one) { text('density = mass ÷ volume', 50, 20, C.soft, 3.2); text('= ' + v.mt + ' ÷ ' + v.Vt + ' = ' + nf(v.rho) + ' ' + v.ru, 50, 27, C.green, 3.5, 'center', 600); }
        else { text('mass = density × volume', 50, 20, C.soft, 3.2); text('= ' + v.rt + ' × ' + v.Vt + ' = ' + nf(v.m) + ' ' + v.mu, 50, 27, C.green, 3.5, 'center', 600); } });
      if (v.one && v.ru === 'g/cm³') alpha(ph(t, 3.2, 4), () => text('= ' + nf(v.rho * 1000) + ' kg/m³', 50, 84, C.soft, 3.4));
      return;
    }
    const cubes = v && v.list ? v.list.map(([n, r], i) => [n, r, ({ water: C.blue, aluminium: C.metal, iron: '#9aa0aa', steel: '#9aa0aa', lead: '#7d8590', gold: C.yellow, copper: C.orange, cork: C.wood, wood: C.wood, ice: 'rgba(220,240,255,.8)', air: C.soft })[n] || ['#9aa0aa', C.metal, C.purple][i]]) : [['cork', 0.24, C.wood], ['water', 1.0, C.blue], ['iron', 7.9, C.metal]];
    const top = cubes.reduce((a, c) => Math.max(a, c[1]), 0);
    text(v ? 'density in kg/m³' : bare ? 'the same volume of each' : 'same volume, 10 cm³ each', 50, 10, C.soft, 3.4);
    cubes.forEach(([n, rho, col], i) => { const x = 20 + i * 30, p = ph(t, 0.4 + i * 0.7, 1.2 + i * 0.7);
      ground(72, x - 12, x + 12); const press = (v ? 10 * rho / top : Math.min(10, rho * 1.3)) * p;
      rect(x - 10, 72, 20, 3, 'rgba(255,255,255,.1)', C.soft, 0.4); rect(x - 7, 56 + press * 0.1, 14, 14, col, null, 0, 1); text(n, x, 63, '#000', n.length > 6 ? 2.3 : 3.2, 'center', 600);
      alpha(p, () => { if (v) text(nf(rho), x, 80, C.green, 3.6, 'center', 600); else if (!bare) { text((rho * 10).toFixed(rho < 1 ? 1 : 0) + ' g', x, 80, C.ink, 3.6, 'center', 600); text('ρ = ' + rho + ' g/cm³', x, 86, C.green, 3); } });
    });
    if (bare) alpha(ph(t, 2.4, 3), () => { arrow(14, 90, 86, 90, C.soft, 0.5, 1.8); text('denser: more mass in the same volume', 50, 95, C.soft, 3); });
    alpha(ph(t, 3, 4), () => { rect(20, 24, 60, 14, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('density = mass ÷ volume', 50, 31, C.green, 4, 'center', 600); });
  });

  def('float', /^(?!.*(astronaut|space station|orbit|magnet|ripple|cork on a|bobs|rises|convection|freez|layers? of (air|atoms)|outer layers|snowshoe|\bsun\b|tyres|sinks in\b)).*(floats? (in|on|because|if|deeper|flat)|\bfloating (body|condition)|it floats|would float|sinks (in|if|until)|it sinks|average density|upthrust|less dense than (the )?(liquid|water|fluid)|denser than (the )?(liquid|water)|settle (in layers|with)|do not mix|displaces? (its own weight|\d)|must displace|hydrometer|submarine)/, (t, s) => {
    const hn = /honey/.test(s) ? 'honey' : 'syrup', dens = cached('float', s, (s) => ({ h: oneT(s, 'honey,? (?:about )?# ?kg'), o: oneT(s, 'oil,? (?:about )?# ?kg') }));
    rect(30, 14, 40, 74, k.C.glass, C.ink, 0.6, 1);
    rect(30.3, 66, 39.4, 21.7, 'rgba(255,184,107,.35)'); rect(30.3, 44, 39.4, 22, C.water); rect(30.3, 30, 39.4, 14, 'rgba(255,211,107,.25)');
    text(hn, 74, 77, C.orange, 3, 'left'); text('water', 74, 55, C.blue, 3, 'left'); text('oil', 74, 37, C.yellow, 3, 'left');
    if (dens.h || dens.o) { if (dens.h) text(dens.h + ' kg/m³', 74, 81, C.soft, 2.6, 'left'); text('1000 kg/m³', 74, 59, C.soft, 2.6, 'left'); if (dens.o) text(dens.o + ' kg/m³', 74, 41, C.soft, 2.6, 'left'); }
    const drop = (y0, y1, a, b) => lerp(y0, y1, ph(t, a, b));
    circ(42, drop(6, 41, 0.3, 2.2), 2.6, C.wood); text('cork', 26, 41, C.wood, 2.8, 'right');
    rect(53, drop(4, 61, 0.8, 3.2), 6, 5, C.green); text('plastic', 26, 63, C.green, 2.8, 'right');
    circ(48, drop(6, 84, 1.4, 3.8), 2.4, C.metal); text('steel', 26, 84, C.metal, 2.8, 'right');
    alpha(ph(t, 4, 5), () => text('each sinks until it meets something denser', 50, 96, C.ink, 3.3));
  });

  /* ================= forces ================= */
  def('bow', /^(?!.*(rainbow|violet)).*(½ ?ke|1\/2 ?ke|elastic (potential )?(energy|store)|stretched spring (with .{0,40})?stores|catapult|\bbows?\b|bow and arrow)/, (t, s) => {
    const v = cached('bow', s, (s) => { const kk = oneT(s, 'k = # ?n\\/m'), e = oneT(s, '(?:pulled back|stretched by|extension of) # ?m\\b'); return kk && e ? { k: kk, e } : null; });
    const p = cyc(t, 4), pull = p < 0.6 ? ph(p, 0, 0.6) : 1 - ph(p, 0.6, 0.66), x = 30 - pull * 16;
    arc(36, 50, 30, -1.1, 1.1, C.wood, 1.4); line(36 + Math.cos(-1.1) * 30, 50 + Math.sin(-1.1) * 30, x, 50, C.ink, 0.4); line(36 + Math.cos(1.1) * 30, 50 + Math.sin(1.1) * 30, x, 50, C.ink, 0.4);
    const ax = p < 0.6 ? x : x + (p - 0.6) * 260; arrow(ax - 2, 50, ax + 26, 50, C.soft, 0.6, 2);
    rect(76, 14, 8, 30, 'rgba(255,255,255,.05)', C.faint, 0.4); rect(76, 44 - 30 * pull * pull, 8, 30 * pull * pull, C.orange); text('elastic', 80, 50, C.orange, 3); text('store', 80, 54, C.orange, 3);
    text('E = ½ k e²', 50, 84, C.green, 4, 'center', 600);
    if (v) text('= ½ × ' + v.k + ' × ' + v.e + '² = ' + nf(0.5 * val(v.k) * val(v.e) * val(v.e)) + ' J', 50, 91, C.green, 3.5);
  });

  // a spring and its extension: the sentence's own lengths, load and spring constant when it gives them
  const springRead = (s) => {
    if (/period|amplitude|top speed|frequency/.test(s)) return null;
    const F = one(s, '# ?n\\b(?!\\/)'), kk = one(s, 'k = # ?n\\/m') ?? one(s, '# ?n\\/m spring');
    const L0 = one(s, '(?<!so the )spring (?:is )?# ?cm long') ?? one(s, '# ?cm long with no load');
    const L1 = one(s, '(?:stretches to|stretched to|reads|so the spring is) # ?cm');
    const xm = s.match(rx('(?:extension (?:is |doubles to |of )|stretches (?:it )?(?:by )?(?:only )?(?:about )?|x = )# ?(mm|cm|m)\\b'));
    let x = L0 != null && L1 != null ? (L1 - L0) / 100 : xm ? val(xm[1]) / (xm[2] === 'mm' ? 1000 : xm[2] === 'cm' ? 100 : 1) : null;
    if (x == null && F != null && kk != null) x = F / kk;
    if (x == null) return null;
    return { F, k: kk != null ? kk : F != null ? F / x : null, x, L0: L0 != null ? L0 : L1 != null ? L1 - x * 100 : null, L1: L1 != null ? L1 : L0 != null ? L0 + x * 100 : null };
  };
  const xTxt = (x) => (x < 0.1 ? nf(x * 100) + ' cm' : nf(x) + ' m');
  def('spring', /^(?!.*(extension leads?|extension \(a level|springs back|slinky|coil of the spring|explosion)).*(springs?\b|hooke|\bextension\b|limit of proportionality|elastic limit|spring constant|stretch(es|ed|ing)? (a |the )?(spring|wire|rubber|band))/, (t, s) => {
    const v = read('spring', t, s, springRead), bare = !v && hasNum(s);
    if (v) {
      const top = 10, x = 30, hasL = v.L0 != null, Lmax = hasL ? v.L1 : null, sc = hasL ? 58 / Lmax : 0, L0d = hasL ? v.L0 * sc : 22, L1d = hasL ? v.L1 * sc : 22 + Math.min(30, 12 + 18 * cl(v.x * 20)), on = ph(t, 1.2, 2.4), len = lerp(L0d, L1d, on);
      line(14, top, 46, top, C.soft, 1);
      path((g) => { g.moveTo(x, top); const coils = 12; for (let i = 0; i <= coils * 8; i++) { const f = i / (coils * 8); g.lineTo(x + Math.sin(f * coils * Math.PI * 2) * 4, top + 2 + f * len); } }, C.ink, 0.5);
      alpha(ph(t, 0.8, 1.2), () => { rect(x - 6, top + 2 + len, 12, 7, C.metal, null, 0, 0.8); if (v.F != null) text(nf(v.F) + ' N', x + 8, top + 6 + len, C.green, 3.4, 'left'); });
      line(14, top, 14, top + 74, C.yellow, 0.5);
      if (hasL) for (let c = 0; c <= Lmax + 0.01; c += Lmax > 40 ? 10 : 5) { line(14, top + 2 + c * sc, 17, top + 2 + c * sc, C.yellow, 0.35); text(String(c), 11, top + 2 + c * sc, C.yellow, 2.4, 'right'); }
      line(12, top + 2 + L0d, x - 6, top + 2 + L0d, C.soft, 0.4, [1, 1]); if (hasL) text(nf(v.L0) + ' cm', x + 8, top + 2 + L0d, C.soft, 3, 'left');
      alpha(on, () => { line(12, top + 2 + L1d, x - 6, top + 2 + L1d, C.orange, 0.4, [1, 1]); arrow(x - 9, top + 2 + L0d, x - 9, top + 2 + L1d, C.orange, 0.5, 1.6); if (hasL) text(nf(v.L1) + ' cm', x + 8, top + 2 + L1d + (v.F != null ? 9 : 0), C.orange, 3, 'left'); });
      alpha(ph(t, 2.8, 3.8), () => { const lines = [hasL ? 'extension = ' + nf(v.L1) + ' − ' + nf(v.L0) + ' = ' + xTxt(v.x) : 'extension x = ' + xTxt(v.x)];
        if (v.F != null && v.k != null) lines.push(/squash/.test(s) || /k = /.test(s) && !hasL ? 'x = F ÷ k = ' + nf(v.F) + ' ÷ ' + nf(v.k) + ' = ' + nf(v.x) + ' m' : 'k = F ÷ x = ' + nf(v.F) + ' ÷ ' + nf(v.x) + ' = ' + nf(v.k) + ' N/m');
        rect(50, 30, 48, 7 + lines.length * 7, 'rgba(134,227,182,.1)', C.green, 0.4, 2); lines.forEach((l, i) => text(l, 74, 36 + i * 7, i ? C.green : C.ink, 3)); });
      alpha(ph(t, 4, 5), () => text('only the extension grows with the load, not the whole length', 50, 94, C.soft, 3));
      return;
    }
    const n = Math.min(4, Math.floor(t / 1.6)), top = 8, len = 18 + n * 7, x = 30;
    line(14, top, 46, top, C.soft, 1);
    path((g) => { g.moveTo(x, top); const coils = 12; for (let i = 0; i <= coils * 8; i++) { const f = i / (coils * 8); g.lineTo(x + Math.sin(f * coils * Math.PI * 2) * 4, top + 2 + f * len); } }, C.ink, 0.5);
    for (let i = 0; i < n; i++) rect(x - 5, top + 2 + len + i * 5, 10, 4.4, C.metal, null, 0, 0.8);
    if (!bare) text(n + ' N', x + 8, top + 4 + len + n * 2.5, C.green, 3.4, 'left');
    line(14, top, 14, top + 72, C.yellow, 0.5); for (let i = 0; i <= 12; i++) { line(14, top + 2 + i * 6, i % 2 ? 16 : 18, top + 2 + i * 6, C.yellow, 0.35); if (i % 2 === 0 && !bare) text(String(i / 2), 11, top + 2 + i * 6, C.yellow, 2.6, 'right'); }
    line(12, top + 2 + len, x - 6, top + 2 + len, C.orange, 0.4, [1, 1]);
    // the graph: one point per mass, on a straight line
    const gx = 56, gy = 82; k.graph(gx, gy, 36, 46, (q) => q, 1, 'rgba(0,0,0,0)', 'extension', 'force');
    for (let i = 0; i <= n; i++) circ(gx + i * 8, gy - i * 10, 1.2, C.orange);
    if (n >= 2) line(gx, gy, gx + n * 8, gy - n * 10, C.blue, 0.5);
    alpha(n >= 3 ? 1 : 0, () => text('F = k x: double the force, double the stretch', 50, 94, C.ink, 3.2));
  });

  // the same force on two masses (the sentence's own force and masses when it gives them)
  def('fma', /f ?= ?ma|force (equals|=) mass|mass times acceleration|one newton (gives|is)|twice the mass|double the (mass|force)|accelerat\w* is proportional|resultant force .{0,30}(mass|accelerat)/, (t, s) => {
    const v = read('fma', t, s, (s) => { let F = oneT(s, '(?:force of|push of|with) # ?n\\b') || oneT(s, '# ?n\\b(?!\\/)'); if (!F && /one newton/.test(s)) F = '1'; const ms = every(s, '# ?kg\\b').map((m) => m[1]); return F && ms.length ? { F, ms: ms.slice(0, 2) } : null; });
    const bare = !v && hasNum(s), Ft = v ? v.F : '2', F = val(Ft), ms = v ? v.ms : ['1', '2'];
    const p = cyc(t, 5), tt = p * 5, aMax = F / Math.min(...ms.map(val));
    const ys = ms.length > 1 ? [30, 70] : [50];
    ms.forEach((mt, j) => { const m = val(mt), a = F / m, y = ys[j], x = 10 + Math.min(70, 0.5 * (2 * a / aMax) * tt * tt * 3.6), w = 12 + j * 4;
      ground(y + 8); rect(x, y - 4 + (j ? -3 : 0), w, 10 + (j ? 3 : 0), j ? C.metal : 'rgba(255,255,255,.14)', C.ink, 0.5, 1); text(bare ? (j ? 'm₂' : 'm₁') : mt + ' kg', x + w / 2, y + 1 - (j ? 1.5 : 0), j ? '#000' : C.ink, 3, 'center', 600);
      arrow(x - 10, y + 1, x - 0.5, y + 1, C.orange, 1, 2.2); text(bare ? 'F' : Ft + ' N', x - 6, y - 4, C.orange, 3);
      text(bare ? (j ? 'smaller a' : 'larger a') : 'a = ' + nf(a) + ' m/s²', 96, y - 8, C.green, 3.4, 'right'); });
    const r = ms.length > 1 ? val(ms[1]) / val(ms[0]) : 0;
    text(ms.length < 2 ? (bare ? 'F = m a' : 'F = m a: ' + Ft + ' N = ' + ms[0] + ' kg × ' + nf(F / val(ms[0])) + ' m/s²') : bare ? 'same force, more mass: less acceleration' : Math.abs(r - 2) < 1e-6 ? 'same force, double the mass: half the acceleration' : 'same force, ' + nf(r) + ' times the mass: 1/' + nf(r) + ' of the acceleration', 50, 92, C.ink, 3.3);
  });

  // forces along one line: the sentence's own forces, each on the side it pushes, and what is left over
  const resRead = (s) => {
    const R = [], L = []; let res = null;
    for (const m of s.matchAll(rx('# ?n\\b(?!\\/| ?m\\b)', 'g'))) {
      const v = val(m[1]), a = s.slice(m.index + m[0].length, m.index + m[0].length + 22), b = s.slice(Math.max(0, m.index - 26), m.index);
      if (/resultant (force )?(of|is)[^=]*=?\s*$|resultant (force )?(of|is) $|= $/.test(b) && /resultant/.test(b)) { res = v; continue; }
      if (/^ ?(to the left|of drag|of friction|of air|of resistance|backwards|west)/.test(a) || /against $/.test(b)) L.push(v);
      else if (/^ ?(to the right|of driving|forwards|east)/.test(a) || /(push\w*|pulls?|with) (a [^,]{0,20})?$/.test(b)) R.push(v);
    }
    const m = one(s, '# ?kg\\b'), dec = one(s, 'decelerates at # ?m\\/s²');
    if (R.length + L.length) return { R, L, m };
    if (res != null && m != null) return { R: [], L: [], m, res, dec };
    return null;
  };
  def('resultant', /^(?!.*(\bkw\b|power|centre|circle|tangent|bend|wire|beam|wave|charge|u-tube|column|coil)).*(resultant force|net force|forces along the same line|add with signs|unbalanced force|balanced forces|forces (are )?balanced|against \d+ n of|the resultant is|tug of war|driving force)/, (t, s) => {
    const v = read('resultant', t, s, resRead), bare = !v && hasNum(s), x0 = 42;
    ground(64);
    if (v && !v.R.length && !v.L.length) {   // only the resultant: a braking car
      const left = /brak|decelerat/.test(s);
      car(50, 63, C.blue, 1.3); text(nf(v.m) + ' kg', 50, 46, C.soft, 3.2);
      alpha(ph(t, 0.6, 1.4), () => { arrow(left ? 38 : 62, 57, left ? 12 : 88, 57, C.orange, 1.1, 2.6); text('resultant ' + nf(v.res) + ' N', left ? 24 : 76, 52, C.orange, 3.3); });
      alpha(ph(t, 1.8, 2.8), () => text('F = m a' + (v.dec != null ? ' = ' + nf(v.m) + ' × ' + nf(v.dec) + ' = ' + nf(v.res) + ' N' : ''), 50, 82, C.green, 3.6));
      return;
    }
    const Rs = v ? v.R : [8], Ls = v ? v.L : [5], Rt = Rs.reduce((a, b) => a + b, 0), Lt = Ls.reduce((a, b) => a + b, 0), net = Rt - Lt, top = Math.max(Rt, Lt) || 1;
    const p = ph(t, 2.6, 3.4), move = t > 3.4 && Math.abs(net) > 1e-9 ? Math.sign(net) * Math.min(28, 0.5 * 1.5 * (t - 3.4) * (t - 3.4) * 3) : 0, x = x0 + move;
    rect(x, 46, 16, 18, 'rgba(255,255,255,.08)', C.ink, 0.6, 1);
    if (v && v.m != null) text(nf(v.m) + ' kg', x + 8, 55, C.soft, 3, 'center');
    const lr = 26 * Rt / top, ll = 26 * Lt / top;
    if (Rt) { arrow(x + 16, 55, x + 16 + lr * ph(t, 0.3, 1), 55, C.blue, 1.1, 2.6); text(bare ? 'F₁' : Rs.map(nf).join(' + ') + ' N', x + 16 + lr / 2, 50, C.blue, 3.4); }
    if (Lt) { arrow(x, 55, x - ll * ph(t, 1, 1.7), 55, C.orange, 1.1, 2.6); text(bare ? 'F₂' : Ls.map(nf).join(' + ') + ' N', x - ll / 2, 50, C.orange, 3.4); }
    const rTxt = (Rs.length > 1 ? '(' + Rs.map(nf).join(' + ') + ')' : nf(Rt)) + ' − ' + (Ls.length > 1 ? '(' + Ls.map(nf).join(' + ') + ')' : nf(Lt));
    alpha(p, () => {
      if (bare) text('resultant = F₁ − F₂, in the direction of the bigger force', 50, 82, C.green, 3.2);
      else if (Math.abs(net) < 1e-9) text('balanced: ' + rTxt + ' = 0, no resultant force', 50, 82, C.green, 3.4);
      else { arrow(net > 0 ? 34 : 24, 76, net > 0 ? 44 : 14, 76, C.green, 1.2, 2.6); text('resultant: ' + (net > 0 ? rTxt : nf(Lt) + ' − ' + nf(Rt)) + ' = ' + nf(Math.abs(net)) + ' N to the ' + (net > 0 ? 'right' : 'left'), 50, 82, C.green, 3.4); }
    });
    alpha(ph(t, 3.6, 4.2), () => text(Math.abs(net) < 1e-9 && !bare ? 'no resultant force: a steady speed (or still)' : v && v.m != null ? 'a = ' + nf(Math.abs(net)) + ' ÷ ' + nf(v.m) + ' = ' + nf(Math.abs(net) / v.m) + ' m/s²' : 'a resultant force makes it accelerate', 50, 92, C.soft, 3.2));
  });

  def('friction', /^(?!.*(orbit|satellite|space station|projectile|optimum angle|reynolds|\bre\b)).*(friction|drag|air resistance|streamlin|rough surface|surfaces rub)/, (t, s) => {
    if (/\bkw\b|power|steady speed|constant speed|top speed/.test(s)) {   // keeping up a speed: the driving force matches the drag, and power = F v
      const vM = s.match(/(\d[\d.]*) ?m\/s/), fM = s.match(/(\d[\d,.]*) ?n of/), v = vM ? parseFloat(vM[1]) : null, F = fM ? parseFloat(fM[1].replace(/,/g, '')) : null;
      const x = 34 + (t * 6) % 30;
      line(4, 66, 96, 66, C.soft, 0.4); car(x + 8, 65, C.blue, 1.1);
      arrow(x + 20, 58, x + 34, 58, C.green, 1, 2.4); text(F != null ? nf(F) + ' N' : 'driving force', x + 27, 53, C.green, 3.2);
      arrow(x - 4, 58, x - 18, 58, C.red, 1, 2.4); text(F != null ? nf(F) + ' N drag' : 'drag', x - 11, 53, C.red, 3.2);
      text('steady speed: driving force = drag, no resultant', 50, 80, C.ink, 3.3);
      alpha(ph(t, 1.2, 2), () => text(F != null && v != null ? 'power = F v = ' + nf(F) + ' × ' + nf(v) + ' = ' + nf(F * v / 1000) + ' kW' : 'power = driving force × speed', 50, 88, C.green, 3.4));
      return;
    }
    const p = cyc(t, 5), tt = p * 5, v0 = 14, a = 3, x = 10 + Math.min(v0 * v0 / (2 * a), v0 * tt - 0.5 * a * tt * tt) * 1.6, v = Math.max(0, v0 - a * tt);
    rect(4, 64, 92, 4, 'rgba(200,149,90,.25)'); for (let i = 6; i < 96; i += 3) line(i, 64, i + 1.2, 62.8, C.wood, 0.3);
    rect(x, 48, 16, 16, 'rgba(255,255,255,.08)', C.ink, 0.6, 1);
    if (v > 0) { arrow(x + 16, 56, x + 16 + v * 1.2, 56, C.blue, 0.9, 2.2); text('motion', x + 18 + v * 0.6, 51, C.blue, 3, 'center'); arrow(x, 62, x - 12, 62, C.red, 1, 2.4); text('friction', x - 6, 70, C.red, 3.2); }
    alpha(v > 0 ? 0.6 : 0, () => { for (let i = 0; i < 3; i++) circ(x + 3 + i * 5, 64, 1.4 + Math.sin(t * 9 + i) * 0.4, 'rgba(255,143,138,.35)'); });
    text('friction acts against the motion and slows it', 50, 88, C.ink, 3.4);
    text('kinetic energy → heat', 50, 94, C.soft, 3);
  });

  def('circular', /^(?!.*(planet|charged|field lines|electric field|uniform solid ball)).*(circular motion|centripetal|in a circle|around a circle|towards the centre|round a bend|on a bend|moving in circles|roundabout|whirl|hump.backed|banked)/, (t) => {
    const cx = 44, cy = 50, r = 28, w = 1.4, cut = cyc(t, 9) > 0.62, tc = (cyc(t, 9) - 0.62) * 9, a0 = 0.62 * 9 * w, a = cut ? a0 : t % 9 * w;
    circ(cx, cy, r, null, C.faint, 0.4); circ(cx, cy, 1.4, C.ink);
    const bx = cx + Math.cos(a) * r, by = cy + Math.sin(a) * r;
    if (!cut) { line(cx, cy, bx, by, C.soft, 0.4); circ(bx, by, 3, C.orange); arrow(bx, by, bx - Math.sin(a) * 16, by + Math.cos(a) * 16, C.blue, 0.9, 2.2); arrow(bx, by, bx + (cx - bx) * 0.45, by + (cy - by) * 0.45, C.green, 0.9, 2.2);
      text('velocity: along the edge', 72, 12, C.blue, 3.2); text('force: towards the centre', 72, 18, C.green, 3.2); }
    else { const vx = -Math.sin(a0), vy = Math.cos(a0), d = tc * 22; circ(cx + Math.cos(a0) * r + vx * d, cy + Math.sin(a0) * r + vy * d, 3, C.orange); line(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, cx + Math.cos(a0) * r + vx * d, cy + Math.sin(a0) * r + vy * d, C.orange, 0.3, [1, 1]); text('string cut: it flies off in a straight line', 50, 92, C.ink, 3.4); }
  });

  /* ================= moments ================= */
  // a uniform plank resting on a support at each end, with a load on it: its own weight at the middle, the load where the
  // sentence puts it, and the push of each support from moments about one end (the sentence's own numbers; the plank and
  // painter of the IGCSE lesson otherwise)
  const beamRead = (s) => {
    const L = one(s, '# ?m (?:long )?(?:uniform )?(?:plank|beam)'), W = one(s, '(?:weighing|weight of) # ?n'), ld = s.match(rx('# ?n (?:painter|person|man|woman|child|load|box|crate)')), atx = s.match(rx('# ?m from the (left|right) end'));
    if (L == null && W == null && !ld) return null;
    const Ln = L != null ? L : 4;
    return { L: Ln, W: W != null ? W : 200, F: ld ? val(ld[1]) : 600, x: atx ? (atx[2] === 'left' ? val(atx[1]) : Ln - val(atx[1])) : 1 };
  };
  def('beam', /^(?!.*(floating|on its edge|metacentre)).*(\bplanks?\b|support at each end|(left|right) support|rests on (two )?supports|supports? (pushes|supplies)|beam that is not .light|uniform beam|beam is .light)/, (t, s) => {
    const b = read('beam', t, s, beamRead) || { L: 4, W: 200, F: 600, x: 1 }, { L, W, F, x } = b, X = (m) => 8 + 84 * m / L, y = 52;
    const Mr = W * L / 2 + F * x, Rr = Mr / L, Rl = W + F - Rr;
    ground(66, 2, 98);
    [X(0), X(L)].forEach((sx) => poly([[sx - 4, 66], [sx + 4, 66], [sx, 55]], 'rgba(255,255,255,.08)', C.ink, 0.5));
    rect(X(0), y, 84, 3, C.wood, null, 0, 1);
    const px = lerp(X(0) + 3, X(x), ph(t, 0.3, 1.8)); person(px, y, 13, C.blue);
    alpha(ph(t, 0.6, 1.4) * (1 - ph(t, 5, 5.6)), () => {   // where things are
      line(X(0), 28, X(L / 2), 28, C.orange, 0.4); line(X(0), 26.5, X(0), 29.5, C.orange, 0.4); line(X(L / 2), 26.5, X(L / 2), 29.5, C.orange, 0.4); text(nf(L / 2) + ' m to the middle', (X(0) + X(L / 2)) / 2 + 4, 24.5, C.orange, 3);
      line(X(0), 34, X(x), 34, C.blue, 0.4); line(X(x), 32.5, X(x), 35.5, C.blue, 0.4); text(nf(x) + ' m', (X(0) + X(x)) / 2, 31.5, C.blue, 3);
      text(nf(L) + ' m plank', X(L) - 2, 47, C.soft, 2.8, 'right');
    });
    alpha(ph(t, 2, 2.8), () => { arrow(X(L / 2), y + 3, X(L / 2), y + 17, C.orange, 0.9, 2.2); text(nf(W) + ' N', X(L / 2) + 1.5, y + 19, C.orange, 3.2, 'left'); text('its own weight', X(L / 2) + 1.5, y + 23.5, C.soft, 2.6, 'left');
      arrow(px, y + 3, px, y + 17, C.blue, 0.9, 2.2); text(nf(F) + ' N', px + 1.5, y + 19, C.blue, 3.2, 'left'); });
    const sure = ph(t, 4.4, 5);
    alpha(ph(t, 3.4, 4.2), () => { [[X(0), Rl, 'left'], [X(L), Rr, 'right']].forEach(([sx, R, side]) => { arrow(sx, 90, sx, 69, C.green, 1, 2.4); text(sure > 0.5 ? nf(R) + ' N' : '?', side === 'left' ? sx + 2.5 : sx - 2.5, 84, C.green, 3.4, side === 'left' ? 'left' : 'right', 600); }); });
    alpha(ph(t, 5.4, 6.2), () => panel(['moments about the left support:', 'R × ' + nf(L) + ' = ' + nf(W) + ' × ' + nf(L / 2) + ' + ' + nf(F) + ' × ' + nf(x) + ' = ' + nf(Mr) + ' N m', 'right support R = ' + nf(Mr) + ' ÷ ' + nf(L) + ' = ' + nf(Rr) + ' N', 'left support = ' + nf(W + F) + ' − ' + nf(Rr) + ' = ' + nf(Rl) + ' N'], 2, C.green, 3.1));
  });

  // turning effects on a lever balanced on a pivot: a seesaw, or a rule with weights hung on it (the sentence's own forces
  // and distances when it gives them)
  const leverRead = (s) => {
    if (/cm mark/.test(s)) {
      const Pm = one(s, '(?:pivot at|settles at|balances? at) the # ?cm mark');
      if (Pm != null) { const ld = s.match(rx('# ?n weight hangs at the # ?cm mark')); return { rule: 1, len: one(s, '# ?cm ruler') || 100, P: Pm, F: ld ? ld[1] : null, at: ld ? val(ld[2]) : null, W: oneT(s, '(?:of weight|weighing|weight of) # ?n'), finger: /finger/.test(s), coin: /coin/.test(s) }; }
    }
    const r = s.match(rx('push(?:es)? up with (?:# ?\\+ ?# ?= ?)?# ?n')), t2 = r ? s.replace(r[0], ' ') : s;
    const F = every(t2, '# ?n\\b(?! ?m\\b)(?!\\/)').map((m) => m[1]), D = every(t2, '# ?(cm|m)\\b(?![\\/²³])').map((m) => [m[1], m[2]]);
    if (F.length < 2 || D.length < 2) return null;
    const dm = (d) => val(d[0]) / (d[1] === 'cm' ? 100 : 1);
    return { f1: F[0], f2: F[1], d1: dm(D[0]), d2: dm(D[1]) };
  };
  const reacRead = (s) => { const r = s.match(rx('push(?:es)? up with (?:# ?\\+ ?# ?= ?)?# ?n')); return r ? val(r[3]) : null; };
  def('seesaw', /^(?!.*(electromagnet|sweet spot|rod during|rotating rod|pivoted rod|plumb|hanging object|repeat from another hole|metacentre|period|oscillat)).*(\btak(e|es|ing) moments|moments? about|principle of moments|(clockwise|anticlockwise) moments?|sum of (the )?(clockwise|anticlockwise)|σ ?clockwise|resultant moment|\bpivot\b|see.?saw|fulcrum|\blevers?\b|moment (=|equals|of a force|is measured)|n m each way|balance (a|the) .{0,20}rul|rule balances|weights and distances)/, (t, s) => {
    const v = read('seesaw', t, s, leverRead);
    if (v && v.rule) {   // a rule balanced at a mark
      const X = (c) => 8 + 84 * c / v.len, y = 50, step = v.len > 50 ? 10 : 5, coin = v.coin ? ph(t, 3, 4.4) : 0, piv = X(v.P) - coin * 7;
      rect(8, y, 84, 4, 'rgba(255,211,107,.16)', C.yellow, 0.5, 0.8);
      for (let c = 0; c <= v.len + 0.01; c += step) { line(X(c), y, X(c), y + 2, C.yellow, 0.35); text(String(c), X(c), y + 6.5, C.yellow, 2.4); }
      if (v.finger) { rect(piv - 2.5, y + 4, 5, 24, 'rgba(255,214,190,.25)', C.soft, 0.5, 2.5); } else { poly([[piv - 4, 68], [piv + 4, 68], [piv, y + 4]], 'rgba(255,255,255,.08)', C.ink, 0.5); ground(68, 20, 80); }
      if (coin) alpha(coin, () => { circ(X(0) + 3, y - 2, 2.2, C.yellow, C.ink, 0.3); text('a coin', X(0) + 3, y - 7, C.yellow, 2.8); });
      alpha(ph(t, 0.8, 1.6), () => { arrow(X(v.len / 2), y + 4, X(v.len / 2), y + 18, C.orange, 0.8, 2); text(v.W ? v.W + ' N, its own weight' : 'its own weight', X(v.len / 2) + 1.5, y + 21, C.orange, 2.9, 'left'); });
      if (v.F) alpha(ph(t, 1.6, 2.4), () => { line(X(v.at), y + 4, X(v.at), y + 14, C.soft, 0.3); rect(X(v.at) - 3, y + 14, 6, 5, C.blue, null, 0, 1); text(v.F + ' N', X(v.at), y + 23, C.blue, 3, 'center'); });
      alpha(ph(t, 2.8, 3.6), () => {
        if (v.F && v.W) { const dW = Math.abs(v.len / 2 - v.P) / 100, dF = Math.abs(v.P - v.at) / 100; panel(['moments about the pivot:', v.W + ' N × ' + nf(dW) + ' m = ' + v.F + ' N × ' + nf(dF) + ' m', nf(val(v.W) * dW) + ' N m each way: it balances'], 4, C.green, 3.2); }
        else text(coin > 0.5 ? 'with a coin: the balance point moves towards it' : 'it balances at its centre of gravity: the ' + v.P + ' cm mark', 50, 18, C.green, 3.3);
      });
      return;
    }
    const bare = !v && hasNum(s), F1 = v ? val(v.f1) : 4, F2 = v ? val(v.f2) : 6, D1 = v ? v.d1 : 3, D2 = v ? v.d2 : 2, M1 = F1 * D1, M2 = F2 * D2;
    const even = Math.abs(M1 - M2) <= 0.03 * Math.max(M1, M2), aim = even ? 0 : M1 > M2 ? -0.16 : 0.16;
    const p = ph(t, 2.2, 3.4), tilt = lerp(-0.25, aim, p) + 0.03 * Math.sin(t * 3) * (1 - p), kd = 36 / Math.max(D1, D2), x1 = -D1 * kd, x2 = D2 * kd, Fm = Math.max(F1, F2);
    poly([[45, 78], [55, 78], [50, 62]], 'rgba(255,255,255,.08)', C.ink, 0.5); ground(78, 20, 80);
    at(50, 62, tilt, () => { rect(-42, -2, 84, 3, C.wood, null, 0, 1);
      const h1 = 6 + 5 * F1 / Fm, h2 = 6 + 5 * F2 / Fm;
      rect(x1 - 4, -2 - h1, 8, h1, C.blue, null, 0, 1); text(bare ? 'F₁' : v ? v.f1 + ' N' : '4 N', x1, -5 - h1, C.blue, 3, 'center', 600); line(0, 6, x1, 6, C.blue, 0.4); text(bare ? 'd₁' : nf(D1) + ' m', x1 / 2, 9.5, C.blue, 3);
      if (t > 1.2) { rect(x2 - 4, -2 - h2, 8, h2, C.orange, null, 0, 1); text(bare ? 'F₂' : v ? v.f2 + ' N' : '6 N', x2, -5 - h2, C.orange, 3, 'center', 600); line(0, 6, x2, 6, C.orange, 0.4); text(bare ? 'd₂' : nf(D2) + ' m', x2 / 2, 9.5, C.orange, 3); } });
    alpha(ph(t, 3.6, 4.6), () => { rect(10, 8, 80, 22, 'rgba(134,227,182,.1)', C.green, 0.4, 2);
      if (bare) { text('anticlockwise: F₁ × d₁', 50, 15, C.blue, 3.4); text('clockwise: F₂ × d₂', 50, 23, C.orange, 3.4); }
      else { text('anticlockwise: ' + (v ? v.f1 : '4') + ' N × ' + nf(D1) + ' m = ' + nf(M1) + ' N m', 50, 15, C.blue, 3.3); text('clockwise: ' + (v ? v.f2 : '6') + ' N × ' + nf(D2) + ' m = ' + nf(M2) + ' N m', 50, 23, C.orange, 3.3); } });
    alpha(ph(t, 4.8, 5.6), () => text(even || bare ? 'equal moments: it balances' : 'the moments are not equal: it turns', 50, 92, even || bare ? C.green : C.red, 3.6));
    const reac = cached('seesaw-r', s, reacRead), showR = reac != null || /pivot (then )?pushes|forces balance|how hard the pivot/.test(s);
    if (showR) alpha(ph(t, 5.8, 6.6), () => { arrow(57, 77, 57, 65, C.green, 0.9, 2.2); text('pivot pushes up: ' + (reac != null ? nf(reac) + ' N' : bare ? 'F₁ + F₂' : nf(F1) + ' + ' + nf(F2) + ' = ' + nf(F1 + F2) + ' N'), 60, 71, C.green, 3, 'left'); });
  });

  def('topple', /^(?!.*(nucle|decay|isotope|carbon|lead-|sinusoid|rocket|\bstar\b|\bbm\b|metacentre|output)).*(topple|tip(s|ping)? over|\bstab(le|ility)\b|wide base|low centre|centre of (gravity|mass)|plumb.?line)/, (t) => {
    const p = cyc(t, 7), pv = [62, 78];
    const tilt = p < 0.45 ? 0.32 * Math.sin(Math.PI * lin(p, 0.05, 0.4)) : p < 0.5 ? 0 : p < 0.75 ? ph(p, 0.5, 0.75) * 0.62 : 0.62 + ph(p, 0.75, 0.84) * (Math.PI / 2 - 0.62);
    ground(78);
    at(pv[0], pv[1], tilt, () => { rect(-24, -40, 24, 40, 'rgba(127,180,255,.18)', C.blue, 0.6, 1); circ(-12, -20, 1.6, C.red); });
    const cg = [pv[0] - 12 * Math.cos(tilt) + 20 * Math.sin(tilt), pv[1] - 12 * Math.sin(tilt) - 20 * Math.cos(tilt)];
    line(cg[0], cg[1], cg[0], 78, C.red, 0.5, [1, 1]); arrow(cg[0], cg[1], cg[0], cg[1] + 10, C.red, 0.8, 2);
    const over = cg[0] > pv[0];
    text(over ? 'the weight acts outside the base: it topples' : 'the weight acts inside the base: it settles back', 50, 92, over ? C.red : C.green, 3.3);
  });

  def('spanner', /^(?!.*(spark|coil|axle|motor|couple|switch)).*(spanner|wrench|door handles?|opening a door|push(ing)? (a|the) door|\bhinges?\b|turning effect|perpendicular distance)/, (t, s) => {
    const v = cached('spanner', s, (s) => { const F = oneT(s, '# ?n\\b(?! ?m\\b)(?!\\/)'), d = s.match(rx('# ?(m|cm)\\b(?: from the (?:hinges?|nut|pivot)| spanner)')); return F && d ? { F, d: val(d[1]) / (d[2] === 'cm' ? 100 : 1) } : null; });
    const p = cyc(t, 6), far = p < 0.5, ang = (far ? ph(p, 0.05, 0.4) * 0.9 : ph(p, 0.55, 0.9) * 0.3) - 0.2;
    poly([[20, 46], [24, 40], [32, 40], [36, 46], [32, 52], [24, 52]], 'rgba(255,255,255,.1)', C.ink, 0.6); circ(28, 46, 2.4, '#000', C.soft, 0.4);
    at(28, 46, ang, () => { rect(4, -3, 58, 6, C.metal, null, 0, 2); const fx = far ? 58 : 26; arrow(fx, -22, fx, -4, C.orange, 1.2, 2.6); line(0, 9, fx, 9, C.green, 0.4); line(fx, 7, fx, 11, C.green, 0.4); text('d', fx / 2, 13, C.green, 3.4); });
    text(v ? 'moment = ' + v.F + ' N × ' + nf(v.d) + ' m = ' + nf(val(v.F) * v.d) + ' N m' : 'moment = force × perpendicular distance', 50, 84, C.ink, 3.6);
    text(far ? 'push far from the nut: a big turning effect' : 'push close to the nut: a small one', 50, 91, far ? C.green : C.soft, 3.3);
  });

  /* ================= momentum ================= */
  def('crumple', /impulse|crumple|airbags?|seat ?belts?|cycle helmets?|cushion|longer (stopping )?time|stretching out the time|time of (the )?impact|change (in|of) momentum|momentum changes?|rate of change of momentum|hands give|bending your knees|catch takes|average force is/, (t, s) => {
    const v = cached('crumple', s, (s) => { const ts = every(s, '# ?s\\b').map((m) => val(m[1])).filter((x) => x < 2).sort((a, b) => a - b), fs = every(s, '# ?n\\b(?!\\/| ?m\\b)').map((m) => val(m[1])).sort((a, b) => b - a); return ts.length ? { ts, fs } : null; });
    const p = cyc(t, 6), hit = 0.3, crush = cl((p - hit) / 0.25), x = p < hit ? lerp(6, 62, p / hit) : 62 + crush * 8;
    rect(84, 30, 8, 40, 'rgba(255,255,255,.12)', C.ink, 0.5); ground(70, 4, 96);
    at(x, 70, 0, () => { const sq = crush * 6; rect(-12, -9, 22 - sq, 7, C.blue, null, 0, 1.5); for (let i = 0; i < 4 && crush > 0; i++) line(10 - sq + i * 1.4 - 6, -9, 10 - sq + i * 1.4 - 4.6, -2, '#0b2040', 0.4); poly([[-7, -9], [-4, -13], [3 - sq * 0.4, -13], [6 - sq, -9]], C.blue); circ(-7, -1, 2, '#111', C.ink, 0.4); circ(4 - sq * 0.5, -1, 2, '#111', C.ink, 0.4); });
    text('crumple zone squashes slowly', 50, 80, C.blue, 3.2);
    const gx = 12, gy = 26, gw = 70; k.graph(gx, gy, gw, 18, (q) => (q > 0.3 && q < 0.36 ? 1 : 0), 1, 'rgba(255,143,138,.45)', 'time', 'force');
    k.graph(gx, gy, gw, 18, (q) => (q > 0.3 && q < 0.6 ? 0.25 : 0), cl(p / 0.65), C.green);
    if (v) { const two = v.ts.length > 1; text(nf(v.ts[0]) + ' s' + (v.fs.length ? ': ' + nf(v.fs[0]) + ' N' : ''), gx + 0.36 * gw + 1, gy - 16, C.red, 2.8, 'left'); if (two) text(nf(v.ts[v.ts.length - 1]) + ' s' + (v.fs.length > 1 ? ': ' + nf(v.fs[v.fs.length - 1]) + ' N' : ''), gx + 0.6 * gw + 1, gy - 6, C.green, 2.8, 'left'); }
    text('same change of momentum: longer time, smaller force', 50, 92, C.green, 3.2);
  });

  // a collision or a push apart: the sentence's own masses and speeds, and the total momentum before and after
  const colRead = (s) => {
    const B = [...s.matchAll(rx('# ?kg ([a-z’ ]{0,36}?)(?:at # ?m\\/s|at rest|(?:that is )?stationary|parked)', 'g'))].map((m) => ({ m: val(m[1]), mt: m[1], u: m[3] != null ? val(m[3]) : 0, back: /other way|opposite|towards it/.test(m[2]) }));
    if (B.length === 1 && /identical/.test(s)) B.push({ m: B[0].m, mt: B[0].mt, u: 0 });
    if (/push apart|explo|recoil|push off/.test(s)) { const ms = every(s, '# ?kg').map((m) => m[1]), u = one(s, '# ?m\\/s'); if (ms.length >= 2 && u != null) { const a = val(ms[0]), b = val(ms[1]), light = a <= b; const va = light ? -u : -u * b / a, vb = light ? u * a / b : u; return { mode: 'apart', A: { m: a, mt: ms[0], u: 0, v: va }, B: { m: b, mt: ms[1], u: 0, v: vb } }; } }
    if (B.length < 2) return null;
    const A = B[0], Bb = B[1]; Bb.u = Bb.back ? -Math.abs(Bb.u) : Bb.u;
    const pt = A.m * A.u + Bb.m * Bb.u, el = /elastic/.test(s) && !/inelastic|stick/.test(s);
    if (el) { const M = A.m + Bb.m; A.v = ((A.m - Bb.m) * A.u + 2 * Bb.m * Bb.u) / M; Bb.v = ((Bb.m - A.m) * Bb.u + 2 * A.m * A.u) / M; } else A.v = Bb.v = pt / (A.m + Bb.m);
    return { mode: el ? 'elastic' : 'stick', A, B: Bb };
  };
  def('collide', /^(?!.*(molecule|particle|gas\b|nuclei|big bang|universe|light gate|passing a point|beams?\b|photon|protons?\b)).*(conservation of momentum|momentum (before|after|is (still )?conserved|of the (pair|system))|total momentum|(elastic|inelastic) collisions?|collisions? (is|are)|trolleys?\b|stick together|they stick|recoil|explo(des|sion)|\bp ?= ?mv\b|linear momentum|head-on|cue ball|snooker|skaters?|in a collision|push apart)/, (t, s) => {
    const v = read('collide', t, s, colRead), bare = !v && hasNum(s), y = 56;
    ground(66);
    const p = cyc(t, 7), tt = p * 7, hitT = 2.2;
    const A = v ? v.A : { m: 2, mt: '2', u: 3, v: 2 }, B = v ? v.B : { m: 1, mt: '1', u: 0, v: 2 }, apart = v && v.mode === 'apart', stick = !v || v.mode === 'stick';
    const wA = 12 + 6 * A.m / Math.max(A.m, B.m), wB = 12 + 6 * B.m / Math.max(A.m, B.m);
    const sf = apart ? 14 / Math.max(Math.abs(A.v), Math.abs(B.v)) : 34 / (hitT * Math.max(0.1, A.u - B.u));
    let xa, xb; if (apart) { const d = Math.max(0, tt - 1) * sf; xa = 50 - wA + A.v * d; xb = 50 + B.v * d; } else if (tt < hitT) { xa = 10 + A.u * sf * tt; xb = 10 + wA + 34 + B.u * sf * tt; } else { const ha = 10 + A.u * sf * hitT, hb = ha + wA; xa = ha + A.v * sf * (tt - hitT); xb = (stick ? ha + wA : hb) + B.v * sf * (tt - hitT); }
    const blk = (x, w, col, m) => { rect(x, y - 10, w, 10, col, null, 0, 1); text(bare ? m : m + ' kg', x + w / 2, y - 5, '#000', 3, 'center', 600); circ(x + 3.5, y + 1.5, 1.6, '#111', C.ink, 0.4); circ(x + w - 3.5, y + 1.5, 1.6, '#111', C.ink, 0.4); };
    const spd = (x, w, u, col) => { if (Math.abs(u) < 1e-9) return; const c = x + w / 2, d = Math.sign(u) * 6; arrow(c - d, y - 16, c + d, y - 16, col, 0.8, 2); if (!bare) text(nf(Math.abs(u)) + ' m/s', c, y - 20, col, 3); };
    k.clip(0, 0, 100, 100, () => { blk(xa, wA, C.blue, bare ? 'm₁' : A.mt); blk(xb, wB, C.orange, bare ? 'm₂' : B.mt);
      const before = apart ? tt < 1 : tt < hitT; if (before) { spd(xa, wA, A.u, C.blue); spd(xb, wB, B.u, C.orange); } else if (stick && !apart) spd(xa, wA + wB, A.v, C.green); else { spd(xa, wA, A.v, C.green); spd(xb, wB, B.v, C.green); } });
    const term = (b, w) => b.mt + ' × ' + nf(Math.abs(w)), sum = (a, b, wa, wb) => { const ta = Math.abs(wa) > 1e-9 ? (wa < 0 ? '−' : '') + term(a, wa) : '', tb = Math.abs(wb) > 1e-9 ? term(b, wb) : ''; return ta && tb ? ta + (wb < 0 ? ' − ' : ' + ') + tb : ta || (wb < 0 ? '−' : '') + tb || '0'; };
    const pT = A.m * A.u + B.m * B.u, before = apart ? tt < 1 : tt < hitT;
    if (bare) text(before ? 'momentum before: m₁u₁ + m₂u₂' : 'momentum after: m₁v₁ + m₂v₂, the same', 50, 84, before ? C.ink : C.green, 3.6);
    else if (before) text('momentum before: ' + (apart ? '0, both at rest' : sum(A, B, A.u, B.u) + ' = ' + nf(pT) + ' kg m/s'), 50, 84, C.ink, 3.5);
    else if (stick && !apart) text('after, together: ' + nf(A.m + B.m) + ' × v = ' + nf(pT) + ', v = ' + nf(Math.abs(A.v)) + ' m/s', 50, 84, C.green, 3.5);
    else text('momentum after: ' + sum(A, B, A.v, B.v) + ' = ' + nf(A.m * A.v + B.m * B.v) + ' kg m/s', 50, 84, C.green, 3.5);
    text('total momentum is the same before and after', 50, 92, C.soft, 3.1);
  });


  /* ================= energy ================= */
  // lifting a load: work done = weight × height (the sentence's own load and height when it gives them)
  const liftRead = (s) => {
    const W = oneT(s, '# ?n (?:bag|bar|load|box|weight)'), m = s.match(rx('# ?(kg|g)\\b(?!\\/)')), h = s.match(rx('(?:through|onto a|onto|by|climbs (?:a |the )?|lifted|up to the [a-z ]+, ) ?# ?(km|m|cm)\\b(?![\\/²³])')) || s.match(rx('# ?(km|m|cm)\\b(?![\\/²³])'));
    if ((!W && !m) || !h) return null;
    const hm = val(h[1]) * (h[2] === 'km' ? 1000 : h[2] === 'cm' ? 0.01 : 1);
    return W ? { W: val(W), Wt: W, h: hm, ht: h[1] + ' ' + h[2] } : { m: val(m[1]) / (m[2] === 'g' ? 1000 : 1), mt: m[1] + ' ' + m[2], h: hm, ht: h[1] + ' ' + h[2] };
  };
  const big = (x) => (Math.abs(x) >= 1e6 ? sci(x, 2) : sf3(x));
  def('lift', /^(?!.*(\ba lift\b|falling|sliding|½|1 over 2|v = √|v equals)).*(through a height|\bmgh\b|mgδh|lift(s|ing|ed)? .{0,40}(onto|through|shelf|height|\d+(\.\d+)? ?c?m\b(?!\/))|rais(e|ed|es|ing) .{0,30}(through|height|onto|by \d)|climb(s|ing)? (a |the )?\d+(\.\d+)? ?m\b|\d+ ?k?g .{0,20}lifted)/, (t, s) => {
    const v = read('lift', t, s, liftRead), bare = !v && hasNum(s), g = gOf(s);
    const p = cyc(t, 6), h = ph(p, 0.1, 0.6), y = 78 - h * 46, done = ph(p, 0.62, 0.7);
    line(30, 8, 30, 20, C.soft, 1); line(18, 8, 70, 8, C.soft, 1.2); line(56, 8, 56, y - 10, C.ink, 0.4);
    rect(46, y - 10, 20, 10, C.metal, null, 0, 1); text(bare ? 'm' : v ? (v.W != null ? v.Wt + ' N' : v.mt) : '5 kg', 56, y - 5, '#000', 3, 'center', 600); ground(78, 30, 80);
    arrow(42, 78, 42, y, C.green, 0.5, 1.8);
    rect(78, 24, 10, 50, 'rgba(255,255,255,.05)', C.faint, 0.4); rect(78, 74 - 50 * h, 10, 50 * h, C.blue); text('GPE', 83, 79, C.blue, 3);
    if (!v) { text(bare ? 'h' : 'h = ' + (h * 4).toFixed(1) + ' m', 40, (78 + y) / 2, C.green, 3, 'right'); text(bare ? 'work done = mgh, stored as gravitational potential energy' : 'work done = mgh = 5 × 9.8 × ' + (h * 4).toFixed(1) + ' = ' + (5 * 9.8 * h * 4).toFixed(0) + ' J', 50, 92, C.ink, bare ? 3 : 3.3); return; }
    alpha(done, () => { text('h = ' + v.ht, 40, (78 + y) / 2, C.green, 3, 'right');
      const E = v.W != null ? v.W * v.h : v.m * g * v.h;
      text(v.W != null ? 'work done = weight × height = ' + v.Wt + ' × ' + nf(v.h) + ' = ' + big(E) + ' J' : 'work done = mgh = ' + nf(v.m) + ' × ' + g + ' × ' + nf(v.h) + ' = ' + big(E) + ' J', 50, 92, C.ink, 3.2); });
  });

  // pushing a block along: work done = force × distance (the sentence's own force and distance when it gives them)
  def('work', /^(?!.*(potential φ|per kilogram|gas\b|p.v|cycle|battery|racket|frame|current|charge|electrical|kettle|watt)).*(work done|does work|work (is|equals)|one joule|force times (the )?distance|force × distance|w ?= ?fd|w ?= ?fs|moves? its point of application)/, (t, s) => {
    const v = read('work', t, s, (s) => { const F = oneT(s, '# ?n\\b(?!\\/| ?m\\b)'), d = oneT(s, '# ?m\\b(?![\\/²³])'); return F && d ? { F, d } : null; }), bare = !v && hasNum(s);
    const p = cyc(t, 6), q = ph(p, 0.1, 0.7), d = q * 3, x = 14 + q * 54;
    ground(66); rect(x, 50, 14, 16, 'rgba(255,255,255,.08)', C.ink, 0.6, 1);
    arrow(x - 12, 58, x - 0.5, 58, C.orange, 1.2, 2.6); text(bare ? 'F' : v ? v.F + ' N' : '10 N', x - 7, 53, C.orange, 3.2);
    line(14, 74, x, 74, C.green, 0.5); line(14, 72, 14, 76, C.green, 0.5); line(x, 72, x, 76, C.green, 0.5);
    rect(14, 12, 72, 18, 'rgba(255,255,255,.04)', C.faint, 0.4, 2); text('work done = force × distance', 50, 18, C.soft, 3.2);
    if (bare) { text('d', (14 + x) / 2, 79, C.green, 3.2); text('in joules = newtons × metres', 50, 25, C.ink, 3.6); return; }
    if (!v) { text(d.toFixed(1) + ' m', (14 + x) / 2, 79, C.green, 3.2); text('10 N × ' + d.toFixed(1) + ' m = ' + (10 * d).toFixed(0) + ' J', 50, 25, C.ink, 4, 'center', 600); return; }
    alpha(ph(p, 0.7, 0.78), () => { text(v.d + ' m', (14 + x) / 2, 79, C.green, 3.2); text(v.F + ' N × ' + v.d + ' m = ' + nf(val(v.F) * val(v.d)) + ' J', 50, 25, C.ink, 4, 'center', 600); });
  });

  // where the energy goes: useful and wasted (the sentence's own energies, or its efficiency as a percentage)
  const UNIT = { kj: [1e3, 'kJ'], mj: [1e6, 'MJ'], j: [1, 'J'], kw: [1e3, 'kW'], mw: [1e6, 'MW'], w: [1, 'W'] };
  const skRead = (s) => {
    const E = [...s.matchAll(rx('# ?(kj|mj|j|kw|mw|w)\\b(?!\\/)', 'g'))].map((m) => ({ v: val(m[1]) * UNIT[m[2]][0], t: m[1] + ' ' + UNIT[m[2]][1], u: UNIT[m[2]], after: s.slice(m.index + m[0].length, m.index + m[0].length + 26), before: s.slice(Math.max(0, m.index - 14), m.index) }));
    const pcs = every(s, '# ?(?:%|percent)').map((m) => val(m[1])), pc = pcs.length ? pcs[pcs.length - 1] : null;
    const use = E.find((e) => /^ ?(of )?(light|useful|kinetic|work\b|mechanical)|^ ?reaches/.test(e.after) || /useful $/.test(e.before));
    const was = E.find((e) => /^ ?(of )?(thermal|heat)|^ ?(into|as) heat|^ ?is wasted/.test(e.after) || /wasted $/.test(e.before));
    const rest = E.filter((e) => e !== use && e !== was), inp = rest.length ? rest.reduce((a, b) => (b.v > a.v ? b : a)) : null;
    if (inp && (use || was) && (use ? use.v : was.v) < inp.v) { const f = inp.u[0], U = use ? use.v : inp.v - was.v; return { inp: inp.t, use: use ? use.t : nf(U / f) + ' ' + inp.u[1], was: was ? was.t : nf((inp.v - U) / f) + ' ' + inp.u[1], eff: U / inp.v, ut: use ? use.t : nf(U / f), it: inp.t }; }
    if (pc != null && pc <= 100) return { pc };
    return null;
  };
  def('sankey', /sankey|efficien(t|cy)|wasted|useful (energy|output|work)|energy (is )?wasted/, (t, s) => {
    const v = read('sankey', t, s, skRead), bare = !v && hasNum(s), g = k.ctx, eff = v ? (v.pc != null ? v.pc / 100 : v.eff) : 0.2;
    const p = ph(t, 0.4, 2.4), hu = Math.max(1.2, 32 * eff), hw = Math.max(0, 32 - hu);
    const L = v ? (v.pc != null ? { in: '100%', use: 'useful: ' + nf(v.pc) + '%', was: 'wasted: ' + nf(100 - v.pc) + '%', box: 'efficiency = ' + nf(v.pc) + '%' } : { in: v.inp, use: 'useful: ' + v.use, was: 'wasted: ' + v.was, box: 'efficiency = ' + v.ut + ' ÷ ' + v.it + ' = ' + nf(v.eff * 100) + '%' })
      : bare ? { in: 'total', use: 'useful', was: 'wasted', box: 'efficiency = useful ÷ total in' } : { in: '100 J', use: 'useful: 20 J of light', was: 'wasted: 80 J of heat', box: 'efficiency = 20 J ÷ 100 J = 20%' };
    circ(12, 46, 6, 'rgba(255,211,107,.25)', C.yellow, 0.6); text(L.in, 12, 34, C.ink, 3.4, 'center', 600); text('in', 12, 58, C.soft, 3);
    rect(20, 30, 32 * Math.min(1, p / 0.6), 32, 'rgba(255,211,107,.35)');
    if (p > 0.6) { const q = (p - 0.6) / 0.4;
      rect(52, 30, 36 * q, hu, 'rgba(134,227,182,.7)'); text(L.use, 66, 25, C.green, 3.2);
      if (hw > 0.2) { g.beginPath(); g.moveTo(52, 30 + hu); g.quadraticCurveTo(52 + hw * 0.8 + 6, 30 + hu, 52 + hw * 0.8 + 6, 62); g.lineTo(52 + hw * 0.8 + 6, 62 + 18 * q); g.lineTo(52.4, 62 + 18 * q); g.lineTo(52.4, 62); g.closePath(); g.fillStyle = 'rgba(255,143,138,.55)'; g.fill(); }
      text(L.was, 66, 86, C.red, 3.2); }
    alpha(ph(t, 2.8, 3.6), () => { rect(10, 4, 80, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text(L.box, 50, 9.5, C.green, 3.5, 'center', 600); });
  });

  // power: the same work done fast and slowly (the sentence's own energy and times when it gives them)
  const powRead = (s) => {
    const m = one(s, '# ?kg'), h = one(s, '# ?m (?:of stairs|staircase|stairs|high|of steps)') ?? one(s, '(?:same|a) # ?m (?:staircase|stairs|flight)'), E0 = oneT(s, '# ?j\\b'), ts = every(s, '\\bin # ?s\\b').map((x) => x[1]);
    if (!ts.length) return null;
    const g = gOf(s), E = m != null && h != null ? m * g * h : E0 ? val(E0) : null;
    return E != null ? { E, ts: ts.slice(0, 2) } : null;
  };
  def('power', /^(?!.*(power stations?|wave power|supernova|kwh|cost|load gets|battery|circuit|iv watts|\biv\b|conveyor)).*(\bpower\b.{0,40}\b(work|lift|motor|engine|climb|stairs|crane|machine)|(work|lift|motor|engine|climb|stairs|staircase|crane|machine)\w*\b.{0,60}\bpower\b|rate of (transferring|doing) (energy|work)|j\/s|p ?= ?(e|w) ?\/ ?t|work done per second|energy transferred per second|develops \d+ ?w|run(s|ning)? up .{0,30}stairs)/, (t, s) => {
    const v = read('power', t, s, powRead), bare = !v && hasNum(s), p = cyc(t, 6);
    const rows = v ? v.ts.map((tt, i) => [v.ts.length > 1 ? (i ? 70 : 26) : 48, tt]) : [[26, '4'], [70, '2']];
    const tmax = Math.max(...rows.map((r) => val(r[1])));
    rows.forEach(([x, tt], i) => { const sp = tmax / val(tt), h = ph(p * sp, 0.05, 0.75), y = 78 - h * 44;
      line(x - 12, 10, x + 12, 10, C.soft, 1); line(x, 10, x, y - 9, C.ink, 0.4); rect(x - 7, y - 9, 14, 9, C.metal, null, 0, 1); ground(78, x - 14, x + 14);
      const nm = rows.length > 1 ? (i ? 'B: ' : 'A: ') : '';
      if (bare) { text(nm + (i ? 'quicker' : 'slower'), x, 86, C.ink, 3.4, 'center', 600); return; }
      const E = v ? v.E : 400; text(nm + tt + ' s', x, 86, C.ink, 3.4, 'center', 600); text(nf(E) + ' J ÷ ' + tt + ' s = ' + nf(E / val(tt)) + ' W', x, 92, i || rows.length < 2 ? C.green : C.soft, 3); });
    text(bare ? 'power = work done ÷ time' : rows.length > 1 ? (Math.abs(val(rows[0][1]) / val(rows[1][1]) - 2) < 1e-6 ? 'same work, half the time: double the power' : 'same work in less time: more power') : 'power = work done ÷ time', 50, 4, C.ink, 3.3);
  });

  // energy moving between stores, the total never changing (the sentence's own stores and total when it names them)
  const STORES = ['chemical', 'gravitational', 'elastic', 'nuclear', 'kinetic', 'thermal'];
  const storeRead = (s) => { const names = []; for (const m of s.matchAll(/\b(chemical|gravitational|elastic|nuclear|kinetic|thermal) (store|energy|potential)/g)) if (!names.includes(m[1])) names.push(m[1]); const E = s.match(rx('# ?(kj|j)\\b')); if (names.length < 2 && !E) return null; return { names: names.length >= 2 ? names.slice(0, 3) : null, E: E ? val(E[1]) : null, u: E ? (E[2] === 'kj' ? 'kJ' : 'J') : 'J' }; };
  def('stores', /^(?!.*(per unit charge|e\.m\.f|p\.d\.|kwh|kilowatt|\biv\b|ivt)).*(\benergy stores?\b|\bstores? of energy|chemical (store|energy)|thermal store|transferr?ed between|moves between stores|energy (is )?transferred)/, (t, s) => {
    const v = cached('stores', s, storeRead), bare = !(v && v.E != null) && hasNum(s), names = v && v.names ? v.names : ['chemical', 'kinetic', 'thermal'], E = v && v.E != null ? v.E : 100, u = v ? v.u : 'J';
    const cols = { chemical: C.purple, gravitational: C.blue, elastic: C.orange, nuclear: C.yellow, kinetic: C.blue, thermal: C.red };
    const p = cyc(t, 8), a = ph(p, 0.1, 0.5), b = ph(p, 0.5, 0.85), n = names.length;
    const vals = n === 2 ? [1 - a, a] : [1 - a, a * (1 - b), a * b], w = 16, gap = n === 2 ? 30 : 26, x0 = 50 - ((n - 1) * gap + w) / 2;
    names.forEach((nm, i) => { const x = x0 + i * gap, f = vals[i]; rect(x, 20, w, 54, 'rgba(255,255,255,.04)', C.faint, 0.4, 1); rect(x, 74 - 54 * f, w, 54 * f, cols[nm] || C.blue, null, 0, 1); text(nm, x + w / 2, 80, cols[nm] || C.blue, 3.2); if (!bare) text(nf(Math.round(E * f * 10) / 10) + ' ' + u, x + w / 2, 86, C.ink, 3.2); });
    for (let i = 0; i < n - 1; i++) { const q = i ? b : a; if (q > 0 && q < 1) arrow(x0 + i * gap + w + 1, 40, x0 + (i + 1) * gap - 1, 40, C.soft, 0.6, 1.8); }
    text(bare ? 'total: always the same' : 'total: always ' + nf(E) + ' ' + u, 50, 12, C.green, 3.6, 'center', 600);
  });

  def('ramp', /^(?!.*(particle|molecule|electron|proton|photon|alpha|nucle|temperature|evaporat|photoelectric|beam|gas\b|charge|field|collision|skaters?|decay|γ|relativ|conveyor|sand|cart|\brod\b|oscillat|vibration|hydro|\bdams?\b|protostar|cloud|ball at|bounces)).*(gravitational potential|kinetic energy|½ ?mv|1\/2 ?mv|half mv|potential energy (lost|gained|is converted)|conservation of energy|energy is conserved|roller|half.pipe|ramp|playground slide|pendulum swings?|bob let go|mgh ?= ?½)/, (t) => {
    const a = Math.cos(t * 1.4) * 0.95;
    path((g) => { for (let i = 0; i <= 60; i++) { const q = -1 + i / 30, px = 50 + q * 36, py = 72 - (q * q) * 50; i ? g.lineTo(px, py) : g.moveTo(px, py); } }, C.soft, 0.8);
    const q = a, px = 50 + q * 36, py = 72 - q * q * 50; circ(px, py - 3, 3, C.orange);
    const gpe = q * q, ke = 1 - q * q;
    [[78, gpe, 'GPE', C.blue], [88, ke, 'KE', C.green]].forEach(([bx, v, n, col]) => { rect(bx, 20, 7, 50, 'rgba(255,255,255,.04)', C.faint, 0.4); rect(bx, 70 - 50 * v, 7, 50 * v, col); text(n, bx + 3.5, 75, col, 3); });
    text('GPE + KE stays the same', 50, 88, C.ink, 3.5); text('mgh = ½ m v²', 50, 94, C.green, 3.4);
  });

  /* ================= energy resources ================= */
  def('wind', /^(?!.*(soup|evaporat)).*(wind (turbine|farm|power|energy)|moving air|turbine blades)/, (t) => {
    line(50, 40, 46, 90, C.ink, 1.2); line(50, 40, 54, 90, C.ink, 1.2); circ(50, 40, 2.4, C.ink);
    for (let i = 0; i < 3; i++) { const a = t * 2.2 + i * 2.094; at(50, 40, a, () => poly([[0, -1.5], [30, -0.4], [30, 0.6], [0, 1.5]], C.ink)); }
    const R = k.seeded(3); for (let i = 0; i < 8; i++) { const y = 14 + R() * 50, x = ((t * 26 + R() * 100) % 110) - 10; line(x, y, x + 8, y, 'rgba(127,180,255,.5)', 0.5); }
    text('moving air → kinetic store of the blades → generator → electricity', 50, 96, C.soft, 2.8);
  });

  def('hydro', /^(?!.*(thicker|jet|force on a dam|water spurts)).*(hydro.?electric|dams?\b|tidal|falling water|reservoir|wave (power|machines|energy))/, (t) => {
    poly([[10, 20], [44, 20], [44, 80], [10, 80]], C.water); poly([[44, 14], [56, 14], [62, 84], [44, 84]], 'rgba(255,255,255,.12)', C.ink, 0.5); ground(84, 4, 96);
    rect(62, 70, 34, 14, 'rgba(90,160,255,.2)');
    for (let i = 0; i < 6; i++) { const q = cyc(t + i * 0.25, 1.5); circ(46 + q * 14, 50 + q * 26, 1, C.blue); }
    at(60, 74, t * 4, () => { for (let i = 0; i < 6; i++) line(0, 0, Math.cos(i) * 4.4, Math.sin(i) * 4.4, C.ink, 0.6); }); circ(60, 74, 5, null, C.ink, 0.5);
    text('GPE of the water → kinetic → turbine → generator', 50, 8, C.soft, 3); text('high water', 27, 16, C.blue, 3);
  });

  def('solar', /solar (cells?|panels?|power|energy|heating|thermal)|photovoltaic/, (t) => {
    circ(16, 16, 8, 'rgba(255,211,107,.8)'); for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.4, 1.6); const x = lerp(22, 52, q), y = lerp(22, 52, q); line(x, y, x + 4, y + 4, C.yellow, 0.6); }
    at(58, 60, -0.5, () => { rect(-16, -6, 32, 6, 'rgba(127,180,255,.3)', C.blue, 0.6); for (let i = -12; i < 16; i += 8) line(i, -6, i, 0, C.blue, 0.3); });
    line(66, 66, 86, 66, C.ink, 0.5); line(86, 66, 86, 80, C.ink, 0.5); line(50, 66, 50, 84, C.ink, 0.5); line(50, 84, 80, 84, C.ink, 0.5);
    k.lamp(86, 84, 0.6 + 0.4 * Math.sin(t * 3), 3.6);
    for (let i = 0; i < 5; i++) { const q = cyc(t * 0.8 + i * 0.2, 1); circ(lerp(50, 80, q), 84, 0.7, C.yellow); }
    text('light → electricity, no fuel burned', 50, 94, C.ink, 3.2);
  });

  def('station', /turbines?|generators?|steam|boil(s|er|ing) water|power stations?|fossil fuels?|coal|oil and gas|burn(s|ing|ed)? (fuel|coal|gas)|nuclear (power|reactor|fuel)|geothermal/, (t) => {
    rect(6, 50, 18, 26, 'rgba(255,255,255,.05)', C.ink, 0.5, 1); for (let i = 0; i < 3; i++) { const f = 0.7 + 0.3 * Math.sin(t * 8 + i); poly([[10 + i * 5, 74], [12 + i * 5, 66 - 6 * f], [14 + i * 5, 74]], i % 2 ? C.orange : C.red); }
    text('fuel burns', 15, 82, C.orange, 3); rect(8, 54, 14, 8, C.water);
    for (let i = 0; i < 5; i++) { const q = cyc(t + i * 0.3, 1.5); circ(lerp(24, 44, q), 54 - Math.sin(q * 3) * 4, 1.2, 'rgba(255,255,255,.5)'); }
    text('steam', 34, 46, C.soft, 3);
    circ(50, 56, 7, null, C.ink, 0.6); at(50, 56, t * 6, () => { for (let i = 0; i < 8; i++) line(0, 0, Math.cos(i * 0.785) * 6.4, Math.sin(i * 0.785) * 6.4, C.ink, 0.5); }); text('turbine', 50, 68, C.ink, 3);
    line(57, 56, 66, 56, C.ink, 1); rect(66, 49, 12, 14, 'rgba(127,180,255,.2)', C.blue, 0.6, 1); text('G', 72, 56, C.blue, 4, 'center', 700); text('generator', 72, 68, C.blue, 3);
    line(78, 54, 92, 40, C.ink, 0.4); line(92, 40, 92, 30, C.ink, 0.4); poly([[88, 30], [96, 30], [92, 22]], null, C.ink, 0.4);
    for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.33, 1); circ(lerp(78, 92, q), lerp(54, 40, q), 0.8, C.yellow); }
    text('chemical → thermal → kinetic → electrical', 50, 94, C.soft, 3);
  });

  def('sunsource', /energy .{0,30}from the sun|the sun.s energy|originally from|where the energy (really )?comes|sunshine too|light drives the weather|buying sunlight/, (t) => {
    circ(50, 16, 9, 'rgba(255,211,107,.85)');
    [['plants → coal, oil, gas', 14, 70], ['wind', 38, 76], ['rain → dams', 62, 76], ['solar cells', 86, 70]].forEach(([n, x, y], i) => { const q = ph(t, 0.4 + i * 0.5, 1.2 + i * 0.5); arrow(50, 26, lerp(50, x, q), lerp(26, y - 8, q), C.yellow, 0.6, 2); alpha(q, () => text(n, x, y, C.ink, 3.1)); });
    alpha(ph(t, 3, 4), () => text('not from the Sun: nuclear, geothermal, tides', 50, 92, C.soft, 3));
  });

  def('compare', /^(?!.*(count|coastal|sea moderates)).*(renewable|non.renewable|run out|reliab(le|ility)|carbon dioxide|climate change|pollut)/, (t) => {
    text('non-renewable', 28, 14, C.red, 3.8, 'center', 600); text('renewable', 72, 14, C.green, 3.8, 'center', 600);
    const left = 1 - ph(t, 0.5, 5) * 0.8;
    rect(14, 74 - 40 * left, 28, 40 * left, '#3a3a3d', C.soft, 0.4, 1); text('coal left', 28, 80, C.soft, 3);
    for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.5, 2); circ(24 + i * 3, 30 - q * 12, 2 + q * 2, `rgba(160,160,170,${0.5 * (1 - q)})`); } text('CO₂', 36, 22, C.soft, 3);
    circ(72, 34, 6, 'rgba(255,211,107,.85)'); line(72, 46, 72, 74, C.ink, 0.6); for (let i = 0; i < 3; i++) at(72, 46, t * 2 + i * 2.09, () => poly([[0, -0.8], [12, -0.3], [12, 0.3], [0, 0.8]], C.ink));
    text('never runs out', 72, 80, C.green, 3); text('but not always there (no wind, night)', 72, 86, C.soft, 2.7);
    text('runs out, and adds CO₂', 28, 86, C.red, 2.8);
  });

  /* ================= pressure ================= */
  // a small force on a small piston lifts a big load on a large one (the sentence's own force and areas when it gives them)
  def('hydraulic', /hydraulic|brake fluid|car jack|liquids? (are |is )?(almost )?incompressible|pressure is transmitted|transmits? pressure/, (t, s) => {
    const v = read('hydraulic', t, s, (s) => { const F = oneT(s, '# ?n (?:push|force|on)'), A = every(s, '# ?(cm²|m²)'); return F && A.length >= 2 ? { F, a1: A[0][1] + ' ' + A[0][2], a2: A[1][1] + ' ' + A[1][2], r: val(A[1][1]) / val(A[0][1]) } : null; }), bare = !v && hasNum(s);
    const p = cyc(t, 5), d = ph(p, 0.1, 0.6), r = v ? v.r : 10;
    rect(12, 40 + d * 20, 10, 40 - d * 20, C.water); rect(52, 40 - d * 2, 36, 40 + d * 2, C.water); rect(12, 80, 76, 8, C.water);
    line(12, 30, 12, 88, C.ink, 0.6); line(22, 30, 22, 80, C.ink, 0.6); line(52, 30, 52, 80, C.ink, 0.6); line(88, 30, 88, 88, C.ink, 0.6); line(12, 88, 88, 88, C.ink, 0.6); line(22, 80, 52, 80, C.ink, 0.6);
    rect(12, 37 + d * 20, 10, 3, C.metal); rect(52, 37 - d * 2, 36, 3, C.metal);
    arrow(17, 20 + d * 20, 17, 36 + d * 20, C.orange, 1, 2.2); text(bare ? 'small force' : v ? v.F + ' N' : '10 N', 17, 16 + d * 20, C.orange, 3.2);
    car(70, 37 - d * 2, C.blue, 1); arrow(80, 30 - d * 2, 80, 18 - d * 2, C.green, 1, 2.2); text(bare ? 'large force' : (v ? nf(val(v.F) * r) : '100') + ' N up', 82, 16 - d * 2, C.green, 3, 'left');
    if (v) { text(v.a1, 17, 84, C.soft, 2.6); text(v.a2, 70, 84, C.soft, 2.6); }
    text(bare ? 'the same pressure everywhere: a bigger area gives a bigger force' : 'the same pressure everywhere: ' + nf(r) + '× the area, ' + nf(r) + '× the force', 50, 96, C.ink, 3.1);
  });

  // pressure grows with depth: jets from holes in a can, and the sentence's own depth worked through p = ρ g h
  const depRead = (s) => {
    const h = s.match(rx('# ?(cm|m) (?:deep\\b|down\\b|of water|above)')) || s.match(rx('same # ?(cm|m) depth')) || s.match(rx('depth of # ?(cm|m)\\b'));
    if (!h) return null;
    return { h: val(h[1]) / (h[2] === 'cm' ? 100 : 1), rho: one(s, '(?:density of |of density )?# ?kg\\/m³') || 1000, atm: /101 000|101 kpa|atmospheric pressure \+/.test(s), kpa: /kpa/.test(s) };
  };
  def('depth', /^(?!.*(sonar|echo|ultrasound|ripple|pool looks|electrons|tank must be level|same depth everywhere|scanner|tissue|beam|bobs|wavelength)).*(pressure (in|of) (a )?liquids?|increases with depth|with depth|(at|to) (a given|one|the same \d* ?\w*) depth|deeper|\d+(\.\d+)? ?c?m (deep|down)\b|ρ ?g ?h|ρgδh|δp ?= ?ρ|delta p equals rho|holes in|dam (is|walls?)|dams are|\bdivers?\b|submarines?|deep end|manometer|only the depth matters)/, (t, s) => {
    const v = read('depth', t, s, depRead), own = v || hasNum(s);
    rect(20, 10, 34, 80, k.C.glass, C.ink, 0.6, 1); rect(20.3, 16, 33.4, 73.7, C.water);
    [[30, 0.35], [52, 0.6], [74, 0.85]].forEach(([y, dep], i) => { const L = 10 + dep * 34, q = ph(t, 0.4 + i * 0.3, 1.4 + i * 0.3);
      path((g) => { g.moveTo(54, y); g.quadraticCurveTo(54 + L * 0.6 * q, y, 54 + L * q, y + L * 0.7 * q); }, C.blue, 1 + dep);
      if (!own) text('h = ' + (dep * 4).toFixed(1) + ' m', 16, y, C.soft, 2.8, 'right'); });
    if (!v) text('deeper → bigger pressure → the jet goes further', 50, 96, C.ink, 3.2);
    alpha(ph(t, 2.4, 3.2), () => text('p = ρ g h', 76, 16, C.green, 4.4, 'center', 600));
    if (v) alpha(ph(t, 3.4, 4.2), () => { const g = gOf(s), ph_ = v.rho * g * v.h, tot = v.atm ? 101000 + ph_ : ph_, f = (x) => (v.kpa ? nf(x / 1000) + ' kPa' : nf(x) + ' Pa');
      const y0 = v.atm ? 80 : 86; rect(3, y0, 94, v.atm ? 18 : 12, '#0b100e', C.green, 0.4, 2); text('at ' + nf(v.h) + ' m: ρ g h = ' + nf(v.rho) + ' × ' + g + ' × ' + nf(v.h) + ' = ' + f(ph_), 50, y0 + 6, C.green, 3.1);
      if (v.atm) text('with the air above: 101 000 + ' + nf(ph_) + ' = ' + nf(tot) + ' Pa', 50, y0 + 13, C.green, 3.1); });
  });

  def('atmos', /^(?!.*(boils|sound|manometer|drawing pin|thumb)).*(atmospheric pressure|air pressure|barometer|weight of the air|air above us|101 ?kpa|10⁵ ?pa|crush(es|ed)? (the |it )?(can|flat)|pump the air out)/, (t, s) => {
    const p = ph(cyc(t, 6), 0.2, 0.7);
    at(50, 56, 0, () => { const sq = p * 0.4; rect(-12 * (1 - sq * 0.3), -24 * (1 - sq * 0.1), 24 * (1 - sq * 0.3), 48 * (1 - sq * 0.1), 'rgba(185,194,207,.35)', C.metal, 0.8, 2); });
    for (let i = 0; i < 8; i++) { const a = i * 0.785, r = 32 - p * 4; arrow(50 + Math.cos(a) * r, 56 + Math.sin(a) * r * 1.1, 50 + Math.cos(a) * (r - 8), 56 + Math.sin(a) * (r - 8) * 1.1, C.blue, 0.8, 2); }
    text(p < 0.5 ? 'air inside and outside: pressures balance' : 'air pumped out: the air outside crushes the can', 50, 94, C.ink, 3.2);
    text('the atmosphere presses on everything' + (/10⁵/.test(s) ? ': about 10⁵ Pa' : /101/.test(s) || !hasNum(s) ? ': about 101 000 Pa' : ''), 50, 8, C.soft, 3);
  });

  // pressure = force ÷ area: a narrow block sinks in, a wide one does not (and the sentence's own force and area worked out)
  const AREA = { 'm²': 1, 'cm²': 1e-4, 'mm²': 1e-6 };
  def('pin', /^(?!.*(wax|\brods?\b|magnet|molecule|beaker)).*(drawing pins?|pressure on (a )?solids?|snowshoes?|high heels?|sharp knife|small area|large area|force per (unit )?area|force acting at right angles to a surface|p ?= ?f ?\/ ?a|pascals?\b|1 pa = )/, (t, s) => {
    const v = cached('pin', s, (s) => { const F = oneT(s, '# ?n\\b(?!\\/)'), A = s.match(rx('# ?(m²|cm²|mm²)')); return F && A ? { F, A: val(A[1]) * AREA[A[2]], At: A[1] + ' ' + A[2] } : null; });
    const p = cyc(t, 8), first = p < 0.5, sk = ph(first ? p : p - 0.5, 0.05, 0.35);
    rect(6, 70, 88, 20, 'rgba(255,211,107,.12)'); for (let i = 0; i < 40; i++) circ(8 + (i * 13) % 86, 74 + (i * 7) % 14, 0.4, 'rgba(255,211,107,.4)');
    if (first) { rect(38, 30 + sk * 4, 24, 40, C.metal, null, 0, 1); text('small area', 50, 24, C.ink, 3.4); text('sinks in: big pressure', 50, 96, C.red, 3.4); }
    else { rect(22, 54 + sk * 1, 56, 16, C.metal, null, 0, 1); text('large area', 50, 48, C.ink, 3.4); text('same weight, spread out: small pressure', 50, 96, C.green, 3.4); }
    text('pressure = force ÷ area', 50, 8, C.green, 4, 'center', 600);
    if (v) text(v.F + ' N ÷ ' + (v.At.slice(-3) === ' m²' ? v.At : v.At + ' (' + (/× 10/.test(s) ? sci(v.A) : nf(v.A)) + ' m²)') + ' = ' + (/× 10/.test(s) ? sci(val(v.F) / v.A) : nf(val(v.F) / v.A)) + ' Pa', 50, 15, C.green, 3.2);
  });

  /* ================= particles ================= */
  def('brownian', /^(?!.*fibre).*(brownian|smoke (particles|cell|specks?)|pollen|jiggl|jitter|zig.?zag|random (motion|path)|massive speck|each speck)/, (t) => {
    circ(50, 50, 40, 'rgba(255,255,255,.03)', C.soft, 0.5); text('microscope view', 50, 6, C.soft, 3);
    const R = k.seeded(9); k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(50, 50, 40, 0, 6.3); k.ctx.clip();
    for (let i = 0; i < 70; i++) { const x0 = R() * 100, y0 = R() * 100, vx = (R() - 0.5) * 60, vy = (R() - 0.5) * 60; circ(k.bounce(x0 + vx * t, 10, 90), k.bounce(y0 + vy * t, 10, 90), 0.7, 'rgba(127,180,255,.55)'); }
    let x = 50, y = 50; const W = k.seeded(4); const steps = Math.floor(t * 6); const pts = [[x, y]];
    for (let i = 0; i < steps; i++) { x = cl(x + (W() - 0.5) * 7, 20, 80); y = cl(y + (W() - 0.5) * 7, 20, 80); pts.push([x, y]); }
    poly(pts.slice(-40), null, 'rgba(255,211,107,.45)', 0.4, true); circ(x, y, 3, C.yellow);
    k.ctx.restore();
    text('a smoke speck is knocked about by air molecules too small to see', 50, 96, C.ink, 2.9);
  });

  // the Celsius and kelvin scales, with the sentence's own temperatures changed over
  def('abszero', /absolute zero|kelvin (scale|temperature)|in kelvin|to kelvin|negative kelvin|−273|-273|add 273|\+ ?273|°c is (at )?\d+ k\b|\d+ ?(k|kelvin) to \d+ ?(k|kelvin)\b|temperature in k\b/, (t, s) => {
    const marks = cached('abszero', s, (s) => { const L = [];
      for (const m of s.matchAll(rx('# ?(°c|degrees celsius)', 'g'))) { const c = val(m[1]); if (c > -273 && c < 1000 && c !== 0 && c !== 100) L.push({ c }); }
      for (const m of s.matchAll(rx('# ?(k|kelvin)\\b(?! ?⁻|ω)', 'g'))) { const K = val(m[1]); if (K > 0 && K < 1300 && K !== 273 && K !== 373) L.push({ c: K - 273, K }); }
      return L.filter((x, i) => L.findIndex((y) => y.c === x.c) === i).slice(0, 3); });
    const top = Math.max(100, ...marks.map((x) => x.c + 20)), T = 1 - ph(cyc(t, 8), 0.1, 0.8), Y = (c) => 80 - 66 * (c + 273) / (top + 273);
    rect(20, 10, 8, 70, 'rgba(255,255,255,.04)', C.ink, 0.5, 4); circ(24, 84, 6, C.red); rect(21.5, 80 - 66 * T, 5, 66 * T + 2, C.red);
    [[-273, '−273 °C', '0 K'], [0, '0 °C', '273 K'], [100, '100 °C', '373 K']].filter((r) => top === 100 || r[0] < 100).forEach(([c, cs, kk]) => { const y = Y(c); line(28, y, 32, y, C.soft, 0.4); text(cs, 34, y, C.soft, 2.8, 'left'); text(kk, 18, y, C.green, 2.8, 'right'); });
    if (marks.length) {
      marks.forEach((x) => line(28, Y(x.c), 33, Y(x.c), C.orange, 0.7));
      alpha(ph(t, 0.6, 1.4), () => { rect(50, 22, 47, 8 + marks.length * 7, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('kelvin = °C + 273', 73.5, 27, C.soft, 3);
        marks.forEach((x, i) => text(x.K != null ? nf(x.K) + ' K → ' + nf(x.K) + ' − 273 = ' + nf(x.c) + ' °C' : nf(x.c) + ' °C → ' + nf(x.c) + ' + 273 = ' + nf(x.c + 273) + ' K', 73.5, 34 + i * 7, C.green, 3)); });
      text('a change of 1 °C is a change of 1 K', 50, 94, C.ink, 3.1);
      return;
    }
    rect(52, 26, 40, 40, 'rgba(255,255,255,.03)', C.faint, 0.4, 2);
    for (let i = 0; i < 14; i++) { const gx = 58 + (i % 4) * 9, gy = 32 + Math.floor(i / 4) * 9, j = 3 * T; circ(gx + Math.sin(t * 13 + i) * j, gy + Math.cos(t * 11 + i * 2) * j, 2, C.orange); }
    text(T < 0.05 ? 'absolute zero: the particles have the least energy possible' : 'colder: the particles move less', 50, 94, C.ink, 3.1);
  });

  // squashing a gas in a syringe: p × V stays the same (the sentence's own pressure and volumes when it gives them)
  def('boyle', /boyle|\bpv\b|p ?× ?v|pv ?= ?constant|syringe|compress(ed|ing)? (a |the )?gas|squash(ed)? (the )?gas|volume (is )?halved|halve the volume|halving the volume/, (t, s) => {
    const v = read('boyle', t, s, (s) => { if (/steriliz|sterilis|germs/.test(s)) return null; const p1 = s.match(rx('# ?(kpa|pa)\\b')), Vs = every(s, '# ?cm³').map((m) => val(m[1])); return p1 && Vs.length ? { p: val(p1[1]), u: p1[2] === 'kpa' ? 'kPa' : 'Pa', V: Vs.slice(0, 3) } : null; });
    const bare = !v && hasNum(s), x0 = 12;
    let L, pr, lab;
    if (v) { const Vmax = Math.max(...v.V), n = v.V.length, seg = 7 / Math.max(1, n), p = cyc(t, 7), i = Math.min(n - 1, Math.floor(p * 7 / seg)), q = ph((p * 7) % seg, 0.1, 0.9), Va = v.V[Math.max(0, i - 1)], Vb = v.V[i], V = i ? lerp(Va, Vb, q) : Vb;
      L = 60 * V / Vmax; pr = v.p * v.V[0] / V; lab = [nf(V) + ' cm³', nf(pr) + ' ' + v.u, 'p × V = ' + nf(v.p) + ' × ' + nf(v.V[0]) + ' = ' + nf(v.p * v.V[0]) + ' ' + v.u + ' cm³, always']; }
    else { const p = cyc(t, 7), sq = ph(p, 0.15, 0.55) * (1 - ph(p, 0.8, 0.95)); L = 60 - 30 * sq; pr = 60 / L; }
    rect(x0, 36, 66, 26, 'rgba(255,255,255,.03)', C.ink, 0.6, 1); rect(x0 + L, 37, 3, 24, C.metal); line(x0 + L + 3, 49, x0 + L + 20, 49, C.metal, 1.6);
    const R = k.seeded(7); for (let i = 0; i < 24; i++) { const sx = R() * 300, sy = R() * 300, vx = (R() - 0.5) * 70, vy = (R() - 0.5) * 70; circ(k.bounce(sx + vx * t, x0 + 1.5, x0 + L - 1.5), k.bounce(sy + vy * t, 38, 60), 1.1, C.blue); }
    const rel = v ? pr / v.p : pr;
    at(36, 20, 0, () => { circ(0, 0, 9, '#0d0d0f', C.ink, 0.5); const ang = Math.PI * 0.8 + (Math.min(4, rel) - 1) * Math.PI * 0.45; line(0, 0, Math.cos(ang) * 7, Math.sin(ang) * 7, C.orange, 0.7); if (!bare) text(v ? lab[1] : pr.toFixed(1) + ' × p', 14, 0, C.orange, 3.4, 'left'); });
    if (v) { text(lab[0], x0 + L / 2, 66, C.blue, 3.2); text(lab[2], 50, 84, C.green, 3.3, 'center', 600); return; }
    text(bare ? 'a smaller volume: more hits on the walls, a bigger pressure' : 'half the volume: twice the hits on the walls, twice the pressure', 50, 76, C.ink, 3); text('p × V stays the same', 50, 84, C.green, 3.6, 'center', 600);
  });

  def('gaspress', /gas pressure|hit(s|ting)? (each part of )?the walls|collisions? with the walls|(molecules|particles) (constantly )?(collide|hit|bounce)|pressure of a gas|walls of the container|collide with the walls/, (t) => {
    rect(20, 18, 60, 60, 'rgba(255,255,255,.03)', C.ink, 0.8, 1);
    const R = k.seeded(11); for (let i = 0; i < 20; i++) { const sx = R() * 300, sy = R() * 300, vx = (R() - 0.5) * 60, vy = (R() - 0.5) * 60, x = k.bounce(sx + vx * t, 22, 78), y = k.bounce(sy + vy * t, 20, 76);
      circ(x, y, 1.4, C.blue); if (x < 23.5 || x > 76.5 || y < 21.5 || y > 74.5) circ(x < 23.5 ? 20 : x > 76.5 ? 80 : x, y < 21.5 ? 18 : y > 74.5 ? 78 : y, 2.6, 'rgba(255,211,107,.6)'); }
    text('each hit pushes on the wall', 50, 88, C.yellow, 3.3); text('many hits each second = pressure', 50, 94, C.ink, 3.3);
  });

  def('states', /^(?!.*(rocket|giants?\b|planets?\b|s-waves|liquid-drop|speed of sound|sound speed|ghz|pion|stage)).*(\bsolids?\b|\bliquids?\b|\bgas(es)?\b|particles|molecules|melt(s|ing)?|evaporat|condens|freez(e|es|ing)|boil(s|ing)?)/, (t) => {
    const R = k.seeded(1);
    [['solid', 20], ['liquid', 50], ['gas', 80]].forEach(([n, cx], j) => { rect(cx - 13, 30, 26, 40, 'rgba(255,255,255,.03)', C.faint, 0.4, 1); text(n, cx, 78, C.ink, 3.6, 'center', 600);
      for (let i = 0; i < 16; i++) { let x, y;
        if (j === 0) { x = cx - 9 + (i % 4) * 6 + Math.sin(t * 14 + i) * 0.5; y = 46 + Math.floor(i / 4) * 6 + Math.cos(t * 12 + i) * 0.5; }
        else if (j === 1) { x = k.bounce(cx - 10 + R() * 20 + Math.sin(t * 0.8 + i) * 6, cx - 11, cx + 11); y = 50 + (i % 4) * 5 + Math.sin(t * 1.2 + i) * 1.2 + (R() * 0); }
        else { if (i > 7) continue; x = k.bounce(R() * 200 + (R() - 0.5) * 60 * t, cx - 11, cx + 11); y = k.bounce(R() * 200 + (R() - 0.5) * 60 * t, 32, 68); }
        circ(x, y, 2.2, j === 0 ? C.blue : j === 1 ? C.teal : C.orange); } });
    text('fixed places, vibrating', 20, 86, C.soft, 2.6); text('close, sliding past', 50, 86, C.soft, 2.6); text('far apart, fast', 80, 86, C.soft, 2.6);
  }, true);

  /* ================= expansion ================= */
  def('bimetal', /bimetal|strip bends|fire alarm|thermostat(?!.{0,30}(circuit|signal|output))/, (t) => {
    const p = 0.5 - 0.5 * Math.cos(t * 1.2), bend = p * 0.9;
    const strip = (off, col) => path((g) => { for (let i = 0; i <= 40; i++) { const f = i / 40; let x, y; if (bend < 0.01) { x = 20 + 50 * f; y = 50 + off; } else { const R0 = 50 / bend, R = R0 - off, a = f * bend; x = 20 + R * Math.sin(a); y = 50 + R0 - R * Math.cos(a); } i ? g.lineTo(x, y) : g.moveTo(x, y); } }, col, 2.6);
    strip(0, C.orange); strip(2.6, C.metal);
    rect(12, 44, 8, 14, '#333', C.soft, 0.4); for (let i = 0; i < 3; i++) poly([[30 + i * 12, 78], [33 + i * 12, 68 - p * 6], [36 + i * 12, 78]], `rgba(255,143,138,${0.3 + 0.5 * p})`);
    text('brass (top) expands more than steel: the strip bends', 50, 92, C.ink, 3.1);
  });

  def('rail', /^(?!.*(copper rails|\brod\b|transformer|wheatstone|hump|millennium|swayed|underpass|walkers|earthquake|plastic models)).*(railway|steel rails?|rails? (expand|buckle)|(bridges?|rails?).{0,60}(expan|warms|grows|buckl|gaps?\b|joints?|slide)|expansion (gaps?|joints?)|gaps? (are )?left|power (cables|lines?) .{0,30}sag|concrete (slabs|roads))/, (t) => {
    const p = 0.5 - 0.5 * Math.cos(t * 0.9), gap = 6 - p * 5;
    circ(84, 14, 6, `rgba(255,211,107,${0.3 + 0.6 * p})`); text(p > 0.5 ? 'hot day' : 'cold day', 84, 26, C.soft, 3);
    rect(6, 54, 44 - gap / 2, 6, C.metal); rect(50 + gap / 2, 54, 44 - gap / 2, 6, C.metal);
    for (let i = 0; i < 9; i++) rect(8 + i * 10, 60, 6, 4, C.wood);
    line(50 - gap / 2, 48, 50 - gap / 2, 52, C.green, 0.4); line(50 + gap / 2, 48, 50 + gap / 2, 52, C.green, 0.4); text('gap', 50, 44, C.green, 3.2);
    text('the rails expand when hot: the gap stops them buckling', 50, 86, C.ink, 3.2);
  });

  def('waterice', /water is strange|4 ?°c|densest at|ice floats|freezes? from the top|freeze from the top|\bponds?\b(?!.*duck)|anomal/, (t) => {
    const p = ph(t, 0.4, 4);
    rect(10, 30, 80, 56, 'rgba(90,160,255,.25)', C.blue, 0.5, 2); rect(10, 30, 80, 10 * p, 'rgba(220,240,255,.75)');
    text('ice, 0 °C', 50, 26, C.ink, 3.2); text('4 °C water sinks to the bottom', 50, 80, C.blue, 3);
    const fx = 50 + Math.sin(t) * 20; poly([[fx - 5, 62], [fx + 4, 58], [fx + 6, 62], [fx + 4, 66]], C.orange); poly([[fx - 5, 62], [fx - 9, 59], [fx - 9, 65]], C.orange);
    text('ice floats and insulates: the fish survive', 50, 94, C.ink, 3.2);
  });

  def('expand', /^(?!.*(universe|space itself|expansion has no centre|of the expansion|the expansion speeding|slowing the expansion|1 \+ z|contraction is only|\bstars?\b|core contracts|aerosol|spray can|diesel|w &lt;|w <|as it expands|graph of pressure)).*(expan(d|ds|sion)|contract(s|ion)?|gets? (bigger|longer)|ball and ring|vibrate more)/, (t) => {
    const p = 0.5 - 0.5 * Math.cos(t * 1.1);
    circ(30, 26, 10, null, C.metal, 1.4); text('ring', 30, 10, C.soft, 3);
    const r = 9 + p * 3; circ(30, p > 0.35 ? 26 - r * 0.5 : 26, r * 0.98, `rgba(255,${180 - p * 80},${120 - p * 60},.75)`);
    text(p > 0.35 ? 'heated ball: too big to pass' : 'cold ball: passes through', 30, 44, p > 0.35 ? C.red : C.green, 3);
    rect(56, 26, 36, 36, 'rgba(255,255,255,.03)', C.faint, 0.4, 2);
    for (let i = 0; i < 16; i++) { const gap = 7 + p * 1.6, gx = 74 + ((i % 4) - 1.5) * gap, gy = 44 + (Math.floor(i / 4) - 1.5) * gap, j = 0.4 + p * 1.6; circ(gx + Math.sin(t * 13 + i) * j, gy + Math.cos(t * 11 + i * 2) * j, 2, C.orange); }
    text('hotter: particles vibrate more and push apart', 72, 70, C.soft, 2.6);
    text('the particles do not get bigger; the gaps do', 50, 90, C.ink, 3.2);
  });

  /* ================= thermal ================= */
  def('curve', /heating curve|plateau|stays? the same while|melting point|boiling point|change of state|latent heat|specific latent/, (t, s) => {
    const x0 = 12, y0 = 82, gw = 76, gh = 62, f = (x) => (x < 0.15 ? x / 0.15 * 0.25 : x < 0.35 ? 0.25 : x < 0.6 ? 0.25 + (x - 0.35) / 0.25 * 0.45 : x < 0.88 ? 0.7 : 0.7 + (x - 0.88) / 0.12 * 0.2);
    const water = !hasNum(s) || /\b0 °c|100 °c/.test(s);
    const q = cyc(t, 9) * 1.1; k.graph(x0, y0, gw, gh, f, q, C.orange, 'time heating', 'temperature');
    alpha(q > 0.25 ? 1 : 0, () => text(water ? 'melting: 0 °C' : 'melting point', x0 + 0.25 * gw, y0 - 0.25 * gh - 4, C.blue, 3));
    alpha(q > 0.74 ? 1 : 0, () => text(water ? 'boiling: 100 °C' : 'boiling point', x0 + 0.74 * gw, y0 - 0.7 * gh - 4, C.red, 3));
    alpha((q > 0.2 && q < 0.4) || (q > 0.65 && q < 0.92) ? 1 : 0, () => text('flat: the energy breaks bonds, not heats', 50, 94, C.ink, 3.1));
  });

  // heating a block: c = E ÷ (m Δθ), worked from the sentence's own energy, mass and temperature rise when it gives them
  const MATS = ['aluminium', 'water', 'copper', 'ice', 'sand', 'steel', 'iron', 'oil'];
  const shcRead = (s) => {
    if (/kwh|cost/.test(s)) return null;
    const P = one(s, '# ?w (?:heater|immersion)'), tm = one(s, '(?:running |runs )?for # ?s\\b'), m = one(s, '# ?kg\\b'), E0 = one(s, '# ?j\\b(?! ?(?:\\/|kg))'), c0 = one(s, '# ?j ?(?:\\/ ?\\(?kg|kg)');
    const dts = every(s, 'by (?:only |about )?# ?(?:°c|k)\\b'), ft = s.match(rx('from # ?°c to # ?°c'));
    const dT = ft ? val(ft[2]) - val(ft[1]) : dts.length ? val(dts[dts.length - 1][1]) : null, E = E0 != null ? E0 : P != null && tm != null ? P * tm : null;
    const mat = (s.match(new RegExp('\\b(' + MATS.join('|') + ')\\b')) || [])[1], K = /k⁻¹|kg k\b|\d ?k\b/.test(s);
    if (E != null && m != null && dT) return { E, m, dT, c: E / (m * dT), from: ft ? val(ft[1]) : null, mat, K };
    if (ft) return { dT, from: val(ft[1]), to: val(ft[2]) };
    if (c0 != null && mat) return { c: c0, mat, only: 1, K };
    return null;
  };
  def('shc', /^(?!.*(temperature rise pushes|kwh)).*(specific heat capacity|immersion heater|joulemeter|aluminium block|temperature rise|mcδθ|mcΔθ|e ?= ?mc|heat(ing)? (a|the) (block|water|kettle)|\d+ w heater|warms? by|heating from)/, (t, s) => {
    const v = read('shc', t, s, shcRead), bare = !v && hasNum(s), unit = v && v.K ? 'J/(kg K)' : 'J/(kg °C)';
    const p = ph(t, 0.4, 6);
    const from = v && v.from != null ? v.from : 20, dT = v && v.dT ? v.dT : 30, T = from + dT * p, Tmin = Math.min(from, 10), Tmax = from + dT + 5;
    const name = v && v.mat ? v.mat : v ? 'block' : 'aluminium';
    rect(22, 34, 30, 40, v && v.mat === 'water' ? C.water : C.metal, null, 0, 2); text(bare ? 'mass m' : v && v.m != null ? nf(v.m) + ' kg ' + name : v && v.only ? name : v ? name : '1 kg aluminium', 37, 80, C.soft, 3);
    rect(28, 24, 5, 34, '#444', C.soft, 0.4); for (let i = 0; i < 3; i++) poly([[29 + i, 58], [30.5 + i, 50 - 4 * Math.sin(t * 6 + i)], [32 + i, 58]], `rgba(255,143,138,${0.5 * p + 0.2})`);
    rect(40, 14, 4, 40, 'rgba(255,255,255,.06)', C.ink, 0.4, 2); rect(40.8, 54 - 36 * (T - Tmin) / (Tmax - Tmin), 2.4, 36 * (T - Tmin) / (Tmax - Tmin), C.red); if (!bare && !(v && v.only)) text(nf(T) + ' °C', 47, 18, C.red, 3.4, 'left');
    rect(64, 30, 28, 16, '#0d0d0f', C.ink, 0.6, 2); if (!bare && !(v && (v.only || v.to != null))) text(nf((v ? v.E : 15000) * p / 1000) + ' kJ', 78, 38, C.yellow, 4, 'center', 600); text('energy in', 78, 51, C.soft, 3);
    alpha(p > 0.98 || (v && v.only) ? 1 : 0, () => { rect(8, 86, 84, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2);
      const l = bare ? 'c = E ÷ (m Δθ): the energy to warm one kilogram by one degree' : !v ? 'c = E ÷ (m Δθ) = 15 000 ÷ (1 × 30) = 500 J/(kg °C)' : v.only ? name + ': c = ' + nf(v.c) + ' ' + unit : v.to != null ? 'Δθ = ' + nf(v.to) + ' − ' + nf(v.from) + ' = ' + nf(v.dT) + ' °C' : 'c = E ÷ (m Δθ) = ' + nf(v.E) + ' ÷ (' + nf(v.m) + ' × ' + nf(v.dT) + ') = ' + sf2(v.c) + ' ' + unit;
      text(l, 50, 91.5, C.green, 3); });
  });

  def('conduction', /^(?!.*(charge|rubbing|electricity so)).*(conduction|conducts? (heat|thermal)|(heat|thermal) conductors?|metal rod|vibrations? (are )?passed|wax and pins|delocalised electrons carry|drawing pin waxed|pin on the)/, (t) => {
    const p = ph(t, 0.3, 6);
    for (let i = 0; i < 20; i++) { const f = i / 19, hot = cl(p * 1.6 - f); rect(14 + i * 3.6, 44, 3.6, 8, `rgb(${120 + hot * 135},${120 + hot * 30},${130 - hot * 70})`); }
    for (let i = 0; i < 3; i++) poly([[10 + i * 2, 66], [12 + i * 2, 56 - 3 * Math.sin(t * 7 + i)], [14 + i * 2, 66]], i % 2 ? C.orange : C.red);
    [0.3, 0.55, 0.8].forEach((f, i) => { const fell = p * 1.6 - f > 0.5, y = fell ? 52 + Math.min(26, (p * 1.6 - f - 0.5) * 90) : 52; rect(14 + f * 72 - 1, y, 2, 5, C.metal); circ(14 + f * 72, y, 1.6, 'rgba(255,255,255,.7)'); });
    text('heat passes along the metal: the pins drop one by one', 50, 88, C.ink, 3.1); ground(80, 50, 96);
  });

  def('convection', /convection|hot (air|water|gases) rises?|warm (air|water) rises|less dense and rises|sinks back|radiators?|sea breeze|convection current|cold air sinks/, (t) => {
    rect(20, 26, 60, 50, 'rgba(90,160,255,.18)', C.ink, 0.6, 2); rect(16, 76, 68, 4, '#444');
    for (let i = 0; i < 3; i++) poly([[30 + i * 6, 88], [32 + i * 6, 80 - 3 * Math.sin(t * 7 + i)], [34 + i * 6, 88]], i % 2 ? C.orange : C.red);
    for (let i = 0; i < 14; i++) { const q = cyc(t * 0.25 + i / 14, 1), a = q * Math.PI * 2; const x = 50 + Math.cos(a) * 20 * (Math.cos(a) > 0 ? 1 : 1), y = 51 - Math.sin(a) * 18; const warm = Math.sin(a) > -0.2 && Math.cos(a) < 0.3; circ(x, y, 1.2, warm ? C.red : C.blue); }
    arrow(36, 64, 36, 38, C.red, 0.8, 2); arrow(64, 38, 64, 64, C.blue, 0.8, 2);
    text('warm water rises, cool water sinks: a convection current', 50, 18, C.ink, 3.1);
  });

  def('radiate', /^(?!.*(wavelength|\bnm\b|remote|fibres?|signals|camera|ultraviolet|microwaves|x-ray|optical|grills?)).*(infra.?red|thermal radiation|radiat(es|ion) (heat|energy)|black surfaces?|shiny|silver(ed)? surfaces?|matt black|good emitters?|good absorbers?)/, (t) => {
    circ(14, 50, 7, 'rgba(255,143,138,.85)'); text('heater', 14, 62, C.red, 3);
    [[44, '#151517', 'matt black', 1], [78, '#d8dde5', 'shiny', 0.25]].forEach(([x, col, n, a], j) => { rect(x - 8, 34, 16, 30, col, C.ink, 0.5, 1); text(n, x, 70, C.ink, 3.2);
      const T = 20 + 25 * a * ph(t, 0.5, 6); text(T.toFixed(0) + ' °C', x, 28, a > 0.5 ? C.red : C.soft, 3.4, 'center', 600); });
    for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.35, 1.4); path((g) => { for (let s = 0; s <= 20; s++) { const x = 22 + q * 14 + s * 0.6; g.lineTo(x, 44 + i * 4 + Math.sin(s * 1.2) * 1.4); } }, C.red, 0.5); }
    for (let i = 0; i < 2; i++) { const q = cyc(t + i * 0.7, 1.4); path((g) => { for (let s = 0; s <= 14; s++) { const x = 58 + q * 8 + s * 0.6; g.lineTo(x, 46 + i * 6 + Math.sin(s * 1.2) * 1.2); } }, 'rgba(255,143,138,.5)', 0.4); }
    text('black absorbs (and gives out) infrared best; shiny reflects it', 50, 88, C.ink, 3);
  });

  def('greenhouse', /greenhouse|earth.s (average )?(surface )?temperature|energy balance|global warming|trapped by the atmosphere|absorbed and re.?emitted/, (t) => {
    circ(50, 92, 34, 'rgba(90,160,255,.4)', C.blue, 0.6); arc(50, 92, 46, Math.PI * 1.15, Math.PI * 1.85, 'rgba(255,255,255,.3)', 3);
    circ(12, 12, 7, 'rgba(255,211,107,.85)');
    for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.5, 1.6); line(lerp(18, 44, q), lerp(18, 58, q), lerp(18, 44, q) + 3, lerp(18, 58, q) + 4, C.yellow, 0.7); }
    for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.5, 2); const x = 56 + i * 8, y = lerp(58, 32, q); path((g) => { for (let s = 0; s <= 8; s++) g.lineTo(x + Math.sin(s * 1.5) * 1, y - s * 0.8); }, C.red, 0.5); if (i === 1 && q > 0.6) arrow(x, 46, x + 2, 54, 'rgba(255,143,138,.7)', 0.5, 1.6); }
    text('sunlight in', 30, 30, C.yellow, 3); text('infrared out, some sent back down', 74, 22, C.red, 3);
  });

  def('flask', /^(?!.*(wires?\b|cables?|double insulated|shock|laminat|sheets|appliance|fire\b|insulation: bare)).*(vacuum flask|thermos|double.glaz|cavity walls?|loft insulation|insulat(e|es|ion|ing)|reduce (heat|energy) loss|lagging)/, (t) => {
    rect(8, 14, 36, 72, 'rgba(255,255,255,.04)', C.ink, 0.8, 4); rect(13, 20, 26, 62, 'rgba(255,255,255,.02)', C.metal, 0.8, 3); rect(17, 24, 18, 54, 'rgba(255,143,138,.25)'); rect(16, 8, 20, 8, C.wood, null, 0, 1);
    text('hot drink', 26, 52, C.red, 3);
    for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.6, 1.8); alpha(1 - q, () => path((g) => { for (let s2 = 0; s2 <= 8; s2++) g.lineTo(28 + s2 * 0.5, 40 + i * 10 + Math.sin(s2 * 1.4) * 1); }, C.red, 0.5)); }
    [['stopper', 'stops convection and evaporation', 12, 0], ['vacuum gap', 'no conduction or convection across it', 40, 1], ['silvered walls', 'reflect infrared back in', 66, 2]].forEach(([n, d, y, i]) => alpha(ph(t, 0.4 + i * 0.8, 1 + i * 0.8), () => { line(i === 1 ? 11 : i === 2 ? 14 : 36, y, 50, y, C.soft, 0.4); text(n, 52, y - 2.4, C.ink, 3.2, 'left', 600); text(d, 52, y + 2.6, C.green, 2.7, 'left'); }));
  });
})();
