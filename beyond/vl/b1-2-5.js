// BPhO Round 1, 2.5: Statics: ladders, ropes and toppling. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: weights and pushes rose, tensions gold, pushes of floor and wall lime, limits red, angles violet, distances blue.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(2), f4 = x => +x.toFixed(4), least = (a, b) => `((${a})+(${b})-abs((${a})-(${b})))/2`;
  // the middle of the rope is pushed sideways, a little more each time
  const MID = '(300-78*(1-exp(-0.8*t)))';
  // a hanging chain: a cosh curve that makes 40 degrees with the level at its ends
  const chain = (cx, yb, h, k, a0 = -1, a1 = 1) => Array.from({ length: 61 }, (_, i) => { const u = (a0 + (a1 - a0) * i / 60) * k, a = h / k; return [f1(cx + a * u), f1(yb - a * (Math.cosh(u) - 1))]; }), K40 = Math.asinh(Math.tan(40 * PI / 180));
  // a light ladder at 60 degrees, mu = 0.40 at the floor; the climber at fraction k of its length
  const FX = 330, FY = 500, LL = 400, LA = PI / 3, TX = f1(FX + LL * Math.cos(LA)), TY = f1(FY - LL * Math.sin(LA)), LIM = f4(.4 * Math.tan(LA)), KT = `(${least('0.08+0.0405*t', LIM)})`;
  const lean = s => [f1(FX + s * 380 * Math.sin(Math.atan(.4))), f1(FY - 380 * Math.cos(Math.atan(.4)))];
  const MX = `${FX}+${f4(LL * Math.cos(LA))}*${KT}`;
  const MAN = [{ d: 'M-7 -34A7 7 0 1 0 7 -34A7 7 0 1 0 -7 -34Z', fill: 'gold2' }, { d: 'M0 -26L0 4M0 4L-9 30M0 4L9 30M0 -18L-15 -2M0 -18L15 -2', col: 'gold2', w: 4 }];
  const box = (w, h, c) => [{ d: `M0 0L${w} 0L${w} ${-h}L0 ${-h}Z`, fill: c, col: 'ink', w: 2.4 }];
  const CRATE = [{ d: 'M0 0L-80 0L-80 -200L0 -200Z', fill: 'rgba(90,140,200,.38)', col: 'ink', w: 3 }, { d: 'M-46 -100A6 6 0 1 0 -34 -100A6 6 0 1 0 -46 -100Z', fill: 'ink' }];
  // rope round a post, seen from above: three turns drawn as a tight spiral
  const wind = Array.from({ length: 200 }, (_, i) => { const a = PI / 2 + i / 199 * 6 * PI, r = 78 + 7 * i / 199 * 3; return [f1(300 + r * Math.cos(a)), f1(310 + r * Math.sin(a))]; });

  BVL.add('b1-2-5', {
    title: 'Statics: ladders, ropes and toppling',
    intro: 'Free a car with one hand, find out why no rope is ever straight, see exactly when a ladder slips, take a stepladder apart, build bricks out over thin air and hold a ship with a rope round a post.',
    chapters: [
      { t: 'One hand, one stuck car', sub: 'A small push makes a big pull', s: [
        { k: 'draw', h: 'Push it sideways',
          n: "Your car is stuck in the mud. You pull, and it ignores you. So tie a rope from the car to a tree, as tight as you can. Now don't pull along it. Push the middle, sideways. The rope gives a little, and the car feels about five times your push. Look at the middle of the rope. Your push, one way. Two tensions, nearly opposite, and only their small sideways parts are fighting you. So the tensions must be enormous.",
          items: [
            { t: 'art', x: 110, y: 300, paths: [{ d: 'M-62 -34L44 -34L62 -22L62 22L44 34L-62 34Z', fill: 'blue', col: 'ink', w: 2.4 }, { d: 'M-34 -26L18 -26L18 26L-34 26Z', fill: 'dim' }], at: 0 }, { t: 'text', x: 110, y: 358, s: 'car, from above', col: 'dim', al: 'c', px: 17, at: 0 },
            { t: 'circle', x: 860, y: 300, r: 30, fill: 'lime', col: 'lime', at: 2 }, { t: 'text', x: 860, y: 354, s: 'tree', col: 'dim', al: 'c', px: 17, at: 2 },
            { t: 'line', x1: 172, y1: 300, x2: 830, y2: 300, col: 'gold', w: 4, at: 2, until: 5 }, { t: 'line', x1: 172, y1: 300, x2: 830, y2: 300, col: 'dim', dash: [6, 7], w: 1.6, at: 5 },
            { t: 'line', x1: 172, y1: 300, x2: 501, y2: MID, col: 'gold', w: 4, at: 5, dur: .1 }, { t: 'line', x1: 501, y1: MID, x2: 830, y2: 300, col: 'gold', w: 4, at: 5, dur: .1 },
            { t: 'arrow', x1: 501, y1: 450, x2: 501, y2: 310, col: 'rose', w: 5, at: 4, until: 5 }, { t: 'arrow', x1: 501, y1: MID + '+150', x2: 501, y2: MID + '+10', col: 'rose', w: 5, at: 5, dur: .1 }, { t: 'text', x: 520, y: 365, s: '$F$, your push', col: 'rose', at: 4 },
            { t: 'text', x: 110, y: 228, s: 'about $5F$', col: 'gold', al: 'c', px: 22, at: 5.6 },
            { t: 'circle', x: 501, y: 222, r: 7, fill: 'ink', at: 6 },
            { t: 'arrow', x1: 501, y1: 222, x2: 320, y2: 264.9, col: 'gold2', w: 5, at: 8 }, { t: 'arrow', x1: 501, y1: 222, x2: 682, y2: 264.9, col: 'gold2', w: 5, at: 8 }, { t: 'text', x: 345, y: 232, s: '$T$', col: 'gold2', al: 'c', at: 8 }, { t: 'text', x: 657, y: 232, s: '$T$', col: 'gold2', al: 'c', at: 8 },
            { t: 'text', x: 480, y: 470, s: '$2T\\sin\\theta = F$', col: 'gold', al: 'c', px: 32, at: 9 }, { t: 'text', x: 296, y: 287, s: '$\\theta$', col: 'violet', al: 'c', px: 17, at: 8.5 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the tension anywhere in a hanging rope', 'See from one sketch whether a ladder slips', 'Spot a problem that statics cannot solve', 'Tell if a crate topples or slides', 'Hold a ship with one hand'],
          n: "Nothing moves in this lesson, or rather, nothing is supposed to. By the end you'll read ladders, ropes, crates and bricks from a sketch, before you write an equation." } ] },

      { t: 'Why every rope sags', sub: 'What straight would cost', s: [
        { k: 'draw', h: 'The price of straight',
          n: "So the tension is your push, over two sine theta. Plot that. At thirty degrees, the tension just equals the push. At six degrees, it's nearly five times as much. Now slide towards zero. The curve goes up, and never stops. So hang one wet sock on a line, and no force in the world will pull that line perfectly straight.",
          items: [
            { t: 'graph', x: 180, y: 150, w: 480, h: 310, xr: [0, 45], yr: [0, 12], fns: [{ f: '1/(2*sin(x*pi/180))', col: 'gold', a: 2.4 }], xt: [[6, '6'], [15, '15'], [30, '30'], [45, '45']], yt: [[1, '1'], [5, '5'], [10, '10']], at: 1, trace: { f: 0, x: '30-27.2*(1-exp(-0.16*t))' } },
            { t: 'text', x: 420, y: 505, s: 'angle $\\theta$ / degrees', al: 'c', px: 19, at: 1 }, { t: 'text', x: 196, y: 130, s: 'tension ÷ push', col: 'gold', px: 19, at: 1 },
            { t: 'text', x: 800, y: 170, s: '$T = \\dfrac{F}{2\\sin\\theta}$', col: 'gold', al: 'c', px: 28, at: 0 },
            { t: 'text', x: 800, y: 300, s: '$\\theta = 30^\\circ$: $T = F$', al: 'c', px: 20, at: 2 }, { t: 'text', x: 800, y: 335, s: '$\\theta = 6^\\circ$: $T = 4.8F$', al: 'c', px: 20, at: 3 }, { t: 'text', x: 800, y: 370, s: '$\\theta \\to 0$: no limit', col: 'rose', al: 'c', px: 20, at: 5 } ] },
        { k: 'draw', h: 'Cut the rope at its lowest point',
          n: "A rope has weight, so it sags even with nothing on it. The curve has a fancy equation. Ignore it. Cut the rope, in your mind, at the lowest point, and keep one half. The other half was pulling it, and the rope is level there, so that pull, H, is level. The hook pulls along the rope, with T. And there's the weight of this half. Up: T sine theta is half the weight. Across: T cos theta is H. So the tension is greatest at the hooks, and least at the bottom.",
          items: [
            { t: 'path', pts: chain(480, 380, 330, K40), col: 'dim', w: 3, dash: [3, 6], at: 0 }, { t: 'circle', x: 150, y: 247.6, r: 6, fill: 'ink', at: 0 }, { t: 'circle', x: 810, y: 247.6, r: 6, fill: 'ink', at: 0 },
            { t: 'path', pts: chain(480, 380, 330, K40, 0, 1), col: 'gold', w: 6, at: 3 }, { t: 'circle', x: 480, y: 380, r: 7, fill: 'ink', at: 3 },
            { t: 'arrow', x1: 480, y1: 380, x2: 330, y2: 380, col: 'gold2', w: 4, at: 4 }, { t: 'text', x: 322, y: 406, s: '$H$', col: 'gold2', at: 4 },
            { t: 'arrow', x1: 810, y1: 247.6, x2: 914, y2: 160.3, col: 'gold2', w: 4, at: 5 }, { t: 'text', x: 884, y: 205, s: '$T$', col: 'gold2', at: 5 },
            { t: 'line', x1: 810, y1: 247.6, x2: 680, y2: 247.6, col: 'dim', dash: [5, 6], w: 1.8, at: 5 }, { t: 'angle', x: 810, y: 247.6, r: 70, a0: PI, a1: PI + .66, col: 'violet', at: 5 }, { t: 'text', x: 722, y: 275, s: '$\\theta$', col: 'violet', al: 'c', at: 5 },
            { t: 'arrow', x1: 652, y1: 352, x2: 652, y2: 455, col: 'rose', at: 6 }, { t: 'text', x: 668, y: 440, s: '$\\tfrac12W$', col: 'rose', at: 6 },
            { t: 'text', x: 300, y: 160, s: '$T\\sin\\theta = \\tfrac12W$', al: 'c', px: 26, at: 7 }, { t: 'text', x: 300, y: 205, s: '$T\\cos\\theta = H$', al: 'c', px: 26, at: 8 },
            { t: 'text', x: 320, y: 480, s: 'least tension: the bottom', col: 'lime', al: 'c', px: 19, at: 9 } ] },
        { k: 'calc', h: 'A chain between two hooks', q: 'A chain of mass $6.0\\,\\text{kg}$ hangs between two hooks at the same height and makes $40^\\circ$ with the horizontal at each. Find the tension at a hook and at the lowest point. ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A chain of mass six kilograms hangs between two hooks at the same height, and makes forty degrees with the horizontal at each. Find the tension at a hook, and at the lowest point.',
          fig: [ { t: 'path', pts: chain(740, 330, 140, K40), col: 'gold', w: 5 }, { t: 'circle', x: 600, y: 273.8, r: 6, fill: 'ink' }, { t: 'circle', x: 880, y: 273.8, r: 6, fill: 'ink' }, { t: 'line', x1: 790, y1: 273.8, x2: 880, y2: 273.8, col: 'dim', dash: [5, 5], w: 1.8 }, { t: 'text', x: 815, y: 290, s: '$40^\\circ$', col: 'violet', al: 'c', px: 18 },
            { t: 'arrow', x1: 880, y1: 273.8, x2: 933, y2: 229.3, col: 'gold2', step: 1 }, { t: 'text', x: 892, y: 230, s: '$T$', col: 'gold2', al: 'c', step: 1 }, { t: 'arrow', x1: 740, y1: 330, x2: 675, y2: 330, col: 'gold2', step: 2 }, { t: 'text', x: 690, y: 356, s: '$H$', col: 'gold2', al: 'c', step: 2 } ],
          steps: [
            { s: '$W = 6.0\\times9.81 = 58.9\\,\\text{N}$', why: 'each hook carries half of it', n: 'The weight is fifty eight point nine newtons, and by symmetry each hook holds up half.' },
            { s: '$T = \\dfrac{W}{2\\sin40^\\circ} = 45.8\\,\\text{N}$', why: 'upright part of $T$ equals $\\tfrac12W$', n: "So T sine forty is half the weight, and T is forty five point eight newtons. More than half the weight, because the hook pulls at a slant." },
            { s: '$H = T\\cos40^\\circ = 35.1\\,\\text{N}$', why: 'the level part is the same everywhere', n: 'The level part is T cos forty, thirty five point one newtons. That level part is the same all along the chain.' } ] },
        { k: 'q', q: 'A tight cable sags by $2\\,\\text{m}$ in the middle. Engineers tighten it until the sag is only $1\\,\\text{m}$. The tension is now about',
          qn: 'A tight cable sags by two metres in the middle. Engineers tighten it until it sags by only one. What happens to the tension?',
          o: ['half as big', 'the same', 'twice as big', 'four times as big'], c: 2, a: 'Twice as big',
          w: ['$T\\sin\\theta = \\tfrac12W$, and $W$ has not changed', 'Half the sag means about half of $\\sin\\theta$, so $T$ doubles', 'A cold cable shrinks, its sag falls and its tension climbs'],
          an: 'It doubles. The weight is the same, and half the sag means half the slope, so T must double. This is why cables are hung slack. On a cold night they shrink, and a tight one could snap itself.' } ] },

      { t: 'Every contact has a cone', sub: 'Ladders from one sketch', s: [
        { k: 'draw', h: 'Three lines meet',
          n: "A uniform ladder, a rough floor, a smooth wall. The smooth wall can only push straight out, level. The weight acts straight down, through the middle. Those two lines meet, up here. Now the floor's push, which is the normal force and friction added together. If it missed that point, the ladder would turn. So it has to go through it as well. Three forces, one point. And the floor's push can only lean so far from upright: its tangent can't be more than mu. Draw that limit, and you've drawn a cone.",
          items: [
            { t: 'line', x1: 120, y1: 500, x2: 640, y2: 500, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 560, y1: 110, x2: 560, y2: 500, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 300, y1: 500, x2: 560, y2: 170, col: 'blue', w: 7, at: 0 },
            { t: 'line', x1: 560, y1: 170, x2: 250, y2: 170, col: 'dim', dash: [6, 7], w: 1.8, at: 1 }, { t: 'arrow', x1: 560, y1: 170, x2: 485, y2: 170, col: 'lime', w: 5, at: 1 },
            { t: 'text', x: 575, y: 170, s: 'wall: level', col: 'lime', px: 18, at: 1 },
            { t: 'line', x1: 430, y1: 335, x2: 430, y2: 120, col: 'dim', dash: [6, 7], w: 1.8, at: 2 }, { t: 'arrow', x1: 430, y1: 335, x2: 430, y2: 440, col: 'rose', w: 5, at: 2 }, { t: 'text', x: 444, y: 430, s: '$W$', col: 'rose', at: 2 },
            { t: 'circle', x: 430, y: 170, r: 10, fill: 'gold', col: 'gold', at: 3 },
            { t: 'line', x1: 300, y1: 500, x2: 430, y2: 170, col: 'dim', dash: [6, 7], w: 1.8, at: 6 }, { t: 'arrow', x1: 300, y1: 500, x2: 349.9, y2: 373.3, col: 'lime', w: 5, at: 4 }, { t: 'text', x: 236, y: 400, s: 'push of', col: 'lime', al: 'r', px: 18, at: 4 }, { t: 'text', x: 236, y: 423, s: 'the floor', col: 'lime', al: 'r', px: 18, at: 4 },
            { t: 'path', pts: [[300, 500], [452.3, 195.4], [147.7, 195.4]], close: true, fill: 'rgba(232,110,110,.10)', col: 'red', w: 2, dash: [5, 6], at: 9 }, { t: 'text', x: 150, y: 172, s: 'cone: $\\tan\\lambda = \\mu$', col: 'red', al: 'c', px: 19, at: 9 },
            { t: 'text', x: 780, y: 255, s: '$\\dfrac{\\tfrac12L\\cos\\theta}{L\\sin\\theta} \\le \\mu$', col: 'gold', al: 'c', px: 27, at: 8 }, { t: 'text', x: 780, y: 392, s: '$\\tan\\theta \\ge \\dfrac{1}{2\\mu}$', col: 'gold', al: 'c', px: 27, at: 9.5 } ] },
        { k: 'draw', h: 'Now somebody climbs it',
          n: "Forget the ladder's own weight, and let somebody climb. Their weight moves along with them. So the meeting point slides towards the wall, and the floor's push leans over further. And further. It's getting near the edge of the cone. And there, at about seven tenths of the way up, it's used up all the friction there is. One more rung, and the ladder goes. The first rung felt perfectly safe. It always does.",
          items: [
            { t: 'line', x1: 120, y1: FY, x2: 640, y2: FY, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: TX, y1: 110, x2: TX, y2: FY, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: FX, y1: FY, x2: TX, y2: TY, col: 'blue', w: 7, at: 0 },
            { t: 'line', x1: TX, y1: TY, x2: FX - 120, y2: TY, col: 'dim', dash: [6, 7], w: 1.8, at: 0 },
            { t: 'path', pts: [[FX, FY], lean(1), lean(-1)], close: true, fill: 'rgba(232,110,110,.10)', col: 'red', w: 2, dash: [5, 6], at: 0 },
            { t: 'line', x1: MX, y1: 120, x2: MX, y2: FY, col: 'rose', dash: [6, 7], w: 1.8, at: 1, dur: .1 }, { t: 'art', x: MX + '-10', y: `${FY}-${f4(LL * Math.sin(LA))}*${KT}-32`, paths: MAN, at: 1 },
            { t: 'circle', x: MX, y: TY, r: 9, fill: 'gold', col: 'gold', at: 1, dur: .1 }, { t: 'arrow', x1: FX, y1: FY, x2: `${FX}+0.62*(${f4(LL * Math.cos(LA))}*${KT})`, y2: f1(FY - .62 * (FY - TY)), col: 'lime', w: 5, at: 1, dur: .1 },
            { t: 'text', x: 780, y: 190, s: 'light ladder at $60^\\circ$', al: 'c', px: 20, at: 0 }, { t: 'text', x: 780, y: 222, s: '$\\mu = 0.40$', al: 'c', px: 20, at: 0 }, { t: 'text', x: 780, y: 305, s: 'the limit:', col: 'red', al: 'c', px: 20, at: 5 }, { t: 'text', x: 780, y: 362, s: '$\\dfrac{x}{L} = \\mu\\tan60^\\circ$', col: 'red', al: 'c', px: 24, at: 5 }, { t: 'text', x: 780, y: 422, s: '$= 0.69$', col: 'red', al: 'c', px: 24, at: 5.4 } ] },
        { k: 'calc', h: 'How far up is safe?', q: 'A uniform $12\\,\\text{kg}$ ladder, $6.0\\,\\text{m}$ long, stands at $65^\\circ$ to a floor with $\\mu = 0.35$, against a smooth wall. How far along it can a $72\\,\\text{kg}$ person climb?',
          qn: 'A uniform twelve kilogram ladder, six metres long, stands at sixty five degrees to a floor where mu is zero point three five, against a smooth wall. How far along it can a seventy two kilogram person climb?',
          fig: [ { t: 'line', x1: 600, y1: 440, x2: 920, y2: 440, col: 'ink', w: 4 }, { t: 'line', x1: 820, y1: 130, x2: 820, y2: 440, col: 'ink', w: 4 }, { t: 'line', x1: 690, y1: 440, x2: 820, y2: 161.2, col: 'blue', w: 6 }, { t: 'angle', x: 690, y: 440, r: 44, a0: 0, a1: 1.1345, col: 'violet' }, { t: 'text', x: 742, y: 417, s: '$65^\\circ$', col: 'violet', px: 17 },
            { t: 'arrow', x1: 755, y1: 300.6, x2: 755, y2: 358, col: 'rose' }, { t: 'text', x: 757, y: 376, s: '$12g$', col: 'rose', al: 'c', px: 18 }, { t: 'arrow', x1: 793, y1: 219.1, x2: 793, y2: 330, col: 'rose' }, { t: 'text', x: 793, y: 348, s: '$72g$', col: 'rose', al: 'c', px: 18 },
            { t: 'arrow', x1: 820, y1: 161.2, x2: 740, y2: 161.2, col: 'lime', step: 1 }, { t: 'text', x: 728, y: 161, s: '$S$', col: 'lime', al: 'r', step: 1 }, { t: 'arrow', x1: 690, y1: 440, x2: 690, y2: 345, col: 'lime', step: 0 }, { t: 'text', x: 678, y: 355, s: '$84g$', col: 'lime', al: 'r', px: 18, step: 0 }, { t: 'arrow', x1: 690, y1: 452, x2: 750, y2: 452, col: 'lime', step: 1 }, { t: 'text', x: 720, y: 476, s: '$\\mu N$', col: 'lime', al: 'c', px: 18, step: 1 } ],
          steps: [
            { s: '$N = (12+72)g = 84g$', why: 'upright: the smooth wall holds nothing up', n: 'Upright first. The smooth wall holds nothing up, so the floor carries it all: eighty four g.' },
            { s: '$S = \\mu N = 29.4g$', why: 'level, about to slip', n: 'Level: at the limit, friction is mu N, and the wall pushes back with exactly that. Twenty nine point four g.' },
            { s: '$S(6\\sin65^\\circ) = (12g\\cdot3 + 72g\\,x)\\cos65^\\circ$', why: 'moments about the foot: two forces vanish', n: 'Moments about the foot, because two of the forces act there and drop out. The wall on one side, the two weights on the other.' },
            { s: '$x = 4.75\\,\\text{m}$', why: '$29.4\\times6\\tan65^\\circ = 36 + 72x$', n: 'The g cancels, and x is four point seven five metres. About four fifths of the way. Painters, take note.' } ] },
        { k: 'tip', warn: true, h: 'Four unknowns, three equations', wrong: 'The wall is rough too, so its friction is $\\mu_2N_2$.', strikeAt: 3,
          p: 'Two rough ends: four unknown forces. A flat body gives three equations. You may write $f = \\mu N$ only if that end is about to slip. Otherwise the friction at the wall is not fixed by statics.',
          n: "Now make the wall rough as well. That's four unknown forces, and you only ever have three equations. People patch the hole by writing friction at the wall equals mu N. Only if it's about to slip! Otherwise nobody can tell you that friction. It depends on how you leaned the ladder there. So look for the words, about to slip." },
        { k: 'q', q: 'The floor is perfectly smooth, like wet ice, but the wall is very rough. At which angles can a uniform ladder stand?',
          qn: 'Swap them over. The floor is perfectly smooth, and the wall is very rough. At which angles can a uniform ladder stand?',
          o: ['Any steep angle', 'None, short of upright', 'Only at $45^\\circ$', 'Any, if the wall is rough enough'], c: 1, a: 'None, short of upright',
          w: ['No level force at the floor, so the wall cannot push either', 'No push from the wall means no friction from the wall', 'Then nothing balances the moment of the weight about the foot'],
          an: "None. With no level force at the floor, the wall can't push back, or the ladder would shoot sideways. No push, so no friction either, however rough it is. That's why people stand on the bottom of a ladder." } ] },

      { t: 'Take it apart', sub: 'Hinges, one body at a time', s: [
        { k: 'draw', h: 'What stops it doing the splits?',
          n: "A stepladder on a smooth floor, with somebody on top. The feet want to slide apart. A cord between the legs stops them. Take the whole thing first. Each foot carries half the weight. Lovely, but the cord hasn't appeared, because it's inside. So take it apart. Keep one leg. Take moments about the hinge, and whatever the hinge is doing, it drops out. The floor turns the leg one way, and the cord turns it back.",
          items: [
            { t: 'line', x1: 90, y1: 500, x2: 540, y2: 500, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 315, y1: 170, x2: 195, y2: 500, col: 'blue', w: 7, at: 0 }, { t: 'line', x1: 315, y1: 170, x2: 435, y2: 500, col: 'blue', w: 7, at: 0 }, { t: 'art', x: 315, y: 136, paths: MAN, at: 0 },
            { t: 'arrow', x1: 185, y1: 522, x2: '140-12*sin(3*t)', y2: 522, col: 'rose', at: 1 }, { t: 'arrow', x1: 445, y1: 522, x2: '490+12*sin(3*t)', y2: 522, col: 'rose', at: 1 },
            { t: 'line', x1: 235, y1: 390, x2: 395, y2: 390, col: 'gold', w: 4, at: 2 },
            { t: 'arrow', x1: 195, y1: 496, x2: 195, y2: 410, col: 'lime', at: 4 }, { t: 'text', x: 182, y: 420, s: '$\\tfrac12W$', col: 'lime', al: 'r', at: 4 }, { t: 'arrow', x1: 435, y1: 496, x2: 435, y2: 410, col: 'lime', at: 4 }, { t: 'text', x: 448, y: 420, s: '$\\tfrac12W$', col: 'lime', at: 4 },
            { t: 'line', x1: 800, y1: 170, x2: 680, y2: 500, col: 'blue', w: 7, at: 7 }, { t: 'circle', x: 800, y: 170, r: 10, fill: 'violet', col: 'violet', at: 8 }, { t: 'text', x: 820, y: 165, s: 'hinge', col: 'violet', px: 19, at: 8 },
            { t: 'arrow', x1: 680, y1: 500, x2: 680, y2: 400, col: 'lime', w: 4, at: 9 }, { t: 'text', x: 668, y: 405, s: '$\\tfrac12W$', col: 'lime', al: 'r', at: 9 }, { t: 'arrow', x1: 720, y1: 390, x2: 810, y2: 390, col: 'gold', w: 4, at: 9.5 }, { t: 'text', x: 820, y: 390, s: '$T$', col: 'gold', at: 9.5 },
            { t: 'line', x1: 800, y1: 185, x2: 800, y2: 385, col: 'dim', dash: [5, 6], w: 1.6, at: 9.5 }, { t: 'text', x: 814, y: 290, s: '$\\tfrac23L\\sin\\theta$', col: 'dim', px: 18, at: 9.5 }, { t: 'brace', x1: 680, y1: 520, x2: 800, y2: 520, at: 9 }, { t: 'text', x: 815, y: 518, s: '$L\\cos\\theta$', col: 'dim', px: 18, at: 9 } ] },
        { k: 'calc', h: 'The cord in a stepladder', q: 'A light stepladder stands on a smooth floor with each leg, of length $L$, at $70^\\circ$ to it. A level cord joins the legs one third of the way up. A $70\\,\\text{kg}$ person sits on top. Find the tension in the cord.',
          qn: 'A light stepladder stands on a smooth floor, each leg at seventy degrees to it. A level cord joins the legs, one third of the way up. A seventy kilogram person sits on top. Find the tension in the cord.',
          fig: [ { t: 'line', x1: 590, y1: 460, x2: 920, y2: 460, col: 'ink', w: 4 }, { t: 'line', x1: 755, y1: 168, x2: 648.7, y2: 460, col: 'blue', w: 6 }, { t: 'line', x1: 755, y1: 168, x2: 861.3, y2: 460, col: 'blue', w: 6 }, { t: 'line', x1: 684.1, y1: 362.7, x2: 825.9, y2: 362.7, col: 'gold', w: 4 }, { t: 'text', x: 755, y: 342, s: '$T$', col: 'gold', al: 'c' }, { t: 'angle', x: 648.7, y: 460, r: 40, a0: 0, a1: 1.2217, col: 'violet' }, { t: 'text', x: 698, y: 438, s: '$70^\\circ$', col: 'violet', px: 17 },
            { t: 'arrow', x1: 755, y1: 168, x2: 755, y2: 245, col: 'rose' }, { t: 'text', x: 755, y: 263, s: '$70g$', col: 'rose', al: 'c', px: 18 }, { t: 'arrow', x1: 648.7, y1: 460, x2: 648.7, y2: 380, col: 'lime', step: 0 }, { t: 'text', x: 636, y: 385, s: '$N$', col: 'lime', al: 'r', step: 0 } ],
          steps: [
            { s: '$N = \\tfrac12(70)(9.81) = 343\\,\\text{N}$', why: 'whole ladder, by symmetry', n: 'Whole ladder: each foot carries half of seventy g, three hundred and forty three newtons.' },
            { s: '$N\\,L\\cos70^\\circ = T\\cdot\\tfrac23L\\sin70^\\circ$', why: 'one leg, moments about the hinge', n: 'One leg, about the hinge: N times L cos seventy, equals T times two thirds of L sine seventy. The cord is a third of the way up, so it is two thirds of the way down from the hinge.' },
            { s: '$T = \\dfrac{3N}{2\\tan70^\\circ} = 187\\,\\text{N}$', why: '$L$ has cancelled', n: 'L cancels, and the tension is one hundred and eighty seven newtons.' } ] },
        { k: 'q', q: 'The cord is moved down to the feet of the same stepladder. The tension in it becomes',
          qn: 'The cord is moved right down to the feet. What happens to the tension in it?',
          o: ['smaller', 'larger', 'no different', 'zero'], c: 0, a: 'Smaller',
          w: ['The moment needed about the hinge is the same', 'The cord now has the longest arm, $L\\sin\\theta$ in place of $\\tfrac23L\\sin\\theta$', 'Same moment, longer arm: $T$ falls to $125\\,\\text{N}$'],
          an: "Smaller. The cord has to supply the same moment about the hinge, and down there it has a longer arm." } ] },

      { t: 'Topple or slide', sub: 'Where the push can go', s: [
        { k: 'draw', h: 'A crate on a braking lorry',
          n: "A tall crate rides on a lorry, and the lorry brakes. Friction slows the crate down, and it acts at the bottom. So the floor's push has to lean back. And it must still point through the centre of mass, or the crate would turn. Brake harder, and it leans more, so the place where it acts creeps forward. Until it reaches the front edge. There's no more floor after that. Brake any harder, and over it goes.",
          items: [
            { t: 'rect', x: 180, y: 420, w: 420, h: 26, col: 'ink', fill: 'rgba(150,170,160,.25)', at: 0 }, { t: 'path', pts: [[600, 446], [600, 320], [670, 320], [720, 380], [720, 446]], close: true, col: 'ink', w: 3, at: 0 }, ...[260, 520, 670].map(x => ({ t: 'circle', x, y: 462, r: 24, col: 'ink', fill: 'rgba(20,40,34,1)', w: 4, at: 0 })),
            { t: 'line', x1: 60, y1: 487, x2: 900, y2: 487, col: 'dim', w: 2, at: 0 }, { t: 'flow', pts: [[900, 505], [170, 505]], speed: 90, n: 12, col: 'dim', at: 0 },
            { t: 'art', x: 440, y: 420, paths: CRATE, at: 0, until: 7 }, { t: 'art', x: 440, y: 420, rot: '72*(1-exp(-0.16*t*t))', paths: CRATE, at: 7 },
            { t: 'arrow', x1: 860, y1: 250, x2: 770, y2: 250, col: 'lime', w: 4, at: 1 }, { t: 'text', x: 815, y: 224, s: 'acceleration $a$', col: 'lime', al: 'c', px: 18, at: 1 },
            { t: 'arrow', x1: 400, y1: 320, x2: 400, y2: 395, col: 'rose', at: 2, until: 7 }, { t: 'text', x: 350, y: 385, s: '$mg$', col: 'rose', al: 'r', px: 18, at: 2, until: 7 },
            { t: 'arrow', x1: '400+40*(1-exp(-0.3*t))', y1: 420, x2: '400-8*(1-exp(-0.3*t))', y2: 300, col: 'gold', w: 4.5, at: 2, until: 7, dur: .4 }, { t: 'text', x: 452, y: 288, s: 'total push of the floor', col: 'gold', px: 18, at: 3, until: 7 },
            { t: 'circle', x: 440, y: 420, r: 11, col: 'red', w: 3, at: 5, until: 7 }, { t: 'text', x: 190, y: 190, s: 'topples: $a = \\dfrac{gb}{h}$', col: 'gold', al: 'c', px: 24, at: 7 }, { t: 'text', x: 190, y: 260, s: 'slides: $a = \\mu g$', al: 'c', px: 24, at: 7.5 } ] },
        { k: 'q', q: 'A uniform crate is $0.60\\,\\text{m}$ wide and $1.5\\,\\text{m}$ high, and $\\mu = 0.50$. As the lorry brakes harder and harder, what happens first?',
          qn: 'A uniform crate is zero point six metres wide and one point five metres high, and mu is zero point five. The lorry brakes harder and harder. What happens first?',
          o: ['It slides, at $0.40g$', 'It slides, at $0.50g$', 'It topples, at $0.50g$', 'It topples, at $0.40g$'], c: 3, a: 'It topples, at $0.40g$',
          w: ['Topples at $gb/h = (0.60/1.5)g = 0.40g$', 'Slides at $\\mu g = 0.50g$', 'The smaller limit is reached first'],
          an: "It topples, at zero point four g. Width over height is zero point four. Sliding needs zero point five. It's a race between two limits, and the smaller one wins. So work out both, every time." } ] },

      { t: 'Bricks in the air', sub: 'Further than you think', s: [
        { k: 'draw', h: 'Reaching past the edge',
          n: "Three bricks at the edge of a table. How far out can they reach? Work from the top. The top brick can stick out by half its length. Those two together can stick out by a quarter. And all three by a sixth. Add them up: eleven twelfths of a brick. So close. Most people stop there. But nobody said one brick on each layer.",
          items: [
            { t: 'path', pts: [[60, 420], [400, 420], [400, 525]], col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 400, y1: 130, x2: 400, y2: 420, col: 'dim', dash: [6, 7], w: 1.8, at: 0 },
            { t: 'art', x: 160, y: 420, paths: box(240, 54, 'blue'), at: 0, until: 5 }, { t: 'art', x: '160+40*(1-exp(-2*t))', y: 420, paths: box(240, 54, 'blue'), at: 5 },
            { t: 'art', x: 160, y: 366, paths: box(240, 54, 'blue'), at: 0, until: 4 }, { t: 'art', x: '160+60*(1-exp(-2*t))', y: 366, paths: box(240, 54, 'blue'), at: 4, until: 5 }, { t: 'art', x: '220+40*(1-exp(-2*t))', y: 366, paths: box(240, 54, 'blue'), at: 5 },
            { t: 'art', x: 160, y: 312, paths: box(240, 54, 'gold'), at: 0, until: 3 }, { t: 'art', x: '160+120*(1-exp(-2*t))', y: 312, paths: box(240, 54, 'gold'), at: 3, until: 4 }, { t: 'art', x: '280+60*(1-exp(-2*t))', y: 312, paths: box(240, 54, 'gold'), at: 4, until: 5 }, { t: 'art', x: '340+40*(1-exp(-2*t))', y: 312, paths: box(240, 54, 'gold'), at: 5 },
            { t: 'brace', x1: 400, y1: 448, x2: 620, y2: 448, col: 'gold', at: 6 }, { t: 'text', x: 510, y: 480, s: '$\\tfrac{11}{12}$ of a brick', col: 'gold', al: 'c', at: 6 },
            { t: 'text', x: 790, y: 180, s: '$\\tfrac12L$', px: 24, al: 'c', at: 3 }, { t: 'text', x: 790, y: 236, s: '$+\\;\\tfrac14L$', px: 24, al: 'c', at: 4 }, { t: 'text', x: 790, y: 292, s: '$+\\;\\tfrac16L$', px: 24, al: 'c', at: 5 }, { t: 'line', x1: 740, y1: 328, x2: 840, y2: 328, col: 'ink', w: 2, at: 6 }, { t: 'text', x: 790, y: 368, s: '$\\tfrac{11}{12}L$', px: 26, col: 'gold', al: 'c', at: 6 } ] },
        { k: 'draw', h: 'Use one as a counterweight',
          n: "Put the first brick half on the table and half off. It's just balanced. Now put one on its outer half, with its middle right over the end. On its own, that would tip the lot. So put the third one on the inner half, to match. The two on top balance each other, and the outer one now reaches a whole brick past the edge. The one that goes backwards gets you further forward.",
          items: [
            { t: 'path', pts: [[60, 420], [420, 420], [420, 525]], col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 420, y1: 130, x2: 420, y2: 420, col: 'dim', dash: [6, 7], w: 1.8, at: 0 },
            { t: 'art', x: '180+120*(1-exp(-2*t))', y: 420, paths: box(240, 54, 'blue'), at: 0 },
            { t: 'art', x: 421, y: '366-190*exp(-2.4*t)', paths: box(240, 54, 'gold'), at: 2 }, { t: 'line', x1: 540, y1: 290, x2: 540, y2: 420, col: 'rose', dash: [5, 5], w: 2, at: 2.6 },
            { t: 'art', x: 179, y: '366-190*exp(-2.4*t)', paths: box(240, 54, 'blue'), at: 4 }, { t: 'text', x: 300, y: 290, s: 'counterweight', col: 'blue', al: 'c', px: 19, at: 4.6 },
            { t: 'brace', x1: 420, y1: 448, x2: 660, y2: 448, col: 'gold', at: 5 }, { t: 'text', x: 540, y: 480, s: 'one whole brick', col: 'gold', al: 'c', at: 5 } ] } ] },

      { t: 'One hand holds a ship', sub: 'And how Round 1 wants it written', s: [
        { k: 'draw', h: 'Three turns round a post',
          n: "A ship pulls on a rope, and one sailor holds the other end. She isn't a giant. She's taken it three times round a post. Look at one tiny piece of rope. Its two ends don't pull quite in line, so they press it on the post. Pressed means friction. And the friction is in proportion to the tension that's there. So the tension grows by the same fraction with every degree of turn. That's exponential growth. With mu at a quarter, three turns multiply her pull by a hundred and eleven.",
          items: [
            { t: 'circle', x: 300, y: 310, r: 72, col: 'ink', fill: 'rgba(160,130,90,.35)', w: 3, at: 0 }, { t: 'path', pts: wind, col: 'gold', w: 5, at: 2, dur: 3 },
            { t: 'line', x1: 300, y1: 388, x2: 120, y2: 388, col: 'gold', w: 5, at: 0 }, { t: 'line', x1: 300, y1: 409, x2: 505, y2: 409, col: 'gold', w: 5, at: 0 },
            { t: 'arrow', x1: 120, y1: 388, x2: 66, y2: 388, col: 'rose', w: 4, at: 0 }, { t: 'text', x: 92, y: 360, s: 'sailor, $T_1$', col: 'rose', al: 'c', px: 19, at: 0 }, { t: 'arrow', x1: 440, y1: 409, x2: 540, y2: 409, col: 'rose', w: 8, at: 0 }, { t: 'text', x: 490, y: 442, s: 'ship, $T_2$', col: 'rose', al: 'c', px: 19, at: 0 },
            { t: 'circle', x: 300, y: 224, r: 18, col: 'lime', w: 3, at: 3 }, { t: 'text', x: 300, y: 186, s: 'one tiny piece: pressed on, so it grips', col: 'lime', al: 'c', px: 18, at: 4 },
            { t: 'graph', x: 640, y: 170, w: 270, h: 260, xr: [0, 3.1], yr: [0, 120], fns: [{ f: 'exp(0.25*2*pi*x)', col: 'gold' }], xt: [[1, '1'], [2, '2'], [3, '3']], yt: [[50, '50'], [100, '100']], at: 7, trace: { f: 0, x: '3*(1-exp(-0.5*t))' } }, { t: 'text', x: 775, y: 470, s: 'turns round the post', al: 'c', px: 18, at: 7 }, { t: 'text', x: 650, y: 146, s: '$T_2/T_1$', col: 'gold', px: 20, at: 7 }, { t: 'text', x: 300, y: 500, s: '$T_2 = T_1e^{\\mu\\phi}$', col: 'gold', al: 'c', px: 30, at: 8 } ] },
        { k: 'tip', oly: true, h: 'Why it is exponential',
          p: 'A piece of rope that covers a small angle $\\delta\\phi$ is pressed on the post by $N = T\\,\\delta\\phi$. About to slip: $\\delta T = \\mu N = \\mu T\\,\\delta\\phi$. So $\\dfrac{dT}{d\\phi} = \\mu T$ and $T_2 = T_1e^{\\mu\\phi}$, with $\\phi$ in radians. The thickness of the post does not matter.',
          n: "On paper: the two tensions press a small piece on the post with T times delta phi. Friction is mu times that, and it's what the tension gains. So d T by d phi is mu T, and anything that grows in proportion to itself is an exponential. Keep phi in radians. And notice, a fat post is no better than a thin one." },
        { k: 'q', q: 'With two turns round a post, a pull of $100\\,\\text{N}$ can just hold $2000\\,\\text{N}$. With four turns the same pull can hold',
          qn: 'With two turns round a post, a pull of one hundred newtons just holds two thousand. What can the same pull hold with four turns?',
          o: ['$4000\\,\\text{N}$', '$40\\,000\\,\\text{N}$', '$8000\\,\\text{N}$', '$400\\,000\\,\\text{N}$'], c: 1, a: '$40\\,000\\,\\text{N}$',
          w: ['Two turns multiply by $20$', 'Two more multiply by $20$ again: $20^2 = 400$', '$4000\\,\\text{N}$ adds the friction up instead of multiplying'],
          an: "Forty thousand newtons. Two turns multiply by twenty, so two more multiply by twenty again. That's four hundred times her pull. If you said four thousand, you doubled. Double the angle and an exponential squares." },
        { k: 'tip', h: 'Round 1: say why you chose the point', p: 'Write "moments about the foot, where two unknown forces act". Write "about to slip, so $f = \\mu N$". Then test your answer: a ladder at $90^\\circ$ should need no friction.',
          n: "For Round one: the marks go to the diagram, the point you choose, and the equations. So say why you chose that point, and say when something is about to slip. Then test your formula on a case you know. An upright ladder should need no friction. If yours does, go back." },
        { k: 'xq', ctx: 'A uniform pole, $3.0\\,\\text{m}$ long and of mass $20\\,\\text{kg}$, is hinged to the ground and held at $60^\\circ$ to it by a level rope from its top. The rope makes half a turn round a fixed post ($\\mu = 0.30$), and a student holds the end. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: 'A question in the style of Round one. A uniform pole, three metres long, with a mass of twenty kilograms, is hinged to the ground. A level rope from its top holds it at sixty degrees to the ground. The rope goes half a turn round a rough post, mu zero point three, and a student holds the end.',
          fig: [ { t: 'line', x1: 590, y1: 522, x2: 920, y2: 522, col: 'ink', w: 3 }, { t: 'line', x1: 760, y1: 522, x2: 682, y2: 387, col: 'blue', w: 6 }, { t: 'circle', x: 760, y: 522, r: 6, fill: 'ink' }, { t: 'line', x1: 682, y1: 387, x2: 860, y2: 387, col: 'gold', w: 3 }, { t: 'circle', x: 860, y: 407, r: 18, col: 'ink', w: 3 }, { t: 'path', pts: Array.from({ length: 21 }, (_, i) => [f1(860 + 20 * Math.sin(i * PI / 20)), f1(407 - 20 * Math.cos(i * PI / 20))]), col: 'gold', w: 3 }, { t: 'arrow', x1: 860, y1: 427, x2: 775, y2: 427, col: 'gold', w: 3 }, { t: 'arrow', x1: 721, y1: 454.5, x2: 721, y2: 502, col: 'rose' }, { t: 'text', x: 709, y: 492, s: '$mg$', col: 'rose', al: 'r', px: 17 } ],
          parts: [
            { q: 'Find the tension in the level part of the rope.', qn: 'First, the tension in the level part of the rope.', m: 3,
              a: ['M1 Moments about the hinge, where the unknown hinge force acts', 'M1 $T\\,L\\sin60^\\circ = mg\\cdot\\tfrac12L\\cos60^\\circ$', 'A1 $T = \\dfrac{196.2}{2\\tan60^\\circ} = 56.6\\,\\text{N}$'],
              an: 'Moments about the hinge, and say why. T times the height, equals the weight times half the distance along the ground. That gives fifty six point six newtons.' },
            { q: 'Find the size and direction of the force from the hinge.', qn: 'Next, the force from the hinge, size and direction.', m: 3,
              a: ['M1 Level part $56.6\\,\\text{N}$, upright part $196.2\\,\\text{N}$', 'A1 Size $\\sqrt{56.6^2+196.2^2} = 204\\,\\text{N}$', 'A1 $73.9^\\circ$ above the ground, away from the rope'], w: 'It does not act along the pole, which is at $60^\\circ$.',
              an: "The hinge balances the rope sideways and the weight upwards. Two hundred and four newtons, at seventy four degrees to the ground. That's steeper than the pole. Forces at a hinge don't have to follow the rod." },
            { q: 'What is the least pull the student needs?', qn: 'Last, the least pull the student needs.', m: 3,
              a: ['M1 About to slip: $T = T_1e^{\\mu\\phi}$', 'M1 $\\phi = \\pi$, so $e^{0.30\\pi} = 2.57$', 'A1 $T_1 = 56.6/2.57 = 22.1\\,\\text{N}$'],
              an: 'Half a turn is pi radians, and e to the zero point three pi is two point five seven. So the student needs only twenty two newtons. A couple of bags of sugar.' } ] },
        { k: 'sum', p: ['Ropes: $T\\sin\\theta = \\tfrac12W$, and $T\\cos\\theta$ is the same everywhere', 'Three forces at rest meet at one point, and each contact push stays in its cone', 'Four unknowns need the words "about to slip"', 'Hinges: whole first, then one body, moments about the hinge', 'Topple or slide: find both limits; the smaller wins', 'Rope round a post: $T_2 = T_1e^{\\mu\\phi}$'],
          n: "So, back to the mud. You pushed sideways, where the rope has almost nothing to push back with, and it had to answer with an enormous pull. Draw the lines. See where they meet. Check the push stays inside its cone, and inside the base. Most of statics is over before the algebra starts. And next time someone says, hold the top of the ladder, you'll know which end to hold." } ] },
    ],
  });
})();
