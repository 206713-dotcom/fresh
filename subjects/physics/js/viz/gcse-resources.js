/* Twistor visual lecture — Cambridge IGCSE 0625 1.7.3 Energy resources. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  const node = (r, x, y, w, h, t, sub, col, a) => { if (a <= 0) return; const c = C(); r.rr(x - w / 2, y - h / 2, w, h, 10, { c: col, w: 2, fill: '#0f141c', fa: 0.95, a }); r.txt(t, x, y - (sub ? 9 : 0), { size: 16, align: 'center', c: col, a }); if (sub) r.txt(sub, x, y + 13, { size: 13, sans: true, align: 'center', c: c.greyB, a }); };
  const tick = (r, x, y, ok, a) => { const c = C(); if (a <= 0) return; if (ok) r.poly([[x - 7, y], [x - 2, y + 6], [x + 8, y - 7]], { c: c.green, w: 3, a }); else { r.line(x - 6, y - 6, x + 6, y + 6, { c: c.red, w: 3, a }); r.line(x - 6, y + 6, x + 6, y - 6, { c: c.red, w: 3, a }); } };

  const hook = {
    say: ['Switch on a lamp. Energy reaches it by electrical work, through the wires from a power station.', 'The power station burned a fuel, perhaps coal. Coal formed from plants that lived three hundred million years ago.', ['And those plants stored energy from sunlight. Follow almost any energy resource back far enough, and you reach the Sun.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Energy resources · 0625 1.7.3', 'Where does it come from?');
      const chain = [['lamp', '', c.yellow, 0, 0.2], ['power station', 'electrical work', c.blue, 0, 1.6], ['coal', 'burning', c.gold, 1, 0.2], ['ancient plants', 'millions of years', c.green, 1, 2.2], ['the Sun', 'light', c.orange, 2, 0.2]];
      chain.forEach(([t, sub, col, k, dl], i) => {
        const x = 840 - i * 180, y = 270, a = S.at(k, 0.6, dl); if (a <= 0) return;
        if (i === 4) { r.glow(x, y, 80, c.yellow, 0.4 * a); r.circle(x, y, 46, { c: c.yellow, w: 2, fill: c.gold, fa: 0.85, a }); r.txt(t, x, y + 72, { size: 17, align: 'center', c: col, a }); }
        else node(r, x, y, 124, 64, t, '', col, a);
        if (i > 0) { const x1 = x + (i === 4 ? 52 : 64), x2 = x + 180 - 64; r.arrow(x1, y, x2, y, { c: col, w: 3, head: 11, a }); if (sub) r.txt(sub, (x1 + x2) / 2, y - 52 - (i % 2) * 18, { size: 13, sans: true, align: 'center', c: c.greyB, a }); r.line((x1 + x2) / 2, y - 46 - (i % 2) * 18, (x1 + x2) / 2, y - 6, { c: 'rgba(187,187,187,0.35)', w: 1, a }); }
      });
    }
  };

  const station = {
    say: ['Most power stations share one chain of transfers.', ['A fuel’s chemical store is emptied by burning. Heating boils water in a boiler, and the high-pressure steam spins a turbine. The turbine turns a generator, which transfers the energy by electrical work to the grid.', 4], 'A nuclear power station is the same, except that nuclear fission in the reactor heats the water instead of burning.', 'Wind, falling water in hydroelectric dams, tides and waves skip the boiler altogether: they push on the turbine directly.', ['Solar cells are different again. They transfer the energy of light straight to electrical work: no water, no turbine, no generator.', 1]],
    draw(r, S) {
      const c = C(), y = 240, a1 = S.at(1, 0.6), nuc = S.at(2, 0.6), direct = S.at(3, 0.6), solar = S.at(4, 0.6);
      V.head(r, S, 'Generating electricity', 'Fuel → boiler → turbine → generator');
      node(r, 110, y, 150, 74, nuc > 0.5 ? 'nuclear fuel' : 'fuel', nuc > 0.5 ? 'fission' : 'burning', nuc > 0.5 ? c.green : c.gold, a1 * (1 - 0.7 * direct));
      node(r, 290, y, 140, 74, 'boiler', 'water → steam', c.red, a1 * (1 - 0.7 * direct));
      node(r, 470, y, 140, 74, '', '', c.ink, a1);
      if (a1 > 0) { const an = S.w * 3; for (let k = 0; k < 6; k++) { const th = an + (k * Math.PI) / 3; r.line(470, y, 470 + 28 * Math.cos(th), y + 28 * Math.sin(th), { c: c.ink, w: 3, a: a1 }); } r.circle(470, y, 6, { c: c.ink, w: 2, fill: c.ink, fa: 1, a: a1 }); r.txt('turbine', 470, y + 54, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      node(r, 650, y, 140, 74, 'generator', 'coil and magnet', c.blue, a1);
      node(r, 840, y, 130, 74, 'grid', 'electrical work', c.yellow, a1);
      const fl = (x1, x2, col, a) => { if (a <= 0) return; r.arrow(x1, y, x2, y, { c: col, w: 3, head: 10, a }); for (let k = 0; k < 3; k++) { const ph = ((S.w * 0.9 + k / 3) % 1); r.dot(lerp(x1, x2 - 10, ph), y, { r: 3, c: col, a: a * 0.9 }); } };
      fl(186, 220, c.red, a1 * (1 - 0.7 * direct)); fl(362, 398, c.ink, a1 * (1 - 0.7 * direct)); fl(542, 578, c.blue, a1); fl(722, 773, c.yellow, a1);
      if (direct > 0) { r.arrow(470, 140, 470, y - 42, { c: c.teal, w: 4, head: 13, a: direct }); r.txt('wind, water, tides, waves', 470, 126, { size: 15, sans: true, align: 'center', c: c.teal, a: direct }); }
      if (solar > 0) { node(r, 470, 400, 170, 64, 'solar cell', 'light → electricity', c.orange, solar); r.arrow(557, 400, 840, 280, { c: c.orange, w: 3, head: 11, a: solar }); }
    }
  };

  /* power output over two days, as a fraction of the maximum */
  const OUT = [
    ['fossil fuel or nuclear', (t) => 0.85, 'greyB'],
    ['solar cells', (t) => { const d = t % 24; return d > 6 && d < 18 ? Math.sin((Math.PI * (d - 6)) / 12) * (t > 24 ? 0.55 + 0.1 * Math.sin(t * 2.1) : 0.95) : 0; }, 'yellow'],
    ['wind', (t) => clamp(0.45 + 0.3 * Math.sin(t * 0.31) + 0.2 * Math.sin(t * 0.83 + 1) + 0.1 * Math.sin(t * 2.3)), 'teal'],
    ['tidal', (t) => Math.abs(Math.sin((2 * Math.PI * t) / 12.4)), 'blue']
  ];

  const reliable = {
    say: ['Resources also differ in when they can deliver.', 'A power station that burns fuel, or a nuclear one, can produce steady power at any time, day or night.', 'Solar cells give nothing at night, and less on a cloudy day.', 'Wind turbines produce power only when the wind blows, and the wind changes from hour to hour.', ['Tides are perfectly predictable, but the flow of water rises and falls about twice a day. Reliability, as well as cost and pollution, decides how a country mixes its resources.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Reliability', 'Power output over two days');
      OUT.forEach(([n, f, col], i) => {
        const a = S.at(i + 1, 0.6); if (a <= 0) return;
        const G = V.graph(r, { x: 250, y: 190 + i * 78, w: 600, h: 56, xr: [0, 48], yr: [0, 1], xt: i === 3 ? 12 : null, grid: false, xl: i === 3 ? 'time / h' : null });
        G.draw(a); G.fill(f, 0, 48, { c: c[col], fa: 0.3, a, n: 300 }); G.curve(f, 0, 48, { c: c[col], w: 2.2, p: S.at(i + 1, 1.6), n: 300 });
        r.txt(n, 236, 190 + i * 78 - 24, { size: 15, sans: true, align: 'right', c: c[col], a });
      });
    }
  };

  const ROWS = [['fossil fuels', false, true, false, 'coal, oil, gas'], ['nuclear fission', false, true, true, 'radioactive waste'], ['biofuels', true, true, false, 'CO₂ taken in again as crops grow'], ['wind', true, false, true, 'many turbines'], ['hydroelectric', true, true, true, 'floods valleys'], ['tides', true, false, true, 'few suitable estuaries'], ['waves', true, false, true, 'small scale'], ['geothermal', true, true, true, 'only in some places'], ['solar cells and panels', true, false, true, 'daylight only']];

  const table = {
    say: ['Here are the resources side by side.', ['Renewable means it will not run out. Fossil fuels and nuclear fuel are not renewable; the rest are.', 3], ['On demand means it can deliver whenever we need it. Fuels, hydroelectric dams and geothermal can; wind, waves, tides and sunlight cannot be switched on at will.', 3], ['And no carbon dioxide while running: burning fossil fuels and biofuels releases it, although the crops for biofuels take it in again as they grow.', 3], ['Every resource has costs too: dams flood valleys, nuclear power leaves radioactive waste, and wind and solar farms need large areas.', 1]],
    draw(r, S) {
      const c = C(), y0 = 168, dy = 32, cols = [520, 640, 760];
      V.head(r, S, 'Comparing resources', 'Renewable? On demand? Clean?');
      ['renewable', 'on demand', 'no CO₂ in use'].forEach((h, j) => r.txt(h, cols[j], 132, { size: 14, sans: true, align: 'center', c: c.greyB, a: S.at(j + 1, 0.6) }));
      ROWS.forEach(([n, ren, dem, clean, note], i) => {
        const y = y0 + i * dy, a = S.at(0, 0.5, i * 0.15); if (a <= 0) return;
        if (i % 2 === 0) r.rect(60, y - dy / 2, 840, dy, { fill: 'rgba(236,236,236,0.04)', stroke: false, a });
        r.txt(n, 70, y, { size: 16, c: c.ink, a }); r.txt(note, 270, y, { size: 13, sans: true, c: c.dim, a: a * S.at(4, 0.6) });
        tick(r, cols[0], y, ren, S.at(1, 0.4, i * 0.12)); tick(r, cols[1], y, dem, S.at(2, 0.4, i * 0.12)); tick(r, cols[2], y, clean, S.at(3, 0.4, i * 0.12));
      });
    }
  };

  const sun = {
    say: ['Most of these resources begin with the Sun.', ['Its light powers solar cells and panels. Plants store its energy by photosynthesis, giving biofuels now and, over millions of years, fossil fuels.', 3], ['The Sun heats the air unevenly, driving the winds, and the winds raise waves. It evaporates water, which falls as rain and fills the reservoirs behind hydroelectric dams.', 3], 'Only three resources do not come from the Sun: geothermal energy from the Earth’s hot interior, nuclear fuels such as uranium, and the tides, driven mainly by the Moon’s gravity.', ['The Sun itself releases energy by nuclear fusion: hydrogen nuclei join to form helium. Scientists are researching fusion power stations, which could one day do the same on Earth.', 1]],
    draw(r, S) {
      const c = C(), sx = 140, sy = 290;
      V.head(r, S, 'The Sun as the source', 'Almost everything starts here');
      r.glow(sx, sy, 110, c.yellow, 0.45); r.circle(sx, sy, 56, { c: c.yellow, w: 2, fill: c.gold, fa: 0.9 }); r.txt('Sun', sx, sy, { size: 18, align: 'center', c: '#0c0e12' });
      const br = [[1, 0, 160, 'light', 'solar cells and panels'], [1, 1.2, 215, 'photosynthesis', 'biofuels'], [1, 2.2, 265, 'over millions of years', 'fossil fuels'], [2, 0, 330, 'heats the air', 'wind and waves'], [2, 1.6, 390, 'evaporates water', 'hydroelectric']];
      br.forEach(([k, dl, y, lab, t]) => { const a = S.at(k, 0.6, dl); if (a <= 0) return; r.poly([[sx + 58, sy], [300, y], [480, y]], { c: c.yellow, w: 2, a, p: ease(a) }); r.txt(lab, 390, y - 14, { size: 13, sans: true, align: 'center', c: c.greyB, a }); r.txt(t, 492, y, { size: 17, c: c.ink, a }); });
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.rr(700, 150, 230, 150, 12, { c: c.red, w: 1.6, fill: '#0f141c', fa: 0.9, a: a3 }); r.txt('not from the Sun', 815, 174, { size: 15, sans: true, align: 'center', c: c.red, a: a3 }); [['geothermal', 'Earth’s hot interior'], ['nuclear', 'uranium'], ['tidal', 'the Moon’s gravity']].forEach(([n, d], i) => { r.txt(n, 718, 208 + i * 32, { size: 16, c: c.ink, a: a3 }); r.txt(d, 912, 208 + i * 32, { size: 13, sans: true, align: 'right', c: c.greyB, a: a3 }); }); }
      V.eq(r, S, 4, '\\text{fusion: hydrogen} \\rightarrow \\text{helium}', 815, 380, { size: 20, c: WL.C.orange });
    }
  };

  const exam = {
    say: ['An exam-style question. A solar panel receives eight hundred watts of light and delivers one hundred and sixty watts of electrical power.', ['Find its efficiency, and how many such panels a two kilowatt kettle needs. Pause and try.', 6], 'Efficiency: one hundred and sixty over eight hundred, times one hundred per cent: twenty per cent.', 'The kettle needs two thousand watts. Two thousand divided by one hundred and sixty is twelve point five, so at least thirteen panels, because you cannot fit half a panel.', ['And they would only manage it in full sunshine. At night, the output is zero.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Solar panels and a kettle');
      for (let i = 0; i < 13; i++) { const x = 90 + (i % 5) * 70, y = 170 + Math.floor(i / 5) * 60, a = S.at(3, 0.3, i * 0.12) * (i === 12 ? 1 : 1); r.rect(x, y, 60, 44, { c: c.blue, w: 1.5, fill: c.blueE, fa: i < 1 ? 0.7 : 0.45, a: i < 1 ? 1 : a }); }
      r.txt('800 W in → 160 W out', 120, 140, { size: 15, sans: true, c: c.yellow, a: S.at(0, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 420, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 421, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\frac{160}{800} \\times 100\\% = 20\\%', 700, 180, { size: 26 });
      V.eq(r, S, 3, '\\frac{2000}{160} = 12.5 \\Rightarrow 13\\ \\text{panels}', 700, 270, { size: 26 });
      const a4 = S.at(4, 0.6); if (a4 > 0) r.txt('and only in full sunshine', 700, 350, { size: 17, sans: true, align: 'center', c: c.red, a: a4 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Most power stations heat water to drive a turbine and generator; wind, water and waves turn the turbine directly; solar cells skip it.', 'Compare resources by whether they are renewable, available on demand, and clean, and by their cost to the environment.', ['Almost all come from the Sun, which shines by nuclear fusion. Efficiency is useful output over total input, times one hundred per cent.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Energy resources');
      const items = [['fuel', c.gold], ['boiler', c.red], ['turbine', c.ink], ['generator', c.blue], ['grid', c.yellow]];
      items.forEach(([t, col], i) => node(r, 130 + i * 175, 190, 130, 56, t, '', col, S.at(1, 0.5, i * 0.25)));
      items.slice(1).forEach((_, i) => { const a = S.at(1, 0.5, i * 0.25 + 0.2); if (a > 0) r.arrow(130 + i * 175 + 66, 190, 130 + (i + 1) * 175 - 66, 190, { c: c.greyB, w: 2, head: 9, a }); });
      const a2 = S.at(2, 0.6); if (a2 > 0) ['renewable?', 'on demand?', 'clean?', 'cost to the environment?'].forEach((t, i) => r.txt(t, 130 + i * 200, 300, { size: 18, sans: true, c: c.teal, a: a2 }));
      V.eq(r, S, 3, '\\text{efficiency} = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%', 480, 400, { size: 24, c: WL.C.green });
    }
  };

  WL.vizDef('gcse-resources', {
    hook: [hook], demo: false,
    plan: ['How power stations generate electricity', 'Reliability: when each resource can deliver', 'Comparing resources', 'The Sun, and nuclear fusion'],
    chapters: [['Generating electricity', [station]], ['Reliability', [reliable]], ['Comparing resources', [table]], ['The Sun as the source', [sun]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
