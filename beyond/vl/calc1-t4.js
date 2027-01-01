// Calculus 1, topic 4 — Applications of the derivative. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the curve or the quantity gold, its slope or tangent lime, the thing being moved blue, the error, the cost or the walker rose.
(function () {
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;            // time that stops at T
  const LINE = 0.01;                                                                  // an arrow with no head: a line that can move
  const NOAX = 'rgba(0,0,0,0)';
  // the beach: 7.4 px to the metre. The guard stands at (0, 0), the sea starts 20 m up, the swimmer is at (60, 50)
  const bx = e => `90+7.4*(${e})`, GX = 90, GY = 500, SH = 352, SX = 534, SY = 130;
  const beach = at => [
    { t: 'rect', x: 70, y: 108, w: 490, h: 244, col: 'rgba(0,0,0,0)', fill: 'rgba(110,180,240,.16)', at }, { t: 'rect', x: 70, y: 352, w: 490, h: 164, col: 'rgba(0,0,0,0)', fill: 'rgba(232,205,140,.14)', at },
    { t: 'line', x1: 70, y1: SH, x2: 560, y2: SH, col: 'blue', w: 2.4, at },
    { t: 'circle', x: GX, y: GY, r: 8, fill: 'gold', col: 'gold', at }, { t: 'circle', x: SX, y: SY, r: 8, fill: 'rose', col: 'rose', at },
    { t: 'text', x: 106, y: 500, s: 'you', col: 'gold', px: 19, at }, { t: 'text', x: 516, y: 130, s: 'swimmer', col: 'rose', al: 'r', px: 19, at } ];
  // somebody who runs to (c, shore) in T1 seconds, then swims in T2 seconds; k seconds of theirs to one of ours
  const runner = (c, T1, T2, k, col, at, until) => { const T = `(${k}*t)`, p = `${upTo(T1, T)}/${T1}`, q = `(${upTo((T1 + T2).toFixed(2), T)}-${upTo(T1, T)})/${T2}`, X = 90 + 7.4 * c; return { t: 'mover', x: `90+${(X - 90).toFixed(1)}*${p}+${(SX - X).toFixed(1)}*${q}`, y: `500-148*${p}-222*${q}`, r: 8, col, at, until }; };
  const way = (c, col, at, dash, w) => ({ t: 'path', pts: [[GX, GY], [90 + 7.4 * c, SH], [SX, SY]], col, w: w || 2.6, dash, at });
  const C = '(50.23-46*exp(-0.3*t)*cos(0.5*t))', time = c => `(sqrt(400+${c}^2)/6+sqrt(900+(60-${c})^2)/2)`;
  // stepping away from the point of contact
  const D = '(1.05-1.05*cos(0.55*t))';
  // the walk along x^3 - 3x^2 + 1, and the three stacked graphs of x^4 - 4x^3
  const W = `(-0.5+4.5*${upTo(13)}/13)`, WS = `(3*${W}^2-6*${W})*0.15082`, WY = `490-15.4167*(${W}^3-3*${W}^2+1+5)`;
  const S = `(-0.8+4.4*${upTo(14)}/14)`, SXX = `90+100*(${S}+0.8)`;
  // the box: the cut settles on 3 cm
  const Q = '(3+3.2*exp(-0.16*t)*cos(0.7*t))', CUT = `13*${Q}`;
  const corner = (x, y, sx, sy, at, until) => ({ t: 'art', x, y, s: `${CUT}/50`, paths: [{ d: `M0 0L${50 * sx} 0L${50 * sx} ${50 * sy}L0 ${50 * sy}Z`, fill: 'rgba(240,140,130,.35)', col: 'rose', w: 2, len: 220 }], at, until, dur: 0.3 });
  const E = `(0.02+0.98*exp(-0.9*(t-${upTo(5)})))`;
  // Newton on x^2 - 2 from 3
  const nx = e => 90 + 146.875 * e, ny = e => 490 - 33.636 * (e + 3), N = [3, 11 / 6, 1.4621212, 1.4149984];
  // the guess that goes round and round on x^3 - 5x
  const M = '(t-6*floor(t/6))', sg = i => `(${upTo(1.5 * i, M)}-${i > 1 ? upTo(1.5 * (i - 1), M) : 0})/1.5`;
  // curves with the same slope
  const ax = e => 90 + 93.617 * (e + 0.5), ay = e => 490 - 41.111 * (e + 3), F = x => x * x * x / 3 - 2 * x * x + 3 * x, UP = '(75*sin(0.8*t))';
  const FD = 'M' + Array.from({ length: 48 }, (_, i) => { const x = -0.3 + i * 4.4 / 47; return `${ax(x).toFixed(1)} ${(ay(F(x)) - 300).toFixed(1)}`; }).join('L');

  BVL.add('calc1-t4', {
    title: 'Applications of the derivative',
    intro: 'What a slope is good for: quick estimates, highest and lowest points, sketches, best choices, awkward limits, equations nobody can solve, and running it all backwards. One question waits from start to finish: where should a lifeguard leave the sand?',
    chapters: [
      { t: 'Which way do you run?', sub: 'A swimmer, a beach, and twenty-odd seconds', s: [
        { k: 'draw', h: 'You run at 6 m/s. You swim at 2 m/s',
          n: "Somebody's in trouble in the sea. You run at six metres a second, and you swim at two. Which way do you go? Straight at them feels right, and it takes nearly twenty nine seconds. So run to the nearest bit of water, and swim as little as you can. Twenty five and a half. But a third path beats them both, and you won't guess it.",
          items: [
            ...beach(0),
            way(24, 'dim', 3, [7, 6], 2), way(60, 'dim', 4, [7, 6], 2),
            runner(24, 5.21, 23.43, 5, 'gold', 3, 5.8), runner(60, 10.54, 15, 5, 'blue', 4, 5.8),
            runner(24, 5.21, 23.43, 6, 'gold', 6), runner(60, 10.54, 15, 6, 'blue', 6), runner(50.23, 9.01, 15.78, 6, 'lime', 6),
            { t: 'text', x: 595, y: 165, s: 'sand: $6$ m/s', px: 22, at: 1 }, { t: 'text', x: 595, y: 210, s: 'water: $2$ m/s', px: 22, at: 1.5 },
            { t: 'text', x: 595, y: 290, s: 'straight: $28.6$ s', col: 'gold', px: 23, at: 3.5 }, { t: 'text', x: 595, y: 340, s: 'least swim: $25.5$ s', col: 'blue', px: 23, at: 5 },
            { t: 'text', x: 595, y: 390, s: 'the best: $?$', col: 'lime', px: 23, at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Estimate with a tangent, and say how wrong you could be', 'Find highest and lowest points, and prove they are', 'Sketch a curve from its slopes', 'Settle $\\tfrac00$ and $1^\\infty$, and solve equations algebra cannot', 'Run a derivative backwards, and get to that swimmer'],
          n: "It all runs on one habit: ask what the slope's doing. First, use it as a cheap stand-in for the curve." },
      ] },

      { t: 'Stay close to the tangent', sub: 'Estimates, and how wrong they are', s: [
        { k: 'draw', h: 'The square root of 4.1, in your head',
          n: "What's the square root of four point one? You do know the root of four: two. And the slope there is a quarter. So walk along the tangent instead of the curve. A step of nought point one takes you up a quarter of that. Two point zero two five. The true value is two point zero two four eight. We're a shade high, because the curve bends down, away from its tangent.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 450, h: 370, xr: [0, 9], yr: [0, 3.5], xt: [4, 9], yt: [1, 2, 3], fns: [{ f: 'sqrt(x)', col: 'gold' }], at: 0 },
            { t: 'text', x: 455, y: 248, s: '$\\sqrt x$', col: 'gold', at: 0.5 }, { t: 'circle', x: 290, y: 278.6, r: 7, fill: 'rose', col: 'rose', at: 1 },
            { t: 'arrow', x1: 90, y1: 384.3, x2: 540, y2: 146.4, col: 'lime', w: 3, hs: LINE, at: 2 },
            { t: 'mover', x: `290+230*(1-cos(0.8*t))/2`, y: `278.6-121.6*(1-cos(0.8*t))/2`, r: 7, col: 'blue', at: 3 },
            { t: 'text', x: 600, y: 160, s: 'root: $\\sqrt4 = 2$', px: 22, at: 1 }, { t: 'text', x: 600, y: 224, s: 'slope: $\\dfrac{1}{2\\sqrt4} = \\dfrac14$', px: 22, col: 'lime', at: 2 },
            { t: 'text', x: 600, y: 295, s: '$2 + \\tfrac14(0.1) = 2.025$', px: 23, col: 'lime', at: 4.5 }, { t: 'text', x: 600, y: 345, s: 'true: $2.02485$', px: 22, col: 'gold', at: 6 },
            { t: 'text', x: 745, y: 440, s: "$f(a) + f'(a)(x-a)$", al: 'c', px: 24, at: 6.6 }, { t: 'hl', x: 585, y: 405, w: 325, h: 70, at: 6.9 } ] },
        { k: 'draw', h: 'Step twice as far, be four times as wrong',
          n: "How wrong can a tangent be? Take x squared, and its tangent at one. Step away, and a gap opens. Half a step: a quarter. One step: one. Two steps: four. So twice the step means four times the error. What opens the gap is bending, and bending is the second derivative. The error's at most half its biggest size, times the step squared.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 440, h: 370, xr: [0, 3.2], yr: [0, 10], xt: [1, 2, 3], fns: [{ f: 'x^2', col: 'gold', b: 3.16 }], at: 1 }, { t: 'text', x: 430, y: 210, s: '$y = x^2$', al: 'r', col: 'gold', at: 1 },
            { t: 'line', x1: 158.75, y1: 490, x2: 530, y2: 290.2, col: 'lime', w: 3, at: 1.5 }, { t: 'circle', x: 227.5, y: 453, r: 7, fill: 'rose', col: 'rose', at: 1.5 },
            { t: 'arrow', x1: `227.5+137.5*${D}`, y1: `490-37*(1+2*${D})`, x2: `227.5+137.5*${D}`, y2: `490-37*(1+${D})^2`, col: 'rose', w: 6, hs: LINE, at: 2, dur: 0.1 },
            { t: 'mover', x: `227.5+137.5*${D}`, y: `490-37*(1+2*${D})`, r: 7, col: 'blue', at: 2 },
            { t: 'text', x: 610, y: 150, s: 'step', col: 'blue', px: 21, at: 2 }, { t: 'text', x: 740, y: 150, s: 'gap', col: 'rose', px: 21, at: 2 },
            { t: 'text', x: 610, y: 200, s: '$\\tfrac12$', col: 'blue', px: 24, at: 3 }, { t: 'text', x: 740, y: 200, s: '$\\tfrac14$', col: 'rose', px: 24, at: 3 }, { t: 'text', x: 610, y: 250, s: '$1$', col: 'blue', px: 24, at: 4 }, { t: 'text', x: 740, y: 250, s: '$1$', col: 'rose', px: 24, at: 4 }, { t: 'text', x: 610, y: 300, s: '$2$', col: 'blue', px: 24, at: 5 }, { t: 'text', x: 740, y: 300, s: '$4$', col: 'rose', px: 24, at: 5 },
            { t: 'text', x: 745, y: 385, s: "error $\\le \\tfrac12\\,M\\,(x-a)^2$", al: 'c', px: 21, at: 8 }, { t: 'hl', x: 580, y: 350, w: 330, h: 70, at: 8.3 }, { t: 'text', x: 745, y: 455, s: "$M$: the most $|f''|$ gets", al: 'c', col: 'dim', px: 18, at: 8.6 } ] },
        { k: 'q', q: 'You measure the radius of a ball $2\\%$ too large. Roughly how much too large is the volume you work out?',
          qn: 'You measure the radius of a ball two per cent too large. Roughly how much too large is the volume you work out?',
          o: ['$2\\%$', '$4\\%$', '$6\\%$', '$8\\%$'], c: 2, a: '$6\\%$',
          w: ['$V = \\tfrac43\\pi r^3$, so $dV = 4\\pi r^2\\,dr$ and $\\dfrac{dV}{V} = 3\\,\\dfrac{dr}{r}$', 'Exactly, $1.02^3 = 1.0612$', '$4\\%$ is the surface area; $8\\%$ cubes the $2$'],
          an: 'Six per cent. A small change in V is its slope times the change in r. Divide by V, and the power three is left in front. Four per cent is the surface. And eight cubes the two, instead of tripling it.' },
      ] },

      { t: 'Highest and lowest', sub: 'A short list of suspects', s: [
        { k: 'draw', h: 'Where can the top be?',
          n: "Now walk along a curve, from one end to the other. Where could the highest point be? If the ground slopes up, one more step takes you higher. If it slopes down, you've come too far. So a top is flat, or a corner, or the end of the walk. That's the whole list. Here it's flat at zero and two. Work out those heights, and the ends. The lowest is minus three. The highest is seventeen, at an end, where it isn't flat at all.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 460, h: 370, xr: [-0.5, 4], yr: [-5, 19], xt: [1, 2, 3, 4], yt: [10], fns: [{ f: 'x^3-3*x^2+1', col: 'gold' }], at: 0 },
            { t: 'text', x: 470, y: 150, s: '$x^3-3x^2+1$', al: 'r', col: 'gold', at: 0 },
            { t: 'arrow', x1: `90+102.222*(${W}+0.5)-52/sqrt(1+(${WS})^2)`, y1: `${WY}+52*${WS}/sqrt(1+(${WS})^2)`, x2: `90+102.222*(${W}+0.5)+52/sqrt(1+(${WS})^2)`, y2: `${WY}-52*${WS}/sqrt(1+(${WS})^2)`, col: 'lime', w: 4, hs: LINE, at: 1, dur: 0.1 },
            { t: 'mover', x: `90+102.222*(${W}+0.5)`, y: WY, r: 7, col: 'rose', at: 1 },
            { t: 'circle', x: 141.1, y: 397.5, r: 8, col: 'lime', at: 6 }, { t: 'circle', x: 345.5, y: 459.2, r: 8, col: 'lime', at: 6 },
            { t: 'text', x: 610, y: 140, s: 'flat, corner or end', col: 'lime', px: 21, at: 4 },
            { t: 'text', x: 625, y: 200, s: '$x$', col: 'dim', px: 22, at: 7 }, { t: 'text', x: 755, y: 200, s: 'height', col: 'dim', px: 20, at: 7 },
            ...[['$-\\tfrac12$', '$\\tfrac18$'], ['$0$', '$1$'], ['$2$', '$-3$'], ['$4$', '$17$']].flatMap(([a, b], i) => [{ t: 'text', x: 625, y: 252 + 50 * i, s: a, px: 23, col: 'ink', at: 7 + 0.1 * i }, { t: 'text', x: 755, y: 252 + 50 * i, s: b, px: 23, col: 'ink', at: 7.1 + 0.1 * i }]),
            { t: 'text', x: 815, y: 352, s: 'lowest', col: 'blue', px: 17, at: 8 }, { t: 'text', x: 815, y: 402, s: 'highest', col: 'rose', px: 17, at: 9 }, { t: 'hl', x: 608, y: 378, w: 300, h: 48, at: 9.3 } ] },
        { k: 'tip', warn: true, h: 'Flat is only a suspect', wrong: 'The slope is zero here, so this is a maximum or a minimum',
          p: '$x^3$ is flat at $0$ and keeps on climbing. And $|x|$ has its lowest point where there is no slope at all.',
          n: "Flat proves nothing by itself. The curve x cubed goes flat at zero, and then carries on up. And the size of x is lowest at its corner, where there's no slope at all. Suspects, not culprits.", strikeAt: 1 },
        { k: 'draw', h: 'Two cameras and one line',
          n: "Two speed cameras, thirty kilometres apart. Your car takes a quarter of an hour. So you averaged a hundred and twenty. Did your speedometer ever say exactly that? Join the two ends. That slope is your average. Now slide the line up, without tilting it. At the last moment it just touches the curve, and there your speed is the average. That's the mean value theorem. No breaks, no corners: some tangent is parallel to the chord.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 440, h: 370, xr: [0, 15], yr: [0, 34], xt: [5, 10, 15], yt: [10, 20, 30], fns: [{ f: '2*x+18*(x/15)*(1-x/15)', col: 'gold' }], at: 0 },
            { t: 'text', x: 130, y: 128, s: 'km', col: 'dim', px: 17, at: 0 }, { t: 'text', x: 548, y: 490, s: 'min', col: 'dim', px: 17, at: 0 },
            { t: 'circle', x: 90, y: 490, r: 7, fill: 'blue', col: 'blue', at: 0.5 }, { t: 'circle', x: 530, y: 163.5, r: 7, fill: 'blue', col: 'blue', at: 1 },
            { t: 'line', x1: 90, y1: 490, x2: 530, y2: 163.5, col: 'blue', w: 2.6, at: 4 },
            { t: 'arrow', x1: 90, y1: `490-48.97*${upTo(5)}/5`, x2: 530, y2: `163.5-48.97*${upTo(5)}/5`, col: 'lime', w: 3.4, hs: LINE, at: 6, dur: 0.1 },
            { t: 'circle', x: 310, y: 277.8, r: 8, fill: 'rose', col: 'rose', at: 7.3 },
            { t: 'text', x: 600, y: 165, s: '$30$ km in $\\tfrac14$ hour', px: 22, at: 1 }, { t: 'text', x: 600, y: 215, s: 'average: $120$ km/h', col: 'blue', px: 22, at: 2 }, { t: 'text', x: 600, y: 265, s: 'here: exactly $120$', col: 'rose', px: 22, at: 7.6 },
            { t: 'text', x: 745, y: 375, s: "$f'(c) = \\dfrac{f(b)-f(a)}{b-a}$", al: 'c', px: 21, at: 9 }, { t: 'hl', x: 585, y: 320, w: 325, h: 110, at: 9.3 } ] },
        { k: 'q', q: "$f(x) = x^2e^{-x}$ has $f'(x) = x(2-x)e^{-x}$. What is its largest value on $[-1, 3]$?",
          qn: 'f is x squared, times e to the minus x, and its slope is on the board. What is its largest value, from minus one to three?',
          o: ['$\\dfrac{4}{e^2}$', '$e$', '$\\dfrac{9}{e^3}$', '$2$'], c: 1, a: '$f(-1) = e \\approx 2.72$',
          w: ['Flat at $0$ and $2$: heights $0$ and $4/e^2 \\approx 0.54$', 'Ends: $f(-1) = e$ and $f(3) = 9/e^3 \\approx 0.45$', '$4/e^2$ is the top of a small hill; $2$ is where it stands, not how high'],
          an: "It's e, at the left end. The flat spot at two is only a small hill. And two is where the hill stands, not how high it is. Check the ends, every time." },
      ] },

      { t: 'What the slopes give away', sub: 'Up or down, cup or cap', s: [
        { k: 'draw', h: 'The slope, and the slope of the slope',
          n: "Here's x to the fourth minus four x cubed. Below it is its slope, and below that, the slope of the slope. Follow the dot. While the slope's negative, the curve falls. At zero it gets up to nothing, then goes negative again. So the curve only pauses. At three it goes from minus to plus. Falling, then rising: a minimum. Now the bottom graph. Positive, and the curve bends like a cup. Negative, and it bends like a cap. Where it changes is an inflection.",
          items: [
            { t: 'graph', x: 90, y: 112, w: 440, h: 120, xr: [-0.8, 3.6], yr: [-30, 8], fns: [{ f: 'x^4-4*x^3', col: 'gold' }], at: 0 }, { t: 'graph', x: 90, y: 250, w: 440, h: 120, xr: [-0.8, 3.6], yr: [-20, 32], fns: [{ f: '4*x^3-12*x^2', col: 'lime' }], at: 1 }, { t: 'graph', x: 90, y: 388, w: 440, h: 120, xr: [-0.8, 3.6], yr: [-16, 70], fns: [{ f: '12*x^2-24*x', col: 'blue' }], at: 1.5 },
            { t: 'text', x: 545, y: 150, s: '$f$', col: 'gold', px: 23, at: 0 }, { t: 'text', x: 545, y: 288, s: "$f'$", col: 'lime', px: 23, at: 1 }, { t: 'text', x: 545, y: 426, s: "$f''$", col: 'blue', px: 23, at: 1.5 },
            { t: 'arrow', x1: SXX, y1: 112, x2: SXX, y2: 508, col: 'dim', w: 1.6, hs: LINE, at: 2, dur: 0.1 },
            { t: 'mover', x: SXX, y: `112+3.1579*(8-${S}^4+4*${S}^3)`, r: 6, col: 'rose', at: 2 }, { t: 'mover', x: SXX, y: `250+2.3077*(32-4*${S}^3+12*${S}^2)`, r: 6, col: 'rose', at: 2 }, { t: 'mover', x: SXX, y: `388+1.3953*(70-12*${S}^2+24*${S})`, r: 6, col: 'rose', at: 2 },
            { t: 'text', x: 615, y: 150, s: 'at $0$: a pause', px: 20, at: 5 }, { t: 'text', x: 615, y: 196, s: 'at $3$: lowest, $-27$', px: 20, at: 7 },
            { t: 'text', x: 615, y: 288, s: '$-$ then $+$: minimum', px: 20, col: 'lime', at: 7.3 }, { t: 'text', x: 615, y: 334, s: '$+$ then $-$: maximum', px: 20, col: 'lime', at: 7.7 },
            { t: 'text', x: 615, y: 426, s: '$+$ cup, $-$ cap', px: 20, col: 'blue', at: 9 }, { t: 'text', x: 615, y: 472, s: 'inflections: $0$ and $2$', px: 20, col: 'blue', at: 11 } ] },
        { k: 'draw', h: 'Sketch $x^2/(x-1)$ without plotting',
          n: "Now sketch x squared over x minus one. First, what's forbidden? x equals one, so there's a wall. Next, far away. Divide it out: x plus one, and a crumb. So it hugs that slanted line. It's flat at zero and two. The left piece climbs to zero, then drops down the wall. The right piece falls out of the sky to four, then climbs away. The local maximum's zero, and the local minimum's four. Local only means nearby.",
          items: [
            { t: 'graph', x: 80, y: 118, w: 470, h: 390, xr: [-4, 6], yr: [-6, 10], xt: [2, 4], yt: [4, 8], fns: [], at: 0 },
            { t: 'line', x1: 315, y1: 118, x2: 315, y2: 508, col: 'rose', w: 2.4, dash: [7, 6], at: 2 }, { t: 'text', x: 326, y: 488, s: '$x = 1$', col: 'rose', px: 18, at: 2 },
            { t: 'line', x1: 80, y1: 434.9, x2: 550, y2: 191.1, col: 'blue', w: 2.4, dash: [7, 6], at: 4 }, { t: 'text', x: 565, y: 290, al: 'r', s: '$y = x+1$', col: 'blue', px: 18, at: 4 },
            { t: 'graph', x: 80, y: 118, w: 470, h: 390, xr: [-4, 6], yr: [-6, 10], acol: NOAX, fns: [{ f: 'x^2/(x-1)', col: 'gold', a: -4, b: 0.872 }], at: 6 },
            { t: 'graph', x: 80, y: 118, w: 470, h: 390, xr: [-4, 6], yr: [-6, 10], acol: NOAX, fns: [{ f: 'x^2/(x-1)', col: 'gold', a: 1.128, b: 6 }], at: 7 },
            { t: 'circle', x: 268, y: 361.75, r: 7, fill: 'lime', col: 'lime', at: 5 }, { t: 'circle', x: 362, y: 264.25, r: 7, fill: 'lime', col: 'lime', at: 5.3 },
            { t: 'text', x: 600, y: 160, s: '$\\dfrac{x^2}{x-1} = x+1+\\dfrac{1}{x-1}$', px: 19, at: 3 },
            { t: 'text', x: 600, y: 255, s: "$f' = \\dfrac{x(x-2)}{(x-1)^2}$", px: 22, col: 'lime', at: 5 },
            { t: 'text', x: 600, y: 350, s: 'local max: $0$', px: 22, at: 8 }, { t: 'text', x: 600, y: 398, s: 'local min: $4$', px: 22, at: 8.5 } ] },
        { k: 'q', q: "$f'(c) = 0$ and $f''(c) = 0$. What is at $c$?",
          qn: 'At c, the slope is zero, and the second derivative is zero too. What is at c?',
          o: ['A maximum or a minimum', 'An inflection', 'Nothing: it is flat there for good', 'It could be any of these. Test further'], c: 3, a: "No verdict. Check the sign of $f'$ on each side",
          w: ["$f'' > 0$ is a cup: minimum. $f'' < 0$ is a cap: maximum. Zero says nothing", '$x^4$ has a minimum at $0$, $-x^4$ a maximum, $x^3$ neither', 'An inflection needs the bend to change, not just to vanish'],
          an: "You can't tell. Positive is a cup, so a minimum. Negative is a cap, so a maximum. Zero is no verdict: x to the fourth has a minimum there, and x cubed has neither." },
      ] },

      { t: 'The best you can do', sub: 'Boxes, cans, and a beach', s: [
        { k: 'draw', h: 'A box from a card',
          n: "Here's a card, twenty four centimetres by fifteen. Cut a square from each corner, fold up the sides, and it's a box. Cut too little, and it's a tray. Cut too much, and it's a chimney. Call the cut x, and write the volume. Its slope is zero at three and ten. Ten is nonsense: the card's only fifteen wide. And at both ends the box holds nothing. So cut three, and it holds four hundred and eighty six.",
          items: [
            { t: 'rect', x: 80, y: 150, w: 312, h: 195, col: 'gold', fill: 'rgba(232,189,98,.14)', at: 0 }, { t: 'text', x: 236, y: 128, s: '$24$ cm', al: 'c', px: 18, at: 0 }, { t: 'text', x: 402, y: 248, s: '$15$ cm', px: 18, at: 0 },
            ...[[1, 3.9], [4]].flatMap(([a, b]) => [corner(80, 150, 1, 1, a, b), corner(392, 150, -1, 1, a, b), corner(80, 345, 1, -1, a, b), corner(392, 345, -1, -1, a, b)]),
            ...[[`80+${CUT}`, 150, `80+${CUT}`, 345], [`392-${CUT}`, 150, `392-${CUT}`, 345], [80, `150+${CUT}`, 392, `150+${CUT}`], [80, `345-${CUT}`, 392, `345-${CUT}`]].flatMap(([x1, y1, x2, y2]) => [[1, 3.9], [4]].map(([at, until]) => ({ t: 'arrow', x1, y1, x2, y2, col: 'dim', w: 1.8, hs: LINE, at, until, dur: 0.1 }))),
            { t: 'graph', x: 590, y: 130, w: 300, h: 270, xr: [0, 7.5], yr: [0, 540], xt: [3, 6], yt: [[486, '486']], fns: [{ f: 'x*(24-2*x)*(15-2*x)', col: 'gold' }], at: 4 }, { t: 'text', x: 905, y: 400, s: '$x$', col: 'dim', at: 4 }, { t: 'text', x: 800, y: 155, s: 'volume', col: 'gold', px: 18, at: 4 },
            { t: 'mover', x: `590+40*${Q}`, y: `400-0.5*${Q}*(24-2*${Q})*(15-2*${Q})`, r: 7, col: 'rose', at: 4, until: 8 },
            { t: 'circle', x: 710, y: 157, r: 8, fill: 'rose', col: 'rose', at: 8 },
            { t: 'text', x: 80, y: 405, s: '$V = x(24-2x)(15-2x)$', px: 22, at: 4.4 }, { t: 'text', x: 80, y: 455, s: "$V' = 12(x-3)(x-10)$", px: 22, col: 'lime', at: 5 }, { t: 'text', x: 590, y: 465, s: '$x = 3$: $\\;486\\text{ cm}^3$', px: 23, at: 8.2 }, { t: 'hl', x: 575, y: 440, w: 300, h: 52, at: 8.5 } ] },
        { k: 'calc', h: 'The cheapest can', q: 'A closed can must hold $500\\text{ cm}^3$. Which radius uses the least metal?',
          qn: 'A closed can must hold five hundred cubic centimetres. Which radius uses the least metal?',
          fig: [
            { t: 'art', x: 790, y: 290, s: 1, paths: [{ d: 'M-82 -82L-82 82A82 24 0 0 0 82 82L82 -82', fill: 'rgba(140,200,255,.13)', col: 'blue', w: 3, len: 700 }, { d: 'M-82 -82A82 24 0 1 0 82 -82A82 24 0 1 0 -82 -82Z', fill: 'rgba(140,200,255,.2)', col: 'blue', w: 3, len: 520 }] },
            { t: 'line', x1: 790, y1: 208, x2: 872, y2: 208, col: 'gold', w: 3 }, { t: 'text', x: 828, y: 162, s: '$r$', col: 'gold', al: 'c' }, { t: 'text', x: 888, y: 295, s: '$h$', col: 'gold' } ],
          steps: [
            { s: '$h = \\dfrac{500}{\\pi r^2}$, so $S = 2\\pi r^2 + \\dfrac{1000}{r}$', why: 'two discs and a wrapper, in one letter', n: 'Two discs and a wrapper. The volume fixes the height, so swap it out, and only r is left.' },
            { s: "$S' = 4\\pi r - \\dfrac{1000}{r^2} = 0$", why: 'flat, so a suspect', n: 'Differentiate, and set the slope to zero.' },
            { s: '$r^3 = \\dfrac{250}{\\pi}$, so $r \\approx 4.30$ cm and $h \\approx 8.60$ cm', why: '$h = 2r$', n: "r comes out at four point three, and the height at eight point six. It's exactly as tall as it is wide." },
            { s: "$S'' = 4\\pi + \\dfrac{2000}{r^3} > 0$ for every $r$: least", why: 'a cup all the way along', n: "Now the mark most people drop: show it's the least. The second derivative is positive for every r. One big cup, so its flat point is the bottom." } ] },
        { k: 'draw', h: 'Back to the beach',
          n: "Back to your swimmer. You leave the sand x metres along. Time is the run over six, plus the swim over two. Slide that point, and the time dips, then climbs. Differentiate, and each piece becomes the sine of an angle, over a speed. So at the bottom, those two match. Three times faster on sand means three times the sine. Light takes its quickest path too, so it bends by the same rule going into water: Snell's law.",
          items: [
            ...beach(0),
            ...[['4.23', 1, 3], [C, 3]].flatMap(([c, at, until]) => [
              { t: 'arrow', x1: 90, y1: 500, x2: bx(c), y2: 352, col: 'gold', w: 3.4, hs: LINE, at, until, dur: 0.1 }, { t: 'arrow', x1: bx(c), y1: 352, x2: 534, y2: 130, col: 'blue', w: 3.4, hs: LINE, at, until, dur: 0.1 },
              { t: 'arrow', x1: bx(c), y1: 262, x2: bx(c), y2: 442, col: 'dim', w: 1.8, hs: LINE, at, until, dur: 0.1 }, { t: 'mover', x: bx(c), y: 352, r: 8, col: 'lime', at, until },
              { t: 'mover', x: `630+4.5*${c}`, y: `320-11.875*(${time(c)}-22)`, r: 7, col: 'lime', at: Math.max(at, 2), until }]),
            { t: 'graph', x: 630, y: 130, w: 270, h: 190, xr: [0, 60], yr: [22, 38], xt: [20, 40, 60], yt: [25, 30, 35], fns: [{ f: 'sqrt(400+x^2)/6+sqrt(900+(60-x)^2)/2', col: 'rose' }], at: 1.7 }, { t: 'text', x: 800, y: 145, s: 'time (s)', col: 'rose', px: 18, at: 2 }, { t: 'text', x: 912, y: 320, s: '$x$', col: 'dim', at: 1.7 },
            { t: 'text', x: 755, y: 415, s: '$\\dfrac{\\sin\\theta_1}{6} = \\dfrac{\\sin\\theta_2}{2}$', al: 'c', px: 26, col: 'lime', at: 5 }, { t: 'hl', x: 615, y: 366, w: 280, h: 98, at: 5.4 }, { t: 'text', x: 755, y: 490, s: 'angles from the upright', al: 'c', px: 17, col: 'dim', at: 5.6 } ] },
      ] },

      { t: 'Nothing over nothing', sub: "L'Hôpital's rule, and who wins in the end", s: [
        { k: 'draw', h: 'How fast do they vanish?',
          n: "Some limits come out as nothing over nothing. Take e to the two x, minus one, over sine x. At zero, both vanish. So slide in towards zero, and keep dividing the two heights. Seven point six. Two point two. Two point zero two. Why two? Up close, each curve is its tangent. The heights are slope times x, the x cancels, and the slopes are left: two over one. That's l'Hôpital's rule. Differentiate the top, differentiate the bottom, and look again.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 430, h: 370, xr: [0, 1.15], yr: [0, 7.4], xt: [[1, '1']], fns: [{ f: 'exp(2*x)-1', col: 'gold', b: 1.06 }], at: 1 }, { t: 'graph', x: 90, y: 120, w: 430, h: 370, xr: [0, 1.15], yr: [0, 7.4], acol: NOAX, fns: [{ f: 'sin(x)', col: 'blue' }], at: 1.5 },
            { t: 'text', x: 395, y: 170, s: '$e^{2x}-1$', al: 'r', col: 'gold', px: 22, at: 1 }, { t: 'text', x: 385, y: 426, s: '$\\sin x$', al: 'c', col: 'blue', px: 22, at: 1.5 },
            { t: 'arrow', x1: `85+373.9*${E}`, y1: 490, x2: `85+373.9*${E}`, y2: `490-50*(exp(2*${E})-1)`, col: 'gold', w: 6, hs: LINE, at: 3, dur: 0.1 }, { t: 'arrow', x1: `93+373.9*${E}`, y1: 490, x2: `93+373.9*${E}`, y2: `490-50*sin(${E})`, col: 'blue', w: 6, hs: LINE, at: 3, dur: 0.1 },
            { t: 'text', x: 625, y: 140, s: '$x$', col: 'dim', px: 21, at: 3 }, { t: 'text', x: 735, y: 140, s: 'top $\\div$ bottom', col: 'dim', px: 18, at: 3 },
            ...[['$1$', '$7.59$', 4], ['$0.1$', '$2.22$', 5], ['$0.01$', '$2.02$', 6]].flatMap(([a, b, k], i) => [{ t: 'text', x: 625, y: 190 + 47 * i, s: a, px: 23, at: k }, { t: 'text', x: 735, y: 190 + 47 * i, s: b, px: 23, at: k }]),
            { t: 'text', x: 740, y: 390, s: "$\\lim\\dfrac{f}{g} = \\lim\\dfrac{f'}{g'}$", al: 'c', px: 26, col: 'lime', at: 10 }, { t: 'hl', x: 590, y: 340, w: 300, h: 100, at: 10.3 }, { t: 'text', x: 740, y: 475, s: 'only for $\\tfrac00$ or $\\tfrac\\infty\\infty$', al: 'c', px: 19, col: 'dim', at: 11 } ] },
        { k: 'calc', h: 'One to the infinity is not one', q: 'Find $\\displaystyle\\lim_{x\\to0}\\,(\\cos x)^{1/x^2}$.',
          qn: 'Find the limit, as x goes to zero, of cosine x, to the power one over x squared.',
          steps: [
            { s: '$\\ln y = \\dfrac{\\ln(\\cos x)}{x^2} \\;\\to\\; \\dfrac00$', why: 'a log brings the power down', n: "The base creeps up to one, while the power blows up. Take logs, and the power comes down. Now it's nothing over nothing." },
            { s: '$\\dfrac{-\\tan x}{2x}$', why: 'top and bottom differentiated separately', n: 'The top gives minus tan x. The bottom gives two x. Separately, mind: this is not the quotient rule.' },
            { s: '$\\ln y \\to -\\dfrac12$', why: '$\\dfrac{\\tan x}{x} \\to 1$', n: 'Tan x over x goes to one, so this goes to minus a half.' },
            { s: '$y \\to e^{-1/2} \\approx 0.607$', why: 'check: $(\\cos 0.1)^{100} = 0.606$', n: "But that's the log of the answer. So undo it: e to the minus a half, about nought point six." } ] },
        { k: 'q', q: 'What is $\\displaystyle\\lim_{x\\to0}\\frac{1-\\cos x}{x^2+x}$?', qn: 'What is the limit, as x goes to zero, of one minus cosine x, over x squared plus x?',
          o: ['$\\tfrac12$', '$0$', '$1$', 'There is no limit'], c: 1, a: '$\\dfrac{\\sin x}{2x+1} \\to \\dfrac01 = 0$',
          w: ['One step is enough: nothing over one', '$\\tfrac12$ comes from a second step: $\\dfrac{\\cos x}{2}$. But $\\tfrac01$ is not $\\tfrac00$', '$1$ treats $\\tfrac00$ as a cancelled fraction'],
          an: "Zero. Once gives sine x over two x plus one: nothing over one. Stop there. If you said a half, you used the rule again, when it no longer applied." },
        { k: 'draw', h: 'Who wins in the end?',
          n: "So who wins, far out? The log hardly gets off the floor. At three, the cube's ahead of e to the x. At four and a half it's caught, for good. Differentiate three times: the cube's worn down to six, and e to the x hasn't changed. Exponentials beat powers, and powers beat logs.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 450, h: 370, xr: [0, 5.6], yr: [0, 260], xt: [1, 2, 3, 4, 5], yt: [100, 200], fns: [{ f: 'x^3', col: 'gold' }], at: 0, dur: 2.5 }, { t: 'graph', x: 90, y: 120, w: 450, h: 370, xr: [0, 5.6], yr: [0, 260], acol: NOAX, fns: [{ f: 'exp(x)', col: 'lime', b: 5.56 }], at: 0, dur: 2.5 }, { t: 'graph', x: 90, y: 120, w: 450, h: 370, xr: [0, 5.6], yr: [0, 260], acol: NOAX, fns: [{ f: 'ln(x)', col: 'blue', a: 1 }], at: 1 },
            { t: 'text', x: 552, y: 246, s: '$x^3$', col: 'gold', px: 22, at: 0.5 }, { t: 'text', x: 520, y: 128, s: '$e^x$', al: 'r', col: 'lime', px: 22, at: 0.5 }, { t: 'text', x: 552, y: 480, s: '$\\ln x$', col: 'blue', px: 22, at: 1 },
            { t: 'arrow', x1: `90+80.357*(2+2.7*${upTo(6)}/6)`, y1: 490, x2: `90+80.357*(2+2.7*${upTo(6)}/6)`, y2: 130, col: 'dim', w: 1.6, hs: LINE, at: 2, dur: 0.1 },
            { t: 'mover', x: `90+80.357*(2+2.7*${upTo(6)}/6)`, y: `490-1.42308*(2+2.7*${upTo(6)}/6)^3`, r: 7, col: 'gold', at: 2 }, { t: 'mover', x: `90+80.357*(2+2.7*${upTo(6)}/6)`, y: `490-1.42308*exp(2+2.7*${upTo(6)}/6)`, r: 7, col: 'lime', at: 2 },
            { t: 'circle', x: 454.5, y: 357.2, r: 11, col: 'rose', w: 3, at: 3.3 }, { t: 'text', x: 625, y: 170, s: 'level at $x \\approx 4.54$', col: 'rose', px: 21, at: 3.3 },
            { t: 'text', x: 625, y: 260, s: '$\\dfrac{x^3}{e^x} \\to \\dfrac{6}{e^x} \\to 0$', px: 23, at: 4 }, { t: 'text', x: 625, y: 370, s: '$\\ln x \\ll x^p \\ll e^x$', px: 25, at: 5 } ] },
      ] },

      { t: 'Equations algebra cannot crack', sub: "Newton's method", s: [
        { k: 'draw', h: 'Slide down the tangent',
          n: "Most equations won't give way to algebra. So use the tangent again. Say you want the root of two. That's where x squared minus two hits zero. Guess three, badly. Slide down the tangent to the axis: one point eight three. Up to the curve, and slide down again: one point four six. Again: one point four one five. And again: one point four one four two one four. The error gets squared each time, so the correct digits double. That's Newton's method: x, minus f over f prime.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 470, h: 370, xr: [0, 3.2], yr: [-3, 8], xt: [1, 2, 3], fns: [{ f: 'x^2-2', col: 'gold', b: 3.16 }], at: 2 }, { t: 'text', x: 478, y: 190, s: '$x^2-2$', al: 'r', col: 'gold', px: 21, at: 3 },
            { t: 'circle', x: nx(3), y: ny(0), r: 6, fill: 'blue', col: 'blue', at: 4 }, { t: 'line', x1: nx(3), y1: ny(0), x2: nx(3), y2: ny(7), col: 'dim', w: 2, dash: [5, 5], at: 4.3 },
            ...[0, 1, 2].flatMap(i => [{ t: 'line', x1: nx(N[i]), y1: ny(N[i] * N[i] - 2), x2: nx(N[i + 1]), y2: ny(0), col: 'lime', w: 3, at: 5 + i }, { t: 'circle', x: nx(N[i + 1]), y: ny(0), r: 6 - i, fill: 'blue', col: 'blue', at: 5.5 + i }]),
            ...[1, 2].map(i => ({ t: 'line', x1: nx(N[i]), y1: ny(0), x2: nx(N[i]), y2: ny(N[i] * N[i] - 2), col: 'dim', w: 2, dash: [5, 5], at: 5 + i - 0.1 })),
            ...[['$3$', 4], ['$1.83$', 5.4], ['$1.46$', 6.4], ['$1.4150$', 7.4], ['$1.414214$', 8.4]].map(([s, at], i) => ({ t: 'text', x: 640, y: 140 + 46 * i, s, px: 23, col: 'blue', at })),
            { t: 'text', x: 745, y: 440, s: "$x_{n+1} = x_n - \\dfrac{f(x_n)}{f'(x_n)}$", al: 'c', px: 21, at: 10 }, { t: 'hl', x: 585, y: 388, w: 325, h: 104, at: 10.3 } ] },
        { k: 'draw', h: 'The guess that goes round for ever',
          n: "It can go wrong. Take x cubed minus five x, and guess one. The tangent throws you to minus one. The next throws you back. Round and round for ever, with three roots to choose from. Land where it's flat, and that tangent never meets the axis. So begin close, and watch the numbers settle.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 460, h: 380, xr: [-2.7, 2.7], yr: [-6.5, 6.5], xt: [[-1, '−1'], [1, '1']], fns: [{ f: 'x^3-5*x', col: 'gold' }], at: 0 },
            ...[-2.23607, 0, 2.23607].map(r => ({ t: 'circle', x: 320 + 85.185 * r, y: 310, r: 6, col: 'gold', at: 4 })),
            { t: 'line', x1: 405.2, y1: 426.9, x2: 234.8, y2: 310, col: 'lime', w: 3, at: 2 }, { t: 'line', x1: 234.8, y1: 193.1, x2: 405.2, y2: 310, col: 'lime', w: 3, at: 3 },
            { t: 'line', x1: 405.2, y1: 310, x2: 405.2, y2: 426.9, col: 'dim', w: 2, dash: [5, 5], at: 1.5 }, { t: 'line', x1: 234.8, y1: 310, x2: 234.8, y2: 193.1, col: 'dim', w: 2, dash: [5, 5], at: 2.7 },
            { t: 'circle', x: 405.2, y: 310, r: 7, fill: 'rose', col: 'rose', at: 1, until: 3.7 }, { t: 'mover', x: `320+85.185*(1-2*${sg(2)}+2*${sg(4)})`, y: `310-29.2308*(-4*${sg(1)}+4*${sg(2)}+4*${sg(3)}-4*${sg(4)})`, r: 8, col: 'rose', at: 3.7 },
            { t: 'text', x: 625, y: 165, s: '$x^3-5x = 0$', col: 'gold', px: 23, at: 0 }, { t: 'text', x: 625, y: 230, s: '$1,\\,-1,\\,1,\\,-1,\\,\\dots$', col: 'rose', px: 24, at: 4 },
            { t: 'text', x: 625, y: 310, s: 'flat: no answer', col: 'lime', px: 21, at: 5 }, { t: 'text', x: 625, y: 375, s: 'begin close', px: 21, at: 6 } ] },
      ] },

      { t: 'Run it backwards', sub: 'From a rate to the thing itself', s: [
        { k: 'draw', h: 'Same slopes, different heights',
          n: "Now run it all backwards. You know the slope everywhere: x minus one, times x minus three. What's the curve? One answer is x cubed over three, minus two x squared, plus three x. Slide it up or down. The slope at each x hasn't changed, so that's an answer too. And there are no others. Same slope means the difference has slope zero, and the mean value theorem makes it constant. So write plus C. One known point then picks the curve.",
          items: [
            { t: 'graph', x: 90, y: 120, w: 440, h: 370, xr: [-0.5, 4.2], yr: [-3, 6], xt: [1, 2, 3, 4], yt: [2, 4], fns: [], at: 0 },
            { t: 'art', x: 0, y: 300, paths: [{ d: FD, col: 'gold', w: 3.2, len: 900 }], at: 3, until: 4 },
            { t: 'art', x: 0, y: `300-${UP}`, paths: [{ d: FD, col: 'gold', w: 3.2, len: 900 }], at: 4, dur: 0.1, until: 9 },
            { t: 'arrow', x1: ax(2) - 42, y1: `${ay(2 / 3) - 18.44}-${UP}`, x2: ax(2) + 42, y2: `${ay(2 / 3) + 18.44}-${UP}`, col: 'lime', w: 4.4, hs: LINE, at: 4, dur: 0.1, until: 9 },
            ...[-60, 60, 120].map(d => ({ t: 'art', x: 0, y: 300 - d, paths: [{ d: FD, col: 'dim', w: 1.5, len: 900 }], at: 8 })),
            { t: 'art', x: 0, y: 217.8, paths: [{ d: FD, col: 'gold', w: 3.6, len: 900 }], at: 9 }, { t: 'circle', x: ax(0), y: ay(2), r: 8, fill: 'rose', col: 'rose', at: 8.8 },
            { t: 'text', x: 590, y: 150, s: "$F' = (x-1)(x-3)$", col: 'lime', px: 22, at: 1 }, { t: 'text', x: 590, y: 215, s: '$F = \\tfrac{x^3}{3}-2x^2+3x$', col: 'gold', px: 20, at: 3 }, { t: 'text', x: 855, y: 215, s: '$+\\;C$', col: 'rose', px: 21, at: 8 },
            { t: 'text', x: 590, y: 315, s: '$x^n \\;\\to\\; \\dfrac{x^{n+1}}{n+1}$', px: 21, at: 8.3 }, { t: 'text', x: 590, y: 390, s: '$\\sin x \\;\\to\\; -\\cos x$', px: 21, at: 8.6 }, { t: 'text', x: 590, y: 440, s: '$\\tfrac1x \\;\\to\\; \\ln|x|$', px: 21, at: 8.9 } ] },
        { k: 'calc', h: 'Brakes', q: 'A car at $25$ m/s brakes evenly and stops in exactly $50$ m. How hard does it brake, and for how long?',
          qn: 'A car doing twenty five metres a second brakes evenly, and stops in exactly fifty metres. How hard does it brake, and for how long?',
          steps: [
            { s: "$v' = -k$, so $v = 25-kt$", why: '$v = 25$ at $t = 0$ fixes the constant', n: "Call the braking k. Speed has slope minus k. Backwards, that's minus k t, plus a constant: the twenty five it began with." },
            { s: "$s' = v$, so $s = 25t-\\tfrac12kt^2$", why: '$s = 0$ at $t = 0$', n: 'Backwards again, from speed to distance. This time the constant is zero.' },
            { s: 'Stops at $t = \\dfrac{25}{k}$, so $s = \\dfrac{625}{2k}$', why: 'put that $t$ into $s$', n: 'It stops when v is zero, at twenty five over k. Put that in, and the distance is six hundred and twenty five over two k.' },
            { s: '$\\dfrac{625}{2k} = 50$: $\\;k = 6.25\\text{ m/s}^2$, $\\;t = 4$ s', why: 'distance goes with speed squared', n: 'Make that fifty. k is six and a quarter, and it takes four seconds. That six two five was the speed squared. So twice as fast needs four times the road.' } ] },
        { k: 'q', q: "$f'(x) = 6x^2-\\sin x$ and $f(0) = 4$. What is $f(x)$?", qn: 'The slope of f is six x squared minus sine x, and f of zero is four. What is f?',
          o: ['$2x^3+\\cos x+4$', '$2x^3-\\cos x+5$', '$2x^3+\\cos x+3$', '$12x-\\cos x+5$'], c: 2, a: '$f(x) = 2x^3+\\cos x+3$',
          w: ['$\\cos x$ has slope $-\\sin x$, so it goes in with a plus', '$f(0) = 0+1+C = 4$, so $C = 3$', 'The first takes $C = 4$; the second has the sign wrong; the last went forwards'],
          an: 'The third. Cosine has slope minus sine, so it goes in with a plus. At zero, cosine is already one, so C is three, not four. The second has the sign wrong. The last went forwards.' },
      ] },

      { t: 'Get to the swimmer', sub: 'One beach, every tool', s: [
        { k: 'draw', h: 'Where you leave the sand',
          n: "So, where do you leave the sand? Square out those roots, and it's an equation of degree four. Newton can do it. Guess sixty, the nearest water. One step: fifty point seven. Another: fifty point two. So run fifty metres along. You're there in twenty four point eight seconds, nearly four sooner than going straight. And if you miss by three metres? Less than a tenth of a second, because near a flat bottom the error goes with the step squared. So don't measure. Run.",
          items: [
            ...beach(0), way(24, 'dim', 0, [7, 6], 2), way(50.23, 'lime', 6, null, 3.4), runner(50.23, 9.01, 15.78, 4, 'gold', 7),
            { t: 'circle', x: 534, y: 352, r: 6, fill: 'blue', col: 'blue', at: 3 }, { t: 'circle', x: 464.9, y: 352, r: 6, fill: 'blue', col: 'blue', at: 4 }, { t: 'circle', x: 461.7, y: 352, r: 8, fill: 'lime', col: 'lime', at: 5 },
            { t: 'text', x: 461, y: 382, s: '$50.2$ m', al: 'c', col: 'lime', px: 19, at: 6 },
            { t: 'text', x: 600, y: 150, s: "$T'(x) = 0$", px: 24, at: 1 },
            ...[['$60$', 3], ['$50.66$', 4], ['$50.23$', 5]].map(([s, at], i) => ({ t: 'text', x: 620, y: 205 + 46 * i, s, px: 23, col: 'blue', at })),
            { t: 'text', x: 600, y: 365, s: 'best: $24.8$ s', px: 25, col: 'lime', at: 7 }, { t: 'text', x: 600, y: 415, s: 'straight: $28.6$ s', px: 21, col: 'dim', at: 7.5 }, { t: 'text', x: 600, y: 470, s: '$3$ m out: $+0.07$ s', px: 21, col: 'rose', at: 9 } ] },
        { k: 'tip', oly: true, h: 'Which is bigger, $e^\\pi$ or $\\pi^e$?',
          p: "Take logs and share out: compare $\\dfrac{\\ln x}{x}$ at $e$ and at $\\pi$. Its slope is $\\dfrac{1-\\ln x}{x^2}$: up until $x = e$, then down for good. So $e$ is its peak, $\\dfrac{\\ln e}{e} > \\dfrac{\\ln\\pi}{\\pi}$, and $e^\\pi > \\pi^e$.",
          n: "Which is bigger: e to the pi, or pi to the e? Take logs, and it's one function at two places: log x, over x. It climbs until e, and falls after. So nothing beats e, and e to the pi wins." },
        { k: 'xq', ctx: 'The curve $y = f(x)$ has $f(x) = x\\,e^{-x}$.', ctxn: 'A curve has the equation y equals x, times e to the minus x.',
          fig: [{ t: 'graph', x: 690, y: 235, w: 220, h: 190, xr: [-0.5, 5], yr: [-0.45, 0.5], fns: [{ f: 'x*exp(-x)', col: 'gold', a: -0.29 }] }, { t: 'text', x: 800, y: 238, s: '$y = x\\,e^{-x}$', col: 'gold' }],
          parts: [
            { q: 'Find its stationary point, and show that it is a maximum.', qn: 'Find its stationary point, and show that it is a maximum.', m: 3,
              a: ["M1 $f'(x) = (1-x)e^{-x} = 0$", 'A1 $\\left(1, \\tfrac1e\\right)$', "A1 $f'$: $+$ to $-$ at $x = 1$, so a maximum"],
              an: 'The product rule gives one minus x, times e to the minus x. So x is one, and the height is one over e. For the last mark, say the slope goes from plus to minus.' },
            { q: 'Find the point of inflection.', qn: 'Find the point of inflection.', m: 2,
              a: ["M1 $f''(x) = (x-2)e^{-x} = 0$", "A1 $f''$ changes sign at $x = 2$: $\\left(2, \\tfrac{2}{e^2}\\right)$"],
              an: 'The second derivative changes sign at two. Give both coordinates.' },
            { q: 'Find the limit of $f(x)$ as $x \\to \\infty$.', qn: 'Find the limit of f as x goes to infinity.', m: 2,
              a: ['M1 $\\dfrac{x}{e^x}$ is $\\dfrac\\infty\\infty$, so use $\\dfrac{1}{e^x}$', 'A1 $0$'],
              an: "Write it as x over e to the x, and name the form. L'Hôpital makes it one over e to the x: zero." } ] },
        { k: 'sum', p: ["Near $a$: $f(x) \\approx f(a)+f'(a)(x-a)$. Error at most $\\tfrac12M(x-a)^2$", "Highest and lowest: flat points, corners, ends. Then prove it", "$f'$: up or down. $f''$: cup or cap", "$\\tfrac00$ or $\\tfrac\\infty\\infty$: $\\lim\\tfrac fg = \\lim\\tfrac{f'}{g'}$. Powers: take logs first", "Newton: $x - \\tfrac{f}{f'}$. Backwards: always $+\\,C$"],
          n: "So: the tangent is a cheap copy of the curve. The slope finds the best, and the bend proves it. And if someone's in trouble in the sea, run further along than feels polite." },
      ] },
    ],
  });
})();
