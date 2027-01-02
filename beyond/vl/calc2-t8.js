// Calculus 2, topic 8: Factorials between the integers. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the factorial curve gold, whole numbers lime, the number asked about violet, a part taken away rose, a helper blue.
(function () {
  const PI = Math.PI;
  // a plot box: numbers to pixels (X, Y), and expressions in t to pixels (sx, sy)
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, sx: e => `(${x}+${kx}*((${e})-(${xr[0]})))`, sy: e => `(${y + h}-${ky}*((${e})-(${yr[0]})))`, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const curve = (b, f, a, c, o, n) => Object.assign({ t: 'path', pts: Array.from({ length: (n || 120) + 1 }, (_, i) => { const x = a + (c - a) * i / (n || 120); return [b.X(x), b.Y(f(x))]; }), col: 'gold', w: 3.4 }, o);
  const area = (b, f, a, c, fill, o) => Object.assign({ t: 'path', pts: [[b.X(a), b.Y(0)], ...Array.from({ length: 81 }, (_, i) => { const x = a + (c - a) * i / 80; return [b.X(x), b.Y(f(x))]; }), [b.X(c), b.Y(0)]], close: true, fill, col: 'rgba(0,0,0,0)', w: 0.1 }, o);
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 1.8, dash: [7, 6] }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  // a smooth 0 to 1 between a and a + d seconds
  const go = (a, d, v) => { const u = `((${v || 't'}-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const GOLD = 'rgba(245,205,110,.30)', BLUE = 'rgba(120,190,255,.24)', RED = 'rgba(240,110,110,.26)';

  // the Gamma function: a number (Lanczos), and the same thing as an expression in t (Stirling three steps up, then back down)
  const LC = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const gam = z => { if (z < 0.5) return PI / (Math.sin(PI * z) * gam(1 - z)); z -= 1; let a = LC[0]; for (let i = 1; i < 9; i++) a += LC[i] / (z + i); const q = z + 7.5; return Math.sqrt(2 * PI) * Math.pow(q, z + 0.5) * Math.exp(-q) * a; };
  const gamE = e => { const z = `((${e})+3)`; return `(sqrt(${2 * PI}/${z})*exp(${z}*ln(${z})-${z})*(1+1/(12*${z})+1/(288*${z}^2))/((${e})*((${e})+1)*((${e})+2)))`; };
  // the part of the Gamma curve between two poles that fits on the board
  const strip = (b, a, c, top, o) => { const P = []; for (let i = 1; i < 400; i++) { const x = a + (c - a) * i / 400, y = gam(x); if (Math.abs(y) <= top) P.push([b.X(x), b.Y(y)]); } return Object.assign({ t: 'path', pts: P, col: 'gold', w: 3.4 }, o); };

  const hook = box(90, 125, 470, 365, [0, 3.3], [0, 7]), fact = x => gam(x + 1), HS = `(3-2.5*${go(0.2, 4)})`;
  // the area under x^n e^(-x) as strips, the power sliding from one value to the next
  const dial = box(100, 130, 590, 350, [0, 12], [0, 1.5]), xs = Array.from({ length: 55 }, (_, i) => 0.1 + 0.2 * i);
  const pow = n => x => Math.pow(x, n) * Math.exp(-x);
  const strips = (n0, n1, at, until) => xs.map(x => seg(dial.X(x), dial.Y(0) - 3, dial.X(x), dial.sy(`exp((${n0}+(${n1 - n0})*${go(0.1, 1.4)})*${Math.log(x).toFixed(5)}-${x.toFixed(3)})`), 'rgba(245,205,110,.42)', { w: 6, at, until, dur: 0.01 }));
  const stage = (n0, n1, at, until, name, val) => [...strips(n0, n1, at, until), curve(dial, pow(n1), n1 < 1 && n1 > 0 ? 0 : 0, 12, { at: at + 0.5, until, dur: 0.6 }), say(720, 210, name, { px: 27, at, until }), say(720, 268, val, { px: 27, col: 'lime', at: at + 0.5, until })];
  const near = box(90, 130, 370, 350, [0, 1], [0, 8]), A = 'exp(-0.6*t)', TK = 46, TB = 480;
  const e1 = box(600, 150, 310, 290, [0, 5], [0, 0.2]);
  // the round hill e^(-r squared), seen from a little above
  const HX = 265, HB = 400, HS2 = 95, HH = 215, ell = (r, o) => Object.assign({ t: 'path', pts: Array.from({ length: 61 }, (_, i) => { const a = i / 60 * 2 * PI; return [HX + HS2 * r * Math.cos(a), HB - HH * Math.exp(-r * r) + 0.34 * HS2 * r * Math.sin(a)]; }), col: 'rgba(245,205,110,.7)', fill: 'rgba(38,70,54,.75)', w: 1.5 }, o);
  const RR = '(1.05-0.9*cos(0.7*t))', ring = Array.from({ length: 30 }, (_, i) => [i / 30 * 2 * PI, (i + 1) / 30 * 2 * PI]), rp = a => [`(${HX}+${(HS2 * Math.cos(a)).toFixed(3)}*${RR})`, `(${HB}-${HH}*exp(-(${RR}^2))+${(0.34 * HS2 * Math.sin(a)).toFixed(3)}*${RR})`];
  const shell = box(560, 130, 340, 260, [0, 2.6], [0, 3]), sh = r => 2 * PI * r * Math.exp(-r * r);
  const e2 = box(600, 150, 310, 290, [0, 2.4], [0, 1.2]);
  const back = box(60, 110, 530, 390, [-3.1, 4.1], [-6.3, 6.3]), SS = '(-0.5+0.29*sin(0.8*t))';
  const w1 = box(80, 130, 370, 330, [0, 4.2], [0, 7]), w2 = box(540, 130, 370, 330, [0, 4.2], [-0.8, 2.2]), wob = x => gam(x) * (1 + 0.35 * Math.sin(2 * PI * x));
  const V = Array.from({ length: 14 }, (_, i) => Math.pow(PI, (i + 1) / 2) / gam((i + 1) / 2 + 1));
  const be = box(90, 130, 480, 350, [0, 1], [0, 1.08]), TT = '(0.5-0.5*cos(0.6*t))';
  const CX = 300, CY = 400, CR = 220, TH = '(0.7854-0.7854*cos(0.5*t))';
  const e3 = box(600, 150, 310, 290, [0, PI / 2], [0, 1.15]);
  const lg = box(90, 125, 600, 350, [0, 10.4], [0, 2.6]);
  const wal = (() => { const P = [[1, 2]]; let p = 2; for (let k = 2; k <= 16; k++) { p *= k % 2 ? (k + 1) / k : k / (k + 1); P.push([k, p]); } return P; })(), wb = box(100, 130, 500, 340, [0, 16.6], [1.2, 2.1]);

  BVL.add('calc2-t8', {
    title: 'Factorials between the integers',
    intro: 'Half factorial is 0.886, and hidden inside it is pi. This lesson finds the integral that joins up the factorials, shows where the circle comes from, and ends by counting the digits of 1000 factorial on one line.',
    chapters: [
      { t: 'Half a factorial', sub: 'A silly question with a strange answer', s: [
        { k: 'draw', h: 'What is $\\frac12!$ ?',
          n: 'Nought factorial is one. One factorial is one, two factorial is two, and three factorial is six. Four dots. So what is a half factorial? You cannot multiply half a row of numbers. Ask a computer, though, and it slides along a curve to nought point eight eight six two. Double that, and square it. Three point one four one five nine. That is pi. There was no circle anywhere in the question. So how did one get in?',
          items: [
            hook.ax({ at: 0, xt: [1, 2, 3], yt: [2, 6] }), say(hook.X(3.3) + 2, hook.Y(0) + 26, '$n$', { al: 'c', col: 'dim', at: 0 }), say(hook.X(0) + 16, 118, '$n!$', { col: 'dim', at: 0 }),
            dot(hook.X(0), hook.Y(1), 'lime', { r: 8, at: 0 }), dot(hook.X(1), hook.Y(1), 'lime', { r: 8, at: 1 }), dot(hook.X(2), hook.Y(2), 'lime', { r: 8, at: 1.4 }), dot(hook.X(3), hook.Y(6), 'lime', { r: 8, at: 1.7 }),
            dash(hook.X(0.5), hook.Y(0), hook.X(0.5), hook.Y(3.2), 'violet', { at: 3 }), say(hook.X(0.5), hook.Y(3.7), '$\\frac12!$', { px: 27, al: 'c', col: 'violet', at: 3 }),
            curve(hook, fact, 0, 3.15, { at: 5, dur: 1.4 }), { t: 'mover', x: hook.sx(HS), y: hook.sy(gamE(`(${HS}+1)`)), r: 10, col: 'violet', at: 6 },
            say(630, 190, '$\\frac12!=0.8862\\ldots$', { px: 27, col: 'violet', at: 6.4 }), say(630, 275, '$0.8862\\times2=1.7725$', { px: 23, at: 7 }), say(630, 340, '$1.7725^2=3.14159$', { px: 25, at: 8 }), say(630, 420, '$\\pi$ ?', { px: 42, col: 'gold', at: 9 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3],
          p: ['Say what a factorial is at any number, and why', 'Do a whole family of integrals by reading off two numbers', 'Explain where the $\\pi$ came from', 'Say how big $52!$ is, without multiplying'],
          n: 'One integral knows every factorial. It answers a whole family of hard integrals for nothing. We will catch the circle hiding inside it. Then we ask how big a factorial really is.' },
      ] },

      { t: 'An integral with a dial', sub: 'The Gamma function', s: [
        { k: 'draw', h: 'Turn the power, watch the area',
          n: 'Start with e to the minus x, from nought to for ever. The area under it is one. Now multiply it by x. The hump moves, and the area is one again. Multiply by x squared. Area two. By x cubed. Area six. Those are the factorials. And nobody said the power has to be a whole number. Turn the dial back to a half. The area is nought point eight eight six.',
          items: [
            dial.ax({ at: 0, xt: [2, 4, 6, 8, 10] }), say(dial.X(12) + 4, dial.Y(0) + 24, '$x$', { al: 'c', col: 'dim', at: 0 }),
            ...stage(0, 0, 0, 2, '$e^{-x}$', 'area $1$'), ...stage(0, 1, 2, 4, '$x\\,e^{-x}$', 'area $1$'), ...stage(1, 2, 4, 6, '$x^2e^{-x}$', 'area $2$'), ...stage(2, 3, 6, 9, '$x^3e^{-x}$', 'area $6$'), ...stage(3, 0.5, 10, undefined, '$x^{1/2}e^{-x}$', 'area $0.886$'),
            say(690, 350, '$n!=\\int_0^\\infty x^n e^{-x}\\,dx$', { px: 21, col: 'gold', at: 8 }) ] },
        { k: 'eq', h: 'Why it has to be factorials', at: [0, 2, 3, 5],
          lines: ['\\int_0^\\infty x^{n}e^{-x}\\,dx=\\Big[-x^{n}e^{-x}\\Big]_0^\\infty+n\\int_0^\\infty x^{n-1}e^{-x}\\,dx', '\\Big[-x^{n}e^{-x}\\Big]_0^\\infty=0-0', '\\text{area}(n)=n\\times\\text{area}(n-1)', '\\text{area}(0)=1\\;\\Rightarrow\\;\\text{area}(n)=n(n-1)\\cdots1=n!'], box: 3,
          n: 'Why factorials? Integrate by parts, once, and knock the power down by one. The bracket is nought at both ends. Far out, the exponential crushes any power. At the start, the power is nought. So what is left is n times the area before. Begin at one, and you multiply by one, then two, then three. That is a factorial. And look: nothing in that line needs n to be whole.' },
        { k: 'def', term: 'The Gamma function', text: '$\\displaystyle\\Gamma(s)=\\int_0^\\infty x^{s-1}e^{-x}\\,dx\\;$ for $s>0$. Then $\\Gamma(s+1)=s\\,\\Gamma(s)$, and $ {\\Gamma(n+1)=n!}$',
          n: 'Its proper name is the Gamma function. One warning. The power is s minus one, not s. So Gamma of four is three factorial. Nobody loves that shift. Legendre chose it, two hundred years ago, and we are stuck with it.' },
        { k: 'draw', h: 'Is the area always finite?',
          n: 'Is that area always finite? At the far end, yes: the exponential wins every time. The danger is near nought, where the curve behaves like the power alone. Take s equal to a half. Slide the wall in towards nought, and the area fills up to two, and stops. Now take s equal to nought. That is one over x, and its area never stops. So s must be more than nought.',
          items: [
            near.ax({ at: 1, xt: [1] }), say(near.X(1) + 8, near.Y(0) - 18, '$x$', { col: 'dim', at: 1 }),
            curve(near, x => 1 / Math.sqrt(x), 0.0157, 1, { at: 3 }), say(near.X(0.62), near.Y(0.62), '$x^{-1/2}$', { col: 'gold', px: 21, at: 3 }), curve(near, x => 1 / x, 0.125, 1, { at: 5, col: 'red' }), say(near.X(0.24), near.Y(4.9), '$x^{-1}$', { col: 'red', px: 23, at: 5 }),
            seg(near.sx(A), near.Y(0), near.sx(A), near.Y(7.6), 'blue', { at: 4, until: 5, w: 3 }), seg(near.sx(A), near.Y(0), near.sx(A), near.Y(7.6), 'blue', { at: 5.6, w: 3 }), say(near.X(0.42), near.Y(7.5), 'the wall slides in', { col: 'blue', at: 4 }),
            { t: 'rect', x: 560, y: TB - 6.6 * TK, w: 90, h: 6.6 * TK, col: 'dim', at: 3.5 }, { t: 'rect', x: 760, y: TB - 6.6 * TK, w: 90, h: 6.6 * TK, col: 'dim', at: 5.3 },
            ...Array.from({ length: 15 }, (_, i) => 563 + 6 * i).flatMap(x => [seg(x, TB - 3, x, `${TB - 3}-${2 * TK - 3}*(1-exp(-0.3*t))`, 'gold', { w: 7, at: 4, dur: 0.01 }), seg(x + 200, TB - 3, x + 200, `${TB - 3}-${TK}*((0.6*t+6.45-abs(0.6*t-6.45))/2)`, 'red', { w: 7, at: 5.6, dur: 0.01 })]),
            dash(540, TB - 2 * TK, 670, TB - 2 * TK, 'lime', { at: 4.6 }), say(532, TB - 2 * TK, '$2$', { al: 'r', px: 24, col: 'lime', at: 4.6 }), say(605, 512, '$s=\\frac12$', { al: 'c', px: 22, col: 'gold', at: 3.5 }), say(805, 512, '$s=0$', { al: 'c', px: 22, col: 'red', at: 5.3 }), say(705, 148, 'area so far', { al: 'c', col: 'dim', at: 3.5 }) ] },
        { k: 'calc', h: 'Read off two numbers', q: 'Find $\\displaystyle\\int_0^\\infty x^3e^{-2x}\\,dx$.', qn: 'Find the integral, from nought to infinity, of x cubed times e to the minus two x.',
          fig: [e1.ax({ xt: [1, 2, 3, 4], yt: [0.1] }), say(925, e1.Y(0) + 24, '$x$', { al: 'r', col: 'dim' }), area(e1, x => x ** 3 * Math.exp(-2 * x), 0, 5, GOLD), curve(e1, x => x ** 3 * Math.exp(-2 * x), 0, 5, {}), say(e1.X(2.5), e1.Y(0.165), '$x^3e^{-2x}$', { col: 'gold', px: 22 }), say(e1.X(1.75), e1.Y(0.06), '$\\frac38$', { al: 'c', px: 27, col: 'lime', step: 2 })],
          steps: [
            { s: '$u=2x$: $\\;x=\\dfrac u2$, $\\;dx=\\dfrac{du}2$', why: 'make the exponential plain $e^{-u}$', n: 'Only the two is in the way, so call two x by a new name, u.' },
            { s: '$\\displaystyle\\int_0^\\infty\\frac{u^3}{2^3}\\,e^{-u}\\,\\frac{du}2=\\frac1{2^4}\\int_0^\\infty u^3e^{-u}\\,du$', why: 'three halves from $x^3$, one more from $dx$', n: 'x cubed brings out two cubed, and d x brings one more two. So one over two to the four comes out in front.' },
            { s: '$=\\dfrac{\\Gamma(4)}{2^4}=\\dfrac{3!}{16}=\\dfrac38$', why: 'power $3=s-1$, so $s=4$', n: 'The power is three, so s is four, and Gamma of four is six. Six over sixteen is three eighths. No parts at all.' } ] },
        { k: 'tip', warn: true, h: 'Off by one', wrong: '$\\displaystyle\\int_0^\\infty x^3e^{-x}\\,dx=\\Gamma(3)=2$', strikeAt: 1, p: 'The power is $s-1$. Write "$s-1=3$, so $s=4$" every time. The answer is $\\Gamma(4)=3!=6$.',
          n: 'This is where the marks go. You see x cubed, and you write Gamma of three. No. The power is s minus one. So write that line down first, every single time.' },
        { k: 'q', q: '$\\displaystyle\\int_0^\\infty x^4e^{-x/2}\\,dx$ equals', qn: 'Find the integral, from nought to infinity, of x to the four, times e to the minus x over two.',
          o: ['$24$', '$\\frac34$', '$384$', '$768$'], c: 3, a: '$2^5\\cdot4!=768$',
          w: ['$s=5$ and $a=\\frac12$: $\\;\\dfrac{\\Gamma(5)}{(1/2)^5}=32\\times24=768$', 'C used $2^4$: it forgot the $dx$', 'B divided by $2^5$ instead of multiplying; A ignored the half'],
          an: 'Seven hundred and sixty eight. s is five, so four factorial, times two to the five. If you got three eighty four, you forgot that d x brings a two as well. And a slower decay must give a bigger area, so three quarters cannot be right.' },
      ] },

      { t: 'Where the circle hides', sub: 'Gamma of a half is root pi', s: [
        { k: 'eq', h: 'Half way becomes a bell', at: [0, 1, 3],
          lines: ['\\Gamma\\!\\left(\\tfrac12\\right)=\\int_0^\\infty x^{-1/2}e^{-x}\\,dx', 'x=u^2,\\quad dx=2u\\,du,\\quad x^{-1/2}dx=2\\,du', '\\Gamma\\!\\left(\\tfrac12\\right)=2\\int_0^\\infty e^{-u^2}du=\\int_{-\\infty}^{\\infty}e^{-u^2}du'], box: 2,
          n: 'Now for that pi. Take Gamma of a half. Put x equal to u squared. The root on the bottom cancels, and all that is left is two, times e to the minus u squared. That is the bell curve, left half and right half. So Gamma of a half is the whole area under the bell. Call it A.' },
        { k: 'draw', h: 'Square it, and it goes round',
          n: 'It has no antiderivative you can write down. So do something cheeky: square it. Two bells, at right angles, multiply into a hill, and A squared is its volume. Its height depends only on the distance from the middle. So the hill is round. There is your circle. Now cut it into rings. Each is two pi r long, and e to the minus r squared high. Add up all the rings, and you get pi. So A is root pi.',
          items: [
            ...[2.1, 1.8, 1.55, 1.32, 1.1, 0.9, 0.7, 0.5, 0.3, 0.12].map((r, i) => ell(r, { at: 2 + i * 0.07 })), say(HX, 130, 'volume $=A\\times A$', { al: 'c', px: 23, col: 'gold', at: 2.4 }), say(HX, 500, '$e^{-x^2}\\cdot e^{-y^2}=e^{-r^2}$', { al: 'c', px: 24, at: 3 }),
            ...[[6, 7.3], [7.3, undefined]].flatMap(([at, until]) => ring.map(([a, c]) => seg(...rp(a), ...rp(c), 'violet', { w: 4, at, until, dur: 0.01 }))),
            shell.ax({ at: 7, xt: [1, 2] }), say(shell.X(2.6) + 10, shell.Y(0) + 24, '$r$', { al: 'c', col: 'dim', at: 7 }), say(shell.X(1.12), shell.Y(2.6), 'ring: $2\\pi r\\cdot e^{-r^2}$', { px: 21, at: 7 }),
            area(shell, sh, 0, 2.6, GOLD, { at: 8 }), curve(shell, sh, 0, 2.6, { at: 7.3 }), { t: 'mover', x: shell.sx(RR), y: shell.sy(`${2 * PI}*${RR}*exp(-(${RR}^2))`), r: 9, col: 'violet', at: 7.3, dur: 0.01 },
            say(shell.X(0.85), shell.Y(0.8), '$\\pi$', { al: 'c', px: 34, col: 'lime', at: 8.3 }), say(730, 460, '$A^2=\\int_0^\\infty 2\\pi r\\,e^{-r^2}dr=\\pi$', { al: 'c', px: 23, at: 8.3 }), say(730, 519, '$\\Gamma(\\frac12)=\\sqrt\\pi$', { al: 'c', px: 26, col: 'lime', at: 9 }) ] },
        { k: 'eq', h: 'The silly question, answered', at: [0, 1, 2],
          lines: ['\\tfrac12!=\\Gamma\\!\\left(\\tfrac32\\right)', '=\\tfrac12\\,\\Gamma\\!\\left(\\tfrac12\\right)', '=\\tfrac12\\sqrt\\pi=0.8862\\ldots'], box: 2,
          n: 'So a half factorial is Gamma of one and a half. Step down once: a half, times Gamma of a half. That is half of root pi. Every other half comes free, one step at a time.' },
        { k: 'q', q: '$\\Gamma\\!\\left(\\frac52\\right)$ equals', qn: 'Find Gamma of five halves.',
          o: ['$\\frac32\\sqrt\\pi$', '$\\frac34\\sqrt\\pi$', '$\\frac{15}8\\sqrt\\pi$', '$\\frac52\\sqrt\\pi$'], c: 1, a: '$\\frac32\\cdot\\frac12\\sqrt\\pi=\\frac34\\sqrt\\pi\\approx1.33$',
          w: ['$\\Gamma(s+1)=s\\,\\Gamma(s)$: first come down to $\\frac32$, then to $\\frac12$', 'A stopped after one step; C began with $\\frac52$, which is $\\Gamma(\\frac72)$', 'Check: $\\Gamma(2)=1$ and $\\Gamma(3)=2$, so $1.33$ fits between'],
          an: 'Three quarters of root pi. Come down one before you multiply: three halves, then a half, then root pi. Fifteen eighths started at five halves, and that is Gamma of seven halves. And check it. Gamma of two is one, Gamma of three is two, so one point three three sits nicely between.' },
        { k: 'q', q: '$\\displaystyle\\int_0^\\infty e^{-x^3}\\,dx$ equals', qn: 'No power in sight this time. Find the integral of e to the minus x cubed, from nought to infinity.',
          o: ['$\\Gamma\\!\\left(\\frac13\\right)$', '$\\Gamma\\!\\left(\\frac43\\right)$', '$\\frac13\\Gamma\\!\\left(\\frac43\\right)$', '$\\frac13\\Gamma(3)$'], c: 1, a: '$\\frac13\\Gamma(\\frac13)=\\Gamma(\\frac43)\\approx0.893$',
          fig: [e2.ax({ xt: [1, 2], yt: [1] }), say(925, e2.Y(0) + 24, '$x$', { al: 'r', col: 'dim' }), area(e2, x => Math.exp(-(x ** 3)), 0, 2.4, GOLD), curve(e2, x => Math.exp(-(x ** 3)), 0, 2.4, {}), say(e2.X(1.1), e2.Y(0.72), '$e^{-x^3}$', { col: 'gold', px: 24 })],
          w: ['$u=x^3$, $\\;dx=\\frac13u^{-2/3}du$: $\\;\\frac13\\int_0^\\infty u^{-2/3}e^{-u}du$', '$s-1=-\\frac23$, so $s=\\frac13$, and $\\frac13\\Gamma(\\frac13)=\\Gamma(\\frac43)$', 'A lost the $\\frac13$ from $dx$; C used it twice'],
          an: 'Gamma of four thirds. Put u for x cubed, and the power appears out of d x: a third of u to the minus two thirds. So s is a third. A third, times Gamma of a third, is the next one up. Forget the third from d x, and you get the first answer.' },
      ] },

      { t: 'Backwards past nought', sub: 'Poles, and why this curve and no other', s: [
        { k: 'draw', h: 'Divide, and step left',
          n: 'The integral dies at nought. The rule does not. Turn it round: Gamma of s is Gamma of s plus one, over s. Pick s between minus one and nought. Then s plus one is on the part you know. Divide by s, which is negative, and a new piece appears below the axis. At minus a half, you get minus two root pi. At nought you divide by nought, so it shoots off: a pole. Do it again, strip after strip. A pole at every negative whole number, and the sign flips each time.',
          items: [
            back.ax({ at: 0, xt: [1, 2, 3, 4] }), strip(back, 0, 4.05, 6.2, { at: 0 }), say(back.X(4.1) + 8, back.Y(0) - 20, '$s$', { col: 'dim', at: 0 }), say(back.X(2.55), back.Y(5), '$\\Gamma(s)$', { px: 24, col: 'gold', at: 0 }), say(630, 160, '$\\Gamma(s)=\\dfrac{\\Gamma(s+1)}{s}$', { px: 25, at: 2 }),
            ...[[4, 5], [5, undefined]].map(([at, until]) => ({ t: 'mover', x: back.sx(`${SS}+1`), y: back.sy(gamE(`(${SS}+1)`)), r: 9, col: 'blue', at, until, dur: 0.01 })), { t: 'mover', x: back.sx(SS), y: back.sy(`${gamE(`(${SS}+1)`)}/${SS}`), r: 9, col: 'violet', at: 5, dur: 0.01 },
            seg(back.sx(`${SS}+1`), back.sy(gamE(`(${SS}+1)`)), back.sx(SS), back.sy(`${gamE(`(${SS}+1)`)}/${SS}`), 'violet', { w: 1.6, at: 5, dur: 0.01 }), say(630, 250, 'known: $s+1$', { col: 'blue', px: 21, at: 4 }), say(630, 285, 'new: $s$', { col: 'violet', px: 21, at: 5 }),
            strip(back, -1, 0, 6.2, { at: 5.4, dur: 1.2 }), say(630, 345, '$\\Gamma(-\\frac12)=\\dfrac{\\sqrt\\pi}{-1/2}=-2\\sqrt\\pi$', { px: 19, at: 6 }),
            dash(back.X(0), 112, back.X(0), 500, 'red', { at: 7 }), ...[-1, -2, -3].map((v, i) => dash(back.X(v), 112, back.X(v), 500, 'red', { at: 9 + i * 0.1 })), strip(back, -2, -1, 6.2, { at: 8 }), strip(back, -3, -2, 6.2, { at: 8.5 }),
            say(630, 420, 'poles at $0,-1,-2,\\ldots$', { px: 20, col: 'red', at: 9 }) ] },
        { k: 'q', q: '$\\Gamma\\!\\left(-\\frac32\\right)$ equals', qn: 'Find Gamma of minus three halves.',
          o: ['$\\frac43\\sqrt\\pi$', '$-\\frac43\\sqrt\\pi$', '$3\\sqrt\\pi$', 'it does not exist'], c: 0, a: '$\\dfrac{-2\\sqrt\\pi}{-3/2}=\\frac43\\sqrt\\pi\\approx2.36$',
          w: ['$\\Gamma(-\\frac32)=\\dfrac{\\Gamma(-\\frac12)}{-3/2}$: two negatives make a positive', 'C multiplied by $-\\frac32$ instead of dividing', 'D: the poles are only at $0,-1,-2,\\ldots$, never at a half'],
          an: 'Four thirds of root pi. Take minus two root pi, and divide by minus three halves. Two minus signs, so it is positive, just as the picture says for that strip. Three root pi multiplied when it should have divided.' },
        { k: 'draw', h: 'But is it the only curve?',
          n: 'Could you draw another curve through those dots? Of course. Here is one. Take Gamma, and add a wobble that vanishes at every whole number. It even obeys the same rule. So what makes Gamma special? Plot the logarithm of each. The wobbly one bends up, then down, then up. The log of Gamma only ever bends upwards. In nineteen twenty two, Bohr and Mollerup proved it is the only one that does.',
          items: [
            w1.ax({ at: 0, xt: [1, 2, 3, 4] }), say(w1.X(4.2) + 8, w1.Y(0) - 18, '$s$', { col: 'dim', at: 0 }), ...[[1, 1], [2, 1], [3, 2], [4, 6]].map(([x, y]) => dot(w1.X(x), w1.Y(y), 'lime', { at: 0 })), strip(w1, 0, 4.12, 6.9, { at: 0.5 }), curve(w1, wob, 0.19, 4.03, { at: 3, col: 'rose', w: 2.6 }, 200),
            say(265, 500, '$\\Gamma(s)\\,(1+0.35\\sin2\\pi s)$', { al: 'c', px: 21, col: 'rose', at: 3.5 }),
            w2.ax({ at: 6, xt: [1, 2, 3, 4] }), say(w2.X(4.2) + 8, w2.Y(0) - 18, '$s$', { col: 'dim', at: 6 }), say(725, 500, 'the logarithms', { al: 'c', px: 21, at: 6 }), curve(w2, x => Math.log(wob(x)), 0.17, 4.12, { at: 7, col: 'rose', w: 2.6 }, 200), curve(w2, x => Math.log(gam(x)), 0.12, 4.12, { at: 8 }, 160) ] },
      ] },

      { t: 'Two powers at once', sub: 'The Beta integral', s: [
        { k: 'draw', h: 'Up from one end, down to the other',
          n: 'Now a second integral, from nought to one. One power of t climbs. A power of one minus t falls. Multiply them, and you get a hump, drawn here ten times too tall so you can see it. By parts, over and over, moves the powers from one factor to the other. What you end up with is factorials on top and a factorial underneath. So the area here is two factorial, three factorial, over six factorial. One sixtieth.',
          items: [
            be.ax({ at: 0, xt: [1], yt: [1] }), say(be.X(1) + 20, be.Y(0) - 18, '$t$', { col: 'dim', at: 0 }), curve(be, t => t * t, 0, 1, { at: 1, col: 'blue' }), say(be.X(0.83), be.Y(0.5), '$t^2$', { px: 25, col: 'blue', at: 1 }), curve(be, t => (1 - t) ** 3, 0, 1, { at: 2, col: 'rose' }), say(be.X(0.11), be.Y(0.9), '$(1-t)^3$', { px: 25, col: 'rose', at: 2 }),
            area(be, t => 10 * t * t * (1 - t) ** 3, 0, 1, GOLD, { at: 3.3 }), curve(be, t => 10 * t * t * (1 - t) ** 3, 0, 1, { at: 3 }), say(be.X(0.4), be.Y(0.42), '$\\times10$', { al: 'c', px: 20, col: 'gold', at: 3.4 }),
            seg(be.sx(TT), be.Y(0), be.sx(TT), be.Y(1), 'dim', { w: 1.4, at: 3.4, dur: 0.01 }), { t: 'mover', x: be.sx(TT), y: be.sy(`${TT}^2`), r: 7, col: 'blue', at: 3.4, dur: 0.01 }, { t: 'mover', x: be.sx(TT), y: be.sy(`(1-${TT})^3`), r: 7, col: 'rose', at: 3.4, dur: 0.01 }, { t: 'mover', x: be.sx(TT), y: be.sy(`10*${TT}^2*(1-${TT})^3`), r: 9, col: 'gold', at: 3.4, dur: 0.01 },
            say(630, 170, '$\\int_0^1t^{2}(1-t)^{3}dt$', { px: 25, at: 4 }), say(630, 265, '$=\\dfrac{2!\\,3!}{6!}$', { px: 27, at: 6 }), say(630, 385, '$=\\dfrac{12}{720}=\\dfrac1{60}$', { px: 27, col: 'lime', at: 6.6 }) ] },
        { k: 'def', term: 'The Beta integral', text: '$\\displaystyle B(x,y)=\\int_0^1t^{x-1}(1-t)^{y-1}dt=\\frac{\\Gamma(x)\\,\\Gamma(y)}{\\Gamma(x+y)}\\;$ for $x,y>0$',
          n: 'In general: Gamma of x, Gamma of y, over Gamma of x plus y. By parts proves it for whole numbers. For everything else you need a double integral, which comes in Calculus three. And careful: both powers are one less, again.' },
        { k: 'draw', h: 'The circle again',
          n: 'Here is where pi gets into this one. Put t on a line, from nought to one, and stand a half circle on it. Let a point run round the top. Its shadow is t. When the point has turned through two theta, t is sine squared theta. Swap that in, and the integral turns into sines and cosines. Any power of sine, any power of cosine, done by reading off numbers.',
          items: [
            seg(CX - CR, CY, CX + CR, CY, 'ink', { at: 1 }), say(CX - CR, CY + 28, '$0$', { al: 'c', px: 22, at: 1 }), say(CX + CR, CY + 28, '$1$', { al: 'c', px: 22, at: 1 }), { t: 'path', pts: Array.from({ length: 61 }, (_, i) => [CX - CR * Math.cos(i / 60 * PI), CY - CR * Math.sin(i / 60 * PI)]), col: 'gold', w: 3.2, at: 1.5 },
            seg(CX, CY, `${CX}-${CR}*cos(2*${TH})`, `${CY}-${CR}*sin(2*${TH})`, 'dim', { at: 2.5, dur: 0.01 }), dash(`${CX}-${CR}*cos(2*${TH})`, `${CY}-${CR}*sin(2*${TH})`, `${CX}-${CR}*cos(2*${TH})`, CY, 'blue', { at: 2.5, dur: 0.01 }),
            seg(CX - CR, CY, `${CX}-${CR}*cos(2*${TH})`, CY, 'blue', { w: 6, at: 2.5, dur: 0.01 }), { t: 'mover', x: `${CX}-${CR}*cos(2*${TH})`, y: `${CY}-${CR}*sin(2*${TH})`, r: 10, col: 'violet', at: 2.5, dur: 0.01 }, { t: 'mover', x: `${CX}-${CR}*cos(2*${TH})`, y: CY, r: 7, col: 'blue', at: 2.5, dur: 0.01 },
            say(CX, CY + 28, '$t$ is the shadow', { al: 'c', px: 21, col: 'blue', at: 3 }), say(CX, CY + 72, 'the point has turned $2\\theta$', { al: 'c', px: 21, col: 'violet', at: 4 }),
            say(580, 185, '$t=\\sin^2\\theta$', { px: 27, at: 4.5 }), say(580, 245, '$dt=2\\sin\\theta\\cos\\theta\\,d\\theta$', { px: 23, at: 5 }), say(560, 330, '$\\int_0^{\\pi/2}\\!\\sin^{2x-1}\\theta\\,\\cos^{2y-1}\\theta\\,d\\theta$', { px: 22, at: 5.5 }), say(560, 400, '$=\\frac12B(x,y)$', { px: 26, col: 'lime', at: 6 }) ] },
        { k: 'calc', h: 'A power of sine', q: 'Find $\\displaystyle\\int_0^{\\pi/2}\\sin^4\\theta\\,d\\theta$ exactly.', qn: 'Find the integral of sine to the four theta, from nought to pi over two, exactly.',
          fig: [e3.ax({ yt: [1], xt: [[PI / 2, 'π/2']] }), say(925, e3.Y(0) - 18, '$\\theta$', { al: 'r', col: 'dim' }), area(e3, x => Math.sin(x) ** 4, 0, PI / 2, GOLD), curve(e3, x => Math.sin(x) ** 4, 0, PI / 2, {}), say(e3.X(0.55), e3.Y(0.55), '$\\sin^4\\theta$', { al: 'c', col: 'gold', px: 23 }), say(e3.X(1.25), e3.Y(0.28), '$\\frac{3\\pi}{16}$', { al: 'c', px: 25, col: 'lime', step: 2 })],
          steps: [
            { s: '$2x-1=4$, $\\;2y-1=0$: $\\;x=\\frac52$, $\\;y=\\frac12$', why: 'no cosine means its power is $0$', n: 'Match the powers. Sine has four, so x is five halves. Cosine has nought, so y is a half.' },
            { s: '$\\dfrac12\\cdot\\dfrac{\\Gamma(\\frac52)\\,\\Gamma(\\frac12)}{\\Gamma(3)}=\\dfrac12\\cdot\\dfrac{\\frac34\\sqrt\\pi\\cdot\\sqrt\\pi}{2}$', why: '$\\frac52+\\frac12=3$, and $\\Gamma(3)=2!$', n: 'Half of Gamma of five halves, times Gamma of a half, over Gamma of three. You know all three: three quarters root pi, root pi, and two.' },
            { s: '$=\\dfrac{3\\pi}{16}\\approx0.589$', why: '$\\sqrt\\pi\\cdot\\sqrt\\pi=\\pi$', n: 'Two root pis make a pi. Three pi over sixteen. No double angles at all.' } ] },
        { k: 'tip', more: true, h: 'Balls in more dimensions', p: 'The unit ball in $n$ dimensions has volume $V_n=\\dfrac{\\pi^{n/2}}{\\Gamma(\\frac n2+1)}$: $\\;2,\\;\\pi,\\;\\frac43\\pi,\\ldots$ It is biggest at $n=5$, then shrinks to $0$, because $V_n=\\dfrac{2\\pi}n\\,V_{n-2}$.',
          n: 'Going further: the same function measures balls, in any dimension. Going up two dimensions multiplies the volume by two pi over n. Once n passes two pi, that is less than one. So a ball in a hundred dimensions has almost no volume at all.' },
      ] },

      { t: 'How big is 52 factorial?', sub: 'Stirling’s formula', s: [
        { k: 'draw', h: 'Add up the sticks',
          n: 'Shuffle a pack of cards. There are fifty two factorial orders. How big is that? Take logs, so the product becomes a sum. Log one, plus log two, plus log three: a row of sticks. Now join the tops. The area under the curve we can do exactly: n log n, minus n, plus one. Each slice uses half of the stick on its left and half of the one on its right. So every stick is used up, except the last. Half of that is left over. Add half of log n.',
          items: [
            lg.ax({ at: 3, xt: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }), ...Array.from({ length: 9 }, (_, i) => i + 2).map(k => seg(lg.X(k), lg.Y(0), lg.X(k), lg.Y(Math.log(k)), 'lime', { w: 5, at: 4 + (k - 2) * 0.09 })), say(lg.X(1.15), lg.Y(1.75), '$\\ln k$', { px: 24, col: 'lime', at: 4.5 }),
            ...Array.from({ length: 9 }, (_, i) => i + 1).map(k => ({ t: 'path', close: true, pts: [[lg.X(k), lg.Y(0)], [lg.X(k), lg.Y(Math.log(k))], [lg.X(k + 1), lg.Y(Math.log(k + 1))], [lg.X(k + 1), lg.Y(0)]], fill: k % 2 ? GOLD : BLUE, col: 'rgba(0,0,0,0)', w: 0.1, at: 6.9 + (k - 1) * 0.09 })), curve(lg, Math.log, 1, 10.2, { at: 5 }),
            { t: 'mover', x: lg.sx('(5.5-4.5*cos(0.5*t))'), y: lg.sy('ln(5.5-4.5*cos(0.5*t))'), r: 8, col: 'gold', at: 5.4 },
            seg(lg.X(10) + 7, lg.Y(0), lg.X(10) + 7, lg.Y(Math.log(10)), 'violet', { w: 9, at: 9 }),
            say(715, 190, '$n\\ln n-n+1$', { px: 24, col: 'gold', at: 6 }), say(735, 255, '$+\\frac12\\ln n$', { px: 24, col: 'violet', at: 9.3 }), say(735, 330, '$\\approx\\ln(n!)$', { px: 24, col: 'lime', at: 10 }) ] },
        { k: 'draw', h: 'The constant comes from a circle',
          n: 'Undo the logs, and n factorial is a constant, times root n, times n over e to the n. Slivers between the slices and the curve decide that constant, and Abraham de Moivre could not find it. It took an old product for pi. Two over one, times two over three, times four over three, times four over five. It hops above and below, and closes in on half of pi. That is John Wallis, sixteen fifty six. Feed it in, and the constant must be the root of two pi.',
          items: [
            say(630, 180, '$n!\\approx C\\,\\sqrt n\\left(\\dfrac ne\\right)^{\\!n}$', { px: 25, at: 0 }), wb.ax({ at: 2, xt: [4, 8, 12, 16], yt: [1.5, 2] }), say(wb.X(8.3), wb.Y(1.2) + 42, 'number of factors', { al: 'c', col: 'dim', at: 2 }),
            dash(wb.X(0), wb.Y(PI / 2), wb.X(16.6), wb.Y(PI / 2), 'lime', { at: 4.5 }), say(wb.X(16.6) + 8, wb.Y(PI / 2) , '$\\frac\\pi2$', { px: 25, col: 'lime', at: 4.5 }), { t: 'path', pts: wal.map(([k, p]) => [wb.X(k), wb.Y(p)]), col: 'gold', w: 2.2, at: 3, dur: 7 }, ...wal.map(([k, p], i) => dot(wb.X(k), wb.Y(p), 'gold', { r: 5.5, at: 3 + Math.min(i * 0.2, 1.9) })),
            say(wb.X(4.2), 135, '$\\frac21\\cdot\\frac23\\cdot\\frac43\\cdot\\frac45\\cdot\\frac65\\cdot\\frac67\\cdots$', { px: 24, at: 3 }), say(680, 430, '$C=\\sqrt{2\\pi}$', { px: 30, col: 'lime', at: 6 }) ] },
        { k: 'tbl', h: '$n!\\approx\\sqrt{2\\pi n}\\,\\left(\\dfrac ne\\right)^{n}$', rows: [['$n$', '$n!$', 'Stirling', 'too low by'], ['$5$', '$120$', '$118.0$', '$1.7\\%$'], ['$10$', '$3\\,628\\,800$', '$3\\,598\\,696$', '$0.83\\%$'], ['$52$', '$8.066\\times10^{67}$', '$8.053\\times10^{67}$', '$0.16\\%$']], at: [0, 1, 2, 3],
          n: 'That is Stirling’s formula. For five it says a hundred and eighteen. For ten it is under one percent low. And for your pack of cards, eight times ten to the sixty seven, within a sixth of a percent. The error is about one over twelve n. But careful: the percentage shrinks, while the gap itself grows. Ten factorial is already thirty thousand out.' },
        { k: 'calc', h: 'Counting digits', q: 'How many digits does $1000!$ have?', qn: 'How many digits does one thousand factorial have?',
          steps: [
            { s: 'Digits of $N$: $\\;\\lfloor\\log_{10}N\\rfloor+1$', why: '$10^2=100$ has three digits', n: 'A number between a hundred and a thousand has a log between two and three, and three digits. So: round the log down, and add one.' },
            { s: '$\\log_{10}1000!\\approx1000\\,(\\log_{10}1000-\\log_{10}e)+\\frac12\\log_{10}(2000\\pi)$', why: 'Stirling, with logs to base $10$', n: 'Take logs of Stirling. The big power comes down in front.' },
            { s: '$=1000\\,(3-0.434294)+1.8991$', why: 'one line of arithmetic', n: 'Log of a thousand is three. Log of e is nought point four three four. And the root gives one point nine.' },
            { s: '$=2565.706+1.899=2567.605$', why: 'the root adds about two more digits', n: 'Two thousand five hundred and sixty seven point six.' },
            { s: '$1000!$ has $2568$ digits', why: 'the error, $\\frac1{12000}$, moves the log by $0.00004$', n: 'So it has two thousand five hundred and sixty eight digits. The error is far too small to change that. And nobody multiplied anything.' } ] },
        { k: 'q', q: 'Stirling’s estimate of $20!$ is', qn: 'Stirling’s estimate of twenty factorial is what?',
          o: ['too high by about $0.4\\%$', 'too low by about $0.4\\%$', 'too low by about $8\\%$', 'too low by about $5\\%$'], c: 1, a: 'Too low by about $\\frac1{12\\times20}=\\frac1{240}\\approx0.42\\%$',
          w: ['Relative error $\\approx\\dfrac1{12n}$, and the estimate is always low', 'C is $\\frac1{12}$: it forgot the $n$; D is $\\frac1{20}$: it forgot the $12$'],
          an: 'Too low, by about one part in two hundred and forty, so nought point four percent. It is always low. Eight percent is a twelfth, which forgets the n.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: '$\\displaystyle\\Gamma(s)=\\int_0^\\infty x^{s-1}e^{-x}\\,dx$ for $s>0$, and $\\Gamma(\\frac12)=\\sqrt\\pi$.', ctxn: 'Gamma of s is defined by its integral, for positive s. You are told that Gamma of a half is root pi.',
          parts: [
            { q: 'Show that $\\Gamma(s+1)=s\\,\\Gamma(s)$ for $s>0$.', qn: 'Show that Gamma of s plus one is s times Gamma of s.', m: 3, a: ['M1 By parts on $\\int_0^\\infty x^se^{-x}dx$ with $u=x^s$, $dv=e^{-x}dx$', 'B1 $\\left[-x^se^{-x}\\right]_0^\\infty=0$, with a reason at each end', 'A1 What is left is $s\\int_0^\\infty x^{s-1}e^{-x}dx=s\\,\\Gamma(s)$'], w: 'Say why the bracket is $0$ at each end: it is a mark of its own.', an: 'By parts, with the power as u. Then say why the bracket vanishes at each end, because that is a mark on its own. What is left is s Gamma of s.' },
            { q: 'Find $\\Gamma(\\frac72)$ exactly.', qn: 'Find Gamma of seven halves, exactly.', m: 2, a: ['M1 $\\frac52\\cdot\\frac32\\cdot\\frac12\\cdot\\Gamma(\\frac12)$', 'A1 $\\frac{15}8\\sqrt\\pi$'], an: 'Come down three steps: five halves, three halves, a half, then root pi. Fifteen eighths of root pi.' },
            { q: 'Hence find $\\displaystyle\\int_0^\\infty x^6e^{-x^2}\\,dx$.', qn: 'Hence find the integral of x to the six, times e to the minus x squared.', m: 3, a: ['M1 $u=x^2$, $\\;dx=\\frac12u^{-1/2}du$', 'M1 $\\frac12\\int_0^\\infty u^{5/2}e^{-u}du=\\frac12\\Gamma(\\frac72)$', 'A1 $\\frac{15}{16}\\sqrt\\pi$'], an: 'Put u for x squared. x to the six is u cubed, and d x takes away a half power, so you have u to the five halves. That is half of Gamma of seven halves: fifteen sixteenths of root pi.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 3, 4, 5],
          p: ['$\\Gamma(s)=\\int_0^\\infty x^{s-1}e^{-x}dx$, $\\;\\Gamma(s+1)=s\\,\\Gamma(s)$, $\\;\\Gamma(n+1)=n!$', 'Write $s-1$ down first, then read off $s$', '$\\Gamma(\\frac12)=\\sqrt\\pi$: square the bell, and it goes round', '$B(x,y)=\\dfrac{\\Gamma(x)\\Gamma(y)}{\\Gamma(x+y)}$, and powers of $\\sin$ and $\\cos$', '$n!\\approx\\sqrt{2\\pi n}\\,(n/e)^n$, low by about $\\dfrac1{12n}$'],
          n: 'One integration by parts makes every factorial, and it never asks for whole numbers. Write down s minus one first. Then read off the answer. Half way between the dots sits root pi, because a bell, squared, is round. Two powers together make a fraction of Gammas. And for the giants, Stirling. So: a half factorial is half of root pi. Not such a silly question.' },
      ] },
    ],
  });
})();
