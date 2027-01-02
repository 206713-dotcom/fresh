// BPhO Round 0, 4.1 Work, energy and power. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: speed and motion gold, force rose, energy lime, friction and resistance red, air and water blue.
(function () {
  const mn = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, mx = (a, b) => `((${a}+${b}+abs(${a}-${b}))/2)`, loop = T => `(t-${T}*floor(t/${T}))`, win = (u, a, b) => `((sign(${u}-${a})-sign(${u}-${b}))/2)`;
  const CAR = 'M-66 0L-66 -14Q-65 -20 -56 -21L-48 -22L-39 -35L-17 -35L-8 -22Q0 -20 0 -12L0 0Z', WH = 'M-56 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M-24 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0';
  const car = (x, y, col, at, o) => Object.assign({ t: 'art', x, y, paths: [{ d: CAR, fill: col }, { d: WH, fill: 'ink' }], at, dur: .5 }, o);
  const DOG = 'M0 0L0 -12L4 -12L4 -22L-3 -26L-3 -31L8 -31L12 -24L34 -24L42 -33L38 -20L38 0L33 0L33 -11L9 -11L9 0Z';
  // braking: 90 and 150 px/s, both losing 15 px/s each second: 270 px and 750 px to stop, and 120 px/s left at 270 px
  const U12 = loop(12), slow = `90+90*${mn(U12, 6)}-7.5*${mn(U12, 6)}^2`, fast = `90+150*${mn(U12, 10)}-7.5*${mn(U12, 10)}^2`;
  // two smooth ramps 140 px high, 150 px/s at the bottom: sliding down takes twice the slope's length over 150
  const U9 = loop(9), ramp = (w, x0, y0) => { const L = Math.hypot(w, 140), T = 2 * L / 150, k = `(${mn(U9, T.toFixed(3))}/${T.toFixed(3)})^2`, on = mx(`(${U9}-${T.toFixed(3)})`, 0); return { x: mn(`${x0}+${w}*${k}+150*${on}`, 880), y: `${y0}+140*${k}-9` }; };
  const steep = ramp(140, 100, 130), gentle = ramp(420, 100, 340);
  // a car from 3R on a smooth track with a loop, R = 75 px, g = 150 px/s^2; the angle round the loop from the energy equation
  const U7 = loop(7), T1 = 2.449, T2 = 3.354, LT = 2.343, T3 = T1 + (T2 - T1) + LT, W = 2.6819, S = `(${U7}-${T2})`;
  const PHI = `(${W}*${S}+0.2717*sin(${W}*${S})+0.0093*sin(${2 * W}*${S}))`;
  const coast = { x: `${win(U7, -1, T1)}*(100+37.5*${U7}^2)+${win(U7, T1, T2)}*(325+259.8*(${U7}-${T1}))+${win(U7, T2, T3)}*(560+75*sin(${PHI}))+${win(U7, T3, 9)}*${mn(`(560+259.8*(${U7}-${T3}))`, 890)}`,
    y: `${win(U7, -1, T1)}*(255+37.5*${U7}^2)+${win(U7, T1, T2)}*480+${win(U7, T2, T3)}*(405+75*cos(${PHI}))+${win(U7, T3, 9)}*480-7` };
  const blade = 'M0 0Q10 -40 2 -96Q-8 -40 0 0Z', FILL = 'rgba(232,189,98,.22)';

  const BUS = { d: 'M-84 0L-84 -46Q-84 -52 -78 -52L-6 -52Q0 -52 0 -44L0 0Z', fill: 'blue' }, WIN = { d: 'M-76 -42h16v16h-16zM-54 -42h16v16h-16zM-32 -42h16v16h-16z', fill: '#10261f' }, BW = { d: 'M-70 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M-30 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0', fill: 'ink' };

  BVL.add('b0-4-1', {
    title: 'Work, energy and power',
    intro: 'Skip the middle of the motion and compare the start with the end. Brakes, springs, ramps, pumps, turbines and loops, each in a couple of lines and with no calculator, the way Round 0 wants them.',
    chapters: [
      { t: 'The dog and the two cars', sub: 'Why fifty minus thirty is forty', s: [
        { k: 'draw', h: 'Both brake equally hard',
          n: "Two cars drive side by side. One is doing thirty kilometres an hour, the other fifty. A dog wanders out, and both drivers brake at the same moment, equally hard. The slower car stops with its bumper right at the dog's nose. So how fast is the other car going as it passes that same spot? Nearly everybody says twenty. It's forty. The dog would like you to understand why.",
          items: [
            { t: 'line', x1: 20, y1: 262, x2: 940, y2: 262, col: 'dim', w: 2, at: 0 }, { t: 'line', x1: 20, y1: 422, x2: 940, y2: 422, col: 'dim', w: 2, at: 0 },
            car(90, 252, 'blue', 0, { until: 2 }), car(90, 412, 'rose', 0, { until: 2 }),
            { t: 'text', x: 30, y: 190, s: '$30\\,\\text{km/h}$', col: 'blue', at: 1 }, { t: 'text', x: 30, y: 350, s: '$50\\,\\text{km/h}$', col: 'rose', at: 1 },
            { t: 'art', x: 366, y: 260, s: 1.15, paths: [{ d: DOG, fill: 'gold' }], at: 2 },
            car(slow, 252, 'blue', 2), car(fast, 412, 'rose', 2),
            { t: 'line', x1: 362, y1: 180, x2: 362, y2: 470, col: 'gold', w: 2, dash: [7, 7], at: 3 },
            { t: 'text', x: 430, y: 225, s: 'stops here', col: 'blue', at: 3 },
            { t: 'text', x: 376, y: 455, s: 'speed here?', col: 'rose', at: 4, until: 6 }, { t: 'text', x: 376, y: 455, s: 'still $40\\,\\text{km/h}$', col: 'rose', px: 24, at: 6 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['See when a question is an energy question', 'Find work from an angle or from an area', 'Skip the middle of any motion, with or without friction', 'Use $P = Fv$ for cars, pumps and turbines', 'Get a car round a loop, and beat the wrong options'],
          n: "Energy is the quickest tool you own for Round 0. You compare the start with the end, and you ignore everything in between. Take g as ten all the way through, so the sums stay in your head." } ] },

      { t: 'What a force gives', sub: 'Work, and the area under a graph', s: [
        { k: 'draw', h: 'Only the part along the motion counts',
          n: "Here's a crate being dragged across a floor. You pull on a rope, upwards at an angle. Split that pull in two. One part points along the floor, F cosine theta. That part does work: multiply it by the distance. The other part points up, and nothing moves up, so it does no work. Neither does the floor. A force at right angles to the motion never adds a single joule.",
          items: [
            { t: 'line', x1: 60, y1: 420, x2: 900, y2: 420, col: 'dim', w: 3, at: 0 },
            { t: 'rect', x: 180, y: 310, w: 150, h: 110, col: 'ink', fill: 'rgba(240,244,232,.10)', at: 0 }, { t: 'text', x: 255, y: 365, s: 'crate', al: 'c', at: 0 },
            { t: 'arrow', x1: 330, y1: 340, x2: 538, y2: 220, col: 'rose', w: 4, at: 1 }, { t: 'text', x: 552, y: 212, s: '$F$', col: 'rose', px: 24, at: 1 },
            { t: 'angle', x: 330, y: 340, r: 62, a0: 0, a1: .5236, col: 'dim', at: 1 }, { t: 'text', x: 400, y: 320, s: '$\\theta$', col: 'dim', at: 1 },
            { t: 'arrow', x1: 330, y1: 340, x2: 538, y2: 340, col: 'gold', w: 4, at: 3 }, { t: 'text', x: 552, y: 342, s: '$F\\cos\\theta$', col: 'gold', at: 3 },
            { t: 'brace', x1: 180, y1: 450, x2: 760, y2: 450, at: 4 }, { t: 'text', x: 470, y: 476, s: 'distance $s$', al: 'c', col: 'dim', at: 4 },
            { t: 'text', x: 690, y: 160, s: '$W = Fs\\cos\\theta$', px: 26, col: 'lime', at: 4 },
            { t: 'arrow', x1: 330, y1: 340, x2: 330, y2: 222, col: 'dim', w: 3, at: 5 }, { t: 'text', x: 316, y: 214, s: 'no work', al: 'r', col: 'dim', at: 5 },
            { t: 'arrow', x1: 225, y1: 308, x2: 225, y2: 244, col: 'dim', w: 3, at: 6 }, { t: 'text', x: 212, y: 262, s: '$N$', al: 'r', col: 'dim', at: 6 },
            { t: 'text', x: 690, y: 205, s: 'at $90^\\circ$: $W = 0$', col: 'lime', at: 7 } ] },
        { k: 'draw', h: 'If the force changes, take the area',
          n: "What if the force changes on the way? Then plot force against distance and take the area. A steady push of twenty newtons for three metres gives a rectangle: sixty joules. A spring starts from nothing and pulls harder as it stretches, so its graph is a sloping line and the area is a triangle. That's where the half comes from in a half k x squared. Somebody drops that half in every exam ever set. Let it be somebody else.",
          items: [
            { t: 'graph', x: 90, y: 170, w: 330, h: 250, xr: [0, 3.4], yr: [0, 26], fns: [{ f: '20', a: 0, b: 3, col: 'gold', fill: FILL }], xt: [[3, '3']], yt: [[20, '20']], trace: { f: 0, x: '3*(0.5-0.5*cos(0.9*t))' }, at: 1, dur: 2 },
            { t: 'text', x: 102, y: 150, s: 'force / N', px: 17, col: 'dim', at: 0 }, { t: 'text', x: 430, y: 462, s: 'distance / m', px: 17, al: 'r', col: 'dim', at: 0 },
            { t: 'text', x: 240, y: 330, s: '$20\\times3 = 60\\,\\text{J}$', al: 'c', col: 'lime', at: 2 },
            { t: 'graph', x: 560, y: 170, w: 330, h: 250, xr: [0, 3.4], yr: [0, 26], fns: [{ f: '20*x/3', a: 0, b: 3, col: 'gold', fill: FILL }], xt: [[3, 'x']], yt: [[20, 'kx']], guides: [{ x: 3, y1: 20 }], trace: { f: 0, x: '3*(0.5-0.5*cos(0.9*t))' }, at: 3, dur: 2 },
            { t: 'text', x: 572, y: 150, s: 'pull of a spring', px: 17, col: 'dim', at: 3 }, { t: 'text', x: 900, y: 462, s: 'stretch', px: 17, al: 'r', col: 'dim', at: 3 },
            { t: 'text', x: 680, y: 225, s: '$\\tfrac12\\,x\\,(kx) = \\tfrac12kx^2$', al: 'c', col: 'lime', at: 4 } ] },
        { k: 'q', q: 'A force on a trolley is $10\\,\\text{N}$ for the first $2\\,\\text{m}$, then falls steadily to zero over the next $4\\,\\text{m}$. The work done is',
          qn: 'A force on a trolley is ten newtons for the first two metres. Then it falls steadily to zero over the next four metres. How much work is done?',
          o: ['$20\\,\\text{J}$', '$30\\,\\text{J}$', '$40\\,\\text{J}$', '$60\\,\\text{J}$'], c: 2, a: '$20 + 20 = 40\\,\\text{J}$',
          fig: [ { t: 'graph', x: 610, y: 190, w: 290, h: 190, xr: [0, 6.6], yr: [0, 13], fns: [{ f: '10', a: 0, b: 2, col: 'gold', fill: FILL }, { f: '10-2.5*(x-2)', a: 2, b: 6, col: 'gold', fill: FILL }], xt: [[2, '2'], [6, '6']], yt: [[10, '10']] }, { t: 'text', x: 622, y: 168, s: 'force / N', px: 17, col: 'dim' }, { t: 'text', x: 905, y: 425, s: 'distance / m', px: 17, al: 'r', col: 'dim' } ],
          w: ['Rectangle: $10\\times2 = 20\\,\\text{J}$', 'Triangle: $\\tfrac12\\times4\\times10 = 20\\,\\text{J}$', '$60$ pretends the force never falls; $30$ halves the whole thing'],
          an: 'Forty joules. The rectangle gives twenty, and the triangle gives a half times four times ten, which is another twenty. Sixty pretends the force never falls.' } ] },

      { t: 'Where the square comes from', sub: 'Work becomes half m v squared', s: [
        { k: 'eq', h: 'Push a mass from speed $u$ to speed $v$',
          lines: ['F = ma', 'Fs = m\\,(as)', 'as = \\tfrac12v^2 - \\tfrac12u^2', 'Fs = \\tfrac12mv^2 - \\tfrac12mu^2'], box: 3, at: [0, 1, 2, 3],
          note: 'Work done by all the forces together = change in kinetic energy.',
          n: 'Start with F equals m a. Multiply both sides by the distance, and you have the work on the left. Now, v squared equals u squared plus two a s, so a s is half the difference of the squares. Put it in, and the work equals the change in a half m v squared. Nobody chose the square. The work put it there.' },
        { k: 'calc', h: 'The dog again', q: 'Cars at $30$ and $50\\,\\text{km/h}$ brake equally hard. How fast is the second one going where the first one stops?',
          qn: 'Cars at thirty and fifty kilometres an hour brake equally hard. How fast is the second one going where the first one stops?',
          fig: [
            { t: 'graph', x: 620, y: 170, w: 290, h: 260, xr: [0, 27], yr: [0, 58], fns: [{ f: 'sqrt(900-100*x)', a: 0, b: 9, col: 'blue' }, { f: 'sqrt(2500-100*x)', a: 0, b: 25, col: 'rose' }], xt: [[9, 'dog']], yt: [[30, '30'], [40, '40'], [50, '50']] },
            { t: 'text', x: 632, y: 146, s: 'speed in km/h', px: 17, col: 'dim' }, { t: 'text', x: 915, y: 472, s: 'distance', px: 17, al: 'r', col: 'dim' },
            { t: 'line', x1: 716.7, y1: 430, x2: 716.7, y2: 250.7, col: 'gold', w: 2, dash: [6, 6], step: 2 }, { t: 'circle', x: 716.7, y: 250.7, r: 7, col: 'gold', fill: 'gold', step: 2 } ],
          steps: [
            { s: '$v^2 = u^2 - 2as$, with the same $2as$ for both', why: 'same braking, same distance', n: 'Both cars have the same braking over the same distance. So both lose the same amount of v squared.' },
            { s: 'Slower car: $2as = 30^2 = 900$', why: 'it loses everything', n: 'The slower one loses everything it has, thirty squared, which is nine hundred.' },
            { s: 'Faster car: $v^2 = 2500 - 900 = 1600$', why: 'take squares away, never speeds', n: 'The faster one starts with fifty squared, two thousand five hundred. Take away nine hundred, and sixteen hundred is left.' },
            { s: '$v = 40\\,\\text{km/h}$', why: 'no change of units needed', n: "The square root is forty. And look: we never touched the units, because every term was in the same ones." } ] },
        { k: 'draw', h: 'Every extra ten costs more than the last',
          n: "This is what the square does to a fuel bill. Take one kilogram of car. Getting it to ten metres a second costs fifty joules. Getting it to twenty costs two hundred, so the second ten cost a hundred and fifty. To thirty is four hundred and fifty: another two hundred and fifty. One, three, five. The same step in speed, at an ever worse price.",
          items: [
            { t: 'line', x1: 130, y1: 450, x2: 830, y2: 450, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 130, y: 130, s: 'kinetic energy of $1\\,\\text{kg}$', col: 'dim', at: 1 },
            { t: 'rect', x: 200, y: 418, w: 110, h: 32, col: 'gold', fill: FILL, at: 2 }, { t: 'text', x: 255, y: 396, s: '$50\\,\\text{J}$', al: 'c', col: 'gold', at: 2 }, { t: 'text', x: 255, y: 478, s: '$10\\,\\text{m s}^{-1}$', al: 'c', at: 2 },
            { t: 'rect', x: 420, y: 418, w: 110, h: 32, col: 'gold', fill: FILL, at: 3 }, { t: 'rect', x: 420, y: 322, w: 110, h: 96, col: 'rose', fill: 'rgba(240,130,130,.2)', at: 3 }, { t: 'text', x: 475, y: 300, s: '$200\\,\\text{J}$', al: 'c', col: 'gold', at: 3 }, { t: 'text', x: 475, y: 478, s: '$20\\,\\text{m s}^{-1}$', al: 'c', at: 3 }, { t: 'text', x: 475, y: 370, s: '$+150$', al: 'c', col: 'rose', at: 3.6 },
            { t: 'rect', x: 640, y: 322, w: 110, h: 128, col: 'gold', fill: FILL, at: 4 }, { t: 'rect', x: 640, y: 162, w: 110, h: 160, col: 'rose', fill: 'rgba(240,130,130,.2)', at: 4 }, { t: 'text', x: 695, y: 140, s: '$450\\,\\text{J}$', al: 'c', col: 'gold', at: 4 }, { t: 'text', x: 695, y: 478, s: '$30\\,\\text{m s}^{-1}$', al: 'c', at: 4 }, { t: 'text', x: 695, y: 242, s: '$+250$', al: 'c', col: 'rose', at: 4.6 },
            { t: 'text', x: 200, y: 250, s: '$1 : 3 : 5$', px: 26, col: 'lime', at: 5 } ] },
        { k: 'q', q: 'A van needs $8\\,\\text{m}$ to brake to a stop from $10\\,\\text{m s}^{-1}$. With the same braking force, from $30\\,\\text{m s}^{-1}$ it needs',
          qn: 'A van needs eight metres to brake to a stop from ten metres per second. With the same braking force, how far does it need from thirty?',
          o: ['$24\\,\\text{m}$', '$72\\,\\text{m}$', '$48\\,\\text{m}$', '$216\\,\\text{m}$'], c: 1, a: '$8\\times3^2 = 72\\,\\text{m}$',
          w: ['$Fd = \\tfrac12mv^2$, so $d \\propto v^2$', 'Three times the speed: $3^2 = 9$ times the distance', '$24$ is plain proportion; $216$ cubes instead of squaring'],
          an: 'Seventy two metres. The brakes do work F times d, and that has to equal the kinetic energy, so distance goes as speed squared. Three squared is nine, and nine eights are seventy two. Twenty four is plain proportion, and it would put you through a hedge.' } ] },

      { t: 'Skip the middle', sub: 'Ramps, with and without friction', s: [
        { k: 'draw', h: 'Two ramps, one height',
          n: "Two smooth ramps, the same height. One is steep and one is gentle. Let a ball go on each, and watch the bottom. The steep one wins the race easily. But look at them on the flat. They roll along at exactly the same speed. Gravity gave each of them m g h, because only the height counts. So v is the square root of two g h, whatever the shape of the slope.",
          items: [
            { t: 'path', pts: [[100, 130], [240, 270], [880, 270]], col: 'dim', w: 3, at: 0 }, { t: 'path', pts: [[100, 340], [520, 480], [880, 480]], col: 'dim', w: 3, at: 0 },
            { t: 'brace', x1: 70, y1: 130, x2: 70, y2: 270, at: 0 }, { t: 'text', x: 56, y: 200, s: '$h$', al: 'r', at: 0 }, { t: 'brace', x1: 70, y1: 340, x2: 70, y2: 480, at: 0 }, { t: 'text', x: 56, y: 410, s: '$h$', al: 'r', at: 0 },
            Object.assign({ t: 'mover', r: 10, trail: .5, col: 'gold', at: 2 }, steep), Object.assign({ t: 'mover', r: 10, trail: .5, col: 'rose', at: 2 }, gentle),
            { t: 'text', x: 290, y: 150, s: 'steep: gets down first', col: 'gold', at: 3 }, { t: 'text', x: 600, y: 420, s: 'gentle: gets down later', col: 'rose', at: 3 },
            { t: 'text', x: 600, y: 222, s: 'same speed on the flat', col: 'lime', at: 5 },
            { t: 'text', x: 640, y: 345, s: '$mgh = \\tfrac12mv^2$', col: 'lime', al: 'c', at: 6 }, { t: 'text', x: 825, y: 345, s: '$v = \\sqrt{2gh}$', col: 'lime', al: 'c', at: 7 } ] },
        { k: 'pts', h: 'When something rubs', at: [0, 1, 2, 3],
          p: ['Energy at the start = energy at the end + friction $\\times$ distance slid', 'Write it in words first, then put in the letters', 'Pick two moments that kill the most terms: rest to rest is best', 'Mass usually cancels: an option with $m$ in it is out'],
          n: "With friction, the same book still balances. It has one extra line: friction times the distance slid, which ends up as heat. Write the sentence first and the letters second. Then choose your two moments well, and if you can go from rest to rest, every half m v squared disappears. And when the mass cancels, any option with a mass in it is out." },
        { k: 'calc', h: 'Ramp, then rough floor', q: 'A block slides from rest down a smooth ramp $1.2\\,\\text{m}$ high, then along a rough floor with $\\mu = 0.30$. How far does it slide on the floor?',
          qn: 'A block slides from rest down a smooth ramp one point two metres high, then along a rough floor, where the coefficient of friction is nought point three. How far does it slide on the floor?',
          fig: [
            { t: 'path', pts: [[612, 210], [705, 390], [935, 390]], col: 'dim', w: 3 }, { t: 'brace', x1: 596, y1: 210, x2: 596, y2: 390 }, { t: 'text', x: 608, y: 340, s: '$1.2\\,\\text{m}$', px: 17, col: 'dim' },
            { t: 'circle', x: 622, y: 207, r: 10, col: 'gold', fill: 'gold' }, { t: 'text', x: 642, y: 196, s: 'at rest', col: 'gold', px: 17 },
            { t: 'circle', x: 890, y: 379, r: 10, col: 'gold', fill: 'gold', step: 0 }, { t: 'text', x: 890, y: 350, s: 'at rest', al: 'c', col: 'gold', px: 17, step: 0 },
            { t: 'arrow', x1: 800, y1: 372, x2: 735, y2: 372, col: 'rose', step: 1 }, { t: 'text', x: 768, y: 348, s: '$\\mu mg$', al: 'c', col: 'rose', step: 1 },
            { t: 'brace', x1: 705, y1: 414, x2: 890, y2: 414, step: 1 }, { t: 'text', x: 797, y: 440, s: '$d$', al: 'c', step: 1 } ],
          steps: [
            { s: 'Two moments at rest: the top, and the stopping place', why: 'no kinetic energy in either', n: 'Choose two moments at rest: the top of the ramp, and the place where it stops. No kinetic energy in either.' },
            { s: '$mgh = \\mu mg\\,d$', why: 'all the height energy goes into friction', n: 'So all of m g h has gone into friction, and friction is mu m g times d.' },
            { s: '$d = \\dfrac{h}{\\mu} = \\dfrac{1.2}{0.30} = 4.0\\,\\text{m}$', why: '$m$ and $g$ both cancel', n: 'Cancel m g. The distance is h over mu, one point two over nought point three, which is four metres. It would be four metres on the Moon as well.' } ] },
        { k: 'q', q: 'A block is sent up a rough slope at $10\\,\\text{m s}^{-1}$. It slides back past its start at $6\\,\\text{m s}^{-1}$. How high did it go? Take $g = 10\\,\\text{m s}^{-2}$.',
          qn: 'A block is sent up a rough slope at ten metres per second. It slides back past its starting point at six. How high did it go?',
          o: ['$3.4\\,\\text{m}$', '$5.0\\,\\text{m}$', '$1.8\\,\\text{m}$', '$3.2\\,\\text{m}$'], c: 0, a: '$3.4\\,\\text{m}$',
          w: ['Per kilogram: leaves with $50\\,\\text{J}$, returns with $18\\,\\text{J}$', 'Friction took $32\\,\\text{J}$ on the round trip, so $16\\,\\text{J}$ going up', 'At the top $10h = 50 - 16 = 34$', '$5.0$ has no friction; $1.8$ has none on the way down'],
          an: "Three point four metres. For each kilogram, it leaves with fifty joules and comes back with eighteen. Friction took thirty two on the round trip, so sixteen on the way up. That leaves thirty four at the top, and g is ten, so the height is three point four. Five metres forgets friction." } ] },

      { t: 'Power', sub: 'Cars, turbines and pumps', s: [
        { k: 'draw', h: 'Why a car has a top speed',
          n: "Power is energy per second. In one second a car moves v metres, so the driving force does F v joules. Power is F v. Turn that round: the driving force is P over v, so it shrinks as you speed up. Meanwhile the drag of the air grows, as v squared. Where the curves cross, nothing is left over. That's the top speed. Twice the speed needs four times the force over twice the metres each second: eight times the engine.",
          items: [
            { t: 'graph', x: 110, y: 160, w: 480, h: 290, xr: [0, 6], yr: [0, 4.4], fns: [{ f: '4/x', a: .9, b: 6, col: 'gold' }], at: 4, dur: 1.6 },
            { t: 'text', x: 124, y: 138, s: 'force', px: 17, col: 'dim', at: 4 }, { t: 'text', x: 600, y: 480, s: 'speed $v$', al: 'r', px: 17, col: 'dim', at: 4 },
            { t: 'text', x: 232, y: 205, s: 'driving force $P/v$', col: 'gold', at: 4 },
            { t: 'graph', x: 110, y: 160, w: 480, h: 290, xr: [0, 6], yr: [0, 4.4], fns: [{ f: 'x^2/16', a: 0, b: 6, col: 'rose' }], at: 5, dur: 1.6 },
            { t: 'text', x: 598, y: 296, s: 'drag $\\propto v^2$', col: 'rose', at: 5 },
            { t: 'line', x1: 430, y1: 450, x2: 430, y2: 384, col: 'lime', w: 2, dash: [5, 5], at: 6 }, { t: 'circle', x: 430, y: 384, r: 7, col: 'lime', fill: 'lime', at: 6 }, { t: 'text', x: 430, y: 474, s: 'top speed', al: 'c', col: 'lime', at: 6 },
            { t: 'mover', x: '110+80*(4-3*exp(-0.35*t))', y: '450-65.909*4/(4-3*exp(-0.35*t))', r: 8, trail: .6, col: 'gold2', at: 4.5 },
            { t: 'text', x: 660, y: 160, s: '$P = \\dfrac{\\text{energy}}{\\text{time}}$', at: 0 }, { t: 'text', x: 660, y: 232, s: '$P = Fv$', px: 26, col: 'lime', at: 2 },
            { t: 'text', x: 660, y: 385, s: 'so $P \\propto v^3$', px: 24, col: 'lime', at: 7 }, { t: 'text', x: 660, y: 425, s: '$2v \\rightarrow 8P$', px: 24, col: 'lime', at: 7.6 } ] },
        { k: 'draw', h: 'One second of moving air',
          n: "A turbine has the same cube. Draw the air that will reach the blades in one second. It fills a cylinder as long as the speed. So the mass arriving each second is density times area times v. Every kilogram carries a half v squared. Multiply, and the power is a half rho A v cubed. Double the speed and you get eight times the power. Double the length of the blades and you get only four times.",
          items: [
            { t: 'rect', x: 120, y: 190, w: 460, h: 200, col: 'blue', fill: 'rgba(120,180,240,.10)', at: 1 },
            ...[215, 250, 290, 330, 365].map((y, i) => ({ t: 'mover', x: `130+${loop(5.5)}*80`.replace(/t/g, `(t+${(i * 1.13).toFixed(2)})`), y, r: 5, trail: .5, col: 'blue', at: 1 })),
            { t: 'line', x1: 625, y1: 290, x2: 625, y2: 490, col: 'ink', w: 6, at: 0 },
            { t: 'art', x: 625, y: 290, rot: '70*t', paths: [0, 120, 240].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), p = (x, y) => `${(x * c - y * s).toFixed(1)} ${(x * s + y * c).toFixed(1)}`; return { d: `M${p(0, 0)}Q${p(12, -40)} ${p(2, -98)}Q${p(-8, -40)} ${p(0, 0)}Z`, fill: 'ink' }; }), at: 0 },
            { t: 'brace', x1: 120, y1: 415, x2: 580, y2: 415, at: 2 }, { t: 'text', x: 350, y: 442, s: 'length $v$', al: 'c', col: 'dim', at: 2 }, { t: 'text', x: 132, y: 166, s: 'area $A$, density $\\rho$', col: 'blue', at: 3 },
            { t: 'text', x: 740, y: 190, s: 'mass: $\\rho Av$', at: 3 }, { t: 'text', x: 740, y: 235, s: 'each kg: $\\tfrac12v^2$', at: 4 }, { t: 'text', x: 740, y: 300, s: '$P = \\tfrac12\\rho Av^3$', px: 24, col: 'lime', at: 5 },
            { t: 'text', x: 740, y: 365, s: '$2v \\rightarrow 8P$', col: 'gold', at: 6 }, { t: 'text', x: 740, y: 405, s: '$2\\times$ blade $\\rightarrow 4P$', col: 'gold', at: 7 } ] },
        { k: 'q', q: 'Turbine Y has blades three times as long as turbine X, but the air there moves at one third of the speed. Equal efficiency. The power of Y divided by the power of X is',
          qn: 'Turbine Y has blades three times as long as turbine X, but the air there moves at only a third of the speed. They are equally efficient. What is the power of Y divided by the power of X?',
          o: ['$1$', '$3$', '$\\tfrac19$', '$\\tfrac13$'], c: 3, a: '$9\\times\\tfrac{1}{27} = \\tfrac13$',
          w: ['Area goes as blade length squared: $3^2 = 9$', 'Speed cubed: $\\left(\\tfrac13\\right)^3 = \\tfrac1{27}$', '$1$ uses $v^2$; $\\tfrac19$ takes area as proportional to length'],
          an: 'One third. Three times the blade means nine times the area. A third of the speed, cubed, is one twenty seventh. Nine over twenty seven is a third. If you said one, you forgot the cube.' },
        { k: 'calc', h: 'A fire pump', q: 'Each second a pump lifts $5.0\\,\\text{kg}$ of water $15\\,\\text{m}$ and throws it out at $20\\,\\text{m s}^{-1}$. It is $70\\%$ efficient. What power does it draw? Take $g = 10\\,\\text{m s}^{-2}$.',
          qn: 'Each second a pump lifts five kilograms of water through fifteen metres, and throws it out at twenty metres per second. It is seventy percent efficient. What power does it draw?',
          fig: [
            { t: 'rect', x: 620, y: 430, w: 110, h: 50, col: 'blue', fill: 'rgba(120,180,240,.25)' }, { t: 'path', pts: [[675, 440], [675, 210], [730, 210]], col: 'ink', w: 7 },
            { t: 'flow', pts: [[675, 440], [675, 210], [730, 210]], speed: 70, n: 6, col: 'blue' }, { t: 'path', pts: [[738, 210], [790, 216], [840, 234], [885, 262], [915, 290]], col: 'blue', w: 4 },
            { t: 'brace', x1: 640, y1: 430, x2: 640, y2: 210 }, { t: 'text', x: 628, y: 320, s: '$15\\,\\text{m}$', al: 'r', px: 18 }, { t: 'text', x: 745, y: 180, s: '$20\\,\\text{m s}^{-1}$', px: 18, col: 'gold' } ],
          steps: [
            { s: 'Lift, per kg: $gh = 150\\,\\text{J}$', why: '$10\\times15$', n: 'Work with one kilogram. Lifting it costs g h, ten times fifteen, a hundred and fifty joules.' },
            { s: 'Speed, per kg: $\\tfrac12v^2 = 200\\,\\text{J}$', why: '$\\tfrac12\\times400$', n: 'Throwing it out costs a half v squared. Half of four hundred is two hundred.' },
            { s: 'Useful: $5.0\\times350 = 1750\\,\\text{W}$', why: 'five kilograms every second', n: 'Three hundred and fifty for each kilogram, and five of those a second: one thousand seven hundred and fifty watts.' },
            { s: 'Drawn: $\\dfrac{1750}{0.70} = 2500\\,\\text{W}$', why: 'divide: the input is the bigger number', n: 'The input has to be bigger, so divide by nought point seven. Two and a half kilowatts.' } ] },
        { k: 'tip', warn: true, h: 'Which way does the efficiency go?', wrong: 'Input power $= 1750\\times0.70 = 1225\\,\\text{W}$', strikeAt: 2,
          p: 'The input is always bigger than the useful output. Going back to the input, divide.',
          n: "Here's the commonest slip with pumps and motors. Somebody multiplies the useful power by nought point seven to get the input. Then the pump gives out more than it takes in, and they should patent it at once. Going back to the input, divide." } ] },

      { t: 'Round the loop', sub: 'Energy meets a circle', s: [
        { k: 'draw', h: 'Start from three radii up',
          n: "Now a roller coaster, with no friction. The car starts from rest at height h and goes round a loop of radius R. Watch it slow down over the top. There it's two R up, so it has lost a height of h minus two R. Its weight pulls it towards the centre, and the track can only push the same way. So the circle needs at least m g. If v squared is less than g R, the car has already fallen off.",
          items: [
            { t: 'path', pts: [[100, 255], [325, 480], [890, 480]], col: 'dim', w: 4, at: 0 }, { t: 'circle', x: 560, y: 405, r: 75, col: 'dim', w: 4, at: 0 },
            { t: 'mover', x: coast.x, y: coast.y, r: 9, trail: .5, col: 'gold', at: 1 },
            { t: 'brace', x1: 70, y1: 255, x2: 70, y2: 480, at: 1 }, { t: 'text', x: 56, y: 368, s: '$h$', al: 'r', at: 1 },
            { t: 'brace', x1: 665, y1: 330, x2: 665, y2: 480, at: 3 }, { t: 'text', x: 680, y: 405, s: '$2R$', at: 3 },
            { t: 'line', x1: 100, y1: 330, x2: 540, y2: 330, col: 'dim', w: 1.6, dash: [6, 7], at: 3 }, { t: 'brace', x1: 400, y1: 255, x2: 400, y2: 330, at: 3.5 }, { t: 'line', x1: 110, y1: 255, x2: 420, y2: 255, col: 'dim', w: 1.6, dash: [6, 7], at: 3.5 }, { t: 'text', x: 414, y: 293, s: '$h - 2R$', at: 3.5 },
            { t: 'arrow', x1: 532, y1: 342, x2: 532, y2: 396, col: 'rose', at: 4 }, { t: 'text', x: 532, y: 416, s: '$mg$', al: 'c', px: 18, col: 'rose', at: 4 }, { t: 'arrow', x1: 588, y1: 342, x2: 588, y2: 386, col: 'blue', at: 4.5 }, { t: 'text', x: 588, y: 406, s: '$N$', al: 'c', px: 18, col: 'blue', at: 4.5 },
            { t: 'text', x: 130, y: 126, s: 'energy: $\\tfrac12mv^2 = mg(h - 2R)$', col: 'lime', at: 3 }, { t: 'text', x: 130, y: 196, s: 'circle: $N + mg = \\dfrac{mv^2}{R}$', col: 'lime', at: 4 }, { t: 'text', x: 620, y: 165, s: 'needs $v^2 \\ge gR$', px: 24, col: 'gold', at: 6 } ] },
        { k: 'eq', h: 'The lowest start', lines: ['v^2 = 2g(h - 2R)', 'v^2 \\ge gR', 'h - 2R \\ge \\tfrac12R', 'h \\ge 2.5R'], box: 3, at: [0, 1, 2, 3], note: 'No friction. An option of $2R$ leaves no speed at the top at all.',
          n: 'Energy gives v squared at the top: two g times h minus two R. The circle says that must be at least g R. Cancel g, and h minus two R is at least half of R. So start from two and a half radii or higher, whatever the mass of the car. And an option of two R dies at once, since it leaves no speed at the top.' },
        { k: 'q', q: 'A car starts from rest at height $4R$ on a smooth track with a loop of radius $R$. The push of the track on it at the top of the loop is',
          qn: 'A car starts from rest at a height of four R, on a smooth track with a loop of radius R. How hard does the track push on it at the top of the loop?',
          o: ['$mg$', '$2mg$', '$3mg$', '$4mg$'], c: 2, a: '$N = 3mg$',
          w: ['$v^2 = 2g(4R - 2R) = 4gR$', 'Needed towards the centre: $\\dfrac{mv^2}{R} = 4mg$', 'The weight supplies $mg$ of it, so $N = 3mg$', '$4mg$ forgets the weight'],
          an: 'Three m g. It has dropped two R by the top, so v squared is four g R, and the circle needs four m g towards the centre. The weight already supplies one of them, so the track supplies three. Four m g is the trap for people who forget that gravity is helping.' } ] },

      { t: 'In the exam room', sub: 'Speed, a puzzle and a full question', s: [
        { k: 'tip', h: 'Round 0: no time given? Try energy', p: 'Distances and speeds but no time: energy. Write the sentence, cancel the mass, scale with squares and cubes. Friction makes things slower and lower than the smooth answer, so that bound can kill two options before you calculate.',
          n: "For Round 0, here's the habit. If a question gives you distances and speeds and never mentions time, reach for energy. Cancel the mass before you touch a number. And use friction as a bound: a rough slope must give less than the smooth answer, which often kills two options before you've done any sums." },
        { k: 'draw', h: 'The case of the missing joules',
          n: "Now a puzzle. Seen from the pavement, a car goes from ten to twenty. Each kilogram gains a hundred and fifty joules. Now sit in a bus doing a steady ten beside it. From your seat the car goes from rest to ten, and each kilogram gains only fifty. The same petrol was burnt. So where did the other hundred go?",
          items: [
            { t: 'text', x: 60, y: 130, s: 'seen from the pavement', col: 'dim', at: 1 }, { t: 'line', x1: 60, y1: 262, x2: 900, y2: 262, col: 'dim', w: 2, at: 1 },
            { t: 'art', x: `126+40*${loop(9)}`, y: 252, paths: [BUS, WIN, BW], at: 3, dur: .5 },
            car(`200+40*${mn(loop(9), 5)}+4*${mn(loop(9), 5)}^2+80*${mx(`(${loop(9)}-5)`, 0)}`, 252, 'rose', 1),
            { t: 'text', x: 900, y: 160, s: '$10 \\rightarrow 20\\,\\text{m s}^{-1}$', al: 'r', at: 1 }, { t: 'text', x: 900, y: 198, s: '$+150\\,\\text{J}$ per kg', al: 'r', col: 'lime', at: 2 },
            { t: 'text', x: 60, y: 325, s: 'seen from the bus', col: 'dim', at: 3 }, { t: 'line', x1: 60, y1: 472, x2: 900, y2: 472, col: 'dim', w: 2, at: 3 }, { t: 'flow', pts: [[70, 490], [890, 490]], speed: -40, n: 14, col: 'dim', at: 3 },
            { t: 'art', x: 126, y: 462, paths: [BUS, WIN, BW], at: 3, dur: .5 },
            car(`200+4*${mn(loop(9), 5)}^2+40*${mx(`(${loop(9)}-5)`, 0)}`, 462, 'rose', 3),
            { t: 'text', x: 900, y: 360, s: '$0 \\rightarrow 10\\,\\text{m s}^{-1}$', al: 'r', at: 4 }, { t: 'text', x: 900, y: 398, s: '$+50\\,\\text{J}$ per kg', al: 'r', col: 'lime', at: 4 }, { t: 'text', x: 480, y: 516, s: 'the road slides backwards', al: 'c', px: 17, col: 'dim', at: 4 } ] },
        { k: 'tip', oly: true, h: 'The road sends the bill', p: 'From the bus the road moves backwards at $10\\,\\text{m s}^{-1}$ while it pushes the tyres forwards. Its work per kg is $-10\\times10 = -100\\,\\text{J}$. So $150 - 100 = 50$. Work and kinetic energy depend on who is watching. Never mix two viewpoints in one equation.',
          n: "Look at the road. It pushes the tyres forwards. From the pavement, the patch of tyre touching it is at rest, so that push does no work, and the engine pays all hundred and fifty. From the bus, the road is sliding backwards while it pushes forwards. That's negative work, and it comes to minus a hundred joules a kilogram. So a hundred and fifty minus a hundred is fifty. The engine pays the same in both accounts." },
        { k: 'xq', ctx: 'In the style of Round 0, with working. A roller coaster car of mass $500\\,\\text{kg}$ starts from rest $20\\,\\text{m}$ above the ground. After $100\\,\\text{m}$ of track it is at ground level, moving at $18\\,\\text{m s}^{-1}$. ($g = 10\\,\\text{m s}^{-2}$)',
          ctxn: 'A roller coaster car of five hundred kilograms starts from rest, twenty metres above the ground. After a hundred metres of track it reaches the ground at eighteen metres per second.',
          fig: [
            { t: 'path', pts: [[590, 408], [650, 410], [700, 430], [745, 470], [790, 498], [830, 506], [935, 506]], col: 'dim', w: 4 }, car(645, 403, 'gold', undefined, { s: .8 }), car(920, 499, 'gold', undefined, { s: .8 }),
            { t: 'brace', x1: 600, y1: 420, x2: 600, y2: 506 }, { t: 'text', x: 612, y: 466, s: '$20\\,\\text{m}$', px: 18 }, { t: 'line', x1: 580, y1: 508, x2: 820, y2: 508, col: 'dim', w: 1.6, dash: [6, 7] },
            { t: 'text', x: 752, y: 440, s: '$100\\,\\text{m}$ of track', px: 18, col: 'dim' } ],
          parts: [
            { q: 'How much energy has been lost to friction and the air?', qn: 'How much energy has been lost?', m: 3, a: ['M1 Lost height energy: $mgh = 500\\times10\\times20 = 100\\,\\text{kJ}$', 'M1 Kinetic energy: $\\tfrac12\\times500\\times18^2 = 81\\,\\text{kJ}$', 'A1 Difference: $19\\,\\text{kJ}$'], an: 'm g h is a hundred kilojoules. The kinetic energy is two hundred and fifty times eighteen squared, eighty one kilojoules. The difference is nineteen.' },
            { q: 'Find the average resistive force along the track.', qn: 'What was the average resistive force?', m: 1, a: ['A1 $\\dfrac{19\\,000}{100} = 190\\,\\text{N}$'], w: 'Use the length of track, not the height.', an: 'Divide by the length of track, because friction follows the track. A hundred and ninety newtons.' },
            { q: 'A motor then hauls the car back up in $25\\,\\text{s}$. It is $80\\%$ efficient. What power does it draw, ignoring friction?', qn: 'A motor, eighty percent efficient, hauls the car back up in twenty five seconds. Ignoring friction, what power does it draw?', m: 2, a: ['M1 Useful: $\\dfrac{100\\,\\text{kJ}}{25\\,\\text{s}} = 4.0\\,\\text{kW}$', 'A1 Drawn: $\\dfrac{4.0}{0.80} = 5.0\\,\\text{kW}$'], an: 'A hundred kilojoules in twenty five seconds is four kilowatts of useful power. Divide by nought point eight, and it draws five kilowatts.' } ] },
        { k: 'sum', h: 'Work, energy and power', p: ['Work: $Fs\\cos\\theta$, or the area under force against distance', 'Work by all the forces = change in $\\tfrac12mv^2$: subtract squares, never speeds', 'Compare two moments; add friction $\\times$ distance if something rubs', '$P = Fv$; beating drag and catching moving air both go as $v^3$', 'Useful to input: divide by the efficiency', 'Smooth loop: start at $2.5R$ or higher'], at: [0, 1, 2, 3, 4, 5],
          n: "One board, then. Work is force times distance along the motion, or the area under the graph. Together it changes a half m v squared, so take away squares. Pick two good moments, and add friction if something rubs. Power is F v, and drag and moving air both go as the cube. To get the input, divide. For a loop, start two and a half radii up. The dog is fine, by the way." } ] } ] });
})();
