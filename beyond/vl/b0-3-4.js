// BPhO Round 0, 3.4: turning forces and balance. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: weights rose, supports and strings lime, pushes and friction gold, distances violet, bodies blue.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), dot = (x, y, col, at, o) => Object.assign({ t: 'circle', x, y, r: 6, col, fill: col, at }, o);
  const box = (x, y, w, h, col, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: `M${-w / 2} ${-h}H${w / 2}V0H${-w / 2}Z`, fill: 'rgba(140,200,255,.16)', col: col || 'blue' }] }, o);
  const prop = (x, y, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: 'M0 0L-15 30H15Z', fill: 'rgba(240,244,232,.2)', col: 'ink' }] }, o), plank = (x, y, w, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: `M0 0H${w}V12H0Z`, fill: 'rgba(232,189,98,.35)', col: 'gold' }] }, o);
  const finger = (x, y, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: 'M-13 90V13Q-13 0 0 0Q13 0 13 13V90Z', fill: '#e6bd98' }] }, o);
  // a broom whose handle runs from x1 to x2, the brush at the right
  const head = (x, y, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: 'M0 -16H18V16H0Z', fill: '#8a5a34' }, { d: 'M18 -24L74 -34V34L18 24Z', fill: '#d9b25f' }, { d: 'M30 -20L72 -24M30 -7L72 -8M30 7L72 8M30 20L72 24', col: '#8a6a2a', w: 1.6 }] }, o), pole = (x1, x2, y, at, o) => line(x1, y, x2, y, '#b98a55', at, Object.assign({ w: 11 }, o));
  const TILT = '(0.2*(1-exp(-0.9*t)*cos(3*t)))';
  const PH = '(1.047+0.523*cos(0.6*t))';                         // a force swinging between 90 and 30 degrees to the spanner
  const WALK = '(0.5-0.5*cos(0.55*t))', RA = `(0.15*(100+600*(0.9-0.8*${WALK})))`, RB = `(0.15*(100+600*(0.1+0.8*${WALK})))`, WX = `(160+480*${WALK})`;
  // tilting boards: both limits at tan = 0.4
  const TT = L(9), TH = `${mn(`0.0873*${TT}`, '0.3805')}`, FALL = mn(`1.1*${mx(TT + '-4.5', 0)}^2`, '1.5708'), SL = `(230-${mn(`70*${mx(TT + '-4.5', 0)}^2`, 225)})`, P = s => [`(70+${s}*cos(${TH}))`, `(480-${s}*sin(${TH}))`], AB = `(${TH}+${FALL})`, P1 = P(190);
  const CM = [`(${P1[0]}+30*cos(${AB})-75*sin(${AB}))`, `(${P1[1]}-30*sin(${AB})-75*cos(${AB}))`];
  // two fingers, 50 and 30 cm from the centre of mass, friction ratio 0.8: each slides in turn to 0.8 of the other's distance, the gap closing at 8 cm/s
  const F = [50, 30], steps = []; let clock = 1; for (let i = 0; i < 11; i++) { const k = i % 2, to = .8 * F[1 - k], d = F[k] - to, T = d / 8; steps.push([k, d, clock, T]); clock += T; F[k] = to; }
  const TF = L(13), pos = (k, x0) => `(${x0}${steps.filter(s => s[0] === k).map(s => `-${s[1].toFixed(3)}*${mn(mx(`(${TF}-${s[2].toFixed(3)})/${s[3].toFixed(3)}`, 0), 1)}`).join('')})`, X1 = pos(0, 50), X2 = pos(1, 30);

  BVL.add('b0-3-4', {
    title: 'Turning forces and balance',
    intro: 'Saw a broom in two at its balance point and the halves do not weigh the same. That one fact opens up beams, mobiles, odd shapes on nails, ladders, falling crates and a trick with two fingers.',
    chapters: [
      { t: 'Saw a broom in half', sub: 'Exactly where it balances', s: [
        { k: 'draw', h: 'It balances, so the halves are equal?',
          n: "Balance a broom on one finger. The spot is close to the brush. Now take a saw, and cut it exactly there. Two pieces. Put them on a pair of scales. Equal? After all, it balanced! No. The short piece with the brush is clearly heavier. So what was equal, when the broom was balanced?",
          items: [
            pole(130, 690, 180, 0), head(690, 180, 0), finger(560, 187, 0, { until: 3 }), text(400, 232, 'balance point', 'dim', 1, { px: 18 }), arrow(526, 228, 548, 214, 'dim', 1, { w: 1.8 }),
            line(560, 130, 560, 215, 'rose', 2, { dash: [6, 6] }), text(560, 116, 'cut', 'rose', 2, { al: 'c', px: 18 }),
            { t: 'art', x: 480, y: 330, at: 4, paths: [{ d: 'M0 0L-22 190H22Z', fill: 'rgba(240,244,232,.14)', col: 'ink' }] }, line(`480-200*cos(${TILT})`, `330-200*sin(${TILT})`, `480+200*cos(${TILT})`, `330+200*sin(${TILT})`, 'ink', 4, { w: 5 }),
            line(`480-200*cos(${TILT})`, `330-200*sin(${TILT})`, `480-200*cos(${TILT})`, `400-200*sin(${TILT})`, 'lime', 4, { w: 2 }), line(`480+200*cos(${TILT})`, `330+200*sin(${TILT})`, `480+200*cos(${TILT})`, `400+200*sin(${TILT})`, 'lime', 4, { w: 2 }),
            { t: 'art', x: `480-200*cos(${TILT})`, y: `406-200*sin(${TILT})`, at: 4, paths: [{ d: 'M-150 -6H150V6H-150Z', fill: '#b98a55' }] }, { t: 'art', x: `480+200*cos(${TILT})-30`, y: `406+200*sin(${TILT})`, at: 4, paths: [{ d: 'M-45 -6H20V6H-45Z', fill: '#b98a55' }, { d: 'M20 -16H38V16H20Z', fill: '#8a5a34' }, { d: 'M38 -24L94 -34V34L38 24Z', fill: '#d9b25f' }] },
            text(800, 405, 'heavier', 'gold', 8) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find a moment, even when the force is slanted', 'Solve beams, mobiles and ladders in one equation each', 'Find the centre of mass of an odd shape, and hang it from a nail', 'Say if a crate slides or falls over'],
          n: "The turning effects were equal. A big weight close to the finger, against a small one far away. Everything today is that one idea: beams, mobiles, ladders, falling crates. It's Round Zero, so g is ten, and the triangles are kind." },
      ] },

      { t: 'The moment of a force', sub: 'Why the angle matters', s: [
        { k: 'draw', h: 'Pull a spanner at a slant',
          n: "Here is a spanner, and a bolt on the left. You pull the far end. Slide the force along its own line, and drop a perpendicular from the bolt: that distance is d. The moment is the force times d. Now watch it swing. At right angles, d is the whole spanner. As the pull leans over, d shrinks, and so does the moment. Pull straight along the handle, and nothing turns at all.",
          items: [
            line(140, 290, 480, 290, 'blue', 0, { w: 9 }), { t: 'circle', x: 140, y: 290, r: 16, col: 'ink', fill: '#11302a', at: 0 }, text(112, 250, 'bolt', 'dim', 0, { px: 18 }), text(310, 262, '$L$', 'blue', 0, { al: 'c' }),
            arrow(480, 290, `480+110*cos(${PH})`, `290-110*sin(${PH})`, 'rose', 1), text(570, 170, '$F$', 'rose', 1),
            line(480, 290, `480-(340*cos(${PH})+35)*cos(${PH})`, `290+(340*cos(${PH})+35)*sin(${PH})`, 'rose', 1, { dash: [7, 7], w: 1.6 }), line(140, 290, `480-340*cos(${PH})^2`, `290+340*cos(${PH})*sin(${PH})`, 'violet', 1, { w: 3.4 }), text(150, 420, '$d$', 'violet', 2, { al: 'r', px: 24 }),
            { t: 'rect', x: 800, y: 180, w: 50, h: 300, col: 'dim', at: 1, lw: 1.4 }, { t: 'line', x1: 825, y1: 471, x2: 825, y2: `471-282*sin(${PH})`, col: 'violet', w: 18, at: 1 }, text(825, 150, 'moment', 'violet', 3, { al: 'c' }),
            text(590, 400, '$\\text{moment} = F\\,d$', 'ink', 3), text(590, 445, '$= F\\,L\\sin\\theta$', 'ink', 5), text(550, 490, '$\\theta$: force to spanner', 'dim', 5, { px: 18 }) ] },
        { k: 'def', term: 'Couple', text: 'Two equal and opposite forces along different parallel lines. No resultant force, only a turning effect: one force $\\times$ the distance between the lines. The same about every point.',
          n: "Two hands on a steering wheel make a couple: equal and opposite forces, along different lines. They don't push the wheel anywhere. They only turn it. The moment is one of the forces, times the distance between the lines. One of them. Not both." },
        { k: 'q', q: 'You turn a steering wheel of diameter $0.40\\,\\text{m}$ with both hands, $10\\,\\text{N}$ up on one side and $10\\,\\text{N}$ down on the other. The moment is',
          qn: 'A steering wheel is zero point four metres across. One hand pushes up with ten newtons on one side, the other pulls down with ten on the other. What is the moment?',
          o: ['$2\\,\\text{N m}$', '$8\\,\\text{N m}$', '$4\\,\\text{N m}$', '$0$'], c: 2, a: '$10\\times0.40 = 4\\,\\text{N m}$',
          fig: [ { t: 'circle', x: 750, y: 310, r: 115, col: 'blue' }, { t: 'circle', x: 750, y: 310, r: 16, col: 'blue' }, line(635, 310, 734, 310, 'blue'), line(766, 310, 865, 310, 'blue'), arrow(635, 310, 635, 200, 'gold'), arrow(865, 310, 865, 420, 'gold'), text(620, 200, '$10\\,\\text{N}$', 'gold', undefined, { al: 'r' }), text(878, 420, '$10\\,\\text{N}$', 'gold'), both(635, 462, 865, 462), text(750, 488, '$0.40\\,\\text{m}$', 'violet', undefined, { al: 'c' }) ],
          w: ['One force times the full distance between the lines', 'Or about the centre: $10\\times0.2 + 10\\times0.2 = 4$', '$8$ adds both forces and uses the full width', '$0$ is the resultant *force*, not the moment'],
          an: 'Four newton metres. One force, ten, times the full width. Or go about the centre: two from each hand, and they turn the same way, so they add. Eight counts both forces over the full width, which is twice too much.' },
      ] },

      { t: 'Choose your point', sub: 'Make forces disappear', s: [
        { k: 'draw', h: 'Who carries the walker?',
          n: "A plank on two supports, with someone walking along it. Watch the two support forces. Near the left, the left one carries most of her. In the middle they share. The plank's own weight is always split half and half. So each load is shared, and the nearer support takes the bigger share. A quarter of the way along? Three quarters to the near one, one quarter to the far one. No equation at all.",
          items: [
            plank(100, 360, 600, 0), prop(112, 373, 0), prop(688, 373, 0), { t: 'person', x: WX, y: 310, s: .8, col: 'blue', face: 'flat', at: 0 },
            arrow(112, 358, 112, `358-${RA}*1.6`, 'lime', 0), arrow(688, 358, 688, `358-${RB}*1.6`, 'lime', 0), text(112, 430, '$R_A$', 'lime', 1, { al: 'c' }), text(688, 430, '$R_B$', 'lime', 1, { al: 'c' }),
            arrow(WX, 374, WX, 470, 'rose', 0), arrow(400, 374, 400, 420, 'rose', 0, { w: 2 }), text(400, 500, 'weights', 'rose', 4, { al: 'c', px: 18 }),
            text(745, 180, 'at $\\tfrac14$ of the way:', 'dim', 6, { px: 18 }), text(745, 225, '$\\tfrac34$ near, $\\tfrac14$ far', 'lime', 7), text(745, 290, 'plank: $\\tfrac12$ and $\\tfrac12$', 'gold', 4) ] },
        { k: 'eq', h: 'The two conditions', lines: ['\\textstyle\\sum F = 0 \\quad\\text{in every direction}', '\\textstyle\\sum \\text{moments} = 0 \\quad\\text{about any one point}'], box: 1,
          note: 'A force whose line passes through your point has no moment about it.',
          n: "In general there are two conditions. Forces add to zero, and moments add to zero about any point. Any point! So you get to choose. And a force whose line passes through your point has no moment. So stand on the forces you don't want: a hinge, a support, the foot of a ladder. They vanish." },
        { k: 'calc', h: 'Walking off the end', q: 'A uniform plank $5\\,\\text{m}$ long weighs $200\\,\\text{N}$. It rests on A at its left end and on B, $3.5\\,\\text{m}$ from A. How far past B can a $500\\,\\text{N}$ person walk?',
          qn: 'A uniform plank, five metres long, weighs two hundred newtons. It rests on A at its left end, and on B, three point five metres along. How far past B can a five hundred newton person walk before it tips?',
          fig: [ plank(580, 330, 340), prop(590, 343), prop(818, 343), text(590, 395, 'A', 'ink', undefined, { al: 'c' }), text(818, 395, 'B', 'ink', undefined, { al: 'c' }), { t: 'person', x: 845, y: 284, s: .72, col: 'blue', face: 'flat' },
            arrow(750, 342, 750, 430, 'rose', undefined, { step: 1 }), text(750, 452, '$200\\,\\text{N}$', 'rose', undefined, { al: 'c', step: 1 }), both(750, 300, 818, 300, undefined, { step: 1 }), text(770, 275, '$1\\,\\text{m}$', 'violet', undefined, { al: 'c', step: 1 }), arrow(845, 342, 845, 470, 'rose', undefined, { step: 2 }), text(858, 462, '$500\\,\\text{N}$', 'rose', undefined, { step: 2 }) ],
          steps: [
            { s: 'About to tip: $R_A = 0$', why: 'a support can push, never pull', n: 'The words about to tip tell you everything. The plank is just leaving A, so the force at A is zero. A support can push, but it cannot pull.' },
            { s: 'Moments about B: $200\\times1$ on the left', why: 'the centre is $2.5\\,\\text{m}$ from A, so $1\\,\\text{m}$ from B', n: "Stand on B, so B's own force vanishes. The plank's weight acts in the middle, two and a half metres from A, and that is one metre from B." },
            { s: '$200\\times1 = 500\\,x \\;\\Rightarrow\\; x = 0.4\\,\\text{m}$', why: 'the person balances the plank', n: 'Two hundred times one equals five hundred times x. So x is zero point four metres. There is a metre and a half of plank out there, and she can use less than a third of it.' } ] },
        { k: 'q', q: 'A uniform $200\\,\\text{N}$ plank rests on supports A and B at its ends. A $400\\,\\text{N}$ load sits a quarter of the way along from A. The force at A is',
          qn: 'A uniform plank, two hundred newtons, rests on supports at its ends. A four hundred newton load sits a quarter of the way along from A. What is the force at A?',
          o: ['$400\\,\\text{N}$', '$300\\,\\text{N}$', '$450\\,\\text{N}$', '$200\\,\\text{N}$'], c: 0, a: '$100 + 300 = 400\\,\\text{N}$',
          fig: [ plank(590, 350, 330), prop(602, 363), prop(908, 363), text(602, 418, 'A', 'ink', undefined, { al: 'c' }), text(908, 418, 'B', 'ink', undefined, { al: 'c' }), box(678, 349, 50, 44, 'rose'), text(678, 284, '$400\\,\\text{N}$', 'rose', undefined, { al: 'c' }), text(780, 325, '$200\\,\\text{N}$', 'gold') ],
          w: ['Plank: half each, $100\\,\\text{N}$', 'Load: three quarters to the nearer support, $300\\,\\text{N}$', '$300$ forgets the plank', '$200$ gives A the smaller share; $450$ is three quarters of everything'],
          an: "Four hundred. Share each load by itself. A hundred from the plank, and three quarters of four hundred from the load. Three hundred forgets that the plank weighs something. Two hundred gives the near support the small share, which is backwards." },
      ] },

      { t: 'Mobiles', sub: 'Start at the bottom', s: [
        { k: 'draw', h: 'A see-saw hanging from a see-saw',
          n: "A mobile looks fiddly. It's only see-saws hanging from see-saws. Start at the bottom. Six newtons and three: two to one. So the distances are one to two, and the heavy one is nearer. Ten centimetres, and twenty. Now that string carries both: nine newtons. Go up one floor. Nine times ten equals X times fifteen. So X is six. And the top string holds everything, fifteen newtons.",
          items: [
            line(340, 106, 500, 106, 'ink', 0, { w: 4 }), line(420, 106, 420, 160, 'lime', 0), line(260, 160, 660, 160, 'gold', 0, { w: 5 }), line(260, 160, 260, 280, 'lime', 0), line(100, 280, 580, 280, 'gold', 0, { w: 5 }), line(100, 280, 100, 320, 'lime', 0), line(580, 280, 580, 320, 'lime', 0), line(660, 160, 660, 200, 'lime', 0),
            box(100, 376, 64, 56, 'rose', 0), box(580, 364, 48, 44, 'rose', 0), box(660, 254, 60, 54, 'gold', 0), text(100, 349, '$6\\,\\text{N}$', 'rose', 0, { al: 'c' }), text(580, 343, '$3\\,\\text{N}$', 'rose', 0, { al: 'c', px: 18 }), text(660, 228, '$X$', 'gold', 0, { al: 'c' }),
            { t: 'hl', x: 50, y: 262, w: 580, h: 130, at: 2, until: 7 }, text(180, 306, '$10\\,\\text{cm}$', 'violet', 5, { al: 'c' }), text(420, 306, '$20\\,\\text{cm}$', 'violet', 5, { al: 'c' }), text(246, 220, '$9\\,\\text{N}$', 'lime', 6, { al: 'r' }),
            text(340, 184, '$10\\,\\text{cm}$', 'violet', 7, { al: 'c' }), text(540, 184, '$15\\,\\text{cm}$', 'violet', 7, { al: 'c' }), text(100, 440, '1. bottom rod: $6\\times10 = 3\\times20$', 'ink', 5), text(100, 490, '2. upper rod: $9\\times10 = X\\times15$, so $X = 6\\,\\text{N}$', 'ink', 9), text(434, 132, '$15\\,\\text{N}$', 'lime', 10) ] },
        { k: 'q', q: 'A light rod $40\\,\\text{cm}$ long carries $3\\,\\text{N}$ at one end and $1\\,\\text{N}$ at the other, and hangs level. How far is the string from the $3\\,\\text{N}$ end?',
          qn: 'A light rod, forty centimetres long, carries three newtons at one end and one at the other, and hangs level. How far is the string from the three newton end?',
          o: ['$13\\,\\text{cm}$', '$20\\,\\text{cm}$', '$30\\,\\text{cm}$', '$10\\,\\text{cm}$'], c: 3, a: '$10\\,\\text{cm}$',
          fig: [ line(600, 300, 900, 300, 'gold', undefined, { w: 5 }), line(600, 300, 600, 340, 'lime'), line(900, 300, 900, 340, 'lime'), box(600, 396, 62, 56, 'rose'), box(900, 376, 40, 36, 'rose'), text(600, 369, '$3\\,\\text{N}$', 'rose', undefined, { al: 'c' }), text(900, 405, '$1\\,\\text{N}$', 'rose', undefined, { al: 'c' }), both(600, 262, 900, 262), text(750, 236, '$40\\,\\text{cm}$', 'violet', undefined, { al: 'c' }) ],
          w: ['Weights $3 : 1$, so distances $1 : 3$', 'They share $40\\,\\text{cm}$: $10$ and $30$', '$13$ divides $40$ by $3$ and not by $4$', '$30$ is the distance from the *other* end'],
          an: 'Ten centimetres. Weights three to one, so distances one to three, and that is four parts in forty centimetres. Thirteen divides by three in place of four. Thirty is measured from the wrong end, and the heavy side must be nearer.' },
      ] },

      { t: 'Where is the middle?', sub: 'Centres of mass, and a nail', s: [
        { k: 'draw', h: 'An L made of three squares',
          n: "Three equal squares make an L. Where's its centre of mass? Each square has its own centre, in its middle. The squares are equal, so just average the three positions. Measured from the left edge, in centimetres: three, nine and three. The average is five. Upwards, the same sum gives five again. So it sits here. And a hole? Treat that as a piece with negative mass.",
          items: [
            { t: 'path', pts: [[150, 470], [450, 470], [450, 320], [300, 320], [300, 170], [150, 170]], close: true, col: 'blue', fill: 'rgba(140,200,255,.14)', at: 0 }, line(300, 320, 300, 470, 'dim', 0, { dash: [6, 6], w: 1.6 }), line(150, 320, 300, 320, 'dim', 0, { dash: [6, 6], w: 1.6 }),
            dot(225, 395, 'gold', 2), dot(375, 395, 'gold', 2), dot(225, 245, 'gold', 2), both(150, 492, 300, 492, 0), text(225, 515, '$6\\,\\text{cm}$', 'violet', 0, { al: 'c' }),
            text(560, 190, '$\\bar x = \\dfrac{3 + 9 + 3}{3} = 5\\,\\text{cm}$', 'ink', 5), text(560, 270, '$\\bar y = \\dfrac{3 + 3 + 9}{3} = 5\\,\\text{cm}$', 'ink', 6), dot(275, 345, 'rose', 7, { r: 9 }), text(560, 345, 'centre of mass: $(5, 5)$', 'rose', 7), text(560, 418, 'a hole: negative mass', 'dim', 9), text(560, 482, '$\\dfrac{4\\times6 - 1\\times9}{3} = 5$ again', 'dim', 9.3) ] },
        { k: 'draw', h: 'Hang it from a nail',
          n: "Now hang it from a nail at the corner, and let go. It swings, and settles. Only two forces act: the weight, and the push of the nail. Two forces can only balance along one line. So the centre of mass ends up straight below the nail. From the nail it was five across, and seven along the edge. So the long edge makes an angle whose tangent is five sevenths.",
          items: [
            line(300, 150, 300, 500, 'dim', 4, { dash: [6, 7], w: 1.8 }),
            { t: 'art', x: 300, y: 150, rot: '35.54-32*exp(-0.28*t)*cos(2.3*t)', at: 0, paths: [{ d: 'M0 0H105V105H210V210H0Z', fill: 'rgba(140,200,255,.16)', col: 'blue' }, { d: 'M-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', fill: '#f0f4e8' }, { d: 'M79.5 122.5a8 8 0 1 0 16 0a8 8 0 1 0 -16 0', fill: '#f6a58a' }, { d: 'M0 0L87.5 122.5', col: 'violet', w: 2 }] },
            text(318, 132, 'nail', 'ink', 0), arrow(300, 300, 300, 400, 'rose', 2, { w: 3.4 }), text(286, 425, 'weight', 'rose', 2, { al: 'r' }),
            text(560, 210, 'centre of mass:', 'dim', 4, { px: 18 }), text(560, 245, 'straight below the nail', 'rose', 4), text(560, 320, 'across: $5$', 'violet', 5), text(560, 355, 'along: $12 - 5 = 7$', 'violet', 5), text(560, 425, '$\\tan\\phi = \\dfrac57$', 'ink', 6, { px: 24 }) ] },
        { k: 'q', q: 'A wire is bent in the middle into a right angle, each arm $20\\,\\text{cm}$ long. Where is its centre of mass?',
          qn: 'A uniform wire is bent in the middle into a right angle, each arm twenty centimetres long. Where is its centre of mass?',
          o: ['at the corner', '$5\\,\\text{cm}$ from each arm, in the air', '$10\\,\\text{cm}$ from each arm, in the air', 'on one arm, $10\\,\\text{cm}$ from the corner'], c: 1, a: '$5\\,\\text{cm}$ from each arm, off the wire',
          fig: [ line(640, 190, 640, 430, 'blue', undefined, { w: 6 }), line(638, 430, 880, 430, 'blue', undefined, { w: 6 }), both(612, 190, 612, 430), text(600, 310, '$20$', 'violet', undefined, { al: 'r' }), both(640, 462, 880, 462), text(760, 488, '$20\\,\\text{cm}$', 'violet', undefined, { al: 'c' }) ],
          w: ['The arms have centres $10\\,\\text{cm}$ along', 'Average of $0$ and $10$ is $5$, in both directions', 'The centre of mass need not be on the body', '$10$ and $10$ is the centre of the whole *square*'],
          an: 'Five centimetres from each arm, in empty air. One arm has its centre at nought, the other at ten, so the average is five. Same upwards. A centre of mass does not have to be on the body. Ask anyone who has met a doughnut.' },
      ] },

      { t: 'Three forces, and a ladder', sub: 'Lines that must meet', s: [
        { k: 'draw', h: 'Three forces must meet',
          n: "A smooth ball hangs on a string against a smooth wall. Its weight goes through the centre. So does the push of the wall. Now take moments about the centre. Those two give nothing, so the third must give nothing too. The string has to point at the centre as well. Three forces in balance always meet in one point. Put them tip to tail, and they close up. Here it's a three, four, five triangle. Eighty newtons of weight is the four, so the tension is a hundred.",
          items: [
            line(180, 110, 180, 510, 'ink', 0, { w: 4 }), { t: 'circle', x: 290, y: 340, r: 108, col: 'blue', fill: 'rgba(140,200,255,.12)', at: 0 }, line(182, 196, 225, 253, 'lime', 0, { w: 3 }), text(232, 190, '$\\sin\\theta = 0.6$', 'dim', 0, { px: 18 }), dot(290, 340, 'ink', 1, { r: 4 }),
            arrow(290, 340, 290, 484, 'rose', 1), text(304, 480, '$80\\,\\text{N}$', 'rose', 1), arrow(290, 340, 398, 340, 'gold', 2), text(412, 340, '$N$', 'gold', 2), line(225, 253, 290, 340, 'dim', 5, { dash: [5, 6], w: 2 }), arrow(290, 340, 204, 225, 'lime', 5), text(262, 268, '$T$', 'lime', 5),
            arrow(620, 180, 620, 340, 'rose', 7), arrow(620, 340, 740, 340, 'gold', 7), arrow(740, 340, 620, 180, 'lime', 7), text(606, 262, '$4$', 'rose', 8, { al: 'r' }), text(680, 366, '$3$', 'gold', 8, { al: 'c' }), text(700, 250, '$5$', 'lime', 8),
            text(560, 440, '$T = 100\\,\\text{N}$', 'lime', 9), text(740, 440, '$N = 60\\,\\text{N}$', 'gold', 9) ] },
        { k: 'calc', h: 'A ladder on a smooth wall', q: 'A uniform ladder $13\\,\\text{m}$ long weighs $240\\,\\text{N}$. Its foot is $5\\,\\text{m}$ from a smooth wall. What friction does it need at the foot?',
          qn: 'A uniform ladder, thirteen metres long, weighs two hundred and forty newtons. Its foot is five metres from a smooth wall. How much friction does it need at the foot?',
          fig: [ line(880, 130, 880, 460, 'ink', undefined, { w: 4 }), line(620, 460, 920, 460, 'ink', undefined, { w: 4 }), line(760, 458, 877, 177, 'blue', undefined, { w: 7 }),
            arrow(818, 318, 818, 410, 'rose', undefined, { step: 0 }), text(782, 318, '$240\\,\\text{N}$', 'rose', undefined, { al: 'r', step: 0 }), arrow(876, 177, 806, 177, 'gold', undefined, { step: 0 }), text(794, 177, '$S$', 'gold', undefined, { al: 'r', step: 0 }), arrow(760, 456, 760, 376, 'lime', undefined, { step: 0 }), text(748, 385, '$R$', 'lime', undefined, { al: 'r', step: 0 }), arrow(690, 448, 752, 448, 'gold', undefined, { step: 0 }), text(680, 436, '$F$', 'gold', undefined, { al: 'r', step: 0 }),
            both(760, 486, 880, 486), text(820, 510, '$5\\,\\text{m}$', 'violet', undefined, { al: 'c' }), both(906, 177, 906, 458), text(916, 318, '$12$', 'violet') ],
          steps: [
            { s: 'Across: $F = S$. Up: $R = 240\\,\\text{N}$', why: 'the smooth wall can only push sideways', n: 'Four forces. The wall is smooth, so it can only push straight out. So friction equals that push, and the floor carries the whole weight.' },
            { s: 'About the foot: $S\\times12 = 240\\times2.5$', why: 'the floor forces vanish; the weight is half way along', n: 'Stand on the foot, and both floor forces vanish. Five, twelve, thirteen, so the top is twelve metres up. The weight acts half way along, two and a half metres out.' },
            { s: '$S = 50\\,\\text{N}$, so $F = 50\\,\\text{N}$', why: 'towards the wall', n: 'Six hundred over twelve: fifty newtons. And friction has to match it, pointing towards the wall.' } ] },
        { k: 'tip', warn: true, h: 'The helpful wall', wrong: 'The wall and the floor each hold up half of the ladder.',
          p: 'A smooth wall pushes at right angles to itself and in no other direction. All of the weight is on the floor: $R = W$.',
          n: 'A trap that catches nearly everybody: the wall and the floor share the weight. They do not! A smooth wall cannot hold anything up. It only pushes sideways, so the floor carries every newton.', strikeAt: 1 },
      ] },

      { t: 'Slide or fall?', sub: 'Two limits race each other', s: [
        { k: 'draw', h: 'Tilt the board slowly',
          n: "Two blocks, on two boards, tilting slowly. On the left, a tall one. Watch the line of its weight. While it passes through the base, all is well. When it reaches the lower edge, over it goes. That's when tan theta equals b over h. The squat block on the right never gets that far. It slides first, when tan theta equals mu. So compare two numbers. The smaller one happens first.",
          items: [
            line(70, 490, 440, 490, 'dim', 0, { w: 1.6, dash: [6, 6] }), line(510, 490, 880, 490, 'dim', 0, { w: 1.6, dash: [6, 6] }),
            line(70, 480, `70+350*cos(${TH})`, `480-350*sin(${TH})`, 'gold', 0, { w: 7 }), { t: 'art', x: P1[0], y: `${P1[1]}-4`, rot: `-57.296*${AB}`, at: 0, paths: [{ d: 'M0 0V-150H60V0Z', fill: 'rgba(140,200,255,.2)', col: 'blue' }] }, { t: 'circle', x: CM[0], y: `${CM[1]}-4`, r: 6, col: 'rose', fill: 'rose', at: 0 }, arrow(CM[0], `${CM[1]}-4`, CM[0], `${CM[1]}+115`, 'rose', 0),
            line(510, 480, `510+350*cos(${TH})`, `480-350*sin(${TH})`, 'gold', 0, { w: 7 }), { t: 'art', x: `510+${SL}*cos(${TH})`, y: `476-${SL}*sin(${TH})`, rot: `-57.296*${TH}`, at: 0, paths: [{ d: 'M0 0V-64H110V0Z', fill: 'rgba(140,200,255,.2)', col: 'blue' }] },
            text(70, 130, 'falls over: $\\tan\\theta = \\dfrac bh$', 'rose', 5), text(510, 130, 'slides: $\\tan\\theta = \\mu$', 'gold', 7), text(710, 210, 'smaller one first', 'ink', 9, { al: 'c' }) ] },
        { k: 'calc', h: 'Push a wardrobe', q: 'A uniform wardrobe is $0.8\\,\\text{m}$ wide and $2\\,\\text{m}$ tall and weighs $500\\,\\text{N}$, with $\\mu = 0.5$. You push it $1\\,\\text{m}$ above the floor. Does it slide or tip? How low must you push to make it slide?',
          qn: 'A uniform wardrobe is zero point eight metres wide and weighs five hundred newtons, and mu is a half. You push it one metre above the floor. Does it slide or tip? And how low must you push to make it slide?',
          fig: [ line(600, 470, 930, 470, 'ink', undefined, { w: 4 }), { t: 'rect', x: 720, y: 190, w: 112, h: 278, col: 'blue', fill: 'rgba(140,200,255,.12)' }, line(776, 194, 776, 464, 'blue', undefined, { w: 1.6 }), arrow(620, 329, 716, 329, 'gold'), text(650, 302, '$P$', 'gold', undefined, { al: 'c' }), both(690, 340, 690, 466), text(680, 410, '$1\\,\\text{m}$', 'violet', undefined, { al: 'r' }),
            dot(832, 468, 'rose', undefined, { step: 1 }), arrow(776, 329, 776, 420, 'rose', undefined, { step: 1 }), text(852, 385, '$500\\,\\text{N}$', 'rose', undefined, { step: 1 }), both(776, 494, 832, 494, undefined, { step: 1 }), text(850, 496, '$0.4\\,\\text{m}$', 'violet', undefined, { step: 1 }) ],
          steps: [
            { s: 'Slides at $P = 0.5\\times500 = 250\\,\\text{N}$', why: '$\\mu W$, on a level floor', n: 'To slide it, you have to beat the largest friction: a half of five hundred, two hundred and fifty newtons.' },
            { s: 'Tips at $P\\times1 = 500\\times0.4$: $P = 200\\,\\text{N}$', why: 'about the far edge; the weight is half a width away', n: 'To tip it, take moments about the far bottom edge. P times one equals five hundred times half the width, zero point four. That is two hundred newtons.' },
            { s: 'Tipping wins. Both at once: $250H = 200$, $H = 0.8\\,\\text{m}$', why: 'push lower than this and it slides', n: 'Two hundred comes first, so it tips, possibly onto you. For the limit, put two hundred and fifty into the moments. H is zero point eight metres. Push lower than that, and it slides.' } ] },
        { k: 'q', q: 'A full can, $6\\,\\text{cm}$ across and $12\\,\\text{cm}$ tall, stands on a board with $\\mu = 0.6$. The board is slowly tilted. What happens first?',
          qn: 'A full can, six centimetres across and twelve tall, stands on a board where mu is zero point six. The board is slowly tilted. What happens first?',
          o: ['it slides, at $\\tan\\theta = 0.6$', 'it falls over, at $\\tan\\theta = 0.5$', 'it falls over, at $\\tan\\theta = 0.25$', 'it slides, at $\\tan\\theta = 0.5$'], c: 1, a: 'It falls over, at $\\tan\\theta = 0.5$',
          w: ['Falls over at $b/h = 6/12 = 0.5$', 'Slides at $\\mu = 0.6$', '$0.5$ comes first', '$0.25$ uses the radius against the full height: use half and half, or full and full'],
          an: 'It falls over, when the tangent is a half. Six over twelve is a half, and mu is zero point six, so falling comes first. A quarter mixes the radius with the full height. Use both halves or both wholes.' },
      ] },

      { t: 'Two fingers and Round 0', sub: 'The trick, the tips, the test', s: [
        { k: 'draw', h: 'Two fingers under a broom',
          n: "Back to the broom, now on two fingers, far apart. Bring them slowly together. It looks as if it must fall. But watch. The finger further from the centre of mass carries less weight, so it has less friction, and that's the one that slides. It slides in until it carries enough to stick. Then the other one goes. They take turns, and they meet exactly at the balance point. Every time. Try it tonight.",
          items: [
            pole(90, 800, 300, 0), head(800, 300, 0), finger(`520-7*${X1}`, 307, 0), finger(`520+7*${X2}`, 307, 0),
            arrow(`520-7*${X1}`, 290, `520-7*${X1}`, `290-130*${X2}/(${X1}+${X2})`, 'lime', 0), arrow(`520+7*${X2}`, 290, `520+7*${X2}`, `290-130*${X1}/(${X1}+${X2})`, 'lime', 0),
            line(520, 130, 520, 440, 'rose', 4, { dash: [6, 7], w: 1.8 }), text(520, 462, 'centre of mass', 'rose', 4, { al: 'c' }), text(60, 130, 'arrows: what each finger carries', 'lime', 4), text(520, 494, 'further away: less weight, less friction, so it slides', 'gold', 4.5, { al: 'c' }) ] },
        { k: 'tip', oly: true, h: 'Why they take turns',
          p: 'Moments about the centre of mass: $N_1x_1 = N_2x_2$. Finger 1 slides until $\\mu_kN_1 = \\mu_sN_2$, that is $x_1 = \\dfrac{\\mu_k}{\\mu_s}\\,x_2$. Since $\\mu_k < \\mu_s$ it overshoots a little, becomes the nearer one, and sticks.',
          n: "Moments say N one x one equals N two x two: further away, less weight. The sliding finger stops when its sliding friction matches the other's static limit. Sliding friction is a bit weaker, so it overshoots, and ends up nearer than the other. Now they swap. The centre of mass is always between them, so the broom can't fall." },
        { k: 'tip', h: 'Round 0: one equation, one point',
          p: 'Ask: which point kills the forces I do not want? Is one force zero, because it is about to tip? Then use proportion: twice as far, half the force. Options that give the nearer support the smaller share are out.',
          n: 'In Round Zero, statics is nearly always one equation. Ask which point kills the forces you do not want. Ask if something is about to tip, because then one force is zero. And use proportion: twice as far, half the force. Options that break that rule go in the bin before you calculate.' },
        { k: 'xq', ctx: 'In the style of Round 0, one mark each. A uniform plank $6\\,\\text{m}$ long weighs $300\\,\\text{N}$. It rests on A at its left end and on B, $4\\,\\text{m}$ from A.',
          ctxn: 'Your turn, in the style of Round Zero. A uniform plank, six metres long, weighs three hundred newtons. It rests on A at its left end, and on B, four metres from A.',
          fig: [ plank(590, 400, 330), prop(602, 413), prop(810, 413), text(602, 465, 'A', 'ink', undefined, { al: 'c' }), text(810, 465, 'B', 'ink', undefined, { al: 'c' }), both(602, 375, 810, 375), text(706, 350, '$4\\,\\text{m}$', 'violet', undefined, { al: 'c' }), both(810, 375, 920, 375), text(865, 350, '$2\\,\\text{m}$', 'violet', undefined, { al: 'c' }) ],
          parts: [
            { q: 'The force at B, with nobody on it?', m: 1, a: ['A1 About A: $4R_B = 300\\times3$, $R_B = 225\\,\\text{N}$'], an: 'Stand on A. Four times R B equals three hundred times three. So B carries two hundred and twenty five newtons.' },
            { q: 'How far past B can a $600\\,\\text{N}$ person walk?', qn: 'How far past B can a six hundred newton person walk?', m: 1, a: ['A1 About B: $300\\times1 = 600x$, $x = 0.5\\,\\text{m}$'], w: 'At tipping $R_A = 0$.', an: 'About to tip, so A gives nothing. The centre is one metre from B. Three hundred equals six hundred x: half a metre.' },
            { q: 'The lightest load that tips it from the free end?', m: 1, a: ['A1 About B: $300\\times1 = 2P$, $P = 150\\,\\text{N}$'], an: 'The end is two metres past B, twice as far, so half the weight: one hundred and fifty newtons.' },
            { q: 'The force at B then?', m: 1, a: ['A1 $300 + 150 = 450\\,\\text{N}$'], w: 'B holds everything, as A has let go.', an: 'B holds everything, so add them up: four hundred and fifty.' } ] },
        { k: 'sum', p: ['Moment: force $\\times$ perpendicular distance to its line', 'Take moments where the unwanted forces act', 'Two supports: the nearer one takes the bigger share; at tipping, one is zero', 'Centre of mass: a weighted average; it hangs straight below the nail', 'Slide at $\\mu$, fall at $b/h$: the smaller comes first'],
          n: "OK, let's put it all together. A moment is force times perpendicular distance. Stand on the forces you don't want. The nearer support takes the bigger share, and at tipping one of them is zero. A centre of mass is an average, and it hangs straight below the nail. Slide or fall, the smaller number wins. And if you ever do saw a broom in half, keep the brush end. You get more broom." },
      ] },
    ],
  });
})();
