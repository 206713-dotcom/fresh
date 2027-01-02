// BPhO Round 2, 5.4: Charges in fields. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: paths and velocity gold, forces rose, electric field lime, magnetic field blue, a second particle violet.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(2), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  const loop = (T, p = 0) => `(t+${f4(p)}-${f4(T)}*floor((t+${f4(p)})/${f4(T)}))`, upTo = (u, s) => `((${u}+${f4(s)}-abs(${u}-${f4(s)}))/2)`;

  // a magnetron from above: an electron leaves the wire (radius a) for the cylinder (radius b), worked out step by step.
  // k is the field as a fraction of the cut-off. Speeds are in units of sqrt(2eV/m) = 1.
  const mag = (a, b, k) => {
    const B = k * 2 * b / (b * b - a * a), l = Math.log(b / a), f = s => { const q = s[0] * s[0] + s[1] * s[1], E = .5 / (q * l); return [s[2], s[3], E * s[0] + B * s[3], E * s[1] - B * s[2]]; }, add = (s, d, h) => s.map((v, i) => v + h * d[i]);
    let s = [a, 0, 0, 0], t = 0, far = false; const h = b / 2000, L = [[0, a, 0]];
    while (t < 20 * b) { const p = f(s), q = f(add(s, p, h / 2)), r = f(add(s, q, h / 2)), w = f(add(s, r, h)); s = s.map((v, i) => v + h / 6 * (p[i] + 2 * q[i] + 2 * r[i] + w[i])); t += h; const d = Math.hypot(s[0], s[1]); L.push([t, s[0], s[1]]); if (d > 1.5 * a) far = true; if (d >= b || (far && d <= a * 1.02)) break; }
    const n = Math.ceil(L.length / 26), o = L.filter((_, i) => i % n === 0); o.push(L[L.length - 1]); return o;
  };
  // one electron's path turned by rot, and the electron running along it (T seconds a run, starting p seconds in)
  const shot = (M, x, y, rot, T, p, it) => {
    const X = M.map(q => f1(x + q[1] * Math.cos(rot) - q[2] * Math.sin(rot))), Y = M.map(q => f1(y - q[1] * Math.sin(rot) - q[2] * Math.cos(rot))), D = M[M.length - 1][0], ts = M.map(q => f4(q[0] / D * T * .8)).concat([T * 1.01]), u = loop(T, p);
    return [{ t: 'path', pts: X.map((v, i) => [v, Y[i]]), col: it.col, w: 1.8, dash: [4, 7], at: it.at, until: it.until }, { t: 'mover', x: table(ts, X.concat([X[X.length - 1]]), u), y: table(ts, Y.concat([Y[Y.length - 1]]), u), q: -1, r: 9, at: it.at, until: it.until }];
  };
  const MA = 22, M0 = mag(MA, 185, 0), M7 = mag(MA, 185, .7), M1 = mag(MA, 185, 1.25), MX = 300, MY = 325, rots = [.3, 1.55, 2.8, 4.05, 5.3];
  const oven = (x, y, b, it = {}) => [{ t: 'circle', x, y, r: b, col: 'ink', w: 6, ...it }, { t: 'circle', x, y, r: MA, col: 'rose', fill: 'rose', ...it }];

  // the cyclotron: half circles in turn, each one wider as the square root of the crossings, all taking the same time
  const CX = 330, CY = 318, cyN = 12, CP = [], CT = []; {
    let y = CY - 24; for (let i = 0; i < cyN; i++) { const r = 50 * Math.sqrt(i + 1), s = i % 2 ? -1 : 1, yc = y + s * r; for (let j = i ? 1 : 0; j <= 8; j++) { const a = j / 8 * PI; CP.push([f1(CX - s * r * Math.sin(a)), f1(yc - s * r * Math.cos(a))]); CT.push(f4((i + j / 8) * .55)); } y = yc + s * r; }
  }
  const CTT = cyN * .55 + .8, CU = loop(CTT), cyX = table(CT.concat([CTT * 1.01]), CP.map(p => p[0]).concat([CP[CP.length - 1][0]]), CU), cyY = table(CT.concat([CTT * 1.01]), CP.map(p => p[1]).concat([CP[CP.length - 1][1]]), CU);
  const fine = []; { let y = CY - 24; for (let i = 0; i < cyN; i++) { const r = 50 * Math.sqrt(i + 1), s = i % 2 ? -1 : 1, yc = y + s * r; for (let j = 0; j <= 24; j++) { const a = j / 24 * PI; fine.push([f1(CX - s * r * Math.sin(a)), f1(yc - s * r * Math.cos(a))]); } y = yc + s * r; } }

  // half a turn: ions leaving (x, y) upwards, tilted by al, going clockwise; the path and the ion on it
  const half = (x, y, r, al, it) => {
    const cx = x + r * Math.cos(al), cy = y + r * Math.sin(al), a0 = PI + al, sw = PI - 2 * al, P = Array.from({ length: 49 }, (_, i) => { const a = a0 + sw * i / 48; return [f1(cx + r * Math.cos(a)), f1(cy + r * Math.sin(a))]; }), u = upTo(`(0.9*${loop(4.6)})`, sw);
    return [{ t: 'path', pts: P, col: it.col, w: 2.6, at: it.at }, { t: 'mover', x: `${f1(cx)}+${r}*cos(${f4(a0)}+${u})`, y: `${f1(cy)}+${r}*sin(${f4(a0)}+${u})`, q: 1, r: 9, at: it.at }];
  };
  // arches: released from rest in crossed fields, each arch a wheel of radius R rolling
  const arch = (x, y, R, n, col, it) => [{ t: 'path', pts: Array.from({ length: 40 * n + 1 }, (_, i) => { const a = i / 40 * 2 * PI; return [f1(x + R * (a - Math.sin(a))), f1(y - R * (1 - Math.cos(a)))]; }), col, w: 3, ...it }];
  const AU = `(1.7*${loop(f4(6 * PI / 1.7))})`;
  // a beam bent by plates of length L (px) with tan(theta) = k at the end
  const beam = (x0, x1, L, xe, y, k) => { const P = [[x0, y]]; for (let i = 0; i <= 20; i++) P.push([f1(x1 + L * i / 20), f1(y - k * L / 2 * (i / 20) ** 2)]); P.push([xe, f1(y - k * (xe - x1 - L / 2))]); return P; };
  const along = (P, v, hold = .6) => { const xs = P.map(p => p[0]), ts = xs.map(x => f4((x - xs[0]) / v)), T = ts[ts.length - 1] + hold, u = loop(T); return { x: table(ts.concat([T * 1.01]), xs.concat([xs[xs.length - 1]]), u), y: table(ts.concat([T * 1.01]), P.map(p => p[1]).concat([P[P.length - 1][1]]), u) }; };
  const B1 = beam(60, 190, 200, 760, 300, .3), A1 = along(B1, 260), B2 = beam(80, 200, 300, 620, 290, .42), A2 = along(B2, 260);

  BVL.add('b2-5-4', {
    title: 'Charges in fields',
    intro: 'Four thousand volts pull electrons across an empty gap, and a small magnet stops every one of them. Parabolas, circles, a cyclotron, a lens with no glass, Thomson, Hall, Millikan, and then the inside of a microwave oven.',
    chapters: [
      { t: 'The wall that isn\'t there', sub: 'Inside a microwave oven', s: [
        { k: 'draw', h: 'Not one electron arrives',
          n: "Deep inside a microwave oven there's a hot wire, in the middle of a metal ring. Four thousand volts pull electrons off the wire, and straight across to the ring. Now slide a magnet on, with its field along the wire. Turn it up. Below a certain strength, they all still arrive. Above it, not one does. And the magnet isn't taking any of their energy. It can't. So what's stopping them?",
          items: [
            ...oven(MX, MY, 185, { at: 0 }), { t: 'text', x: 520, y: 170, s: 'metal ring, $+4000\\,\\text{V}$', px: 21, at: 1 }, { t: 'text', x: 530, y: 330, s: 'hot wire, end on', px: 20, col: 'rose', at: 0 }, { t: 'line', x1: 520, y1: 330, x2: 330, y2: 326, col: 'dim', w: 1.6, at: 0 },
            ...rots.flatMap((r, i) => shot(M0, MX, MY, r, 2.4, i * .5, { col: 'dim', at: 1, until: 2.6 })),
            ...rots.flatMap((r, i) => shot(M7, MX, MY, r, 2.6, i * .5, { col: 'gold', at: 2.6, until: 5 })),
            ...rots.flatMap((r, i) => shot(M1, MX, MY, r, 3.4, i * .7, { col: 'gold', at: 5 })),
            { t: 'bfield', x: 150, y: 175, w: 300, h: 300, dir: 'in', step: 74, col: 'blue', at: 2 }, { t: 'text', x: 530, y: 420, s: 'magnetic field along the wire', px: 20, col: 'blue', at: 2 }, { t: 'text', x: 700, y: 480, s: 'what stops them?', al: 'c', px: 26, col: 'gold', at: 8 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .5, 1, 1.4, 1.8],
          p: ['Bend a beam with plates, and find the spot', 'Run a cyclotron, and say what limits it', 'Explain why half a turn brings ions back together', 'Weigh an electron, and count them on an oil drop', 'Find the magnet that shuts off a magnetron'],
          n: "Two habits will do it. Electric fields change energy. Magnetic fields only change direction. Let's build those up, then come back to the oven." } ] },

      { t: 'Across an electric field', sub: 'A projectile, sideways', s: [
        { k: 'draw', h: 'Straight from the middle',
          n: "Send a beam between two plates. Along the beam, nothing pushes. Across it, there's a steady force. So it's a thrown ball: a parabola between the plates, then a straight line. Here's the gift. Draw that straight line backwards. It goes through the middle of the plates, every time. So to find the spot on a screen, you only need the angle. And if the beam was sped up through a voltage V, the charge and the mass both cancel out of it.",
          items: [
            { t: 'line', x1: 190, y1: 190, x2: 390, y2: 190, col: 'lime', w: 7, at: 0 }, { t: 'line', x1: 190, y1: 400, x2: 390, y2: 400, col: 'lime', w: 7, at: 0 }, { t: 'text', x: 168, y: 190, s: '$+$', al: 'r', col: 'lime', at: 0 }, { t: 'text', x: 168, y: 400, s: '$-$', al: 'r', col: 'lime', at: 0 },
            { t: 'line', x1: 60, y1: 300, x2: 800, y2: 300, col: 'dim', w: 1.6, dash: [6, 7], at: 1 }, { t: 'path', pts: B1, col: 'gold', w: 3, at: 3 }, { t: 'mover', ...A1, q: -1, r: 10, at: 3.5 },
            ...[230, 290, 350].map(x => ({ t: 'arrow', x1: x, y1: 375, x2: x, y2: 335, col: 'rose', w: 2.4, at: 2 })), { t: 'line', x1: 760, y1: 140, x2: 760, y2: 430, col: 'ink', w: 5, at: 6 }, { t: 'text', x: 800, y: 418, s: 'screen', al: 'c', px: 19, at: 6 },
            { t: 'line', x1: 290, y1: 300, x2: 390, y2: 270, col: 'rose', w: 3, dash: [6, 6], at: 5 }, { t: 'circle', x: 290, y: 300, r: 7, fill: 'rose', col: 'rose', at: 6 },
            { t: 'text', x: 520, y: 484, s: '$\\tan\\theta = \\dfrac{qE}m\\dfrac L{v^2} = \\dfrac{EL}{2V}$', al: 'c', px: 26, col: 'lime', at: 8 } ] },
        { k: 'calc', h: 'Where is the spot?', q: 'Electrons accelerated through $1000\\,\\text{V}$ pass plates $5.0\\,\\text{cm}$ long with $E = 1.2\\times10^4\\,\\text{V m}^{-1}$. A screen is $20\\,\\text{cm}$ from the middle of the plates. How far is the spot from the centre line?',
          qn: 'Electrons are accelerated through a thousand volts. They pass plates five centimetres long, with a field of twelve thousand volts per metre. A screen stands twenty centimetres from the middle of the plates. How far off line is the spot?',
          fig: [ { t: 'line', x1: 610, y1: 290, x2: 690, y2: 290, col: 'lime', w: 6 }, { t: 'line', x1: 610, y1: 390, x2: 690, y2: 390, col: 'lime', w: 6 }, { t: 'path', pts: beam(580, 610, 80, 900, 340, .3), col: 'gold', w: 3 }, { t: 'line', x1: 580, y1: 340, x2: 900, y2: 340, col: 'dim', dash: [6, 6], w: 1.6 }, { t: 'line', x1: 900, y1: 220, x2: 900, y2: 400, col: 'ink', w: 4 }, { t: 'brace', x1: 650, y1: 424, x2: 900, y2: 424 }, { t: 'text', x: 775, y: 448, s: '$20\\,\\text{cm}$', al: 'c', px: 20 }, { t: 'brace', x1: 916, y1: 340, x2: 916, y2: 265, col: 'rose', step: 2 }, { t: 'text', x: 928, y: 302, s: '$s$', col: 'rose', step: 2 } ],
          steps: [
            { s: '$mv^2 = 2eV$', why: 'the electric field gives the energy', n: 'The voltage gives the energy. So m v squared is two e V.' },
            { s: '$\\tan\\theta = \\dfrac{EL}{2V} = \\dfrac{12\\,000\\times0.050}{2000} = 0.30$', why: 'sideways speed over forward speed', n: 'The angle is E L over two V. That gives nought point three.' },
            { s: '$s = 20\\times0.30 = 6.0\\,\\text{cm}$', why: 'straight from the middle of the plates', n: 'And from the middle of the plates, twenty times nought point three. Six centimetres. No times, no second stage.' } ] },
        { k: 'q', q: 'The electrons are replaced by negative ions with the same charge and $2000$ times the mass. All the voltages stay the same. The spot on the screen',
          qn: 'Swap the electrons for negative ions with the same charge, and two thousand times the mass. All the voltages stay the same. What happens to the spot?',
          o: ['moves much nearer the centre', 'stays where it is', 'moves much further out', 'moves to the other side'], c: 1, a: 'Stays where it is',
          fig: [ { t: 'path', pts: beam(590, 610, 100, 910, 330, .3), col: 'gold', w: 3 }, { t: 'line', x1: 610, y1: 280, x2: 710, y2: 280, col: 'lime', w: 6 }, { t: 'line', x1: 610, y1: 380, x2: 710, y2: 380, col: 'lime', w: 6 }, { t: 'line', x1: 910, y1: 200, x2: 910, y2: 400, col: 'ink', w: 4 } ],
          w: ['$\\tan\\theta = \\dfrac{EL}{2V}$: no mass and no charge in it', 'Heavier means slower, so it spends longer between the plates', 'So electric fields alone can never give you $e/m$'],
          an: "It stays put. The ions are harder to push, but they're slower, so they're pushed for longer. It cancels exactly. So no electric field can ever weigh an electron by itself." } ] },

      { t: 'Across a magnetic field', sub: 'Circles that keep time', s: [
        { k: 'draw', h: 'Wider, faster, and never late',
          n: "Now a magnetic field. The force is q v B, always sideways, so you get a circle. Its radius is m v over q B. Go faster, and the circle grows. But so does the speed round it, by the same amount. So every lap takes the same time. That's a cyclotron. A proton crosses the gap, gets a kick, and makes a wider half circle. By the time it's back, the voltage has flipped, and it gets another kick. One steady frequency does the lot.",
          items: [
            { t: 'bfield', x: 120, y: 120, w: 420, h: 400, dir: 'in', step: 72, col: 'blue', at: 0 }, { t: 'text', x: 750, y: 142, s: '$qvB = \\dfrac{mv^2}r$', al: 'c', px: 26, at: 1 }, { t: 'text', x: 750, y: 246, s: '$r = \\dfrac{mv}{qB}$', al: 'c', px: 26, col: 'gold', at: 2 }, { t: 'text', x: 750, y: 350, s: '$T = \\dfrac{2\\pi m}{qB}$', al: 'c', px: 28, col: 'lime', at: 5 }, { t: 'text', x: 750, y: 418, s: 'no speed in it', al: 'c', px: 20, col: 'dim', at: 5 },
            { t: 'line', x1: CX - 7, y1: 118, x2: CX - 7, y2: 522, col: 'ink', w: 3, at: 7 }, { t: 'line', x1: CX + 7, y1: 118, x2: CX + 7, y2: 522, col: 'ink', w: 3, at: 7 }, { t: 'text', x: 750, y: 480, s: 'a kick at each crossing', al: 'c', px: 20, col: 'rose', at: 7 },
            { t: 'path', pts: fine, col: 'gold', w: 1.8, dash: [4, 7], at: 7, dur: 2 }, { t: 'mover', x: cyX, y: cyY, q: 1, r: 11, at: 7.5 } ] },
        { k: 'calc', h: 'How much energy, how many laps?', q: 'Protons circle in $B = 1.0\\,\\text{T}$ out to $R = 0.30\\,\\text{m}$. Each crossing gives $30\\,\\text{keV}$. Find the final energy and the number of turns. ($m_p = 1.67\\times10^{-27}\\,\\text{kg}$)',
          qn: 'Protons circle in one tesla, out to a radius of thirty centimetres. Each crossing of the gap gives them thirty kilo electron volts. What is their final energy, and how many turns do they make?',
          fig: [ { t: 'bfield', x: 610, y: 190, w: 300, h: 300, dir: 'in', step: 70, col: 'blue' }, { t: 'circle', x: 760, y: 340, r: 140, col: 'dim' }, { t: 'particle', x: 760, y: 340, r: 118, q: 1, dir: 'in', w: 1.4, v: true, f: true }, { t: 'text', x: 760, y: 168, s: '$R = 0.30\\,\\text{m}$', al: 'c', px: 20 } ],
          steps: [
            { s: '$mv = qBR = 4.8\\times10^{-20}\\,\\text{kg m s}^{-1}$', why: 'from $qvB = mv^2/R$ at the edge', n: 'At the edge, the momentum is q B R.' },
            { s: '$K = \\dfrac{(qBR)^2}{2m} = 6.9\\times10^{-13}\\,\\text{J}$', why: '$K = p^2/2m$', n: 'Energy is momentum squared over two m. Six point nine times ten to the minus thirteen joules.' },
            { s: '$K = 4.3\\,\\text{MeV}$', why: 'divide by $1.60\\times10^{-13}$', n: "That's four point three mega electron volts. And notice: no gap voltage in it." },
            { s: '$\\dfrac{4300}{60} = 72$ turns', why: 'two crossings in every turn', n: 'Two crossings a turn, sixty kilo electron volts a turn, so seventy two turns. Double the voltage, and you get the same energy in half the laps.' } ] },
        { k: 'tip', warn: true, h: 'Who speeds the proton up?', wrong: 'A stronger magnet pushes harder, so it makes the proton go faster.',
          p: 'The magnetic force is at right angles to the motion: no work, ever. The magnet lets the proton stay for more kicks. The gap gives the energy.', strikeAt: 1,
          n: "So the magnet speeds the proton up? No. It only ever pushes sideways, and that does no work. The magnet just keeps the proton in the room long enough to be kicked a hundred and forty times." },
        { k: 'q', q: 'A deuteron has the charge of a proton and twice the mass. In the same magnetic field, the time it takes for one lap, compared with a proton,',
          qn: "A deuteron has a proton's charge, and twice its mass. In the same magnetic field, how long is its lap, compared with a proton's?",
          o: ['depends on its speed', 'is the same', 'is half as long', 'is twice as long'], c: 3, a: 'Twice as long',
          fig: [ { t: 'bfield', x: 590, y: 220, w: 340, h: 200, dir: 'in', step: 66, col: 'blue' }, { t: 'particle', x: 690, y: 320, r: 62, q: 1, dir: 'in', w: 2, v: false, f: false }, { t: 'particle', x: 850, y: 320, r: 62, q: 1, dir: 'in', w: 1, v: false, f: false }, { t: 'text', x: 690, y: 446, s: 'proton', al: 'c', px: 19 }, { t: 'text', x: 850, y: 446, s: 'deuteron', al: 'c', px: 19 } ],
          w: ['$T = \\dfrac{2\\pi m}{qB}$: twice the mass, twice the time', 'Its speed changes the circle, never the lap time'],
          an: 'Twice as long, at any speed. Two pi m over q B has the mass in it, but no v.' } ] },

      { t: 'A lens with no glass', sub: 'Focusing for free', s: [
        { k: 'draw', h: 'Aim badly, arrive well',
          n: "Ions leave a slit. They should all go straight up. They don't. Some lean left, some lean right, like a badly aimed hose. Same speed, so they all make circles of the same size. Now watch where they come down. Nearly the same place! Measured straight across, half a turn forgives a bad aim. That's where a mass spectrometer puts its detector.",
          items: [
            { t: 'line', x1: 90, y1: 440, x2: 226, y2: 440, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 246, y1: 440, x2: 800, y2: 440, col: 'ink', w: 5, at: 0 }, { t: 'text', x: 236, y: 474, s: 'slit', al: 'c', px: 20, at: 0 }, { t: 'bfield', x: 150, y: 120, w: 660, h: 300, dir: 'out', step: 82, col: 'blue', at: 0 },
            ...half(236, 440, 220, 0, { col: 'gold', at: 1 }), ...half(236, 440, 220, -.2, { col: 'violet', at: 3 }), ...half(236, 440, 220, .2, { col: 'rose', at: 3 }),
            { t: 'arrow', x1: 668, y1: 500, x2: 668, y2: 452, col: 'lime', at: 6 }, { t: 'text', x: 668, y: 518, s: 'almost one place', al: 'c', px: 20, col: 'lime', at: 6 } ] },
        { k: 'eq', h: 'Why half a turn forgives', lines: ['\\text{chord} = 2r\\cos\\alpha', '\\cos\\alpha \\approx 1 - \\tfrac12\\alpha^2', '\\text{lands short by } \\; r\\alpha^2'], box: 2, note: 'Example: $\\alpha = 3^\\circ = 0.052$ rad and $r = 20\\,\\text{cm}$: short by only $0.55\\,\\text{mm}$.',
          n: "The path leans by alpha, so the centre of the circle is off by alpha too, and the chord is two r cos alpha. For small angles, cos alpha is one minus half alpha squared. So the ion lands short by r alpha squared. There's no plain alpha, only its square. Three degrees on a twenty centimetre circle costs you half a millimetre." },
        { k: 'q', q: 'The slit is opened so that the ions spread over twice the angle. The line on the detector becomes wider by a factor of about',
          qn: 'Open the slit, so the ions spread over twice the angle. By what factor does the line on the detector get wider?',
          o: ['$2$', '$\\sqrt2$', '$8$', '$4$'], c: 3, a: '$4$',
          fig: [ { t: 'line', x1: 590, y1: 430, x2: 930, y2: 430, col: 'ink', w: 4 }, ...[[-.14, 'violet'], [0, 'gold'], [.14, 'rose']].map(([al, col]) => half(620, 430, 138, al, { col, at: 0 })[0]), { t: 'text', x: 896, y: 460, s: '$r\\alpha^2$', al: 'c', col: 'lime' } ],
          w: ['Width $= r\\alpha^2$: double $\\alpha$, and the square is four times as big', 'It works the other way too: halve the slit, and the line is four times sharper'],
          an: 'Four. The width goes as alpha squared. You get more ions through, but you pay for it twice.' } ] },

      { t: 'Both fields at once', sub: 'Thomson, and a trick worth keeping', s: [
        { k: 'draw', h: 'The balance that weighed an electron',
          n: "Put both fields across one beam, so the two forces oppose. They balance when q E equals q v B. So only one speed goes straight through: E over B. In eighteen ninety seven, J J Thomson used that on cathode rays. First the electric field alone. The beam bends. Then add the magnetic field, until it's straight again. That tells you the speed. And once you know the speed, the bend tells you e over m.",
          items: [
            { t: 'line', x1: 200, y1: 180, x2: 500, y2: 180, col: 'lime', w: 7, at: 0 }, { t: 'line', x1: 200, y1: 400, x2: 500, y2: 400, col: 'lime', w: 7, at: 0 }, { t: 'text', x: 178, y: 180, s: '$+$', al: 'r', col: 'lime', at: 0 }, { t: 'text', x: 178, y: 400, s: '$-$', al: 'r', col: 'lime', at: 0 },
            { t: 'bfield', x: 200, y: 200, w: 300, h: 190, dir: 'in', step: 62, col: 'blue', at: 0, until: 4 }, { t: 'line', x1: 80, y1: 290, x2: 620, y2: 290, col: 'dim', w: 1.6, dash: [6, 7], at: 0 },
            { t: 'mover', x: `80+220*${loop(2.45)}`, y: 290, q: -1, r: 11, at: 0, until: 4 },
            { t: 'arrow', x1: 274, y1: 272, x2: 274, y2: 222, col: 'rose', at: 1, until: 4 }, { t: 'text', x: 285, y: 264, s: '$eE$', col: 'rose', at: 1, until: 4 }, { t: 'arrow', x1: 424, y1: 308, x2: 424, y2: 358, col: 'rose', at: 1, until: 4 }, { t: 'text', x: 435, y: 327, s: '$evB$', col: 'rose', at: 1, until: 4 },
            { t: 'path', pts: B2, col: 'gold', w: 2.4, at: 4 }, { t: 'mover', ...A2, q: -1, r: 11, at: 4, until: 6 }, { t: 'text', x: 634, y: 178, s: '$E$ alone', px: 19, col: 'gold', at: 5 },
            { t: 'bfield', x: 200, y: 200, w: 300, h: 190, dir: 'in', step: 62, col: 'blue', at: 6 }, { t: 'mover', x: `80+220*${loop(2.45)}`, y: 290, q: -1, r: 11, at: 6 }, { t: 'text', x: 634, y: 290, s: '$E$ and $B$', px: 19, col: 'blue', at: 6 },
            { t: 'text', x: 830, y: 230, s: '$v = \\dfrac EB$', al: 'c', px: 28, col: 'lime', at: 2 }, { t: 'text', x: 800, y: 440, s: '$\\dfrac em = \\dfrac{2yE}{B^2L^2}$', al: 'c', px: 28, col: 'gold', at: 8 } ] },
        { k: 'calc', h: 'Do it with a ruler', q: 'Plates $4.0\\,\\text{cm}$ long have $E = 1.0\\times10^4\\,\\text{V m}^{-1}$. The beam leaves them $3.5\\,\\text{mm}$ off line. $B = 0.50\\,\\text{mT}$ over the same length brings it back. Find $v$ and $e/m$.',
          qn: 'The plates are four centimetres long, with a field of ten thousand volts per metre. The beam leaves them three and a half millimetres off line. Half a millitesla brings it back. Find the speed, and e over m.',
          fig: [ { t: 'line', x1: 600, y1: 250, x2: 830, y2: 250, col: 'lime', w: 6 }, { t: 'line', x1: 600, y1: 430, x2: 830, y2: 430, col: 'lime', w: 6 }, { t: 'path', pts: beam(575, 600, 230, 900, 340, .42), col: 'gold', w: 3 }, { t: 'line', x1: 575, y1: 340, x2: 910, y2: 340, col: 'dim', dash: [6, 6], w: 1.6 }, { t: 'brace', x1: 846, y1: 340, x2: 846, y2: 290, col: 'rose' }, { t: 'text', x: 862, y: 322, s: '$y$', col: 'rose' }, { t: 'text', x: 715, y: 458, s: '$L$', al: 'c' } ],
          steps: [
            { s: '$v = \\dfrac EB = 2.0\\times10^7\\,\\text{m s}^{-1}$', why: 'the forces balance', n: 'Balance gives the speed: E over B. Twenty million metres per second.' },
            { s: '$y = \\tfrac12\\cdot\\dfrac{eE}m\\cdot\\left(\\dfrac Lv\\right)^2$', why: '$E$ alone: steady sideways acceleration for $L/v$', n: 'With E alone, the sideways distance is half a t squared, and the time is L over v.' },
            { s: '$\\dfrac em = \\dfrac{2yv^2}{EL^2} = 1.8\\times10^{11}\\,\\text{C kg}^{-1}$', why: 'everything came from a ruler or a meter', n: 'Turn it round, and e over m is one point eight times ten to the eleven coulombs per kilogram. Nearly two thousand times the value for hydrogen. So either the charge is enormous, or the thing is far lighter than any atom. It was lighter.' } ] },
        { k: 'draw', h: 'Let go from rest: an arch',
          n: "Here's the trick that will save the oven. Let a charge go from rest in crossed fields. Up it goes, pushed by E. As it speeds up, B bends it over, and down it comes. How high? Look sideways. Only the magnetic force acts that way, and it's q B times the upward speed. So every step up adds a fixed amount of sideways momentum. Sideways momentum is just q B times the height. At the top it's all sideways, so energy finishes the job.",
          items: [
            { t: 'line', x1: 60, y1: 420, x2: 700, y2: 420, col: 'lime', w: 7, at: 1 }, { t: 'arrow', x1: 70, y1: 260, x2: 70, y2: 170, col: 'lime', at: 2 }, { t: 'text', x: 86, y: 180, s: '$E$', col: 'lime', at: 2 }, { t: 'bfield', x: 110, y: 135, w: 560, h: 270, dir: 'out', step: 66, col: 'blue', at: 1 }, { t: 'text', x: 640, y: 118, s: '$B$ out', col: 'blue', px: 19, at: 1 },
            ...arch(90, 420, 31, 3, 'gold', { at: 2, dur: 2.5 }), { t: 'mover', x: `90+31*(${AU}-sin(${AU}))`, y: `420-31*(1-cos(${AU}))`, q: 1, r: 11, at: 2 }, { t: 'line', x1: 60, y1: 358, x2: 700, y2: 358, col: 'dim', w: 1.6, dash: [6, 7], at: 4 }, { t: 'brace', x1: 690, y1: 420, x2: 690, y2: 358, col: 'rose', at: 4 }, { t: 'text', x: 706, y: 388, s: '$h$', col: 'rose', at: 4 },
            { t: 'text', x: 835, y: 215, s: '$m\\Delta v_x = qB\\,\\Delta y$', al: 'c', px: 22, at: 6 }, { t: 'text', x: 845, y: 290, s: '$mv_x = qBy$', al: 'c', px: 25, col: 'gold', at: 8 }, { t: 'text', x: 845, y: 470, s: '$h = \\dfrac{2mE}{qB^2}$', al: 'c', px: 27, col: 'lime', at: 9 }, { t: 'text', x: 380, y: 480, s: '$\\tfrac12mv_x^2 = qEh$', al: 'c', px: 24, at: 9 } ] },
        { k: 'q', q: 'The magnetic field is doubled and the electric field is kept the same. The height of the arches becomes',
          qn: 'Double the magnetic field, and keep the electric field the same. What happens to the height of the arches?',
          o: ['a quarter', 'a half', 'the same', 'double'], c: 0, a: 'A quarter',
          fig: [ { t: 'line', x1: 590, y1: 400, x2: 930, y2: 400, col: 'lime', w: 5 }, ...arch(610, 400, 46, 1, 'gold', {}), { t: 'mover', x: '610+46*(1.5*t-2*pi*floor(1.5*t/(2*pi))-sin(1.5*t))', y: '400-46*(1-cos(1.5*t))', q: 1, r: 10 }, { t: 'text', x: 755, y: 252, s: '$h = \\dfrac{2mE}{qB^2}$', al: 'c', px: 22 } ],
          w: ['$h\\propto\\dfrac1{B^2}$', 'So a strong enough magnet keeps a charge as near the plate as you like'],
          an: 'A quarter. It goes as one over B squared. So with enough magnet, the charge never gets away from the plate. Hold that thought.' } ] },

      { t: 'Counting charges', sub: 'Hall and Millikan', s: [
        { k: 'draw', h: 'A current pushed to one side',
          n: "Two quick ones. Run a current through a strip in a magnetic field. The moving charges get pushed to one edge, and they pile up until their own electric field pushes back just as hard. So there's a voltage across the strip. It's B I over n q t, where t is the thickness. It's tiny in metals, with their crowd of electrons, and big in semiconductors. And its sign tells you the sign of the charges doing the moving.",
          items: [
            { t: 'rect', x: 100, y: 210, w: 500, h: 170, col: 'ink', at: 1 }, { t: 'bfield', x: 110, y: 216, w: 480, h: 158, dir: 'in', step: 78, col: 'blue', at: 1 }, { t: 'arrow', x1: 24, y1: 295, x2: 92, y2: 295, col: 'gold', at: 1 }, { t: 'text', x: 54, y: 268, s: '$I$', al: 'c', col: 'gold', at: 1 },
            ...[0, 1, 2, 3].map(i => ({ t: 'mover', x: `590-490*${loop(6, i * 1.5)}/6`, y: `${265 + 24 * i}-${10 + 6 * i}*${loop(6, i * 1.5)}/6`, q: -1, r: 9, at: 1 })),
            ...[150, 230, 310, 390, 470, 550].map(x => ({ t: 'text', x, y: 192, s: '$-$', al: 'c', col: 'violet', at: 2 })), ...[150, 230, 310, 390, 470, 550].map(x => ({ t: 'text', x, y: 398, s: '$+$', al: 'c', col: 'rose', at: 2 })),
            { t: 'text', x: 780, y: 205, s: '$vB = \\dfrac{V_H}w$', al: 'c', px: 25, at: 3 }, { t: 'text', x: 780, y: 335, s: '$V_H = \\dfrac{BI}{nqt}$', al: 'c', px: 29, col: 'lime', at: 4 }, { t: 'text', x: 350, y: 460, s: '$t$: thickness, along the field', al: 'c', px: 20, col: 'dim', at: 4 } ] },
        { k: 'draw', h: 'Two times on a stopwatch',
          n: "And Millikan. One oil drop, in air, with a few spare electrons. With no field it drifts down at a steady speed, so the drag equals the weight. Switch the field on, and it drifts up. Drag goes as speed, so a speed is a force. Compare the two times, and you've got the charge. Then let it pick up another electron, and time it again. The answers only ever go up in steps of one point six times ten to the minus nineteen. Charge comes in lumps.",
          items: [
            { t: 'line', x1: 90, y1: 140, x2: 430, y2: 140, col: 'lime', w: 8, at: 0 }, { t: 'line', x1: 90, y1: 470, x2: 430, y2: 470, col: 'lime', w: 8, at: 0 }, { t: 'text', x: 448, y: 140, s: '$+$', col: 'lime', at: 3 }, { t: 'text', x: 448, y: 470, s: '$-$', col: 'lime', at: 3 },
            { t: 'line', x1: 180, y1: 220, x2: 340, y2: 220, col: 'dim', w: 2, dash: [6, 6], at: 1 }, { t: 'line', x1: 180, y1: 400, x2: 340, y2: 400, col: 'dim', w: 2, dash: [6, 6], at: 1 },
            { t: 'mover', x: 260, y: table([0, 5, 7, 7.1], [220, 400, 220, 220], loop(7)), r: 13, col: 'gold', at: 1 },
            { t: 'text', x: 700, y: 180, s: 'down: $mg = kd/t_f$', al: 'c', px: 24, at: 2 }, { t: 'text', x: 700, y: 262, s: 'up: $qE - mg = kd/t_r$', al: 'c', px: 24, at: 3 }, { t: 'text', x: 700, y: 360, s: '$q = \\dfrac{mg}E\\left(1+\\dfrac{t_f}{t_r}\\right)$', al: 'c', px: 27, col: 'lime', at: 5 }, { t: 'text', x: 700, y: 450, s: '$3e,\\ 4e,\\ 5e,\\ 6e\\ \\dots$', al: 'c', px: 26, col: 'gold', at: 7 } ] },
        { k: 'q', q: 'An oil drop with $4$ spare electrons hangs still with $600\\,\\text{V}$ across the plates. Its charge changes, and now it hangs still at $480\\,\\text{V}$. It now has',
          qn: 'An oil drop with four spare electrons hangs still, with six hundred volts across the plates. Its charge changes, and now it hangs still at four hundred and eighty. How many spare electrons does it have?',
          o: ['$3$', '$6$', '$5$', '$8$'], c: 2, a: '$5$',
          fig: [ { t: 'line', x1: 620, y1: 200, x2: 900, y2: 200, col: 'lime', w: 7 }, { t: 'line', x1: 620, y1: 430, x2: 900, y2: 430, col: 'lime', w: 7 }, { t: 'circle', x: 760, y: 315, r: 15, col: 'gold', fill: 'gold' }, { t: 'arrow', x1: 760, y1: 294, x2: 760, y2: 236, col: 'rose' }, { t: 'text', x: 776, y: 248, s: '$qE$', col: 'rose' }, { t: 'arrow', x1: 760, y1: 336, x2: 760, y2: 394, col: 'rose' }, { t: 'text', x: 776, y: 384, s: '$mg$', col: 'rose' } ],
          w: ['$qE = mg$ both times, so $q\\times V$ is the same', '$4\\times600 = n\\times480$, so $n = 5$'],
          an: 'Five. The weight is the same, so charge times voltage is the same. Two thousand four hundred over four hundred and eighty.' } ] },

      { t: 'Back to the oven', sub: 'And how to collect the marks', s: [
        { k: 'draw', h: 'The same book-keeping, going round',
          n: "Look down the wire. The electric force points straight out from the centre, so it can't turn anything. Only the magnetic force can. An electron moving out at v r is pushed sideways, with a torque of e v r B, times r. So every step outwards adds angular momentum, and how much it has depends only on how far out it is. At the ring, it must have half e B, times b squared minus a squared. But its speed there is fixed by the voltage. Too much field, and it can't pay.",
          items: [
            ...oven(290, 320, 185, { at: 0 }), { t: 'line', x1: 290, y1: 320, x2: 412, y2: 320, col: 'blue', w: 3, at: 1 }, { t: 'text', x: 362, y: 300, s: '$r$', al: 'c', col: 'blue', at: 3 },
            ...shot(M1, 290, 320, 5.05, 4, 0, { col: 'gold', at: 4 }),
            { t: 'charge', x: 420, y: 320, q: -1, r: 13, at: 3 }, { t: 'arrow', x1: 436, y1: 320, x2: 530, y2: 320, col: 'gold', at: 3 }, { t: 'text', x: 540, y: 320, s: '$v_r$', col: 'gold', at: 3 }, { t: 'arrow', x1: 420, y1: 336, x2: 420, y2: 410, col: 'rose', at: 3 }, { t: 'text', x: 406, y: 398, s: '$ev_rB$', al: 'r', col: 'rose', px: 19, at: 3 },
            { t: 'text', x: 770, y: 180, s: '$\\dfrac{\\Delta L}{\\Delta t} = eB\\,r\\,\\dfrac{\\Delta r}{\\Delta t}$', al: 'c', px: 24, at: 4 }, { t: 'text', x: 770, y: 262, s: '$L = \\tfrac12eB(r^2-a^2)$', al: 'c', px: 25, col: 'lime', at: 5 }, { t: 'text', x: 770, y: 390, s: 'wire: radius $a$', al: 'c', px: 19, col: 'rose', at: 5 }, { t: 'text', x: 770, y: 424, s: 'ring: radius $b$', al: 'c', px: 19, at: 5 } ] },
        { k: 'eq', h: 'The cut-off', lines: ['mvb = \\tfrac12eB_c(b^2-a^2)', 'v = \\sqrt{\\frac{2eV}m}', 'B_c = \\frac{2b}{b^2-a^2}\\sqrt{\\frac{2mV}e}'], box: 2, note: 'For $a = 2\\,\\text{mm}$, $b = 4\\,\\text{mm}$, $V = 4000\\,\\text{V}$: $B_c = 0.14\\,\\text{T}$.',
          n: "At the limit, the electron just skims the ring, so all its speed is round the circle, and its angular momentum is m v b. The speed comes from the voltage, and the magnet has no say. Put them together. For a two millimetre wire in a four millimetre ring, that's nought point one four tesla. A magnet you can hold in your hand." },
        { k: 'tip', oly: true, h: 'What we never used', p: 'We never asked how $E$ changes from wire to ring. Only $V$ matters, and $L$ depends only on $r$. So the answer survives even when the cloud of electrons changes the field. Look for a quantity that depends only on where the particle is.',
          n: "Notice what we never used: the electric field between the wire and the ring. That field's a mess, because the crowd of electrons changes it. It doesn't matter. Energy needs only the voltage. Angular momentum needs only the radius. Two things that don't care about the path beat any amount of solving." },
        { k: 'tip', h: 'Round 2: energy first, then the turn', p: '1. Speed from $qV = \\tfrac12mv^2$: say that $B$ does no work. 2. Derive $r = mv/qB$ in one line. 3. Check $K$ against $mc^2$: above $1\\%$, use $p = qBr$ with $E^2 = p^2c^2+m^2c^4$. 4. Electron? Reverse the force.',
          n: "In Round two, get the speed from the electric field, and say that the magnet does no work. Derive the radius in one line. Then check the energy against m c squared. For an electron, five kilo electron volts is already one per cent. Past that, p equals q B r still holds, but p is the relativistic one." },
        { k: 'xq', ctx: 'A selector with $E = 3.0\\times10^4\\,\\text{V m}^{-1}$, $B_1 = 0.15\\,\\text{T}$ feeds $\\text{Mg}^+$ ions of mass $24\\,\\text{u}$ and $25\\,\\text{u}$ into $B_2 = 0.40\\,\\text{T}$. They make half a turn.',
          ctxn: 'In the style of Round two. A velocity selector has an electric field of thirty thousand volts per metre, and a magnetic field of nought point one five tesla. It feeds magnesium ions, of mass twenty four and twenty five, into a second field of nought point four tesla, where they make half a turn.',
          fig: [ { t: 'line', x1: 590, y1: 490, x2: 930, y2: 490, col: 'ink', w: 4 }, { t: 'path', pts: Array.from({ length: 41 }, (_, i) => [f1(745 - 130 * Math.cos(i / 40 * PI)), f1(490 - 130 * Math.sin(i / 40 * PI))]), col: 'gold', w: 3 }, { t: 'path', pts: Array.from({ length: 41 }, (_, i) => [f1(757 - 142 * Math.cos(i / 40 * PI)), f1(490 - 142 * Math.sin(i / 40 * PI))]), col: 'violet', w: 3 }, { t: 'text', x: 750, y: 440, s: '$B_2$', al: 'c', col: 'blue', at: 0 } ],
          parts: [
            { q: 'Find the speed of the ions, and $r$ for mass $24$.', qn: 'First, find the speed of the ions, and the radius for mass twenty four.', m: 3,
              a: ['M1 $qE = qvB_1$, so $v = 2.0\\times10^5\\,\\text{m s}^{-1}$', 'M1 $qvB_2 = mv^2/r$, so $r = \\dfrac{mv}{qB_2}$', 'A1 $r = 0.12\\,\\text{m}$ ($0.1245$)'],
              an: 'The selector passes E over B, two hundred thousand metres per second, whatever the mass. Then r is m v over q B, which is twelve centimetres.' },
            { q: 'How far apart do the two kinds land?', qn: 'Next, how far apart do the two kinds land?', m: 2,
              a: ['M1 Same $v$, so $r\\propto m$ and $2\\Delta r = 2r\\times\\tfrac1{24}$', 'A1 $10\\,\\text{mm}$'],
              an: 'They share one speed, so the radius goes as the mass. Two r over twenty four: ten millimetres.' },
            { q: 'The beam spreads by $4.0^\\circ$ each side. Are the lines separate?', qn: 'Last, the beam spreads by four degrees on each side. Are the two lines separate?', m: 3,
              a: ['M1 Chord $2r\\cos\\alpha$, so each line has width $r\\alpha^2$', 'A1 $0.1245\\times0.0698^2 = 0.61\\,\\text{mm}$', 'B1 Much less than $10\\,\\text{mm}$: separate'], w: '$\\alpha$ must be in radians.',
              an: 'Each line is r alpha squared wide, with alpha in radians. Nought point six of a millimetre. Easily separate.' } ] },
        { k: 'sum', p: ['$E$ changes energy; $B$ only changes direction', 'Plates: straight from the middle, $\\tan\\theta = EL/2V$', '$r = mv/qB$, and $T = 2\\pi m/qB$ has no speed in it', 'Half a turn focuses: short by only $r\\alpha^2$', 'Crossed fields: $v = E/B$, and $mv_x = qBy$', 'Magnetron: $L = \\tfrac12eB(r^2-a^2)$ against $mvb$'],
          n: "So what's stopping the electrons? Not a wall, and not a loss of energy. The further out they get, the more they have to go round, and above the cut-off there's no speed left for going out. Energy from one field, turning from the other. Keep those two accounts apart, and the rest is book-keeping." } ] },
    ],
  });
})();
