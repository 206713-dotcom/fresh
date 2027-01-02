// Waves and Optics, topic 1. Waves. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the arriving wave gold, what comes back (and the envelope) rose, what goes on blue, a sum of waves lime, the source violet.
(function () {
  const D1 = 16, D2 = 3.3, D3 = 5, D4 = 9;   // seconds from the start of a moving picture to the sentence that names its next part
  const PI = Math.PI, f4 = v => (+v).toFixed(4), f1 = v => +(+v).toFixed(1);
  // a moving curve: short lines whose ends are expressions in t. y(x) gives the expression at x.
  const curve = (x0, x1, n, y, o) => Array.from({ length: n }, (_, i) => { const a = f1(x0 + (x1 - x0) * i / n), b = f1(x0 + (x1 - x0) * (i + 1) / n); return Object.assign({ t: 'line', x1: a, x2: b, y1: y(a), y2: y(b), w: 3.4, dur: 0.1 }, o); });
  const least = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, loop = P => `(t-${P}*floor(t/${P}))`;
  // things that must keep step share one `at`; a part that comes in later waits d seconds off the board
  const late = d => `+1000*(1-sign(t-${d}))`;
  const pts = (x0, x1, n, y) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [f1(x), f1(y(x))]; });

  // scene 1: a bump on a rope of 750 px that ends at x = 840. The echo is a second bump coming from behind the end.
  const HC = `(30+330*${loop(5.2)})`, bump = (x, s) => `exp(-((${x}-${HC})/34)^2)${s}exp(-((${1680 - x}-${HC})/34)^2)`;
  const tied = x => `205-62*(${bump(x, '-')})`, free = x => `412-62*(${bump(x, '+')})`;

  // a travelling wave, wavelength 260 px, 82.76 px/s; the dot rides on one crest
  const K0 = 2 * PI / 260, run = x => `300-75*cos(${f4(K0 * (x - 150))}-2*t)`, crest = `(150+82.761*${loop(6.2832)})`;

  // a light rope tied at x = 480 to one four times as heavy: r = -1/3, t = 2/3, half the speed beyond. Runs once, then holds.
  const JC = `(120+165*${least('t', '4.2')})`;
  const light = x => `310-96*exp(-((${x}-${JC})/36)^2)+32*exp(-((${960 - x}-${JC})/36)^2)`;
  const heavy = x => `310-64*exp(-((${f1(480 + 2 * (x - 480))}-${JC})/36)^2)`;

  // two echoes from a quarter-wave layer, the second half a wave behind
  const KE = 2 * PI / 170, e1 = x => `330-28*sin(${f4(KE * x)}+2*t)`, e2 = x => `405+28*sin(${f4(KE * x)}+2*t)` + late(D2);

  // two equal waves in opposite directions, half a wavelength = 134 px
  const KS = PI / 134, gr = x => `165-32*sin(${f4(KS * (x - 190))}-2*t)`, gl = x => `270-32*sin(${f4(KS * (x - 190))}+2*t)`, st = x => `420-64*${f4(Math.sin(KS * (x - 190)))}*cos(2*t)` + late(D3);

  // air swinging in pipes 350 px long
  const pipe = (x, y, shape, closed, at) => [
    { t: 'line', x1: x, y1: y, x2: x + 350, y2: y, col: 'ink', w: 4, at }, { t: 'line', x1: x, y1: y + 64, x2: x + 350, y2: y + 64, col: 'ink', w: 4, at },
    ...(closed ? [{ t: 'line', x1: x + 350, y1: y, x2: x + 350, y2: y + 64, col: 'ink', w: 7, at }] : []),
    { t: 'path', pts: pts(x, x + 350, 60, q => y + 32 - 25 * shape((q - x) / 350)), col: 'rgba(228,238,178,.35)', w: 1.8, at }, { t: 'path', pts: pts(x, x + 350, 60, q => y + 32 + 25 * shape((q - x) / 350)), col: 'rgba(228,238,178,.35)', w: 1.8, at },
    ...curve(x, x + 350, 24, q => `${y + 32}-${f4(25 * shape((q - x) / 350))}*cos(2.4*t)`.replace('--', '+'), { col: 'lime', at })];

  // beats, drawn with 20 and 23 waves in the second so that they can be seen
  const BP = '(t/6-floor(t/6))';

  // a packet on deep water: the packet at 45 px/s, its crests at 90, wavelength 62
  const PC = `(300+45*${loop(10)})`, PT = loop(10), KP = 2 * PI / 62;
  const env = (x, s) => `300${s}105*exp(-((${x}-${PC})/105)^2)`, pack = x => `300-105*exp(-((${x}-${PC})/105)^2)*cos(${f4(KP * (x - 50))}-${f4(KP * 90)}*${PT})`;
  // the crest that is 250 px behind the middle at the start: x = 50 + 90 t, which is a crest since cos(KP(x - 50) - KP 90 t) = 1
  const CX = `(50+90*${PT})`, CY = `(300-105*exp(-((${CX}-${PC})/105)^2))`;

  // swell from one storm: packets at 80 and 64 px/s over 640 px, 2 s a day, each stops at the beach
  const swell = (Y, v, lam, T) => x => `${Y}-36*exp(-((${x}-130-${v}*${least('t', T)})/62)^2)*cos(${f4(2 * PI / lam)}*(${x}-130-${2 * v}*${least('t', T)}))`;

  // circles sent out by a moving source: the i-th leaves at i·T from x0 + u·i·T, and is dropped when its radius passes R
  const rings = (P, T, x0, u, v, y, R, o) => Array.from({ length: Math.floor(P / T) }, (_, i) => { const a = `(${v}*(${loop(P)}-${f4(i * T)}))`; return Object.assign({ t: 'circle', x: f1(x0 + u * i * T), y, r: `((${a}+abs(${a}))/2*(1+sign(${R}-${a}))/2)`, w: 2.2, dur: 0.1 }, o); });
  // Mach 1.5: source 105 px/s, sound 70 px/s, cone half angle 41.81°
  const MX = `(120+105*${loop(7)})`, ML = least(`(105*${loop(7)}*0.7454)`, '300') + `*(1+sign(t-${D4}))/2`;   // the length of the cone's side: to the first circle, or to the ground; it waits for its sentence

  BVL.add('ow-t1', {
    title: 'Waves',
    intro: 'Why an echo on a rope comes back upside down, why a doctor needs jelly, why a clarinet plays an octave below a flute, and why a wave has two speeds. Most of it comes from adding two waves.',
    chapters: [
      { t: 'The bump that came back upside down', sub: 'A rope, a wall and a doctor', s: [
        { k: 'draw', h: 'Same rope, same flick',
          n: "Flick a rope that's tied to a wall. The bump runs out, and comes back upside down. Now tie the end to a ring that slides on a pole. Same rope, same flick, and the bump comes back the right way up. The reason is also the reason a doctor puts cold jelly on your skin before a scan.",
          items: [
            ...curve(90, 840, 60, tied, { col: 'gold', at: 0 }),
            { t: 'rect', x: 840, y: 130, w: 26, h: 150, col: 'ink', fill: 'rgba(240,244,232,.22)', at: 0 },
            { t: 'text', x: 90, y: 290, s: 'tied to a wall', col: 'dim', px: 19, at: 0 },
            { t: 'text', x: 820, y: 290, s: 'back upside down', col: 'rose', al: 'r', at: 1 },
            ...curve(90, 840, 60, free, { col: 'gold', at: 2 }),
            { t: 'line', x1: 840, y1: 286, x2: 840, y2: 470, col: 'ink', w: 4, at: 2 },
            { t: 'circle', x: 840, y: free(840), r: 9, col: 'ink', w: 4, at: 2, dur: 0.1 },
            { t: 'text', x: 90, y: 465, s: 'tied to a sliding ring', col: 'dim', px: 19, at: 2 },
            { t: 'text', x: 820, y: 465, s: 'back the right way up', col: 'lime', al: 'r', at: 3 } ] },
        { k: 'pts', h: 'What you will be able to do',
          p: ['Say how much of a wave comes back at any border', 'Find the notes of strings and pipes', 'Tell the two speeds of a wave apart', 'Work out the pitch of a moving siren, and the bang of a jet'],
          n: "Soon you'll know how much comes back at any border, and you'll use it on pipes, sirens and jets." },
      ] },

      { t: 'What a wave carries', sub: 'Speed, and how hard the rope is to shake', s: [
        { k: 'draw', h: 'The shape travels, the rope does not',
          n: "Here's a steady wave on a rope. Follow one crest: it runs to the right. Now watch a bead glued to the rope. It only goes up and down. So the wave carries energy, and no rope. From crest to crest is the wavelength, lambda. From the middle up to a crest is the amplitude, A.",
          items: [
            ...curve(90, 870, 64, run, { col: 'gold', at: 0 }),
            { t: 'mover', x: crest, y: 225, r: 9, col: 'rose', at: 0 },
            { t: 'text', x: 90, y: 128, s: 'this crest runs at $v$', col: 'rose', at: 1 },
            { t: 'line', x1: 540, y1: 215, x2: 540, y2: 385, col: 'dim', w: 1.8, dash: [5, 6], at: 2 },
            { t: 'circle', x: 540, y: run(540), r: 11, col: 'blue', fill: 'blue', at: 0, dur: 0.1 },
            { t: 'text', x: 540, y: 412, s: 'the bead stays at its $x$', col: 'blue', al: 'c', at: 3 },
            { t: 'line', x1: crest, y1: '185'+late(D1), x2: crest + '+260', y2: '185'+late(D1), col: 'lime', w: 3, at: 0, dur: 0.3 },
            { t: 'line', x1: crest, y1: '175'+late(D1), x2: crest, y2: '195'+late(D1), col: 'lime', w: 3, at: 0, dur: 0.3 }, { t: 'line', x1: crest + '+260', y1: '175'+late(D1), x2: crest + '+260', y2: '195'+late(D1), col: 'lime', w: 3, at: 0, dur: 0.3 },
            { t: 'text', x: 870, y: 128, s: 'crest to crest: $\\lambda$', col: 'lime', al: 'r', at: 5 },
            { t: 'line', x1: 90, y1: 300, x2: 870, y2: 300, col: 'dim', w: 1.4, dash: [4, 7], at: 6 },
            { t: 'brace', x1: 72, y1: 300, x2: 72, y2: 225, col: 'ink', at: 6 }, { t: 'text', x: 60, y: 262, s: '$A$', al: 'r', at: 6 },
            { t: 'text', x: 480, y: 475, s: '$y = A\\cos(kx-\\omega t),\\qquad k = \\frac{2\\pi}{\\lambda},\\qquad \\omega = 2\\pi\\nu$', al: 'c', px: 24, at: 6.5 } ] },
        { k: 'eq', h: 'Two numbers describe the rope',
          lines: ['v = \\frac{\\omega}{k} = \\nu\\lambda', 'v = \\sqrt{\\frac{F}{\\mu}}', 'Z = \\sqrt{F\\mu}', 'P = \\tfrac12\\,Z\\,\\omega^2A^2'], box: 2,
          note: '$F$: tension. $\\mu$: mass per metre. For sound $Z = \\rho v$, and $P$ is the power per square metre.',
          n: 'The crest moves one wavelength in each period, so v is nu lambda. On a rope, v is the square root of tension over mass per metre: pull harder and it is quicker. The second number is the impedance, Z, which says how hard the rope is to shake. The power the wave carries goes as Z, and as the amplitude squared.' },
        { k: 'q', q: 'You pull a rope four times as hard. What happens to the speed $v$ of its waves and to its impedance $Z$?',
          qn: 'You pull a rope four times as hard. What happens to the speed of its waves, and to its impedance?',
          o: ['both become 4 times as large', 'both double', '$v$ doubles, $Z$ stays the same', '$v$ doubles, $Z$ halves'], c: 1, a: 'Both double',
          w: ['$v = \\sqrt{F/\\mu}$ and $Z = \\sqrt{F\\mu}$: each has $\\sqrt F$, and $\\sqrt4 = 2$', 'A forgets the root', 'C and D treat $Z$ as if only the mass mattered. A tight rope is harder to shake too'],
          an: 'Both double. Each has the square root of the tension in it, and root four is two. Four times forgets the root. And a tight rope is harder to shake, so Z cannot stay or fall.' },
      ] },

      { t: 'At the border', sub: 'Who is harder to shake?', s: [
        { k: 'draw', h: 'A light rope meets a heavy one',
          n: 'Tie a light rope to one four times as heavy, and pull them tight. The heavy one has twice the impedance. Send in a bump, and watch the knot. A third of the height comes back, upside down. Two thirds go on, at half the speed, so that bump is squeezed.',
          items: [
            { t: 'line', x1: 90, y1: 310, x2: 480, y2: 310, col: 'gold', w: 3.4, at: 0, until: 2 }, { t: 'line', x1: 480, y1: 310, x2: 870, y2: 310, col: 'blue', w: 9, at: 0, until: 2 },
            { t: 'text', x: 285, y: 440, s: 'light: $\\mu,\\ Z_1$', col: 'gold', al: 'c', at: 0 }, { t: 'text', x: 675, y: 440, s: 'heavy: $4\\mu,\\ Z_2 = 2Z_1$', col: 'blue', al: 'c', at: 1 },
            ...curve(90, 480, 46, light, { col: 'gold', at: 2 }), ...curve(480, 870, 60, heavy, { col: 'blue', w: 9, at: 2 }),
            { t: 'circle', x: 480, y: light(480), r: 9, col: 'ink', fill: 'ink', at: 2, dur: 0.1 },
            { t: 'text', x: 150, y: 372, s: '$-\\frac13$', col: 'rose', al: 'c', px: 26, at: 3.6 }, { t: 'text', x: 650, y: 215, s: '$+\\frac23$', col: 'blue', al: 'c', px: 26, at: 4.5 },
            { t: 'text', x: 200, y: 180, s: 'sent in: height $1$', col: 'gold', al: 'c', at: 2 } ] },
        { k: 'eq', h: 'Two rules at the knot',
          lines: ['1 + r = t', 'Z_1(1 - r) = Z_2\\,t', 'r = \\frac{Z_1 - Z_2}{Z_1 + Z_2},\\qquad t = \\frac{2Z_1}{Z_1 + Z_2}', '\\text{energy sent back} = r^2'], box: 2,
          note: 'Wall: $Z_2\\to\\infty$, $r = -1$. Sliding ring: $Z_2 = 0$, $r = +1$.',
          n: 'Where does the third come from? The rope does not tear, so both sides of the knot move together: one plus r equals t. And the forces on the knot balance, which gives the second line. Solve them. Now make Z two enormous, a wall: r is minus one, upside down. Make it nothing, a ring: r is plus one.' },
        { k: 'calc', h: 'Why the doctor uses jelly', q: 'Ultrasound goes from air ($Z = 410$) into skin ($1.6\\times10^6$), and on to bone ($6\\times10^6$, all in $\\text{kg m}^{-2}\\text{s}^{-1}$). What share of the energy gets into the skin? What changes with jelly of $Z = 1.5\\times10^6$? What share comes back from the bone?',
          qn: 'Air has an impedance of four hundred and ten, skin one point six million, and bone six million. What share of ultrasound gets into the skin? What does jelly with one point five million change? And what share comes back from bone?',
          fig: [
            { t: 'text', x: 750, y: 118, s: 'no jelly', col: 'dim', al: 'c', px: 18 },
            { t: 'rect', x: 740, y: 135, w: 180, h: 135, col: 'rose', fill: 'rgba(246,165,138,.14)' }, { t: 'text', x: 660, y: 252, s: 'air', col: 'dim', al: 'c', px: 18 }, { t: 'text', x: 830, y: 252, s: 'skin', col: 'rose', al: 'c', px: 18 },
            { t: 'arrow', x1: 590, y1: 165, x2: 732, y2: 165, col: 'gold', w: 7 },
            { t: 'arrow', x1: 732, y1: 205, x2: 590, y2: 205, col: 'rose', w: 7, step: 0 }, { t: 'arrow', x1: 748, y1: 185, x2: 820, y2: 185, col: 'blue', w: 1.2, step: 0 }, { t: 'text', x: 828, y: 185, s: '$0.1\\%$', col: 'blue', px: 18, step: 0 },
            { t: 'text', x: 750, y: 308, s: 'with jelly', col: 'dim', al: 'c', px: 18 },
            { t: 'rect', x: 590, y: 325, w: 150, h: 140, col: 'lime', fill: 'rgba(228,238,178,.12)' }, { t: 'rect', x: 740, y: 325, w: 120, h: 140, col: 'rose', fill: 'rgba(246,165,138,.14)' }, { t: 'rect', x: 860, y: 325, w: 60, h: 140, col: 'ink', fill: 'rgba(240,244,232,.25)' },
            { t: 'text', x: 665, y: 447, s: 'jelly', col: 'lime', al: 'c', px: 18 }, { t: 'text', x: 800, y: 447, s: 'skin', col: 'rose', al: 'c', px: 18 }, { t: 'text', x: 890, y: 447, s: 'bone', al: 'c', px: 18 },
            { t: 'arrow', x1: 600, y1: 355, x2: 852, y2: 355, col: 'gold', w: 7, step: 1 },
            { t: 'arrow', x1: 852, y1: 400, x2: 800, y2: 400, col: 'rose', w: 3, step: 2 }, { t: 'text', x: 793, y: 400, s: '$34\\%$', col: 'rose', al: 'r', px: 19, step: 2 } ],
          steps: [
            { s: '$r^2 = \\left(\\dfrac{410 - 1.6\\times10^6}{410 + 1.6\\times10^6}\\right)^2 = 0.999$', why: 'from air to skin the impedance jumps by a factor of 4000', n: 'From air to skin, r squared is zero point nine nine nine. Only a tenth of a percent gets in. The scanner would see nothing but the surface of your skin.' },
            { s: 'Jelly to skin: $r^2 = \\left(\\dfrac{0.1}{3.1}\\right)^2 = 0.001$', why: 'the millions cancel; only the ratio matters', n: 'Jelly and skin are nearly alike. Now r squared is one thousandth, and nearly everything gets in.' },
            { s: 'Skin to bone: $r^2 = \\left(\\dfrac{1.6 - 6}{1.6 + 6}\\right)^2 = 0.34$', why: 'a strong echo draws a bright line', n: 'At the bone, minus four point four over seven point six, squared: about a third comes back. That is the bright line in the picture.' } ] },
        { k: 'q', q: 'A wave meets a border where the impedance jumps from $1$ to $9$. What share of its energy comes back?',
          qn: 'A wave meets a border where the impedance jumps from one to nine. What share of its energy comes back?',
          o: ['$20\\%$', '$36\\%$', '$64\\%$', '$80\\%$'], c: 2, a: '$\\left(\\dfrac{1-9}{1+9}\\right)^2 = 0.64$',
          w: ['$r = -0.8$, and energy goes as the height squared', '$80\\%$ is the height, not the energy', '$36\\%$ is the share that goes on', '$20\\%$ is $t$, the height that goes on'],
          an: 'Sixty four percent. r is minus zero point eight, and energy goes as the square. Eighty is the height. Thirty six percent is what goes on.' },
        { k: 'tip', warn: true, h: 'The heights do not add to one', wrong: '$r + t = 1$', strikeAt: 1,
          p: 'Heights: $1 + r = t$. Onto a light rope $t$ can be nearly $2$. Energies add to one: $r^2 + \\dfrac{Z_2}{Z_1}\\,t^2 = 1$.',
          n: 'Lots of people write r plus t equals one. The knot says one plus r equals t. Going onto a light rope, the passed bump can be nearly twice as high as the one you sent. It still carries less energy, because a light rope is so easy to shake. Only the energies add to one.' },
        { k: 'draw', h: 'How to get no echo at all',
          n: 'Jelly fixes the gap, but you can also cancel an echo. Put a layer between the two media, a quarter of a wavelength thick, with an impedance half way between them, as a ratio. Each face sends back an equal echo. The second went across and back, so it is half a wave late. Crest meets trough, and the sum is flat. Your glasses wear this coating.',
          items: [
            { t: 'rect', x: 560, y: 110, w: 90, h: 150, col: 'lime', fill: 'rgba(228,238,178,.14)', at: 1 }, { t: 'rect', x: 650, y: 110, w: 240, h: 150, col: 'blue', fill: 'rgba(140,200,255,.14)', at: 0 },
            { t: 'text', x: 770, y: 235, s: '$Z_3$', col: 'blue', al: 'c', at: 0 }, { t: 'text', x: 605, y: 235, s: '$\\sqrt{Z_1Z_3}$', col: 'lime', al: 'c', px: 17, at: 1.6 }, { t: 'text', x: 110, y: 235, s: '$Z_1$', col: 'gold', al: 'c', at: 0 },
            { t: 'brace', x1: 560, y1: 278, x2: 650, y2: 278, col: 'lime', at: 1.3 }, { t: 'text', x: 662, y: 280, s: '$\\lambda/4$', col: 'lime', px: 18, at: 1.3 },
            { t: 'arrow', x1: 90, y1: 135, x2: 552, y2: 135, col: 'gold', w: 4, at: 0 },
            { t: 'arrow', x1: 552, y1: 165, x2: 380, y2: 165, col: 'rose', w: 3, at: 2 }, { t: 'text', x: 370, y: 165, s: 'echo 1', col: 'rose', al: 'r', px: 18, at: 2 },
            { t: 'arrow', x1: 560, y1: 135, x2: 644, y2: 135, col: 'gold', w: 3, at: 2.4 }, { t: 'arrow', x1: 644, y1: 200, x2: 380, y2: 200, col: 'violet', w: 3, at: 2.6 }, { t: 'text', x: 370, y: 200, s: 'echo 2', col: 'violet', al: 'r', px: 18, at: 2.6 },
            ...curve(180, 890, 60, e1, { col: 'rose', at: 2 }), ...curve(180, 890, 60, e2, { col: 'violet', at: 2 }),
            { t: 'text', x: 60, y: 330, s: 'echo 1', col: 'rose', px: 18, at: 2 }, { t: 'text', x: 60, y: 405, s: 'echo 2', col: 'violet', px: 18, at: 3 },
            { t: 'line', x1: 180, y1: 475, x2: 890, y2: 475, col: 'lime', w: 4, at: 4 }, { t: 'text', x: 60, y: 475, s: 'the sum', col: 'lime', px: 18, at: 4 } ] },
      ] },

      { t: 'Waves that stand still', sub: 'The echo meets the next wave', s: [
        { k: 'draw', h: 'One goes right, one goes left',
          n: 'Keep shaking the rope, and every echo runs into the next wave coming. So you have two equal waves, one going right, one going left. Add them up, point by point. The sum goes nowhere. It swings on the spot. At these points the two always cancel, and the rope never moves. They are the nodes, half a wavelength apart.',
          items: [
            ...curve(190, 860, 56, gr, { col: 'gold', at: 1 }), { t: 'text', x: 40, y: 165, s: 'going right', col: 'gold', px: 19, at: 1 },
            ...curve(190, 860, 56, gl, { col: 'blue', at: 1 }), { t: 'text', x: 40, y: 270, s: 'going left', col: 'blue', px: 19, at: 1 },
            ...curve(190, 860, 56, st, { col: 'lime', w: 4.4, at: 1 }), { t: 'text', x: 40, y: 420, s: 'the sum', col: 'lime', px: 19, at: 2 },
            ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'circle', x: 190 + 134 * i, y: 420, r: 7, col: 'rose', fill: 'rose', at: 5 })),
            { t: 'brace', x1: 324, y1: 505, x2: 458, y2: 505, col: 'rose', at: 6 }, { t: 'text', x: 470, y: 505, s: '$\\lambda/2$ from node to node', col: 'rose', px: 19, at: 6 } ] },
        { k: 'draw', h: 'Which waves fit in a pipe?',
          n: "In a pipe it's air that swings. At an open end it swings most. At a closed end it can't move: a node. So a pipe open at both ends fits half a wave, or a whole one, and its notes go one, two, three. Close one end, and only a quarter wave fits. That's twice as long, so an octave lower. Next comes three quarters: three times the note, never twice.",
          items: [
            { t: 'text', x: 90, y: 116, s: 'open at both ends', col: 'dim', px: 18, at: 0 }, ...pipe(90, 136, u => Math.cos(PI * u), false, 1),
            { t: 'text', x: 265, y: 228, s: '$L = \\frac12\\lambda$: lowest note $\\frac{v}{2L}$', col: 'lime', al: 'c', at: 3 },
            ...pipe(530, 136, u => Math.cos(2 * PI * u), false, 3.5), { t: 'text', x: 705, y: 228, s: '$L = \\lambda$: twice the note', col: 'lime', al: 'c', at: 3.7 },
            { t: 'text', x: 90, y: 300, s: 'closed at one end', col: 'dim', px: 18, at: 2 }, ...pipe(90, 320, u => Math.cos(PI * u / 2), true, 2),
            { t: 'text', x: 265, y: 412, s: '$L = \\frac14\\lambda$: lowest note $\\frac{v}{4L}$', col: 'lime', al: 'c', at: 4 },
            ...pipe(530, 320, u => Math.cos(3 * PI * u / 2), true, 6), { t: 'text', x: 705, y: 412, s: '$L = \\frac34\\lambda$: three times the note', col: 'lime', al: 'c', at: 6 },
            { t: 'text', x: 480, y: 485, s: 'open: $1, 2, 3, 4\\ldots$ times the lowest note $\\qquad$ closed: $1, 3, 5, 7\\ldots$ times', col: 'gold', al: 'c', at: 6.6 } ] },
        { k: 'calc', h: 'The flute and the clarinet', q: 'A flute (open at both ends) and a clarinet (closed by the lips) are both $60\\,\\text{cm}$ long. Sound runs at $345\\,\\text{m s}^{-1}$. Find the lowest note of each, and the next note when you blow harder.',
          qn: 'A flute, open at both ends, and a clarinet, closed by the lips, are both sixty centimetres long. Sound runs at three hundred and forty five metres per second. Find the lowest note of each, and the next one up.',
          fig: [
            { t: 'text', x: 590, y: 150, s: 'flute', col: 'dim', px: 19 }, { t: 'line', x1: 590, y1: 175, x2: 910, y2: 175, w: 4 }, { t: 'line', x1: 590, y1: 235, x2: 910, y2: 235, w: 4 },
            { t: 'path', pts: pts(590, 910, 60, x => 205 - 23 * Math.cos(PI * (x - 590) / 320)), col: 'lime', w: 3.4, step: 0 }, { t: 'path', pts: pts(590, 910, 60, x => 205 + 23 * Math.cos(PI * (x - 590) / 320)), col: 'lime', w: 3.4, step: 0 },
            { t: 'text', x: 590, y: 315, s: 'clarinet', col: 'dim', px: 19 }, { t: 'line', x1: 590, y1: 340, x2: 910, y2: 340, w: 4 }, { t: 'line', x1: 590, y1: 400, x2: 910, y2: 400, w: 4 }, { t: 'line', x1: 590, y1: 340, x2: 590, y2: 400, w: 8 },
            { t: 'path', pts: pts(590, 910, 60, x => 370 - 23 * Math.sin(PI * (x - 590) / 640)), col: 'lime', w: 3.4, step: 1 }, { t: 'path', pts: pts(590, 910, 60, x => 370 + 23 * Math.sin(PI * (x - 590) / 640)), col: 'lime', w: 3.4, step: 1 },
            { t: 'text', x: 640, y: 424, s: 'lips', col: 'dim', al: 'r', px: 17 } ],
          steps: [
            { s: 'Flute: $\\nu = \\dfrac{v}{2L} = \\dfrac{345}{1.2} = 288\\,\\text{Hz}$', why: 'half a wave fits', n: 'Half a wave fits in the flute, so lambda is one point two metres, and the note is two hundred and eighty eight hertz.' },
            { s: 'Clarinet: $\\nu = \\dfrac{v}{4L} = \\dfrac{345}{2.4} = 144\\,\\text{Hz}$', why: 'a quarter wave fits', n: 'Only a quarter of a wave fits in the clarinet. Twice the wavelength, half the note: one hundred and forty four. Same length, an octave lower.' },
            { s: 'Flute: $2\\times287.5 = 575\\,\\text{Hz}$. Clarinet: $3\\times143.75 = 431\\,\\text{Hz}$', why: 'a closed pipe skips the even ones', n: 'Blow harder. The flute doubles, to five hundred and seventy five. The clarinet skips two and goes to three: four hundred and thirty one. That is why its fingering is so awkward.' } ] },
        { k: 'q', q: 'A pipe closed at one end is $0.50\\,\\text{m}$ long. Sound runs at $340\\,\\text{m s}^{-1}$. Its second lowest note is',
          qn: 'A pipe closed at one end is half a metre long. Sound runs at three hundred and forty metres per second. What is its second lowest note?',
          o: ['$170\\,\\text{Hz}$', '$340\\,\\text{Hz}$', '$510\\,\\text{Hz}$', '$680\\,\\text{Hz}$'], c: 2, a: '$3\\times\\dfrac{340}{4(0.50)} = 510\\,\\text{Hz}$',
          w: ['Lowest: $v/4L = 170\\,\\text{Hz}$. The next is three times that', '$340\\,\\text{Hz}$ is twice the lowest, which a closed pipe cannot do', '$680\\,\\text{Hz}$ is the second note of a pipe open at both ends'],
          an: 'Five hundred and ten hertz. The lowest is one hundred and seventy, and the next is three times that. Three hundred and forty is the even one that a closed pipe skips. Six hundred and eighty belongs to an open pipe.' },
      ] },

      { t: 'The two speeds of a wave', sub: 'Nearly equal waves, added', s: [
        { k: 'draw', h: 'Two notes a hair apart',
          n: "Now add two waves that are nearly the same. Here are two notes, one a little higher. At first they are in step, and loud. Then the quick one gets ahead, until crest meets trough: silence. Then they agree again. You hear one note that swells and fades, and the number of swells in a second is the difference of the two notes. Piano tuners listen for it.",
          items: [
            { t: 'path', pts: pts(90, 720, 700, x => 150 - 22 * Math.cos(2 * PI * 20 * (x - 90) / 630)), col: 'gold', w: 2.2, at: 1, dur: 1.5 }, { t: 'path', pts: pts(90, 720, 700, x => 220 - 22 * Math.cos(2 * PI * 23 * (x - 90) / 630)), col: 'blue', w: 2.2, at: 1.4, dur: 1.5 },
            { t: 'text', x: 736, y: 150, s: '$\\nu_1$ (drawn: 20)', col: 'gold', px: 18, at: 1 }, { t: 'text', x: 736, y: 220, s: '$\\nu_2$ (drawn: 23)', col: 'blue', px: 18, at: 1.4 },
            { t: 'path', pts: pts(90, 720, 900, x => 365 - 42 * (Math.cos(2 * PI * 20 * (x - 90) / 630) + Math.cos(2 * PI * 23 * (x - 90) / 630))), col: 'lime', w: 2.2, at: 2, dur: 3 },
            { t: 'path', pts: pts(90, 720, 200, x => 365 - 84 * Math.abs(Math.cos(3 * PI * (x - 90) / 630))), col: 'rose', w: 2.2, dash: [7, 6], at: 5, dur: 2 },
            { t: 'line', x1: `90+630*${BP}`, y1: 120, x2: `90+630*${BP}`, y2: 455, col: 'ink', w: 2, at: 3 },
            { t: 'circle', x: 830, y: 365, r: `8+52*abs(cos(9.42478*${BP}))`, col: 'lime', fill: 'rgba(228,238,178,.3)', at: 3, dur: 0.1 }, { t: 'text', x: 830, y: 452, s: 'how loud', col: 'lime', al: 'c', px: 18, at: 3 },
            { t: 'arrow', x1: 90, y1: 470, x2: 730, y2: 470, col: 'dim', w: 1.8, at: 1 }, { t: 'text', x: 720, y: 495, s: 'one second', col: 'dim', al: 'r', px: 18, at: 1 },
            { t: 'text', x: 250, y: 497, s: '$\\nu_{\\text{beat}} = |\\nu_1 - \\nu_2|$', col: 'rose', at: 5 } ] },
        { k: 'q', q: 'A string sounds at $256\\,\\text{Hz}$. Together with a second string you hear 4 beats a second. You tighten the second string a little, and the beats get faster. At first, the second string sounded at',
          qn: 'A string sounds at two hundred and fifty six hertz. With a second string you hear four beats a second. You tighten the second one a little, and the beats get faster. What was its note at first?',
          o: ['$252\\,\\text{Hz}$', '$258\\,\\text{Hz}$', '$260\\,\\text{Hz}$', '$264\\,\\text{Hz}$'], c: 2, a: '$256 + 4 = 260\\,\\text{Hz}$',
          w: ['Four beats: it is $252$ or $260$', 'Tightening raises its note. The gap grew, so it was already above', '$252$ would have moved nearer, and the beats would slow down', '$258$ halves the 4, $264$ doubles it'],
          an: 'Two hundred and sixty. Four beats means four above or four below. Tightening raises the note, and the gap grew, so it was above already. From two hundred and fifty two it would have come nearer.' },
        { k: 'draw', h: 'Crests run through the group',
          n: "Spread those swells out in space, and you get groups of waves. This is one, on deep water. The rose line is its outline, and that's where the energy is. Now follow one crest. It's born at the back, runs through the group, and dies at the front. The crests go at twice the speed of the group. Throw a stone in a pond and you can see it.",
          items: [
            ...curve(60, 900, 210, pack, { col: 'gold', w: 3, at: 1 }),
            ...curve(60, 900, 50, x => env(x, '-'), { col: 'rose', w: 2, at: 1 }), ...curve(60, 900, 50, x => env(x, '+'), { col: 'rose', w: 2, at: 1 }),
            { t: 'circle', x: CX, y: CY, r: 10, col: 'ink', fill: 'ink', at: 1, dur: 0.1 },
            { t: 'text', x: 60, y: 130, s: 'one crest: phase speed $v_p = \\frac{\\omega}{k}$', col: 'gold', at: 3 },
            { t: 'text', x: 900, y: 130, s: 'the group: $v_g = \\frac{d\\omega}{dk}$', col: 'rose', al: 'r', at: 5 },
            { t: 'text', x: 480, y: 475, s: 'deep water: $v_g = \\frac12\\,v_p$', al: 'c', px: 24, at: 5.5 } ] },
        { k: 'eq', h: 'Where the two speeds come from',
          lines: ['2\\cos\\!\\frac{\\Delta k\\,x - \\Delta\\omega\\,t}{2}\\;\\cos(\\bar k x - \\bar\\omega t)', 'v_p = \\frac{\\omega}{k},\\qquad v_g = \\frac{\\Delta\\omega}{\\Delta k}\\to\\frac{d\\omega}{dk}', '\\omega^2 = gk \\;\\Rightarrow\\; v_g = \\frac{g}{2\\omega} = \\tfrac12\\,v_p', 'v_g = \\frac{gT}{4\\pi}'], box: 1,
          note: 'Deep water only. If $\\omega = vk$ exactly, the two speeds are equal and every shape keeps its form.',
          n: 'The sum of two near waves is a quick cosine times a slow one. The quick one is the crests, and runs at omega over k. The slow one is the outline, and runs at delta omega over delta k: the derivative. On deep water omega squared is g k. Differentiate, and you get g over two omega, half the speed of the crests. So long waves, with long periods, win the race.' },
        { k: 'draw', h: 'One storm, two swells',
          n: 'A storm stirs up long waves and short waves together. Then they race across the ocean. The swell with a period of twenty seconds pulls ahead. The one with sixteen seconds falls behind, and gets there later. So from the delay on the beach, you can say how far away the storm was.',
          items: [
            { t: 'circle', x: 130, y: 255, r: 88, col: 'violet', dash: [8, 7], at: 0 }, { t: 'text', x: 130, y: 370, s: 'storm', col: 'violet', al: 'c', at: 0 },
            { t: 'rect', x: 800, y: 120, w: 100, h: 300, col: 'gold2', fill: 'rgba(245,220,162,.25)', at: 0 }, { t: 'text', x: 850, y: 270, s: 'beach', col: 'gold2', al: 'c', at: 0 },
            ...curve(60, 800, 150, swell(200, 80, 60, 8), { col: 'gold', at: 1 }), ...curve(60, 800, 220, swell(310, 64, 38.4, 10), { col: 'blue', at: 1 }),
            { t: 'text', x: 480, y: 140, s: 'period $20\\,\\text{s}$', col: 'gold', al: 'c', at: 2 }, { t: 'text', x: 480, y: 370, s: 'period $16\\,\\text{s}$', col: 'blue', al: 'c', at: 3 },
            { t: 'arrow', x1: 130, y1: 470, x2: 800, y2: 470, col: 'dim', w: 2, at: 1 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'line', x1: 130 + 128 * i, y1: 463, x2: 130 + 128 * i, y2: 477, col: 'dim', w: 2, at: 1 })), ...[1, 2, 3, 4, 5].map(i => ({ t: 'text', x: 130 + 128 * i, y: 498, s: String(i), col: 'dim', al: 'c', px: 17, at: 1 })),
            { t: 'text', x: 818, y: 470, s: 'days', col: 'dim', px: 18, at: 1 }, { t: 'mover', x: `130+64*${least('t', 10)}`, y: 470, r: 8, col: 'rose', at: 1 } ] },
        { k: 'calc', h: 'How far away was the storm?', q: 'Surfers see swell with a period of $20\\,\\text{s}$. Exactly $24$ hours later the swell arriving has a period of $16\\,\\text{s}$. Both started in the same storm, over deep water. How far away was it? ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'Surfers see swell with a period of twenty seconds. Twenty four hours later the swell has a period of sixteen seconds. Both come from one storm, over deep water. How far away was it?',
          fig: [
            { t: 'graph', x: 620, y: 150, w: 280, h: 270, xr: [0, 5.6], yr: [0, 6500], xt: [1, 2, 3, 4, 5], yt: [[2000, '2'], [4000, '4'], [6000, '6']], fns: [{ f: '1349*x', col: 'gold', b: 4 }, { f: '1079.1*x', col: 'blue', b: 5 }] },
            { t: 'text', x: 634, y: 130, s: 'distance, thousand km', col: 'dim', px: 17 }, { t: 'text', x: 900, y: 460, s: 'days', col: 'dim', al: 'r', px: 17 },
            { t: 'line', x1: 620, y1: 195.9, x2: 900, y2: 195.9, col: 'rose', w: 2, dash: [6, 6], step: 2 }, { t: 'text', x: 630, y: 178, s: '$D$', col: 'rose', step: 2 },
            { t: 'text', x: 722, y: 262, s: '$20\\,\\text{s}$', col: 'gold', al: 'r', px: 18 }, { t: 'text', x: 810, y: 300, s: '$16\\,\\text{s}$', col: 'blue', px: 18 } ],
          steps: [
            { s: '$v_g = \\dfrac{gT}{4\\pi}$: $\\;15.61$ and $12.49\\,\\text{m s}^{-1}$', why: 'swell, like energy, travels at the group speed', n: 'The swell travels at the group speed, not the crest speed. That gives fifteen point six one and twelve point four nine metres per second.' },
            { s: '$\\dfrac{D}{12.49} - \\dfrac{D}{15.61} = 86\\,400\\,\\text{s}$', why: 'same start, one day between the arrivals', n: 'Same distance, same start. So the two travel times differ by one day, eighty six thousand four hundred seconds.' },
            { s: '$D = 5.40\\times10^{6}\\,\\text{m} = 5400\\,\\text{km}$', why: 'the journeys took 4 and 5 days', n: 'Solve it: five thousand four hundred kilometres. The journeys took four days and five. If you use the crest speed, you put the storm twice as far away.' } ] },
        { k: 'tip', more: true, h: 'Crests faster than light',
          p: 'High above the Earth $\\omega^2 = \\omega_p^2 + c^2k^2$, so $v_p > c$ but $v_g < c$, with $v_pv_g = c^2$. Messages and energy go with $v_g$.',
          n: 'High in the atmosphere, radio waves have crests that run faster than light. Nobody can use them: a crest is only a place where the sum happens to be high. Whatever carries a message travels with the group, and the group is slower than light. The product of the two speeds is exactly c squared.' },
      ] },

      { t: 'When the source moves', sub: 'From a siren to a sonic boom', s: [
        { k: 'draw', h: 'Every ring stays where it was made',
          n: 'A siren drives to the right, and sends out a ring with every beat. Each ring spreads from the place where it was made. The siren runs after its own rings. So ahead the crests are squeezed, and she hears a higher note. Behind they are stretched, and he hears a lower one.',
          items: [
            ...rings(12, 0.6, 300, 30, 70, 290, 180, { col: 'gold', at: 0 }),
            { t: 'circle', x: `300+30*${loop(12)}`, y: 290, r: 12, col: 'violet', fill: 'violet', at: 0, dur: 0.1 }, { t: 'text', x: 480, y: 500, s: 'the siren, at speed $v_s$', col: 'violet', al: 'c', at: 2 },
            { t: 'person', x: 885, y: 300, s: 0.9, col: 'rose', face: 'happy', at: 3 }, { t: 'text', x: 885, y: 400, s: 'higher', col: 'rose', al: 'c', at: 3 },
            { t: 'person', x: 75, y: 300, s: 0.9, col: 'blue', face: 'flat', at: 4 }, { t: 'text', x: 75, y: 400, s: 'lower', col: 'blue', al: 'c', at: 4 } ] },
        { k: 'eq', h: 'The Doppler effect',
          lines: ['\\lambda\' = \\frac{v - v_s}{\\nu}', '\\nu\' = \\nu\\,\\frac{v}{v - v_s}\\quad\\text{(source comes)}', '\\nu\' = \\nu\\,\\frac{v + v_o}{v}\\quad\\text{(you go to it)}'], box: 1,
          note: 'Going away: change the sign. An echo from something moving is shifted twice: $\\Delta\\nu \\approx \\dfrac{2v}{c}\\,\\nu$ for radar.',
          n: 'In one period the sound runs v over nu, but the siren follows by its own speed over nu. That is the squeezed wavelength. Divide v by it, and you have the new note. If you move instead, the waves stay the same length and you just meet them more often, so the formula is different. An echo off a moving car is shifted twice, and that is how a speed gun works.' },
        { k: 'q', q: 'A siren of $600\\,\\text{Hz}$ comes towards you at $30\\,\\text{m s}^{-1}$. Sound runs at $340\\,\\text{m s}^{-1}$. You hear',
          qn: 'A siren of six hundred hertz comes towards you at thirty metres per second. Sound runs at three hundred and forty. What do you hear?',
          o: ['$551\\,\\text{Hz}$', '$653\\,\\text{Hz}$', '$658\\,\\text{Hz}$', '$716\\,\\text{Hz}$'], c: 2, a: '$600\\times\\dfrac{340}{340-30} = 658\\,\\text{Hz}$',
          w: ['The source moves: divide by $v - v_s = 310$', '$551$ has the sign for a siren going away', '$653$ is for you driving towards a siren at rest', '$716$ shifts twice, as for an echo'],
          an: 'Six hundred and fifty eight. The source moves, so it is three hundred and forty over three hundred and ten. Five hundred and fifty one is for a siren going away. Six fifty three is for you driving at it. Seven sixteen is an echo.' },
        { k: 'draw', h: 'Faster than its own sound',
          n: 'Now let the source be faster than its sound: a jet at Mach one point five. It leaves every ring behind. The rings pile up along a line on each side, a cone in space. Where that line touches the ground, the sound of a long stretch of flight arrives all at once. Bang. And it drags along behind the jet the whole way.',
          items: [
            ...rings(7, 0.4, 120, 105, 70, 285, 200, { col: 'rgba(232,189,98,.75)', at: 0 }),
            { t: 'line', x1: MX, y1: 285, x2: `${MX}-0.7454*${ML}`, y2: `285+0.6667*${ML}`, col: 'rose', w: 4, at: 0, dur: 0.1 }, { t: 'line', x1: MX, y1: 285, x2: `${MX}-0.7454*${least(ML, '270')}`, y2: `285-0.6667*${least(ML, '270')}`, col: 'rose', w: 4, at: 0, dur: 0.1 },
            { t: 'art', x: MX, y: 285, at: 0, dur: 0.1, paths: [{ d: 'M26 0 L-14 -7 L-30 -20 L-26 0 L-30 20 L-14 7 Z', fill: 'violet', col: 'ink', w: 1.5 }] },
            { t: 'rect', x: 40, y: 490, w: 880, h: 22, col: 'dim', fill: 'rgba(159,179,164,.25)', at: 0 },
            { t: 'text', x: 905, y: 140, s: '$\\sin\\theta = \\dfrac{v}{v_s}$', col: 'rose', al: 'r', px: 23, at: 2.5 }, { t: 'person', x: 400, y: 444, s: 0.72, col: 'blue', face: 'flat', at: 3 } ] },
        { k: 'xq', ctx: 'A jet flies level at Mach $1.5$, at a height of $9.0\\,\\text{km}$. Take the speed of sound as $340\\,\\text{m s}^{-1}$ at every height.',
          ctxn: 'A jet flies level at Mach one point five, nine kilometres up. Take the speed of sound as three hundred and forty metres per second at every height.',
          parts: [
            { q: 'Explain why a car at $200\\,\\text{km h}^{-1}$ makes no bang, but the jet does.', qn: 'Explain why a fast car makes no bang, but the jet does.', m: 3,
              a: ['B1 The car is slower than sound, so its waves run ahead of it and arrive one after another', 'B1 The jet overtakes its waves, and the wave fronts pile up on a cone', 'B1 Sound from a long stretch of the flight reaches the ground at the same moment'],
              w: '"It breaks the sound barrier" earns nothing: the bang follows the jet all the way.',
              an: "One mark: the car's waves run ahead of it, and come one after another. One: the jet overtakes its waves, and they pile up on a cone. One: sound from a long stretch of flight arrives at once. Saying it breaks the barrier earns nothing." },
            { q: 'Find the angle between the cone and the line of flight.', qn: 'Find the angle between the cone and the line of flight.', m: 2,
              a: ['M1 $\\sin\\theta = \\dfrac{v}{v_s} = \\dfrac{1}{1.5}$', 'A1 $\\theta = 41.8^\\circ$'],
              an: 'Method: sine theta is one over one point five. Answer: forty one point eight degrees.' },
            { q: 'How long after the jet is overhead does the bang reach you?', qn: 'How long after the jet is overhead does the bang reach you?', m: 3,
              a: ['M1 The cone meets the ground $\\dfrac{9000}{\\tan41.8^\\circ} = 1.01\\times10^{4}\\,\\text{m}$ behind the jet', 'M1 Divide by the speed of the jet, $1.5\\times340 = 510\\,\\text{m s}^{-1}$', 'A1 $19.7\\,\\text{s}$'],
              w: '$9000/340 = 26\\,\\text{s}$ is the time from the point overhead, and that sound comes after the bang.',
              an: 'Method: the cone meets the ground nine thousand over tan theta behind the jet, about ten kilometres. Method: the jet covers that at five hundred and ten metres per second. Answer: nineteen point seven seconds. Nine thousand over three hundred and forty gives twenty six seconds, but that is sound sent from straight above you, and it arrives after the bang.' } ] },
        { k: 'sum', p: ['Border: $r = \\dfrac{Z_1-Z_2}{Z_1+Z_2}$, and $1 + r = t$. Energy back: $r^2$', 'Opposite waves stand: open pipe $\\dfrac{nv}{2L}$, closed pipe $\\dfrac{nv}{4L}$ with $n$ odd', 'Near waves beat: $|\\nu_1-\\nu_2|$', 'Crests: $v_p = \\dfrac{\\omega}{k}$. Group, energy, messages: $v_g = \\dfrac{d\\omega}{dk}$', 'Moving source: $\\nu\' = \\nu\\,\\dfrac{v}{v-v_s}$; faster than sound: $\\sin\\theta = \\dfrac{v}{v_s}$'],
          n: 'So, the impedances decide what comes back. Two equal waves in opposite directions stand. Two near ones beat, and make groups with a speed of their own. And a moving source squeezes its waves, until it outruns them. The lectures add elephants that talk across ten kilometres, the tsunami, and a hump of water that an engineer chased on horseback.' },
      ] },
    ],
  });
})();
