/* Twistor visual lecture — Cambridge IGCSE 0625 6.1.1 The Earth and the Moon: days, seasons, phases and orbital speed. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI, H = Math.PI / 2;

  /* a body lit from the left: the left half bright, the right half dark (seen from above) */
  const litDisc = (r, x, y, R, col, a = 1) => { const c = C(), pts = [[x, y - R]]; r.circle(x, y, R, { c: c.greyD, w: 1, fill: '#1b2230', fa: 1, a }); for (let j = 0; j <= 24; j++) { const u = H + (j / 24) * Math.PI; pts.push([x + R * Math.cos(u), y - R * Math.sin(u)]); } r.poly(pts, { fill: col, fa: 0.9, close: true, stroke: false, a }); };
  /* the Moon's face as seen from Earth at elongation ph (0 new, π full); waxing phases are lit on the right */
  const phase = (r, x, y, R, ph, a = 1) => {
    const c = C(); ph = ((ph % TAU) + TAU) % TAU; const wax = ph <= Math.PI, f = wax ? ph : TAU - ph, s = wax ? 1 : -1, pts = [];
    r.circle(x, y, R, { c: c.greyD, w: 1, fill: '#1b2230', fa: 1, a });
    for (let j = 0; j <= 30; j++) { const u = (j / 30) * Math.PI; pts.push([x + s * R * Math.sin(u), y - R * Math.cos(u)]); }
    for (let j = 30; j >= 0; j--) { const u = (j / 30) * Math.PI; pts.push([x + s * R * Math.cos(f) * Math.sin(u), y - R * Math.cos(u)]); }
    if (f > 0.02) r.poly(pts, { fill: '#e8e3d0', fa: 0.95, close: true, stroke: false, a });
  };
  const sunRays = (r, x, y1, y2, a = 1) => { const c = C(); for (let y = y1; y <= y2; y += 40) r.arrow(x, y, x + 60, y, { c: c.yellow, w: 1.5, head: 8, a: 0.6 * a }); };

  const hook = {
    say: ['The Sun rises in the east and sets in the west. Summer turns to winter and back again. The Moon grows from a thin crescent to a full disc and shrinks again.', ['Three cycles: a day, a year and a month. Each is explained by one simple motion: the Earth spinning, the Earth orbiting the Sun, and the Moon orbiting the Earth.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'The Earth and the Moon · 0625 6.1.1', 'A day, a year, a month');
      [['a day', 'Earth spins', 180], ['a year', 'Earth orbits the Sun', 480], ['a month', 'Moon orbits the Earth', 780]].forEach(([n, d, x], i) => {
        const a = S.at(0, 0.6, i * 0.8); if (a <= 0) return;
        if (i === 0) { litDisc(r, x, 280, 50, c.blueA, a); const u = t * 1.2; r.dot(x + 50 * Math.cos(u), 280 - 50 * Math.sin(u), { r: 5, c: c.yellow, a }); }
        if (i === 1) { r.glow(x, 280, 30, c.yellow, 0.6 * a); r.dot(x, 280, { r: 14, c: c.yellow, a }); r.circle(x, 280, 80, { c: c.greyD, w: 1, a }); const u = t * 0.5; r.dot(x + 80 * Math.cos(u), 280 - 80 * Math.sin(u), { r: 7, c: c.blueA, a }); }
        if (i === 2) phase(r, x, 280, 50, t * 0.7 + 0.4, a);
        r.txt(n, x, 370, { size: 20, sans: true, align: 'center', c: c.ink, a }); r.txt(d, x, 398, { size: 14, sans: true, align: 'center', c: c.greyB, a: S.at(1, 0.6) });
      });
    }
  };

  /* day and night, seen from above the North Pole, with the sky of one observer */
  const rotation = {
    say: ['Seen from above the North Pole, the Earth spins anticlockwise, once in about twenty-four hours. The half facing the Sun has day; the other half has night.', 'Follow one person. They are carried round from noon, into sunset, through midnight, out into sunrise, and back to noon.', ['So, from the ground, the Sun seems to cross the sky: it rises in the east, is highest at noon, and sets in the west. The Sun is not moving; we are.', 1]],
    draw(r, S) {
      const c = C(), cx = 300, cy = 290, R = 120, th = Math.PI + 0.5 * S.w, h = ((th - Math.PI + Math.PI) % TAU + TAU) % TAU - Math.PI;
      V.head(r, S, 'Day and night', 'The spinning Earth');
      sunRays(r, 60, 190, 390);
      litDisc(r, cx, cy, R, '#3b7dd8'); r.txt('N', cx, cy, { size: 18, sans: true, align: 'center', c: c.ink }); r.arcArrow(cx, cy, 34, -0.3, -0.3 - 4.4, { c: c.green, w: 2, head: 9 });
      const px = cx + R * Math.cos(th), py = cy - R * Math.sin(th); r.dot(px, py, { r: 7, c: c.yellow }); r.line(px, py, px + 18 * Math.cos(th), py - 18 * Math.sin(th), { c: c.yellow, w: 2 });
      const a1 = S.at(1, 0.6); if (a1 > 0) [['noon', Math.PI, -14, 0, 'right'], ['sunset', 3 * H, 0, 22, 'center'], ['midnight', 0, 14, 0, 'left'], ['sunrise', H, 0, -16, 'center']].forEach(([n, u, dx, dy, al]) => r.txt(n, cx + (R + 26) * Math.cos(u) + dx, cy - (R + 26) * Math.sin(u) + dy, { size: 14, sans: true, align: al, c: c.greyB, a: a1 }));
      const a2 = S.at(2, 0.6);
      if (a2 > 0) {
        const gx = 720, gy = 380, Rs = 150; r.line(gx - 190, gy, gx + 190, gy, { c: c.greyB, w: 2, a: a2 }); r.txt('E', gx - Rs, gy + 22, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 }); r.txt('W', gx + Rs, gy + 22, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 });
        const pts = []; for (let j = 0; j <= 40; j++) { const u = -H + (j / 40) * Math.PI; pts.push([gx + Rs * Math.sin(u), gy - Rs * 0.8 * Math.cos(u)]); } r.poly(pts, { c: c.yellow, w: 1.2, dash: [5, 5], a: 0.5 * a2 });
        if (Math.cos(h) > 0) { const sx = gx + Rs * Math.sin(h), sy = gy - Rs * 0.8 * Math.cos(h); r.glow(sx, sy, 26, c.yellow, 0.6 * a2); r.dot(sx, sy, { r: 12, c: c.yellow, a: a2 }); } else r.txt('night', gx, gy - 60, { size: 16, sans: true, align: 'center', c: c.greyB, a: a2 });
        r.txt('the sky, for this person', gx, 150, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
      }
    }
  };

  /* seasons: a side view of the orbit with the tilted axis, and the spreading of sunlight */
  const seasons = {
    say: ['The Earth orbits the Sun once in about three hundred and sixty-five days. Its axis is tilted, and it keeps pointing the same way in space all year.', 'In June the northern hemisphere leans towards the Sun. Days there are long and the Sun climbs high: it is summer in the north. Six months later the northern hemisphere leans away, and it is winter.', ['When the Sun is high, a beam of sunlight falls on a small area, so the ground is heated strongly. When the Sun is low, the same beam is spread over a much larger area, and heats the ground less.', 1]],
    draw(r, S) {
      const c = C(), tilt = (23.5 * Math.PI) / 180, close = S.at(2, 0.8);
      V.head(r, S, 'The seasons', 'A tilted axis on a yearly orbit');
      const oa = 1 - 0.75 * close;
      r.poly(Array.from({ length: 61 }, (_, j) => [480 + 300 * Math.cos((j / 60) * TAU), 260 + 60 * Math.sin((j / 60) * TAU)]), { c: c.greyD, w: 1.2, a: oa });
      r.glow(480, 260, 40, c.yellow, 0.6 * oa); r.dot(480, 260, { r: 22, c: c.yellow, a: oa });
      [[180, 'June: northern summer', -1], [780, 'December: northern winter', 1]].forEach(([x, n, side], i) => {
        const a = S.at(i === 0 ? 0 : 1, 0.6, i ? 1.5 : 0.5) * oa; if (a <= 0) return; const y = 260, R = 38;
        r.circle(x, y, R, { c: c.greyD, w: 1, fill: '#1b2230', fa: 1, a }); const pts = []; for (let j = 0; j <= 24; j++) { const u = -H + (j / 24) * Math.PI; pts.push([x - side * R * Math.cos(u), y - R * Math.sin(u)]); } r.poly(pts, { fill: '#3b7dd8', fa: 0.9, close: true, stroke: false, a });
        const ux = Math.sin(tilt), uy = -Math.cos(tilt); r.line(x - ux * 58, y - uy * 58, x + ux * 58, y + uy * 58, { c: c.ink, w: 2, a }); r.txt('N', x + ux * 70, y + uy * 70, { size: 14, sans: true, align: 'center', c: c.ink, a });
        r.line(x - Math.cos(tilt) * R, y - Math.sin(tilt) * R, x + Math.cos(tilt) * R, y + Math.sin(tilt) * R, { c: c.greyB, w: 1, dash: [4, 4], a });
        r.txt(n, x, y + 80, { size: 14, sans: true, align: 'center', c: i ? c.blueA : c.orange, a });
      });
      if (close > 0) {
        [[300, 70, 'Sun high: concentrated', c.orange], [660, 22, 'Sun low: spread out', c.blueA]].forEach(([x, deg, n, col]) => {
          const ang = (deg * Math.PI) / 180, w = 36, L = w / Math.sin(ang), gy = 420, dx = Math.cos(ang), dy = Math.sin(ang);
          r.line(x - 150, gy, x + 150, gy, { c: c.greyB, w: 2, a: close }); r.rect(x - L / 2, gy - 4, L, 8, { fill: col, fa: 0.7, stroke: false, a: close });
          [-1, 1].forEach((s) => { const bx = x + (s * L) / 2; r.line(bx - 170 * dx, gy - 170 * dy, bx, gy, { c: c.yellow, w: 2, a: close }); });
          r.txt(n, x, gy + 26, { size: 14, sans: true, align: 'center', c: col, a: close });
        });
      }
    }
  };

  /* the Moon's orbit seen from above, and its face seen from Earth */
  const moon = {
    say: ['The Moon orbits the Earth about once a month. Like the Earth, it shines only by reflected sunlight, so the half facing the Sun is always lit.', 'From the Earth we see different amounts of that lit half as the Moon goes round. Between the Earth and the Sun, we see only its dark side: a new moon. A quarter of the way round, we see half of the disc lit.', ['On the far side of the Earth from the Sun, we see the whole lit half: a full moon. Then it shrinks back to a crescent and to a new moon again. These are the phases of the Moon.', 1]],
    draw(r, S) {
      const c = C(), cx = 330, cy = 290, Ro = 140, al = Math.PI + (S.b >= 1 ? 0.45 * S.since(1) : 0), ph = al - Math.PI;
      V.head(r, S, 'Phases of the Moon', 'Half lit, seen from different angles');
      sunRays(r, 40, 170, 410);
      r.circle(cx, cy, Ro, { c: c.greyD, w: 1, dash: [4, 6] }); litDisc(r, cx, cy, 30, '#3b7dd8'); r.txt('Earth', cx, cy + 46, { size: 12, sans: true, align: 'center', c: c.greyB });
      for (let k = 0; k < 8; k++) { const u = (k / 8) * TAU; litDisc(r, cx + Ro * Math.cos(u), cy - Ro * Math.sin(u), 11, '#e8e3d0', 0.3); }
      const mx = cx + Ro * Math.cos(al), my = cy - Ro * Math.sin(al); litDisc(r, mx, my, 15, '#e8e3d0'); r.line(cx, cy, mx, my, { c: c.yellow, w: 1.2, dash: [4, 4], a: 0.6 });
      phase(r, 760, 260, 90, ph); r.txt('seen from Earth', 760, 380, { size: 14, sans: true, align: 'center', c: c.greyB });
      const pn = ((ph % TAU) + TAU) % TAU, names = ['new moon', 'waxing crescent', 'first quarter', 'waxing gibbous', 'full moon', 'waning gibbous', 'last quarter', 'waning crescent'];
      r.txt(names[Math.round(pn / (TAU / 8)) % 8], 760, 410, { size: 18, sans: true, align: 'center', c: c.ink });
    }
  };

  /* orbital speed: v = 2πr/T */
  const speed = {
    say: ['In one orbit, a body travels once round a circle of radius r: a distance of two pi r. It takes one orbital period, T. So its orbital speed is v equals two pi r over T.', 'The Earth is about one hundred and fifty million kilometres from the Sun, and takes a year to go round. Its speed is about thirty kilometres per second.', ['The Moon, three hundred and eighty-four thousand kilometres away, takes twenty-seven point three days: its orbital speed is about one kilometre per second.', 1]],
    draw(r, S) {
      const c = C(), cx = 290, cy = 290, R = 140, u = 0.6 * S.w;
      V.head(r, S, 'Orbital speed', 'Distance round, divided by time');
      r.glow(cx, cy, 30, c.yellow, 0.5); r.dot(cx, cy, { r: 16, c: c.yellow }); r.circle(cx, cy, R, { c: c.greyD, w: 1.5 });
      const k = (u % TAU) / TAU, pts = []; for (let j = 0; j <= 80; j++) { const v = (j / 80) * k * TAU; pts.push([cx + R * Math.cos(v), cy - R * Math.sin(v)]); } r.poly(pts, { c: c.green, w: 3 });
      const ex = cx + R * Math.cos(u), ey = cy - R * Math.sin(u); r.dot(ex, ey, { r: 9, c: c.blueA }); r.line(cx, cy, cx + R, cy, { c: c.ink, w: 1.5 }); r.txt('r', cx + R / 2, cy + 16, { size: 16, align: 'center', c: c.ink });
      r.arrow(ex, ey, ex - 50 * Math.sin(u), ey - 50 * Math.cos(u), { c: c.green, w: 2.5, head: 10 });
      V.eq(r, S, 0, 'v = \\frac{2\\pi r}{T}', 700, 170, { size: 32 });
      V.eq(r, S, 1, 'v = \\frac{2\\pi \\times 1.5 \\times 10^{11}}{365 \\times 24 \\times 3600} \\approx 3.0 \\times 10^{4}\\ \\text{m/s}', 680, 270, { size: 18 });
      V.eq(r, S, 2, 'v = \\frac{2\\pi \\times 3.84 \\times 10^{8}}{27.3 \\times 24 \\times 3600} \\approx 1.0 \\times 10^{3}\\ \\text{m/s}', 680, 370, { size: 18, c: WL.C.green });
    }
  };

  const exam = {
    say: ['An exam-style question. A satellite orbits the Earth in a circle of radius seven thousand kilometres, taking one hundred minutes for each orbit.', ['Calculate its orbital speed in metres per second. Pause and try.', 6], 'Put everything into S.I. units first: the radius is seven times ten to the six metres, and the period is six thousand seconds.', ['Then v equals two pi times seven times ten to the six, divided by six thousand: about seven thousand three hundred metres per second, or seven point three kilometres per second.', 1]],
    draw(r, S) {
      const c = C(), cx = 250, cy = 290, u = 0.9 * S.w;
      V.head(r, S, 'Exam practice', 'The speed of a satellite');
      litDisc(r, cx, cy, 70, '#3b7dd8'); r.circle(cx, cy, 120, { c: c.greyD, w: 1.5, dash: [5, 5] }); r.dot(cx + 120 * Math.cos(u), cy - 120 * Math.sin(u), { r: 6, c: c.ink });
      r.txt('r = 7000 km', cx, cy + 150, { size: 15, sans: true, align: 'center', c: c.ink }); r.txt('T = 100 min', cx, cy + 172, { size: 15, sans: true, align: 'center', c: c.ink });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(520, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 546, 151, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'r = 7.0 \\times 10^{6}\\ \\text{m},\\quad T = 6000\\ \\text{s}', 680, 230, { size: 22 });
      V.eq(r, S, 3, 'v = \\frac{2\\pi \\times 7.0 \\times 10^{6}}{6000} \\approx 7.3 \\times 10^{3}\\ \\text{m/s}', 680, 320, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'The Earth spins on its axis about once every twenty-four hours: day and night, and the Sun’s apparent motion from east to west.', 'It orbits the Sun about once every three hundred and sixty-five days, with its axis tilted: the seasons. The Moon orbits the Earth about once a month, lit by the Sun: the phases.', ['For a circular orbit, v equals two pi r over T.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Summary', 'Earth and Moon');
      const a1 = S.at(1, 0.8); if (a1 > 0) { litDisc(r, 200, 270, 50, '#3b7dd8', a1); r.txt('spin: 24 h → day and night', 200, 360, { size: 14, sans: true, align: 'center', c: c.ink, a: a1 }); }
      const a2 = S.at(2, 0.8); if (a2 > 0) { r.dot(480, 270, { r: 14, c: c.yellow, a: a2 }); r.circle(480, 270, 70, { c: c.greyD, w: 1, a: a2 }); r.txt('orbit + tilt: 365 days → seasons', 480, 360, { size: 14, sans: true, align: 'center', c: c.ink, a: a2 }); phase(r, 760, 270, 50, t * 0.6 + 1, a2); r.txt('Moon: ~1 month → phases', 760, 360, { size: 14, sans: true, align: 'center', c: c.ink, a: a2 }); }
      V.eq(r, S, 3, 'v = \\frac{2\\pi r}{T}', 480, 430, { size: 26, c: WL.C.yellow });
    }
  };

  WL.vizDef('gcse-earth-moon', {
    hook: [hook], demo: false,
    plan: ['Day and night: the spinning Earth', 'The seasons: a tilted axis', 'The phases of the Moon', 'Orbital speed'],
    chapters: [['Day and night', [rotation]], ['The seasons', [seasons]], ['Phases of the Moon', [moon]], ['Orbital speed', [speed]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
