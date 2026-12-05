/* Twistor visual lecture — Cambridge IGCSE 0625 1.8 Pressure. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  const hook = {
    say: ['Which presses harder on the floor: an elephant, or a person in stiletto heels?', 'The elephant weighs about fifty thousand newtons, spread over four feet with a total area of about zero point four square metres.', 'The person weighs six hundred newtons, but at one moment of each step it all rests on one heel, with an area of just one square centimetre.', ['Work it out and the heel presses about fifty times harder. What matters is not the force alone, but how concentrated it is. That is pressure.', 1]],
    draw(r, S) {
      const c = C(), floor = 400;
      V.head(r, S, 'Pressure · 0625 1.8', 'An elephant and a heel');
      r.line(60, floor, 600, floor, { c: c.greyB, w: 2 });
      const a1 = S.at(1, 0.6), a2 = S.at(2, 0.6);
      if (a1 > 0) { r.rr(110, floor - 150, 170, 110, 40, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a1 }); [125, 165, 215, 250].forEach((x) => r.rr(x, floor - 52, 30, 52, 8, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a1 })); r.txt('50 000 N on 0.40 m²', 195, floor + 26, { size: 15, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      if (a2 > 0) { r.poly([[400, floor - 120], [520, floor - 40], [530, floor - 20], [470, floor - 20], [420, floor - 70], [404, floor - 70], [404, floor]], { c: c.pink, w: 2, fill: c.pink, fa: 0.35, a: a2 }); r.line(404, floor, 412, floor, { c: c.red, w: 4, a: a2 }); r.glow(408, floor, 16, c.red, 0.5 * a2); r.txt('600 N on 1.0 cm²', 465, floor + 26, { size: 15, sans: true, align: 'center', c: c.pink, a: a2 }); }
      V.bars(r, 700, floor, [['elephant', 0.125, c.greyB], ['heel', 6.0, c.pink]], { max: 6.4, h: 250, bw: 60, gap: 50, a: S.at(3, 0.6), fmt: (v) => `${v} MPa` });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('pressure', 785, 126, { size: 15, sans: true, align: 'center', c: c.greyB, a: a3 });
    }
  };

  /* a brick (0.20 × 0.10 × 0.06 m, weight 30 N) standing on each of its faces in sand */
  const BR = [['0.20 × 0.10', 0.02, 120, 36], ['0.20 × 0.06', 0.012, 120, 60], ['0.10 × 0.06', 0.006, 60, 120]];
  const pfa = {
    say: ['Pressure is the force acting on each unit of area. Pressure equals force divided by area.', 'Its unit is the pascal. One pascal is one newton per square metre.', ['A brick weighs thirty newtons. Lying flat on its largest face, point zero two square metres, it presses on the sand with fifteen hundred pascals.', 2], ['Turn it onto smaller faces. The force is the same, thirty newtons, but the area shrinks, so the pressure rises: two thousand five hundred, then five thousand pascals, and the brick sinks deeper.', 3], ['For a fixed force, pressure is inversely proportional to area: halve the area and you double the pressure.', 1]],
    draw(r, S) {
      const c = C(), sand = 380;
      V.head(r, S, 'Pressure = force ÷ area', 'p = F/A');
      r.rect(60, sand, 520, 70, { fill: c.goldE, fa: 0.25, stroke: false });
      BR.forEach(([lab, A, w, h], i) => {
        const a = i === 0 ? S.at(2, 0.6) : S.at(3, 0.6, (i - 1) * 2.2); if (a <= 0) return;
        const p = 30 / A, dent = (p / 5000) * 26 * ease(a), x = 90 + i * 170 + (120 - w) / 2;
        r.rect(x - 4, sand, w + 8, dent, { fill: '#0c0e12', fa: 0.9, stroke: false, a });
        V.block(r, x, sand + dent - h, w, h, '', { c: c.red, fill: c.redE, fa: 0.6, rad: 3, a });
        V.force(r, x + w / 2, sand + dent - h - 52, 0, 1, 44, '30 N', { c: c.yellow, a, lx: 8, ly: -30 });
        r.txt(`${lab} m²`, x + w / 2, sand + 62, { size: 13, sans: true, align: 'center', c: c.greyB, a }); r.txt(`${p.toFixed(0)} Pa`, x + w / 2, sand + 42, { size: 15, sans: true, align: 'center', c: c.ink, a });
      });
      const G = V.graph(r, { x: 650, y: 430, w: 215, h: 250, xr: [0, 0.025], yr: [0, 6000], xt: 0.005, yt: 1000, xl: 'A / m²', yl: 'p / Pa', xtl: 0.01, xfmt: (v) => v.toFixed(2), yfmt: (v) => (v % 2000 === 0 ? String(v) : '') });
      G.draw(S.at(0, 1)); G.curve((A) => 30 / A, 0.005, 0.025, { c: c.blue, p: S.at(4, 1.6) });
      BR.forEach(([, A], i) => { const a = i === 0 ? S.at(2, 0.6) : S.at(3, 0.6, (i - 1) * 2.2); if (a > 0) G.dot(A, 30 / A, { c: c.red, a }); });
      V.eq(r, S, 0, 'p = \\frac{F}{A}', 320, 160, { size: 34, box: [150, 76] });
      V.eq(r, S, 1, '1\\ \\text{Pa} = 1\\ \\text{N/m}^2', 320, 240, { size: 22 });
    }
  };

  const everyday = {
    say: ['Engineers use this all the time, in both directions.', 'To lower pressure, spread the force over a large area: snowshoes, wide tractor tyres, the broad straps of a heavy bag.', ['To raise pressure, concentrate it on a tiny area: a knife edge, a needle, the point of a drawing pin.', 1], ['A drawing pin uses both. Your thumb pushes on the wide head with twenty newtons, about two times ten to the five pascals, which is comfortable. The same twenty newtons acts at the point, on about one hundred-millionth of a square metre: two times ten to the nine pascals, enough to push into wood.', 2]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Spreading and concentrating force', 'Same force, different area');
      const k3 = 1 - S.at(3, 0.6), a1 = S.at(1, 0.6) * k3; if (a1 > 0) { r.rect(70, 300, 330, 60, { fill: c.ink, fa: 0.85, stroke: false, a: a1 }); r.rr(110, 290, 60, 22, 8, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a1 }); r.rr(100, 312, 80, 10, 3, { c: c.blue, w: 1, fill: c.blue, fa: 0.8, a: a1 }); r.txt('snowshoe: stays on top', 140, 386, { size: 14, sans: true, align: 'center', c: c.blue, a: a1 }); r.rr(290, 318, 36, 34, 8, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a1 }); r.txt('boot: sinks', 308, 386, { size: 14, sans: true, align: 'center', c: c.red, a: a1 }); r.txt('low pressure', 235, 150, { size: 18, align: 'center', c: c.blue, a: a1 }); }
      const a2 = S.at(2, 0.6) * k3; if (a2 > 0) { r.poly([[540, 260], [700, 260], [690, 280], [540, 280]], { c: c.greyB, w: 2, close: true, fill: '#3a3f48', fa: 1, a: a2 }); r.poly([[540, 280], [690, 280], [540, 330]], { c: c.ink, w: 2, close: true, fill: c.greyB, fa: 0.5, a: a2 }); r.txt('knife edge', 615, 350, { size: 14, sans: true, align: 'center', c: c.red, a: a2 }); r.txt('high pressure', 720, 150, { size: 18, align: 'center', c: c.red, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) {
        const cx = 480, y = 300; r.rr(cx - 70, y - 70, 140, 16, 6, { c: c.gold, w: 2, fill: c.goldE, fa: 0.9, a: a3 }); r.line(cx, y - 54, cx, y + 40, { c: c.greyB, w: 3, a: a3 }); r.poly([[cx - 2, y + 40], [cx + 2, y + 40], [cx, y + 52]], { fill: c.greyB, fa: 1, close: true, stroke: false, a: a3 });
        r.arrow(cx, y - 130, cx, y - 74, { c: c.yellow, w: 4, head: 12, a: a3 }); r.txt('20 N', cx + 12, y - 110, { size: 15, sans: true, c: c.yellow, a: a3 });
        r.txt('head: 1.0 cm² → 2 × 10⁵ Pa', cx + 90, y - 62, { size: 15, sans: true, c: c.blue, a: a3 }); r.txt('point: 1 × 10⁻⁸ m² → 2 × 10⁹ Pa', cx + 20, y + 50, { size: 15, sans: true, c: c.red, a: a3 });
      }
    }
  };

  /* a tank on a stand with holes; jets follow y = x² / (4d) where d is the hole’s depth below the surface */
  const liquids = {
    say: ['Pressure also builds up inside a liquid, because of the weight of the liquid above.', ['Make holes at different depths in a tall tank of water. The deeper the hole, the faster the water spurts out: pressure increases with depth.', 3], 'At any point the pressure acts equally in all directions: on the floor, on the walls, and upwards on anything submerged.', ['Fill the tank with a denser liquid, and at each depth the pressure is greater still. So the pressure in a liquid depends on its depth and its density.', 1]],
    draw(r, S) {
      const c = C(), x = 140, ys = 140, H = 180, w = 130, ground = 430, dens = S.at(3, 1);
      V.head(r, S, 'Pressure in liquids', 'Deeper means more pressure');
      r.rect(x, ys, w, H, { fill: c.blueE, fa: 0.55 * (1 - dens), stroke: false }); r.rect(x, ys, w, H, { fill: c.purple, fa: 0.6 * dens, stroke: false });
      r.poly([[x, ys - 30], [x, ys + H], [x + w, ys + H], [x + w, ys - 30]], { c: c.greyB, w: 2.4 });
      r.line(x + 20, ys + H, x + 20, ground, { c: c.greyB, w: 4 }); r.line(x + w - 20, ys + H, x + w - 20, ground, { c: c.greyB, w: 4 }); r.line(60, ground, 560, ground, { c: c.greyB, w: 2 });
      [40, 95, 150].forEach((d, i) => {
        const a = S.at(1, 0.6, i * 0.8); if (a <= 0) return;
        const hy = ys + d, yh = ground - hy, R = 2 * Math.sqrt(d * yh), pts = [];
        for (let k = 0; k <= 30; k++) { const X = (R * k) / 30; pts.push([x + w + X, hy + (X * X) / (4 * d)]); }
        r.poly(pts, { c: c.blue, w: 2.5, a, p: ease(clamp(S.since(1) / 1.5 - i * 0.4)) });
        for (let k = 0; k < 4; k++) { const ph = ((S.w * 0.7 + k / 4) % 1), X = R * ph; r.dot(x + w + X, hy + (X * X) / (4 * d), { r: 2.5, c: c.blueA, a: a * 0.9 }); }
        r.txt(`${['shallow', 'middle', 'deep'][i]}`, x - 12, hy, { size: 13, sans: true, align: 'right', c: c.greyB, a });
      });
      const a2 = S.at(2, 0.6); if (a2 > 0) { const px = x + w / 2, py = ys + 120; for (let k = 0; k < 8; k++) { const th = (k * Math.PI) / 4; r.arrow(px, py, px + 26 * Math.cos(th), py + 26 * Math.sin(th), { c: c.yellow, w: 2, head: 7, a: a2 }); } }
      const G = V.graph(r, { x: 630, y: 430, w: 220, h: 250, xr: [0, 10], yr: [0, 120], xt: 2, yt: 20, xl: 'depth / m', yl: 'Δp / kPa' });
      G.draw(S.at(1, 1)); G.curve((h) => 9.8 * h, 0, 10, { c: c.blue, p: S.at(1, 1.6, 1) }); G.curve((h) => 1.2 * 9.8 * h, 0, 10, { c: c.purpleA, p: S.at(3, 1.6) });
      if (S.b >= 1) G.text('water', 7, 58, { c: c.blue, a: S.at(1, 0.6, 2) }); if (S.b >= 3) G.text('denser liquid', 3.4, 96, { c: c.purpleA, a: S.at(3, 0.6, 1) });
    }
  };

  const column = {
    say: ['How much does the pressure increase? Picture a column of liquid with cross-sectional area A and height h.', 'Its volume is A times h, so its mass is the density times A h.', 'Its weight is that mass times g: rho A h g.', 'That weight presses on the area A at the bottom. Pressure is force over area, so the A cancels: the pressure due to the column is rho g h.', ['So the change in pressure between two depths is delta p equals rho g delta h. Ten metres down in water, it is a thousand times nine point eight times ten: ninety-eight thousand pascals, about the same as the pressure of the whole atmosphere above us.', 1]],
    draw(r, S) {
      const c = C(), x = 140, ys = 140, H = 270, w = 280;
      V.head(r, S, 'Pressure and depth', 'Δp = ρgΔh');
      r.rect(x, ys, w, H, { fill: c.blueE, fa: 0.4, stroke: false }); r.poly([[x, ys - 20], [x, ys + H], [x + w, ys + H], [x + w, ys - 20]], { c: c.greyB, w: 2.4 });
      const a0 = S.at(0, 0.8), cx = x + 100, cw = 70;
      if (a0 > 0) { r.rect(cx, ys, cw, H, { fill: c.yellow, fa: 0.25, c: c.yellow, w: 2, a: a0 }); r.poly([[cx, ys + H], [cx + cw, ys + H], [cx + cw + 22, ys + H - 14], [cx + 22, ys + H - 14]], { c: c.yellow, w: 2, close: true, fill: c.yellow, fa: 0.4, a: a0 }); r.txt('A', cx + cw / 2 + 11, ys + H + 18, { size: 18, align: 'center', c: c.yellow, a: a0 }); r.arrow(cx - 18, ys, cx - 18, ys + H, { c: c.ink, w: 1.5, head: 8, both: true, a: a0 }); r.txt('h', cx - 30, ys + H / 2, { size: 18, align: 'center', c: c.ink, a: a0 }); }
      const a3 = S.at(2, 0.6); if (a3 > 0) r.arrow(cx + cw / 2, ys + H / 2, cx + cw / 2, ys + H - 20, { c: c.red, w: 4, head: 13, a: a3 });
      V.eq(r, S, 1, 'm = \\rho V = \\rho A h', 700, 160, { size: 26 });
      V.eq(r, S, 2, 'W = mg = \\rho A h g', 700, 230, { size: 26 });
      V.eq(r, S, 3, 'p = \\frac{W}{A} = \\frac{\\rho A h g}{A} = \\rho g h', 700, 305, { size: 26 });
      V.eq(r, S, 4, '\\Delta p = \\rho g \\Delta h', 700, 390, { size: 32, box: [220, 64], bc: WL.C.green });
    }
  };

  const exam = {
    say: ['An exam-style question. The water behind a dam is forty metres deep. The density of water is one thousand kilograms per cubic metre.', ['Find the pressure due to the water at the bottom. A small gate of area two point zero square metres sits at the bottom: find the force of the water on it. Pause and try.', 6], 'Delta p equals rho g delta h: one thousand times nine point eight times forty, three point nine times ten to the five pascals. That is the pressure due to the water alone; the atmosphere adds its own pressure on top.', 'Force equals pressure times area: three point nine two times ten to the five times two point zero, about seven point eight times ten to the five newtons, taking the pressure as the same over the small gate.', ['That is why a dam is built much thicker at its base: the pressure, and so the push of the water, grows steadily with depth.', 1]],
    draw(r, S) {
      const c = C(), top = 140, base = 420, s = 7;   /* px per metre */
      V.head(r, S, 'Exam practice', 'Pressure at the foot of a dam');
      r.rect(60, top, 320, base - top, { fill: c.blueE, fa: 0.5, stroke: false });
      r.poly([[380, top - 20], [430, top - 20], [520, base], [380, base]], { c: c.greyB, w: 2, close: true, fill: '#3a3f48', fa: 1 });
      r.line(40, base, 560, base, { c: c.greyB, w: 2 });
      r.arrow(90, top, 90, base, { c: c.ink, w: 1.5, head: 8, both: true }); r.txt('40 m', 100, (top + base) / 2, { size: 15, sans: true, c: c.ink });
      for (let k = 1; k <= 6; k++) { const y = top + ((base - top) * k) / 6.4, L = 6 + 60 * (k / 6.4); r.arrow(380 - L, y, 380, y, { c: c.red, w: 2.5, head: 9, a: S.at(4, 0.4, k * 0.15) }); }
      r.rect(356, base - 22, 24, 22, { c: c.yellow, w: 2, fill: c.yellow, fa: 0.4, a: S.at(1, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(160, 160, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 186, 161, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\Delta p = 1000 \\times 9.8 \\times 40 = 3.9 \\times 10^5\\ \\text{Pa}', 740, 180, { size: 19 });
      V.eq(r, S, 3, 'F = pA = 3.92 \\times 10^5 \\times 2.0 = 7.8 \\times 10^5\\ \\text{N}', 740, 260, { size: 18 });
      const a4 = S.at(4, 0.6); if (a4 > 0) r.txt('pressure grows with depth → thicker base', 740, 340, { size: 15, sans: true, align: 'center', c: c.green, a: a4 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Pressure is force per unit area, in pascals: newtons per square metre. Small area, high pressure; large area, low pressure.', 'In a liquid, pressure increases with depth and with density, and acts in all directions.', ['The change in pressure with depth is rho g delta h.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Pressure');
      V.eq(r, S, 1, 'p = \\frac{F}{A}', 260, 200, { size: 36, box: [160, 84] });
      V.eq(r, S, 1, '1\\ \\text{Pa} = 1\\ \\text{N/m}^2', 260, 290, { size: 22 });
      V.eq(r, S, 3, '\\Delta p = \\rho g \\Delta h', 660, 200, { size: 34, box: [240, 70], bc: WL.C.green });
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.rect(560, 270, 200, 150, { fill: c.blueE, fa: 0.45, stroke: false, a: a2 }); r.poly([[560, 250], [560, 420], [760, 420], [760, 250]], { c: c.greyB, w: 2, a: a2 }); [300, 350, 400].forEach((y, i) => { r.arrow(760, y, 790 + i * 22, y, { c: c.red, w: 2.5, head: 9, a: a2 }); }); r.txt('deeper → greater', 660, 450, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 }); }
    }
  };

  WL.vizDef('gcse-pressure', {
    hook: [hook], demo: false,
    plan: ['Pressure as force per unit area', 'Spreading and concentrating a force', 'Pressure in liquids: depth and density', 'Δp = ρgΔh'],
    chapters: [['Pressure = force ÷ area', [pfa, everyday]], ['Pressure in liquids', [liquids, column]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
