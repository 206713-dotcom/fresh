// OFM Physics, topic 1 — Physical quantities and units. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: units and given values gold, mass rose, length blue, time lime, resultants violet, wrong red.
(function () {
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o);
  const C = { al: 'c' }, R = { al: 'r' };
  // a unit in a box
  const box = (x, y, w, h, s, col, at, px) => [{ t: 'rect', x: x - w / 2, y: y - h / 2, w, h, col, fill: 'rgba(10,25,20,.8)', at }, T(x, y, s, 'ink', at, { al: 'c', px: px || 20 })];
  // a moving line: an arrow with no head
  const bar = (x1, y1, x2, y2, col, w, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w, at, hs: 0.01 }, o);
  // min(t, k) and a smooth 0 to 1 between two times, as expressions
  const upTo = (k, u) => `((${u || 't'}+${k}-abs(${u || 't'}-${k}))/2)`;
  const step = (a, b) => `(0.5-0.5*cos(pi*(${upTo(b - a, `(abs(t-${a})+t-${a})/2`)})/${b - a}))`;
  const TH = '(0.5236*' + step(11, 19) + ')';                       // the ramp tips up to 30 degrees
  const SW = '(1.5708*(1-cos(0.45*t)))';                            // B swings between 0 and 180 degrees
  const bob = (L, r, col) => [{ d: `M0 0 L0 ${L}`, col: 'dim', w: 2.4 }, { d: `M${-r} ${L} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, fill: col, col, w: 2 }];
  const wave = (y, lam, v, amp, col) => Array.from({ length: 31 }, (_, i) => ({ t: 'mover', x: 578 + 12 * i, y: `${y}-${amp}*cos(6.28319*(${12 * i}-${v}*t)/${lam})`, r: 3.6, col, at: 0 }));
  // the fireball's radius against time, in a box of 290 by 250
  const GX = ms => 620 + ms / 60 * 290, GY = m => 420 - m / 220 * 250;
  const growth = Array.from({ length: 81 }, (_, i) => { const u = (i / 80) ** 2 * 58; return [GX(u), GY(140 * (u / 25) ** 0.4)]; });
  const semi = Array.from({ length: 61 }, (_, i) => [260 + 170 * Math.cos(i / 60 * Math.PI), 430 - 170 * Math.sin(i / 60 * Math.PI)]);
  // 5 N swinging at the tip of 12 N, with the resultant and its size on the scale below
  const swing = (a, at, until) => [
    { t: 'arrow', x1: 150, y1: 275, x2: `414+110*cos(${a})`, y2: `275-110*sin(${a})`, col: 'violet', w: 3, at, until, dur: 0.01 },
    { t: 'arrow', x1: 414, y1: 275, x2: `414+110*cos(${a})`, y2: `275-110*sin(${a})`, col: 'blue', w: 4, at, until, dur: 0.01 },
    { t: 'mover', x: `150+36*sqrt(169+120*cos(${a}))`, y: 450, r: 9, col: 'violet', at, until, dur: 0.01 }];
  const ring = (x, y, at) => [124, 82, 41].map(r => ({ t: 'circle', x, y, r, col: 'dim', w: 2, at })).concat({ t: 'circle', x, y, r: 5, fill: 'gold', col: 'gold', at });
  const shots = (x, y, L, at) => L.map(([a, b], i) => ({ t: 'circle', x: x + a * 1.38, y: y + b * 1.38, r: 5, fill: 'rose', col: 'rose', at: at + i * 0.12, dur: 0.3 }));

  BVL.add('ofm-t1', {
    title: 'Units, vectors and honest numbers',
    intro: 'A photograph, a ruler and a clock are enough to find the energy of an explosion. This lesson shows how: units that multiply like algebra, formulas predicted from dimensions alone, vectors that add tip to tail, and uncertainties that tell the truth about a result.',
    chapters: [
      { t: 'Energy from a photograph', sub: 'What units can do on their own', s: [
        { k: 'draw', h: 'How much energy?',
          n: "Here's the fireball of the first atomic test, in nineteen forty five. A photograph gave its size at a known moment: a radius of one hundred and forty metres, after zero point zero two five seconds. The energy was a secret. The physicist Geoffrey Taylor got it anyway, and the key step was nothing but units. By the end, you'll do the same sum.",
          items: [
            { t: 'circle', x: 300, y: 440, r: '104.2*exp(0.4*ln(' + upTo(6) + '+0.001))', col: 'gold', fill: 'rgba(232,189,98,.28)', at: 0 },
            { t: 'rect', x: 0, y: 440, w: 960, h: 100, col: '#1b352b', fill: '#12261f', at: 0 },
            bar(60, 440, 900, 440, 'dim', 2.4, 0),
            { t: 'arrow', x1: 300, y1: 440, x2: 449, y2: 291, col: 'blue', w: 2.8, at: 1.3 },
            T(338, 352, '$R$', 'blue', 1.3, { al: 'r', px: 24 }),
            { t: 'brace', x1: 300, y1: 475, x2: 452, y2: 475, at: 1 },
            T(376, 502, '100 m', 'dim', 1, C),
            T(600, 170, '$R = 140\\ \\text{m}$', 'blue', 1.4, { px: 26 }),
            T(600, 225, '$t = 0.025\\ \\text{s}$', 'lime', 1.7, { px: 26 }),
            T(600, 290, '$E = \\;?$', 'rose', 2, { px: 34 }),
            { t: 'hl', x: 585, y: 258, w: 140, h: 62, at: 3 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Break any unit into base units', 'Throw out wrong formulas in ten seconds', 'Predict a formula without solving the physics', 'Add, resolve and multiply vectors', 'Quote a result with an honest uncertainty'],
          n: "You'll also check formulas in seconds, predict new ones, handle vectors, and say how far to trust a measurement." },
      ] },

      { t: 'Units are algebra', sub: 'Seven base units build everything', s: [
        { k: 'draw', h: 'Build the volt',
          n: "There are seven base units, and mechanics needs three: kilogram, metre, second. Force is mass times acceleration, so a newton is a kilogram metre per second squared. Push through a metre, and you have a joule. Do that every second, and it's a watt. Share the power among amperes, and you reach the volt. Write the defining equation, and let the units multiply.",
          items: [
            ...[['kg', 'rose'], ['m', 'blue'], ['s', 'lime'], ['A', 'gold'], ['K', 'dim'], ['mol', 'dim'], ['cd', 'dim']].flatMap(([u, c], i) => box(132 + i * 116, 138, 86, 52, `$\\text{${u}}$`, c, i < 3 ? 0.4 : 0.1, 22)),
            T(60, 205, 'the seven base units', 'dim', 0.2, { px: 18 }),
            ...box(150, 300, 190, 86, '$\\text{N} = \\text{kg m s}^{-2}$', 'gold', 1),
            T(150, 372, '$F = ma$', 'dim', 1, C),
            { t: 'arrow', x1: 250, y1: 300, x2: 318, y2: 300, col: 'blue', at: 2 }, T(284, 275, '$\\times\\,\\text{m}$', 'blue', 2, C),
            ...box(425, 300, 200, 86, '$\\text{J} = \\text{kg m}^2\\,\\text{s}^{-2}$', 'gold', 2),
            T(425, 372, '$W = Fs$', 'dim', 2, C),
            { t: 'arrow', x1: 530, y1: 300, x2: 598, y2: 300, col: 'lime', at: 3 }, T(564, 275, '$\\div\\,\\text{s}$', 'lime', 3, C),
            ...box(705, 300, 200, 86, '$\\text{W} = \\text{kg m}^2\\,\\text{s}^{-3}$', 'gold', 3),
            T(822, 318, '$P = W/t$', 'dim', 3, { px: 20 }),
            { t: 'arrow', x1: 705, y1: 348, x2: 705, y2: 412, col: 'gold2', at: 4 }, T(722, 380, '$\\div\\,\\text{A}$', 'gold2', 4),
            ...box(705, 458, 270, 84, '$\\text{V} = \\text{kg m}^2\\,\\text{s}^{-3}\\,\\text{A}^{-1}$', 'gold', 4),
            T(550, 458, '$V = P/I$', 'dim', 4, R) ] },
        { k: 'draw', h: 'A prefix gets the power too',
          n: 'Now the slip that ruins density questions. How many cubic centimetres fit in a cubic metre? Not a hundred. One row along the edge has a hundred. A flat sheet has a hundred rows, so ten thousand. The full block is a hundred sheets: a million. So a cubic centimetre is ten to the minus six cubic metres, because the centi is cubed as well.',
          items: [
            { t: 'path', pts: [[110, 230], [370, 230], [370, 490], [110, 490]], close: true, col: 'ink', at: 0.5 },
            { t: 'path', pts: [[110, 230], [210, 140], [470, 140], [370, 230]], col: 'ink', at: 0.5 },
            { t: 'path', pts: [[470, 140], [470, 400], [370, 490]], col: 'ink', at: 0.5 },
            { t: 'path', pts: [[110, 230], [370, 230], [370, 490], [110, 490]], close: true, col: 'blue', fill: 'rgba(140,200,255,.20)', at: 4 },
            { t: 'path', pts: [[110, 230], [210, 140], [470, 140], [370, 230]], close: true, col: 'lime', fill: 'rgba(228,238,178,.20)', at: 5 },
            { t: 'path', pts: [[370, 230], [470, 140], [470, 400], [370, 490]], close: true, col: 'lime', fill: 'rgba(228,238,178,.20)', at: 5 },
            { t: 'rect', x: 110, y: 472, w: 260, h: 18, col: 'gold', fill: 'rgba(232,189,98,.55)', at: 3, dur: 2 },
            T(240, 514, 'one row: $100$', 'gold', 3, C),
            T(240, 350, '$100$ rows', 'blue', 4, { al: 'c', px: 22 }),
            T(440, 462, '$100$ sheets', 'lime', 5),
            T(580, 190, '$1\\,\\text{m}^3 = 10^6\\,\\text{cm}^3$', 'ink', 5, { px: 28 }),
            T(580, 270, '$1\\,\\text{cm}^3 = 10^{-6}\\,\\text{m}^3$', 'gold', 6, { px: 28 }),
            T(580, 350, '$1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$', 'gold', 6.6, { px: 28 }) ] },
        { k: 'q', q: 'The cross-section of a copper wire is $0.50\\ \\text{mm}^2$. In square metres this is',
          qn: 'A copper wire has a cross-section of zero point five zero square millimetres. What is that in square metres?',
          o: ['$5.0\\times10^{-4}\\ \\text{m}^2$', '$5.0\\times10^{-5}\\ \\text{m}^2$', '$5.0\\times10^{-7}\\ \\text{m}^2$', '$5.0\\times10^{-10}\\ \\text{m}^2$'], c: 2, a: '$0.50\\times(10^{-3})^2 = 5.0\\times10^{-7}\\ \\text{m}^2$',
          w: ['Milli is squared with the metre: $1\\,\\text{mm}^2 = 10^{-6}\\,\\text{m}^2$', 'A forgets to square: a thousand times too big', 'B uses $10^{-4}$, the factor for $\\text{cm}^2$; D cubes'],
          an: 'Five times ten to the minus seven. The milli is squared along with the metre, so the factor is ten to the minus six. A forgets to square it, B uses the factor for square centimetres, and D cubes it.' },
      ] },

      { t: 'The ten-second check', sub: 'Every term must be the same kind of thing', s: [
        { k: 'draw', h: 'You can only add like to like',
          n: "A car passes at speed u, and accelerates. Its distance is u t, plus a half a t squared. Watch the two pieces on the road. Each is a length, laid end to end. That's the only reason they can be added. Check the units: metres per second times seconds gives metres. Metres per second squared, times seconds squared, gives metres again. Metres plus seconds can't be right, whatever the physics.",
          items: [
            bar(100, 230, 870, 230, 'dim', 2.4, 0),
            { t: 'art', x: '110+50*' + upTo(6) + '+11*' + upTo(6) + '^2', y: 230, paths: [{ d: 'M-46 -8 L-46 -26 L-30 -28 L-18 -46 L16 -46 L30 -28 L46 -24 L46 -8 Z', fill: '#335f8a', col: 'blue' }, { d: 'M-34 -8 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0 M16 -8 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0', fill: 'ink', col: 'ink' }], at: 0 },
            bar(110, 262, '110+50*' + upTo(6), 262, 'gold', 13, 0),
            bar('110+50*' + upTo(6), 262, '110+50*' + upTo(6) + '+11*' + upTo(6) + '^2', 262, 'rose', 13, 0),
            T(260, 298, '$ut$', 'gold', 2, { al: 'c', px: 22 }),
            T(608, 298, '$\\tfrac12at^2$', 'rose', 2, { al: 'c', px: 22 }),
            T(190, 388, '$s$', 'ink', 1, { al: 'c', px: 30 }), T(270, 388, '$=$', 'ink', 1, { al: 'c', px: 30 }), T(430, 388, '$ut$', 'gold', 1, { al: 'c', px: 30 }), T(560, 388, '$+$', 'ink', 1, { al: 'c', px: 30 }), T(720, 388, '$\\tfrac12at^2$', 'rose', 1, { al: 'c', px: 30 }),
            T(190, 470, '$\\text{m}$', 'blue', 4, { al: 'c', px: 22 }), T(430, 470, '$\\dfrac{\\text{m}}{\\text{s}}\\cdot\\text{s} = \\text{m}$', 'blue', 4, { al: 'c', px: 22 }), T(720, 470, '$\\dfrac{\\text{m}}{\\text{s}^2}\\cdot\\text{s}^2 = \\text{m}$', 'blue', 5, { al: 'c', px: 22 }) ] },
        { k: 'tbl', h: 'What the check sees, and what it misses',
          rows: [['Claim', 'Dimensions', 'Verdict'], ['$s = ut + \\tfrac12at$', '$\\mathrm{L} + \\mathrm{LT^{-1}}$', 'fails: certainly wrong'], ['$s = ut + \\tfrac12at^2$', '$\\mathrm{L} + \\mathrm{L}$', 'passes, and is right'], ['$s = ut + at^2$', '$\\mathrm{L} + \\mathrm{L}$', 'passes, and is wrong']],
          at: [0, 1, 2, 3],
          n: "We write L for length, M for mass and T for time, and call these dimensions. Half a t is a velocity, so the first claim is dead. The true equation passes. But so does the third, without its half, because a pure number has no dimensions. So failing proves an equation wrong. Passing never proves it right." },
        { k: 'q', q: 'A pulse of sound is described by $p = A\\,e^{-bt^2}$, with $p$ in pascals and $t$ in seconds. The SI unit of $b$ is',
          qn: 'A pulse follows p equals A times e to the minus b t squared, with p in pascals and t in seconds. What is the unit of b?',
          o: ['$\\text{s}^{-1}$', '$\\text{s}^{-2}$', '$\\text{Pa s}^{-2}$', 'no unit'], c: 1, a: '$b$ is in $\\text{s}^{-2}$',
          w: ['An exponent is a pure number, so $bt^2$ has no unit and $b$ must cancel $\\text{s}^2$', '$e^{\\dots}$ is a pure number too: $A$ alone carries the pascals', 'A is right for $e^{-bt}$; D would leave seconds squared in the exponent'],
          an: 'Per second squared. An exponent must be a pure number, so b has to cancel t squared. The exponential is a pure number as well, so A carries the pascals, not b.' },
      ] },

      { t: 'Predict a formula', sub: 'Dimensions do the derivation', s: [
        { k: 'draw', h: 'Three pendulums',
          n: 'What sets the time of a swing? Here are two pendulums of the same length, one bob light, one heavy. They keep step. Now one four times as long. It takes twice the time. You can get both facts without solving any motion. Just ask which mix of mass, length and g makes a time.',
          items: [
            bar(90, 112, 870, 112, 'dim', 5, 0),
            { t: 'art', x: 190, y: 114, rot: '24*cos(3.1416*t)', paths: bob(88, 11, 'rose'), at: 0 },
            { t: 'art', x: 400, y: 114, rot: '24*cos(3.1416*t)', paths: bob(88, 24, 'rose'), at: 0 },
            T(190, 262, 'light bob', 'rose', 1, C), T(400, 262, 'heavy bob', 'rose', 1, C),
            T(295, 310, 'length $L$, period $T$', 'ink', 2, { al: 'c', px: 22 }),
            { t: 'art', x: 680, y: 114, rot: '13*cos(1.5708*t)', paths: bob(352, 16, 'blue'), at: 3 },
            T(680, 514, 'length $4L$, period $2T$', 'blue', 4, { al: 'c', px: 22 }),
            T(295, 410, '$T = k\\,m^a\\,L^b\\,g^c$', 'gold', 5, { al: 'c', px: 30 }) ] },
        { k: 'eq', h: 'Match the powers',
          lines: ['\\mathrm{T} = \\mathrm{M}^a\\,\\mathrm{L}^b\\,(\\mathrm{LT^{-2}})^c = \\mathrm{M}^a\\,\\mathrm{L}^{b+c}\\,\\mathrm{T}^{-2c}', '\\mathrm{M}:\\ a = 0\\qquad \\mathrm{L}:\\ b + c = 0\\qquad \\mathrm{T}:\\ -2c = 1', 'c = -\\tfrac12,\\qquad b = \\tfrac12', 'T = k\\sqrt{\\frac{L}{g}}'], box: 3, at: [0, 2, 3, 4],
          note: 'Full theory gives $k = 2\\pi$ for small swings: no dimensional argument can.',
          n: 'Put in the dimensions: g is a length over a time squared. The left side is one power of time, and no mass or length. So mass has power zero. Time needs minus two c equal to one, and length then gives b a half. The period goes as root L over g. Four times the length, twice the time. The missing two pi has to come from theory.' },
        { k: 'calc', h: 'Waves on deep water', q: 'The speed $v$ of waves on deep water could depend on $g$, the wavelength $\\lambda$ and the density $\\rho$. Waves of wavelength $10\\ \\text{m}$ travel at $3.95\\ \\text{m s}^{-1}$. Predict the speed for $40\\ \\text{m}$.',
          qn: 'The speed of deep water waves could depend on g, the wavelength and the density. Ten metre waves travel at three point nine five metres per second. How fast are forty metre waves?',
          fig: [
            ...wave(210, 90, 40, 14, 'blue'), T(758, 160, '$\\lambda = 10\\ \\text{m}$', 'blue', null, C),
            ...wave(380, 360, 80, 30, 'gold2'), T(758, 312, '$\\lambda = 40\\ \\text{m}$', 'gold2', null, C),
            { t: 'arrow', x1: 640, y1: 262, x2: 700, y2: 262, col: 'blue', step: 2 }, T(712, 262, '$3.95\\ \\text{m s}^{-1}$', 'blue', null, { step: 2 }),
            { t: 'arrow', x1: 640, y1: 450, x2: 760, y2: 450, col: 'gold2', step: 3 }, T(772, 450, '$7.90\\ \\text{m s}^{-1}$', 'gold2', null, { step: 3 }) ],
          steps: [
            { s: '$v = k\\,g^a\\lambda^b\\rho^c$: mass is only in $\\rho$, so $c = 0$', why: 'nothing else could cancel the kilograms', n: 'Only the density contains mass, and a speed has none. So the density drops out at once.' },
            { s: 'Time: $-2a = -1 \\Rightarrow a = \\tfrac12$', why: '$[v] = \\mathrm{LT^{-1}}$, $[g] = \\mathrm{LT^{-2}}$', n: 'Match the times: minus two a equals minus one, so a is a half.' },
            { s: 'Length: $a + b = 1 \\Rightarrow b = \\tfrac12$, so $v = k\\sqrt{g\\lambda}$', why: 'one power of length on the left', n: 'Match the lengths: a plus b is one, so b is a half as well. The speed goes as root g lambda.' },
            { s: '$v = 3.95\\times\\sqrt{4} = 7.90\\ \\text{m s}^{-1}$', why: '$k$ and $g$ cancel in the ratio', n: 'Four times the wavelength doubles the speed: seven point nine zero metres per second. We never needed k. One measurement stood in for it.' } ] },
        { k: 'q', q: 'A liquid drop of radius $r$ wobbles at a frequency $f = k\\sqrt{\\dfrac{\\gamma}{\\rho r^3}}$. Another drop of the same liquid has $4$ times the radius. Its frequency is',
          qn: 'A drop wobbles at a frequency k times the root of gamma over rho r cubed. A second drop has four times the radius. What happens to the frequency?',
          o: ['$\\tfrac12 f$', '$\\tfrac14 f$', '$\\tfrac18 f$', '$\\tfrac1{64} f$'], c: 2, a: '$f \\propto r^{-3/2}$, so $4^{-3/2} = \\tfrac18$',
          w: ['$4^3 = 64$ under the root, and $\\sqrt{64} = 8$', 'D forgets the square root', 'A roots the $4$ but never cubes it; B treats $f$ as proportional to $1/r$'],
          an: 'An eighth. Four cubed is sixty four, and its root is eight. D forgets the root. A takes the root of four but never cubes it, and B treats frequency as one over r.' },
      ] },

      { t: 'Quantities with a direction', sub: 'Adding, resolving, multiplying', s: [
        { k: 'draw', h: 'Seven metres, or five?',
          n: "Walk three metres east, then four metres north. You've walked seven metres. But you're only five metres from where you started. Distance is a scalar: sizes simply add. Displacement is a vector: it adds tip to tail. And that's the real test. Electric current has a direction, yet currents meeting at a junction just add up, so current is a scalar.",
          items: [
            { t: 'arrow', x1: 150, y1: 460, x2: 372, y2: 460, col: 'gold', w: 3.4, at: 0, dur: 2 },
            T(262, 492, '$3\\ \\text{m}$ east', 'gold', 0, C),
            { t: 'arrow', x1: 375, y1: 460, x2: 375, y2: 163, col: 'blue', w: 3.4, at: 0.5, dur: 2 },
            T(392, 310, '$4\\ \\text{m}$ north', 'blue', 0.5),
            { t: 'circle', x: 150, y: 460, r: 7, fill: 'ink', at: 0 },
            { t: 'arrow', x1: 150, y1: 460, x2: 371, y2: 166, col: 'violet', w: 4, at: 2, dur: 1.6 },
            T(238, 292, '$5\\ \\text{m}$', 'violet', 2, { al: 'r', px: 24 }),
            { t: 'angle', x: 150, y: 460, r: 46, a0: 0, a1: 0.9273, col: 'violet', at: 2.5 }, T(206, 432, '$53^\\circ$', 'violet', 2.5, { px: 18 }),
            T(570, 190, 'distance: $3 + 4 = 7\\ \\text{m}$', 'ink', 3, { px: 24 }),
            T(570, 245, 'displacement: $5\\ \\text{m}$', 'violet', 4, { px: 24 }),
            bar(590, 380, 690, 420, 'dim', 3, 6), bar(590, 460, 690, 420, 'dim', 3, 6), bar(690, 420, 840, 420, 'dim', 3, 6),
            { t: 'flow', pts: [[590, 380], [690, 420], [840, 420]], n: 5, speed: 45, at: 6 }, { t: 'flow', pts: [[590, 460], [690, 420], [840, 420]], n: 7, speed: 45, at: 6 },
            T(580, 380, '$2\\,\\text{A}$', 'gold', 6, R), T(580, 460, '$3\\,\\text{A}$', 'gold', 6, R), T(852, 420, '$5\\,\\text{A}$', 'gold', 6.3) ] },
        { k: 'draw', h: 'Every possible sum of 5 N and 12 N',
          n: 'So what do five newtons and twelve newtons make? It depends on the angle. Put the five at the tip of the twelve, and swing it round. Pointing the same way, they make seventeen. Opposed, only seven. At right angles, thirteen. Nothing outside that range is possible. The cosine formula gives the exact size, with theta measured between the tails.',
          items: [
            { t: 'circle', x: 414, y: 275, r: 110, col: 'dim', dash: [5, 6], w: 1.8, at: 1.5 },
            { t: 'arrow', x1: 150, y1: 275, x2: 410, y2: 275, col: 'gold', w: 4, at: 0.3 }, T(270, 300, '$12\\ \\text{N}$', 'gold', 0.3, C),
            ...swing('0.9*t', 2, 3), ...swing('0*t', 3, 4), ...swing('3.14159+0*t', 4, 5), ...swing('1.5708+0*t', 5, 6), ...swing('1.5708-0.7*t', 6), T(505, 180, '$5\\ \\text{N}$', 'blue', 2),
            bar(150, 450, 790, 450, 'dim', 2.4, 2), ...[[0, 'dim'], [7, 'gold'], [13, 'dim'], [17, 'gold']].flatMap(([v, c]) => [bar(150 + 36 * v, 440, 150 + 36 * v, 460, c, 3, 2), T(150 + 36 * v, 482, `$${v}$`, c, 2, C)]),
            T(812, 450, '$R$ in N', 'violet', 2), { t: 'line', x1: 402, y1: 512, x2: 762, y2: 512, col: 'gold', w: 5, at: 6 },
            T(545, 275, '$R^2 = A^2 + B^2 + 2AB\\cos\\theta$', 'ink', 7, { px: 21 }) ] },
        { k: 'draw', h: 'Resolving: the slope test',
          n: "Going the other way, one vector splits into two at right angles. A box sits on flat ground, and its weight points straight into the ground. Now tip the ground. Part of the weight starts to pull along the slope, and it grows with the angle. Something that's zero when theta is zero must be the sine. So it's m g sine theta along the slope, and m g cosine theta into it.",
          items: [
            bar(110, 490, 800, 490, 'dim', 2, 0),
            bar(130, 490, '130+690*cos' + TH, '490-690*sin' + TH, 'ink', 5, 0),
            { t: 'art', x: '130+430*cos' + TH, y: '490-430*sin' + TH, rot: '-57.2958*' + TH, paths: [{ d: 'M-36 -3 L-36 -62 L36 -62 L36 -3 Z', fill: 'rgba(232,189,98,.35)', col: 'gold' }], at: 0 },
            { t: 'arrow', x1: '130+430*cos' + TH + '-32*sin' + TH, y1: '490-430*sin' + TH + '-32*cos' + TH, x2: '130+430*cos' + TH + '-32*sin' + TH, y2: '490-430*sin' + TH + '-32*cos' + TH + '+200', col: 'ink', w: 3.4, at: 0 },
            { t: 'arrow', x1: '130+430*cos' + TH + '-32*sin' + TH, y1: '490-430*sin' + TH + '-32*cos' + TH, x2: '130+430*cos' + TH + '-32*sin' + TH + '-200*sin' + TH + '*cos' + TH, y2: '490-430*sin' + TH + '-32*cos' + TH + '+200*sin' + TH + '^2', col: 'rose', w: 3.8, at: 0 },
            { t: 'arrow', x1: '130+430*cos' + TH + '-32*sin' + TH, y1: '490-430*sin' + TH + '-32*cos' + TH, x2: '130+430*cos' + TH + '-32*sin' + TH + '+200*sin' + TH + '*cos' + TH, y2: '490-430*sin' + TH + '-32*cos' + TH + '+200*cos' + TH + '^2', col: 'blue', w: 3.8, at: 0 },
            T(478, 455, '$mg$', 'ink', 5, { al: 'r', px: 22 }),
            T(385, 262, '$mg\\sin\\theta$', 'rose', 5, { al: 'r', px: 22 }),
            T(600, 400, '$mg\\cos\\theta$', 'blue', 5, { px: 22 }),
            { t: 'angle', x: 130, y: 490, r: 74, a0: 0, a1: 0.5236, col: 'violet', at: 4 }, T(222, 466, '$\\theta$', 'violet', 4, { al: 'c', px: 22 }) ] },
        { k: 'draw', h: 'Two ways to multiply',
          n: 'Vectors multiply in two ways. Swing B round, from along A to opposite A. The dot product counts how much they agree: largest when parallel, zero at right angles, then negative. That gives work. The cross product measures the area they span: zero when parallel, largest at right angles. That gives torque, pointing out of the plane by the right hand rule.',
          items: [
            { t: 'arrow', x1: 260, y1: 430, x2: 500, y2: 430, col: 'gold', w: 4, at: 0 }, T(516, 430, '$\\vec A$', 'gold', 0),
            { t: 'arrow', x1: 260, y1: 430, x2: '260+170*cos' + SW, y2: '430-170*sin' + SW, col: 'blue', w: 4, at: 0 }, T(260, 236, '$\\vec B$ swings round', 'blue', 0, { al: 'c', px: 20 }),
            { t: 'path', pts: semi, col: 'rgba(140,200,255,.4)', dash: [4, 7], w: 1.6, at: 0 },
            bar('260+170*cos' + SW, '430-170*sin' + SW, '500+170*cos' + SW, '430-170*sin' + SW, 'dim', 2, 0), bar(500, 430, '500+170*cos' + SW, '430-170*sin' + SW, 'dim', 2, 0),
            bar(260, 455, '260+170*cos' + SW, 455, 'lime', 9, 0), T(260, 488, 'the part of $\\vec B$ along $\\vec A$', 'lime', 2, C),
            bar(690, 300, 890, 300, 'dim', 2, 0),
            bar(740, 300, 740, '300-130*cos' + SW, 'lime', 38, 0), bar(840, 300, 840, '300-130*sin' + SW, 'rose', 38, 0),
            T(740, 126, '$\\vec A\\cdot\\vec B$', 'lime', 0, C), T(840, 126, '$|\\vec A\\times\\vec B|$', 'rose', 0, C),
            T(912, 300, '$0$', 'dim', 0), T(790, 478, '$W = Fs\\cos\\theta$', 'lime', 3, C), T(790, 516, '$\\tau = rF\\sin\\theta$', 'rose', 5, C) ] },
        { k: 'q', q: 'The angle between $\\vec A = 2\\vec i + \\vec j - 2\\vec k$ and $\\vec B = -4\\vec i + 4\\vec j + 2\\vec k$ is closest to',
          qn: 'A has components two, one, minus two. B has components minus four, four, two. What is the angle between them?',
          o: ['$26^\\circ$', '$64^\\circ$', '$90^\\circ$', '$116^\\circ$'], c: 3, a: '$\\cos\\theta = \\dfrac{-8}{3\\times6}$, so $\\theta = 116^\\circ$',
          w: ['$\\vec A\\cdot\\vec B = -8 + 4 - 4 = -8$, $A = 3$, $B = 6$', 'A negative dot product means an angle over $90^\\circ$', 'B drops the minus sign; A uses the sine; C would need a dot product of zero'],
          an: 'One hundred and sixteen degrees. The dot product is minus eight, plus four, minus four: minus eight. The lengths are three and six. A negative cosine means more than ninety. B drops the sign. A uses the sine.' },
      ] },

      { t: 'Honest numbers', sub: 'How sure are you?', s: [
        { k: 'draw', h: 'Two ways to be wrong',
          n: "No measurement is exact, and there are two ways to miss. Here the shots are tight, but all off to one side. That's precise but not accurate: a systematic error, such as a scale that doesn't start at zero. Averaging won't help, because every shot has the same fault. Here the shots scatter around the centre. That's a random error, and averaging does help.",
          items: [
            ...ring(260, 270, 0), ...ring(690, 270, 0),
            ...shots(260, 270, [[52, -44], [60, -38], [47, -36], [56, -50], [63, -47], [50, -53]], 1),
            T(260, 436, 'precise, not accurate', 'gold2', 2, { al: 'c', px: 22 }), T(260, 474, 'systematic: find it, subtract it', 'dim', 3, C),
            { t: 'arrow', x1: 260, y1: 270, x2: 318, y2: 224, col: 'red', w: 3, at: 2.5 },
            ...shots(690, 270, [[-52, 20], [30, -50], [44, 38], [-28, -40], [6, 62], [-4, -12], [64, -8]], 4),
            T(690, 436, 'accurate, not precise', 'gold2', 5, { al: 'c', px: 22 }), T(690, 474, 'random: repeat and average', 'dim', 5, C) ] },
        { k: 'draw', h: 'Why percentages add',
          n: 'Now multiply two measurements, x and y. Their product is an area. Suppose x is really a bit bigger. You gain a strip, y times delta x. Suppose y is bigger too. You gain x times delta y. The little corner is tiny, so drop it. Divide by x y, and the rule falls out: fractional uncertainties add. So a square counts twice, a cube three times.',
          items: [
            { t: 'rect', x: 110, y: 180, w: 300, h: 230, col: 'ink', fill: 'rgba(232,189,98,.14)', at: 0 }, T(260, 295, '$z = xy$', 'gold', 1, { al: 'c', px: 26 }),
            T(260, 438, '$x$', 'ink', 0, { al: 'c', px: 22 }), T(92, 295, '$y$', 'ink', 0, { al: 'r', px: 22 }),
            { t: 'rect', x: 410, y: 180, w: 42, h: 230, col: 'rose', fill: 'rgba(246,165,138,.4)', at: 3 }, T(432, 438, '$\\Delta x$', 'rose', 2, C), T(466, 300, '$y\\,\\Delta x$', 'rose', 3),
            { t: 'rect', x: 110, y: 146, w: 300, h: 34, col: 'blue', fill: 'rgba(140,200,255,.4)', at: 5 }, T(98, 163, '$\\Delta y$', 'blue', 4, R), T(260, 124, '$x\\,\\Delta y$', 'blue', 5, C),
            { t: 'rect', x: 410, y: 146, w: 42, h: 34, col: 'dim', dash: [4, 4], at: 6 },
            T(590, 190, '$\\Delta z = y\\,\\Delta x + x\\,\\Delta y$', 'ink', 6, { px: 24 }),
            T(590, 290, '$\\dfrac{\\Delta z}{z} = \\dfrac{\\Delta x}{x} + \\dfrac{\\Delta y}{y}$', 'gold', 7, { px: 26 }),
            T(570, 400, '$z = x^n:\\ \\dfrac{\\Delta z}{z} = n\\,\\dfrac{\\Delta x}{x}$', 'gold', 8, { px: 24 }) ] },
        { k: 'tip', warn: true, h: 'The subtraction trap', wrong: '45.2 − 41.8 = 3.4, still good to 1%',
          p: 'For $x \\pm y$ the absolute uncertainties add: $(45.2\\pm0.5) - (41.8\\pm0.5) = 3.4\\pm1.0$. That is $30\\%$.',
          n: 'When you add or subtract, it is the absolute uncertainties that add, even for a subtraction. Here are two readings, each good to one percent. Is their difference good to one percent? No. Half a unit and half a unit make one whole unit, on an answer of three point four: thirty percent.', strikeAt: 2, pAt: 3 },
        { k: 'calc', h: 'g from a pendulum', q: 'A pendulum with $L = (0.800\\pm0.002)\\ \\text{m}$ makes $20$ swings in $(35.9\\pm0.2)\\ \\text{s}$. Find $g$ with its uncertainty.',
          qn: 'A pendulum, zero point eight zero zero metres long, give or take two millimetres, makes twenty swings in thirty five point nine seconds, give or take zero point two. Find g with its uncertainty.',
          fig: [
            bar(640, 130, 860, 130, 'dim', 5), { t: 'art', x: 750, y: 132, rot: '12*cos(3.5*t)', paths: bob(270, 18, 'rose') },
            T(880, 270, '$L$', 'blue', null, { px: 24 }), { t: 'brace', x1: 862, y1: 134, x2: 862, y2: 402 },
            T(750, 470, '$20T = 35.9\\ \\text{s}$', 'lime', null, { al: 'c', px: 22 }) ],
          steps: [
            { s: '$T = \\dfrac{35.9}{20} = 1.795\\ \\text{s}$', why: 'timing $20$ swings shares one stopwatch error among them', n: 'One swing takes one point seven nine five seconds. Timing twenty shares one stopwatch error among them all.' },
            { s: '$g = \\dfrac{4\\pi^2L}{T^2} = \\dfrac{39.48\\times0.800}{1.795^2} = 9.80\\ \\text{m s}^{-2}$', why: 'from $T = 2\\pi\\sqrt{L/g}$', n: 'Rearrange the period formula. So g is four pi squared L over T squared: nine point eight zero.' },
            { s: '$\\tfrac{\\Delta g}{g} = \\tfrac{\\Delta L}{L} + 2\\tfrac{\\Delta T}{T} = (0.25 + 1.11)\\% = 1.36\\%$', why: '$T$ is squared, so its percentage counts twice', n: 'Now the percentages. The length gives a quarter of a percent. The time gives zero point five six, counted twice because T is squared. Together, one point three six.' },
            { s: '$\\Delta g = 0.13$, so $g = (9.8\\pm0.1)\\ \\text{m s}^{-2}$', why: 'one significant figure, and the value to match', n: 'That is zero point one three on g. Round it to one figure, and match the value to it: nine point eight, plus or minus zero point one. The timing is the weak link, so time more swings.' } ] },
        { k: 'draw', h: 'Is the worst case too gloomy?',
          n: "We added those two percentages end to end: one point three six. That assumes both errors hit their worst together. Independent errors rarely do. So add them like vectors at right angles. Watch the small one turn, and use Pythagoras: one point one four percent. This is called adding in quadrature, and it's what Olympiad experiments expect.",
          items: [
            { t: 'arrow', x1: 110, y1: 200, x2: 665, y2: 200, col: 'lime', w: 5, at: 0 }, T(388, 230, '$1.11\\%$ from the time', 'lime', 0, C),
            { t: 'arrow', x1: 665, y1: 200, x2: 790, y2: 200, col: 'blue', w: 5, at: 0.4 }, T(728, 230, '$0.25\\%$', 'blue', 0.4, C),
            { t: 'brace', x1: 110, y1: 160, x2: 790, y2: 160, at: 0.6 }, T(450, 130, 'worst case: $1.36\\%$', 'ink', 0.6, { al: 'c', px: 22 }),
            { t: 'arrow', x1: 110, y1: 440, x2: 665, y2: 440, col: 'lime', w: 5, at: 3 }, T(388, 474, '$1.11\\%$', 'lime', 3, C),
            { t: 'arrow', x1: 665, y1: 440, x2: '665+125*cos(1.5708*' + step(3, 6) + ')', y2: '440-125*sin(1.5708*' + step(3, 6) + ')', col: 'blue', w: 5, at: 3 }, T(690, 380, '$0.25\\%$', 'blue', 4.8),
            { t: 'arrow', x1: 110, y1: 440, x2: 663, y2: 317, col: 'violet', w: 4, at: 4.5 },
            T(330, 322, '$\\sqrt{1.11^2 + 0.25^2} = 1.14\\%$', 'violet', 4.7, { al: 'c', px: 23 }) ] },
        { k: 'q', q: 'The density of a ball is found from its mass, known to $1\\%$, and its diameter, known to $2\\%$. The worst-case uncertainty in the density is',
          qn: 'You find the density of a ball from its mass, known to one percent, and its diameter, known to two percent. What is the worst-case uncertainty in the density?',
          o: ['$3\\%$', '$5\\%$', '$7\\%$', '$13\\%$'], c: 2, a: '$1\\% + 3\\times2\\% = 7\\%$',
          w: ['$\\rho = m/V$ with $V \\propto d^3$: the $2\\%$ counts three times', 'A forgets the cube; B subtracts because we divide, but uncertainties always add', 'D doubles $2\\%$ for the radius: halving $d$ halves $\\Delta d$ too, so the percentage stays'],
          an: 'Seven percent. The volume goes as the diameter cubed, so two percent becomes six, plus one for the mass. A forgets the cube. B subtracts because we are dividing, but uncertainties always add. D doubles for the radius, but halving a length leaves its percentage alone.' },
      ] },

      { t: 'The explosion, and the exam', sub: 'Everything at once', s: [
        { k: 'calc', h: 'The energy in the photograph', q: 'The radius $R$ of a fireball depends only on its energy $E$, the air density $\\rho = 1.2\\ \\text{kg m}^{-3}$ and the time $t$. At $t = 0.025\\ \\text{s}$, $R = 140\\ \\text{m}$. Estimate $E$, taking the constant to be $1$.',
          qn: 'A fireball has a radius that depends only on its energy, the density of the air, one point two, and the time. At zero point zero two five seconds it is one hundred and forty metres. Estimate the energy, taking the unknown constant as one.',
          fig: [
            { t: 'arrow', x1: 620, y1: 420, x2: 926, y2: 420, col: 'dim', w: 2 }, { t: 'arrow', x1: 620, y1: 420, x2: 620, y2: 158, col: 'dim', w: 2 },
            ...[20, 40, 60].map(v => T(GX(v), 438, `$${v}$`, 'dim', null, { al: 'c', px: 17 })), ...[100, 200].map(v => T(610, GY(v), `$${v}$`, 'dim', null, { al: 'r', px: 17 })),
            { t: 'path', pts: growth, col: 'gold', w: 3.4, dur: 2.5 },
            { t: 'line', x1: GX(25), y1: 420, x2: GX(25), y2: GY(140), col: 'dim', dash: [5, 5], w: 1.6 }, { t: 'line', x1: 620, y1: GY(140), x2: GX(25), y2: GY(140), col: 'dim', dash: [5, 5], w: 1.6 },
            { t: 'circle', x: GX(25), y: GY(140), r: 6, fill: 'rose', col: 'rose' },
            T(620, 138, '$R$ in metres', 'dim', null, { px: 18 }), T(735, 470, '$t$ in milliseconds', 'dim', null, { al: 'c', px: 18 }),
            T(800, 330, '$R \\propto t^{2/5}$', 'gold', null, { px: 22, step: 2 }) ],
          steps: [
            { s: '$R = kE^a\\rho^b t^c$, $[E] = \\mathrm{ML^2T^{-2}}$, $[\\rho] = \\mathrm{ML^{-3}}$', why: 'the left side is one length', n: 'Energy is mass, length squared, over time squared. Density is mass over length cubed.' },
            { s: 'M: $a + b = 0$,  L: $2a - 3b = 1$,  T: $-2a + c = 0$', why: 'one equation for each base dimension', n: 'No mass on the left, so a plus b is zero. One length, so two a minus three b is one. No time, so c is two a.' },
            { s: '$a = \\tfrac15,\\ b = -\\tfrac15,\\ c = \\tfrac25$:  $R = k\\left(\\dfrac{Et^2}{\\rho}\\right)^{1/5}$', why: 'put $b = -a$ into the length equation: $5a = 1$', n: 'Put b equal to minus a, and five a is one. So R is the fifth root of E t squared over rho. So the fireball grows fast, then slows.' },
            { s: '$E = \\dfrac{\\rho R^5}{t^2} = \\dfrac{1.2\\times140^5}{0.025^2} = 1.0\\times10^{14}\\ \\text{J}$', why: 'with $k = 1$', n: 'Turn it round: rho R to the five, over t squared. That gives one point zero times ten to the fourteen joules, or about twenty five thousand tonnes of TNT. The constant really is close to one, so the secret was out.' } ] },
        { k: 'tip', oly: true, h: 'When there are too many letters',
          p: 'Pi theorem: $n$ quantities built from $k$ base dimensions make $n - k$ dimensionless groups. Drag on a ball: $F, \\rho, v, r, \\eta$ give $5 - 3 = 2$: $\\dfrac{F}{\\rho v^2r^2}$ depends only on $\\dfrac{\\rho vr}{\\eta}$, the Reynolds number.',
          n: "What if there are more quantities than equations? Count them. Drag on a ball has five: force, density, speed, radius, viscosity. They use three base dimensions. Five minus three leaves two pure numbers, and one must be a function of the other. That's the Pi theorem. It's why a small model can stand in for a big aeroplane, if the Reynolds numbers match." },
        { k: 'xq', ctx: 'A small steel ball of radius $r$ falls at a steady speed $v$ through oil. The drag on it is $F = 6\\pi\\eta rv$. A student uses $\\eta = \\dfrac{2(\\rho_s - \\rho_o)gr^2}{9v}$ with $\\rho_s - \\rho_o = 6900\\ \\text{kg m}^{-3}$ (exact), $r = (2.00\\pm0.02)\\ \\text{mm}$ and $v = (0.040\\pm0.001)\\ \\text{m s}^{-1}$.',
          ctxn: 'A steel ball of radius r falls through oil at a steady speed v. The drag is six pi eta r v, where eta is the viscosity of the oil. The data and the formula for eta are on the board.',
          parts: [
            { q: 'Find the SI base units of $\\eta$.', qn: 'Find the base units of eta.', m: 2,
              a: ['M1 $\\eta = \\dfrac{F}{6\\pi rv}$, so the units are $\\dfrac{\\text{kg m s}^{-2}}{\\text{m}\\cdot\\text{m s}^{-1}}$', 'A1 $\\text{kg m}^{-1}\\,\\text{s}^{-1}$'],
              an: 'Make eta the subject, and put newtons in base units: one mark. The metres cancel to leave kilograms per metre per second.' },
            { q: 'Show that the student\'s formula is homogeneous, and explain why this does not prove it correct.', qn: 'Show that the formula for eta is homogeneous, and say why that does not prove it correct.', m: 3,
              a: ['M1 Right side: $\\dfrac{(\\text{kg m}^{-3})(\\text{m s}^{-2})(\\text{m}^2)}{\\text{m s}^{-1}}$', 'A1 $= \\text{kg m}^{-1}\\,\\text{s}^{-1}$, the same as $\\eta$', 'B1 The number $\\tfrac29$ has no units, so a wrong number would also pass'],
              w: 'Saying only "there may be a mistake" does not earn the B1: name the pure number.',
              an: 'Put in the units of density, g, radius squared and speed. They reduce to the units of eta. Then the last mark: two ninths is a pure number, so a wrong number would pass as well.' },
            { q: 'Calculate $\\eta$ with its worst-case uncertainty. ($g = 9.81\\ \\text{m s}^{-2}$)', qn: 'Calculate eta, with its worst-case uncertainty.', m: 4,
              a: ['M1 $\\eta = \\dfrac{2(6900)(9.81)(2.00\\times10^{-3})^2}{9(0.040)}$', 'A1 $\\eta = 1.50\\ \\text{kg m}^{-1}\\,\\text{s}^{-1}$', 'M1 $\\dfrac{\\Delta\\eta}{\\eta} = 2(1.0\\%) + 2.5\\% = 4.5\\%$', 'A1 $\\eta = (1.50\\pm0.07)\\ \\text{kg m}^{-1}\\,\\text{s}^{-1}$'],
              w: 'Leaving $r$ in millimetres makes $\\eta$ a million times too big.',
              an: 'With the radius in metres, eta is one point five zero. The radius is good to one percent, and squared. The speed is good to two and a half. That makes four and a half percent, or zero point zero seven.' } ] },
        { k: 'sum', p: ['Units multiply like algebra; a prefix takes the power too: $1\\,\\text{cm}^3 = 10^{-6}\\,\\text{m}^3$', 'Every term has the same dimensions; failing proves wrong, passing proves nothing', 'Match powers of M, L and T to predict a formula, up to a pure number', 'Vectors: $|A - B| \\le R \\le A + B$; dot $= AB\\cos\\theta$, cross $= AB\\sin\\theta$', 'Sums: absolute uncertainties add. Products: percentages add, times the power'],
          n: "Units multiply like algebra, powers and prefixes together. Terms must match, and matching the powers predicts a formula, all but its number. Vectors add tip to tail. And uncertainties add: absolute ones in a sum, percentages in a product. The lectures go on to Planck units and errors from graphs." },
      ] },
    ],
  });
})();
