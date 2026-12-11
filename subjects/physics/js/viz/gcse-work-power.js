/* Twistor visual lecture — Cambridge IGCSE 0625 1.7.2 Work, 1.7.4 Power, with efficiency (1.7.3). See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* a staircase of n steps from (x0, y0), each w across and h up; a climber at progress p (0 to 1) */
  const stairs = (r, x0, y0, n, w, h, o = {}) => {
    const c = C(), pts = [[x0 - 60, y0]]; for (let k = 0; k < n; k++) pts.push([x0 + k * w, y0 - k * h], [x0 + k * w, y0 - (k + 1) * h], [x0 + (k + 1) * w, y0 - (k + 1) * h]);
    pts.push([x0 + n * w + 60, y0 - n * h]); r.poly(pts, { c: c.greyB, w: 2, a: o.a });
  };
  const climber = (r, x0, y0, n, w, h, p, col, lab) => {
    const k = Math.min(n - 1, Math.floor(p * n)), f = p * n - k, x = x0 + (k + f) * w, y = y0 - (k + 1) * h - 6 * Math.sin(f * Math.PI);
    V.block(r, x - 12, y - 46, 24, 46, '', { c: col, fill: col, fa: 0.6, rad: 8 }); r.circle(x, y - 56, 9, { c: col, w: 2, fill: col, fa: 0.6 });
    if (lab) r.txt(lab, x, y - 76, { size: 13, sans: true, align: 'center', c: col });
  };

  const hook = {
    say: ['Two students of the same weight, six hundred newtons, climb the same three-metre flight of stairs. One walks, one runs.', 'Both lift the same weight through the same height, so both do the same work and transfer the same energy: eighteen hundred joules.', ['But the runner does it in a third of the time. Doing work faster is what we mean by greater power.', 1]],
    draw(r, S) {
      const c = C(), x0 = 220, y0 = 420, n = 6, w = 60, h = 42;
      V.head(r, S, 'Work and power · 0625 1.7.2, 1.7.4', 'Same work, different power');
      stairs(r, x0, y0, n, w, h);
      const t = S.since(0) % 14, pw = clamp((t - 0.5) / 12), pr = clamp((t - 0.5) / 4);
      climber(r, x0, y0, n, w, h, pw, c.blue, 'walks: 12 s'); climber(r, x0 + 20, y0, n, w, h, pr, c.gold, 'runs: 4 s');
      V.readout(r, PX + 20, 140, [['work done by each', '1800', 'J', c.ink], ['walker’s power', '150', 'W', c.blue], ['runner’s power', '450', 'W', c.gold]], { w: 250, a: S.at(1, 0.6) });
    }
  };

  const work = {
    say: ['Work is done when a force moves something. Work done equals the force times the distance moved in the direction of the force.', ['Push a crate four metres along a floor with a steady fifty newton force. The work done is fifty times four: two hundred joules.', 3], 'On a graph of force against distance, the work done is the area under the line.', ['Work done is energy transferred. Here friction turns those two hundred joules into internal energy of the crate and the floor, which get slightly warmer.', 1]],
    draw(r, S) {
      const c = C(), y = 220, s = 80, d = 4 * ease(clamp(S.since(1) / 4.5)), x = 140 + d * s;
      V.head(r, S, 'Work done', 'W = Fd = ΔE');
      r.line(60, y, 560, y, { c: c.greyB, w: 2 }); for (let xx = 70; xx < 560; xx += 14) r.line(xx, y, xx - 8, y + 9, { c: c.dim, w: 1 });
      V.block(r, x - 40, y - 60, 80, 60, 'crate', { c: c.gold, fill: c.goldE });
      V.force(r, x + 42, y - 30, 1, 0, 60, '50 N', { c: c.red, ly: -14 });
      V.force(r, x - 42, y - 8, -1, 0, 60, 'friction 50 N', { c: c.greyB, lx: -96, ly: -16 });
      if (d > 0.05) { r.arrow(140, y + 30, x, y + 30, { c: c.yellow, w: 2, head: 8 }); r.txt(`d = ${d.toFixed(1)} m`, (140 + x) / 2, y + 48, { size: 14, sans: true, align: 'center', c: c.yellow }); }
      const G = V.graph(r, { x: 620, y: 420, w: 260, h: 200, xr: [0, 5], yr: [0, 60], xt: 1, yt: 20, xl: 'd / m', yl: 'F / N' });
      G.draw(S.at(0, 1)); G.fill(() => 50, 0, 4, { upto: d, c: c.yellow, fa: 0.3, a: S.at(2, 0.6) }); G.curve(() => 50, 0, 4, { upto: Math.max(d, 0.001), c: c.red });
      const a2 = S.at(2, 0.6); if (a2 > 0) G.text('area = 200 J', 0.7, 25, { c: c.yellow, a: a2 });
      V.eq(r, S, 0, 'W = Fd', 300, 360, { size: 32, box: [160, 60] });
      V.eq(r, S, 1, '50 \\times 4.0 = 200\\ \\text{J}', 300, 430, { size: 22 });
    }
  };

  const direction = {
    say: ['Only motion in the direction of the force counts.', 'Lift a twenty newton bag up one point five metres: the force and the motion are both upwards, so the work done is thirty joules, and the bag’s gravitational store gains thirty joules.', ['Now carry the same bag across the room at a steady height. Your upward force is still twenty newtons, but the bag does not move upwards, so that force does no work on it. The bag’s energy does not change.', 1]],
    draw(r, S) {
      const c = C(), floor = 420;
      V.head(r, S, 'Force and direction', 'Distance moved in the direction of the force');
      r.line(60, floor, 900, floor, { c: c.greyB, w: 2 });
      const a1 = S.at(1, 0.6), h = 1.5 * ease(clamp(S.since(1) / 3)), s = 120;
      if (a1 > 0) { V.block(r, 200, floor - 40 - h * s, 60, 40, '20 N', { c: c.blue, fill: c.blueE, a: a1 }); V.force(r, 230, floor - 40 - h * s, 0, -1, 60, 'F = 20 N', { c: c.red, a: a1 }); if (h > 0.05) { r.arrow(300, floor - 20, 300, floor - 20 - h * s, { c: c.yellow, w: 2, head: 8, a: a1 }); r.txt(`${h.toFixed(1)} m up`, 310, floor - 20 - h * s / 2, { size: 14, sans: true, c: c.yellow, a: a1 }); } r.txt('W = 20 × 1.5 = 30 J', 340, 300, { size: 18, sans: true, c: c.green, a: S.at(1, 0.6, 3) }); }
      const a2 = S.at(2, 0.6), dx = 4 * ease(clamp(S.since(2) / 4)), x = 540 + dx * 60;
      if (a2 > 0) { V.block(r, x, floor - 40 - 1.2 * s, 60, 40, '20 N', { c: c.blue, fill: c.blueE, a: a2 }); V.force(r, x + 30, floor - 40 - 1.2 * s, 0, -1, 60, 'F = 20 N', { c: c.red, a: a2 }); r.arrow(540, floor - 40, 540 + dx * 60, floor - 40, { c: c.yellow, w: 2, head: 8, a: a2 }); r.txt('moves sideways', 600, floor - 20, { size: 14, sans: true, c: c.yellow, a: a2 }); r.txt('upward force does no work', 690, 140, { size: 18, sans: true, align: 'center', c: c.green, a: S.at(2, 0.6, 3) }); }
    }
  };

  const power = {
    say: ['Power is the rate of doing work: the energy transferred per second. P equals W over t, or delta E over t.', 'Its unit is the watt. One watt is one joule per second.', ['A six hundred newton student climbs three metres of stairs: eighteen hundred joules of work. Walking, in twelve seconds, that is one hundred and fifty watts. Running, in four seconds, four hundred and fifty watts.', 4], ['Plot energy against time. Each climb is a straight line, and its gradient is the power. The steeper line is the more powerful climb.', 1]],
    draw(r, S) {
      const c = C(), tt = V.clock(S, [[2, 0, 14]], 1.3);
      V.head(r, S, 'Power', 'P = W ÷ t');
      const G = V.graph(r, { x: 100, y: 440, w: 480, h: 260, xr: [0, 14], yr: [0, 2000], xt: 2, yt: 500, xl: 'time / s', yl: 'energy transferred / J' });
      G.draw(S.at(0, 1));
      const Er = (t) => Math.min(1800, 450 * t), Ew = (t) => Math.min(1800, 150 * t);
      if (S.b >= 2) { G.curve(Er, 0, 14, { upto: Math.max(tt, 0.001), c: c.gold }); G.curve(Ew, 0, 14, { upto: Math.max(tt, 0.001), c: c.blue }); G.dot(tt, Er(tt), { c: c.gold }); G.dot(tt, Ew(tt), { c: c.blue }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { G.text('runner: gradient 450 W', 4.3, 1880, { c: c.gold, a: a3 }); G.text('walker: gradient 150 W', 7.2, 700, { c: c.blue, a: a3 }); }
      G.tri(0.5, 225, 3, 1350, { p: S.at(3, 1.2, 1), a: S.at(3, 0.5), run: '2.5 s', rise: '1125 J', cu: c.gold });
      V.eq(r, S, 0, 'P = \\frac{W}{t} = \\frac{\\Delta E}{t}', EQX, 170, { size: 28, box: [240, 80] });
      V.eq(r, S, 1, '1\\ \\text{W} = 1\\ \\text{J/s}', EQX, 260, { size: 24 });
      V.eq(r, S, 2, '\\frac{1800}{12} = 150\\ \\text{W},\\ \\ \\frac{1800}{4} = 450\\ \\text{W}', EQX, 340, { size: 20 });
    }
  };

  const efficiency = {
    say: ['No machine turns all of its input into useful output. Efficiency measures how much of it does.', 'Efficiency equals the useful energy output divided by the total energy input, times one hundred per cent. The same works with powers.', 'An electric motor takes in two hundred watts and puts out one hundred and fifty watts of useful mechanical power. The other fifty watts heat the motor and make sound.', ['Its efficiency is one hundred and fifty over two hundred, times one hundred: seventy-five per cent. Efficiency can never be more than one hundred per cent, because energy is never created.', 1]],
    draw(r, S) {
      const c = C(), x0 = 100, y = 260, W = 3;   /* px per watt */
      V.head(r, S, 'Efficiency', 'How much of the input is useful?');
      const a2 = S.at(2, 0.8);
      if (a2 > 0) {
        const p = ease(a2);
        r.rect(x0, y, 200 * W * p, 46, { fill: c.blue, fa: 0.35, c: c.blue, w: 1.5 }); r.txt('input 200 W', x0, y - 16, { size: 16, sans: true, c: c.blue, a: a2 });
        const a3 = S.at(2, 0.8, 2);
        if (a3 > 0) { r.rect(x0, y + 70, 150 * W * ease(a3), 46, { fill: c.green, fa: 0.45, c: c.green, w: 1.5 }); r.rect(x0 + 150 * W, y + 70, 50 * W * ease(a3), 46, { fill: c.red, fa: 0.45, c: c.red, w: 1.5 }); r.txt('useful 150 W', x0 + 75 * W, y + 93, { size: 16, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('wasted 50 W', x0 + 175 * W, y + 93, { size: 15, sans: true, align: 'center', c: c.ink, a: a3 }); }
      }
      V.eq(r, S, 1, '\\text{efficiency} = \\frac{\\text{useful energy output}}{\\text{total energy input}} \\times 100\\%', 480, 170, { size: 22 });
      V.eq(r, S, 3, '\\frac{150}{200} \\times 100\\% = 75\\%', 480, 430, { size: 26, c: WL.C.green });
    }
  };

  const exam = {
    say: ['An exam-style question. An electric motor lifts a twelve kilogram load through three point zero metres in six point zero seconds. The motor’s input power is one hundred watts.', ['Find the work done on the load, the useful power output, and the efficiency. Pause and try.', 6], 'Work done on the load equals its gain in gravitational potential energy: twelve times nine point eight times three, three hundred and fifty-three joules.', 'Useful power: three hundred and fifty-three joules in six seconds, about fifty-nine watts.', ['Efficiency: fifty-nine over one hundred, times one hundred per cent, about fifty-nine per cent. The rest heats the motor and the surroundings.', 1]],
    draw(r, S) {
      const c = C(), floor = 430, s = 70;
      V.head(r, S, 'Exam practice', 'A motor lifts a load');
      r.line(60, floor, 360, floor, { c: c.greyB, w: 2 }); r.line(120, 110, 320, 110, { c: c.greyB, w: 4 });
      V.block(r, 250, 112, 54, 40, 'motor', { c: c.greyB, fill: '#2a2f38', size: 13 });
      const h = 3 * ease(clamp((S.w % 8) / 6)), yb = floor - 40 - h * s;
      r.line(277, 152, 277, yb, { c: c.greyB, w: 1.5 }); V.block(r, 247, yb, 60, 40, '12 kg', { c: c.gold, fill: c.goldE });
      r.arrow(200, floor, 200, floor - 3 * s, { c: c.yellow, w: 1.5, head: 8, both: true }); r.txt('3.0 m', 190, floor - 1.5 * s, { size: 14, sans: true, align: 'right', c: c.yellow });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'W = mg\\Delta h = 12 \\times 9.8 \\times 3.0 = 353\\ \\text{J}', 650, 170, { size: 20 });
      V.eq(r, S, 3, 'P = \\frac{353}{6.0} = 59\\ \\text{W}', 650, 250, { size: 24 });
      V.eq(r, S, 4, '\\frac{59}{100} \\times 100\\% = 59\\%', 650, 340, { size: 24, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Work done is force times the distance moved in the direction of the force, and it equals the energy transferred.', 'Power is the rate of transfer: work or energy divided by time, in watts.', ['Efficiency is useful output over total input, times one hundred per cent, for energy or for power.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Work, power, efficiency');
      V.eq(r, S, 1, 'W = Fd = \\Delta E', 480, 180, { size: 32, box: [280, 64] });
      V.eq(r, S, 2, 'P = \\frac{W}{t} = \\frac{\\Delta E}{t}', 480, 280, { size: 30, box: [260, 84] });
      V.eq(r, S, 3, '\\text{efficiency} = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\%', 480, 390, { size: 24, c: WL.C.green });
    }
  };

  WL.vizDef('gcse-work-power', {
    hook: [hook], demo: false,
    plan: ['Work done: W = Fd', 'Why only motion along the force counts', 'Power: P = W ÷ t', 'Efficiency'],
    chapters: [['Work done', [work, direction]], ['Power', [power]], ['Efficiency', [efficiency]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
