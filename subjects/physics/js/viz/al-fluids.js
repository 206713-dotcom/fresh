/* Twistor visual lecture — Cambridge 9702 4.3: density, pressure, Δp = ρgΔh, upthrust and Archimedes' principle. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const RHO = 1000, g = 9.81;

  const hook = {
    say: ['A steel ship weighing many thousands of tonnes floats. A small steel bolt dropped over the side sinks straight to the bottom. Same material, opposite fates.', ['Floating is not about the material. It is about pressure: deep water pushes harder than shallow water, and that difference produces an upward force, the upthrust. This lecture builds it from density and pressure.', 1]],
    draw(r, S) {
      const c = C(), bob = 3 * Math.sin(S.w * 1.3), tb = S.w % 6, by = Math.min(250 + 45 * tb, 410);
      V.head(r, S, 'Density and pressure · 9702 4.3', 'Why does a steel ship float?');
      V.tank(r, 80, 170, 800, 270, 200, {});
      const X = 300, Y = 240 + bob;
      r.poly([[X - 110, Y - 24], [X + 110, Y - 24], [X + 86, Y + 34], [X - 92, Y + 34]], { fill: c.greyD, fa: 1, c: c.greyB, w: 2, close: true }); r.rect(X - 50, Y - 58, 80, 34, { fill: '#3a414b', fa: 1, c: c.greyB, w: 1.5 }); r.rect(X + 2, Y - 84, 14, 26, { fill: c.red, fa: 0.7, stroke: false });
      r.rect(633, by - 8, 18, 8, { fill: c.greyB, fa: 1, stroke: false }); r.rect(638, by, 8, 30, { fill: c.greyB, fa: 1, stroke: false });
      r.txt('steel ship: floats', X, 462, { size: 14, sans: true, align: 'center', c: c.greyB }); r.txt('steel bolt: sinks', 642, 462, { size: 14, sans: true, align: 'center', c: c.greyB });
      const a1 = S.at(1, 0.6); if (a1 > 0) { for (let x = X - 80; x <= X + 70; x += 30) r.arrow(x, Y + 72, x, Y + 38, { c: c.yellow, w: 2.5, head: 9, a: a1 }); r.txt('the water pushes up on the hull', X + 130, Y + 70, { size: 14, sans: true, c: c.yellow, a: a1 }); }
    }
  };

  const density = {
    say: ['Density is mass per unit volume: rho equals m over V, measured in kilograms per cubic metre.', 'One cubic centimetre of each of these materials has a different mass: cork a quarter of a gram, water one gram, iron nearly eight grams, gold over nineteen grams. Their densities range over a factor of eighty.', ['Useful to remember: water has a density of a thousand kilograms per cubic metre, and one gram per cubic centimetre is a thousand kilograms per cubic metre.', 1]],
    draw(r, S) {
      const c = C(), M = [['cork', 240, c.gold], ['water', 1000, c.blue], ['aluminium', 2700, c.greyB], ['iron', 7900, c.red], ['gold', 19300, c.yellow]], sc = 560 / 19300;
      V.head(r, S, 'Density', 'Mass per unit volume');
      V.eq(r, S, 0, '\\rho = \\frac{m}{V}', 480, 145, { size: 30 });
      M.forEach(([n, v, col], i) => {
        const y = 210 + i * 46, a = S.at(1, 0.5, i * 0.6); if (a <= 0) return;
        const w = sc * v * ease(clamp(S.since(1) / 1.2 - i * 0.5));
        r.txt(n, 250, y, { size: 14, sans: true, align: 'right', c: c.greyB, a }); r.rect(268, y - 9, 18, 18, { fill: col, fa: 0.7, c: col, w: 1, a });
        r.rect(300, y - 12, Math.max(w, 1), 24, { fill: col, fa: 0.45, c: col, w: 1.2, a }); const lab = `${v} kg m⁻³  ·  ${(v / 1000).toFixed(v < 1000 ? 2 : 1)} g per cm³`, inside = 310 + w + 230 > 940; r.txt(lab, inside ? 290 + w : 310 + w, y, { size: 13, sans: true, align: inside ? 'right' : 'left', c: c.ink, a });
      });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('1 g cm⁻³ = 1000 kg m⁻³', 480, 450, { size: 16, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  /* one brick, 20 N, first lying flat (0.020 m²) then standing on end (0.005 m²) on sand */
  const pressure = {
    say: ['Pressure is the normal force per unit area: p equals F over A, measured in pascals, newtons per square metre.', 'A brick weighing twenty newtons lies flat on sand. Its weight is spread over point zero two square metres, a pressure of a thousand pascals.', ['Stand it on its end. Same force, a quarter of the area: four times the pressure, four thousand pascals, and it sinks further into the sand.', 1]],
    draw(r, S) {
      const c = C(), q = S.b >= 2 ? ease(clamp(S.since(2) / 1.4)) : 0, phi = (q * Math.PI) / 2, W = 200, H = 50, sandY = 380, p = q < 1 ? 1000 : 4000;
      const sink = (q < 1 ? 4 : 4 + 12 * ease(clamp((S.since(2) - 1.4) / 1.2))) * S.at(1, 1);
      V.head(r, S, 'Pressure', 'Force per unit area');
      V.eq(r, S, 0, 'p = \\frac{F}{A}', 480, 145, { size: 30 });
      r.rect(120, sandY, 520, 70, { fill: c.goldE, fa: 0.35, stroke: false }); r.line(120, sandY, 640, sandY, { c: c.gold, w: 2 });
      for (let i = 0; i < 70; i++) { const x = 125 + ((i * 97) % 510), y = sandY + 8 + ((i * 53) % 56); r.dot(x, y, { r: 1.2, c: c.gold, a: 0.5 }); }
      const hy = (W / 2) * Math.abs(Math.sin(phi)) + (H / 2) * Math.abs(Math.cos(phi)), cx = 380, cy = sandY + sink - hy, co = Math.cos(phi), si = Math.sin(phi);
      const pts = [[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2]].map(([x, y]) => [cx + x * co - y * si, cy + x * si + y * co]); r.poly(pts, { fill: c.red, fa: 0.45, c: c.red, w: 2, close: true });
      const a1 = S.at(1, 0.6); if (a1 > 0) { const cw = q < 1 ? W : H; r.rect(cx - cw / 2, sandY + sink - 2, cw, 6, { fill: c.yellow, fa: 0.8, stroke: false, a: a1 * (q > 0 && q < 1 ? 0 : 1) }); }
      V.readout(r, 680, 220, [['weight', '20', 'N'], ['contact area', q > 0 && q < 1 ? '—' : q < 1 ? '0.020' : '0.005', 'm²'], ['pressure', q > 0 && q < 1 ? '—' : `${p}`, 'Pa', c.yellow]], { w: 230, a: S.at(1, 0.6) });
      const a2 = S.at(1, 0.6, 1); if (a2 > 0) r.txt('1 Pa = 1 N m⁻²', 795, 345, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* a column of water, area A, from the surface to depth h: its weight over A is ρgh */
  const depth = {
    say: ['Why does pressure increase with depth? Picture a column of liquid of cross-sectional area A, from the surface down to depth h. The liquid underneath must hold up its weight.', 'Its volume is A h, so its mass is rho A h and its weight rho A h g. Spread over the area A, that is a pressure of rho g h. Pressure grows linearly with depth: the graph is a straight line of gradient rho g.', 'So between any two depths, the pressure difference is delta p equals rho g delta h. This assumes the density is the same at every depth, very nearly true for liquids because they are hardly compressible.', ['The air above pushes too. The total pressure is atmospheric pressure plus rho g h: about ten metres down in water, the pressure is double that at the surface.', 1]],
    draw(r, S) {
      const c = C(), top = 170, ppm = 24, hm = S.b >= 1 ? 10 * ease(clamp(S.since(1) / 4)) : 2.5, hp = hm * ppm, X = 270, A = 80;
      V.head(r, S, 'Pressure and depth', 'Δp = ρgΔh');
      V.tank(r, 80, 150, 380, 290, 270, {});
      r.rect(X - A / 2, top, A, hp, { fill: c.yellow, fa: 0.25, c: c.yellow, w: 1.5 }); r.line(X - A / 2, top + hp, X + A / 2, top + hp, { c: c.yellow, w: 3 });
      r.txt('A', X, top + hp + 18, { size: 15, c: c.yellow }); r.arrow(X + A / 2 + 18, top, X + A / 2 + 18, top + hp, { c: c.greyB, w: 1.2, head: 7, both: hp > 20 }); r.txt(`h = ${hm.toFixed(1)} m`, X + A / 2 + 28, top + hp / 2, { size: 14, sans: true, c: c.greyB });
      V.force(r, X, top + hp / 2, 0, 1, 26 + hp * 0.12, 'W', { c: c.red, size: 14 });
      const G = V.graph(r, { x: 560, y: 430, w: 320, h: 240, xr: [0, 10], yr: [0, 220], xt: 2, yt: 50, xl: 'h / m', yl: 'p / kPa', grid: true });
      G.draw(S.at(0, 0.8)); const a1 = S.at(1, 0.6);
      if (a1 > 0) { G.curve((h) => (RHO * g * h) / 1000, 0, 10, { upto: hm, c: c.yellow, w: 3, a: a1 }); G.dot(hm, (RHO * g * hm) / 1000, { r: 5, c: c.yellow, a: a1 }); r.txt(`ρgh = ${((RHO * g * hm) / 1000).toFixed(0)} kPa`, G.X(hm) - 14, G.Y((RHO * g * hm) / 1000) - 16, { size: 13, sans: true, align: 'right', c: c.yellow, a: a1 }); }
      V.eq(r, S, 1, 'p = \\frac{\\rho A h g}{A} = \\rho g h', 770, 150, { size: 22 });
      const a3 = S.at(3, 0.6); if (a3 > 0) { G.curve((h) => 101 + (RHO * g * h) / 1000, 0, 10, { c: c.blue, w: 2.5, a: a3 }); r.txt('p₀ + ρgh', G.X(10) - 8, G.Y(199) - 18, { size: 13, sans: true, align: 'right', c: c.blue, a: a3 }); r.txt('p₀ = 101 kPa', G.X(0) + 8, G.Y(101) + 14, { size: 12, sans: true, c: c.blueA, a: a3 }); }
      V.eq(r, S, 2, '\\Delta p = \\rho g \\Delta h', 770, 215, { size: 22, c: WL.C.yellow, out: 3 });
    }
  };

  /* a cube held under water: pressure on each face grows with depth; the difference top-to-bottom is the upthrust */
  const upthrust = {
    say: ['Hold a cube under water. The water presses on every face, harder the deeper the face. The pushes on the side faces cancel in pairs.', 'The bottom face is deeper than the top face, so the upward push on it is larger than the downward push on the top. The difference is the upthrust: p two minus p one, times A, which is rho g times h two minus h one, times A: rho g V.', ['Lower the cube further. Every push grows, but the difference between top and bottom stays the same: in a liquid of constant density, upthrust does not depend on depth.', 1]],
    draw(r, S) {
      const c = C(), surf = 150, s = 120, k = 0.3, ppm = 600, bx = 230, d1 = S.b >= 2 ? lerp(40, 110, ease(clamp(S.since(2) / 3))) : 40, by = surf + d1, d2 = d1 + s;
      V.head(r, S, 'Upthrust', 'A difference in pressure');
      V.tank(r, 90, 130, 400, 330, 310, {});
      const a0 = S.at(0, 0.6), aT = S.at(1, 0.6);
      r.poly([[bx, by], [bx - k * d1, by], [bx - k * d2, by + s], [bx, by + s]], { fill: c.blue, fa: 0.22, c: c.blueA, w: 1, close: true, a: a0 }); r.poly([[bx + s, by], [bx + s + k * d1, by], [bx + s + k * d2, by + s], [bx + s, by + s]], { fill: c.blue, fa: 0.22, c: c.blueA, w: 1, close: true, a: a0 });
      [0.2, 0.5, 0.8].forEach((f) => { const L = k * (d1 + f * s); if (L > 10) { r.arrow(bx - L, by + f * s, bx - 2, by + f * s, { c: c.blueA, w: 2, head: 8, a: a0 }); r.arrow(bx + s + L, by + f * s, bx + s + 2, by + f * s, { c: c.blueA, w: 2, head: 8, a: a0 }); } });
      r.rect(bx, by - k * d1, s, k * d1, { fill: c.red, fa: 0.2, stroke: false, a: aT }); r.rect(bx, by + s, s, k * d2, { fill: c.green, fa: 0.25, stroke: false, a: aT });
      [0.2, 0.5, 0.8].forEach((f) => { if (k * d1 > 10) r.arrow(bx + f * s, by - k * d1, bx + f * s, by - 2, { c: c.red, w: 2.5, head: 8, a: aT }); r.arrow(bx + f * s, by + s + k * d2, bx + f * s, by + s + 2, { c: c.green, w: 2.5, head: 8, a: aT }); });
      r.rect(bx, by, s, s, { fill: c.greyD, fa: 0.9, c: c.greyB, w: 2 });
      const p1 = RHO * g * (d1 / ppm), p2 = RHO * g * (d2 / ppm), A = (s / ppm) ** 2;
      V.readout(r, 600, 150, [['p on top', `${Math.round(p1 / 10) * 10}`, 'Pa', c.red], ['p on bottom', `${Math.round(p2 / 10) * 10}`, 'Pa', c.green], ['(p₂ − p₁)A', ((p2 - p1) * A).toFixed(1), 'N', c.yellow]], { w: 240, a: aT });
      r.txt('cube: side 0.20 m, V = 0.0080 m³', 720, 270, { size: 13, sans: true, align: 'center', c: c.greyB, a: aT });
      V.eq(r, S, 1, 'U = (p_{2} - p_{1})A = \\rho g (h_{2} - h_{1}) A', 720, 330, { size: 20, dl: 1.5 });
      V.eq(r, S, 1, '= \\rho g V', 720, 385, { size: 26, c: WL.C.yellow, dl: 3 });
      const a2 = S.at(2, 0.6, 3); if (a2 > 0) r.txt('deeper: both pushes grow, the difference does not', 720, 440, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 });
    }
  };

  /* Archimedes and floating: a block settles where ρ_f g V_sub = ρ_b g V */
  const archimedes = {
    say: ['rho g V is the weight of liquid that would fill the space the object takes up. That is Archimedes’ principle: the upthrust equals the weight of the fluid displaced.', 'A floating object sinks until the water it displaces weighs as much as it does. So the fraction under water is its density divided by the liquid’s: three hundred, then six hundred, then nine hundred kilograms per cubic metre.', ['A block denser than water can never displace its own weight, even fully submerged. Upthrust is less than weight, and it sinks.', 1]],
    draw(r, S) {
      const c = C(), surf = 200, s = 120, bx = 250, seq = [300, 600, 900, 1200], T = 3.5, tt = S.b >= 1 ? S.since(1) : 0, i = S.b >= 1 ? Math.min(Math.floor(tt / T), 3) : 1, rb = seq[i], tau = S.b >= 1 ? tt - i * T : 9;
      V.head(r, S, 'Archimedes’ principle', 'Upthrust = weight of fluid displaced');
      V.tank(r, 120, 150, 380, 300, 250, {});
      const prev = i > 0 ? Math.min(seq[i - 1] / RHO, 1) * s : s * 0.6, bottom = 450 - 2, tgt = rb < RHO ? (rb / RHO) * s : bottom - surf;
      const sub = rb < RHO ? tgt + (prev - tgt) * Math.exp(-2.5 * tau) * Math.cos(5 * tau) : Math.min(prev + 0.5 * 160 * tau * tau, bottom - surf);
      const top = surf + sub - s, subIn = clamp(sub, 0, s);
      r.rect(bx, top, s, s, { fill: c.gold, fa: 0.55, c: c.gold, w: 2 }); if (subIn > 0) r.rect(bx, Math.max(top, surf), s, Math.min(subIn, s), { fill: c.blue, fa: 0.18, stroke: false });
      const W = rb / 16, U = (RHO * subIn) / s / 16, cx = bx + s / 2;
      V.force(r, cx + 14, top + s / 2, 0, 1, W, 'W', { c: c.red, size: 14 }); V.force(r, cx - 14, top + s / 2, 0, -1, U, 'U', { c: c.green, size: 14, lx: -26 });
      const a0 = S.at(0, 0.6); if (a0 > 0 && subIn > 0) { r.rect(540, 330 - subIn, s, subIn, { fill: c.blue, fa: 0.3, c: c.blueA, w: 1.5, dash: [5, 4], a: a0 }); r.txt('displaced water', 600, 350, { size: 13, sans: true, align: 'center', c: c.blueA, a: a0 }); r.txt('its weight = U', 600, 368, { size: 13, sans: true, align: 'center', c: c.blueA, a: a0 }); }
      V.readout(r, 700, 170, [['block ρ', `${rb}`, 'kg m⁻³', c.gold], ['under water', rb < RHO ? `${Math.round((rb / RHO) * 100)}%` : 'sinks', '', rb < RHO ? c.ink : c.red]], { w: 220, a: S.at(1, 0.6) });
      V.eq(r, S, 1, '\\rho_{f} g V_{\\text{sub}} = \\rho_{b} g V', 805, 300, { size: 20 });
      V.eq(r, S, 1, '\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_{b}}{\\rho_{f}}', 805, 370, { size: 22, c: WL.C.yellow, dl: 1 });
    }
  };

  const exam = {
    say: ['An exam-style question. A metal sphere of weight five point four newtons and volume two point zero times ten to the minus four cubic metres hangs from a newton-meter, completely under water of density one thousand kilograms per cubic metre.', ['Calculate the reading on the newton-meter. Pause and try.', 6], 'The upthrust is rho g V: one thousand times nine point eight one times two point zero times ten to the minus four, which is one point nine six newtons.', ['The newton-meter holds up the rest of the weight: five point four minus one point nine six, three point four newtons.', 1]],
    draw(r, S) {
      const c = C(), a2 = S.at(2, 0.6), read = a2 > 0 ? 3.4 : null;
      V.head(r, S, 'Exam practice', 'A newton-meter and a submerged sphere');
      r.line(170, 120, 390, 120, { c: c.greyB, w: 4 }); r.line(280, 120, 280, 140, { c: c.greyB, w: 2 });
      r.rr(262, 140, 36, 110, 8, { fill: '#2b3139', fa: 1, c: c.greyB, w: 1.5 }); r.spring(280, 146, 280, 214, { coils: 7, amp: 9, c: c.greyB });
      r.line(280, 214, 280, 236, { c: c.ink, w: 2 }); r.line(272, 236, 288, 236, { c: c.red, w: 3 }); r.line(280, 250, 280, 330, { c: c.ink, w: 1.5 });
      V.tank(r, 170, 260, 220, 190, 160, {}); r.circle(280, 352, 22, { fill: c.greyB, fa: 0.9, c: c.ink, w: 1.5 });
      r.txt(read == null ? '? N' : `${read} N`, 310, 190, { size: 16, sans: true, c: c.yellow });
      r.txt('W = 5.4 N,  V = 2.0 × 10⁻⁴ m³,  ρ = 1000 kg m⁻³', 660, 185, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(600, 130, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 626, 131, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'U = \\rho g V = 1000 \\times 9.81 \\times 2.0\\times10^{-4} = 1.96\\ \\text{N}', 660, 250, { size: 18 });
      V.eq(r, S, 3, '\\text{reading} = 5.4 - 1.96 = 3.4\\ \\text{N}', 660, 320, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Density is mass per unit volume; pressure is normal force per unit area. In a liquid of constant density, pressure rises linearly with depth: delta p equals rho g delta h.', 'The pressure on the bottom of an object is greater than on its top. The difference gives the upthrust, rho g V, equal to the weight of fluid displaced.', ['An object floats when it can displace its own weight of fluid before it is fully submerged.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Fluids');
      V.eq(r, S, 1, '\\rho = \\frac{m}{V} \\qquad p = \\frac{F}{A} \\qquad \\Delta p = \\rho g \\Delta h', 480, 190, { size: 26 });
      V.eq(r, S, 2, 'U = \\rho_{\\text{fluid}}\\, g\\, V_{\\text{displaced}}', 480, 290, { size: 28, box: [440, 74] });
      V.eq(r, S, 3, '\\text{floats if } \\rho_{\\text{object}} < \\rho_{\\text{fluid}}', 480, 390, { size: 22, c: WL.C.yellow });
    }
  };

  WL.vizDef('al-fluids', {
    hook: [hook], demo: false,
    plan: ['Density', 'Pressure', 'Pressure and depth: Δp = ρgΔh', 'Upthrust and Archimedes’ principle'],
    chapters: [['Density and pressure', [density, pressure]], ['Pressure in a liquid', [depth]], ['Upthrust', [upthrust, archimedes]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
