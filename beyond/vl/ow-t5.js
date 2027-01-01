// Waves and Optics, topic 5: Light in matter, and light that bends itself. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: infrared and red light rose, blue light blue, green light green, electrons and answers gold, springs and crystals violet.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), f2 = v => +v.toFixed(2), f4 = v => +v.toFixed(4);
  const upTo = (T, a = 't') => `(((${a})+${T}-abs((${a})-${T}))/2)`, after = (T, a = 't') => `(((${a})-(${T})+abs((${a})-(${T})))/2)`, cyc = (T, a = 't') => `((${a})-${T}*floor((${a})/${T}))`;
  // curves that move: short lines whose ends are expressions in t
  const join = (P, o) => P.slice(1).map((p, i) => ({ t: 'line', x1: P[i][0], y1: P[i][1], x2: p[0], y2: p[1], dur: .1, ...o }));
  const wav = (n, x0, x1, f, o) => join(Array.from({ length: n + 1 }, (_, i) => { const x = f1(x0 + (x1 - x0) * i / n); return [x, String(f(x))]; }), o);
  const plot = (n, a, b, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));
  const FIG = L => L.map(q => q.step != null ? q : { at: 0, ...q });   // a figure's many short lines all come in at once
  const GLASS = 'rgba(140,200,255,.12)', NONE = 'rgba(0,0,0,0)', CRYS = 'rgba(201,180,255,.16)';
  /* a torch, pointing right, its glass at (0, 0) */
  const TORCH = c => [{ d: 'M-118 -13L-44 -13L-20 -26L0 -26L0 26L-20 26L-44 13L-118 13Z', fill: '#3a4a52', col: 'ink', w: 2.4 }, { d: 'M0 -26L8 -22L8 22L0 26Z', fill: c, col: 'ink', w: 2 }];
  /* the electron on its spring, and the wave it sits on */
  const EY = '(330+38*cos(2.4*t))', coil = Y => join(Array.from({ length: 15 }, (_, j) => [300 + (j === 0 || j === 14 ? 0 : j % 2 ? 17 : -17), `132+(${Y}-132)*${f4(j / 14)}`]), { col: 'violet', w: 3.4 });
  /* crests through a block of glass, index 1.5, from x = 330 to 630: 120 px a wave outside, 80 inside, one wave a second */
  const K = 2 * PI / 120, W = 6.2832 / 2, top = x => `178-38*cos(${f4(K * (x - 40))}-${W}*t)`, low = x => `338-38*cos(${f4(K * (x - 40) + .5 * K * Math.max(0, Math.min(300, x - 330)))}-${W}*t)`;
  const TL = cyc(16), XT = `(40+60*${TL})`, XL = `(40+60*${upTo(4.8333, TL)}+40*(${upTo(12.3333, TL)}-${upTo(4.8333, TL)})+60*(${TL}-${upTo(12.3333, TL)}))`;
  /* a pulse in glass: three of its colours, and the whole of it getting longer with red in front */
  const TP = upTo(8), lump = c => [{ d: 'M' + plot(90, -46, 46, x => `${f1(x)} ${f1(-21 * Math.exp(-((x / 20) ** 2)) * Math.cos(x * (c === 'rose' ? .36 : c === 'green' ? .46 : .58)))}`).join('L'), col: c, w: 3 }];
  const ROWS = [['rose', 160, 84], ['green', 218, 76.5], ['blue', 276, 69]];
  const chirp = T => x => { const X = `(190+76.5*${T})`, s = `(0.3*${T})`, V = `(676*(1+${s}^2))`, d = `(${x}-${X})`; return `410-62*(1+${s}^2)^(-0.25)*exp(-${d}^2/${V})*cos(0.25*${d}-${s}*${d}^2/${V})`; };
  /* a bent answer: P = E + 0.38 E squared */
  const B = .38, GX = 220, GY = 330, SE = 130, SP = 105, Q = x => `(2*t-${f4((x - 480) * 2 * PI / 150)})`;
  /* the small arrows of sixteen slices: curling when out of step */
  const LEN = 36, N = 16, curl = plot(N, 0, N, i => i).reduce((P, i) => { if (i === N) return P; const a = 2 * PI * (i + .5) / N, p = P[P.length - 1]; P.push([p[0] + LEN * Math.cos(a), p[1] - LEN * Math.sin(a)]); return P; }, [[165, 476]]);
  /* green against thickness, in units of the step length */
  const PX = u => 100 + u * 92, PY = v => 440 - v * 7.6, qpm = u => { const m = Math.floor(u), r = u - m; return (m + (1 - Math.cos(PI * r)) / 2) ** 2 + (Math.sin(PI * r) / 2) ** 2; };
  /* a beam that pulls itself together */
  const H0 = 104, FX = i => `(40+${cyc(750, `(66*t+${i * 107})`)})`, IN = X => `(${after(240, X)}/560)`, fronts = i => { const X = FX(i), H = `(${H0}*sqrt(abs(1-${IN(X)}^2)))`; return join(plot(8, -1, 1, u => [`${X}-52*${IN(X)}*${f4(1 - u * u)}`, `305+${f4(u)}*${H}`]), { col: 'gold', w: 3.2, at: 3 }); };
  const edge = s => plot(70, 40, 800, x => [x, 305 + s * H0 * Math.sqrt(Math.max(0, 1 - (Math.max(0, x - 240) / 560) ** 2))]);
  const bell = (w, h) => 'M' + plot(40, -2.6, 2.6, u => `${f1(u * w)} ${f1(-h * Math.exp(-u * u))}`).join('L');
  const arcs = (cx, cy, r, a, b) => plot(50, a, b, q => [f1(cx + r * Math.cos(q)), f1(cy - r * Math.sin(q))]);

  BVL.add('ow-t5', {
    title: 'Light in matter, and light that bends itself',
    intro: 'One electron on a spring explains why glass is clear, why the sky is blue and why pulses smear. Pull the spring too far, and light starts to make new colours and its own lenses.',
    chapters: [
      { t: 'No green inside', sub: 'Take a laser pointer apart', s: [
        { k: 'draw', h: 'Where does the green come from?',
          n: "Here's a green laser pointer, cut open. Look for the green laser. There isn't one. There's an infrared laser, and you can't see its light at all. It goes into a small clear crystal, and green comes out of the other side. But light doesn't do that. Cross two torch beams, and neither one notices the other. So what has this crystal got that window glass hasn't, and what can a laser do that a torch can't?",
          items: [
            { t: 'rect', x: 50, y: 112, w: 590, h: 156, col: 'dim', lw: 4, at: 0 }, { t: 'text', x: 345, y: 190, s: 'green laser?', al: 'c', col: 'dim', px: 28, at: 1, until: 3 },
            { t: 'rect', x: 74, y: 152, w: 156, h: 84, col: 'rose', fill: 'rgba(246,165,138,.2)', at: 3 }, { t: 'text', x: 152, y: 194, s: 'laser', al: 'c', col: 'rose', px: 20, at: 3 },
            ...wav(60, 236, 440, x => `194-26*cos(${f4(x * 2 * PI / 68)}-4*t)`, { col: 'rose', w: 4, at: 3 }), { t: 'text', x: 338, y: 140, s: 'infrared, 1064 nm', al: 'c', col: 'rose', px: 20, at: 3 },
            { t: 'path', pts: [[456, 156], [566, 156], [546, 232], [436, 232]], close: true, col: 'violet', fill: 'rgba(201,180,255,.3)', w: 3.4, at: 4 }, { t: 'text', x: 501, y: 194, s: 'crystal', al: 'c', col: 'ink', px: 20, at: 4 },
            ...wav(150, 570, 930, x => `194-20*cos(${f4(x * 2 * PI / 34)}-8*t)`, { col: 'green', w: 4, at: 4 }), { t: 'text', x: 790, y: 140, s: '532 nm', al: 'c', col: 'green', px: 20, at: 4 },
            { t: 'art', x: 170, y: 350, rot: 9, paths: TORCH('#f5dca2'), at: 6 }, { t: 'art', x: 170, y: 466, rot: -9, paths: TORCH('#8cc8ff'), at: 6 },
            { t: 'path', pts: [[182, 330], [900, 412], [900, 492], [176, 378]], close: true, col: NONE, fill: 'rgba(245,220,162,.32)', at: 6 }, { t: 'path', pts: [[176, 440], [900, 326], [900, 406], [182, 488]], close: true, col: NONE, fill: 'rgba(140,200,255,.32)', at: 6 }, { t: 'text', x: 700, y: 520, s: 'they just cross', al: 'c', col: 'dim', px: 21, at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say why light is late in glass, when nothing slows it down', 'Get a blue sky and a red sunset from one fourth power', 'Tell how strong light must be before it changes the glass', 'Work out how thick a doubling crystal may be', 'Explain how to make ten terawatts without burning the laser'],
          n: "One small actor does all of this: an electron on a spring. First we pull it gently, and get glass, rainbows and the sky. Then we pull too hard." },
      ] },

      { t: 'An electron on a spring', sub: 'Weak light in clear glass', s: [
        { k: 'draw', h: 'It swings along',
          n: "Glass is full of electrons, and each one is tied to its atom. Picture that tie as a spring. Light comes by, and its field shakes the electron up and down. Now, every spring has a pitch of its own. In glass it's far up in the ultraviolet, well above anything you can see. So visible light can't really get it going. The electron just follows, a little. But a shaken charge sends out waves, so it answers with a small wave of its own.",
          items: [
            { t: 'line', x1: 230, y1: 130, x2: 370, y2: 130, col: 'ink', w: 7, at: 0 }, { t: 'text', x: 384, y: 130, s: 'the atom', col: 'ink', px: 21, at: 0 }, { t: 'circle', x: 300, y: 330, r: 15, col: 'gold', fill: 'gold', at: 0, until: 2, dur: .4 }, { t: 'text', x: 326, y: 300, s: 'electron', col: 'gold', px: 21, at: 0, until: 2 },
            ...coil('330').map(q => ({ ...q, at: 1, until: 2 })), ...coil(EY).map(q => ({ ...q, at: 2 })),
            ...wav(90, 40, 570, x => `330+38*cos(${f4((x - 300) * 2 * PI / 190)}-2.4*t)`, { col: 'blue', w: 4, at: 2 }), { t: 'text', x: 52, y: 262, s: 'light', col: 'blue', px: 22, at: 2 }, { t: 'mover', x: 300, y: EY, r: 15, col: 'gold', at: 2, dur: .1 },
            ...[0, 1, 2].map(i => ({ t: 'circle', x: 300, y: 330, r: `24+150*${cyc(1, `(t/3+${f4(i / 3)})`)}`, col: 'rgba(232,189,98,.6)', w: 2.4, at: 7, dur: .3 })), { t: 'text', x: 300, y: 522, s: 'its own small wave', al: 'c', col: 'gold2', px: 21, at: 7 },
            { t: 'arrow', x1: 640, y1: 500, x2: 640, y2: 118, col: 'dim', w: 3, at: 3 }, { t: 'text', x: 656, y: 118, s: 'higher pitch', col: 'dim', px: 20, at: 3 }, { t: 'line', x1: 620, y1: 196, x2: 660, y2: 196, col: 'violet', w: 7, at: 4 }, { t: 'text', x: 676, y: 196, s: "the spring's pitch", col: 'violet', px: 21, at: 4 }, { t: 'text', x: 676, y: 228, s: '(ultraviolet)', col: 'dim', px: 19, at: 4 },
            { t: 'rect', x: 626, y: 372, w: 28, h: 16, col: NONE, fill: 'blue', at: 5 }, { t: 'rect', x: 626, y: 388, w: 28, h: 16, col: NONE, fill: 'green', at: 5 }, { t: 'rect', x: 626, y: 404, w: 28, h: 16, col: NONE, fill: 'rose', at: 5 }, { t: 'text', x: 676, y: 396, s: 'light you can see', col: 'ink', px: 21, at: 5 } ] },
        { k: 'draw', h: 'Late, not slow',
          n: "People say light is slower in glass. But between the atoms there's only empty space, and there it always goes at full speed. Watch one crest in air, and one in glass. Each layer of electrons adds its small wave, slightly late. Old wave plus late wave is one wave, with its crests shifted back a bit. The next layer shifts them again. So in the glass the crests bunch up, and creep along at c over n. And when it comes out, it's back at full speed at once, because it was never slow.",
          items: [
            { t: 'rect', x: 330, y: 268, w: 300, h: 140, col: 'blue', fill: GLASS, at: 0 }, { t: 'text', x: 480, y: 432, s: 'glass, $n=1.5$', al: 'c', col: 'blue', px: 21, at: 0 }, { t: 'text', x: 44, y: 122, s: 'air', col: 'dim', px: 21, at: 0 },
            ...[[0, 2], [2, 0]].flatMap(([at, until]) => { const o = { col: 'blue', w: 3.8, at, ...(until ? { until } : {}) }; return [...wav(150, 40, 930, top, o), ...wav(170, 40, 930, low, o)]; }),
            { t: 'mover', x: XT, y: 140, r: 10, col: 'gold', at: 2, dur: .1 }, { t: 'mover', x: XL, y: 300, r: 10, col: 'gold', at: 2, dur: .1 },
            { t: 'text', x: 480, y: 236, s: 'crests go at $c/n$', al: 'c', col: 'gold', px: 21, at: 6 }, { t: 'text', x: 480, y: 496, s: '1 mm of glass: $(n-1)\\,d/c=1.7$ ps late', al: 'c', col: 'gold2', px: 24, at: 7 } ] },
        { k: 'eq', h: 'The spring gives you $n$',
          lines: ['m\\ddot x=-m\\omega_0^2\\,x-eE', 'x=-\\frac{eE}{m\\,(\\omega_0^2-\\omega^2)}', 'n^2=1+\\frac{Ne^2}{\\varepsilon_0m}\\;\\frac{1}{\\omega_0^2-\\omega^2}'], box: 2, at: [0, 1, 3], note: '$\\omega_0$: the spring\'s pitch. $N$: electrons per cubic metre. Friction is left out, so stay away from $\\omega=\\omega_0$.',
          n: "Let's write it down. Mass times acceleration is the pull of the spring, plus the push of the light. The electron swings at the light's frequency, so solve for x. Now add up N of them per cubic metre, and out comes n squared. Look at the bottom of that fraction: the spring's pitch squared, minus the light's. The closer the two are, the bigger n gets." },
        { k: 'draw', h: 'Blue is closer to the spring',
          n: "Here's n against the frequency of the light. At the spring itself, light would be swallowed. All the light you can see sits far down here, where almost nothing happens. That's why glass is clear. But the curve isn't quite flat. Blue is a little closer to the spring, so its n is a little bigger. Blue is later than red, and it bends more. Every rainbow from a prism comes out of that tiny slope.",
          items: [
            { t: 'graph', x: 90, y: 124, w: 430, h: 330, xr: [0, 1.04], yr: [1, 3], yt: [[1.5, '1.5'], [2, '2'], [2.5, '2.5']], fns: [{ f: 'sqrt(1+1.2644/(1-x^2))', b: .92, col: 'gold', w: 4 }], at: 0 }, { t: 'text', x: 64, y: 118, s: '$n$', al: 'c', col: 'dim', px: 23, at: 0 }, { t: 'text', x: 305, y: 492, s: 'frequency of the light', al: 'c', col: 'dim', px: 20, at: 0 },
            { t: 'line', x1: 503.5, y1: 116, x2: 503.5, y2: 454, col: 'violet', w: 3, dash: [7, 7], at: 1 }, { t: 'text', x: 494, y: 440, s: 'the spring', al: 'r', col: 'violet', px: 20, at: 1 },
            { t: 'rect', x: 147, y: 340, w: 16, h: 114, col: NONE, fill: 'rgba(246,165,138,.55)', at: 2 }, { t: 'rect', x: 163, y: 340, w: 12, h: 114, col: NONE, fill: 'rgba(159,224,182,.55)', at: 2 }, { t: 'rect', x: 175, y: 340, w: 18, h: 114, col: NONE, fill: 'rgba(140,200,255,.6)', at: 2 }, { t: 'text', x: 170, y: 318, s: 'you see this', al: 'c', col: 'ink', px: 20, at: 2 },
            { t: 'path', pts: [[738, 128], [838, 318], [638, 318]], close: true, col: 'blue', fill: GLASS, w: 3, at: 5 }, { t: 'line', x1: 575, y1: 262, x2: 683, y2: 233, col: 'ink', w: 6, at: 5 },
            ...[['rose', 226, 292], ['gold', 229, 312], ['green', 232, 332], ['blue', 235, 356]].flatMap(([c, a, b]) => [{ t: 'line', x1: 683, y1: 233, x2: 738 + 100 * (a - 128) / 190, y2: a, col: c, w: 3.4, at: 6, dur: .5 }, { t: 'line', x1: 738 + 100 * (a - 128) / 190, y1: a, x2: 930, y2: b, col: c, w: 4, at: 6.2 }]),
            { t: 'text', x: 745, y: 400, s: 'red: $n=1.514$', al: 'c', col: 'rose', px: 23, at: 5 }, { t: 'text', x: 745, y: 440, s: 'blue: $n=1.522$', al: 'c', col: 'blue', px: 23, at: 5 }, { t: 'text', x: 745, y: 492, s: 'bending drawn far too big', al: 'c', col: 'dim', px: 18, at: 6 } ] },
        { k: 'q', q: 'A beam of light crosses 1 m of air, then 1 cm of glass, then 1 m of air. In the last metre of air its speed is', qn: 'A beam crosses a metre of air, a centimetre of glass, and another metre of air. How fast is it in the last metre?',
          o: ['less than before: the glass took some of its energy', 'less at first, then it picks up speed again', 'exactly what it was in the first metre', 'more, to catch up'], c: 2, a: 'The same as before',
          w: ['In the gaps between atoms it never went slower', 'The glass only shifted the crests back: about 17 ps for 1 cm', 'A and B treat light like a tired runner'],
          an: "Exactly the same. Nothing was slowed, so nothing has to speed up. The crests are about seventeen picoseconds late, and they stay late." },
      ] },

      { t: 'A pulse in glass', sub: 'Why short does not stay short', s: [
        { k: 'draw', h: 'Red gets there first',
          n: "A short pulse is never one colour. To be short, it has to be many colours, all lined up at one moment. Now send it into glass. Red runs ahead, and blue falls behind. So what went in short comes out long, with red at the front. But nothing is lost. Hold the red back by the same amount, and the pulse is short again. Remember that trick.",
          items: [
            { t: 'rect', x: 130, y: 118, w: 800, h: 368, col: NONE, fill: GLASS, at: 2 }, { t: 'text', x: 918, y: 466, s: 'glass', al: 'r', col: 'blue', px: 21, at: 2 },
            ...ROWS.flatMap(([c, y, v]) => [{ t: 'art', x: 190, y, paths: lump(c), at: 1, until: 2, dur: .5 }, { t: 'art', x: `190+${v}*${TP}`, y, paths: lump(c), at: 2, dur: .1 }, { t: 'text', x: 34, y, s: c === 'rose' ? 'red' : c, col: c, px: 22, at: 1 }]),
            ...wav(60, 110, 270, chirp('0'), { col: 'gold', w: 3.8, at: 0, until: 2 }), ...wav(260, 110, 930, chirp(TP), { col: 'gold', w: 3.8, at: 2 }), { t: 'text', x: 34, y: 410, s: 'all', col: 'gold', px: 22, at: 0 },
            { t: 'text', x: 530, y: 512, s: 'longer, but nothing lost: it can be undone', al: 'c', col: 'gold2', px: 22, at: 5 } ] },
        { k: 'calc', h: 'The pulse and its crests', q: 'Fused silica at 800 nm has $n=1.4533$ and $\\dfrac{dn}{d\\lambda}=-0.0173$ per µm. How fast does a pulse travel, and how late is it, compared with its own crests, after 10 mm?', qn: 'In fused silica, n is one point four five three three, and falls by zero point zero one seven three per micrometre. How fast is a pulse, and how far behind its own crests after ten millimetres?',
          fig: FIG([...wav(110, 590, 930, x => `270-82*exp(-((${x}-760)/72)^2)*cos(${f4(.25 * x)}-5*t)`, { col: 'gold', w: 3.6 }), { t: 'path', pts: plot(60, 590, 930, x => [x, 270 - 82 * Math.exp(-(((x - 760) / 72) ** 2))]), col: 'rose', dash: [7, 7], w: 3 }, { t: 'path', pts: plot(60, 590, 930, x => [x, 270 + 82 * Math.exp(-(((x - 760) / 72) ** 2))]), col: 'rose', dash: [7, 7], w: 3 },
            { t: 'mover', x: `628.3+20*${cyc(12.566)}`, y: `270-82*exp(-((628.3+20*${cyc(12.566)}-760)/72)^2)`, r: 9, col: 'ink' }, { t: 'text', x: 760, y: 400, s: 'you run along with the pulse:', al: 'c', col: 'dim', px: 19 }, { t: 'text', x: 760, y: 428, s: 'its crests slip forwards', al: 'c', col: 'dim', px: 19 }]),
          steps: [
            { s: '$n_g=n-\\lambda\\dfrac{dn}{d\\lambda}=1.4533+0.800\\,(0.0173)=1.4671$', why: 'the group index: this one is for the pulse', n: 'A pulse has its own index, the group index: n, minus lambda times the slope. The slope is negative, so you get more: one point four six seven one.' },
            { s: '$v=\\dfrac{c}{n_g}=2.04\\times10^{8}$ m/s', why: 'the crests do $c/n=2.06\\times10^{8}$', n: 'So the pulse does two point zero four times ten to the eight metres a second. The crests do one per cent more.' },
            { s: '$\\Delta t=\\dfrac{(n_g-n)\\,L}{c}=\\dfrac{0.0138\\times0.010}{3.00\\times10^{8}}=4.6\\times10^{-13}$ s', why: 'about 170 waves of 800 nm', n: 'Over ten millimetres that makes four hundred and sixty femtoseconds. A hundred and seventy crests have slipped through the pulse, from back to front.' } ] },
      ] },

      { t: 'The sky', sub: 'What tiny things do to light', s: [
        { k: 'draw', h: 'To the fourth power',
          n: "Now let light meet something tiny, like one molecule of air. Its electrons shake, and throw a little light out to all sides. How much depends on the colour. A shaken charge sends out a field that goes with its acceleration, so with frequency squared. Power goes with the field squared, so with frequency to the fourth. Blue's frequency is less than one and a half times red's. To the fourth power, that makes it more than four times.",
          items: [
            ...wav(70, 40, 530, x => `190-26*cos(${f4(x * 2 * PI / 96)}-3*t)`, { col: 'rose', w: 4, at: 0 }), ...wav(100, 40, 530, x => `350-26*cos(${f4(x * 2 * PI / 66)}-4.4*t)`, { col: 'blue', w: 4, at: 0 }),
            { t: 'circle', x: 285, y: 190, r: 8, col: 'ink', fill: 'ink', at: 0 }, { t: 'circle', x: 285, y: 350, r: 8, col: 'ink', fill: 'ink', at: 0 }, { t: 'text', x: 285, y: 120, s: 'a molecule', al: 'c', col: 'ink', px: 20, at: 0 },
            { t: 'circle', x: 285, y: 190, r: `12+52*${cyc(1, '(0.48*t)')}`, col: 'rgba(246,165,138,.5)', w: 2, at: 1, dur: .2 }, ...[0, .25, .5, .75].map(q => ({ t: 'circle', x: 285, y: 350, r: `12+72*${cyc(1, `(0.7*t+${q})`)}`, col: 'rgba(140,200,255,.85)', w: 3.4, at: 1, dur: .2 })),
            { t: 'text', x: 285, y: 454, s: 'field $\\propto\\omega^2$', al: 'c', col: 'ink', px: 23, at: 3 }, { t: 'text', x: 285, y: 502, s: 'power $\\propto\\omega^4\\propto\\lambda^{-4}$', al: 'c', col: 'gold', px: 25, at: 4 },
            { t: 'chart', x: 610, y: 150, w: 310, h: 290, vals: [1, 1.95, 4.35], labels: ['650 nm', '550 nm', '450 nm'], cols: ['rose', 'green', 'blue'], max: 4.8, dp: 2, px: 20, at: 6 }, { t: 'text', x: 765, y: 502, s: 'light thrown out sideways', al: 'c', col: 'dim', px: 20, at: 6 } ] },
        { k: 'calc', h: 'The same air, the other end of the day', q: 'Straight down through the air, 20% of the blue light is scattered out, and 5% of the red. At sunset the light crosses 38 times as much air. How much of each is left?', qn: 'At noon the air scatters out twenty per cent of the blue light, and five per cent of the red. At sunset there is thirty eight times as much air. How much of each is left?',
          fig: FIG([{ t: 'path', pts: arcs(740, 690, 320, .85, PI - .85), col: 'blue', w: 3, dash: [8, 7] }, { t: 'path', pts: arcs(740, 690, 280, .74, PI - .74), col: 'green', w: 5 }, { t: 'text', x: 740, y: 446, s: 'Earth', al: 'c', col: 'green', px: 21 }, { t: 'circle', x: 740, y: 402, r: 7, col: 'ink', fill: 'ink' },
            { t: 'arrow', x1: 740, y1: 150, x2: 740, y2: 390, col: 'gold', w: 5 }, { t: 'text', x: 756, y: 170, s: 'noon', col: 'gold', px: 21 }, { t: 'line', x1: 925, y1: 402, x2: 860, y2: 402, col: 'gold', w: 5, step: 0 }, { t: 'arrow', x1: 860, y1: 402, x2: 754, y2: 402, col: 'rose', w: 5, step: 0 }, { t: 'text', x: 934, y: 376, s: 'evening', al: 'r', col: 'rose', px: 21, step: 0 }, { t: 'text', x: 862, y: 318, s: 'air (too thick)', al: 'c', col: 'blue', px: 18 }]),
          steps: [
            { s: 'One layer leaves $0.80$ of the blue, $0.95$ of the red', why: 'each layer takes a share of what is left', n: 'Careful: you cannot take off twenty per cent thirty eight times. Each layer takes its share of what is left, so you multiply.' },
            { s: 'Blue: $0.80^{38}=2.1\\times10^{-4}$', why: 'one part in five thousand', n: 'Blue: zero point eight to the power thirty eight. That leaves about one part in five thousand.' },
            { s: 'Red: $0.95^{38}=0.14$', why: 'about one part in seven', n: 'Red: zero point nine five to the thirty eight. That leaves about one part in seven.' },
            { s: '$\\dfrac{\\text{red}}{\\text{blue}}\\approx 690$', why: 'so the Sun is red', n: 'So nearly seven hundred times as much red is left as blue. And your missing blue? Somebody further west is looking at it. It is their sky.' } ] },
        { k: 'tip', warn: true, h: 'Only for tiny things', wrong: 'A cloud is water, so it throws out blue light best.',
          p: '$\\lambda^{-4}$ needs particles much smaller than a wavelength. Cloud drops are about 10 µm, twenty waves across: every colour is scattered alike, so a cloud is white. In between, like thin milk, you get bluish light at the side.',
          n: "Here's the usual slip. That fourth power is only for things much smaller than a wavelength. A cloud drop is about twenty wavelengths across. It scatters all colours alike, so a cloud is white. Compare the sizes first.", strikeAt: 1 },
        { k: 'q', q: 'Tiny particles of radius $a$ scatter light $\\propto a^6$. The same mass of them is ground into particles twice as large, still tiny. How much more light is scattered in all?', qn: 'A tiny particle scatters light as the sixth power of its radius. Take the same mass, but in particles twice as large, still tiny. How much more light is scattered in all?',
          o: ['2 times', '8 times', '16 times', '64 times'], c: 1, a: '8 times',
          w: ['Each one scatters $2^6=64$ times as much', 'Each one has 8 times the mass, so there are 8 times fewer: $\\dfrac{64}{8}=8$', '64 forgets that there are fewer of them'],
          an: "Eight times. Each particle scatters sixty four times as much. But each is eight times heavier, so you have eight times fewer. Sixty four over eight." },
      ] },

      { t: 'Pulled too far', sub: 'The spring is not perfect', s: [
        { k: 'q', q: 'Sunlight, $10^3$ W/m², has a field of 870 V/m. A laser pulse of 1 mJ in 100 fs, focused on 100 µm², has $10^{20}$ W/m². What is its field?', qn: 'Sunlight, at a thousand watts per square metre, has a field of eight hundred and seventy volts per metre. A focused laser pulse has ten to the twenty. What is its field?',
          fig: FIG([{ t: 'arrow', x1: 765, y1: 460, x2: 765, y2: 112, col: 'dim', w: 3 }, ...[3, 6, 9, 12].flatMap(p => [{ t: 'line', x1: 757, y1: 538 - 34 * p, x2: 773, y2: 538 - 34 * p, col: 'dim', w: 2 }, { t: 'text', x: 748, y: 538 - 34 * p, s: `$10^{${p}}$`, al: 'r', col: 'dim', px: 18 }]), { t: 'text', x: 765, y: 488, s: 'field in V/m', al: 'c', col: 'dim', px: 18 },
            { t: 'text', x: 786, y: 141, s: 'in an atom', col: 'violet', px: 20 }, { t: 'line', x1: 752, y1: 140, x2: 778, y2: 140, col: 'violet', w: 6 }, { t: 'mover', x: 765, y: 438, r: 9, col: 'gold' }, { t: 'text', x: 786, y: 438, s: 'sunlight', col: 'gold', px: 21 }]),
          o: ['$8.7\\times10^{19}$ V/m', '$2.7\\times10^{11}$ V/m', '$8.7\\times10^{4}$ V/m', '870 V/m, as before'], c: 1, a: '$2.7\\times10^{11}$ V/m: half the field in an atom',
          w: ['$I=\\tfrac12\\varepsilon_0cE^2$, so $E\\propto\\sqrt I$', '$10^{17}$ times the intensity is $3.2\\times10^{8}$ times the field', 'The field that holds an electron in its atom is about $5\\times10^{11}$ V/m', 'A forgets the square root'],
          an: "Two point seven times ten to the eleven. Intensity goes with the field squared, so take the root of ten to the seventeen. And that's half the field that holds an electron in its atom. Now the spring really gets pulled. The first answer forgets the root." },
        { k: 'draw', h: 'A bent answer',
          n: "With weak light, the electron's answer is a straight line. Twice the push, twice the swing, same rhythm. Now push hard, in a crystal that isn't the same from left and right. The line bends. Pushed one way, the electron goes further than it does the other way. So its swing isn't a clean wave any more. Take that swing apart. There's the old wave, and there's a new one, at twice the frequency. That's your green.",
          items: [
            { t: 'arrow', x1: 60, y1: GY, x2: 392, y2: GY, col: 'dim', w: 2.4, at: 0 }, { t: 'arrow', x1: GX, y1: 480, x2: GX, y2: 128, col: 'dim', w: 2.4, at: 0 }, { t: 'text', x: 376, y: GY + 26, s: 'push', al: 'c', col: 'dim', px: 20, at: 0 }, { t: 'text', x: GX - 12, y: 130, s: 'swing', al: 'r', col: 'dim', px: 20, at: 0 },
            { t: 'line', x1: GX - SE * 1.1, y1: GY + SP * 1.1, x2: GX + SE * 1.1, y2: GY - SP * 1.1, col: 'blue', w: 3.4, at: 0 }, { t: 'mover', x: `${GX}+${SE * .35}*cos(2*t)`, y: `${GY}-${SP * .35}*cos(2*t)`, r: 9, col: 'gold', at: 1, until: 3, dur: .1 },
            ...wav(80, 480, 930, x => `205-${SP * .35 * .62}*cos${Q(x)}`, { col: 'gold', w: 4, at: 1, until: 3 }),
            { t: 'path', pts: plot(50, -1.1, 1.1, e => [GX + SE * e, GY - SP * (e + B * e * e)]), col: 'violet', w: 4.4, at: 3, dur: .8 }, { t: 'mover', x: `${GX}+${SE}*cos(2*t)`, y: `${GY}-${SP}*(cos(2*t)+${B}*cos(2*t)^2)`, r: 10, col: 'gold', at: 3, dur: .1 },
            ...wav(130, 480, 930, x => `205-${SP * .62}*(cos${Q(x)}+${B}*cos${Q(x)}^2)+${f1(SP * .62 * B / 2)}`, { col: 'gold', w: 4, at: 3 }), { t: 'text', x: 448, y: 205, s: 'swing', al: 'r', col: 'gold', px: 22, at: 1 },
            ...wav(100, 480, 930, x => `350-36*cos(2*t-${f4((x - 480) * 2 * PI / 150)})`, { col: 'rose', w: 4, at: 7 }), { t: 'text', x: 448, y: 350, s: '$\\omega$', al: 'r', col: 'rose', px: 26, at: 7 },
            ...wav(130, 480, 930, x => `460-24*cos(4*t-${f4((x - 480) * 4 * PI / 150)})`, { col: 'green', w: 4, at: 7.5 }), { t: 'text', x: 448, y: 460, s: '$2\\omega$', al: 'r', col: 'green', px: 26, at: 7.5 } ] },
        { k: 'eq', h: 'Where the 2 comes from',
          lines: ['P=\\varepsilon_0\\left(\\chi^{(1)}E+\\chi^{(2)}E^2+\\chi^{(3)}E^3+\\dots\\right)', 'E^2=E_0^2\\cos^2\\omega t=\\tfrac12E_0^2+\\tfrac12E_0^2\\cos 2\\omega t', '\\frac{1}{\\lambda_3}=\\frac1{\\lambda_1}+\\frac1{\\lambda_2}:\\quad \\frac1{532}=\\frac1{1064}+\\frac1{1064}'], box: 1, at: [0, 2, 4], note: 'Frequencies add up, wavelengths do not. It runs backwards too: one 405 nm photon can split into 780 nm and 842 nm.',
          n: "Write the answer as a series. For weak light only the first term counts. Square a cosine, and you get a constant, plus a cosine at two omega. Peter Franken's team saw that light first, in nineteen sixty one, from a piece of quartz. In photons: two go in, one comes out, and the frequencies add." },
        { k: 'q', q: 'A very strong infrared pulse goes through a thick block of plain glass. Why does the inside of the glass make no green?', qn: 'A very strong infrared pulse goes through a thick block of plain glass. Why does the inside of the glass make no green?',
          o: ['The glass absorbs all the green', 'Glass has no free electrons', 'Glass looks the same from both sides, so its $E^2$ term is zero', 'The pulse is still too weak'], c: 2, a: '$\\chi^{(2)}=0$ in glass',
          w: ['Turn the field round: in glass the swing must turn round as well', '$E^2$ does not turn round, since $(-E)^2=E^2$', 'So the $E^2$ term has to be zero, however strong the light'],
          an: "Glass looks the same from both sides. Turn the field round, and the answer must turn round too. But E squared doesn't care about the sign, so that term can't be there. More power doesn't help. You need a lopsided crystal." },
      ] },

      { t: 'In step', sub: 'Why thicker is not greener', s: [
        { k: 'draw', h: 'Arrows that curl',
          n: "Every slice of the crystal makes some green, in step with the infrared right there. But green is slower in the crystal. So green from the first slice reaches the later ones late. Draw each slice's green as a small arrow, turned by how late it is. They curl round. At the top of the loop you have the most you'll ever get. After that, new green cancels old. If both colours were equally fast, all the arrows would point the same way.",
          items: [
            { t: 'rect', x: 120, y: 116, w: 720, h: 84, col: 'violet', fill: CRYS, at: 0 }, ...Array.from({ length: N - 1 }, (_, i) => ({ t: 'line', x1: 165 + 45 * i, y1: 116, x2: 165 + 45 * i, y2: 200, col: 'rgba(201,180,255,.4)', w: 1.4, at: 0 })),
            { t: 'mover', x: `120+120*${cyc(6)}`, y: 140, r: 9, col: 'rose', at: 1, dur: .1 }, { t: 'mover', x: `120+104*${cyc(6)}`, y: 176, r: 9, col: 'green', at: 1, dur: .1 }, { t: 'text', x: 106, y: 140, s: 'infrared', al: 'r', col: 'rose', px: 19, at: 1 }, { t: 'text', x: 106, y: 176, s: 'green', al: 'r', col: 'green', px: 19, at: 1 },
            ...curl.slice(0, N).map((p, i) => ({ t: 'arrow', x1: f1(p[0]), y1: f1(p[1]), x2: f1(curl[i + 1][0]), y2: f1(curl[i + 1][1]), col: 'green', w: 4, hs: 9, at: i < 2 ? 3 + i * .4 : 4 + (i - 2) * .11, dur: .4 })), { t: 'text', x: 165, y: 512, s: 'out of step', al: 'c', col: 'dim', px: 22, at: 4 },
            { t: 'arrow', x1: 165, y1: 468, x2: 165, y2: 306, col: 'gold', w: 5, at: 5 }, { t: 'text', x: 165, y: 266, al: 'c', s: 'the most you get', col: 'gold', px: 21, at: 5 }, 
            ...Array.from({ length: N }, (_, i) => ({ t: 'arrow', x1: 340 + LEN * i, y1: 384, x2: 340 + LEN * (i + 1), y2: 384, col: 'green', w: 4, hs: 9, at: 6 + i * .05, dur: .4 })), { t: 'text', x: 628, y: 430, s: 'in step', al: 'c', col: 'dim', px: 22, at: 6 } ] },
        { k: 'calc', h: 'How thick is too thick?', q: 'A 5.0 mm crystal doubles 1064 nm light. Its index is 1.75 at 1064 nm and 1.79 at 532 nm. After what thickness does new green start to cancel old? What do you win by turning the crystal over at every such step?', qn: 'A five millimetre crystal has index one point seven five for the infrared, and one point seven nine for the green. After what thickness does new green cancel the old? And what do you win by turning the crystal over at every such step?',
          fig: FIG([...wav(80, 590, 920, x => `200-34*cos(${f4((x - 590) * 2 * PI / 82.5)})`, { col: 'green', w: 3.6 }), ...wav(80, 590, 920, x => `300-34*cos(${f4((x - 590) * 2 * PI / 82.5)}-${f4(PI)}*${f4((x - 590) / 330)})`, { col: 'lime', w: 3.6 }), { t: 'text', x: 592, y: 148, s: 'new green, made here', col: 'green', px: 19 }, { t: 'text', x: 592, y: 352, s: 'old green, from the front', col: 'lime', px: 19 }, { t: 'line', x1: 920, y1: 160, x2: 920, y2: 340, col: 'gold', w: 2.6, dash: [6, 6], step: 0 }, { t: 'text', x: 926, y: 388, s: 'half a wave apart', al: 'r', col: 'gold', px: 20, step: 0 },
            ...[0, 1, 2, 3, 4, 5].flatMap(i => [{ t: 'rect', x: 590 + 55 * i, y: 412, w: 55, h: 56, col: 'violet', fill: CRYS, lw: 2, step: 2 }, { t: 'arrow', x1: 617.5 + 55 * i, y1: i % 2 ? 422 : 458, x2: 617.5 + 55 * i, y2: i % 2 ? 458 : 422, col: 'violet', w: 4, step: 2 }])]),
          steps: [
            { s: '$\\Delta n\\,L_c=\\tfrac12\\lambda_{\\text{green}}=\\tfrac14\\lambda$', why: 'half a green wave late: old and new are opposite', n: 'Old and new cancel when they are half a green wave apart. That is a quarter of the infrared wavelength.' },
            { s: '$L_c=\\dfrac{\\lambda}{4\\,\\Delta n}=\\dfrac{1.064}{4\\times0.04}=6.65$ µm', why: 'out of 5000 µm', n: 'That gives six point six five micrometres. The rest of your five millimetres is wasted.' },
            { s: 'Steps: $\\dfrac{5000}{6.65}=752$. Green: $752^2\\approx5.7\\times10^{5}$ times more', why: 'the fields add up, and power is the field squared', n: 'Turn the crystal over at each step, and every step adds. Seven hundred and fifty two steps, so that many times the field. Power is the square: more than half a million times as much green.' } ] },
        { k: 'draw', h: 'Three ways through a crystal',
          n: "Here's the green against the thickness. Out of step, it bobs along the floor and never gets anywhere. In step, it grows with the square of the thickness. You get that by cutting the crystal at the one angle where both colours run equally fast. Or you flip it. Just when the green is about to shrink, turn the crystal upside down, and do it again at every step. It climbs all the way.",
          items: [
            { t: 'arrow', x1: 100, y1: 440, x2: 690, y2: 440, col: 'dim', w: 2.6, at: 0 }, { t: 'arrow', x1: 100, y1: 440, x2: 100, y2: 116, col: 'dim', w: 2.6, at: 0 }, { t: 'text', x: 84, y: 128, s: 'green', al: 'r', col: 'green', px: 20, at: 0 }, ...[1, 2, 3, 4, 5, 6].map(i => ({ t: 'text', x: PX(i), y: 460, s: String(i), al: 'c', col: 'dim', px: 18, at: 0 })), { t: 'text', x: 704, y: 440, s: 'thickness, in $L_c$', col: 'dim', px: 20, at: 0 },
            { t: 'path', pts: plot(160, 0, 6, u => [PX(u), PY(Math.sin(PI * u / 2) ** 2)]), col: 'rose', w: 4, at: 1, dur: 2.5 }, { t: 'text', x: 704, y: 404, s: 'out of step', col: 'rose', px: 22, at: 1 },
            { t: 'path', pts: plot(60, 0, 4.1, u => [PX(u), PY(PI * PI / 4 * u * u)]), col: 'green', w: 4.4, at: 2, dur: 2 }, { t: 'text', x: 430, y: 150, s: 'in step', al: 'r', col: 'green', px: 22, at: 2 },
            { t: 'path', pts: plot(240, 0, 6, u => [PX(u), PY(qpm(u))]), col: 'violet', w: 4.4, at: 5, dur: 4 }, { t: 'text', x: 666, y: 172, s: 'flipped', col: 'violet', px: 22, at: 5 }, { t: 'mover', x: `100+92*${upTo(6, '(0.8*t)')}`, y: 490, r: 7, col: 'gold', at: 5 },
            ...[0, 1, 2, 3, 4, 5].flatMap(i => [{ t: 'rect', x: PX(i), y: 478, w: 92, h: 46, col: 'violet', fill: CRYS, lw: 2, at: 5 + i * .1 }, { t: 'arrow', x1: PX(i) + 46, y1: i % 2 ? 484 : 518, x2: PX(i) + 46, y2: i % 2 ? 518 : 484, col: 'violet', w: 4, hs: 10, at: 5 + i * .1 }]) ] },
      ] },

      { t: 'Light makes its own lens', sub: 'The third term, and a way round it', s: [
        { k: 'draw', h: 'The beam pulls itself together',
          n: "Glass has no square term, but everything has the next one. It makes n grow with the intensity. A beam is brightest in the middle, so that's where n is biggest. The middle of each crest falls behind, and the edges run ahead. But that's what a lens does! So the beam draws together, gets brighter, and draws together harder. Against that works diffraction, which spreads it. In glass, above about two megawatts, diffraction loses, and the beam burns a thread.",
          items: [
            { t: 'rect', x: 240, y: 150, w: 660, h: 310, col: 'blue', fill: GLASS, at: 0 }, { t: 'text', x: 880, y: 176, s: 'glass', al: 'r', col: 'blue', px: 21, at: 0 }, { t: 'text', x: 570, y: 122, s: '$n=n_0+n_2I$', al: 'c', col: 'ink', px: 25, at: 1 },
            { t: 'path', pts: plot(50, -130, 130, y => [40 + 90 * Math.exp(-((y / 58) ** 2)), 305 + y]), col: 'gold2', w: 3.4, at: 2, until: 3 }, { t: 'text', x: 40, y: 150, s: 'brightest here', col: 'gold2', px: 20, at: 2, until: 3 }, { t: 'arrow', x1: 150, y1: 170, x2: 138, y2: 290, col: 'gold2', w: 3, at: 2, until: 3 },
            ...[0, 1, 2, 3, 4, 5, 6].flatMap(fronts), { t: 'path', pts: edge(-1), col: 'rose', w: 3.4, at: 5, dur: 1.6 }, { t: 'path', pts: edge(1), col: 'rose', w: 3.4, at: 5, dur: 1.6 }, { t: 'line', x1: 795, y1: 305, x2: 900, y2: 305, col: 'rose', w: 7, at: 7 }, 
            { t: 'text', x: 570, y: 500, s: 'collapse above $P_c\\approx0.15\\,\\lambda^2/(n_0n_2)\\approx2.2$ MW', al: 'c', col: 'gold', px: 23, at: 7 } ] },
        { k: 'q', q: 'A 1.0 MW pulse goes through a glass block whose critical power is 2.2 MW. You focus it to half the radius. Does it collapse?', qn: 'A pulse of one megawatt goes through a block of glass whose critical power is two point two megawatts. You focus it to half the radius. Does it collapse now?',
          o: ['Yes: the intensity is now 4 times as large', 'No: the power is still 1.0 MW', 'Yes: the power is now 4 MW', 'No: glass has no $E^2$ term'], c: 1, a: 'No, only the power counts',
          w: ['Half the radius: $I$ is 4 times larger, so the lens is 4 times stronger', 'But a beam half as wide also spreads 4 times more strongly', 'Both go as $\\dfrac1{r^2}$, so the size of the beam cancels out'],
          an: "No. The intensity is four times larger, so the self made lens is four times stronger. But a narrower beam also spreads more, by the same factor. The radius cancels, and only the power is left. It's still one megawatt." },
        { k: 'draw', h: 'Stretch, strengthen, squeeze',
          n: "For years that was a wall. A strong pulse would wreck its own amplifier. In nineteen eighty five Donna Strickland and Gérard Mourou went round it. First, stretch the pulse, with red sent ahead. It's ten thousand times longer now, so ten thousand times weaker. Then amplify it a million times, and the glass doesn't mind. Last, hold the red back, and it snaps short again. One joule in a hundred femtoseconds is ten terawatts. That got a Nobel Prize.",
          items: [
            { t: 'arrow', x1: 40, y1: 440, x2: 930, y2: 440, col: 'dim', w: 2.6, at: 0 },
            { t: 'art', x: 110, y: 438, paths: [{ d: bell(9, 92), col: 'gold', fill: 'rgba(232,189,98,.5)', w: 3.4 }], at: 0 }, { t: 'text', x: 110, y: 470, s: '100 fs', al: 'c', col: 'dim', px: 20, at: 0 }, { t: 'rect', x: 472, y: 240, w: 226, h: 198, col: 'violet', fill: CRYS, at: 1 }, { t: 'text', x: 585, y: 340, s: 'amplifier', al: 'c', col: 'violet', px: 22, at: 1, until: 5 },
            ...[[3, 26], [5, 128]].flatMap(([at, h], j) => { const X = j ? 585 : 330, c = ['blue', 'green', 'gold', 'rose'], g = u => h * Math.exp(-((u / 46) ** 2)); return [...c.map((q, i) => ({ t: 'path', pts: [[X - 100 + 50 * i, 438], ...plot(12, -100 + 50 * i, -50 + 50 * i, u => [X + u, 438 - g(u)]), [X - 50 + 50 * i, 438]], close: true, col: q, fill: q, w: 2, at })), { t: 'text', x: X, y: 470, s: '1 ns', al: 'c', col: 'dim', px: 20, at }]; }),
            { t: 'text', x: 330, y: 380, s: 'stretch', al: 'c', col: 'ink', px: 24, at: 3 }, { t: 'text', x: 330, y: 506, s: '$10^4$ times weaker', al: 'c', col: 'rose', px: 20, at: 4 }, { t: 'text', x: 585, y: 276, s: 'strengthen', al: 'c', col: 'ink', px: 24, at: 5 }, { t: 'text', x: 585, y: 506, s: 'energy $\\times10^6$', al: 'c', col: 'lime', px: 20, at: 5 },
            { t: 'art', x: 840, y: 438, paths: [{ d: bell(9, 296), col: 'gold', fill: 'rgba(232,189,98,.6)', w: 3.6 }], at: 6 }, { t: 'text', x: 812, y: 190, s: 'squeeze', al: 'r', col: 'ink', px: 24, at: 6 }, { t: 'text', x: 840, y: 470, s: '100 fs', al: 'c', col: 'dim', px: 20, at: 6 }, { t: 'text', x: 840, y: 506, s: '10 TW', al: 'c', col: 'gold', px: 24, at: 7 },
            ...[[150, 222], [434, 468], [704, 800]].map(([a, b], i) => ({ t: 'arrow', x1: a, y1: 424, x2: b, y2: 424, col: 'ink', w: 3, at: [3, 5, 6][i] })) ] },
        { k: 'tip', more: true, h: 'Torn out and thrown back', p: 'Send such a pulse into a gas. Its field tears an electron off its atom, turns round, and throws it back. The crash gives a flash of about 100 attoseconds, twice in every wave. An attosecond is $10^{-18}$ s. Nobel Prize 2023: Agostini, Krausz and L\'Huillier, who went back to finish her lecture.',
          n: "Fire such a pulse into a gas. Its field tears an electron off its atom, turns round, and throws it back. The crash gives a flash about a hundred attoseconds long, short enough to film electrons. That was the Nobel Prize in twenty twenty three. Anne L'Huillier got the call during a lecture, and went back in to finish it." },
      ] },

      { t: 'Put it together', sub: 'Back to the pointer', s: [
        { k: 'xq', ctx: 'A green pointer holds an infrared laser (1064 nm) and a crystal with a $\\chi^{(2)}$ of its own. Only a small part of the infrared is turned into 532 nm.', ctxn: 'Back to the pointer. It holds an infrared laser at ten sixty four nanometres, and a doubling crystal. Only a small part of the infrared is turned into green.',
          parts: [
            { q: 'Explain how the crystal makes green light, and why it has to be cut at one exact angle.', qn: 'Explain how the crystal makes green light, and why it has to be cut at one exact angle.', m: 3, a: ['B1 The crystal is lopsided, so in strong light $P$ has a term in $E^2$', 'B1 $\\cos^2\\omega t$ contains $\\cos2\\omega t$: two photons of 1064 nm give one of 532 nm', 'B1 At that angle both colours have the same $n$, so green from every slice adds up in step'], w: '"It filters out the green" earns nothing: there was none in there.', an: 'One mark for a lopsided crystal, so E squared counts. One for cosine squared giving two omega, or two photons making one. And one for staying in step: at that angle, both colours run equally fast.' },
            { q: 'The infrared power is doubled. By what factor does the green grow?', qn: 'The infrared power is doubled. By what factor does the green grow?', m: 2, a: ['M1 Green field $\\propto E^2\\propto I$, so green power $\\propto I^2$', 'A1 4 times'], an: 'The green field goes with E squared, so with the intensity. Its power goes with the square of that. So four times.' },
            { q: 'Why can a cheap pointer hurt an eye, even if the green looks weak?', qn: 'Why can a cheap pointer hurt an eye, even if the green looks weak?', m: 2, a: ['B1 Most of the light is still infrared, and a cheap pointer may have no filter to stop it', 'B1 It is invisible, so you do not blink or look away'], an: 'Most of the light is still infrared, and in cheap pointers the filter is often missing. You can\'t see it, so you don\'t blink. ' } ] },
        { k: 'sum', h: 'Keep these', p: ['Electron on a spring: $n^2=1+\\dfrac{Ne^2}{\\varepsilon_0m}\\,\\dfrac{1}{\\omega_0^2-\\omega^2}$, so blue is later than red', 'A pulse travels at $\\dfrac{c}{n_g}$, $\\;n_g=n-\\lambda\\dfrac{dn}{d\\lambda}$, and gets longer', 'Much smaller than $\\lambda$: scattering $\\propto\\lambda^{-4}$. Much larger: white', '$E^2$ gives $2\\omega$ in a lopsided crystal, in step for $L_c=\\dfrac{\\lambda}{4\\Delta n}$', '$E^3$ is in everything: $n=n_0+n_2I$, and the power decides'],
          n: "So, a gentle pull on the spring gives you glass, prisms and the sky. A hard pull bends the answer, and new colours come out, if the crystal is lopsided and the light stays in step. Pull harder still, and light builds its own lens. One electron, one spring." },
      ] },
    ],
  });
})();
