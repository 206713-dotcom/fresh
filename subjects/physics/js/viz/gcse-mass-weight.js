/* Twistor visual lecture — Cambridge IGCSE 0625 1.3 Mass and weight, 1.4 Density. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  const PLANETS = [['Moon', 1.6], ['Mars', 3.7], ['Earth', 9.8], ['Jupiter', 25]];

  const hook = {
    say: ['Take a one-kilogram bag of sugar to the Moon.', 'It is just as hard to get moving there, and there is exactly as much sugar in it. Its mass has not changed.', ['But it is six times easier to lift, because the Moon pulls it down six times less. Its weight has changed. Mass and weight are different things, and this lecture is about why.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Mass and weight · 0625 1.3', 'Same sugar, different pull');
      const g = (ix) => PLANETS[ix][1];
      [[2, 260], [0, 640]].forEach(([ix, x], k) => {
        const a = S.at(k === 0 ? 0 : 0, 0.7, k * 0.6); if (a <= 0) return;
        r.circle(x, 470, 120, { c: k ? c.greyB : c.blue, w: 2, fill: k ? '#2a2d33' : '#163449', fa: 0.9, a });
        r.txt(PLANETS[ix][0], x, 420, { size: 18, sans: true, align: 'center', c: k ? c.greyB : c.blue, a });
        V.block(r, x - 30, 290, 60, 50, '1 kg', { a, c: c.gold, fill: c.goldE });
        V.force(r, x, 340, 0, 1, g(ix) * 7, `${g(ix)} N`, { c: c.red, a: a * S.at(2, 0.6), lx: 12, ly: -10 });
        r.txt('mass 1 kg', x, 262, { size: 15, sans: true, align: 'center', c: c.gold, a: a * S.at(1, 0.6) });
      });
    }
  };

  const wmg = {
    say: ['Mass is the amount of matter in an object, measured in kilograms. It is the same wherever the object goes.', 'Weight is a force: the pull of gravity on that mass, measured in newtons.', 'Near the Earth, every kilogram is pulled with about nine point eight newtons. That number is the gravitational field strength, g.', ['So weight equals mass times g. Double the mass, double the weight: on a graph of weight against mass, a straight line through the origin, whose gradient is g.', 1], ['On the Moon the line is less steep, because g is only one point six newtons per kilogram. The same mass, a smaller weight.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Weight is a force', 'W = mg');
      const G = V.graph(r, { x: 100, y: 440, w: 500, h: 250, xr: [0, 5], yr: [0, 50], xt: 1, yt: 10, xl: 'mass / kg', yl: 'weight / N' });
      G.draw(S.at(0, 1));
      G.pts([1, 2, 3, 4, 5].map((m) => [m, 9.8 * m]), { n: 5 * S.at(2, 2.5), c: c.yellow });
      G.curve((m) => 9.8 * m, 0, 5, { c: c.blue, p: S.at(3, 1.6) }); if (S.b >= 3) G.text('Earth: g = 9.8 N/kg', 1.0, 40, { c: c.blue, a: S.at(3, 0.6, 1) });
      G.curve((m) => 1.6 * m, 0, 5, { c: c.greyB, p: S.at(4, 1.6) }); if (S.b >= 4) G.text('Moon: g = 1.6 N/kg', 3.3, 11, { c: c.greyB, a: S.at(4, 0.6, 1) });
      G.tri(2, 19.6, 4, 39.2, { p: S.at(3, 1.2, 1.2), a: V.on(S, 3, 4), run: '2 kg', rise: '19.6 N', cu: c.blue });
      V.eq(r, S, 1, 'W\\ \\text{in N},\\ m\\ \\text{in kg}', EQX, 200, { size: 20 });
      V.eq(r, S, 2, 'g = \\frac{W}{m} = 9.8\\ \\text{N/kg}', EQX, 270, { size: 24 });
      V.eq(r, S, 3, 'W = mg', EQX, 340, { size: 34, box: [180, 62] });
    }
  };

  const field = {
    say: ['Why call g a field strength? Because gravity reaches out through space. Every point near the Earth has its own value of g: the force it would put on each kilogram placed there.', 'A falling object feels only its weight, so by F equals m a, its acceleration is g. That is why g is also the acceleration of free fall: nine point eight metres per second squared.', ['On other planets g is different, and so is your weight. Your mass goes with you unchanged.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'The gravitational field', 'g: force per kilogram');
      const cx = 280, cy = 330, R0 = 80;
      r.circle(cx, cy, R0, { c: c.blue, w: 2, fill: '#163449', fa: 0.9 }); r.txt('Earth', cx, cy, { size: 16, sans: true, align: 'center', c: c.blue });
      for (let i = 0; i < 16; i++) { const an = (i / 16) * 2 * Math.PI; [140, 200].forEach((rr, j) => { const x = cx + rr * Math.cos(an), y = cy + rr * Math.sin(an), L = j ? 14 : 24; r.arrow(x, y, x - L * Math.cos(an), y - L * Math.sin(an), { c: c.yellow, w: 2, head: 7, a: S.at(0, 0.8, 0.05 * i) * (j ? 0.6 : 1) }); }); }
      V.bars(r, 620, 430, PLANETS.map(([n, g]) => [n, g, n === 'Earth' ? c.blue : c.greyB]), { a: S.at(2, 0.8), max: 25, h: 190, dp: 1, bw: 48, gap: 22 });
      r.txt('g / N per kg', 620, 215, { size: 14, sans: true, c: c.greyB, a: S.at(2, 0.8) });
      V.eq(r, S, 1, 'a = \\frac{F}{m} = \\frac{mg}{m} = g', 760, 140, { size: 22 });
    }
  };

  const density = {
    say: ['Now density. These three cubes are all the same size. Which is the heaviest?', 'The lead one, by far. Density is how much mass is packed into each cubic centimetre or each cubic metre.', ['Density equals mass divided by volume. Its units are grams per cubic centimetre, or kilograms per cubic metre.', 1], 'Plot mass against volume for different-sized pieces of the same material and you get a straight line. Its gradient is the density. A steeper line means a denser material.'],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Density', 'How tightly is the mass packed?');
      [['wood', 0.7, c.goldE], ['aluminium', 2.7, c.greyB], ['lead', 11.3, c.teal]].forEach(([n, rho, col], i) => {
        const x = 110 + i * 150, a = S.at(0, 0.6, i * 0.3);
        r.rect(x, 170, 90, 90, { c: col, w: 2, fill: col, fa: 0.4, a });
        const k = Math.round(rho * 4); for (let j = 0; j < k && j < 49; j++) r.dot(x + 10 + (j % 7) * 12, 180 + Math.floor(j / 7) * 12, { r: 3.4, c: c.ink, a: a * S.at(1, 0.6) });
        r.txt(n, x + 45, 280, { size: 15, sans: true, align: 'center', c: col, a });
        r.txt(`${rho} g/cm³`, x + 45, 302, { size: 15, sans: true, align: 'center', c: c.ink, a: a * S.at(1, 0.6, 0.6) });
      });
      V.eq(r, S, 2, '\\rho = \\frac{m}{V}', 260, 385, { size: 34, box: [190, 88] });
      const G = V.graph(r, { x: 590, y: 430, w: 300, h: 230, xr: [0, 10], yr: [0, 30], xt: 2, yt: 10, xl: 'V / cm³', yl: 'm / g' });
      const a3 = S.at(3, 0.8); if (a3 > 0) { G.draw(a3); G.curve((v) => 2.7 * v, 0, 10, { c: c.greyB, p: S.at(3, 1.4, 0.6) }); G.curve((v) => 0.7 * v, 0, 10, { c: c.goldE, p: S.at(3, 1.4, 1.2) }); G.text('aluminium', 2.0, 16, { c: c.greyB, a: S.at(3, 0.5, 1.8) }); G.text('wood', 7.4, 8.5, { c: c.goldE, a: S.at(3, 0.5, 2.2) }); }
    }
  };

  const measure = {
    say: ['To find a density you need a mass and a volume. The mass comes from a balance.', 'For a regular block, measure its length, width and height and multiply.', ['For an irregular solid that sinks, use displacement. The water rises from forty to fifty-five cubic centimetres, so the stone’s volume is fifteen cubic centimetres.', 2], 'For a liquid: weigh an empty measuring cylinder, pour in a measured volume of liquid, and weigh it again. The difference is the liquid’s mass.'],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Measuring density', 'A mass and a volume');
      /* balance */
      const a0 = S.at(0, 0.6); r.rect(90, 380, 160, 30, { c: c.greyB, w: 2, fill: '#1b2230', fa: 1, a: a0 }); r.rect(120, 388, 70, 14, { c: c.green, w: 1, fill: '#0b1a10', fa: 1, a: a0 }); r.txt('42.0 g', 155, 395, { size: 13, sans: true, align: 'center', c: c.green, a: a0 }); r.rect(110, 360, 120, 6, { c: c.greyB, w: 2, a: a0 });
      /* regular block */
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.poly([[300, 300], [380, 300], [400, 280], [320, 280]], { c: c.blue, w: 2, close: true, a: a1 }); r.rect(300, 300, 80, 60, { c: c.blue, w: 2, fill: c.blueE, fa: 0.5, a: a1 }); r.poly([[380, 300], [400, 280], [400, 340], [380, 360]], { c: c.blue, w: 2, close: true, a: a1 }); r.txt('V = l × w × h', 350, 390, { size: 15, sans: true, align: 'center', c: c.blue, a: a1 }); }
      /* displacement */
      const a2 = S.at(2, 0.6); if (a2 > 0) {
        const x = 480, y = 170, w = 70, h = 240, drop = clamp(S.since(2) / 3), lv = lerp(40, 55, ease(clamp(drop * 2 - 1))) / 60 * h;
        V.tank(r, x, y, w, h, lv, { a: a2 });
        for (let v = 0; v <= 60; v += 10) { const Y = y + h - (v / 60) * h; r.line(x + w, Y, x + w + 10, Y, { c: c.greyB, w: 1.2, a: a2 }); r.txt(String(v), x + w + 26, Y, { size: 12, sans: true, align: 'center', c: c.greyB, a: a2 }); }
        V.ball(r, x + w / 2, lerp(y - 20, y + h - 22, ease(clamp(drop * 1.6))), 14, { c: c.greyB, fa: 0.9 });
        r.txt('40 → 55 cm³', x + w / 2, y + h + 24, { size: 15, sans: true, align: 'center', c: c.yellow, a: a2 * clamp(drop * 2 - 1) });
      }
      V.eq(r, S, 2, 'V = 55 - 40 = 15\\ \\text{cm}^3', EQX + 30, 210, { size: 22 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('liquid: (full − empty) ÷ volume', EQX + 30, 300, { size: 16, sans: true, align: 'center', c: c.greyB, a: a3 });
    }
  };

  const floating = {
    say: ['Will it float? Compare densities. Water has a density of one gram per cubic centimetre, one thousand kilograms per cubic metre.', 'An object less dense than water floats. An object denser than water sinks.', ['The same rule stacks liquids that do not mix. Oil is less dense than water, so it floats on top, and syrup, denser than water, sinks to the bottom.', 1]],
    draw(r, S) {
      const c = C(), x = 170, y = 160, w = 280, h = 260;
      V.head(r, S, 'Floating and sinking', 'Less dense floats, denser sinks');
      const layers = S.b >= 2;
      if (!layers) V.tank(r, x, y, w, h, 200, { a: S.at(0, 0.6) });
      else { const a = S.at(2, 0.6); r.rect(x, y + h - 70, w, 70, { fill: c.goldE, fa: 0.8, stroke: false, a }); r.rect(x, y + h - 170, w, 100, { fill: c.blueE, fa: 0.6, stroke: false, a }); r.rect(x, y + h - 230, w, 60, { fill: c.yellow, fa: 0.25, stroke: false, a }); r.poly([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], { c: c.greyB, w: 2.4 });
        [['oil 0.9 g/cm³', 200], ['water 1.0 g/cm³', 120], ['syrup 1.4 g/cm³', 40]].forEach(([L, dy], i) => r.txt(L, x + w + 20, y + h - dy, { size: 15, sans: true, c: [c.yellow, c.blue, c.gold][i], a: a * S.at(2, 0.5, i * 0.4) })); }
      if (!layers) {
        const a1 = S.at(1, 0.6), bob = 3 * Math.sin(S.w * 1.5);
        r.rect(220, y + h - 200 - 22 + bob, 60, 44, { c: c.goldE, w: 2, fill: c.goldE, fa: 0.7, a: a1 }); r.txt('wood 0.7', 250, y + h - 200 - 40, { size: 14, sans: true, align: 'center', c: c.goldE, a: a1 });
        r.rect(340, y + h - 40, 60, 38, { c: c.greyB, w: 2, fill: c.greyB, fa: 0.6, a: a1 }); r.txt('iron 7.9', 370, y + h - 54, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 });
      }
      V.eq(r, S, 0, '\\rho_{\\text{water}} = 1.0\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3', 740, 200, { size: 20 });
    }
  };

  const exam = {
    say: ['An exam-style question. A stone has a mass of forty-two grams. In a measuring cylinder it raises the water level from forty to fifty-five cubic centimetres.', ['Find its density, and say whether it floats in water. Pause and try it.', 6], 'Volume: fifty-five minus forty, fifteen cubic centimetres.', 'Density: forty-two divided by fifteen, two point eight grams per cubic centimetre.', ['That is more than one point zero, the density of water, so it sinks, which is what we saw.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Density of a stone');
      V.readout(r, 100, 170, [['mass', '42', 'g', c.gold], ['water level before', '40', 'cm³', c.blue], ['water level after', '55', 'cm³', c.blue]], { w: 320, a: S.at(0, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(130, 330, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 156, 331, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'V = 55 - 40 = 15\\ \\text{cm}^3', 620, 200, { size: 26 });
      V.eq(r, S, 3, '\\rho = \\frac{m}{V} = \\frac{42\\ \\text{g}}{15\\ \\text{cm}^3} = 2.8\\ \\text{g/cm}^3', 620, 280, { size: 26 });
      V.eq(r, S, 4, '2.8 > 1.0 \\Rightarrow \\text{it sinks}', 620, 360, { size: 26, c: WL.C.green });
    }
  };

  const summary = {
    say: ['To finish.', 'Mass is the amount of matter, in kilograms; it never changes. Weight is the gravitational force on it, in newtons.', 'W equals m g, and g, about nine point eight newtons per kilogram near the Earth, is both the field strength and the acceleration of free fall.', ['Density is mass over volume. Less dense than water floats; denser sinks.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Mass, weight, density');
      V.eq(r, S, 1, 'm\\ (\\text{kg}):\\ \\text{amount of matter}', 300, 200, { size: 26 });
      V.eq(r, S, 2, 'W = mg,\\quad g \\approx 9.8\\ \\text{N/kg}', 300, 290, { size: 30, box: [400, 64] });
      V.eq(r, S, 3, '\\rho = \\frac{m}{V}', 300, 392, { size: 32, box: [180, 86] });
      V.bars(r, 600, 420, PLANETS.map(([n, g]) => [n, g, n === 'Earth' ? c.blue : c.greyB]), { a: S.at(2, 0.6), max: 25, h: 200, dp: 1, bw: 44, gap: 20 });
    }
  };

  WL.vizDef('gcse-mass-weight', {
    hook: [hook], demo: false,
    chapters: [['Weight is a force: W = mg', [wmg, field]], ['Density', [density, measure]], ['Floating and sinking', [floating]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
