/* Twistor visual lectures — Cambridge IGCSE 0625 topic 1: Motion, forces and energy. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const f1 = (x) => V.fmt(x, 1), f0 = (x) => V.fmt(x, 0);

  /* ================================================================ 1.2 Motion */
  /* journey A: wait 2 s, 8 m/s for 4 s, 16 m/s for 2 s, stop. Distance is piecewise linear. */
  const A_PTS = [[0, 0], [2, 0], [6, 32], [8, 64], [10, 64]];
  const pw = (P) => (t) => { t = clamp(t, P[0][0], P[P.length - 1][0]); for (let i = 1; i < P.length; i++) if (t <= P[i][0]) { const [x0, y0] = P[i - 1], [x1, y1] = P[i]; return y0 + ((y1 - y0) * (t - x0)) / (x1 - x0); } return P[P.length - 1][1]; };
  const sA = pw(A_PTS), vA = (t) => (t < 2 ? 0 : t < 6 ? 8 : t < 8 ? 16 : 0);
  /* journey B: speed up at 2 m/s² for 5 s, cruise at 10 m/s for 2 s, brake at 2.5 m/s² for 4 s: 25 + 20 + 20 = 65 m */
  const JB = V.journey([[5, 2], [2, 0], [4, -2.5]]);
  /* physical time that runs in real time from the start of each beat: [[beat, from, to], ...] */
  const clock = (S, plan, rate = 1) => { let t = plan[0][1]; plan.forEach(([k, a, b]) => { if (k < S.B.length && S.t >= S.B[k]) t = a + clamp(S.since(k) * rate, 0, b - a); }); return t; };
  /* the road with the car on it, the car's front at distance s */
  const scene = (r, s, o = {}) => { const X = V.road(r, o.x0 || 110, o.x1 || 860, o.y || 142, { len: o.len || 70, step: o.step || 10, lstep: o.lstep || 10, a: o.a }); V.car(r, X(s), o.y || 142, { dist: s, a: o.a, s: 0.85, c: o.c }); return X; };
  const GA = (r) => V.graph(r, { x: 100, y: 440, w: 520, h: 225, xr: [0, 10], yr: [0, 70], xt: 1, yt: 10, xl: 'time / s', yl: 'distance / m' });
  const PX = 655, PW = 270, EQX = PX + PW / 2;   /* the panel on the right: values and equations */

  const hookMotion = {
    say: ['A car drives along a straight road.', 'Its speedometer shows one number at a time. But a journey is a whole story: waiting at the lights, speeding up, cruising, braking.', ['Physics tells that whole story with two graphs. By the end of this lecture you will read any journey from them, and you will see why the area under one of them is the distance travelled.', 1.5]],
    draw(r, S) {
      const c = C(), t = (S.t * 0.95) % (JB.T + 2), s = JB.s(Math.min(t, JB.T)), v = JB.v(Math.min(t, JB.T));
      V.head(r, S, 'Motion · 0625 1.2', 'One journey, two graphs');
      scene(r, s, { y: 260, len: 70 });
      V.readout(r, 650, 300, [['speed', f1(v), 'm/s', c.yellow], ['distance', f0(s), 'm', c.blue]], { a: S.at(1, 0.6) });
      const a2 = S.at(2, 0.8); if (a2 > 0) {
        const g1 = V.graph(r, { x: 130, y: 430, w: 210, h: 90, xr: [0, 11], yr: [0, 70], grid: false }); g1.draw(a2); g1.curve(JB.s, 0, 11, { c: c.blue, p: S.at(2, 2.5, 0.4), w: 2.5 }); r.txt('distance', 140, 330, { size: 14, sans: true, c: c.blue, a: a2 });
        const g2 = V.graph(r, { x: 400, y: 430, w: 210, h: 90, xr: [0, 11], yr: [0, 12], grid: false }); g2.draw(a2); g2.curve(JB.v, 0, 11, { c: c.yellow, p: S.at(2, 2.5, 1.2), w: 2.5 }); r.txt('speed', 410, 330, { size: 14, sans: true, c: c.yellow, a: a2 });
      }
    }
  };

  const dtShapes = {
    say: ['Here is a car on a straight road, and below it an empty graph: distance from the start, against time.',
      'For the first two seconds the car waits. Time passes but the distance stays at zero, so the line runs flat along the time axis.',
      'Then it sets off at a steady speed. Every second it covers the same distance, eight metres, so the line climbs in equal steps: a straight slope.',
      'Now it changes to a faster steady speed. More metres every second means a steeper line.',
      'And it stops. Flat again: time goes on, but the distance does not.',
      ['So the shape of the line tells you the motion. Flat: at rest. Straight and sloping: steady speed. Steeper: faster.', 1]],
    draw(r, S) {
      const c = C(), t = clock(S, [[1, 0, 2], [2, 2, 6], [3, 6, 8], [4, 8, 10]]), s = sA(t);
      V.head(r, S, 'Distance–time graphs', 'The shape of the line is the motion');
      scene(r, s, { a: S.in(0.2, 0.8) });
      const G = GA(r); G.draw(S.at(0, 1.2));
      G.curve(sA, 0, 10, { upto: t, c: c.blue, w: 3.5 });
      if (S.b >= 1) G.dot(t, s, { c: c.yellow, glow: true });
      V.readout(r, PX, 215, [['time', f1(t), 's', c.greyB], ['distance', f0(s), 'm', c.blue], ['speed', f0(vA(t)), 'm/s', c.yellow]], { a: S.at(1, 0.5), w: PW });
      const a5 = S.at(5, 0.6); if (a5 > 0) {
        [['at rest', 0.3, 5], ['steady speed', 2.6, 24], ['faster', 5.5, 52], ['at rest', 8.2, 71]].forEach(([L, x, y], i) => G.text(L, x, y, { c: i === 2 ? c.yellow : c.greyB, a: a5 * S.at(5, 0.5, i * 0.5), size: 15 }));
      }
    }
  };

  const dtGradient = {
    say: ['How fast was the car going in the first moving part? Look closely at that piece of the line.',
      'In four seconds, the distance went up by thirty-two metres.',
      'Thirty-two metres in four seconds is eight metres every second. That is the speed, and it is exactly how steep the line is: its gradient.',
      'In the fast part, the distance went up by the same thirty-two metres in only two seconds. Sixteen metres per second, and a line twice as steep.',
      ['The average speed for the whole trip is the total distance over the total time: sixty-four metres in ten seconds, six point four metres per second. The car never drove at exactly that speed. It is the steady speed that would make the same trip in the same time.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Distance–time graphs', 'Speed is the gradient');
      scene(r, 64, { a: 0.5 });
      const G = GA(r); G.draw(1); G.curve(sA, 0, 10, { c: c.blue, w: 3.5, a: 0.9 });
      const hl = V.on(S, 0, 3); if (hl > 0) G.curve(sA, 2, 6, { c: c.yellow, w: 5, a: hl });
      G.tri(2, 0, 6, 32, { p: S.at(1, 1.4), a: V.on(S, 1, 3), run: 'Δt = 4 s', rise: 'Δs = 32 m' });
      V.eq(r, S, 2, '\\text{speed} = \\text{gradient} = \\frac{\\Delta s}{\\Delta t}', EQX, 250, { size: 22, out: 4 });
      V.eq(r, S, 2, '= \\frac{32\\ \\text{m}}{4\\ \\text{s}} = 8\\ \\text{m/s}', EQX, 310, { size: 22, out: 4 });
      const h3 = V.on(S, 3, 4); if (h3 > 0) G.curve(sA, 6, 8, { c: c.yellow, w: 5, a: h3 });
      G.tri(6, 32, 8, 64, { p: S.at(3, 1.2), a: V.on(S, 3, 4), run: 'Δt = 2 s', rise: 'Δs = 32 m' });
      V.eq(r, S, 3, '\\frac{32\\ \\text{m}}{2\\ \\text{s}} = 16\\ \\text{m/s}', EQX, 370, { size: 22, c: WL.C.yellow, out: 4 });
      const a4 = S.at(4, 0.8); if (a4 > 0) { r.line(G.X(0), G.Y(0), lerp(G.X(0), G.X(10), a4), lerp(G.Y(0), G.Y(64), a4), { c: c.green, w: 2.5, dash: [8, 6] }); }
      V.eq(r, S, 4, '\\text{average speed} = \\frac{\\text{total distance}}{\\text{total time}}', EQX, 250, { size: 19, c: WL.C.green });
      V.eq(r, S, 4, '= \\frac{64\\ \\text{m}}{10\\ \\text{s}} = 6.4\\ \\text{m/s}', EQX, 310, { size: 22, c: WL.C.green });
    }
  };

  const GB = (r, yl) => V.graph(r, yl === 'v'
    ? { x: 100, y: 440, w: 520, h: 225, xr: [0, 11], yr: [0, 12], xt: 1, yt: 2, xl: 'time / s', yl: 'speed / m/s' }
    : { x: 100, y: 440, w: 520, h: 225, xr: [0, 11], yr: [0, 70], xt: 1, yt: 10, xl: 'time / s', yl: 'distance / m' });

  const dtCurves = {
    say: ['Real cars do not jump from one speed to another. Watch what the line does when the car speeds up smoothly.',
      ['Each second the car covers more distance than the second before, so the line bends upwards, getting steeper and steeper.', 1.5],
      'The steepness at any instant is the speed at that instant. This green line, which just touches the curve, is called a tangent. Its gradient is the speed right then.',
      'Cruising at a steady speed gives a straight piece again.',
      ['Then the car brakes. Each second it covers less ground, the curve flattens, and when it is flat, the car has stopped.', 1],
      'A curve that gets steeper means speeding up. A curve that flattens out means slowing down.'],
    draw(r, S) {
      const c = C(), t = clock(S, [[1, 0, 5], [3, 5, 7], [4, 7, 11]]), s = JB.s(t);
      V.head(r, S, 'Distance–time graphs', 'Speeding up and slowing down');
      scene(r, s, { a: S.in(0.2, 0.8) });
      const G = GB(r, 's'); G.draw(S.at(0, 1.2));
      G.curve(JB.s, 0, 11, { upto: t, c: c.blue, w: 3.5 });
      if (S.b >= 1) G.dot(t, s, { c: c.yellow, glow: true });
      const still = S.b === 2, tt = still ? 3.5 : t;
      const m = G.tangent(JB.s, tt, { a: (S.b >= 1 ? 0.9 : 0) * (S.b === 5 ? 0.3 : 1), len: 1.6 });
      if (still) G.dot(3.5, JB.s(3.5), { c: c.green });
      V.readout(r, PX, 215, [['time', f1(t), 's', c.greyB], ['speed', f1(JB.v(t)), 'm/s', c.yellow], ['gradient of tangent', m == null ? '–' : f1(m), 'm/s', c.green]], { a: S.at(1, 0.5), w: PW });
      const a5 = S.at(5, 0.6); if (a5 > 0) { V.label(r, 'steeper and steeper: speeding up', PX, 340, { c: c.yellow, a: a5, size: 16 }); V.label(r, 'flattening out: slowing down', PX, 372, { c: c.pink, a: a5 * S.at(5, 0.5, 0.8), size: 16 }); }
    }
  };

  const vtShape = {
    say: ['Now plot something different: the car’s speed against time, for the same journey.',
      'Speeding up at a steady rate: the speed rises in a straight line.',
      'Cruising: the speed does not change, so the line is flat. Careful. On this graph, flat means moving steadily. It does not mean standing still.',
      'Braking: the speed falls in a straight line, all the way down to zero.',
      'So the gradient of this graph tells you how quickly the speed changes. That is the acceleration.',
      'In the first five seconds the speed went up by ten metres per second. Ten metres per second in five seconds is two metres per second, every second.',
      ['When braking, the line slopes down. The speed falls by ten metres per second in four seconds: an acceleration of minus two point five. A negative acceleration is a deceleration.', 1]],
    draw(r, S) {
      const c = C(), t = clock(S, [[1, 0, 5], [2, 5, 7], [3, 7, 11]]), v = JB.v(t);
      V.head(r, S, 'Speed–time graphs', 'The gradient is the acceleration');
      scene(r, JB.s(t), { a: S.in(0.2, 0.8) });
      const G = GB(r, 'v'); G.draw(S.at(0, 1.2));
      G.curve(JB.v, 0, 11, { upto: t, c: c.yellow, w: 3.5 });
      if (S.b >= 1 && S.b <= 3) G.dot(t, v, { c: c.yellow, glow: true });
      V.readout(r, PX, 215, [['time', f1(t), 's', c.greyB], ['speed', f1(v), 'm/s', c.yellow]], { a: V.on(S, 1, 4), w: PW });
      G.tri(0, 0, 5, 10, { p: S.at(5, 1.4), a: V.on(S, 5, 6), run: 'Δt = 5 s', rise: 'Δv = 10 m/s' });
      V.eq(r, S, 4, 'a = \\frac{\\Delta v}{\\Delta t}', EQX, 250, { size: 28 });
      V.eq(r, S, 5, '= \\frac{10\\ \\text{m/s}}{5\\ \\text{s}} = 2\\ \\text{m/s}^2', EQX, 320, { size: 22 });
      G.tri(7, 10, 11, 0, { p: S.at(6, 1.4), a: S.at(6, 0.4), run: 'Δt = 4 s', rise: 'Δv = −10 m/s' });
      V.eq(r, S, 6, 'a = \\frac{-10\\ \\text{m/s}}{4\\ \\text{s}} = -2.5\\ \\text{m/s}^2', EQX, 390, { size: 22, c: WL.C.pink });
    }
  };

  const areaIdea = {
    say: ['Here is the idea that makes speed–time graphs so useful. Where is the distance hiding?',
      'Look at the cruising part first. Ten metres per second, for two seconds: twenty metres.',
      'On the graph, ten times two is the area of this rectangle.',
      ['And that is no coincidence. Watch the area fill in as the car drives, and watch the distance counter.', 6],
      'They are the same number, all the way. The area under a speed–time graph is the distance travelled.'],
    draw(r, S) {
      const c = C(), t = clock(S, [[3, 0, 11]]), sNow = S.b >= 3 ? JB.s(t) : 0;
      V.head(r, S, 'Speed–time graphs', 'The area is the distance');
      scene(r, sNow, { a: S.in(0.2, 0.8) });
      const G = GB(r, 'v'); G.draw(1); G.curve(JB.v, 0, 11, { c: c.yellow, w: 3.5 });
      const rect = V.on(S, 1, 3); if (rect > 0) { G.fill(() => 10, 5, 7, { c: c.blue, a: rect * S.at(2, 0.8) }); G.text('10 × 2 = 20 m', 6, 5, { align: 'center', c: c.ink, a: rect * S.at(2, 0.8, 0.4) }); r.line(G.X(5), G.Y(10), G.X(7), G.Y(10), { c: c.blue, w: 3, a: rect * S.at(1, 0.5) }); }
      if (S.b >= 3) { G.fill(JB.v, 0, 11, { upto: t, c: c.blue, fa: 0.36 }); G.dot(t, JB.v(t), { c: c.yellow, glow: true }); }
      V.readout(r, PX, 215, [['area so far', f1(S.b >= 3 ? JB.s(t) : 0), 'm', c.blue], ['distance driven', f1(sNow), 'm', c.ink]], { a: S.at(3, 0.5), w: PW });
      V.eq(r, S, 4, '\\text{distance} =', EQX, 330, { size: 24 });
      V.eq(r, S, 4, '\\text{area under the}', EQX, 372, { size: 22 });
      V.eq(r, S, 4, '\\text{speed–time graph}', EQX, 404, { size: 22 });
    }
  };

  const areaShapes = {
    say: ['So to find a distance, find the area, one simple shape at a time.',
      'Speeding up from rest makes a triangle: half times base times height. Half of five times ten is twenty-five metres.',
      'Cruising makes a rectangle: ten times two, twenty metres.',
      'Braking makes another triangle: half of four times ten, twenty metres.',
      'Twenty-five plus twenty plus twenty: sixty-five metres. Exactly where the car stopped.',
      ['Two rules for a speed–time graph, then. The gradient is the acceleration. The area is the distance.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Speed–time graphs', 'Areas you can calculate');
      const G = GB(r, 'v'); G.draw(1); G.curve(JB.v, 0, 11, { c: c.yellow, w: 3.5 });
      const sh = [[1, 0, 5, c.teal, '½ × 5 × 10 = 25 m', 3.4, 3.5], [2, 5, 7, c.blue, '10 × 2 = 20 m', 6, 5.5], [3, 7, 11, c.pink, '½ × 4 × 10 = 20 m', 8.4, 3.5]];
      sh.forEach(([k, a, b, col, L, lx, ly]) => { const q = S.at(k, 0.8); if (q <= 0) return; G.fill(JB.v, a, b, { c: col, fa: 0.4, a: q }); G.text(L, lx, ly, { align: 'center', a: S.at(k, 0.6, 0.5), c: c.ink, size: 14 }); });
      V.eq(r, S, 4, '25 + 20 + 20 = 65\\ \\text{m}', EQX, 250, { size: 26 });
      const a5 = S.at(5, 0.6); if (a5 > 0) { V.label(r, 'gradient → acceleration', PX, 330, { c: c.yellow, a: a5, size: 18 }); V.label(r, 'area → distance', PX, 362, { c: c.blue, a: S.at(5, 0.6, 0.6), size: 18 }); }
    }
  };

  /* falling: no air (v = gt) and with drag (v = vT tanh(gt/vT)); the ball stays in the middle while the air streams past */
  const vT = 20, g = 9.8, vDrag = (t) => vT * Math.tanh((g * t) / vT);
  const falling = {
    say: ['Drop a ball. Near the Earth’s surface, if nothing slows it down, every object falls with the same acceleration, g, about nine point eight metres per second squared.',
      ['So its speed–time graph is a straight line with a gradient of nine point eight. Each second, it falls nine point eight metres per second faster.', 1.5],
      'Through air, there is drag, and drag grows with speed. At first the ball is slow, the drag is small, and it speeds up almost as fast as before.',
      ['But the faster it falls, the bigger the upward drag. The resultant force gets smaller, so the acceleration gets smaller, and the curve bends over.', 2],
      'In the end the drag is as big as the weight. The forces balance, the resultant force is zero, and the speed stops changing. This steady speed is the terminal velocity.',
      ['On a speed–time graph: a curve that starts with a gradient of g and levels off into a flat line.', 1]],
    draw(r, S) {
      const c = C(), tf = clock(S, [[1, 0, 2.3]], 0.6), td = clock(S, [[2, 0, 1.2], [3, 1.2, 4.2], [4, 4.2, 6]], 0.75);
      V.head(r, S, 'Falling · g = 9.8 m/s²', 'Free fall and terminal velocity');
      /* the ball, with streaks moving up at a rate that shows its speed */
      const drag = S.b >= 2, v = drag ? vDrag(td) : g * tf, cx = 220, cy = 285;
      r.rr(120, 125, 200, 330, 14, { c: 'rgba(236,236,236,0.14)', w: 1, fill: '#0b0f16', fa: 0.9 });
      for (let i = 0; i < 9; i++) { const yy = 135 + ((i * 41 - (drag ? 0 : 0) - S.w * v * 7) % 315 + 315) % 315; r.line(150 + (i * 37) % 140, yy, 150 + (i * 37) % 140, yy + 10 + v * 0.9, { c: 'rgba(199,233,241,0.35)', w: 1.5 }); }
      V.ball(r, cx, cy, 16, { c: c.yellow, glow: true });
      V.force(r, cx, cy + 18, 0, 1, 70, 'weight', { c: c.blue, lx: 10, ly: -6 });
      if (drag) { const D = 70 * (v / vT) ** 2; V.force(r, cx, cy - 18, 0, -1, D, D > 8 ? 'drag' : '', { c: c.red, lx: 10, ly: 8 }); }
      r.txt(drag ? 'through air' : 'no air', 220, 440, { size: 14, sans: true, c: c.greyB, align: 'center' });
      const G = V.graph(r, { x: 400, y: 430, w: 450, h: 250, xr: [0, 6], yr: [0, 30], xt: 1, yt: 5, xl: 'time / s', yl: 'speed / m/s' });
      G.draw(S.at(0, 1.2));
      G.curve((t) => g * t, 0, 3, { upto: S.b >= 2 ? 3 : tf, c: c.blue, w: 3, a: S.b >= 2 ? 0.45 : 1 });
      if (S.b === 1) G.dot(tf, g * tf, { c: c.blue });
      G.tri(0.5, g * 0.5, 2, g * 2, { p: S.at(1, 1.2, 1.5), a: V.on(S, 1, 2), run: '1.5 s', rise: '14.7 m/s', cu: c.blue });
      if (drag) { G.curve(vDrag, 0, 6, { upto: td, c: c.yellow, w: 3.5 }); G.dot(td, vDrag(td), { c: c.yellow, glow: true }); }
      const a4 = S.at(4, 0.8); if (a4 > 0) { r.line(G.X(0), G.Y(vT), G.X(6), G.Y(vT), { c: c.green, w: 2, dash: [7, 6], a: a4 }); G.text('terminal velocity', 0.2, vT + 1.6, { c: c.green, a: a4 }); }
      V.readout(r, 650, 160, [['speed', f1(v), 'm/s', drag ? c.yellow : c.blue], ['resultant force', drag ? (v > vT * 0.98 ? 'zero' : 'down') : 'down', '', c.ink]], { a: S.at(0, 0.6, 1), w: 200 });
    }
  };

  /* an exam question, worked on the graph */
  const EX = (t) => (t <= 5 ? 4 * t : t <= 15 ? 20 : t <= 23 ? 20 - 2.5 * (t - 15) : 0);
  const exam = {
    say: ['Here is the kind of question you will meet in the exam. This is the speed–time graph of a train.',
      ['Find its acceleration in the first five seconds, and the total distance it travels. Pause here and try it.', 8],
      'The acceleration is the gradient of the first part: twenty metres per second gained in five seconds, so four metres per second squared.',
      'The distance is the area under the whole graph. First, a triangle: half of five times twenty is fifty metres.',
      'Then a rectangle: ten times twenty is two hundred metres.',
      'Then another triangle: half of eight times twenty is eighty metres.',
      'In total, three hundred and thirty metres.',
      ['And if you are asked for the average speed: three hundred and thirty metres in twenty-three seconds, about fourteen point three metres per second.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Reading a speed–time graph');
      const G = V.graph(r, { x: 100, y: 440, w: 520, h: 225, xr: [0, 24], yr: [0, 25], xt: 2, yt: 5, xl: 'time / s', yl: 'speed / m/s' });
      G.draw(S.at(0, 1)); G.curve(EX, 0, 23, { c: c.yellow, w: 3.5, p: S.at(0, 1.6, 0.4) });
      const k = 1; if (k < S.B.length) { const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 8)); r.circle(PX + 20, 250, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn: pause and try', PX + 46, 251, { size: 16, sans: true, c: c.yellow, a }); } }
      G.tri(0, 0, 5, 20, { p: S.at(2, 1.2), a: V.on(S, 2, 3), run: '5 s', rise: '20 m/s' });
      V.eq(r, S, 2, 'a = \\frac{20\\ \\text{m/s}}{5\\ \\text{s}} = 4\\ \\text{m/s}^2', EQX, 250, { size: 22 });
      [[3, 0, 5, c.teal, '50 m', 3.3, 6], [4, 5, 15, c.blue, '200 m', 10, 9], [5, 15, 23, c.pink, '80 m', 17.8, 6]].forEach(([kk, a, b, col, L, lx, ly]) => { const q = S.at(kk, 0.8); if (q <= 0) return; G.fill(EX, a, b, { c: col, fa: 0.4, a: q }); G.text(L, lx, ly, { align: 'center', a: S.at(kk, 0.6, 0.4), size: 15 }); });
      V.eq(r, S, 6, '50 + 200 + 80 = 330\\ \\text{m}', EQX, 320, { size: 22 });
      V.eq(r, S, 7, '\\text{average speed} = \\frac{330\\ \\text{m}}{23\\ \\text{s}} \\approx 14.3\\ \\text{m/s}', EQX, 390, { size: 18 });
    }
  };

  const summaryMotion = {
    say: ['The whole lecture in one picture.', 'On a distance–time graph, the gradient is the speed. Flat means at rest; steeper means faster.', 'On a speed–time graph, the gradient is the acceleration, and the area underneath is the distance.', 'Near the Earth, a falling object accelerates at nine point eight metres per second squared, until drag balances its weight at terminal velocity.', ['Close the lecture and sketch both graphs for a journey of your own. Then check them against these rules.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Two graphs, three rules');
      const G1 = V.graph(r, { x: 90, y: 400, w: 340, h: 200, xr: [0, 11], yr: [0, 70], xt: 2, yt: 20, xl: 'time / s', yl: 'distance / m', grid: false });
      G1.draw(S.at(1, 0.8)); G1.curve(JB.s, 0, 11, { c: c.blue, p: S.at(1, 1.6) }); G1.tangent(JB.s, 3, { a: S.at(1, 0.6, 1.2), len: 1.4 });
      V.label(r, 'gradient = speed', 100, 430, { c: c.green, a: S.at(1, 0.6, 1.2) });
      const G2 = V.graph(r, { x: 530, y: 400, w: 340, h: 200, xr: [0, 11], yr: [0, 12], xt: 2, yt: 4, xl: 'time / s', yl: 'speed / m/s', grid: false });
      G2.draw(S.at(2, 0.8)); G2.fill(JB.v, 0, 11, { c: c.blue, fa: 0.35, a: S.at(2, 0.8, 1.4) }); G2.curve(JB.v, 0, 11, { c: c.yellow, p: S.at(2, 1.6) });
      V.label(r, 'gradient = acceleration, area = distance', 540, 430, { c: c.yellow, a: S.at(2, 0.6, 1.2) });
      V.label(r, 'g = 9.8 m/s² · terminal velocity when drag = weight', 480, 132, { c: c.greyB, a: S.at(3, 0.6), align: 'center', size: 17 });
    }
  };

  WL.vizDef('gcse-suvat', {
    hook: [hookMotion],
    demo: false,
    chapters: [
      ['Distance–time graphs', [dtShapes, dtGradient]],
      ['Speeding up and slowing down', [dtCurves]],
      ['Speed–time graphs: the gradient', [vtShape]],
      ['The area is the distance', [areaIdea, areaShapes]],
      ['Falling: g and terminal velocity', [falling]],
      ['An exam question', [exam]]
    ],
    skip: ['derivation', 'why', 'breaks', 'problems'],
    summary: [summaryMotion]
  });
})();
