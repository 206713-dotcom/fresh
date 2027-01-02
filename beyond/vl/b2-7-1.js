// BPhO Round 2, 7.1: Relativistic energy and momentum. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: rest energy blue, momentum gold, total energy rose, results and speed lime, photons gold2, new particles violet.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(1), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  const loop = T => `(t-${f4(T)}*floor(t/${f4(T)}))`, past = (u, a) => `((${u}-${a}+abs(${u}-${a}))/2)`;

  // the triangle: base mc² = 190 px, the upright side pc grows and shrinks
  const TX = 90, TY = 470, TB = 190, TH = '(90+130*(1-cos(0.5*t)))', TE = `sqrt(${TH}^2+${TB * TB})`;
  // the race: both at nearly the speed of light
  const RU = loop(6);
  // a body at rest breaks in two: the muon at 0.27 c, the neutrino at c (220 px a second)
  const DU = loop(2.7), go = past(DU, .8);
  // threshold: a beam proton hits one at rest (top), and the same seen with zero total momentum (below)
  const HU = loop(4.2), HT = 1.5, lab = (d, x0) => table([0, HT, 4.3], [x0, 420 + d, 420 + d + 470], HU), hide = y => table([0, HT, HT + .02, 4.3], [-60, -60, y, y], HU);
  // light on an electron at (430, 320): 60 degrees up, the electron 37 degrees down at 0.75 c
  const CU = loop(3.8), CT = 1.6, c60 = Math.cos(PI / 3), s60 = Math.sin(PI / 3), a37 = 37.06 * PI / 180;
  // a photon: a short train of dots that waves as it goes (fx, fy give its place at a time written as an expression)
  const train = (fx, fy, u, it) => Array.from({ length: 12 }, (_, j) => { const v = `(${u}-${f4(j * .05)})`; return { t: 'mover', x: fx(v), y: `${fy(v)}+9*sin(26*t-${f4(j * 1.3)})`, r: j ? 3 : 7, col: 'gold2', ...it }; });

  BVL.add('b2-7-1', {
    title: 'Relativistic energy and momentum',
    intro: 'Give an electron twice the energy and it beats the other one to the Moon by 38 metres. One right-angled triangle explains why, and then it weighs particles from their tracks, splits them in two, prices new ones and bounces light off electrons.',
    chapters: [
      { t: 'The race to the Moon', sub: 'Twice the energy, 38 metres', s: [
        { k: 'draw', h: 'Two electrons, one Moon',
          n: "Two electrons race to the Moon. One has an energy of one gigaelectronvolt. The other has two. So it should win easily. Off they go, three hundred and eighty four thousand kilometres. And it does win. By thirty eight metres. So where did all that extra energy go?",
          items: [
            { t: 'circle', x: 120, y: 290, r: 62, col: 'blue', fill: 'rgba(110,165,220,.3)', w: 3, at: 0 }, { t: 'text', x: 120, y: 290, s: 'Earth', al: 'c', px: 19, at: 0 }, { t: 'circle', x: 850, y: 290, r: 30, col: 'ink', fill: 'rgba(240,244,232,.25)', w: 3, at: 0 }, { t: 'text', x: 850, y: 342, s: 'Moon', al: 'c', px: 19, at: 0 },
            { t: 'text', x: 210, y: 220, s: '$1\\,\\text{GeV}$', px: 20, col: 'gold', at: 1 }, { t: 'text', x: 210, y: 360, s: '$2\\,\\text{GeV}$', px: 20, col: 'rose', at: 2 },
            { t: 'mover', x: table([0, .5, 5, 6.1], [200, 200, 812, 812], RU), y: 270, r: 8, col: 'gold', at: 4 }, { t: 'mover', x: table([0, .5, 4.99, 6.1], [200, 200, 812, 812], RU), y: 310, r: 8, col: 'rose', at: 4 },
            { t: 'text', x: 510, y: 180, s: '$384\\,000\\,\\text{km}$', al: 'c', px: 21, col: 'dim', at: 4 }, { t: 'text', x: 480, y: 440, s: 'won by $38\\,\\text{m}$', al: 'c', px: 32, col: 'lime', at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .3, .6, 1, 1.3],
          p: ['Get speed and momentum from one triangle', 'Weigh a particle from its curved track', 'Split a particle in two and share the energy', 'Work out the cheapest way to make new particles', 'Say what light does when it hits an electron'],
          n: "You need one triangle, and two laws you already trust: energy is conserved, and momentum is conserved." } ] },

      { t: 'One triangle', sub: 'Energy, momentum, mass', s: [
        { k: 'draw', h: 'Push a particle, watch the triangle',
          n: "Draw a right angled triangle. The bottom side is m c squared, the energy the particle has just for existing. It never changes. The upright side is p c, its momentum, times c. The long side is the total energy. Now push the particle. The upright side grows, and the triangle leans up. Here's the lovely part. The speed is the sine of this angle. And a sine never gets past one. That's the speed limit.",
          items: [
            { t: 'line', x1: TX, y1: TY, x2: TX + TB, y2: TY, col: 'blue', w: 6, at: 1 }, { t: 'text', x: TX + TB / 2, y: 500, s: '$mc^2$', al: 'c', px: 23, col: 'blue', at: 1 },
            { t: 'line', x1: TX + TB, y1: TY, x2: TX + TB, y2: TY - 90, col: 'gold', w: 6, at: 3, until: 5 }, { t: 'line', x1: TX + TB, y1: TY, x2: TX + TB, y2: `${TY}-${TH}`, col: 'gold', w: 6, at: 5, dur: .1 }, { t: 'text', x: TX + TB + 16, y: 420, s: '$pc$', px: 24, col: 'gold', at: 3 },
            { t: 'line', x1: TX, y1: TY, x2: TX + TB, y2: TY - 90, col: 'rose', w: 6, at: 4, until: 5 }, { t: 'line', x1: TX, y1: TY, x2: TX + TB, y2: `${TY}-${TH}`, col: 'rose', w: 6, at: 5, dur: .1 }, { t: 'text', x: 168, y: 454, s: '$\\varphi$', al: 'c', px: 19, col: 'violet', at: 8 }, { t: 'text', x: 128, y: 364, s: '$E$', px: 26, col: 'rose', at: 4 },
            { t: 'text', x: 680, y: 170, s: '$E^2 = (pc)^2 + (mc^2)^2$', al: 'c', px: 28, at: 4 }, { t: 'text', x: 680, y: 260, s: '$\\dfrac vc = \\dfrac{pc}{E} = \\sin\\varphi$', al: 'c', px: 28, col: 'lime', at: 8 },
            { t: 'line', x1: 510, y1: 390, x2: 850, y2: 390, col: 'dim', w: 5, at: 5 }, { t: 'line', x1: 850, y1: 366, x2: 850, y2: 414, col: 'ink', w: 4, at: 5 }, { t: 'text', x: 510, y: 424, s: 'speed $0$', al: 'c', px: 19, at: 5 }, { t: 'text', x: 850, y: 440, s: '$c$', al: 'c', px: 22, at: 5 }, { t: 'mover', x: `510+340*${TH}/${TE}`, y: 390, r: 11, col: 'lime', at: 5 } ] },
        { k: 'eq', h: 'Why the speed is a sine', lines: ['\\delta E = F\\,\\delta x = \\frac{\\delta p}{\\delta t}\\,\\delta x = v\\,\\delta p', '2E\\,\\delta E = 2pc^2\\,\\delta p \\quad\\text{(the triangle, } mc^2 \\text{ fixed)}', '\\frac vc = \\frac{pc}{E}', '\\gamma = \\frac{E}{mc^2} = \\frac1{\\sqrt{1-v^2/c^2}}'], box: 2, note: 'Kinetic energy is $K = E - mc^2$. A voltage $V$ gives a charge $e$ exactly $K = eV$, at any speed.',
          n: "Why a sine? The work done is force times distance, and force is the rate of change of momentum. So the gain in energy is v times the gain in momentum. Now change the triangle a little, with the bottom fixed. Compare the two, and v over c is p c over E. And E over m c squared has a name. It's gamma." },
        { k: 'calc', h: 'A million volts', q: 'An electron, $mc^2 = 0.511\\,\\text{MeV}$, is accelerated from rest through $1.0\\,\\text{MV}$. Find its speed and its momentum.',
          qn: 'An electron has a rest energy of nought point five one one megaelectronvolts. It goes through a million volts, from rest. Find its speed and its momentum.',
          fig: [ { t: 'graph', x: 620, y: 200, w: 280, h: 220, xr: [0, 2.2], yr: [0, 2.2], fns: [{ f: 'sqrt(1-1/(1+x/0.511)^2)', col: 'lime' }, { f: 'sqrt(2*x/0.511)', col: 'rose', dash: [7, 6], b: 1.2 }], trace: { f: 0, x: '1.05-1.05*cos(0.7*t)' }, xt: [[1, '1'], [2, '2']], yt: [[1, '1'], [2, '2']] }, { t: 'text', x: 636, y: 168, s: '$v/c$', px: 19 }, { t: 'text', x: 840, y: 462, s: '$K$ / MeV', al: 'c', px: 18 }, { t: 'text', x: 782, y: 226, s: '$\\tfrac12mv^2$ says', px: 18, col: 'rose' }, { t: 'text', x: 800, y: 350, s: 'what happens', al: 'c', px: 18, col: 'lime' } ],
          steps: [
            { s: '$E = K + mc^2 = 1.511\\,\\text{MeV}$', why: '$K = eV$ = one million electronvolts', n: 'A million volts gives it one megaelectronvolt of kinetic energy. Add the rest energy. The triangle always wants the total.' },
            { s: '$pc = \\sqrt{1.511^2 - 0.511^2} = 1.42\\,\\text{MeV}$', why: 'Pythagoras', n: 'Pythagoras gives p c: one point four two. So the momentum is one point four two megaelectronvolts over c. Leave it in those units.' },
            { s: '$\\dfrac vc = \\dfrac{1.42}{1.511} = 0.94$', why: '$\\tfrac12mv^2$ would give $1.98$', n: 'Divide, and the speed is ninety four per cent of c. A half m v squared would have said nearly twice the speed of light. From here on, more energy buys almost no speed.' } ] },
        { k: 'q', q: 'A particle has total energy $E = \\tfrac53mc^2$. Its speed is',
          qn: 'A particle has a total energy of five thirds of m c squared. How fast is it going?',
          o: ['$0.60c$', '$0.80c$', '$0.94c$', '$1.15c$'], c: 1, a: '$0.80c$',
          fig: [ { t: 'path', pts: [[620, 440], [815, 440], [815, 180]], close: true, col: 'rose', w: 4 }, { t: 'text', x: 717, y: 468, s: '$3$', al: 'c', px: 24, col: 'blue' }, { t: 'text', x: 698, y: 290, s: '$5$', al: 'r', px: 24, col: 'rose' }, { t: 'text', x: 832, y: 316, s: '$?$', px: 24, col: 'gold' } ],
          w: ['Sides $3$ and $5$, so the third side is $4$', '$\\dfrac vc = \\dfrac{pc}E = \\dfrac45$', '$0.60$ uses the wrong side; $1.15$ uses $\\tfrac12mv^2$'],
          an: 'Nought point eight. Three, four, five triangle. The speed is four over five. If you said nought point six, you took the bottom side.' },
        { k: 'draw', h: 'Gamma also stretches time',
          n: "Gamma does one more job. A fast clock is seen to run slow, by gamma. Muons are made fifteen kilometres up, and they last two microseconds. Without the stretch, they'd be gone in about seven hundred metres. But with a gamma of twenty eight, nearly half of them reach the ground. Some are going through you now.",
          items: [
            { t: 'line', x1: 60, y1: 490, x2: 900, y2: 490, col: 'dim', w: 4, at: 2 }, { t: 'line', x1: 100, y1: 130, x2: 560, y2: 130, col: 'dim', w: 1.8, dash: [6, 6], at: 2 }, { t: 'text', x: 574, y: 130, s: '$15\\,\\text{km}$ up', px: 19, at: 2 },
            ...[130, 185, 240].map((x, i) => ({ t: 'mover', x, y: `130+18*((t*0.9+${(i * .33).toFixed(2)})-floor(t*0.9+${(i * .33).toFixed(2)}))`, r: 8, col: 'rose', at: 3 })), { t: 'text', x: 185, y: 190, s: 'no stretch: gone', al: 'c', px: 19, col: 'rose', at: 3 },
            ...[380, 435, 490].map((x, i) => ({ t: 'mover', x, y: i === 1 ? `130+352*((t*0.45+.2)-floor(t*0.45+.2))` : i ? `130+250*((t*0.63+.6)-floor(t*0.63+.6))` : `130+352*((t*0.45+.7)-floor(t*0.45+.7))`, r: 8, col: 'lime', at: 4 })), { t: 'text', x: 435, y: 516, s: '$\\gamma = 28$: nearly half arrive', al: 'c', px: 19, col: 'lime', at: 4 },
            { t: 'text', x: 735, y: 220, s: '$t_{\\text{seen}} = \\gamma\\,t_{\\text{own}}$', al: 'c', px: 28, at: 1 }, { t: 'text', x: 735, y: 310, s: '$\\gamma = \\dfrac{3000\\,\\text{MeV}}{105.7\\,\\text{MeV}} = 28$', al: 'c', px: 24, col: 'lime', at: 4 } ] } ] },

      { t: 'Pushes and tracks', sub: 'Time, distance, radius', s: [
        { k: 'draw', h: 'Two questions, two laws',
          n: "An electron starts from rest in a steady electric field. Don't look for its acceleration, because that keeps changing. Ask for momentum, and you get the time: p is F t. Ask for energy, and you get the distance: K is F x. Those two hold at any speed at all. And the triangle turns one into the other.",
          items: [
            { t: 'plates', x: 80, y: 190, w: 380, h: 210, n: 5, lines: 5, flip: true, at: 0 }, { t: 'mover', x: `112+(sqrt((130*${loop(3.6)})^2+6400)-80)*0.86`, y: 295, q: -1, r: 13, at: 0 },
            { t: 'arrow', x1: 150, y1: 440, x2: 380, y2: 440, col: 'rose', w: 4, at: 0 }, { t: 'text', x: 265, y: 468, s: 'steady force $F$', al: 'c', px: 20, col: 'rose', at: 0 },
            { t: 'text', x: 715, y: 190, s: 'time: $\\;p = Ft$', al: 'c', px: 28, col: 'gold', at: 2 }, { t: 'text', x: 715, y: 270, s: 'distance: $\\;K = Fx$', al: 'c', px: 28, col: 'rose', at: 3 }, { t: 'text', x: 715, y: 390, s: '$(K+mc^2)^2 = (pc)^2+(mc^2)^2$', al: 'c', px: 19, at: 5 } ] },
        { k: 'calc', h: 'How long is the trip?', q: 'An electron starts from rest in a field of $5.0\\,\\text{MV m}^{-1}$. How long does it take to cross $0.20\\,\\text{m}$?',
          qn: 'An electron starts from rest, in a field of five million volts per metre. How long does it take to cross twenty centimetres?',
          fig: [ { t: 'plates', x: 600, y: 210, w: 300, h: 180, n: 5, lines: 4, flip: true }, { t: 'mover', x: `628+(sqrt((105*${loop(3.4)})^2+4200)-64.8)*0.82`, y: 300, q: -1, r: 11 }, { t: 'text', x: 750, y: 430, s: '$0.20\\,\\text{m}$', al: 'c', px: 20 } ],
          steps: [
            { s: '$K = Fx = 5.0\\times0.20 = 1.0\\,\\text{MeV}$', why: 'the force is $5.0\\,\\text{MeV}$ per metre', n: 'The force is five megaelectronvolts per metre. Times nought point two, and K is one megaelectronvolt. We have met this electron before.' },
            { s: '$pc = 1.42\\,\\text{MeV}$', why: 'the same triangle as last time', n: 'So p c is one point four two.' },
            { s: '$ct = \\dfrac{pc}F = \\dfrac{1.42}{5.0} = 0.284\\,\\text{m}$', why: '$p = Ft$, both sides times $c$', n: 'Momentum is force times time. So c t is nought point two eight four metres.' },
            { s: '$t = 0.95\\,\\text{ns}$', why: 'light would take $0.67\\,\\text{ns}$', n: 'And t is just under a nanosecond. No acceleration, and no integral.' } ] },
        { k: 'draw', h: 'Same circle, different speed',
          n: "Now a magnetic field. It pushes sideways, so it turns the momentum and never changes its size. The radius tells you the momentum: p equals e B r, at any speed. Here are a positron and a proton on the same circle. The same circle means the same momentum. But look at them go. The light one is at nearly the speed of light. The proton is doing a tenth of that. One track, and you still don't know who made it.",
          items: [
            { t: 'bfield', x: 70, y: 110, w: 440, h: 400, dir: 'in', step: 54, col: 'blue', at: 0 }, { t: 'particle', x: 290, y: 310, r: 150, q: 1, dir: 'in', w: 2.1, v: false, f: false, at: 3 }, { t: 'particle', x: 290, y: 310, r: 150, q: 1, dir: 'in', w: .2, v: false, f: false, at: 3 },
            { t: 'text', x: 725, y: 170, s: '$p = eBr$', al: 'c', px: 34, col: 'gold', at: 2 }, { t: 'text', x: 725, y: 240, s: '$pc\\,[\\text{MeV}] = 300\\,Br$', al: 'c', px: 23, at: 2.5 }, { t: 'text', x: 725, y: 350, s: 'positron: nearly $c$', al: 'c', px: 22, col: 'lime', at: 6 }, { t: 'text', x: 725, y: 394, s: 'proton: about $0.1c$', al: 'c', px: 22, col: 'rose', at: 7 } ] },
        { k: 'q', q: 'In one magnetic field, a positron and a proton leave tracks of the same radius. They have the same',
          qn: 'In one magnetic field, a positron and a proton leave tracks of the same radius. What else is the same?',
          o: ['kinetic energy', 'speed', 'total energy', 'momentum'], c: 3, a: 'The same momentum',
          w: ['$p = eBr$, with the same $e$, $B$ and $r$', 'At $pc = 90\\,\\text{MeV}$: positron $K = 89\\,\\text{MeV}$, proton $K = 4.3\\,\\text{MeV}$', 'You need a second measurement to tell them apart'],
          an: 'Only the momentum. At ninety megaelectronvolts over c, the positron has twenty times the kinetic energy of the proton.' } ] },

      { t: 'When a particle breaks in two', sub: 'Same momentum, unequal shares', s: [
        { k: 'draw', h: 'Who gets the energy?',
          n: "A pion is sitting still. Then it's gone, and there are two particles: a muon, and a neutrino, which has almost no mass. There was no momentum before, so they go back to back, with equal amounts. Does that mean equal energy? Watch. The heavy one shuffles off. The light one leaves at the speed of light, with most of the energy.",
          items: [
            { t: 'circle', x: 480, y: 290, r: 22, fill: 'violet', col: 'violet', at: 0, until: 1 }, { t: 'mover', x: 480, y: table([0, .8, .82, 2.8], [290, 290, -80, -80], DU), r: 22, col: 'violet', at: 1 }, { t: 'text', x: 480, y: 222, s: 'pion, at rest', al: 'c', px: 20, col: 'violet', at: 0 },
            { t: 'mover', x: `480-60*${go}`, y: table([0, .8, .82, 2.8], [-80, -80, 290, 290], DU), r: 17, col: 'rose', at: 1 }, { t: 'mover', x: `480+215*${go}`, y: table([0, .8, .82, 2.8], [-80, -80, 290, 290], DU), r: 8, col: 'gold2', at: 1 },
            { t: 'text', x: 330, y: 350, s: 'muon', al: 'c', px: 20, col: 'rose', at: 1 }, { t: 'text', x: 680, y: 350, s: 'neutrino', al: 'c', px: 20, col: 'gold2', at: 1 },
            { t: 'arrow', x1: 440, y1: 410, x2: 280, y2: 410, col: 'gold', w: 5, at: 2 }, { t: 'arrow', x1: 520, y1: 410, x2: 680, y2: 410, col: 'gold', w: 5, at: 2 }, { t: 'text', x: 480, y: 452, s: 'equal momenta', al: 'c', px: 20, col: 'gold', at: 2 },
            { t: 'text', x: 340, y: 496, s: 'small share', al: 'c', px: 22, col: 'rose', at: 5 }, { t: 'text', x: 660, y: 496, s: 'big share', al: 'c', px: 22, col: 'gold2', at: 6 } ] },
        { k: 'calc', h: 'The muon\'s share', q: 'A pion at rest, $139.6\\,\\text{MeV}$, becomes a muon, $105.7\\,\\text{MeV}$, and a neutrino of no mass. Find the kinetic energy of the muon.',
          qn: 'The pion has a rest energy of a hundred and thirty nine point six megaelectronvolts. The muon has a hundred and five point seven. The neutrino has none. Find the kinetic energy of the muon.',
          fig: [ { t: 'path', pts: [[620, 430], [860, 430], [860, 362]], close: true, col: 'rose', w: 4, step: 1 }, { t: 'text', x: 740, y: 458, s: '$105.7$', al: 'c', px: 20, col: 'blue', step: 1 }, { t: 'text', x: 874, y: 398, s: '$pc$', px: 21, col: 'gold', step: 1 }, { t: 'text', x: 722, y: 366, s: '$139.6-pc$', al: 'c', px: 20, col: 'rose', step: 1 }, { t: 'text', x: 740, y: 250, s: 'the muon\'s triangle', al: 'c', px: 19, step: 1 } ],
          steps: [
            { s: '$E_\\nu = pc$, so $E_\\mu = 139.6 - pc$', why: 'energy is conserved', n: 'The neutrino has no mass, so its energy is just p c. The muon has what is left.' },
            { s: '$(139.6-pc)^2 = (pc)^2 + 105.7^2$', why: 'the muon\'s triangle, same $p$', n: 'It has the same momentum. So write its triangle.' },
            { s: '$pc = \\dfrac{139.6^2-105.7^2}{2(139.6)} = 29.8\\,\\text{MeV}$', why: '$(pc)^2$ cancels', n: "Square it out, and p c squared cancels. That always happens, and it's why this method is so quick. P c is twenty nine point eight." },
            { s: '$K = 139.6-29.8-105.7 = 4.1\\,\\text{MeV}$', why: 'of $33.9$ to share, the neutrino took $29.8$', n: 'So the muon keeps four point one. There were thirty four to share, and the neutrino took nearly thirty of them.' } ] },
        { k: 'q', q: 'A free nucleus at rest drops from one energy level to a lower one and gives out a gamma photon. The photon\'s energy is',
          qn: 'A free nucleus, at rest, drops to a lower energy level, and gives out one gamma photon. How does the energy of the photon compare with the gap between the levels?',
          o: ['slightly less than the gap', 'exactly the gap', 'slightly more than the gap', 'half the gap'], c: 0, a: 'Slightly less than the gap',
          w: ['The photon carries momentum $E/c$, so the nucleus recoils', 'The recoil takes $\\dfrac{(pc)^2}{2Mc^2}$: tiny, since $M$ is large', 'It comes out of the gap, so the photon gets the rest'],
          an: "Slightly less. Light carries momentum, so the nucleus kicks back, and that takes a little energy. It's the same decay, with the heavy one very heavy." } ] },

      { t: 'The price of something new', sub: 'What every observer agrees on', s: [
        { k: 'draw', h: 'The cheapest collision',
          n: "How much energy does it take to make new particles? Fire a proton at another one that's sitting still. Whatever you make has to keep moving forwards, because the momentum is still there. That motion is wasted money. Now watch the same collision from the middle. Two protons come in with no total momentum. And in the cheapest case, everything just stops, and all the energy goes into making things.",
          items: [
            { t: 'text', x: 80, y: 124, s: 'seen in the laboratory', px: 20, col: 'dim', at: 1 }, { t: 'mover', x: lab(0, 100), y: 200, r: 14, col: 'rose', at: 1 }, { t: 'mover', x: table([0, HT, 4.3], [448, 448, 918], HU), y: 200, r: 14, col: 'blue', at: 1 }, { t: 'mover', x: lab(0, 100), y: hide(228), r: 14, col: 'violet', at: 1 }, { t: 'mover', x: lab(28, 100), y: hide(228), r: 14, col: 'violet', at: 1 },
            { t: 'text', x: 640, y: 268, s: 'the products must keep going', al: 'c', px: 20, col: 'rose', at: 2 }, { t: 'line', x1: 80, y1: 305, x2: 880, y2: 305, col: 'dim', w: 1.6, at: 4 },
            { t: 'text', x: 80, y: 340, s: 'seen with no total momentum', px: 20, col: 'dim', at: 4 }, { t: 'mover', x: table([0, HT, 4.3], [186, 466, 466], HU), y: 415, r: 14, col: 'rose', at: 4 }, { t: 'mover', x: table([0, HT, 4.3], [774, 494, 494], HU), y: 415, r: 14, col: 'blue', at: 4 }, { t: 'mover', x: 466, y: hide(443), r: 14, col: 'violet', at: 4 }, { t: 'mover', x: 494, y: hide(443), r: 14, col: 'violet', at: 4 },
            { t: 'text', x: 480, y: 500, s: 'cheapest: everything stops', al: 'c', px: 22, col: 'lime', at: 6 } ] },
        { k: 'eq', h: 'Different speeds, one number', lines: ['E_{\\text{total}}^2 - (p_{\\text{total}}c)^2 = (Mc^2)^2', '\\text{at threshold: } M = \\text{sum of the masses made}'], box: 0, note: 'Add all the energies. Add all the momenta, with their directions. Then square. We take as given that every observer gets the same answer.',
          n: "How do we get from one view to the other? Those observers disagree about energy, and about momentum. But energy squared, minus p c squared, comes out the same for both. So work it out in the laboratory, where it's easy. And set it equal to its value when everything has stopped, which is just the masses." },
        { k: 'calc', h: 'The price of an antiproton', q: 'A proton beam hits protons at rest: $p+p\\to p+p+p+\\bar p$. All four have rest energy $m = 938\\,\\text{MeV}$. Find the least kinetic energy of the beam.',
          qn: 'A beam of protons hits protons at rest. Out come three protons and an antiproton, all with the same mass. What is the least kinetic energy that will do it?',
          fig: [ { t: 'mover', x: table([0, 1.3, 1.7], [580, 740, 740], loop(1.7)), y: 250, r: 15, col: 'rose' }, { t: 'circle', x: 775, y: 250, r: 15, fill: 'blue', col: 'blue' }, { t: 'text', x: 775, y: 212, s: 'at rest', al: 'c', px: 18, col: 'blue' }, { t: 'arrow', x1: 750, y1: 300, x2: 750, y2: 350, col: 'dim', w: 3 }, ...[[735, 385, 'rose'], [766, 385, 'blue'], [735, 416, 'violet'], [766, 416, 'violet']].map(([x, y, c]) => ({ t: 'circle', x, y, r: 14, fill: c, col: c })), { t: 'text', x: 752, y: 458, s: 'mass $4m$', al: 'c', px: 20, col: 'violet' } ],
          steps: [
            { s: '$(E+m)^2 - (pc)^2$, with $(pc)^2 = E^2 - m^2$', why: 'in the laboratory; $m$ stands for $mc^2$', n: "In the laboratory, the total energy is E plus m. The total momentum is just the beam's. And we know that from the beam's own triangle." },
            { s: '$= 2Em + 2m^2$', why: '$E^2$ cancels', n: 'Square it out. E squared cancels, and we have two E m, plus two m squared.' },
            { s: '$2Em + 2m^2 = (4m)^2 \\;\\Rightarrow\\; E = 7m$', why: 'threshold: four masses, at rest', n: 'At the cheapest, that equals four m, all squared. Sixteen m squared. So E is seven m.' },
            { s: '$K = E - m = 6m = 5.6\\,\\text{GeV}$', why: 'two beams head-on: only $m$ each', n: "Take off the beam's own m, and K is six m. That's five point six gigaelectronvolts. You made two new masses, and paid for six. With two beams head on, you pay for two. That's why they build colliders." } ] },
        { k: 'q', q: 'Two lumps, each of mass $m$, meet head-on with $\\gamma = 3$ each, and stick together. The mass of the new lump is',
          qn: 'Two lumps, each of mass m, meet head on, each with a gamma of three. They stick together. What is the mass of the new lump?',
          o: ['$2m$', '$6m$', '$3m$', '$\\tfrac23m$'], c: 1, a: '$6m$',
          fig: [ { t: 'mover', x: table([0, 1.4, 2.6], [590, 733, 733], loop(2.5)), y: 320, r: 17, col: 'rose' }, { t: 'mover', x: table([0, 1.4, 2.6], [910, 767, 767], loop(2.5)), y: 320, r: 17, col: 'blue' }, { t: 'text', x: 750, y: 390, s: '$\\gamma = 3$ each', al: 'c', px: 21 } ],
          w: ['No total momentum, so the new lump is at rest', 'Its energy is all of it: $3mc^2+3mc^2$', 'At rest, $E = Mc^2$, so $M = 6m$. Energy is conserved; the sum of the masses is not'],
          an: "Six m. The lump is at rest, and it holds all the energy. So its mass is three m plus three m. The masses don't add up, but the energy does." },
        { k: 'draw', h: 'One photon is never enough',
          n: "A photon of five megaelectronvolts flies through empty space. An electron and a positron would cost only about one. So why doesn't it turn into them? For the photon, E equals p c, so our number is zero. For any pair, it isn't. And no amount of energy will change that. Send the photon past a nucleus, though, and the nucleus can take some momentum, for almost no energy. Now the pair appears.",
          items: [
            { t: 'text', x: 80, y: 124, s: 'empty space: nothing happens', px: 20, col: 'dim', at: 0 }, ...train(v => `60+200*${v}`, () => '195', loop(5), { at: 0 }), { t: 'text', x: 480, y: 250, s: '$E^2-(pc)^2 = 0$', al: 'c', px: 24, col: 'rose', at: 3 }, { t: 'line', x1: 80, y1: 290, x2: 880, y2: 290, col: 'dim', w: 1.6, at: 6 },
            { t: 'text', x: 80, y: 324, s: 'past a nucleus', px: 20, col: 'dim', at: 6 }, { t: 'circle', x: 430, y: 446, r: 17, fill: 'rose', col: 'rose', at: 6 }, { t: 'text', x: 430, y: 486, s: 'nucleus', al: 'c', px: 18, col: 'rose', at: 6 }, ...train(v => table([0, 1.8, 1.82, 4.7], [70, 430, 1100, 1100], v), () => '400', loop(4.6), { at: 6 }),
            { t: 'mover', x: table([0, 1.8, 1.82, 4.7], [-90, -90, 434, 900], loop(4.6)), y: `400-0.00033*(${table([0, 1.8, 1.82, 4.7], [0, 0, 0, 466], loop(4.6))})^2`, r: 9, q: -1, at: 6 }, { t: 'mover', x: table([0, 1.8, 1.82, 4.7], [-90, -90, 434, 900], loop(4.6)), y: `400+0.00033*(${table([0, 1.8, 1.82, 4.7], [0, 0, 0, 466], loop(4.6))})^2`, r: 9, q: 1, at: 6 } ] },
        { k: 'tip', warn: true, h: 'Enough energy is not enough', wrong: 'A reaction can happen as soon as the energy covers the new masses.', strikeAt: 1,
          p: 'Momentum has to be paid for too. Check $E_{\\text{total}}^2-(p_{\\text{total}}c)^2$ against the masses. Only when the total momentum is zero is the energy alone enough.',
          n: "There's enough energy for the new masses, so it will happen? No. The products must carry the momentum away, and moving costs energy." } ] },

      { t: 'Light hits an electron', sub: 'The Compton effect', s: [
        { k: 'draw', h: 'A photon bounces',
          n: "A gamma ray hits an electron that's sitting still. It bounces off at an angle theta, and the electron is knocked the other way. Since the electron took some energy, the photon leaves with less. Less energy means a longer wavelength. This is light behaving like a ball.",
          items: [
            { t: 'line', x1: 430, y1: 320, x2: 660, y2: 320, col: 'dim', w: 1.8, dash: [6, 6], at: 1 }, ...train(v => table([0, CT, 3.9], [70, 430, 430 + 230 * 2.3 * c60], v), v => table([0, CT, 3.9], [320, 320, 320 - 230 * 2.3 * s60], v), CU, { at: 0 }), { t: 'line', x1: 430, y1: 320, x2: 542, y2: 126, col: 'dim', w: 1.8, dash: [6, 6], at: 1 },
            { t: 'mover', x: table([0, CT, 3.9], [430, 430, 430 + 172 * 2.3 * Math.cos(a37)], CU), y: table([0, CT, 3.9], [320, 320, 320 + 172 * 2.3 * Math.sin(a37)], CU), q: -1, r: 13, at: 0 },
            { t: 'text', x: 160, y: 280, s: 'photon $E$', al: 'c', px: 21, col: 'gold2', at: 0 }, { t: 'text', x: 590, y: 150, s: 'photon $E\'$', px: 21, col: 'gold2', at: 1 }, { t: 'angle', x: 430, y: 320, r: 64, a0: 0, a1: PI / 3, col: 'violet', at: 1 }, { t: 'text', x: 502, y: 284, s: '$\\theta$', px: 22, col: 'violet', at: 1 }, { t: 'text', x: 500, y: 450, s: 'electron', al: 'r', px: 21, col: 'blue', at: 1 }, { t: 'text', x: 800, y: 320, s: '$E\' < E$', al: 'c', px: 30, col: 'lime', at: 2 } ] },
        { k: 'eq', h: 'Two laws and a triangle', lines: ['(p_ec)^2 = E^2 + E\'^2 - 2EE\'\\cos\\theta', '(p_ec)^2 = (E-E\'+mc^2)^2 - (mc^2)^2', '\\frac1{E\'} - \\frac1E = \\frac{1-\\cos\\theta}{mc^2}'], box: 2, note: 'Line 1: momentum, with the cosine rule. Line 2: energy, and the electron\'s triangle. $E^2$ and $E\'^2$ cancel.',
          n: "First, momentum. The electron gets the difference of the two photon arrows, so use the cosine rule. Next, energy. The electron has what the photon lost, plus its rest energy. Put that in its triangle. Set the two equal, and the squares cancel. One over the new energy, minus one over the old, is one minus cos theta, over m c squared." },
        { k: 'q', q: 'Gamma rays of enormous energy hit electrons at rest. Some bounce straight back. Their energy afterwards is never more than about',
          qn: 'Gamma rays of enormous energy hit electrons, and some bounce straight back. What is the most energy they can have afterwards?',
          o: ['$1.02\\,\\text{MeV}$', '$0.51\\,\\text{MeV}$', '$0.26\\,\\text{MeV}$', 'no limit'], c: 2, a: '$\\tfrac12mc^2 = 0.26\\,\\text{MeV}$',
          w: ['$\\cos180^\\circ = -1$, so $\\dfrac1{E\'} = \\dfrac1E + \\dfrac2{mc^2}$', '$\\dfrac1E$ is almost nothing, so $E\'$ is just under $\\tfrac12mc^2$', 'The electron keeps all the rest'],
          an: "Half of m c squared: about a quarter of a megaelectronvolt. It doesn't matter how hard you throw it. That's why detectors near a wall always see a bump there." } ] },

      { t: 'The Olympiad corner', sub: 'And how to collect the marks', s: [
        { k: 'tip', oly: true, h: 'A ceiling for cosmic rays', p: 'Old light fills space: photons of about $6\\times10^{-4}\\,\\text{eV}$. Head-on with a proton, $p+\\gamma\\to p+\\pi$ needs $m_p^2 + 4\\varepsilon E = (m_p+m_\\pi)^2$, so $E\\approx10^{20}\\,\\text{eV}$. Faster protons lose energy on the way. In $1991$ one arrived with $3\\times10^{20}\\,\\text{eV}$, about $50\\,\\text{J}$.',
          n: "Space is full of very old, very cold light. To a fast enough proton, one of those feeble photons, met head on, can make a pion. Use our number again, and it starts at about ten to the twenty electronvolts. So faster protons can't come from far away. Yet in nineteen ninety one, one arrived with three times that. Fifty joules, a good tennis serve, in one particle." },
        { k: 'tip', h: 'Round 2: square once', p: '1. Write "energy is conserved" and "momentum is conserved", then the equations. 2. Say $E$ or $K$, every time. 3. Get the unknown energy alone, then square once. 4. Work in MeV, and check that $pc$ lies between $K$ and $E$.',
          n: "In Round two, write the words: energy is conserved, momentum is conserved. Always say whether you mean total or kinetic. Get the awkward energy on its own, then square once. And check that p c lies between K and E. It always does." },
        { k: 'xq', ctx: 'A neutral particle at rest in a field of $1.20\\,\\text{T}$ breaks into two charged pions, each of rest energy $139.6\\,\\text{MeV}$. Both tracks have radius $0.572\\,\\text{m}$.',
          ctxn: 'In the style of Round two. A neutral particle, at rest in a magnetic field of one point two tesla, breaks into two charged pions. Both tracks have a radius of nought point five seven two metres.',
          fig: [ { t: 'bfield', x: 640, y: 410, w: 240, h: 100, dir: 'in', step: 40, col: 'blue', at: 0 }, { t: 'path', pts: Array.from({ length: 25 }, (_, i) => { const a = i * 1.5 / 24; return [f1(760 + 84 * Math.sin(a)), f1(500 - 84 * (1 - Math.cos(a)))]; }), col: 'rose', w: 4, at: 0 }, { t: 'path', pts: Array.from({ length: 25 }, (_, i) => { const a = i * 1.5 / 24; return [f1(760 - 84 * Math.sin(a)), f1(500 - 84 * (1 - Math.cos(a)))]; }), col: 'gold', w: 4, at: 0 }, { t: 'circle', x: 760, y: 500, r: 7, fill: 'violet', col: 'violet', at: 0 } ],
          parts: [
            { q: 'Find the momentum of each pion.', qn: 'First, the momentum of each pion.', m: 2,
              a: ['M1 $p = eBr$, so $pc = 300\\times1.20\\times0.572$', 'A1 $p = 206\\,\\text{MeV}/c$'],
              an: 'P is e B r. In these units that is three hundred B r, and it comes to two hundred and six megaelectronvolts over c.' },
            { q: 'Find the rest energy of the neutral particle.', qn: 'Next, the rest energy of the neutral particle.', m: 3,
              a: ['M1 Each pion: $E^2 = 206^2 + 139.6^2$', 'A1 $E = 249\\,\\text{MeV}$', 'A1 It was at rest, so $Mc^2 = 2E = 498\\,\\text{MeV}$'], w: 'Adding only the two rest energies, $279\\,\\text{MeV}$, leaves out the energy of motion.',
              an: 'The triangle gives each pion two hundred and forty nine. The parent was at rest, so its rest energy is the whole total, just under five hundred. It is a real particle, a neutral kaon.' },
            { q: 'Find the speed of the pions.', qn: 'Then, the speed of the pions.', m: 2,
              a: ['M1 $\\dfrac vc = \\dfrac{pc}{E}$', 'A1 $\\dfrac{206}{249} = 0.83$'],
              an: 'P c over E. Nought point eight three of the speed of light.' },
            { q: 'How would the tracks show that the particle had been moving?', qn: 'Last, how would the tracks show it, if the particle had been moving?', m: 2,
              a: ['B1 They would not start exactly back to back, or would differ in radius', 'B1 The momenta must add up to that of the parent'],
              an: 'The two momenta would have to add up to the momentum of the parent. So they would not be equal and opposite. They would leave at an angle, or with different radii.' } ] },
        { k: 'sum', p: ['$E^2 = (pc)^2 + (mc^2)^2$ and $\\dfrac vc = \\dfrac{pc}E$', '$p = Ft$, $\\;K = Fx$, $\\;p = eBr$: true at any speed', 'Decay at rest: same $p$, and the light one takes the energy', 'Threshold: $E_{\\text{total}}^2-(p_{\\text{total}}c)^2 = (\\text{sum of masses})^2$', 'Compton: $\\dfrac1{E\'}-\\dfrac1E = \\dfrac{1-\\cos\\theta}{mc^2}$'],
          n: "So where did the extra energy go, on the way to the Moon? Into the upright side of the triangle. The second electron has twice the momentum. It bends half as much in a magnet, and it can make things the first one can't. It just isn't any faster, because there was no faster left to go." } ] },
    ],
  });
})();
