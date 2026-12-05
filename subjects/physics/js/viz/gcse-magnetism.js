/* Twistor visual lecture — Cambridge IGCSE 0625 4.5.4 Force on a current-carrying conductor. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  const wireEnd = (r, x, y, out, a = 1, s = 14) => { const c = C(); r.circle(x, y, s, { c: c.orange, w: 2.5, fill: '#1a1208', fa: 1, a }); if (out) r.dot(x, y, { r: s * 0.28, c: c.orange, a }); else V.cross(r, x, y, { s: s * 0.42, c: c.orange, a }); };
  const pole = (r, x, y, w, h, n, a = 1) => { const c = C(); r.rect(x, y, w, h, { fill: n ? c.red : c.blue, fa: 0.75, c: c.ink, w: 1.5, a }); r.txt(n ? 'N' : 'S', x + w / 2, y + h / 2 + 1, { size: Math.min(22, w * 0.6), align: 'center', c: '#ffffff', a }); };

  /* field lines of a uniform field (pointing right) plus the circular field of a wire carrying current out of the page:
     relative to the wire, y upwards; traced once. The field is weaker above the wire and stronger below. */
  const CAT = (() => {
    const k = 38, F = (x, y) => { const r2 = x * x + y * y + 4; return [1 - (k * y) / r2, (k * x) / r2]; };
    const trace = (x, y, closed) => {
      const pts = [[x, y]], x0 = x, y0 = y;
      for (let i = 0; i < 1600; i++) {
        const [bx, by] = F(x, y), L = Math.hypot(bx, by) || 1, [cx, cy] = F(x + (1.2 * bx) / L, y + (1.2 * by) / L), L2 = Math.hypot(cx, cy) || 1;
        x += (2.4 * cx) / L2; y += (2.4 * cy) / L2; if (i % 2 === 0) pts.push([x, y]);
        if (closed && i > 30 && Math.hypot(x - x0, y - y0) < 3) { pts.push([x0, y0]); break; }
        if (Math.abs(x) > 245 || Math.abs(y) > 150) { pts.push([x, y]); break; }
      }
      return pts;
    };
    const lines = []; for (let y = -105; y <= 105; y += 21) lines.push(trace(-242, y + 0.5, false));
    lines.push(trace(0, 22, true), trace(0, 32, true));
    return lines;
  })();
  const near = (pts, X) => { let b = 1, d = 1e9; pts.forEach((p, i) => { if (i > 0 && i < pts.length - 1 && Math.abs(p[0] - X) < d) { d = Math.abs(p[0] - X); b = i; } }); return b; };
  const flowArrow = (r, P, i, o) => { if (i <= 0 || i >= P.length - 1) return; const [px, py] = P[i - 1], [qx, qy] = P[i + 1], [mx, my] = P[i], L = Math.hypot(qx - px, qy - py) || 1, ux = ((qx - px) / L) * 7, uy = ((qy - py) / L) * 7; r.arrow(mx - ux, my - uy, mx + ux, my + uy, o); };

  /* the magnet and wire, end-on: N on the left, S on the right, field to the right; dy lifts the wire */
  const X0 = 380, Y0 = 290;
  const stage = (r, S, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, dy = o.dy || 0, mix = o.mix || 0;
    pole(r, 90, 150, 50, 280, true, a); pole(r, 620, 150, 50, 280, false, a);
    if (mix < 1) for (let k = 0; k < 7; k++) { const y = 170 + k * 40; r.line(140, y, 620, y, { c: c.blueA, w: 1.4, a: 0.5 * a * (1 - mix) }); r.arrow(523, y, 537, y, { c: c.blueA, w: 1.4, head: 9, a: 0.7 * a * (1 - mix) }); }
    if (o.circles) [26, 40, 60, 88].forEach((rad) => { const ca = o.circles * (1 - mix) * a; if (ca <= 0) return; r.circle(X0, Y0 - dy, rad, { c: c.orange, w: 1.4, a: 0.55 * ca }); r.arrow(X0 + 7, Y0 - dy - rad, X0 - 7, Y0 - dy - rad, { c: c.orange, w: 1.4, head: 8, a: 0.8 * ca }); r.arrow(X0 - 7, Y0 - dy + rad, X0 + 7, Y0 - dy + rad, { c: c.orange, w: 1.4, head: 8, a: 0.8 * ca }); });
    if (mix > 0) CAT.forEach((pts, j) => { const P = pts.map(([x, y]) => [X0 + x, Y0 - dy - y]); r.poly(P, { c: c.blueA, w: 1.5, a: 0.75 * mix * a }); if (j < CAT.length - 2) [-150, 150].forEach((X) => flowArrow(r, P, near(pts, X), { c: c.blueA, w: 1.4, head: 9, a: mix * a })); });
    wireEnd(r, X0, Y0 - dy, true, a);
  };

  const hook = {
    say: ['Put a wire between the poles of a magnet. With no current, nothing happens.', 'Switch on a current, and the wire is shoved sideways, as if by an invisible hand.', ['That push is what drives every electric motor, from a phone’s vibration motor to an electric car. This lecture is about where it comes from, and which way it acts.', 1]],
    draw(r, S) {
      const c = C(), on = S.b >= 1, k = on ? ease((S.since(1) - 1.2) / 0.6) : 0, dy = 60 * k;
      V.head(r, S, 'Force on a current-carrying conductor · 0625 4.5.4', 'A push from nowhere');
      stage(r, S, { dy });
      if (on && S.since(1) > 1.2) V.force(r, X0, Y0 - dy - 18, 0, -1, 60, 'force', { c: c.red, lx: 10, ly: 10 });
      r.txt(on && S.since(1) > 1 ? 'current on' : 'current off', X0, 455, { size: 16, sans: true, align: 'center', c: on && S.since(1) > 1 ? c.yellow : c.greyB });
    }
  };

  const catapult = {
    say: ['Why is there a force? The wire sits in the magnet’s uniform field, and the current makes its own circular field. Two fields overlap.', 'Add them together. Below the wire, the two fields point the same way and reinforce each other. Above it, they point in opposite directions and partly cancel.', ['The combined field lines are crowded together below the wire and spread out above it. Like stretched elastic, they push the wire upwards: the catapult effect. The force is from the stronger field towards the weaker field.', 1]],
    draw(r, S) {
      const c = C(), mix = S.at(1, 1.8), lift = S.b >= 2 ? 30 * Math.sin(Math.min(Math.PI / 2, S.since(2) * 0.9)) : 0;
      V.head(r, S, 'The catapult field', 'Two fields combine');
      stage(r, S, { circles: S.at(0, 0.8, 1.2), mix, dy: lift });
      const a1 = S.at(1, 0.6, 1.6); if (a1 > 0) [[X0 + 118, Y0 - 92, 'weaker field', c.greyB], [X0, Y0 + 128, 'stronger field', c.yellow]].forEach(([x, y, t, col]) => { r.rr(x - 62, y - 13, 124, 26, 8, { fill: '#0d1118', fa: 0.85, stroke: false, a: a1 }); r.txt(t, x, y, { size: 15, sans: true, align: 'center', c: col, a: a1 }); });
      if (S.b >= 2) V.force(r, X0, Y0 - lift - 18, 0, -1, 70, 'force', { c: c.red, lx: 10, ly: 10, a: S.at(2, 0.6) });
      if (S.b < 1) { const a0 = S.at(0, 0.6, 1.2); if (a0 > 0) { r.txt('magnet’s field', 760, 200, { size: 15, sans: true, c: c.blueA, a: a0 }); r.txt('wire’s field', 760, 230, { size: 15, sans: true, c: c.orange, a: a0 }); } }
    }
  };

  const reverse = {
    say: ['Which way does the force act? Start with the field to the right and the current coming out of the screen: the force is upwards.', 'Reverse the current, and the force reverses: now it is downwards.', 'Keep the current as it was, but reverse the field by swapping the poles: again the force reverses.', ['Reverse both, and the two reversals cancel: the force is upwards again. Reversing either the current or the field reverses the force.', 1]],
    draw(r, S) {
      const c = C(), P = [[250, 200, 1, 1, 'to start with'], [710, 200, -1, 1, 'current reversed'], [250, 375, 1, -1, 'field reversed'], [710, 375, -1, -1, 'both reversed']];
      V.head(r, S, 'Reversing the force', 'Current, field and force');
      P.forEach(([cx, cy, sI, sB, name], k) => {
        const a = S.at(k, 0.8); if (a <= 0) return; const up = sI * sB > 0;
        pole(r, cx - 170, cy - 55, 30, 110, sB > 0, a); pole(r, cx + 140, cy - 55, 30, 110, sB < 0, a);
        [-36, 0, 36].forEach((dy) => { r.line(cx - 140, cy + dy, cx + 140, cy + dy, { c: c.blueA, w: 1.3, a: 0.5 * a }); const xh = cx + 105 * sB; r.arrow(xh - 7 * sB, cy + dy, xh + 7 * sB, cy + dy, { c: c.blueA, w: 1.3, head: 8, a: 0.7 * a }); });
        wireEnd(r, cx, cy, sI > 0, a, 12);
        V.force(r, cx, cy + (up ? -16 : 16), 0, up ? -1 : 1, 40, '', { c: c.red, w: 3.5, a });
        r.txt(name, cx, cy + 74, { size: 14, sans: true, align: 'center', c: k ? c.yellow : c.greyB, a });
      });
    }
  };

  const flhr = {
    say: ['Fleming’s left-hand rule puts all three directions together. Hold the thumb and first two fingers of your left hand at right angles to each other.', 'Point your first finger along the field, from north to south, and your second finger along the current. Your thumb then points along the force, the direction of motion.', ['First finger: field. Second finger: current. Thumb: motion. Use the left hand for motors and forces; the right hand is for generators, where motion makes the current.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.6), a2 = S.at(1, 0.6, 1.6), a3 = S.at(1, 0.6, 3.2);
      V.head(r, S, 'Fleming’s left-hand rule', 'Field, current, motion');
      pole(r, 90, 180, 40, 220, true); pole(r, 430, 180, 40, 220, false);
      for (let k = 0; k < 5; k++) { const y = 200 + k * 45; r.line(130, y, 430, y, { c: c.blueA, w: 1.3, a: 0.5 }); r.arrow(393, y, 407, y, { c: c.blueA, w: 1.3, head: 8, a: 0.7 }); }
      wireEnd(r, 280, 290, true); V.force(r, 280, 272, 0, -1, 60, 'force', { c: c.red, lx: 10, ly: 10 });
      const X = 690, Y = 330, a0 = S.at(0, 0.8);
      if (a0 > 0) r.txt('left hand', X + 60, 160, { size: 18, sans: true, align: 'center', c: c.ink, a: a0 });
      if (a1 > 0) { r.arrow(X, Y, X + 150, Y, { c: c.blueA, w: 4, head: 14, a: a1 }); r.txt('First finger: Field', X + 78, Y + 26, { size: 15, sans: true, align: 'center', c: c.blueA, a: a1 }); }
      if (a2 > 0) { wireEnd(r, X, Y, true, a2, 16); r.txt('seCond finger: Current, out of the page', X - 20, Y + 58, { size: 15, sans: true, c: c.orange, a: a2 }); }
      if (a3 > 0) { r.arrow(X, Y - 18, X, Y - 140, { c: c.red, w: 4, head: 14, a: a3 }); r.txt('thuMb: Motion (force)', X + 14, Y - 128, { size: 15, sans: true, c: c.red, a: a3 }); }
      const a4 = S.at(2, 0.6); if (a4 > 0) r.txt('left hand: motors · right hand: generators', 480, 452, { size: 15, sans: true, align: 'center', c: c.yellow, a: a4 });
    }
  };

  /* beams of charged particles crossing a field into the page */
  const beams = {
    say: ['The same force acts on charged particles moving through a magnetic field, with no wire at all. Here the field points into the screen.', 'A beam of electrons enters from the left. Electrons are negative, so the current is in the opposite direction to their motion. The left-hand rule gives a downward force, and the beam curves down.', ['A beam of positive particles, moving the same way, is pushed the opposite way and curves upwards. The force is always at right angles to the motion, so the path bends into a circular arc.', 1]],
    draw(r, S) {
      const c = C(), R = 260, xe = 260, ye = 290;
      V.head(r, S, 'Beams of charged particles', 'Moving charges in a field');
      r.rect(xe, 150, 560, 280, { c: c.blueD, w: 1, a: 0.5 }); V.bfield(r, xe, 150, 560, 280, { gap: 40, c: c.blueA, a: 0.45 * S.at(0, 0.8) });
      r.txt('field into the page', 540, 140, { size: 14, sans: true, align: 'center', c: c.blueA, a: S.at(0, 0.8) });
      r.rect(90, 274, 90, 32, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 }); r.txt('beam', 135, 291, { size: 13, sans: true, align: 'center', c: c.greyB });
      const path = (sg) => { const pts = [[180, ye], [xe, ye]], cy = ye + sg * R; for (let i = 1; i <= 80; i++) { const th = -sg * Math.PI / 2 + sg * (i / 80) * 1.2, x = xe + R * Math.cos(th), y = cy + R * Math.sin(th); if (y < 150 || y > 430) { pts.push([x, y]); break; } pts.push([x, y]); } return pts; };
      [[1, 1, c.blueA, 'electrons (−)'], [-1, 2, c.red, 'positive particles (+)']].forEach(([sg, k, col, name]) => {
        const a = S.at(k, 0.8); if (a <= 0) return; const P = path(sg);
        r.poly(P, { c: col, w: 1.5, a: 0.4 * a, dash: [4, 6] }); V.flow(r, P, S.w, { speed: 90, gap: 34, c: col, a });
        const [ex, ey] = P[P.length - 1]; r.txt(name, ex + 14, ey + (sg > 0 ? -10 : 14), { size: 14, sans: true, c: col, a });
        const m = P[Math.min(P.length - 2, 12)]; V.force(r, m[0], m[1] + sg * 12, 0, sg, 36, '', { c: c.yellow, w: 2.5, a });
      });
      const a1 = S.at(1, 0.6, 2); if (a1 > 0) r.txt('conventional current: opposite to the electrons', 480, 456, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 * (1 - S.at(2, 0.5)) });
      const a2 = S.at(2, 0.6, 2); if (a2 > 0) r.txt('force ⟂ motion → circular arc', 480, 456, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  const exam = {
    say: ['An exam-style question. A wire runs between the poles of a magnet, north on the left and south on the right. The current flows into the page.', ['State the direction of the force on the wire, and give two ways of making the force larger. Pause and try.', 6], 'The field points from north to south, to the right. The current is into the page. By the left-hand rule, the force is downwards.', ['To increase the force: use a larger current, a stronger magnet, or a longer length of wire in the field.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Which way is the force?');
      pole(r, 90, 170, 44, 240, true); pole(r, 446, 170, 44, 240, false);
      for (let k = 0; k < 5; k++) { const y = 190 + k * 50; r.line(134, y, 446, y, { c: c.blueA, w: 1.3, a: 0.5 }); r.arrow(408, y, 422, y, { c: c.blueA, w: 1.3, head: 8, a: 0.7 }); }
      wireEnd(r, 290, 290, false);
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(600, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 626, 151, { size: 16, sans: true, c: c.yellow, a }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { V.force(r, 290, 308, 0, 1, 70, 'force down', { c: c.red, a: a2, lx: 10, ly: -6 }); r.txt('field →, current ⊗ → force ↓', 720, 230, { size: 17, sans: true, align: 'center', c: c.ink, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) ['larger current', 'stronger magnet', 'longer wire in the field'].forEach((t, i) => r.txt('· ' + t, 620, 300 + i * 30, { size: 17, sans: true, c: c.green, a: S.at(3, 0.6, i * 0.5) }));
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A current-carrying wire in a magnetic field feels a force, because its own field combines with the magnet’s.', 'Reverse the current, or reverse the field, and the force reverses. Fleming’s left-hand rule: first finger field, second finger current, thumb the motion.', ['Moving charged particles feel the same force, so beams curve in a magnetic field: positive and negative particles curve opposite ways.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8), a2 = S.at(2, 0.8), a3 = S.at(3, 0.8);
      V.head(r, S, 'Summary', 'Force on a current');
      if (a1 > 0) { CAT.forEach((pts) => r.poly(pts.filter(([x, y]) => Math.abs(x) < 130 && Math.abs(y) < 100).map(([x, y]) => [200 + x * 0.8, 290 - y * 0.8]), { c: c.blueA, w: 1.2, a: 0.6 * a1 })); wireEnd(r, 200, 290, true, a1, 11); V.force(r, 200, 276, 0, -1, 40, '', { c: c.red, w: 3, a: a1 }); r.txt('catapult field', 200, 400, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      if (a2 > 0) { r.txt('First finger: Field', 480, 250, { size: 16, sans: true, align: 'center', c: c.blueA, a: a2 }); r.txt('seCond finger: Current', 480, 282, { size: 16, sans: true, align: 'center', c: c.orange, a: a2 }); r.txt('thuMb: Motion', 480, 314, { size: 16, sans: true, align: 'center', c: c.red, a: a2 }); r.txt('left hand', 480, 400, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 }); }
      if (a3 > 0) { const arc = (sg, col) => { const pts = []; for (let i = 0; i <= 30; i++) { const th = -sg * Math.PI / 2 + sg * (i / 30) * 0.9; pts.push([700 + 150 * Math.cos(th), 290 + sg * 150 + 150 * Math.sin(th)]); } r.poly(pts, { c: col, w: 2.5, a: a3 }); }; arc(1, c.blueA); arc(-1, c.red); r.line(640, 290, 700, 290, { c: c.greyB, w: 2.5, a: a3 }); r.txt('beams curve', 760, 400, { size: 14, sans: true, align: 'center', c: c.greyB, a: a3 }); }
    }
  };

  WL.vizDef('gcse-magnetism', {
    hook: [hook], demo: false,
    plan: ['Why a current in a field feels a force', 'Reversing the current or the field', 'Fleming’s left-hand rule', 'Beams of charged particles'],
    chapters: [['The catapult field', [catapult]], ['Reversing the force', [reverse]], ['The left-hand rule', [flhr]], ['Charged-particle beams', [beams]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
