/* Twistor visual lecture — Cambridge IGCSE 0625 3.2.3 Thin lenses. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* a thin lens drawn as a lens shape, centred at (x, y) with half-height h */
  const lens = (r, x, y, h, kind = 'conv', a = 1) => {
    const c = C(), w = 14, pts = [];
    if (kind === 'conv') { for (let k = 0; k <= 20; k++) { const t = -1 + (2 * k) / 20; pts.push([x + w * (1 - t * t), y + h * t]); } for (let k = 20; k >= 0; k--) { const t = -1 + (2 * k) / 20; pts.push([x - w * (1 - t * t), y + h * t]); } }
    else { for (let k = 0; k <= 20; k++) { const t = -1 + (2 * k) / 20; pts.push([x + 4 + w * t * t, y + h * t]); } for (let k = 20; k >= 0; k--) { const t = -1 + (2 * k) / 20; pts.push([x - 4 - w * t * t, y + h * t]); } }
    r.poly(pts, { c: c.blueA, w: 2, close: true, fill: c.blueE, fa: 0.45, a });
  };
  const ray = (r, P, o = {}) => { const c = C(); r.poly(P, { c: o.c || c.yellow, w: o.w || 2.2, a: o.a, dash: o.dash }); if (!o.dash && P.length > 1) { const [x1, y1] = P[0], [x2, y2] = P[1], mx = lerp(x1, x2, 0.5), my = lerp(y1, y2, 0.5), L = Math.hypot(x2 - x1, y2 - y1) || 1; r.arrow(mx - ((x2 - x1) / L) * 5, my - ((y2 - y1) / L) * 5, mx + ((x2 - x1) / L) * 5, my + ((y2 - y1) / L) * 5, { c: o.c || c.yellow, w: 2, head: 9, a: o.a }); } };
  /* the line from P through Q, extended to x = X */
  const ext = (P, Q, X) => { const t = (X - P[0]) / (Q[0] - P[0]); return [X, P[1] + (Q[1] - P[1]) * t]; };
  /* the same, but stopping early if the ray would leave the band lo < y < hi */
  const extB = (P, Q, X, lo = 118, hi = 458) => { const E = ext(P, Q, X); if (E[1] >= lo && E[1] <= hi) return E; const yl = E[1] < lo ? lo : hi, t = (yl - P[1]) / (Q[1] - P[1]); return [P[0] + (Q[0] - P[0]) * t, yl]; };

  const hook = {
    say: ['Hold a magnifying glass in sunlight, and it gathers the parallel rays of the Sun into one bright, hot spot.', 'Hold it close to a page, and the words appear bigger.', ['Both tricks come from the way a lens bends light. Ray diagrams let us predict exactly what any lens will do.', 1]],
    draw(r, S) {
      const c = C(), Lx = 420, Ay = 280, f = 180;
      V.head(r, S, 'Thin lenses · 0625 3.2.3', 'One lens, two tricks');
      lens(r, Lx, Ay, 120);
      for (let k = -4; k <= 4; k++) { const y = Ay + k * 26, a = S.at(0, 0.6, Math.abs(k) * 0.1); ray(r, [[90, y], [Lx, y], ext([Lx, y], [Lx + f, Ay], Lx + f)], { a }); }
      const g = S.at(0, 0.6, 1.4); if (g > 0) { r.glow(Lx + f, Ay, 30, c.yellow, 0.8 * g * (0.7 + 0.3 * Math.sin(S.w * 6))); r.txt('focus: hot spot', Lx + f + 20, Ay + 34, { size: 15, sans: true, c: c.yellow, a: g }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.txt('Aa', 780, 260, { size: 22 + 18 * a1, align: 'center', c: c.ink, a: a1 }); r.txt('magnified', 780, 320, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
    }
  };

  const focus = {
    say: ['A converging lens is thicker in the middle. A beam of light parallel to the principal axis, the line through the centre of the lens, is brought together at one point: the principal focus.', 'The distance from the centre of the lens to the principal focus is the focal length. A fatter, more curved lens has a shorter focal length.', ['A diverging lens is thinner in the middle. It spreads a parallel beam out, so that the rays seem to come from a principal focus on the near side of the lens.', 1]],
    draw(r, S) {
      const c = C(), Ay = 280, f = 150, a2 = S.at(2, 0.8), Lx = 360;
      V.head(r, S, 'Converging and diverging lenses', 'The principal focus');
      r.line(60, Ay, 900, Ay, { c: c.dim, w: 1.2, dash: [8, 6] }); r.txt('principal axis', 70, Ay - 14, { size: 13, sans: true, c: c.dim });
      if (a2 < 1) { const a = 1 - a2; lens(r, Lx, Ay, 120, 'conv', a); for (let k = -3; k <= 3; k++) { const y = Ay + k * 32; ray(r, [[90, y], [Lx, y], ext([Lx, y], [Lx + f, Ay], Lx + 2 * f)], { a }); } r.dot(Lx + f, Ay, { r: 6, c: c.red, a }); r.txt('F', Lx + f, Ay + 24, { size: 17, align: 'center', c: c.red, a });
        const a1 = S.at(1, 0.6) * a; if (a1 > 0) { r.arrow(Lx, Ay + 150, Lx + f, Ay + 150, { c: c.green, w: 2, head: 9, both: true, a: a1 }); r.txt('focal length f', Lx + f / 2, Ay + 170, { size: 14, sans: true, align: 'center', c: c.green, a: a1 }); } }
      if (a2 > 0) { lens(r, Lx, Ay, 120, 'div', a2); for (let k = -3; k <= 3; k++) { const y = Ay + k * 32, Fp = [Lx - f, Ay], out = extB(Fp, [Lx, y], Lx + 380); ray(r, [[90, y], [Lx, y], out], { a: a2 }); if (k) r.line(Lx, y, Fp[0], Fp[1], { c: c.yellow, w: 1.4, dash: [5, 5], a: a2 * 0.8 }); } r.dot(Lx - f, Ay, { r: 6, c: c.red, a: a2 }); r.txt('F', Lx - f, Ay + 24, { size: 17, align: 'center', c: c.red, a: a2 }); }
    }
  };

  /* object at distance u (px) left of the lens, height h; a converging lens of focal length f */
  const diagram = (r, S, Lx, Ay, f, u, h, o = {}) => {
    const c = C(), T = [Lx - u, Ay - h], v = (u * f) / (u - f), hi = (-h * v) / u, I = [Lx + v, Ay - hi], R = 900, real = u > f;
    r.line(60, Ay, 920, Ay, { c: c.dim, w: 1.2, dash: [8, 6] }); lens(r, Lx, Ay, 140);
    [[Lx - f, 'F'], [Lx + f, 'F'], [Lx - 2 * f, '2F'], [Lx + 2 * f, '2F']].forEach(([x, L]) => { r.dot(x, Ay, { r: 4, c: c.red }); r.txt(L, x, Ay + 20, { size: 14, align: 'center', c: c.red }); });
    r.arrow(T[0], Ay, T[0], T[1], { c: c.orange, w: 3.5, head: 13 }); r.txt('object', T[0], Ay + 40, { size: 13, sans: true, align: 'center', c: c.orange });
    const a1 = o.a1 == null ? 1 : o.a1, a2 = o.a2 == null ? 1 : o.a2, a3 = o.a3 == null ? 1 : o.a3;
    const p1 = [Lx, T[1]], F2 = [Lx + f, Ay];
    if (a1 > 0) ray(r, [T, p1, extB(p1, F2, R)], { a: a1 });
    if (a2 > 0) ray(r, [T, [Lx, Ay], extB(T, [Lx, Ay], R)], { c: c.teal, a: a2 });
    if (real && a3 > 0) { const p3 = ext(T, [Lx - f, Ay], Lx); ray(r, [T, p3, [R, p3[1]]], { c: c.pink, a: a3 }); }
    if (!real && o.virt) { r.line(Lx, T[1], I[0], I[1], { c: c.yellow, w: 1.4, dash: [5, 5], a: o.virt }); r.line(Lx, Ay, I[0], I[1], { c: c.teal, w: 1.4, dash: [5, 5], a: o.virt }); }
    const ai = o.img == null ? 1 : o.img; if (ai > 0 && Math.abs(v) < 900) { r.arrow(I[0], Ay, I[0], I[1], { c: c.orange, w: 3, head: 12, a: ai, dash: real ? null : [6, 5] }); r.txt('image', I[0], hi < 0 ? Ay + 40 : Ay - hi - 20, { size: 13, sans: true, align: 'center', c: c.orange, a: ai }); }
    return { v, hi, real };
  };

  const real = {
    say: ['To find the image, follow two or three special rays from the top of the object.', 'A ray parallel to the axis passes through the principal focus on the far side.', 'A ray through the centre of the lens goes straight on.', 'A ray through the principal focus on the near side comes out parallel to the axis. Where the rays meet is the top of the image.', ['Move the object. Far away, beyond two F, the image is real, inverted and smaller: that is how a camera or your eye works. At two F it is the same size. Between F and two F it is real, inverted and enlarged: a projector.', 6]],
    draw(r, S) {
      const c = C(), Lx = 420, Ay = 300, f = 95, u = S.b < 4 ? 2.6 * f : f * lerp(2.6, 1.25, (1 - Math.cos(S.since(4) * 0.5)) / 2), h = 70;
      V.head(r, S, 'Ray diagrams: real images', 'Two rays find the image');
      const d = diagram(r, S, Lx, Ay, f, u, h, { a1: S.at(1, 0.6), a2: S.at(2, 0.6), a3: S.at(3, 0.6), img: S.at(3, 0.6, 1) });
      const mag = Math.abs(d.hi) / h, kind = mag < 0.97 ? 'diminished' : mag > 1.03 ? 'enlarged' : 'same size';
      V.readout(r, 650, 120, [['object distance', `${(u / f).toFixed(2)} f`, '', c.orange], ['image', 'real, inverted', '', c.ink], ['size', kind, '', c.yellow]], { w: 280, a: S.at(3, 0.6, 1.2) });
    }
  };

  const virt = {
    say: ['Now bring the object closer than the principal focus.', 'After the lens the rays still spread apart. They never meet, so no real image forms, and nothing appears on a screen.', 'But trace them backwards, and they seem to come from a point behind the object: a virtual image, upright and enlarged.', ['This is a magnifying glass: hold the lens close to the object, inside its focal length, and you see a bigger, upright, virtual image.', 1]],
    draw(r, S) {
      const c = C(), Lx = 520, Ay = 300, f = 140, u = 85, h = 55;
      V.head(r, S, 'Virtual images', 'The magnifying glass');
      const d = diagram(r, S, Lx, Ay, f, u, h, { a1: S.at(1, 0.6), a2: S.at(1, 0.6, 0.8), a3: 0, virt: S.at(2, 0.8), img: S.at(2, 0.8, 0.8) });
      r.circle(840, 240, 12, { c: c.ink, w: 2, a: S.at(3, 0.6) }); r.dot(836, 240, { r: 4, c: c.ink, a: S.at(3, 0.6) });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('virtual · upright · enlarged', 760, 150, { size: 16, sans: true, align: 'center', c: c.orange, a: a3 });
    }
  };

  /* an eye: lens at x = ex, retina at x = ex + D; rays from an object point focus at fx */
  const eyeBall = (r, ex, ey, a = 1) => { const c = C(); r.circle(ex + 110, ey, 120, { c: c.greyB, w: 2, a }); r.rr(ex - 8, ey - 44, 16, 88, 8, { c: c.blueA, w: 2, fill: c.blueE, fa: 0.6, a }); const pts = []; for (let k = -10; k <= 10; k++) { const ang = (k / 10) * 0.7; pts.push([ex + 110 + 118 * Math.cos(ang), ey + 118 * Math.sin(ang)]); } r.poly(pts, { c: c.red, w: 4, a }); };
  const sight = {
    say: ['Your eye’s lens focuses an image on the retina at the back of the eye.', ['In a long-sighted eye, light from a near object would focus behind the retina, so near things look blurred. A converging lens in front of the eye bends the light inwards a little first, bringing the focus forward onto the retina.', 4], ['In a short-sighted eye, light from a distant object focuses in front of the retina, so distant things look blurred. A diverging lens spreads the light out a little first, moving the focus back onto the retina.', 4]],
    draw(r, S) {
      const c = C(), ey = 300, ex = 540, ret = ex + 228, long = S.b < 2, fix = long ? S.at(1, 0.8, 2.5) : S.at(2, 0.8, 2.5);
      V.head(r, S, 'Correcting vision', 'Long sight and short sight');
      eyeBall(r, ex, ey); r.txt('retina', ret + 20, ey - 90, { size: 13, sans: true, c: c.red });
      r.txt(long ? 'long sight: near object' : 'short sight: distant object', 120, 150, { size: 17, c: c.ink });
      const focusX = lerp(long ? ret + 70 : ret - 70, ret, fix), lx = 380, O = [120, ey];
      if (fix > 0.02) lens(r, lx, ey, 90, long ? 'conv' : 'div', fix);
      if (long) r.arrow(O[0], ey + 30, O[0], ey - 30, { c: c.orange, w: 3, head: 10 });
      [-1, 1].forEach((sg) => {
        let P;
        if (long) { const s1 = (36 * (lx - O[0])) / (ex - O[0]), slope = (36 / (ex - O[0])) * (1 - 0.6 * fix); P = [O, [lx, ey + sg * s1], [ex, ey + sg * (s1 + (ex - lx) * slope)]]; }
        else { const h0 = 30, slope = 0.05 * fix; P = [[90, ey + sg * h0], [lx, ey + sg * h0], [ex, ey + sg * (h0 + (ex - lx) * slope)]]; }
        const E = P[2]; P.push(ext(E, [focusX, ey], ret));
        ray(r, P);
      });
      if (long && fix < 0.5) r.txt('blurred: focus behind retina', ret - 40, ey + 150, { size: 14, sans: true, align: 'center', c: c.red });
      if (!long && fix < 0.5) r.txt('blurred: focus in front of retina', ret - 60, ey + 150, { size: 14, sans: true, align: 'center', c: c.red });
      if (fix > 0.5) r.txt(long ? 'converging lens corrects it' : 'diverging lens corrects it', ret - 60, ey + 150, { size: 14, sans: true, align: 'center', c: c.green, a: fix });
    }
  };

  const exam = {
    say: ['An exam-style question. An object four centimetres tall stands thirty centimetres from a converging lens of focal length ten centimetres.', ['Draw a ray diagram to scale to find where the image forms, and describe it. Pause and try.', 6], 'The ray parallel to the axis passes through F on the far side; the ray through the centre goes straight on. They cross fifteen centimetres beyond the lens.', ['The image is real, inverted and diminished: two centimetres tall, half the size of the object. A real image like this could be caught on a screen.', 1]],
    draw(r, S) {
      const c = C(), sc = 10, Lx = 430, Ay = 290, f = 10 * sc, u = 30 * sc, h = 4 * sc;
      V.head(r, S, 'Exam practice', 'Scale drawing: 1 cm to 1 cm');
      r.grid({ c: 'rgba(88,196,221,0.06)', step: 20 });
      const d = diagram(r, S, Lx, Ay, f, u, h, { a1: S.at(2, 0.6), a2: S.at(2, 0.6, 0.8), a3: 0, img: S.at(2, 0.6, 1.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const fr = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: fr, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      const a2 = S.at(2, 0.6, 1.6); if (a2 > 0) { r.arrow(Lx, Ay + 90, Lx + d.v, Ay + 90, { c: c.green, w: 1.5, head: 8, both: true, a: a2 }); r.txt('15 cm', Lx + d.v / 2, Ay + 108, { size: 14, sans: true, align: 'center', c: c.green, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('real · inverted · diminished (2 cm tall)', 680, 150, { size: 16, sans: true, align: 'center', c: c.orange, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A converging lens brings parallel rays to the principal focus; the focal length is the distance from the lens to it. A diverging lens spreads them out.', 'Two rays find an image: one parallel to the axis then through F, one straight through the centre.', ['Beyond F, a converging lens forms real, inverted images; inside F, a virtual, upright, enlarged one. Converging lenses correct long sight, diverging lenses short sight.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Thin lenses');
      diagram(r, S, 400, 300, 90, 220, 60, { a1: S.at(2, 0.6), a2: S.at(2, 0.6, 0.6), a3: 0, img: S.at(2, 0.6, 1.2) });
      const a3 = S.at(3, 0.6); if (a3 > 0) { [['beyond F:', 'real, inverted'], ['inside F:', 'virtual, upright, enlarged'], ['long sight:', 'converging lens'], ['short sight:', 'diverging lens']].forEach(([k, v], i) => { r.txt(k, 640, 140 + i * 24, { size: 14, sans: true, c: c.greyB, a: a3 }); r.txt(v, 740, 140 + i * 24, { size: 14, sans: true, c: c.orange, a: a3 }); }); }
    }
  };

  WL.vizDef('gcse-lenses', {
    hook: [hook], demo: false,
    plan: ['Converging and diverging lenses, focal length', 'Ray diagrams for real images', 'Virtual images: the magnifying glass', 'Correcting long and short sight'],
    chapters: [['The principal focus', [focus]], ['Ray diagrams', [real, virt]], ['Correcting vision', [sight]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
