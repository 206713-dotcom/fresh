// BPhO Round 2, 6.1: waves that add, slits, films and arrays. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: waves blue, sums gold, darkness and cancelling rose, angles violet, mirrors, aerials and atoms ink, second waves green.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o), dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o);
  const path = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, at }, o), rect = (x, y, w, h, col, fill, at, o) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, o), flow = (pts, speed, at, o) => Object.assign({ t: 'flow', pts, speed, col: 'gold', at }, o), graph = (at, o) => Object.assign({ t: 'graph', at }, o);
  const GLASS = 'rgba(140,200,255,.18)', f1 = v => +v.toFixed(1);
  // N arrows nose to tail, each turned by p (an expression in t, never zero) from the last; the sum is a gold arrow
  const px = (x, A, k, p) => `(${x}+${A}*sin(${k}*(${p})/2)/sin((${p})/2)*cos(${k - 1}*(${p})/2))`, py = (y, A, k, p) => `(${y}-${A}*sin(${k}*(${p})/2)/sin((${p})/2)*sin(${k - 1}*(${p})/2))`;
  const arrows = (N, x, y, A, p, at, o) => [...Array.from({ length: N }, (_, k) => arrow(k ? px(x, A, k, p) : x, k ? py(y, A, k, p) : y, px(x, A, k + 1, p), py(y, A, k + 1, p), 'blue', at, Object.assign({ w: 4, dur: .3 }, o))), arrow(x, y, px(x, A, N, p), py(y, A, N, p), 'gold', at, Object.assign({ w: 6, dur: .3 }, o))];
  const PH = '(0.62-0.615*cos(0.35*t))';
  // the second mirror drifts through three fits; the meter shows what gets through
  const GAP = '(1.5+1.45*sin(0.4*t))', THRU = `(1/(1+60*sin(3.14159*${GAP})^2))`;
  // an array of six aerials, 70 apart, each later by 35 pixels: a beam at 30 degrees
  const TT = `(95*${L(3.8)})`, RR = i => mx(`${TT}-${35 * i}`, 0.5), AX = i => 130 + 70 * i;
  // a fuzzy star
  const star = (x, y, col, at, o) => [[58, .1], [44, .14], [31, .2], [18, .35], [8, .7]].map(([r, a]) => ({ t: 'circle', x, y, r, col: 'rgba(0,0,0,0)', fill: `rgba(${col},${a})`, at, dur: .2, ...o }));
  // the film: 50 degrees outside, index 1.33
  const I0 = 50 * Math.PI / 180, TH = Math.asin(Math.sin(I0) / 1.33), FT = 170, FA = 210, FY = 250, FB = FA + FT * Math.tan(TH), FC = FA + 2 * FT * Math.tan(TH), AD = (FC - FA) * Math.sin(I0), FDx = FA + AD * Math.sin(I0), FDy = FY - AD * Math.cos(I0), out = (x, y, l) => [f1(x + l * Math.sin(I0)), f1(y - l * Math.cos(I0))];
  // Bragg: layers 90 apart, rays at 30 degrees to them
  const B0 = Math.PI / 6, ray = (x, y, l, s) => [f1(x + s * l * Math.cos(B0)), f1(y - l * Math.sin(B0))], BD = 90 * Math.sin(B0), bp = s => [f1(300 + s * BD * Math.cos(B0)), f1(310 - BD * Math.sin(B0))];
  const mirror = (x, y1, y2, at, o) => line(x, y1, x, y2, 'ink', at, Object.assign({ w: 9 }, o));
  const N5 = k => `(sin(${k}*3.14159*(x+0.0002))/sin(3.14159*(x+0.0002)))^2`;

  BVL.add('b2-6-1', {
    title: 'Waves that add: slits, films and arrays',
    intro: 'Two mirrors that each block 95% of the light can together let all of it through. Add the waves as arrows and you can explain that, steer a radar without moving it, count atoms and make a laser tick.',
    chapters: [
      { t: 'Two mirrors and no barrier', sub: 'When blocking twice lets everything through', s: [
        { k: 'draw', h: 'Slide the second mirror',
          n: "This mirror sends back ninety five per cent of the light. Only five per cent gets through. Now put a second one behind it, just as good. Five per cent of five per cent is next to nothing. So, darkness. But watch the meter while I slide the second mirror, very slowly. There! And there! At certain places, all of the light comes through. Every bit. How can two barriers block less than one?",
          items: [
            arrow(60, 300, 300, 300, 'gold', 0, { w: 7 }), text(70, 262, 'light', 'gold', 0), mirror(310, 170, 430, 0), text(310, 148, '$95\\%$ back', 'ink', 0, { al: 'c', px: 18 }), mirror(465, 170, 430, 2, { until: 5 }), mirror(`420+30*${GAP}`, 170, 430, 5, { dur: .2 }), text(465, 148, '$95\\%$ back', 'ink', 2, { al: 'c', px: 18 }),
            text(800, 148, 'gets through', 'gold', 5, { al: 'c', px: 18 }), line(800, 190, 800, 420, 'rgba(240,244,232,.16)', 5, { w: 34, dur: .2 }), line(800, 420, 800, `419-229*${THRU}`, 'gold', 5, { w: 24, dur: .1 }), line(`430+30*${GAP}`, 300, `432+30*${GAP}+200*${THRU}`, 300, 'gold', 5, { w: 7, dur: .1 }), text(768, 190, '$100\\%$', 'dim', 5, { al: 'r', px: 18 }), text(768, 420, '$0$', 'dim', 5, { al: 'r', px: 18 }), text(465, 470, 'moving by a fraction of a wavelength', 'dim', 5.5, { al: 'c', px: 18 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Add any number of waves with one circle', 'Steer a beam with nothing that moves', 'Say what a telescope can and cannot see', 'Find the colour of a film at any angle', 'Count the atoms in a grain of salt'],
          n: "The mistake was to multiply powers. Waves add first, and you square at the end. We'll do that for many waves at once, with arrows, and it takes one circle." },
      ] },

      { t: 'Arrows on a circle', sub: 'N waves, one formula', s: [
        { k: 'draw', h: 'Six waves, nose to tail',
          n: "Give each wave an arrow. Its length is the amplitude, and its direction is the phase. Here are six equal waves, and the gold arrow is their sum. In step, they make one long line. Now let each be a little later than the last. The chain bends. The sum gets shorter. And then the chain bites its own tail, and there's nothing left. That's darkness. Bend it further, and a little light comes back.",
          items: [
            ...arrows(6, 90, 440, 62, PH, 2), text(90, 490, 'blue: six waves; gold: the sum', 'dim', 2, { px: 18 }),
            graph(2, { x: 590, y: 180, w: 300, h: 240, xr: [0, 1.3], yr: [0, 38], fns: [{ f: '(sin(3*(x+0.0001))/sin((x+0.0001)/2))^2', col: 'gold' }], xt: [[1.047, '60°']], yt: [[36, '36']], trace: { f: 0, x: PH } }), text(604, 148, 'intensity', 'gold', 2, { px: 18 }), text(890, 458, 'phase step $\\phi$', 'dim', 2, { al: 'r', px: 18 }) ] },
        { k: 'eq', h: 'Where the circle comes in', lines: ['A = 2\\rho\\,\\sin\\tfrac12\\phi', '\\text{sum} = 2\\rho\\,\\sin\\tfrac12N\\phi', '\\dfrac{I_{\\text{total}}}{I} = \\dfrac{\\sin^2(N\\phi/2)}{\\sin^2(\\phi/2)}'], box: 2, at: [1, 2, 3],
          note: 'In step: $N^2I$. At random: $NI$. First zero: $\\phi = 360^\\circ/N$.',
          n: "Equal steps and equal turns lie on a circle. Each arrow is a chord that spans the angle phi. The sum is a chord that spans N phi. Divide, and the circle has gone. So in step, you get N squared. But with random phases, only N. Nobody made any energy. The peaks are higher, and just as much narrower." },
        { k: 'calc', h: 'Five sources', q: 'Five equal sources stand in a row, in step. One alone gives $I$. Find the peak intensity, the path step where it first falls to zero, and the height of the first side peak.',
          qn: 'Five equal sources stand in a row, in step. One alone gives intensity I. Find the intensity at the peak, the path step where it first falls to zero, and the height of the first side peak.',
          fig: [ ...[0, 1, 2, 3, 4].map(i => dot(660 + 50 * i, 180, 7, 'gold')), text(760, 146, 'five sources, in step', 'dim', undefined, { al: 'c', px: 17 }), ...arrows(5, 640, 300, 48, '(0.0001+0*t)', undefined, { step: 0 }), ...Array.from({ length: 5 }, (_, k) => { const p = 2 * Math.PI / 5, A = 74; let x = 690, y = 480; for (let j = 0; j < k; j++) { x += A * Math.cos(j * p); y -= A * Math.sin(j * p); } return arrow(f1(x), f1(y), f1(x + A * Math.cos(k * p)), f1(y - A * Math.sin(k * p)), 'blue', undefined, { w: 4, step: 1 }); }), text(760, 262, '$5A$', 'gold', undefined, { al: 'c', step: 0 }), text(727, 420, 'zero', 'rose', undefined, { al: 'c', step: 1 }) ],
          steps: [
            { s: 'Peak: $5^2I = 25I$', why: 'five arrows in a line', n: 'In a line, five arrows make five times the amplitude. Square it. Twenty five.' },
            { s: 'Zero: $5\\phi = 360^\\circ$, so $\\phi = 72^\\circ$: a path step of $\\tfrac15\\lambda$', why: 'the pentagon closes', n: 'First zero when they close into a pentagon. Each turns by seventy two degrees, a fifth of a wavelength.' },
            { s: 'Side peak near $5\\phi = 540^\\circ$: $\\dfrac{I}{\\sin^2 54^\\circ} = 1.5I$', why: '$\\sin^2(5\\phi/2) = 1$ again', n: 'The side peak comes after one and a half turns of the chain. Phi over two is fifty four degrees. One point five, against twenty five.' } ] },
        { k: 'q', q: 'Seven equal narrow slits are lit. At one place on the screen the path step from slit to slit is $\\tfrac13\\lambda$. The intensity there, if one slit alone gives $I$, is',
          qn: 'Seven equal slits. At one place on the screen, each wave is a third of a wavelength later than the last. One slit alone gives I. What do you get from all seven?',
          o: ['$0$', '$I$', '$7I$', '$49I$'], c: 1, a: 'One arrow is left over: $I$',
          fig: [ ...[0, 1, 2].map(k => { const a = k * 2 * Math.PI / 3, A = 190; let x = 660, y = 400; for (let j = 0; j < k; j++) { x += A * Math.cos(j * 2 * Math.PI / 3); y -= A * Math.sin(j * 2 * Math.PI / 3); } return arrow(f1(x), f1(y), f1(x + A * Math.cos(a)), f1(y - A * Math.sin(a)), 'blue', undefined, { w: 5 }); }), text(755, 350, 'zero', 'rose', undefined, { al: 'c' }) ],
          w: ['A third of a turn: three arrows make a triangle, zero', 'Six arrows: two triangles', 'The seventh stands alone'],
          an: "Just I. Three arrows, each turned by a third of a circle, make a triangle, and vanish. So do the next three. The seventh has nobody to cancel it." },
      ] },

      { t: 'A beam that turns by itself', sub: 'Arrays and telescopes', s: [
        { k: 'draw', h: 'Nothing moves',
          n: "Here's a radar with no moving parts. A row of small aerials, and each fires a tiny bit after its neighbour. Watch the circles. The first has gone furthest, the last has hardly begun. Together they make one straight front, and it's tilted. So the beam leaves at an angle. Change the delay, and it swings round, in millionths of a second. Each delay makes up for the path step, d sine theta.",
          items: [
            ...[0, 1, 2, 3, 4, 5].map(i => art(AX(i), 440, [{ d: 'M0 0V34M-12 34H12', col: 'ink', w: 4 }], 1)), ...[0, 1, 2, 3, 4, 5].map(i => dot(AX(i), 440, 6, 'gold', 1)), ...[[2, { until: 4 }], [4, {}]].flatMap(([at, o]) => [0, 1, 2, 3, 4, 5].map(i => Object.assign({ t: 'circle', x: AX(i), y: 440, r: RR(i), col: 'rgba(140,200,255,.55)', w: 2, at, dur: .1 }, o))),
            line(`130+0.5*${TT}`, `440-0.866*${TT}`, `130+2*${mn(TT, 175)}+0.5*${mx(`${TT}-175`, 0)}`, `440-0.866*${mx(`${TT}-175`, 0)}`, 'gold', 4, { w: 5, dur: .1 }), arrow(620, 330, 690, 208.8, 'gold', 5, { w: 6 }), line(620, 330, 620, 190, 'dim', 5, { dash: [6, 6], w: 2 }), text(640, 205, '$\\theta$', 'violet', 5), text(700, 200, 'beam', 'gold', 5),
            text(690, 300, '$\\dfrac{2\\pi}{\\lambda}\\,d\\sin\\theta = \\delta$', 'gold', 7, { px: 24 }), text(690, 375, '$\\delta$: lag from one', 'dim', 7.4, { px: 18 }), text(690, 402, 'aerial to the next', 'dim', 7.4, { px: 18 }), both(340, 494, 410, 494, 7), text(375, 514, '$d$', 'violet', 7, { al: 'c' }) ] },
        { k: 'calc', h: 'Find the satellite', q: 'A flat panel has rows of $24$ aerials, $1.2\\,\\text{cm}$ apart. $\\lambda = 2.4\\,\\text{cm}$. What lag from aerial to aerial sends the beam to $40^\\circ$, and how far from its middle is the first zero?',
          qn: 'A flat panel has rows of twenty four aerials, one point two centimetres apart. The wavelength is two point four centimetres. What lag sends the beam to forty degrees? And how far from the middle of the beam is the first zero?',
          fig: [ ...[0, 1, 2, 3, 4, 5, 6].map(i => dot(600 + 30 * i, 430, 5, 'gold')), line(590, 430, 790, 430, 'ink', undefined, { w: 3 }), line(690, 430, 690, 200, 'dim', undefined, { dash: [6, 6], w: 2 }), path([[690, 430], [825, 226], [848, 244], [862, 268], [690, 430]], 'gold', undefined, { fill: 'rgba(232,189,98,.3)' }), { t: 'angle', x: 690, y: 430, r: 90, a0: .873, a1: 1.571, col: 'violet' }, text(716, 322, '$40^\\circ$', 'violet', undefined, { px: 18 }) ],
          steps: [
            { s: '$d\\sin\\theta = 1.2\\times0.643 = 0.77\\,\\text{cm}$', why: 'path step between neighbours', n: 'The path step is one point two times sine forty. Zero point seven seven centimetres.' },
            { s: '$\\delta = 360^\\circ\\times\\dfrac{0.77}{2.4} = 116^\\circ$', why: 'as a part of a wavelength', n: 'As a part of one wavelength, that is a hundred and sixteen degrees of lag.' },
            { s: '$\\Delta\\theta = \\dfrac{\\lambda}{Nd\\cos\\theta} = \\dfrac{2.4}{28.8\\times0.766} = 6.2^\\circ$', why: 'the whole row must change by $\\lambda$', n: 'The chain closes when the path over the whole row changes by one wavelength. From the side the row looks shorter, so there is a cosine. Six degrees.' } ] },
        { k: 'draw', h: 'Every telescope has a blur',
          n: "Fill the gaps between the aerials, and you have a mirror. The same arrows still close, when the edges differ by about one wavelength. So a star is never a point. It's a small blob. Put two stars close together, and the blobs run into one. For a round mirror of width D, they part at about one point two two lambda over D. That's the Rayleigh criterion. Want more detail? Buy width. Magnifying only gives you a bigger blur.",
          items: [
            ...star(`300-${'(46+44*cos(0.6*t))'}`, 300, '245,220,162', 3, {}), ...star(`300+${'(46+44*cos(0.6*t))'}`, 300, '140,200,255', 3, {}), ...star(300, 300, '245,220,162', 1, { until: 3 }), text(300, 430, 'one star, or two?', 'dim', 3, { al: 'c' }),
            text(560, 200, '$\\theta_{\\min} = 1.22\\,\\dfrac{\\lambda}{D}$', 'gold', 4, { px: 30 }), text(560, 285, 'wider mirror: finer detail', 'ink', 6), text(560, 330, 'shorter wave: finer detail', 'ink', 6.5), text(560, 375, 'magnify more: no gain', 'rose', 7) ] },
        { k: 'q', q: 'A satellite $200\\,\\text{km}$ up looks down with a perfect mirror $2.4\\,\\text{m}$ wide. $\\lambda = 550\\,\\text{nm}$. The closest two marks it can separate on the ground are about',
          qn: 'A satellite two hundred kilometres up looks down with a perfect mirror, two point four metres wide. How close can two marks on the ground be, if it is still to tell them apart?',
          o: ['$0.06\\,\\text{mm}$', '$6\\,\\text{mm}$', '$6\\,\\text{cm}$', '$6\\,\\text{m}$'], c: 2, a: '$1.22\\times\\dfrac{550\\times10^{-9}}{2.4}\\times2.0\\times10^5 = 6\\,\\text{cm}$',
          fig: [ art(750, 170, [{ d: 'M-22 -16H22V16H-22Z', fill: 'rgba(240,244,232,.25)', col: 'ink' }, { d: 'M-80 -10H-28V10H-80ZM28 -10H80V10H28Z', fill: 'rgba(60,110,170,.7)', col: 'blue' }]), line(750, 190, 730, 430, 'gold', undefined, { w: 2 }), line(750, 190, 770, 430, 'gold', undefined, { w: 2 }), line(590, 432, 910, 432, 'ink', undefined, { w: 3 }), text(790, 310, '$200\\,\\text{km}$', 'dim', undefined, { px: 18 }) ],
          w: ['$\\theta = 2.8\\times10^{-7}\\,\\text{rad}$', 'Times the height: about $0.056\\,\\text{m}$', 'It sees the number plate, not the number'],
          an: "About six centimetres. The angle is three times ten to the minus seven, times two hundred kilometres. So it can see your car, and the number plate. It can't see the number. And the air makes it worse." },
      ] },

      { t: 'Films, seen at a slant', sub: 'Why a bubble changes colour', s: [
        { k: 'draw', h: 'Longer path, smaller difference',
          n: "A film reflects twice, once at the top and once at the bottom. At a slant, the second wave goes down to B and up to C. That path is longer than before. So the difference grows? Careful. The first wave hasn't been waiting. It has gone on to D. Only from the line C D do they run side by side. Take that away, and what's left is two n t cosine theta. At a slant, cosine gets smaller. So the difference shrinks.",
          items: [
            rect(60, FY, 560, FT, 'blue', GLASS, 0), text(80, FY + FT - 26, 'index $n$', 'dim', 0, { px: 18 }), arrow(FA - 170 * Math.sin(I0), f1(FY - 170 * Math.cos(I0)), FA, FY, 'blue', 0, { w: 4 }), arrow(FA, FY, ...out(FA, FY, 225), 'gold', 0.4, { w: 4 }), line(FA, FY, f1(FB), FY + FT, 'green', 1, { w: 4 }), line(f1(FB), FY + FT, f1(FC), FY, 'green', 1.4, { w: 4 }), arrow(f1(FC), FY, ...out(FC, FY, 150), 'green', 1.7, { w: 4 }),
            text(FA - 14, FY + 22, '$A$', 'ink', 1, { al: 'r' }), text(f1(FB), FY + FT + 24, '$B$', 'ink', 1, { al: 'c' }), text(f1(FC) + 12, FY + 22, '$C$', 'ink', 1.5), line(f1(FC), FY, f1(FDx), f1(FDy), 'rose', 6, { w: 3, dash: [7, 6] }), text(f1(FDx) - 14, f1(FDy) - 14, '$D$', 'rose', 5, { al: 'r' }),
            line(f1(FB), FY + FT, f1(FB), FY + 30, 'dim', 7, { dash: [5, 6], w: 2 }), text(f1(FB) - 9, FY + 62, '$\\theta$', 'violet', 7, { al: 'r' }), both(596, FY, 596, FY + FT, 7), text(584, FY + 85, '$t$', 'violet', 7, { al: 'r' }),
            text(660, 190, 'in the film: $\\dfrac{2nt}{\\cos\\theta}$', 'green', 2, { px: 21 }), text(660, 265, 'meanwhile: $AD$', 'gold', 5, { px: 21 }), text(660, 340, 'difference:', 'ink', 7, { px: 21 }), text(660, 385, '$2nt\\cos\\theta$', 'gold', 7, { px: 30 }) ] },
        { k: 'eq', h: 'Do not forget the flip', lines: ['2nt\\cos\\theta = (m+\\tfrac12)\\,\\lambda \\quad\\text{bright, one flip}', '\\theta = 0:\\; 2(1.33)(350) = 931 = 1.5\\times621\\,\\text{nm}', 'i = 60^\\circ:\\; 931\\times0.759 = 707 = 1.5\\times471\\,\\text{nm}'], at: [0, 3, 4],
          note: 'A soap film in air, $350\\,\\text{nm}$ thick. Straight on it is orange-red. Tilted, it is blue.',
          n: "One more thing. Reflecting from a higher index turns a wave upside down. In a soap film that happens at the top only, so bright means a whole number and a half. Try it. A film of three hundred and fifty nanometres looks orange red from the front. From the side, at sixty degrees, it's blue. The film hasn't changed. You moved your head." },
        { k: 'q', q: 'The mark on a bank note is made with a thin film and looks green from the front. When the note is tilted, the mark turns',
          qn: 'The mark on a bank note is a thin film, and it looks green from the front. You tilt the note. What happens to the colour?',
          o: ['red: the path is longer', 'darker green', 'white', 'blue: the difference is smaller'], c: 3, a: 'It turns towards the blue',
          fig: [ art(750, 300, [{ d: 'M-130 -70H130V70H-130Z', fill: 'rgba(240,244,232,.14)', col: 'ink' }, { d: 'M50 -34a34 34 0 1 0 1 0Z', fill: 'rgba(159,224,182,.6)', col: 'green' }], undefined, { rot: '14*sin(0.8*t)' }) ],
          w: ['The path difference is $2nt\\cos\\theta$', 'Tilting makes $\\cos\\theta$ smaller', 'So a shorter wavelength fits'],
          an: "Towards the blue. Cosine theta gets smaller, so a shorter wavelength fits. Every thin film does this, and ink doesn't. That's why it's on the money." },
      ] },

      { t: 'The mirrors, explained', sub: 'A sum that never ends', s: [
        { k: 'draw', h: 'Many waves come out',
          n: "Back to the mirrors. Some light goes straight through both. Some bounces to and fro first, and comes out later. And some of that bounces again. So many waves come out, each weaker than the last, by a factor R. If a round trip is a whole number of wavelengths, they all line up. Their sum grows until it is exactly one. Everything gets through! But shift the mirror by a quarter of a wavelength, and every second arrow points backwards. Now the sum is next to nothing.",
          items: [
            mirror(130, 130, 490, 0), mirror(380, 130, 490, 0), arrow(40, 150, 126, 165, 'blue', 1, { w: 5 }), line(134, 166, 376, 208, 'blue', 1, { w: 4 }), arrow(386, 210, 480, 226, 'gold', 1.3, { w: 5 }), path([[376, 208], [134, 250], [376, 292]], 'blue', 2, { w: 3.4 }), arrow(386, 294, 480, 310, 'gold', 2.6, { w: 4 }), path([[376, 292], [134, 334], [376, 376]], 'blue', 3, { w: 2.6 }), arrow(386, 378, 480, 394, 'gold', 3.6, { w: 3 }),
            text(492, 228, '$T$', 'gold', 4), text(492, 312, '$TR$', 'gold', 4), text(492, 396, '$TR^2$', 'gold', 4), both(134, 470, 376, 470, 5), text(255, 448, '$L$', 'violet', 5, { al: 'c' }),
            text(600, 150, '$2L = m\\lambda$: in step', 'ink', 5), ...[0, 1, 2, 3, 4, 5, 6].map(k => arrow(f1(600 + 280 * (1 - Math.pow(.7, k))), 195, f1(600 + 280 * (1 - Math.pow(.7, k + 1))), 195, 'gold', 5.3 + k * .12, { w: 5, hs: 10 })), line(880, 178, 880, 212, 'dim', 6, { w: 3 }), text(880, 236, '$1$', 'dim', 6, { al: 'c' }),
            text(600, 300, '$\\tfrac14\\lambda$ further: turn about', 'ink', 8), ...[0, 1, 2, 3, 4].map(k => { const s = j => 84 * (1 - Math.pow(-.7, j)) / 1.7; return arrow(f1(600 + s(k)), 340 + 18 * k, f1(600 + s(k + 1)), 340 + 18 * k, k % 2 ? 'rose' : 'gold', 8.2 + k * .14, { w: 5, hs: 10 }); }), text(600, 465, 'sum: $\\dfrac{T}{1+R}$', 'rose', 9) ] },
        { k: 'eq', h: 'Two sums', lines: ['T + TR + TR^2 + \\dots = \\dfrac{T}{1-R} = 1', 'T - TR + TR^2 - \\dots = \\dfrac{T}{1+R}', '\\text{least share} = \\left(\\dfrac{1-R}{1+R}\\right)^2'], box: 2, at: [1, 3, 4],
          note: '$R = 0.95$: at the worst place $0.07\\%$ gets through.',
          n: "In symbols, it's a geometric series. In step, T over one minus R. But T is one minus R! So the sum is one, for any mirror at all. Out of step, it's T over one plus R. Square that, and with our mirrors, less than a tenth of a per cent gets through. Better mirrors mean more bounces, so more arrows, so a sharper peak." },
        { k: 'tip', warn: true, h: 'Square at the end', wrong: '$5\\%$ of $5\\%$ gets through, so $0.25\\%$.',
          p: 'That multiplies powers. If the waves can meet, add amplitudes first, signs included, and square once, at the very end. Sunglasses are different: they absorb, and nothing bounces.',
          n: "So here's the trap we opened with. Five per cent of five per cent. That multiplies powers, as if light were sand going through two sieves. If waves can meet, add amplitudes first. Square once, at the very end.", strikeAt: 2 },
        { k: 'q', q: 'The gap fits, and all the light gets through two mirrors of $95\\%$. How much light comes back from the front of the first mirror?',
          qn: 'The gap fits, and all the light gets through. Now look from the front, at the first mirror. It still reflects ninety five per cent. How much light comes back to you?',
          o: ['$95\\%$', '$50\\%$', '$5\\%$', 'none'], c: 3, a: 'None: two waves cancel',
          fig: [ mirror(720, 190, 420), mirror(880, 190, 420), arrow(580, 260, 712, 260, 'gold', undefined, { w: 6 }), arrow(712, 320, 590, 320, 'blue', undefined, { w: 5 }), arrow(712, 365, 590, 365, 'rose', undefined, { w: 5 }), text(650, 395, 'opposite', 'rose', undefined, { al: 'c', px: 18 }), { t: 'mover', x: '800+72*sin(2.4*t)', y: 305, r: 7, col: 'blue' } ],
          w: ['If all of it goes through, nothing can come back', 'Light leaks out of the gap, backwards', 'It cancels the light that bounced off at once'],
          an: "None at all. It all went through. The light stored in the gap leaks out backwards too, and cancels what bounced off the front." },
        { k: 'draw', h: 'Light that stands still',
          n: "What does the light in the gap look like? One wave goes right, one goes left, and together they stand still. There are dark planes, half a wavelength apart. Far too close to see? Otto Wiener saw them, in eighteen ninety. He put a very thin photographic film in front of a mirror, at a tiny tilt. It cuts the planes at a slant, so it comes out striped.",
          items: [
            mirror(560, 130, 480, 0), ...Array.from({ length: 47 }, (_, i) => { const x = 90 + 10 * i, a = f1(70 * Math.sin((560 - x) * Math.PI / 80)); return line(x, 300, x, `300-${a}*cos(2.5*t)`, 'blue', 1, { w: 4, dur: .2 }); }), ...[80, 160, 240, 320, 400, 480].map(x => line(x, 150, x, 450, 'rose', 2, { w: 2, dash: [6, 7] })), both(240, 475, 320, 475, 2), text(280, 498, '$\\tfrac12\\lambda$', 'violet', 2, { al: 'c' }),
            line(300, 460, 552, 145, 'gold', 5, { w: 4 }), ...[520, 440, 360].map(x => dot(x, f1(460 - (x - 300) * 1.25), 11, 'gold', 6)),
            text(620, 190, 'dark planes: $\\tfrac12\\lambda$ apart', 'rose', 2), text(530, 215, '$\\alpha$', 'violet', 5, { al: 'c' }), text(620, 250, 'the film, tilted by $\\alpha$', 'gold', 5), text(620, 325, 'stripes: $\\dfrac{\\lambda}{2\\sin\\alpha}$ apart', 'gold', 6, { px: 22 }), text(620, 400, 'dark at the metal itself', 'dim', 6.5, { px: 18 }) ] },
      ] },

      { t: 'Atoms as mirrors', sub: 'Counting what you cannot see', s: [
        { k: 'draw', h: 'Layer behind layer',
          n: "Now let nature make the mirrors. In a crystal the atoms sit in layers, and each layer reflects a little of an X-ray. The ray to the next layer goes further, by d sine theta on the way in, and the same on the way out. If that adds up to whole wavelengths, thousands of layers agree, and you get a bright spot. Mind the angle. It's measured from the layers, not from the normal.",
          items: [
            ...[220, 310, 400].flatMap(y => [line(50, y, 560, y, 'dim', 0, { w: 1.6, dash: [6, 7] }), ...[0, 1, 2, 3, 4, 5].map(i => dot(50 + 100 * i, y, 8, 'ink', 1))]),
            arrow(...ray(300, 220, 210, -1), 300, 220, 'blue', 1.5, { w: 4 }), arrow(300, 220, ...ray(300, 220, 210, 1), 'blue', 1.8, { w: 4 }), arrow(...ray(300, 310, 290, -1), 300, 310, 'green', 2, { w: 4 }), arrow(300, 310, ...ray(300, 310, 290, 1), 'green', 2.3, { w: 4 }),
            line(300, 220, ...bp(-1), 'rose', 2, { w: 2, dash: [5, 5] }), line(300, 220, ...bp(1), 'rose', 2, { w: 2, dash: [5, 5] }), line(...bp(-1), 300, 310, 'rose', 2.4, { w: 7 }), line(300, 310, ...bp(1), 'rose', 2.6, { w: 7 }), text(300, 344, '$d\\sin\\theta$ twice', 'rose', 2.6, { al: 'c', px: 18 }), both(520, 224, 520, 306, 2), text(532, 265, '$d$', 'violet', 2), { t: 'angle', x: 300, y: 220, r: 70, a0: 2.618, a1: 3.1416, col: 'violet', at: 5 }, text(212, 198, '$\\theta$', 'violet', 5),
            text(620, 250, '$2d\\sin\\theta = m\\lambda$', 'gold', 3, { px: 30 }), text(620, 320, '$\\theta$ from the layers', 'violet', 5) ] },
        { k: 'calc', h: 'Salt on the scales', q: 'In rock salt two kinds of ion take turns at the corners of small cubes of side $d$. X-rays of $0.154\\,\\text{nm}$ are reflected in first order at $15.8^\\circ$. The density is $2165\\,\\text{kg m}^{-3}$ and the molar mass $58.4\\,\\text{g}$. Find $d$ and the Avogadro constant.',
          qn: 'In rock salt, two kinds of ion take turns at the corners of small cubes. X-rays of zero point one five four nanometres are reflected at fifteen point eight degrees. You also know the density, and the mass of a mole. Find the side of the cube, and then the Avogadro constant.',
          fig: [ ...[0, 1, 2].flatMap(j => [0, 1, 2].map(i => dot(640 + 90 * i, 220 + 90 * j, (i + j) % 2 ? 24 : 15, (i + j) % 2 ? 'green' : 'gold'))), line(640, 220, 820, 220, 'dim', undefined, { w: 1.6 }), line(640, 310, 820, 310, 'dim', undefined, { w: 1.6 }), line(640, 400, 820, 400, 'dim', undefined, { w: 1.6 }), line(640, 220, 640, 400, 'dim', undefined, { w: 1.6 }), line(730, 220, 730, 400, 'dim', undefined, { w: 1.6 }), line(820, 220, 820, 400, 'dim', undefined, { w: 1.6 }), both(870, 220, 870, 310), text(884, 265, '$d$', 'violet') ],
          steps: [
            { s: '$d = \\dfrac{\\lambda}{2\\sin\\theta} = \\dfrac{0.154}{0.5446} = 0.283\\,\\text{nm}$', why: 'first order, $m = 1$', n: 'Bragg gives d: lambda over two sine theta. Zero point two eight three nanometres.' },
            { s: 'One mole: $\\dfrac{0.0584}{2165} = 2.70\\times10^{-5}\\,\\text{m}^3$', why: 'mass over density', n: 'A mole of salt fills twenty seven cubic centimetres. A couple of spoons.' },
            { s: 'Ions: $\\dfrac{2.70\\times10^{-5}}{(0.283\\times10^{-9})^3} = 1.19\\times10^{24}$', why: 'one small cube for each ion', n: 'Divide by one small cube. One point one nine times ten to the twenty four ions.' },
            { s: '$N_A = \\tfrac12\\times1.19\\times10^{24} = 6.0\\times10^{23}$', why: 'two ions in each unit of salt', n: 'Two ions for each unit of salt, so halve it. Six times ten to the twenty three. You have counted atoms, with an angle and a pair of scales.' } ] },
        { k: 'q', q: 'The layers of a crystal are $0.25\\,\\text{nm}$ apart. Which of these wavelengths can they never reflect strongly?',
          qn: 'The layers of a crystal are a quarter of a nanometre apart. Which of these wavelengths can they never reflect strongly?',
          o: ['$0.60\\,\\text{nm}$', '$0.45\\,\\text{nm}$', '$0.20\\,\\text{nm}$', '$0.07\\,\\text{nm}$'], c: 0, a: '$\\lambda$ can be at most $2d = 0.50\\,\\text{nm}$',
          fig: [ ...[240, 320, 400].flatMap(y => [0, 1, 2, 3].map(i => dot(630 + 80 * i, y, 8, 'ink'))), both(905, 240, 905, 320), text(893, 280, '$d$', 'violet', undefined, { al: 'r' }), arrow(750, 150, 750, 232, 'blue', undefined, { w: 5 }) ],
          w: ['$\\sin\\theta = \\lambda/2d$ must not be more than $1$', 'Straight on, the extra path is its largest: $2d$', 'Light waves are a thousand times too long'],
          an: "Zero point six. The extra path is at most two d, when you come in straight. That's half a nanometre, and a longer wave can't fit." },
      ] },

      { t: 'Arrows in time', sub: 'How a laser ticks', s: [
        { k: 'draw', h: 'Many notes, one tick',
          n: "One last turn. Take many waves at one place, with frequencies in equal steps. They start together. A moment later, each arrow has turned a little more than the last. It's the same circle! Only now the chain bends as time goes by. With two waves, you get beats. With ten, you get sharp ticks. The more frequencies you use, the shorter the tick.",
          items: [
            graph(5, { x: 90, y: 150, w: 480, h: 120, xr: [-.15, 2.35], yr: [0, 4.4], fns: [{ f: N5(2), col: 'blue' }], xt: [[1, ''], [2, '']] }), text(330, 128, 'two waves: beats', 'blue', 5, { al: 'c', px: 18 }), graph(6, { x: 90, y: 340, w: 480, h: 130, xr: [-.15, 2.35], yr: [0, 108], fns: [{ f: N5(10), col: 'gold' }], xt: [[1, '1/Δf'], [2, '2/Δf']] }), text(330, 318, 'ten waves: ticks', 'gold', 6, { al: 'c', px: 18 }), text(590, 500, 'time', 'dim', 5, { al: 'r', px: 18 }),
            text(640, 170, 'phase step: $2\\pi\\,\\Delta f\\,t$', 'ink', 2), text(640, 240, 'a tick every $\\dfrac1{\\Delta f}$', 'gold', 6), text(640, 320, 'its length: $\\dfrac1{N\\,\\Delta f}$', 'gold', 7), ...arrows(6, 690, 490, 34, '(0.52-0.515*cos(0.8*t))', 3) ] },
        { k: 'tip', oly: true, h: 'One lump of light',
          p: 'Between laser mirrors, $2L = m\\lambda$ allows frequencies $\\Delta f = \\dfrac{c}{2L}$ apart. For $L = 0.30\\,\\text{m}$: $500\\,\\text{MHz}$. Lock $2000$ of them in step, and you get a pulse every $2.0\\,\\text{ns}$ that is $1\\,\\text{ps}$ long.',
          n: "Where do you find such a set? Between two mirrors! Only certain frequencies fit, in steps of c over two L. Lock two thousand of them in step, and the laser sends a tick every two nanoseconds, each a picosecond long. And two nanoseconds is one round trip. There's just one lump of light in there, running to and fro." },
      ] },

      { t: 'Round 2 practice', sub: 'Gas between the mirrors', s: [
        { k: 'tip', h: 'Round 2: three questions for any machine',
          p: '1. Which routes can the wave take? 2. What is the optical path step from one to the next? 3. Is there a flip? Write the three answers down. The rest is $m\\lambda$.',
          n: "In Round Two, the machine will look strange. Ask it three things. Which routes can the wave take? What's the path step between them? And is there a flip? Write those down, and you're nearly done." },
        { k: 'xq', ctx: 'Two mirrors with $R = 0.90$ stand $6.00\\,\\text{mm}$ apart in a vacuum. Light of $600\\,\\text{nm}$ falls straight on them, and all of it gets through.',
          ctxn: 'In the style of Round Two. Two mirrors, each reflecting ninety per cent, stand six millimetres apart in a vacuum. Light of six hundred nanometres falls straight on them, and all of it gets through.',
          fig: [ mirror(660, 320, 470), mirror(840, 320, 470), rect(664, 325, 172, 140, 'rgba(0,0,0,0)', 'rgba(140,200,255,.10)'), arrow(580, 395, 652, 395, 'gold', undefined, { w: 5 }), arrow(850, 395, 925, 395, 'gold', undefined, { w: 5 }), { t: 'mover', x: `750+80*sin(2*t)`, y: 395, r: 7, col: 'blue' }, both(664, 490, 836, 490), text(750, 512, '$6.00\\,\\text{mm}$', 'violet', undefined, { al: 'c', px: 18 }) ],
          parts: [
            { q: 'How many wavelengths fit into one round trip?', m: 2,
              a: ['M1 $2L = m\\lambda$', 'A1 $m = \\dfrac{12.0\\times10^{-3}}{600\\times10^{-9}} = 20\\,000$'],
              an: 'Two L equals m lambda. Twelve millimetres over six hundred nanometres is twenty thousand.' },
            { q: 'What is the least share that gets through if $L$ is changed a little?', qn: 'What is the least share that gets through, if the gap is changed a little?', m: 3,
              a: ['M1 Waves alternate in sign: amplitude $\\dfrac{T}{1+R}$', 'M1 Square it: $\\left(\\dfrac{0.10}{1.90}\\right)^2$', 'A1 $2.8\\times10^{-3}$, or $0.28\\%$'],
              an: 'Half a wave out, the signs alternate. T over one plus R, then square. Zero point two eight per cent.' },
            { q: 'Gas is let in slowly. The light fades and comes back fully $6$ times. Find $n-1$ for the gas.', qn: 'Now gas is let in slowly. The light fades, and comes back fully, six times. Find n minus one for the gas.', m: 3,
              a: ['M1 The optical path of a round trip grows by $2(n-1)L$', 'M1 Six more wavelengths: $2(n-1)L = 6\\lambda$', 'A1 $n-1 = \\dfrac{3.6\\times10^{-6}}{0.0120} = 3.0\\times10^{-4}$'],
              an: 'The optical path grows by two, n minus one, L. Six returns mean six more wavelengths. That gives three times ten to the minus four, close to air.' } ] },
        { k: 'sum', p: ['Equal arrows lie on a circle: line bright, closed polygon dark', '$N$ in step: $N^2I$, and the peak is $N$ times narrower', 'Array: $(2\\pi/\\lambda)\\,d\\sin\\theta = \\delta$. Opening: $1.22\\lambda/D$', 'Film: $2nt\\cos\\theta$, and look for flips', 'Mirrors: $2L = m\\lambda$ lets everything through', 'Crystal: $2d\\sin\\theta = m\\lambda$, from the layers'],
          n: "Let's put it all together. Find the step from each wave to the next, and turn it into an angle. Draw the arrows. A line is bright, a closed chain is dark, and more arrows make it sharper. Radar, telescope, bubble, crystal, laser: it was one drawing all along. And two good mirrors can be as clear as a window." },
      ] },
    ],
  });
})();
