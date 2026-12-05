/* Twistor visual lecture — Cambridge 9702 20.1–20.4: magnetic fields, F = BIL sinθ, F = BQv sinθ, circular orbits, velocity selection, the Hall effect, fields of currents and forces between wires. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;

  /* a wire carrying current out of (⊙) or into (×) the page */
  const wire = (r, x, y, out, o = {}) => { const c = C(), a = o.a == null ? 1 : o.a; r.circle(x, y, 13, { fill: c.orange, fa: 0.35, c: c.orange, w: 2, a }); if (out) r.dot(x, y, { r: 3.5, c: c.ink, a }); else { r.line(x - 6, y - 6, x + 6, y + 6, { c: c.ink, w: 2, a }); r.line(x - 6, y + 6, x + 6, y - 6, { c: c.ink, w: 2, a }); } };
  /* concentric field circles around a wire, with arrowheads (anticlockwise for current out of the page) */
  const rings = (r, x, y, out, radii, o = {}) => { const c = C(), a = o.a == null ? 1 : o.a, col = o.c || c.blueA; radii.forEach((R) => { r.circle(x, y, R, { c: col, w: 1.4, a }); const an = -Math.PI / 2, px = x + R * Math.cos(an), py = y + R * Math.sin(an), d = out ? -1 : 1; r.poly([[px + d * 7, py], [px - d * 3, py - 5], [px - d * 3, py + 5]], { fill: col, fa: a, close: true, stroke: false }); }); };

  const hook = {
    say: ['In a fine-beam tube, a beam of electrons glows as it passes through a trace of gas. Switch on a magnetic field, and the straight beam curls into a perfect circle.', ['A magnetic field pushes on moving charges, always at right angles to their motion: so it changes their direction but never their speed. This lecture is about that force, on charges and on currents, and the fields that currents themselves create.', 1]],
    draw(r, S) {
      const c = C(), on = S.b >= 1 || (S.w % 6) > 3, cx = 480, cy = 300, R = 120;
      V.head(r, S, 'Magnetic fields · 9702 20', 'An electron beam bent into a circle');
      r.circle(cx, cy, 190, { c: c.greyD, w: 2, fill: '#0f1622', fa: 0.6 }); if (on) V.bfield(r, cx - 170, cy - 170, 340, 340, { out: true, gap: 48, a: 0.5 });
      const gx = cx, gy = cy + R; r.rect(gx - 30, gy - 6, 30, 12, { fill: c.greyB, fa: 1, stroke: false }); r.txt('electron gun', gx - 15, gy + 26, { size: 12, sans: true, align: 'center', c: c.greyB });
      if (on) { const pts = []; for (let k = 0; k <= 80; k++) { const q = Math.PI / 2 - (k / 80) * TAU; pts.push([cx + R * Math.cos(q), cy + R * Math.sin(q)]); } r.poly(pts, { c: c.blueA, w: 4, a: 0.8 }); r.glow(cx, cy - R, 30, c.blueA, 0.2); } else { r.line(gx, gy, gx + 180, gy, { c: c.blueA, w: 4, a: 0.8 }); }
      r.txt(on ? 'B field on: a circle' : 'B field off: straight', 790, 170, { size: 15, sans: true, align: 'center', c: on ? c.yellow : c.greyB });
    }
  };

  /* fields of currents: wire, flat coil, solenoid */
  const patterns = {
    say: ['Magnetic fields are produced by moving charges: by currents, and by permanent magnets. Around a long straight wire the field lines are circles centred on the wire. Grip the wire with your right hand, thumb along the current: your fingers curl the way the field goes.', 'A flat circular coil concentrates the field through its centre. A long solenoid gives a strong, uniform field inside, with straight, evenly spaced lines, and outside a field like a bar magnet’s.', ['Put an iron core inside the solenoid and the field becomes hundreds of times stronger: the iron is magnetised and adds its own field.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      V.head(r, S, 'Fields of currents', 'Wire, coil, solenoid');
      wire(r, 180, 290, true); rings(r, 180, 290, true, [36, 64, 96, 132]); r.txt('long straight wire (current out of page)', 180, 450, { size: 13, sans: true, align: 'center', c: c.greyB });
      if (a1 > 0) {
        r.rect(470, 210, 240, 160, { c: c.orange, w: 1, a: a1 * 0.4 }); for (let k = 0; k < 7; k++) { wire(r, 490 + k * 33, 210, true, { a: a1 }); wire(r, 490 + k * 33, 370, false, { a: a1 }); }
        for (let k = 0; k < 4; k++) { const y = 240 + k * 34; r.arrow(450, y, 740, y, { c: c.blueA, w: 1.6, head: 8, a: a1 }); }
        r.txt('solenoid: uniform field inside', 590, 450, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 });
      }
      if (a2 > 0) { r.rect(480, 262, 220, 56, { fill: c.greyB, fa: 0.25, c: c.greyB, w: 1, a: a2 }); r.txt('iron core: field ×100s', 590, 290, { size: 14, sans: true, align: 'center', c: c.ink, a: a2 }); }
    }
  };

  /* force on a current: F = BIL sinθ, Fleming's left-hand rule; defines the tesla. Side view: B to the right, the wire turns in the page, F is into or out of the page */
  const force = {
    say: ['A wire carrying a current across a magnetic field feels a force. Its size is F equals B I L sin theta, where theta is the angle between the wire and the field. Turn the wire to lie along the field, and the force vanishes; at right angles, it is largest.', 'The force is at right angles to both the field and the current. Here the field points to the right and the current flows up the page, so the force points into the page. Fleming’s left-hand rule: First finger along the Field, seCond finger along the Current, thuMb gives the Motion.', ['This defines magnetic flux density, B: the force per unit current per unit length on a wire at right angles to the field. Its unit is the tesla: one newton per ampere per metre.', 1]],
    draw(r, S) {
      const c = C(), th = S.b >= 1 ? Math.PI / 2 : lerp(0.02, Math.PI / 2, (Math.sin(S.w * 0.6) + 1) / 2), X = 300, Y = 290, L = 200, F = Math.sin(th), dir = [Math.cos(th), -Math.sin(th)];
      V.head(r, S, 'Force on a current', 'F = BIL sin θ');
      for (let k = 0; k < 6; k++) { const y = 160 + k * 52; r.arrow(100, y, 500, y, { c: c.blueA, w: 1.2, head: 8, a: 0.55 }); } r.txt('B', 512, 160, { size: 16, c: c.blueA });
      r.line(X - (L / 2) * dir[0], Y - (L / 2) * dir[1], X + (L / 2) * dir[0], Y + (L / 2) * dir[1], { c: c.orange, w: 5 }); r.arrow(X + 30 * dir[0], Y + 30 * dir[1], X + 80 * dir[0], Y + 80 * dir[1], { c: c.ink, w: 2, head: 9 }); r.txt('I', X + 92 * dir[0] + 8, Y + 92 * dir[1], { size: 15, c: c.ink });
      if (th > 0.08 && th < 1.5) { r.angle(X, Y, 44, 0, th, { c: c.ink, w: 1.5 }); r.txt('θ', X + 54 * Math.cos(th / 2), Y - 54 * Math.sin(th / 2), { size: 15, c: c.ink }); }
      const R = 6 + 22 * F; if (F > 0.03) { r.circle(X, Y, R, { fill: c.green, fa: 0.25, c: c.green, w: 2.5 }); r.line(X - R * 0.6, Y - R * 0.6, X + R * 0.6, Y + R * 0.6, { c: c.green, w: 2.5 }); r.line(X - R * 0.6, Y + R * 0.6, X + R * 0.6, Y - R * 0.6, { c: c.green, w: 2.5 }); r.txt('F into the page', X + 40, Y + 40, { size: 13, sans: true, c: c.green }); }
      V.readout(r, 600, 150, [['angle θ to field', ((th * 180) / Math.PI).toFixed(0), '°'], ['F / F_max = sin θ', F.toFixed(2), '', c.green]], { w: 260 });
      V.eq(r, S, 0, 'F = BIL\\sin\\theta', 730, 280, { size: 26, c: WL.C.yellow });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('left hand: First = Field, seCond = Current, thuMb = Motion', 730, 340, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 });
      V.eq(r, S, 2, 'B = \\frac{F}{IL} \\quad (1\\ \\text{T} = 1\\ \\text{N A}^{-1}\\text{m}^{-1})', 730, 410, { size: 18 });
    }
  };

  /* force on a moving charge: F = BQv; circular orbits r = mv/BQ */
  const charges = {
    say: ['A current is moving charge, so a single charged particle moving through a field feels a force too: F equals B Q v sin theta. For a negative particle like an electron, the force is the opposite way to a positive one.', 'Moving at right angles to a uniform field, the force is always perpendicular to the velocity: it provides a centripetal force, and the particle moves in a circle. B Q v equals m v squared over r, so the radius is m v over B Q.', ['Faster or heavier particles curve less; stronger fields or larger charges curve more. Mass spectrometers use exactly this to separate isotopes.', 1]],
    draw(r, S) {
      const c = C(), cx = 300, cy = 290, a1 = S.at(1, 0.6), t = S.w;
      V.head(r, S, 'Force on a moving charge', 'F = BQv sin θ');
      V.bfield(r, 80, 130, 460, 320, { out: true, gap: 52, a: 0.5 }); r.txt('B out of the page', 310, 465, { size: 13, sans: true, align: 'center', c: c.blueA });
      /* B out of the page: positive charges go round clockwise on screen, negative anticlockwise; same speed for all, so ω = v/r */
      [[70, c.red, 1], [110, c.orange, 1], [90, c.blueA, -1]].forEach(([R, col, sgn], i) => { if (i > 0 && a1 <= 0) return; const a = i === 0 ? 1 : a1, w = (i === 1 ? 1.9 : 1.2) * (90 / R), q = sgn * w * t, center = [cx, cy - (i === 1 ? 20 : 0)]; r.circle(center[0], center[1], R, { c: col, w: 1, dash: [4, 4], a: 0.5 * a }); const px = center[0] + R * Math.cos(q), py = center[1] + R * Math.sin(q), vx = -sgn * Math.sin(q), vy = sgn * Math.cos(q); r.dot(px, py, { r: 6, c: col, a }); r.arrow(px, py, px + 30 * vx, py + 30 * vy, { c: col, w: 2, head: 7, a }); V.force(r, px, py, center[0] - px, center[1] - py, 26, '', { c: c.green, w: 2.5, a }); });
      if (a1 > 0) { r.txt('positive', 640, 200, { size: 14, sans: true, c: c.red, a: a1 }); r.txt('faster (bigger r)', 640, 226, { size: 14, sans: true, c: c.orange, a: a1 }); r.txt('negative: curves the other way', 640, 252, { size: 14, sans: true, c: c.blueA, a: a1 }); }
      V.eq(r, S, 1, 'BQv = \\frac{mv^{2}}{r} \\Rightarrow r = \\frac{mv}{BQ}', 740, 340, { size: 22, c: WL.C.yellow });
      V.eq(r, S, 0, 'F = BQv\\sin\\theta', 740, 150, { size: 22 });
    }
  };

  /* velocity selector: crossed E and B fields pass only v = E/B */
  const selector = {
    say: ['Combine an electric field and a magnetic field at right angles. A positive ion moving between the plates is pushed down by the electric field with force Q E, and up by the magnetic field with force B Q v.', 'Only for one speed do the two forces balance: Q E equals B Q v, so v equals E over B. Ions at exactly that speed fly straight through the slit. Slower ions are bent towards the plate; faster ones the other way.', ['Notice the charge cancels: the selector picks a speed, whatever the charge or mass of the particles.', 1]],
    draw(r, S) {
      const c = C(), y1 = 200, y2 = 380, xL = 240, xR = 720, ym = (y1 + y2) / 2, t = (S.w * 0.5) % 1.4, a1 = S.at(1, 0.6);
      V.head(r, S, 'Velocity selection', 'Crossed E and B: v = E/B');
      r.rect(xL, y1 - 10, xR - xL, 10, { fill: c.red, fa: 0.8, stroke: false }); r.rect(xL, y2, xR - xL, 10, { fill: c.blue, fa: 0.8, stroke: false }); V.bfield(r, xL, y1, xR - xL, y2 - y1, { gap: 46, a: 0.45 });
      r.rect(xR + 40, y1, 8, ym - 12 - y1, { fill: c.greyB, fa: 1, stroke: false }); r.rect(xR + 40, ym + 12, 8, y2 - ym - 12, { fill: c.greyB, fa: 1, stroke: false }); r.txt('slit', xR + 44, y2 + 26, { size: 12, sans: true, align: 'center', c: c.greyB });
      [[1, c.green, 'v = E/B'], [0.7, c.orange, 'slower'], [1.35, c.purpleA || c.purple, 'faster']].forEach(([f, col, lab], i) => { if (i > 0 && a1 <= 0) return; const a = i === 0 ? 1 : a1, pts = []; for (let s = 0; s <= t; s += 0.01) { const x = 120 + 600 * s * 1, xi = Math.max(0, Math.min(x, xR) - xL), k = 0.0006 * (f - 1) / f, y = ym - k * xi * xi * (f > 1 ? 1 : 1); pts.push([x, y]); } if (pts.length > 1) r.poly(pts, { c: col, w: 2.5, a }); const lp = pts[pts.length - 1]; if (lp) r.dot(lp[0], lp[1], { r: 5, c: col, a }); r.txt(lab, 120, ym + 30 + i * 22, { size: 13, sans: true, c: col, a }); });
      V.force(r, 330, ym - 14, 0, -1, 44, 'BQv', { c: c.yellow, w: 2.5, size: 13 }); V.force(r, 330, ym + 14, 0, 1, 44, 'QE', { c: c.red, w: 2.5, size: 13 });
      V.eq(r, S, 1, 'QE = BQv \\Rightarrow v = \\frac{E}{B}', 480, 455, { size: 22, c: WL.C.yellow });
    }
  };

  /* the Hall effect: V_H = BI/(ntq) */
  const hall = {
    say: ['Pass a current through a thin slice of conductor in a magnetic field. The moving charge carriers are pushed sideways, so charge builds up on one edge, leaving the opposite edge with the opposite charge. A small voltage appears across the slice: the Hall voltage.', 'The build-up stops when the electric force from that voltage balances the magnetic force on each carrier: q times V H over d equals B q v. Using I equals n A v q, with A equal to d t, the Hall voltage is B I over n t q.', ['V H is proportional to B, so a Hall probe, a thin slice of semiconductor, measures magnetic flux density. Semiconductors are used because their small n gives a much larger Hall voltage than a metal would.', 1]],
    draw(r, S) {
      const c = C(), X = 140, Y = 200, W = 420, H = 160, t = S.w, build = clamp(S.since(0) / 3), a1 = S.at(1, 0.6);
      V.head(r, S, 'The Hall effect', 'V_H = BI / ntq');
      r.rect(X, Y, W, H, { fill: c.greyD, fa: 0.6, c: c.greyB, w: 2 }); V.bfield(r, X, Y, W, H, { gap: 46, a: 0.35 }); r.txt('B into the slice', X, Y + H + 34, { size: 13, sans: true, c: c.blueA });
      r.arrow(X - 70, Y + H / 2, X - 10, Y + H / 2, { c: c.ink, w: 2.5, head: 9 }); r.txt('I', X - 40, Y + H / 2 - 16, { size: 15, c: c.ink });
      for (let i = 0; i < 26; i++) { const u = ((i * 0.071 + t * 0.12) % 1), x = X + W - u * W, yb = Y + 20 + ((i * 37) % 120), dy = 18 * build * (1 - Math.abs(0.5 - u) * 0) ; r.dot(x, Math.max(Y + 8, yb - dy * (yb - Y) / H * 1.2), { r: 3.2, c: c.blueA }); }
      for (let k = 0; k < 12; k++) { r.txt('−', X + 20 + k * 34, Y + 12, { size: 15, sans: true, align: 'center', c: c.blueA, a: build }); r.txt('+', X + 20 + k * 34, Y + H - 10, { size: 14, sans: true, align: 'center', c: c.red, a: build }); }
      r.line(X + W / 2, Y, X + W / 2, Y - 30, { c: c.greyB, w: 1.5 }); r.line(X + W / 2, Y + H, X + W / 2, Y + H + 16, { c: c.greyB, w: 1.5 }); r.line(X + W / 2, Y + H + 16, X + W + 110, Y + H + 16, { c: c.greyB, w: 1.5 }); r.line(X + W + 110, Y + H + 16, X + W + 110, Y + H / 2 + 34, { c: c.greyB, w: 1.5 }); V.meter(r, X + W + 110, Y + H / 2, 0.7 * build, { r: 34, label: 'V_H' }); r.line(X + W / 2, Y - 30, X + W + 110, Y - 30, { c: c.greyB, w: 1.5 }); r.line(X + W + 110, Y - 30, X + W + 110, Y + H / 2 - 34, { c: c.greyB, w: 1.5 });
      r.txt('electrons (carriers) drift ←, pushed to the top edge', X + W / 2, Y - 46, { size: 12, sans: true, align: 'center', c: c.greyB });
      V.eq(r, S, 1, '\\frac{qV_{H}}{d} = Bqv,\\quad I = n(dt)vq \\Rightarrow V_{H} = \\frac{BI}{ntq}', 520, 438, { size: 20, c: WL.C.yellow });
      void a1;
    }
  };

  /* forces between parallel currents */
  const parallel = {
    say: ['Each current sits in the magnetic field of the other, so two parallel wires exert forces on each other. With currents in the same direction, the wires attract.', ['With currents in opposite directions, they repel. The forces on the two wires are equal and opposite, as Newton’s third law requires, even if the currents are different.', 1]],
    draw(r, S) {
      const c = C(), opp = S.b >= 1, x1 = 330, x2 = 630, y = 290;
      V.head(r, S, 'Forces between currents', opp ? 'Opposite currents repel' : 'Same direction: attract');
      rings(r, x1, y, true, [50, 90], { a: 0.6 }); rings(r, x2, y, !opp, [50, 90], { a: 0.6 }); wire(r, x1, y, true); wire(r, x2, y, !opp);
      V.force(r, x1 + (opp ? -18 : 18), y, opp ? -1 : 1, 0, 70, 'F', { c: c.green, w: 4 }); V.force(r, x2 + (opp ? 18 : -18), y, opp ? 1 : -1, 0, 70, 'F', { c: c.green, w: 4, align: opp ? 'left' : 'right', lx: opp ? 10 : -10 });
      r.txt(opp ? 'out of page  ·  into page: repel' : 'both out of the page: attract', 480, 440, { size: 16, sans: true, align: 'center', c: c.yellow });
    }
  };

  const exam = {
    say: ['An exam-style question. A proton, of mass one point six seven times ten to the minus twenty-seven kilograms, moves at two point zero times ten to the six metres per second at right angles to a uniform magnetic field of point five zero tesla.', ['Calculate the force on it, and the radius of its circular path. Pause and try.', 6], 'The force is B Q v: point five zero times one point six times ten to the minus nineteen times two times ten to the six, one point six times ten to the minus thirteen newtons.', ['The radius is m v over B Q: one point six seven times ten to the minus twenty-seven times two times ten to the six, over point five zero times one point six times ten to the minus nineteen: point zero four two metres, about four centimetres.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A proton in a magnetic field');
      r.txt('m = 1.67 × 10⁻²⁷ kg,  Q = 1.60 × 10⁻¹⁹ C,  v = 2.0 × 10⁶ m s⁻¹,  B = 0.50 T', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'F = BQv = 0.50 \\times 1.60\\times10^{-19} \\times 2.0\\times10^{6} = 1.6\\times10^{-13}\\ \\text{N}', 480, 275, { size: 19 });
      V.eq(r, S, 3, 'r = \\frac{mv}{BQ} = \\frac{1.67\\times10^{-27}\\times2.0\\times10^{6}}{0.50\\times1.60\\times10^{-19}} = 0.042\\ \\text{m}', 480, 360, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Currents make magnetic fields: circles round a wire, a uniform field inside a solenoid, much stronger with an iron core. Parallel currents attract if in the same direction, repel if opposite.', 'A current in a field feels F equals B I L sin theta; a moving charge feels F equals B Q v sin theta, which can make it move in a circle of radius m v over B Q.', ['Crossed E and B fields select the speed v equals E over B. The Hall voltage, B I over n t q, lets a probe measure B.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Magnetic fields');
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('wire: circles  ·  solenoid: uniform inside  ·  same-direction currents attract', 480, 170, { size: 16, sans: true, align: 'center', c: c.ink, a: a1 });
      V.eq(r, S, 2, 'F = BIL\\sin\\theta \\qquad F = BQv\\sin\\theta \\qquad r = \\frac{mv}{BQ}', 480, 260, { size: 24 });
      V.eq(r, S, 3, 'v = \\frac{E}{B} \\qquad V_{H} = \\frac{BI}{ntq}', 480, 370, { size: 26, box: [400, 90], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-bfields', {
    hook: [hook], demo: false,
    plan: ['Fields of currents', 'Force on a current: F = BIL sinθ', 'Force on a charge: circles and velocity selection', 'The Hall effect; forces between wires'],
    chapters: [['Fields of currents', [patterns]], ['Forces in magnetic fields', [force, charges, selector]], ['The Hall effect and parallel wires', [hall, parallel]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
