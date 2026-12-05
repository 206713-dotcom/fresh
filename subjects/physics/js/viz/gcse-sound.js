/* Twistor visual lecture — Cambridge IGCSE 0625 3.4 Sound. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const PX = 655, PW = 270, EQX = PX + PW / 2;

  /* an oscilloscope screen with a trace y = f(x), x from 0 to 1 */
  const scope = (r, x, y, w, h, f, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a; if (a <= 0) return;
    r.rr(x, y, w, h, 8, { c: c.greyB, w: 2, fill: '#071209', fa: 1, a });
    for (let i = 1; i < 10; i++) r.line(x + (w * i) / 10, y + 4, x + (w * i) / 10, y + h - 4, { c: 'rgba(131,193,103,0.15)', w: 1, a });
    for (let j = 1; j < 6; j++) r.line(x + 4, y + (h * j) / 6, x + w - 4, y + (h * j) / 6, { c: 'rgba(131,193,103,0.15)', w: 1, a });
    const pts = []; for (let k = 0; k <= 300; k++) { const u = k / 300; pts.push([x + 6 + u * (w - 12), y + h / 2 - (h / 2 - 8) * f(u)]); } r.poly(pts, { c: o.c || c.green, w: 2, a });
    if (o.label) r.txt(o.label, x + w / 2, y + h + 18, { size: 14, sans: true, align: 'center', c: o.lc || c.greyB, a });
  };
  /* a loudspeaker facing right at (x, y); its cone moves by d */
  const speaker = (r, x, y, d, a = 1) => { const c = C(); r.rect(x - 40, y - 26, 30, 52, { c: c.greyB, w: 2, fill: '#2a2f38', fa: 1, a }); r.poly([[x - 10, y - 26], [x + 22 + d, y - 56], [x + 22 + d, y + 56], [x - 10, y + 26]], { c: c.greyB, w: 2, close: true, fill: '#3a3f48', fa: 1, a }); };

  const hook = {
    say: ['In a thunderstorm you see the lightning first, and hear the thunder some seconds later.', 'Both start at the same moment. Light reaches you almost instantly; sound travels about three hundred and forty metres each second, so it lags behind.', ['Count the seconds between flash and rumble: every three seconds puts the storm about a kilometre away. This lecture is about sound: what it is and how it travels.', 1]],
    draw(r, S) {
      const c = C(), t = S.since(0) % 9, flash = t < 0.25 ? 1 : 0, R = Math.max(0, (t - 0.25) * 120);
      V.head(r, S, 'Sound · 0625 3.4', 'Why does thunder come later?');
      r.poly([[180, 130], [160, 210], [190, 210], [165, 300]], { c: c.yellow, w: 4, a: 0.3 + 0.7 * flash }); if (flash) r.glow(175, 210, 120, c.yellow, 0.4);
      for (let k = 0; k < 3; k++) { const rr = R - k * 22; if (rr > 0 && rr < 640) r.circle(175, 260, rr, { c: c.blueA, w: 2, a: 0.5 * (1 - rr / 640) }); }
      r.circle(800, 300, 14, { c: c.ink, w: 2 }); r.txt('you', 800, 330, { size: 14, sans: true, align: 'center', c: c.ink }); r.line(60, 320, 900, 320, { c: c.greyD, w: 2 });
      V.readout(r, 360, 380, [['time since flash', `${t.toFixed(1)} s`, '', c.ink], ['sound has gone', `${Math.round(R / 120 * 340)} m`, '', c.blue]], { w: 300, a: S.at(1, 0.6) });
    }
  };

  const wave = {
    say: ['Sound is made by vibrating objects. A loudspeaker cone moves back and forth, pushing and pulling the air in front of it.', 'Each push squeezes the air molecules together: a compression. Each pull spreads them apart: a rarefaction. The pattern travels outwards as a longitudinal wave.', 'The air molecules themselves only vibrate back and forth about their positions. It is the energy that travels.', ['So sound needs a medium: a solid, liquid or gas. Pump the air out of a jar containing a ringing bell, and the sound fades away, even though you can still see the bell vibrating.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, f = 0.9, lam = 150, d = 8 * Math.sin(2 * Math.PI * f * t);
      V.head(r, S, 'Sound is a longitudinal wave', 'Compressions and rarefactions');
      speaker(r, 110, 230, d);
      for (let j = 0; j < 7; j++) for (let i = 0; i < 44; i++) { const xe = 150 + i * 17 + (j % 2) * 8, x = xe - 9 * Math.cos(2 * Math.PI * ((xe - 150) / lam - f * t)); r.dot(x, 170 + j * 20, { r: 2.8, c: i === 20 && j === 3 ? c.red : c.blueA, a: S.at(0, 0.6) }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) { const ph = (f * t) % 1; for (let k = -1; k < 6; k++) { const xc = 150 + lam * (k + ph + 0.75), xr = 150 + lam * (k + ph + 0.25); if (xc > 150 && xc < 900) r.txt('C', xc, 160, { size: 13, sans: true, align: 'center', c: c.yellow, a: a1 }); if (xr > 150 && xr < 900) r.txt('R', xr, 160, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); } r.txt('C = compression, R = rarefaction', 520, 330, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.arrow(150 + 20 * 17 - 12, 248, 150 + 20 * 17 + 12, 248, { c: c.red, w: 2, head: 8, both: true, a: a2 }); r.arrow(600, 360, 860, 360, { c: c.yellow, w: 2.5, head: 10, a: a2 }); r.txt('energy travels', 730, 380, { size: 14, sans: true, align: 'center', c: c.yellow, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { const vac = clamp(S.since(3) / 6), x = 230, y = 400; r.poly([[x - 60, y + 50], [x - 60, y - 20], [x - 30, y - 50], [x + 30, y - 50], [x + 60, y - 20], [x + 60, y + 50]], { c: c.greyB, w: 2, a: a3 }); r.circle(x, y, 14, { c: c.gold, w: 2, fill: c.gold, fa: 0.6, a: a3 }); r.line(x + 60, y + 30, x + 120, y + 30, { c: c.greyB, w: 3, a: a3 }); r.txt('to vacuum pump', x + 130, y + 30, { size: 12, sans: true, c: c.greyB, a: a3 }); for (let k = 0; k < 3; k++) { const rr = 22 + ((t * 40 + k * 16) % 48); r.circle(x, y, rr, { c: c.blueA, w: 1.5, a: a3 * (1 - vac) * (1 - (rr - 22) / 48) }); } r.txt(vac > 0.8 ? 'no air: silence' : 'air: sound heard', x, y + 70, { size: 13, sans: true, align: 'center', c: vac > 0.8 ? c.red : c.green, a: a3 }); }
    }
  };

  const pitch = {
    say: ['A microphone turns sound into an electrical signal that an oscilloscope can draw.', 'A higher frequency, more vibrations each second, sounds higher in pitch: more waves fit on the screen.', 'A larger amplitude sounds louder: the trace is taller.', ['Humans hear frequencies from about twenty hertz to twenty thousand hertz. Sound above twenty thousand hertz is ultrasound: bats and dolphins use it, but we cannot hear it.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Pitch and loudness', 'Frequency and amplitude');
      scope(r, 80, 140, 360, 150, (u) => 0.5 * Math.sin(2 * Math.PI * (3 * u - t)), { label: 'reference note', a: S.at(0, 0.6) });
      scope(r, 520, 140, 360, 150, (u) => 0.5 * Math.sin(2 * Math.PI * (7 * u - t)), { label: 'higher pitch: higher frequency', lc: c.yellow, a: S.at(1, 0.6) });
      scope(r, 520, 355, 360, 100, (u) => 0.95 * Math.sin(2 * Math.PI * (3 * u - t)), { label: '', a: S.at(2, 0.6) }); if (S.at(2, 0.6) > 0) r.txt('louder: larger amplitude', 700, 340, { size: 14, sans: true, align: 'center', c: c.yellow, a: S.at(2, 0.6) });
      const a3 = S.at(3, 0.6); if (a3 > 0) { const y = 390, x0 = 80, W = 360, L = (f) => x0 + (Math.log10(f) - 1) / 4 * W; r.line(x0, y, x0 + W, y, { c: c.greyB, w: 2, a: a3 }); r.rect(L(20), y - 10, L(20000) - L(20), 20, { fill: c.green, fa: 0.35, stroke: false, a: a3 }); r.rect(L(20000), y - 10, x0 + W - L(20000), 20, { fill: c.purple, fa: 0.4, stroke: false, a: a3 }); [10, 100, 1000, 10000, 100000].forEach((f) => { r.line(L(f), y + 10, L(f), y + 16, { c: c.greyB, w: 1.4, a: a3 }); r.txt(f >= 1000 ? `${f / 1000} kHz` : `${f} Hz`, L(f), y + 30, { size: 11, sans: true, align: 'center', c: c.greyB, a: a3 }); }); r.txt('human hearing', (L(20) + L(20000)) / 2, y - 20, { size: 13, sans: true, align: 'center', c: c.green, a: a3 }); r.txt('ultrasound', L(20000) + 22, y - 20, { size: 13, sans: true, c: c.purpleA, a: a3 }); }
    }
  };

  const speed = {
    say: ['To measure the speed of sound in air, two students stand a long, measured distance apart, say four hundred metres.', 'One fires a starting pistol. The other starts a stop-watch on seeing the smoke, which arrives almost instantly, and stops it on hearing the bang.', ['If the time is one point two seconds, the speed is four hundred divided by one point two: about three hundred and thirty metres per second. Repeating and averaging reduces the effect of reaction time.', 2], ['Sound travels faster in liquids, about fifteen hundred metres per second in water, and faster still in solids, about five thousand metres per second in steel, because the particles are closer together.', 1]],
    draw(r, S) {
      const c = C(), t = S.b >= 1 ? S.since(1) % 6 : 0, D = 400, x1 = 120, x2 = 840, s = (x2 - x1) / D, front = Math.max(0, (t - 0.3) * 340 * s * 0.6);
      V.head(r, S, 'The speed of sound', 'Distance ÷ time');
      r.line(60, 300, 900, 300, { c: c.greyD, w: 2 }); r.circle(x1, 270, 12, { c: c.ink, w: 2 }); r.circle(x2, 270, 12, { c: c.ink, w: 2 });
      r.arrow(x1, 330, x2, 330, { c: c.green, w: 1.5, head: 8, both: true }); r.txt('400 m', (x1 + x2) / 2, 350, { size: 14, sans: true, align: 'center', c: c.green });
      if (S.b >= 1) { if (t > 0.3 && t < 0.6) r.glow(x1 + 18, 262, 30, c.orange, 0.8); if (front > 0 && front < x2 - x1 + 40) r.line(x1 + front, 220, x1 + front, 300, { c: c.blueA, w: 3, a: 0.8 }); V.readout(r, 360, 140, [['stop-watch', `${clamp((t - 0.3) * 0.6, 0, 1.2).toFixed(2)} s`, '', c.yellow]], { w: 240 }); }
      V.eq(r, S, 2, 'v = \\frac{400}{1.2} = 330\\ \\text{m/s}', 480, 410, { size: 24, out: 3 });
      const a3 = S.at(3, 0.6); if (a3 > 0) V.bars(r, 640, 212, [['air', 340, c.blueA], ['water', 1500, c.blue], ['steel', 5000, c.greyB]], { max: 5000, h: 78, bw: 54, gap: 34, a: a3, fmt: (v) => `${v} m/s` });
    }
  };

  const echo = {
    say: ['An echo is sound reflected from a hard surface.', ['Sonar uses echoes of ultrasound. A ship sends a pulse down to the seabed and times its echo: zero point eight zero seconds.', 3], 'In that time the pulse has gone down and back up again. Sound travels at fifteen hundred metres per second in sea water, so it covered one thousand two hundred metres: the sea is six hundred metres deep.', ['Ultrasound echoes also let doctors scan soft tissue, such as an unborn baby, and let engineers find hidden cracks inside metal, without damaging it.', 1]],
    draw(r, S) {
      const c = C(), sea = 170, bed = 430, x = 420, t = S.b >= 1 ? S.since(1) % 5 : 0, tt = clamp(t / 2.4), down = tt < 0.5, y = down ? lerp(sea + 10, bed, tt * 2) : lerp(bed, sea + 10, tt * 2 - 1);
      V.head(r, S, 'Echoes and ultrasound', 'Distance = speed × time ÷ 2');
      r.rect(60, sea, 840, bed - sea, { fill: c.blueE, fa: 0.35, stroke: false }); r.line(60, sea, 900, sea, { c: c.blue, w: 2 });
      const bp = []; for (let xx = 60; xx <= 900; xx += 10) bp.push([xx, bed + 8 * Math.sin(xx / 47) + 4 * Math.sin(xx / 13)]); r.poly([...bp, [900, 470], [60, 470]], { fill: c.goldE, fa: 0.5, stroke: false, close: true });
      r.poly([[x - 70, sea - 4], [x + 70, sea - 4], [x + 50, sea + 16], [x - 50, sea + 16]], { c: c.greyB, w: 2, close: true, fill: '#3a3f48', fa: 1 });
      if (S.b >= 1 && tt < 1) { for (let k = 0; k < 3; k++) r.line(x - 26 + k * 2, y + k * 6 * (down ? -1 : 1), x + 26 - k * 2, y + k * 6 * (down ? -1 : 1), { c: down ? c.purpleA : c.green, w: 3, a: 1 - k * 0.3 }); }
      V.readout(r, 620, 200, [['echo time', S.b >= 1 ? `${(tt * 0.8).toFixed(2)} s` : '—', '', c.yellow], ['speed in water', '1500 m/s', '', c.ink]], { w: 260, a: S.at(1, 0.6) });
      V.eq(r, S, 2, 'd = \\frac{1500 \\times 0.80}{2} = 600\\ \\text{m}', 740, 340, { size: 22 });
      r.arrow(130, sea + 8, 130, bed - 8, { c: c.yellow, w: 1.5, head: 8, both: true, a: S.at(2, 0.6) }); r.txt('600 m', 142, (sea + bed) / 2, { size: 14, sans: true, c: c.yellow, a: S.at(2, 0.6) });
    }
  };

  const exam = {
    say: ['An exam-style question. A student stands eighty-five metres from a tall wall and claps once. She hears the echo zero point five zero seconds later.', ['Find the speed of sound, and suggest how to make the measurement more reliable. Pause and try.', 6], 'The sound travels to the wall and back: one hundred and seventy metres in zero point five zero seconds. The speed is one hundred and seventy divided by zero point five: three hundred and forty metres per second.', ['Half a second is too short to time accurately by hand. Clap in time with the echoes, so that each clap coincides with the last echo, and time twenty intervals. Then divide by twenty.', 1]],
    draw(r, S) {
      const c = C(), xs = 150, xw = 820, t = S.since(0) % 4, u = clamp(t / 2), xp = u < 0.5 ? lerp(xs, xw, u * 2) : lerp(xw, xs, u * 2 - 1);
      V.head(r, S, 'Exam practice', 'Timing an echo');
      r.line(60, 320, 900, 320, { c: c.greyD, w: 2 }); r.rect(xw, 160, 30, 160, { c: c.greyB, w: 2, fill: '#3a3f48', fa: 1 }); r.circle(xs, 290, 12, { c: c.ink, w: 2 });
      if (u < 1) r.line(xp, 230, xp, 300, { c: u < 0.5 ? c.blueA : c.green, w: 3 });
      r.arrow(xs, 350, xw, 350, { c: c.green, w: 1.5, head: 8, both: true }); r.txt('85 m', (xs + xw) / 2, 370, { size: 14, sans: true, align: 'center', c: c.green });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'v = \\frac{2 \\times 85}{0.50} = 340\\ \\text{m/s}', 480, 180, { size: 26 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('time 20 echo intervals, then divide by 20', 480, 420, { size: 16, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Sound is a longitudinal wave of compressions and rarefactions, made by vibrations, and it needs a medium. In air it travels at about three hundred and thirty to three hundred and fifty metres per second.', 'Higher frequency means higher pitch; larger amplitude means louder. We hear from twenty hertz to twenty kilohertz; above that is ultrasound.', ['Echoes are reflected sound: distance equals speed times time divided by two, the basis of sonar, medical scanning and crack detection.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Sound');
      scope(r, 90, 150, 330, 120, (u) => 0.6 * Math.sin(2 * Math.PI * (5 * u - S.w)), { a: S.at(2, 0.6), label: 'frequency → pitch, amplitude → loudness' });
      V.eq(r, S, 1, 'v_{\\text{air}} \\approx 330\\text{–}350\\ \\text{m/s}', 680, 180, { size: 24 });
      V.eq(r, S, 3, 'd = \\frac{v t}{2}', 680, 300, { size: 32, box: [170, 80], bc: WL.C.green });
    }
  };

  WL.vizDef('gcse-sound', {
    hook: [hook], demo: false,
    plan: ['Sound as a longitudinal wave that needs a medium', 'Pitch, loudness and the range of hearing', 'Measuring the speed of sound', 'Echoes and ultrasound'],
    chapters: [['What sound is', [wave]], ['Pitch and loudness', [pitch]], ['The speed of sound', [speed]], ['Echoes and ultrasound', [echo]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
