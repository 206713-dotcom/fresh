/* Fresh A Level: the drawings for Design & Technology, placed by `!fig <id>` in src/design-and-technology/. The pens are in js/pen.js. */
(() => {
  'use strict';
  const F = (window.AL_FIGS = window.AL_FIGS || {})['design-and-technology'] = {}, { svg, t, p, o, r, lab, arrow, TIP, rep } = window.AL_PEN;

  // one box drawn three ways; perspective edges really meet at the vanishing points
  F.pictorial = () => {
    const to = ([x, y], [vx, vy], k) => [x + (vx - x) * k, y + (vy - y) * k], P = a => a.map(q => q.map(n => n.toFixed(1)).join(' ')).join('L');
    const c = .866, iso = (x, y, z) => [82 + (x - y) * c, 172 + (x + y) / 2 - 60 - z], I = (...a) => 'M' + P(a.map(q => iso(...q))) + 'Z';
    const v = [262, 34], a = [178, 92], b = [234, 92], d = [234, 152], a2 = to(a, v, .42), b2 = to(b, v, .42), d2 = to(d, v, .42);
    const L = [312, 40], R = [454, 40], e = [382, 104], f = [382, 152], el = to(e, L, .42), fl = to(f, L, .42), er = to(e, R, .42), fr = to(f, R, .42);
    // the back corner of the top is where the two far edges cross
    const X = (() => { const [x1, y1] = el, [x2, y2] = R, [x3, y3] = er, [x4, y4] = L, D = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4), q = x1 * y2 - y1 * x2, s = x3 * y4 - y3 * x4; return [(q * (x3 - x4) - (x1 - x2) * s) / D, (q * (y3 - y4) - (y1 - y2) * s) / D]; })();
    return svg(232, 'The same box in isometric, one-point and two-point perspective',
      p(I([0, 0, 50], [60, 0, 50], [60, 60, 50], [0, 60, 50]), 'f1 ln') + p(I([60, 0, 0], [60, 60, 0], [60, 60, 50], [60, 0, 50]), 'f2 ln') + p(I([0, 60, 0], [60, 60, 0], [60, 60, 50], [0, 60, 50]), 'f0 ln') +
      p('M82 172H150M82 172H14', 'nof dash') + t(146, 166, '30°', 'end', 's') + t(18, 166, '30°', 'start', 's') +
      p(`M164 34H290M${P([a, v])}M${P([b, v])}M${P([d, v])}`, 'nof dash') + p('M' + P([a, a2, b2, b]) + 'Z', 'f1 ln') + p('M' + P([b, b2, d2, d]) + 'Z', 'f2 ln') + r(178, 92, 56, 60, 'f0 ln') + o(...v, 4, 4, 'f3') +
      p(`M304 40H458M${P([e, L])}M${P([f, L])}M${P([e, R])}M${P([f, R])}`, 'nof dash') + p('M' + P([e, el, X, er]) + 'Z', 'f1 ln') + p('M' + P([e, el, fl, f]) + 'Z', 'f0 ln') + p('M' + P([e, er, fr, f]) + 'Z', 'f2 ln') + o(312, 40, 4, 4, 'f3') + o(452, 40, 4, 4, 'f3') +
      t(82, 200, 'Isometric', 'middle', 'b') + t(82, 218, 'no vanishing point', 'middle', 's') + t(226, 200, 'One-point', 'middle', 'b') + t(226, 218, 'front face flat', 'middle', 's') + t(382, 200, 'Two-point', 'middle', 'b') + t(382, 218, 'edge at the front', 'middle', 's') + t(164, 24, 'horizon', 'start', 's'));
  };

  // an L-shaped bracket 60 x 40 x 50 with a hole through its foot, third angle
  F.ortho = () => { const x = 176, y = 178, k = 2, ex = 344, py = 52;
    return svg(312, 'Third angle projection of an L-shaped bracket: plan above, front view, right end view',
      p(`M${x} ${y}V${y + 100}H${x + 120}V${y + 70}H${x + 40}V${y}Z`, 'f1 ln') + p(`M${x + 70} ${y + 70}V${y + 100}M${x + 90} ${y + 70}V${y + 100}`, 'nof dash') + p(`M${x + 80} ${y + 60}V${y + 110}`, 'lb2') +
      r(x, py, 120, 80, 'f1 ln') + p(`M${x + 40} ${py}V${py + 80}`, 'nof ln') + o(x + 80, py + 40, 10, 10, 'f0 ln') + p(`M${x + 80} ${py + 20}V${py + 60}M${x + 60} ${py + 40}H${x + 100}`, 'lb2') +
      r(ex, y, 80, 100, 'f1 ln') + p(`M${ex} ${y + 70}H${ex + 80}`, 'nof ln') + p(`M${ex + 30} ${y + 70}V${y + 100}M${ex + 50} ${y + 70}V${y + 100}`, 'nof dash') +
      p(`M${x} ${py + 84}V${y - 4}M${x + 120} ${py + 84}V${y + 66}M${x + 124} ${y + 70}H${ex - 4}M${x + 44} ${y}H${ex - 4}`, 'ld') +
      t(x + 60, py - 12, 'Plan (from above)', 'middle', 'b') + t(x + 60, y + 124, 'Front view', 'middle', 'b') + t(ex + 40, y + 124, 'Right end view', 'middle', 'b') +
      // the bracket itself, isometric
      (() => { const c = .866 * 1.05, q = (a, b, z) => `${(66 + (a - b) * c).toFixed(1)} ${(66 + (a + b) * .525 - z * 1.05 + 20).toFixed(1)}`, f = (...m) => 'M' + m.map(w => q(...w)).join('L') + 'Z';
        return p(f([0, 40, 0], [60, 40, 0], [60, 40, 15], [20, 40, 15], [20, 40, 50], [0, 40, 50]), 'f2 ln') + p(f([0, 0, 50], [20, 0, 50], [20, 40, 50], [0, 40, 50]), 'f0 ln') + p(f([20, 0, 50], [20, 40, 50], [20, 40, 15], [20, 0, 15]), 'f1 ln') + p(f([20, 0, 15], [60, 0, 15], [60, 40, 15], [20, 40, 15]), 'f0 ln') + p(f([60, 0, 0], [60, 40, 0], [60, 40, 15], [60, 0, 15]), 'f1 ln') + (() => { const [a, b] = q(40, 20, 15).split(' '); return o(a, b, 9, 5.2, 'f3'); })(); })() +
      t(14, 170, 'The part', 'start', 'b') + p('M14 206H40', 'nof dash') + t(48, 211, 'hidden edge', 'start', 's') + p('M14 230H40', 'lb2') + t(48, 235, 'centre line', 'start', 's')); };

  F.percentile = () => { const X = z => 230 + z * 66, Y = z => 190 - 140 * Math.exp(-z * z / 2), g = (a, b) => rep(41, i => { const z = a + (b - a) * i / 40; return `${i ? 'L' : 'M'}${X(z).toFixed(1)} ${Y(z).toFixed(1)}`; });
    return svg(256, 'Bell curve of a body measurement with the 5th, 50th and 95th percentiles',
      p(g(-1.645, 1.645) + `L${X(1.645)} 190H${X(-1.645)}Z`, 'f1') + p(g(-3, 3), 'la nof') + p('M20 190H444', 'nof ln') + [[-1.645, '5th'], [0, '50th'], [1.645, '95th']].map(([z, w]) => p(`M${X(z)} ${z ? Y(z) : 146}V196`, 'nof dash') + t(X(z), 212, w, 'middle', 'b')).join('') +
      t(X(-1.645), 230, 'use for reach', 'middle', 's') + t(X(1.645), 230, 'use for clearance', 'middle', 's') + t(230, 134, '90% of people', 'middle', 'b') + t(20, 24, 'number of people', 'start', 's') + t(444, 250, 'body size, small to large', 'end', 's')); };

  F.stress = () => svg(286, 'Stress and strain of a brittle, a ductile and a flexible material',
    p('M44 26V240H446', 'nof ln') + t(44, 18, 'stress', 'middle', 's') + t(446, 260, 'strain', 'end', 's') +
    p('M44 240L84 44', 'lb nof') + p('M44 240L88 116C92 104 100 112 112 110C170 74 238 64 300 92', 'la nof') + p('M44 240C120 216 250 196 420 178', 'nof ln') +
    p('M80 40L88 48M88 40L80 48', 'lb nof') + p('M296 88L304 96M304 88L296 96', 'la nof') + p('M416 174L424 182M424 174L416 182', 'nof ln') +
    t(96, 44, 'brittle: glass, cast iron', 'start', 'hot') + t(312, 90, 'ductile:\nmild steel', 'start', 'b') + t(420, 166, 'flexible: LDPE', 'end', 'b') +
    lab(90, 112, 128, 150, 'yield point') + lab(222, 76, 222, 96, 'highest stress', 'middle') + t(70, 260, 'steep = stiff', 'start', 's'));

  F.vacuum = () => { const box = x => p(`M${x} 96V190H${x + 200}V96`, 'nof ln') + r(x + 94, 190, 12, 24, 'f1 ln'), mould = (x, y) => p(`M${x + 58} ${y}L${x + 66} ${y - 46}H${x + 134}L${x + 142} ${y}Z`, 'f2 ln') + rep(3, i => p(`M${x + 78 + i * 22} ${y - 46}V${y}`, 'nof dash'));
    return svg(262, 'Vacuum forming: heating the sheet, then removing the air', TIP + box(14) + mould(14, 186) + p('M14 92H214', 'lb nof') + rep(5, i => p(`M${34 + i * 36} 48q9 9 0 18t0 18`, 'lb2')) + t(114, 36, 'heater', 'middle', 'b') + '' +
      box(246) + mould(246, 146) + r(262, 146, 168, 8, 'f1 ln') + p('M246 92H262L268 140H298Q304 140 305 134L310 104Q311 97 318 97H374Q381 97 382 104L387 134Q388 140 394 140H424L430 92H446', 'lb nof') +
      rep(3, i => arrow(`M${306 + i * 40} 48V84`)) + t(346, 36, 'atmospheric pressure', 'middle', 'b') + arrow('M346 214V236') +
      t(114, 256, '1 heat the clamped sheet', 'middle', 's') + t(346, 176, 'mould raised', 'middle', 's') + t(346, 256, '2 pump out the air', 'middle', 's') + lab(82, 160, 48, 136, 'mould', 'middle')); };

  // mould RM 40 000, material RM 2 a unit
  F.unitcost = () => { const X = n => 62 + n * 9.4, Y = c => 214 - c * 4.2;
    return svg(264, 'Unit cost falling as the number made rises', p('M62 24V214H446', 'nof ln') + t(62, 16, 'RM a unit', 'middle', 's') + t(446, 252, 'thousands made', 'end', 's') +
      p(rep(118, i => { const n = 1 + i * .333; return `${i ? 'L' : 'M'}${X(n).toFixed(1)} ${Y(40 / n + 2).toFixed(1)}`; }), 'la nof') + p(`M62 ${Y(2)}H440`, 'nof dash') +
      [[1, 42], [5, 10], [10, 6], [40, 3]].map(([n, c]) => o(X(n), Y(c), 4.5, 4.5, 'f3') + t(X(n) + (n > 30 ? 0 : 8), Y(c) - (n === 1 ? 0 : 10), `RM ${c}`, n > 30 ? 'middle' : 'start', 'b')).join('') + [1, 10, 20, 30, 40].map(n => t(X(n), 232, n, 'middle', 's')).join('') +
      t(250, 120, 'the mould is shared\nby more units', 'middle', 's') + lab(330, Y(2), 330, 176, 'material only, RM 2', 'middle')); };

  F.injection = () => svg(248, 'Injection moulding machine: hopper, heated barrel with screw, and mould', TIP +
    p('M96 24H160L140 74H116Z', 'f1 ln') + rep(9, i => o(108 + i % 5 * 11 - (i > 4 ? -6 : 0), i > 4 ? 48 : 36, 3.4, 3.4, 'f3')) + r(56, 78, 214, 48, 'f0 ln', 4) + p('M270 78L300 96V108L270 126Z', 'f0 ln') + p('M20 102H266', 'nof ln') +
    rep(8, i => p(`M${66 + i * 25} 84L${80 + i * 25} 120`, 'la nof')) + rep(5, i => r(150 + i * 24, 66, 16, 8, 'g3', 2) + r(150 + i * 24, 130, 16, 8, 'g3', 2)) +
    r(302, 48, 46, 108, 'f1 ln') + r(350, 48, 56, 108, 'f2 ln') + p('M302 102H340', 'lb nof') + p('M340 66H348V76H368V130H348V140H340Z', 'lb g1') + p('M368 90H424M368 116H424', 'nof ln') + r(424, 82, 10, 42, 'f1 ln') + arrow('M414 172H440') +
    t(172, 40, 'plastic granules', 'start', 'b') + lab(110, 122, 96, 164, 'screw', 'middle') + lab(206, 138, 206, 164, 'heaters', 'middle') + t(340, 36, 'steel mould', 'middle', 'b') + lab(344, 138, 316, 192, 'the part', 'middle') + lab(429, 124, 412, 206, 'ejector pins', 'middle') + t(406, 177, 'opens', 'end', 's') + arrow('M22 74H50') + t(20, 62, 'push', 'start', 's'));
})();
