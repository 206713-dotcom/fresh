/* Twistor visual lecture — Cambridge IGCSE 0625 4.5.3 Magnetic effect of a current: wires, solenoids, relays and loudspeakers. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  /* a plotting compass at (x, y), its north end along canvas angle ang */
  const compass = (r, x, y, ang, a = 1, s = 14) => {
    const c = C(), ux = Math.cos(ang), uy = Math.sin(ang);
    r.circle(x, y, s, { c: c.greyB, w: 1.5, fill: '#0f141c', fa: 1, a });
    r.poly([[x + ux * (s - 3), y + uy * (s - 3)], [x - uy * 3.5, y + ux * 3.5], [x + uy * 3.5, y - ux * 3.5]], { fill: c.red, fa: 1, close: true, stroke: false, a });
    r.poly([[x - ux * (s - 3), y - uy * (s - 3)], [x - uy * 3.5, y + ux * 3.5], [x + uy * 3.5, y - ux * 3.5]], { fill: c.greyB, fa: 1, close: true, stroke: false, a });
  };
  const wireEnd = (r, x, y, out, a = 1) => { const c = C(); r.circle(x, y, 14, { c: c.orange, w: 2.5, fill: '#1a1208', fa: 1, a }); if (out) r.dot(x, y, { r: 4, c: c.orange, a }); else V.cross(r, x, y, { s: 6, c: c.orange, a }); };
  const turn = (a0, a1, k) => { const d = ((((a1 - a0 + Math.PI) % TAU) + TAU) % TAU) - Math.PI; return a0 + d * k; };

  /* field lines of a solenoid (axis along x, centre at the origin, half-length 130 px, radius 48 px, 9 loops),
     traced once by Biot–Savart in the plane through the axis; y is measured upwards */
  const SOL = (() => {
    const A = 48, M = 24, rings = []; for (let i = 0; i < 9; i++) rings.push(-130 + (260 * i) / 8);
    const seg = []; for (let j = 0; j < M; j++) { const ph = ((j + 0.5) / M) * TAU; seg.push([A * Math.cos(ph), A * Math.sin(ph), -Math.sin(ph), Math.cos(ph)]); }
    const field = (x, y) => {
      let bx = 0, by = 0;
      for (const xi of rings) for (const [ly, lz, dly, dlz] of seg) { const Rx = x - xi, Ry = y - ly, Rz = -lz, q = Math.pow(Rx * Rx + Ry * Ry + Rz * Rz, 1.5) + 1e-6; bx += (dly * Rz - dlz * Ry) / q; by += (dlz * Rx) / q; }
      return [bx, by];
    };
    const trace = (y0, dir) => {
      let x = 0, y = y0, closed = false; const pts = [[x, y]];
      for (let i = 0; i < 2600; i++) {
        const [bx, by] = field(x, y), L = (Math.hypot(bx, by) || 1) * dir, [cx, cy] = field(x + (1.25 * bx) / L, y + (1.25 * by) / L), L2 = (Math.hypot(cx, cy) || 1) * dir;
        x += (2.5 * cx) / L2; y += (2.5 * cy) / L2; if (i % 3 === 0) pts.push([x, y]);
        if (i > 60 && Math.hypot(x, y - y0) < 3) { pts.push([0, y0]); closed = true; break; }
        if (Math.abs(x) > 470 || Math.abs(y) > 178) { pts.push([x, y]); break; }
      }
      return { pts, closed };
    };
    const out = [];
    [6, 17, 28, 39].forEach((y0) => {
      const f = trace(y0, 1), pts = f.closed ? f.pts : trace(y0, -1).pts.slice(1).reverse().concat(f.pts);
      const marks = [];   /* where to put arrowheads: the top of a closed loop, or out at x = ±250 on an open line */
      if (f.closed) { let top = 1; pts.forEach((p, i) => { if (i > 0 && i < pts.length - 1 && p[1] > pts[top][1]) top = i; }); marks.push(top); }
      else [250, -250].forEach((X) => { let best = -1, bd = 1e9; pts.forEach((p, i) => { if (i > 0 && i < pts.length - 1 && Math.abs(p[1]) > 60 && Math.abs(p[0] - X) < bd) { bd = Math.abs(p[0] - X); best = i; } }); if (best > 0) marks.push(best); });
      out.push({ pts, marks, y0 });
    });
    return out;
  })();

  const hook = {
    say: ['In 1820 Hans Christian Ørsted noticed that a compass needle near a wire moved whenever he switched the current on.', 'Here is a wire coming straight out of the screen, ringed by compasses. With no current they all point north. Switch the current on, and they swing round into a circle.', ['An electric current makes a magnetic field. This lecture is about the shape of that field, and how we put it to use.', 1]],
    draw(r, S) {
      const c = C(), cx = 480, cy = 290, ton = S.B[1] == null ? 1e9 : S.B[1] + (S.D[1] || 8) * 0.55, k = ease((S.t - ton) / 1.4);
      V.head(r, S, 'Magnetic effect of a current · 0625 4.5.3', 'A compass and a current');
      wireEnd(r, cx, cy, true);
      for (let i = 0; i < 10; i++) { const th = (i / 10) * TAU, x = cx + 120 * Math.cos(th), y = cy + 120 * Math.sin(th); compass(r, x, y, turn(-Math.PI / 2, th - Math.PI / 2, k)); }
      r.txt(S.t >= ton ? 'current on' : 'current off', cx, 450, { size: 16, sans: true, align: 'center', c: S.t >= ton ? c.yellow : c.greyB, a: S.at(1, 0.6) });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('current → magnetic field', 800, 290, { size: 18, sans: true, align: 'center', c: c.ink, a: a2 });
    }
  };

  const wire = {
    say: ['Around a straight wire, the field lines are circles centred on the wire. You can see the pattern with iron filings sprinkled on a card, or by moving a plotting compass around the wire.', 'The direction comes from the right-hand grip rule: point your right thumb along the current, and your fingers curl the way the field goes. Here the current comes towards you, so the field runs anticlockwise.', 'Reverse the current and the field reverses: every compass needle swings round.', ['The field is strongest close to the wire, so the circles are drawn closer together there and spread out further away. A bigger current makes the whole field stronger.', 1]],
    draw(r, S) {
      const c = C(), cx = 270, cy = 290, rev = S.b >= 2 ? ease(S.since(2) / 1.2) : 0, flip = rev > 0.5, big = S.at(3, 1.2), d = flip ? -1 : 1;
      V.head(r, S, 'The field of a straight wire', 'Circles around the current');
      const ring = (rad, a) => { if (a <= 0) return; r.circle(cx, cy, rad, { c: c.blueA, w: 1.6, a }); r.arrow(cx + 7 * d, cy - rad, cx - 7 * d, cy - rad, { c: c.blueA, w: 1.6, head: 9, a }); r.arrow(cx - 7 * d, cy + rad, cx + 7 * d, cy + rad, { c: c.blueA, w: 1.6, head: 9, a }); };
      const a0 = S.at(0, 1);
      [30, 43.5, 63, 91.5, 132.7].forEach((rad) => ring(rad, a0 * (1 - big)));
      [22, 28.6, 37.2, 48.3, 62.8, 81.6, 106, 138, 179].forEach((rad) => { if (rad < 175) ring(rad, big); });
      wireEnd(r, cx, cy, !flip);
      for (let i = 0; i < 8; i++) { const th = (i / 8) * TAU + 0.39, x = cx + 112 * Math.cos(th), y = cy + 112 * Math.sin(th); compass(r, x, y, th - Math.PI / 2 + Math.PI * rev, a0); }
      const g = S.at(1, 0.8) * (1 - S.at(3, 0.6));
      if (g > 0) {
        const X = 740, Y = 290, ell = (y, front) => { const pts = []; for (let j = 0; j <= 24; j++) { const t = front ? (j / 24) * Math.PI : Math.PI + (j / 24) * Math.PI; pts.push([X + 62 * Math.cos(t), y + 16 * Math.sin(t)]); } r.poly(pts, { c: c.blueA, w: 2, a: g * (front ? 1 : 0.4) }); };
        [220, 290, 360].forEach((y) => ell(y, false)); r.arrow(X, 410, X, 160, { c: c.orange, w: 4, head: 14, a: g }); [220, 290, 360].forEach((y) => { ell(y, true); r.arrow(X - 4, y + 16, X + 10, y + 16, { c: c.blueA, w: 2, head: 9, a: g }); });
        r.txt('current', X + 14, 170, { size: 14, sans: true, c: c.orange, a: g }); r.txt('field', X + 70, 290, { size: 14, sans: true, c: c.blueA, a: g });
        r.txt('thumb along the current,', X, 432, { size: 14, sans: true, align: 'center', c: c.greyB, a: g }); r.txt('fingers curl with the field', X, 452, { size: 14, sans: true, align: 'center', c: c.greyB, a: g });
      }
      if (big > 0) {
        const G = V.graph(r, { x: 590, y: 420, w: 260, h: 230, xr: [0, 5], yr: [0, 5], xl: 'distance', yl: 'field strength', grid: false });
        G.draw(big); G.curve((x) => 1 / x, 0.2, 5, { c: c.blueA, p: big, w: 2.5 }); G.curve((x) => 2 / x, 0.4, 5, { c: c.yellow, p: big, w: 2.5 });
        r.line(700, 205, 724, 205, { c: c.yellow, w: 2.5, a: big }); r.txt('current 2I', 732, 205, { size: 13, sans: true, c: c.yellow, a: big }); r.line(700, 228, 724, 228, { c: c.blueA, w: 2.5, a: big }); r.txt('current I', 732, 228, { size: 13, sans: true, c: c.blueA, a: big });
      }
    }
  };

  const solenoid = {
    say: ['Wind the wire into a long coil, a solenoid, and the fields of all the turns add together. Inside, the field is strong and uniform: straight, parallel, evenly spaced lines.', 'Outside, the field has the same shape as a bar magnet’s. One end acts as a north pole, the other as a south pole.', 'To find which end is north, grip the coil with your right hand so your fingers curl the way the current flows: your thumb points to the north pole. Reverse the current, and the poles swap.', ['Put a soft iron core inside and the field becomes far stronger. That is an electromagnet: a magnet you can switch on and off. More turns or more current make it stronger still.', 1]],
    draw(r, S) {
      const c = C(), X0 = 430, Y0 = 290, rev = (S.b === 2 && S.since(2) > Math.max(3, (S.D[2] || 10) - 3.5)) || S.b >= 3, d = rev ? -1 : 1, core = S.at(3, 0.8);
      const a0 = S.at(0, 1), a1 = S.at(1, 1), lw = 1.4 + 0.8 * core, la = 0.55 + 0.4 * core;
      V.head(r, S, 'The field of a solenoid', 'A coil behaves like a bar magnet');
      SOL.forEach(({ pts, marks, y0 }) => [1, -1].forEach((sg) => {
        const P = pts.map(([x, y]) => [X0 + x, Y0 - sg * y]);
        if (a1 > 0) r.poly(P, { c: c.blueA, w: lw, a: la * a1 }); else if (a0 > 0) r.line(X0 - 128, Y0 - sg * y0, X0 + 128, Y0 - sg * y0, { c: c.blueA, w: lw, a: la * a0 });
        if (a1 > 0) marks.forEach((i) => { const [px, py] = P[i - 1], [qx, qy] = P[i + 1], [mx, my] = P[i], L = Math.hypot(qx - px, qy - py) || 1, ux = ((qx - px) / L) * 7 * d, uy = ((qy - py) / L) * 7 * d; r.arrow(mx - ux, my - uy, mx + ux, my + uy, { c: c.blueA, w: 1.6, head: 9, a: a1 }); });
        r.arrow(X0 - 50 - 7 * d, Y0 - sg * y0, X0 - 50 + 7 * d, Y0 - sg * y0, { c: c.blueA, w: 1.6, head: 9, a: Math.max(a0, a1) });
      }));
      if (core > 0) r.rect(X0 - 145, Y0 - 16, 290, 32, { fill: c.greyD, fa: 0.95, c: c.greyB, w: 1.5, a: core });
      V.coil(r, X0 - 130, X0 + 130, Y0, 52, 9);
      r.poly([[X0 - 130, Y0 - 52], [X0 - 130, 160], [X0 - 30, 160]], { c: c.greyB, w: 2 }); r.poly([[X0 + 130, Y0 - 52], [X0 + 130, 160], [X0 + 30, 160]], { c: c.greyB, w: 2 });
      V.comp(r, 'cell', X0 - 30, 160, X0 + 30, 160, { flip: rev });
      V.flow(r, [[X0 - 30, 160], [X0 - 130, 160], [X0 - 130, Y0 - 52]], S.w * d, { speed: 40, gap: 26 }); V.flow(r, [[X0 + 130, Y0 - 52], [X0 + 130, 160], [X0 + 30, 160]], S.w * d, { speed: 40, gap: 26 });
      if (a1 > 0) { r.txt(rev ? 'S' : 'N', X0 + 175, Y0 + 1, { size: 26, align: 'center', c: rev ? c.blue : c.red, a: a1 }); r.txt(rev ? 'N' : 'S', X0 - 175, Y0 + 1, { size: 26, align: 'center', c: rev ? c.red : c.blue, a: a1 }); }
      const a2 = S.at(2, 0.6) * (1 - S.at(3, 0.5));
      if (a2 > 0) {
        [1, 4, 7].forEach((i) => { const xf = X0 - 130 + (260 * (i + 0.25)) / 9 + 0.32 * 52; r.arrow(xf, Y0 - 12 * d, xf, Y0 + 12 * d, { c: c.yellow, w: 2.5, head: 8, a: a2 }); });
        r.arrow(X0 + 140 * d, Y0 + 70, X0 + 205 * d, Y0 + 70, { c: c.yellow, w: 4, head: 14, a: a2 }); r.txt('thumb → N', X0 + 175 * d, Y0 + 96, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
        r.txt('fingers curl with the current', X0, 452, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
      }
      if (core > 0) r.txt('soft iron core: a much stronger field', X0, 452, { size: 16, sans: true, align: 'center', c: c.ink, a: core });
    }
  };

  /* a relay: low-current coil circuit on the left, high-current motor circuit on the right */
  const relay = {
    say: ['A relay uses an electromagnet as a switch: a small current in one circuit switches on a large current in another, like the starter motor of a car.', 'Close the switch. A small current flows in the coil, and the soft iron core becomes a magnet. It attracts the iron armature, which pivots and pushes the contacts together.', 'Now the second circuit is complete and a large current drives the motor. Open the switch: the core loses its magnetism, the spring pulls the armature back, and the motor stops.', ['The person, or the sensor, controlling the relay never touches the high-current circuit.', 1]],
    draw(r, S) {
      const c = C(), B = S.B, D = S.D, FM = 0.1113;
      const tOn1 = B[1] == null ? 1e9 : B[1] + 2, tOff = B[2] == null ? 1e9 : B[2] + Math.max(2, (D[2] || 8) - 3.5), tOn2 = B[3] == null ? 1e9 : B[3] + 0.5;
      const sw = (S.t >= tOn1 && S.t < tOff) || S.t >= tOn2, ph = FM * (ease((S.t - tOn1 - 0.2) / 0.35) - ease((S.t - tOff - 0.2) / 0.35) + ease((S.t - tOn2 - 0.2) / 0.35)), shut = ph > 0.97 * FM;
      const P = (u, v) => [420 + u * Math.cos(ph) + v * Math.sin(ph), 270 - u * Math.sin(ph) + v * Math.cos(ph)];
      V.head(r, S, 'Relays', 'A small current switches a large one');
      /* low-current circuit */
      r.poly([[228, 316], [228, 420]], { c: c.greyB, w: 2 }); V.comp(r, 'cell', 228, 420, 290, 420); V.comp(r, 'switch', 290, 420, 352, 420, { closed: sw }); r.poly([[352, 420], [352, 316]], { c: c.greyB, w: 2 });
      if (sw) V.flow(r, [[228, 316], [228, 420], [352, 420], [352, 316]], S.w, { speed: 30, gap: 24 });
      if (sw) r.glow(350, 296, 40, c.blue, 0.35);
      r.rect(220, 285, 140, 22, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 });
      V.coil(r, 228, 352, 296, -20, 7);
      /* armature, pivot and spring */
      r.spring(490, P(70, 5)[1], 490, 336, { coils: 6, amp: 6, c: c.greyB, w: 1.6 }); r.line(474, 336, 506, 336, { c: c.greyB, w: 2 });
      r.poly([P(-90, -5), P(140, -5), P(140, 5), P(-90, 5)], { fill: '#5d646f', fa: 1, c: c.greyB, w: 1.5, close: true });
      r.poly([P(125, -5), P(139, -5), P(139, -11), P(125, -11)], { fill: c.gold, fa: 1, close: true, stroke: false });
      r.poly([[420, 274], [410, 292], [430, 292]], { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5, close: true }); r.dot(420, 270, { r: 4, c: c.ink });
      r.rect(544, 236, 20, 10, { fill: c.gold, fa: 1, stroke: false });
      /* high-current circuit */
      r.poly([[554, 236], [554, 170], [760, 170]], { c: c.greyB, w: 2 }); V.comp(r, 'motor', 760, 170, 760, 300); r.poly([[760, 300], [760, 420]], { c: c.greyB, w: 2 });
      V.comp(r, 'battery', 760, 420, 640, 420); r.poly([[640, 420], [420, 420], [420, 292]], { c: c.greyB, w: 2 });
      if (shut) { V.flow(r, [[420, 292], [420, 420], [640, 420], [760, 420], [760, 170], [554, 170], [554, 246], ...[P(132, 0), P(0, 0)]], S.w, { speed: 70, gap: 22, c: c.yellow }); const m = S.w * 5; r.arcArrow(760, 235, 26, m, m + 2.2, { c: c.green, w: 2.5, head: 9 }); }
      const al = S.at(0, 0.6, 1);
      if (al > 0) {
        r.txt('coil on an iron core', 290, 260, { size: 13, sans: true, align: 'center', c: c.greyB, a: al }); r.txt('armature', 330, 232, { size: 13, sans: true, align: 'center', c: c.greyB, a: al });
        r.txt('contacts', 580, 228, { size: 13, sans: true, c: c.gold, a: al }); r.txt('spring', 500, 350, { size: 13, sans: true, c: c.greyB, a: al });
        r.txt('small current', 290, 448, { size: 14, sans: true, align: 'center', c: c.blueA, a: al }); r.txt('large current', 600, 448, { size: 14, sans: true, align: 'center', c: c.yellow, a: al });
      }
    }
  };

  /* a loudspeaker in cross-section: pot magnet (N centre pole, S outer ring), coil in the gaps, cone */
  const speaker = {
    say: ['A loudspeaker turns an electrical signal into sound. A coil of wire sits in the strong field of a permanent magnet, and is fixed to a paper cone.', 'A current in the coil feels a force in the field. The signal is an alternating current, so the force keeps reversing, pushing the coil and the cone out and in.', ['The vibrating cone pushes on the air, sending out compressions and rarefactions: a sound wave, with the same frequency as the current.', 1]],
    draw(r, S) {
      const c = C(), w = TAU * 0.8, t = S.w, on = S.at(1, 0.8), I = on * Math.sin(w * t), u = -14 * I, aw = S.at(2, 1);
      V.head(r, S, 'Loudspeakers', 'A force on a coil makes sound');
      r.rect(140, 190, 20, 200, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 });
      r.rect(160, 190, 100, 45, { fill: c.blue, fa: 0.75, c: c.ink, w: 1.5 }); r.rect(160, 345, 100, 45, { fill: c.blue, fa: 0.75, c: c.ink, w: 1.5 }); r.rect(160, 262, 100, 56, { fill: c.red, fa: 0.75, c: c.ink, w: 1.5 });
      r.txt('S', 186, 213, { size: 16, align: 'center', c: '#ffffff' }); r.txt('S', 186, 368, { size: 16, align: 'center', c: '#ffffff' }); r.txt('N', 186, 291, { size: 16, align: 'center', c: '#ffffff' });
      [[178, 258, 240], [178, 322, 340]].forEach(([x, y1, y2]) => r.arrow(x, y1, x, y2, { c: c.blueA, w: 2, head: 7 }));
      r.line(205 + u, 241, 262 + u, 241, { c: c.greyB, w: 1.5 }); r.line(205 + u, 338, 262 + u, 338, { c: c.greyB, w: 1.5 });
      [214, 230, 246].forEach((x) => [[248.5, 1], [331.5, -1]].forEach(([y, s]) => { r.circle(x + u, y, 6, { c: c.orange, w: 2, fill: '#1a1208', fa: 1 }); const q = s * I; if (q > 0.12) r.dot(x + u, y, { r: 2.4, c: c.orange }); else if (q < -0.12) V.cross(r, x + u, y, { s: 3.4, c: c.orange }); }));
      const rx = 400 + 0.5 * u; r.line(262 + u, 241, rx, 150, { c: c.ink, w: 2.5 }); r.line(262 + u, 338, rx, 430, { c: c.ink, w: 2.5 });
      r.poly(Array.from({ length: 21 }, (_, j) => { const th = -Math.PI / 2 + (j / 20) * Math.PI; return [262 + u + 22 * Math.cos(th), 289.5 + 48.5 * Math.sin(th)]; }), { c: c.ink, w: 2 });
      r.line(rx, 142, rx, 150, { c: c.greyB, w: 4 }); r.line(rx, 430, rx, 438, { c: c.greyB, w: 4 });
      if (on > 0 && Math.abs(I) > 0.15) V.force(r, 350 + u, 290, I > 0 ? -1 : 1, 0, 50 * Math.abs(I), '', { c: c.red, w: 3 }); if (Math.abs(I) > 0.15) r.txt('force on the coil', 350 + u, 318, { size: 13, sans: true, align: 'center', c: c.red });
      if (aw > 0) for (let k = 0; k < 40; k++) { const x0 = 420 + 12 * k, xi = x0 - 9 * Math.sin(w * t - (TAU / 160) * (x0 - 400)); r.line(xi, 165, xi, 425, { c: c.blueA, w: 1.5, a: 0.45 * aw }); }
      if (on > 0) { const G = V.graph(r, { x: 600, y: 150, w: 250, h: 44, xr: [0, 2.5], yr: [-1.2, 1.2], xl: 'time', yl: 'a.c. current', grid: false }); G.draw(on); G.curve((x) => Math.sin(w * (t - 2.5 + x)), 0, 2.5, { c: c.orange, w: 2, a: on, n: 120 }); G.dot(2.5, Math.sin(w * t), { r: 4, c: c.orange, a: on }); }
      const al = S.at(0, 0.6, 1) * (1 - S.at(1, 0.6)); if (al > 0) { r.txt('permanent magnet', 200, 412, { size: 13, sans: true, align: 'center', c: c.greyB, a: al }); r.txt('coil', 300, 205, { size: 13, sans: true, c: c.orange, a: al }); r.line(296, 210, 252, 243, { c: c.orange, w: 1, a: al }); r.txt('paper cone', 420, 140, { size: 13, sans: true, c: c.ink, a: al }); }
      if (aw > 0) r.txt('sound wave: compressions and rarefactions', 660, 448, { size: 14, sans: true, align: 'center', c: c.blueA, a: aw });
    }
  };

  const exam = {
    say: ['An exam-style question. The core of a relay is made of soft iron. Explain why a steel core would not be suitable.', ['Then state two ways of making the electromagnet stronger. Pause and try.', 6], 'Switch the current off. Soft iron is easily magnetised, but loses its magnetism as soon as the current stops, so the armature is released. Steel stays magnetised: it would keep holding the armature, and the contacts would stay closed.', ['To make the electromagnet stronger: increase the current, or use more turns of wire on the coil.', 1]],
    draw(r, S) {
      const c = C(), off = S.b >= 2, fall = off ? ease(S.since(2) / 0.9) : 0;
      V.head(r, S, 'Exam practice', 'Soft iron or steel?');
      [[270, 'soft iron', true], [690, 'steel', false]].forEach(([x, name, soft]) => {
        r.rect(x - 130, 230, 260, 26, { fill: soft ? c.greyD : '#4a5361', fa: 1, c: c.greyB, w: 1.5 }); V.coil(r, x - 110, x + 110, 243, 22, 8);
        r.txt(name, x, 190, { size: 18, sans: true, align: 'center', c: c.ink });
        [-60, 0, 60].forEach((dx, i) => { const drop = soft ? fall * (70 + i * 15) : 0, a = soft ? 1 - fall : 1; for (let k = 0; k < 3; k++) r.rr(x + dx - 5, 268 + k * 32 + drop, 10, 28, 5, { c: c.greyB, w: 2, a }); });
        if (off) r.txt(soft ? 'loses its magnetism: clips fall' : 'stays magnetised: clips held', x, 395, { size: 15, sans: true, align: 'center', c: soft ? c.green : c.red });
      });
      r.txt(off ? 'current off' : 'current on', 480, 140, { size: 16, sans: true, align: 'center', c: off ? c.greyB : c.yellow });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('stronger: more current · more turns', 480, 445, { size: 18, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A current in a straight wire makes circular field lines, strongest close to the wire. The right-hand grip rule gives their direction.', 'A solenoid’s field is like a bar magnet’s, and uniform inside. An iron core turns it into a strong electromagnet.', ['Electromagnets are at work in relays, where a small current switches a large one, and in loudspeakers, where a force on a coil drives the cone.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8), a2 = S.at(2, 0.8), a3 = S.at(3, 0.8);
      V.head(r, S, 'Summary', 'The magnetic effect of a current');
      if (a1 > 0) { [24, 36, 54, 80].forEach((rad) => r.circle(200, 280, rad, { c: c.blueA, w: 1.6, a: a1 })); wireEnd(r, 200, 280, true, a1); r.txt('wire: circles, weaker further out', 200, 395, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      if (a2 > 0) { V.coil(r, 400, 560, 280, 40, 7, { a: a2 }); r.txt('N', 590, 281, { size: 22, align: 'center', c: c.red, a: a2 }); r.txt('S', 370, 281, { size: 22, align: 'center', c: c.blue, a: a2 }); r.txt('solenoid: like a bar magnet', 480, 395, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 }); }
      if (a3 > 0) { r.txt('relays', 790, 250, { size: 20, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('loudspeakers', 790, 300, { size: 20, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('uses of electromagnets', 790, 395, { size: 14, sans: true, align: 'center', c: c.greyB, a: a3 }); }
    }
  };

  WL.vizDef('gcse-electromagnets', {
    hook: [hook], demo: false,
    plan: ['The field around a straight wire', 'The field of a solenoid', 'Electromagnets in relays', 'Electromagnets in loudspeakers'],
    chapters: [['Field of a straight wire', [wire]], ['Field of a solenoid', [solenoid]], ['Relays', [relay]], ['Loudspeakers', [speaker]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
