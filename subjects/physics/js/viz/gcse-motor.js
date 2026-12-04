/* Twistor visual lecture — Cambridge IGCSE 0625 4.5.5 The d.c. motor. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI, H = Math.PI / 2;

  const pole = (r, x, y, w, h, n, a = 1) => { const c = C(); r.rect(x, y, w, h, { fill: n ? c.red : c.blue, fa: 0.75, c: c.ink, w: 1.5, a }); r.txt(n ? 'N' : 'S', x + w / 2, y + h / 2 + 1, { size: 20, align: 'center', c: '#ffffff', a }); };
  const side = (r, x, y, i, a = 1) => { const c = C(); r.circle(x, y, 12, { c: c.orange, w: 2.5, fill: '#1a1208', fa: 1, a }); if (i > 0) r.dot(x, y, { r: 3.5, c: c.orange, a }); else if (i < 0) V.cross(r, x, y, { s: 5, c: c.orange, a }); };

  /* the coil seen end-on between N (left) and S (right); th is the math angle of side A; iA = +1 when side A carries current out of the page */
  const CX = 280, CY = 290, CR = 90;
  const endOn = (r, th, iA, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, F = o.F == null ? 55 : o.F, cx = o.cx || CX, cy = o.cy || CY, R = o.R || CR;
    if (o.poles !== false) { pole(r, cx - 190, 170, 45, 240, true, a); pole(r, cx + 145, 170, 45, 240, false, a); for (let k = 0; k < 6; k++) { const y = 190 + k * 40; r.line(cx - 145, y, cx + 145, y, { c: c.blueA, w: 1.3, a: 0.38 * a }); r.arrow(cx + 118, y, cx + 132, y, { c: c.blueA, w: 1.3, head: 8, a: 0.55 * a }); } }
    const A = [cx + R * Math.cos(th), cy - R * Math.sin(th)], B = [cx - R * Math.cos(th), cy + R * Math.sin(th)];
    r.line(A[0], A[1], B[0], B[1], { c: c.orange, w: 3, a: 0.7 * a }); r.dot(cx, cy, { r: 4.5, c: c.greyB, a });
    if (F > 0 && iA) { V.force(r, A[0], A[1] - 14 * iA, 0, -iA, F, '', { c: c.red, w: 3.5, a }); V.force(r, B[0], B[1] + 14 * iA, 0, iA, F, '', { c: c.red, w: 3.5, a }); }
    side(r, A[0], A[1], iA, a); side(r, B[0], B[1], -iA, a);
    return { A, B };
  };
  const comm = (th) => (Math.cos(th) >= 0 ? 1 : -1);   /* with a commutator the side on the right always carries current out of the page */

  const hook = {
    say: ['A fan, a drill, the motor in an electric car: they all use the force on a current in a magnetic field to make something spin.', ['The trick is to bend the wire into a coil. The forces on its two sides push in opposite directions, and the coil turns. This lecture is about how a d.c. motor keeps it turning.', 1]],
    draw(r, S) {
      const c = C(), th = (TAU / 5) * S.w;
      V.head(r, S, 'The d.c. motor · 0625 4.5.5', 'Turning a force into rotation');
      endOn(r, th, comm(th), { a: 1 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.arcArrow(CX, CY, CR + 40, -0.5, -0.5 - 1.6, { c: c.green, w: 3, head: 12, a: a1 }); r.txt('the coil turns', 700, 290, { size: 18, sans: true, align: 'center', c: c.ink, a: a1 }); }
    }
  };

  const couple = {
    say: ['Here is a single coil, seen end-on, between the poles of a magnet. Current flows out of the page along one side and into the page along the other.', 'So the two sides feel forces in opposite directions: one up, one down. Together they turn the coil about its axle. This is the turning effect of a current-carrying coil.', 'The turning effect is biggest when the coil is parallel to the field, because the forces then act furthest from the axle. As the coil turns towards the vertical, the forces act closer and closer to the axle.', ['When the coil is vertical, the forces act straight through the axle and the turning effect is zero.', 1]],
    draw(r, S) {
      const c = C(); let th = 0;
      if (S.b >= 2) th = 1.4 * ease(S.since(2) / Math.max(3, (S.D[2] || 8) - 1)); if (S.b >= 3) th = 1.4 + (H - 1.4) * ease(S.since(3) / 1.5);
      V.head(r, S, 'The turning effect', 'Two forces, one turn');
      const { A, B } = endOn(r, th, S.at(0, 0.6, 1.5) > 0.5 ? 1 : 0, { F: S.b >= 1 ? 55 * S.at(1, 0.6) : 0 });
      if (S.b >= 1) { const d = CR * Math.cos(th); if (d > 3) { r.line(CX, CY, A[0], CY, { c: c.yellow, w: 1.6, dash: [5, 4] }); r.line(A[0], A[1], A[0], CY, { c: c.greyB, w: 1.2, dash: [4, 4] }); r.line(CX, CY, B[0], CY, { c: c.yellow, w: 1.6, dash: [5, 4] }); r.line(B[0], B[1], B[0], CY, { c: c.greyB, w: 1.2, dash: [4, 4] }); r.txt('distance from axle', CX + d / 2, CY + 22, { size: 12, sans: true, align: 'center', c: c.yellow }); } if (S.b === 1) r.arcArrow(CX, CY, CR + 36, -0.3, -0.3 - 1.4, { c: c.green, w: 3, head: 12, a: S.at(1, 0.6, 1) }); }
      const ag = S.at(2, 0.8);
      if (ag > 0) {
        const G = V.graph(r, { x: 590, y: 420, w: 280, h: 210, xr: [0, H], yr: [0, 1.15], xl: 'angle', yl: 'turning effect', grid: false });
        G.draw(ag); G.curve(Math.cos, 0, H, { upto: th, c: c.yellow, w: 3 }); G.dot(th, Math.cos(th), { r: 6, c: c.yellow, glow: true });
        [[0, '0°'], [H / 3, '30°'], [(2 * H) / 3, '60°'], [H, '90°']].forEach(([v, s]) => r.txt(s, G.X(v), 437, { size: 12, sans: true, align: 'center', c: c.dim, a: ag }));
        G.text('parallel to field', 0.04, 1.08, { c: c.greyB, size: 12, a: ag });
      }
    }
  };

  const factors = {
    say: ['Three changes make the turning effect bigger: more turns of wire on the coil, a larger current, or a stronger magnet.', 'Each one increases the force on each side of the coil. Twice the turns means twice as much wire carrying current through the field, so twice the force.', ['A bigger turning effect makes the motor spin faster, or lets it turn a heavier load.', 1]],
    draw(r, S) {
      const c = C(), items = [['to start with', 1, c.greyB], ['more turns', 2, c.orange], ['larger current', 2, c.yellow], ['stronger magnet', 1.6, c.blueA]];
      V.head(r, S, 'Making it stronger', 'Turns, current, field');
      items.forEach(([name, f, col], i) => {
        const a = i ? S.at(0, 0.6, 0.8 + i * 1.2) : S.at(0, 0.6); if (a <= 0) return;
        const x = 180 + i * 200, y = 200, th = 1.3 * f * S.w;
        r.circle(x, y, 46, { c: c.greyD, w: 1.5, a }); r.line(x + 38 * Math.cos(th), y - 38 * Math.sin(th), x - 38 * Math.cos(th), y + 38 * Math.sin(th), { c: col, w: 3, a }); r.dot(x + 38 * Math.cos(th), y - 38 * Math.sin(th), { r: 5, c: col, a }); r.dot(x - 38 * Math.cos(th), y + 38 * Math.sin(th), { r: 5, c: col, a }); r.dot(x, y, { r: 3, c: c.greyB, a });
        const h = 70 * f * S.at(1, 0.8, i * 0.3); if (h > 0.5) r.rect(x - 32, 420 - h, 64, h, { fill: col, fa: 0.55, c: col, w: 1.5 }); r.txt(name, x, 440, { size: 14, sans: true, align: 'center', c: col, a });
      });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('force on each side', 90, 300, { size: 13, sans: true, c: c.greyB, a: a1 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('bigger turning effect → faster spin', 480, 120, { size: 16, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  /* the split-ring commutator, end-on: the half joined to side A is orange, the other gold; brushes left (−) and right (+) */
  const ring = (r, th, cx, cy, a = 1) => {
    const c = C(), Rr = 46, g = 0.16, arc = (m0, m1, col) => { const pts = []; for (let j = 0; j <= 24; j++) { const m = m0 + ((m1 - m0) * j) / 24; pts.push([cx + Rr * Math.cos(m), cy - Rr * Math.sin(m)]); } r.poly(pts, { c: col, w: 11, a }); };
    arc(th - H + g, th + H - g, c.orange); arc(th + H + g, th + 3 * H - g, c.gold);
    r.dot(cx, cy, { r: 4, c: c.greyB, a });
    [[1, '+'], [-1, '−']].forEach(([s, t]) => { r.rect(cx + s * (Rr + 6) - (s > 0 ? 0 : 22), cy - 11, 22, 22, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5, a }); r.txt(t, cx + s * (Rr + 44), cy - 22, { size: 18, sans: true, align: 'center', c: s > 0 ? c.red : c.blueA, a }); });
    r.poly([[cx + Rr + 28, cy], [cx + Rr + 70, cy], [cx + Rr + 70, cy + 110], [cx + 30, cy + 110]], { c: c.greyB, w: 2, a }); V.comp(r, 'battery', cx + 30, cy + 110, cx - 30, cy + 110, { a }); r.poly([[cx - 30, cy + 110], [cx - Rr - 70, cy + 110], [cx - Rr - 70, cy], [cx - Rr - 28, cy]], { c: c.greyB, w: 2, a });
  };

  const commutator = {
    say: ['A simple coil has a problem. Once it passes the vertical, the forces try to turn it back the other way, so it just rocks to and fro.', 'The fix is a split-ring commutator: a ring cut into two halves, each joined to one end of the coil, turning with it. Fixed carbon brushes press on the ring and connect it to the battery.', 'Every half turn, just as the coil passes the vertical, the two halves swap brushes. That reverses the current in the coil, so the forces keep turning it the same way.', ['So the coil spins continuously. The current in each side reverses every half turn, but the turning effect always acts in the same direction.', 1]],
    draw(r, S) {
      const c = C(), spin = S.b >= 2, th = spin ? (TAU / 6) * S.since(2) : H + 0.85 * Math.cos(2.4 * S.w), iA = spin ? comm(th) : 1;
      V.head(r, S, 'The split-ring commutator', 'Keeping the coil turning one way');
      endOn(r, th, iA, { F: 45 });
      r.txt(spin ? 'with a commutator: keeps turning' : 'no commutator: rocks to and fro', CX, 121, { size: 15, sans: true, align: 'center', c: spin ? c.green : c.red });
      const a1 = S.at(1, 0.8); if (a1 > 0) { ring(r, th, 720, 200, a1); r.txt('split ring', 720, 128, { size: 14, sans: true, align: 'center', c: c.gold, a: a1 }); r.txt('brush', 790, 230, { size: 12, sans: true, c: c.greyB, a: a1 }); }
      const a3 = S.at(3, 0.8);
      if (a3 > 0) {
        const G = V.graph(r, { x: 590, y: 455, w: 290, h: 110, xr: [0, TAU], yr: [-1.2, 1.2], xl: 'angle', grid: false }); G.draw(a3);
        G.curve((x) => (Math.cos(x) >= 0 ? 0.8 : -0.8), 0, TAU, { c: c.orange, w: 2, a: a3, n: 400 }); G.curve((x) => Math.abs(Math.cos(x)), 0, TAU, { c: c.yellow, w: 2.5, a: a3 });
        const u = ((th % TAU) + TAU) % TAU; G.dot(u, Math.abs(Math.cos(u)), { r: 5, c: c.yellow, a: a3 });
        r.txt('turning effect', 600, 340, { size: 12, sans: true, c: c.yellow, a: a3 }); r.txt('current in side A', 720, 340, { size: 12, sans: true, c: c.orange, a: a3 });
      }
    }
  };

  const exam = {
    say: ['An exam-style question about a simple d.c. motor.', ['State the purpose of the split-ring commutator, and give two ways of making the motor spin faster. Pause and try.', 6], 'The commutator reverses the current in the coil every half turn, as the coil passes the vertical, so the forces on the sides keep turning the coil in the same direction.', ['To make it spin faster: increase the current, use more turns on the coil, or use a stronger magnet.', 1]],
    draw(r, S) {
      const c = C(), th = (TAU / 7) * S.w;
      V.head(r, S, 'Exam practice', 'The commutator and the speed');
      endOn(r, th, comm(th), { F: 40 }); ring(r, th, 720, 200);
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(620, 340, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 646, 341, { size: 16, sans: true, c: c.yellow, a }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('reverses the current every half turn', 720, 380, { size: 15, sans: true, align: 'center', c: c.green, a: a2 }); r.txt('→ turns the same way all the time', 720, 402, { size: 15, sans: true, align: 'center', c: c.green, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('faster: more current · more turns · stronger magnet', CX + 30, 452, { size: 15, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A current-carrying coil in a magnetic field feels a turning effect, because the forces on its two sides act in opposite directions.', 'The turning effect is bigger with more turns, more current or a stronger magnet, and largest when the coil is parallel to the field.', ['A split-ring commutator reverses the current every half turn, so a d.c. motor keeps turning the same way.', 1]],
    draw(r, S) {
      const c = C(), th = (TAU / 6) * S.w, a1 = S.at(1, 0.8), a2 = S.at(2, 0.8), a3 = S.at(3, 0.8);
      V.head(r, S, 'Summary', 'The d.c. motor');
      if (a1 > 0) endOn(r, th, comm(th), { a: a1, F: 40 });
      if (a2 > 0) r.txt('more turns · more current · stronger magnet', 720, 300, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 });
      if (a3 > 0) r.txt('commutator: reverses the current every half turn', 720, 340, { size: 16, sans: true, align: 'center', c: c.gold, a: a3 });
    }
  };

  WL.vizDef('gcse-motor', {
    hook: [hook], demo: false,
    plan: ['The turning effect on a coil', 'What makes the turning effect bigger', 'The split-ring commutator'],
    chapters: [['The turning effect', [couple]], ['Making it stronger', [factors]], ['The commutator', [commutator]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
