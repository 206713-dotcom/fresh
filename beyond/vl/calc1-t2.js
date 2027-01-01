// Calculus 1, topic 2: Continuity. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the function gold, the height asked for lime, coming from the left blue, from the right rose, the value (the dot) violet.
(function () {
  // a plot box: numbers to pixels (X, Y), and expressions in t to pixels (sx, sy)
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, sx: e => `(${x}+${kx}*((${e})-(${xr[0]})))`, sy: e => `(${y + h}-${ky}*((${e})-(${yr[0]})))`, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const curve = (b, f, a, c, o, n) => Object.assign({ t: 'path', pts: Array.from({ length: (n || 120) + 1 }, (_, i) => { const x = a + (c - a) * i / (n || 120); return [b.X(x), b.Y(f(x))]; }), col: 'gold', w: 3.4 }, o);
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 2.4, hs: 0.01 }, o);   // a line whose ends may move
  const dash = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 1.8, dash: [7, 6] }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 19 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const hole = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: 'bg1', col, w: 2.6 }, o);
  // a smooth 0 to 1 between a and a + d seconds; `again` starts over every p seconds
  const go = (a, d, v) => { const u = `((${v || 't'}-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const again = p => `(t-${p}*floor(t/${p}))`;


  // temperature round the equator (radians), made up but smooth; the difference between opposite places is then worked out
  const T = x => 26 + 3 * Math.cos(x) + 1.5 * Math.sin(x) + 1.1 * Math.sin(2 * x) + 0.7 * Math.sin(3 * x), Ts = e => `(26+3*cos(${e})+1.5*sin(${e})+1.1*sin(2*(${e}))+0.7*sin(3*(${e})))`;
  const d = x => T(x) - T(x + Math.PI), ds = e => `(6*cos(${e})+3*sin(${e})+1.4*sin(3*(${e})))`;
  let lo = 0, hi = Math.PI; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (d(m) > 0) lo = m; else hi = m; } const EQ = lo;
  const warm = box(450, 130, 440, 340, [0, 2 * Math.PI], [20, 32]), PI5 = Math.PI.toFixed(6), TURNS = [[`(${PI5}*${go(0.3, 5)})`, 6, 7], [`(${PI5}-${(Math.PI - EQ).toFixed(5)}*${go(0.1, 2.2)})`, 7, undefined]], EX = 210, EY = 325, ER = 130;
  const door = box(100, 120, 480, 370, [0, 4], [0, 4]), walk = x => 2 + Math.sin(x), HA = walk(2);
  const slide = box(150, 115, 600, 385, [-1, 3], [-1, 6.5]), K = `(2*${go(0.2, 5)})`;
  const par = Array.from({ length: 41 }, (_, i) => { const x = -1 + 2 * i / 40; return `${i ? 'L' : 'M'}${(slide.X(x) - slide.X(0)).toFixed(1)} ${(slide.Y(x * x) - slide.Y(0)).toFixed(1)}`; }).join(' ');
  const fix = box(590, 130, 320, 330, [-0.8, 4.4], [-1, 15.5]);
  const m1 = box(80, 130, 360, 330, [0, 4], [0, 4]), m2 = box(540, 130, 360, 330, [0, 4], [0, 4]), bump = x => 3.4 - 0.45 * (x - 1.4) * (x - 1.4);
  const rat = box(585, 130, 325, 340, [-7, 6], [-6, 8]), r = x => (x + 3) / (x + 2);
  const tho = box(110, 120, 720, 350, [0, 1], [0, 0.55]), gcd = (a, b) => b ? gcd(b, a % b) : a;
  const thoD = []; for (let q = 2; q <= 30; q++) for (let p = 1; p < q; p++) if (gcd(p, q) === 1) thoD.push(`M${(tho.X(p / q) - 3.2).toFixed(1)} ${(tho.Y(1 / q) - 100).toFixed(1)}a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0`);
  const ivt = box(90, 130, 470, 350, [0, 5], [0, 5.5]), up = x => 1 + 0.9 * x + 0.8 * Math.sin(x), C = '(2.5+2.1*sin(0.8*t))', jmp = box(660, 190, 240, 290, [0, 4], [0, 5.5]);
  const dif = box(120, 120, 720, 380, [0, Math.PI], [-8, 8]);
  const bi = box(100, 115, 760, 270, [0.9, 2.1], [-1.6, 5.6]), cub = x => x * x * x - x - 1;
  const lnb = box(590, 140, 320, 320, [0.3, 4.4], [-2, 4]);
  const e1 = box(80, 130, 380, 330, [0, 5], [0, 4.5]), hill = x => 2.2 + 1.1 * Math.sin(1.5 * x) + 0.12 * x, e2 = box(560, 130, 330, 330, [0, 1.15], [0, 1.15]);
  const TOP = 1.0957, LOW = 3.0931;   // where the hill is highest and lowest on [0.4, 4.6]

  BVL.add('calc1-t2', {
    title: 'Continuity',
    intro: 'Two opposite places on the equator have exactly the same temperature, right now. This lesson shows why: what an unbroken function is, the four ways it can break, and the theorem that says it can never skip a value.',
    chapters: [
      { t: 'Half a world apart', sub: 'A fact nobody had to measure', s: [
        { k: 'draw', h: 'Two places, one temperature',
          n: "Right now, two places on the equator, exactly opposite each other, have the same temperature. Not nearly the same. Exactly. Nobody measured it, and nobody needs to. Turn a line through the centre of the Earth, and watch the temperature at its two ends. One starts out warmer. Turn the line half way round, and the ends have swapped, so now it's the cooler one. So somewhere in between, they matched. Obvious? Today you'll find out what it rests on.",
          items: [
            { t: 'circle', x: EX, y: EY, r: ER, col: 'blue', fill: 'rgba(140,200,255,.10)', at: 0 }, say(EX, EY + ER + 32, 'the equator, from above', { al: 'c', col: 'dim', at: 0 }),
            warm.ax({ at: 4 }), say(warm.X(Math.PI), 490, 'round the equator, $0^\\circ$ to $360^\\circ$', { al: 'c', col: 'dim', at: 4 }), say(464, 118, 'temperature', { col: 'dim', at: 4 }),
            curve(warm, T, 0, 2 * Math.PI, { at: 4, dur: 1.6 }),
            seg(EX + ER, EY, EX - ER, EY, 'dim', { at: 4, until: 6 }), dot(EX + ER, EY, 'rose', { r: 10, at: 5, until: 6 }), dot(EX - ER, EY, 'blue', { r: 10, at: 5, until: 6 }),
            dot(warm.X(0), warm.Y(T(0)), 'rose', { r: 10, at: 5, until: 6 }), dot(warm.X(Math.PI), warm.Y(T(Math.PI)), 'blue', { r: 10, at: 5, until: 6 }),
            // first right round to the other side, then back to the place where they match
            ...TURNS.flatMap(([u, at, until]) => [
              seg(`${EX}+${ER}*cos(${u})`, `${EY}-${ER}*sin(${u})`, `${EX}-${ER}*cos(${u})`, `${EY}+${ER}*sin(${u})`, 'dim', { at, until, dur: 0.01 }),
              ...[[1, 'rose'], [-1, 'blue']].map(([q, col]) => ({ t: 'mover', x: `${EX}+(${q * ER})*cos(${u})`, y: `${EY}-(${q * ER})*sin(${u})`, r: 10, col, at, until, dur: 0.01 })),
              { t: 'mover', x: warm.sx(u), y: warm.sy(Ts(u)), r: 10, col: 'rose', at, until, dur: 0.01 }, { t: 'mover', x: warm.sx(`${u}+${PI5}`), y: warm.sy(Ts(`${u}+${PI5}`)), r: 10, col: 'blue', at, until, dur: 0.01 }]),
            dash(warm.X(0), warm.Y(T(EQ)), warm.X(2 * Math.PI), warm.Y(T(EQ)), 'lime', { at: 7.4 }), say(warm.X(3.3), warm.Y(T(EQ)) - 22, 'the same', { col: 'lime', px: 22, al: 'c', at: 7.6 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3],
          p: ['Say exactly when a function is unbroken at a point', 'Sort every kind of break, and mend the ones that can be mended', 'Prove an equation has a solution without solving it', 'Hunt that solution down, and prove the equator fact'],
          n: "One word: continuous. First we pin down what it means. Then the ways it goes wrong. Then the theorem, which proves that equations have answers, even when you can't find them. And then we'll find them anyway." },
      ] },

      { t: 'Unbroken', sub: 'One line, three demands', s: [
        { k: 'draw', h: 'You get where you were going',
          n: "When is a curve unbroken at a point? Walk in from the left, and you're heading for some height. Walk in from the right, and you're heading for one too. Now ask for three things. Those heights agree, so there is a limit. There is a dot, so there is a value. And the dot sits just where you were heading. Lose any one of them, and the curve is broken there.",
          items: [
            door.ax({ at: 0 }), say(600, door.Y(0), '$x$', { col: 'dim', at: 0 }), say(86, 114, '$y$', { col: 'dim', al: 'r', at: 0 }),
            curve(door, walk, 0, 1.93, { at: 0 }), curve(door, walk, 2.07, 4, { at: 0 }), hole(door.X(2), door.Y(HA), 'gold', { at: 0.5, r: 9 }), say(door.X(2), door.Y(0) + 20, '$a$', { al: 'c', px: 21, at: 0.5 }),
            { t: 'mover', x: door.sx(`0.1+1.82*${go(0, 2.4, again(3.6))}`), y: door.sy(`2+sin(0.1+1.82*${go(0, 2.4, again(3.6))})`), r: 9, col: 'blue', at: 1 }, { t: 'mover', x: door.sx(`3.9-1.82*${go(0, 2.4, again(3.6))}`), y: door.sy(`2+sin(3.9-1.82*${go(0, 2.4, again(3.6))})`), r: 9, col: 'rose', at: 2 },
            dash(door.X(0), door.Y(HA), door.X(4), door.Y(HA), 'lime', { at: 4 }), say(630, 200, '1. the limit exists', { px: 23, col: 'lime', at: 4 }),
            dot(door.X(2), door.Y(0.9), 'violet', { r: 10, at: 5, until: 6 }), say(630, 275, '2. $f(a)$ exists', { px: 23, col: 'violet', at: 5 }),
            { t: 'mover', x: door.X(2), y: door.sy(`0.9+${(HA - 0.9).toFixed(4)}*${go(0.1, 1.4)}`), r: 10, col: 'violet', at: 6, dur: 0.01 }, say(630, 350, '3. they are equal', { px: 23, at: 6 }) ] },
        { k: 'def', term: 'Continuous at $a$', text: '$\\displaystyle\\lim_{x\\to a}f(x)=f(a)$. In full: for every $\\varepsilon>0$ there is a $\\delta>0$ so that $ {|x-a|<\\delta}$ gives $ {|f(x)-f(a)|<\\varepsilon}$.',
          n: 'In symbols it fits on one line. The limit at a equals f of a. Or in epsilons: keep x within delta of a, and f of x stays within epsilon of f of a. Small nudge in, small change out. At the end of an interval, you only check from the side you can stand on.' },
        { k: 'draw', h: 'Turning the dial until it joins',
          n: 'Here is how this turns up in questions. A function in two pieces: x squared plus k up to one, then five minus k x from one on. The only place to worry about is the join. With k at nought, there is a gap. Turn k up. The left piece rises and the right piece tips down. They meet when one plus k equals five minus k. So k is two, and both arrive at three.',
          items: [
            slide.ax({ at: 1 }), say(780, slide.Y(0), '$x$', { col: 'dim', at: 1 }), say(slide.X(0) - 14, 110, '$y$', { col: 'dim', al: 'r', at: 1 }), dash(slide.X(1), slide.Y(-1), slide.X(1), slide.Y(6.5), 'dim', { at: 2 }), say(slide.X(1) + 10, slide.Y(-0.45), '$x=1$', { at: 2 }),
            say(165, 190, '$x^2+k$', { col: 'blue', px: 25, at: 1 }), say(690, 142, '$5-kx$', { col: 'rose', px: 25, at: 1.5 }),
            { t: 'art', x: slide.X(0), y: slide.Y(0), paths: [{ d: par, col: 'blue', w: 3.6 }], at: 1, until: 4 }, dot(slide.X(1), slide.Y(1), 'blue', { at: 2, until: 4 }),
            seg(slide.X(1), slide.Y(5), slide.X(3), slide.Y(5), 'rose', { w: 3.6, at: 1.5, until: 4 }), dot(slide.X(1), slide.Y(5), 'rose', { at: 2, until: 4 }), { t: 'brace', x1: slide.X(1) + 16, y1: slide.Y(1.1), x2: slide.X(1) + 16, y2: slide.Y(4.9), col: 'lime', at: 3, until: 4 }, say(slide.X(1) + 30, slide.Y(3), 'gap', { col: 'lime', px: 22, at: 3, until: 4 }),
            { t: 'art', x: slide.X(0), y: slide.sy(K), paths: [{ d: par, col: 'blue', w: 3.6, len: 5000 }], at: 4, dur: 0.01 }, { t: 'mover', x: slide.X(1), y: slide.sy(`1+${K}`), r: 7, col: 'blue', at: 4, dur: 0.01 },
            seg(slide.X(1), slide.sy(`5-${K}`), slide.X(3), slide.sy(`5-3*${K}`), 'rose', { w: 3.6, at: 4, dur: 0.01 }), { t: 'mover', x: slide.X(1), y: slide.sy(`5-${K}`), r: 7, col: 'rose', at: 4, dur: 0.01 },
            say(690, 285, '$1+k=5-k$', { px: 23, at: 6 }), say(690, 335, '$k=2$', { px: 27, col: 'lime', at: 7 }) ] },
        { k: 'calc', h: 'Two joins, two constants', q: 'Find $a$ and $b$ so that $f$ is continuous: $f(x)=ax+1$ for $x<1$, $\\;x^2+b$ for $1\\le x\\le3$, $\\;4ax-2$ for $x>3$.', qn: 'Find a and b so that f is continuous. f is a x plus one, below one. It is x squared plus b, from one to three. And it is four a x minus two, above three.',
          fig: [fix.ax({}), say(925, fix.Y(0) - 16, '$x$', { al: 'r', col: 'dim' }), say(600, 104, '$ax+1$', { al: 'c', col: 'blue' }), say(fix.X(2), 104, '$x^2+b$', { al: 'c', col: 'gold' }), say(fix.X(3.9), 104, '$4ax-2$', { al: 'c', col: 'rose' }), say(fix.X(0) + 12, 146, '$y$', { col: 'dim' }), ...[1, 3].map(v => dash(fix.X(v), fix.Y(0), fix.X(v), fix.Y(15), 'dim', { w: 1.4 })), say(fix.X(1), fix.Y(0) + 20, '$1$', { al: 'c' }), say(fix.X(3), fix.Y(0) + 20, '$3$', { al: 'c' }),
            curve(fix, x => x + 1, -0.8, 1, { step: 3, col: 'blue' }), curve(fix, x => x * x + 1, 1, 3, { step: 3 }), curve(fix, x => 4 * x - 2, 3, 4.3, { step: 3, col: 'rose' }), dot(fix.X(1), fix.Y(2), 'lime', { step: 3, r: 6 }), dot(fix.X(3), fix.Y(10), 'lime', { step: 3, r: 6 })],
          steps: [
            { s: 'At $1$: $\\;a+1=1+b$, so $b=a$', why: 'left limit $=$ right limit $=$ value', n: 'Only the joins matter. At one, the left piece arrives at a plus one, and the middle starts at one plus b. So b equals a.' },
            { s: 'At $3$: $\\;9+b=12a-2$', why: 'put $x=3$ into both pieces', n: 'At three, the middle arrives at nine plus b, and the last piece starts from twelve a minus two.' },
            { s: '$9+a=12a-2\\;\\Rightarrow\\;a=1,\\ b=1$', why: 'two joins, two equations, two unknowns', n: 'Swap b for a. Eleven equals eleven a. So both are one.' },
            { s: 'Check: $2=2$ at $1$, and $10=10$ at $3$', why: 'always test both joins', n: 'Check it. Two meets two, and ten meets ten. Everywhere else is a polynomial, so you are done.' } ] },
        { k: 'tbl', h: 'What you get for free', rows: [['Function', 'Continuous'], ['polynomials, $\\sin x$, $\\cos x$, $e^x$, $|x|$', 'everywhere'], ['$\\sqrt x$, $\\;\\ln x$, $\\;\\tan x$', 'wherever they are defined'], ['$f+g$, $\\;fg$, $\\;f(g(x))$', 'wherever the parts are'], ['$f/g$', 'the same, except where $g=0$']], at: [0, 1, 2, 3, 4],
          n: 'You almost never check this from scratch. Polynomials, sine, cosine and e to the x are continuous everywhere. Roots, logs and tan are continuous wherever they exist. Add them, multiply them, put one inside another, and it stays continuous. Only division adds a worry: where the bottom is nought. And there is a bonus: a limit can walk straight inside a continuous function.' },
        { k: 'q', q: '$\\displaystyle\\lim_{x\\to0}\\sqrt{\\frac{\\sin4x}{x}}$ equals', qn: 'Find the limit, as x goes to nought, of root of, sine four x over x.',
          o: ['$1$', '$2$', '$4$', 'there is no limit'], c: 1, a: '$\\sqrt4=2$',
          w: ['Inside first: $\\dfrac{\\sin4x}{x}=4\\cdot\\dfrac{\\sin4x}{4x}\\to4$', '$\\sqrt{\\ }$ is continuous at $4$, so the limit goes inside: $\\sqrt4=2$', 'A forgot the $4$; C forgot the root; D stopped at $\\frac00$'],
          an: 'Two. Do the inside first: sine four x over x goes to four. The root is continuous at four, so take the root of that. Four forgets the root.' },
      ] },

      { t: 'How things break', sub: 'Four kinds, and one that can be mended', s: [
        { k: 'draw', h: 'Can one dot mend it?',
          n: 'When a curve is broken, ask: could moving one dot mend it? Here both sides agree, and the dot is just in the wrong place. Slide it up. Mended. That kind is called removable. Now this one. The left side wants the dot down here. The right side wants it up there. One dot cannot be in two places. That is a jump, and no value you choose will save it.',
          items: [
            m1.ax({ at: 0 }), m2.ax({ at: 0 }),
            curve(m1, bump, 0, 1.92, { at: 1 }), curve(m1, bump, 2.08, 4, { at: 1 }), hole(m1.X(2), m1.Y(bump(2)), 'gold', { r: 9, at: 1 }), dot(m1.X(2), m1.Y(1), 'violet', { r: 10, at: 1.5, until: 2 }),
            { t: 'mover', x: m1.X(2), y: m1.sy(`1+${(bump(2) - 1).toFixed(4)}*${go(0.1, 1.2)}`), r: 10, col: 'violet', at: 2, dur: 0.01 }, say(260, 490, 'removable', { al: 'c', px: 25, col: 'lime', at: 4 }),
            curve(m2, x => 0.9 + 0.25 * x, 0, 2, { at: 5, col: 'blue' }), curve(m2, x => 2.6 + 0.25 * (x - 2), 2, 4, { at: 5, col: 'rose' }), hole(m2.X(2), m2.Y(1.4), 'blue', { r: 9, at: 5.5 }), hole(m2.X(2), m2.Y(2.6), 'rose', { r: 9, at: 5.5 }),
            { t: 'mover', x: m2.X(2), y: m2.Y(1.4), r: 10, col: 'violet', at: 6, until: 7 }, { t: 'mover', x: m2.X(2), y: m2.sy(`2-0.6*cos(${(Math.PI / 1.4).toFixed(4)}*t)`), r: 10, col: 'violet', at: 7, dur: 0.01 }, say(720, 490, 'a jump', { al: 'c', px: 25, col: 'red', at: 9 }) ] },
        { k: 'draw', h: 'Sort it by its two sides',
          n: 'So always start with the two one-sided limits. Finite and equal: removable, unless the dot already fits, and then nothing was broken. Finite but different: a jump. One of them infinite: an infinite break, with a vertical asymptote. One of them never settling, like sine of one over x: that is called essential. And a nice fact. A function that only ever climbs can only break by jumping.',
          items: [
            { t: 'boxes', px: 20, list: [{ x: 480, y: 150, w: 470, h: 66, s: 'limits from left and right', col: 'gold', px: 21, at: 0 }, { x: 130, y: 300, w: 200, h: 78, s: 'finite and equal', col: 'lime', at: 1 }, { x: 363, y: 300, w: 200, h: 78, s: 'finite, different', col: 'blue', at: 2 }, { x: 597, y: 300, w: 200, h: 78, s: 'one is infinite', col: 'rose', at: 3 }, { x: 830, y: 300, w: 200, h: 78, s: 'one never settles', col: 'violet', at: 4 }],
              links: [{ a: 0, b: 1, at: 1 }, { a: 0, b: 2, at: 2 }, { a: 0, b: 3, at: 3 }, { a: 0, b: 4, at: 4 }], at: 0 },
            say(130, 375, 'removable', { al: 'c', px: 24, col: 'lime', at: 1 }), say(363, 375, 'jump', { al: 'c', px: 24, col: 'blue', at: 2 }), say(597, 375, 'infinite', { al: 'c', px: 24, col: 'rose', at: 3 }), say(830, 375, 'essential', { al: 'c', px: 24, col: 'violet', at: 4 }),
            say(130, 420, '$\\frac{x^2-1}{x-1}$ at $1$', { al: 'c', at: 1.3 }), say(363, 420, '$\\frac{|x|}{x}$ at $0$', { al: 'c', at: 2.3 }), say(597, 420, '$\\frac1x$ at $0$', { al: 'c', at: 3.3 }), say(830, 420, '$\\sin\\frac1x$ at $0$', { al: 'c', at: 4.3 }),
            say(480, 490, 'always climbing? then only jumps are possible', { al: 'c', px: 22, col: 'gold2', at: 6 }) ] },
        { k: 'calc', h: 'Every break of one fraction', q: 'Find and name every break of $f(x)=\\dfrac{x^2-9}{x^2-x-6}$.', qn: 'Find and name every break of x squared minus nine, over x squared minus x minus six.',
          fig: [rat.ax({}), say(925, rat.Y(0) + 20, '$x$', { al: 'r', col: 'dim' }), say(rat.X(0) + 12, 138, '$y$', { col: 'dim' }), curve(rat, r, -7, -2.143, {}), curve(rat, r, -1.857, 6, {}), hole(rat.X(3), rat.Y(1.2), 'lime', { step: 1, r: 8 }), say(rat.X(3), rat.Y(1.2) - 26, 'hole: $\\frac65$', { al: 'c', col: 'lime', step: 1 }), dash(rat.X(-2), rat.Y(-6), rat.X(-2), rat.Y(8), 'rose', { step: 2 }), say(rat.X(-2) - 10, rat.Y(7), '$x=-2$', { al: 'r', col: 'rose', step: 2 })],
          steps: [
            { s: '$f(x)=\\dfrac{(x-3)(x+3)}{(x-3)(x+2)}$', why: 'breaks can only be where the bottom is $0$: at $3$ and $-2$', n: 'Factorise both. The bottom is nought at three and at minus two, so those are the only suspects.' },
            { s: 'At $3$: $\\;f=\\dfrac{x+3}{x+2}\\to\\dfrac65$: removable', why: 'the factor $x-3$ cancels completely', n: 'At three, the factor cancels. The limit is six fifths, but there is no value. So it is removable. Set f of three to six fifths, and it is mended.' },
            { s: 'At $-2$: top $\\to1$, bottom $\\to0$: infinite', why: '$+\\infty$ from the right, $-\\infty$ from the left', n: 'At minus two, the factor stays. The top goes to one while the bottom goes to nought. It shoots up on the right and down on the left. Infinite.' } ] },
        { k: 'tip', warn: true, h: 'Not every nought is an asymptote', wrong: '"The bottom is $0$ at $x=3$, so $x=3$ is an asymptote."', strikeAt: 1, p: 'Cancel first. A factor that cancels completely leaves a hole. Only a factor still left on the bottom gives an asymptote.',
          n: 'Here is the mistake in that question: the bottom is nought, so it must be an asymptote. Cancel first. If the factor goes completely, all you have is a hole.' },
        { k: 'q', q: 'What kind of break does $\\dfrac{1}{1+2^{1/x}}$ have at $0$?', qn: 'What kind of break does one over, one plus two to the power one over x, have at nought?',
          o: ['removable', 'jump', 'infinite', 'essential'], c: 1, a: 'A jump, from $1$ down to $0$',
          w: ['$x\\to0^-$: $\\frac1x\\to-\\infty$, so $2^{1/x}\\to0$ and $f\\to1$', '$x\\to0^+$: $\\frac1x\\to+\\infty$, so $2^{1/x}\\to\\infty$ and $f\\to0$', '$\\frac1x$ blows up, but the whole thing stays between $0$ and $1$: not infinite'],
          an: 'A jump. From the left, one over x goes to minus infinity, two to that goes to nought, and you get one. From the right, the power is enormous, and you get nought. Something inside blows up, but f itself never leaves the gap between nought and one.' },
        { k: 'draw', h: 'Broken at every fraction',
          n: 'How bad can it get? Take a number between nought and one. If it is a fraction with bottom q, in lowest terms, go up one over q. If it is not a fraction, stay at nought. A half is highest, then the thirds, then the quarters. Now lower a level as far as you like. Only finitely many dots stay above it, so near any point, you can dodge them all. The limit is nought everywhere. So every fraction is a break, every one of them is removable, and in between, it is continuous.',
          items: [
            tho.ax({ at: 1 }), say(tho.X(0), 493, '$0$', { al: 'c', at: 1 }), say(tho.X(1), 493, '$1$', { al: 'c', at: 1 }), say(tho.X(0.5), 493, '$\\frac12$', { al: 'c', at: 4 }), say(tho.X(1 / 3), 493, '$\\frac13$', { al: 'c', at: 4.3 }), say(tho.X(2 / 3), 493, '$\\frac23$', { al: 'c', at: 4.3 }),
            say(640, 145, '$T\\!\\left(\\frac pq\\right)=\\frac1q$', { px: 25, col: 'gold', at: 2 }), say(640, 200, 'otherwise $T=0$', { px: 22, at: 3 }),
            { t: 'art', x: 0, y: 100, paths: [{ d: thoD.join(''), fill: 'gold' }], at: 3.5, dur: 2 },
            dot(tho.X(0.5), tho.Y(0.5), 'gold2', { r: 8, at: 4 }), ...[1 / 3, 2 / 3].map(x => dot(tho.X(x), tho.Y(1 / 3), 'gold2', { r: 7, at: 4.4 })), ...[1 / 4, 3 / 4].map(x => dot(tho.X(x), tho.Y(1 / 4), 'gold2', { r: 6, at: 4.8 })),
            seg(110, tho.sy(`0.45-0.34*${go(0, 4)}`), 830, tho.sy(`0.45-0.34*${go(0, 4)}`), 'lime', { at: 5, w: 3 }), { t: 'mover', x: 838, y: tho.sy(`0.45-0.34*${go(0, 4)}`), r: 6, col: 'lime', at: 5 }, say(850, tho.Y(0.11), 'level', { col: 'lime', at: 6 }) ] },
      ] },

      { t: 'It can never skip a value', sub: 'The Intermediate Value Theorem', s: [
        { k: 'draw', h: 'Any level in between',
          n: "Here's the theorem. A curve starts below this level, and ends above it. If it is unbroken, it has to cross. Slide the level anywhere you like between the two ends. There is always a crossing. There could be three, or five. Never none. Now look over here. This one has a jump, and the level slips straight through the gap. So continuous is not small print. It is the whole reason.",
          items: [
            ivt.ax({ at: 0 }), curve(ivt, up, 0, 5, { at: 1, dur: 1.6 }), dot(ivt.X(0), ivt.Y(1), 'blue', { at: 1 }), dot(ivt.X(5), ivt.Y(up(5)), 'rose', { at: 1.6 }), say(ivt.X(0) + 14, ivt.Y(0.6), '$f(a)$', { col: 'blue', px: 21, at: 1 }), say(ivt.X(5) - 8, ivt.Y(up(5)) - 24, '$f(b)$', { col: 'rose', px: 21, al: 'c', at: 1.6 }), say(ivt.X(5), 500, '$b$', { al: 'c', at: 1 }), say(ivt.X(0), 500, '$a$', { al: 'c', at: 1 }),
            seg(90, ivt.Y(up(2.5)), 560, ivt.Y(up(2.5)), 'lime', { at: 0.6, until: 3, w: 3 }), dot(ivt.X(2.5), ivt.Y(up(2.5)), 'violet', { r: 9, at: 2, until: 3 }),
            seg(90, ivt.sy(`1+0.9*${C}+0.8*sin(${C})`), 560, ivt.sy(`1+0.9*${C}+0.8*sin(${C})`), 'lime', { at: 3, dur: 0.01, w: 3 }), { t: 'mover', x: ivt.sx(C), y: ivt.sy(`1+0.9*${C}+0.8*sin(${C})`), r: 9, col: 'violet', at: 3, dur: 0.01 }, seg(ivt.sx(C), ivt.sy(`1+0.9*${C}+0.8*sin(${C})`), ivt.sx(C), ivt.Y(0), 'violet', { at: 3, dur: 0.01, w: 1.6 }),
            jmp.ax({ at: 7 }), curve(jmp, x => 0.8 + 0.5 * x, 0, 2, { at: 7 }), curve(jmp, x => 3.6 + 0.5 * (x - 2), 2, 4, { at: 7 }), hole(jmp.X(2), jmp.Y(1.8), 'gold', { at: 7.3 }), dot(jmp.X(2), jmp.Y(3.6), 'gold', { at: 7.3 }), seg(660, jmp.Y(2.7), 900, jmp.Y(2.7), 'red', { at: 8, w: 3 }), say(780, 160, 'no crossing', { al: 'c', col: 'red', px: 22, at: 8.4 }) ] },
        { k: 'def', term: 'Intermediate Value Theorem', text: 'If $f$ is continuous on $[a,b]$ and $N$ lies between $f(a)$ and $f(b)$, then $f(c)=N$ for at least one $c$ between $a$ and $b$. With $N=0$: a change of sign means a root.',
          n: 'Written out. f is continuous from a to b, ends included. N is between the two end values. Then f hits N at least once in between. Most of the time you use it with nought: if the sign changes, there is a root. For the marks, say that f is continuous, give both end values, and name the theorem.' },
        { k: 'draw', h: 'Back to the equator',
          n: 'Now the equator. Let d be the temperature at one end of the line, minus the temperature at the other. Suppose d starts at plus six degrees. Turn the line half way round. The two ends have swapped places, so now d is minus six. Temperature does not jump from place to place, so d is continuous. Plus six to minus six, so somewhere it was nought. There. Same temperature, half a world apart.',
          items: [
            dif.ax({ at: 1 }), say(856, dif.Y(0) + 24, 'turn', { col: 'dim', at: 1 }), say(134, 112, '$d$', { px: 23, col: 'gold', at: 1 }), say(dif.X(Math.PI), dif.Y(0) - 22, '$180^\\circ$', { al: 'c', at: 3 }), say(540, 150, '$d(\\theta)=T(\\theta)-T(\\theta+180^\\circ)$', { px: 23, at: 1.4 }),
            curve(dif, d, 0, Math.PI, { at: 5, dur: 2.6 }), dot(dif.X(0), dif.Y(6), 'rose', { r: 9, at: 2 }), say(106, dif.Y(6), '$+6$', { al: 'r', px: 22, col: 'rose', at: 2 }), dot(dif.X(Math.PI), dif.Y(-6), 'blue', { r: 9, at: 4 }), say(dif.X(Math.PI) + 18, dif.Y(-6), '$-6$', { px: 22, col: 'blue', at: 4 }),
            { t: 'mover', x: dif.sx(`${EQ.toFixed(5)}*${go(0, 3.5)}`), y: dif.sy(ds(`(${EQ.toFixed(5)}*${go(0, 3.5)})`)), r: 9, col: 'violet', at: 6 },
            say(dif.X(EQ) - 16, dif.Y(0) + 30, '$d=0$: the same', { al: 'r', px: 24, col: 'lime', at: 7 }) ] },
        { k: 'q', q: '$f(x)=\\frac1x$ has $f(-1)=-1$ and $f(1)=1$. Why is there no root between $-1$ and $1$?', qn: 'One over x is minus one at minus one, and plus one at one. Yet it has no root in between. Why not?',
          o: ['There is one: at $x=0$', '$f$ is not continuous on the whole of $[-1,1]$', '$0$ is not between $-1$ and $1$', 'The theorem only works for polynomials'], c: 1, a: 'It is broken at $0$, inside the interval',
          w: ['$\\frac1x$ is continuous wherever it is defined, but it is not defined at $0$', 'So it is not continuous on $[-1,1]$, and the theorem says nothing', '$f(0)$ does not exist, so it is not a root'],
          an: 'Because it is broken at nought, in the middle of the interval. So the theorem does not apply. And nought is not a root: there is no value there at all.' },
        { k: 'tip', more: true, h: 'The line has no holes', p: 'Let $f(x)=x^2-2$, but use only fractions. $f(1)<0<f(2)$, and it is unbroken, yet it never hits $0$: $\\sqrt2$ is not a fraction. The theorem is true because the real numbers leave no gaps: every set that is bounded above has a least upper bound.',
          n: 'What does it all rest on? Try x squared minus two, using only fractions. It is negative at one, positive at two, and never nought, because root two is not a fraction. The curve slips through a hole in the number line. Real numbers have no holes. That is called completeness, and this theorem stands on it.' },
      ] },

      { t: 'Hunt it down', sub: 'Halving, and how many roots there are', s: [
        { k: 'draw', h: 'Halve, and keep the sign change',
          n: 'Knowing there is a root is half the job. Now catch it. Take x cubed minus x minus one. At one it is negative, and at two it is positive. Try the middle, one and a half. Positive, so the root is on the left. Halve again: one and a quarter, negative, so now it is on the right. Again: one point three seven five, positive. The cage halves every time. Ten halvings, and it is under a thousandth wide. The root is one point three two four seven.',
          items: [
            bi.ax({ at: 2 }), curve(bi, cub, 0.9, 2.06, { at: 2, dur: 1.4 }), say(640, 150, '$y=x^3-x-1$', { col: 'gold', px: 24, al: 'r', at: 2 }),
            dot(bi.X(1), bi.Y(-1), 'blue', { at: 3 }), dot(bi.X(2), bi.Y(5), 'rose', { at: 3.5 }), say(bi.X(1) + 14, bi.Y(-1.2), '$-$', { px: 24, col: 'blue', at: 3 }), say(bi.X(2) + 14, bi.Y(4.7), '$+$', { px: 24, col: 'rose', at: 3.5 }),
            ...[[1, 2, 405, 3.5], [1, 1.5, 435, 5], [1.25, 1.5, 465, 6], [1.25, 1.375, 495, 7]].flatMap(([a, c, y, at], i) => [seg(bi.X(a), y, bi.X(c), y, 'lime', { w: 7, at }), say(bi.X(2) + 16, y, `$${c - a}$ wide`, { px: 18, at })]),
            ...[[1.5, 'rose', 4], [1.25, 'blue', 6], [1.375, 'rose', 7]].map(([x, c, at]) => dot(bi.X(x), bi.Y(cub(x)), c, { at })),
            say(bi.X(1.5), bi.Y(0) + 24, '$1.5$', { al: 'c', at: 4 }), say(bi.X(1.25) - 6, bi.Y(0) - 22, '$1.25$', { al: 'c', at: 6 }),
            dash(bi.X(1.3247), bi.Y(0), bi.X(1.3247), 520, 'violet', { at: 8 }), dot(bi.X(1.3247), bi.Y(0), 'violet', { at: 8, r: 8 }), say(bi.X(1.3247) + 12, 522, '$1.3247$', { col: 'violet', px: 20, at: 10 }) ] },
        { k: 'calc', h: 'Exactly one solution', q: 'Show that $\\ln x=3-x$ has exactly one solution.', qn: 'Show that the log of x equals three minus x has exactly one solution.',
          fig: [lnb.ax({}), say(925, lnb.Y(0) - 16, '$x$', { al: 'r', col: 'dim' }), curve(lnb, Math.log, 0.3, 4.4, { col: 'blue' }), curve(lnb, x => 3 - x, 0.3, 4.4, { col: 'rose' }), say(lnb.X(3.4), lnb.Y(1.75), '$\\ln x$', { col: 'blue', px: 21 }), say(lnb.X(0.9), lnb.Y(2.7), '$3-x$', { col: 'rose', px: 21 }), dot(lnb.X(2.20794), lnb.Y(0.79206), 'lime', { step: 2, r: 8 }), dash(lnb.X(2), lnb.Y(0), lnb.X(2), lnb.Y(1), 'dim', { step: 1 }), dash(lnb.X(3), lnb.Y(0), lnb.X(3), lnb.Y(1.1), 'dim', { step: 1 }), say(lnb.X(2), lnb.Y(0) + 20, '$2$', { al: 'c', step: 1 }), say(lnb.X(3), lnb.Y(0) + 20, '$3$', { al: 'c', step: 1 })],
          steps: [
            { s: 'Let $h(x)=\\ln x+x-3$: continuous', why: 'a solution is now a root', n: 'Put everything on one side and call it h. It is a sum of continuous functions, so it is continuous for every positive x. Write that down: it is worth a mark.' },
            { s: '$h(2)\\approx-0.31<0$, $\\;h(3)\\approx1.10>0$', why: 'try easy numbers until the sign changes', n: 'Hunt for a change of sign. At two, h is about minus nought point three one. At three, it is log three, which is positive.' },
            { s: 'So $h(c)=0$ for some $c$ in $(2,3)$', why: 'Intermediate Value Theorem', n: 'The sign changes, so by the Intermediate Value Theorem there is a root between two and three. At least one.' },
            { s: '$\\ln x$ and $x$ both increase, so $h$ increases: only one root', why: 'the theorem never says "only one": that needs its own reason', n: 'Exactly one needs a second reason. Log x climbs and x climbs, so h only climbs. It can pass nought once, and never comes back.' } ] },
        { k: 'q', q: 'A root lies in $[0,4]$. How many halvings until the interval is shorter than $0.01$?', qn: 'A root lies between nought and four. How many halvings until the interval is shorter than one hundredth?',
          o: ['$7$', '$8$', '$9$', '$400$'], c: 2, a: '$9$',
          w: ['After $n$ halvings the width is $\\dfrac{4}{2^n}$, so we need $2^n>400$', '$2^8=256$ is too small, $2^9=512$ is enough', 'A forgot that it starts $4$ wide: $2^7=128>100$'],
          an: 'Nine. The width is four over two to the n, so two to the n must beat four hundred. Eight halvings give two hundred and fifty six. Nine give five hundred and twelve. Seven is what you get if you forget it started four wide.' },
      ] },

      { t: 'A highest point, guaranteed', sub: 'The Extreme Value Theorem', s: [
        { k: 'draw', h: 'Why the ends must be included',
          n: 'One more promise. A continuous function on a closed interval, ends included, has a highest point and a lowest point. It really reaches them. You will lean on that whenever you maximise anything. Now drop the ends. This is y equals x, from nought to one, with one left out. Climb as far as you like. You can always go a little higher, and you never touch one. No highest point. The Extreme Value Theorem needs both words: continuous, and closed.',
          items: [
            e1.ax({ at: 0 }), curve(e1, hill, 0.4, 4.6, { at: 1, dur: 1.5 }), dot(e1.X(0.4), e1.Y(hill(0.4)), 'gold', { at: 1 }), dot(e1.X(4.6), e1.Y(hill(4.6)), 'gold', { at: 1.4 }), say(e1.X(0.4), 480, '$a$', { al: 'c', px: 21, at: 1 }), say(e1.X(4.6), 480, '$b$', { al: 'c', px: 21, at: 1 }),
            dash(e1.X(0), e1.Y(hill(TOP)), e1.X(5), e1.Y(hill(TOP)), 'rose', { at: 2 }), dash(e1.X(0), e1.Y(hill(LOW)), e1.X(5), e1.Y(hill(LOW)), 'blue', { at: 2.3 }), dot(e1.X(TOP), e1.Y(hill(TOP)), 'rose', { r: 9, at: 2 }), dot(e1.X(LOW), e1.Y(hill(LOW)), 'blue', { r: 9, at: 2.3 }), say(e1.X(1.6), e1.Y(hill(TOP)) - 22, 'highest', { col: 'rose', px: 21, at: 2 }), say(e1.X(3.3), e1.Y(hill(LOW)) + 24, 'lowest', { col: 'blue', px: 21, at: 2.3 }),
            e2.ax({ at: 4 }), curve(e2, x => x, 0, 0.98, { at: 5 }), hole(e2.X(1), e2.Y(1), 'gold', { r: 9, at: 5.4 }), dash(e2.X(0), e2.Y(1), e2.X(1) - 10, e2.Y(1), 'dim', { at: 5.5 }), say(546, e2.Y(1), '$1$', { al: 'r', px: 21, at: 5.5 }), say(e2.X(1), 480, '$1$', { al: 'c', px: 21, at: 5.5 }), say(700, 510, '$y=x$ on $[0,1)$', { al: 'c', px: 22, at: 5.5 }),
            { t: 'mover', x: e2.sx('0.96-0.9*exp(-0.5*t)'), y: e2.sy('0.96-0.9*exp(-0.5*t)'), r: 9, col: 'violet', at: 6 }, say(e2.X(0.98), e2.Y(0.6), 'never there', { al: 'c', px: 21, col: 'red', at: 8 }) ] },
        { k: 'q', q: 'Which of these must have a highest value, by the theorem alone?', qn: 'Which of these must have a highest value, by the theorem alone?',
          o: ['$\\frac1x$ on $(0,1]$', '$x^3-x$ on $[-1,2]$', '$e^x$ on $[0,\\infty)$', '$x^2$ on $(-1,1)$'], c: 1, a: '$x^3-x$ on $[-1,2]$',
          w: ['A polynomial, so continuous, on a closed interval of finite length', 'A is open at $0$, where $\\frac1x$ blows up; C never ends', 'D gets near $1$ but never reaches it'],
          an: 'The cubic. It is continuous, and the interval is closed with two real ends. One over x blows up at the open end. The exponential has no end at all. And x squared gets as near to one as you like, without ever being one.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: '$f(x)=\\dfrac{\\sin2x}{x}$ for $x<0$, $\\;f(0)=k$, and $f(x)=3x^2+m$ for $x>0$.', ctxn: 'f of x is sine two x over x, when x is negative. At nought it is k. And it is three x squared plus m, when x is positive.',
          parts: [
            { q: 'Find the limit of $f$ at $0$ from the left.', qn: 'Find the limit at nought from the left.', m: 2, a: ['M1 $\\dfrac{\\sin2x}{x}=2\\cdot\\dfrac{\\sin2x}{2x}$', 'A1 The limit is $2$'], an: 'Make the bottom match the inside, by pulling out a two. Then the key limit gives two.' },
            { q: 'Find $k$ and $m$ so that $f$ is continuous at $0$.', qn: 'Find k and m so that f is continuous at nought.', m: 2, a: ['M1 Left limit $=$ right limit $=$ value: $2=m=k$', 'A1 $k=2$, $m=2$'], an: 'From the right, f goes to m. Left, right and value must all match, so k and m are both two.' },
            { q: 'With these values, show that $f(c)=4$ for some $c$ in $(0,1)$.', qn: 'With these values, show that f equals four, somewhere between nought and one.', m: 3, a: ['B1 $f$ is continuous on $[0,1]$', 'M1 $f(0)=2$ and $f(1)=5$, and $2<4<5$', 'A1 So by the Intermediate Value Theorem $f(c)=4$ for some $c$ in $(0,1)$'], w: 'Without the word "continuous", the first mark is gone.', an: 'First mark: say that f is continuous from nought to one. Then the two ends, two and five, with four in between. Then name the theorem.' },
            { q: 'Why must $f$ have a greatest value on $[-1,1]$?', qn: 'Why must f have a greatest value from minus one to one?', m: 1, a: ['B1 $f$ is continuous on a closed interval of finite length (Extreme Value Theorem)'], an: 'Because it is continuous, and the interval is closed with two finite ends. That is the Extreme Value Theorem.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 2, 3, 5],
          p: ['Continuous at $a$: the limit, the value, and they are equal', 'Breaks: removable, jump, infinite, essential. Look at both sides first', 'Cancel before you call it an asymptote', 'A change of sign and continuous on $[a,b]$: a root. "Only one" needs another reason', 'Closed and continuous: a highest and a lowest point'],
          n: 'Continuous means you arrive where you were heading. When it breaks, look at both sides, and name it. Cancel before you shout asymptote. Unbroken functions never skip a value, so a change of sign traps a root, and halving hunts it down. Only one root? Find another reason. And on a closed interval, there is always a highest point. Somewhere on the equator, two strangers are equally warm.' },
      ] },
    ],
  });
})();
