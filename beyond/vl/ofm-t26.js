// OFM Physics topic 26 · Nuclear physics (one lesson for the whole topic)
// Colours: protons rose, neutrons blue, the strong force and binding lime, alpha particles and energies gold, what is made violet.
(function () {
  'use strict';
  const PI = Math.PI, P_ = 'rose', N_ = 'blue', PF = '#c9765a', NF = '#4f8fc4';
  const mod = (e, P) => `((${e})-${P}*floor((${e})/${P}))`;
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 19 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2 }, o);
  const dash = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at, w: 2.8 }, o);
  const dot = (x, y, r, kind, at, o) => Object.assign({ t: 'circle', x, y, r, col: kind ? '#ffd0c0' : '#c6e4ff', fill: kind ? PF : NF, w: 1.4, at }, o);
  // k goes 0 → 1 while e goes from a to a + 1
  const step = (e, a) => `((abs(${e}-${a})-abs(${e}-${a + 1})+1)/2)`;
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

  // nucleons packed in a disc of radius RR, each of radius r, k protons among them
  const pack = (cx, cy, RR, r, seed, share) => { const R = rng(seed), out = []; for (let j = -9; j <= 9; j++) for (let i = -9; i <= 9; i++) { const x = (i + (j & 1) / 2) * 2 * r, y = j * 1.732 * r; if (Math.hypot(x, y) <= RR - r + 1) out.push([cx + x, cy + y]); } return out.map(p => [p[0], p[1], R() < (share || .45) ? 1 : 0]); };

  // the balance: the beam tips towards the separate nucleons
  const TH = '(0.12*(1-exp(-1.3*t)))', bx = (s, th) => `480${s > 0 ? '+' : '-'}250*cos(${th})`, by = (s, th) => `200${s > 0 ? '+' : '-'}250*sin(${th})`;
  const pan = (s, th, list, o) => { const X = th ? bx(s, th) : 480 + s * 250, Y = th ? by(s, th) : 200; const add = (v, d) => typeof v === 'number' ? v + d : `${v}+${d}`; return [{ t: 'art', x: X, y: Y, paths: [{ d: 'M0 0 L-95 130 M0 0 L95 130', col: 'dim', w: 2 }, { d: 'M-110 130 L110 130 Q90 158 0 158 Q-90 158 -110 130 Z', fill: 'rgba(228,238,178,.16)', col: 'lime', w: 2.4 }], ...o }, ...list.map(q => Object.assign(dot(add(X, q[0]), add(Y, q[1]), 21, q[2]), o))]; };
  const HE = [[-19, 108, 1], [19, 108, 0], [-19, 71, 0], [19, 71, 1]], APART = [[-72, 108, 1], [-24, 108, 0], [24, 108, 1], [72, 108, 0]];

  // alpha particles passing a nucleus at (480, 310): closest head-on distance 64 px, found by stepping the motion
  const shot = b => { let x = 90, y = 310 - b, vx = 1, vy = 0; const pts = [[x, y]], K = 64 / 2; for (let i = 0; i < 2600; i++) { const dx = x - 480, dy = y - 310, r = Math.hypot(dx, dy), a = K / (r * r * r) * .5; vx += a * dx; vy += a * dy; x += vx * .5; y += vy * .5; if (i % 8 === 0) pts.push([x, y]); if (x < 84 || x > 905 || y < 112 || y > 508) break; } return pts; };
  const SHOTS = [188, 128, 76, 36, 9, -60, -110, -170];

  // head-on approach: 2.88 × 79 / r MeV against 5 MeV; graph box x 130 … 870 for 0 … 200 fm
  const RT = `(45.5*sqrt(1+(1.15*(${mod('t', 7)}-3.5))^2))`, FX = r => 130 + 3.7 * r;

  // binding energy per nucleon (MeV), measured
  const BA = [[2, 1.11], [3, 2.83], [4, 7.07], [6, 5.33], [7, 5.61], [9, 6.46], [11, 6.93], [12, 7.68], [16, 7.98], [20, 8.03], [24, 8.26], [28, 8.45], [40, 8.55], [56, 8.79], [62, 8.79], [84, 8.72], [120, 8.50], [138, 8.39], [158, 8.20], [184, 8.01], [208, 7.87], [235, 7.59]];
  const gx = a => 110 + a * 3.25, gy = b => 470 - b * 36;
  const Z0 = '(x/(2+0.015388*x^(2/3)))', CV = '15.8', CS = CV + '-18.3*x^(-1/3)', CC = CS + `-0.714*${Z0}*(${Z0}-1)/x^(4/3)`, CA = CC + `-23.2*(1-2*${Z0}/x)^2`;

  // a hundred nuclei, each with its own moment to go; one half-life lasts four seconds on the screen
  const RR = rng(45), LIFE = Array.from({ length: 100 }, () => -Math.log(1 - RR()) / Math.LN2), left = h => LIFE.filter(v => v > h).length;

  // uranium-238 to lead-206, drawn to scale on a chart of N against Z
  const cx = Z => 150 + (Z - 81) * 38, cy = N => 505 - (N - 123) * 15.5, CH = ['a', 'b', 'b', 'a', 'a', 'a', 'a', 'a', 'b', 'b', 'a', 'b', 'b', 'a'];
  const ST = [[92, 146]]; CH.forEach(c => { const [z, n] = ST[ST.length - 1]; ST.push(c === 'a' ? [z - 2, n - 2] : [z + 1, n - 1]); });
  const U = mod('t', 18), walk = (i, f) => `${f(ST[0][i]).toFixed(1)}` + CH.map((c, k) => { const d = f(ST[k + 1][i]) - f(ST[k][i]); return `${d < 0 ? '-' : '+'}${Math.abs(d).toFixed(1)}*${step(U, k)}`; }).join('');

  // the belt of stable nuclei
  const BELT = Array.from({ length: 42 }, (_, i) => { const a = 4 + i * 4.95, z = a / (2 + .015388 * Math.pow(a, 2 / 3)); return [z, a - z]; }), qx = z => 120 + z * 5, qy = n => 490 - n * 2.4;

  // a drop that stretches and breaks: two half-drops moving apart
  const F = mod('t', 8), FD = `(150*${step(`(${F}/4)`, 0)}^3+90*${step(`((${F}-4)/3)`, 0)})`, FR = `(74-15*${step(`(${F}/3)`, 0)})`, GO = `(1+sign(${F}-3.1))/2`;

  BVL.add('ofm-t26', {
    title: 'Nuclear physics: the missing mass',
    intro: 'A nucleus weighs less than the pieces it is made of. Follow that missing mass and you get binding energy, the curve behind both reactors and stars, radioactive decay, and the radium the Curies found in tonnes of rock.',
    chapters: [
      { t: 'The scales that will not balance', sub: 'Four nucleons against the same four', s: [
        { k: 'draw', h: 'Same pieces, different weight',
          n: "Take two protons and two neutrons. Now take a helium nucleus, which is two protons and two neutrons. Put them on a perfect balance, and it tips. The helium is lighter, by three quarters of a percent. Nothing fell off, and nothing was left out. So where did the mass go?",
          items: [
            L(480, 200, 480, 480, 'dim', 0, { w: 6 }), L(400, 482, 560, 482, 'dim', 0, { w: 6 }),
            { t: 'art', x: 480, y: 200, paths: [{ d: 'M-250 0 L250 0', col: 'ink', w: 6 }], at: 0, until: 2 }, { t: 'art', x: 480, y: 200, rot: `(6.875*(1-exp(-1.3*t)))`, paths: [{ d: 'M-250 0 L250 0', col: 'ink', w: 6 }], at: 2, dur: .05 },
            ...pan(1, '', APART, { at: 0, until: 2 }), ...pan(-1, '', HE, { at: 1, until: 2 }), ...pan(1, TH, APART, { at: 2, dur: .05 }), ...pan(-1, TH, HE, { at: 2, dur: .05 }),
            { t: 'circle', x: 480, y: 200, r: 9, fill: 'gold', col: 'gold', at: 0 },
            T(730, 462, '2 protons, 2 neutrons, apart', 'ink', 0, { al: 'c' }), T(230, 462, 'one helium-4 nucleus', 'ink', 1, { al: 'c' }), T(230, 492, '0.75% lighter', 'gold', 3, { al: 'c', px: 24 }), T(480, 130, 'where did it go?', 'gold2', 5, { al: 'c', px: 22 }) ] },
        { k: 'pts', h: 'What the missing mass will explain',
          p: ['How big a nucleus is, and what holds it together', 'Binding energy, and the one curve worth memorising', 'Why some nuclei decay, and how to time them', 'Fission, fusion, and how much radium hides in a tonne of uranium'],
          n: "It left as energy, and that one fact runs this whole topic. We'll find the nucleus, weigh it, watch it decay, split it and fuse it. Then we'll work out how much radium is hiding in a tonne of uranium." },
      ] },

      { t: 'Finding the nucleus', sub: 'One bounce in several thousand', s: [
        { k: 'draw', h: 'Fire alpha particles at gold',
          n: "Fire alpha particles at gold foil. Nearly all go straight through, so atoms are mostly empty. But about one in several thousand comes back. Rutherford compared it to firing a naval shell at tissue paper and being hit by it. Something in there is tiny, positive, and very heavy.",
          items: [
            ...[0, 1, 2, 3].flatMap(i => [0, 1, 2, 3, 4].flatMap(j => { const x = 420 + i * 86 + (j & 1) * 43, y = 142 + j * 79; return [{ t: 'circle', x, y, r: 42, col: 'rgba(159,179,164,.45)', w: 1.4, at: 0 }, { t: 'circle', x, y, r: 3, fill: P_, col: P_, at: 4, dur: .6 }]; })),
            ...[118, 163, 202, 245, 288, 330, 371, 412, 452].map((y, i) => ({ t: 'mover', x: `60+${mod(`210*t+${i * 177 % 860}`, 860)}`, y, r: 5, trail: .35, at: 0 })),
            { t: 'mover', x: `588-abs(${mod('210*t', 1060)}-530)`, y: 300, r: 7, col: 'red', trail: .5, at: 2 },
            T(70, 492, 'alpha particles', 'gold2', 0, { px: 18 }), T(600, 521, 'gold atoms (the nuclei are drawn far too big)', 'dim', 4, { al: 'c', px: 17 }), T(70, 267, 'one comes back', 'red', 2, { px: 18 }) ] },
        { k: 'draw', h: 'Only a near miss turns it round',
          n: "Zoom in on one nucleus. An alpha that passes far away hardly notices. Aim closer, and the electric push bends it more. Aim dead centre, and it stops, then comes straight back. A charge smeared through the whole atom could never push that hard.",
          items: [
            { t: 'circle', x: 480, y: 310, r: 11, fill: PF, col: P_, at: 0 }, T(480, 342, 'nucleus $+Ze$', P_, 0, { px: 18, al: 'c' }),
            ...SHOTS.flatMap((b, i) => { const p = shot(b), e = p[p.length - 1], f = p[p.length - 4], at = Math.abs(b) > 105 ? 1 : b === 9 ? 3 : 2, c = at === 3 ? 'red' : at === 2 ? 'gold' : 'gold2'; return [{ t: 'path', pts: p, col: c, w: 2.6, at, dur: 3 }, A(f[0], f[1], e[0], e[1], c, at + .7, { hs: 13, dur: .3 })]; }),
            T(655, 240, 'far: a small bend', 'gold2', 1, { px: 20 }), T(655, 310, 'closer: a big bend', 'gold', 2, { px: 20 }), T(655, 380, 'head-on: straight back', 'red', 3, { px: 20 }) ] },
        { k: 'draw', h: 'How close does it get?',
          n: "Follow the energy. It comes in with five million electronvolts, all kinetic. As it climbs towards the nucleus, kinetic turns into electric potential energy. Where the curve meets five, nothing is left to climb with. It stops there, forty five femtometres out. Gold's radius is only seven, so it never touches.",
          items: [
            L(130, 135, 870, 135, 'dim', 0, { w: 1.2 }), { t: 'circle', x: 130, y: 135, r: 15, fill: PF, col: P_, at: 0 }, T(106, 135, 'gold', P_, 0, { al: 'r', px: 18 }), { t: 'mover', x: `130+3.7*${RT}`, y: 135, q: 1, r: 11, at: 0 },
            { t: 'graph', x: 130, y: 205, w: 740, h: 265, xr: [0, 200], yr: [0, 9], fns: [{ f: '227.5/x', a: 25, col: 'rose' }], yt: [[5, '5']], xt: [50, 100, 150], trace: { x: RT }, at: 0.5, dur: 1.5 },
            T(146, 192, 'energy (MeV)', 'dim', .5, { px: 17 }), T(870, 508, 'distance $r$ (fm)', 'dim', .5, { al: 'r', px: 17 }),
            L(130, 322.8, 870, 322.8, 'gold', 1, { w: 2.6 }), T(864, 302, 'total energy $K = 5$ MeV', 'gold', 1, { al: 'r' }), T(315, 444, 'electric potential energy', P_, 2, {}), T(864, 365, 'the gap is the kinetic energy', 'dim', 2, { px: 17, al: 'r' }),
            dash(FX(45.5), 150, FX(45.5), 470, 'lime', 4), T(FX(45.5) + 10, 240, '$d = \\dfrac{2Ze^2}{4\\pi\\varepsilon_0K} = 45$ fm', 'lime', 4), L(FX(7), 455, FX(7), 485, 'ink', 5, { w: 3 }), T(FX(7), 510, 'gold ends here, 7 fm', 'ink', 5, { px: 17 }) ] },
        { k: 'q', q: 'An α particle of energy $K$, fired head-on at a nucleus of proton number $Z$, gets within $d$. Another, of energy $2K$, is fired at a nucleus of proton number $Z/2$. It gets within',
          qn: 'An alpha of energy K, fired head-on at a nucleus of proton number Z, gets within a distance d. Now double the energy, and halve the proton number. How close does it get?',
          o: ['$4d$', '$d$', '$d/2$', '$d/4$'], c: 3, a: '$d = \\dfrac{2Ze^2}{4\\pi\\varepsilon_0K} \\propto \\dfrac ZK$, so $d/4$',
          w: ['At the turning point $K = \\dfrac{(2e)(Ze)}{4\\pi\\varepsilon_0d}$', 'Halving $Z$ halves $d$; doubling $K$ halves it again', '$d$ comes from thinking the two changes cancel'],
          an: "A quarter of d. At the turning point, K equals two Z e squared over four pi epsilon nought d. So d goes as Z over K. Halving Z halves it, and doubling K halves it again. They work together, they don't cancel." },
        { k: 'draw', h: 'Nucleons pack like marbles',
          n: "How does size grow? Nucleons pack like marbles in a bag. So the volume goes as A, and the radius as the cube root of A. Every nucleus has the same density: a teaspoon of it would weigh about a billion tonnes.",
          items: [
            ...pack(230, 290, 62, 21, 5, .48).map((p, i) => dot(p[0], p[1], 20, p[2], .5, { dur: .5 })), ...pack(620, 290, 146, 21, 11, .42).map((p, i) => dot(p[0], p[1], 20, p[2], 1, { dur: .4 + i * .05 })),
            { t: 'circle', x: 230, y: 290, r: 70, col: 'dim', dash: [5, 5], w: 1.8, at: 2 }, { t: 'circle', x: 620, y: 290, r: 140, col: 'dim', dash: [5, 5], w: 1.8, at: 2 },
            T(230, 400, '$A = 27$', 'ink', .5, { al: 'c' }), T(230, 430, '$R = 3.6$ fm', 'gold', 2, { al: 'c' }), T(620, 455, '$A = 216$: eight times as many', 'ink', 1, { al: 'c' }), T(620, 485, '$R = 7.2$ fm: only twice as wide', 'gold', 2, { al: 'c' }),
            T(230, 130, '$R = R_0A^{1/3}$', 'gold', 2, { al: 'c', px: 26 }), T(230, 172, '$R_0 = 1.2$ fm', 'dim', 2, { al: 'c', px: 18 }), T(230, 485, '$\\rho \\approx 2.3\\times10^{17}\\,\\text{kg m}^{-3}$', 'lime', 3, { al: 'c' }), T(230, 515, 'for both', 'lime', 3, { al: 'c', px: 18 }) ] },
        { k: 'q', q: 'A nucleus of uranium-238 is compared with one of helium-4. Roughly how many times larger are its radius and its density?',
          qn: 'Compare a uranium two three eight nucleus with helium four. Roughly how many times larger are its radius and its density?',
          o: ['radius 60, density the same', 'radius 4, density the same', 'radius 4, density 60', 'radius 8, density 7'], c: 1, a: 'Radius $\\times\\,(238/4)^{1/3} \\approx 4$, density the same',
          w: ['$R \\propto A^{1/3}$, and the cube root of about 60 is about 4', 'Mass and volume both grow as $A$, so density does not change', '60 is the ratio of the masses; 8 comes from a square root'],
          an: "Radius about four, and the same density. It has sixty times the nucleons, and the cube root of sixty is about four. Mass and volume both grow by sixty, so density can't change. Eight would be a square root." },
      ] },

      { t: 'What holds it together', sub: 'And what it costs to take apart', s: [
        { k: 'draw', h: 'A tug of war inside',
          n: "All those protons repel each other. So why doesn't it burst? The strong force. It pulls much harder, but only on neighbours, within about three femtometres. Pick one proton. It's held by the few it touches, and pushed by every other proton, however far. Remember that difference. It decides everything later.",
          items: [
            ...pack(330, 318, 190, 27, 29, .42).filter(p => Math.hypot(p[0] - 330, p[1] - 318) > 2).map((p, i) => dot(p[0], p[1], 25, p[2], 0, { dur: .5 })), dot(330, 318, 25, 1, 0, {}),
            { t: 'circle', x: 330, y: 318, r: 30, col: 'gold', w: 4, at: 4 },
            ...pack(330, 318, 190, 27, 29, .42).filter(p => { const d = Math.hypot(p[0] - 330, p[1] - 318); return d > 2 && d < 60; }).flatMap(p => [{ t: 'circle', x: p[0], y: p[1], r: 25, col: 'lime', w: 5, at: 5 }, L(330 + (p[0] - 330) * .32, 318 + (p[1] - 318) * .32, 330 + (p[0] - 330) * .72, 318 + (p[1] - 318) * .72, 'lime', 5, { w: 7 })]),
            ...pack(330, 318, 190, 27, 29, .42).filter(p => p[2] && Math.hypot(p[0] - 330, p[1] - 318) > 60).map(p => dash(p[0], p[1], 330 + (p[0] - 330) * .999 * 62 / Math.hypot(p[0] - 330, p[1] - 318), 318 + (p[1] - 318) * 62 / Math.hypot(p[0] - 330, p[1] - 318), '#ffe3da', 5.5, { w: 2 })),
            T(560, 190, 'strong force', 'lime', 2, { px: 24 }), T(560, 224, 'very strong, all nucleons alike', 'lime', 2), T(560, 254, 'only neighbours, under 3 fm', 'lime', 3), T(560, 340, 'electric repulsion', P_, 0, { px: 24 }), T(560, 374, 'weaker, protons only', P_, 5), T(560, 404, 'every proton, at any distance', P_, 5) ] },
        { k: 'eq', h: 'Mass defect and binding energy',
          lines: ['\\Delta m = Zm_p + (A-Z)m_n - M_{\\text{nucleus}}', 'B = \\Delta m\\,c^2', '\\Delta m = Z\\,m(^1\\text{H}) + (A-Z)m_n - M_{\\text{atom}}', '1\\,\\text{u} \\;\\leftrightarrow\\; 931.5\\,\\text{MeV}'], box: 1, at: [1, 2, 3, 5],
          note: 'Hydrogen atoms bring $Z$ electrons, and the atom has $Z$ electrons: they cancel.',
          n: "Now back to the balance. Parts minus whole is the mass defect, delta m. Times c squared, it's the binding energy, the work needed to pull the nucleus completely apart. Tables give the masses of atoms, so use hydrogen atoms for the protons. Then the electrons cancel. And one mass unit is nine hundred and thirty one point five M E V." },
        { k: 'calc', h: 'Helium on the balance', q: 'Find the binding energy per nucleon of $^4$He. Atomic masses: $^4$He $4.002603\\,\\text{u}$, $^1$H $1.007825\\,\\text{u}$; neutron $1.008665\\,\\text{u}$.',
          qn: 'Find the binding energy per nucleon of helium four, from the masses on the board.',
          steps: [
            { s: 'Parts: $2(1.007825) + 2(1.008665) = 4.032980\\,\\text{u}$', why: 'two hydrogen atoms and two neutrons', n: 'Two hydrogen atoms and two neutrons come to four point zero three two nine eight.' },
            { s: '$\\Delta m = 4.032980 - 4.002603 = 0.030377\\,\\text{u}$', why: 'keep every decimal: this is a small difference', n: 'Take away the helium. Keep every decimal place, because this is a small difference between big numbers.' },
            { s: '$B = 0.030377\\times931.5 = 28.3\\,\\text{MeV}$', why: 'straight from u to MeV, never through kilograms', n: 'Times nine hundred and thirty one point five: twenty eight point three M E V.' },
            { s: '$\\dfrac BA = \\dfrac{28.3}{4} = 7.07\\,\\text{MeV}$ per nucleon', why: 'a chemical bond is a few eV', n: "Share it among four nucleons, seven point zero seven each. A chemical bond is worth a few electronvolts. This is a million times more." } ] },
        { k: 'tip', warn: true, h: 'Binding energy is not stored energy', wrong: 'A nucleus with a large binding energy has a lot of energy to release.', strikeAt: 1,
          p: 'Binding energy has already left. It is what you must pay to take the nucleus apart. A large $B/A$ means the nucleus is low in energy and hard to break.',
          n: "People hear binding energy and picture fuel waiting inside. It's the opposite. That energy has already gone. It's the bill for taking the nucleus apart, so a big binding energy means very little left to give." },
      ] },

      { t: 'The curve behind reactors and stars', sub: 'Binding energy per nucleon', s: [
        { k: 'draw', h: 'How tightly is each nucleon held?',
          n: "Do that sum for every nucleus, and plot it. The curve shoots up, with a spike at helium. It peaks near iron, at eight point eight, then sags slowly to uranium. Energy comes out whenever nucleons move uphill. Join light ones, and you climb from the left. That's fusion. Split heavy ones, and you climb from the right. That's fission.",
          items: [
            { t: 'graph', x: 110, y: 110, w: 780, h: 360, xr: [0, 240], yr: [0, 10], fns: [], xt: [50, 100, 150, 200], yt: [2, 4, 6, 8], at: 0 },
            T(126, 112, '$B/A$ (MeV)', 'dim', 0, { px: 18 }), T(890, 510, 'nucleon number $A$', 'dim', 0, { al: 'r', px: 18 }),
            { t: 'path', pts: BA.map(p => [gx(p[0]), gy(p[1])]), col: 'lime', w: 3.2, at: 1, dur: 4 },
            T(gx(4) + 24, gy(7.07) + 34, '$^4$He', 'ink', 1.5), { t: 'circle', x: gx(4), y: gy(7.07), r: 5, fill: 'ink', col: 'ink', at: 1.5 }, { t: 'circle', x: gx(56), y: gy(8.79), r: 6, fill: 'gold', col: 'gold', at: 2 }, T(gx(52), gy(8.79) - 24, '$^{56}$Fe, 8.8', 'gold', 2), { t: 'circle', x: gx(235), y: gy(7.59), r: 5, fill: 'ink', col: 'ink', at: 2.5 }, T(gx(235) + 6, gy(7.59) + 26, '$^{235}$U, 7.6', 'ink', 2.5, { al: 'r' }),
            A(gx(4) + 110, gy(3.2), gx(4) + 110, gy(6.4), 'gold', 4, { w: 4 }), T(gx(4) + 128, gy(4.2), 'fusion: a steep climb', 'gold', 4), { t: 'mover', x: `${gx(2.5)}+${gx(4) - gx(2.5)}*${step(mod('t', 3), 0)}`, y: `${gy(1.9)}-${gy(1.9) - gy(7.07)}*${step(mod('t', 3), 0)}`, r: 9, at: 4 },
            A(gx(222), gy(6.15), gx(140), gy(6.9), 'violet', 6, { w: 4 }), T(gx(180), gy(5.6), 'fission: a gentle climb', 'violet', 6, { al: 'c' }), { t: 'mover', x: `${gx(235)}-${gx(235) - gx(117)}*${step(`(${mod('t', 4)}/2)`, 0)}`, y: `${gy(7.59)}-${gy(7.59) - gy(8.51)}*${step(`(${mod('t', 4)}/2)`, 0)}`, r: 9, col: 'violet', at: 6 } ] },
        { k: 'draw', h: 'Why it rises, then falls',
          n: "Why that shape? Neighbours alone would give every nucleon the same, a flat line. But nucleons on the surface have fewer neighbours, and small nuclei are nearly all surface. That pulls the left end down. Then repulsion grows with every proton, and pulls the right end down. A small price for extra neutrons, and there's the curve.",
          items: [
            { t: 'graph', x: 110, y: 110, w: 480, h: 360, xr: [0, 240], yr: [0, 18], fns: [{ f: CV, a: 4, col: 'dim' }], xt: [50, 100, 150, 200], yt: [5, 10, 15], at: 1 },
            { t: 'graph', x: 110, y: 110, w: 480, h: 360, xr: [0, 240], yr: [0, 18], fns: [{ f: CS, a: 4, col: 'blue' }], at: 2, dur: 2 }, { t: 'graph', x: 110, y: 110, w: 480, h: 360, xr: [0, 240], yr: [0, 18], fns: [{ f: CC, a: 4, col: 'rose' }], at: 4, dur: 2 }, { t: 'graph', x: 110, y: 110, w: 480, h: 360, xr: [0, 240], yr: [0, 18], fns: [{ f: CA, a: 8, col: 'lime', w: 4 }], at: 5, dur: 2 },
            T(126, 112, '$B/A$ (MeV)', 'dim', 1, { px: 18 }), T(590, 510, '$A$', 'dim', 1, { al: 'r', px: 18 }),
            T(606, 154, 'neighbours: $a_v$', 'dim', 1), T(606, 210, 'surface: $-a_sA^{-1/3}$', 'blue', 2), T(606, 262, 'protons: $-a_c\\dfrac{Z(Z-1)}{A^{4/3}}$', P_, 4), T(606, 340, 'extra neutrons:', 'lime', 5), T(606, 388, '$-a_a\\dfrac{(A-2Z)^2}{A^2}$', 'lime', 5), T(606, 444, 'the liquid drop model', 'gold2', 5.5) ] },
        { k: 'q', q: 'The binding energy per nucleon is about $7.6\\,\\text{MeV}$ in $^{235}$U and about $8.5\\,\\text{MeV}$ in the fragments it splits into. The energy released by one fission is closest to',
          qn: 'Binding energy is seven point six M E V a nucleon in uranium, and eight point five in the pieces it splits into. Roughly how much energy does one fission release?',
          o: ['$0.9\\,\\text{MeV}$', '$8.5\\,\\text{MeV}$', '$200\\,\\text{MeV}$', '$2000\\,\\text{MeV}$'], c: 2, a: '$Q \\approx 235\\times(8.5-7.6) \\approx 200\\,\\text{MeV}$',
          w: ['$Q$ = total binding after $-$ total binding before', '$0.9$ MeV is the gain of one nucleon: there are 235', '$2000$ MeV is the whole binding energy, as if it all came out'],
          an: "About two hundred. The energy released is binding after, minus binding before. Each nucleon gains zero point nine, and there are two hundred and thirty five of them. Two thousand is the total binding energy, which nobody gets back." },
      ] },

      { t: 'Nobody knows when', sub: 'Radioactive decay', s: [
        { k: 'draw', h: 'A hundred identical nuclei',
          n: "Here are a hundred identical unstable nuclei. Which goes next? Nobody can say. A nucleus has no memory and doesn't get old. Each has the same chance of going in the next second, always. Yet watch the crowd. In every half-life, about half of what's left disappears. Pure chance, and out comes a smooth curve.",
          items: [
            ...LIFE.map((h, i) => ({ t: 'circle', x: 92 + i % 10 * 35, y: 142 + Math.floor(i / 10) * 35, r: 11, col: 'rgba(159,179,164,.4)', w: 1.2, at: 0, dur: .4 })),
            ...LIFE.map((h, i) => ({ t: 'circle', x: 92 + i % 10 * 35, y: 142 + Math.floor(i / 10) * 35, r: `11*(1+sign(${(h * 4).toFixed(2)}-t))/2`, fill: 'gold', col: 'gold', w: 1, at: 1, dur: .01 })),
            { t: 'graph', x: 530, y: 130, w: 350, h: 330, xr: [0, 5], yr: [0, 105], fns: [], xt: [1, 2, 3, 4, 5], yt: [25, 50, 100], grid: true, at: 1 }, T(546, 116, 'nuclei left', 'dim', 1, { px: 17 }), T(880, 500, 'half-lives', 'dim', 1, { al: 'r', px: 17 }),
            ...Array.from({ length: 21 }, (_, i) => ({ t: 'circle', x: 530 + i * .25 * 70, y: 460 - left(i * .25) / 105 * 330, r: `5*(1+sign(t-${i}))/2`, fill: 'gold', col: 'gold', at: 1, dur: .01 })),
            { t: 'graph', x: 530, y: 130, w: 350, h: 330, xr: [0, 5], yr: [0, 105], fns: [{ f: '100*2^(-x)', col: 'lime' }], at: 7, dur: 2 }, T(705, 190, '$N = N_0\\,2^{-t/t_{1/2}}$', 'lime', 7, { al: 'l' }) ] },
        { k: 'eq', h: 'From chance to the decay law',
          lines: ['\\frac{dN}{dt} = -\\lambda N', 'N = N_0e^{-\\lambda t}', 't_{1/2} = \\frac{\\ln 2}{\\lambda}, \\qquad \\tau = \\frac1\\lambda', 'A = \\lambda N \\quad\\text{(becquerels)}'], box: 1, at: [1, 2, 3, 4],
          note: 'Carbon dating runs it backwards: $t = \\dfrac{1}{\\lambda}\\ln\\dfrac{A_0}{A}$ (worked through in the lecture).',
          n: "Call the chance per second lambda. Then lambda N nuclei go each second, and N falls at that rate. Integrate, and you get the exponential. Put in a half, and the half-life is log two over lambda. The number of decays a second is the activity, lambda N, in becquerels. Run the law backwards, and you can date old wood." },
        { k: 'draw', h: 'Three ways home',
          n: "So which nuclei are stable? Plot neutrons against protons, and they lie on a thin belt. It bends upwards, because heavy nuclei need extra neutrons to dilute the repulsion. Too many neutrons? Beta minus turns one into a proton, and throws out an electron and an antineutrino. Too many protons? Beta plus does the reverse. Simply too big? Spit out an alpha. Any energy left over goes as a gamma ray.",
          items: [
            { t: 'graph', x: 120, y: 120, w: 500, h: 370, xr: [0, 100], yr: [0, 154.2], fns: [], xt: [20, 40, 60, 80], yt: [50, 100, 150], at: 1 }, T(136, 112, 'neutrons $N$', 'dim', 1, { px: 18 }), T(620, 527, 'protons $Z$', 'dim', 1, { al: 'r', px: 18 }),
            dash(qx(0), qy(0), qx(97), qy(97), 'dim', 1, { w: 1.6 }), T(qx(88), qy(80), '$N = Z$', 'dim', 1, { px: 17 }), { t: 'path', pts: BELT.map(p => [qx(p[0]), qy(p[1])]), col: 'rgba(228,238,178,.55)', w: 13, at: 1, dur: 2 }, T(qx(40) - 30, qy(66), 'stable', 'lime', 1.5, { al: 'r' }),
            { t: 'circle', x: qx(50), y: qy(88), r: 9, fill: NF, col: N_, at: 3 }, A(qx(50) + 7, qy(88) + 7, qx(50) + 36, qy(88) + 31, N_, 4, { w: 4 }), T(648, 200, '$\\beta^-$: $\\;n \\to p + e^- + \\bar\\nu$', N_, 4),
            { t: 'circle', x: qx(72), y: qy(80), r: 9, fill: PF, col: P_, at: 5 }, A(qx(72) - 7, qy(80) - 7, qx(72) - 33, qy(80) - 31, P_, 6, { w: 4 }), T(648, 290, '$\\beta^+$: $\\;p \\to n + e^+ + \\nu$', P_, 6),
            { t: 'circle', x: qx(92), y: qy(146), r: 9, fill: 'gold', col: 'gold', at: 7 }, A(qx(92) - 7, qy(146) + 7, qx(92) - 46, qy(146) + 46, 'gold', 8, { w: 4 }), T(648, 380, '$\\alpha$: $\\;$loses $2p + 2n$', 'gold', 8), T(648, 470, 'then $\\gamma$: energy only', 'dim', 9) ] },
        { k: 'draw', h: 'Uranium walks home to lead',
          n: "Uranium two three eight is so far off that one step isn't enough. Follow it down. Each alpha takes two protons and two neutrons. Each beta swaps one neutron for a proton. Fourteen steps later it's lead two oh six. Near the middle, it passes through radium.",
          items: [
            { t: 'graph', x: 106, y: 118, w: 484, h: 395, xr: [80, 92.7], yr: [122.5, 148], fns: [], at: 0 }, T(122, 112, '$N$', 'dim', 0), T(612, 520, '$Z$', 'dim', 0),
            ...[82, 84, 86, 88, 90, 92].map(z => T(cx(z), 527, String(z), 'dim', 0, { al: 'c', px: 17 })),
            { t: 'path', pts: ST.map(p => [cx(p[0]), cy(p[1])]), col: 'rgba(245,220,162,.6)', w: 2.4, at: 1, dur: 5 }, ...ST.map((p, i) => ({ t: 'circle', x: cx(p[0]), y: cy(p[1]), r: 6, fill: i === 14 ? 'lime' : i === 5 ? 'violet' : 'gold', col: i === 14 ? 'lime' : i === 5 ? 'violet' : 'gold', at: i === 5 ? 1.5 : 1 })),
            T(cx(92) + 14, cy(146), '$^{238}$U', 'gold', 0), T(cx(82) - 14, cy(124), '$^{206}$Pb', 'lime', 4, { al: 'r' }), T(cx(88) + 14, cy(138) + 14, '$^{226}$Ra', 'violet', 5),
            { t: 'mover', x: walk(0, cx), y: walk(1, cy), r: 11, col: 'ink', at: 1.3 },
            A(680, 210, 640, 238, 'gold', 2, { w: 4 }), T(692, 222, '$\\alpha$: $Z-2,\\;N-2$', 'gold', 2), A(648, 300, 676, 316, N_, 3, { w: 4 }), T(692, 308, '$\\beta^-$: $Z+1,\\;N-1$', N_, 3), T(650, 400, '8 alphas, 6 betas', 'ink', 4, { px: 22 }) ] },
        { k: 'q', q: 'Thorium-232 ($Z = 90$) decays by a series of α and β$^-$ decays to lead-208 ($Z = 82$). The series contains',
          qn: 'Thorium two three two, with ninety protons, decays to lead two oh eight, with eighty two. How many alphas and how many betas does it take?',
          o: ['4 α and 0 β$^-$', '6 α and 2 β$^-$', '6 α and 4 β$^-$', '8 α and 6 β$^-$'], c: 2, a: '6 α, then 4 β$^-$',
          w: ['Only α changes $A$: $(232-208)/4 = 6$ alphas', '6 alphas take $Z$ down to $78$; lead has $82$, so 4 betas', '4 α fits the protons but not the nucleons', '8 and 6 belongs to uranium-238'],
          an: "Six alphas and four betas. Only alphas change the nucleon number. It falls by twenty four, so six of them. They take the protons down by twelve, to seventy eight, and four betas bring that back to eighty two. Option A starts from the protons, and forgets the nucleons." },
        { k: 'calc', h: 'Half-life from a detector', q: 'A detector beside a source counts $820$ per minute at first and $280$ per minute $3.0$ hours later. With no source it counts $20$ per minute. Find the half-life.',
          qn: 'A detector counts eight hundred and twenty a minute, and three hours later two hundred and eighty. With no source there, it still counts twenty. Find the half-life.',
          fig: [
            { t: 'graph', x: 620, y: 150, w: 290, h: 260, xr: [0, 9], yr: [0, 900], fns: [{ f: '20+800*exp(-0.3746*x)', col: 'gold' }], xt: [3, 6, 9], yt: [280, 820], pts: [{ x: 0, y: 820 }, { x: 3, y: 280 }], guides: [{ x: 3, y1: 280 }] },
            { t: 'text', x: 636, y: 132, s: 'counts per minute', col: 'dim', px: 17 }, { t: 'text', x: 862, y: 427, s: 'hours', col: 'dim', px: 17, al: 'c' },
            { t: 'line', x1: 620, y1: 404.2, x2: 910, y2: 404.2, col: 'rose', w: 2, dash: [5, 5], step: 0 }, { t: 'text', x: 905, y: 350, s: 'background: 20', col: 'rose', px: 17, al: 'r', step: 0 } ],
          steps: [
            { s: '$820 - 20 = 800$, $\\;280 - 20 = 260$', why: 'the background does not decay', n: 'The trap comes first. Twenty a minute is background, and it never decays. Take it off both readings: eight hundred, and two hundred and sixty.' },
            { s: '$\\lambda = \\dfrac{1}{3.0}\\ln\\dfrac{800}{260} = 0.375\\,\\text{h}^{-1}$', why: 'natural logarithm, from $N = N_0e^{-\\lambda t}$', n: 'Lambda is the natural log of their ratio over the time, zero point three seven five an hour.' },
            { s: '$t_{1/2} = \\dfrac{0.693}{0.375} = 1.85\\,\\text{h}$', why: 'with the background left in: $1.94$ h', n: 'So the half-life is one point eight five hours. Forget the background, and you get one point nine four, a wrong answer that looks fine.' } ] },
        { k: 'tip', h: 'STPM: two words, two marks', p: 'Random: nobody can predict which nucleus decays next, or when. Spontaneous: nothing outside triggers it or changes its rate. Give both, each with its meaning.',
          n: "An exam tip. Random and spontaneous are different marks. Random means nobody can predict which nucleus goes next, or when. Spontaneous means nothing outside triggers it. Write both, with both meanings." },
      ] },

      { t: 'Splitting and joining', sub: 'Two ways up the same hill', s: [
        { k: 'draw', h: 'Fission: a drop that breaks',
          n: "Give uranium two three five one slow neutron. It wobbles like a drop of liquid, and stretches. Once there's a neck, repulsion beats the strong force, which only reaches neighbours. The halves fly apart with about two hundred M E V, and a few spare neutrons.",
          items: [
            { t: 'circle', x: `480-${FD}`, y: 310, r: `(${FR}+3)`, fill: '#8a6bb8', col: '#8a6bb8', w: 2, at: 1 }, { t: 'circle', x: `480+${FD}`, y: 310, r: `(${FR}-4)`, fill: '#8a6bb8', col: '#8a6bb8', w: 2, at: 1 }, { t: 'circle', x: 480, y: 310, r: 77, fill: '#8a6bb8', col: '#8a6bb8', w: 2, at: 0, until: 1 },
            { t: 'mover', x: '110+72*t-36*(t-4+abs(t-4))', y: 310, r: 9, col: N_, trail: .5, at: 0, until: 1 }, T(110, 275, 'slow neutron', N_, 0, { px: 18, until: 1.2 }),
            ...[[150, -62], [25, -72], [-70, 48]].map(v => ({ t: 'circle', x: `480+${v[0]}*(${F}-3.1)/2*${GO}`, y: `310+${v[1]}*(${F}-3.1)/2*${GO}`, r: `8*${GO}`, fill: N_, col: N_, w: 1, at: 3 })),
            T(480, 440, 'excited $^{236}$U', 'violet', 1, { al: 'c', until: 2 }), T(480, 490, '$n + {}^{235}\\text{U} \\to {}^{141}\\text{Ba} + {}^{92}\\text{Kr} + 3n$', 'ink', 3, { al: 'c', px: 22 }), T(480, 524, 'about 200 MeV, mostly in the fragments', 'gold', 3, { al: 'c', px: 18 }) ] },
        { k: 'draw', h: 'How many neutrons go on?',
          n: "Those neutrons can split more uranium. If two from each fission go on, one becomes two, four, eight, sixteen. That's a bomb. A reactor keeps it at exactly one. Control rods swallow the spare neutrons. And a moderator, such as water, slows the rest, because slow ones are caught far more easily.",
          items: [
            ...(() => { const out = [], X = g => 110 + g * 108, Y = (g, i) => 235 + (i - (Math.pow(2, g) - 1) / 2) * 220 / Math.pow(2, g); for (let g = 0; g < 5; g++) for (let i = 0; i < 1 << g; i++) { const at = g ? 1 + (g - 1) * .25 : 0; if (g) out.push(L(X(g - 1), Y(g - 1, i >> 1), X(g), Y(g, i), 'rgba(140,200,255,.5)', at, { w: 1.6, dur: .6 })); if (g < 3 && g) out.push({ t: 'flow', pts: [[X(g - 1), Y(g - 1, i >> 1)], [X(g), Y(g, i)]], n: 1, speed: 80, r: 4, col: N_, at }); out.push({ t: 'circle', x: X(g), y: Y(g, i), r: g > 3 ? 5 : 9, fill: '#8a6bb8', col: 'violet', w: 2, at, dur: .5 }); } return out; })(),
            T(585, 190, 'two go on each time', 'red', 1), T(585, 222, '$1, 2, 4, 8, 16 \\ldots$', 'red', 1.5, { px: 24 }), T(585, 260, 'a bomb', 'red', 2),
            L(80, 368, 900, 368, 'rgba(159,179,164,.35)', 3, { w: 1.2 }),
            ...[0, 1, 2, 3, 4].flatMap(g => [{ t: 'circle', x: 110 + g * 108, y: 430, r: 9, fill: '#8a6bb8', col: 'violet', w: 2, at: 3 }, g < 4 ? A(122 + g * 108, 430, 205 + g * 108, 430, N_, 3, { w: 2.4 }) : null, g < 4 ? { t: 'flow', pts: [[120 + g * 108, 430], [206 + g * 108, 430]], n: 1, speed: 80, r: 4.5, col: N_, at: 3 } : null, g < 4 ? A(118 + g * 108, 438, 150 + g * 108, 484, N_, 4, { w: 2 }) : null, g < 4 ? { t: 'rect', x: 140 + g * 108, y: 486, w: 34, h: 36, fill: '#5d6b64', col: 'dim', at: 4 } : null].filter(Boolean)),
            T(585, 430, 'exactly one: steady', 'green', 3), T(585, 468, 'rods absorb the spare ones', 'dim', 4, { px: 18 }), T(585, 500, 'a moderator slows the rest', 'dim', 5, { px: 18 }) ] },
        { k: 'draw', h: 'Fusion: over the hill, or through it',
          n: "Fusion gives more for each kilogram, but both nuclei are positive. To touch, two deuterons must climb a hill nearly half an M E V high. That would need over five billion degrees. The Sun's core has fifteen million, hundreds of times too cold. It shines because a few pairs are much faster than average, and because quantum particles sometimes tunnel straight through.",
          items: [
            { t: 'graph', x: 120, y: 120, w: 740, h: 330, xr: [0, 24], yr: [-0.25, 0.55], fns: [{ f: '1.44/x', a: 3.03, col: 'rose' }], at: 1, dur: 2 }, { t: 'path', pts: [[213.4, 150.9], [213.4, 440], [122, 440]], col: 'lime', w: 3, at: 1, dur: 2 },
            T(136, 112, 'energy', 'dim', 1, { px: 17 }), T(860, 380, 'separation', 'dim', 1, { al: 'r', px: 17 }), T(236, 155, 'top: $0.48$ MeV at $3$ fm', P_, 1), T(236, 430, 'strong force: fall in and fuse', 'lime', 1.5),
            dash(120 + 14.4 * 30.83, 305.6, 860, 305.6, 'gold', 4, { w: 2 }), { t: 'mover', x: `${120 + 14.4 * 30.83}+${30.83}*abs(${mod('2.4*t', 18)}-9)`, y: 305.6, r: 10, at: 4 }, T(858, 284, 'a fast pair (drawn too high)', 'gold', 4, { al: 'r', px: 18 }),
            dash(218, 305.6, 560, 305.6, 'gold2', 4.5, { w: 2.6, dash: [3, 7], dur: 2 }), T(330, 327, 'tunnels through', 'gold2', 4.5, { al: 'c', px: 18 }),
            T(480, 490, '$^2\\text{H} + {}^3\\text{H} \\to {}^4\\text{He} + n + 17.6\\,\\text{MeV}$', 'ink', 0, { al: 'c', px: 22 }), T(480, 522, 'the easiest one to do on Earth, at about $10^8$ K', 'dim', 3, { al: 'c', px: 17 }) ] },
        { k: 'q', q: 'In $^2\\text{H} + {}^3\\text{H} \\to {}^4\\text{He} + n$, $17.6\\,\\text{MeV}$ is released and the starting momentum is negligible. The kinetic energy of the neutron is about',
          qn: 'Deuterium and tritium fuse, nearly at rest, into helium four and a neutron, releasing seventeen point six M E V. How much of it does the neutron carry?',
          o: ['$3.5\\,\\text{MeV}$', '$8.8\\,\\text{MeV}$', '$14.1\\,\\text{MeV}$', '$17.6\\,\\text{MeV}$'], c: 2, a: '$17.6\\times\\dfrac45 = 14.1\\,\\text{MeV}$',
          w: ['Equal and opposite momenta: $K = p^2/2m$, so the lighter one gets more', 'Masses $4:1$ give energies $1:4$', '$3.5$ MeV is the helium\'s share; $8.8$ MeV shares it equally'],
          an: "Fourteen point one. They fly apart with equal momenta, and kinetic energy is p squared over two m. So the light one gets more, four fifths of it. Three point five is what the helium gets. An equal split would need equal masses." },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'Why is there any radium left?', s: [
        { k: 'draw', h: 'A leaky bucket under a leaky bucket',
          n: "Radium's half-life is sixteen hundred years. The Earth is over four billion years old. So why is any left? Because uranium keeps making it. Picture two leaky buckets. The fuller the lower one gets, the faster it leaks. It rises until it loses exactly what it gains. From then on, both have the same activity.",
          items: [
            ...Array.from({ length: 16 }, (_, i) => ({ t: 'rect', x: 124, y: 248 - i * 7, w: 172, h: 7, col: 'rgba(0,0,0,0)', fill: 'rgba(232,189,98,.55)', at: 2.5, dur: .3 })), { t: 'path', pts: [[120, 125], [120, 256], [300, 256], [300, 125]], col: 'ink', w: 5, at: 2.5 }, T(210, 195, 'uranium', 'ink', 3, { al: 'c' }),
            { t: 'flow', pts: [[210, 262], [210, 360]], n: 5, speed: 60, r: 4.5, col: 'gold', at: 3 }, T(232, 300, '$\\lambda_UN_U$', 'gold', 3),
            ...Array.from({ length: 9 }, (_, i) => ({ t: 'rect', x: 124, y: 448 - i * 8, w: 172, h: 8, col: 'rgba(0,0,0,0)', fill: 'rgba(201,180,255,.5)', at: 4 + i * .12, dur: .3 })), { t: 'path', pts: [[120, 350], [120, 457], [300, 457], [300, 350]], col: 'ink', w: 5, at: 4 }, T(210, 424, 'radium', 'ink', 4, { al: 'c' }),
            { t: 'flow', pts: [[210, 462], [210, 512]], n: 3, speed: 60, r: 4.5, col: 'violet', at: 5 }, T(232, 488, '$\\lambda_RN_R$', 'violet', 5),
            { t: 'graph', x: 470, y: 150, w: 400, h: 290, xr: [0, 6], yr: [0, 1.2], fns: [{ f: '1', col: 'gold' }], xt: [1, 2, 3, 4, 5], at: 3 }, { t: 'graph', x: 470, y: 150, w: 400, h: 290, xr: [0, 6], yr: [0, 1.2], fns: [{ f: '1-2^(-x)', col: 'violet' }], trace: { x: `6*(1-exp(-0.25*${mod('t', 14)}))` }, at: 5, dur: 2.5 },
            T(486, 136, 'activity', 'dim', 3, { px: 17 }), T(870, 480, 'time, in radium half-lives', 'dim', 3, { al: 'r', px: 17 }), T(864, 178, 'uranium', 'gold', 3, { al: 'r' }), T(610, 350, 'radium catches up', 'violet', 5), T(670, 520, '$\\lambda_UN_U = \\lambda_RN_R$', 'gold', 7, { al: 'c', px: 24 }) ] },
        { k: 'tip', oly: true, h: 'Secular equilibrium',
          p: '$N_R = N_U\\dfrac{\\lambda_U}{\\lambda_R - \\lambda_U}\\left(1 - e^{-(\\lambda_R-\\lambda_U)t}\\right) \\to N_U\\dfrac{\\lambda_U}{\\lambda_R}$ when $\\lambda_U \\ll \\lambda_R$. Every member of a long chain then has the same activity, so the amounts are in proportion to the half-lives.',
          n: "That's called secular equilibrium. Every member of the chain has the same activity. So the number of each kind goes as its half-life: long life, large stock. The lecture solves the two bucket equation in full." },
        { k: 'calc', h: 'Radium in a tonne of uranium', q: 'Old uranium ore holds $1000\\,\\text{kg}$ of $^{238}$U (half-life $4.47\\times10^{9}$ years). What mass of $^{226}$Ra (half-life $1600$ years) is in the ore?',
          qn: 'Some old ore holds one tonne of uranium two three eight, with a half-life of four point four seven billion years. What mass of radium two two six, half-life sixteen hundred years, is in it?',
          steps: [
            { s: 'Equal activities: $\\dfrac{N_R}{T_R} = \\dfrac{N_U}{T_U}$', why: '$\\lambda N = N\\ln2/T$, and $\\ln 2$ cancels', n: 'The ore is old, so the activities are equal. Lambda N is log two times N over the half-life, and the log two cancels.' },
            { s: '$\\dfrac{N_R}{N_U} = \\dfrac{1600}{4.47\\times10^{9}} = 3.58\\times10^{-7}$', why: 'the years cancel: no seconds needed', n: 'So the numbers are in the ratio of the half-lives. That is one radium atom for every two point eight million of uranium.' },
            { s: '$m_R = 10^6\\,\\text{g}\\times3.58\\times10^{-7}\\times\\dfrac{226}{238} = 0.34\\,\\text{g}$', why: 'a ratio of numbers is not a ratio of masses', n: 'Now turn numbers into mass, with two twenty six over two thirty eight. A third of a gram, in a whole tonne. That is why the Curies had to boil down tonnes of ore.' } ] },
        { k: 'xq', ctx: 'Radium-226 ($Z = 88$, half-life $1600$ years) decays by α emission to radon (Rn). Atomic masses: $^{226}$Ra $226.025410\\,\\text{u}$, $^{222}$Rn $222.017578\\,\\text{u}$, $^4$He $4.002603\\,\\text{u}$. ($1\\,\\text{u} = 931.5\\,\\text{MeV}$, $N_A = 6.02\\times10^{23}\\,\\text{mol}^{-1}$, 1 year $= 3.16\\times10^{7}\\,\\text{s}$)',
          ctxn: 'Radium two two six decays by alpha emission to radon, with a half-life of sixteen hundred years. The masses are on the board.',
          parts: [
            { q: 'Write the decay equation and find the energy released.', qn: 'Write the equation and find the energy released.', m: 3,
              a: ['B1 $^{226}_{88}\\text{Ra} \\to {}^{222}_{86}\\text{Rn} + {}^{4}_{2}\\text{He}$', 'M1 $\\Delta m = 226.025410 - 222.017578 - 4.002603 = 0.005229\\,\\text{u}$', 'A1 $Q = 0.005229\\times931.5 = 4.87\\,\\text{MeV}$'],
              an: 'One mark for an equation that balances, top and bottom. One for the mass difference, zero point zero zero five two two nine. One for four point eight seven M E V.' },
            { q: 'Show that the α particle takes about 98% of it.', qn: 'Show that the alpha takes about ninety eight percent of it.', m: 3,
              a: ['M1 Momentum is conserved from rest: $m_\\alpha v_\\alpha = MV$', 'M1 $K = \\dfrac{p^2}{2m}$ with equal $p$: $K_\\alpha = Q\\dfrac{M}{M + m_\\alpha}$', 'A1 $K_\\alpha = 4.87\\times\\dfrac{222}{226} = 4.78\\,\\text{MeV}$, which is $98\\%$'],
              w: '"The alpha is lighter" alone earns nothing: say that the momenta are equal.',
              an: 'Equal and opposite momenta earns the first mark. Kinetic energy as p squared over two m earns the second. Then two hundred and twenty two over two hundred and twenty six gives four point seven eight.' },
            { q: 'Find the activity of $1.00\\,\\text{g}$ of radium-226.', qn: 'Find the activity of one gram of it.', m: 3,
              a: ['M1 $\\lambda = \\dfrac{0.693}{1600\\times3.16\\times10^{7}} = 1.37\\times10^{-11}\\,\\text{s}^{-1}$', 'M1 $N = \\dfrac{1.00}{226}\\times6.02\\times10^{23} = 2.66\\times10^{21}$', 'A1 $A = \\lambda N = 3.65\\times10^{10}\\,\\text{Bq}$'],
              w: 'Leaving the half-life in years is the usual way to lose two marks here.',
              an: 'Lambda in seconds, one mark. The number of nuclei, one mark. Their product, three point six five times ten to the ten becquerels, one mark. That is almost exactly the old unit of activity, the curie, which was defined from a gram of radium.' } ] },
        { k: 'sum', h: 'Follow the missing mass', p: ['$d = \\dfrac{2Ze^2}{4\\pi\\varepsilon_0K}$; $\\;R = R_0A^{1/3}$: the same density for all', '$B = \\Delta m\\,c^2$: the price of taking it apart; compare $B/A$', '$Q = B_{\\text{after}} - B_{\\text{before}}$: uphill towards iron', '$N = N_0e^{-\\lambda t}$, $\\;A = \\lambda N$, $\\;t_{1/2} = \\ln2/\\lambda$', 'Only α changes $A$; two-body shares go as the other mass', 'Old chains: every member has the same activity'],
          n: "So, where did the mass go? Out, as energy, when the nucleus formed. Binding energy per nucleon tells you how much, and everything here climbs that curve towards iron. Decay is chance, but big crowds obey an exponential. Keep atomic masses together, take off the background, and put half-lives in seconds." },
      ] },
    ],
  });
})();
