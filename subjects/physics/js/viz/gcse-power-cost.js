/* Twistor visual lecture — Cambridge IGCSE 0625 4.2.5 Electrical energy and electrical power. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  const APPS = [['phone charger', 10], ['LED lamp', 10], ['television', 100], ['microwave', 800], ['kettle', 2300]];

  const hook = {
    say: ['A kettle and a phone charger plug into the same socket, at the same voltage.', 'Yet the kettle boils water in two minutes, while the charger barely gets warm. The kettle transfers energy over two hundred times faster.', ['How fast an appliance transfers energy is its power. This lecture is about electrical power, energy, and what they cost.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Electrical power · 0625 4.2.5', 'Same socket, very different power');
      V.bars(r, 120, 420, APPS.map(([n, p]) => [n, p, n === 'kettle' ? c.red : c.blue]), { max: 2300, h: 260, bw: 90, gap: 60, a: S.at(1, 0.8), fmt: (v) => `${v} W`, ls: 13 });
    }
  };

  const power = {
    say: ['In a circuit, energy is transferred from the source, by electrical work, to the components, and from them to the surroundings: as light, by heating, as sound.', 'The rate of transfer is the power. Each coulomb transfers V joules, and I coulombs flow each second, so the power is the current times the p.d.: P equals I V.', ['A kettle on a two hundred and thirty volt supply draws ten amps: its power is two thousand three hundred watts, two point three kilowatts.', 1], ['The energy transferred is power times time: E equals I V t. On a graph of energy against time, each appliance is a straight line, and the steeper the line, the greater the power.', 1]],
    draw(r, S) {
      const c = C(), tt = V.clock(S, [[3, 0, 600]], 60);
      V.head(r, S, 'Power and energy', 'P = IV, E = IVt');
      const a0 = S.at(0, 0.6); if (a0 > 0) { [['supply', 130, c.yellow], ['kettle', 330, c.red], ['water and air', 540, c.orange]].forEach(([n, x, col], i) => { r.rr(x - 70, 140, 140, 50, 10, { c: col, w: 2, fill: '#0f141c', fa: 1, a: a0 }); r.txt(n, x, 165, { size: 15, sans: true, align: 'center', c: col, a: a0 }); if (i) r.arrow(x - 130, 165, x - 74, 165, { c: c.greyB, w: 2.5, head: 10, a: a0 }); }); r.txt('electrical work', 230, 130, { size: 12, sans: true, align: 'center', c: c.greyB, a: a0 }); r.txt('heating', 435, 130, { size: 12, sans: true, align: 'center', c: c.greyB, a: a0 }); }
      V.eq(r, S, 1, 'P = IV', 780, 165, { size: 34, box: [160, 64] });
      V.eq(r, S, 2, '10 \\times 230 = 2300\\ \\text{W}', 780, 240, { size: 22 });
      const a3 = S.at(3, 0.6); if (a3 > 0) { const G = V.graph(r, { x: 100, y: 440, w: 460, h: 200, xr: [0, 600], yr: [0, 1.5], xt: 100, yt: 0.5, xl: 't / s', yl: 'E / MJ', yfmt: (v) => v.toFixed(1) }); G.draw(a3); G.curve((u) => (2300 * u) / 1e6, 0, 600, { upto: Math.max(1, tt), c: c.red }); G.curve((u) => (100 * u) / 1e6, 0, 600, { upto: Math.max(1, tt), c: c.blue }); G.text('kettle, 2300 W', 60, 0.62, { c: c.red, a: a3 }); G.text('television, 100 W', 400, 0.16, { c: c.blue, a: a3 }); V.eq(r, S, 3, 'E = IVt', 780, 330, { size: 30, box: [170, 60], bc: WL.C.green }); }
    }
  };

  const kwh = {
    say: ['For household bills, the joule is far too small. Electricity companies use the kilowatt-hour.', 'One kilowatt-hour is the energy transferred by a one kilowatt appliance in one hour.', ['In joules, that is one thousand watts times three thousand six hundred seconds: three point six million joules.', 1], ['Energy in kilowatt-hours is the power in kilowatts times the time in hours. A two kilowatt heater on for three hours uses six kilowatt-hours.', 1]],
    draw(r, S) {
      const c = C(), hrs = 3 * ease(clamp(S.since(3) / 4));
      V.head(r, S, 'The kilowatt-hour', 'Energy for paying bills');
      V.eq(r, S, 1, '1\\ \\text{kWh} = 1\\ \\text{kW} \\times 1\\ \\text{h}', 300, 170, { size: 28 });
      V.eq(r, S, 2, '= 1000\\ \\text{W} \\times 3600\\ \\text{s} = 3.6 \\times 10^6\\ \\text{J}', 340, 240, { size: 24 });
      const a3 = S.at(3, 0.6); if (a3 > 0) { const G = V.graph(r, { x: 560, y: 430, w: 320, h: 180, xr: [0, 3.5], yr: [0, 8], xt: 1, yt: 2, xl: 't / h', yl: 'E / kWh' }); G.draw(a3); G.curve((h) => 2 * h, 0, 3, { upto: Math.max(0.01, hrs), c: c.orange }); G.dot(hrs, 2 * hrs, { c: c.red }); V.eq(r, S, 3, 'E = 2.0\\ \\text{kW} \\times 3.0\\ \\text{h} = 6.0\\ \\text{kWh}', 300, 360, { size: 22, c: WL.C.green }); }
    }
  };

  const cost = {
    say: ['The cost of the energy is the number of kilowatt-hours used, times the price of one kilowatt-hour.', 'A meter in the home counts the kilowatt-hours. Subtract last month’s reading from this month’s to find how many were used.', ['Three hundred and twenty kilowatt-hours at fifteen cents each costs four thousand eight hundred cents: forty-eight dollars.', 1]],
    draw(r, S) {
      const c = C(), k = S.at(1, 2.5);
      V.head(r, S, 'The cost of electricity', 'Cost = kWh × price');
      const box = (x, y, val, lab, a) => { if (a <= 0) return; r.rr(x, y, 260, 64, 8, { c: c.greyB, w: 2, fill: '#0b0f14', fa: 1, a }); r.txt(String(Math.round(val)).padStart(5, '0'), x + 130, y + 32, { size: 30, align: 'center', c: c.green, a }); r.txt(lab, x + 130, y + 86, { size: 13, sans: true, align: 'center', c: c.greyB, a }); };
      box(100, 160, 14580, 'last month (kWh)', S.at(1, 0.6)); box(100, 290, lerp(14580, 14900, k), 'this month (kWh)', S.at(1, 0.6, 0.6));
      V.eq(r, S, 1, '14\\,900 - 14\\,580 = 320\\ \\text{kWh}', 650, 190, { size: 22 });
      V.eq(r, S, 2, '320 \\times 15 = 4800\\ \\text{cents} = \\$48', 650, 280, { size: 22, c: WL.C.green });
      V.eq(r, S, 0, '\\text{cost} = \\text{energy (kWh)} \\times \\text{price per kWh}', 480, 440, { size: 20 });
    }
  };

  const exam = {
    say: ['An exam-style question. A hairdryer works on a two hundred and thirty volt supply and draws a current of six point zero amps. It is used for fifteen minutes a day for thirty days, and electricity costs twenty cents per kilowatt-hour.', ['Find the power of the hairdryer and the cost of using it. Pause and try.', 6], 'Power: six times two hundred and thirty, one thousand three hundred and eighty watts, or one point three eight kilowatts.', 'Time: fifteen minutes a day for thirty days is seven point five hours. Energy: one point three eight times seven point five, ten point three five kilowatt-hours.', ['Cost: ten point three five times twenty cents: about two hundred and seven cents, or two dollars and seven cents.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'The cost of a hairdryer');
      V.readout(r, 90, 150, [['supply', '230', 'V', c.ink], ['current', '6.0', 'A', c.blue], ['use', '15 min × 30 days', '', c.ink], ['price', '20', 'c per kWh', c.yellow]], { w: 330, a: S.at(0, 0.6) });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 330, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 331, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'P = IV = 6.0 \\times 230 = 1380\\ \\text{W}', 690, 170, { size: 20 });
      V.eq(r, S, 3, 'E = 1.38\\ \\text{kW} \\times 7.5\\ \\text{h} = 10.35\\ \\text{kWh}', 690, 250, { size: 20 });
      V.eq(r, S, 4, '10.35 \\times 20 = 207\\ \\text{cents}', 690, 330, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Electrical power is current times p.d.: P equals I V, in watts.', 'Energy transferred is I V t in joules; for bills, it is measured in kilowatt-hours: kilowatts times hours, where one kilowatt-hour is three point six million joules.', ['The cost is the number of kilowatt-hours times the price of each.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Electrical energy and power');
      V.eq(r, S, 1, 'P = IV', 250, 200, { size: 36, box: [170, 70] });
      V.eq(r, S, 2, 'E = IVt', 650, 200, { size: 36, box: [190, 70], bc: WL.C.green });
      V.eq(r, S, 2, '1\\ \\text{kWh} = 3.6 \\times 10^6\\ \\text{J}', 450, 310, { size: 26 });
      V.eq(r, S, 3, '\\text{cost} = \\text{kWh} \\times \\text{price}', 450, 400, { size: 24, c: WL.C.yellow });
    }
  };

  WL.vizDef('gcse-power-cost', {
    hook: [hook], demo: false,
    plan: ['Power: P = IV', 'Energy: E = IVt', 'The kilowatt-hour', 'Working out the cost'],
    chapters: [['Power and energy', [power]], ['Kilowatt-hours and cost', [kwh, cost]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
