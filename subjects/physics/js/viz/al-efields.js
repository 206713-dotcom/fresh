/* Twistor visual lecture — Cambridge 9702 18: electric fields, uniform fields, Coulomb's law, field and potential of a point charge. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2, K = 8.99e9;

  /* field lines of point charges [x, y, q] (px), traced with RK2 from the positive charges; precomputed */
  const trace = (charges, n = 16, max = 900, lim = null) => {
    const E = (x, y) => { let ex = 0, ey = 0; charges.forEach(([cx, cy, q]) => { const dx = x - cx, dy = y - cy, r2 = dx * dx + dy * dy, r3 = Math.pow(r2, 1.5) + 1e-6; ex += (q * dx) / r3; ey += (q * dy) / r3; }); return [ex, ey]; };
    const out = [];
    charges.filter((ch) => ch[2] > 0).forEach(([cx, cy]) => { for (let k = 0; k < n; k++) { const a = (k / n) * TAU + 0.1; let x = cx + 12 * Math.cos(a), y = cy + 12 * Math.sin(a); const pts = [[x, y]]; for (let i = 0; i < max; i++) { let [ex, ey] = E(x, y), m = Math.hypot(ex, ey) || 1; const hx = x + (2.5 * ex) / m, hy = y + (2.5 * ey) / m; [ex, ey] = E(hx, hy); m = Math.hypot(ex, ey) || 1; x += (5 * ex) / m; y += (5 * ey) / m; pts.push([x, y]); if (x < 0 || x > 960 || y < 105 || y > 470) break; if (lim && Math.hypot(x - lim[0], y - lim[1]) > lim[2]) break; if (charges.some(([qx, qy, q]) => q < 0 && Math.hypot(x - qx, y - qy) < 10)) break; } out.push(pts); } });
    return out;
  };
  const DIPOLE = trace([[340, 290, 1], [620, 290, -1]], 16, 900, [480, 290, 250]);
  const LONE = trace([[480, 290, 1]], 20, 900, [480, 290, 190]);
  const charge = (r, x, y, q, o = {}) => { const c = C(), col = q > 0 ? c.red : c.blue; r.circle(x, y, o.R || 14, { fill: col, fa: 0.75, c: col, w: 2, a: o.a }); r.txt(q > 0 ? '+' : '−', x, y + 1, { size: 18, sans: true, align: 'center', c: c.ink, a: o.a }); };
  /* arrowheads along a polyline, every 'step' points */
  const heads = (r, pts, col, a = 1, step = 30) => { for (let i = step; i < pts.length - 2; i += step) { const [x1, y1] = pts[i - 1], [x2, y2] = pts[i + 1], an = Math.atan2(y2 - y1, x2 - x1), [x, y] = pts[i]; r.poly([[x + 6 * Math.cos(an), y + 6 * Math.sin(an)], [x - 5 * Math.cos(an) - 4 * Math.sin(an), y - 5 * Math.sin(an) + 4 * Math.cos(an)], [x - 5 * Math.cos(an) + 4 * Math.sin(an), y - 5 * Math.sin(an) - 4 * Math.cos(an)]], { fill: col, fa: a, close: true, stroke: false }); } };

  const hook = {
    say: ['An inkjet printer fires tiny droplets of ink, each given a precise electric charge. As they fly between two charged plates, each is steered sideways by exactly the right amount, to land on the right spot.', ['The plates create an electric field: a region where a charge feels a force. This lecture describes electric fields, uniform and radial, and the potential energy stored in them.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 2.4;
      V.head(r, S, 'Electric fields · 9702 18', 'Steering ink with charge');
      r.rect(300, 180, 260, 10, { fill: c.red, fa: 0.8, stroke: false }); r.rect(300, 330, 260, 10, { fill: c.blue, fa: 0.8, stroke: false }); r.txt('+', 290, 186, { size: 16, sans: true, align: 'right', c: c.red }); r.txt('−', 290, 336, { size: 16, sans: true, align: 'right', c: c.blue });
      for (let k = 0; k < 6; k++) r.arrow(330 + k * 42, 196, 330 + k * 42, 322, { c: c.yellow, w: 1, head: 6, a: 0.4 });
      [0, 0.6, 1.2, 1.8].forEach((t0, i) => { const tt = (t - t0 + 2.4) % 2.4, x = 120 + 300 * tt, q = [0.5, 1, -0.6, -1][i], k = 0.0006 * q, y = 260 + (x > 300 ? k * Math.pow(Math.min(x, 560) - 300, 2) + (x > 560 ? 2 * k * 260 * (x - 560) : 0) : 0); if (x < 760) r.dot(x, y, { r: 5, c: q > 0 ? c.red : c.blueA }); });   /* field points down (+ plate on top): positive drops deflect down, negative up */
      r.rect(760, 160, 14, 280, { fill: c.greyB, fa: 0.6, stroke: false }); r.txt('paper', 767, 460, { size: 12, sans: true, align: 'center', c: c.greyB });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('charged droplets: more charge, more deflection', 480, 455, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* field strength and field lines */
  const lines = {
    say: ['The electric field strength at a point is the force per unit positive charge placed there: E equals F over q, in newtons per coulomb. A charge q in a field E feels a force q E: along the field for a positive charge, against it for a negative one.', 'Field lines show the direction of the force on a positive charge: out of positive charges, into negative ones. Around a single point charge they spread out radially; where they crowd together, the field is strong.', ['Between a positive and a negative charge, the lines curve from one to the other. They never cross, because the field at a point has only one direction.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), lone = S.b < 2;
      V.head(r, S, 'Electric field strength', 'E = F / q');
      V.eq(r, S, 0, 'E = \\frac{F}{q}', 820, 160, { size: 30 });
      if (lone && a1 > 0) { LONE.forEach((p) => { r.poly(p, { c: c.yellow, w: 1.5, a: a1 }); heads(r, p, c.yellow, a1, 25); }); charge(r, 480, 290, 1, { a: a1 }); }
      if (a2 > 0) { DIPOLE.forEach((p) => { r.poly(p, { c: c.yellow, w: 1.5, a: a2 }); heads(r, p, c.yellow, a2, 30); }); charge(r, 340, 290, 1, { a: a2 }); charge(r, 620, 290, -1, { a: a2 }); }
      if (S.b === 0) { charge(r, 300, 290, 1); r.circle(560, 290, 8, { fill: c.red, fa: 0.6, c: c.red, w: 1.5 }); r.txt('+q', 560, 266, { size: 13, sans: true, align: 'center', c: c.red }); V.force(r, 572, 290, 1, 0, 70, 'F', { c: c.yellow, w: 3 }); }
    }
  };

  /* uniform field between plates: E = V/d; a charged particle follows a parabola */
  const uniform = {
    say: ['Between two parallel plates with a potential difference V across a gap d, the field is uniform: the same strength and direction everywhere, apart from near the edges. E equals V over d, which gives a second unit for field strength: volts per metre.', 'A charged particle in a uniform field feels a constant force, so it has a constant acceleration, exactly like a projectile in gravity. Fired in between the plates at right angles to the field, an electron curves towards the positive plate along a parabola.', ['Its horizontal velocity stays the same; only its vertical velocity changes. Everything from projectile motion applies, with q E over m in place of g.', 1]],
    draw(r, S) {
      const c = C(), y1 = 170, y2 = 390, xL = 240, xR = 720, a1 = S.at(1, 0.6), tt = S.b >= 1 ? (S.since(1) * 0.45) % 1.3 : 0;
      V.head(r, S, 'Uniform fields', 'E = V / d');
      r.rect(xL, y1 - 10, xR - xL, 10, { fill: c.red, fa: 0.8, stroke: false }); r.rect(xL, y2, xR - xL, 10, { fill: c.blue, fa: 0.8, stroke: false }); r.txt('+ V', xL - 14, y1 - 4, { size: 15, sans: true, align: 'right', c: c.red }); r.txt('0 V', xL - 14, y2 + 6, { size: 15, sans: true, align: 'right', c: c.blue });
      for (let k = 0; k < 9; k++) r.arrow(xL + 30 + k * 55, y1 + 8, xL + 30 + k * 55, y2 - 6, { c: c.yellow, w: 1.2, head: 7, a: 0.55 });
      r.arrow(xR + 30, y1, xR + 30, y2, { c: c.greyB, w: 1.5, head: 7, both: true }); r.txt('d', xR + 42, (y1 + y2) / 2, { size: 16, c: c.greyB });
      V.eq(r, S, 0, 'E = \\frac{V}{d}', 830, 150, { size: 26, c: WL.C.yellow });
      if (a1 > 0) { const path = []; let last = null; for (let s = 0; s <= tt; s += 0.01) { const x = 120 + 600 * s, xi = Math.max(0, Math.min(x, xR) - xL), y = (y1 + y2) / 2 - 0.0004 * xi * xi - (x > xR ? 2 * 0.0004 * (xR - xL) * (x - xR) : 0); path.push([x, y]); last = [x, y]; } if (path.length > 1) r.poly(path, { c: c.blueA, w: 2.5, a: a1 }); if (last && last[1] > y1) { r.dot(last[0], last[1], { r: 6, c: c.blueA, a: a1 }); if (last[0] > xL && last[0] < xR) V.force(r, last[0], last[1] - 10, 0, -1, 40, 'F = eE', { c: c.green, size: 13, w: 2.5, a: a1 }); } r.txt('electron', 120, (y1 + y2) / 2 + 26, { size: 13, sans: true, c: c.blueA, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('a = eE / m, constant: a parabola, like a projectile', 480, 455, { size: 15, sans: true, align: 'center', c: c.ink, a: a2 });
    }
  };

  /* Coulomb's law and the field of a point charge */
  const coulomb = {
    say: ['Between two point charges, the force is proportional to the product of the charges and inversely proportional to the square of their separation: Coulomb’s law. F equals Q one Q two over four pi epsilon nought r squared, where epsilon nought is the permittivity of free space.', 'Like charges repel; unlike charges attract. A charged sphere acts, outside itself, as if all its charge were at its centre.', ['Dividing by a small test charge gives the field of a point charge: E equals Q over four pi epsilon nought r squared, an inverse-square field, just like gravity, except that it can push as well as pull.', 1]],
    draw(r, S) {
      const c = C(), sep = 200 + 80 * Math.sin(S.w * 0.6), F = 5 * Math.pow(200 / sep, 2), G = V.graph(r, { x: 560, y: 430, w: 330, h: 220, xr: [0.5, 3], yr: [0, 4], xl: 'r', yl: 'F or E', grid: false }), a2 = S.at(2, 0.6);
      V.head(r, S, 'Coulomb’s law', 'F = Q₁Q₂ / 4πε₀r²');
      V.eq(r, S, 0, 'F = \\frac{Q_{1}Q_{2}}{4\\pi\\varepsilon_{0}r^{2}}', 260, 160, { size: 26 });
      const x1 = 260 - sep / 2, x2 = 260 + sep / 2, y = 300; charge(r, x1, y, 1); charge(r, x2, y, S.b >= 1 && Math.floor(S.w / 3) % 2 ? -1 : 1);
      const rep = !(S.b >= 1 && Math.floor(S.w / 3) % 2); V.force(r, x1 + (rep ? -16 : 16), y, rep ? -1 : 1, 0, 8 * F, '', { c: c.yellow, w: 3 }); V.force(r, x2 + (rep ? 16 : -16), y, rep ? 1 : -1, 0, 8 * F, '', { c: c.yellow, w: 3 }); r.txt(rep ? 'like charges repel' : 'unlike charges attract', 260, 370, { size: 15, sans: true, align: 'center', c: c.yellow });
      G.draw(1); G.curve((x) => 1 / (x * x), 0.5, 3, { c: c.yellow, w: 3 }); G.dot((sep / 200) * 1, 1 / Math.pow(sep / 200, 2), { r: 6, c: c.green });
      V.eq(r, S, 2, 'E = \\frac{Q}{4\\pi\\varepsilon_{0}r^{2}}', 260, 430, { size: 24, c: WL.C.yellow });
      void a2;
    }
  };

  /* electric potential: V = Q/4πε₀r; equipotentials; E = −dV/dr */
  const potential = {
    say: ['The electric potential at a point is the work done per unit positive charge in bringing a small test charge from infinity to that point. Near a positive charge you must push against the repulsion, so the potential is positive: V equals Q over four pi epsilon nought r.', 'Points at the same potential form equipotential surfaces: around a point charge, spheres. Field lines always cross equipotentials at right angles, and no work is done moving a charge along an equipotential.', ['The field strength is the negative of the potential gradient: E equals minus d V by d r. Where the potential falls steeply, the field is strong. The potential energy of a charge q at distance r from Q is Q q over four pi epsilon nought r.', 1]],
    draw(r, S) {
      const c = C(), X = 260, Y = 290, a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), G = V.graph(r, { x: 560, y: 430, w: 330, h: 230, xr: [0, 3], yr: [0, 4], xl: 'r', yl: 'V', grid: false });
      V.head(r, S, 'Electric potential', 'V = Q / 4πε₀r');
      charge(r, X, Y, 1); for (let k = 0; k < 12; k++) { const q = (k / 12) * TAU; r.arrow(X + 18 * Math.cos(q), Y + 18 * Math.sin(q), X + 170 * Math.cos(q), Y + 170 * Math.sin(q), { c: c.yellow, w: 1.2, head: 7, a: 0.5 }); }
      if (a1 > 0) [4, 2, 4 / 3, 1].forEach((v, i) => { const R = 40 / (v / 4); r.circle(X, Y, R, { c: c.green, w: 1.5, dash: [5, 4], a: a1 }); r.txt(`${(v * 25).toFixed(0)} V`, X + R * 0.72 + 4, Y - R * 0.72 - 4, { size: 12, sans: true, c: c.green, a: a1 }); });
      G.draw(1); G.curve((x) => Math.min(4, 1 / x), 0.25, 3, { c: c.green, w: 3 });
      if (a2 > 0) { const x0 = 0.8, s = -1 / (x0 * x0); r.line(G.X(x0 - 0.4), G.Y(1 / x0 - 0.4 * s), G.X(x0 + 0.6), G.Y(1 / x0 + 0.6 * s), { c: c.red, w: 2, dash: [6, 4], a: a2 }); r.txt('E = −dV/dr', G.X(1.5), G.Y(2.2), { size: 15, sans: true, c: c.red, a: a2 }); }
      V.eq(r, S, 0, 'V = \\frac{Q}{4\\pi\\varepsilon_{0}r}', 720, 150, { size: 24, c: WL.C.green });
      V.eq(r, S, 2, 'E_{p} = \\frac{Qq}{4\\pi\\varepsilon_{0}r}', 730, 226, { size: 20 });
    }
  };

  const exam = {
    say: ['An exam-style question. Two parallel plates four point zero centimetres apart have a potential difference of two hundred volts between them. An electron moves between them.', ['Calculate the electric field strength, the force on the electron, and its acceleration. Pause and try.', 6], 'E equals V over d: two hundred over point zero four, five point zero times ten to the three volts per metre. The force is e E: one point six times ten to the minus nineteen times five thousand, eight point zero times ten to the minus sixteen newtons.', ['The acceleration is F over m: eight point zero times ten to the minus sixteen over nine point one one times ten to the minus thirty-one: eight point eight times ten to the fourteen metres per second squared. Gravity, by comparison, is utterly negligible.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'An electron between plates');
      r.txt('d = 4.0 cm,  V = 200 V,  e = 1.60 × 10⁻¹⁹ C,  mₑ = 9.11 × 10⁻³¹ kg', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'E = \\frac{V}{d} = \\frac{200}{0.040} = 5.0\\times10^{3}\\ \\text{V m}^{-1}', 480, 265, { size: 20 });
      V.eq(r, S, 2, 'F = eE = 8.0\\times10^{-16}\\ \\text{N}', 480, 325, { size: 20, dl: 3 });
      V.eq(r, S, 3, 'a = \\frac{F}{m} = \\frac{8.0\\times10^{-16}}{9.11\\times10^{-31}} = 8.8\\times10^{14}\\ \\text{m s}^{-2}', 480, 400, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Electric field strength is force per unit positive charge: E equals F over q. Between parallel plates the field is uniform, E equals V over d, and charged particles follow parabolas.', 'For point charges: Coulomb’s law, F equals Q one Q two over four pi epsilon nought r squared, and E equals Q over four pi epsilon nought r squared.', ['Potential is work per unit positive charge from infinity: V equals Q over four pi epsilon nought r, and E is minus the potential gradient.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Electric fields');
      V.eq(r, S, 1, 'E = \\frac{F}{q} \\qquad E = \\frac{V}{d}', 480, 180, { size: 26 });
      V.eq(r, S, 2, 'F = \\frac{Q_{1}Q_{2}}{4\\pi\\varepsilon_{0}r^{2}} \\qquad E = \\frac{Q}{4\\pi\\varepsilon_{0}r^{2}}', 480, 280, { size: 24 });
      V.eq(r, S, 3, 'V = \\frac{Q}{4\\pi\\varepsilon_{0}r} \\qquad E = -\\frac{dV}{dr}', 480, 385, { size: 24, box: [440, 90], c: WL.C.yellow });
      void c;
    }
  };

  WL.vizDef('al-efields', {
    hook: [hook], demo: false,
    plan: ['Field strength and field lines', 'Uniform fields between plates', 'Coulomb’s law and point charges', 'Electric potential'],
    chapters: [['The electric field', [lines, uniform]], ['Point charges', [coulomb, potential]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
