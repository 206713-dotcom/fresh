/* Twistor visual lecture — Cambridge 9702 23.1: mass–energy equivalence, mass defect, binding energy, binding energy per nucleon, fission and fusion. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  /* binding energy per nucleon / MeV (measured values, rounded) */
  const BEN = [[2, 1.11, 'H-2'], [3, 2.83, 'H-3'], [4, 7.07, 'He-4'], [6, 5.33, 'Li-6'], [7, 5.61, 'Li-7'], [9, 6.46, 'Be-9'], [12, 7.68, 'C-12'], [14, 7.48, 'N-14'], [16, 7.98, 'O-16'], [20, 8.03, 'Ne-20'], [24, 8.26, 'Mg-24'], [28, 8.45, 'Si-28'], [32, 8.49, 'S-32'], [40, 8.55, 'Ca-40'], [56, 8.79, 'Fe-56'], [62, 8.79, 'Ni-62'], [80, 8.71, ''], [100, 8.6, ''], [120, 8.51, ''], [140, 8.38, 'Ba-141'], [160, 8.25, ''], [180, 8.1, ''], [200, 7.92, ''], [208, 7.87, 'Pb-208'], [235, 7.59, 'U-235'], [238, 7.57, 'U-238']];
  const smoothBE = (A) => { for (let i = 0; i < BEN.length - 1; i++) if (A <= BEN[i + 1][0]) { const [a0, b0] = BEN[i], [a1, b1] = BEN[i + 1]; return lerp(b0, b1, (A - a0) / (a1 - a0)); } return BEN[BEN.length - 1][1]; };
  const nucleus = (r, x, y, np, nn, R, a = 1) => { const c = C(), n = np + nn, s = Math.max(3, (R / Math.sqrt(n)) * 0.95); let p = 0; for (let i = 0; i < n; i++) { const ph = i * 2.39996, rr = R * Math.sqrt((i + 0.5) / n), isP = p < np && (i % 2 === 0 || n - i <= np - p); if (isP) p++; r.circle(x + rr * Math.cos(ph), y + rr * Math.sin(ph), s, { c: isP ? c.red : c.greyB, w: 1.2, fill: isP ? c.red : c.greyD, fa: 0.85, a }); } };

  /* curved arrow that hops above the curve, from (x1,y1) to (x2,y2) */
  const hop = (r, x1, y1, x2, y2, h, o) => { const cx = (x1 + x2) / 2, cy = Math.min(y1, y2) - h, P = (t) => [(1 - t) * (1 - t) * x1 + 2 * t * (1 - t) * cx + t * t * x2, (1 - t) * (1 - t) * y1 + 2 * t * (1 - t) * cy + t * t * y2], pts = []; for (let i = 0; i <= 24; i++) pts.push(P((i / 24) * 0.9)); r.poly(pts, { c: o.c, w: 3, a: o.a }); const [ax, ay] = P(0.9); r.arrow(ax, ay, x2, y2, { c: o.c, w: 3, head: 10, a: o.a }); };

  const hook = {
    say: ['Every second, the Sun turns about four million tonnes of its mass into energy. A gram of matter, completely converted, would release ninety terajoules: as much as a small nuclear bomb.', ['Mass and energy are two faces of the same thing: E equals m c squared. In nuclear reactions, the products are measurably lighter than what went in, and that missing mass is the energy released. This lecture follows the energy accounts of the nucleus.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Mass and energy · 9702 23.1', 'Where the Sun’s energy comes from');
      r.glow(300, 290, 170, c.yellow, 0.5 + 0.05 * Math.sin(t * 2)); r.circle(300, 290, 110, { fill: c.orange, fa: 0.85, stroke: false }); r.circle(300, 290, 110, { fill: c.yellow, fa: 0.25 + 0.1 * Math.sin(t * 1.5), stroke: false });
      V.eq(r, S, 0, 'E = mc^{2}', 700, 200, { size: 40, c: WL.C.yellow });
      const a1 = S.at(0, 0.6, 2); if (a1 > 0) r.txt('1 g of mass ↔ 9 × 10¹³ J', 700, 280, { size: 17, sans: true, align: 'center', c: c.ink, a: a1 });
      const a2 = S.at(1, 0.6); if (a2 > 0) r.txt('products are lighter: missing mass = energy released', 700, 340, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* mass defect and binding energy: helium-4 weighs less than its parts */
  const defect = {
    say: ['Weigh a helium-4 nucleus, then weigh two protons and two neutrons separately. The separate nucleons are heavier, by about point zero three u. That difference is the mass defect.', 'To pull the nucleus apart into separate nucleons, you must supply energy: the binding energy. By E equals m c squared, the binding energy is the mass defect times c squared. One u of mass is equivalent to nine hundred and thirty-one point five mega-electronvolts, so helium’s binding energy is about twenty-eight mega-electronvolts.', ['Careful with the sign of the idea: binding energy is not energy stored in the nucleus. It is the energy you would need to put in to separate it, and equally the energy released when the nucleus formed.', 1]],
    draw(r, S) {
      const c = C(), sep = S.b >= 1 ? 1 : ease(clamp(S.since(0) / 3 - 0.3)), P = V.beam(r, 200, 760, 330, 480, { tilt: 0.05 * sep });   /* the separate nucleons are heavier: their side dips */
      V.head(r, S, 'Mass defect and binding energy', 'The whole weighs less than its parts');
      const [lx, ly] = P(300), [rx, ry] = P(680);
      nucleus(r, lx, ly - 30, 2, 2, 22); r.txt('He-4 nucleus', lx, ly - 70, { size: 13, sans: true, align: 'center', c: c.ink }); r.txt('4.0015 u', lx, ly - 90, { size: 13, sans: true, align: 'center', c: c.greyB });
      [[-45, 'p'], [-15, 'p'], [15, 'n'], [45, 'n']].forEach(([dx, k]) => r.circle(rx + dx, ry - 18, 12, { fill: k === 'p' ? c.red : c.greyD, fa: 0.85, c: k === 'p' ? c.red : c.greyB, w: 1.2 })); r.txt('2p + 2n, separate', rx, ry - 50, { size: 13, sans: true, align: 'center', c: c.ink }); r.txt('4.0319 u', rx, ry - 70, { size: 13, sans: true, align: 'center', c: c.greyB });
      V.eq(r, S, 0, '\\Delta m = 0.0304\\ \\text{u}', 480, 160, { size: 24 });
      V.eq(r, S, 1, 'E_{B} = \\Delta m\\,c^{2} = 0.0304 \\times 931.5\\ \\text{MeV} = 28.3\\ \\text{MeV}', 480, 420, { size: 20, c: WL.C.yellow });
    }
  };

  /* binding energy per nucleon against nucleon number */
  const curve = {
    say: ['To compare nuclei, divide the binding energy by the number of nucleons. The binding energy per nucleon measures how tightly each nucleon is held, how stable the nucleus is.', 'Plot it against nucleon number. It rises steeply through the light nuclei, peaks around iron-fifty-six at nearly nine mega-electronvolts, then falls slowly towards the heaviest nuclei like uranium.', ['Any reaction that moves nuclei up the curve, towards iron, releases energy: the products are more tightly bound than the reactants.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 430, w: 620, h: 290, xr: [0, 250], yr: [0, 10], xt: 50, yt: 2, xl: 'A', yl: 'B.E. per nucleon / MeV', grid: true }), q = S.b >= 1 ? 250 : 250 * ease(clamp(S.since(0) / 4)), a1 = S.at(1, 0.6);
      V.head(r, S, 'Binding energy per nucleon', 'The most important curve in nuclear physics');
      G.draw(1); G.curve(smoothBE, 2, 238, { upto: q, c: c.yellow, w: 3, n: 600 });
      BEN.forEach(([A, b, n]) => { if (A > q || !['H-2', 'He-4', 'Li-6', 'Fe-56', 'Ba-141', 'U-235'].includes(n)) return; G.dot(A, b, { r: 4, c: c.ink }); r.txt(n, G.X(A) + 6, G.Y(b) + (n === 'He-4' ? -12 : 14), { size: 11, sans: true, c: c.greyB }); });
      if (a1 > 0) { G.dot(56, 8.79, { r: 7, c: c.green, a: a1 }); r.txt('peak near Fe-56: most stable', G.X(56) + 10, G.Y(8.79) - 14, { size: 13, sans: true, c: c.green, a: a1 }); }
    }
  };

  /* fusion and fission both climb the curve */
  const reactions = {
    say: ['Fusion: two light nuclei join to make a heavier one. Deuterium plus tritium gives helium-4 and a neutron, climbing the steep left side of the curve and releasing seventeen point six mega-electronvolts. This powers the Sun.', 'Fission: a heavy nucleus, like uranium-235 after absorbing a neutron, splits into two medium nuclei plus two or three neutrons. Each fragment sits higher on the curve, and about two hundred mega-electronvolts is released per fission.', ['In both, the total binding energy of the products is greater than that of the reactants, and the total mass is less. The energy released is the mass lost, times c squared.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 140, y: 430, w: 620, h: 290, xr: [0, 250], yr: [0, 10], xt: 50, yt: 2, xl: 'A', yl: 'B.E. per nucleon / MeV', grid: true }), a0 = S.at(0, 0.6), a1 = S.at(1, 0.6);
      V.head(r, S, 'Fusion and fission', 'Both climb towards iron');
      G.draw(1); G.curve(smoothBE, 2, 238, { c: c.yellow, w: 2.5, n: 600, a: 0.7 });
      if (a0 > 0) { r.arrow(G.X(3), G.Y(2.2), G.X(4) + 2, G.Y(6.8), { c: c.orange, w: 3, head: 10, a: a0 }); r.txt('fusion', G.X(8), G.Y(4.6), { size: 15, sans: true, c: c.orange, a: a0 }); V.eq(r, S, 0, '^{2}_{1}\\text{H} + \\,^{3}_{1}\\text{H} \\rightarrow\\, ^{4}_{2}\\text{He} + \\,^{1}_{0}\\text{n} + 17.6\\ \\text{MeV}', 600, 300, { size: 18, c: WL.C.orange }); }
      if (a1 > 0) { G.dot(235, 7.59, { r: 6, c: c.blueA, a: a1 }); hop(r, G.X(235), G.Y(7.59), G.X(141), G.Y(smoothBE(141)), 34, { c: c.blueA, a: a1 }); hop(r, G.X(235), G.Y(7.59), G.X(92), G.Y(smoothBE(92)), 60, { c: c.blueA, a: a1 }); G.dot(141, smoothBE(141), { r: 5, c: c.blueA, a: a1 }); G.dot(92, smoothBE(92), { r: 5, c: c.blueA, a: a1 }); r.txt('fission', G.X(190), G.Y(7.1), { size: 15, sans: true, c: c.blueA, a: a1 }); V.eq(r, S, 1, '^{1}_{0}\\text{n} + \\,^{235}_{\\;92}\\text{U} \\rightarrow\\, ^{141}_{\\;56}\\text{Ba} + \\,^{92}_{36}\\text{Kr} + 3\\,^{1}_{0}\\text{n}', 600, 360, { size: 18, c: WL.C.blueA }); }
      V.eq(r, S, 2, 'E = \\Delta m\\,c^{2}', 860, 160, { size: 22, c: WL.C.yellow });
    }
  };

  const exam = {
    say: ['An exam-style question. The mass of a proton is one point zero zero seven two seven six u, of a neutron one point zero zero eight six six five u, and of a helium-4 nucleus four point zero zero one five zero six u. One u is equivalent to nine hundred and thirty-one point five mega-electronvolts.', ['Calculate the binding energy per nucleon of helium-4. Pause and try.', 6], 'Separate nucleons: two protons plus two neutrons, four point zero three one eight eight two u. Subtract the nucleus: a mass defect of point zero three zero three seven six u.', ['Times nine three one point five: twenty-eight point three mega-electronvolts. Divided by four nucleons: seven point zero seven mega-electronvolts per nucleon.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Helium-4');
      r.txt('mp = 1.007276 u,  mn = 1.008665 u,  m(He-4) = 4.001506 u,  1 u ↔ 931.5 MeV', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\Delta m = 2(1.007276) + 2(1.008665) - 4.001506 = 0.030376\\ \\text{u}', 480, 270, { size: 20 });
      V.eq(r, S, 3, 'E_{B} = 0.030376 \\times 931.5 = 28.3\\ \\text{MeV} \\Rightarrow \\frac{E_{B}}{A} = 7.07\\ \\text{MeV}', 480, 355, { size: 20, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Mass and energy are equivalent: E equals m c squared. A nucleus has less mass than its separate nucleons; the mass defect times c squared is the binding energy.', 'Binding energy per nucleon peaks near iron-fifty-six. Fusion of light nuclei and fission of heavy nuclei both move towards the peak, releasing energy.', ['In any nuclear reaction, the energy released is the decrease in mass times c squared.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Nuclear energy');
      V.eq(r, S, 1, 'E = mc^{2} \\qquad E_{B} = \\Delta m\\,c^{2}', 480, 190, { size: 28 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('B.E. per nucleon peaks at Fe-56: fusion (light) and fission (heavy) both release energy', 480, 290, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 });
      V.eq(r, S, 3, 'E_{\\text{released}} = (m_{\\text{before}} - m_{\\text{after}})\\,c^{2}', 480, 380, { size: 24, box: [480, 80], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-nuclear', {
    hook: [hook], demo: false,
    plan: ['Mass defect and binding energy', 'Binding energy per nucleon', 'Fusion and fission'],
    chapters: [['Binding energy', [defect, curve]], ['Fusion and fission', [reactions]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
