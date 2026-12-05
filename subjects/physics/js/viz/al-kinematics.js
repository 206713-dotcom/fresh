/* Twistor visual lecture — Cambridge 9702 2.1 (outcomes 1–8): describing motion, graphs, the equations of uniformly accelerated motion, free fall. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const g = 9.81;

  const hook = {
    say: ['In 1971, on the Moon, the astronaut David Scott held out a hammer and a feather and let go of both at the same moment.', ['With no air to slow the feather, they fell side by side and hit the ground together. Every object in free fall has the same acceleration. This lecture is about describing motion precisely: displacement, velocity, acceleration, and the equations that link them.', 1]],
    draw(r, S) {
      const c = C(), t = S.b >= 0 ? clamp((S.since(0) - 2) / 3.5) : 0, gm = 1.62, h = 0.5 * gm * Math.pow(t * 2.5, 2), y = 170 + Math.min(240, h * 72);
      V.head(r, S, 'Kinematics · 9702 2.1', 'A hammer and a feather');
      r.line(140, 420, 820, 420, { c: c.greyB, w: 2 }); for (let x = 150; x < 820; x += 22) r.line(x, 420, x - 10, 432, { c: c.greyD, w: 1 });
      r.rect(370, y - 8, 46, 14, { fill: c.greyB, fa: 1, stroke: false }); r.rect(410, y - 30, 10, 36, { fill: '#8a6a4a', fa: 1, stroke: false }); r.txt('hammer', 395, y - 44, { size: 13, sans: true, align: 'center', c: c.greyB });
      r.poly([[560, y], [600, y - 6], [640, y - 2], [600, y + 4]], { fill: '#e8e3d0', fa: 0.9, close: true, stroke: false }); r.line(555, y + 1, 640, y - 2, { c: c.greyB, w: 1 }); r.txt('feather', 600, y - 24, { size: 13, sans: true, align: 'center', c: c.greyB });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('same acceleration: they land together', 480, 465 - 10, { size: 16, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  const definitions = {
    say: ['Distance is the length of the path actually travelled: a scalar. Displacement is the straight-line distance from start to finish, in a particular direction: a vector.', 'Speed is the rate of change of distance; velocity is the rate of change of displacement. A runner who completes a lap of a track has run four hundred metres, but their displacement, and their average velocity, are zero.', ['Acceleration is the rate of change of velocity: a vector too. Speeding up, slowing down or changing direction are all accelerations.', 1]],
    draw(r, S) {
      const c = C(), A = [170, 380], B = [760, 210], k = clamp(S.since(0) / 3);
      V.head(r, S, 'Distance and displacement', 'Scalars and vectors of motion');
      const path = []; for (let i = 0; i <= 80; i++) { const u = i / 80; path.push([lerp(A[0], B[0], u) + 120 * Math.sin(u * Math.PI * 2), lerp(A[1], B[1], u) - 130 * Math.sin(u * Math.PI)]); }
      r.poly(path.slice(0, 1 + Math.floor(80 * k)), { c: c.orange, w: 3 }); r.txt('distance: the path', 330, 160, { size: 15, sans: true, c: c.orange, a: S.at(0, 0.6, 1) });
      const a0 = S.at(0, 0.6, 3); if (a0 > 0) { r.arrow(A[0], A[1], B[0], B[1], { c: c.yellow, w: 3.5, head: 14, a: a0 }); r.txt('displacement', 520, 330, { size: 15, sans: true, c: c.yellow, a: a0 }); }
      r.dot(A[0], A[1], { r: 6, c: c.ink }); r.dot(B[0], B[1], { r: 6, c: c.ink }); r.txt('start', A[0], A[1] + 24, { size: 13, sans: true, align: 'center', c: c.greyB }); r.txt('finish', B[0], B[1] - 18, { size: 13, sans: true, align: 'center', c: c.greyB });
      V.eq(r, S, 1, 'v = \\frac{\\Delta s}{\\Delta t}', 820, 360, { size: 26 });
      V.eq(r, S, 2, 'a = \\frac{\\Delta v}{\\Delta t}', 820, 440, { size: 26, c: WL.C.green });
    }
  };

  /* one journey: s(t), with its gradient and the area under v(t) */
  const vOf = (t) => (t < 3 ? 2 * t : t < 6 ? 6 : t < 8 ? 6 - 4 * (t - 6) : -2), sOf = (t) => { let s = 0, n = 200; for (let i = 0; i < n; i++) { const u = (t * (i + 0.5)) / n; s += vOf(u) * (t / n); } return s; };
  const graphs = {
    say: ['Here is a trolley moving along a track. Its displacement–time graph curves upwards while it speeds up, and is straight while it moves at constant velocity.', 'The gradient of the displacement–time graph at any instant is the velocity: the tangent line shows it. Where the graph slopes down, the velocity is negative and the trolley is moving back.', ['On the velocity–time graph, the gradient is the acceleration, and the area under the graph is the displacement. Area below the time axis counts as negative displacement.', 1]],
    draw(r, S) {
      const c = C(), T = 10, t = S.b >= 1 ? Math.min(T, S.since(0) % 14) : Math.min(T, S.since(0)), sMax = 32;
      V.head(r, S, 'Motion graphs', 'Gradients and areas');
      r.line(80, 140, 880, 140, { c: c.greyD, w: 4 }); const X = (s) => 100 + (s / sMax) * 760, st = sOf(t); r.rr(X(st) - 18, 122, 36, 18, 4, { fill: c.blue, fa: 0.8, stroke: false }); r.arrow(X(st), 112, X(st) + vOf(t) * 10, 112, { c: c.green, w: 2.5, head: 8 });
      const G1 = V.graph(r, { x: 90, y: 440, w: 340, h: 220, xr: [0, T], yr: [0, sMax], xt: 2, yt: 10, xl: 't / s', yl: 's / m', grid: true });
      G1.draw(S.at(0, 0.8)); G1.curve(sOf, 0, T, { upto: t, c: c.orange, w: 2.5, n: 120 }); G1.dot(t, st, { r: 5, c: c.orange });
      if (S.b >= 1) G1.tangent(sOf, Math.max(0.3, t), { c: c.green, len: 1.6, a: S.at(1, 0.6) });
      const a2 = S.at(2, 0.8);
      if (a2 > 0) { const G2 = V.graph(r, { x: 540, y: 340, w: 340, h: 160, xr: [0, T], yr: [-3, 7], xt: 2, yt: 2, xl: 't / s', yl: 'v / m s⁻¹', grid: true }); G2.draw(a2); G2.fill(vOf, 0, T, { upto: t, c: c.blue, fa: 0.3, a: a2, n: 200 }); G2.curve(vOf, 0, T, { c: c.ink, w: 2.5, a: a2, n: 400 }); G2.dot(t, vOf(t), { r: 5, c: c.green, a: a2 }); r.txt(`area so far = ${st.toFixed(1)} m`, 710, 440, { size: 15, sans: true, align: 'center', c: c.blueA, a: a2 }); }
    }
  };

  const suvat = {
    say: ['For constant acceleration a, the velocity–time graph is a straight line from the initial velocity u to the final velocity v after time t. Its gradient is a, so v equals u plus a t.', 'The displacement s is the area under the line: a trapezium, the average velocity times the time, s equals u plus v over two, times t.', 'Split the trapezium into a rectangle, u t, and a triangle of base t and height a t, which is a half a t squared. So s equals u t plus a half a t squared.', ['Eliminating t between the first two gives v squared equals u squared plus two a s. These four equations solve any problem with constant acceleration.', 1]],
    draw(r, S) {
      const c = C(), u = 2, a = 1.2, T = 5, v = u + a * T;
      V.head(r, S, 'The equations of motion', 'Derived from one graph');
      const G = V.graph(r, { x: 100, y: 430, w: 380, h: 260, xr: [0, 6], yr: [0, 9.5], xl: 'time', yl: 'velocity', grid: false });
      G.draw(S.at(0, 0.8)); G.curve((x) => u + a * x, 0, T, { c: c.ink, w: 3, p: S.at(0, 1.2) });
      const a0 = S.at(0, 0.6, 1); if (a0 > 0) { G.text('u', -0.25, u, { c: c.blueA, size: 16, a: a0 }); G.text('v', -0.25, v, { c: c.blueA, size: 16, a: a0 }); r.line(G.X(0), G.Y(v), G.X(T), G.Y(v), { c: c.greyB, w: 1, dash: [4, 4], a: a0 }); r.line(G.X(T), G.Y(0), G.X(T), G.Y(v), { c: c.greyB, w: 1, dash: [4, 4], a: a0 }); G.text('t', T, -0.6, { c: c.greyB, size: 15, align: 'center', a: a0 }); }
      const a1 = S.at(1, 0.8) * (1 - S.at(2, 0.5)); if (a1 > 0) G.fill((x) => u + a * x, 0, T, { c: c.blue, fa: 0.3, a: a1 });
      const a2 = S.at(2, 0.8); if (a2 > 0) { r.rect(G.X(0), G.Y(u), G.X(T) - G.X(0), G.Y(0) - G.Y(u), { fill: c.blue, fa: 0.35, stroke: false, a: a2 }); r.poly([[G.X(0), G.Y(u)], [G.X(T), G.Y(u)], [G.X(T), G.Y(v)]], { fill: c.green, fa: 0.35, close: true, stroke: false, a: a2 }); G.text('ut', T / 2, u / 2, { c: c.blueA, size: 18, align: 'center', a: a2 }); G.text('½at²', T * 0.7, u + (v - u) * 0.35, { c: c.green, size: 16, align: 'center', a: a2 }); r.txt('at', G.X(T) + 22, G.Y((u + v) / 2), { size: 15, sans: true, c: c.green, a: a2 }); }
      V.eq(r, S, 0, 'v = u + at', 720, 160, { size: 26 });
      V.eq(r, S, 1, 's = \\tfrac{1}{2}(u + v)\\,t', 720, 230, { size: 26 });
      V.eq(r, S, 2, 's = ut + \\tfrac{1}{2}at^{2}', 720, 300, { size: 26 });
      V.eq(r, S, 3, 'v^{2} = u^{2} + 2as', 720, 370, { size: 26, c: WL.C.yellow });
    }
  };

  const freefall = {
    say: ['Near the Earth’s surface, without air resistance, every object falls with the same acceleration, g, about nine point eight one metres per second squared, downwards.', 'Snapshots at equal time intervals show a dropped ball covering more distance in each interval: one, three, five, seven units. Its displacement grows as the square of the time.', ['A ball thrown upwards at fifteen metres per second slows at g on the way up. At the top v is zero, so its height is u squared over two g, about eleven point five metres, reached after u over g, one point five three seconds.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Free fall', 'Constant acceleration g');
      const a1 = S.at(1, 0.6);
      for (let k = 0; k <= 6; k++) { const tk = 0.15 * k, y = 140 + 0.5 * g * tk * tk * 72; const a = S.at(0, 0.3, 0.8 + k * 0.35); if (a <= 0) continue; r.circle(200, y, 10, { c: c.orange, w: 2, fill: c.orange, fa: 0.5, a }); if (a1 > 0 && k > 0) { const yp = 140 + 0.5 * g * (0.15 * (k - 1)) ** 2 * 72; r.line(240, yp, 240, y, { c: c.yellow, w: 2, a: a1 }); r.txt(String(2 * k - 1), 256, (yp + y) / 2, { size: 13, sans: true, c: c.yellow, a: a1 }); } }
      if (a1 > 0) r.txt('distance in each equal interval', 200, 465 - 6, { size: 13, sans: true, align: 'center', c: c.yellow, a: a1 });
      const a2 = S.at(2, 0.8);
      if (a2 > 0) { const u = 15, T = (2 * u) / g, G = V.graph(r, { x: 470, y: 420, w: 380, h: 240, xr: [0, 3.2], yr: [0, 13], xt: 0.5, yt: 2, xl: 't / s', yl: 'h / m', grid: true }); G.draw(a2); G.curve((t) => u * t - 0.5 * g * t * t, 0, T, { c: c.orange, w: 3, p: a2 }); G.guides(u / g, (u * u) / (2 * g), { c: c.yellow, a: a2, xl: '1.53 s', yl: '11.5 m' }); }
      V.eq(r, S, 2, 'h = \\frac{u^{2}}{2g} = \\frac{15^{2}}{2 \\times 9.81} = 11.5\\ \\text{m}', 730, 132, { size: 20 });
    }
  };

  const experiment = {
    say: ['To measure g, release a steel ball from rest from an electromagnet, and time its fall through a measured height h, using light gates or a trapdoor connected to an electronic timer.', 'From rest, h equals a half g t squared. Repeat for several heights, and plot h against t squared.', ['The graph is a straight line through the origin with gradient g over two. So g is twice the gradient. Plotting the graph averages out random errors, and a line that misses the origin reveals a systematic error, such as a delay in the release.', 1]],
    draw(r, S) {
      const c = C(), P = [[0.010, 0.05], [0.020, 0.098], [0.041, 0.2], [0.061, 0.3], [0.082, 0.4], [0.102, 0.5]];
      V.head(r, S, 'Measuring g', 'A straight-line graph');
      r.rect(130, 140, 60, 24, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 }); r.txt('electromagnet', 160, 128, { size: 12, sans: true, align: 'center', c: c.greyB }); r.line(110, 140, 110, 430, { c: c.greyD, w: 3 });
      const fall = S.at(0, 0.3, 1.5) > 0 ? clamp(((S.since(0) - 1.5) % 3) / 1.2) : 0; r.circle(160, 178 + 220 * fall * fall, 10, { c: c.greyB, w: 2, fill: '#cfd6df', fa: 1 });
      [[200, 'gate 1'], [410, 'gate 2']].forEach(([y, n]) => { r.rect(118, y - 3, 84, 6, { fill: c.red, fa: 0.6, stroke: false }); r.txt(n, 212, y, { size: 12, sans: true, c: c.red }); });
      r.arrow(250, 200, 250, 410, { c: c.yellow, w: 1.2, head: 7, both: true }); r.txt('h', 262, 305, { size: 15, c: c.yellow });
      const a1 = S.at(1, 0.8);
      if (a1 > 0) { const G = V.graph(r, { x: 450, y: 420, w: 400, h: 250, xr: [0, 0.11], yr: [0, 0.55], xt: 0.02, yt: 0.1, xl: 't² / s²', yl: 'h / m', grid: true, xfmt: (v) => v.toFixed(2) }); G.draw(a1); G.pts(P, { n: 6 * S.at(1, 2, 0.5), c: c.yellow }); const a2 = S.at(2, 0.8); if (a2 > 0) { G.curve((x) => (g / 2) * x, 0, 0.108, { c: c.green, w: 2.5, p: a2 }); G.text('gradient = g/2', 0.05, 0.42, { c: c.green, size: 15, a: a2 }); } }
      V.eq(r, S, 1, 'h = \\tfrac{1}{2} g t^{2}', 650, 135, { size: 24 });
    }
  };

  const exam = {
    say: ['An exam-style question. A stone is thrown vertically upwards at twelve metres per second from the top of a cliff twenty metres above the sea. Ignore air resistance.', ['Calculate the time taken for the stone to reach the sea. Pause and try.', 6], 'Take upwards as positive. Then u is plus twelve, a is minus nine point eight one, and the displacement when it reaches the sea is minus twenty metres. Use s equals u t plus a half a t squared.', ['Minus twenty equals twelve t minus four point nine zero five t squared. Solve the quadratic: t is three point five eight seconds. The other root is negative, and has no meaning here.', 1]],
    draw(r, S) {
      const c = C(), u = 12, T = (u + Math.sqrt(u * u + 4 * 4.905 * 20)) / 9.81, k = S.at(0, 0.6, 1) > 0 ? ((S.w % 5) / 5) * T : 0, y = 20 + u * k - 4.905 * k * k, Y = (h) => 380 - h * 9;
      V.head(r, S, 'Exam practice', 'A stone off a cliff');
      r.poly([[80, Y(20)], [260, Y(20)], [260, Y(-8)], [80, Y(-8)]], { fill: '#3a414b', fa: 1, close: true, stroke: false }); r.rect(260, Y(0), 260, Y(-8) - Y(0), { fill: c.blueE, fa: 0.6, stroke: false }); r.txt('20 m', 230, Y(10), { size: 13, sans: true, align: 'right', c: c.ink });
      r.circle(300, Y(Math.max(0, y)), 7, { c: c.orange, w: 2, fill: c.orange, fa: 0.6 });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(620, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 646, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 's = -20\\ \\text{m},\\ u = +12\\ \\text{m/s},\\ a = -9.81\\ \\text{m/s}^{2}', 650, 230, { size: 19 });
      V.eq(r, S, 3, '-20 = 12t - 4.905t^{2} \\Rightarrow t = 3.58\\ \\text{s}', 650, 310, { size: 21, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Displacement, velocity and acceleration are vectors. Velocity is the gradient of the displacement–time graph; acceleration is the gradient of the velocity–time graph, and displacement is the area under it.', 'For constant acceleration: v equals u plus a t; s equals the average velocity times t; s equals u t plus a half a t squared; v squared equals u squared plus two a s.', ['In free fall, a equals g, about nine point eight one metres per second squared, downwards; it can be measured from the gradient of a graph of h against t squared.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Kinematics');
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.txt('s–t: gradient = v', 220, 200, { size: 17, sans: true, align: 'center', c: c.orange, a: a1 }); r.txt('v–t: gradient = a, area = s', 220, 240, { size: 17, sans: true, align: 'center', c: c.blueA, a: a1 }); }
      V.eq(r, S, 2, 'v = u + at \\qquad s = ut + \\tfrac{1}{2}at^{2}', 620, 200, { size: 22 });
      V.eq(r, S, 2, 's = \\tfrac{1}{2}(u+v)t \\qquad v^{2} = u^{2} + 2as', 620, 260, { size: 22, dl: 0.8 });
      V.eq(r, S, 3, 'g \\approx 9.81\\ \\text{m s}^{-2}', 480, 380, { size: 26, c: WL.C.yellow });
    }
  };

  WL.vizDef('al-kinematics', {
    hook: [hook], demo: false,
    plan: ['Distance, displacement, speed, velocity, acceleration', 'Gradients and areas on motion graphs', 'Deriving the equations of motion', 'Free fall and measuring g'],
    chapters: [['Describing motion', [definitions, graphs]], ['The equations of motion', [suvat]], ['Free fall', [freefall, experiment]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
