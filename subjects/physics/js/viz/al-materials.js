/* Twistor visual lecture — Cambridge 9702 6: Hooke's law, stress, strain, Young modulus, elastic and plastic deformation, elastic potential energy. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  /* a spring: k = 25 N/m up to the limit of proportionality at 6.0 N, then it stretches more easily */
  const K = 25, FLP = 6, ext = (F) => F / K + (F > FLP ? 0.022 * (F - FLP) ** 2 : 0);

  const spring = (r, x, y0, len, o = {}) => { const c = C(); r.line(x - 40, y0, x + 40, y0, { c: c.greyB, w: 4 }); r.line(x, y0, x, y0 + 10, { c: c.greyB, w: 2 }); r.spring(x, y0 + 10, x, y0 + 10 + len, { coils: 12, amp: 14, c: o.c || c.blue }); r.line(x, y0 + 10 + len, x, y0 + 22 + len, { c: c.greyB, w: 2 }); return y0 + 22 + len; };
  const masses = (r, x, y, n) => { const c = C(); r.line(x, y, x, y + 8, { c: c.greyB, w: 2 }); for (let i = 0; i < n; i++) r.rr(x - 26, y + 8 + i * 9, 52, 8, 3, { fill: c.gold, fa: 0.7, c: c.goldE, w: 1 }); };

  const hook = {
    say: ['Hang weights on a spring and it stretches. Double the load and, at first, the extension doubles too: the points on the graph lie on a straight line through the origin.', ['But keep adding load and something changes: the graph bends, and the spring stretches more for each extra newton. Where and why that happens, and how to describe a material rather than a single spring, is this lecture.', 1]],
    draw(r, S) {
      const c = C(), n = S.b >= 1 ? Math.min(6 + Math.floor(S.since(1) / 1.4) + 1, 8) : Math.min(Math.floor(S.since(0) / 1.1), 6), F = n, x = ext(F), ppm = 300;
      V.head(r, S, 'Materials · 9702 6', 'Stretching a spring');
      const yb = spring(r, 220, 120, 110 + x * ppm); masses(r, 220, yb, n);
      r.txt(`load ${F.toFixed(1)} N`, 300, 140, { size: 15, sans: true, c: c.gold });
      const G = V.graph(r, { x: 480, y: 430, w: 400, h: 280, xr: [0, 0.45], yr: [0, 9], xt: 0.1, yt: 2, xl: 'x / m', yl: 'F / N', grid: true, xfmt: (v) => v.toFixed(1) }); G.draw(S.at(0, 0.8));
      for (let i = 1; i <= n; i++) V.cross(r, G.X(ext(i)), G.Y(i), { c: i > FLP ? c.red : c.ink });
      if (n >= 2) G.curve((xx) => xx * K, 0, Math.min(ext(Math.min(n, FLP)), 0.25), { c: c.blue, w: 2, a: 0.8 });
      const a1 = S.at(1, 0.6, 3); if (a1 > 0) { r.dot(G.X(ext(FLP)), G.Y(FLP), { r: 6, c: c.yellow, a: a1 }); r.txt('limit of proportionality', G.X(ext(FLP)) - 12, G.Y(FLP) - 16, { size: 13, sans: true, align: 'right', c: c.yellow, a: a1 }); }
    }
  };

  const hooke = {
    say: ['Hooke’s law: up to the limit of proportionality, the extension is proportional to the load. F equals k x, where k is the spring constant, the force per unit extension, in newtons per metre.', 'The spring constant is the gradient of the force against extension graph: here four newtons for every point one six metres, twenty-five newtons per metre. A stiffer spring has a steeper line.', ['The same ideas work for squashing: a compressive force produces a compression, with the same k for many springs.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 430, w: 420, h: 280, xr: [0, 0.4], yr: [0, 9], xt: 0.1, yt: 2, xl: 'x / m', yl: 'F / N', grid: true, xfmt: (v) => v.toFixed(1) }), ga = S.at(0, 0.8);
      V.head(r, S, 'Hooke’s law', 'F = kx');
      G.draw(ga); G.curve((x) => K * x, 0, ext(FLP), { c: c.blue, w: 3, a: ga });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.line(G.X(0.08), G.Y(2), G.X(0.24), G.Y(2), { c: c.yellow, w: 2, a: a1 }); r.line(G.X(0.24), G.Y(2), G.X(0.24), G.Y(6), { c: c.yellow, w: 2, a: a1 }); r.txt('Δx = 0.16 m', G.X(0.16), G.Y(2) + 18, { size: 13, sans: true, align: 'center', c: c.yellow, a: a1 }); r.txt('ΔF = 4.0 N', G.X(0.24) + 8, G.Y(4), { size: 13, sans: true, c: c.yellow, a: a1 }); }
      const a1b = S.at(1, 0.6, 2); if (a1b > 0) { G.curve((x) => 50 * x, 0, 0.12, { c: c.green, w: 3, a: a1b }); r.txt('stiffer: k = 50 N m⁻¹', G.X(0.12) + 10, G.Y(6) - 20, { size: 13, sans: true, c: c.green, a: a1b }); }
      V.eq(r, S, 0, 'F = kx', 760, 170, { size: 30 });
      V.eq(r, S, 1, 'k = \\frac{\\Delta F}{\\Delta x} = \\frac{4.0}{0.16} = 25\\ \\text{N m}^{-1}', 760, 250, { size: 20, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('tension → extension;  compression → compression', 760, 330, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* two steel wires, same length, one twice the diameter: different F–x lines, one stress–strain line */
  const stress = {
    say: ['A spring constant describes one particular object. To describe a material, we need quantities that do not depend on its size. Stress is force per unit cross-sectional area; strain is extension per unit original length.', 'Hang the same load from two steel wires of the same length, one twice the diameter of the other. The thick wire has four times the area, so it stretches a quarter as much: two different lines on the force–extension graph.', ['But plot stress against strain and both wires lie on the same line. Its gradient, stress over strain, is the Young modulus: a property of steel itself, about two times ten to the eleven pascals.', 1]],
    draw(r, S) {
      const c = C(), q = S.b >= 1 ? ease(clamp(S.since(1) / 3)) : 0, L = 140, top = 130;
      V.head(r, S, 'Stress, strain and the Young modulus', 'Describing a material, not an object');
      r.line(60, top, 300, top, { c: c.greyB, w: 4 });
      [[120, 2, 1], [240, 5, 4]].forEach(([x, w, A]) => { const e = (q * 60) / A; r.line(x, top, x, top + L + e, { c: c.greyB, w }); r.rect(x - 16, top + L + e, 32, 26, { fill: c.gold, fa: 0.7, c: c.goldE, w: 1 }); r.txt(A === 1 ? 'area A' : 'area 4A', x, top + L + e + 46, { size: 13, sans: true, align: 'center', c: c.greyB }); });
      V.eq(r, S, 0, '\\sigma = \\frac{F}{A} \\qquad \\varepsilon = \\frac{x}{L}', 180, 435, { size: 22 });
      const G1 = V.graph(r, { x: 380, y: 300, w: 220, h: 170, xr: [0, 1], yr: [0, 1], xl: 'x', yl: 'F', grid: false }), G2 = V.graph(r, { x: 680, y: 300, w: 220, h: 170, xr: [0, 1], yr: [0, 1], xl: 'ε', yl: 'σ', grid: false });
      const a1 = S.at(1, 0.6); G1.draw(a1); if (a1 > 0) { G1.curve((x) => x, 0, 1, { upto: q * 0.8, c: c.orange, w: 2.5, a: a1 }); G1.curve((x) => 4 * x, 0, 0.25, { upto: q * 0.2, c: c.blue, w: 2.5, a: a1 }); r.txt('thin', G1.X(0.8) + 6, G1.Y(0.8) - 10, { size: 13, sans: true, c: c.orange, a: a1 * (q > 0.9 ? 1 : 0) }); r.txt('thick', G1.X(0.2) + 8, G1.Y(0.8) - 4, { size: 13, sans: true, c: c.blue, a: a1 * (q > 0.9 ? 1 : 0) }); }
      const a2 = S.at(2, 0.6); G2.draw(a2); if (a2 > 0) { G2.curve((x) => x, 0, 1, { upto: 0.8, c: c.orange, w: 5, a: a2 }); G2.curve((x) => x, 0, 1, { upto: 0.8, c: c.blue, w: 2, a: a2, dash: [6, 6] }); r.txt('both wires', G2.X(0.8) + 6, G2.Y(0.8) - 10, { size: 13, sans: true, c: c.ink, a: a2 }); }
      V.eq(r, S, 2, 'E = \\frac{\\sigma}{\\varepsilon} = \\frac{FL}{Ax}', 640, 390, { size: 24, c: WL.C.yellow });
    }
  };

  /* measuring the Young modulus of a long wire: marker against a fixed scale */
  const experiment = {
    say: ['To measure the Young modulus of a metal, use a long, thin wire, so that the extension is big enough to measure. Clamp one end, run it over a pulley, and hang loads from the other end.', 'Measure the original length L from the clamp to a marker with a metre rule, and the diameter with a micrometer, at several places and in different directions, taking the mean. Add loads and read the marker’s position against a fixed scale each time.', ['Plot load against extension. The gradient, in the straight-line region, is E A over L, so E is the gradient times L over A. Check by unloading: the marker should return to zero if the wire stayed elastic.', 1]],
    draw(r, S) {
      const c = C(), n = S.b >= 1 ? Math.min(Math.floor(S.since(1) / 1.2), 6) : 0, xm = 640 + n * 9, y = 200;
      V.head(r, S, 'Measuring the Young modulus', 'A long wire, a marker and a scale');
      r.rect(60, y - 40, 30, 80, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 }); r.line(90, y, 820, y, { c: c.greyB, w: 1.5 }); r.circle(840, y + 20, 20, { c: c.greyB, w: 2 }); r.line(860, y + 20, 860, 300 + n * 3, { c: c.greyB, w: 1.5 });
      for (let i = 0; i < n + 1; i++) r.rr(840, 300 + n * 3 + i * 9, 40, 8, 3, { fill: c.gold, fa: 0.7, c: c.goldE, w: 1 });
      r.rect(600, y + 10, 170, 18, { fill: '#2b3139', fa: 1, c: c.greyB, w: 1 }); for (let i = 0; i <= 17; i++) r.line(600 + i * 10, y + 10, 600 + i * 10, y + (i % 5 ? 16 : 22), { c: c.greyB, w: 1 });
      r.poly([[xm - 6, y - 14], [xm + 6, y - 14], [xm, y]], { fill: c.red, fa: 1, close: true, stroke: false }); r.txt('marker', xm, y - 26, { size: 12, sans: true, align: 'center', c: c.red });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.arrow(90, y - 50, 640, y - 50, { c: c.yellow, w: 1.5, head: 8, both: true, a: a1 }); r.txt('original length L ≈ 2 m (metre rule)', 365, y - 64, { size: 13, sans: true, align: 'center', c: c.yellow, a: a1 }); r.txt('diameter: micrometer, several places → mean', 365, y + 56, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      const G = V.graph(r, { x: 120, y: 440, w: 220, h: 120, xr: [0, 6], yr: [0, 6], xl: 'x', yl: 'F', grid: false }), a2 = S.at(1, 0.6, 1); G.draw(a2);
      for (let i = 1; i <= n; i++) V.cross(r, G.X(i * 0.95), G.Y(i), { a: a2 });
      const a3 = S.at(2, 0.6); if (a3 > 0) G.curve((x) => x / 0.95, 0, 6, { c: c.blue, w: 2, a: a3 });
      V.eq(r, S, 2, '\\text{gradient} = \\frac{EA}{L} \\Rightarrow E = \\text{gradient} \\times \\frac{L}{A}', 600, 420, { size: 20, c: WL.C.yellow });
    }
  };

  /* elastic then plastic: load past the elastic limit, unload parallel to the elastic line, a permanent extension remains */
  const plastic = {
    say: ['Up to the elastic limit, which is at or just beyond the limit of proportionality, a material returns to its original shape when the load is removed: elastic deformation. The atoms are pulled slightly apart, and spring back.', 'Beyond the elastic limit, layers of atoms slide past one another, and the deformation is plastic. Unload, and the wire contracts along a line parallel to the original one, but it does not get back to zero: it is permanently stretched.', ['The area between the loading and unloading curves is energy that was not returned: it was transferred to thermal energy in the wire.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 430, w: 480, h: 300, xr: [0, 10], yr: [0, 10], xl: 'extension', yl: 'load', grid: false }), ga = S.at(0, 0.8);
      const load = (x) => (x <= 4 ? 1.5 * x : 6 + 3 * (1 - Math.exp(-(x - 4) / 1.6))), xB = 8, FB = load(xB), xP = xB - FB / 1.5;
      V.head(r, S, 'Elastic and plastic', 'Past the elastic limit');
      G.draw(ga);
      const q = S.b >= 1 ? clamp(S.since(1) / 3) : 0, u = S.b >= 1 ? clamp((S.since(1) - 3.2) / 2) : 0;
      G.curve(load, 0, 4, { upto: S.b >= 1 ? 4 : 4 * ease(clamp(S.since(0) / 2)), c: c.blue, w: 3, a: ga });
      r.dot(G.X(4), G.Y(6), { r: 5, c: c.yellow, a: S.at(0, 0.6, 2) }); r.txt('elastic limit', G.X(4) - 10, G.Y(6) - 14, { size: 13, sans: true, align: 'right', c: c.yellow, a: S.at(0, 0.6, 2) });
      if (q > 0) G.curve(load, 4, xB, { upto: 4 + (xB - 4) * q, c: c.red, w: 3 });
      if (u > 0) { const xe = xB - (xB - xP) * u; r.line(G.X(xB), G.Y(FB), G.X(xe), G.Y(FB - 1.5 * (xB - xe)), { c: c.green, w: 3 }); }
      if (u >= 1) { r.dot(G.X(xP), G.Y(0), { r: 5, c: c.green }); r.arrow(G.X(0), G.Y(0) + 22, G.X(xP), G.Y(0) + 22, { c: c.green, w: 1.5, head: 8, both: true }); r.txt('permanent extension', G.X(xP / 2), G.Y(0) + 40, { size: 13, sans: true, align: 'center', c: c.green }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { const pts = []; for (let i = 0; i <= 60; i++) { const x = (xB * i) / 60; pts.push([G.X(x), G.Y(load(x))]); } pts.push([G.X(xP), G.Y(0)]); r.poly(pts, { fill: c.red, fa: 0.2, close: true, stroke: false, a: a2 }); r.arrow(G.X(8.4), G.Y(4.2), G.X(6.6), G.Y(7.1), { c: c.red, w: 1.5, head: 8, a: a2 }); r.txt('energy → thermal', G.X(8.4) + 4, G.Y(4.2) + 14, { size: 13, sans: true, c: c.red, a: a2 }); }
      V.readout(r, 660, 160, [['region', u > 0 ? 'unloading' : q > 0 ? 'plastic' : 'elastic', '', u > 0 ? c.green : q > 0 ? c.red : c.blue]], { w: 230, a: ga });
      const a1 = S.at(1, 0.6, 5.5); if (a1 > 0) r.txt('unloading line ∥ loading line', 775, 250, { size: 14, sans: true, align: 'center', c: c.green, a: a1 });
    }
  };

  /* elastic potential energy: the area under F–x, a triangle, not a rectangle */
  const energy = {
    say: ['Stretching takes work, and the work done is the area under the force–extension graph, because the force is not constant: it grows as the extension grows.', 'Within the limit of proportionality, the area is a triangle: one half F x. Using F equals k x, the elastic potential energy stored is one half k x squared.', ['A common slip is to multiply the final force by the extension. That is the whole rectangle, twice the true area.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 430, w: 420, h: 280, xr: [0, 0.3], yr: [0, 8], xt: 0.1, yt: 2, xl: 'x / m', yl: 'F / N', grid: true, xfmt: (v) => v.toFixed(1) }), ga = S.at(0, 0.8), xm = 0.24 * ease(clamp(S.since(0) / 3));
      V.head(r, S, 'Elastic potential energy', 'The area under the F–x graph');
      G.draw(ga); G.fill((x) => K * x, 0, 0.3, { upto: xm, c: c.yellow, fa: 0.3, a: ga }); G.curve((x) => K * x, 0, 0.3, { c: c.blue, w: 3, a: ga }); G.dot(xm, K * xm, { r: 5, c: c.yellow, a: ga });
      V.readout(r, 640, 160, [['x', xm.toFixed(2), 'm'], ['F = kx', (K * xm).toFixed(1), 'N'], ['area ½Fx', (0.5 * K * xm * xm).toFixed(2), 'J', c.yellow]], { w: 220, a: ga });
      V.eq(r, S, 1, 'E_{p} = \\tfrac{1}{2}Fx = \\tfrac{1}{2}kx^{2}', 750, 320, { size: 26, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.rect(G.X(0), G.Y(K * 0.24), G.X(0.24) - G.X(0), G.Y(0) - G.Y(K * 0.24), { c: c.red, w: 2, dash: [6, 5], a: a2 }); r.txt('F × x: the whole rectangle (wrong)', G.X(0.12), G.Y(K * 0.24) - 14, { size: 13, sans: true, align: 'center', c: c.red, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A steel wire of original length two point zero metres and diameter point five zero millimetres supports a load of forty newtons. The Young modulus of steel is two point zero times ten to the eleven pascals.', ['Calculate the extension of the wire and the elastic potential energy stored. Pause and try.', 6], 'The area is pi r squared: pi times point two five times ten to the minus three, squared: one point nine six times ten to the minus seven square metres. Then x equals F L over A E: two point oh four times ten to the minus three metres, about two millimetres.', ['Energy stored: one half F x, a half times forty times two point oh four millimetres: point oh four one joules.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Stretching a steel wire');
      r.line(100, 130, 260, 130, { c: c.greyB, w: 4 }); r.line(180, 130, 180, 360, { c: c.greyB, w: 1.5 }); r.rect(160, 360, 40, 40, { fill: c.gold, fa: 0.7, c: c.goldE, w: 1 }); r.txt('40 N', 180, 380, { size: 13, sans: true, align: 'center', c: c.ink });
      r.txt('L = 2.0 m,  d = 0.50 mm,  E = 2.0 × 10¹¹ Pa', 600, 170, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(560, 125, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 586, 126, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'A = \\pi (0.25\\times10^{-3})^{2} = 1.96\\times10^{-7}\\ \\text{m}^{2}', 600, 235, { size: 18 });
      V.eq(r, S, 2, 'x = \\frac{FL}{AE} = \\frac{40 \\times 2.0}{1.96\\times10^{-7} \\times 2.0\\times10^{11}} = 2.0\\ \\text{mm}', 600, 300, { size: 18, dl: 2 });
      V.eq(r, S, 3, 'E_{p} = \\tfrac{1}{2}Fx = \\tfrac{1}{2}(40)(2.04\\times10^{-3}) = 0.041\\ \\text{J}', 600, 380, { size: 18, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Up to the limit of proportionality, F equals k x. Stress is F over A, strain is x over L, and the Young modulus, stress over strain, is a property of the material.', 'Elastic deformation is fully recovered; plastic deformation beyond the elastic limit leaves a permanent extension. The work done in stretching is the area under the force–extension graph.', ['In the Hooke’s law region, the elastic potential energy is one half F x, one half k x squared.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Materials');
      V.eq(r, S, 1, 'F = kx \\qquad \\sigma = \\frac{F}{A} \\qquad \\varepsilon = \\frac{x}{L} \\qquad E = \\frac{\\sigma}{\\varepsilon}', 480, 190, { size: 24 });
      V.eq(r, S, 3, 'E_{p} = \\tfrac{1}{2}Fx = \\tfrac{1}{2}kx^{2}', 480, 290, { size: 28, box: [380, 74] });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('work done = area under the F–x graph;  plastic → permanent extension', 480, 390, { size: 16, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  WL.vizDef('al-materials', {
    hook: [hook], demo: false,
    plan: ['Hooke’s law and the spring constant', 'Stress, strain and the Young modulus', 'Measuring the Young modulus', 'Elastic and plastic; elastic potential energy'],
    chapters: [['Hooke’s law', [hooke]], ['Stress and strain', [stress, experiment]], ['Elastic and plastic', [plastic, energy]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
