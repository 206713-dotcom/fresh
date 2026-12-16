/* Physics Bites: pictures for the videos (see js/pics.js), part one: measuring, motion, forces, moments, momentum, energy,
   power, energy resources, pressure, particles, expansion and thermal physics. Each draws in a 100 × 100 box. */
(function () {
  const P = window.PB.pics, k = P.K, C = k.C;
  const { line, circ, rect, poly, arrow, text, alpha, at, ph, lin, cyc, lerp, cl, arc, path } = k;
  const def = P.def;
  const ground = (y, x0, x1) => { line(x0 == null ? 4 : x0, y, x1 == null ? 96 : x1, y, C.dim, 0.5); for (let x = (x0 == null ? 4 : x0) + 2; x < (x1 == null ? 96 : x1); x += 4) line(x, y, x - 2, y + 2, C.faint, 0.4); };
  const label = (s, x, y, a, col, size) => alpha(a == null ? 1 : a, () => text(s, x, y, col || C.ink, size || 4));
  const box = (x, y, w, h, col, lbl) => { rect(x, y, w, h, 'rgba(255,255,255,.06)', col || C.ink, 0.6, 1); if (lbl) text(lbl, x + w / 2, y + h / 2, col || C.ink, 3.6); };
  const car = (x, y, col, s) => { s = s || 1; at(x, y, 0, () => { rect(-9 * s, -6 * s, 18 * s, 5 * s, col || C.blue, null, 0, 1.5 * s); poly([[-5 * s, -6 * s], [-2.5 * s, -9.5 * s], [4 * s, -9.5 * s], [6 * s, -6 * s]], col || C.blue); circ(-5.5 * s, -1 * s, 2 * s, '#111', C.ink, 0.5); circ(5.5 * s, -1 * s, 2 * s, '#111', C.ink, 0.5); }); };
  const ruler = (x, y, len, vert, unit, from, n) => {   // a ruler: unit = drawing units per cm; n cm long
    at(x, y, vert ? -Math.PI / 2 : 0, () => {
      rect(0, 0, len, 7, 'rgba(255,211,107,.16)', C.yellow, 0.5, 0.8);
      for (let i = 0; i * unit / 10 <= len - 0.5; i++) { const px = i * unit / 10, big = i % 10 === 0, mid = i % 5 === 0; if (unit / 10 < 1.1 && !mid) continue; line(px, 0, px, big ? 3.6 : mid ? 2.6 : 1.6, C.yellow, big ? 0.45 : 0.3); if (big) text(String((from || 0) + i / 10), px, 5.2, C.yellow, 2.6); }
    });
  };

  /* ================= measuring ================= */
  def('paper', /stack of \d+ sheets|thickness of (one|a) sheet|\d+ sheets of (printer )?paper|(ream|pack) of (\d+ )?(sheets|paper)/, (t, s) => {
    const n = k.num(s, 'sheets', 200), cm = n * 0.01, H = 40, unit = H / cm, y0 = 80, shown = Math.round(40 * ph(t, 0, 2.6));
    ground(y0, 10, 70);
    for (let i = 0; i < shown; i++) { const y = y0 - 1 - i * (H / 40); line(24, y, 54, y, i % 2 ? C.ink : C.soft, 0.55); }
    rect(24, y0 - H * (shown / 40), 30, H * (shown / 40), 'rgba(255,255,255,.05)');
    const rx = lerp(98, 58, ph(t, 2.8, 4.2));
    ruler(rx, y0, H * 1.5, true, unit, 0);
    alpha(ph(t, 4.4, 5.2), () => { line(22, y0 - H, 57, y0 - H, C.green, 0.4, [1, 1]); arrow(20, y0 - H / 2, 20, y0 - H + 1, C.green, 0.5, 1.6); arrow(20, y0 - H / 2, 20, y0 - 1, C.green, 0.5, 1.6); text(n + ' sheets', 39, y0 - H - 4, C.ink, 3.6); text(cm.toFixed(1) + ' cm', 13, y0 - H / 2, C.green, 3.6, 'right'); });
    alpha(ph(t, 5.8, 6.8), () => { rect(8, 6, 84, 12, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('one sheet = ' + cm.toFixed(1) + ' cm ÷ ' + n + ' = ' + (cm * 10 / n).toFixed(2) + ' mm', 50, 12, C.green, 3.9); });
  });

  def('wire', /wound turns|turns of (the |thin )?wire|diameter of a (thin )?wire|wire .{0,40}\d+ (tightly )?(wound )?turns/, (t, s) => {
    const n = Math.min(40, k.num(s, '(tightly )?(wound )?turns', 30)), w = 2.4, x0 = 50 - n * w / 2, shown = Math.round(n * ph(t, 0.3, 3.4));
    rect(6, 38, 88, 8, 'rgba(200,149,90,.35)', C.wood, 0.5, 1); poly([[94, 38], [99, 42], [94, 46]], C.wood);
    for (let i = 0; i < shown; i++) { const x = x0 + i * w + w / 2; k.ctx.strokeStyle = C.orange; k.ctx.lineWidth = w * 0.85; k.ctx.beginPath(); k.ctx.ellipse(x, 42, w * 0.42, 5.4, 0, 0, Math.PI * 2); k.ctx.stroke(); }
    const ry = lerp(100, 52, ph(t, 3.6, 4.8)), unit = (n * w) / (n * 0.05);
    ruler(x0, ry, n * w + 12, false, unit, 0);
    alpha(ph(t, 5, 5.8), () => { line(x0, 34, x0, 50, C.green, 0.4, [1, 1]); line(x0 + n * w, 34, x0 + n * w, 50, C.green, 0.4, [1, 1]); arrow(50, 30, x0, 30, C.green, 0.5, 1.6); arrow(50, 30, x0 + n * w, 30, C.green, 0.5, 1.6); text(n + ' turns = ' + (n * 0.05).toFixed(1) + ' cm', 50, 25, C.ink, 3.8); });
    alpha(ph(t, 6.2, 7), () => { rect(10, 72, 80, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('diameter = ' + (n * 0.05).toFixed(1) + ' cm ÷ ' + n + ' = 0.5 mm', 50, 77.5, C.green, 3.8); });
  });

  def('errors', /random errors?|systematic errors?|scatter readings|zero error|averag(e|ing) (repeats|readings)|accura(te|cy)|precis(e|ion)/, (t) => {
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

  def('cylinder', /meniscus|measuring cylinder|volume of a liquid/, (t) => {
    const lv = 45 * ph(t, 0.2, 2.6), top = 86 - lv * 1.3;
    rect(22, 14, 22, 72, k.C.glass, C.ink, 0.6, 1); line(18, 86, 48, 86, C.ink, 0.8);
    for (let v = 10; v <= 50; v += 10) { const y = 86 - v * 1.3; line(22, y, 28, y, C.soft, 0.4); text(String(v), 31, y, C.soft, 2.6, 'left'); }
    for (let v = 5; v <= 55; v += 10) { const y = 86 - v * 1.3; line(22, y, 25, y, C.faint, 0.3); }
    k.ctx.save(); k.ctx.beginPath(); k.ctx.rect(22.3, 0, 21.4, 85.7); k.ctx.clip();
    path((g) => { g.moveTo(22, top - 1.6); g.quadraticCurveTo(33, top + 1.4, 44, top - 1.6); g.lineTo(44, 86); g.lineTo(22, 86); g.closePath(); }, C.blue, 0.5);
    k.ctx.fillStyle = C.water; k.ctx.fill(); k.ctx.restore();
    alpha(ph(t, 3, 4), () => {   // the close-up
      circ(72, 42, 18, '#08080a', C.soft, 0.5); line(46, top, 56, 38, C.faint, 0.4);
      k.clip(54, 24, 36, 36, () => { k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(72, 42, 18, 0, 6.3); k.ctx.clip();
        path((g) => { g.moveTo(54, 36); g.quadraticCurveTo(72, 50, 90, 36); g.lineTo(90, 62); g.lineTo(54, 62); g.closePath(); }, C.blue, 0.8); k.ctx.fillStyle = C.water; k.ctx.fill();
        line(54, 43, 90, 43, C.green, 0.5, [1.2, 1]); k.ctx.restore(); });
      k.eye(lerp(94, 92, 0), 43, -1, 2.4); text('read the bottom', 72, 66, C.green, 3.4); text('at eye level: ' + Math.round(lv) + ' cm³', 72, 71, C.green, 3.4);
    });
  });

  def('displace', /irregular|rise in (the )?level|displacement can|overflow can|lowered in|volume of (a|an|the) (stone|solid|object)/, (t) => {
    const dip = ph(t, 1.2, 3.2), lv = 50 + 12 * ph(t, 2.4, 3.4), top = 86 - lv * 1.1;
    rect(30, 16, 24, 70, k.C.glass, C.ink, 0.6, 1); line(26, 86, 58, 86, C.ink, 0.8);
    for (let v = 10; v <= 60; v += 10) { const y = 86 - v * 1.1; line(30, y, 35, y, C.soft, 0.4); text(String(v), 37, y, C.soft, 2.6, 'left'); }
    rect(30.3, top, 23.4, 86 - top, C.water);
    const sy = lerp(6, 70, dip); line(42, 0, 42, sy - 4, C.soft, 0.4); poly([[37, sy - 4], [46, sy - 5], [48, sy + 1], [44, sy + 5], [37, sy + 3]], '#8a8f99', C.ink, 0.5);
    alpha(ph(t, 0, 0.6), () => { line(56, 86 - 50 * 1.1, 64, 86 - 50 * 1.1, C.soft, 0.4, [1, 1]); text('50 cm³', 66, 86 - 50 * 1.1, C.soft, 3.2, 'left'); });
    alpha(ph(t, 3.6, 4.4), () => { line(56, top, 64, top, C.green, 0.5); text('62 cm³', 66, top, C.green, 3.4, 'left'); });
    alpha(ph(t, 4.8, 5.8), () => { rect(8, 4, 84, 10, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('volume of the stone = 62 − 50 = 12 cm³', 50, 9, C.green, 3.7); });
  });

  def('parallax', /parallax|from an angle|eye (is )?level with|directly above|line of sight/, (t) => {
    ruler(10, 62, 80, false, 10, 0);
    rect(30, 40, 33, 4, C.purple, null, 0, 1); poly([[63, 40], [68, 42], [63, 44]], C.purple); text('pencil', 46, 36, C.purple, 3.2);
    const ang = ph(t, 3.5, 5.5), ex = lerp(36, 68, ang), ey = 10;
    k.eye(ex, ey, 1, 3);
    const tx = 68, ty = 42, hitX = tx + (tx - ex) * ((62 - ty) / (ty - ey));
    line(ex, ey, hitX, 62, ang < 0.98 ? C.red : C.green, 0.45, [1.2, 1]);
    circ(hitX, 62, 1, ang < 0.98 ? C.red : C.green);
    text(ang < 0.98 ? 'looking at an angle: reads ' + ((hitX - 10) / 10).toFixed(1) + ' cm  ✗' : 'eye straight above: reads 5.8 cm  ✓', 50, 84, ang < 0.98 ? C.red : C.green, 3.8);
  });

  def('stopwatch', /stopwatch|reaction time|time (twenty|20|ten|10) |swings?|pendulum|period of a|oscillations?/, (t, s) => {
    const n = k.num(s, '(swings|oscillations)', 20), T = Math.max(0.3, 6 / n), a = 0.42 * Math.cos(t * Math.PI * 2 / T), px = 30, py = 12, L = 50;
    line(14, py, 46, py, C.soft, 0.8); line(px, py, px + Math.sin(a) * L, py + Math.cos(a) * L, C.ink, 0.45); circ(px + Math.sin(a) * L, py + Math.cos(a) * L, 3.4, C.orange);
    line(px, py, px, py + L + 6, C.faint, 0.4, [1, 1]);
    const count = Math.min(n, Math.floor(t / T)); text('swings: ' + count, px, 78, C.ink, 4.2, 'center', 600);
    at(74, 40, 0, () => { circ(0, 0, 16, '#0d0d0f', C.ink, 0.7); rect(-3, -20, 6, 4, C.ink, null, 0, 1); const r = cl(count / n); arc(0, 0, 13, -Math.PI / 2, -Math.PI / 2 + r * Math.PI * 2, C.green, 1.2); text((count * 1.52).toFixed(1) + ' s', 0, 0, C.ink, 5, 'center', 600); });
    alpha(count >= n ? 1 : 0, () => { rect(54, 64, 42, 22, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text(n + ' swings: ' + (n * 1.52).toFixed(1) + ' s', 75, 70.5, C.ink, 3.4); text('one swing: ' + (n * 1.52).toFixed(1) + ' ÷ ' + n + ' = 1.52 s', 75, 78.5, C.green, 3.2); });
    alpha(count < n ? 0.85 : 0, () => text('reaction time ±0.3 s is shared out over ' + n + ' swings', 75, 64, C.soft, 2.7));
  });

  def('walk', /km east|east then|north.?east|walking \d|distance of \d+ ?km|displacement is only/, (t) => {
    for (let x = 14; x <= 86; x += 12) line(x, 10, x, 90, C.faint, 0.3); for (let y = 10; y <= 90; y += 12) line(14, y, 86, y, C.faint, 0.3);
    const sx = 20, sy = 80, u = 12, e = ph(t, 0.4, 2.4), nn = ph(t, 2.6, 4.6);
    arrow(sx, sy, sx + 3 * u * e, sy, C.blue, 1, 2.6); if (e > 0.98) { arrow(sx + 3 * u, sy, sx + 3 * u, sy - 4 * u * nn, C.orange, 1, 2.6); text('3 km east', sx + 1.5 * u, sy + 5, C.blue, 3.4); }
    if (nn > 0.98) text('4 km north', sx + 3 * u + 3, sy - 2 * u, C.orange, 3.4, 'left');
    const wx = e < 0.98 ? sx + 3 * u * e : sx + 3 * u, wy = e < 0.98 ? sy : sy - 4 * u * nn; circ(wx, wy, 1.8, C.ink);
    alpha(ph(t, 5, 6), () => { arrow(sx, sy, sx + 3 * u, sy - 4 * u, C.green, 0.9, 2.6); text('displacement 5 km', sx + 6, sy - 2.3 * u, C.green, 3.4, 'right'); });
    alpha(ph(t, 6.4, 7.2), () => { text('distance walked: 3 + 4 = 7 km (scalar)', 50, 6, C.ink, 3.4); text('displacement: 5 km, north-east-ish (vector)', 50, 96, C.green, 3.4); });
  });

  def('carry', /carrying (a|the|it)|at right angles to the (motion|movement|direction)|holding .{0,20}(still|bag)|no movement, no work|does (almost )?no work/, (t) => {
    const x = 10 + cyc(t, 6) * 70;
    ground(80); circ(x, 40, 3, C.ink); line(x, 43, x, 62, C.ink, 1); line(x, 62, x - 3 + Math.sin(t * 6) * 2, 79, C.ink, 0.9); line(x, 62, x + 3 - Math.sin(t * 6) * 2, 79, C.ink, 0.9); line(x, 48, x + 6, 56, C.ink, 0.8);
    rect(x + 4, 56, 8, 9, C.orange, null, 0, 1);
    arrow(x + 8, 70, x + 8, 50, C.green, 1, 2.4); text('your force: up', x + 11, 50, C.green, 3, 'left');
    arrow(x - 2, 88, x + 14, 88, C.blue, 1, 2.4); text('motion', x + 6, 93, C.blue, 3);
    text('force at 90° to the motion: no work done on the bag', 50, 14, C.ink, 3.4);
  });

  def('vecadd', /nose to tail|resultant (runs|vector|of two)|(two )?(vectors|forces) at right angles|pythagoras|scale drawing/, (t) => {
    const a = 36, b = 48, o = [18, 80], slide = ph(t, 1.4, 3);
    arrow(o[0], o[1], o[0] + a, o[1], C.blue, 1, 2.8); text('3 N', o[0] + a / 2, o[1] + 5, C.blue, 3.6);
    const bx = lerp(o[0], o[0] + a, slide); arrow(bx, o[1], bx, o[1] - b, C.orange, 1, 2.8); text('4 N', bx + 3, o[1] - b / 2, C.orange, 3.6, 'left');
    alpha(ph(t, 3.4, 4.6), () => { arrow(o[0], o[1], o[0] + a, o[1] - b, C.green, 1.1, 3); text('resultant', o[0] + a / 2 - 6, o[1] - b / 2 - 3, C.green, 3.6, 'right'); });
    alpha(ph(t, 4.8, 5.6), () => { arc(o[0], o[1], 9, -Math.atan2(b, a), 0, C.soft, 0.5); text('θ', o[0] + 11, o[1] - 4, C.soft, 3.4); });
    alpha(ph(t, 5.8, 6.8), () => { rect(46, 8, 50, 22, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('size = √(3² + 4²) = 5 N', 71, 15, C.green, 3.5); text('tan θ = 4 ÷ 3, θ = 53°', 71, 23, C.green, 3.5); });
  });

  def('scalar', /\bscalars?\b|has a size \(magnitude\) only|magnitude and (a )?direction/, (t) => {
    const items = [['20 kg', 'mass'], ['8 s', 'time'], ['15 °C', 'temperature']];
    text('scalar: a size only', 26, 12, C.ink, 4, 'center', 600); text('vector: size and direction', 74, 12, C.ink, 4, 'center', 600); line(50, 18, 50, 92, C.faint, 0.4);
    items.forEach(([v, n], i) => alpha(ph(t, 0.4 + i * 0.6, 1 + i * 0.6), () => { rect(10, 26 + i * 22, 32, 14, 'rgba(255,255,255,.05)', C.soft, 0.4, 2); text(v, 26, 31 + i * 22, C.ink, 4.4, 'center', 600); text(n, 26, 37 + i * 22, C.soft, 2.8); }));
    const vs = [[0, '20 N', C.orange], [-0.6, '15 m/s', C.blue], [Math.PI / 2, '9.8 N', C.green]];
    vs.forEach(([ang, v, col], i) => alpha(ph(t, 2.4 + i * 0.6, 3 + i * 0.6), () => { const cx = 66, cy = 33 + i * 22, L = 18 * ph(t, 2.4 + i * 0.6, 3.2 + i * 0.6); arrow(cx - Math.cos(ang) * 0, cy, cx + Math.cos(ang) * L, cy + Math.sin(ang) * L * (i === 2 ? 0.5 : 1), col, 1, 2.4); text(v, 90, cy, col, 3.4, 'right'); }));
  });

  def('ruler', /metre rule|ruler|nearest millimetre|worn end|zero mark|measure (the |a )?length/, (t) => {
    const ox = 22, len = 52;
    rect(ox, 36, len, 7, 'rgba(196,155,255,.25)', C.purple, 0.5, 2); text('a leaf, a pencil, a wire…', 48, 28, C.soft, 3.2);
    const rx = lerp(110, ox - 10, ph(t, 0.4, 2));
    ruler(rx, 44, 80, false, 10, 0);
    alpha(ph(t, 2.4, 3.2), () => { line(ox, 32, ox, 54, C.green, 0.45, [1, 1]); line(ox + len, 32, ox + len, 54, C.green, 0.45, [1, 1]); });
    alpha(ph(t, 3.4, 4.2), () => { circ(ox + len, 66, 13, '#08080a', C.soft, 0.5); k.clip(ox + len - 13, 53, 26, 26, () => { at(ox + len, 66, 0, () => { k.ctx.scale(3, 3); for (let i = -4; i <= 4; i++) line(i, -3, i, i % 5 === 0 ? -0.6 : -1.6, C.yellow, 0.18); line(0, -5, 0, 1, C.green, 0.25); }); }); });
    alpha(ph(t, 4.4, 5.2), () => { text('from 1.0 cm to ' + (1 + len / 10).toFixed(1) + ' cm', 50, 82, C.soft, 3.4); text('length = ' + (len / 10).toFixed(1) + ' cm, to the nearest mm', 50, 89, C.green, 3.8); });
  });

  /* ================= motion ================= */
  def('vtgraph', /velocity.time graph|speed.time graph|v.t graph|area under|gradient of (a|the) (velocity|speed|line|graph)|distance.time graph/, (t, s) => {
    const dt = /distance.time/.test(s), x0 = 14, y0 = 80, gw = 72, gh = 56;
    k.graph(x0, y0, gw, gh, dt ? (x) => x * x * 0.9 + 0.05 * x : (x) => (x < 0.6 ? 0.25 + x * 1.1 : 0.91), ph(t, 0.3, 2.6), C.blue, 'time', dt ? 'distance' : 'velocity');
    if (!dt) {
      alpha(ph(t, 3, 3.8), () => { line(x0 + 0.1 * gw, y0 - 0.36 * gh, x0 + 0.5 * gw, y0 - 0.36 * gh, C.orange, 0.5, [1, 1]); line(x0 + 0.5 * gw, y0 - 0.36 * gh, x0 + 0.5 * gw, y0 - 0.8 * gh, C.orange, 0.5, [1, 1]); text('gradient = acceleration', x0 + 0.52 * gw, y0 - 0.58 * gh, C.orange, 3.4, 'left'); });
      alpha(ph(t, 4.6, 5.6) * 0.9, () => { path((g) => { g.moveTo(x0, y0); for (let i = 0; i <= 60; i++) { const x = i / 60; g.lineTo(x0 + x * gw, y0 - (x < 0.6 ? 0.25 + x * 1.1 : 0.91) * gh); } g.lineTo(x0 + gw, y0); g.closePath(); }, 'rgba(0,0,0,0)', 0.1); k.ctx.fillStyle = 'rgba(134,227,182,.18)'; k.ctx.fill(); text('area under the line = distance', x0 + gw * 0.5, y0 - 0.15 * gh, C.green, 3.4); });
    } else alpha(ph(t, 3, 4), () => text('steeper line = faster', x0 + gw * 0.5, y0 - 0.7 * gh, C.orange, 3.4));
  });

  def('freefall', /free fall|falls? freely|dropped from|in free fall|accelerat\w* (of free fall|due to gravity)|g = 9\.8|9\.8 m\/s|9\.81/, (t) => {
    const p = cyc(t, 3.2), tt = p * 1.4, y = 10 + 0.5 * 9.8 * tt * tt * 3.6;
    line(30, 8, 30, 90, C.faint, 0.4); for (let i = 0; i <= 6; i++) { const ti = i * 0.2, yy = 10 + 0.5 * 9.8 * ti * ti * 3.6; if (yy < 90 && ti <= tt) { circ(30, yy, 2.4, 'rgba(255,184,107,.22)'); text(ti.toFixed(1) + ' s', 26, yy, C.soft, 2.8, 'right'); } }
    if (y < 92) { circ(30, y, 3, C.orange); arrow(36, y, 36, y + 2 + 9.8 * tt * 1.2, C.green, 0.8, 2); text('v = ' + (9.8 * tt).toFixed(1) + ' m/s', 40, y + 2, C.green, 3.3, 'left'); }
    rect(56, 18, 40, 24, 'rgba(255,255,255,.04)', C.faint, 0.4, 2); text('every second', 76, 25, C.soft, 3.2); text('+9.8 m/s faster', 76, 33, C.ink, 4, 'center', 600);
    text('the gaps grow: it is speeding up', 76, 52, C.soft, 2.9);
  });

  def('stopping', /stopping distance|thinking distance|braking distance|thinking time|brakes? (are )?(applied|on)|icy|wet road/, (t) => {
    const y = 64, p = lin(t, 0.3, 6.4), think = 0.35, xs = 8, xT = 38, xB = 82;
    ground(y + 1);
    let x; if (p < think) x = lerp(xs, xT, p / think); else { const q = (p - think) / (1 - think); x = xT + (xB - xT) * (1 - (1 - q) * (1 - q)); }
    car(x, y, C.blue);
    alpha(t > 0.3 ? 1 : 0, () => { circ(92, y - 14, 4, C.red); text('!', 92, y - 14, '#000', 5, 'center', 700); });
    alpha(p > 0.02 ? 1 : 0, () => { rect(xs, 76, Math.min(x, xT) - xs, 5, 'rgba(255,211,107,.6)'); text('thinking', (xs + Math.min(x, xT)) / 2, 86, C.yellow, 3.2); });
    alpha(p > think ? 1 : 0, () => { rect(xT, 76, x - xT, 5, 'rgba(255,143,138,.6)'); text('braking', (xT + x) / 2, 86, C.red, 3.2); });
    alpha(ph(t, 6.6, 7.4), () => text('stopping distance = thinking + braking', 50, 20, C.ink, 3.8));
  });

  def('throwup', /thrown (straight )?up|projected upwards?|direction matters|taken as positive|(up|upwards) (is|as) positive|sign tells|negative (velocity|displacement|acceleration)/, (t) => {
    const p = cyc(t, 4), v0 = 2, tt = p * 4, h = v0 * tt - 0.5 * tt * tt, y = 82 - h * 34, v = v0 - tt;
    ground(86, 20, 80); circ(46, y, 3, C.orange);
    arrow(54, y, 54, y - v * 12, v >= 0 ? C.blue : C.red, 0.9, 2.2); text('v ' + (v >= 0 ? '+' : '−') + Math.abs(v * 5).toFixed(1) + ' m/s', 58, y - v * 6, v >= 0 ? C.blue : C.red, 3.3, 'left');
    arrow(36, y - 4, 36, y + 8, C.green, 0.8, 2); text('a = −9.8', 33, y + 4, C.green, 3, 'right');
    rect(70, 10, 26, 22, 'rgba(255,255,255,.04)', C.faint, 0.4, 2); arrow(76, 27, 76, 14, C.blue, 0.7, 1.8); text('+ up', 86, 16, C.blue, 3.2); arrow(76, 22, 76, 30, C.red, 0.7, 1.8); text('− down', 86, 26, C.red, 3.2);
  });

  def('car', /accelerat|speeds? up|slows? down|deceleration|initial velocity|final velocity|constant velocity|uniform/, (t) => {
    const p = cyc(t, 6), a = 1, tt = p * 6, x = 8 + Math.min(80, 0.5 * a * tt * tt * 4.4), v = a * tt;
    ground(62);
    for (let i = 0; i <= Math.floor(tt); i++) { const xi = 8 + Math.min(80, 0.5 * a * i * i * 4.4); circ(xi, 68, 1, C.yellow); text(i + ' s', xi, 73, C.soft, 2.6); }
    car(x, 61, C.blue);
    at(50, 28, 0, () => { arc(0, 0, 12, Math.PI, Math.PI * 2, C.soft, 0.6); const ang = Math.PI + cl(v / 6) * Math.PI; line(0, 0, Math.cos(ang) * 10, Math.sin(ang) * 10, C.orange, 0.8); circ(0, 0, 1.2, C.orange); text((v * 2).toFixed(0) + ' m/s', 0, 6, C.ink, 3.6, 'center', 600); });
    text('the dots, one each second, spread out: it is speeding up', 50, 86, C.soft, 3);
  }, true);

  /* ================= Newton's first and third laws, falling with drag (before the general force words) ================= */
  def('terminal', /terminal velocity|skydiver|parachut|drag equals (its|the) weight|drag (grows|increases) with speed|air resistance grows|raindrop/, (t) => {
    const p = cyc(t, 9), tt = p * 9, open = tt > 5.2, v = open ? 8 + 34 * Math.exp(-(tt - 5.2) * 1.6) : 42 * (1 - Math.exp(-tt * 0.7)), drag = open ? Math.min(1.6, (v / 8) * (v / 8) * 0.9) : (v / 42) * (v / 42);
    const x = 30, y = 40;
    if (open) { arc(x, y - 16, 12, Math.PI, 2 * Math.PI, C.orange, 1); line(x - 12, y - 16, x - 2, y - 3, C.soft, 0.3); line(x + 12, y - 16, x + 2, y - 3, C.soft, 0.3); }
    circ(x, y - 2, 2.2, C.ink); line(x, y, x, y + 8, C.ink, 0.8); line(x - 5, y + 2, x + 5, y + 2, C.ink, 0.7); line(x, y + 8, x - 3, y + 13, C.ink, 0.7); line(x, y + 8, x + 3, y + 13, C.ink, 0.7);
    arrow(x + 8, y + 4, x + 8, y + 22, C.green, 1, 2.4); text('weight', x + 10, y + 18, C.green, 3, 'left');
    arrow(x - 8, y + 4, x - 8, y + 4 - 18 * Math.min(1.2, drag), C.red, 1, 2.4); text('drag', x - 10, y - 6, C.red, 3, 'right');
    const gx = 56, gy = 70; k.graph(gx, gy, 38, 40, (q) => { const T = q * 9; return T > 5.2 ? (8 + 34 * Math.exp(-(T - 5.2) * 1.6)) / 46 : 42 * (1 - Math.exp(-T * 0.7)) / 46; }, p, C.blue, 'time', 'speed');
    text(open ? 'parachute open: more drag, a slower steady speed' : drag > 0.95 ? 'drag = weight: steady terminal velocity' : 'speeding up: drag grows', 50, 90, C.ink, 3.2);
  });

  def('inertia', /inertia|first law|keeps? (on )?(moving|going)|stays? at rest|remains? at rest|continues? (to move|at)|no resultant force|resultant force (on an object )?is zero|lurch/, (t) => {
    const p = cyc(t, 6), x = 6 + p * 90;
    rect(4, 60, 92, 6, 'rgba(160,200,255,.12)'); text('ice: almost no friction', 50, 72, C.soft, 3);
    for (let i = 0; i < 10; i++) { const xi = 6 + i * 9; if (xi < x) circ(xi, 56, 0.9, C.yellow); }
    circ(x, 55, 4, C.orange); arrow(x + 5, 55, x + 15, 55, C.blue, 0.8, 2);
    text('no resultant force: same speed, same direction', 50, 24, C.ink, 3.6);
    text('the dots are evenly spaced', 50, 31, C.soft, 3.2);
  });

  def('pairs', /third law|(force|forces) (come )?in pairs|equal and opposite|pushes? back|reaction force|newton.s third|act on different objects/, (t) => {
    const p = cyc(t, 5), push = p < 0.2, d = push ? 0 : (p - 0.2) * 40;
    ground(76);
    const fig = (x, col, dir) => { circ(x, 46, 3, col); line(x, 49, x, 63, col, 1); line(x, 63, x - 3, 75, col, 0.9); line(x, 63, x + 3, 75, col, 0.9); line(x, 53, x + dir * 6, 53, col, 0.9); };
    fig(44 - d, C.blue, 1); fig(56 + d, C.orange, -1);
    if (push || p < 0.3) { arrow(50, 40, 64, 40, C.orange, 1, 2.4); arrow(50, 40, 36, 40, C.blue, 1, 2.4); text('A pushes B', 62, 34, C.orange, 3); text('B pushes A', 38, 34, C.blue, 3); }
    text('the two forces are equal in size and opposite in direction', 50, 88, C.ink, 3.2); text('and act on different objects', 50, 94, C.soft, 3);
  });

  /* ================= mass, weight, density ================= */
  def('moon', /on the moon|moon.{0,40}(weigh|1\.6|less)|weigh(s)? less|same mass .{0,30}(moon|planet)/, (t) => {
    [[28, 'Earth', 9.8, C.blue], [72, 'Moon', 1.6, C.soft]].forEach(([x, n, g, col], j) => {
      const p = ph(t, 0.5 + j * 1.6, 1.8 + j * 1.6);
      text(n + ': g = ' + g + ' N/kg', x, 12, col, 3.6, 'center', 600);
      line(x, 20, x, 30, C.soft, 0.4); rect(x - 4, 30, 8, 18, '#0d0d0f', C.ink, 0.5, 1); const ext = 4 + 10 * p * g / 9.8; line(x, 34, x, 34 + ext, C.ink, 0.4); rect(x - 2.5, 34 + ext, 5, 1, C.orange);
      line(x, 48, x, 54, C.soft, 0.4); rect(x - 7, 54, 14, 12, C.metal, null, 0, 1); text('10 kg', x, 60, '#000', 3.2, 'center', 600);
      arrow(x, 67, x, 67 + 14 * p * g / 9.8, C.green, 0.9, 2.2);
      alpha(p, () => text('weight ' + (10 * g).toFixed(0) + ' N', x, 88, C.green, 3.6, 'center', 600));
    });
    alpha(ph(t, 4, 5), () => text('the mass does not change; the weight does', 50, 96, C.ink, 3.4));
  });

  def('weight', /\bweight\b|newtons? per kilogram|n\/kg|gravitational field strength|w ?= ?mg|pull of gravity/, (t) => {
    const p = ph(t, 0.4, 2), g = 9.8;
    line(40, 6, 40, 14, C.soft, 0.5); rect(34, 14, 12, 30, '#0d0d0f', C.ink, 0.6, 1.5); for (let i = 0; i <= 5; i++) { line(34, 17 + i * 5, 37, 17 + i * 5, C.soft, 0.3); text(String(i * 5), 32, 17 + i * 5, C.soft, 2.4, 'right'); }
    const ext = 1 + p * 19.6 / 25 * 25; line(40, 16, 40, 16 + ext * 0.98, C.ink, 0.4); rect(36, 16 + ext, 8, 1.2, C.orange);
    line(40, 44, 40, 50 + p * 2, C.soft, 0.4); rect(32, 50 + p * 2, 16, 13, C.metal, null, 0, 1.5); text('2 kg', 40, 56.5 + p * 2, '#000', 3.6, 'center', 600);
    arrow(40, 64 + p * 2, 40, 64 + p * 2 + 16 * p, C.green, 1, 2.6); alpha(p, () => text('weight', 44, 74, C.green, 3.4, 'left'));
    alpha(ph(t, 2.4, 3.4), () => { rect(54, 22, 42, 26, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('W = m × g', 75, 29, C.ink, 3.8, 'center', 600); text('= 2 kg × ' + g + ' N/kg', 75, 36, C.green, 3.4); text('= 19.6 N', 75, 43, C.green, 3.8, 'center', 600); });
  }, true);

  def('balance', /\bbalances?\b|beam balance|top.pan|kitchen scales|compares? (masses|weights)/, (t) => {
    const p = ph(t, 1.2, 2.6), tilt = lerp(0.22, 0, p) + 0.02 * Math.sin(t * 2.4) * (1 - p);
    poly([[46, 80], [54, 80], [50, 46]], 'rgba(255,255,255,.08)', C.ink, 0.5); ground(80, 30, 70);
    at(50, 46, tilt, () => { line(-34, 0, 34, 0, C.ink, 1); [[-30, 1], [30, -1]].forEach(([x]) => { line(x, 0, x - 6, 12, C.soft, 0.4); line(x, 0, x + 6, 12, C.soft, 0.4); line(x - 8, 12, x + 8, 12, C.ink, 0.8); });
      at(-30, 12, -tilt, () => { circ(0, -4, 4, C.purple); text('?', 0, -4, '#000', 3.6, 'center', 700); });
      at(30, 12, -tilt, () => { rect(-5, -5, 4, 5, C.metal); if (p > 0.05) rect(1, -4 * p, 3, 4 * p, C.metal); }); });
    alpha(ph(t, 2.8, 3.6), () => text('level: the two masses are equal', 50, 92, C.green, 3.6));
  });

  def('density', /density|densities|kg\/m³|g\/cm³|mass per unit volume|ρ ?= ?m ?\/ ?v/, (t) => {
    const cubes = [['cork', 0.24, C.wood], ['water', 1.0, C.blue], ['iron', 7.9, C.metal]];
    text('same volume, 10 cm³ each', 50, 10, C.soft, 3.4);
    cubes.forEach(([n, rho, col], i) => { const x = 20 + i * 30, p = ph(t, 0.4 + i * 0.7, 1.2 + i * 0.7);
      ground(72, x - 12, x + 12); const press = Math.min(10, rho * 1.3) * p;
      rect(x - 10, 72, 20, 3, 'rgba(255,255,255,.1)', C.soft, 0.4); rect(x - 7, 56 + press * 0.1, 14, 14, col, null, 0, 1); text(n, x, 63, '#000', 3.2, 'center', 600);
      alpha(p, () => { text((rho * 10).toFixed(rho < 1 ? 1 : 0) + ' g', x, 80, C.ink, 3.6, 'center', 600); text('ρ = ' + rho + ' g/cm³', x, 86, C.green, 3); });
    });
    alpha(ph(t, 3, 4), () => { rect(20, 24, 60, 14, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('density = mass ÷ volume', 50, 31, C.green, 4, 'center', 600); });
  });

  def('float', /floats?|floating|sinks?|layers?|upthrust|less dense than|denser than/, (t) => {
    rect(30, 14, 40, 74, k.C.glass, C.ink, 0.6, 1);
    rect(30.3, 66, 39.4, 21.7, 'rgba(255,184,107,.35)'); rect(30.3, 44, 39.4, 22, C.water); rect(30.3, 30, 39.4, 14, 'rgba(255,211,107,.25)');
    text('syrup', 74, 77, C.orange, 3, 'left'); text('water', 74, 55, C.blue, 3, 'left'); text('oil', 74, 37, C.yellow, 3, 'left');
    const drop = (y0, y1, a, b) => lerp(y0, y1, ph(t, a, b));
    circ(42, drop(6, 41, 0.3, 2.2), 2.6, C.wood); text('cork', 26, 41, C.wood, 2.8, 'right');
    rect(53, drop(4, 61, 0.8, 3.2), 6, 5, C.green); text('plastic', 26, 63, C.green, 2.8, 'right');
    circ(48, drop(6, 84, 1.4, 3.8), 2.4, C.metal); text('steel', 26, 84, C.metal, 2.8, 'right');
    alpha(ph(t, 4, 5), () => text('each sinks until it meets something denser', 50, 96, C.ink, 3.3));
  });

  /* ================= forces ================= */
  def('bow', /½ke|1\/2 ?ke|elastic (potential )?(energy|store)|stretched spring stores|catapult|bow/, (t) => {
    const p = cyc(t, 4), pull = p < 0.6 ? ph(p, 0, 0.6) : 1 - ph(p, 0.6, 0.66), x = 30 - pull * 16;
    arc(36, 50, 30, -1.1, 1.1, C.wood, 1.4); line(36 + Math.cos(-1.1) * 30, 50 + Math.sin(-1.1) * 30, x, 50, C.ink, 0.4); line(36 + Math.cos(1.1) * 30, 50 + Math.sin(1.1) * 30, x, 50, C.ink, 0.4);
    const ax = p < 0.6 ? x : x + (p - 0.6) * 260; arrow(ax - 2, 50, ax + 26, 50, C.soft, 0.6, 2);
    rect(76, 14, 8, 30, 'rgba(255,255,255,.05)', C.faint, 0.4); rect(76, 44 - 30 * pull * pull, 8, 30 * pull * pull, C.orange); text('elastic', 80, 50, C.orange, 3); text('store', 80, 54, C.orange, 3);
    text('E = ½ k e²', 50, 88, C.green, 4, 'center', 600);
  });

  def('spring', /springs?\b|hooke|\bextension\b(?! a level)|limit of proportionality|elastic limit|spring constant|stretch(es|ed|ing)? (a |the )?(spring|wire|rubber|band)/, (t) => {
    const n = Math.min(4, Math.floor(t / 1.6)), sp = 1 + n, top = 8, len = 18 + n * 7, x = 30;
    line(14, top, 46, top, C.soft, 1);
    path((g) => { g.moveTo(x, top); const coils = 12; for (let i = 0; i <= coils * 8; i++) { const f = i / (coils * 8); g.lineTo(x + Math.sin(f * coils * Math.PI * 2) * 4, top + 2 + f * len); } }, C.ink, 0.5);
    for (let i = 0; i < n; i++) rect(x - 5, top + 2 + len + i * 5, 10, 4.4, C.metal, null, 0, 0.8);
    text(n + ' N', x + 8, top + 4 + len + n * 2.5, C.green, 3.4, 'left');
    line(14, top, 14, top + 72, C.yellow, 0.5); for (let i = 0; i <= 12; i++) { line(14, top + 2 + i * 6, i % 2 ? 16 : 18, top + 2 + i * 6, C.yellow, 0.35); if (i % 2 === 0) text(String(i / 2), 11, top + 2 + i * 6, C.yellow, 2.6, 'right'); }
    line(12, top + 2 + len, x - 6, top + 2 + len, C.orange, 0.4, [1, 1]);
    // the graph: one point per mass, on a straight line
    const gx = 56, gy = 82; k.graph(gx, gy, 36, 46, (q) => q, 1, 'rgba(0,0,0,0)', 'extension', 'force');
    for (let i = 0; i <= n; i++) circ(gx + i * 8, gy - i * 10, 1.2, C.orange);
    if (n >= 2) line(gx, gy, gx + n * 8, gy - n * 10, C.blue, 0.5);
    alpha(n >= 3 ? 1 : 0, () => text('F = k x: double the force, double the stretch', 50, 94, C.ink, 3.2));
  });

  def('fma', /f ?= ?ma|force (equals|=) mass|mass times acceleration|one newton (gives|is)|twice the mass|double the (mass|force)|accelerat\w* is proportional|resultant force .{0,30}(mass|accelerat)/, (t) => {
    const p = cyc(t, 5), tt = p * 5;
    [[30, 1, '1 kg'], [70, 2, '2 kg']].forEach(([y, m, lbl], j) => { const x = 10 + Math.min(70, 0.5 * (2 / m) * tt * tt * 3.6);
      ground(y + 8); rect(x, y - 4 + (j ? -3 : 0), 12 + j * 4, 10 + (j ? 3 : 0), j ? C.metal : 'rgba(255,255,255,.14)', C.ink, 0.5, 1); text(lbl, x + 6 + j * 2, y + 1 - (j ? 1.5 : 0), j ? '#000' : C.ink, 3, 'center', 600);
      arrow(x - 10, y + 1, x - 0.5, y + 1, C.orange, 1, 2.2); text('2 N', x - 6, y - 4, C.orange, 3);
      text('a = ' + (2 / m) + ' m/s²', 96, y - 8, C.green, 3.4, 'right'); });
    text('same force, double the mass: half the acceleration', 50, 92, C.ink, 3.3);
  });

  def('resultant', /resultant force|net force|forces along the same line|add with signs|unbalanced|balanced forces|forces (are )?balanced|in opposite directions|(add|added) together|two forces/, (t) => {
    const p = ph(t, 2.6, 3.4), move = t > 3.4 ? Math.min(30, 0.5 * 1.5 * (t - 3.4) * (t - 3.4) * 3) : 0, x = 42 + move;
    ground(64);
    rect(x, 46, 16, 18, 'rgba(255,255,255,.08)', C.ink, 0.6, 1);
    arrow(x + 16, 55, x + 16 + 26 * ph(t, 0.3, 1), 55, C.blue, 1.1, 2.6); text('8 N', x + 30, 50, C.blue, 3.4);
    arrow(x, 55, x - 16 * ph(t, 1, 1.7), 55, C.orange, 1.1, 2.6); text('5 N', x - 10, 50, C.orange, 3.4);
    alpha(p, () => { arrow(40, 82, 40 + 10, 82, C.green, 1.2, 2.6); text('resultant: 8 − 5 = 3 N to the right', 52, 82, C.green, 3.5, 'left'); });
    alpha(ph(t, 3.6, 4.2), () => text('a resultant force makes it accelerate', 50, 92, C.soft, 3.2));
  });

  def('friction', /friction|drag|air resistance|streamlin|rough surface|surfaces rub/, (t) => {
    const p = cyc(t, 5), tt = p * 5, v0 = 14, a = 3, x = 10 + Math.min(v0 * v0 / (2 * a), v0 * tt - 0.5 * a * tt * tt) * 1.6, v = Math.max(0, v0 - a * tt);
    rect(4, 64, 92, 4, 'rgba(200,149,90,.25)'); for (let i = 6; i < 96; i += 3) line(i, 64, i + 1.2, 62.8, C.wood, 0.3);
    rect(x, 48, 16, 16, 'rgba(255,255,255,.08)', C.ink, 0.6, 1);
    if (v > 0) { arrow(x + 16, 56, x + 16 + v * 1.2, 56, C.blue, 0.9, 2.2); text('motion', x + 18 + v * 0.6, 51, C.blue, 3, 'center'); arrow(x, 62, x - 12, 62, C.red, 1, 2.4); text('friction', x - 6, 70, C.red, 3.2); }
    alpha(v > 0 ? 0.6 : 0, () => { for (let i = 0; i < 3; i++) circ(x + 3 + i * 5, 64, 1.4 + Math.sin(t * 9 + i) * 0.4, 'rgba(255,143,138,.35)'); });
    text('friction acts against the motion and slows it', 50, 88, C.ink, 3.4);
    text('kinetic energy → heat', 50, 94, C.soft, 3);
  });

  def('circular', /circular motion|centripetal|in a circle|around a circle|towards the centre|round a bend|moving in circles/, (t) => {
    const cx = 44, cy = 50, r = 28, w = 1.4, cut = cyc(t, 9) > 0.62, tc = (cyc(t, 9) - 0.62) * 9, a0 = 0.62 * 9 * w, a = cut ? a0 : t % 9 * w;
    circ(cx, cy, r, null, C.faint, 0.4); circ(cx, cy, 1.4, C.ink);
    const bx = cx + Math.cos(a) * r, by = cy + Math.sin(a) * r;
    if (!cut) { line(cx, cy, bx, by, C.soft, 0.4); circ(bx, by, 3, C.orange); arrow(bx, by, bx - Math.sin(a) * 16, by + Math.cos(a) * 16, C.blue, 0.9, 2.2); arrow(bx, by, bx + (cx - bx) * 0.45, by + (cy - by) * 0.45, C.green, 0.9, 2.2);
      text('velocity: along the edge', 72, 12, C.blue, 3.2); text('force: towards the centre', 72, 18, C.green, 3.2); }
    else { const vx = -Math.sin(a0), vy = Math.cos(a0), d = tc * 22; circ(cx + Math.cos(a0) * r + vx * d, cy + Math.sin(a0) * r + vy * d, 3, C.orange); line(cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, cx + Math.cos(a0) * r + vx * d, cy + Math.sin(a0) * r + vy * d, C.orange, 0.3, [1, 1]); text('string cut: it flies off in a straight line', 50, 92, C.ink, 3.4); }
  });

  /* ================= moments ================= */
  def('topple', /topple|tip(s|ping)? over|stab(le|ility)|wide base|low centre|centre of (gravity|mass)|plumb.?line/, (t) => {
    const p = cyc(t, 7), pv = [62, 78];
    const tilt = p < 0.45 ? 0.32 * Math.sin(Math.PI * lin(p, 0.05, 0.4)) : p < 0.5 ? 0 : p < 0.75 ? ph(p, 0.5, 0.75) * 0.62 : 0.62 + ph(p, 0.75, 0.84) * (Math.PI / 2 - 0.62);
    ground(78);
    at(pv[0], pv[1], tilt, () => { rect(-24, -40, 24, 40, 'rgba(127,180,255,.18)', C.blue, 0.6, 1); circ(-12, -20, 1.6, C.red); });
    const cg = [pv[0] - 12 * Math.cos(tilt) + 20 * Math.sin(tilt), pv[1] - 12 * Math.sin(tilt) - 20 * Math.cos(tilt)];
    line(cg[0], cg[1], cg[0], 78, C.red, 0.5, [1, 1]); arrow(cg[0], cg[1], cg[0], cg[1] + 10, C.red, 0.8, 2);
    const over = cg[0] > pv[0];
    text(over ? 'the weight acts outside the base: it topples' : 'the weight acts inside the base: it settles back', 50, 92, over ? C.red : C.green, 3.3);
  });

  def('spanner', /spanner|wrench|door handle|opening a door|hinge|turning effect|perpendicular distance/, (t) => {
    const p = cyc(t, 6), far = p < 0.5, ang = (far ? ph(p, 0.05, 0.4) * 0.9 : ph(p, 0.55, 0.9) * 0.3) - 0.2;
    poly([[20, 46], [24, 40], [32, 40], [36, 46], [32, 52], [24, 52]], 'rgba(255,255,255,.1)', C.ink, 0.6); circ(28, 46, 2.4, '#000', C.soft, 0.4);
    at(28, 46, ang, () => { rect(4, -3, 58, 6, C.metal, null, 0, 2); const fx = far ? 58 : 26; arrow(fx, -22, fx, -4, C.orange, 1.2, 2.6); line(0, 9, fx, 9, C.green, 0.4); line(fx, 7, fx, 11, C.green, 0.4); text('d', fx / 2, 13, C.green, 3.4); });
    text('moment = force × perpendicular distance', 50, 84, C.ink, 3.6);
    text(far ? 'push far from the nut: a big turning effect' : 'push close to the nut: a small one', 50, 91, far ? C.green : C.soft, 3.3);
  });

  def('seesaw', /moments?\b|pivot|principle of moments|clockwise|anticlockwise|see.?saw|fulcrum|lever/, (t) => {
    const p = ph(t, 2.2, 3.4), tilt = lerp(-0.25, 0, p) + 0.03 * Math.sin(t * 3) * (1 - p);
    poly([[45, 78], [55, 78], [50, 62]], 'rgba(255,255,255,.08)', C.ink, 0.5); ground(78, 20, 80);
    at(50, 62, tilt, () => { rect(-42, -2, 84, 3, C.wood, null, 0, 1);
      rect(-34, -11, 8, 9, C.blue, null, 0, 1); text('4 N', -30, -6.5, '#000', 3, 'center', 600); line(0, 6, -30, 6, C.blue, 0.4); text('3 m', -15, 9.5, C.blue, 3);
      if (t > 1.2) { rect(16, -13, 8, 11, C.orange, null, 0, 1); text('6 N', 20, -7.5, '#000', 3, 'center', 600); line(0, 6, 20, 6, C.orange, 0.4); text('2 m', 10, 9.5, C.orange, 3); } });
    alpha(ph(t, 3.6, 4.6), () => { rect(14, 10, 72, 22, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('anticlockwise: 4 N × 3 m = 12 N m', 50, 17, C.blue, 3.4); text('clockwise: 6 N × 2 m = 12 N m', 50, 25, C.orange, 3.4); });
    alpha(ph(t, 4.8, 5.6), () => text('equal moments: it balances', 50, 92, C.green, 3.6));
  });

  /* ================= momentum ================= */
  def('crumple', /impulse|crumple|airbags?|seat ?belts?|helmets?|cushion|longer (stopping )?time|stretching out the time|time of (the )?impact/, (t) => {
    const p = cyc(t, 6), hit = 0.3, crush = cl((p - hit) / 0.25), x = p < hit ? lerp(6, 62, p / hit) : 62 + crush * 8;
    rect(84, 30, 8, 40, 'rgba(255,255,255,.12)', C.ink, 0.5); ground(70, 4, 96);
    at(x, 70, 0, () => { const sq = crush * 6; rect(-12, -9, 22 - sq, 7, C.blue, null, 0, 1.5); for (let i = 0; i < 4 && crush > 0; i++) line(10 - sq + i * 1.4 - 6, -9, 10 - sq + i * 1.4 - 4.6, -2, '#0b2040', 0.4); poly([[-7, -9], [-4, -13], [3 - sq * 0.4, -13], [6 - sq, -9]], C.blue); circ(-7, -1, 2, '#111', C.ink, 0.4); circ(4 - sq * 0.5, -1, 2, '#111', C.ink, 0.4); });
    text('crumple zone squashes slowly', 50, 80, C.blue, 3.2);
    const gx = 12, gy = 26, gw = 70; k.graph(gx, gy, gw, 18, (q) => (q > 0.3 && q < 0.36 ? 1 : 0), 1, 'rgba(255,143,138,.45)', 'time', 'force');
    k.graph(gx, gy, gw, 18, (q) => (q > 0.3 && q < 0.6 ? 0.25 : 0), cl(p / 0.65), C.green);
    text('same change of momentum: longer time, smaller force', 50, 92, C.green, 3.2);
  });

  def('collide', /conservation of momentum|momentum (before|after|is conserved)|collisions?|collide|trolleys?|stick together|recoil|explosion|p ?= ?mv/, (t) => {
    const p = cyc(t, 7), tt = p * 7, hitT = 2.2, y = 56;
    ground(66);
    const xa = tt < hitT ? 8 + tt * 14 : 8 + hitT * 14 + (tt - hitT) * 9.3, xb = tt < hitT ? 8 + hitT * 14 + 16 : xa + 16;
    rect(xa, y - 10, 16, 10, C.blue, null, 0, 1); text('2 kg', xa + 8, y - 5, '#000', 3, 'center', 600); circ(xa + 4, y + 1.5, 1.6, '#111', C.ink, 0.4); circ(xa + 12, y + 1.5, 1.6, '#111', C.ink, 0.4);
    rect(xb, y - 10, 12, 10, C.orange, null, 0, 1); text('1 kg', xb + 6, y - 5, '#000', 3, 'center', 600); circ(xb + 3, y + 1.5, 1.6, '#111', C.ink, 0.4); circ(xb + 9, y + 1.5, 1.6, '#111', C.ink, 0.4);
    if (tt < hitT) { arrow(xa + 2, y - 16, xa + 14, y - 16, C.blue, 0.8, 2); text('3 m/s', xa + 8, y - 20, C.blue, 3); text('momentum before: 2 × 3 = 6 kg m/s', 50, 84, C.ink, 3.6); }
    else { arrow(xa + 6, y - 16, xa + 22, y - 16, C.green, 0.8, 2); text('2 m/s together', xa + 14, y - 20, C.green, 3); text('momentum after: 3 × 2 = 6 kg m/s', 50, 84, C.green, 3.6); }
    text('total momentum is the same before and after', 50, 92, C.soft, 3.1);
  });


  /* ================= energy ================= */
  def('lift', /through a height|mgh|height h|lift(s|ing|ed)? .{0,40}(onto|through|shelf|height|\d+(\.\d+)? ?m(etres)?\b)|raise(d|s)? .{0,30}(through|height|onto)/, (t) => {
    const p = cyc(t, 6), h = ph(p, 0.1, 0.6), y = 78 - h * 46;
    line(30, 8, 30, 20, C.soft, 1); line(18, 8, 70, 8, C.soft, 1.2); line(56, 8, 56, y - 10, C.ink, 0.4);
    rect(48, y - 10, 16, 10, C.metal, null, 0, 1); text('5 kg', 56, y - 5, '#000', 3, 'center', 600); ground(78, 30, 80);
    arrow(42, 78, 42, y, C.green, 0.5, 1.8); text('h = ' + (h * 4).toFixed(1) + ' m', 40, (78 + y) / 2, C.green, 3, 'right');
    rect(78, 24, 10, 50, 'rgba(255,255,255,.05)', C.faint, 0.4); rect(78, 74 - 50 * h, 10, 50 * h, C.blue); text('GPE', 83, 79, C.blue, 3);
    text('work done = mgh = 5 × 9.8 × ' + (h * 4).toFixed(1) + ' = ' + (5 * 9.8 * h * 4).toFixed(0) + ' J', 50, 92, C.ink, 3.3);
  });

  def('work', /work done|does work|work (is|equals)|one joule|force times (the )?distance|force × distance|w ?= ?fd|w ?= ?fs|moves? its point of application/, (t) => {
    const p = cyc(t, 6), d = ph(p, 0.1, 0.7) * 3, x = 14 + d * 18;
    ground(66); rect(x, 50, 14, 16, 'rgba(255,255,255,.08)', C.ink, 0.6, 1);
    arrow(x - 12, 58, x - 0.5, 58, C.orange, 1.2, 2.6); text('10 N', x - 7, 53, C.orange, 3.2);
    line(14, 74, x, 74, C.green, 0.5); line(14, 72, 14, 76, C.green, 0.5); line(x, 72, x, 76, C.green, 0.5); text(d.toFixed(1) + ' m', (14 + x) / 2, 79, C.green, 3.2);
    rect(20, 12, 60, 18, 'rgba(255,255,255,.04)', C.faint, 0.4, 2); text('work done = force × distance', 50, 18, C.soft, 3.2); text('10 N × ' + d.toFixed(1) + ' m = ' + (10 * d).toFixed(0) + ' J', 50, 25, C.ink, 4, 'center', 600);
  });

  def('sankey', /sankey|efficien(t|cy)|wasted|useful (energy|output|work)|energy (is )?wasted/, (t) => {
    const p = ph(t, 0.4, 2.4), g = k.ctx;
    circ(12, 46, 6, 'rgba(255,211,107,.25)', C.yellow, 0.6); text('100 J', 12, 34, C.ink, 3.4, 'center', 600); text('in', 12, 58, C.soft, 3);
    rect(20, 30, 32 * Math.min(1, p / 0.6), 32, 'rgba(255,211,107,.35)');
    if (p > 0.6) { const q = (p - 0.6) / 0.4;
      rect(52, 30, 36 * q, 6.4, 'rgba(134,227,182,.7)'); text('useful: 20 J of light', 66, 25, C.green, 3.2);
      g.beginPath(); g.moveTo(52, 36.4); g.quadraticCurveTo(78, 36.4, 78, 62); g.lineTo(78, 62 + 18 * q); g.lineTo(52.4, 62 + 18 * q); g.lineTo(52.4, 62); g.closePath(); g.fillStyle = 'rgba(255,143,138,.55)'; g.fill();
      text('wasted: 80 J of heat', 66, 86, C.red, 3.2); }
    alpha(ph(t, 2.8, 3.6), () => { rect(16, 4, 68, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('efficiency = 20 J ÷ 100 J = 20%', 50, 9.5, C.green, 3.7, 'center', 600); });
  });

  def('power', /\bpower\b.{0,40}\b(work|lift|motor|engine|climb|stairs|crane|machine)|(work|lift|motor|engine|climb|stairs|crane|machine)\w*\b.{0,40}\bpower\b|rate of (transferring|doing) (energy|work)|j\/s|p ?= ?(e|w) ?\/ ?t|work done per second|energy transferred per second/, (t) => {
    const p = cyc(t, 6);
    [[26, 1, 'A: 4 s'], [70, 2, 'B: 2 s']].forEach(([x, sp, lbl]) => { const h = ph(p * sp, 0.05, 0.75), y = 78 - h * 44;
      line(x - 12, 10, x + 12, 10, C.soft, 1); line(x, 10, x, y - 9, C.ink, 0.4); rect(x - 7, y - 9, 14, 9, C.metal, null, 0, 1); ground(78, x - 14, x + 14);
      text(lbl, x, 86, C.ink, 3.4, 'center', 600); text(sp === 1 ? '400 J ÷ 4 s = 100 W' : '400 J ÷ 2 s = 200 W', x, 92, sp === 1 ? C.soft : C.green, 3); });
    text('same work, half the time: double the power', 50, 4, C.ink, 3.3);
  });

  def('stores', /energy stores?|stores? of energy|chemical (store|energy)|thermal store|transferr?ed between|moves between stores|energy (is )?transferred/, (t) => {
    const p = cyc(t, 8), a = ph(p, 0.1, 0.5), b = ph(p, 0.5, 0.85);
    const bars = [['chemical', 100 - 100 * a, C.purple], ['kinetic', 100 * a * (1 - b), C.blue], ['thermal', 100 * a * b, C.red]];
    bars.forEach(([n, v, col], i) => { const x = 18 + i * 26; rect(x, 20, 16, 54, 'rgba(255,255,255,.04)', C.faint, 0.4, 1); rect(x, 74 - 54 * v / 100, 16, 54 * v / 100, col, null, 0, 1); text(n, x + 8, 80, col, 3.2); text(Math.round(v) + ' J', x + 8, 86, C.ink, 3.2); });
    if (a > 0 && a < 1) arrow(36, 40, 42, 40, C.soft, 0.6, 1.8); if (b > 0 && b < 1) arrow(62, 40, 68, 40, C.soft, 0.6, 1.8);
    text('total: always 100 J', 50, 12, C.green, 3.6, 'center', 600);
  });

  def('ramp', /gravitational potential|kinetic energy|½ ?mv|1\/2 ?mv|potential energy (lost|gained|is converted)|conservation of energy|energy is conserved|roller|half.pipe|ramp|pendulum swings?/, (t) => {
    const a = Math.cos(t * 1.4) * 0.95;
    path((g) => { for (let i = 0; i <= 60; i++) { const q = -1 + i / 30, px = 50 + q * 36, py = 72 - (q * q) * 50; i ? g.lineTo(px, py) : g.moveTo(px, py); } }, C.soft, 0.8);
    const q = a, px = 50 + q * 36, py = 72 - q * q * 50; circ(px, py - 3, 3, C.orange);
    const gpe = q * q, ke = 1 - q * q;
    [[78, gpe, 'GPE', C.blue], [88, ke, 'KE', C.green]].forEach(([bx, v, n, col]) => { rect(bx, 20, 7, 50, 'rgba(255,255,255,.04)', C.faint, 0.4); rect(bx, 70 - 50 * v, 7, 50 * v, col); text(n, bx + 3.5, 75, col, 3); });
    text('GPE + KE stays the same', 50, 88, C.ink, 3.5); text('mgh = ½ m v²', 50, 94, C.green, 3.4);
  });

  /* ================= energy resources ================= */
  def('wind', /wind (turbine|farm|power|energy)|moving air|turbine blades/, (t) => {
    line(50, 40, 46, 90, C.ink, 1.2); line(50, 40, 54, 90, C.ink, 1.2); circ(50, 40, 2.4, C.ink);
    for (let i = 0; i < 3; i++) { const a = t * 2.2 + i * 2.094; at(50, 40, a, () => poly([[0, -1.5], [30, -0.4], [30, 0.6], [0, 1.5]], C.ink)); }
    const R = k.seeded(3); for (let i = 0; i < 8; i++) { const y = 14 + R() * 50, x = ((t * 26 + R() * 100) % 110) - 10; line(x, y, x + 8, y, 'rgba(127,180,255,.5)', 0.5); }
    text('moving air → kinetic store of the blades → generator → electricity', 50, 96, C.soft, 2.8);
  });

  def('hydro', /hydro.?electric|dams?\b|tidal|falling water|reservoir|wave (power|machines|energy)/, (t) => {
    poly([[10, 20], [44, 20], [44, 80], [10, 80]], C.water); poly([[44, 14], [56, 14], [62, 84], [44, 84]], 'rgba(255,255,255,.12)', C.ink, 0.5); ground(84, 4, 96);
    rect(62, 70, 34, 14, 'rgba(90,160,255,.2)');
    for (let i = 0; i < 6; i++) { const q = cyc(t + i * 0.25, 1.5); circ(46 + q * 14, 50 + q * 26, 1, C.blue); }
    at(60, 74, t * 4, () => { for (let i = 0; i < 6; i++) line(0, 0, Math.cos(i) * 4.4, Math.sin(i) * 4.4, C.ink, 0.6); }); circ(60, 74, 5, null, C.ink, 0.5);
    text('GPE of the water → kinetic → turbine → generator', 50, 8, C.soft, 3); text('high water', 27, 16, C.blue, 3);
  });

  def('solar', /solar (cells?|panels?|power|energy|heating)|photovoltaic|sunlight (falls|hits|is)/, (t) => {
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

  def('sunsource', /from the sun|the sun.s energy|originally from|where the energy (really )?comes/, (t) => {
    circ(50, 16, 9, 'rgba(255,211,107,.85)');
    [['plants → coal, oil, gas', 14, 70], ['wind', 38, 76], ['rain → dams', 62, 76], ['solar cells', 86, 70]].forEach(([n, x, y], i) => { const q = ph(t, 0.4 + i * 0.5, 1.2 + i * 0.5); arrow(50, 26, lerp(50, x, q), lerp(26, y - 8, q), C.yellow, 0.6, 2); alpha(q, () => text(n, x, y, C.ink, 3.1)); });
    alpha(ph(t, 3, 4), () => text('not from the Sun: nuclear, geothermal, tides', 50, 92, C.soft, 3));
  });

  def('compare', /renewable|non.renewable|run out|reliab(le|ility)|carbon dioxide|greenhouse gas|climate|pollut/, (t) => {
    text('non-renewable', 28, 14, C.red, 3.8, 'center', 600); text('renewable', 72, 14, C.green, 3.8, 'center', 600);
    const left = 1 - ph(t, 0.5, 5) * 0.8;
    rect(14, 74 - 40 * left, 28, 40 * left, '#3a3a3d', C.soft, 0.4, 1); text('coal left', 28, 80, C.soft, 3);
    for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.5, 2); circ(24 + i * 3, 30 - q * 12, 2 + q * 2, `rgba(160,160,170,${0.5 * (1 - q)})`); } text('CO₂', 36, 22, C.soft, 3);
    circ(72, 34, 6, 'rgba(255,211,107,.85)'); line(72, 46, 72, 74, C.ink, 0.6); for (let i = 0; i < 3; i++) at(72, 46, t * 2 + i * 2.09, () => poly([[0, -0.8], [12, -0.3], [12, 0.3], [0, 0.8]], C.ink));
    text('never runs out', 72, 80, C.green, 3); text('but not always there (no wind, night)', 72, 86, C.soft, 2.7);
    text('runs out, and adds CO₂', 28, 86, C.red, 2.8);
  });

  /* ================= pressure ================= */
  def('hydraulic', /hydraulic|brake fluid|car jack|liquids? (are |is )?(almost )?incompressible|pressure is transmitted|transmits? pressure/, (t) => {
    const p = cyc(t, 5), d = ph(p, 0.1, 0.6);
    rect(12, 40 + d * 20, 10, 40 - d * 20, C.water); rect(52, 40 - d * 2, 36, 40 + d * 2, C.water); rect(12, 80, 76, 8, C.water);
    line(12, 30, 12, 88, C.ink, 0.6); line(22, 30, 22, 80, C.ink, 0.6); line(52, 30, 52, 80, C.ink, 0.6); line(88, 30, 88, 88, C.ink, 0.6); line(12, 88, 88, 88, C.ink, 0.6); line(22, 80, 52, 80, C.ink, 0.6);
    rect(12, 37 + d * 20, 10, 3, C.metal); rect(52, 37 - d * 2, 36, 3, C.metal);
    arrow(17, 20 + d * 20, 17, 36 + d * 20, C.orange, 1, 2.2); text('10 N', 17, 16 + d * 20, C.orange, 3.2);
    car(70, 37 - d * 2, C.blue, 1); arrow(80, 30 - d * 2, 80, 18 - d * 2, C.green, 1, 2.2); text('100 N up', 82, 16 - d * 2, C.green, 3, 'left');
    text('the same pressure everywhere: 10× the area, 10× the force', 50, 96, C.ink, 3.1);
  });

  def('depth', /pressure (in|of) (a )?liquids?|deeper|depth|ρ ?g ?h|ρgδh|δp ?= ?ρ|holes in (the side|a can)|dam (is|walls?) (thicker|wider)|\bdivers?\b|submarines?/, (t) => {
    rect(20, 10, 34, 80, k.C.glass, C.ink, 0.6, 1); rect(20.3, 16, 33.4, 73.7, C.water);
    [[30, 0.35], [52, 0.6], [74, 0.85]].forEach(([y, dep], i) => { const L = 10 + dep * 34, q = ph(t, 0.4 + i * 0.3, 1.4 + i * 0.3);
      path((g) => { g.moveTo(54, y); g.quadraticCurveTo(54 + L * 0.6 * q, y, 54 + L * q, y + L * 0.7 * q); }, C.blue, 1 + dep);
      text('h = ' + (dep * 4).toFixed(1) + ' m', 16, y, C.soft, 2.8, 'right'); });
    text('deeper → bigger pressure → the jet goes further', 50, 96, C.ink, 3.2);
    alpha(ph(t, 2.4, 3.2), () => text('p = ρ g h', 76, 16, C.green, 4.4, 'center', 600));
  });

  def('atmos', /atmospheric pressure|air pressure|barometer|weight of the air|101 ?kpa|10⁵ ?pa|crush(es|ed)? (the )?can|altitude/, (t) => {
    const p = ph(cyc(t, 6), 0.2, 0.7);
    at(50, 56, 0, () => { const sq = p * 0.4; rect(-12 * (1 - sq * 0.3), -24 * (1 - sq * 0.1), 24 * (1 - sq * 0.3), 48 * (1 - sq * 0.1), 'rgba(185,194,207,.35)', C.metal, 0.8, 2); });
    for (let i = 0; i < 8; i++) { const a = i * 0.785, r = 32 - p * 4; arrow(50 + Math.cos(a) * r, 56 + Math.sin(a) * r * 1.1, 50 + Math.cos(a) * (r - 8), 56 + Math.sin(a) * (r - 8) * 1.1, C.blue, 0.8, 2); }
    text(p < 0.5 ? 'air inside and outside: pressures balance' : 'air pumped out: the air outside crushes the can', 50, 94, C.ink, 3.2);
    text('the atmosphere presses on everything: about 100 000 Pa', 50, 8, C.soft, 3);
  });

  def('pin', /drawing pins?|pressure on (a )?solids?|snowshoes?|high heels?|sharp knife|small area|large area|force per (unit )?area|p ?= ?f ?\/ ?a|pascals?\b/, (t) => {
    const p = cyc(t, 8), first = p < 0.5, s = ph(first ? p : p - 0.5, 0.05, 0.35);
    rect(6, 70, 88, 20, 'rgba(255,211,107,.12)'); for (let i = 0; i < 40; i++) circ(8 + (i * 13) % 86, 74 + (i * 7) % 14, 0.4, 'rgba(255,211,107,.4)');
    if (first) { rect(38, 30 + s * 4, 24, 40, C.metal, null, 0, 1); text('small area', 50, 24, C.ink, 3.4); text('sinks in: big pressure', 50, 96, C.red, 3.4); }
    else { rect(22, 54 + s * 1, 56, 16, C.metal, null, 0, 1); text('large area', 50, 48, C.ink, 3.4); text('same weight, spread out: small pressure', 50, 96, C.green, 3.4); }
    text('pressure = force ÷ area', 50, 10, C.green, 4, 'center', 600);
  });

  /* ================= particles ================= */
  def('brownian', /brownian|smoke (particles|cell)|pollen|jiggl|jitter|zig.?zag|random (motion|path)/, (t) => {
    circ(50, 50, 40, 'rgba(255,255,255,.03)', C.soft, 0.5); text('microscope view', 50, 6, C.soft, 3);
    const R = k.seeded(9); k.ctx.save(); k.ctx.beginPath(); k.ctx.arc(50, 50, 40, 0, 6.3); k.ctx.clip();
    for (let i = 0; i < 70; i++) { const x0 = R() * 100, y0 = R() * 100, vx = (R() - 0.5) * 60, vy = (R() - 0.5) * 60; circ(k.bounce(x0 + vx * t, 10, 90), k.bounce(y0 + vy * t, 10, 90), 0.7, 'rgba(127,180,255,.55)'); }
    let x = 50, y = 50; const W = k.seeded(4); const steps = Math.floor(t * 6); const pts = [[x, y]];
    for (let i = 0; i < steps; i++) { x = cl(x + (W() - 0.5) * 7, 20, 80); y = cl(y + (W() - 0.5) * 7, 20, 80); pts.push([x, y]); }
    poly(pts.slice(-40), null, 'rgba(255,211,107,.45)', 0.4, true); circ(x, y, 3, C.yellow);
    k.ctx.restore();
    text('a smoke speck is knocked about by air molecules too small to see', 50, 96, C.ink, 2.9);
  });

  def('abszero', /absolute zero|kelvin|−273|-273|0 k\b|temperature in k|add 273/, (t) => {
    const T = 1 - ph(cyc(t, 8), 0.1, 0.8);
    rect(20, 10, 8, 70, 'rgba(255,255,255,.04)', C.ink, 0.5, 4); circ(24, 84, 6, C.red); rect(21.5, 80 - 66 * T, 5, 66 * T + 2, C.red);
    [[0, '−273 °C', '0 K'], [0.73, '0 °C', '273 K'], [1, '100 °C', '373 K']].forEach(([f, c, kk]) => { const y = 80 - 66 * f; line(28, y, 32, y, C.soft, 0.4); text(c, 34, y, C.soft, 2.8, 'left'); text(kk, 18, y, C.green, 2.8, 'right'); });
    rect(52, 26, 40, 40, 'rgba(255,255,255,.03)', C.faint, 0.4, 2);
    for (let i = 0; i < 14; i++) { const gx = 58 + (i % 4) * 9, gy = 32 + Math.floor(i / 4) * 9, j = 3 * T; circ(gx + Math.sin(t * 13 + i) * j, gy + Math.cos(t * 11 + i * 2) * j, 2, C.orange); }
    text(T < 0.05 ? 'absolute zero: the particles have the least energy possible' : 'colder: the particles move less', 50, 94, C.ink, 3.1);
  });

  def('boyle', /boyle|\bpv\b|p ?× ?v|pv ?= ?constant|syringe|compress(ed|ing)? (a |the )?gas|squash(ed)? (the )?gas|volume (is )?halved|halve the volume/, (t) => {
    const p = cyc(t, 7), sq = ph(p, 0.15, 0.55) * (1 - ph(p, 0.8, 0.95)), L = 60 - 30 * sq, x0 = 12;
    rect(x0, 36, 66, 26, 'rgba(255,255,255,.03)', C.ink, 0.6, 1); rect(x0 + L, 37, 3, 24, C.metal); line(x0 + L + 3, 49, x0 + L + 20, 49, C.metal, 1.6);
    const R = k.seeded(7); for (let i = 0; i < 24; i++) { const sx = R() * 300, sy = R() * 300, vx = (R() - 0.5) * 70, vy = (R() - 0.5) * 70; circ(k.bounce(sx + vx * t, x0 + 1.5, x0 + L - 1.5), k.bounce(sy + vy * t, 38, 60), 1.1, C.blue); }
    at(36, 20, 0, () => { circ(0, 0, 9, '#0d0d0f', C.ink, 0.5); const pr = 1 / (L / 60); const ang = Math.PI * 0.8 + (pr - 1) * Math.PI * 0.6; line(0, 0, Math.cos(ang) * 7, Math.sin(ang) * 7, C.orange, 0.7); text(pr.toFixed(1) + ' × p', 14, 0, C.orange, 3.4, 'left'); });
    text('half the volume: twice the hits on the walls, twice the pressure', 50, 76, C.ink, 3); text('p × V stays the same', 50, 84, C.green, 3.6, 'center', 600);
  });

  def('gaspress', /gas pressure|hit(s|ting)? the walls|collisions? with the walls|(molecules|particles) (collide|hit|bounce)|pressure of a gas|walls of the container/, (t) => {
    rect(20, 18, 60, 60, 'rgba(255,255,255,.03)', C.ink, 0.8, 1);
    const R = k.seeded(11); for (let i = 0; i < 20; i++) { const sx = R() * 300, sy = R() * 300, vx = (R() - 0.5) * 60, vy = (R() - 0.5) * 60, x = k.bounce(sx + vx * t, 22, 78), y = k.bounce(sy + vy * t, 20, 76);
      circ(x, y, 1.4, C.blue); if (x < 23.5 || x > 76.5 || y < 21.5 || y > 74.5) circ(x < 23.5 ? 20 : x > 76.5 ? 80 : x, y < 21.5 ? 18 : y > 74.5 ? 78 : y, 2.6, 'rgba(255,211,107,.6)'); }
    text('each hit pushes on the wall', 50, 88, C.yellow, 3.3); text('many hits each second = pressure', 50, 94, C.ink, 3.3);
  });

  def('states', /\bsolids?\b|\bliquids?\b|\bgas(es)?\b|particles|molecules|melt(s|ing)?|evaporat|condens|freez(e|es|ing)|boil(s|ing)?/, (t) => {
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
  def('bimetal', /bimetal|thermostat|strip bends|fire alarm/, (t) => {
    const p = 0.5 - 0.5 * Math.cos(t * 1.2), bend = p * 0.9;
    const strip = (off, col) => path((g) => { for (let i = 0; i <= 40; i++) { const f = i / 40; let x, y; if (bend < 0.01) { x = 20 + 50 * f; y = 50 + off; } else { const R0 = 50 / bend, R = R0 - off, a = f * bend; x = 20 + R * Math.sin(a); y = 50 + R0 - R * Math.cos(a); } i ? g.lineTo(x, y) : g.moveTo(x, y); } }, col, 2.6);
    strip(0, C.orange); strip(2.6, C.metal);
    rect(12, 44, 8, 14, '#333', C.soft, 0.4); for (let i = 0; i < 3; i++) poly([[30 + i * 12, 78], [33 + i * 12, 68 - p * 6], [36 + i * 12, 78]], `rgba(255,143,138,${0.3 + 0.5 * p})`);
    text('brass (top) expands more than steel: the strip bends', 50, 92, C.ink, 3.1);
  });

  def('rail', /railway|rails?\b|bridges?\b|expansion (gaps?|joints?)|gaps? (are )?left|power lines? sag|concrete slabs/, (t) => {
    const p = 0.5 - 0.5 * Math.cos(t * 0.9), gap = 6 - p * 5;
    circ(84, 14, 6, `rgba(255,211,107,${0.3 + 0.6 * p})`); text(p > 0.5 ? 'hot day' : 'cold day', 84, 26, C.soft, 3);
    rect(6, 54, 44 - gap / 2, 6, C.metal); rect(50 + gap / 2, 54, 44 - gap / 2, 6, C.metal);
    for (let i = 0; i < 9; i++) rect(8 + i * 10, 60, 6, 4, C.wood);
    line(50 - gap / 2, 48, 50 - gap / 2, 52, C.green, 0.4); line(50 + gap / 2, 48, 50 + gap / 2, 52, C.green, 0.4); text('gap', 50, 44, C.green, 3.2);
    text('the rails expand when hot: the gap stops them buckling', 50, 86, C.ink, 3.2);
  });

  def('waterice', /water is strange|4 ?°c|densest at|ice floats|freezes? from the top|ponds?|anomal/, (t) => {
    const p = ph(t, 0.4, 4);
    rect(10, 30, 80, 56, 'rgba(90,160,255,.25)', C.blue, 0.5, 2); rect(10, 30, 80, 10 * p, 'rgba(220,240,255,.75)');
    text('ice, 0 °C', 50, 26, C.ink, 3.2); text('4 °C water sinks to the bottom', 50, 80, C.blue, 3);
    const fx = 50 + Math.sin(t) * 20; poly([[fx - 5, 62], [fx + 4, 58], [fx + 6, 62], [fx + 4, 66]], C.orange); poly([[fx - 5, 62], [fx - 9, 59], [fx - 9, 65]], C.orange);
    text('ice floats and insulates: the fish survive', 50, 94, C.ink, 3.2);
  });

  def('expand', /expan(d|ds|sion)|contract(s|ion)?|gets? (bigger|longer)|ball and ring|vibrate more/, (t) => {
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
  def('curve', /heating curve|plateau|stays? the same while|melting point|boiling point|change of state|latent heat|specific latent/, (t) => {
    const x0 = 12, y0 = 82, gw = 76, gh = 62, f = (x) => (x < 0.15 ? x / 0.15 * 0.25 : x < 0.35 ? 0.25 : x < 0.6 ? 0.25 + (x - 0.35) / 0.25 * 0.45 : x < 0.88 ? 0.7 : 0.7 + (x - 0.88) / 0.12 * 0.2);
    const q = cyc(t, 9) * 1.1; k.graph(x0, y0, gw, gh, f, q, C.orange, 'time heating', 'temperature');
    alpha(q > 0.25 ? 1 : 0, () => text('melting: 0 °C', x0 + 0.25 * gw, y0 - 0.25 * gh - 4, C.blue, 3));
    alpha(q > 0.74 ? 1 : 0, () => text('boiling: 100 °C', x0 + 0.74 * gw, y0 - 0.7 * gh - 4, C.red, 3));
    alpha((q > 0.2 && q < 0.4) || (q > 0.65 && q < 0.92) ? 1 : 0, () => text('flat: the energy breaks bonds, not heats', 50, 94, C.ink, 3.1));
  });

  def('shc', /specific heat capacity|immersion heater|joulemeter|aluminium block|temperature rise|mcδθ|mcΔθ|e ?= ?mc|heat(ing)? (a|the) (block|water|kettle)/, (t) => {
    const p = ph(t, 0.4, 6), T = 20 + 30 * p, J = 15000 * p;
    rect(22, 34, 30, 40, C.metal, null, 0, 2); text('1 kg aluminium', 37, 80, C.soft, 3);
    rect(28, 24, 5, 34, '#444', C.soft, 0.4); for (let i = 0; i < 3; i++) poly([[29 + i, 58], [30.5 + i, 50 - 4 * Math.sin(t * 6 + i)], [32 + i, 58]], `rgba(255,143,138,${0.5 * p + 0.2})`);
    rect(40, 14, 4, 40, 'rgba(255,255,255,.06)', C.ink, 0.4, 2); rect(40.8, 54 - 36 * (T - 10) / 50, 2.4, 36 * (T - 10) / 50, C.red); text(T.toFixed(0) + ' °C', 47, 18, C.red, 3.4, 'left');
    rect(64, 30, 28, 16, '#0d0d0f', C.ink, 0.6, 2); text((J / 1000).toFixed(1) + ' kJ', 78, 38, C.yellow, 4, 'center', 600); text('energy in', 78, 51, C.soft, 3);
    alpha(p > 0.98 ? 1 : 0, () => { rect(14, 86, 72, 11, 'rgba(134,227,182,.1)', C.green, 0.4, 2); text('c = E ÷ (m Δθ) = 15 000 ÷ (1 × 30) = 500 J/(kg °C)', 50, 91.5, C.green, 3); });
  });

  def('conduction', /conduction|conducts? (heat|thermal)|(heat|thermal) conductors?|metal rod|vibrations? (are )?passed|wax and pins|delocalised electrons carry/, (t) => {
    const p = ph(t, 0.3, 6);
    for (let i = 0; i < 20; i++) { const f = i / 19, hot = cl(p * 1.6 - f); rect(14 + i * 3.6, 44, 3.6, 8, `rgb(${120 + hot * 135},${120 + hot * 30},${130 - hot * 70})`); }
    for (let i = 0; i < 3; i++) poly([[10 + i * 2, 66], [12 + i * 2, 56 - 3 * Math.sin(t * 7 + i)], [14 + i * 2, 66]], i % 2 ? C.orange : C.red);
    [0.3, 0.55, 0.8].forEach((f, i) => { const fell = p * 1.6 - f > 0.5, y = fell ? 52 + Math.min(26, (p * 1.6 - f - 0.5) * 90) : 52; rect(14 + f * 72 - 1, y, 2, 5, C.metal); circ(14 + f * 72, y, 1.6, 'rgba(255,255,255,.7)'); });
    text('heat passes along the metal: the pins drop one by one', 50, 88, C.ink, 3.1); ground(80, 50, 96);
  });

  def('convection', /convection|hot (air|water) rises|warm (air|water) rises|less dense and rises|sinks back|radiators?|sea breeze|convection current/, (t) => {
    rect(20, 26, 60, 50, 'rgba(90,160,255,.18)', C.ink, 0.6, 2); rect(16, 76, 68, 4, '#444');
    for (let i = 0; i < 3; i++) poly([[30 + i * 6, 88], [32 + i * 6, 80 - 3 * Math.sin(t * 7 + i)], [34 + i * 6, 88]], i % 2 ? C.orange : C.red);
    for (let i = 0; i < 14; i++) { const q = cyc(t * 0.25 + i / 14, 1), a = q * Math.PI * 2; const x = 50 + Math.cos(a) * 20 * (Math.cos(a) > 0 ? 1 : 1), y = 51 - Math.sin(a) * 18; const warm = Math.sin(a) > -0.2 && Math.cos(a) < 0.3; circ(x, y, 1.2, warm ? C.red : C.blue); }
    arrow(36, 64, 36, 38, C.red, 0.8, 2); arrow(64, 38, 64, 64, C.blue, 0.8, 2);
    text('warm water rises, cool water sinks: a convection current', 50, 18, C.ink, 3.1);
  });

  def('radiate', /infra.?red|thermal radiation|radiat(es|ion) (heat|energy)|black surfaces?|shiny|silver(ed)? surfaces?|matt black|good emitters?|good absorbers?/, (t) => {
    circ(14, 50, 7, 'rgba(255,143,138,.85)'); text('heater', 14, 62, C.red, 3);
    [[44, '#151517', 'matt black', 1], [78, '#d8dde5', 'shiny', 0.25]].forEach(([x, col, n, a], j) => { rect(x - 8, 34, 16, 30, col, C.ink, 0.5, 1); text(n, x, 70, C.ink, 3.2);
      const T = 20 + 25 * a * ph(t, 0.5, 6); text(T.toFixed(0) + ' °C', x, 28, a > 0.5 ? C.red : C.soft, 3.4, 'center', 600); });
    for (let i = 0; i < 4; i++) { const q = cyc(t + i * 0.35, 1.4); path((g) => { for (let s = 0; s <= 20; s++) { const x = 22 + q * 14 + s * 0.6; g.lineTo(x, 44 + i * 4 + Math.sin(s * 1.2) * 1.4); } }, C.red, 0.5); }
    for (let i = 0; i < 2; i++) { const q = cyc(t + i * 0.7, 1.4); path((g) => { for (let s = 0; s <= 14; s++) { const x = 58 + q * 8 + s * 0.6; g.lineTo(x, 46 + i * 6 + Math.sin(s * 1.2) * 1.2); } }, 'rgba(255,143,138,.5)', 0.4); }
    text('black absorbs (and gives out) infrared best; shiny reflects it', 50, 88, C.ink, 3);
  });

  def('greenhouse', /greenhouse|earth.s (temperature|surface)|energy balance|global warming|trapped by the atmosphere|absorbed and re.?emitted/, (t) => {
    circ(50, 92, 34, 'rgba(90,160,255,.4)', C.blue, 0.6); arc(50, 92, 46, Math.PI * 1.15, Math.PI * 1.85, 'rgba(255,255,255,.3)', 3);
    circ(12, 12, 7, 'rgba(255,211,107,.85)');
    for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.5, 1.6); line(lerp(18, 44, q), lerp(18, 58, q), lerp(18, 44, q) + 3, lerp(18, 58, q) + 4, C.yellow, 0.7); }
    for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.5, 2); const x = 56 + i * 8, y = lerp(58, 32, q); path((g) => { for (let s = 0; s <= 8; s++) g.lineTo(x + Math.sin(s * 1.5) * 1, y - s * 0.8); }, C.red, 0.5); if (i === 1 && q > 0.6) arrow(x, 46, x + 2, 54, 'rgba(255,143,138,.7)', 0.5, 1.6); }
    text('sunlight in', 30, 30, C.yellow, 3); text('infrared out, some sent back down', 74, 22, C.red, 3);
  });

  def('flask', /vacuum flask|thermos|double.glaz|cavity walls?|loft insulation|insulat(e|es|ion|ing)|reduce (heat|energy) loss|lagging/, (t) => {
    rect(8, 14, 36, 72, 'rgba(255,255,255,.04)', C.ink, 0.8, 4); rect(13, 20, 26, 62, 'rgba(255,255,255,.02)', C.metal, 0.8, 3); rect(17, 24, 18, 54, 'rgba(255,143,138,.25)'); rect(16, 8, 20, 8, C.wood, null, 0, 1);
    text('hot drink', 26, 52, C.red, 3);
    for (let i = 0; i < 3; i++) { const q = cyc(t + i * 0.6, 1.8); alpha(1 - q, () => path((g) => { for (let s2 = 0; s2 <= 8; s2++) g.lineTo(28 + s2 * 0.5, 40 + i * 10 + Math.sin(s2 * 1.4) * 1); }, C.red, 0.5)); }
    [['stopper', 'stops convection and evaporation', 12, 0], ['vacuum gap', 'no conduction or convection across it', 40, 1], ['silvered walls', 'reflect infrared back in', 66, 2]].forEach(([n, d, y, i]) => alpha(ph(t, 0.4 + i * 0.8, 1 + i * 0.8), () => { line(i === 1 ? 11 : i === 2 ? 14 : 36, y, 50, y, C.soft, 0.4); text(n, 52, y - 2.4, C.ink, 3.2, 'left', 600); text(d, 52, y + 2.6, C.green, 2.7, 'left'); }));
  });
})();
