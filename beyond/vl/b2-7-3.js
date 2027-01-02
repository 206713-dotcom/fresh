// BPhO Round 2, 7.3: Nuclear energy. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: charge and its energy rose, surface blue, strong force and binding lime, energy set free gold, neutrons ink, neutrinos violet.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(1), f3 = x => +x.toFixed(4);
  const loop = T => `(t-${T}*floor(t/${T}))`, pos = s => `((${s}+abs(${s}))/2)`, upto = (u, m) => `((${u}+${m}-abs(${u}-${m}))/2)`;
  // binding per nucleon, built up from its parts
  const GX = A => 110 + A * 2.1, GY = v => 460 - v * 19, As = [6, 8, 10, 13, 17, 22, 30, 40, 52, 65, 80, 100, 120, 140, 160, 180, 200, 220, 240];
  const Z = A => A / (1.98 + .0155 * A ** (2 / 3)), surf = A => 15.8 - 17.8 * A ** (-1 / 3), all = A => surf(A) - .72 * Z(A) ** 2 / A ** (4 / 3) - 23.7 * (A - 2 * Z(A)) ** 2 / A ** 2;
  const curve = f => As.map(A => [f1(GX(A)), f1(GY(f(A)))]);
  // a drop that splits: two balls that start as one
  const sp = upto(`(26*${pos(`(${loop(7)}-2)`)}^2)`, 160), drop = (x, y, r, it = {}) => [-1, 1].map(s => ({ t: 'circle', x: `${x}+${s}*${sp}`, y, r: `${f1(r * .794)}+${f1(r * .206)}*exp(-0.05*${sp})`, fill: 'rose', col: 'rose', w: 1, dur: .1, ...it }));
  // the electric barrier: height at distance x
  const B0 = 150, bar = x => 470 - 300 / (1 + (x - B0) / 42), barS = X => `470-300/(1+(${X}-${B0})/42)`, bx = `(405+380*abs(cos(0.55*t)))`;
  // a neutron hits a nucleus: speeds after a head-on hit
  const hit = (y, A, R, col, name, it) => { const u = loop(4), v = 170, x0 = 90, x1 = 330, T = (x1 - R - 11 - x0) / v, a = upto(u, f3(T)), b = upto(pos(`(${u}-${f3(T)})`), 1.1); return [{ t: 'circle', x: `${x1}+${f1(v * 2 / (A + 1))}*${b}`, y, r: R, col, w: 3, fill: 'rgba(246,165,138,.2)', dur: .1, ...it }, { t: 'circle', x: `${x0}+${v}*${a}-${f1(v * (A - 1) / (A + 1))}*${b}`, y, r: 10, fill: 'ink', col: 'ink', dur: .1, ...it }, { t: 'text', x: 60, y: y - 52, s: name, px: 20, col, ...it }]; };

  BVL.add('b2-7-3', {
    title: 'Nuclear energy: why the Sun burns so slowly',
    intro: 'Kilogram for kilogram you are hotter stuff than the Sun. Where nuclear energy comes from, why fusion is so hard, how many neutrinos cross your thumb, and how anyone can steer a chain reaction.',
    chapters: [
      { t: 'You beat the Sun', sub: 'Per kilogram, that is', s: [
        { k: 'draw', h: 'Heat given out by each kilogram',
          n: "Here's a fact that sounds wrong. Take one kilogram of the Sun and one kilogram of you. Which gives out more heat? You do. About seven thousand times more. The Sun makes a fifth of a milliwatt for each kilogram. You make more than one watt, just sitting there. The Sun wins because it's enormous, and because it never stops for lunch. It's been burning for four and a half billion years. So why is the strongest fire we know so slow?",
          items: [
            { t: 'circle', x: 240, y: 290, r: '128+2*sin(1.6*t)', col: 'gold', fill: 'rgba(236,190,90,.8)', w: 4, at: 0 }, { t: 'text', x: 240, y: 450, s: 'the Sun', al: 'c', px: 22, col: 'gold', at: 0 }, { t: 'person', x: 650, y: 275, s: 1.6, col: 'blue', at: 1 }, { t: 'text', x: 650, y: 450, s: 'you', al: 'c', px: 22, col: 'blue', at: 1 },
            { t: 'text', x: 240, y: 500, s: '$0.0002\\,\\text{W kg}^{-1}$', al: 'c', px: 26, col: 'gold', at: 5 }, { t: 'text', x: 650, y: 500, s: '$1.4\\,\\text{W kg}^{-1}$', al: 'c', px: 26, col: 'blue', at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .5, 1, 1.5, 1.9],
          p: ['Say why the binding curve has its hump', 'Get fission energy from charge and surface', 'Estimate a temperature for fusion', 'Count neutrinos', 'Steer a chain, slow a neutron, cook a foil'],
          n: "By the end you'll have the answer, and you'll have counted the Sun's neutrinos on your own thumb. Everything here is an account: what comes in, what has to be paid, and what stands in the way." } ] },

      { t: 'A hump made of three ideas', sub: 'The binding curve, from scratch', s: [
        { k: 'draw', h: 'Build the curve yourself',
          n: "Everyone knows this curve. Few people can say why it's there. Start here. The strong force only reaches the next nucleon, so each one is bound to its neighbours and nobody else. That alone gives a flat line: the same for everyone. But the ones on the surface have fewer neighbours. In a small nucleus, nearly everybody's on the surface, so small ones lose a lot. Now the protons. They repel, and that force reaches right across. So big ones lose a lot. What's left is a hump, near iron.",
          items: [
            { t: 'arrow', x1: 110, y1: 460, x2: 660, y2: 460, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 110, y1: 460, x2: 110, y2: 116, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 124, y: 116, s: 'binding of each nucleon / MeV', px: 18, col: 'dim', at: 0 }, { t: 'text', x: 660, y: 510, s: 'nucleons $A$', al: 'r', px: 18, col: 'dim', at: 0 }, ...[5, 10, 15].map(v => ({ t: 'text', x: 98, y: GY(v), s: `$${v}$`, al: 'r', px: 17, col: 'dim', at: 0 })), ...[50, 100, 150, 200].map(v => ({ t: 'text', x: GX(v), y: 478, s: `$${v}$`, al: 'c', px: 17, col: 'dim', at: 0 })),
            { t: 'line', x1: 112, y1: GY(15.8), x2: 620, y2: GY(15.8), col: 'lime', w: 3, at: 4 }, { t: 'text', x: 648, y: GY(15.8), s: 'neighbours: $+15.8$', px: 20, col: 'lime', at: 4 },
            { t: 'path', pts: curve(surf), col: 'blue', w: 3, at: 6, dur: 1.6 }, { t: 'text', x: 648, y: GY(12.9), s: 'surface: $-17.8/A^{1/3}$', px: 20, col: 'blue', at: 5 },
            { t: 'path', pts: curve(all), col: 'gold', w: 4.4, at: 9, dur: 1.8 }, { t: 'text', x: 648, y: GY(7.4), s: 'charge: $-0.72\\,Z^2/A^{4/3}$', px: 20, col: 'rose', at: 7 },
            { t: 'circle', x: GX(58), y: f1(GY(all(58))), r: 8, fill: 'gold', col: 'gold', at: 10 }, { t: 'text', x: GX(58), y: f1(GY(all(58)) + 34), s: 'iron: $8.8$', al: 'c', px: 20, col: 'gold', at: 10 } ] },
        { k: 'draw', h: 'The price of a ball of charge',
          n: "How big is the charge bill? Build the ball, layer by layer. The charge that's already there acts as if it sat at the centre. Bring the next thin layer in from far away, against that push. The bigger the ball gets, the harder each layer is to bring. Add up all the layers, and you get three fifths of Q squared, over four pi epsilon nought R.",
          items: [
            { t: 'circle', x: 250, y: 300, r: `24+96*(${upto(loop(8), 6)}/6)`, fill: 'rgba(246,165,138,.4)', col: 'rose', w: 2, at: 1, dur: .1 }, { t: 'circle', x: 250, y: 300, r: `24+96*(${upto(loop(8), 6)}/6)+52*abs(cos(2.6*${upto(loop(8), 6)}))`, col: 'gold', w: 2.4, dash: [6, 6], at: 3, dur: .1 }, { t: 'text', x: 250, y: 304, s: '$q$', al: 'c', px: 26, at: 2 }, { t: 'text', x: 250, y: 494, s: 'next layer: $dq$', al: 'c', px: 20, col: 'gold', at: 3 },
            { t: 'text', x: 700, y: 158, s: '$dW = \\dfrac{q\\,dq}{4\\pi\\varepsilon_0r}$', al: 'c', px: 24, at: 3.4 }, { t: 'text', x: 700, y: 254, s: '$q = Q\\,\\dfrac{r^3}{R^3}$', al: 'c', px: 24, at: 4 }, { t: 'text', x: 700, y: 370, s: '$E_C = \\dfrac35\\,\\dfrac{Q^2}{4\\pi\\varepsilon_0R}$', al: 'c', px: 30, col: 'rose', at: 5.3 }, { t: 'text', x: 700, y: 480, s: '$= 0.72\\,\\dfrac{Z^2}{A^{1/3}}\\,\\text{MeV}$', al: 'c', px: 24, col: 'rose', at: 5.8 } ] },
        { k: 'q', q: 'One nucleus has twice the protons and twice the nucleons of another. Its electric energy is larger by a factor of',
          qn: 'One nucleus has twice the protons, and twice the nucleons, of another. How many times larger is its electric energy?',
          o: ['$2$', '$4$', '$3.2$', '$5.0$'], c: 2, a: '$4\\div2^{1/3} = 3.2$',
          fig: [ { t: 'circle', x: 660, y: 320, r: 62, col: 'rose', fill: 'rgba(246,165,138,.3)' }, { t: 'text', x: 660, y: 320, s: '$Z,\\ A$', al: 'c', px: 20 }, { t: 'circle', x: 842, y: 320, r: 78, col: 'rose', fill: 'rgba(246,165,138,.3)' }, { t: 'text', x: 842, y: 320, s: '$2Z,\\ 2A$', al: 'c', px: 20 } ],
          w: ['$Z^2$ gives $4$', 'The ball is bigger: $R\\propto A^{1/3}$, so divide by $1.26$', '$4$ forgets the radius'],
          an: 'Three point two. Twice the charge, squared, is four. But the ball is a bit bigger, so divide by the cube root of two.' } ] },

      { t: 'Splitting a drop', sub: 'Fission from two terms', s: [
        { k: 'draw', h: 'What fission gains, and what it pays',
          n: "Now split a uranium nucleus into two equal drops. Same number of nucleons, so the neighbour term doesn't change. Forget it. But the protons are now in two smaller groups, so they push each other less. That sets energy free. And two small drops have more skin than one big one. That costs energy. Which wins?",
          items: [
            ...drop(300, 290, 95, { at: 0 }),
            { t: 'text', x: 740, y: 170, s: 'neighbours: no change', al: 'c', px: 22, col: 'lime', at: 1 }, { t: 'text', x: 740, y: 250, s: 'charge: pays back', al: 'c', px: 22, col: 'rose', at: 3 }, { t: 'text', x: 740, y: 290, s: '$E_C\\to2^{-2/3}E_C$', al: 'c', px: 26, col: 'rose', at: 4 }, { t: 'text', x: 740, y: 370, s: 'surface: costs', al: 'c', px: 22, col: 'blue', at: 5 }, { t: 'text', x: 740, y: 410, s: '$E_S\\to2^{1/3}E_S$', al: 'c', px: 26, col: 'blue', at: 6 } ] },
        { k: 'calc', h: 'The energy of a splitting nucleus', q: 'For uranium-236: $E_C = 0.72\\dfrac{Z^2}{A^{1/3}} = 986\\,\\text{MeV}$ and $E_S = 17.8A^{2/3} = 680\\,\\text{MeV}$. Find the energy released when it splits into two halves.',
          qn: 'For uranium two hundred and thirty six, the electric energy is nine hundred and eighty six megaelectronvolts, and the surface energy is six hundred and eighty. Split it in half. How much energy comes out?',
          fig: [ { t: 'chart', x: 600, y: 180, w: 320, h: 240, vals: [986, 680], to: [621, 857], toAt: 0, labels: ['charge', 'surface'], cols: ['rose', 'blue'], max: 1050, step: 1 } ],
          steps: [
            { s: 'Each half: $\\dfrac{(1/2)^2}{(1/2)^{1/3}}$ of $E_C$', why: 'half the protons, squared; smaller radius', n: 'Each half has a quarter of Z squared, in a slightly smaller ball.' },
            { s: 'Together $2^{-2/3} = 0.63$: gain $0.37\\times986 = 365$', why: 'two halves', n: 'Two halves make nought point six three of what we had. So thirty seven per cent is set free: three hundred and sixty five.' },
            { s: 'Surface: $2\\times(1/2)^{2/3} = 1.26$: pay $0.26\\times680 = 177$', why: 'area goes as $A^{2/3}$', n: 'The surface grows by twenty six per cent. That costs one hundred and seventy seven.' },
            { s: 'Released: $365-177 = 188\\,\\text{MeV}$', why: 'the accepted value is about $200$', n: "So one hundred and eighty eight comes out. The accepted value's about two hundred. We got that from electricity and skin. So called nuclear energy, in fission, is electric energy that's been locked up." } ] } ] },

      { t: 'Too cold to burn', sub: 'Why fusion is hard', s: [
        { k: 'draw', h: 'The hill between two protons',
          n: "Fusion goes up the other side of the hump. But to join, two protons have to touch, and they hate that. Here's the hill, with the drop where the strong force takes hold. Its top is at nought point seven megaelectronvolts. A proton in the Sun has a few thousandths of that. It rolls up a little way, and back down it goes. By classical physics, the Sun shouldn't shine. But a proton's a wave. Now and then it turns up on the inside.",
          items: [
            { t: 'arrow', x1: 90, y1: 480, x2: 880, y2: 480, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 90, y1: 480, x2: 90, y2: 116, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 104, y: 118, s: 'energy', px: 18, col: 'dim', at: 0 }, { t: 'text', x: 880, y: 508, s: 'distance between the protons', al: 'r', px: 18, col: 'dim', at: 0 },
            { t: 'path', pts: [[92, 472], [B0, 472]].concat(Array.from({ length: 73 }, (_, i) => [B0 + i * 10, f1(bar(B0 + i * 10))])), col: 'rose', w: 3.4, at: 2, dur: 1.8 }, { t: 'text', x: 172, y: 172, s: '$0.72\\,\\text{MeV}$', px: 22, col: 'rose', at: 3 },
            { t: 'mover', x: bx, y: `${barS(bx)}-11`, r: 11, col: 'gold', at: 4 }, { t: 'text', x: 640, y: 388, s: 'the Sun: a few keV', al: 'c', px: 20, col: 'gold', at: 4 }, { t: 'text', x: 640, y: 180, s: 'not to scale: really the ball', al: 'c', px: 18, col: 'dim', at: 4.4 }, { t: 'text', x: 640, y: 206, s: 'is almost on the floor', al: 'c', px: 18, col: 'dim', at: 4.4 },
            { t: 'line', x1: 392, y1: 412, x2: 168, y2: 412, col: 'violet', w: 2.4, dash: [7, 7], at: 8 }, { t: 'mover', x: `392-262*(${upto(loop(4), 2)}/2)`, y: 412, r: 9, col: 'violet', at: 8 }, { t: 'text', x: 285, y: 440, s: 'tunnels', al: 'c', px: 20, col: 'violet', at: 8 } ] },
        { k: 'calc', h: 'Two temperatures for one fire', q: 'Estimate the temperature for protons to fuse (a) over the barrier of $0.72\\,\\text{MeV}$, (b) as waves, if they need only come to $r = \\lambda$. Use $C = \\dfrac{e^2}{4\\pi\\varepsilon_0} = 2.3\\times10^{-28}\\,\\text{J m}$.',
          qn: 'Estimate the temperature for protons to fuse. First, if they have to go over the top. Then as waves, if they only need to come within one wavelength.',
          fig: [ { t: 'mover', x: '640+70*abs(cos(1.1*t))-20', y: 300, r: 16, col: 'rose' }, { t: 'mover', x: '860-70*abs(cos(1.1*t))+20', y: 300, r: 16, col: 'rose' }, { t: 'text', x: 750, y: 372, s: 'each: $\\tfrac32kT$', al: 'c', px: 22, col: 'gold' } ],
          steps: [
            { s: '(a) $2\\times\\tfrac32kT = 0.72\\,\\text{MeV}$', why: 'two protons bring energy', n: 'Each proton brings three halves k T. Two of them have to make the top of the hill.' },
            { s: '$T = 2.8\\times10^9\\,\\text{K}$', why: 'the Sun\'s centre: $1.5\\times10^7\\,\\text{K}$', n: 'Nearly three billion kelvin. The centre of the Sun has fifteen million. Nearly two hundred times too cold.' },
            { s: '(b) $\\dfrac{p^2}{m_p} = \\dfrac C\\lambda = \\dfrac{Cp}h$', why: 'both move: reduced mass $\\tfrac12m_p$', n: 'Now as waves. Energy of the pair, p squared over m. Put it equal to C over lambda, and write lambda as h over p.' },
            { s: '$K = \\dfrac{m_pC^2}{h^2} = 1.3\\,\\text{keV}$', why: 'solve for $p$, put it back', n: 'One p cancels. The energy is m C squared over h squared. Just over one kiloelectronvolt.' },
            { s: '$T = \\dfrac{2K}{3k}\\approx1\\times10^7\\,\\text{K}$', why: 'an estimate: the factor in front is a choice', n: "Ten million kelvin. And there's the Sun. Don't trust the factor in front, but the message is clear: it shines because protons are waves." } ] },
        { k: 'eq', h: 'The slowest step of all', lines: ['\\text{p}+\\text{p}\\to{}^2\\text{H}+\\text{e}^++\\nu', '4\\,{}^1\\text{H}\\to{}^4\\text{He}+2\\nu+26.7\\,\\text{MeV}'], at: [1, 5], note: 'The first line needs the weak force. A proton in the core waits for billions of years.',
          n: "There's one more brake. Two protons don't stick. In the instant they meet, one of them has to turn into a neutron. That's the work of the weak force, and it hardly ever happens. An average proton waits for billions of years. Add up the whole chain, and four protons make one helium. That's why each kilogram is so lazy, and why the Sun's still here." },
        { k: 'q', q: 'On Earth we use $\\text{D}+\\text{T}\\to{}^4\\text{He}+\\text{n}$, which gives $17.6\\,\\text{MeV}$. The two start almost at rest. How much goes to the neutron?',
          qn: 'On Earth we use deuterium and tritium, which already have their neutrons. They make helium and a neutron, with seventeen point six megaelectronvolts to share. How much does the neutron get?',
          o: ['$3.5\\,\\text{MeV}$', '$14.1\\,\\text{MeV}$', '$8.8\\,\\text{MeV}$', '$17.6\\,\\text{MeV}$'], c: 1, a: '$\\tfrac45\\times17.6 = 14.1\\,\\text{MeV}$',
          fig: [ { t: 'circle', x: `742-20*${loop(1.9)}`, y: 320, r: 30, col: 'lime', fill: 'rgba(200,220,140,.25)', dur: .1 }, { t: 'circle', x: `760+80*${loop(1.9)}`, y: 320, r: 12, col: 'ink', fill: 'ink', dur: .1 }, { t: 'text', x: 690, y: 400, s: 'helium', al: 'c', px: 20, col: 'lime' }, { t: 'text', x: 860, y: 400, s: 'neutron', al: 'c', px: 20 } ],
          w: ['Equal momenta: $K = p^2/2m$', 'Masses $4:1$, so energies $1:4$', '$3.5$ is what the helium keeps'],
          an: 'Fourteen point one. Equal momenta, so the light one takes four fifths. Those neutrons fly out through the walls, and their heat is what a power station would use.' } ] },

      { t: 'Neutrinos through your thumb', sub: 'An account with a sphere at the end', s: [
        { k: 'draw', h: 'They go straight through everything',
          n: "Every helium made sends out two neutrinos. They fly straight out of the Sun as if it weren't there. Eight minutes later they reach the Earth, and go through that too. So at night, they come up through your bed. How many? You don't need to know a thing about the inside of the Sun. Just its brightness, and the energy of one reaction.",
          items: [
            { t: 'circle', x: 190, y: 310, r: 100, col: 'gold', fill: 'rgba(232,189,98,.5)', w: 4, at: 0 }, { t: 'circle', x: 190, y: 310, r: 24, col: 'gold', fill: 'rgba(232,189,98,.5)', at: 0 },
            ...[-.26, -.13, 0, .13, .26, .9, -.9, 1.8, -1.8, 2.7, -2.7].map((a, i) => ({ t: 'flow', pts: [[f1(190 + 20 * Math.cos(a)), f1(310 + 20 * Math.sin(a))], [f1(190 + (i < 5 ? 690 : 170) * Math.cos(a)), f1(310 + (i < 5 ? 690 : 170) * Math.sin(a))]], speed: 150, n: i < 5 ? 12 : 3, col: 'violet', r: 3.4, at: i < 5 ? 1 : .6 })),
            { t: 'circle', x: 750, y: 310, r: 46, col: 'blue', fill: 'rgba(143,184,222,.3)', w: 3, at: 2 }, { t: 'text', x: 750, y: 422, s: 'Earth', al: 'c', px: 20, col: 'blue', at: 2 }, { t: 'text', x: 420, y: 488, s: '$\\text{flux} = \\dfrac{2}{26.7\\,\\text{MeV}}\\times\\dfrac{L}{4\\pi d^2}$', al: 'c', px: 26, at: 5 } ] },
        { k: 'calc', h: 'Count them', q: 'The Sun gives $3.83\\times10^{26}\\,\\text{W}$, with $26.7\\,\\text{MeV}$ and two neutrinos for each helium. It is $1.50\\times10^{11}\\,\\text{m}$ away. Find the neutrinos through each $\\text{cm}^2$ each second.',
          qn: 'Each helium gives twenty six point seven megaelectronvolts and two neutrinos. How many neutrinos go through each square centimetre here, every second?',
          fig: [ { t: 'circle', x: 750, y: 310, r: 26, col: 'gold', fill: 'rgba(232,189,98,.5)' }, { t: 'circle', x: 750, y: 310, r: '30+125*(t/3-floor(t/3))', col: 'violet', w: 2.6 }, { t: 'circle', x: 750, y: 310, r: 155, col: 'dim', dash: [6, 7] }, { t: 'line', x1: 750, y1: 310, x2: 750, y2: 155, col: 'blue', step: 2 }, { t: 'text', x: 762, y: 210, s: '$d$', col: 'blue', px: 22, step: 2 }, { t: 'circle', x: 750, y: 155, r: 8, fill: 'blue', col: 'blue' } ],
          steps: [
            { s: '$26.7\\,\\text{MeV} = 4.28\\times10^{-12}\\,\\text{J}$', why: 'joules, because $L$ is in watts', n: 'First into joules. Four point two eight, times ten to the minus twelve.' },
            { s: '$\\dfrac{L}{E} = 8.9\\times10^{37}$ each second; $\\nu$: $1.8\\times10^{38}$', why: 'two for each helium', n: 'Brightness over energy gives the number of heliums each second. Double it, for the neutrinos.' },
            { s: '$\\div\\,4\\pi d^2$: $\\;6.3\\times10^{14}\\,\\text{m}^{-2}\\,\\text{s}^{-1}$', why: 'spread over a sphere', n: 'Spread them over a sphere that reaches to the Earth. Six point three times ten to the fourteen for each square metre.' },
            { s: '$6.3\\times10^{10}$ through each $\\text{cm}^2$', why: '$1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2$', n: 'Sixty three billion through your thumbnail. Every second. Did you feel anything?' } ] },
        { k: 'q', q: 'Suppose each helium gave half as much energy, still with two neutrinos, and the Sun were just as bright. The neutrino flux would be',
          qn: 'Suppose each helium gave only half the energy, still with two neutrinos, and the Sun was just as bright. What happens to the neutrino flux?',
          o: ['it doubles', 'it halves', 'it stays the same', 'it is four times as large'], c: 0, a: 'It doubles',
          w: ['Same power, half the energy each: twice as many reactions', 'Each still sends two neutrinos'],
          an: 'It doubles. The same power from smaller packets needs twice as many of them.' } ] },

      { t: 'How to steer a chain', sub: 'And why it is possible', s: [
        { k: 'draw', h: 'One goes on',
          n: "A neutron splits a nucleus. Out come two or three more. Some leak out. Some get swallowed. In a steady reactor, on average exactly one goes on to split another. That number is called k. If k is one, the power stays where it is, high or low. Now the frightening part. One generation takes about a ten thousandth of a second. Make k just one thousandth too big, and in a single second the power grows by a factor of twenty two thousand.",
          items: [
            ...[0, 1, 2, 3].flatMap(i => [ { t: 'circle', x: 150 + i * 190, y: 250, r: 27, col: 'rose', fill: 'rgba(246,165,138,.35)', w: 3, at: i < 1 ? 0 : 3 + i * .3 }, { t: 'arrow', x1: 183 + i * 190, y1: 250, x2: 305 + i * 190, y2: 250, col: 'gold', w: 3.4, at: 1 + i * .5 }, { t: 'arrow', x1: 176 + i * 190, y1: 230, x2: 236 + i * 190, y2: 166, col: 'dim', w: 2.2, at: 2 }, ...(i % 2 ? [] : [{ t: 'arrow', x1: 176 + i * 190, y1: 270, x2: 236 + i * 190, y2: 332, col: 'dim', w: 2.2, at: 3 }]) ]).filter(q => !(q.t === 'arrow' && q.x2 > 890)), { t: 'flow', pts: [[60, 250], [880, 250]], speed: 120, n: 5, col: 'gold', r: 6, at: 4 }, { t: 'text', x: 250, y: 140, s: 'leaks out', px: 19, col: 'dim', at: 2 }, { t: 'text', x: 246, y: 350, s: 'swallowed', px: 19, col: 'dim', at: 3 },
            { t: 'text', x: 250, y: 440, s: '$k = 1$: steady', al: 'c', px: 26, col: 'gold', at: 5 }, { t: 'text', x: 650, y: 424, s: '$k = 1.001,\\ \\tau = 10^{-4}\\,\\text{s}$', al: 'c', px: 22, at: 9 }, { t: 'text', x: 650, y: 474, s: '$e^{(k-1)t/\\tau} = e^{10} = 22\\,000$', al: 'c', px: 24, col: 'red', at: 9.6 } ] },
        { k: 'eq', h: 'Saved by the late ones', lines: ['0.65\\%\\text{ of the neutrons come about } 13\\,\\text{s late}', '\\bar\\tau\\approx0.0065\\times13\\,\\text{s} = 0.08\\,\\text{s}', '\\frac{k-1}{\\bar\\tau} = \\frac{0.001}{0.08}\\approx1\\%\\text{ each second}'], box: 2, at: [1, 3, 4], note: 'It works only while the chain needs the late ones: $k-1<0.0065$.',
          n: "So how does anyone control that? Because a few neutrons are late. About six or seven in every thousand aren't thrown out in the split. They come from the pieces, some thirteen seconds later. That tiny group drags the average generation up to nearly a tenth of a second. Now the power grows by one per cent each second, and you've got time to move a rod. Every reactor on Earth depends on them." },
        { k: 'tip', warn: true, h: 'What $k$ does not tell you', wrong: '$k = 1$ means the reactor is running at low power.',
          p: '$k$ says how the power changes, not how big it is. Full power, held steady: $k = 1$. Almost off, held steady: $k = 1$.', strikeAt: 1,
          n: "Is k equals one a sleepy reactor? No. It means steady. Full blast and steady is one. Nearly off and steady is also one. To change the power, you move k a little, then bring it back." } ] },

      { t: 'Slow them down, cook a foil', sub: 'Two uses for a neutron', s: [
        { k: 'draw', h: 'What is best to bounce off?',
          n: "Slow neutrons split uranium much better than fast ones. So how do you slow one? Let it bounce. Off a hydrogen nucleus, it's like one billiard ball hitting another: head on, the neutron stops dead. Off carbon, it bounces back and keeps seventy two per cent of its energy. Off uranium it would keep nearly all. So use something light. On average, you keep half way between that and everything.",
          items: [
            ...hit(200, 1, 14, 'rose', 'hydrogen: keeps $0$', { at: 2 }), ...hit(350, 12, 34, 'blue', 'carbon: keeps $0.72$', { at: 3 }), { t: 'line', x1: 50, y1: 268, x2: 540, y2: 268, col: 'grid', w: 2, at: 2 },
            { t: 'text', x: 760, y: 190, s: 'head-on: $\\left(\\dfrac{A-1}{A+1}\\right)^2$', al: 'c', px: 24, at: 4 }, { t: 'text', x: 760, y: 310, s: 'mean: $f = \\dfrac{A^2+1}{(A+1)^2}$', al: 'c', px: 24, col: 'gold', at: 6 } ] },
        { k: 'q', q: 'In carbon a collision leaves, on average, $f = 0.86$ of the energy. About how many collisions take a neutron from $2\\,\\text{MeV}$ to $0.025\\,\\text{eV}$, a factor of $8\\times10^7$?',
          qn: 'In carbon, each bounce keeps eighty six per cent on average. The energy has to fall by a factor of eighty million. About how many bounces?',
          o: ['$12$', '$26$', '$1200$', '$120$'], c: 3, a: '$n = \\dfrac{\\ln(8\\times10^7)}{\\ln(1/0.86)}\\approx120$',
          fig: [ { t: 'graph', x: 620, y: 180, w: 290, h: 240, xr: [0, 130], yr: [0, 8.4], fns: [{ f: '7.9-0.0655*x', col: 'gold' }], xt: [[50, '50'], [100, '100']] }, { t: 'text', x: 600, y: 146, s: '$\\log_{10}$(energy)', px: 18, col: 'dim' }, { t: 'text', x: 912, y: 462, s: 'collisions', al: 'r', px: 18, col: 'dim' } ],
          w: ['$0.86^n = \\dfrac1{8\\times10^7}$: take logs', '$18.2\\div0.15\\approx120$', '$26$ is the answer for hydrogen'],
          an: 'About a hundred and twenty. Equal factors, so take logs. Hydrogen would need only twenty six, but it swallows a few neutrons on the way. Carbon takes longer, and hardly eats any.' },
        { k: 'draw', h: 'Cooking a foil',
          n: "Put a gold foil in the neutrons. New radioactive nuclei appear at a steady rate, P. At first hardly any decay. As they pile up, more decay, until as many go as come. So the activity climbs to P and stops. After one half life you're half way. After two, three quarters. Take the foil out, and it falls in the ordinary way. So if somebody offers you ten half lives in the beam, save your money.",
          items: [
            { t: 'graph', x: 130, y: 140, w: 700, h: 320, xr: [0, 7.6], yr: [0, 1.12], fns: [{ f: '1', col: 'dim', dash: [7, 7], w: 2 }], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6'], [7, '7']], yt: [[.5, '½'], [.75, '¾'], [1, 'P']], at: 1 }, { t: 'text', x: 146, y: 118, s: 'activity', px: 18, col: 'dim', at: 1 }, { t: 'text', x: 830, y: 500, s: 'time / half-lives', al: 'r', px: 18, col: 'dim', at: 1 },
            { t: 'graph', x: 130, y: 140, w: 700, h: 320, xr: [0, 7.6], yr: [0, 1.12], fns: [{ f: '1-2^(-x)', a: 0, b: 4, col: 'gold', w: 4 }], trace: { x: `4*(${upto(loop(7), 5)}/5)` }, guides: [{ x: 1, y1: .5 }, { y: .5, x1: 1 }, { x: 2, y1: .75 }, { y: .75, x1: 2 }], at: 3, dur: 2.4 }, { t: 'text', x: 350, y: 330, s: '$P\\left(1-2^{-t/T}\\right)$', px: 24, col: 'gold', at: 4 },
            { t: 'graph', x: 130, y: 140, w: 700, h: 320, xr: [0, 7.6], yr: [0, 1.12], fns: [{ f: '0.9375*2^(-(x-4))', a: 4, b: 7.5, col: 'rose', w: 4 }], at: 7, dur: 1.6 }, { t: 'text', x: 620, y: 250, s: 'out of the beam', px: 20, col: 'rose', at: 7 } ] },
        { k: 'q', q: 'One foil stays in the beam for one half-life, another for two. The activity of the second, compared with the first, is',
          qn: 'One foil stays in for one half life, and another for two. How many times more active is the second one?',
          o: ['$2$', '$1.5$', '$4$', '$1.25$'], c: 1, a: '$\\tfrac34\\div\\tfrac12 = 1.5$',
          w: ['One half-life: half of the limit', 'Two: three quarters', 'Twice the beam time did not buy twice the activity'],
          an: 'One and a half times. Three quarters, against a half.' } ] },

      { t: 'Where it all ends', sub: 'And how to collect the marks', s: [
        { k: 'tip', oly: true, h: 'Why are there only about a hundred elements?', p: 'Squash a round nucleus a little. The surface costs, the charge gives back. Charge wins at once if $E_C>2E_S$: $\\;\\dfrac{Z^2}A>\\dfrac{2(17.8)}{0.72}\\approx49$. With $Z\\approx0.39A$ that means $Z\\approx125$. Heaviest made so far: $118$.',
          n: "Why does the periodic table stop? Take a round nucleus, and squash it slightly. The surface grows, and that costs. The protons spread, and that pays. If the charge energy is more than twice the surface energy, it pays from the very start, and the nucleus falls apart. That happens near element one hundred and twenty five. The heaviest anyone has made is one hundred and eighteen." },
        { k: 'tip', h: 'Round 2: write the account in words', p: '1. power $\\div$ energy of one event. 2. $\\times$ particles for each event. 3. $\\div\\,4\\pi d^2$. 4. Write these as words first. And for "estimate the temperature": say what energy is needed, and which $kT$ you compare with it.',
          n: "In Round two, write a flux as an account, in words. Power, over the energy of one event, times particles for each event, over the area of the sphere. Then the factor of two can't get lost. And when you estimate a temperature, say which k T you're using." },
        { k: 'xq', ctx: 'A reactor gives $3.0\\,\\text{GW}$ of heat. Each fission of uranium-235 gives $200\\,\\text{MeV}$, and the pieces then send out about $6$ antineutrinos. Take $1\\,\\text{u} = 1.66\\times10^{-27}\\,\\text{kg}$.',
          ctxn: "In the style of Round two. A reactor gives three gigawatts of heat. Each fission gives two hundred megaelectronvolts, and about six antineutrinos.",
          fig: [ { t: 'art', x: 660, y: 420, s: 1, paths: [{ d: 'M-46 62 Q-22 0 -34 -50 L34 -50 Q22 0 46 62 Z', col: 'ink', fill: 'rgba(228,238,178,.16)', w: 3 }] }, ...[-.2, 0, .2].map(a => ({ t: 'flow', pts: [[706, 420], [f1(706 + 200 * Math.cos(a)), f1(420 + 200 * Math.sin(a))]], speed: 130, n: 5, col: 'violet', at: 0 })) ],
          parts: [
            { q: 'How many fissions each second, and what mass of uranium-235 splits in a day?', qn: 'How many fissions each second? And what mass of uranium splits in a day?', m: 4,
              a: ['M1 $3.0\\times10^9\\div(200\\times1.6\\times10^{-13})$', 'A1 $9.4\\times10^{19}\\,\\text{s}^{-1}$', 'M1 $\\times\\,86\\,400\\times235\\,\\text{u}$', 'A1 $3.2\\,\\text{kg}$'],
              an: 'Power over the energy of one fission: nine point four times ten to the nineteen each second. Times the seconds in a day, times the mass of one atom. Just over three kilograms.' },
            { q: 'Find the antineutrino flux $1.0\\,\\text{km}$ away.', qn: 'Next, the antineutrino flux one kilometre away.', m: 3,
              a: ['M1 $6\\times9.4\\times10^{19} = 5.6\\times10^{20}\\,\\text{s}^{-1}$', 'M1 $\\div\\,4\\pi(1000)^2$', 'A1 $4.5\\times10^{13}\\,\\text{m}^{-2}\\,\\text{s}^{-1}$'],
              an: 'Six for each fission, then spread over a sphere with a radius of one kilometre. Four point five times ten to the thirteen.' },
            { q: 'How far from the reactor is this as large as the flux from the Sun, $6.3\\times10^{14}$?', qn: "Last, how far away does the reactor match the Sun's neutrinos?", m: 2,
              a: ['M1 $d\\propto1/\\sqrt{\\text{flux}}$', 'A1 $1000\\sqrt{\\dfrac{4.5\\times10^{13}}{6.3\\times10^{14}}} = 270\\,\\text{m}$'],
              an: 'Inverse square, so take the root of the ratio. Two hundred and seventy metres. Stand further off, and the Sun wins.' } ] },
        { k: 'sum', p: ['Binding: neighbours, less surface, less charge', 'Charged ball: $E_C = \\tfrac35\\,Q^2/4\\pi\\varepsilon_0R$', 'Fusion at $10^7\\,\\text{K}$: protons tunnel', 'Flux: power $\\div$ energy $\\times$ particles $\\div\\,4\\pi d^2$', 'Chain: $e^{(k-1)t/\\tau}$, saved by late neutrons', 'In a beam: $P\\,(1-2^{-t/T})$'],
          n: "So why does a kilogram of Sun lose to a kilogram of you? Its protons can't climb the hill, so they have to leak through it. And even then, one of them has to change into a neutron on the spot. It's a dreadful way to run a fire. And it's why there was time for you." } ] },
    ],
  });
})();
