/* Twistor visual lecture — Cambridge IGCSE 0625 1.6 Momentum. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* momentum arrows laid tip to tail along a line from x0: items [[p, colour, label]], s px per kg m/s */
  const pline = (r, x0, y, items, s, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    r.line(x0, y - 16, x0, y + 16, { c: c.dim, w: 1.5, a });
    let x = x0;
    items.forEach(([p, col, lab], i) => {
      const x2 = x + p * s, yy = y - 10 + i * 16;
      if (Math.abs(p) > 1e-6) { r.arrow(x, yy, x2, yy, { c: col, w: 4, head: 12, a }); if (lab) r.txt(lab, (x + x2) / 2, i ? yy + 16 : yy - 15, { size: 14, sans: true, align: 'center', c: col, a }); }
      x = x2;
    });
    const tot = items.reduce((m, [p]) => m + p, 0), tx = x0 + tot * s, ty = y - 10 + Math.max(0, items.length - 1) * 16;
    r.line(tx, ty - 18, tx, ty + 8, { c: c.ink, w: 1.5, dash: [3, 3], a }); r.txt(`total ${tot >= 0 ? '' : '−'}${Math.abs(tot).toFixed(o.dp || 0)}`, Math.max(x0, x0 + Math.max(0, ...items.map((i) => i[0]).concat([tot])) * s) + 22, y - 2, { size: 14, sans: true, c: c.ink, a });
    if (o.label) r.txt(o.label, 90, y, { size: 16, sans: true, c: c.greyB, a });
  };

  const hook = {
    say: ['A tennis ball and a lorry roll towards you, both at five metres per second.', 'Which is harder to stop? The lorry, of course: it has far more mass.', 'A bullet has a mass of only ten grams, but at four hundred metres per second it is very hard to stop too.', ['How hard something is to stop depends on its mass and its velocity together. That combination is called momentum.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Momentum · 0625 1.6', 'Hard to stop');
      const lanes = [['tennis ball', '0.060 kg', '5 m/s', '0.30', 0, 150, c.yellow], ['lorry', '12 000 kg', '5 m/s', '60 000', 1, 270, c.blue], ['bullet', '0.010 kg', '400 m/s', '4.0', 2, 390, c.red]];
      lanes.forEach(([n, m, v, p, k, y, col]) => {
        const a = S.at(k === 2 ? 2 : 0, 0.6, k === 1 ? 0.5 : 0); if (a <= 0) return;
        r.line(60, y + 30, 640, y + 30, { c: c.greyD, w: 2, a });
        const sp = k === 2 ? 900 : 70, x = 80 + ((S.w * sp) % 560);
        if (k === 1) { r.rr(x - 90, y - 26, 70, 50, 6, { c: col, w: 2, fill: c.blueE, fa: 0.7, a }); r.rr(x - 20, y - 6, 26, 30, 5, { c: col, w: 2, fill: c.blueE, fa: 0.7, a }); r.circle(x - 70, y + 24, 7, { c: c.greyB, w: 2, a }); r.circle(x - 6, y + 24, 7, { c: c.greyB, w: 2, a }); }
        else if (k === 0) V.ball(r, x, y + 18, 11, { c: col, a });
        else { r.rr(x - 18, y + 12, 22, 9, 4, { c: col, w: 1.5, fill: col, fa: 0.8, a }); r.line(x - 120, y + 16, x - 24, y + 16, { c: 'rgba(252,98,85,0.35)', w: 2, a }); }
        r.txt(n, 680, y - 8, { size: 18, c: col, a }); r.txt(`${m} at ${v}`, 680, y + 16, { size: 15, sans: true, c: c.greyB, a });
        const ap = S.at(3, 0.6, k * 0.4); if (ap > 0) r.txt(`p = ${p} kg m/s`, 680, y + 40, { size: 15, sans: true, c: c.ink, a: ap });
      });
    }
  };

  const defn = {
    say: ['Momentum is mass times velocity: p equals m v. Its unit is the kilogram metre per second.', 'Because velocity has a direction, so does momentum: it is a vector. Choose one direction as positive.', 'A two kilogram trolley moving right at three metres per second has momentum plus six kilogram metres per second.', 'A one kilogram trolley moving left at four metres per second has momentum minus four.', ['Together their total momentum is six minus four: plus two kilogram metres per second, to the right. Momenta add like arrows, with their signs.', 1]],
    draw(r, S) {
      const c = C(), y = 250, w = S.w % 4;
      V.head(r, S, 'Momentum is a vector', 'p = mv');
      r.line(60, y, 900, y, { c: c.greyD, w: 2 });
      const aA = S.at(2, 0.6), aB = S.at(3, 0.6);
      if (aA > 0) { const x = 220 + w * 30; V.trolley(r, x, y, { label: '2 kg', w: 100, c: c.gold, fill: c.goldE, dist: w * 30, a: aA }); r.arrow(x - 50, y - 64, x - 50 + 6 * 22, y - 64, { c: c.gold, w: 4, head: 12, a: aA }); r.txt('+6', x - 50 + 3 * 22, y - 82, { size: 15, sans: true, align: 'center', c: c.gold, a: aA }); }
      if (aB > 0) { const x = 760 - w * 40; V.trolley(r, x, y, { label: '1 kg', w: 60, c: c.blue, fill: c.blueE, dist: -w * 40, a: aB }); r.arrow(x - 30, y - 64, x - 30 - 4 * 22, y - 64, { c: c.blue, w: 4, head: 12, a: aB }); r.txt('−4', x - 30 - 2 * 22, y - 82, { size: 15, sans: true, align: 'center', c: c.blue, a: aB }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.arrow(420, 140, 540, 140, { c: c.greyB, w: 2, head: 10, a: a1 }); r.txt('positive', 480, 122, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      pline(r, 480, 380, [[6, c.gold, '+6'], [-4, c.blue, '−4']], 30, { a: S.at(4, 0.6), label: 'total momentum' });
      V.eq(r, S, 0, 'p = mv', 160, 150, { size: 32, box: [150, 60] });
    }
  };

  const force = {
    say: ['Newton’s second law can be written with momentum. Push a two kilogram trolley, from rest, with a steady resultant force of four newtons.', ['Every second its momentum grows by four kilogram metres per second. On a graph of momentum against time that is a straight line, and its gradient is the force.', 3], 'So the resultant force equals the change in momentum divided by the time it takes: F equals delta p over delta t.', 'Rearranged, force times time equals the change in momentum. Force times time is called the impulse, and on a force–time graph it is the area under the line.', ['After three seconds the impulse is four times three, twelve newton seconds. So the trolley has twelve kilogram metres per second of momentum, and a speed of six metres per second.', 1]],
    draw(r, S) {
      const c = C(), tt = V.clock(S, [[1, 0, 3]], 0.45), F = 4, m = 2, y = 160;
      V.head(r, S, 'Force changes momentum', 'F = Δp ÷ Δt');
      r.line(60, y, 640, y, { c: c.greyD, w: 2 });
      const x = 160 + 0.5 * (F / m) * tt * tt * 48;
      V.trolley(r, x, y, { label: '2 kg', w: 90, c: c.gold, fill: c.goldE, dist: x });
      V.force(r, x + 4, y - 24, 1, 0, 50, '4 N', { c: c.red, ly: -14 });
      V.readout(r, PX, 112, [['time', tt.toFixed(1), 's', c.ink], ['momentum', (F * tt).toFixed(1), 'kg m/s', c.yellow], ['speed', (F * tt / m).toFixed(1), 'm/s', c.blue]], { w: PW });
      const GF = V.graph(r, { x: 90, y: 440, w: 260, h: 170, xr: [0, 3], yr: [0, 6], xt: 1, yt: 2, xl: 'time / s', yl: 'force / N' });
      GF.draw(S.at(0, 1)); GF.fill(() => F, 0, 3, { upto: tt, c: c.red, fa: 0.25 }); GF.curve(() => F, 0, 3, { upto: Math.max(tt, 0.001), c: c.red });
      const GP = V.graph(r, { x: 480, y: 440, w: 260, h: 170, xr: [0, 3], yr: [0, 12], xt: 1, yt: 4, xl: 'time / s', yl: 'momentum / kg m/s' });
      GP.draw(S.at(0, 1, 0.3)); GP.curve((t) => F * t, 0, 3, { upto: Math.max(tt, 0.001), c: c.yellow });
      GP.tri(1, 4, 2.5, 10, { p: S.at(2, 1.2), a: V.on(S, 2, 3), run: '1.5 s', rise: '6 kg m/s' });
      const a3 = S.at(3, 0.6); if (a3 > 0) GF.text('impulse = area', 0.3, 2, { c: c.red, a: a3 });
      V.eq(r, S, 2, 'F = \\frac{\\Delta p}{\\Delta t}', 872, 330, { size: 24 });
      V.eq(r, S, 3, 'F\\Delta t = \\Delta(mv)', 300, 222, { size: 24, box: [200, 50], bc: WL.C.red });
    }
  };

  const safety = {
    say: ['The same idea explains car safety. A sixty kilogram passenger moving at fifteen metres per second has nine hundred kilogram metres per second of momentum, and a crash takes all of it away.', 'Stopped by a hard dashboard in two hundredths of a second, the average force is nine hundred divided by zero point zero two: forty-five thousand newtons.', 'A seat belt, an airbag and a crumple zone stretch the stop to fifteen hundredths of a second. The impulse is the same, nine hundred newton seconds, so the force falls to six thousand newtons.', ['Same change in momentum, same area under the graph, but a longer time means a smaller force. That is also why you bend your knees when you land.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Impulse and safety', 'Same impulse, longer time, smaller force');
      const G = V.graph(r, { x: 100, y: 440, w: 470, h: 270, xr: [0, 0.2], yr: [0, 50], xt: 0.05, yt: 10, xl: 'time / s', yl: 'force / kN', xfmt: (v) => v.toFixed(2) });
      G.draw(S.at(0, 1));
      const a1 = S.at(1, 1), a2 = S.at(2, 1);
      if (a1 > 0) { G.fill(() => 45, 0, 0.02, { c: c.red, fa: 0.35, a: a1 }); G.lines([[0, 45], [0.02, 45], [0.02, 0]], { c: c.red, a: a1 }); G.text('dashboard: 45 kN', 0.024, 46, { c: c.red, a: a1 }); }
      if (a2 > 0) { G.fill(() => 6, 0, 0.15, { upto: 0.15 * ease(a2), c: c.green, fa: 0.35 }); G.lines([[0, 6], [0.15, 6], [0.15, 0]], { c: c.green, a: a2 }); G.text('airbag, belt, crumple zone: 6 kN', 0.03, 10, { c: c.green, a: a2 }); }
      V.eq(r, S, 0, '\\Delta p = 60 \\times 15 = 900\\ \\text{N s}', EQX, 150, { size: 22 });
      V.eq(r, S, 1, 'F = \\frac{900}{0.02} = 45\\,000\\ \\text{N}', EQX, 230, { size: 22, c: WL.C.red });
      V.eq(r, S, 2, 'F = \\frac{900}{0.15} = 6000\\ \\text{N}', EQX, 310, { size: 22, c: WL.C.green });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('both areas = 900 N s', EQX, 390, { size: 16, sans: true, align: 'center', c: c.ink, a: a3 });
    }
  };

  const conserve = {
    say: ['When objects collide, or push each other apart, the total momentum stays the same, provided no external resultant force acts. This is the principle of conservation of momentum.', ['A two kilogram trolley at three metres per second hits a one kilogram trolley at rest, and they stick together. Momentum before: two times three, six kilogram metres per second.', 2], 'Afterwards the three kilograms move together and must still carry six. So their speed is six divided by three: two metres per second.', 'Now an explosion. Two trolleys at rest are pushed apart by a spring. The total momentum before is zero.', ['The one kilogram trolley shoots left at four metres per second: momentum minus four. So the two kilogram trolley must carry plus four: it moves right at two metres per second. The total is still zero.', 2]],
    draw(r, S) {
      const c = C(), y = 230, sc = 50;
      V.head(r, S, 'Conservation of momentum', 'Total before = total after');
      r.line(60, y, 900, y, { c: c.greyD, w: 2 });
      const ex = S.b >= 3;
      if (!ex) {
        const t = S.b >= 1 ? Math.max(0, (S.since(1) % 7) - 0.6) : 0, tc = (440 - 150) / (3 * sc);
        let xA, xB; if (t < tc) { xA = 150 + 3 * sc * t; xB = 500; } else { xA = 440 + 2 * sc * (t - tc); xB = xA + 60; }
        xA = Math.min(xA, 900); xB = Math.min(xB, 960);
        V.trolley(r, xA, y, { label: '2 kg', w: 100, c: c.gold, fill: c.goldE, dist: xA });
        V.trolley(r, xB, y, { label: '1 kg', w: 60, c: c.blue, fill: c.blueE, dist: xB - 500 });
        pline(r, 400, 330, [[6, c.gold, '2 × 3'], [0, c.blue]], 30, { a: S.at(1, 0.6), label: 'before' });
        pline(r, 400, 410, [[6, c.teal, '3 × v']], 30, { a: S.at(2, 0.6), label: 'after' });
        V.eq(r, S, 2, 'v = \\frac{6}{3} = 2\\ \\text{m/s}', 820, 140, { size: 24 });
      } else {
        const t = S.b >= 4 ? Math.max(0, (S.since(4) % 3.4) - 0.6) : 0, xC = 480 - 4 * sc * t, xD = 600 + 2 * sc * t, a = S.at(3, 0.6);
        r.spring(xC, y - 24, xD - 100, y - 24, { coils: 6, amp: 6, c: c.greyB, a: t > 0 ? Math.max(0, 1 - t * 3) : a });
        V.trolley(r, xC, y, { label: '1 kg', w: 60, c: c.blue, fill: c.blueE, dist: xC, a });
        V.trolley(r, xD, y, { label: '2 kg', w: 100, c: c.gold, fill: c.goldE, dist: xD, a });
        pline(r, 400, 330, [], 30, { a, label: 'before' });
        pline(r, 400, 410, [[-4, c.blue, '1 × (−4)'], [4, c.gold, '2 × 2']], 30, { a: S.at(4, 0.6, 1), label: 'after' });
      }
    }
  };

  const exam = {
    say: ['An exam favourite. A ball of mass zero point zero six zero kilograms hits a wall at twenty metres per second and bounces straight back at fifteen metres per second. It is in contact with the wall for zero point zero one zero seconds.', ['Find the change in its momentum, and the average force on it. Pause and try it.', 6], 'Take towards the wall as positive. Before: zero point zero six zero times twenty, plus one point two. After: zero point zero six zero times minus fifteen, minus zero point nine.', 'The change is after minus before: minus zero point nine minus one point two, minus two point one kilogram metres per second. Its size is two point one, not zero point three, because the direction reversed.', ['The average force is the change in momentum divided by the time: two point one over zero point zero one zero, two hundred and ten newtons, directed away from the wall.', 1]],
    draw(r, S) {
      const c = C(), wx = 560, y = 200;
      V.head(r, S, 'Exam practice', 'A ball bounces off a wall');
      r.line(wx, 120, wx, 280, { c: c.greyB, w: 8 }); for (let k = 0; k < 8; k++) r.line(wx + 4, 124 + k * 20, wx + 16, 136 + k * 20, { c: c.dim, w: 1.5 });
      const T = S.w % 5, hit = 2.0, L = wx - 14 - 200, x = T < hit ? 200 + L * (T / hit) : wx - 14 - ((T - hit) * L * 0.75) / hit;
      V.ball(r, x, y, 13, { c: c.yellow });
      r.arrow(260, 290, 380, 290, { c: c.yellow, w: 3, head: 10, a: S.at(0, 0.6) }); r.txt('20 m/s before', 320, 312, { size: 14, sans: true, align: 'center', c: c.yellow, a: S.at(0, 0.6) });
      r.arrow(380, 340, 290, 340, { c: c.blue, w: 3, head: 10, a: S.at(0, 0.6, 0.6) }); r.txt('15 m/s after', 335, 362, { size: 14, sans: true, align: 'center', c: c.blue, a: S.at(0, 0.6, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      const s = 110, x0 = 480, yl = 420, a2 = S.at(2, 0.6), a3 = S.at(3, 0.6);
      if (a2 > 0) { r.line(x0, yl - 30, x0, yl + 10, { c: c.dim, w: 1.5, a: a2 }); r.arrow(x0, yl - 18, x0 + 1.2 * s, yl - 18, { c: c.yellow, w: 4, head: 12, a: a2 }); r.txt('+1.2', x0 + 0.6 * s, yl - 34, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); r.arrow(x0, yl, x0 - 0.9 * s, yl, { c: c.blue, w: 4, head: 12, a: a2 }); r.txt('−0.9', x0 - 0.45 * s, yl + 18, { size: 14, sans: true, align: 'center', c: c.blue, a: a2 }); }
      if (a3 > 0) { r.arrow(x0 + 1.2 * s, yl - 50, x0 - 0.9 * s, yl - 50, { c: c.red, w: 4, head: 12, a: a3 }); r.txt('Δp = −2.1', x0 + 0.15 * s, yl - 66, { size: 15, sans: true, align: 'center', c: c.red, a: a3 }); }
      V.eq(r, S, 2, 'p_1 = +1.2,\\quad p_2 = -0.90', 775, 160, { size: 20 });
      V.eq(r, S, 3, '\\Delta p = -0.90 - 1.2 = -2.1\\ \\text{kg m/s}', 775, 222, { size: 20 });
      V.eq(r, S, 4, 'F = \\frac{2.1}{0.010} = 210\\ \\text{N}', 775, 296, { size: 24, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Momentum is mass times velocity: a vector, in kilogram metres per second.', 'Resultant force is the rate of change of momentum. Impulse, force times time, equals the change in momentum: the area under a force–time graph.', ['With no external resultant force, the total momentum is the same before and after a collision or an explosion.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Momentum');
      V.eq(r, S, 1, 'p = mv', 250, 190, { size: 34, box: [170, 64] });
      V.eq(r, S, 2, 'F = \\frac{\\Delta p}{\\Delta t}', 250, 290, { size: 30 });
      V.eq(r, S, 2, 'F\\Delta t = \\Delta(mv)', 250, 370, { size: 28, box: [240, 58], bc: WL.C.red });
      V.eq(r, S, 3, '\\textstyle\\sum p_{\\text{before}} = \\sum p_{\\text{after}}', 680, 250, { size: 28, box: [330, 64], bc: WL.C.green });
    }
  };

  WL.vizDef('gcse-newton', {
    hook: [hook], demo: false,
    plan: ['Momentum as a vector: p = mv', 'Force as the rate of change of momentum', 'Impulse, and why airbags work', 'Conservation of momentum in collisions and explosions'],
    chapters: [['Momentum', [defn]], ['Force, impulse and momentum', [force, safety]], ['Conservation of momentum', [conserve]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
