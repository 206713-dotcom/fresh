// Particle and Nuclear Physics, topic 1 — The nucleus. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: protons rose, neutrons blue, energy gold, binding lime, radiation violet.
(function () {
  const PI = Math.PI, TR = 'rgba(0,0,0,0)', n3 = v => (+v.toFixed(3)).toString(), R = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;                                  // t, but never more than T
  const dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, fill: col, col: TR, w: 0.1, at, dur: 0.3 }, o || {});
  const txt = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, al: 'c', px: 20 }, o || {});
  const ln = (x1, y1, x2, y2, col, w, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w, at, dur: 0.1 }, o || {});
  const P = 'rose', N = 'blue', rnd = i => { const s = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return s - Math.floor(s); };

  // a balance: th is the tilt (left side down when positive)
  const scale = (th, at, o) => {
    const ends = [[-1, `480-250*cos(${th})`, `180+250*sin(${th})`], [1, `480+250*cos(${th})`, `180-250*sin(${th})`]], it = [ln(ends[0][1], ends[0][2], ends[1][1], ends[1][2], 'ink', 6, at, o)];
    ends.forEach(([, x, y]) => it.push(ln(x, y, `${x}-85`, `${y}+190`, 'dim', 1.8, at, o), ln(x, y, `${x}+85`, `${y}+190`, 'dim', 1.8, at, o), ln(`${x}-100`, `${y}+190`, `${x}+100`, `${y}+190`, 'gold', 6, at, o)));
    return it;
  };
  const load = (th, side, list, at, o) => list.map(([dx, dy, r, c, ring]) => { const x = side < 0 ? `480-250*cos(${th})+${dx}` : `480+250*cos(${th})+${dx}`, y = side < 0 ? `180+250*sin(${th})+${190 - dy}` : `180-250*sin(${th})+${190 - dy}`; return ring ? Object.assign({ t: 'circle', x, y, r, col: c, w: 1.5, dash: [4, 5], at, dur: 0.2 }, o || {}) : dot(x, y, r, c, at, Object.assign({ dur: 0.2 }, o || {})); });
  const PARTS = [[-62, 34, 26, 'dim', 1], [-62, 34, 12, P], [-62, 60, 4, 'ink'], [-8, 34, 26, 'dim', 1], [-8, 34, 12, P], [-8, 60, 4, 'ink'], [38, 17, 12, N], [68, 17, 12, N]];
  const HELIUM = [[0, 44, 38, 'dim', 1], [-8, 52, 12, P], [9, 53, 12, N], [-8, 35, 12, N], [9, 36, 12, P], [-38, 44, 4, 'ink'], [38, 44, 4, 'ink']];
  const TIP = '(0.13*(1-exp(-1.5*t)*cos(2*t)))';

  // a nucleus drawn to scale, 22 px for a femtometre
  const drop = (x, y, r, at) => { const n = r < 50 ? 4 : Math.round(0.86 * (r / 17) ** 2); return R(0, n).map(i => { const q = n < 5 ? 21 : (r - 14) * Math.sqrt((i + 0.5) / n), a = n < 5 ? i * PI / 2 + PI / 4 : i * 2.39996; return dot(n3(x + q * Math.cos(a)), n3(y + q * Math.sin(a)), n < 5 ? 17 : 16, (n < 5 ? i % 2 : rnd(i + r) < 0.42) ? P : N, at, { dur: 0.4 }); }); };
  // one big drop with its particles side by side
  const HEX = (() => { const o = []; for (let j = -4; j <= 4; j++) for (let i = -5; i <= 5; i++) { const x = (i + (j & 1 ? 0.5 : 0)) * 54, y = j * 47; if (Math.hypot(x, y) < 185) o.push([290 + x, 318 + y]); } return o; })();
  const near = (x, y) => HEX.filter(([a, b]) => { const d = Math.hypot(a - x, b - y); return d > 5 && d < 60; });
  const IN = [290, 318], SKIN = HEX.reduce((a, b) => b[0] - 0.5 * b[1] > a[0] - 0.5 * a[1] ? b : a);

  // binding energy for each particle, along the stable nuclei (the drop formula)
  const BE = x => `(15.8-18.3*(${x})^(-1/3)-0.714*((${x})/(1.98+0.0155*(${x})^(2/3)))^2*(${x})^(-4/3)-23.2*(1-2/(1.98+0.0155*(${x})^(2/3)))^2)`;
  const gx = x => 100 + x * 3.1, gy = y => 480 - y * 33, UPR = `(235-10*${upTo(11.7)})`, UPL = `(7+3*${upTo(14)})`;

  // from uranium-238 to lead-206, fourteen steps
  const CHAIN = 'abbaaaaabbabba', SX = z => 110 + (z - 80) * 34, SY = n => 500 - (n - 122) * 14.5, STEPS = (() => { let z = 92, n = 146; const o = [[z, n]]; for (const c of CHAIN) { if (c === 'a') { z -= 2; n -= 2; } else { z += 1; n -= 1; } o.push([z, n]); } return o; })();
  const walk = f => STEPS.slice(1).reduce((s, q, i) => { const d = f(q) - f(STEPS[i]); return `${s}${d < 0 ? '-' : '+'}${n3(Math.abs(d))}/(1+exp(-10*(t-${n3(0.6 + i * 1.05)})))`; }, n3(f(STEPS[0])));

  // a hundred nuclei with one half-life of five seconds: each has its own moment
  const LIFE = (() => { const t = R(0, 100).map(i => -Math.log((i + 0.5) / 100) * 5 / Math.LN2); return R(0, 100).map(i => t[(i * 37 + 11) % 100]); })();
  // beta decay: three seconds a run, and every run shares the energy in its own way
  const RUN = '(t-3*floor(t/3))', SH = '(0.5+0.4*sin(2.4*floor(t/3)+0.5))';
  const DX = v => 90 + (Math.log10(v) + 2) * 130;
  // the iron sum as steps down a stair: 17 px for an MeV
  const WF = (i, a, b, c, lab, v, step) => { const y = q => 476 - 17 * q; return [{ t: 'rect', x: 596 + i * 64, y: y(Math.max(a, b)), w: 46, h: Math.max(3, 17 * Math.abs(a - b)), col: c, fill: c, step }, txt(619 + i * 64, 496, lab, 'dim', undefined, { px: 17, step }), txt(619 + i * 64, y(Math.max(a, b)) - 16, v, c, undefined, { px: 17, step })]; };

  BVL.add('pn-t1', {
    title: 'The nucleus',
    intro: 'A helium atom weighs less than its own pieces. That missing mass leads to a drop of liquid, a hill with iron at the top, atoms that fall apart by pure chance, and a clock that can date a frozen man or the whole Earth.',
    chapters: [
      { t: 'Something is missing', sub: 'A balance that should be level', s: [
        { k: 'draw', h: 'Weigh a helium atom',
          n: "Here's a balance. On one side, a helium atom. On the other, exactly what it's made of: two hydrogen atoms and two neutrons. Now let go. The parts are heavier. Something went missing when they joined up, a little under one per cent. That missing bit lights the Sun, keeps the Earth hot inside, and has flattened a city.",
          items: [
            { t: 'path', pts: [[480, 180], [480, 500], [380, 510], [580, 510], [480, 500]], col: 'ink', w: 6, at: 0 }, { t: 'circle', x: 480, y: 180, r: 9, fill: 'gold', col: 'gold', at: 0 },
            ...scale('(0)', 0, { until: 3.3 }), ...load('(0)', 1, HELIUM, 1, { until: 3.3 }), ...load('(0)', -1, PARTS, 2, { until: 3.3 }),
            ...scale(TIP, 3.3), ...load(TIP, 1, HELIUM, 3.3), ...load(TIP, -1, PARTS, 3.3),
            txt(230, 480, '2 hydrogen atoms + 2 neutrons', 'ink', 2, { px: 20 }), txt(730, 480, 'one helium atom', 'ink', 1, { px: 20 }), txt(730, 516, '$0.75\\%$ lighter', 'gold', 5, { px: 22 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn missing mass into binding energy', 'Build the binding energy of any nucleus from a drop of liquid', 'Say why splitting uranium and joining hydrogen both pay', 'Use decay as a clock, and read a dose'],
          n: "To see where it goes, you need one picture, and it's an everyday one: a drop of water. Then we'll watch nuclei fall apart, and use that to tell the time." },
      ] },

      { t: 'Mass you can spend', sub: 'Size and binding energy', s: [
        { k: 'draw', h: 'Nuclei, side by side',
          n: "Helium, aluminium and polonium, all to the same scale. Protons are red, neutrons are blue. Polonium has eight times as many particles as aluminium, and it's only twice as wide. So they're packed equally tight, like drops of one liquid. And what a liquid. One teaspoon would weigh more than a thousand million tonnes.",
          items: [
            ...drop(140, 300, 42, 0), ...drop(330, 300, 79, 0.3), ...drop(680, 290, 158, 0.6),
            txt(140, 480, '$^{4}\\text{He}$', 'ink', 0, { px: 24 }), txt(330, 480, '$^{27}\\text{Al}$', 'ink', 0.3, { px: 24 }), txt(680, 480, '$^{216}\\text{Po}$', 'ink', 0.6, { px: 24 }),
            { t: 'brace', x1: 251, y1: 400, x2: 409, y2: 400, at: 2 }, { t: 'brace', x1: 522, y1: 458, x2: 838, y2: 458, at: 2 }, txt(330, 424, '$7.2\\ \\text{fm}$', 'dim', 2, { px: 18 }), txt(880, 440, '$14.4\\ \\text{fm}$', 'dim', 2, { px: 18 }),
            txt(290, 140, '$R=1.2\\ \\text{fm}\\times A^{1/3}$', 'gold', 3, { px: 25 }), txt(290, 176, '$A$: protons + neutrons', 'dim', 3, { px: 18 }) ] },
        { k: 'calc', h: 'What holds helium together', q: 'Masses of whole atoms: $m_{\\text H}=1.007825\\ \\text u$, $m_n=1.008665\\ \\text u$, $^4\\text{He}$ $=4.002602\\ \\text u$. Find the binding energy, in all and for each particle. ($1\\ \\text u\\cdot c^2=931.5\\ \\text{MeV}$)',
          qn: 'Hydrogen is one point zero zero seven eight two five mass units, the neutron one point zero zero eight six six five, and helium four point zero zero two six zero two. Find the binding energy of helium, in all and for each particle.',
          fig: [
            dot(660, 210, 15, P), dot(740, 210, 15, P), dot(820, 210, 15, N), dot(890, 210, 15, N), txt(770, 160, 'apart: $4.032980\\ \\text u$', 'ink', undefined, { step: 0 }),
            { t: 'arrow', x1: 770, y1: 245, x2: 770, y2: 330, col: 'gold', w: 4, step: 1 }, txt(752, 288, '$28.3\\ \\text{MeV}$ leaves', 'gold', undefined, { al: 'r', px: 18, step: 1 }),
            dot(757, 372, 15, P, undefined, { step: 1 }), dot(783, 372, 15, N, undefined, { step: 1 }), dot(757, 398, 15, N, undefined, { step: 1 }), dot(783, 398, 15, P, undefined, { step: 1 }), txt(770, 446, 'together: $4.002602\\ \\text u$', 'ink', undefined, { step: 1 }) ],
          steps: [
            { s: '$\\Delta m=2(1.007825)+2(1.008665)-4.002602=0.030378\\ \\text u$', why: 'whole atoms on both sides, so the electrons cancel', n: 'Add the parts, and take away the atom. Zero point zero three zero three seven eight units are missing. We used whole atoms on both sides, so the electrons cancel.' },
            { s: '$B=0.030378\\times931.5=28.3\\ \\text{MeV}$', why: '$E=mc^2$', n: 'As energy, that is twenty eight point three million electronvolts. It left when the pieces joined, and to pull them apart you have to pay it back.' },
            { s: '$\\dfrac BA=\\dfrac{28.3}{4}=7.07\\ \\text{MeV}$ per particle', why: 'this is the number to compare nuclei with', n: 'Share it out, and each particle is held by seven point zero seven. The electron in hydrogen is held by thirteen point six electronvolts. So nuclear fuel beats coal about a million times.' } ] },
        { k: 'tip', warn: true, h: 'Binding energy is a debt', wrong: 'A nucleus with more binding energy has more mass.',
          p: 'Binding energy has already left. More $B$ means less mass: $M=Zm_{\\text H}+Nm_n-\\dfrac{B}{c^2}$.',
          n: "Careful. A nucleus with more binding energy does not have more mass. Binding energy isn't stored inside. It's what has already gone. So more binding means less mass, and a nucleus that's harder to break.", strikeAt: 1 },
        { k: 'q', q: 'Two deuterium nuclei, each with binding energy $2.22\\ \\text{MeV}$, join to make $^4\\text{He}$, with $28.3\\ \\text{MeV}$. How much energy is set free?',
          qn: 'Two deuterium nuclei, each bound by two point two two million electronvolts, join to make helium, bound by twenty eight point three. How much energy is set free?',
          o: ['$23.9\\ \\text{MeV}$', '$26.1\\ \\text{MeV}$', '$28.3\\ \\text{MeV}$', '$32.7\\ \\text{MeV}$'], c: 0, a: '$28.3-2(2.22)=23.9\\ \\text{MeV}$',
          w: ['Energy set free = binding after $-$ binding before', '$26.1$ takes away only one deuterium', '$28.3$ starts from loose particles', '$32.7$ adds what was already paid out'],
          an: "Twenty three point nine. What comes out is the binding after, minus the binding before, and there are two deuteriums. Take off only one and you get twenty six point one. Twenty eight point three is for starting with loose particles." },
      ] },

      { t: 'A drop of liquid', sub: 'One formula for every nucleus', s: [
        { k: 'draw', h: 'Held only by your neighbours',
          n: "Look inside a big one. This particle touches its neighbours, and they're all that hold it. The force doesn't reach any further. So each particle brings the same binding, and the total grows with A. But this one sits on the skin. It has fewer neighbours, so it's held less well. Take something off for the surface, which grows as A to the two thirds.",
          items: [
            ...HEX.map(([x, y], i) => dot(n3(x), n3(y), 24, rnd(i + 3) < 0.42 ? 'rgba(246,165,138,.55)' : 'rgba(140,200,255,.5)', 0)),
            ...near(...IN).map(([a, b]) => ln(IN[0], IN[1], a, b, 'lime', 6, 1, { dur: 0.6 })), { t: 'circle', x: IN[0], y: IN[1], r: '29+2*sin(4*t)', col: 'lime', w: 4, at: 1 },
            ...near(...SKIN).map(([a, b]) => ln(SKIN[0], SKIN[1], a, b, 'gold', 6, 4, { dur: 0.6 })), { t: 'circle', x: SKIN[0], y: SKIN[1], r: '29+2*sin(4*t)', col: 'gold', w: 4, at: 4 },
            txt(540, 190, 'inside: every side held', 'lime', 1, { al: 'l', px: 21 }), txt(540, 240, '$+\\,a_V\\,A$', 'lime', 3, { al: 'l', px: 32 }),
            txt(540, 360, 'on the skin: some missing', 'gold', 4, { al: 'l', px: 21 }), txt(540, 410, '$-\\,a_S\\,A^{2/3}$', 'gold', 6, { al: 'l', px: 32 }) ] },
        { k: 'draw', h: 'Two more things cost',
          n: "Now the protons. They repel, and that force does reach right across, so every proton pushes on every other. The cost goes as Z squared. Second, seats. Protons fill their own ladder, neutrons fill another, two to a rung. Equal numbers are cheapest. Turn two protons into neutrons, and they have to sit higher up. That costs too.",
          items: [
            ...(() => { const p = R(0, 8).map(i => [240 + 108 * Math.cos(i * PI / 4 + 0.2), 285 - 108 * Math.sin(i * PI / 4 + 0.2)]), L = []; p.forEach((a, i) => p.forEach((b, j) => { if (j > i) L.push(ln(n3(a[0]), n3(a[1]), n3(b[0]), n3(b[1]), 'rgba(246,165,138,.4)', 1.8, 1, { dur: 1.5 })); })); return L.concat(p.map(([x, y], i) => { const c = Math.cos(i * PI / 4 + 0.2), s = Math.sin(i * PI / 4 + 0.2); return { t: 'arrow', x1: n3(x + 20 * c), y1: n3(y - 20 * s), x2: `${n3(x)}+(54+7*sin(4*t))*${n3(c)}`, y2: `${n3(y)}-(54+7*sin(4*t))*${n3(s)}`, col: 'rose', w: 3.4, at: 1 }; }).map(o => Object.assign(o, { x1: +o.x1, y1: +o.y1 })), p.map(([x, y]) => ({ t: 'charge', x: +n3(x), y: +n3(y), q: 1, r: 17, at: 0 }))).map(o => o.t === 'line' ? Object.assign(o, { x1: +o.x1, y1: +o.y1, x2: +o.x2, y2: +o.y2 }) : o); })(),
            txt(240, 495, '$-\\,a_C\\,\\dfrac{Z^2}{A^{1/3}}$', 'rose', 2, { px: 24 }),
            ...[430, 370, 310, 250, 190].flatMap(y => [ln(560, y, 690, y, 'dim', 3, 3), ln(760, y, 890, y, 'dim', 3, 3)]), txt(625, 132, 'protons', P, 4, { px: 20 }), txt(825, 132, 'neutrons', N, 4, { px: 20 }),
            ...[430, 370].flatMap(y => [dot(600, y - 17, 14, P, 4), dot(650, y - 17, 14, P, 4), dot(800, y - 17, 14, N, 4), dot(850, y - 17, 14, N, 4)]), dot(800, 293, 14, N, 4), dot(850, 293, 14, N, 4), dot(600, 293, 14, P, 4, { until: 6 }), dot(650, 293, 14, P, 4, { until: 6 }),
            ...[600, 650].map(x => dot(`${x}+200/(1+exp(-3*(t-1.5)))`, '293-60/(1+exp(-3*(t-1.5)))', 14, 'violet', 6, { dur: 0.05 })),
            txt(725, 490, '$-\\,a_A\\,\\dfrac{(A-2Z)^2}{A}$', 'violet', 7, { px: 24 }) ] },
        { k: 'eq', h: 'The drop formula',
          lines: ['B=a_VA-a_SA^{2/3}-a_C\\frac{Z^2}{A^{1/3}}-a_A\\frac{(A-2Z)^2}{A}+\\delta', 'a_V=15.8\\quad a_S=18.3\\quad a_C=0.714\\quad a_A=23.2\\quad(\\text{MeV})', '\\delta=\\pm\\frac{12}{\\sqrt A}:\\ +\\text{ both even},\\ -\\text{ both odd},\\ 0\\text{ otherwise}'], box: 0,
          note: 'Weizsäcker, 1935. Every nucleus there is, from five numbers.',
          n: "Put them together, with a small bonus at the end, because particles like to come in pairs. That's Weizsäcker's formula, from nineteen thirty five. Five numbers, and it covers every nucleus there is. Let's see how well." },
        { k: 'calc', h: 'Iron, from the drop', q: 'Use the drop formula to find $B$ and $\\dfrac BA$ for $^{56}_{26}\\text{Fe}$. The measured value is $8.79\\ \\text{MeV}$ per particle.',
          qn: 'Use the drop formula on iron fifty six, with twenty six protons. Find the binding energy, and the share for each particle.',
          fig: [ ln(586, 476, 916, 476, 'dim', 2), txt(750, 130, 'MeV per particle', 'dim', undefined, { px: 18 }), ...WF(0, 15.8, 0, 'lime', 'volume', '15.8', 0), ...WF(1, 15.8, 11.02, 'gold', 'skin', '4.8', 0), ...WF(2, 11.02, 8.76, 'rose', 'charge', '2.3', 1), ...WF(3, 8.76, 8.64, 'violet', 'seats', '0.1', 2), ...WF(4, 8.67, 0, 'ink', 'total', '8.67', 3) ],
          steps: [
            { s: '$15.8\\times56=884.8$, and $18.3\\times56^{2/3}=267.9$', why: 'volume, then skin', n: 'The volume gives eight hundred and eighty five. The skin takes back two hundred and sixty eight, nearly a third.' },
            { s: '$0.714\\times\\dfrac{26^2}{56^{1/3}}=126.2$', why: 'the protons repel', n: 'The protons push apart, and that costs another hundred and twenty six.' },
            { s: '$23.2\\times\\dfrac{(56-52)^2}{56}=6.6$, and $\\delta=+\\dfrac{12}{\\sqrt{56}}=+1.6$', why: '26 and 30 are both even', n: 'Four extra neutrons cost only six point six. Both numbers are even, so we get one point six back.' },
            { s: '$B=486\\ \\text{MeV}$, so $\\dfrac BA=8.67\\ \\text{MeV}$', why: 'measured $8.79$: about $1\\%$ off', n: 'In all, four hundred and eighty six, or eight point six seven each. Measured, it is eight point seven nine. A drop of water gets iron right to about one per cent.' } ] },
      ] },

      { t: 'The hill with iron on top', sub: 'Two ways to get paid', s: [
        { k: 'draw', h: 'Binding energy for each particle',
          n: "Do that for every nucleus, and you get this curve. The higher you are, the better you're held. On the left, small nuclei are nearly all skin. On the right, big ones are spoiled by their charge. Iron sits near the top. So there are two ways to climb. Join small ones, and that's fusion. Or split a big one, and that's fission. Both move up, and every step up pays out energy.",
          items: [
            { t: 'graph', x: 100, y: 150, w: 769, h: 330, xr: [0, 248], yr: [0, 10], xt: [[56, '56'], [118, '118'], [235, '235']], yt: [[2, '2'], [4, '4'], [6, '6'], [8, '8']], fns: [{ f: BE('x'), a: 5, col: 'gold' }], at: 0 },
            txt(870, 518, 'number of particles $A$', 'dim', 0, { al: 'r', px: 18 }), txt(114, 126, 'MeV for each particle', 'dim', 0, { al: 'l', px: 18 }),
            dot(gx(2), gy(1.11), 6, 'rose', 2), txt(gx(2) + 12, gy(1.11), '$^2\\text{H}$', 'rose', 2, { al: 'l', px: 18 }), dot(gx(4), gy(7.07), 6, 'rose', 2), txt(gx(4) + 2, gy(7.07) - 50, '$^4\\text{He}$', 'rose', 2, { al: 'l', px: 18 }),
            dot(gx(56), gy(8.79), 7, 'ink', 4), txt(gx(56), gy(8.79) - 24, '$^{56}\\text{Fe}$', 'ink', 4, { px: 20 }), dot(gx(235), gy(7.59), 6, 'violet', 3), txt(gx(235), gy(7.59) - 26, '$^{235}\\text{U}$', 'violet', 3, { px: 18 }),
            dot(`100+3.1*${UPL}`, `480-33*${BE(UPL)}`, 11, 'lime', 6), txt(180, 340, 'fusion', 'lime', 6, { al: 'l', px: 24 }), dot(`100+3.1*${UPR}`, `480-33*${BE(UPR)}`, 11, 'violet', 7), txt(660, 290, 'fission', 'violet', 7, { px: 24 }) ] },
        { k: 'q', q: 'Uranium-235 has about $7.6\\ \\text{MeV}$ of binding per particle. It splits into two parts of $A\\approx118$, with $8.5$. The energy set free is about',
          qn: 'Uranium two three five has seven point six million electronvolts of binding per particle. It splits into two parts of about a hundred and eighteen, with eight point five. How much energy is set free?',
          o: ['$0.9\\ \\text{MeV}$', '$106\\ \\text{MeV}$', '$210\\ \\text{MeV}$', '$2000\\ \\text{MeV}$'], c: 2, a: '$235\\times(8.5-7.6)\\approx210\\ \\text{MeV}$',
          w: ['All 235 particles end up $0.9\\ \\text{MeV}$ better held', '$0.9$ is the gain of one particle', '$106$ counts only one of the two parts', '$2000$ is the whole binding, not the gain', '1 kg of it: $8\\times10^{13}\\ \\text J$, about 2700 tonnes of coal'],
          an: "About two hundred and ten. Every one of the two hundred and thirty five particles gains zero point nine. Zero point nine alone is for one particle, and a hundred and six forgets the second half. In a kilogram, that adds up to about two thousand seven hundred tonnes of coal." },
        { k: 'tip', more: true, h: 'Where the drop fails',
          p: 'Nuclei with $2, 8, 20, 28, 50, 82$ or $126$ protons or neutrons are held tighter than any drop: full shells. Maria Goeppert Mayer explained them in 1949. Lead-208 is magic twice: 82 and 126.',
          n: "There's one thing a drop can't do. Nuclei with fifty, or eighty two, or a hundred and twenty six of a kind are held extra tight. Magic numbers. Maria Goeppert Mayer explained them in nineteen forty nine: full shells, like the noble gases, once a particle's spin works together with its orbit." },
      ] },

      { t: 'Falling apart', sub: 'Alpha, beta and the valley', s: [
        { k: 'draw', h: 'The valley, and how to get home',
          n: "Plot every stable nucleus, protons across, neutrons up. Small ones sit on the line of equal numbers. Then the valley bends, because heavy nuclei need spare neutrons to thin out the charge. A nucleus off the valley will decay towards it. Too many neutrons: a neutron turns into a proton, and out flies an electron. That's beta minus. Too many protons: beta plus, the other way. And too big altogether: it throws out a helium nucleus. That's alpha.",
          items: [
            { t: 'graph', x: 100, y: 140, w: 400, h: 340, xr: [0, 100], yr: [0, 160], xt: [[50, '50'], [82, '82']], yt: [[50, '50'], [126, '126']], fns: [{ f: 'x', col: 'dim', dash: [7, 7] }], at: 0 },
            { t: 'path', pts: R(1, 60).map(i => { const A = i * 4, Z = A / (1.98 + 0.0155 * A ** (2 / 3)); return [100 + 4 * Z, 480 - 2.125 * (A - Z)]; }), col: 'gold', w: 8, at: 0, dur: 2.5 },
            txt(500, 518, 'protons $Z$', 'dim', 0, { al: 'r', px: 18 }), txt(114, 120, 'neutrons $N$', 'dim', 0, { al: 'l', px: 18 }), txt(425, 355, '$N=Z$', 'dim', 1, { al: 'l', px: 19 }), txt(300, 190, 'stable', 'gold', 0.6, { px: 21 }),
            ...R(0, 5).flatMap(i => R(0, 5).map(j => ({ t: 'rect', x: 580 + i * 64, y: 150 + j * 64, w: 60, h: 60, col: 'rgba(200,215,200,.3)', lw: 1.3, at: 3, dur: 0.5 }))), dot(802, 244, 20, 'ink', 3),
            { t: 'arrow', x1: 818, y1: 260, x2: 858, y2: 300, col: 'blue', w: 5, at: 5 }, txt(868, 244, '$\\beta^-$', 'blue', 5, { px: 26 }), { t: 'arrow', x1: 786, y1: 228, x2: 746, y2: 188, col: 'rose', w: 5, at: 6 }, txt(802, 182, '$\\beta^+$', 'rose', 6, { px: 26 }),
            { t: 'arrow', x1: 786, y1: 260, x2: 684, y2: 362, col: 'violet', w: 5, at: 8 }, txt(740, 372, '$\\alpha$', 'violet', 8, { px: 28 }), txt(740, 500, 'one square: one particle', 'dim', 3, { px: 17 }) ] },
        { k: 'calc', h: 'How fast does the alpha go?', q: '$^{226}\\text{Ra}$ ($226.025410\\ \\text u$) decays to $^{222}\\text{Rn}$ ($222.017578\\ \\text u$) and an alpha ($^4\\text{He}$, $4.002602\\ \\text u$). Find the energy set free, $Q$, and the energy the alpha carries.',
          qn: 'Radium two two six decays into radon two two two and an alpha particle. Use the masses on the board to find the energy set free, and the energy the alpha carries.',
          fig: [
            ln(575, 300, 945, 300, 'rgba(200,215,200,.3)', 1.5), { t: 'circle', x: 760, y: 300, r: 42, col: 'dim', dash: [5, 6] },
            dot('805+(t-3*floor(t/3))*4', 300, 38, 'gold'), dot('715-(t-3*floor(t/3))*42', 300, 13, 'violet'),
            txt(830, 360, 'radon: slow', 'gold', undefined, { px: 19 }), txt(640, 340, 'alpha: fast', 'violet', undefined, { px: 19 }),
            { t: 'arrow', x1: 750, y1: 430, x2: 640, y2: 430, col: 'violet', w: 5, step: 1 }, { t: 'arrow', x1: 770, y1: 430, x2: 880, y2: 430, col: 'gold', w: 5, step: 1 }, txt(760, 462, 'equal momenta', 'ink', undefined, { px: 19, step: 1 }) ],
          steps: [
            { s: '$\\Delta m=226.025410-222.017578$ $-\\,4.002602=0.005230\\ \\text u$, so $Q=4.87\\ \\text{MeV}$', why: 'before minus after, times $931.5$', n: 'Mass before, minus mass after: zero point zero zero five two three units. Times nine hundred and thirty one point five, Q is four point eight seven million electronvolts.' },
            { s: 'Momenta equal and opposite: $E=\\dfrac{p^2}{2m}\\propto\\dfrac1m$', why: 'the radium was at rest', n: "But the alpha doesn't get all of it. The radium was at rest, so the two pieces share one size of momentum. Energy is p squared over two m, so the light one takes most." },
            { s: '$E_\\alpha=Q\\times\\dfrac{222}{226}=4.79\\ \\text{MeV}$', why: 'the radon keeps $0.09\\ \\text{MeV}$', n: 'Its share is two hundred and twenty two parts out of two hundred and twenty six: four point seven nine. And it is the same every single time.' } ] },
        { k: 'draw', h: 'The electron that would not behave',
          n: "Beta decay isn't like that. Watch a few. Sometimes the electron comes out fast, sometimes slow. Collect thousands, and you get every energy from zero up to Q. For years it looked as if energy was leaking away. In nineteen thirty, Wolfgang Pauli wrote to some colleagues and suggested an unseen third particle that takes the rest. Today we call it the neutrino.",
          items: [
            { t: 'circle', x: 290, y: 230, r: 30, fill: 'rgba(140,200,255,.35)', col: 'blue', at: 1 }, { t: 'mover', x: `290-${RUN}*80*${SH}`, y: 230, r: 9, col: 'gold', trail: 0.5, at: 1 }, dot(`290+${RUN}*80*(1-${SH})`, 230, 7, 'violet', 5),
            txt(150, 180, 'electron', 'gold', 1, { px: 20 }), txt(430, 180, 'antineutrino', 'violet', 6, { px: 20 }), txt(290, 132, '$n\\to p+e^-+\\bar\\nu$', 'ink', 1, { px: 25 }),
            ln(90, 380, `90+400*${SH}`, 380, 'gold', 26, 2), ln(`90+400*${SH}`, 380, 490, 380, 'violet', 26, 5), { t: 'rect', x: 77, y: 365, w: 426, h: 30, col: 'dim', lw: 1.6, at: 2 }, txt(290, 426, 'the energy $Q$, shared afresh each time', 'dim', 2, { px: 18 }),
            { t: 'graph', x: 590, y: 160, w: 300, h: 290, xr: [0, 1.15], yr: [0, 1.1], xt: [[1, 'Q']], fns: [{ f: '3.45*sqrt(x^2+x)*(x+0.5)*(1-x)^2', a: 0, b: 1, col: 'gold', fill: 'rgba(232,189,98,.2)' }], at: 3 },
            txt(890, 490, 'electron energy', 'dim', 3, { al: 'r', px: 18 }), txt(606, 138, 'how many', 'dim', 3, { al: 'l', px: 18 }), ln(873, 450, 873, 190, 'violet', 5, 4), txt(864, 175, 'alphas: one energy', 'violet', 4, { al: 'r', px: 18 }) ] },
        { k: 'q', q: 'Thorium-232 ($Z=90$) ends up as lead-208 ($Z=82$), by alpha and $\\beta^-$ decays. How many of each?',
          qn: 'Thorium two three two, with ninety protons, ends up as lead two hundred and eight, with eighty two. How many alphas, and how many beta minus?',
          o: ['6 alpha, 4 beta', '6 alpha, 8 beta', '4 alpha, 0 beta', '12 alpha, 16 beta'], c: 0, a: '6 alpha, 4 beta',
          w: ['$232-208=24$, and only an alpha changes $A$: $24\\div4=6$', 'Six alphas would leave $Z=90-12=78$, so 4 betas bring it up to 82', '4 alphas fix the charge but lose only 16 in mass', '8 betas takes the drop from 90 to 82 without the alphas'],
          an: "Six alphas and four betas. Do the mass first, since only alphas change it: twenty four, in fours, is six. They would take the charge down to seventy eight, so four betas bring it back to eighty two. Four alphas alone fix the charge, but not the mass." },
      ] },

      { t: 'A clock with no memory', sub: 'Half-life, chains and ages', s: [
        { k: 'draw', h: 'Nobody knows which one',
          n: "Here are a hundred nuclei. Each one has the same chance of breaking in the next second, however old it is. It doesn't wear out. Nobody can say which goes next. But look at the crowd. Half are gone after one half-life. Half of the rest after the next, and half again. You can't predict one, and you can set your watch by all of them.",
          items: [
            ...R(0, 100).map(i => ({ t: 'circle', x: 110 + (i % 10) * 36, y: 145 + Math.floor(i / 10) * 36, r: 12, col: 'rgba(200,215,200,.35)', w: 1.4, at: 0, dur: 0.3 })),
            ...R(0, 100).map(i => dot(110 + (i % 10) * 36, 145 + Math.floor(i / 10) * 36, `12/(1+exp(14*(t-${n3(LIFE[i])})))`, 'gold', 0.6)),
            { t: 'graph', x: 560, y: 150, w: 330, h: 300, xr: [0, 4.4], yr: [0, 110], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], yt: [[25, '25'], [50, '50'], [100, '100']], fns: [{ f: '100*exp(-0.69315*x)', col: 'gold' }], guides: [{ x: 1, y1: 50 }, { y: 50, x1: 1 }, { x: 2, y1: 25 }, { y: 25, x1: 2 }], trace: { f: 0, x: `${upTo(21.5)}/5` }, at: 0.6 },
            txt(890, 488, 'half-lives', 'dim', 0.6, { al: 'r', px: 18 }), txt(576, 128, 'nuclei left', 'dim', 0.6, { al: 'l', px: 18 }), txt(740, 220, '$N=N_0e^{-\\lambda t}$', 'gold', 5, { al: 'l', px: 25 }) ] },
        { k: 'eq', h: 'The law of not knowing',
          lines: ['N=N_0e^{-\\lambda t}', 'T=\\frac{\\ln2}{\\lambda}', 'A=\\lambda N=\\frac{\\ln2}{T}\\,N', 't=\\frac{T}{\\ln2}\\,\\ln\\frac{N_0}{N}'], box: 3, at: [0, 1, 2, 4],
          note: '$\\lambda$: the chance per second. $A$: decays per second, in becquerel.',
          n: "The chance per second is called lambda. The half-life is the log of two over lambda. The activity, the number of decays each second, is lambda N. So a short half-life means a fierce source that's soon gone. Turn the law round, and it gives you a time." },
        { k: 'calc', h: 'The man in the ice', q: 'In anything alive, each kilogram of carbon gives 226 decays of carbon-14 a second ($T=5730$ years). In Ötzi, found in a glacier, it gives 120. How long ago did he die?',
          qn: 'In anything alive, each kilogram of carbon gives two hundred and twenty six decays of carbon fourteen a second. In a man found in a glacier, it gives a hundred and twenty. The half-life is five thousand seven hundred and thirty years. How long ago did he die?',
          fig: [
            { t: 'graph', x: 630, y: 160, w: 280, h: 280, xr: [0, 12], yr: [0, 250], xt: [[5.73, '5730']], yt: [[113, '113'], [226, '226']], fns: [{ f: '226*exp(-0.69315*x/5.73)', col: 'gold' }], guides: [{ y: 113, x1: 5.73 }, { x: 5.73, y1: 113 }] },
            txt(910, 476, 'years', 'dim', undefined, { al: 'r', px: 18 }), txt(646, 138, 'decays per second', 'dim', undefined, { al: 'l', px: 18 }), dot(630 + 5.233 / 12 * 280, 440 - 120 / 250 * 280, 8, 'rose', undefined, { step: 2 }), txt(770, 280, 'Ötzi', 'rose', undefined, { al: 'l', px: 22, step: 2 }) ],
          steps: [
            { s: '$\\dfrac{N_0}{N}=\\dfrac{226}{120}=1.88$', why: 'just under 2, so just under one half-life', n: 'Ratio first: one point eight eight. That is a bit under two, so the answer should be a bit under one half-life. Good to know before we start.' },
            { s: '$t=\\dfrac{5730}{\\ln2}\\ln1.88=8267\\times0.633$', why: 'natural logs, both of them', n: 'Put it in the formula. The half-life over the log of two is eight thousand two hundred and sixty seven, and the log of our ratio is zero point six three three.' },
            { s: '$t\\approx5230$ years', why: 'older than the pyramids at Giza', n: 'Five thousand two hundred and thirty years. He was lying there before the great pyramids were built.' } ] },
        { k: 'q', q: 'In a rock there are now 3 daughter atoms for every mother atom. At the start there were no daughters. The rock is how many half-lives old?',
          o: ['1.58', '2', '3', '4'], c: 1, a: '2 half-lives',
          w: ['$N_0=N+D=1+3=4$, and $4=2^2$', '$1.58$ is $\\log_23$: it forgets the mothers still there', '3 and 4 read the numbers straight off'],
          an: "Two. Each daughter was once a mother, so there were four mothers for each one left. Four is two halvings. One point five eight uses three instead of four, which is the classic slip: the mothers that are left count as well." },
        { k: 'draw', h: 'From uranium down to lead',
          n: "Uranium takes fourteen steps to reach lead. Each long one is an alpha, each short one a beta. Uranium's half-life is four and a half billion years. Radon's, half way down, is under four days. After a long time, every rung has the same activity: as many arrive as leave. Radon's a gas, so it creeps into cellars, and it's the second biggest cause of lung cancer. And the lead that piles up dates the Earth: about four point five five billion years.",
          items: [
            { t: 'graph', x: 90, y: 130, w: 470, h: 380, xr: [0, 1], yr: [0, 1], fns: [], at: 0 }, txt(570, 486, 'protons', 'dim', 0, { al: 'l', px: 17 }), txt(104, 112, 'neutrons', 'dim', 0, { al: 'l', px: 17 }),
            ...STEPS.slice(1).map(([z, n], i) => { const [a, b] = STEPS[i]; return { t: 'arrow', x1: SX(a), y1: SY(b), x2: SX(z), y2: SY(n), col: CHAIN[i] === 'a' ? 'violet' : 'blue', w: 3, hs: 9, at: 0.1 + i * 0.09, dur: 0.3 }; }),
            ...STEPS.map(([z, n]) => dot(SX(z), SY(n), 5, 'dim', 0)), dot(walk(q => SX(q[0])), walk(q => SY(q[1])), 11, 'gold', 1),
            txt(SX(92) + 18, SY(146) - 4, '$^{238}\\text{U}$', 'gold', 0, { al: 'l', px: 22 }), txt(SX(86) + 24, SY(136) + 12, '$^{222}\\text{Rn}$', 'rose', 3, { al: 'l', px: 22 }), txt(SX(82) + 34, SY(124) + 8, '$^{206}\\text{Pb}$', 'ink', 0.9, { al: 'l', px: 22 }),
            txt(620, 190, 'uranium: $4.5$ billion years', 'gold', 2, { al: 'l', px: 19 }), txt(620, 230, 'radon: $3.8$ days', 'rose', 3, { al: 'l', px: 19 }), txt(620, 310, 'same decays per second', 'ink', 4, { al: 'l', px: 19 }), txt(620, 355, '$\\lambda_1N_1=\\lambda_2N_2$', 'lime', 4, { al: 'l', px: 27 }), txt(620, 430, 'Earth: $4.55$ billion years', 'gold', 6, { al: 'l', px: 19 }) ] },
      ] },

      { t: 'What it does to you', sub: 'Dose, and an exam question', s: [
        { k: 'draw', h: 'A ladder of doses',
          n: "So is it dangerous? That's measured in sieverts: joules per kilogram, with alphas counting twenty times. Each step to the right here is ten times more. A flight across an ocean. A chest X-ray. A year of ordinary life, since rocks, air and food all decay, and so do you. A hospital scan. And over here, five sieverts at once, which kills half of all people. It would warm you by a thousandth of a degree. It isn't the heat. Each hit cuts molecules, and some of them are your D N A.",
          items: [
            { t: 'arrow', x1: 80, y1: 320, x2: 900, y2: 320, col: 'ink', w: 4, at: 1 }, ...[0.01, 0.1, 1, 10, 100, 1000, 10000].map((v, i) => ln(DX(v), 312, DX(v), 328, 'ink', 2.4, 1)), ...[[0.01, '0.01'], [0.1, '0.1'], [1, '1'], [10, '10'], [100, '100'], [1000, '1000']].map(([v, s]) => txt(DX(v), 348, s, 'dim', 2, { px: 17 })), txt(890, 348, 'mSv', 'dim', 2, { px: 18 }),
            ...[[0.05, 'ocean flight', 'blue', 3, -60], [0.1, 'chest X-ray', 'blue', 4, -125], [2.5, 'a normal year', 'lime', 5, -60], [7, 'CT scan', 'gold', 6, -125], [5000, 'deadly to half', 'rose', 7, -90]].flatMap(([v, s, c, at, h]) => [ln(DX(v), 320, DX(v), 320 + h + 14, c, 3, at, { dur: 0.5 }), dot(DX(v), 320, 9, c, at), txt(h === -60 ? DX(v * (v < 1 ? 1.55 : 2.4)) : DX(v), 320 + h, s, c, at, { px: 20, al: h === -60 ? 'r' : 'c' })]),
            txt(DX(5000), 196, '$5\\ \\text{Sv}$', 'rose', 7, { px: 26 }), txt(480, 430, '$1\\ \\text{Sv}$: $1\\ \\text{J}$ per kg of $\\beta$ or $\\gamma$, but only $\\tfrac1{20}\\ \\text{J}$ of $\\alpha$', 'ink', 1, { px: 21 }), txt(480, 485, '$5\\ \\text{J/kg}$ warms you by $0.001^\\circ\\text{C}$', 'rose', 8, { px: 21 }) ] },
        { k: 'q', q: 'Two sources have equal numbers of nuclei. Their half-lives are $1\\ \\text h$ and $3\\ \\text h$. What is the ratio of activities, first to second, after $6\\ \\text h$?',
          qn: 'Two sources start with equal numbers of nuclei. Their half-lives are one hour and three hours. After six hours, what is the activity of the first over the second?',
          o: ['$3$', '$\\tfrac{3}{16}$', '$\\tfrac1{16}$', '$\\tfrac13$'], c: 1, a: '$3\\times\\dfrac{1/64}{1/4}=\\dfrac{3}{16}$',
          w: ['$A=\\dfrac{\\ln2}{T}N$: at the start the ratio is $3$', 'After 6 h: $(\\tfrac12)^6=\\tfrac1{64}$ is left of one, $(\\tfrac12)^2=\\tfrac14$ of the other', '$\\tfrac1{16}$ compares the nuclei left and forgets the $3$'],
          an: "Three sixteenths. The short one starts three times fiercer. But six hours is six halvings for it, and only two for the other. One sixteenth counts the nuclei and forgets the three. The fierce one is soon the quiet one." },
        { k: 'tip', h: 'Say which masses you used',
          p: 'Write "using atomic masses, so the electrons cancel". It fails once: in $\\beta^+$ decay take off $2m_ec^2=1.022\\ \\text{MeV}$. In clocks, take the ratio first.',
          n: "Exam habit: write that you're using whole atom masses, so the electrons cancel. There's one exception. In beta plus decay they don't, and you take off one point zero two two million electronvolts." },
        { k: 'xq', ctx: 'Polonium-210 ($209.982874\\ \\text u$) decays by alpha emission to lead-206 ($205.974465\\ \\text u$). $^4\\text{He}$: $4.002602\\ \\text u$. $1\\ \\text u\\cdot c^2=931.5\\ \\text{MeV}$. Half-life: 138 days.',
          ctxn: 'Polonium two hundred and ten decays to lead two hundred and six by sending out an alpha. The masses are on the board, and the half-life is a hundred and thirty eight days.',
          parts: [
            { q: 'Find $Q$ and the kinetic energy of the alpha.', qn: 'Find Q, and the energy of the alpha.', m: 3, a: ['M1 $\\Delta m=0.005807\\ \\text u$', 'A1 $Q=5.41\\ \\text{MeV}$', 'B1 $E_\\alpha=\\dfrac{206}{210}Q=5.31\\ \\text{MeV}$'], an: 'The missing mass earns the method mark, and five point four one the next. The third is for sharing it: two hundred and six parts out of two hundred and ten, five point three one.' },
            { q: 'What share of the polonium is left after 414 days?', qn: 'What share is left after four hundred and fourteen days?', m: 2, a: ['M1 $414\\div138=3$ half-lives', 'A1 $\\left(\\tfrac12\\right)^3=\\tfrac18$'], an: 'That is three half-lives, so an eighth is left.' },
            { q: 'Every alpha from this source has the same energy. Electrons from a $\\beta^-$ source do not. Explain.', qn: 'These alphas all have one energy, and electrons from a beta source do not. Explain.', m: 2, a: ['B1 Alpha decay gives two bodies: momentum fixes how they share $Q$', 'B1 Beta decay gives three: the antineutrino takes a varying share'], w: 'Name the third particle.', an: 'Two bodies can share the energy in only one way. Beta decay makes three, and the antineutrino takes a different share each time.' } ] },
        { k: 'sum', p: ['$B=(Zm_{\\text H}+Nm_n-M)c^2$: more binding, less mass', '$R=1.2\\ \\text{fm}\\,A^{1/3}$: one density, like a liquid', 'Volume $-$ skin $-$ charge $-$ unequal seats', 'Iron is near the top: fusion and fission both climb', '$t=\\dfrac{T}{\\ln2}\\ln\\dfrac{N_0}{N}$, $\\;A=\\lambda N$', 'Alphas: one energy. Betas share with a neutrino'],
          n: "So, back to the balance. Helium is lighter because its parts paid energy to be together. Treat a nucleus as a drop, and you get the whole hill, with iron near the top and a way up from each side. Nuclei that sit badly fall apart, one at a time, for no reason you could ever name. And that's how we know how old the Earth is." },
      ] },
    ],
  });
})();
