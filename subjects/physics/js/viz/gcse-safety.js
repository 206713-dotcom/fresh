/* Twistor visual lecture — Cambridge IGCSE 0625 4.4 Electrical safety. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;
  const BROWN = '#a0522d', BLUEW = '#3b7dd8', GY = '#7ac943';

  /* a three-core cable with live (brown), neutral (blue) and earth (green and yellow) */
  const cores = (r, x1, x2, y, o = {}) => {
    const a = o.a == null ? 1 : o.a, sp = o.sp || 9, show = o.show || [1, 1, 1];
    [[BROWN, -sp], [BLUEW, 0], [GY, sp]].forEach(([col, dy], i) => {
      const ai = a * show[i]; if (ai <= 0) return;
      if (i === 0 && o.gap) { r.line(x1, y + dy, o.gap[0], y + dy, { c: col, w: 5, a: ai }); r.line(o.gap[1], y + dy, x2, y + dy, { c: col, w: 5, a: ai }); }
      else r.line(x1, y + dy, x2, y + dy, { c: col, w: 5, a: ai });
    });
  };

  const hook = {
    say: ['Mains electricity can kill. The supply in the home is about two hundred and thirty volts, and a current of a few tenths of an amp through the heart can be fatal.', 'Yet we plug in kettles, heaters and hairdryers every day without thinking about it.', ['That is because every plug, cable and appliance is built with layers of protection. This lecture is about the hazards, and the features that protect us from them.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Electrical safety · 0625 4.4', 'Living safely with 230 volts');
      [['damaged insulation', 0], ['overheated cables', 1], ['damp conditions', 2], ['overloaded sockets', 3]].forEach(([n, i]) => { const a = S.at(i < 2 ? 0 : 1, 0.6, (i % 2) * 0.8); if (a <= 0) return; const x = 130 + (i % 2) * 380, y = 180 + Math.floor(i / 2) * 140; r.rr(x, y, 320, 90, 12, { c: c.red, w: 2, fill: '#1a0f10', fa: 0.9, a }); r.poly([[x + 40, y + 20], [x + 20, y + 70], [x + 60, y + 70]], { c: c.yellow, w: 2, close: true, a }); r.txt('!', x + 40, y + 55, { size: 20, align: 'center', c: c.yellow, a }); r.txt(n, x + 190, y + 46, { size: 17, sans: true, align: 'center', c: c.ink, a }); });
    }
  };

  const plug = {
    say: ['A mains cable has three wires. The live wire, brown, carries the alternating p.d. The neutral wire, blue, completes the circuit and stays close to zero volts.', 'The earth wire, green and yellow, is a safety wire. Normally no current flows in it.', ['The switch must be in the live wire, so that when the appliance is switched off, no part of it is still connected to the live supply.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Live, neutral and earth', 'Three wires, three jobs');
      const a0 = S.at(0, 0.6), a1 = S.at(1, 0.6), a2 = S.at(2, 0.6), y = 290, sp = 18;
      cores(r, 130, 470, y, { sp, show: [1, 1, a1], gap: a2 > 0 ? [250, 320] : null, a: a0 });
      [['live', BROWN, -sp, a0], ['neutral', BLUEW, 0, a0], ['earth', GY, sp, a1]].forEach(([n, col, dy, a]) => { if (a > 0) r.txt(n, 120, y + dy, { size: 14, sans: true, align: 'right', c: col, a }); });
      r.rr(470, 220, 170, 140, 16, { c: c.greyB, w: 2, fill: '#3a414b', fa: 0.8, a: a0 }); r.txt('heater', 555, 345, { size: 13, sans: true, align: 'center', c: c.greyB, a: a0 });
      [0, 1, 2].forEach((k) => r.line(500, 250 + k * 22, 610, 250 + k * 22, { c: S.b >= 2 ? c.greyD : c.orange, w: 3, a: a0 }));
      if (a0 > 0) { r.txt('live: alternating p.d., about 230 V', 680, 200, { size: 15, sans: true, c: BROWN, a: a0 }); r.txt('neutral: completes the circuit, about 0 V', 680, 230, { size: 15, sans: true, c: BLUEW, a: S.at(0, 0.6, 1.5) }); }
      if (a1 > 0) r.txt('earth: safety wire to the case', 680, 260, { size: 15, sans: true, c: GY, a: a1 });
      if (a2 > 0) {
        V.comp(r, 'switch', 250, y - sp, 320, y - sp, { a: a2, c: c.yellow }); r.txt('switch off', 285, y - sp - 34, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 });
        r.txt('heater cut off from the live wire: 0 V, safe', 455, 395, { size: 14, sans: true, align: 'center', c: c.green, a: a2 });
        r.rr(670, 300, 250, 92, 10, { c: c.red, w: 1.5, fill: '#1a0f10', fa: 0.9, a: a2 }); r.txt('switch in the neutral instead?', 795, 326, { size: 14, sans: true, align: 'center', c: c.red, a: a2 }); r.txt('heater off, but still at 230 V:', 795, 350, { size: 13, sans: true, align: 'center', c: c.greyB, a: a2 }); r.txt('touching a fault could kill', 795, 370, { size: 13, sans: true, align: 'center', c: c.greyB, a: a2 });
      }
    }
  };

  const fuse = {
    say: ['A fuse is a short, thin wire in a holder, connected in the live wire. If the current becomes larger than its rating, the fuse wire heats up and melts, breaking the circuit.', ['That protects the cable from overheating and catching fire if a fault makes too much current flow.', 3], 'Choose a fuse rated a little above the normal current. A two thousand three hundred watt kettle on two hundred and thirty volts draws ten amps, so it needs a thirteen amp fuse: a three amp fuse would blow at once, while a thirty amp fuse would let a dangerous current through.', ['A trip switch, or circuit breaker, does the same job without melting: it switches off automatically when the current is too large, and can simply be reset.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, Ic = S.b >= 1 && S.b < 2 ? lerp(10, 25, clamp(S.since(1) / 3)) : 10, melt = Ic > 13 ? clamp((Ic - 13) / 6) : 0, blown = melt >= 1;
      V.head(r, S, 'Fuses and trip switches', 'Breaking the circuit when the current is too large');
      r.rect(260, 200, 200, 50, { c: c.greyB, w: 2, fill: '#1f242c', fa: 1 }); r.rect(230, 210, 30, 30, { c: c.greyB, w: 2, fill: '#4a515c', fa: 1 }); r.rect(460, 210, 30, 30, { c: c.greyB, w: 2, fill: '#4a515c', fa: 1 });
      if (!blown) r.line(260, 225, 460, 225, { c: melt > 0 ? c.orange : c.greyB, w: 2.5 }); else { r.line(260, 225, 345, 225 + 8, { c: c.dim, w: 2.5 }); r.line(375, 225 + 8, 460, 225, { c: c.dim, w: 2.5 }); }
      if (melt > 0 && !blown) r.glow(360, 225, 40, c.orange, 0.6 * melt);
      r.line(120, 225, 230, 225, { c: BROWN, w: 5 }); r.line(490, 225, 600, 225, { c: BROWN, w: 5 });
      if (!blown) V.flow(r, [[120, 225], [600, 225]], t, { speed: 20 + 8 * Ic, gap: 18 });
      V.readout(r, 650, 180, [['current', `${Ic.toFixed(1)} A`, '', Ic > 13 ? c.red : c.blue], ['fuse rating', '13 A', '', c.ink]], { w: 240, a: S.at(0, 0.6) });
      if (blown) r.txt('fault: fuse blown, circuit broken', 360, 300, { size: 16, sans: true, align: 'center', c: c.red }); else if (S.b >= 2) r.txt('new 13 A fuse, normal current 10 A', 360, 300, { size: 15, sans: true, align: 'center', c: c.greyB });
      V.eq(r, S, 2, 'I = \\frac{P}{V} = \\frac{2300}{230} = 10\\ \\text{A} \\Rightarrow 13\\ \\text{A fuse}', 480, 360, { size: 22 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('trip switch: switches off, then resets', 480, 430, { size: 16, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  const earth = {
    say: ['Suppose a fault inside a metal kettle lets the live wire touch the metal case. The whole case is now at two hundred and thirty volts, ready to give a fatal shock.', ['But the case is connected to the earth wire. A large current flows straight from the live wire, through the case and the earth wire, to the ground.', 3], 'That large current blows the fuse, or trips the circuit breaker, cutting off the live supply. The case is safe again.', ['Some appliances have plastic cases instead: they are double insulated, and need no earth wire, because no metal part you can touch can become live. The fuse still protects their cable.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, fault = S.b >= 0 && S.at(0, 0.4, 2) > 0.5, flowE = S.b >= 1 && S.b < 2, blown = S.b >= 2;
      V.head(r, S, 'Earthing', 'Why the metal case is connected to earth');
      r.rr(420, 170, 200, 200, 30, { c: c.greyB, w: 3, fill: '#5d646f', fa: fault && !blown ? 0.9 : 0.6 }); r.txt('metal case', 520, 390, { size: 14, sans: true, align: 'center', c: c.greyB });
      r.line(120, 230, 300, 230, { c: BROWN, w: 5 }); r.line(120, 270, 430, 270, { c: BLUEW, w: 5 }); r.line(120, 310, 400, 310, { c: GY, w: 5 }); r.line(400, 310, 430, 300, { c: GY, w: 5 });
      r.rect(220, 220, 50, 20, { c: c.greyB, w: 1.5, fill: blown ? '#3a1010' : '#1f242c', fa: 1 }); r.txt('fuse', 245, 205, { size: 12, sans: true, align: 'center', c: c.greyB });
      if (!blown) r.line(300, 230, 430, 230, { c: BROWN, w: 5 });
      if (fault && !blown) { r.line(430, 230, 470, 200, { c: c.red, w: 3 }); r.glow(470, 200, 18, c.red, 0.6); r.txt('fault', 480, 190, { size: 13, sans: true, c: c.red }); }
      if (flowE) V.flow(r, [[120, 230], [430, 230], [470, 200], [520, 280], [430, 300], [400, 310], [120, 310]], t, { speed: 140, gap: 16, c: c.red });
      r.line(120, 310, 90, 310, { c: GY, w: 5 }); r.line(90, 310, 90, 380, { c: GY, w: 3 }); [0, 1, 2].forEach((k) => r.line(70 + k * 6, 380 + k * 8, 110 - k * 6, 380 + k * 8, { c: GY, w: 2 })); r.txt('earth', 90, 420, { size: 12, sans: true, align: 'center', c: GY });
      if (blown) r.txt('fuse blown: case safe', 720, 260, { size: 17, sans: true, align: 'center', c: c.green });
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.rr(680, 300, 220, 120, 30, { c: c.ink, w: 2, fill: '#2a3a4a', fa: 0.9, a: a3 }); r.txt('plastic case', 790, 345, { size: 15, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('double insulated: no earth wire', 790, 372, { size: 13, sans: true, align: 'center', c: c.greyB, a: a3 }); r.rect(770, 395, 40, 18, { c: c.ink, w: 1.5, a: a3 }); r.rect(776, 399, 28, 10, { c: c.ink, w: 1.5, a: a3 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A two point zero kilowatt heater is connected to a two hundred and thirty volt supply. Fuses of three, five and thirteen amps are available.', ['Which fuse should be used? And explain why the heater’s metal case is connected to the earth wire. Pause and try.', 6], 'The current is P over V: two thousand over two hundred and thirty, about eight point seven amps. The fuse must be rated a little above this: thirteen amps. Three or five amps would blow as soon as it was switched on.', ['If the live wire touched the case, a large current would flow through the earth wire to the ground, blowing the fuse and disconnecting the live supply, so that nobody touching the case gets a shock.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Choosing a fuse');
      [[3, 200], [5, 330], [13, 460]].forEach(([n, x]) => { r.rr(x, 190, 90, 36, 18, { c: n === 13 && S.b >= 2 ? c.green : c.greyB, w: 2, fill: '#1f242c', fa: 1 }); r.txt(`${n} A`, x + 45, 208, { size: 16, sans: true, align: 'center', c: n === 13 && S.b >= 2 ? c.green : c.ink }); });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'I = \\frac{2000}{230} = 8.7\\ \\text{A} \\Rightarrow 13\\ \\text{A}', 400, 300, { size: 24 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('fault → large current to earth → fuse blows', 400, 390, { size: 16, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Hazards include damaged insulation, overheated cables, damp conditions and overloaded sockets.', 'Live is brown, neutral blue, earth green and yellow. Switches and fuses go in the live wire. A fuse or trip switch cuts the supply when the current is too large; choose a rating just above the normal current.', ['A metal case is earthed so that a fault blows the fuse; a double-insulated appliance needs no earth.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Electrical safety');
      cores(r, 180, 560, 210, { a: S.at(2, 0.6), sp: 16 });
      const a2 = S.at(2, 0.6); if (a2 > 0) [['live (brown): switch and fuse here', BROWN], ['neutral (blue)', BLUEW], ['earth (green/yellow)', GY]].forEach(([n, col], i) => r.txt(n, 580, 194 + i * 16, { size: 13, sans: true, c: col, a: a2 }));
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('hazards: damaged insulation · overheating · damp · overloading', 480, 140, { size: 15, sans: true, align: 'center', c: c.red, a: a1 });
      V.eq(r, S, 2, '\\text{fuse rating} > I = \\frac{P}{V}', 320, 320, { size: 24 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('earthed metal case · or double insulation', 480, 410, { size: 16, sans: true, align: 'center', c: c.green, a: a3 });
    }
  };

  WL.vizDef('gcse-safety', {
    hook: [hook], demo: false,
    plan: ['Live, neutral and earth wires', 'Fuses and trip switches', 'Earthing and double insulation'],
    chapters: [['The three wires', [plug]], ['Fuses and trip switches', [fuse]], ['Earthing', [earth]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
