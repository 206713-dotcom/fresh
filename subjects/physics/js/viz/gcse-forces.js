/* Twistor visual lecture — Cambridge IGCSE 0625 1.5.1 Effects of forces. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  /* a spring with a limit of proportionality: k = 25 N/m up to 6.0 N, then it stretches more easily */
  const k = 25, FL = 6.0, ext = (F) => (F <= FL ? F / k : FL / k + (F - FL) / k * (1 + 1.6 * (F - FL)));

  const hook = {
    say: ['Push an empty trolley and a loaded one with the same force.', 'The empty one speeds up quickly; the loaded one barely moves. A force can change how something moves, and it can change its shape too.', ['This lecture is about both: how springs stretch, how forces add, and the rule that links force, mass and acceleration.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Effects of forces · 0625 1.5.1', 'Same push, different trolleys');
      const t = Math.max(0, S.t - 1.2) % 6;
      [[200, 1, 'empty', c.blue], [360, 3, 'loaded', c.gold]].forEach(([y, m, lab, col]) => {
        const a = 2.4 / m, x = 200 + Math.min(560, 0.5 * a * t * t * 40);
        r.line(60, y, 900, y, { c: c.greyD, w: 2 });
        V.trolley(r, x, y, { label: lab, c: col, fill: col, dist: 0.5 * a * t * t * 40, w: 100 });
        V.force(r, x - 150, y - 26, 1, 0, 44, 'push', { c: c.red, lx: -50, ly: -16, a: S.at(0, 0.6) });
      });
    }
  };

  const springs = {
    say: ['Hang masses on a spring and measure how much it stretches each time. The stretch is called the extension.', ['Each one-newton load adds the same extension: four centimetres.', 4], 'On a graph of load against extension the points lie on a straight line through the origin. The extension is proportional to the load.', 'The gradient of that line is the spring constant, k: the force needed for each metre of extension. Here, twenty-five newtons per metre.', ['But keep loading, and beyond this point, the limit of proportionality, the line curves. The spring now stretches more for each newton, and the rule no longer holds.', 2]],
    draw(r, S) {
      const c = C(), loads = [0, 1, 2, 3, 4, 5, 6, 7, 8], n = S.b < 1 ? 1 : S.b < 4 ? clamp(1 + S.since(1) * 1.4, 1, 7) : clamp(7 + S.since(4) * 1.2, 7, 9);
      V.head(r, S, 'Load and extension', 'Springs: F = kx');
      const Fnow = Math.floor(n) - 1, x0 = 160, top = 110, L0 = 70, sc = 260;   /* px per metre of extension */
      const e = ext(Math.max(0, Fnow)), yEnd = top + L0 + e * sc;
      r.line(100, top, 220, top, { c: c.greyB, w: 4 });
      r.spring(x0, top, x0, yEnd, { coils: 12, amp: 11, c: c.greyB });
      for (let i = 0; i < Fnow; i++) r.rect(x0 - 22, yEnd + 2 + i * 11, 44, 10, { c: c.gold, w: 1.5, fill: c.goldE, fa: 0.7 });
      r.line(x0 + 40, top + L0, x0 + 70, top + L0, { c: c.dim, w: 1.4, dash: [4, 4] }); r.line(x0 + 40, yEnd, x0 + 70, yEnd, { c: c.yellow, w: 1.4, dash: [4, 4] });
      if (e > 0.01) { r.arrow(x0 + 60, top + L0, x0 + 60, yEnd, { c: c.yellow, w: 2, head: 8, both: true }); r.txt('extension', x0 + 70, (top + L0 + yEnd) / 2, { size: 14, sans: true, c: c.yellow }); }
      r.txt(`load ${Math.max(0, Fnow)} N`, x0, yEnd + 20 + Fnow * 11, { size: 15, sans: true, align: 'center', c: c.gold });
      const G = V.graph(r, { x: 380, y: 440, w: 300, h: 250, xr: [0, 0.6], yr: [0, 9], xt: 0.1, yt: 1, xl: 'extension / m', yl: 'load / N', xfmt: (v) => v.toFixed(1) });
      G.draw(S.at(0, 1));
      G.pts(loads.slice(0, 9).map((F) => [ext(F), F]), { n: n, c: c.yellow });
      G.curve((x) => k * x, 0, FL / k, { c: c.blue, p: S.at(2, 1.2), w: 2.5 });
      const a4 = S.at(4, 0.6); if (a4 > 0) { G.dot(FL / k, FL, { c: c.red, a: a4 }); G.text('limit of proportionality', FL / k + 0.02, FL - 0.5, { c: c.red, a: a4 }); }
      G.tri(0.08, 2, 0.2, 5, { p: S.at(3, 1.2), a: V.on(S, 3, 4), run: '0.12 m', rise: '3 N' });
      V.eq(r, S, 3, 'k = \\frac{F}{x} = \\frac{3\\ \\text{N}}{0.12\\ \\text{m}} = 25\\ \\text{N/m}', 790, 170, { size: 19 });
    }
  };

  const resultant = {
    say: ['When several forces act along one line, add them, counting one direction as positive.', 'A car’s engine pushes it forward with three hundred newtons; air resistance and friction push back with one hundred. The resultant force is two hundred newtons forward, so the car speeds up.', 'Now suppose the backward forces grow to three hundred newtons. The forces balance: the resultant is zero.', ['Zero resultant does not mean stopped. It means no change: an object at rest stays at rest, and a moving object keeps moving at a steady speed in a straight line.', 1], 'A resultant force changes the velocity: it can speed an object up, slow it down, or change its direction.'],
    draw(r, S) {
      const c = C(), bal = S.b >= 2, drag = bal ? 300 : 100, x = 420, acc = 12, t2 = bal ? S.B[2] : 0;
      const off = bal ? 0.5 * acc * t2 * t2 + acc * t2 * S.since(2) : 0.5 * acc * S.t * S.t;
      V.head(r, S, 'Resultant force', 'Add forces along a line, with signs');
      r.line(60, 300, 900, 300, { c: c.greyD, w: 2 });
      for (let i = 0; i < 12; i++) { const xx = 900 - ((i * 70 + off) % 840); r.line(xx, 314, xx - 24, 314, { c: 'rgba(236,236,236,0.22)', w: 2 }); }
      V.car(r, x, 300, { s: 1.3, c: c.blue, dist: off });
      V.force(r, x + 4, 270, 1, 0, 300 / 2.2, '300 N', { c: c.green, ly: -14, a: S.at(1, 0.6) });
      V.force(r, x - 96, 270, -1, 0, drag / 2.2, `${drag} N`, { c: c.red, ly: -14, a: S.at(1, 0.6) });
      V.eq(r, S, 1, '300 - 100 = 200\\ \\text{N forward}', 480, 380, { size: 26, out: 2 });
      V.eq(r, S, 2, '300 - 300 = 0', 480, 380, { size: 26, c: WL.C.green });
      const a4 = S.at(3, 0.6); if (a4 > 0) r.txt('zero resultant force → constant velocity (or at rest)', 480, 440, { size: 17, sans: true, align: 'center', c: c.green, a: a4 });
      const a5 = S.at(4, 0.6); if (a5 > 0) r.txt('resultant force → speeds up, slows down or turns', 480, 170, { size: 17, sans: true, align: 'center', c: c.yellow, a: a5 });
    }
  };

  const fma = {
    say: ['How big is the change? Pull a trolley with a steady resultant force and measure its acceleration.', 'Double the force and the acceleration doubles: acceleration is proportional to force.', 'Double the mass instead, with the same force, and the acceleration halves.', ['Put together: force equals mass times acceleration. One newton is the force that gives one kilogram an acceleration of one metre per second squared, and the force and the acceleration always point the same way.', 1]],
    draw(r, S) {
      const c = C(), cases = [[2, 1], [4, 1], [4, 2]];
      const which = S.b >= 2 ? 2 : S.b >= 1 ? 1 : 0, [F, m] = cases[which], a = F / m, t = (S.since(Math.min(S.b, 2)) || 0) % 4;
      V.head(r, S, 'Force, mass and acceleration', 'F = ma');
      r.line(60, 250, 900, 250, { c: c.greyD, w: 2 });
      const x = 160 + 0.5 * a * t * t * 35;
      V.trolley(r, Math.min(x, 860), 250, { label: `${m} kg`, w: 80 + 30 * (m - 1), c: m > 1 ? c.gold : c.blue, fill: m > 1 ? c.goldE : c.blueE, dist: x });
      V.force(r, Math.min(x, 860) + 4, 218, 1, 0, F * 18, `${F} N`, { c: c.red, ly: -14 });
      V.readout(r, PX, 290, [['force', String(F), 'N', c.red], ['mass', String(m), 'kg', c.gold], ['acceleration', a.toFixed(1), 'm/s²', c.yellow]], { w: PW });
      V.eq(r, S, 3, 'F = ma', 300, 360, { size: 40, box: [200, 80] });
      V.eq(r, S, 3, '1\\ \\text{N} = 1\\ \\text{kg} \\times 1\\ \\text{m/s}^2', 300, 440, { size: 20 });
    }
  };

  const friction = {
    say: ['Friction acts where surfaces slide or try to slide over each other. It always opposes the motion, and it heats the surfaces.', 'Objects moving through a liquid or a gas feel a similar force, called drag. In air it is air resistance.', ['Drag grows as the speed grows. That is why a falling object stops speeding up: in the end the drag balances its weight.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Friction and drag', 'Forces that oppose motion');
      const a0 = S.at(0, 0.6), bx = 160 + ((t * 40) % 260);
      r.line(80, 260, 480, 260, { c: c.greyB, w: 3, a: a0 }); for (let x = 90; x < 480; x += 14) r.line(x, 260, x - 8, 270, { c: c.dim, w: 1, a: a0 });
      V.block(r, bx - 50, 210, 100, 50, '', { a: a0, c: c.gold, fill: c.goldE });
      r.glow(bx, 262, 34, c.orange, 0.35 * a0 * (0.6 + 0.4 * Math.sin(t * 5)));
      V.force(r, bx + 52, 235, 1, 0, 60, 'pull', { c: c.green, ly: -14, a: a0 }); V.force(r, bx - 52, 248, -1, 0, 50, 'friction', { c: c.red, lx: -30, ly: -16, a: a0 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.rect(560, 130, 300, 140, { fill: c.blueE, fa: 0.35, stroke: false, a: a1 }); const yb = 200 + 8 * Math.sin(t * 1.3); V.ball(r, 640 + ((t * 50) % 180), yb, 16, { c: c.yellow, a: a1 }); V.force(r, 640 + ((t * 50) % 180) - 18, yb, -1, 0, 40, 'drag', { c: c.red, ly: -14, a: a1 }); r.txt('liquid', 710, 252, { size: 14, sans: true, align: 'center', c: c.blue, a: a1 }); }
      const G = V.graph(r, { x: 560, y: 450, w: 300, h: 105, xr: [0, 10], yr: [0, 10], xl: 'speed', yl: 'drag', grid: false });
      const a2 = S.at(2, 0.6); if (a2 > 0) { G.draw(a2); G.curve((v) => 0.09 * v * v, 0, 10, { c: c.red, p: S.at(2, 1.4) }); }
    }
  };

  const circle = {
    say: ['Whirl a ball round on a string. To move in a circle it needs a force pulling it towards the centre, here the tension in the string.', 'Without that force it would carry straight on. Cut the string and the ball flies off along a straight line, at a tangent to the circle.', 'Spin it faster, and the string must pull harder: more speed needs more force, for the same mass and radius.', ['A larger force with the same speed pulls it into a tighter circle, and a heavier ball needs a larger force to follow the same circle at the same speed.', 1]],
    draw(r, S) {
      const c = C(), cx = 300, cy = 300, R = 120, fast = S.b >= 2, w = fast ? 3.2 : 1.8, s2 = fast ? S.since(2) : 0, an = (S.w - s2) * 1.8 + s2 * 3.2;
      V.head(r, S, 'Moving in a circle', 'A force towards the centre');
      const cut = S.b === 1 && S.since(1) > 2.5, tc = cut ? S.since(1) - 2.5 : 0;
      r.circle(cx, cy, R, { c: c.dim, w: 1.2, dash: [5, 6] }); r.dot(cx, cy, { r: 5, c: c.greyB });
      if (!cut) {
        const bx = cx + R * Math.cos(an), by = cy + R * Math.sin(an);
        r.line(cx, cy, bx, by, { c: c.greyB, w: 2 }); V.ball(r, bx, by, 14, { c: c.yellow, glow: true });
        V.force(r, bx, by, cx - bx, cy - by, fast ? 70 : 45, 'tension', { c: c.red, ly: -12, a: S.at(0, 0.6) });
        r.arrow(bx, by, bx - Math.sin(an) * 60, by + Math.cos(an) * 60, { c: c.green, w: 2.5, head: 10, a: S.at(1, 0.6) * 0.8 });
      } else {
        const px = cx + R * Math.cos(an - tc * w), py = cy + R * Math.sin(an - tc * w), dx = -Math.sin(an - tc * w), dy = Math.cos(an - tc * w);
        V.ball(r, px + dx * tc * R * w, py + dy * tc * R * w, 14, { c: c.yellow, glow: true });
        r.line(px, py, px + dx * tc * R * w, py + dy * tc * R * w, { c: c.green, w: 2, dash: [6, 6] });
      }
      const rows = [['faster (same m, r)', 'more force', S.at(2, 0.6)], ['more force (same m, v)', 'smaller circle', S.at(3, 0.6)], ['more mass (same v, r)', 'more force', S.at(3, 0.6, 1.2)]];
      rows.forEach(([a, b, al], i) => { if (al <= 0) return; r.txt(a, PX - 40, 220 + i * 60, { size: 17, sans: true, c: c.greyB, a: al }); r.txt('→ ' + b, PX - 40, 244 + i * 60, { size: 17, sans: true, c: c.yellow, a: al }); });
    }
  };

  const exam = {
    say: ['An exam-style question. A spring stretches by four point zero centimetres when a two point zero newton load hangs from it.', ['Find its spring constant, and its extension with a three point zero newton load, assuming it obeys the rule. Pause and try.', 6], 'First change the extension to metres: zero point zero four zero metres.', 'k equals F over x: two point zero divided by zero point zero four, fifty newtons per metre.', ['With three point zero newtons, x equals F over k: three over fifty, zero point zero six metres, six centimetres. Check: one and a half times the load, one and a half times the extension.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A spring constant');
      V.readout(r, 100, 170, [['load', '2.0', 'N', c.gold], ['extension', '4.0', 'cm', c.yellow]], { w: 300, a: S.at(0, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(130, 300, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 156, 301, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'x = 4.0\\ \\text{cm} = 0.040\\ \\text{m}', 620, 200, { size: 24 });
      V.eq(r, S, 3, 'k = \\frac{F}{x} = \\frac{2.0}{0.040} = 50\\ \\text{N/m}', 620, 280, { size: 24 });
      V.eq(r, S, 4, 'x = \\frac{F}{k} = \\frac{3.0}{50} = 0.060\\ \\text{m}', 620, 360, { size: 24, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A spring’s extension is proportional to the load up to the limit of proportionality: k equals F over x, the gradient of the load–extension graph.', 'Forces along a line add with signs. Zero resultant means no change in motion; a resultant force changes speed or direction.', ['F equals m a. Friction and drag oppose motion, and moving in a circle needs a force towards the centre.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'What forces do');
      const G = V.graph(r, { x: 90, y: 400, w: 280, h: 200, xr: [0, 0.6], yr: [0, 9], xl: 'extension', yl: 'load', grid: false });
      G.draw(S.at(1, 0.6)); G.curve((x) => (x <= FL / k ? k * x : FL + (x - FL / k) * 9), 0, 0.33, { c: c.blue, p: S.at(1, 1.4) }); G.dot(FL / k, FL, { c: c.red, a: S.at(1, 0.5, 1.2) });
      V.eq(r, S, 1, 'k = \\frac{F}{x}', 230, 440, { size: 24 });
      V.eq(r, S, 2, '\\text{resultant} = 0 \\Rightarrow \\text{no change in velocity}', 650, 230, { size: 20 });
      V.eq(r, S, 3, 'F = ma', 650, 330, { size: 40, box: [200, 80] });
    }
  };

  WL.vizDef('gcse-forces', {
    hook: [hook], demo: false,
    chapters: [['Springs and the limit of proportionality', [springs]], ['Resultant force', [resultant]], ['F = ma', [fma]], ['Friction, drag and circles', [friction, circle]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
