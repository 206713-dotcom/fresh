// Electricity and Magnetism, topic 4. Waves in matter, and machines. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the arriving wave and currents gold, what comes back rose, magnetic field lime, metal and glass blue, forces violet.
(function () {
  const PI = Math.PI, f3 = v => (+v).toFixed(4);
  // a moving curve: short lines whose ends are expressions in t. y(x) gives the expression at x.
  const curve = (x0, x1, n, y, o) => Array.from({ length: n }, (_, i) => { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; return Object.assign({ t: 'line', x1: a, x2: b, y1: y(a), y2: y(b), dur: 0.5 }, o); });
  const METAL = 'rgba(140,200,255,.16)', GLASS = 'rgba(140,200,255,.10)';
  const arc = (cx, cy, r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; });

  // scene 1: a wave through glass (top) and a wave at a foil (bottom). Wavelength 110 px outside, 110/1.5 inside.
  const K = 2 * PI / 110, W = 2.6;
  const top = (x, ph, k, A) => `${f3(190)}-${A}*sin(${f3(ph)}+${f3(k)}*${f3(x)}-${W}*t)`;
  const phG = x => top(x, 0, K, 34), phIn = x => top(x, K * 380 - 1.5 * K * 380, 1.5 * K, 30), phOut = x => top(x, K * 380 + 1.5 * K * 200 - K * 580, K, 31);

  // scene: a wave dying in metal; skin depth 110 px on the board
  const D = 110, K2 = 2 * PI / 190, W2 = 2.2;
  const inAir = x => `310-80*cos(${f3(K2 * (x - 400))}-${W2}*t)`;
  const inMetal = x => `310-${f3(80 * Math.exp(-(x - 400) / D))}*cos(${f3((x - 400) / D)}-${W2}*t)`;

  // a pulse that meets glass of index 1.5: −0.2 comes back, 0.8 goes on, slower and shorter. 120 px/s outside, surface at x = 500.
  const U = '(t-8*floor(t/8))';
  const left = x => `300-100*exp(-((${x}-60-120*${U})/34)^2)+20*exp(-((${x}-940+120*${U})/34)^2)`;
  const right = x => `300-80*exp(-((${x}-500-80*${U}+293.33)/22.67)^2)`;

  // two reflections from a coating: the second slips back by up to half a wave as the layer grows
  const SL = '(3.14159*(1-exp(-0.45*t)))';
  const r1 = x => `185-34*sin(${f3(2 * PI / 180 * x)}+2*t)`, r2 = x => `300-34*sin(${f3(2 * PI / 180 * x)}+2*t-${SL})`, rs = x => `425-34*sin(${f3(2 * PI / 180 * x)}+2*t)-34*sin(${f3(2 * PI / 180 * x)}+2*t-${SL})`;
  const r2still = x => `300-34*sin(${f3(2 * PI / 180 * x)}+2*t)`, rsstill = x => `425-68*sin(${f3(2 * PI / 180 * x)}+2*t)`;

  // the Earth, the layer of free electrons, a path that bounces twice and one that does not
  const EC = [480, 1700], RG = 1240, RL = 1535, at = (r, a) => [EC[0] + r * Math.sin(a), EC[1] - r * Math.cos(a)];
  const bounce = [[RG, -0.31], [RL, -0.155], [RG, 0], [RL, 0.155], [RG, 0.31]].map(p => at(...p));
  const shell = (r, a) => Array.from({ length: 61 }, (_, i) => at(r, -a + 2 * a * i / 60));

  // the field in a pipe seen from above: size of a dot = strength, rose one way, blue the other. Free wavelength 200 px.
  const pipe = (y0, a, rows, going, atS) => {
    const k0 = 2 * PI / 200, kc = PI / a, kz = Math.sqrt(Math.abs(k0 * k0 - kc * kc)), out = [];
    for (let i = 0; i < 25; i++) for (let j = 1; j <= rows; j++) {
      const x = 200 + i * 28, z = i * 28, y = y0 + a * j / (rows + 1), amp = 9 * Math.sin(PI * j / (rows + 1)) * (going ? 1 : Math.exp(-kz * z));
      if (amp < 0.5) continue;
      const s = going ? `cos(${f3(kz * z)}-2.4*t)` : `cos(2.4*t)`;
      out.push({ t: 'circle', x, y, r: `${f3(amp / 2)}*(abs(${s})+${s})`, col: 'rose', fill: 'rose', w: 0.5, at: atS, dur: 0.4 }, { t: 'circle', x, y, r: `${f3(amp / 2)}*(abs(${s})-${s})`, col: 'blue', fill: 'blue', w: 0.5, at: atS, dur: 0.4 });
    }
    return out;
  };

  // three coils: each field goes to and fro on its own line, the sum goes round
  const CX = 270, CY = 325, WR = 1.1, dirs = [0, 2 * PI / 3, 4 * PI / 3], cols3 = ['rose', 'blue', 'lime'];
  const coilBox = (i, atS) => { const a = dirs[i], R = 176, c = [CX + R * Math.cos(a), CY - R * Math.sin(a)], u = [Math.cos(a), -Math.sin(a)], v = [-u[1], u[0]], P = (p, q) => [c[0] + u[0] * p + v[0] * q, c[1] + u[1] * p + v[1] * q]; return { t: 'path', pts: [P(-13, -34), P(13, -34), P(13, 34), P(-13, 34)], close: true, col: cols3[i], w: 3, at: atS }; };
  const pulse = (i, L) => ({ t: 'arrow', x1: CX, y1: CY, x2: `${CX}+${f3(L * Math.cos(dirs[i]))}*cos(${WR}*t-${f3(dirs[i])})`, y2: `${CY}-${f3(L * Math.sin(dirs[i]))}*cos(${WR}*t-${f3(dirs[i])})`, col: cols3[i], w: 4 });

  // the cage: eight bars that turn at 0.85 of the field's speed
  const GX = 300, GY = 320, bars = Array.from({ length: 10 }, (_, i) => i * 2 * PI / 10);

  // a magnet sinking in a pipe, 30 px/s, starting again at the top
  const MY = '(170+26*(t-9*floor(t/9)))';
const ring = (dy, dir, at) => [{ d: `M-66 ${dy} A66 15 0 0 0 66 ${dy}`, col: 'gold', w: 4, at }, { d: `M-66 ${dy} A66 15 0 0 1 66 ${dy}`, col: 'gold2', w: 1.6, at }, { d: dir > 0 ? `M-6 ${dy + 7} L10 ${dy + 15} L-6 ${dy + 23}` : `M6 ${dy + 7} L-10 ${dy + 15} L6 ${dy + 23}`, col: 'gold', w: 4, at }];
  const up = (y, at) => ({ d: `M130 ${y} V${y - 46} M120 ${y - 32} L130 ${y - 48} L140 ${y - 32}`, col: 'violet', w: 4, at });

  BVL.add('em-t4', {
    title: 'Waves in matter, and machines',
    intro: 'Change a field near free charges and they answer with a current. That one idea explains why foil stops a phone call, why short waves bounce off the sky, why a magnet sinks slowly through copper and how a motor turns with no wire to its rotor.',
    chapters: [
      { t: 'The foil and the wall of glass', sub: 'Why does the thin one win?', s: [
        { k: 'draw', h: 'Ten metres against eleven micrometres',
          n: "Put your phone behind ten metres of glass, and ring it. It rings. Now wrap the phone in kitchen foil. Silence. The foil is eleven micrometres thick, and the wave bounces straight off it. What has metal got that glass hasn't?",
          items: [
            { t: 'rect', x: 380, y: 120, w: 200, h: 140, col: 'blue', fill: GLASS, at: 0 },
            { t: 'text', x: 480, y: 280, s: '$10\\,\\text{m}$ of glass', col: 'blue', al: 'c', at: 0 },
            ...curve(60, 380, 44, phG, { col: 'gold', at: 0.3 }), ...curve(380, 580, 40, phIn, { col: 'gold', at: 0.3 }), ...curve(580, 820, 34, phOut, { col: 'gold', at: 0.3 }),
            { t: 'art', x: 865, y: 190, at: 0, paths: [{ d: 'M-22 -42 H22 Q28 -42 28 -36 V36 Q28 42 22 42 H-22 Q-28 42 -28 36 V-36 Q-28 -42 -22 -42 Z', fill: 'rgba(10,25,20,.9)', col: 'ink', w: 3 }, { d: 'M-20 -30 H20 V26 H-20 Z', fill: 'rgba(200,230,120,.5)', col: 'dim', w: 1 }] },
            { t: 'text', x: 865, y: 252, s: 'rings', col: 'lime', al: 'c', px: 18, at: 1 },
            { t: 'line', x1: 580, y1: 320, x2: 580, y2: 500, col: 'blue', w: 6, at: 3 },
            { t: 'text', x: 600, y: 490, s: 'foil, $11\\,\\mu\\text{m}$', col: 'blue', at: 4 },
            { t: 'art', x: 865, y: 410, at: 2, paths: [{ d: 'M-22 -42 H22 Q28 -42 28 -36 V36 Q28 42 22 42 H-22 Q-28 42 -28 36 V-36 Q-28 -42 -22 -42 Z', fill: 'rgba(10,25,20,.9)', col: 'dim', w: 3 }] },
            { t: 'text', x: 865, y: 472, s: 'silent', col: 'rose', al: 'c', px: 18, at: 3 },
            ...curve(60, 575, 70, x => `370-30*sin(${f3(K * x)}-${W}*t)`, { col: 'gold', at: 2.3 }),
            ...curve(60, 575, 70, x => `455-29*sin(${f3(-K * x)}-${W}*t)`, { col: 'rose', at: 4.3 }),
            { t: 'arrow', x1: 64, y1: 322, x2: 130, y2: 322, col: 'gold', at: 2.3 },
            { t: 'arrow', x1: 130, y1: 504, x2: 64, y2: 504, col: 'rose', at: 4.3 } ] },
        { k: 'pts', h: 'One idea, all lesson long',
          p: ['Change a field near free charges: a current runs', 'The current fights the change', 'Waves: metal, glass, the sky, a pipe', 'Machines: transformers, brakes, and a motor nobody touches'], at: [1, 2, 3, 3.6],
          n: "Free electrons, that's what. Change a field near them, and a current runs. That current then fights the change that made it. It explains the foil, the brakes on a train, and the motors that use nearly half the world's electricity." },
      ] },

      { t: 'Metal: the wave that dies', sub: 'Skin depth', s: [
        { k: 'draw', h: 'What happens at the surface',
          n: "Here's a wave arriving at a metal. Its electric field shakes the free electrons up and down. That's a current, so it sends out a wave of its own, and nearly everything is thrown back. The little that gets in pays for its currents in heat. So it shrinks, by the same factor over every equal step. The distance where thirty seven per cent is left is called the skin depth, delta.",
          items: [
            { t: 'rect', x: 400, y: 130, w: 490, h: 330, col: 'blue', fill: METAL, at: 0 },
            { t: 'text', x: 872, y: 155, s: 'metal', col: 'blue', al: 'r', at: 0 },
            ...curve(60, 400, 40, inAir, { col: 'gold', w: 3, at: 0, until: 3 }), ...curve(60, 400, 40, inAir, { col: 'gold', w: 3, at: 3 }), { t: 'arrow', x1: 70, y1: 195, x2: 150, y2: 195, col: 'gold', at: 0 },
            ...[[430, 190], [520, 190], [620, 190], [430, 430], [520, 430], [620, 430]].map(([x, y]) => ({ t: 'charge', x, y: `${y}-${f3(26 * Math.exp(-(x - 400) / D))}*sin(${f3((x - 400) / D)}-${W2}*t)`, q: -1, r: 10, at: 1 })),
            { t: 'arrow', x1: 150, y1: 430, x2: 70, y2: 430, col: 'rose', w: 4, at: 2 }, { t: 'text', x: 164, y: 430, s: 'nearly all goes back', col: 'rose', px: 18, at: 2 },
            ...curve(400, 870, 44, inMetal, { col: 'gold', w: 3, at: 3 }),
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => [400 + i * 11.6, 310 - 80 * Math.exp(-i * 11.6 / D)]), col: 'gold2', w: 1.8, dash: [6, 6], at: 4 },
            { t: 'line', x1: 510, y1: 310, x2: 510, y2: 281, col: 'rose', w: 3, at: 5 }, { t: 'text', x: 522, y: 268, s: '$37\\%$', col: 'rose', at: 5 },
            { t: 'brace', x1: 400, y1: 352, x2: 510, y2: 352, col: 'ink', at: 5 }, { t: 'text', x: 455, y: 376, s: '$\\delta$', al: 'c', px: 24, at: 5 },
            { t: 'text', x: 480, y: 500, s: 'the height inside is drawn far too big: most never got in', col: 'dim', px: 17, al: 'c', at: 3 } ] },
        { k: 'eq', h: 'Where the skin depth comes from',
          lines: ['\\frac{\\partial^2E}{\\partial x^2}=\\mu_0\\sigma\\frac{\\partial E}{\\partial t}', 'E=E_0\\,e^{i\\omega t-\\kappa x}\\;\\Rightarrow\\;\\kappa^2=i\\omega\\mu_0\\sigma', '\\kappa=\\frac{1+i}{\\delta}', '\\delta=\\sqrt{\\frac{2}{\\mu_0\\sigma\\omega}}=\\sqrt{\\frac{\\rho}{\\pi f\\mu_0}}'], box: 3, at: [0, 1, 2, 4],
          n: "Put a current of sigma E into Maxwell's equations, and the field obeys the heat equation. Try a solution that dies as e to the minus kappa x, and kappa squared is i times omega mu nought sigma. The square root of i has two equal parts. The imaginary one makes it wave, and the real one kills it. So delta is the square root of rho over pi f mu nought." },
        { k: 'calc', h: 'Is the foil thick enough?', q: 'Aluminium foil is $11\\,\\mu\\text{m}$ thick, with $\\rho=2.8\\times10^{-8}\\,\\Omega\\,\\text{m}$. What part of the field that gets in at $1.0\\,\\text{GHz}$ reaches the far side? Would it also block a $50\\,\\text{Hz}$ field?',
          qn: 'Aluminium foil is eleven micrometres thick, with a resistivity of two point eight times ten to the minus eight ohm metres. What part of a one gigahertz field gets through it? And would it block fifty hertz?',
          fig: [
            { t: 'graph', x: 610, y: 150, w: 290, h: 270, xr: [0, 11], yr: [0, 1.05], fns: [{ f: 'exp(-x/2.663)', col: 'gold' }], xt: [[2.66, 'δ'], [5.33, '2δ'], [7.99, '3δ'], [10.65, '4δ']], yt: [[1, '1']], guides: [{ x: 2.663, y1: 0.368 }], trace: { x: '5.5+5*sin(0.5*t)' } },
            { t: 'text', x: 620, y: 118, s: 'field left', col: 'dim', px: 17 }, { t: 'text', x: 900, y: 462, s: 'depth in the foil', col: 'dim', px: 17, al: 'r' },
            { t: 'text', x: 780, y: 230, s: '$e^{-x/\\delta}$', col: 'gold' } ],
          steps: [
            { s: '$\\delta=\\sqrt{\\dfrac{2.8\\times10^{-8}}{\\pi(10^{9})(4\\pi\\times10^{-7})}}=2.7\\,\\mu\\text{m}$', why: '$\\delta=\\sqrt{\\rho/(\\pi f\\mu_0)}$', n: 'The skin depth at one gigahertz comes out as two point seven micrometres.' },
            { s: '$\\dfrac{11}{2.66}=4.1$ depths, so $e^{-4.1}=0.016$', why: 'a factor of $e$ for each skin depth', n: "So the foil is four point one skin depths thick. Of the little that got in, one point six per cent gets across." },
            { s: '$50\\,\\text{Hz}$: $\\;\\delta=2.66\\,\\mu\\text{m}\\times\\sqrt{\\dfrac{10^9}{50}}=12\\,\\text{mm}$', why: '$\\delta\\propto1/\\sqrt f$', n: 'Fifty hertz is twenty million times slower. Take the square root of that, and the skin depth grows to twelve millimetres.' },
            { s: 'That is $1000$ foils thick: a slow magnetic field walks through', why: 'too slow to drive enough current', n: "That's a thousand times the foil. So kitchen foil stops your phone, and a slow magnetic field walks straight through it." } ] },
        { k: 'tip', warn: true, h: 'Better conductor, deeper wave?', wrong: 'The better the metal conducts, the deeper the wave gets.',
          p: 'Small $\\rho$ means small $\\delta$: stronger currents throw the wave back sooner. And the foil hardly warms up, because it reflects the call. It does not swallow it.', strikeAt: 1,
          n: "You'd think waves run easily through a good conductor. They don't. A better conductor means stronger currents, and those throw the wave back sooner. Small rho, small delta." },
        { k: 'q', q: 'Sea water conducts a little. At $100\\,\\text{MHz}$ its skin depth is $2.25\\,\\text{cm}$. A submarine listens at $20\\,\\text{kHz}$ instead. The skin depth there is',
          qn: 'In sea water, the skin depth at one hundred megahertz is two point two five centimetres. What is it at twenty kilohertz?',
          o: ['$0.32\\,\\text{mm}$', '$2.25\\,\\text{cm}$', '$1.6\\,\\text{m}$', '$113\\,\\text{m}$'], c: 2, a: '$2.25\\,\\text{cm}\\times\\sqrt{5000}=1.6\\,\\text{m}$',
          w: ['$f$ is $5000$ times lower, so $\\delta$ is $\\sqrt{5000}=71$ times bigger', 'D forgets the square root', 'A goes the wrong way: slow waves get in deeper', 'B treats $\\delta$ as a property of the water alone'],
          an: "One point six metres. Five thousand times slower means root five thousand times deeper, and that's seventy one. D forgets the root, and A goes the wrong way. The American navy went right down to seventy six hertz, for twenty six metres." },
      ] },

      { t: 'Glass, and the mirror in the sky', sub: 'When charges can only lean, or cannot keep up', s: [
        { k: 'draw', h: 'A pulse meets glass',
          n: "In glass the electrons are tied to their atoms. They lean a little and spring back, so the wave is slowed but not killed. Watch one pulse. A small piece comes back, upside down, and the rest goes on, slower. The field that returns is n one minus n two, over n one plus n two. For air and glass that's minus nought point two. Power goes as the square, so four per cent.",
          items: [
            { t: 'rect', x: 500, y: 140, w: 400, h: 260, col: 'blue', fill: GLASS, at: 0 },
            { t: 'text', x: 885, y: 165, s: 'glass, $n_2=1.5$', col: 'blue', al: 'r', at: 0 }, { t: 'text', x: 70, y: 165, s: 'air, $n_1=1$', col: 'dim', at: 0 },
            ...curve(60, 500, 62, left, { col: 'gold', w: 3.4, at: 2 }), ...curve(500, 890, 62, right, { col: 'gold', w: 3.4, at: 2 }),
            { t: 'text', x: 300, y: 372, s: 'back: $-0.2$', col: 'rose', al: 'c', at: 3 }, { t: 'text', x: 700, y: 372, s: 'on: $0.8$', col: 'gold', al: 'c', at: 3.5 },
            { t: 'text', x: 270, y: 465, s: '$r=\\dfrac{n_1-n_2}{n_1+n_2}$', col: 'ink', al: 'c', px: 23, at: 4 },
            { t: 'text', x: 680, y: 465, s: '$R=r^2=(0.2)^2=4\\%$ of the power', col: 'rose', al: 'c', px: 22, at: 6 } ] },
        { k: 'q', q: 'A camera lens has $15$ separate pieces of glass, each with two bare surfaces that send back $4\\%$. About how much light gets straight through?',
          qn: 'A camera lens has fifteen pieces of glass. Each has two bare surfaces, and each surface sends back four per cent. How much light gets straight through?',
          o: ['none', '$29\\%$', '$54\\%$', '$96\\%$'], c: 1, a: '$0.96^{30}=0.29$',
          w: ['$30$ surfaces, and each passes $0.96$ of what reaches it: multiply', 'A adds $30\\times4\\%=120\\%$, more light than there is', 'C counts one surface for each glass: $0.96^{15}$', 'D stops after the first surface'],
          an: "Twenty nine per cent. Thirty surfaces each pass ninety six per cent of what reaches them, so you multiply. Adding gives a hundred and twenty per cent lost, which would be quite a lens. C counts one surface for each glass." },
        { k: 'draw', h: 'The cure: a layer a quarter wave thick',
          n: "So how do cameras work at all? Put a thin coating on the glass. Now there are two reflections, one from each side of the coating. With no thickness, they march in step and add up. Let the coating grow. The second one has further to go, so it slips back. At a quarter of a wave thick, it's half a wave behind. Crest meets trough, and nothing comes back.",
          items: [
            { t: 'rect', x: 660, y: 120, w: 56, h: 370, col: 'violet', fill: 'rgba(190,160,255,.18)', at: 1 }, { t: 'rect', x: 716, y: 120, w: 184, h: 370, col: 'blue', fill: GLASS, at: 1 },
            { t: 'text', x: 808, y: 300, s: 'glass', col: 'blue', al: 'c', at: 1 }, { t: 'text', x: 728, y: 145, s: 'coating', col: 'violet', px: 18, at: 1 },
            ...curve(190, 655, 48, r1, { col: 'rose', at: 2, until: 3 }), ...curve(190, 655, 48, r2still, { col: 'blue', at: 2, until: 3 }),
            ...curve(190, 655, 48, r1, { col: 'rose', at: 3, until: 4 }), ...curve(190, 655, 48, r2still, { col: 'blue', at: 3, until: 4 }), ...curve(190, 655, 48, rsstill, { col: 'gold', w: 3.4, at: 3, until: 4 }),
            ...curve(190, 655, 48, r1, { col: 'rose', at: 4 }), ...curve(190, 655, 48, r2, { col: 'blue', at: 4 }), ...curve(190, 655, 48, rs, { col: 'gold', w: 3.4, at: 4 }),
            { t: 'text', x: 170, y: 185, s: 'from the front', col: 'rose', px: 18, al: 'r', at: 2 }, { t: 'text', x: 170, y: 300, s: 'from the back', col: 'blue', px: 18, al: 'r', at: 2.4 }, { t: 'text', x: 170, y: 425, s: 'the sum', col: 'gold', px: 18, al: 'r', at: 3 },
            { t: 'text', x: 430, y: 510, s: '$\\tfrac14\\lambda$ in and $\\tfrac14\\lambda$ out: half a wave late', al: 'c', px: 18, at: 6 } ] },
        { k: 'draw', h: 'A mirror three hundred kilometres up',
          n: "Now free electrons again, but very few of them. High above us, sunlight knocks about a million million loose in every cubic metre. Up to nine root n hertz, they can follow the wave and throw it back. Here that's nine megahertz. So short waves bounce between sky and sea, right round the curve of the Earth. F M, at a hundred megahertz, shakes too fast for them, and is gone into space. Metals have far more electrons, so they're mirrors right up to the ultraviolet.",
          items: [
            { t: 'path', pts: shell(RG, 0.4), col: 'lime', w: 4, at: 0 }, { t: 'text', x: 480, y: 500, s: 'the Earth', col: 'lime', al: 'c', at: 0 },
            { t: 'path', pts: shell(RL, 0.31), col: 'blue', w: 14, at: 1 }, { t: 'path', pts: shell(RL, 0.31), col: 'bg1', w: 1.5, dash: [3, 12], at: 1.2 },
            { t: 'text', x: 400, y: 128, s: '$n=10^{12}$ electrons per $\\text{m}^3$', col: 'blue', al: 'c', at: 1 },
            { t: 'text', x: 480, y: 250, s: '$f_p\\approx9\\sqrt n=9\\,\\text{MHz}$', col: 'gold', al: 'c', px: 24, at: 2 },
            { t: 'path', pts: bounce, col: 'gold', w: 1.8, dash: [6, 7], at: 4, dur: 2.5 }, { t: 'flow', pts: bounce, speed: 150, n: 14, col: 'gold', r: 5.5, at: 4 },
            { t: 'text', x: 300, y: 395, s: '$6\\,\\text{MHz}$', col: 'gold', al: 'c', at: 4 },
            { t: 'path', pts: [at(RG, 0.17), [820, 112]], col: 'rose', w: 1.8, dash: [6, 7], at: 5 }, { t: 'flow', pts: [at(RG, 0.17), [820, 112]], speed: 150, n: 5, col: 'rose', r: 5.5, at: 5 },
            { t: 'text', x: 800, y: 112, al: 'r', s: 'FM, $100\\,\\text{MHz}$', col: 'rose', px: 18, at: 5 } ] },
      ] },

      { t: 'A wave in a pipe', sub: 'Half a wave has to fit', s: [
        { k: 'draw', h: 'Same wave, two metal pipes',
          n: "One more trick with metal: use it to lead a wave. You're looking down on two pipes, and the dots show the field, rose one way and blue the other. At the walls it must be zero. So across the pipe, at least half a wave has to fit. In the wide pipe it fits, and the pattern marches off to the right. The narrow one is too tight. There the field only throbs at the entrance, and dies.",
          items: [
            { t: 'line', x1: 180, y1: 120, x2: 900, y2: 120, col: 'ink', w: 5, at: 1 }, { t: 'line', x1: 180, y1: 280, x2: 900, y2: 280, col: 'ink', w: 5, at: 1 },
            { t: 'line', x1: 180, y1: 350, x2: 900, y2: 350, col: 'ink', w: 5, at: 1 }, { t: 'line', x1: 180, y1: 430, x2: 900, y2: 430, col: 'ink', w: 5, at: 1 },
            ...pipe(120, 160, 5, true, 1.3), ...pipe(350, 80, 3, false, 1.3),
            { t: 'path', pts: Array.from({ length: 31 }, (_, i) => [172 - 46 * Math.sin(PI * i / 30), 120 + 160 * i / 30]), col: 'gold', w: 3, at: 3 }, { t: 'brace', x1: 92, y1: 120, x2: 92, y2: 280, at: 3 }, { t: 'text', x: 76, y: 200, s: '$a$', al: 'r', px: 24, col: 'gold', at: 3 },
            { t: 'arrow', x1: 780, y1: 310, x2: 890, y2: 310, col: 'gold', at: 4 }, { t: 'text', x: 766, y: 311, s: 'it travels', col: 'gold', al: 'r', px: 18, at: 4 },
            { t: 'text', x: 560, y: 390, s: 'nothing travels here', col: 'dim', at: 6 },
            { t: 'text', x: 480, y: 488, s: 'lowest frequency that gets through: $f_c=\\dfrac{c}{2a}$', al: 'c', col: 'gold', px: 22, at: 6.4 } ] },
        { k: 'q', q: 'To a radio wave, a road tunnel $10\\,\\text{m}$ wide is a pipe. With $c=3.0\\times10^8\\,\\text{m s}^{-1}$, its cut-off is',
          qn: 'To a radio wave, a road tunnel ten metres wide is a pipe. What is its cut-off frequency?',
          o: ['$1.5\\,\\text{GHz}$', '$15\\,\\text{MHz}$', '$30\\,\\text{MHz}$', '$60\\,\\text{MHz}$'], c: 1, a: '$f_c=\\dfrac{c}{2a}=\\dfrac{3.0\\times10^8}{20}=15\\,\\text{MHz}$',
          w: ['Half a wave fits across $10\\,\\text{m}$, so $\\lambda=20\\,\\text{m}$', 'C fits a whole wave into the width; D doubles where it should halve', 'A multiplies by the width instead of dividing by it'],
          an: "Fifteen megahertz. Half a wave fits across ten metres, so the longest wave is twenty. C squeezes in a whole wave. That's why an old car radio on medium wave, at one megahertz, went dead in tunnels, while F M played on." },
        { k: 'tip', h: 'Ask what it is made of first',
          p: 'Conductor: compare the thickness with $\\delta$. Glass: use $n$. Plasma: compare $f$ with $f_p$. Pipe: compare $f$ with $f_c$. A cable with end resistance $R$ is glass again: $r=\\dfrac{R-Z}{R+Z}$, and nothing comes back when $R=Z$.',
          n: "In an exam, decide first what the wave has met. Metal? Skin depth. Glass? The index. A plasma or a pipe? Compare the frequency with the limit. And a cable works like glass: end it in its own impedance, and nothing comes back." },
      ] },

      { t: 'Currents nobody ordered', sub: 'Transformers, sheets and a magnet in honey', s: [
        { k: 'calc', h: 'Why the line needs so many volts', q: 'A power station sends $100\\,\\text{MW}$ down a line of resistance $10\\,\\Omega$. How much is lost if it sends at $20\\,\\text{kV}$? At $400\\,\\text{kV}$?',
          qn: 'A power station sends a hundred megawatts down a line of ten ohms. How much is lost at twenty kilovolts? And at four hundred kilovolts?',
          fig: [
            { t: 'boxes', list: [{ x: 640, y: 130, w: 120, h: 54, s: 'station', col: 'gold' }, { x: 860, y: 130, w: 120, h: 54, s: 'town', col: 'lime' }] },
            { t: 'circuit', parts: [{ t: 'res', a: [702, 130], b: [798, 130], col: 'rose' }] }, { t: 'text', x: 750, y: 100, s: '$10\\,\\Omega$', col: 'rose', al: 'c' }, { t: 'text', x: 640, y: 178, s: '$100\\,\\text{MW}$', col: 'gold', al: 'c', px: 18 },
            { t: 'chart', x: 600, y: 240, w: 320, h: 185, vals: [100, 250, 0.625], labels: ['sent', 'at 20 kV', 'at 400 kV'], cols: ['gold', 'rose', 'lime'], show: false, max: 260, px: 15, step: 1 },
            { t: 'text', x: 813, y: 468, s: 'lost', col: 'rose', al: 'c', px: 17, step: 1 }, { t: 'text', x: 653, y: 338, s: '$100$', col: 'gold', al: 'c', step: 1 }, { t: 'text', x: 760, y: 230, s: '$250\\,\\text{MW}$', col: 'rose', al: 'c', step: 1 }, { t: 'text', x: 867, y: 405, s: '$0.6$', col: 'lime', al: 'c', step: 2 } ],
          steps: [
            { s: '$20\\,\\text{kV}$: $\\;I=\\dfrac PU=\\dfrac{10^8}{2\\times10^4}=5000\\,\\text{A}$', why: 'the line voltage and the power fix the current', n: 'At twenty kilovolts, the current must be P over U: five thousand amps.' },
            { s: '$I^2R=(5000)^2(10)=250\\,\\text{MW}$: impossible', why: 'more than was sent', n: "I squared R is two hundred and fifty megawatts. We only sent a hundred. So it can't be done at all." },
            { s: '$400\\,\\text{kV}$: $\\;I=250\\,\\text{A}$, $\\;I^2R=0.63\\,\\text{MW}$', why: '$20$ times the volts, $400$ times less loss', n: 'At four hundred kilovolts, the current is two hundred and fifty amps, and the loss is nought point six three megawatts. Twenty times the volts, four hundred times less heat.' } ] },
        { k: 'draw', h: 'The transformer, and its own worst enemy',
          n: "Changing the voltage takes two coils on one ring of iron. Every turn feels the same changing flux, so the volts go as the turns. Nine against three here. But the iron conducts too. The flux drives rings of current round the iron itself. Look at the core end on. In solid iron the rings are wide, and they'd roast it. So it's built from thin varnished sheets, and each ring is squeezed flat. The heat in each cubic metre goes as the thickness squared.",
          items: [
            { t: 'rect', x: 110, y: 150, w: 330, h: 290, col: 'blue', fill: METAL, lw: 3, at: 0 }, { t: 'rect', x: 180, y: 215, w: 190, h: 160, col: 'blue', fill: 'rgb(14,34,28)', lw: 3, at: 0 },
            ...Array.from({ length: 9 }, (_, i) => ({ t: 'line', x1: 98, y1: 228 + i * 17, x2: 192, y2: 222 + i * 17, col: 'gold', w: 4, at: 0.2 })), ...Array.from({ length: 3 }, (_, i) => ({ t: 'line', x1: 358, y1: 282 + i * 17, x2: 452, y2: 276 + i * 17, col: 'rose', w: 4, at: 0.4 })),
            { t: 'text', x: 86, y: 295, s: '$U_1$', col: 'gold', al: 'r', at: 0.3 }, { t: 'text', x: 464, y: 295, s: '$U_2$', col: 'rose', at: 0.5 },
            { t: 'arrow', x1: 275, y1: 182, x2: '275+76*sin(1.8*t)', y2: 182, col: 'lime', w: 5, at: 1 }, { t: 'arrow', x1: 275, y1: 408, x2: '275-76*sin(1.8*t)', y2: 408, col: 'lime', w: 5, at: 1 }, { t: 'text', x: 275, y: 245, s: 'flux', col: 'lime', al: 'c', px: 18, at: 1 },
            { t: 'text', x: 275, y: 310, s: '$\\dfrac{U_2}{U_1}=\\dfrac{N_2}{N_1}$', al: 'c', at: 1.5 }, { t: 'text', x: 275, y: 478, s: '$9$ turns to $3$', al: 'c', px: 18, at: 2 },
            { t: 'rect', x: 590, y: 150, w: 130, h: 250, col: 'blue', fill: METAL, lw: 3, at: 5 }, { t: 'text', x: 655, y: 425, s: 'solid', al: 'c', col: 'blue', px: 18, at: 5 },
            ...[[12, 1], [30, 1], [48, 1]].map(([m]) => ({ t: 'path', pts: [[590 + m, 150 + m], [720 - m, 150 + m], [720 - m, 400 - m], [590 + m, 400 - m]], close: true, col: 'gold', w: 3, at: 6 })),
            { t: 'flow', pts: [[602, 162], [708, 162], [708, 388], [602, 388]], close: true, speed: 90, n: 14, col: 'gold2', r: 4.5, at: 6 },
            ...Array.from({ length: 6 }, (_, i) => ({ t: 'rect', x: 780 + i * 22, y: 150, w: 19, h: 250, col: 'blue', fill: METAL, lw: 2, at: 7 })), { t: 'text', x: 845, y: 425, s: 'sheets', al: 'c', col: 'blue', px: 18, at: 7 },
            ...Array.from({ length: 6 }, (_, i) => ({ t: 'flow', pts: [[784.5 + i * 22, 158], [794.5 + i * 22, 158], [794.5 + i * 22, 392], [784.5 + i * 22, 392]], close: true, speed: 14, n: 8, col: 'gold2', r: 2.4, at: 7.4 })),
            { t: 'text', x: 750, y: 478, s: 'heat per $\\text{m}^3\\;\\propto\\;d^2$', al: 'c', col: 'gold', at: 8 } ] },
        { k: 'q', q: 'A core is rebuilt from sheets $0.50\\,\\text{mm}$ thick instead of $0.25\\,\\text{mm}$. It has the same size, field and frequency. The eddy-current heating of the core is',
          qn: 'A core is rebuilt with sheets half a millimetre thick instead of a quarter. Same size, same field, same frequency. What happens to the eddy current heating?',
          o: ['halved', 'doubled', 'four times as large', 'eight times as large'], c: 2, a: 'Four times as large',
          w: ['Heat per cubic metre goes as $d^2$', 'D is right for one sheet ($d^3$), but there are now half as many sheets: $8\\times\\tfrac12=4$', 'A counts sheets and forgets what each one does'],
          an: "Four times, because heat per cubic metre goes as thickness squared. Eight is true for a single sheet, but now there are half as many of them." },
        { k: 'draw', h: 'A magnet in a copper pipe',
          n: "Drop a strong magnet down a copper pipe. Copper isn't magnetic, and yet the magnet sinks as if through honey. Below it, the field in the copper is growing. So a ring of current runs there, and pushes up. Above it the field is fading, and that ring pulls up. Both get stronger with speed. So the magnet settles where the drag equals its weight. At zero speed the drag is zero, so it can slow a train but never hold it.",
          items: [
            { t: 'rect', x: 120, y: 105, w: 12, h: 400, col: 'gold2', fill: 'rgba(232,170,98,.5)', lw: 1.5, at: 0 }, { t: 'rect', x: 268, y: 105, w: 12, h: 400, col: 'gold2', fill: 'rgba(232,170,98,.5)', lw: 1.5, at: 0 },
            { t: 'text', x: 294, y: 490, s: 'copper', col: 'gold2', px: 18, at: 0 },
            { t: 'art', x: 200, y: MY, at: 0, paths: [{ d: 'M-30 -34 H30 V0 H-30 Z', fill: '#335f8a', col: 'ink', w: 2 }, { d: 'M-30 0 H30 V34 H-30 Z', fill: '#a8503c', col: 'ink', w: 2 }, { d: 'M-6 25 V9 L6 25 V9', col: 'ink', w: 2.6 }, { d: 'M6 -24 Q0 -29 -5 -24 Q-8 -18 0 -17 Q8 -15 5 -10 Q0 -5 -6 -10', col: 'ink', w: 2.6 }, ...ring(62, 1, 3), up(62, 3), ...ring(-62, -1, 4), up(-14, 4)] },
            { t: 'text', x: 356, y: 330, s: 'push, from below', col: 'violet', px: 18, at: 3 },
            { t: 'text', x: 356, y: 290, s: 'pull, from above', col: 'violet', px: 18, at: 4 },
            { t: 'graph', x: 610, y: 150, w: 270, h: 270, xr: [0, 2], yr: [0, 2], fns: [{ f: 'x', col: 'violet' }], guides: [{ x: 1, y1: 1 }], xt: [[1, 'steady']], trace: { x: '1-exp(-0.5*t)' }, at: 5 },
            { t: 'line', x1: 610, y1: 285, x2: 880, y2: 285, col: 'rose', w: 2.6, at: 6 }, { t: 'text', x: 876, y: 308, s: 'weight', col: 'rose', al: 'r', px: 18, at: 6 },
            { t: 'text', x: 596, y: 128, s: 'force', col: 'dim', px: 17, at: 5 }, { t: 'text', x: 880, y: 455, s: 'speed', col: 'dim', px: 17, al: 'r', at: 5 }, { t: 'text', x: 812, y: 190, s: 'drag', col: 'violet', al: 'r', px: 18, at: 5 } ] },
        { k: 'q', q: 'A magnet sinks through a copper pipe at a steady $10\\,\\text{cm s}^{-1}$. In a pipe with walls twice as thick, it will',
          qn: 'A magnet sinks through a copper pipe at a steady ten centimetres a second. What happens in a pipe with walls twice as thick?',
          o: ['sink at about $5\\,\\text{cm s}^{-1}$, with half the heat each second', 'sink at about $5\\,\\text{cm s}^{-1}$, with twice the heat each second', 'sink at $10\\,\\text{cm s}^{-1}$ as before', 'stop and hang there'], c: 0, a: 'About $5\\,\\text{cm s}^{-1}$, and half the heat each second',
          w: ['Half the resistance: the same drag (equal to the weight) is reached at half the speed', 'Heat each second is $mgv$, so it halves too. B expects more current to mean more heat', 'D: with no motion there is no current and no force'],
          an: "Half the speed, and half the heat. With half the resistance, the same drag comes at half the speed. The heat each second is weight times speed, so that halves too. It can't hang still, because then nothing would hold it up." },
      ] },

      { t: 'The field that goes round', sub: 'A motor with nothing touching the rotor', s: [
        { k: 'draw', h: 'Three coils taking turns',
          n: "This one came to Tesla on a walk in a park in Budapest, or so he said. Set three coils round a circle, a third of a turn apart. Feed them three currents, each a third of a beat behind the last. Each coil only pushes its field to and fro. But add the three arrows together. The sum never gets longer or shorter. It goes round. And the three currents add up to zero at every moment, so three wires are enough. Look at a pylon: wires in threes.",
          items: [
            ...[0, 1, 2].map(i => coilBox(i, 1)),
            ...[0, 1, 2].map(i => Object.assign(pulse(i, 80), { at: 3, until: 4 })), ...[0, 1, 2].map(i => Object.assign(pulse(i, 80), { at: 4 })),
            { t: 'circle', x: CX, y: CY, r: 120, col: 'dim', dash: [5, 7], w: 1.6, at: 5 },
            { t: 'arrow', x1: CX, y1: CY, x2: `${CX}+120*cos(${WR}*t)`, y2: `${CY}-120*sin(${WR}*t)`, col: 'gold', w: 6, at: 4 },
            { t: 'text', x: 372, y: 432, s: 'the sum', col: 'gold', at: 4 },
            ...[0, 1, 2].flatMap(i => curve(560, 890, 44, x => `270-70*cos(${f3((x - 560) * 2 * PI / 220)}-${WR}*t+${f3(dirs[i])})`, { col: cols3[i], w: 3, at: 2 })),
            { t: 'line', x1: 555, y1: 270, x2: 900, y2: 270, col: 'dim', w: 1.4, at: 2 }, { t: 'text', x: 725, y: 165, s: 'the three currents', al: 'c', col: 'dim', px: 18, at: 2 },
            { t: 'text', x: 725, y: 385, s: 'sum $=0$ at every moment', al: 'c', at: 7 } ] },
        { k: 'eq', h: 'Add them up',
          lines: ['B_x=B_0\\left[\\cos\\omega t+\\cos120^\\circ\\cos(\\omega t-120^\\circ)+\\cos120^\\circ\\cos(\\omega t+120^\\circ)\\right]=\\tfrac32B_0\\cos\\omega t', 'B_y=B_0\\sin120^\\circ\\left[\\cos(\\omega t-120^\\circ)-\\cos(\\omega t+120^\\circ)\\right]=\\tfrac32B_0\\sin\\omega t', '|\\vec B|=\\tfrac32B_0\\;\\text{ always, turning at }\\;\\omega'], box: 2, at: [0, 1, 2],
          n: "Check it with components. Along x, the three add up to three halves cos omega t. Along y, they make three halves sine omega t. That's a circle, one and a half times one coil's field, and round once for every beat of the supply." },
        { k: 'draw', h: 'Now put a cage inside',
          n: "In the middle goes a cage of aluminium bars, joined at the ends. No wires, no magnets. The gold field sweeps past the bars, so currents run in them, and the field pushes on those currents. Which way? By Lenz, whichever way makes the change smaller. So the cage is dragged along. Watch the white mark fall behind. Could it catch up? Then the bars would see no change, so no current and no push. It must always lag, and the lag is called slip.",
          items: [
            { t: 'circle', x: GX, y: GY, r: 185, col: 'dim', w: 3, at: 0 },
            { t: 'circle', x: GX, y: GY, r: 118, col: 'blue', w: 3, at: 0 },
            ...bars.map(a => ({ t: 'circle', x: `${GX}+100*cos(0.7*t+${f3(a)})`, y: `${GY}-100*sin(0.7*t+${f3(a)})`, r: 11, col: 'blue', fill: 'rgba(140,200,255,.45)', at: 0 })),
            { t: 'line', x1: GX, y1: GY, x2: `${GX}+100*cos(0.7*t)`, y2: `${GY}-100*sin(0.7*t)`, col: 'ink', w: 4, at: 0 },
            { t: 'arrow', x1: `${GX}+124*cos(0.9*t+0.3)`, y1: `${GY}-124*sin(0.9*t+0.3)`, x2: `${GX}+180*cos(0.9*t+0.3)`, y2: `${GY}-180*sin(0.9*t+0.3)`, col: 'gold', w: 7, at: 0 }, { t: 'arrow', x1: `${GX}-180*cos(0.9*t+0.3)`, y1: `${GY}+180*sin(0.9*t+0.3)`, x2: `${GX}-124*cos(0.9*t+0.3)`, y2: `${GY}+124*sin(0.9*t+0.3)`, col: 'gold', w: 7, at: 0 },
            { t: 'boxes', list: [{ x: 730, y: 150, w: 290, h: 56, s: 'field sweeps the bars', col: 'gold', at: 2 }, { x: 730, y: 245, w: 290, h: 56, s: 'currents run in the cage', col: 'blue', at: 2.5 }, { x: 730, y: 340, w: 290, h: 56, s: 'cage is dragged along', col: 'violet', at: 5 }, { x: 730, y: 435, w: 290, h: 56, s: 'no lag, no push', col: 'rose', at: 8 }], links: [{ a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }], at: 2 } ] },
        { k: 'calc', h: 'Reading a motor plate', q: 'A 4-pole motor on $50\\,\\text{Hz}$ runs at $1440$ turns a minute. The turning field hands $5.0\\,\\text{kW}$ to the cage. Find the slip, the frequency of the currents in the cage, and the heat made in it.',
          qn: 'A four pole motor on fifty hertz runs at fourteen forty turns a minute. The field hands five kilowatts to the cage. Find the slip, the frequency of the currents in the cage, and the heat made in it.',
          fig: [
            { t: 'rect', x: 620, y: 110, w: 270, h: 110, col: 'gold2', fill: 'rgba(232,189,98,.10)', lw: 3 }, ...[[634, 124], [876, 124], [634, 206], [876, 206]].map(([x, y]) => ({ t: 'circle', x, y, r: 4, col: 'gold2', w: 2 })),
            { t: 'text', x: 755, y: 145, s: '4 poles, $50\\,\\text{Hz}$', al: 'c' }, { t: 'text', x: 755, y: 185, s: '$1440$ turns / min', al: 'c' },
            { t: 'chart', x: 610, y: 265, w: 290, h: 160, vals: [5, 4.8, 0.2], labels: ['to the cage', 'to the shaft', 'heat'], cols: ['gold', 'lime', 'rose'], unit: ' kW', max: 5.4, px: 17, step: 3 } ],
          steps: [
            { s: 'Field: $\\dfrac{50\\times60}{2}=1500$ turns a minute', why: '4 poles are 2 pairs: one beat moves the field half a turn', n: 'Four poles are two pairs, so each beat moves the field only half a turn. That makes fifteen hundred turns a minute, not three thousand.' },
            { s: '$s=\\dfrac{1500-1440}{1500}=4.0\\%$', why: 'measured against the field, not the cage', n: 'It lags by sixty turns out of fifteen hundred. The slip is four per cent.' },
            { s: 'Cage: $sf=0.040\\times50=2.0\\,\\text{Hz}$', why: 'the bars only feel the difference', n: 'The bars feel only the difference, so their currents beat at four per cent of fifty: two hertz.' },
            { s: 'Heat $=s\\times5.0\\,\\text{kW}=0.20\\,\\text{kW}$, shaft $4.8\\,\\text{kW}$', why: 'same torque, but the cage turns at $(1-s)$ of the speed', n: "The torque is the same for field and cage, but the cage turns four per cent slower. The missing four per cent, two hundred watts, warms the bars." } ] },
        { k: 'tip', more: true, h: 'A star in a bottle',
          p: 'A field presses like a gas: $p=\\dfrac{B^2}{2\\mu_0}$. At $5.3\\,\\text{T}$ that is $1.1\\times10^{7}\\,\\text{Pa}$. A fusion plasma at 150 million degrees pushes with $2nkT=4.1\\times10^{5}\\,\\text{Pa}$: about $4\\%$ of it.',
          n: "A field can also press. At five point three tesla, it pushes like a hundred and ten atmospheres. A fusion plasma at a hundred and fifty million degrees pushes back with four. So strength isn't the hard part. Keeping the plasma from leaking is." },
      ] },

      { t: 'Put it together', sub: 'One exam question, both halves of the topic', s: [
        { k: 'xq', ctx: 'A workshop takes $2.0\\,\\text{MW}$ through a line of total resistance $4.0\\,\\Omega$. Its 6-pole motors run on $50\\,\\text{Hz}$ at $970$ turns a minute. Their cages have copper bars, $\\rho=1.7\\times10^{-8}\\,\\Omega\\,\\text{m}$. Take $\\mu_0=4\\pi\\times10^{-7}\\,\\text{H m}^{-1}$.',
          ctxn: 'A workshop takes two megawatts through a line of four ohms. Its six pole motors run on fifty hertz at nine hundred and seventy turns a minute, and their cages have copper bars.',
          parts: [
            { q: 'Find the power lost in the line at $10\\,\\text{kV}$ and at $100\\,\\text{kV}$.', qn: 'Find the loss in the line at ten kilovolts and at a hundred.', m: 3,
              a: ['M1 $I=P/U$: $200\\,\\text{A}$ and $20\\,\\text{A}$', 'A1 $I^2R=(200)^2(4.0)=160\\,\\text{kW}$', 'A1 $(20)^2(4.0)=1.6\\,\\text{kW}$'],
              w: 'Using $U^2/R$ with the line voltage is the classic zero: that voltage is not across the line resistance.',
              an: "The method mark is for the current, P over U. Then I squared R gives a hundred and sixty kilowatts, and one point six. U squared over R scores nothing, because the supply voltage isn't dropped across the wires." },
            { q: 'Find the slip and the frequency of the cage currents.', m: 3,
              a: ['B1 Field: $\\dfrac{50\\times60}{3}=1000$ turns a minute', 'A1 $s=30/1000=3.0\\%$', 'A1 $sf=1.5\\,\\text{Hz}$'],
              an: 'Six poles are three pairs, so the field makes a thousand turns a minute. The slip is three per cent, and the cage currents beat at one and a half hertz.' },
            { q: 'Explain why the motor cannot reach $1000$ turns a minute.', qn: "Explain why the motor can't reach a thousand turns a minute.", m: 2,
              a: ['B1 The bars would then see no changing flux, so no voltage and no current', 'B1 With no current there is no force to drive it against the load'],
              an: 'One mark for no changing flux, so no current in the bars. One for no current, so no force.' },
            { q: 'Find the skin depth in the bars at the start and at full speed. What does this do to the current in a deep bar?', qn: 'Find the skin depth in the bars at the start and at full speed. What does it do to the current?', m: 4,
              a: ['M1 $\\delta=\\sqrt{\\rho/(\\pi f\\mu_0)}$', 'A1 Start, $50\\,\\text{Hz}$: $9.3\\,\\text{mm}$', 'A1 Running, $1.5\\,\\text{Hz}$: $54\\,\\text{mm}$', 'B1 At the start it crowds near the surface; when running it fills the bar'],
              an: 'At the start the slip is one, so the bars feel the full fifty hertz, and the skin depth is nine point three millimetres. Running, they feel one and a half, and it is fifty four. So the current starts crowded near the surface, then spreads through the bar.' } ] },
        { k: 'sum', p: ['Changing field, free charges: a current that fights the change', 'Metal: $\\delta=\\sqrt{\\dfrac{\\rho}{\\pi f\\mu_0}}$; glass: $R=\\left(\\dfrac{n_1-n_2}{n_1+n_2}\\right)^2$', 'Plasma reflects below $f_p\\approx9\\sqrt n$; a pipe passes above $f_c=\\dfrac{c}{2a}$', 'Line loss $(P/U)^2R$; eddy heat per $\\text{m}^3\\propto d^2$', 'Three coils make a turning field; the cage follows with slip $s$'], at: [0, 2, 3, 4, 5],
          n: "So, back to your phone in its foil. A changing field meets free charges, and they answer with a current that fights it. In metal, that throws the wave back within a few micrometres. High in the sky, it works below nine root n, and a pipe passes only what fits across it. In iron, the same currents waste heat, so we slice it up. In a cage, they drag a motor round, always a little late. The lectures add cables, the tokamak, and Heaviside's story." },
      ] },
    ],
  });
})();
