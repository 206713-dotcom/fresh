/* Twistor visual lecture — Cambridge IGCSE 0625 4.5.1–4.5.2 Electromagnetic induction and the a.c. generator. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  /* field lines of a bar magnet with poles at (±64, 0) from its centre, N on the right: traced once, kept if they close */
  const DIP = (() => {
    const d = 64, B = (x, y) => { const ax = x - d, bx = x + d, r1 = Math.pow(ax * ax + y * y, 1.5) + 1e-9, r2 = Math.pow(bx * bx + y * y, 1.5) + 1e-9; return [ax / r1 - bx / r2, y / r1 - y / r2]; };
    const out = [];
    [38, 58, 80, 105, 132].forEach((deg) => [1, -1].forEach((sg) => {
      const th = (deg * Math.PI) / 180; let x = d + 9 * Math.cos(th), y = sg * 9 * Math.sin(th), ok = false; const pts = [[x, y]];
      for (let i = 0; i < 1500; i++) {
        const [bx, by] = B(x, y), L = Math.hypot(bx, by) || 1, [cx, cy] = B(x + (1.2 * bx) / L, y + (1.2 * by) / L), L2 = Math.hypot(cx, cy) || 1;
        x += (2.4 * cx) / L2; y += (2.4 * cy) / L2; if (i % 3 === 0) pts.push([x, y]);
        if (Math.hypot(x + d, y) < 10) { ok = true; break; } if (Math.abs(x) > 460 || Math.abs(y) > 118) break;
      }
      pts.push([x, y]); if (ok) out.push(pts);
    }));
    return out;
  })();

  /* the coil-and-meter rig shared by several scenes; the magnet's N end is at x = p */
  const CX1 = 430, CX2 = 610, CY = 250, CR = 52, CN = 8, MX = 520, MY = 148;
  const PHI = (p) => 0.5 * (1 + Math.tanh((p - 440) / 38));   /* field linking the coil, 0 to 1 */
  const rate = (pos, t) => (PHI(pos(t + 0.01)) - PHI(pos(t - 0.01))) / 0.02;
  const peak = (pos, T) => { let m = 0; for (let i = 0; i <= 400; i++) m = Math.max(m, Math.abs(rate(pos, (i / 400) * T))); return m || 1; };
  const PUSH = (t) => 320 + 180 * ease(t / 1.5), EMAX = peak(PUSH, 1.5);
  const rig = (r, p, v, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a;
    DIP.forEach((pts) => r.poly(pts.map(([x, y]) => [p - 80 + x, CY + y]), { c: c.blueA, w: 1.2, a: 0.26 * a }));
    V.magnet(r, p - 160, CY, p, CY, { flip: true, h: 34, a });
    V.coil(r, CX1, CX2, CY, CR, CN, { a });
    r.poly([[CX1, CY - CR], [CX1, MY], [MX - 34, MY]], { c: c.greyB, w: 2, a }); r.poly([[CX2, CY - CR], [CX2, MY], [MX + 34, MY]], { c: c.greyB, w: 2, a });
    V.meter(r, MX, MY, v, { r: 34, a });
  };

  const hook = {
    say: ['Here is a coil of wire connected to a sensitive meter, and a bar magnet. There is no battery anywhere in this circuit.', 'Push the magnet into the coil and the needle kicks. Pull it out and the needle kicks the other way.', ['Movement and magnetism have made electricity. Almost all of the world’s electricity is made like this, in generators. This lecture is about how.', 1]],
    draw(r, S) {
      const c = C(), s = S.b >= 1 ? S.since(1) : 0, pos = (t) => 320 + 90 * (1 - Math.cos(1.4 * t)), M = peak(pos, TAU / 1.4);
      V.head(r, S, 'Electromagnetic induction · 0625 4.5', 'Electricity from a magnet');
      rig(r, pos(s), S.b >= 1 ? -rate(pos, s) / M : 0);
      const a0 = S.at(0, 0.6, 1); if (a0 > 0) r.txt('no battery', 650, MY, { size: 17, sans: true, c: c.yellow, a: a0 * (1 - S.at(1, 0.5)) });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('movement + magnetism → electricity', 480, 380, { size: 18, sans: true, align: 'center', c: c.ink, a: a2 });
    }
  };

  const demo = {
    say: ['Push a magnet into the coil: while it is moving, the needle flicks one way.', 'Hold the magnet still inside the coil, and the needle returns to zero. A magnet sitting in a coil does nothing.', 'Pull it out: the needle flicks the other way.', ['What matters is change. An e.m.f. is induced only while the magnetic field linking the coil is changing; no change, no e.m.f.', 1]],
    draw(r, S) {
      const c = C(), B = S.B, t1 = B[0] + 1.2, t2 = (B[2] == null ? 1e9 : B[2]) + 0.6, D = 1.5, Tg = (B[3] == null ? S.T : B[3]) + 0.6;
      const pos = (t) => 320 + 180 * (ease((t - t1) / D) - ease((t - t2) / D)), emf = (t) => -rate(pos, t) / EMAX, e = emf(S.t);
      V.head(r, S, 'Inducing an e.m.f.', 'In, still, out');
      rig(r, pos(S.t), e);
      r.txt(Math.abs(e) > 0.1 ? 'e.m.f. induced' : 'no e.m.f.', 650, MY, { size: 16, sans: true, c: Math.abs(e) > 0.1 ? c.yellow : c.greyB });
      const G = V.graph(r, { x: 90, y: 455, w: 740, h: 110, xr: [0, Tg], yr: [-1.4, 1.4], xl: 'time', yl: 'e.m.f.', grid: false });
      G.draw(S.at(0, 0.8)); G.curve(emf, 0, Tg, { upto: S.t, c: c.yellow, n: 500, w: 2.5 });
      if (S.t > t1 + D) G.text('moving in', t1 + D / 2, 0.55, { align: 'center', c: c.greyB, size: 13 });
      if (S.b >= 1 && S.t > t1 + D + 1) G.text('held still', (t1 + D + Math.min(t2, S.t)) / 2, 0.55, { align: 'center', c: c.greyB, size: 13 });
      if (S.t > t2 + D) G.text('moving out', t2 + D / 2, -0.75, { align: 'center', c: c.greyB, size: 13 });
      V.eq(r, S, 3, '\\text{change} \\Rightarrow \\text{e.m.f.}', 800, 250, { size: 24, c: WL.C.yellow });
    }
  };

  const cutting = {
    say: ['A single straight wire works too. Move it up and down between the poles of a magnet, cutting across the field lines, and the meter swings back and forth.', 'Now move the wire along the field lines, from pole to pole. Nothing happens: the wire has to cut across the field.', ['Keep the wire still and move the magnet instead: the meter swings again. Moving magnet or moving wire makes no difference. What matters is relative motion that changes the field linking the conductor. This is electromagnetic induction.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, along = S.b === 1, still = S.b >= 2, my = still ? 40 * Math.sin(1.6 * t) : 0;
      const wx = along ? 390 + 120 * Math.sin(1.6 * t) : 390, wy = along || still ? 280 : 280 + 90 * Math.sin(1.6 * t);
      const vy = along ? 0 : still ? -40 * 1.6 * Math.cos(1.6 * t) : 90 * 1.6 * Math.cos(1.6 * t);   /* wire velocity relative to the field, screen y */
      const e = -vy / 144;   /* + : current out of the page */
      V.head(r, S, 'Cutting field lines', 'A wire moving across a field');
      r.rect(150, 160 + my, 70, 240, { fill: c.red, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('N', 185, 280 + my, { size: 22, align: 'center', c: '#ffffff' });
      r.rect(560, 160 + my, 70, 240, { fill: c.blue, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('S', 595, 280 + my, { size: 22, align: 'center', c: '#ffffff' });
      for (let k = 0; k < 6; k++) { const y = 180 + k * 40 + my, hit = !along && Math.abs(wy - y) < 9; r.line(220, y, 560, y, { c: hit ? c.yellow : c.blueA, w: hit ? 2.4 : 1.4, a: hit ? 0.95 : 0.55 }); r.arrow(486, y, 500, y, { c: c.blueA, w: 1.4, head: 9, a: 0.7 }); }
      r.circle(wx, wy, 13, { c: c.orange, w: 2.5, fill: '#1a1208', fa: 1 });
      if (e > 0.12) r.dot(wx, wy, { r: 3.5, c: c.orange }); else if (e < -0.12) V.cross(r, wx, wy, { s: 6, c: c.orange });
      if (!still) { const vx = along ? 120 * 1.6 * Math.cos(1.6 * t) : 0, sp = Math.hypot(vx, vy); if (sp > 20) r.arrow(wx, wy, wx + (vx / sp) * (16 + sp / 5), wy + (vy / sp) * (16 + sp / 5), { c: c.green, w: 3, head: 10 }); }
      else { const d = Math.sign(-40 * Math.cos(1.6 * t)); if (Math.abs(Math.cos(1.6 * t)) > 0.2) r.arrow(662, 290 - d * 30, 662, 290 + d * 30, { c: c.green, w: 3, head: 10 }); }
      V.meter(r, 790, 270, e, { r: 42, label: 'meter across the wire' });
      r.txt(along ? 'moving along the field: no e.m.f.' : still ? 'magnet moving, wire still' : 'cutting the field lines', 790, 190, { size: 16, sans: true, align: 'center', c: along ? c.greyB : c.yellow });
    }
  };

  const factors = {
    say: ['Three things make the induced e.m.f. bigger. First, move the magnet faster. The same change in the field happens in less time, so the pulse of e.m.f. is taller, and narrower.', 'Second, use a coil with more turns. Each turn has its own e.m.f., and they add up: twice the turns, twice the e.m.f.', 'Third, use a stronger magnet. A bigger change in the field gives a bigger e.m.f.', ['Look again at the faster push: its pulse is twice as tall but half as wide. The area under a pulse depends only on how much the field linking the coil changed in total, not on how quickly.', 1]],
    draw(r, S) {
      const c = C(), pulse = (t0, A, s) => (t) => A * Math.exp(-((t - t0) * (t - t0)) / (2 * s * s));
      const P = [[pulse(1, 1, 0.3), 1, 1, c.yellow, 'slow push', 0, 0], [pulse(3, 2, 0.15), 3, 2, c.green, 'twice as fast', 0, 2.5], [pulse(5, 2, 0.3), 5, 2, c.orange, 'twice the turns', 1, 0], [pulse(7, 1.6, 0.3), 7, 1.6, c.pink, 'stronger magnet', 2, 0]];
      V.head(r, S, 'The size of the e.m.f.', 'Faster, more turns, stronger magnet');
      const G = V.graph(r, { x: 90, y: 430, w: 760, h: 220, xr: [0, 8], yr: [0, 2.4], xl: 'time', yl: 'e.m.f.', grid: false });
      G.draw(S.at(0, 0.8));
      P.forEach(([f, t0, A, col, name, k, dl]) => { const a = S.at(k, 1.4, dl); if (a <= 0) return; G.curve(f, t0 - 0.95, t0 + 0.95, { c: col, w: 3, p: a, n: 140 }); G.text(name, t0, A + 0.16, { align: 'center', c: col, size: 14, a }); });
      const a3 = S.at(3, 0.8); if (a3 > 0) { G.fill(P[0][0], 0.05, 1.95, { c: c.yellow, fa: 0.28, a: a3 }); G.fill(P[1][0], 2.05, 3.95, { c: c.green, fa: 0.28, a: a3 }); r.txt('same area', G.X(2), G.Y(0.55), { size: 15, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('area = total change in the field linking the coil', 480, 150, { size: 15, sans: true, align: 'center', c: c.greyB, a: a3 }); }
    }
  };

  const lenz = {
    say: ['Which way does the induced current flow? Push the north pole of a magnet towards the coil. The induced current makes the end of the coil facing the magnet a north pole too.', 'So the coil repels the approaching magnet. The induced e.m.f. always opposes the change that causes it.', 'Pull the magnet away, and the induced current reverses: that end becomes a south pole, which attracts the magnet and opposes its removal.', ['It has to be this way. You must do work against this force, and that work becomes the electrical energy. If the coil attracted an approaching magnet, the magnet would speed up by itself: energy from nothing.', 1]],
    draw(r, S) {
      const c = C(), B = S.B, tA = B[0] + 0.5, tB = B[2] == null ? 1e9 : B[2], DIN = Math.max(2, (B[2] == null ? 8 : B[2]) - tA - 0.4);
      const pos = (t) => 320 + 150 * (ease((t - tA) / DIN) - ease((t - tB - 0.3) / 2.5)), v = pos(S.t + 0.05) - pos(S.t - 0.05), e = -rate(pos, S.t) / EMAX;
      const inn = v > 0.05, out = v < -0.05;
      V.head(r, S, 'Lenz’s law', 'The induced current opposes the change');
      rig(r, pos(S.t), clamp(e * 4, -1, 1));
      if (inn || out) {
        const col = inn ? c.red : c.blue;
        r.circle(CX1 - 6, CY + CR + 34, 16, { c: col, w: 2, fill: col, fa: 0.3 }); r.txt(inn ? 'N' : 'S', CX1 - 6, CY + CR + 35, { size: 18, align: 'center', c: '#ffffff' }); r.txt('induced pole', CX1 + 18, CY + CR + 35, { size: 14, sans: true, c: col });
        V.force(r, pos(S.t) - 70, CY - 42, inn ? -1 : 1, 0, 70, inn ? 'repelled' : 'attracted', { c: c.red, w: 3.5, align: inn ? 'right' : 'left', lx: inn ? -12 : 12, ly: 0, size: 14 });
        const X = 810, Y = 270; r.circle(X, Y, 40, { c: c.orange, w: 2, a: 0.8 }); r.txt(inn ? 'N' : 'S', X, Y + 1, { size: 22, align: 'center', c: inn ? c.red : c.blue });
        if (inn) r.arcArrow(X, Y, 52, -0.4, -0.4 - 4.6, { c: c.yellow, w: 2.5, head: 12 }); else r.arcArrow(X, Y, 52, -0.4, -0.4 + 4.6, { c: c.yellow, w: 2.5, head: 12 });
        r.txt(inn ? 'anticlockwise current' : 'clockwise current', X, Y + 78, { size: 14, sans: true, align: 'center', c: c.yellow }); r.txt('coil end, seen from the magnet', X, Y - 74, { size: 13, sans: true, align: 'center', c: c.greyB });
      }
      V.eq(r, S, 3, '\\text{your work} \\to \\text{electrical energy}', 480, 420, { size: 22 });
    }
  };

  const rhr = {
    say: ['For a straight wire there is a rule for the direction: Fleming’s right-hand rule. Hold the thumb and first two fingers of your right hand at right angles to each other.', 'The thumb points along the motion, the first finger along the field, from north to south, and the second finger gives the induced current.', ['Here the wire moves up through a field pointing right, so the current flows into the page. Move it down, and the current comes out of the page.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, wy = 290 - 90 * Math.sin(1.4 * t), up = Math.cos(1.4 * t), sp = Math.abs(up);
      V.head(r, S, 'Fleming’s right-hand rule', 'Motion, field, current');
      r.rect(110, 170, 50, 240, { fill: c.red, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('N', 135, 290, { size: 22, align: 'center', c: '#ffffff' });
      r.rect(440, 170, 50, 240, { fill: c.blue, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('S', 465, 290, { size: 22, align: 'center', c: '#ffffff' });
      for (let k = 0; k < 6; k++) { const y = 190 + k * 40; r.line(160, y, 440, y, { c: c.blueA, w: 1.4, a: 0.5 }); r.arrow(392, y, 406, y, { c: c.blueA, w: 1.4, head: 9, a: 0.7 }); }
      r.circle(300, wy, 14, { c: c.orange, w: 2.5, fill: '#1a1208', fa: 1 });
      if (up > 0.15) V.cross(r, 300, wy, { s: 6, c: c.orange }); else if (up < -0.15) r.dot(300, wy, { r: 4, c: c.orange });
      if (sp > 0.15) r.arrow(300, wy + (up > 0 ? -16 : 16), 300, wy + (up > 0 ? -1 : 1) * (22 + 40 * sp), { c: c.green, w: 3, head: 10 });
      const X = 690, Y = 330, a1 = S.at(1, 0.6), a2 = S.at(1, 0.6, 1.4), a3 = S.at(1, 0.6, 2.8);
      if (a1 > 0) { r.arrow(X, Y, X, Y - 130, { c: c.green, w: 4, head: 14, a: a1 }); r.txt('thuMb: Motion', X + 14, Y - 122, { size: 15, sans: true, c: c.green, a: a1 }); }
      if (a2 > 0) { r.arrow(X, Y, X + 150, Y, { c: c.blueA, w: 4, head: 14, a: a2 }); r.txt('First finger: Field', X + 80, Y + 24, { size: 15, sans: true, align: 'center', c: c.blueA, a: a2 }); }
      if (a3 > 0) { r.circle(X, Y, 16, { c: c.orange, w: 2.5, fill: '#1a1208', fa: 1, a: a3 }); V.cross(r, X, Y, { s: 7, c: c.orange, a: a3 }); r.txt('seCond finger: Current, into the page', X - 10, Y + 54, { size: 15, sans: true, c: c.orange, a: a3 }); }
      const a4 = S.at(2, 0.6); if (a4 > 0) r.txt(up > 0 ? 'moving up: current into the page' : 'moving down: current out of the page', 300, 440, { size: 16, sans: true, align: 'center', c: c.yellow, a: a4 });
    }
  };

  /* the a.c. generator, seen from the front: field N (top) to S (bottom), coil turning about a horizontal axle */
  const generator = {
    say: ['An a.c. generator turns this idea into a steady supply. A coil of wire is turned between the poles of a magnet.', 'As it rotates, its sides cut through the field lines, first one way and then the other, so the induced e.m.f. keeps reversing. It is an alternating e.m.f.', 'Each end of the coil is joined to its own slip ring, which turns with the coil. Carbon brushes press against the rings, so the spinning coil stays connected to the circuit outside, and the alternating current flows to the lamp.', ['Large generators, in power stations, often keep the coils still and spin the magnet instead. The result is the same: a changing field linking the coils.', 1]],
    draw(r, S) {
      const c = C(), w = TAU / 4, al = w * S.w, e = Math.sin(al), k = 0.3, R = 78, Y0 = 281, XA = 230, XB = 430;
      V.head(r, S, 'The a.c. generator', 'A coil spinning in a magnetic field');
      r.rect(190, 138, 280, 32, { fill: c.red, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('N', 330, 155, { size: 20, align: 'center', c: '#ffffff' });
      r.rect(190, 392, 280, 32, { fill: c.blue, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('S', 330, 409, { size: 20, align: 'center', c: '#ffffff' });
      for (let x = 210; x <= 450; x += 40) { r.line(x, 170, x, 392, { c: c.blueA, w: 1.2, a: 0.32 }); r.arrow(x, 330, x, 344, { c: c.blueA, w: 1.2, head: 8, a: 0.5 }); }
      r.line(XA - 30, Y0, 560, Y0, { c: c.greyB, w: 4 });
      const side = (b) => [k * R * Math.cos(b), Y0 - R * Math.sin(b), Math.cos(b)], A = side(al), Bs = side(al + Math.PI), cu = c.orange;
      [A, Bs].sort((p, q) => p[2] - q[2]).forEach(([dx, y, z]) => r.line(XA + dx, y, XB + dx, y, { c: cu, w: 5, a: z < 0 ? 0.55 : 1 }));
      r.line(XA + A[0], A[1], XA + Bs[0], Bs[1], { c: cu, w: 5 }); r.line(XB + A[0], A[1], XB + 30, Y0, { c: cu, w: 3 }); r.line(XB + Bs[0], Bs[1], XB + 30, Y0, { c: cu, w: 3 });
      [490, 530].forEach((x, i) => { r.poly(Array.from({ length: 33 }, (_, j) => [x + 7 * Math.cos((j / 32) * TAU), Y0 + 24 * Math.sin((j / 32) * TAU)]), { c: c.gold, w: 5, close: true }); const m = al + i * 2; r.dot(x + 7 * Math.cos(m), Y0 + 24 * Math.sin(m), { r: 3, c: c.ink, a: Math.cos(m) > -0.2 ? 1 : 0.3 }); r.rect(x - 6, Y0 + 26, 12, 18, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 }); });
      r.poly([[490, Y0 + 44], [490, 440], [650, 440]], { c: c.greyB, w: 2 }); V.comp(r, 'lamp', 650, 440, 730, 440, { lit: Math.abs(e) }); r.poly([[730, 440], [730, 400], [530, 400], [530, Y0 + 44]], { c: c.greyB, w: 2 });
      V.flow(r, [[490, Y0 + 50], [490, 440], [730, 440], [730, 400], [530, 400], [530, Y0 + 50]], 1 - Math.cos(al), { speed: 40, gap: 30 });
      const G = V.graph(r, { x: 600, y: 300, w: 280, h: 150, xr: [0, 2 * TAU], yr: [-1.25, 1.25], xl: 'time', yl: 'e.m.f.', grid: false });
      G.draw(S.at(1, 0.8)); const u = al % (2 * TAU); if (S.at(1, 0.8) > 0) { G.curve(Math.sin, 0, 2 * TAU, { upto: u, c: c.yellow, w: 2.5, n: 300 }); G.dot(u, Math.sin(u), { r: 5, c: c.yellow }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('slip rings', 510, 238, { size: 14, sans: true, align: 'center', c: c.gold, a: a2 }); r.txt('brushes', 548, Y0 + 38, { size: 14, sans: true, c: c.greyB, a: a2 }); }
      const a0 = S.at(0, 0.6, 1); if (a0 > 0) r.txt('coil', 188, Y0 + 40, { size: 14, sans: true, align: 'right', c: cu, a: a0 });
    }
  };

  /* end-on view: field from N (left) to S (right), coil turning about an axle into the page */
  const acgraph = {
    say: ['Now look along the axle, with the field running from north to south. When the coil is vertical, its sides move along the field lines without cutting them. The e.m.f. is zero.', 'A quarter of a turn later the coil is horizontal: its sides move straight across the field lines, cutting them as fast as possible. The e.m.f. is at its peak.', 'After half a turn the e.m.f. is zero again. Then the sides cut the field the opposite way, and the e.m.f. peaks in the other direction.', ['So one turn of the coil gives one complete cycle of alternating e.m.f.: zero, peak, zero, trough, zero. Peaks when the coil is parallel to the field; zeros when it is at right angles to it.', 1]],
    draw(r, S) {
      const c = C(), H = Math.PI / 2;
      let al = 0; if (S.b >= 1) al = H * ease(S.since(1) / 2.5); if (S.b >= 2) al = H + Math.PI * ease(S.since(2) / 5); if (S.b >= 3) al = 3 * H + (TAU / 6) * S.since(3);
      const cx = 280, cy = 290, R = 80, e = Math.sin(al);
      V.head(r, S, 'The e.m.f. graph', 'Coil position and the shape of the wave');
      r.rect(90, 170, 45, 240, { fill: c.red, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('N', 112, 290, { size: 20, align: 'center', c: '#ffffff' });
      r.rect(425, 170, 45, 240, { fill: c.blue, fa: 0.75, c: c.ink, w: 1.5 }); r.txt('S', 447, 290, { size: 20, align: 'center', c: '#ffffff' });
      for (let k = 0; k < 6; k++) { const y = 190 + k * 40; r.line(135, y, 425, y, { c: c.blueA, w: 1.3, a: 0.4 }); r.arrow(398, y, 412, y, { c: c.blueA, w: 1.3, head: 8, a: 0.6 }); }
      const sA = [cx + R * Math.sin(al), cy - R * Math.cos(al)], sB = [cx - R * Math.sin(al), cy + R * Math.cos(al)];
      r.line(sA[0], sA[1], sB[0], sB[1], { c: c.orange, w: 3, a: 0.7 }); r.dot(cx, cy, { r: 4, c: c.greyB });
      [[sA, 1], [sB, -1]].forEach(([[x, y], sg]) => {
        r.arrow(x, y, x + sg * 40 * Math.cos(al), y + sg * 40 * Math.sin(al), { c: c.green, w: 2.5, head: 9 });
        r.circle(x, y, 11, { c: c.orange, w: 2.5, fill: '#1a1208', fa: 1 }); const q = sg * e; if (q > 0.15) r.dot(x, y, { r: 3.5, c: c.orange }); else if (q < -0.15) V.cross(r, x, y, { s: 5, c: c.orange });
      });
      const G = V.graph(r, { x: 545, y: 380, w: 340, h: 180, xr: [0, TAU], yr: [-1.3, 1.3], xl: 'time', yl: 'e.m.f.', grid: false });
      G.draw(S.at(0, 0.8));
      [[H, '90°', 1, 0], [Math.PI, '180°', 1, -20], [3 * H, '270°', -1, 0], [TAU, '360°', -1, 0]].forEach(([v, s, d, dx]) => { r.line(G.X(v), G.Y(0) - 4, G.X(v), G.Y(0) + 4, { c: c.dim, w: 1.4 }); r.txt(s, G.X(v) + dx, G.Y(0) + d * 16, { size: 12, sans: true, align: 'center', c: c.dim }); });
      const u = al <= TAU ? al : al % TAU; G.curve(Math.sin, 0, TAU, { upto: al <= TAU ? al : TAU, c: c.yellow, w: 2.5, n: 240 }); G.dot(u, Math.sin(u), { r: 6, c: c.yellow, glow: true });
      [0, H, Math.PI, 3 * H, TAU].forEach((b) => { const X = G.X(b), Y = 150, hot = Math.abs(((u - b) % TAU + TAU) % TAU) < 0.12 || Math.abs(u - b) < 0.12; r.line(X + 14 * Math.sin(b), Y - 14 * Math.cos(b), X - 14 * Math.sin(b), Y + 14 * Math.cos(b), { c: hot ? c.yellow : c.orange, w: 2.5, a: hot ? 1 : 0.55 }); r.dot(X + 14 * Math.sin(b), Y - 14 * Math.cos(b), { r: 3, c: hot ? c.yellow : c.orange, a: hot ? 1 : 0.55 }); r.dot(X - 14 * Math.sin(b), Y + 14 * Math.cos(b), { r: 3, c: hot ? c.yellow : c.orange, a: hot ? 1 : 0.55 }); });
      r.txt(Math.abs(e) < 0.1 ? 'sides move along the field: e.m.f. zero' : Math.abs(e) > 0.97 ? 'sides cut straight across: peak e.m.f.' : 'sides cutting the field', cx, 440, { size: 15, sans: true, align: 'center', c: Math.abs(e) < 0.1 ? c.greyB : c.yellow });
    }
  };

  const exam = {
    say: ['An exam-style question. The graph shows the output of a simple a.c. generator: a peak of five volts, and one cycle every twenty milliseconds.', ['The coil is now turned twice as fast. State two ways the graph changes, and give the new frequency. Pause and try.', 6], 'Turning twice as fast, the sides cut the field lines twice as fast, so the peak e.m.f. doubles, to ten volts.', ['Each turn also takes half as long, so the period halves to ten milliseconds: the frequency doubles, from fifty hertz to one hundred hertz.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Turning the coil faster');
      const G = V.graph(r, { x: 90, y: 430, w: 460, h: 280, xr: [0, 40], yr: [-12, 12], xt: 10, xtl: false, yt: 5, xl: 't / ms', yl: 'e.m.f. / V', grid: true });
      G.draw(S.at(0, 0.8)); G.curve((t) => 5 * Math.sin((TAU * t) / 20), 0, 40, { c: c.yellow, w: 2.5, p: S.at(0, 1.4, 0.4), n: 240 });
      const a2 = S.at(2, 1.4); if (a2 > 0) G.curve((t) => 10 * Math.sin((TAU * t) / 10), 0, 40, { c: c.green, w: 2.5, p: a2, n: 400 });
      const ta = S.at(0, 0.8); if (ta > 0) [10, 20, 30, 40].forEach((v) => { const X = G.X(v), Y = G.Y(0); r.line(X, Y - 4, X, Y + 4, { c: c.dim, w: 1.4, a: ta }); r.rect(X - 11, Y + 9, 22, 16, { fill: '#0d1118', fa: 0.92, stroke: false, a: ta }); r.txt(String(v), X, Y + 17, { size: 13, sans: true, align: 'center', c: c.dim, a: ta }); });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(640, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 666, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\text{peak: } 5\\ \\text{V} \\to 10\\ \\text{V}', 760, 220, { size: 22 });
      V.eq(r, S, 3, 'T\\!: 20\\ \\text{ms} \\to 10\\ \\text{ms}', 760, 290, { size: 22 });
      V.eq(r, S, 3, 'f = \\tfrac{1}{T}\\!: 50\\ \\text{Hz} \\to 100\\ \\text{Hz}', 760, 360, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A changing magnetic field linking a conductor, or a conductor cutting across field lines, induces an e.m.f.', 'It is bigger for faster motion, more turns or a stronger magnet, and it always opposes the change that causes it. For a wire, Fleming’s right-hand rule gives the direction.', ['An a.c. generator spins a coil in a field, with slip rings and brushes. Its e.m.f. peaks when the coil is parallel to the field and is zero when it is at right angles to it.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Electromagnetic induction');
      V.eq(r, S, 1, '\\text{changing field} \\Rightarrow \\text{e.m.f.}', 300, 180, { size: 24, box: [330, 60] });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('bigger: faster · more turns · stronger magnet', 680, 170, { size: 15, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('direction: opposes the change', 680, 196, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { const G = V.graph(r, { x: 250, y: 420, w: 420, h: 140, xr: [0, TAU], yr: [-1.2, 1.2], xl: 'time', yl: 'e.m.f.', grid: false }); G.draw(a3); G.curve(Math.sin, 0, TAU, { c: c.yellow, p: a3 }); G.text('coil parallel to field', Math.PI / 2, 1.32, { align: 'center', c: c.greyB, size: 13, a: a3 }); G.text('coil at right angles', Math.PI - 0.12, -0.24, { align: 'right', c: c.greyB, size: 13, a: a3 }); G.dot(Math.PI / 2, 1, { r: 4, c: c.yellow, a: a3 }); G.dot(Math.PI, 0, { r: 4, c: c.yellow, a: a3 }); }
    }
  };

  WL.vizDef('gcse-induction', {
    hook: [hook], demo: false,
    plan: ['Inducing an e.m.f.: change is what matters', 'What makes the e.m.f. bigger', 'Which way: Lenz’s law and the right-hand rule', 'The a.c. generator and its graph'],
    chapters: [['Inducing an e.m.f.', [demo, cutting]], ['The size of the e.m.f.', [factors]], ['Which way?', [lenz, rhr]], ['The a.c. generator', [generator, acgraph]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
