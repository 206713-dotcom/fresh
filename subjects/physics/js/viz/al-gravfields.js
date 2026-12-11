/* Twistor visual lecture — Cambridge 9702 13: gravitational fields, Newton's law of gravitation, orbits, geostationary satellites, potential. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;
  const GM = 3.98e14, RE = 6.37e6;

  /* Newton's cannon: launches from a mountain top at fractions of circular speed; paths integrated once */
  const CX = 480, CY = 285, RP = 110, R0 = 135, VC = (TAU * R0) / 8, GMp = VC * VC * R0;
  const CANNON = [0.4, 0.6, 0.8, 1.0, 1.06].map((f) => {
    let x = 0, y = -R0, vx = f * VC, vy = 0, turned = 0, last = Math.atan2(y, x); const pts = [[x, y]], dt = 1 / 240;
    for (let i = 0; i < 240 * 20; i++) { const r3 = Math.pow(x * x + y * y, 1.5); vx += (-GMp * x / r3) * dt; vy += (-GMp * y / r3) * dt; x += vx * dt; y += vy * dt; if (i % 4 === 0) pts.push([x, y]); if (Math.hypot(x, y) < RP) break; const an = Math.atan2(y, x); let d = an - last; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; turned += d; last = an; if (Math.abs(turned) >= TAU) break; }   /* stop on landing, or after one full revolution */
    return { f, pts };
  });
  const earth = (r, x, y, R, a = 1) => { const c = C(); r.circle(x, y, R, { fill: c.blue, fa: 0.55, c: c.blueA, w: 2, a }); r.circle(x - R * 0.3, y - R * 0.25, R * 0.35, { fill: c.green, fa: 0.35, stroke: false, a }); r.circle(x + R * 0.35, y + R * 0.3, R * 0.25, { fill: c.green, fa: 0.3, stroke: false, a }); };

  const hook = {
    say: ['Newton imagined a cannon on a very high mountain, firing horizontally. A slow shot falls back to the ground nearby. Faster, and it lands further away, because the Earth curves away beneath it.', ['Fire fast enough, and the ground curves away exactly as fast as the shot falls: it falls forever, all the way round. That is an orbit. The Moon is falling towards the Earth right now, and always missing. This lecture is about the gravitational field that makes this happen.', 1]],
    draw(r, S) {
      const c = C(), show = S.b >= 1 ? 5 : 3, per = 4.2, k = Math.min(Math.floor(S.since(S.b >= 1 ? 1 : 0) / per), show - 1), loc = (S.since(S.b >= 1 ? 1 : 0) % per) / per, idx = S.b >= 1 ? 3 + Math.min(k, 1) : k;
      V.head(r, S, 'Gravitational fields · 9702 13', 'Newton’s cannon');
      earth(r, CX, CY, RP); r.poly([[CX - 14, CY - RP + 2], [CX, CY - R0 - 2], [CX + 14, CY - RP + 2]], { fill: c.greyB, fa: 1, close: true, stroke: false });
      CANNON.forEach((p, i) => { if (i > idx) return; const P = p.pts.map(([x, y]) => [CX + x, CY + y]), n = i === idx ? Math.floor(P.length * (i >= 3 ? Math.min(1, loc * 1.3) : loc)) : P.length; if (n > 1) r.poly(P.slice(0, n), { c: i >= 3 ? c.yellow : c.orange, w: 2, a: i === idx ? 1 : 0.35 }); if (i === idx && n > 0) r.dot(...P[Math.min(n, P.length - 1)], { r: 5, c: c.red }); });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('fast enough: it falls forever — an orbit', 770, 150, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  /* field strength and field lines */
  const field = {
    say: ['A gravitational field is a region where a mass feels a force. The gravitational field strength at a point is the force per unit mass: g equals F over m, in newtons per kilogram.', 'Field lines show the direction of the force on a mass. Around a planet they point radially inwards, spreading apart with distance: the field gets weaker further out.', ['Close to the surface, over a small region, the lines are almost parallel and evenly spaced: the field is nearly uniform, which is why we can treat g as constant for everyday heights.', 1]],
    draw(r, S) {
      const c = C(), X = 300, Y = 290, R = 70, a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Gravitational field strength', 'g = F / m');
      V.eq(r, S, 0, 'g = \\frac{F}{m}', 760, 160, { size: 30 });
      earth(r, X, Y, R);
      if (a1 > 0) for (let k = 0; k < 16; k++) { const q = (k * TAU) / 16, x1 = X + 175 * Math.cos(q), y1 = Y + 175 * Math.sin(q), x2 = X + (R + 6) * Math.cos(q), y2 = Y + (R + 6) * Math.sin(q); r.arrow(x1, y1, x2, y2, { c: c.yellow, w: 1.6, head: 8, a: a1 }); }
      if (a2 > 0) { r.rr(600, 260, 260, 180, 10, { fill: '#0d1118', fa: 0.9, c: c.greyB, w: 1, a: a2 }); r.rect(600, 400, 260, 40, { fill: c.green, fa: 0.4, stroke: false, a: a2 }); for (let k = 0; k < 6; k++) r.arrow(630 + k * 40, 280, 630 + k * 40, 392, { c: c.yellow, w: 1.6, head: 8, a: a2 }); r.txt('near the surface: uniform', 730, 245, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); r.line(X + R * 0.7, Y - R * 0.7, 600, 260, { c: c.greyB, w: 1, dash: [3, 4], a: a2 }); }
    }
  };

  /* Newton's law of gravitation; g = GM/r² */
  const newton = {
    say: ['Newton’s law of gravitation: two point masses attract each other with a force proportional to the product of their masses and inversely proportional to the square of their separation. F equals G m one m two over r squared, with G six point six seven times ten to the minus eleven.', 'A uniform sphere acts as if all its mass were at its centre, so the law works for planets, with r measured centre to centre. Dividing the force on a small mass m by m gives the field strength: g equals G M over r squared.', ['Inverse square: double the distance from the Earth’s centre, and g falls to a quarter, from nine point eight one to about two point four five newtons per kilogram.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 520, y: 430, w: 360, h: 230, xr: [1, 4], yr: [0, 10], xt: 1, yt: 2, xl: 'r / R', yl: 'g / N kg⁻¹', grid: true }), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Newton’s law of gravitation', 'An inverse-square law');
      V.eq(r, S, 0, 'F = \\frac{G m_{1} m_{2}}{r^{2}}', 250, 170, { size: 30 });
      V.eq(r, S, 1, 'g = \\frac{F}{m} = \\frac{GM}{r^{2}}', 250, 270, { size: 28, c: WL.C.yellow });
      G.draw(a1); if (a1 > 0) G.curve((x) => 9.81 / (x * x), 1, 4, { c: c.yellow, w: 3, a: a1 });
      if (a2 > 0) { [[1, 9.81], [2, 2.45], [3, 1.09]].forEach(([x, gg]) => { G.dot(x, gg, { r: 6, c: c.green, a: a2 }); r.txt(gg.toFixed(2), G.X(x) + 10, G.Y(gg) - 12, { size: 13, sans: true, c: c.green, a: a2 }); }); r.txt('double r → g ÷ 4', 250, 380, { size: 16, sans: true, align: 'center', c: c.green, a: a2 }); }
    }
  };

  /* circular orbits: gravity provides the centripetal force */
  const orbits = {
    say: ['For a satellite in a circular orbit, gravity provides the centripetal force: G M m over r squared equals m v squared over r. The satellite’s own mass cancels.', 'So the orbital speed is the square root of G M over r: further out, slower. And with v equals two pi r over T, the period squared is proportional to the radius cubed: Kepler’s third law, derived.', ['Watch the three satellites: the outer one is not just going round a bigger circle, it is moving more slowly too, so its period is much longer.', 1]],
    draw(r, S) {
      const c = C(), X = 300, Y = 290, R = 36, t = S.w;
      V.head(r, S, 'Circular orbits', 'Gravity provides the centripetal force');
      earth(r, X, Y, R);
      [[70, c.yellow], [115, c.green], [165, c.orange]].forEach(([rr, col], i) => { r.circle(X, Y, rr, { c: col, w: 1, a: 0.4 }); const w = 1.4 * Math.pow(70 / rr, 1.5), q = -w * t + i, px = X + rr * Math.cos(q), py = Y + rr * Math.sin(q); r.dot(px, py, { r: 6, c: col }); r.arrow(px, py, px + 34 * Math.sqrt(70 / rr) * Math.sin(q), py - 34 * Math.sqrt(70 / rr) * Math.cos(q), { c: col, w: 2.5, head: 8 }); });
      V.eq(r, S, 0, '\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r}', 700, 160, { size: 24 });
      V.eq(r, S, 1, 'v = \\sqrt{\\frac{GM}{r}}', 700, 240, { size: 24, c: WL.C.yellow });
      V.eq(r, S, 1, 'T^{2} = \\frac{4\\pi^{2}}{GM}\\,r^{3}', 700, 330, { size: 24, c: WL.C.yellow, dl: 2.5 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('further out → slower → much longer period', 700, 410, { size: 15, sans: true, align: 'center', c: c.ink, a: a2 });
    }
  };

  /* the geostationary orbit, seen from above the North Pole */
  const geo = {
    say: ['A geostationary satellite stays above the same point on the Equator, so a dish on the ground can point at it without moving. Seen from above the North Pole, the Earth turns once a day, and so does the satellite.', 'Three conditions: it orbits above the Equator, it moves in the same direction as the Earth rotates, west to east, and its period is twenty-four hours. Only one radius gives that period: about forty-two thousand kilometres from the Earth’s centre, thirty-six thousand above the surface.', ['Satellites in lower orbits go round much faster, and pass overhead several times a day.', 1]],
    draw(r, S) {
      const c = C(), X = 330, Y = 290, R = 26, rg = 172, w = 0.5, q = -w * S.w;
      V.head(r, S, 'Geostationary orbit', 'Above the same point, all day');
      r.circle(X, Y, rg, { c: c.yellow, w: 1, dash: [4, 6] }); earth(r, X, Y, R); r.txt('N', X, Y, { size: 12, sans: true, align: 'center', c: c.ink });
      const gx = X + R * Math.cos(q), gy = Y + R * Math.sin(q), sx = X + rg * Math.cos(q), sy = Y + rg * Math.sin(q); r.dot(gx, gy, { r: 4, c: c.red }); r.line(gx, gy, sx, sy, { c: c.red, w: 1, dash: [3, 4] }); r.rr(sx - 9, sy - 6, 18, 12, 3, { fill: c.yellow, fa: 0.9, stroke: false }); r.line(sx - 16, sy, sx + 16, sy, { c: c.blueA, w: 2 });
      const qL = -3.1 * S.w, lx = X + 60 * Math.cos(qL), ly = Y + 60 * Math.sin(qL); r.circle(X, Y, 60, { c: c.greyD, w: 1 }); r.dot(lx, ly, { r: 4, c: c.greyB }); const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('low orbit: laps the Earth', X + 60, Y + 80, { size: 12, sans: true, c: c.greyB, a: a2 });
      V.readout(r, 620, 160, [['period', '24', 'h', c.yellow], ['plane', 'Equator', ''], ['direction', 'west → east', ''], ['radius', '4.2 × 10⁷', 'm']], { w: 280, a: S.at(1, 0.6) });
      const a1 = S.at(1, 0.6, 1.5); if (a1 > 0) r.txt('height above surface ≈ 3.6 × 10⁷ m', 760, 330, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 });
    }
  };

  /* gravitational potential: φ = −GM/r; its gradient is the field strength */
  const potential = {
    say: ['The gravitational potential at a point is the work done per unit mass in bringing a small test mass from infinity to that point. Gravity attracts, so bringing a mass in releases energy: the work done on it is negative, and so is the potential. Zero is at infinity.', 'For a planet, phi equals minus G M over r. The potential energy of a mass m there is m phi: minus G M m over r. Moving between two points, the change in potential energy is m times the change in potential.', ['The steepness of the potential curve is the field strength: at the surface, the gradient is G M over R squared, nine point eight one. Close to the surface, the curve is almost straight, which is why delta E p equals m g delta h works there.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 420, w: 440, h: 290, xr: [0, 6], yr: [-70, 0], xt: 1, yt: 10, xl: 'r / Earth radii', yl: 'φ / MJ kg⁻¹', grid: true }), ph = (x) => -(GM / (x * RE)) / 1e6, ga = S.at(0, 0.8), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Gravitational potential', 'φ = −GM / r');
      G.draw(ga);
      if (ga > 0) { G.curve(ph, 1, 6, { c: c.blueA, w: 3, a: ga }); G.fill(() => -70, 0, 1, { c: c.blue, fa: 0.15, a: ga }); r.txt('inside the Earth', G.X(0.5), G.Y(-35), { size: 12, sans: true, align: 'center', c: c.greyB, a: ga }); }
      if (a1 > 0) { G.dot(1, ph(1), { r: 6, c: c.yellow, a: a1 }); r.txt('surface: −62.5 MJ kg⁻¹', G.X(1) + 12, G.Y(ph(1)) + 4, { size: 13, sans: true, c: c.yellow, a: a1 }); }
      if (a2 > 0) { const s = ((GM / (RE * RE)) * RE) / 1e6, x0 = 1; r.line(G.X(x0), G.Y(ph(x0)), G.X(x0 + 0.8), G.Y(ph(x0) + 0.8 * s), { c: c.red, w: 2, dash: [6, 4], a: a2 }); r.txt('dashed tangent at the surface:', G.X(2.3), G.Y(-52), { size: 13, sans: true, c: c.red, a: a2 }); r.txt('gradient = g = 9.81 N kg⁻¹', G.X(2.3), G.Y(-52) + 20, { size: 13, sans: true, c: c.red, a: a2 }); }
      V.eq(r, S, 0, '\\phi = -\\frac{GM}{r}', 780, 170, { size: 28 });
      V.eq(r, S, 1, 'E_{p} = -\\frac{GMm}{r}, \\quad \\Delta E_{p} = m\\,\\Delta\\phi', 760, 250, { size: 20, c: WL.C.yellow });
      V.eq(r, S, 2, 'g = \\frac{GM}{r^{2}} = \\text{slope of }\\phi', 760, 330, { size: 20, c: WL.C.red });
    }
  };

  const exam = {
    say: ['An exam-style question. The Earth’s mass is six point zero times ten to the twenty-four kilograms and its radius six point four times ten to the six metres. A geostationary satellite has a period of twenty-four hours.', ['Calculate the radius of its orbit, and its height above the Earth’s surface. Pause and try.', 6], 'Gravity provides the centripetal force, so r cubed equals G M T squared over four pi squared. With T equal to eighty-six thousand four hundred seconds, r cubed is seven point six times ten to the twenty-two, and r is four point two times ten to the seven metres.', ['The height is r minus the Earth’s radius: four point two times ten to the seven, minus six point four times ten to the six: about three point six times ten to the seven metres.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'The geostationary radius');
      r.txt('M = 6.0 × 10²⁴ kg,  R = 6.4 × 10⁶ m,  T = 24 h,  G = 6.67 × 10⁻¹¹ N m² kg⁻²', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(450, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 476, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'r^{3} = \\frac{GMT^{2}}{4\\pi^{2}} = \\frac{6.67\\times10^{-11}\\times6.0\\times10^{24}\\times(86\\,400)^{2}}{4\\pi^{2}} = 7.6\\times10^{22}\\ \\text{m}^{3}', 480, 270, { size: 18 });
      V.eq(r, S, 2, 'r = 4.2\\times10^{7}\\ \\text{m}', 480, 340, { size: 22, dl: 2.5 });
      V.eq(r, S, 3, 'h = 4.2\\times10^{7} - 6.4\\times10^{6} = 3.6\\times10^{7}\\ \\text{m}', 480, 410, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Field strength is force per unit mass. Newton’s law: F equals G m one m two over r squared; for a planet, g equals G M over r squared, nearly uniform close to the surface.', 'In a circular orbit, gravity provides the centripetal force: v equals root G M over r, and T squared is proportional to r cubed. Geostationary: equatorial, west to east, twenty-four hours.', ['Potential is the work done per unit mass bringing a mass from infinity: phi equals minus G M over r, and E p equals minus G M m over r.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Gravitational fields');
      V.eq(r, S, 1, 'F = \\frac{Gm_{1}m_{2}}{r^{2}} \\qquad g = \\frac{GM}{r^{2}}', 480, 180, { size: 26 });
      V.eq(r, S, 2, '\\frac{GMm}{r^{2}} = \\frac{mv^{2}}{r} \\Rightarrow T^{2} \\propto r^{3}', 480, 280, { size: 24 });
      V.eq(r, S, 3, '\\phi = -\\frac{GM}{r} \\qquad E_{p} = -\\frac{GMm}{r}', 480, 380, { size: 26, box: [440, 90], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-gravfields', {
    hook: [hook], demo: false,
    plan: ['Field strength and field lines', 'Newton’s law of gravitation', 'Orbits and geostationary satellites', 'Gravitational potential'],
    chapters: [['The field', [field, newton]], ['Orbits', [orbits, geo]], ['Potential', [potential]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
