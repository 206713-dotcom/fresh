/* Twistor visual lecture — Cambridge 9702 3.1–3.2: momentum and Newton's laws; non-uniform motion, drag and terminal velocity. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const g = 9.81;
  /* a skydiver: mass 80 kg, drag k v² (k = 0.26 closed, 30 after the parachute opens at 25 s) */
  const SKY = (() => { const out = []; let v = 0, y = 0; for (let i = 0; i <= 4500; i++) { const t = i * 0.01, k = t < 25 ? 0.26 : 30, a = g - (k * v * v) / 80; if (i % 10 === 0) out.push([t, v, a, y]); v += a * 0.01; y += v * 0.01; } return out; })();
  const at = (t) => SKY[Math.max(0, Math.min(SKY.length - 1, Math.round(t * 10)))];

  const hook = {
    say: ['A skydiver jumps from a plane. At first she accelerates downwards at nearly ten metres per second squared, but within about fifteen seconds she stops speeding up, falling steadily at around fifty-five metres per second.', ['When the parachute opens she slows, very quickly, to a gentle five metres per second. Forces explain all of it. This lecture is about Newton’s laws, momentum, and the forces that resist motion.', 1]],
    draw(r, S) {
      const c = C(), t = Math.min(44, S.w * 1.6), [, v] = at(t), open = t >= 25;
      V.head(r, S, 'Dynamics · 9702 3.1–3.2', 'Falling, but not forever faster');
      const y = 260; r.circle(250, y, 14, { c: c.orange, w: 2, fill: c.orange, fa: 0.6 }); if (open) { r.poly(Array.from({ length: 21 }, (_, j) => { const u = Math.PI + (j / 20) * Math.PI; return [250 + 60 * Math.cos(u), y - 70 + 30 * Math.sin(u)]; }), { c: c.red, w: 3, fill: c.red, fa: 0.3, close: true }); r.line(190, y - 70, 250, y - 10, { c: c.greyB, w: 1 }); r.line(310, y - 70, 250, y - 10, { c: c.greyB, w: 1 }); }
      for (let k = 0; k < 6; k++) { const yy = ((k * 60 - t * v * 3) % 360 + 360) % 360 + 120; r.line(120, yy, 140, yy, { c: c.greyD, w: 2 }); r.line(360, yy, 380, yy, { c: c.greyD, w: 2 }); }
      const G = V.graph(r, { x: 470, y: 430, w: 400, h: 260, xr: [0, 45], yr: [0, 60], xt: 5, yt: 10, xl: 't / s', yl: 'v / m s⁻¹', grid: true }); G.draw(S.at(0, 0.8)); G.curve((x) => at(x)[1], 0, 45, { upto: t, c: c.orange, w: 3, n: 300 }); G.dot(t, v, { r: 5, c: c.orange });
      r.txt(`${v.toFixed(0)} m/s`, 250, 330, { size: 18, sans: true, align: 'center', c: c.ink });
    }
  };

  const newton1 = {
    say: ['Mass is the property of an object that resists changes in its motion: the more mass, the harder it is to speed up, slow down or turn.', 'Newton’s first law: an object stays at rest, or keeps moving at constant velocity, unless a resultant force acts on it. A puck on ice slides on and on, because almost no force acts on it.', ['A force is not needed to keep something moving; it is needed to change its motion. On a rough floor, friction is the resultant force that slows the puck down.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 6, x1 = 120 + 120 * t, v2 = Math.max(0, 120 - 45 * t), x2 = 120 + 120 * Math.min(t, 120 / 45) - 22.5 * Math.min(t, 120 / 45) ** 2;
      V.head(r, S, 'Newton’s first law', 'No resultant force, no change in velocity');
      r.rect(80, 230, 820, 8, { fill: '#cfe8f5', fa: 0.4, stroke: false }); r.txt('ice', 70, 234, { size: 13, sans: true, align: 'right', c: c.blueA });
      r.rr(Math.min(x1, 880) - 20, 208, 40, 22, 8, { fill: c.ink, fa: 0.8, stroke: false }); if (x1 < 880) r.arrow(Math.min(x1, 880) + 24, 219, Math.min(x1, 880) + 64, 219, { c: c.green, w: 2.5, head: 9 });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('constant velocity: no resultant force', 480, 270, { size: 15, sans: true, align: 'center', c: c.green, a: a1 });
      const a2 = S.at(2, 0.8);
      if (a2 > 0) { r.rect(80, 380, 820, 8, { fill: '#8a6a4a', fa: 0.6, stroke: false, a: a2 }); r.txt('rough', 70, 384, { size: 13, sans: true, align: 'right', c: c.orange, a: a2 }); r.rr(x2 - 20, 358, 40, 22, 8, { fill: c.ink, fa: 0.8, stroke: false, a: a2 }); if (v2 > 0) V.force(r, x2 - 24, 369, -1, 0, 50, 'friction', { c: c.red, w: 3, a: a2, lx: -64, ly: -14, size: 13 }); r.txt('friction: the resultant force slows it', 480, 420, { size: 15, sans: true, align: 'center', c: c.red, a: a2 }); }
    }
  };

  const fma = {
    say: ['Newton’s second law: the resultant force equals the rate of change of momentum, where momentum p is mass times velocity, a vector. For a constant mass, that is F equals m a.', 'The acceleration is always in the same direction as the resultant force. Double the force on a trolley and its acceleration doubles; double its mass and the acceleration halves.', ['Weight is the force of a gravitational field on a mass: W equals m g. In free fall, weight is the only force, so m g equals m a, and a equals g, whatever the mass.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Newton’s second law', 'Force is the rate of change of momentum');
      V.eq(r, S, 0, 'F = \\frac{\\Delta p}{\\Delta t} = \\frac{\\Delta (mv)}{\\Delta t} = ma', 480, 160, { size: 28 });
      const a1 = S.at(1, 0.8);
      if (a1 > 0) { const G = V.graph(r, { x: 140, y: 430, w: 360, h: 200, xr: [0, 6], yr: [0, 6], xt: 1, yt: 1, xl: 'F / N', yl: 'a / m s⁻²', grid: true }); G.draw(a1); G.curve((F) => F / 1, 0, 6, { c: c.blueA, p: a1 }); G.curve((F) => F / 2, 0, 6, { c: c.orange, p: S.at(1, 1, 1.2) }); G.text('m = 1 kg', 3.8, 5.4, { c: c.blueA, size: 13, a: a1 }); G.text('m = 2 kg', 4.6, 2.0, { c: c.orange, size: 13, a: S.at(1, 1, 1.2) }); }
      const a2 = S.at(2, 0.8); if (a2 > 0) { r.circle(700, 290, 26, { c: c.orange, w: 2, fill: c.orange, fa: 0.5, a: a2 }); V.force(r, 700, 318, 0, 1, 80, 'W = mg', { c: c.red, a: a2 }); r.arrow(760, 260, 760, 330, { c: c.green, w: 2.5, head: 10, a: a2 }); r.txt('a = g', 772, 296, { size: 15, sans: true, c: c.green, a: a2 }); }
    }
  };

  const newton3 = {
    say: ['Newton’s third law: if body A exerts a force on body B, then B exerts a force on A that is equal in size and opposite in direction.', 'The two forces of a pair act on different bodies, and they are always the same type of force. The Earth pulls the apple down with its gravity; the apple pulls the Earth up with exactly the same size of gravitational force.', ['A book resting on a table feels its weight down and a contact force up. These are equal, but they are not a third-law pair: both act on the book, and they are different kinds of force. The book is in equilibrium because of the first law.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8), a2 = S.at(2, 0.8);
      V.head(r, S, 'Newton’s third law', 'Forces come in pairs');
      const a0 = S.at(0, 0.6); if (a0 > 0 && S.b < 1) { r.rr(280, 260, 90, 60, 8, { fill: c.blue, fa: 0.4, c: c.blue, w: 2, a: a0 }); r.rr(590, 260, 90, 60, 8, { fill: c.orange, fa: 0.4, c: c.orange, w: 2, a: a0 }); r.txt('A', 325, 290, { size: 20, sans: true, align: 'center', c: c.ink, a: a0 }); r.txt('B', 635, 290, { size: 20, sans: true, align: 'center', c: c.ink, a: a0 }); V.force(r, 588, 290, -1, 0, 90, 'on A by B', { c: c.red, a: a0, align: 'right', lx: -10, ly: -16, size: 13 }); V.force(r, 372, 290, 1, 0, 90, 'on B by A', { c: c.red, a: a0, lx: 10, ly: -16, size: 13 }); }
      if (a1 > 0 && S.b < 2) { r.dot(480, 470, { r: 160, c: '#1f4e8c', a: a1 }); r.circle(480, 180, 14, { c: c.red, w: 2, fill: c.red, fa: 0.7, a: a1 }); V.force(r, 480, 196, 0, 1, 70, 'Earth pulls apple', { c: c.yellow, a: a1, size: 13 }); V.force(r, 480, 314, 0, -1, 70, 'apple pulls Earth', { c: c.yellow, a: a1, size: 13, lx: 10, ly: -30 }); }
      if (a2 > 0) { r.rect(360, 330, 240, 16, { fill: '#8a6a4a', fa: 0.8, stroke: false, a: a2 }); r.rect(420, 290, 120, 40, { fill: c.blue, fa: 0.6, stroke: false, a: a2 }); V.force(r, 480, 330, 0, 1, 80, 'weight (gravity)', { c: c.red, a: a2, size: 13 }); V.force(r, 480, 290, 0, -1, 80, 'contact force', { c: c.green, a: a2, size: 13 }); r.txt('equal and opposite, but NOT a third-law pair: both act on the book', 480, 452, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); }
    }
  };

  const drag = {
    say: ['Friction, and the drag of air or water, oppose motion. Drag increases with speed. Step off a plane: at first the speed is low and drag is small, so the acceleration is almost g.', 'As the speed rises the drag rises, so the resultant force, weight minus drag, gets smaller, and so does the acceleration. The velocity–time graph curves over.', 'When the drag equals the weight, the resultant force is zero: no more acceleration. The skydiver falls at a constant terminal velocity.', ['Opening the parachute suddenly increases the drag, far above the weight. The resultant force is upwards, so the skydiver decelerates, until drag again equals weight at a much lower terminal velocity.', 1]],
    draw(r, S) {
      const c = C(), t = S.b < 3 ? Math.min(24, S.since(0) * 1.2) : Math.min(44, 24 + S.since(3) * 2.2), [, v, a] = at(t), W = 80 * g, D = W - 80 * a, sc = 0.09;
      V.head(r, S, 'Drag and terminal velocity', 'Weight against air resistance');
      const x = 210, y = 280; r.circle(x, y, 16, { c: c.orange, w: 2, fill: c.orange, fa: 0.6 }); if (t >= 25) r.poly(Array.from({ length: 21 }, (_, j) => { const u = Math.PI + (j / 20) * Math.PI; return [x + 55 * Math.cos(u), y - 70 + 26 * Math.sin(u)]; }), { c: c.red, w: 3, fill: c.red, fa: 0.3, close: true });
      V.force(r, x, y + 18, 0, 1, W * sc, 'weight', { c: c.red, size: 13 }); V.force(r, x, y - 18, 0, -1, Math.min(150, D * sc), 'drag', { c: c.green, size: 13, lx: 10, ly: 10 });
      r.txt(`a = ${(Math.abs(a) < 0.05 ? 0 : a).toFixed(1)} m/s²`, x, 450, { size: 15, sans: true, align: 'center', c: c.ink });
      const G = V.graph(r, { x: 430, y: 430, w: 440, h: 270, xr: [0, 45], yr: [0, 60], xt: 5, yt: 10, xl: 't / s', yl: 'v / m s⁻¹', grid: true }); G.draw(S.at(0, 0.8)); G.curve((u) => at(u)[1], 0, 45, { upto: t, c: c.orange, w: 3, n: 300 }); G.dot(t, v, { r: 5, c: c.orange });
      const a2 = S.at(2, 0.6); if (a2 > 0) G.text('terminal velocity: drag = weight', 6, 58, { c: c.green, size: 13, a: a2 });
      const a3 = S.at(3, 0.6, 3); if (a3 > 0) G.text('new, lower terminal velocity', 27, 12, { c: c.green, size: 13, a: a3 });
    }
  };

  const exam = {
    say: ['An exam-style question. A car of mass twelve hundred kilograms accelerates uniformly from rest to twenty metres per second in eight point zero seconds. The total resistive force on it is six hundred newtons.', ['Calculate the driving force. Pause and try.', 6], 'The acceleration is twenty over eight, two point five metres per second squared, so the resultant force is m a: twelve hundred times two point five, three thousand newtons.', ['The resultant force is the driving force minus the resistive force. So the driving force is three thousand plus six hundred: three thousand six hundred newtons.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Resultant force');
      r.line(100, 330, 600, 330, { c: c.greyB, w: 2 }); r.rr(250, 270, 160, 50, 12, { fill: c.blue, fa: 0.6, stroke: false }); r.circle(285, 324, 12, { c: c.ink, w: 2, fill: '#111', fa: 1 }); r.circle(375, 324, 12, { c: c.ink, w: 2, fill: '#111', fa: 1 });
      V.force(r, 412, 290, 1, 0, 110, 'driving force ?', { c: c.green, size: 13, ly: -14 }); V.force(r, 248, 290, -1, 0, 60, '600 N', { c: c.red, size: 13, align: 'right', lx: -10, ly: -14 });
      r.txt('m = 1200 kg · 0 → 20 m/s in 8.0 s', 350, 380, { size: 15, sans: true, align: 'center', c: c.ink });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(660, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 686, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'a = \\tfrac{20}{8.0} = 2.5\\ \\text{m/s}^{2},\\ F = ma = 3000\\ \\text{N}', 730, 230, { size: 19 });
      V.eq(r, S, 3, 'F_{\\text{drive}} = 3000 + 600 = 3600\\ \\text{N}', 730, 310, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Mass resists changes in motion. With no resultant force, velocity stays constant. The resultant force equals the rate of change of momentum: F equals m a, in the direction of the force. Weight is m g.', 'Forces come in pairs: equal, opposite, on different bodies, of the same type.', ['Drag grows with speed; when it balances the weight, a falling object reaches terminal velocity.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Newton’s laws and drag');
      V.eq(r, S, 1, 'F = \\frac{\\Delta p}{\\Delta t} = ma \\qquad W = mg', 480, 180, { size: 26, box: [420, 70] });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('third law: A on B = − (B on A)', 480, 270, { size: 18, sans: true, align: 'center', c: c.ink, a: a2 });
      const a3 = S.at(3, 0.8); if (a3 > 0) { const G = V.graph(r, { x: 330, y: 440, w: 300, h: 120, xr: [0, 25], yr: [0, 60], grid: false, xl: 't', yl: 'v', xtl: false, ytl: false }); G.draw(a3); G.curve((u) => at(u)[1], 0, 24.5, { c: c.orange, p: a3 }); }
    }
  };

  WL.vizDef('al-dynamics', {
    hook: [hook], demo: false,
    plan: ['Mass, inertia and Newton’s first law', 'Force as rate of change of momentum: F = ma', 'Newton’s third law', 'Drag and terminal velocity'],
    chapters: [['Newton’s laws', [newton1, fma, newton3]], ['Drag and terminal velocity', [drag]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
