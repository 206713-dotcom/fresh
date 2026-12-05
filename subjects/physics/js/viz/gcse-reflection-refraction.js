/* Twistor visual lecture — Cambridge IGCSE 0625 3.2.1 Reflection of light, 3.2.2 Refraction of light. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2, D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const ray = (r, x1, y1, x2, y2, o = {}) => { r.line(x1, y1, x2, y2, { c: o.c || C().yellow, w: o.w || 2.5, a: o.a, dash: o.dash }); if (!o.dash && o.mid !== false) { const mx = lerp(x1, x2, 0.55), my = lerp(y1, y2, 0.55), L = Math.hypot(x2 - x1, y2 - y1) || 1; r.arrow(mx - ((x2 - x1) / L) * 6, my - ((y2 - y1) / L) * 6, mx + ((x2 - x1) / L) * 6, my + ((y2 - y1) / L) * 6, { c: o.c || C().yellow, w: 2, head: 10, a: o.a }); } };

  /* the pool: rays from a coin at depth D refract at the surface towards an eye */
  const hook = {
    say: ['Look into a swimming pool and the bottom seems closer than it really is. A coin on the bottom appears to float up towards you.', 'Light from the coin bends as it leaves the water, away from the normal.', ['Your eye cannot tell that the light bent. It traces the rays straight back, to an image of the coin that is higher than the coin itself. Bending at a boundary like this is called refraction.', 1]],
    draw(r, S) {
      const c = C(), ys = 230, yb = 420, cx = 600, eye = [430, 128], n = 1.33;
      V.head(r, S, 'Reflection and refraction · 0625 3.2', 'Why does the pool look shallow?');
      r.rect(60, ys, 840, yb - ys, { fill: c.blueE, fa: 0.4, stroke: false }); r.line(60, ys, 900, ys, { c: c.blue, w: 2 }); r.line(60, yb, 900, yb, { c: c.greyB, w: 2 });
      r.circle(cx, yb - 8, 8, { c: c.gold, w: 2, fill: c.gold, fa: 0.9 });
      r.circle(eye[0], eye[1], 12, { c: c.ink, w: 2 }); r.dot(eye[0] + 4, eye[1] + 2, { r: 4, c: c.ink });
      /* find where on the surface the ray to (ex, ey) leaves: bisection on the surface point */
      const hit = (ex, ey) => { let lo = ex, hi = cx; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2, sw = (cx - m) / Math.hypot(cx - m, yb - 8 - ys), sa = (m - ex) / Math.hypot(m - ex, ys - ey); if (n * sw > sa) lo = m; else hi = m; } return (lo + hi) / 2; };
      const a1 = S.at(1, 0.8), a2 = S.at(2, 0.8);
      const pts = [[eye[0] - 12, eye[1] + 5], [eye[0] + 12, eye[1] - 5]].map(([ex, ey]) => [ex, ey, hit(ex, ey)]);
      pts.forEach(([ex, ey, m]) => { if (a1 > 0) { ray(r, cx, yb - 8, m, ys, { a: a1, mid: false }); ray(r, m, ys, ex, ey, { a: a1 }); } });
      if (a1 > 0) { const m = pts[0][2]; r.line(m, ys - 60, m, ys + 60, { c: c.dim, w: 1.2, dash: [4, 4], a: a1 }); r.txt('normal', m + 8, ys - 50, { size: 12, sans: true, c: c.dim, a: a1 }); }
      if (a2 > 0) { const [e1, e2] = pts, d1 = [e1[2] - e1[0], ys - e1[1]], d2 = [e2[2] - e2[0], ys - e2[1]]; const den = d1[0] * d2[1] - d1[1] * d2[0], t = ((e2[2] - e1[2]) * d2[1] - 0 * d2[0]) / den, ix = e1[2] + d1[0] * t, iy = ys + d1[1] * t; pts.forEach(([ex, ey, m]) => r.line(m, ys, lerp(m, ix, 1.0), lerp(ys, iy, 1.0), { c: c.yellow, w: 1.6, dash: [6, 5], a: a2 })); r.circle(ix, iy, 8, { c: c.gold, w: 2, dash: [3, 3], a: a2 }); r.line(ix + 12, iy, 780, iy, { c: c.gold, w: 1, dash: [3, 5], a: a2 }); r.txt('where it appears', 790, iy, { size: 14, sans: true, c: c.gold, a: a2 }); r.line(cx + 12, yb - 8, 780, yb - 8, { c: c.gold, w: 1, dash: [3, 5], a: a2 }); r.txt('where it is', 790, yb - 8, { size: 14, sans: true, c: c.gold, a: a2 }); }
    }
  };

  const mirror = {
    say: ['When light reflects from a flat mirror, the angle of incidence equals the angle of reflection. Both are measured from the normal: a line at right angles to the mirror.', 'Rays from the top of an object reflect into your eye. Your brain assumes light travels in straight lines, so it follows the rays back behind the mirror.', 'They seem to come from an image the same size as the object, and as far behind the mirror as the object is in front.', ['The image is virtual: no light really reaches the space behind the mirror, so the image cannot be caught on a screen.', 1]],
    draw(r, S) {
      const c = C(), mx = 500, d = 150 + 40 * Math.sin(S.w * 0.4), ob = [mx - d, 400], ot = [mx - d, 290], it = [mx + d, 290], eyes = [[230, 170], [300, 140]];
      V.head(r, S, 'Reflection in a plane mirror', 'Angle of incidence = angle of reflection');
      r.line(mx, 130, mx, 440, { c: c.blueA, w: 4 }); for (let y = 136; y < 440; y += 14) r.line(mx + 2, y, mx + 12, y - 8, { c: c.dim, w: 1 });
      r.arrow(ob[0], ob[1], ot[0], ot[1], { c: c.orange, w: 3.5, head: 14 }); r.txt('object', ob[0], ob[1] + 22, { size: 14, sans: true, align: 'center', c: c.orange });
      eyes.forEach(([ex, ey], k) => {
        const t = (mx - ex) / (it[0] - ex), py = ey + (it[1] - ey) * t, a = S.at(k === 0 ? 0 : 1, 0.6); if (a <= 0) return;
        ray(r, ot[0], ot[1], mx, py, { a }); ray(r, mx, py, ex, ey, { a }); r.circle(ex, ey, 10, { c: c.ink, w: 2, a }); r.dot(ex - 3, ey, { r: 3, c: c.ink, a });
        if (k === 0) { r.line(mx - 90, py, mx, py, { c: c.dim, w: 1.2, dash: [4, 4], a }); const m2 = (dx, dy) => { const v = Math.atan2(-dy, dx); return v < 0 ? v + 2 * Math.PI : v; }; r.angle(mx, py, 34, Math.PI, m2(ot[0] - mx, ot[1] - py), { c: c.green, w: 2, a }); r.angle(mx, py, 44, Math.PI, m2(ex - mx, ey - py), { c: c.pink, w: 2, a }); r.txt('i', mx - 52, py + (ot[1] > py ? 14 : -14), { size: 16, c: c.green, a }); r.txt('r', mx - 62, py + (ey > py ? 16 : -16), { size: 16, c: c.pink, a }); }
        const a1 = S.at(1, 0.6, 1); if (a1 > 0) r.line(mx, py, it[0], it[1], { c: c.yellow, w: 1.6, dash: [6, 5], a: a1 });
      });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.arrow(it[0], ob[1], it[0], it[1], { c: c.orange, w: 3, head: 13, dash: [6, 5], a: a2 * 0.8 }); r.txt('image', it[0], ob[1] + 22, { size: 14, sans: true, align: 'center', c: c.orange, a: a2 }); r.arrow(ob[0], 425, mx, 425, { c: c.green, w: 1.5, head: 7, both: true, a: a2 }); r.arrow(mx, 425, it[0], 425, { c: c.green, w: 1.5, head: 7, both: true, a: a2 }); r.txt(`${(d / 100).toFixed(2)} m`, (ob[0] + mx) / 2, 445, { size: 13, sans: true, align: 'center', c: c.green, a: a2 }); r.txt(`${(d / 100).toFixed(2)} m`, (mx + it[0]) / 2, 445, { size: 13, sans: true, align: 'center', c: c.green, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('virtual · upright · same size', 760, 160, { size: 16, sans: true, align: 'center', c: c.orange, a: a3 });
    }
  };

  const block = {
    say: ['Shine a ray of light into a glass block. At the surface it changes direction: it refracts.', 'Entering the glass, the light slows down and bends towards the normal. Leaving, it speeds up again and bends away from the normal, coming out parallel to the way it went in.', ['Measure the angles for many rays. The angle of refraction is always smaller than the angle of incidence, but not in a fixed ratio.', 4], 'What stays the same is the ratio of their sines. Sine i over sine r is the same for every ray: it is the refractive index of the glass, about one point five.', ['The refractive index is also the ratio of the speeds of light: three times ten to the eight metres per second in air, divided by two times ten to the eight in glass.', 1]],
    draw(r, S) {
      const c = C(), n = 1.5, top = 190, bot = 330, bx1 = 200, bx2 = 620, P = [330, top];
      const i = S.b < 2 ? 40 * D2R : lerp(10, 70, (Math.sin(S.since(2) * 0.45 - Math.PI / 2) + 1) / 2) * D2R, rr = Math.asin(Math.sin(i) / n);
      V.head(r, S, 'Refraction', 'n = sin i ÷ sin r');
      r.rect(bx1, top, bx2 - bx1, bot - top, { c: c.blueA, w: 2, fill: c.blueE, fa: 0.35 }); r.txt('glass', bx2 - 40, bot - 18, { size: 14, sans: true, c: c.blueA });
      const L = 130, A = [P[0] - L * Math.sin(i), top - L * Math.cos(i)], Q = [P[0] + (bot - top) * Math.tan(rr), bot], E = [Q[0] + 120 * Math.sin(i), bot + 120 * Math.cos(i)];
      r.line(P[0], top - 90, P[0], top + 90, { c: c.dim, w: 1.2, dash: [4, 4] }); r.line(Q[0], bot - 60, Q[0], bot + 80, { c: c.dim, w: 1.2, dash: [4, 4], a: S.at(1, 0.6) });
      ray(r, A[0], A[1], P[0], P[1]); ray(r, P[0], P[1], Q[0], Q[1]); const a1 = S.at(1, 0.6); if (a1 > 0) ray(r, Q[0], Q[1], E[0], E[1], { a: a1 });
      r.angle(P[0], P[1], 40, Math.PI / 2, Math.PI / 2 + i, { c: c.green, w: 2 }); r.txt('i', P[0] - 16, top - 54, { size: 16, c: c.green });
      r.angle(P[0], P[1], 46, -Math.PI / 2, -Math.PI / 2 + rr, { c: c.pink, w: 2 }); r.txt('r', P[0] + 14, top + 60, { size: 16, c: c.pink });
      V.readout(r, 90, 380, [['i', `${(i * R2D).toFixed(0)}°`, '', c.green], ['r', `${(rr * R2D).toFixed(0)}°`, '', c.pink]], { w: 200, a: S.at(2, 0.6) });
      const G = V.graph(r, { x: 680, y: 430, w: 200, h: 220, xr: [0, 0.7], yr: [0, 1], xt: 0.1, yt: 0.2, xtl: 0.2, xl: 'sin r', yl: 'sin i', xfmt: (v) => v.toFixed(1), yfmt: (v) => v.toFixed(1) });
      const a2 = S.at(2, 0.6); if (a2 > 0) { G.draw(a2); G.pts([10, 20, 30, 40, 50, 60, 70].map((d) => [Math.sin(d * D2R) / n, Math.sin(d * D2R)]), { n: 7 * clamp(S.since(2) / 8), c: c.yellow }); G.dot(Math.sin(rr), Math.sin(i), { c: c.red }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { G.curve((u) => n * u, 0, 0.66, { c: c.green, p: S.at(3, 1.4) }); }
      V.eq(r, S, 3, 'n = \\frac{\\sin i}{\\sin r}', 400, 400, { size: 30, box: [190, 76] });
      V.eq(r, S, 4, 'n = \\frac{3.0 \\times 10^8}{2.0 \\times 10^8} = 1.5', 760, 140, { size: 20 });
    }
  };

  const tir = {
    say: ['Now send light the other way, from glass out into air. Aim it at the centre of a semicircular block, so that it only bends at the flat face.', 'It bends away from the normal as it leaves. A weak reflected ray also appears, inside the glass.', ['Increase the angle. At one particular angle, the critical angle, the refracted ray just skims along the surface.', 4], ['Beyond the critical angle no light escapes at all. All of it is reflected back inside the glass: total internal reflection.', 3], ['For glass with a refractive index of one point five, sine c equals one over n, so the critical angle is forty-two degrees.', 1]],
    draw(r, S) {
      const c = C(), n = 1.5, O = [420, 330], R = 190, cAng = Math.asin(1 / n);
      const th = S.b < 2 ? 25 * D2R : S.b < 3 ? lerp(25, cAng * R2D, ease(S.at(2, 4))) * D2R : S.b < 4 ? cAng : lerp(cAng * R2D, 58, ease(S.at(3, 3))) * D2R;
      V.head(r, S, 'Total internal reflection', 'The critical angle');
      const pts = []; for (let k = 0; k <= 40; k++) { const a = Math.PI + (k / 40) * Math.PI; pts.push([O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)]); } r.poly([...pts, [O[0] + R, O[1]]], { c: c.blueA, w: 2, close: true, fill: c.blueE, fa: 0.35 });
      r.line(O[0], O[1] - 220, O[0], O[1] + 120, { c: c.dim, w: 1.2, dash: [4, 4] });
      const src = [O[0] - R * Math.sin(th), O[1] - R * Math.cos(th)]; ray(r, src[0] - 60 * Math.sin(th), src[1] - 60 * Math.cos(th), src[0], src[1], { mid: false }); ray(r, src[0], src[1], O[0], O[1]);
      const sinOut = n * Math.sin(th), refl = clamp(0.08 + 0.92 * Math.pow(clamp((th - 0.6 * cAng) / (0.4 * cAng)), 3));
      if (sinOut < 0.999) { const ph = Math.asin(sinOut), L = 110; ray(r, O[0], O[1], O[0] + L * Math.sin(ph), O[1] + L * Math.cos(ph), { a: S.at(1, 0.6) * (1 - 0.6 * refl) }); }
      else if (sinOut < 1.0005) ray(r, O[0], O[1], O[0] + 200, O[1], { a: S.at(2, 0.6) });
      const rx = O[0] + R * Math.sin(th), ry = O[1] - R * Math.cos(th); ray(r, O[0], O[1], rx, ry, { a: S.b >= 1 ? (sinOut >= 1 ? 1 : 0.25 + 0.6 * refl) : 0, w: sinOut >= 1 ? 3 : 2 });
      r.angle(O[0], O[1], 54, Math.PI / 2, Math.PI / 2 + th, { c: c.green, w: 2 }); r.txt(`${(th * R2D).toFixed(0)}°`, O[0] - 30, O[1] - 76, { size: 15, sans: true, align: 'center', c: c.green });
      V.readout(r, 680, 160, [['angle in glass', `${(th * R2D).toFixed(1)}°`, '', c.green], ['critical angle', `${(cAng * R2D).toFixed(1)}°`, '', c.red]], { w: 240, a: S.at(2, 0.6) });
      const a3 = S.at(3, 0.6); if (a3 > 0 && sinOut >= 1) r.txt('total internal reflection', 790, 290, { size: 16, sans: true, align: 'center', c: c.yellow, a: a3 });
      V.eq(r, S, 4, '\\sin c = \\frac{1}{n} \\Rightarrow c = 42^\\circ', 790, 380, { size: 24, box: [260, 64] });
    }
  };

  const fibre = {
    say: ['An optical fibre is a thin strand of very clear glass. Light inside it strikes the wall at more than the critical angle, so it is totally internally reflected, again and again.', 'The light follows the fibre even round bends, losing very little energy, so it can carry signals for many kilometres.', ['Optical fibres carry telephone calls, cable television and internet data as pulses of light and infrared, and in hospitals they let doctors see inside the body with an endoscope.', 1]],
    draw(r, S) {
      const c = C(), Rf = 420, cx = 480, cy = 600, a0 = -2.4, a1 = -0.75, wd = 34, t = S.w;
      V.head(r, S, 'Optical fibres', 'Light trapped by total internal reflection');
      const P = (s, u) => { const a = lerp(a0, a1, s), rr = Rf + u; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; };
      const outer = [], inner = []; for (let k = 0; k <= 60; k++) { outer.push(P(k / 60, wd / 2)); inner.push(P(k / 60, -wd / 2)); }
      r.poly([...outer, ...inner.reverse()], { c: c.blueA, w: 2, close: true, fill: c.blueE, fa: 0.4 });
      const zz = []; for (let k = 0; k <= 400; k++) { const s = k / 400, q = (s * 22) % 2, u = (q < 1 ? q : 2 - q) * wd - wd / 2; zz.push(P(s, u * 0.85)); }
      r.poly(zz, { c: c.yellow, w: 2, p: S.at(0, 3) });
      const pulse = (t * 0.25) % 1, pk = Math.floor(pulse * 400); for (let j = 0; j < 12; j++) { const k = pk - j; if (k > 0) r.dot(zz[k][0], zz[k][1], { r: 5 - j * 0.35, c: c.yellow, a: 1 - j / 12 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('telecommunications · cable TV · internet', 480, 430, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('endoscopes in medicine', 480, 456, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A ray of light enters a block of plastic. The angle of incidence is forty degrees and the angle of refraction is twenty-five degrees.', ['Find the refractive index of the plastic and its critical angle. Will a ray inside the plastic, meeting the surface at forty-five degrees, escape? Pause and try.', 6], 'n equals sine forty over sine twenty-five: zero point six four three over zero point four two three, one point five two.', 'The critical angle: sine c is one over one point five two, zero point six five eight, so c is forty-one degrees.', ['Forty-five degrees is more than the critical angle, so that ray does not escape: it is totally internally reflected.', 1]],
    draw(r, S) {
      const c = C(), top = 220, P = [300, top], i = 40 * D2R, rr = 25 * D2R;
      V.head(r, S, 'Exam practice', 'Refractive index and critical angle');
      r.rect(120, top, 420, 160, { c: c.purpleA, w: 2, fill: c.purple, fa: 0.25 }); r.line(P[0], top - 90, P[0], top + 120, { c: c.dim, w: 1.2, dash: [4, 4] });
      ray(r, P[0] - 110 * Math.sin(i), top - 110 * Math.cos(i), P[0], top); ray(r, P[0], top, P[0] + 150 * Math.sin(rr), top + 150 * Math.cos(rr));
      r.angle(P[0], P[1], 40, Math.PI / 2, Math.PI / 2 + i, { c: c.green, w: 2 }); r.txt('40°', P[0] - 30, top - 56, { size: 15, sans: true, c: c.green });
      r.angle(P[0], P[1], 46, -Math.PI / 2, -Math.PI / 2 + rr, { c: c.pink, w: 2 }); r.txt('25°', P[0] + 12, top + 64, { size: 15, sans: true, c: c.pink });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'n = \\frac{\\sin 40^\\circ}{\\sin 25^\\circ} = 1.52', 760, 160, { size: 24 });
      V.eq(r, S, 3, '\\sin c = \\frac{1}{1.52} \\Rightarrow c = 41^\\circ', 760, 250, { size: 24 });
      V.eq(r, S, 4, '45^\\circ > 41^\\circ \\Rightarrow \\text{TIR}', 760, 340, { size: 24, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'In reflection, the angle of incidence equals the angle of reflection; a plane mirror gives a virtual image, the same size and as far behind the mirror as the object is in front.', 'Light refracts when its speed changes: towards the normal into a denser medium. n equals sine i over sine r, which is also the ratio of the speeds.', ['Beyond the critical angle, where sine c equals one over n, light is totally internally reflected: the principle of optical fibres.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Reflection and refraction');
      V.eq(r, S, 1, 'i = r', 220, 190, { size: 32, box: [140, 60] });
      V.eq(r, S, 2, 'n = \\frac{\\sin i}{\\sin r} = \\frac{v_{\\text{air}}}{v_{\\text{medium}}}', 560, 200, { size: 28 });
      V.eq(r, S, 3, '\\sin c = \\frac{1}{n}', 400, 330, { size: 32, box: [200, 80], bc: WL.C.green });
    }
  };

  WL.vizDef('gcse-reflection-refraction', {
    hook: [hook], demo: false,
    plan: ['Reflection and images in a plane mirror', 'Refraction and the refractive index', 'The critical angle and total internal reflection', 'Optical fibres'],
    chapters: [['Reflection', [mirror]], ['Refraction', [block]], ['Total internal reflection', [tir, fibre]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
