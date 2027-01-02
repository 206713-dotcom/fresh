// BPhO Round 1, 6.2: electric fields and potential. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: positive charge rose, negative blue, fields lime, potential gold, energy violet, forces green.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), plus = (x, y, r, at, o) => Object.assign({ t: 'charge', x, y, q: 1, r, at }, o), minus = (x, y, r, at, o) => Object.assign({ t: 'charge', x, y, q: -1, r, at }, o);
  const ball = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: 'rgba(240,244,232,.14)', at }, o), C = { al: 'c' }, S = { px: 18 }, CS = { al: 'c', px: 18 };
  // the hexagon: corner i, counted from the top
  const HX = (i, r, cx, cy) => [cx + r * Math.sin(i * Math.PI / 3), cy - r * Math.cos(i * Math.PI / 3)];
  // the leaking balls: charge exp(-0.15 t), gap to the power two thirds
  const HG = '(105*exp(-0.06*t))', HY = `(125+sqrt(108900-${HG}^2))`;
  // rolling down the potential between a plus and a minus (38 px a unit, 250 px a half width)
  const U = `(-0.72+1.44*(${L(4)}/4)^2)`;
  // head on at a fixed nucleus: distance in units of the closest one, 70 px each
  const R1 = `sqrt(1+(1.75*(${L(6)}-3))^2)`, RX = `(120+70*${R1})`, RY = `(490-90*2/${R1})`;
  // two equal free charges: the centre of mass keeps half the speed
  const TA = `(${L(7)}-3.2)`, SEP = `sqrt(4900+(100*${TA})^2)`, CM = `(480+50*${TA})`;
  // a beam between plates: 240 px long, slope 0.25 at the exit
  const BX = `(60+190*${L(3.9)})`, BS = mx(mn(`${BX}-140`, 240), 0), BY = `(320-0.25/480*${BS}^2-0.25*${mx(BX + '-380', 0)})`;
  const para = (x0, x1, y0, sl, f) => Array.from({ length: 31 }, (_, i) => { const u = i / 30 * (x1 - x0); return [x0 + u, y0 - f * sl / 2 / (x1 - x0) * u * u]; });
  // the ink drop: 10 px a millimetre along, 30 px a millimetre up
  const IT = mn(`${L(3.2)}*130`, 330), IS = mx(mn(`${IT}-30`, 100), 0), IX = `(570+${IT})`, IY = `(335-0.5358/200*${IS}^2-0.5358*${mx(IT + '-130', 0)})`;
  const TR = `(66+34*${mx(L(4) + '-1.2', 0)})`;
  const cols = (x, n, at, y, o) => Array.from({ length: n }, (_, i) => line(x + 4 * i, 487, x + 4 * i, y, '#8d793f', at, Object.assign({ w: 5 }, o)));   // water, in narrow strips so that its top is flat
  const hang = (at, o) => [line(200, 125, 400, 125, 'ink', at, { w: 4 }), line(300, 125, 150, 408, 'dim', at), line(300, 125, 450, 408, 'dim', at), plus(150, 408, 17, at), plus(450, 408, 17, at)];

  BVL.add('b1-6-2', {
    title: 'Electric fields and potential',
    intro: 'A ball with less charge gives some of it to a ball with more. Find out why, and on the way weigh charge with two threads, stop an alpha particle, balance an oil drop and steer a drop of ink.',
    chapters: [
      { t: 'The ball with less pays', sub: 'A puzzle with two metal balls', s: [
        { k: 'draw', h: 'Which way does the charge go?',
          n: "Two metal balls, a long way apart. The small one has a radius of one centimetre, and carries two nanocoulombs. The big one is ten times as wide, and carries five. Now join them with a wire. Which way does charge flow? You'd think from five to two, to even things up. It goes the other way! The small ball, which had less, hands over two thirds of what it has.",
          items: [
            line(170, 293, 170, 470, 'dim', 0, { w: 5 }), line(690, 410, 690, 470, 'dim', 0, { w: 5 }), line(90, 472, 870, 472, 'dim', 0, { w: 2 }),
            ball(170, 280, 13, 'rose', 1), text(170, 235, '$2\\,\\text{nC}$', 'rose', 1, { al: 'c', px: 24, until: 6 }), text(190, 330, '$1\\,\\text{cm}$', 'dim', 1, S), ball(690, 280, 130, 'rose', 2), text(690, 260, '$5\\,\\text{nC}$', 'rose', 2, { al: 'c', px: 24, until: 6 }), text(690, 310, '$10\\,\\text{cm}$', 'dim', 2, CS),
            line(184, 280, 560, 280, 'ink', 3, { w: 3 }), text(370, 235, '?', 'gold', 4, { al: 'c', px: 40, until: 6 }),
            { t: 'flow', pts: [[184, 280], [560, 280]], speed: 90, n: 9, r: 5, col: 'gold', at: 6, until: 7.8 }, arrow(290, 225, 450, 225, 'gold', 6), text(170, 235, '$0.64\\,\\text{nC}$', 'rose', 7, { al: 'c', px: 24 }), text(690, 260, '$6.36\\,\\text{nC}$', 'rose', 7, { al: 'c', px: 24 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Weigh a charge with two threads and a ruler', 'Add fields as arrows, and potentials as numbers', 'Find a speed or a closest distance from energy', 'Say which way charge flows, and how much'],
          n: "So charge doesn't care who has more of it. It cares about something called potential, and near the end we'll get those numbers in two lines. First, some balls on strings." },
      ] },

      { t: 'Two balls on threads', sub: 'The cheapest charge meter there is', s: [
        { k: 'draw', h: 'Three forces that close a triangle',
          n: "Two light balls hang from one nail, and each gets the same charge. They settle with a gap x between them. Look at the ball on the right. Its weight pulls down. The other ball pushes it sideways, with k q squared over x squared. And the thread pulls along itself. Nothing moves, so they cancel. Up and down, T cos theta is the weight. Sideways, T sine theta is the push. Divide, and tan theta is the push over the weight.",
          items: [
            ...hang(0), both(150, 470, 450, 470, 1), text(300, 496, '$x$', 'violet', 1, { al: 'c', px: 24 }), line(300, 125, 300, 400, 'dim', 1, { dash: [6, 7], w: 1.6 }), { t: 'angle', x: 300, y: 125, r: 70, a0: -Math.PI / 2, a1: -1.083, col: 'violet', at: 1 }, text(322, 215, '$\\theta$', 'violet', 1),
            arrow(450, 408, 450, 505, 'ink', 3), text(464, 500, '$mg$', 'ink', 3), arrow(450, 408, 502, 408, 'green', 4, { w: 4 }), text(512, 408, '$F$', 'green', 4), arrow(450, 408, 398, 311, 'gold', 5), text(374, 334, '$T$', 'gold', 5, C),
            text(590, 190, '$F = \\dfrac{kq^2}{x^2}$', 'green', 4, { px: 24 }), text(590, 265, '$T\\cos\\theta = mg$', 'ink', 7, { px: 24 }), text(590, 320, '$T\\sin\\theta = F$', 'ink', 8, { px: 24 }), text(590, 395, '$\\tan\\theta = \\dfrac{F}{mg}$', 'gold2', 9, { px: 27 }) ] },
        { k: 'draw', h: 'Let the charge leak away',
          n: "Here's a lovely thing. When the angle is small, tan theta is nearly x over two L. Put that in, and x cubed goes as q squared. Now let the charge leak into damp air. Watch the gap. It holds on. When half the charge has gone, more than sixty per cent of the gap is still there. Only at one eighth of the charge has the gap shrunk to a quarter.",
          items: [
            line(140, 125, 320, 125, 'ink', 0, { w: 4 }), line(230, 125, 125, 437.8, 'dim', 0, { until: 3 }), line(230, 125, 335, 437.8, 'dim', 0, { until: 3 }), plus(125, 437.8, 16, 0, { until: 3 }), plus(335, 437.8, 16, 0, { until: 3 }),
            line(230, 125, `230-${HG}`, HY, 'dim', 3, { dur: .1 }), line(230, 125, `230+${HG}`, HY, 'dim', 3, { dur: .1 }), plus(`230-${HG}`, HY, 16, 3, { dur: .1 }), plus(`230+${HG}`, HY, 16, 3, { dur: .1 }),
            text(600, 150, '$x^3 = \\dfrac{2kq^2L}{mg}$', 'gold2', 2, { px: 24 }),
            { t: 'graph', x: 540, y: 200, w: 330, h: 260, xr: [0, 1.05], yr: [0, 1.05], xt: [[0.125, '1/8'], [0.5, '1/2'], [1, '1']], yt: [[0.25, '1/4'], [0.63, '0.63'], [1, '1']], fns: [{ f: 'x^(2/3)', col: 'gold' }], guides: [{ x: 0.5, y1: 0.63 }, { y: 0.63, x1: 0.5 }, { x: 0.125, y1: 0.25 }, { y: 0.25, x1: 0.125 }], trace: { f: 0, x: 'exp(-0.09*t)' }, at: 3 },
            text(700, 505, 'charge left', 'dim', 3, CS), text(560, 215, 'gap left', 'dim', 3, S), text(230, 484, 'gap shrinks slower than charge', 'ink', 5, CS) ] },
        { k: 'calc', h: 'Weighing a charge', q: 'Two equal balls of $0.20\\,\\text{g}$ hang from one point on threads $50\\,\\text{cm}$ long and settle $6.0\\,\\text{cm}$ apart. Find the charge on each. ($k = 8.99\\times10^9\\,\\text{N m}^2\\,\\text{C}^{-2}$, $g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'Two equal balls, each of zero point two grams, hang on threads fifty centimetres long. They settle six centimetres apart. What is the charge on each?',
          fig: [ line(680, 130, 820, 130, 'ink'), line(750, 130, 700, 420, 'dim'), line(750, 130, 800, 420, 'dim'), plus(700, 420, 15), plus(800, 420, 15), line(750, 130, 750, 420, 'dim', null, { dash: [6, 7], w: 1.5 }), text(668, 270, '$50\\,\\text{cm}$', 'ink', null, CS), both(700, 462, 800, 462), text(750, 488, '$6.0\\,\\text{cm}$', 'violet', null, CS), Object.assign(text(860, 420, '$F$', 'green'), { step: 1 }), Object.assign(arrow(816, 420, 852, 420, 'green'), { step: 1 }) ],
          steps: [
            { s: '$\\sin\\theta = \\dfrac{3.0}{50} = 0.060$', why: 'half the gap over the thread', n: 'Sine theta is half the gap over the thread. Zero point zero six. Half the gap, mind. That is the usual slip.' },
            { s: '$F = mg\\tan\\theta = 1.18\\times10^{-4}\\,\\text{N}$', why: '$(2.0\\times10^{-4})(9.81)(0.0601)$', n: 'The push is the weight times tan theta. About one point two times ten to the minus four newtons.' },
            { s: '$q = x\\sqrt{F/k} = 6.9\\times10^{-9}\\,\\text{C}$', why: 'from $F = kq^2/x^2$', n: 'Turn Coulomb round. Q is x times the root of F over k. Seven nanocoulombs, near enough. Forty billion electrons, weighed with a ruler.' } ] },
        { k: 'q', q: 'The two balls have equal mass, but one carries $q$ and the other $5q$. Which one hangs at the bigger angle?', qn: 'Two balls of equal mass. One carries q, the other five q. Which hangs at the bigger angle?',
          o: ['the one with $q$', 'the one with $5q$', 'neither: the angles are equal', 'it depends on the threads'], c: 2, a: 'The angles are equal',
          w: ['Each pushes the other with the same force, $5kq^2/x^2$', 'Same force, same weight, so the same $\\tan\\theta$', 'Newton\'s third law does not ask who has more charge'],
          an: 'Neither. The push is five k q squared over x squared, and it is the same push on both. Same push, same weight, same angle. Forces come in pairs.' },
      ] },

      { t: 'Arrows that cancel', sub: 'The field, and the missing charge trick', s: [
        { k: 'draw', h: 'Six charges, then five',
          n: "The field is the force on one coulomb. It's an arrow, so fields add like arrows. Put six equal charges on a hexagon, and stand in the middle. Each one pushes straight away from itself. Opposite ones cancel. So the field is zero, and we never wrote a cosine. Now steal the top one. Do we add up five arrows? No. Its partner at the bottom has lost its rival, so one arrow is left. K q over a squared, pointing at the gap.",
          items: [
            line(...HX(0, 150, 290, 320), ...HX(1, 150, 290, 320), 'dim', 2, { w: 1.5 }), ...[1, 2, 3, 4, 5].map(i => line(...HX(i, 150, 290, 320), ...HX((i + 1) % 6, 150, 290, 320), 'dim', 2, { w: 1.5 })),
            ...[1, 2, 3, 4, 5].map(i => plus(...HX(i, 150, 290, 320), 17, 2)), plus(...HX(0, 150, 290, 320), 17, 2, { until: 6 }), Object.assign({ t: 'circle', r: 17, col: 'dim', dash: [5, 6], at: 6 }, { x: 290, y: 170 }), { t: 'circle', x: 290, y: 320, r: 4, fill: 'ink', at: 2 },
            ...[1, 2, 4, 5].map(i => arrow(...HX(i + 3, 10, 290, 320), ...HX(i + 3, 78, 290, 320), 'lime', 3, { w: 2.4, until: 6, dim: true })), arrow(290, 330, 290, 398, 'lime', 3, { w: 2.4, until: 6 }), arrow(290, 310, 290, 242, 'lime', 3, { w: 2.4, until: 8 }), arrow(290, 310, 290, 215, 'lime', 8, { w: 6 }),
            text(440, 320, '$a$', 'dim', 2), text(540, 190, '$E = \\dfrac{kQ}{r^2}$', 'lime', 1, { px: 26 }), text(540, 275, 'six charges: $E = 0$', 'ink', 5, { px: 22 }), text(540, 345, 'five charges:', 'ink', 9, { px: 22 }), text(540, 400, '$E = \\dfrac{kq}{a^2}$, towards the gap', 'gold2', 9, { px: 24 }) ] },
        { k: 'q', q: 'The top charge is now put back as $-q$. The size of the field at the centre is', qn: 'Now put a minus q where the top charge was. How big is the field at the centre?',
          o: ['$0$', '$kq/a^2$', '$2kq/a^2$', '$5kq/a^2$'], c: 2, a: '$2kq/a^2$, towards $-q$',
          fig: [ ...[1, 2, 3, 4, 5].map(i => plus(...HX(i, 120, 750, 300), 15)), minus(750, 180, 15), arrow(750, 290, 750, 216, 'lime', null, { w: 5 }), { t: 'circle', x: 750, y: 300, r: 4, fill: 'ink' } ],
          w: ['The five give $kq/a^2$ upwards', 'The negative charge pulls upwards too, with $kq/a^2$', '$kq/a^2$ counts only one of them; $0$ thinks that opposite signs cancel'],
          an: 'Two k q over a squared. The five already give one lot, pointing up. The minus charge pulls up as well, and gives another.' },
      ] },

      { t: 'Height without direction', sub: 'Potential and energy', s: [
        { k: 'draw', h: 'A hill and a pit',
          n: "Fields are arrows, and arrows are hard work. Potential is easier. It's the energy per coulomb at a place, k Q over r, and it's just a number. Draw it as a height. A positive charge makes a hill. A negative one makes a pit. Let go of a small positive charge, and it rolls down. The steepness of the slope is the field. Now look half way. The height is zero. But it is a slope, and the charge goes straight through it.",
          items: [
            { t: 'graph', x: 100, y: 120, w: 500, h: 380, xr: [-1, 1], yr: [-5, 5], fns: [{ f: '1/(x+1)-1/(1-x)', a: -0.8, b: 0.8, col: 'gold' }], acol: 'dim', at: 3 }, plus(100, 310, 16, 4), minus(600, 310, 16, 5), text(185, 130, 'hill', 'rose', 4, S), text(500, 490, 'pit', 'blue', 5, S), text(362, 122, '$V$', 'gold', 3),
            { t: 'mover', x: `350+250*${U}`, y: `310-38*(1/(1+${U})-1/(1-${U}))-11`, r: 9, col: 'gold2', at: 6, until: 8 }, line(240, 276.6, 460, 343.4, 'lime', 7, { w: 4 }), { t: 'circle', x: 350, y: 310, r: 6, fill: 'gold2', at: 8 },
            text(650, 180, '$V = \\dfrac{kQ}{r}$', 'gold', 2, { px: 27 }), text(650, 290, '$E = -\\dfrac{dV}{dx}$', 'lime', 7, { px: 27 }), text(650, 385, 'half way:', 'ink', 9, { px: 20 }), text(650, 425, '$V = 0$, but $E \\ne 0$', 'gold2', 10, { px: 22 }) ] },
        { k: 'tip', warn: true, h: 'Zero height is not flat', wrong: '$V = 0$ here, so there is no field here.',
          p: 'The field is the slope of $V$, not its value. Half way between $+q$ and $-q$: $V = 0$ and $E = 8kq/d^2$.',
          n: "So never write this. The potential is zero, so the field is zero. Sea level is height zero, and plenty of beaches are steep.", strikeAt: 1 },
        { k: 'draw', h: 'What does it cost to build a triangle?',
          n: "Now build something. Bring up one charge. Nothing pushes back, so it's free. Bring up a second. It climbs the first one's hill, and that costs k q squared over a. Call it u. The third climbs two hills at once, so it costs two u. Three u in all. One u for each pair. Ten charges make forty five pairs.",
          items: [
            plus(170, 440, 18, 1), line(188, 440, 412, 440, 'dim', 4, { w: 2 }), plus('430+110*exp(-1.6*t)', 440, 18, 3), line(179, 424, 291, 231, 'dim', 6, { w: 2 }), line(421, 424, 309, 231, 'dim', 6, { w: 2 }), plus(300, '215-90*exp(-1.6*t)', 18, 6), text(300, 466, '$a$', 'dim', 4, C),
            text(590, 180, 'first: free', 'ink', 2, { px: 22 }), text(590, 235, 'second: $u = \\dfrac{kq^2}{a}$', 'ink', 5, { px: 22 }), text(590, 290, 'third: $2u$', 'ink', 6, { px: 22 }), text(590, 355, '$3u$: one per pair', 'gold2', 7, { px: 24 }), text(590, 425, '4 charges: 6 pairs', 'violet', 9, { px: 20 }), text(590, 460, '10 charges: 45 pairs', 'violet', 9, { px: 20 }) ] },
        { k: 'calc', h: 'Three beads let go', q: 'Three beads, each $0.20\\,\\text{g}$ and $40\\,\\text{nC}$, are held in a triangle of side $9.0\\,\\text{cm}$ on a smooth floor. Find their final speeds if they are let go (a) all together, (b) one at a time.',
          qn: 'Three beads, each of zero point two grams and forty nanocoulombs, sit in a triangle of side nine centimetres. Find their final speeds, first let go together, then let go one at a time.',
          fig: [0, 1, 2].map(i => plus(`750+${TR}*${Math.sin(i * 2 * Math.PI / 3).toFixed(4)}`, `300-${TR}*${Math.cos(i * 2 * Math.PI / 3).toFixed(4)}`, 15)),
          steps: [
            { s: '$u = \\dfrac{kq^2}{a} = 1.60\\times10^{-4}\\,\\text{J}$', why: 'one pair, with $a = 0.090\\,\\text{m}$', n: 'One pair stores k q squared over a. That is one point six times ten to the minus four joules. There are three pairs.' },
            { s: '(a) each takes $u$: $v = \\sqrt{2u/m} = 1.26\\,\\text{m s}^{-1}$', why: 'three alike share $3u$', n: 'Together, nobody is special. Three beads share three u, so each takes one. The speed is one point two six metres per second.' },
            { s: '(b) first takes $2u$: $1.79\\,\\text{m s}^{-1}$', why: 'it breaks two pairs', n: 'One at a time, the first bead leaves two others behind. It breaks two pairs and takes two u. Root two times faster.' },
            { s: 'second $1.26\\,\\text{m s}^{-1}$, third $0$', why: 'total $3u$ again', n: 'The second takes the last u. And the third? Nobody is left to push it, so it just sits there.' } ] },
      ] },

      { t: 'How near can it get?', sub: 'Closest approach', s: [
        { k: 'draw', h: 'Climb until the energy runs out',
          n: "Fire an alpha particle straight at a gold nucleus. Gold is heavy, so treat it as fixed. The curve is the energy of the pair, k q one q two over r. The blue line is all the energy it came with. What's between them is kinetic. Watch it shrink as the alpha climbs. Where the curve meets the line, it stops, and turns back. So set K equal to k q one q two over d. For five million electronvolts, d is four and a half times ten to the minus fourteen metres.",
          items: [
            { t: 'circle', x: 120, y: 165, r: 24, col: 'gold', fill: 'rgba(232,189,98,.3)', at: 1 }, text(120, 120, 'gold', 'gold', 1, CS), line(146, 165, 560, 165, 'dim', 0, { w: 1.4, dash: [5, 6] }), plus(RX, 165, 13, 0),
            { t: 'graph', x: 120, y: 220, w: 420, h: 270, xr: [0, 6], yr: [0, 3], fns: [{ f: '2/x', a: 0.75, col: 'rose' }], at: 2 }, text(505, 510, 'distance $r$', 'dim', 2, CS), text(134, 208, 'energy', 'dim', 2, S), line(120, 310, 550, 310, 'blue', 3, { w: 2.6 }), text(562, 310, '$K$', 'blue', 3),
            line(RX, 310, RX, RY, 'violet', 4, { w: 6 }), text(360, 360, 'kinetic', 'violet', 4, S), line(190, 310, 190, 490, 'dim', 6, { dash: [5, 6], w: 1.6 }), text(190, 510, '$d$', 'gold2', 6, C),
            text(640, 250, '$K = \\dfrac{kq_1q_2}{d}$', 'gold2', 7, { px: 27 }), text(640, 340, '$d = 4.5\\times10^{-14}\\,\\text{m}$', 'ink', 8, { px: 22 }), text(640, 380, 'for $5.0\\,\\text{MeV}$ on gold', 'dim', 8, S) ] },
        { k: 'draw', h: 'When the target can run away',
          n: "Now fire a proton at another proton, sitting still but free. The target runs away. So when are they nearest? When the gap has stopped shrinking, and hasn't started to grow. Then they share one velocity. Momentum says it is half of v. So both are still moving, and only half of K went into the climb. Half the energy, twice the distance.",
          items: [
            line(90, 190, 880, 190, 'dim', 0, { w: 1.4, dash: [5, 6] }), plus(`${CM}-${SEP}/2`, 190, 16, 0), plus(`${CM}+${SEP}/2`, 190, 16, 0),
            plus(200, 330, 16, 3), plus(275, 330, 16, 3), arrow(200, 306, 262, 306, 'gold', 4, { w: 3 }), arrow(275, 306, 337, 306, 'gold', 4, { w: 3 }), both(200, 365, 275, 365, 3), text(237, 390, '$d$', 'violet', 3, C), text(237, 275, 'same velocity', 'gold', 4, CS),
            text(460, 300, '$mv = 2mu \\;\\Rightarrow\\; u = \\tfrac12 v$', 'ink', 5, { px: 23 }), text(460, 365, '$\\dfrac{kq^2}{d} = \\tfrac12mv^2 - \\tfrac14mv^2 = \\tfrac12K$', 'ink', 6, { px: 23 }), text(460, 445, 'twice as far as a fixed target', 'gold2', 7, { px: 21 }) ] },
        { k: 'q', q: 'A charged particle gets to a distance $d$ from a heavy nucleus. Fired at twice the speed, it gets to', qn: 'A charged particle gets to a distance d from a heavy nucleus. Fired twice as fast, how near does it get?',
          o: ['$d/4$', '$d/2$', '$d/\\sqrt2$', '$d/8$'], c: 0, a: '$d/4$',
          w: ['$d = kq_1q_2/K$, so $d \\propto 1/K$', '$K \\propto v^2$: twice the speed is four times the energy', '$d/2$ treats energy as proportional to speed'],
          an: 'A quarter of d. Twice the speed is four times the energy, and the distance goes as one over the energy. A half forgets the square.' },
      ] },

      { t: 'Between the plates', sub: 'An even field', s: [
        { k: 'draw', h: 'One oil drop, two speeds',
          n: "Between two flat plates the field is even. The work to cross is q E d, and it's also q V. So E is V over d. Now drop in some oil. On the left, no field. It falls steadily, and drag equals weight. On the right, the field is on, and it rises at half that speed. So drag is down, and half as big. Q E holds up one and a half weights. You never needed the drag, or the speed.",
          items: [
            ...[[90, 380, 'dim', 0], [500, 790, 'ink', 0]].flatMap(([a, b, c, at]) => [line(a, 150, b, 150, c, at, { w: 6 }), line(a, 430, b, 430, c, at, { w: 6 })]), text(645, 130, '$+$', 'rose', 2, { al: 'c', px: 24 }), text(645, 452, '$-$', 'blue', 2, { al: 'c', px: 24 }), both(812, 156, 812, 424, 1), text(826, 290, '$d$', 'violet', 1), text(700, 490, '$E = \\dfrac{V}{d}$', 'lime', 2, { px: 24 }), ...[535, 755].map(x => arrow(x, 170, x, 412, 'lime', 2, { w: 1.8 })),
            { t: 'mover', x: 235, y: `225+30*${L(3.4)}`, r: 11, col: 'gold2', at: 4 }, arrow(235, `236+30*${L(3.4)}`, 235, `288+30*${L(3.4)}`, 'ink', 5, { w: 4 }), arrow(235, `214+30*${L(3.4)}`, 235, `162+30*${L(3.4)}`, 'rose', 5, { w: 4 }), text(120, 250, 'drag', 'rose', 5, S), text(120, 330, 'weight', 'ink', 5, S), text(235, 456, 'field off: falls at $v$', 'dim', 4, CS),
            { t: 'mover', x: 645, y: `335-20*${L(5)}`, r: 11, col: 'gold2', at: 6 }, arrow(645, `324-20*${L(5)}`, 645, `246-20*${L(5)}`, 'green', 8, { w: 5 }), arrow(636, `344-20*${L(5)}`, 636, `396-20*${L(5)}`, 'ink', 7, { w: 4 }), arrow(656, `344-20*${L(5)}`, 656, `370-20*${L(5)}`, 'rose', 7, { w: 4 }), text(560, 230, '$qE$', 'green', 8), text(505, 490, 'rises at $\\tfrac12v$', 'dim', 6, S), text(250, 496, '$qE = mg + \\tfrac12mg$', 'gold2', 8, { al: 'c', px: 23 }) ] },
        { k: 'draw', h: 'Bending a beam',
          n: "Next, a beam. Speed electrons up through a voltage V a, then send them between plates. Across the plates they curve, just like a thrown ball. After the plates there's no force, so they go straight. Now trace that straight line back. It meets the axis at the middle of the plates. Always. So find the angle, and draw one line from the middle. And look at the angle. No e, and no m. Protons would land just as far out.",
          items: [
            line(140, 245, 380, 245, 'rose', 1, { w: 6 }), line(140, 395, 380, 395, 'blue', 1, { w: 6 }), text(120, 245, '$+$', 'rose', 1, C), text(120, 395, '$-$', 'blue', 1, C), line(60, 320, 800, 320, 'dim', 1, { dash: [6, 7], w: 1.5 }), line(800, 130, 800, 470, 'ink', 1, { w: 5 }), text(815, 455, 'screen', 'dim', 1, S),
            { t: 'mover', x: BX, y: BY, r: 8, col: 'gold2', at: 1.5 }, { t: 'path', pts: [[60, 320], ...para(140, 380, 320, 0.25, 1)], col: 'gold', w: 3, at: 2 }, line(380, 290, 800, 185, 'gold', 3, { w: 3 }), line(260, 320, 380, 290, 'lime', 4, { dash: [6, 6], w: 3 }), { t: 'circle', x: 260, y: 320, r: 7, fill: 'lime', at: 5 }, text(260, 348, 'the middle', 'lime', 5, CS), { t: 'angle', x: 260, y: 320, r: 190, a0: 0, a1: 0.245, col: 'violet', at: 8 }, text(470, 298, '$\\theta$', 'violet', 8),
            text(300, 460, '$\\tan\\theta = \\dfrac{VL}{2V_ad}$', 'gold2', 8, { px: 27 }), text(575, 460, 'no $e$, no $m$', 'ink', 10, { px: 21 }) ] },
        { k: 'q', q: 'An oil drop hangs at rest between horizontal plates joined to a battery, in a vacuum. The plates are pulled to twice the distance apart, with the battery still joined. The drop', qn: 'An oil drop hangs at rest between plates joined to a battery, in a vacuum. The plates are pulled to twice the distance. What does the drop do?',
          o: ['stays at rest', 'falls with acceleration $g$', 'rises with acceleration $g/2$', 'falls with acceleration $g/2$'], c: 3, a: 'Falls with acceleration $g/2$',
          w: ['$V$ is fixed by the battery, and $E = V/d$ halves', 'Upward force $\\tfrac12mg$, weight $mg$: resultant $\\tfrac12mg$ down', 'Falling at $g$ would need no field at all'],
          an: 'It falls, at half of g. The battery fixes the voltage, so twice the distance means half the field. Half the weight is still held up, and half is not.' },
      ] },

      { t: 'Metal shares potential', sub: 'Back to the two balls', s: [
        { k: 'draw', h: 'Two tanks, one pipe',
          n: "Inside metal at rest there's no field. So no slope, and the whole piece is at one potential. For a ball, k Q over R. Now think of two tanks. Width is radius, water is charge, height is potential. The small ball stands at eighteen hundred volts. The big one, at four hundred and fifty. Open the tap. Obvious now, isn't it? They meet at five hundred and seventy, and the charge is shared one to ten, like the radii.",
          items: [
            text(620, 170, '$V = \\dfrac{kQ}{R}$', 'gold', 2, { px: 27 }),
            ...cols(165, 3, 3, 190, { until: 7.1 }), ...cols(318, 41, 3, 415, { until: 7.1 }), ...cols(165, 3, 7, '394.5-204.5*exp(-0.9*t)', { dur: .1 }), ...cols(318, 41, 7, '394.5+20.5*exp(-0.9*t)', { dur: .1 }),
            { t: 'path', pts: [[160, 170], [160, 492], [486, 492], [486, 170]], col: 'ink', w: 3, at: 3 }, { t: 'path', pts: [[180, 170], [180, 480], [314, 480], [314, 170]], col: 'ink', w: 3, at: 3 }, line(247, 478, 247, 494, 'rose', 3, { w: 6, until: 7 }),
            line(200, 190, 232, 190, 'gold', 5, { w: 2, until: 8 }), text(240, 190, '$1800\\,\\text{V}$', 'gold', 5, { px: 19, until: 8 }), text(400, 385, '$450\\,\\text{V}$', 'gold', 6, { al: 'c', px: 19, until: 8 }), line(150, 394.5, 500, 394.5, 'lime', 9, { dash: [6, 6], w: 2 }), text(512, 394, '$570\\,\\text{V}$', 'lime', 9, { px: 20 }),
            text(620, 260, 'width: radius', 'ink', 4, { px: 20 }), text(620, 295, 'water: charge', 'ink', 4, { px: 20 }), text(620, 330, 'height: potential', 'ink', 4, { px: 20 }), text(620, 450, '$Q_1 : Q_2 = R_1 : R_2$', 'gold2', 9, { px: 24 }) ] },
        { k: 'calc', h: 'The dome and the knob', q: 'Air sparks at $3.0\\times10^6\\,\\text{V m}^{-1}$. (a) What is the greatest potential of a metal dome of radius $12\\,\\text{cm}$, and its charge then? (b) It is joined by a long wire to a distant metal knob of radius $1.5\\,\\text{cm}$. What is the greatest potential now?',
          qn: 'Air sparks at three million volts per metre. What is the greatest potential of a dome of radius twelve centimetres, and its charge? And what if it is joined by a long wire to a distant knob of radius one and a half centimetres?',
          fig: [ ball(660, 290, 84, 'rose'), line(744, 290, 880, 290, 'ink'), ball(892, 290, 11, 'rose'), text(660, 290, '$12\\,\\text{cm}$', 'ink', null, CS), text(880, 350, '$1.5\\,\\text{cm}$', 'ink', null, CS), ...[-50, 0, 50].map(a => Object.assign(line(892 + 15 * Math.cos(a / 57.3), 290 - 15 * Math.sin(a / 57.3), 892 + 38 * Math.cos(a / 57.3), 290 - 38 * Math.sin(a / 57.3), 'gold2'), { step: 2 })) ],
          steps: [
            { s: '$E = \\dfrac{V}{R}$: $V = (3.0\\times10^6)(0.12) = 3.6\\times10^5\\,\\text{V}$', why: 'divide $kQ/R^2$ by $kQ/R$', n: 'The field at the surface is the potential over the radius. So the greatest potential is three million times zero point one two. Three hundred and sixty thousand volts.' },
            { s: '$Q = \\dfrac{VR}{k} = 4.8\\times10^{-6}\\,\\text{C}$', why: 'from $V = kQ/R$', n: 'The charge is V R over k. Four point eight microcoulombs.' },
            { s: 'Knob sparks first: $V = (3.0\\times10^6)(0.015)$', why: 'same $V$, smaller radius, bigger $E$', n: 'Joined, they share one potential. Smaller radius, bigger field. So the knob sparks first.' },
            { s: '$V = 4.5\\times10^4\\,\\text{V}$', why: 'eight times less than the dome alone', n: 'Forty five thousand volts, eight times less. One small knob spoils the whole machine. So high voltage parts are made big and round.' } ] },
        { k: 'q', q: 'Eight identical drops of mercury, each at $5\\,\\text{V}$, run together into one round drop. Its potential is', qn: 'Eight identical drops of mercury, each at five volts, run together into one. What is its potential?',
          o: ['$5\\,\\text{V}$', '$20\\,\\text{V}$', '$40\\,\\text{V}$', '$10\\,\\text{V}$'], c: 1, a: '$20\\,\\text{V}$',
          w: ['Charge: 8 times. Volume: 8 times, so radius: 2 times', '$V = kQ/R$ is $8/2 = 4$ times as big', '$40\\,\\text{V}$ forgets that the drop grew'],
          an: 'Twenty volts. Eight times the charge, and eight times the volume, which is twice the radius. Eight over two is four. Forty forgets that the drop got bigger.' },
      ] },

      { t: 'Round 1 practice', sub: 'Steering a drop of ink', s: [
        { k: 'tip', h: 'Round 1: name the idea first', p: 'Write two or three words beside your first equation: "same potential", "energy conserved", "forces balance". A bare final number earns no credit, and a named idea can earn a mark even when the sum goes wrong.',
          n: "A Round one habit. Beside your first equation, write its name. Same potential. Energy conserved. Two seconds, and the marker knows what you're doing. A bare number at the end earns nothing." },
        { k: 'tip', oly: true, h: 'Touch, and touch again', p: 'A small ball (radius $r$), recharged to $V_0$ each time, is joined again and again to a big ball ($R$). The gap to $V_0$ shrinks by the same factor each time: $V_n = V_0\\left[1 - \\left(\\dfrac{R}{R+r}\\right)^n\\right]$.',
          n: "One to take further. Charge a small ball to V nought, join it to a big one by a long wire, take it away, recharge it, and repeat. Does the big one fill up for ever? No. Each time, its gap to V nought shrinks by the same fraction. It creeps up to V nought and never passes it. That's how a capacitor charges, and it's our next lesson." },
        { k: 'xq', ctx: 'In an ink-jet printer, drops of mass $1.4\\times10^{-11}\\,\\text{kg}$ and charge $-1.0\\times10^{-13}\\,\\text{C}$ move at $20\\,\\text{m s}^{-1}$ midway between plates $10\\,\\text{mm}$ long and $3.0\\,\\text{mm}$ apart, with $3000\\,\\text{V}$ across them. The paper is $20\\,\\text{mm}$ beyond the plates.',
          ctxn: 'In an ink jet printer, drops of mass one point four times ten to the minus eleven kilograms carry a charge of minus one times ten to the minus thirteen coulombs. They move at twenty metres per second between plates ten millimetres long and three millimetres apart, with three thousand volts across them. The paper is twenty millimetres beyond the plates.',
          fig: [ line(600, 290, 700, 290, 'rose', null, { w: 5 }), line(600, 380, 700, 380, 'blue', null, { w: 5 }), text(650, 270, '$+$', 'rose', null, C), text(650, 401, '$-$', 'blue', null, C), line(570, 335, 900, 335, 'dim', null, { dash: [6, 7], w: 1.5 }), line(900, 165, 900, 425, 'ink', null, { w: 5 }), text(900, 445, 'paper', 'dim', null, CS), { t: 'mover', x: IX, y: IY, r: 7, col: 'gold2' }, { t: 'path', pts: [[570, 335], ...para(600, 700, 335, 0.5358, 1), [900, 201]], col: 'gold', w: 2 }, both(600, 430, 700, 430), text(650, 453, '$10\\,\\text{mm}$', 'violet', null, CS), both(700, 430, 872, 430), text(780, 453, '$20\\,\\text{mm}$', 'violet', null, CS) ],
          parts: [
            { q: 'Find the field and the acceleration.', qn: 'Find the field between the plates, and the acceleration of a drop.', m: 3,
              a: ['B1 $E = V/d = 1.0\\times10^6\\,\\text{V m}^{-1}$', 'M1 $a = qE/m$', 'A1 $a = 7.1\\times10^3\\,\\text{m s}^{-2}$, towards the $+$ plate'],
              an: 'The field is a million volts per metre, for one mark. Then q E over m. That gives seven thousand one hundred metres per second squared, towards the positive plate.' },
            { q: 'How far off line is it at the exit?', qn: 'How far sideways has it moved as it leaves the plates?', m: 3,
              a: ['M1 $t = L/v = 5.0\\times10^{-4}\\,\\text{s}$', 'M1 $y = \\tfrac12at^2$', 'A1 $y = 0.89\\,\\text{mm}$, less than $1.5\\,\\text{mm}$: it gets through'],
              an: 'It takes half a millisecond. A half a t squared gives zero point eight nine millimetres. Less than one and a half, so it clears the plate.' },
            { q: 'How far off line is it at the paper?', qn: 'How far from the straight line does it land on the paper?', m: 2,
              a: ['M1 The line starts at the middle of the plates: $\\tan\\theta = at/v = 0.179$', 'A1 $(5.0 + 20)(0.179) = 4.5\\,\\text{mm}$'],
              w: 'Or add $v_yt$ to part (b): the same answer.',
              an: 'Use the trick. The line starts at the middle of the plates, twenty five millimetres from the paper. The slope is zero point one seven nine. So, four and a half millimetres.' },
            { q: 'Show that gravity can be ignored.', qn: 'Show that gravity can be ignored.', m: 1,
              a: ['B1 $a/g \\approx 730$, so in the same time its effect is hundreds of times smaller'],
              an: 'The electric acceleration is over seven hundred times g. One comparison, one mark.' } ] },
        { k: 'sum', p: ['Threads: $\\tan\\theta = F/mg$; small angles $x^3 \\propto q^2$', 'Fields are arrows: look for pairs that cancel', 'Potentials are numbers: $U = kq^2/a$ for every pair', 'Closest approach: fixed target $K$, equal free target $\\tfrac12K$', 'Plates $E = V/d$; the beam comes from the middle', 'Joined metal: one potential, charge shared like the radii'],
          n: "OK, let's put it all together. Forces balance on the threads. Fields are arrows, so let pairs cancel. Potentials are numbers, so add them. A free target takes only half the energy. And joined metal shares one potential, which is why the ball with less can be the one that pays." },
      ] },
    ],
  });
})();
