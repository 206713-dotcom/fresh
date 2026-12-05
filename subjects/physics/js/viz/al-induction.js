/* Twistor visual lecture — Cambridge 9702 20.5: magnetic flux, flux linkage, Faraday's law and Lenz's law. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = Math.PI * 2;

  const hook = {
    say: ['Drop a strong magnet down a copper pipe. It drifts down slowly, as if through syrup, although copper is not magnetic at all. Dropped beside the pipe, it falls in a flash.', ['As the magnet falls, the magnetic field through each ring of the pipe changes, and that change drives currents in the copper. Those currents make their own field, which pushes back against the magnet. This lecture is electromagnetic induction: Faraday’s law and Lenz’s law.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 6, yIn = 140 + Math.min(300, 45 * t), yOut = 140 + Math.min(300, 0.5 * 9.8 * 60 * t * t);
      V.head(r, S, 'Electromagnetic induction · 9702 20.5', 'A magnet that falls slowly');
      r.rect(400, 120, 60, 340, { fill: c.orange, fa: 0.2, c: c.orange, w: 2 }); r.txt('copper pipe', 430, 464, { size: 13, sans: true, align: 'center', c: c.orange });
      VZm(r, 430, yIn); VZm(r, 640, yOut); r.txt('in air', 640, 464, { size: 13, sans: true, align: 'center', c: c.greyB });
      const a1 = S.at(1, 0.6); if (a1 > 0) { [0, 1].forEach((k) => { const yy = yIn + (k ? 30 : -30); if (yy > 125 && yy < 455) { r.arrow(410, yy, 450, yy, { c: c.yellow, w: 2, head: 7, a: a1 * 0.8 }); } }); r.txt('induced currents oppose the motion', 250, 300, { size: 14, sans: true, align: 'center', c: c.yellow, a: a1 }); }
      function VZm(rr, x, y) { rr.rr(x - 14, y - 18, 28, 18, 3, { fill: c.red, fa: 0.9, stroke: false }); rr.rr(x - 14, y, 28, 18, 3, { fill: c.blue, fa: 0.9, stroke: false }); }
    }
  };

  /* flux Φ = BA, with A the area perpendicular to B */
  const flux = {
    say: ['Magnetic flux measures how much field passes through an area. It is the flux density times the area at right angles to the field: Phi equals B A. Its unit is the weber: one tesla metre squared. Here the field points into the page, and the loop faces it: every cross inside the loop is flux through it.', 'Turn the loop about a vertical axis. Its area at right angles to the field shrinks to A cos theta, and fewer crosses lie inside it. Edge-on to the field, no flux at all.', ['For a coil of N turns, each turn links the same flux, so the flux linkage is N Phi. It is changes in flux linkage that matter for induction.', 1]],
    draw(r, S) {
      const c = C(), th = S.b >= 1 ? (S.since(1) * 0.6) % TAU : 0, X = 320, Y = 290, R = 120, k = Math.abs(Math.cos(th)), hw = R * k;
      V.head(r, S, 'Magnetic flux', 'Φ = BA');
      /* B into the page; the loop turns about a vertical axis, so its outline is an ellipse of half-width R|cos θ|: the crosses inside it are the flux */
      for (let gx = 100; gx <= 560; gx += 40) for (let gy = 150; gy <= 430; gy += 40) { const inside = hw > 3 && ((gx - X) / hw) ** 2 + ((gy - Y) / R) ** 2 < 1, col = inside ? c.yellow : c.blueD, s2 = inside ? 6 : 5; r.line(gx - s2, gy - s2, gx + s2, gy + s2, { c: col, w: inside ? 2.2 : 1.4, a: inside ? 1 : 0.6 }); r.line(gx - s2, gy + s2, gx + s2, gy - s2, { c: col, w: inside ? 2.2 : 1.4, a: inside ? 1 : 0.6 }); }
      r.ctx.save(); r.ctx.beginPath(); r.ctx.ellipse(X, Y, Math.max(1.5, hw), R, 0, 0, TAU); r.ctx.strokeStyle = c.orange; r.ctx.lineWidth = 4; r.ctx.stroke(); r.ctx.restore(); r.line(X, Y - R - 24, X, Y + R + 24, { c: c.greyB, w: 1, dash: [4, 4] });
      r.txt('B into the page', 330, 460, { size: 13, sans: true, align: 'center', c: c.blueA });
      V.readout(r, 640, 150, [['angle θ', `${Math.round((((th * 180) / Math.PI) % 360))}`, '°'], ['area ⊥ B', `${k.toFixed(2)} A`, ''], ['Φ', `${k.toFixed(2)} BA`, '', c.yellow]], { w: 240 });
      V.eq(r, S, 0, '\\Phi = BA_{\\perp} = BA\\cos\\theta', 760, 330, { size: 22, c: WL.C.yellow });
      V.eq(r, S, 2, '\\text{flux linkage} = N\\Phi', 760, 400, { size: 22 });
    }
  };

  /* Faraday's law: e.m.f. = rate of change of flux linkage */
  const faraday = {
    say: ['Faraday’s law: the magnitude of the induced e.m.f. equals the rate of change of magnetic flux linkage. A steady flux, however large, induces nothing; only change does.', 'Push a magnet into a coil and pull it out again. Plot the flux linkage against time: the e.m.f. at each moment is the gradient of that graph. Fast change, large e.m.f.; no change, no e.m.f.', ['Move the magnet twice as fast, and the same change happens in half the time: twice the e.m.f., for half as long.', 1]],
    draw(r, S) {
      const c = C(), sp = S.b >= 2 ? 2 : 1, T = 6, t = S.w % T, phi = (u) => 0.5 * (1 - Math.cos((TAU * sp * u) / T)), dphi = (u) => ((0.5 * TAU * sp) / T) * Math.sin((TAU * sp * u) / T);   /* real time on both axes: twice as fast → half the period, twice the slope */
      V.head(r, S, 'Faraday’s law', 'E = Δ(NΦ) / Δt');
      const mx = 330 - 160 * (1 - phi(t)) * 1.0 - 0; r.rr(mx - 70, 140, 70, 30, 4, { fill: c.red, fa: 0.85, stroke: false }); r.rr(mx, 140, 70, 30, 4, { fill: c.blue, fa: 0.85, stroke: false }); r.txt('N', mx - 35, 156, { size: 13, sans: true, align: 'center', c: c.ink }); r.txt('S', mx + 35, 156, { size: 13, sans: true, align: 'center', c: c.ink });
      V.coil(r, 360, 520, 155, 28, 7, {}); r.txt('coil', 440, 205, { size: 12, sans: true, align: 'center', c: c.orange });
      const G1 = V.graph(r, { x: 120, y: 330, w: 340, h: 100, xr: [0, T], yr: [0, 1.15], xl: 't', yl: 'NΦ', grid: false }), G2 = V.graph(r, { x: 120, y: 455, w: 340, h: 90, xr: [0, T], yr: [-1.1, 1.1], xl: 't', yl: 'E', grid: false });
      G1.draw(1); G1.curve(phi, 0, T, { upto: t, c: c.blueA, w: 2.5 }); G1.dot(t, phi(t), { r: 4, c: c.blueA }); const a1 = S.at(1, 0.6);
      if (a1 > 0) { G2.draw(a1); G2.curve((u) => -dphi(u) * 0.9, 0, T, { upto: t, c: c.yellow, w: 2.5, a: a1, n: 300 }); const s0 = dphi(t); r.line(G1.X(t - 0.6), G1.Y(phi(t) - 0.6 * s0), G1.X(t + 0.6), G1.Y(phi(t) + 0.6 * s0), { c: c.red, w: 1.5, a: a1 }); }
      V.meter(r, 720, 200, clamp(-dphi(t) * 0.9, -1, 1), { r: 44, label: 'e.m.f.' });
      V.eq(r, S, 0, 'E = \\frac{\\Delta(N\\Phi)}{\\Delta t}', 740, 330, { size: 26, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('twice as fast → twice the e.m.f.', 740, 410, { size: 15, sans: true, align: 'center', c: c.green, a: a2 });
    }
  };

  /* Lenz's law: the induced current opposes the change */
  const lenz = {
    say: ['Lenz’s law gives the direction: the induced e.m.f. drives a current whose effects oppose the change that produced it. Push a north pole towards a coil, and the induced current makes that end of the coil a north pole too, pushing back.', 'Pull the magnet away, and the current reverses: that end becomes a south pole, pulling it back. Either way, you have to do work to move the magnet.', ['That work is where the electrical energy comes from. If the induced current helped the change instead, energy would appear from nowhere: Lenz’s law is conservation of energy.', 1]],
    draw(r, S) {
      const c = C(), out = S.b >= 1, t = S.since(out ? 1 : 0) % 4, mx = out ? 440 - 60 * t : 200 + 60 * t;   /* mx: the magnet’s N face; pushing in moves it right, towards the coil */
      V.head(r, S, 'Lenz’s law', out ? 'Pulling away: the coil attracts' : 'Pushing in: the coil repels');
      r.rr(mx - 140, 270, 70, 36, 4, { fill: c.blue, fa: 0.85, stroke: false }); r.rr(mx - 70, 270, 70, 36, 4, { fill: c.red, fa: 0.85, stroke: false }); r.txt('S', mx - 105, 289, { size: 14, sans: true, align: 'center', c: c.ink }); r.txt('N', mx - 35, 289, { size: 14, sans: true, align: 'center', c: c.ink });
      r.arrow(mx - 70, 240, mx - 70 + (out ? -50 : 50), 240, { c: c.ink, w: 2, head: 8 }); r.txt(out ? 'pulled away' : 'pushed in', mx - 70, 222, { size: 13, sans: true, align: 'center', c: c.ink });
      V.coil(r, 520, 700, 288, 40, 7, {}); r.txt(out ? 'S' : 'N', 500, 340, { size: 22, sans: true, align: 'center', c: out ? c.blue : c.red }); r.txt('coil end', 500, 366, { size: 12, sans: true, align: 'center', c: c.greyB });
      V.force(r, mx + 6, 288, out ? 1 : -1, 0, 50, out ? 'attraction' : 'repulsion', { c: c.yellow, w: 3, size: 13, align: out ? 'left' : 'right', lx: out ? 10 : -10, ly: 22 });
      V.eq(r, S, 0, 'E = -\\frac{\\Delta(N\\Phi)}{\\Delta t}', 760, 160, { size: 22 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('the minus sign: opposition — conservation of energy', 600, 440, { size: 15, sans: true, align: 'center', c: c.green, a: a2 });
    }
  };

  /* a rod sliding on rails: E = BLv from the rate of sweeping flux */
  const rod = {
    say: ['A neat case: a metal rod of length L slides along two rails at speed v, through a field B at right angles. In a time delta t it sweeps an area L v delta t.', 'So the flux through the circuit grows at a rate B L v, and by Faraday’s law the induced e.m.f. is B L v. The induced current flows so that the force on the rod opposes its motion: Lenz again.', ['This is how a generator works: keep the conductor moving through the field, and the e.m.f. keeps coming.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 5, x = 260 + 80 * t, y1 = 160, y2 = 360, a1 = S.at(1, 0.6);
      V.head(r, S, 'A moving conductor', 'E = BLv');
      V.bfield(r, 120, y1 - 20, 760, y2 - y1 + 40, { gap: 50, a: 0.4 }); r.line(120, y1, 880, y1, { c: c.greyB, w: 3 }); r.line(120, y2, 880, y2, { c: c.greyB, w: 3 }); r.line(140, y1, 140, y2, { c: c.greyB, w: 3 }); V.comp(r, 'resistor', 140, y1 + 40, 140, y2 - 40, { label: 'R', lx: -58 });
      r.rect(260, y1, x - 260, y2 - y1, { fill: c.yellow, fa: 0.15, stroke: false }); r.rect(x - 5, y1 - 10, 10, y2 - y1 + 20, { fill: c.orange, fa: 1, stroke: false }); V.force(r, x + 10, (y1 + y2) / 2, 1, 0, 50, 'v', { c: c.green, w: 3 });
      r.arrow(x + 30, y1, x + 30, y2, { c: c.greyB, w: 1.2, head: 7, both: true }); r.txt('L', x + 42, (y1 + y2) / 2 + 40, { size: 15, c: c.greyB }); r.txt('swept area grows', (260 + x) / 2, y2 + 26, { size: 13, sans: true, align: 'center', c: c.yellow });
      if (a1 > 0) V.force(r, x - 10, (y1 + y2) / 2 + 50, -1, 0, 44, 'F (opposes v)', { c: c.red, w: 3, size: 13, align: 'right', lx: -10, a: a1 });
      V.eq(r, S, 1, '\\frac{\\Delta\\Phi}{\\Delta t} = \\frac{BL\\,v\\Delta t}{\\Delta t} = BLv', 480, 438, { size: 20, c: WL.C.yellow });
    }
  };

  const exam = {
    say: ['An exam-style question. A coil of two hundred turns, each of area four point zero square centimetres, sits with its plane at right angles to a magnetic field. The field rises steadily from zero to point five zero tesla in point zero two zero seconds.', ['Calculate the induced e.m.f. Pause and try.', 6], 'The change in flux linkage is N times delta B times A: two hundred times point five zero times four point zero times ten to the minus four, point zero four zero weber-turns.', ['Divide by the time: point zero four over point zero two, two point zero volts.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A changing field through a coil');
      r.txt('N = 200,  A = 4.0 cm² = 4.0 × 10⁻⁴ m²,  B: 0 → 0.50 T in 0.020 s', 480, 160, { size: 16, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\Delta(N\\Phi) = NA\\Delta B = 200 \\times 4.0\\times10^{-4} \\times 0.50 = 0.040\\ \\text{Wb}', 480, 275, { size: 20 });
      V.eq(r, S, 3, 'E = \\frac{0.040}{0.020} = 2.0\\ \\text{V}', 480, 360, { size: 26, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Magnetic flux is B times the area at right angles to it: Phi equals B A. Flux linkage is N Phi.', 'Faraday’s law: the induced e.m.f. equals the rate of change of flux linkage.', ['Lenz’s law: the induced current opposes the change that causes it, which is why energy is conserved.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Electromagnetic induction');
      V.eq(r, S, 1, '\\Phi = BA \\qquad \\text{flux linkage} = N\\Phi', 480, 190, { size: 26 });
      V.eq(r, S, 2, 'E = -\\frac{\\Delta(N\\Phi)}{\\Delta t}', 480, 290, { size: 30, box: [300, 90], c: WL.C.yellow });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('the minus sign is Lenz’s law: the effect opposes its cause', 480, 390, { size: 17, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  WL.vizDef('al-induction', {
    hook: [hook], demo: false,
    plan: ['Magnetic flux and flux linkage', 'Faraday’s law', 'Lenz’s law', 'A moving conductor: E = BLv'],
    chapters: [['Flux', [flux]], ['Faraday and Lenz', [faraday, lenz]], ['A moving conductor', [rod]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
