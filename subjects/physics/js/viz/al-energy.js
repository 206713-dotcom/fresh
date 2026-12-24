/* Twistor visual lecture — Cambridge 9702 5: work, energy, power; derivations of ΔEp = mgΔh, Ek = ½mv², P = Fv; efficiency. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const g = 9.81;

  /* a frictionless coaster: track height h(x) = 10(1 + cos 2πx/40) m; integrate ẍ(1 + h'²) + h'h''ẋ² = −gh' once, then loop */
  const Lx = 40, hf = (x) => 10 * (1 + Math.cos((2 * Math.PI * x) / Lx)), k0 = (2 * Math.PI) / Lx, h1 = (x) => -10 * k0 * Math.sin(k0 * x), h2 = (x) => -10 * k0 * k0 * Math.cos(k0 * x);
  const acc = (x, v) => -(g * h1(x) + h1(x) * h2(x) * v * v) / (1 + h1(x) ** 2);
  const TRACK = (() => {
    let x = 2.5, v = 0, t = 0, turns = 0, pv = 0; const dt = 1 / 200, out = [[0, x, v]];
    while (t < 60) {
      const k1x = v, k1v = acc(x, v), k2x = v + (dt / 2) * k1v, k2v = acc(x + (dt / 2) * k1x, k2x), k3x = v + (dt / 2) * k2v, k3v = acc(x + (dt / 2) * k2x, k3x), k4x = v + dt * k3v, k4v = acc(x + dt * k3x, k4x);
      x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x); v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v); t += dt; out.push([t, x, v]);
      if (pv < 0 && v >= 0) { turns++; break; } pv = v;
    }
    return out;
  })();
  const PER = TRACK[TRACK.length - 1][0];
  const at = (t) => { const tt = ((t % PER) + PER) % PER, i = Math.min(Math.floor(tt * 200), TRACK.length - 1); return TRACK[i]; };

  const hook = {
    say: ['A roller-coaster car starts from rest near the top of a twenty-metre drop. As it falls, its gravitational potential energy turns into kinetic energy, and back again as it climbs.', ['With no friction, the total never changes: the yellow bar stays exactly the same height. Energy is transferred from store to store, but it is conserved. This lecture is about how forces transfer energy: work, and how quickly they do it: power.', 1]],
    draw(r, S) {
      const c = C(), m = 500, X = (x) => 80 + x * 13.5, Y = (h) => 400 - h * 12.5, [, x, v] = at(S.w * 1.6), h = hf(x);
      V.head(r, S, 'Work, energy and power · 9702 5', 'A roller coaster');
      const pts = []; for (let i = 0; i <= 160; i++) { const xx = (Lx * i) / 160; pts.push([X(xx), Y(hf(xx))]); } r.poly(pts, { c: c.greyB, w: 3 });
      const sl = (-12.5 * h1(x)) / 13.5, nl = Math.hypot(sl, 1); r.circle(X(x) + (13 * sl) / nl, Y(h) - 13 / nl, 12, { fill: c.red, fa: 0.8, c: c.red, w: 2 });   /* on the track: offset along its upward normal */
      const Ep = (m * g * h) / 1000, Ek = (0.5 * m * v * v * (1 + h1(x) ** 2)) / 1000;
      V.bars(r, 680, 400, [['Ep', Ep, c.blue], ['Ek', Ek, c.green], ['total', Ep + Ek, c.yellow]], { max: 100, h: 220, bw: 46, gap: 22, fmt: (q) => `${q.toFixed(1)} kJ` });
      r.txt('500 kg car, no friction', 760, 450, { size: 13, sans: true, align: 'center', c: c.greyB });
    }
  };

  /* work: a 50 N pull at 30° to the floor drags a box 4.0 m */
  const work = {
    say: ['Work is done when a force moves its point of application. The work done is the force times the displacement in the direction of the force.', 'Pull a box with fifty newtons at thirty degrees above the floor. Only the component along the motion, fifty cos thirty, forty-three newtons, does work. Over four metres: a hundred and seventy-three joules, the area under the force–displacement graph.', ['The vertical component, the weight and the normal reaction are all at right angles to the motion: they do no work at all.', 1]],
    draw(r, S) {
      const c = C(), th = Math.PI / 6, F = 50, sm = S.b >= 1 ? 4 * clamp(S.since(1) / 5) : 0, x0 = 100 + sm * 60, fl = 330, Fp = F * Math.cos(th), k = 2;
      V.head(r, S, 'Work done', 'Force × displacement in its direction');
      r.line(60, fl, 600, fl, { c: c.greyB, w: 2 }); r.rect(x0, fl - 60, 90, 60, { fill: c.goldE, fa: 0.6, c: c.gold, w: 2 });
      const P = [x0 + 90, fl - 40]; r.line(P[0], P[1], P[0] + 130 * Math.cos(th), P[1] - 130 * Math.sin(th), { c: c.greyB, w: 1.5 });
      r.arrow(P[0], P[1], P[0] + F * k * Math.cos(th), P[1] - F * k * Math.sin(th), { c: c.red, w: 4, head: 13 }); r.txt('50 N', P[0] + F * k * Math.cos(th) + 12, P[1] - F * k * Math.sin(th) - 12, { size: 14, sans: true, c: c.red });
      const a0 = S.at(1, 0.6); if (a0 > 0) { r.arrow(P[0], P[1] + 22, P[0] + Fp * k, P[1] + 22, { c: c.green, w: 3, head: 11, a: a0 }); r.txt('F cos 30°', P[0] + Fp * k + 8, P[1] + 22, { size: 13, sans: true, c: c.green, a: a0 }); r.arrow(P[0] - 14, P[1], P[0] - 14, P[1] - F * k * Math.sin(th), { c: c.greyB, w: 2.5, head: 10, a: a0 }); r.txt('F sin 30°', P[0] - 14, P[1] - 64, { size: 12, sans: true, align: 'center', c: c.greyB, a: a0 }); }
      r.arrow(100, fl + 40, x0, fl + 40, { c: c.yellow, w: 1.5, head: 8, a: sm > 0.2 ? 1 : 0 }); r.txt(`s = ${sm.toFixed(1)} m`, 100 + (x0 - 100) / 2, fl + 58, { size: 13, sans: true, align: 'center', c: c.yellow, a: sm > 0.2 ? 1 : 0 });
      const a2 = S.at(2, 0.6); if (a2 > 0) { V.force(r, x0 + 55, fl - 30, 0, 1, 50, 'W', { c: c.red, size: 13, a: a2, w: 2.5 }); V.force(r, x0 + 16, fl - 60, 0, -1, 50, 'R', { c: c.blueA, size: 13, a: a2, w: 2.5, align: 'right', lx: -10 }); r.txt('⊥ to the motion: no work', x0 + 45, fl + 92, { size: 13, sans: true, align: 'center', c: c.greyB, a: a2 }); }
      const G = V.graph(r, { x: 660, y: 420, w: 240, h: 160, xr: [0, 4], yr: [0, 60], xt: 1, yt: 20, xl: 's / m', yl: 'F cos θ / N', grid: true }); G.draw(S.at(0, 0.8));
      if (a0 > 0) { G.fill(() => Fp, 0, 4, { upto: sm, c: c.yellow, fa: 0.3, a: a0 }); G.curve(() => Fp, 0, 4, { upto: sm, c: c.green, w: 2.5, a: a0 }); r.txt(`W = ${(Fp * sm).toFixed(0)} J`, G.X(2), G.Y(25), { size: 16, sans: true, align: 'center', c: c.ink, a: a0 }); }
      V.eq(r, S, 0, 'W = F s \\cos\\theta', 760, 160, { size: 24 });
    }
  };

  /* ΔEp = mgΔh: a 20 kg crate lifted at constant speed, so the pull equals the weight */
  const ep = {
    say: ['Where does the formula for gravitational potential energy come from? Lift a twenty kilogram crate at constant speed. With no acceleration, the upward pull equals the weight, m g.', 'The work done by the pull is force times distance: m g times delta h. That work is stored as gravitational potential energy. Lift it five metres: about nine hundred and eighty joules.', ['Hidden assumption: g is constant over the height. That is excellent near the Earth’s surface, but for a satellite we will need the full gravitational field.', 1]],
    draw(r, S) {
      const c = C(), m = 20, ppm = 44, hm = S.b >= 1 ? 5 * ease(clamp(S.since(1) / 4)) : 0, floor = 430, cy = floor - 50 - hm * ppm, X = 200;
      V.head(r, S, 'Gravitational potential energy', 'Deriving ΔEp = mgΔh');
      r.line(80, floor, 380, floor, { c: c.greyB, w: 2 }); r.line(120, 110, 300, 110, { c: c.greyB, w: 4 }); r.line(X, 110, X, cy, { c: c.greyB, w: 1.5 });
      r.rect(X - 32, cy, 64, 50, { fill: c.goldE, fa: 0.6, c: c.gold, w: 2 }); r.txt('20 kg', X, cy + 25, { size: 13, sans: true, align: 'center', c: c.ink });
      V.force(r, X + 44, cy + 25, 0, -1, 60, 'pull = mg', { c: c.green, size: 13, w: 3 }); V.force(r, X - 44, cy + 25, 0, 1, 60, 'mg', { c: c.red, size: 13, w: 3, align: 'right', lx: -10 });
      if (hm > 0.05) { r.arrow(320, floor, 320, floor - hm * ppm, { c: c.yellow, w: 1.5, head: 8 }); r.txt(`Δh = ${hm.toFixed(1)} m`, 330, floor - (hm * ppm) / 2, { size: 13, sans: true, c: c.yellow }); }
      const G = V.graph(r, { x: 560, y: 420, w: 320, h: 190, xr: [0, 5], yr: [0, 250], xt: 1, yt: 50, xl: 'h / m', yl: 'F / N', grid: true }); G.draw(S.at(0, 0.8));
      const a1 = S.at(1, 0.6); if (a1 > 0) { G.fill(() => m * g, 0, 5, { upto: hm, c: c.blue, fa: 0.3, a: a1 }); G.curve(() => m * g, 0, 5, { c: c.green, w: 2.5, a: a1 }); r.txt(`area = ${(m * g * hm).toFixed(0)} J`, G.X(2.5), G.Y(100), { size: 16, sans: true, align: 'center', c: c.ink, a: a1 }); r.txt('mg = 196 N', G.X(4.9), G.Y(196) - 14, { size: 12, sans: true, align: 'right', c: c.green, a: a1 }); }
      V.eq(r, S, 1, 'W = Fs = mg\\,\\Delta h', 720, 160, { size: 24, c: WL.C.yellow });
    }
  };

  /* Ek = ½mv²: a 2.0 kg trolley from rest under a constant 10 N resultant force */
  const ek = {
    say: ['Now kinetic energy. A resultant force F acts on a mass m, initially at rest, and accelerates it over a distance s.', 'The work done is F s. Newton’s second law says F equals m a, and for constant acceleration from rest, v squared equals two a s, so s is v squared over two a.', ['Multiply: F s equals m a times v squared over two a, which is one half m v squared. Watch the two readouts: the work done and one half m v squared rise together, joule for joule.', 1]],
    draw(r, S) {
      const c = C(), m = 2, F = 10, a = F / m, t = S.b >= 1 ? Math.min(S.since(1) * 0.5, 2) : 0, v = a * t, s = 0.5 * a * t * t, X = 120 + s * 30, ty = 250;
      V.head(r, S, 'Kinetic energy', 'Deriving Ek = ½mv²');
      r.line(80, ty, 520, ty, { c: c.greyB, w: 2 }); r.rr(X - 34, ty - 34, 68, 26, 6, { fill: c.blue, fa: 0.55, c: c.blue, w: 2 }); r.circle(X - 18, ty - 4, 6, { c: c.ink, w: 1.5, fill: '#111', fa: 1 }); r.circle(X + 18, ty - 4, 6, { c: c.ink, w: 1.5, fill: '#111', fa: 1 }); r.txt('2.0 kg', X, ty - 21, { size: 12, sans: true, align: 'center', c: c.ink });
      V.force(r, X + 36, ty - 21, 1, 0, 50, '10 N', { c: c.red, size: 13, w: 3 });
      const G = V.graph(r, { x: 100, y: 440, w: 300, h: 130, xr: [0, 2], yr: [0, 12], xt: 0.5, yt: 5, xl: 't / s', yl: 'v / m s⁻¹', grid: true }); G.draw(S.at(0, 0.8));
      if (t > 0) { G.fill((x) => a * x, 0, 2, { upto: t, c: c.yellow, fa: 0.3 }); G.curve((x) => a * x, 0, 2, { upto: t, c: c.blue, w: 2.5 }); r.txt(`area = s = ${s.toFixed(1)} m`, G.X(1.3), G.Y(2.2), { size: 12, sans: true, align: 'center', c: c.ink }); }
      V.readout(r, 600, 140, [['v', v.toFixed(1), 'm/s'], ['s', s.toFixed(1), 'm'], ['work F s', (F * s).toFixed(0), 'J', c.yellow], ['½ m v²', (0.5 * m * v * v).toFixed(0), 'J', c.green]], { w: 220, a: S.at(1, 0.6) });
      V.eq(r, S, 1, 'v^{2} = 2as \\Rightarrow s = \\frac{v^{2}}{2a}', 710, 310, { size: 20 });
      V.eq(r, S, 2, 'Fs = ma\\cdot\\frac{v^{2}}{2a} = \\tfrac{1}{2}mv^{2}', 710, 380, { size: 22, c: WL.C.yellow });
    }
  };

  /* P = Fv: a car at a steady 25 m/s against 600 N of resistance; each second the force does F × v of work */
  const power = {
    say: ['Power is the rate of doing work: P equals W over t, measured in watts, joules per second.', 'A car cruises at a steady twenty-five metres per second. To keep going, its driving force must balance the six hundred newtons of air resistance and friction. Every second it moves twenty-five metres, so every second the driving force does six hundred times twenty-five joules of work.', ['That is the derivation: P equals F s over t, and s over t is the velocity, so P equals F v. Here, fifteen kilowatts.', 1]],
    draw(r, S) {
      const c = C(), v = 25, ppm = 3.2, vpx = v * ppm, road = 300, t = S.w % 7.2, cx = 180 + vpx * t;
      V.head(r, S, 'Power', 'P = W / t = Fv');
      r.line(60, road, 900, road, { c: c.greyB, w: 2 });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) for (let k = 0; k < Math.floor(t); k++) { const x1 = 180 + vpx * k; r.rect(x1 + 1, road + 8, vpx - 2, 26, { fill: k % 2 ? c.yellow : c.gold, fa: 0.35, stroke: false, a: a1 }); r.txt('15 kJ', x1 + vpx / 2, road + 21, { size: 12, sans: true, align: 'center', c: c.ink, a: a1 }); }
      if (a1 > 0) r.txt('work done by the driving force in each second', 480, road + 54, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 });
      r.rr(cx - 50, road - 34, 100, 26, 8, { fill: c.red, fa: 0.6, c: c.red, w: 2 }); r.rr(cx - 26, road - 52, 52, 20, 6, { fill: c.red, fa: 0.35, c: c.red, w: 1.5 }); r.circle(cx - 30, road - 6, 8, { fill: '#111', fa: 1, c: c.ink, w: 1.5 }); r.circle(cx + 30, road - 6, 8, { fill: '#111', fa: 1, c: c.ink, w: 1.5 });
      V.force(r, cx + 52, road - 21, 1, 0, 48, 'F = 600 N', { c: c.green, size: 12, w: 3, align: 'center', lx: -24, ly: -16 }); V.force(r, cx - 52, road - 21, -1, 0, 48, 'resistance', { c: c.red, size: 12, w: 3, align: 'center', lx: 24, ly: -16 });
      V.readout(r, 650, 120, [['F', '600', 'N', c.green], ['v', '25', 'm/s'], ['P = Fv', '15.0', 'kW', c.yellow]], { w: 220, a: S.at(0, 0.6, 1) });
      V.eq(r, S, 0, 'P = \\frac{W}{t}', 230, 160, { size: 26 });
      V.eq(r, S, 2, 'P = \\frac{Fs}{t} = Fv', 440, 160, { size: 26, c: WL.C.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('F is the driving force; at steady speed it equals the resistance', 480, 420, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* efficiency: a Sankey diagram, 200 J in, 150 J useful, 50 J wasted */
  const efficiency = {
    say: ['No machine transfers all its input energy usefully. An electric motor takes in two hundred joules: one hundred and fifty become useful kinetic energy, and fifty are transferred to the surroundings as thermal energy and sound.', 'Energy is still conserved: the input equals the useful output plus the waste. Efficiency is the useful energy output divided by the total energy input: here seventy-five per cent.', ['The same ratio works with power: useful power output over total power input.', 1]],
    draw(r, S) {
      const c = C(), y0 = 210, sc = 0.5, cxr = 440, p = ease(clamp(S.since(0) / 2));
      V.head(r, S, 'Efficiency', 'Useful out ÷ total in');
      const xe = lerp(120, 440, p); r.rect(120, y0, xe - 120, 200 * sc, { fill: c.blue, fa: 0.5, stroke: false }); r.txt('input 200 J', 130, y0 + 50, { size: 15, sans: true, c: c.ink });
      if (p >= 1) {
        const q = ease(clamp(S.since(0) / 1.5 - 1.3)), xu = lerp(440, 800, q);
        r.rect(440, y0, xu - 440, 150 * sc, { fill: c.green, fa: 0.5, stroke: false }); if (q > 0.95) r.poly([[800, y0 - 12], [840, y0 + 37.5], [800, y0 + 87]], { fill: c.green, fa: 0.5, close: true, stroke: false }); r.txt('useful 150 J', 620, y0 + 38, { size: 15, sans: true, align: 'center', c: c.ink, a: q });
        const C0 = [cxr, y0 + 100 + 60], inner = [], outer = []; for (let i = 0; i <= 20; i++) { const an = -Math.PI / 2 + (Math.PI / 2) * (i / 20); inner.push([C0[0] + 60 * Math.cos(an), C0[1] + 60 * Math.sin(an)]); outer.push([C0[0] + 85 * Math.cos(an), C0[1] + 85 * Math.sin(an)]); }
        r.poly([...outer, [cxr + 85, 400], [cxr + 60, 400], ...inner.reverse()], { fill: c.red, fa: 0.5 * q, close: true, stroke: false }); r.poly([[cxr + 50, 400], [cxr + 72.5, 440], [cxr + 95, 400]], { fill: c.red, fa: 0.5 * q, close: true, stroke: false }); r.txt('wasted 50 J (thermal, sound)', cxr + 110, 410, { size: 14, sans: true, c: c.red, a: q });
      }
      V.eq(r, S, 1, '\\text{efficiency} = \\frac{\\text{useful output}}{\\text{total input}} \\times 100\\% = \\frac{150}{200} = 75\\%', 480, 150, { size: 20 });
    }
  };

  const exam = {
    say: ['An exam-style question. An electric crane lifts a load of mass five hundred kilograms through twelve metres, at constant speed, in twenty seconds. The electrical power input is four point zero kilowatts.', ['Calculate the useful power output and the efficiency. Pause and try.', 6], 'Useful work: the gain in potential energy, m g delta h: five hundred times nine point eight one times twelve, fifty-nine thousand joules. In twenty seconds: two point nine four kilowatts.', ['Efficiency: two point nine four over four point zero, seventy-four per cent.', 1]],
    draw(r, S) {
      const c = C(), hm = S.b >= 2 ? 12 * clamp(S.since(2) / 6) : 0, base = 430, ly = base - 40 - hm * 18;
      V.head(r, S, 'Exam practice', 'A crane lifting a load');
      r.line(80, base, 420, base, { c: c.greyB, w: 2 }); r.rect(110, 150, 24, base - 150, { c: c.gold, w: 2, fill: c.goldE, fa: 0.4 }); r.line(110, 150, 340, 150, { c: c.gold, w: 6 }); r.line(300, 150, 300, ly, { c: c.greyB, w: 1.5 });
      r.rect(276, ly, 48, 40, { fill: c.greyD, fa: 1, c: c.greyB, w: 2 }); r.txt('500 kg', 300, ly + 20, { size: 12, sans: true, align: 'center', c: c.ink });
      r.txt('12 m in 20 s, constant speed;  input 4.0 kW', 660, 190, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(600, 130, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 626, 131, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'P_{\\text{out}} = \\frac{mg\\Delta h}{t} = \\frac{500 \\times 9.81 \\times 12}{20} = 2.94\\ \\text{kW}', 660, 265, { size: 18 });
      V.eq(r, S, 3, '\\text{efficiency} = \\frac{2.94}{4.0} = 74\\%', 660, 350, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Work is force times displacement in the direction of the force. Lifting at constant speed gives delta E p equals m g delta h; accelerating from rest gives E k equals one half m v squared.', 'Power is the rate of doing work: P equals W over t, which for a steady force is F v. Efficiency is useful output over total input.', ['Through it all, energy is conserved: it is transferred, never created or destroyed.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Work, energy and power');
      V.eq(r, S, 1, 'W = Fs\\cos\\theta \\qquad \\Delta E_{p} = mg\\Delta h \\qquad E_{k} = \\tfrac{1}{2}mv^{2}', 480, 180, { size: 24 });
      V.eq(r, S, 2, 'P = \\frac{W}{t} = Fv \\qquad \\text{efficiency} = \\frac{\\text{useful out}}{\\text{total in}}', 480, 280, { size: 24, box: [640, 84] });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('energy is conserved: it only moves between stores', 480, 390, { size: 17, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  WL.vizDef('al-energy', {
    hook: [hook], demo: false,
    plan: ['Work done by a force', 'Deriving ΔEp = mgΔh and Ek = ½mv²', 'Power and P = Fv', 'Efficiency'],
    chapters: [['Work', [work]], ['Potential and kinetic energy', [ep, ek]], ['Power and efficiency', [power, efficiency]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
