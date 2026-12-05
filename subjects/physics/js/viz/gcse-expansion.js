/* Twistor visual lecture — Cambridge IGCSE 0625 2.2.1 Thermal expansion of solids, liquids and gases. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  const rail = (r, pts, col, a = 1) => { r.poly(pts.map(([x, y]) => [x, y - 4]), { c: col, w: 3, a }); r.poly(pts.map(([x, y]) => [x, y + 4]), { c: col, w: 3, a }); };

  const hook = {
    say: ['On a very hot day, railway tracks can buckle into sharp kinks.', 'Steel rails get longer as they warm up. If a rail is fixed at both ends with nowhere to go, it pushes outwards and bends sideways.', ['Almost everything expands when it is heated. This lecture is about why, and about how engineers make use of it, or leave room for it.', 1]],
    draw(r, S) {
      const c = C(), T = lerp(15, 45, ease(clamp(S.t / Math.max(1, S.B[2] || 8)))), k = clamp((T - 15) / 30);
      V.head(r, S, 'Thermal expansion · 0625 2.2.1', 'Why do rails buckle?');
      const top = []; for (let x = 80; x <= 880; x += 8) top.push([x, 190 - 42 * k * k * Math.exp(-(((x - 480) / 55) ** 2)) * Math.sin((x - 425) / 35)]);
      rail(r, top, k > 0.6 ? c.red : c.greyB); r.txt('no gaps', 80, 160, { size: 15, sans: true, c: c.greyB });
      const gap = lerp(14, 3, k);
      for (let i = 0; i < 4; i++) { const x1 = 80 + i * 200 + (i ? gap / 2 : 0), x2 = 80 + (i + 1) * 200 - (i < 3 ? gap / 2 : 0); rail(r, [[x1, 330], [x2, 330]], c.greyB); }
      r.txt('with expansion gaps', 80, 300, { size: 15, sans: true, c: c.greyB });
      V.readout(r, 360, 390, [['rail temperature', `${T.toFixed(0)} °C`, '', k > 0.6 ? c.red : c.yellow]], { w: 240 });
    }
  };

  const why = {
    say: ['Inside a solid, the particles vibrate about fixed positions, held in place by the forces between them.', 'Heat the solid, and the particles vibrate with bigger amplitude. They push each other slightly further apart, on average.', 'So the whole object gets a little bigger in every direction. A one metre steel bar heated by one hundred degrees grows by about one point two millimetres.', ['The increase is proportional to the temperature rise. Cool the bar again and it shrinks back: expansion is reversible.', 1]],
    draw(r, S) {
      const c = C(), th = S.b < 1 ? 20 : lerp(20, 120, ease(S.at(1, 4))) - 100 * ease(S.at(3, 3, 2)), k = (th - 20) / 100, t = S.w;
      V.head(r, S, 'Why solids expand', 'Bigger vibrations, wider spacing');
      const n = 10, s0 = 34, s = s0 * (1 + 0.1 * k), amp = 1.2 + 2.6 * k, x0 = 90, y = 210;
      for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const ph = i * 1.9 + j * 2.7; r.circle(x0 + i * s + amp * Math.sin(t * 11 + ph), y + j * s + amp * Math.cos(t * 9.5 + ph), 12, { c: c.gold, w: 1.5, fill: k > 0.5 ? c.orange : c.gold, fa: 0.7 }); }
      const L = (n - 1) * s; r.arrow(x0, y + 3 * s + 6, x0 + L, y + 3 * s + 6, { c: c.yellow, w: 1.5, head: 8, both: true }); r.line(x0 + (n - 1) * s0, y + 3 * s - 8, x0 + (n - 1) * s0, y + 3 * s + 22, { c: c.dim, w: 1.5, dash: [4, 4] });
      r.txt('spacing exaggerated', x0 + L / 2, y + 3 * s + 28, { size: 13, sans: true, align: 'center', c: c.dim });
      V.readout(r, 90, 130, [['temperature', `${th.toFixed(0)} °C`, '', k > 0.5 ? c.red : c.ink]], { w: 200 });
      const G = V.graph(r, { x: 600, y: 420, w: 280, h: 220, xr: [0, 100], yr: [0, 1.5], xt: 20, yt: 0.5, xl: 'Δθ / °C', yl: 'ΔL / mm' });
      G.draw(S.at(2, 0.8)); G.curve((d) => 0.012 * d, 0, 100, { c: c.yellow, p: S.at(2, 1.6, 0.4) });
      if (S.b >= 2) G.dot(th - 20, 0.012 * (th - 20), { c: c.red });
      const a2 = S.at(2, 0.6, 1.8); if (a2 > 0) G.text('steel, 1 m long', 30, 1.0, { c: c.yellow, a: a2 });
    }
  };

  const compare = {
    say: ['Now compare a solid, a liquid and a gas, each warmed by the same ten degrees at constant pressure.', ['Steel grows in volume by less than four hundredths of one per cent. Water grows by about a fifth of one per cent. Air grows by more than three per cent: about a hundred times as much as the steel.', 2], 'The reason is the forces between particles. In a solid, strong forces hold the particles tightly together, so extra vibration moves them apart only a little.', ['In a liquid, the forces are weaker. In a gas, the particles are far apart and the forces between them are almost zero, so nothing holds them back and a gas expands the most.', 1]],
    draw(r, S) {
      const c = C(), y = 420, Hm = 250;
      V.head(r, S, 'Solids, liquids and gases', 'Same heating, very different expansion');
      const items = [['steel (solid)', 0.036, c.gold], ['water (liquid)', 0.21, c.teal], ['air (gas)', 3.4, c.blue]];
      r.line(90, y, 520, y, { c: c.dim, w: 1.6 });
      items.forEach(([n, v, col], i) => { const a = S.at(1, 0.6, i * 1.4); if (a <= 0) return; const x = 120 + i * 140, h = Math.max(2, (v / 3.4) * Hm * ease(a)); r.rect(x, y - h, 80, h, { c: col, w: 1.5, fill: col, fa: 0.55 }); r.txt(`+${v}%`, x + 40, y - h - 14, { size: 15, sans: true, align: 'center', c: col, a }); r.txt(n, x + 40, y + 18, { size: 14, sans: true, align: 'center', c: c.greyB, a }); });
      r.txt('volume increase for a 10 °C rise', 305, 140, { size: 15, sans: true, align: 'center', c: c.greyB, a: S.at(0, 0.6) });
      const fa = [S.at(2, 0.6), S.at(3, 0.6), S.at(3, 0.6, 1.5)];
      [['strong forces', 'close, held tightly', c.gold], ['weaker forces', 'close, free to move', c.teal], ['almost no forces', 'far apart', c.blue]].forEach(([f, d, col], i) => { if (fa[i] <= 0) return; r.txt(f, 600, 200 + i * 80, { size: 18, c: col, a: fa[i] }); r.txt(d, 600, 224 + i * 80, { size: 14, sans: true, c: c.greyB, a: fa[i] }); });
    }
  };

  const uses = {
    say: ['A liquid-in-glass thermometer uses expansion. The liquid in the bulb expands much more than the glass around it, so it is forced up the narrow tube.', 'The rise is proportional to the temperature rise, so the scale is evenly spaced.', 'Bridges are built in sections with expansion joints between them, so that they can lengthen on hot days without cracking.', 'Overhead power cables are hung with some slack. In summer they lengthen and sag more; hung tightly in summer, they would snap in winter.', ['A bimetallic strip is two metals bonded together. One expands more than the other when heated, so the strip bends: a simple switch for a thermostat.', 1]],
    draw(r, S) {
      const c = C(), th = lerp(20, 80, ease(clamp((S.t - 0.5) / 5))) + 15 * Math.sin(S.w * 0.4) * S.at(2, 1), hot = clamp((th - 20) / 75);
      V.head(r, S, 'Using expansion', 'And leaving room for it');
      const tx = 130, yb = 420, y0 = 380, y100 = 150;
      r.rr(tx - 10, 120, 20, yb - 130, 10, { c: c.greyB, w: 2 }); r.circle(tx, yb, 20, { c: c.greyB, w: 2, fill: c.red, fa: 0.7 });
      const yl = lerp(y0, y100, th / 100); r.rect(tx - 4, yl, 8, yb - yl, { fill: c.red, fa: 0.85, stroke: false });
      for (let v = 0; v <= 100; v += 10) { const y = lerp(y0, y100, v / 100); r.line(tx + 14, y, tx + (v % 50 ? 22 : 30), y, { c: c.greyB, w: 1.3 }); if (v % 50 === 0) r.txt(`${v}`, tx + 36, y, { size: 12, sans: true, c: c.greyB }); }
      r.txt(`${th.toFixed(0)} °C`, tx + 34, yb + 4, { size: 15, sans: true, c: c.red });
      const a2 = S.at(2, 0.6); if (a2 > 0) { const gap = lerp(16, 4, hot), xm = 380; r.rect(250, 240, xm - gap / 2 - 250, 26, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a2 }); r.rect(xm + gap / 2, 240, 130, 26, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a2 }); r.poly([[250, 266], [262, 330], [282, 330], [294, 266]], { c: c.greyB, w: 2, a: a2 }); r.txt('expansion joint', xm, 222, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { [[560, 200], [840, 200]].forEach(([x, y]) => { r.line(x, y, x, 340, { c: c.greyB, w: 3, a: a3 }); r.line(x - 16, y + 10, x + 16, y + 10, { c: c.greyB, w: 2, a: a3 }); }); const sag = lerp(25, 60, hot), pts = []; for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([lerp(560, 840, u), 210 + 4 * sag * u * (1 - u)]); } r.poly(pts, { c: c.yellow, w: 2, a: a3 }); r.txt('power cable', 700, 180, { size: 14, sans: true, align: 'center', c: c.yellow, a: a3 }); }
      const a4 = S.at(4, 0.6); if (a4 > 0) { const bend = 0.9 * hot + 0.1, R = 210 / bend, x0 = 300, y0b = 400, pts1 = [], pts2 = []; for (let i = 0; i <= 30; i++) { const ang = (i / 30) * (210 / R); pts1.push([x0 + R * Math.sin(ang), y0b - R * (1 - Math.cos(ang))]); pts2.push([x0 + (R + 8) * Math.sin(ang), y0b + 8 - (R + 8) * (1 - Math.cos(ang))]); } r.poly(pts2, { c: c.goldE, w: 7, a: a4 }); r.poly(pts1, { c: c.greyB, w: 7, a: a4 }); r.rect(x0 - 16, y0b - 16, 16, 36, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1, a: a4 }); r.txt('brass: expands more (outside)', 330, 448, { size: 13, sans: true, c: c.goldE, a: a4 }); r.txt('invar: expands less', 300, 350, { size: 13, sans: true, c: c.greyB, a: a4 }); }
    }
  };

  const gas = {
    say: ['A gas kept at constant pressure expands steadily as it warms. Here a piston is free to rise, so the pressure inside stays the same.', ['Measure the volume at several temperatures, and the points lie on a straight line.', 3], ['Extend the line backwards. It reaches zero volume at minus two hundred and seventy-three degrees Celsius: absolute zero again. A real gas would turn to liquid long before that, so the dashed part is only where the line points.', 1]],
    draw(r, S) {
      const c = C(), th = S.b < 1 ? lerp(0, 100, ease(S.at(0, 4, 1))) : lerp(0, 100, (Math.sin(S.w * 0.5) + 1) / 2), Vv = 100 * (th + 273) / 273, x = 110, yb = 420, w = 140, s = 1.6;
      V.head(r, S, 'Gases at constant pressure', 'Volume grows in step with temperature');
      r.poly([[x, yb - 230], [x, yb], [x + w, yb], [x + w, yb - 230]], { c: c.greyB, w: 2 });
      const top = yb - Vv * s; r.rect(x + 2, top, w - 4, yb - top - 2, { fill: c.blueE, fa: 0.45, stroke: false }); r.rect(x + 2, top - 14, w - 4, 14, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1 }); V.block(r, x + 40, top - 44, 60, 30, 'load', { c: c.greyB, fill: '#3a3f48', size: 13 });
      r.txt(`${th.toFixed(0)} °C`, x + w + 20, yb - 40, { size: 15, sans: true, c: c.red }); r.txt(`${Vv.toFixed(0)} cm³`, x + w + 20, top + 10, { size: 15, sans: true, c: c.blue });
      for (let i = 0; i < 4; i++) r.poly([[x + 14 + i * 34, yb + 24], [x + 24 + i * 34, yb + 8], [x + 34 + i * 34, yb + 24]], { c: c.red, w: 2, a: 0.5 + 0.5 * Math.sin(S.w * 6 + i) });
      const G = V.graph(r, { x: 480, y: 420, w: 420, h: 250, xr: [-300, 120], yr: [0, 150], xt: 50, xtl: 100, yt: 50, xl: 'θ / °C', yl: 'V / cm³' });
      G.draw(S.at(0, 1)); G.pts([[0, 100], [25, 109.2], [50, 118.3], [75, 127.5], [100, 136.6]], { n: 5 * S.at(1, 3), c: c.yellow });
      G.curve((t) => (100 * (t + 273)) / 273, 0, 110, { c: c.blue, p: S.at(1, 1.2, 3) }); G.curve((t) => (100 * (t + 273)) / 273, -273, 0, { c: c.blue, dash: [6, 6], w: 2, p: S.at(2, 1.6) });
      const a2 = S.at(2, 0.6, 1.4); if (a2 > 0) { G.dot(-273, 0, { c: c.red, a: a2 }); G.text('−273 °C', -268, 14, { c: c.red, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A steel bridge is fifty metres long. Each metre of the steel lengthens by zero point zero one two millimetres for every one degree rise in temperature. The bridge must cope with temperatures from minus ten to plus forty degrees Celsius.', ['Calculate the smallest gap the engineers must leave, and explain the expansion in terms of particles. Pause and try.', 6], 'The temperature range is fifty degrees. Each metre grows by zero point zero one two times fifty, zero point six millimetres. Fifty metres grow by fifty times zero point six: thirty millimetres.', ['When the steel is heated, its particles vibrate with bigger amplitude and take up slightly more space on average, so every part of the bridge lengthens a little.', 1]],
    draw(r, S) {
      const c = C(), k = (Math.sin(S.w * 0.5) + 1) / 2, gap = lerp(34, 4, k);
      V.head(r, S, 'Exam practice', 'An expansion gap for a bridge');
      r.rect(70, 220, 380 - gap, 30, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1 }); r.rect(450, 220, 120, 30, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1 });
      r.poly([[90, 250], [110, 330], [140, 330], [160, 250]], { c: c.greyB, w: 2 }); r.poly([[480, 250], [500, 330], [530, 330], [550, 250]], { c: c.greyB, w: 2 });
      r.txt('gap', 450 - gap / 2, 205, { size: 14, sans: true, align: 'center', c: c.yellow });
      r.txt(`${lerp(-10, 40, k).toFixed(0)} °C`, 260, 290, { size: 15, sans: true, align: 'center', c: k > 0.5 ? c.red : c.blue });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\Delta\\theta = 40 - (-10) = 50\\ ^\\circ\\text{C}', 760, 160, { size: 21 });
      V.eq(r, S, 2, '50 \\times 0.012 \\times 50 = 30\\ \\text{mm}', 760, 220, { size: 24, c: WL.C.green });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('bigger vibrations → particles further apart', 760, 300, { size: 15, sans: true, align: 'center', c: c.ink, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Heating makes particles vibrate or move more, so they take up more space: solids, liquids and gases all expand, and contract again on cooling.', 'For the same temperature rise, gases expand most and solids least, because the forces between particles are weakest in a gas.', ['Thermometers use expansion; bridges, rails and cables must leave room for it.', 1]],
    draw(r, S) {
      const c = C(), y = 400;
      V.head(r, S, 'Summary', 'Thermal expansion');
      [['solid', 0.036, c.gold], ['liquid', 0.21, c.teal], ['gas', 3.4, c.blue]].forEach(([n, v, col], i) => { const a = S.at(2, 0.6, i * 0.4); if (a <= 0) return; const h = Math.max(2, (v / 3.4) * 220); r.rect(120 + i * 120, y - h, 70, h, { c: col, w: 1.5, fill: col, fa: 0.55, a }); r.txt(n, 155 + i * 120, y + 18, { size: 14, sans: true, align: 'center', c: c.greyB, a }); });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('heat → bigger vibrations → more space', 680, 200, { size: 18, sans: true, align: 'center', c: c.yellow, a: a1 });
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.txt('thermometers · expansion joints', 680, 300, { size: 17, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('slack cables · bimetallic strips', 680, 330, { size: 17, sans: true, align: 'center', c: c.ink, a: a3 }); }
    }
  };

  WL.vizDef('gcse-expansion', {
    hook: [hook], demo: false,
    plan: ['Why heated objects expand', 'Solids, liquids and gases compared', 'Thermometers, joints, cables and bimetallic strips', 'Gases at constant pressure'],
    chapters: [['Why things expand', [why, compare]], ['Expansion at work', [uses]], ['Gases', [gas]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
