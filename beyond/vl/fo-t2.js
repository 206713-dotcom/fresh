// Fourier Series and Waves, topic 2: From series to transform. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the signal in time blue, its transform gold, waves and arrows lime or violet, noise and false tones rose, what is right green.
(function () {
  const PI = Math.PI, TAU = 2 * PI, NO = 'rgba(0,0,0,0)', f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4);
  const upTo = T => `((t+${T}-abs(t-${T}))/2)`;                    // time that stops at T
  const mx = (a, b) => `((${a}+${b}+abs(${a}-(${b})))/2)`, mn = (a, b) => `((${a}+${b}-abs(${a}-(${b})))/2)`;
  const pathOf = (N, P, more) => Object.assign({ t: 'path', pts: Array.from({ length: N + 1 }, (_, i) => P(i / N).map(f1)), w: 3.4 }, more);
  const moving = (N, P, more) => { const Q = Array.from({ length: N + 1 }, (_, i) => P(i / N)); return Q.slice(1).map((q, i) => Object.assign({ t: 'line', x1: Q[i][0], y1: Q[i][1], x2: q[0], y2: q[1], col: 'gold', w: 3.6, dur: .1 }, more)); };
  const T = (x, y, s, col, px, at, more) => Object.assign({ t: 'text', x, y, s, col, px, at }, more), sinc = v => v ? Math.sin(v) / v : 1;
  // the wheel: seven eighths of a turn from one picture to the next (0.9 s), clockwise
  const wheel = (cx, cy, R, a, more) => [{ t: 'circle', x: cx, y: cy, r: R, col: 'dim', w: 7, ...more }, { t: 'circle', x: cx, y: cy, r: R - 15, col: 'dim', w: 1.6, ...more }].concat([1, 2, 3].map(k => ({ t: 'line', x1: cx, y1: cy, x2: `${cx}+${R - 12}*cos(${a}+${k}*pi/2)`, y2: `${cy}+${R - 12}*sin(${a}+${k}*pi/2)`, col: 'dim', w: 3, dur: .1, ...more })), [
    { t: 'line', x1: cx, y1: cy, x2: `${cx}+${R - 12}*cos(${a})`, y2: `${cy}+${R - 12}*sin(${a})`, col: 'gold', w: 7, dur: .1, ...more }, { t: 'mover', x: `${cx}+${R}*cos(${a})`, y: `${cy}+${R}*sin(${a})`, r: 11, col: 'gold', ...more }]);
  const REAL = '(2*pi*0.875*t/0.9-pi/2)', FILM = '(2*pi*0.875*floor(t/0.9)-pi/2)';
  // one box out of many: the period grows from 4 to 20, the box stays 2 wide
  const PER = `(4+8*(1-cos(pi*${upTo(8)}/8)))`, boxAt = (k, P, more) => { const c = `480+30*${k}*${P}`; return [[`${c}-30`, 205, `${c}-30`, 145], [`${c}-30`, 145, `${c}+30`, 145], [`${c}+30`, 145, `${c}+30`, 205]].map(q => ({ t: 'line', x1: q[0], y1: q[1], x2: q[2], y2: q[3], col: 'blue', w: 3.4, dur: .3, ...more })); };
  const comb = (P, more) => Array.from({ length: 69 }, (_, i) => i - 34).map(n => ({ t: 'line', x1: `480+38*2*pi*${n}/${P}`, y1: 430, x2: `480+38*2*pi*${n}/${P}`, y2: n ? `430-130*sin(2*pi*${n}/${P})/(2*pi*${n}/${P})` : 300, col: 'gold', w: 4, dur: .3, ...more }));
  const OM = Array.from({ length: 241 }, (_, i) => -10.6 + 21.2 * i / 240);
  // the voice on its carrier
  const voice = x => .55 * Math.sin(x) + .35 * Math.sin(2.3 * x + 1) + .2 * Math.sin(4.1 * x), hump = (x, h, col, more) => [[-34, 0, 0, 1], [0, 1, 34, 0]].map(([a, p, b, q]) => ({ t: 'line', x1: `${x}+${a}`, y1: 470 - h * p, x2: `${x}+${b}`, y2: 470 - h * q, col, w: 4, dur: .3, ...more }));
  // the bell and its transform; s goes down to 0.4 and up to 1.6
  const S = '(1-0.6*sin(0.6*t))', bellT = (s, more) => moving(70, v => { const x = f4(-3.6 + 7.2 * v); return [f1(255 + 50 * x), typeof s === 'number' ? f1(400 - 170 * Math.exp(-x * x / 2 / s / s)) : `400-170*exp(-(${x})^2/(2*${s}^2))`]; }, { col: 'blue', ...more }), bellW = (s, more) => moving(70, v => { const w = f4(-6 + 12 * v); return [f1(705 + 31 * w), typeof s === 'number' ? f1(400 - 62 * s * 2.5066 * Math.exp(-s * s * w * w / 2)) : `400-62*2.5066*${s}*exp(-${s}^2*(${w})^2/2)`]; }, more);
  // a box sliding over a box, 110 px wide, centres from -1 to 1
  const C0 = 480, BW = 150, CT = `(${upTo(9)}/4.5-1)`, GX = `(${C0}+${BW}*${CT})`, OL = mx(C0 - BW / 2, `${GX}-${BW / 2}`), OR = mn(C0 + BW / 2, `${GX}+${BW / 2}`);
  const B3 = x => { const a = Math.abs(x); return a < .5 ? .75 - a * a : a < 1.5 ? (1.5 - a) ** 2 / 2 : 0; };
  // a tone that climbs from 1 to 7 kHz, measured 8 times in a millisecond
  const NU = `(1+6*${upTo(13)}/13)`, AP = `(4-abs(${NU}-4))`, TX = v => f1(90 + 780 * v);
  const LV = [[80, 240, 1], [380, 120, 2], [560, 60, 4], [680, 30, 8], [770, 15, 16]];

  BVL.add('fo-t2', {
    title: 'From series to transform',
    intro: 'A wheel that runs backwards on film, a clap that never repeats, a photo spoilt by a shaky hand. One idea covers all three: every signal has a second face, drawn in frequency instead of time.',
    chapters: [
      { t: 'The wheel that runs backwards', sub: 'Nobody touched the film', s: [
        { k: 'draw', h: 'Forwards, and backwards',
          n: "Here's a wheel, turning forwards. Watch the gold spoke. Now film it, with one picture every time the light flashes. On the film, it runs backwards. Nobody edited anything, and the camera isn't broken. And here's the unpleasant part: the same thing can happen to music. Record it carelessly, and you'll hear a whistle that nobody played.",
          items: [
            ...wheel(260, 300, 130, REAL, { at: 0, until: 2 }), ...wheel(260, 300, 130, REAL, { at: 2, dur: .1 }), T(260, 465, 'the real wheel', 'ink', 21, 0, { al: 'c' }), { t: 'path', pts: Array.from({ length: 21 }, (_, i) => { const a = -PI / 2 - .5 + i / 20; return [260 + 158 * Math.cos(a), 300 + 158 * Math.sin(a)]; }), col: 'green', w: 3, at: 0 }, { t: 'arrow', x1: 328, y1: 157, x2: 341, y2: 164, col: 'green', w: 3, at: 0 },
            ...wheel(700, 300, 130, FILM, { at: 2, dur: .1 }), { t: 'rect', x: 540, y: 135, w: 320, h: 330, col: 'dim', lw: 1.8, at: 2 }, T(700, 490, 'the film', 'ink', 21, 2, { al: 'c' }), { t: 'circle', x: 480, y: 300, r: '9*(1-4*(t/0.9-floor(t/0.9))+abs(1-4*(t/0.9-floor(t/0.9))))', fill: 'gold2', col: 'gold2', w: 1, at: 2, dur: .1 },
            { t: 'path', pts: Array.from({ length: 21 }, (_, i) => { const a = -PI / 2 + .5 - i / 20; return [700 + 148 * Math.cos(a), 300 + 148 * Math.sin(a)]; }), col: 'rose', w: 3, at: 3 }, { t: 'arrow', x1: 635, y1: 167, x2: 622, y2: 175, col: 'rose', w: 3, at: 3 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the spectrum of something that happens once', 'Say why short and pure do not go together', 'Smear a signal, and un-smear it', 'Turn music into numbers without false tones', 'Explain the fast Fourier transform'],
          n: "You'll explain the wheel yourself before the end. First we need the spectrum of something that never repeats." },
      ] },

      { t: 'Let the period go', sub: 'The Fourier transform', s: [
        { k: 'draw', h: 'Lines melt into a curve',
          n: "A Fourier series needs a shape that repeats. Then its waves sit on separate lines. But a clap of the hands happens once. So take a pulse that repeats, and let the period grow. The other pulses move away, and the lines crowd together. But the curve they hang from doesn't move. It belongs to the single pulse. Let the period go to infinity, and only the curve is left. That's the Fourier transform.",
          items: [
            { t: 'line', x1: 60, y1: 205, x2: 900, y2: 205, col: 'axis', w: 1.6, at: 0 }, T(900, 228, 'time $t$', 'dim', 18, 0, { al: 'r' }), { t: 'line', x1: 60, y1: 430, x2: 900, y2: 430, col: 'axis', w: 1.6, at: 1 }, T(900, 497, 'frequency $\\omega$', 'dim', 18, 1, { al: 'r' }),
            ...[-3, -2, -1, 0, 1, 2, 3].flatMap(k => boxAt(k, '4', { at: 0, until: 4 })), ...[-3, -2, -1, 0, 1, 2, 3].flatMap(k => boxAt(k, PER, { at: 4, dur: .1 })),
            T(90, 300, 'height of a line: $T c_n$', 'gold', 19, 1), ...comb('4', { at: 1, until: 4 }), ...comb(PER, { at: 4, until: 8, dim: true, dur: .1 }),
            { t: 'path', pts: OM.map(w => [f1(480 + 38 * w), f1(430 - 130 * sinc(w))]), col: 'lime', w: 1.8, dash: [6, 6], at: 5 }, { t: 'path', pts: OM.map(w => [f1(480 + 38 * w), f1(430 - 130 * sinc(w))]), col: 'gold', w: 5, at: 7, dur: 1.6 }, T(560, 310, '$\\hat f(\\omega) = \\dfrac{2\\sin\\omega}{\\omega}$', 'gold', 22, 8) ] },
        { k: 'eq', h: 'There and back',
          lines: ['\\hat f(\\omega) = \\int_{-\\infty}^{\\infty} f(t)\\,e^{-i\\omega t}\\,dt', 'f(t) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\hat f(\\omega)\\,e^{i\\omega t}\\,d\\omega'], at: [0, 2],
          note: 'Books put the $2\\pi$ in different places. Look first.',
          n: "Same recipe as before: multiply by an arrow that turns backwards, and add up, now over all time. That gives f hat of omega. To come back, turn the arrows forwards and add up all frequencies. Time tells you when. Frequency tells you what. Nothing is lost on the way." },
        { k: 'calc', h: 'A bump that dies away', q: '$f(t) = e^{-a|t|}$ with $a > 0$. Find $\\hat f(\\omega)$. What happens to it when the bump gets shorter?',
          qn: 'The function f is e to the minus a times the absolute value of t, and a is positive. Find its transform. And what happens to it when the bump gets shorter?',
          fig: [
            { t: 'graph', x: 590, y: 130, w: 320, h: 130, xr: [-4, 4], yr: [0, 1.1], fns: [{ f: 'exp(-abs(x))', col: 'blue' }] }, { t: 'graph', x: 590, y: 130, w: 320, h: 130, xr: [-4, 4], yr: [0, 1.1], acol: NO, fns: [{ f: 'exp(-3*abs(x))', col: 'lime' }] }, T(905, 282, '$t$', 'dim', 19), T(690, 165, '$a=1$', 'blue', 18, undefined, { al: 'r' }), T(765, 150, '$a=3$', 'lime', 18),
            { t: 'graph', x: 590, y: 330, w: 320, h: 120, xr: [-8, 8], yr: [0, 2.1], fns: [{ f: '2/(1+x^2)', col: 'blue' }], step: 2 }, { t: 'graph', x: 590, y: 330, w: 320, h: 120, xr: [-8, 8], yr: [0, 2.1], acol: NO, fns: [{ f: '6/(9+x^2)', col: 'lime' }], step: 3 }, T(905, 470, '$\\omega$', 'dim', 19, undefined, { step: 2 }), T(765, 325, '$\\hat f(\\omega)$', 'gold', 19, undefined, { step: 2 }) ],
          steps: [
            { s: 'Right half: $\\displaystyle\\int_0^\\infty e^{-(a+i\\omega)t}\\,dt = \\dfrac{1}{a+i\\omega}$', why: 'it vanishes at infinity, because $a > 0$', n: 'Start with the right half. The two exponents add, and at infinity everything is gone. One over a plus i omega.' },
            { s: 'Left half: $\\dfrac{1}{a-i\\omega}$', why: 'the mirror image: $\\omega \\to -\\omega$', n: 'The left half is its mirror image, so omega changes sign.' },
            { s: '$\\hat f(\\omega) = \\dfrac{1}{a+i\\omega} + \\dfrac{1}{a-i\\omega} = \\dfrac{2a}{a^2+\\omega^2}$', why: 'common denominator', n: 'Add them. The imaginary parts cancel: two a, over a squared plus omega squared. Real and even, just like f.' },
            { s: 'Half its height at $\\omega = a$: shorter bump, wider curve', why: 'check: $\\hat f(0) = \\tfrac2a$, the area under $f$', n: 'At omega equal to a it has dropped to half. So a large a, a short bump, gives a wide curve. Short means wide, again.' } ] },
        { k: 'tip', h: 'A check that takes five seconds',
          p: '$\\hat f(0) = \\displaystyle\\int f(t)\\,dt$: the area under $f$. So compare. If your transform at $\\omega = 0$ is not the area, look for a lost $2$ or $\\pi$.',
          n: "Exam tip: always test your answer at omega equals zero. There the arrow doesn't turn, so f hat of zero is simply the area under f. If it isn't, you've lost a factor of two, or a pi." },
      ] },

      { t: 'The dictionary', sub: 'What a change in time does in frequency', s: [
        { k: 'tbl', h: 'Two languages',
          rows: [['In time', 'In frequency'], ['later by $a$: $f(t-a)$', '$e^{-i\\omega a}\\,\\hat f(\\omega)$'], ['faster: $f(at)$, $a>0$', '$\\tfrac1a\\,\\hat f\\!\\left(\\tfrac\\omega a\\right)$'], ["slope: $f'(t)$", '$i\\omega\\,\\hat f(\\omega)$'], ['times a wave: $f(t)\\,e^{i\\omega_c t}$', '$\\hat f(\\omega - \\omega_c)$'], ['energy: $\\int |f|^2\\,dt$', '$\\tfrac{1}{2\\pi}\\int |\\hat f|^2\\,d\\omega$']],
          n: "Two languages need a dictionary. Later in time: the arrows turn, and their lengths stay. Twice as fast: the spectrum is twice as wide. A derivative becomes i omega. Multiply by a wave, and the spectrum moves. And both faces hold the same energy, once you divide by two pi." },
        { k: 'q', q: 'The area under $f(t)$ is $5$. What is the transform of $f(2t)$ at $\\omega = 0$?',
          qn: 'The area under f of t is five. What is the transform of f of two t, at omega equals zero?',
          o: ['$5$', '$10$', '$2.5$', '$0$'], c: 2, a: '$2.5$',
          w: ['At $\\omega = 0$ the transform is the area. $f(2t)$ is half as wide and just as tall', 'The rule says the same: $\\tfrac12\\hat f(0)$', '$5$ forgets the $\\tfrac1a$; $10$ multiplies instead of dividing'],
          an: 'Two and a half. At zero you get the area, and f of two t is the same shape, half as wide. Five forgets the one over a in the dictionary.' },
        { k: 'draw', h: 'How a voice gets on the air',
          n: "That fourth line is radio. Take a voice, with frequencies up to four kilohertz. Multiply it by a wave of a thousand kilohertz. A cosine is two turning arrows, so you get two copies of the voice, half as tall, moved a thousand up and a thousand down. So the station fills nine hundred and ninety six to a thousand and four. The next one needs its own eight. At home, multiply by the same wave again, and one copy slides back to zero. There's the voice.",
          items: [
            { t: 'line', x1: 80, y1: 205, x2: 880, y2: 205, col: 'axis', w: 1.6, at: 1 }, pathOf(200, v => [80 + 800 * v, 205 - 62 * voice(18 * v)], { col: 'blue', at: 1, until: 2 }), pathOf(1400, v => [80 + 800 * v, 205 - 62 * voice(18 * v) * Math.cos(190 * v)], { col: 'gold', w: 1.8, at: 2, dur: 2 }), pathOf(200, v => [80 + 800 * v, 205 - 62 * voice(18 * v)], { col: 'blue', w: 2, dash: [7, 6], at: 2.3 }), T(880, 285, 'time', 'dim', 18, 1, { al: 'r' }), T(80, 118, 'the voice', 'blue', 19, 1), T(880, 118, 'voice $\\times\\,\\cos\\omega_c t$', 'gold', 19, 2, { al: 'r' }),
            { t: 'line', x1: 60, y1: 470, x2: 900, y2: 470, col: 'axis', w: 1.8, at: 1 }, ...[[160, '$-1000$'], [480, '$0$'], [800, '$1000$ kHz']].map(([x, s]) => T(x, 495, s, 'dim', 18, 1, { al: 'c' })),
            ...hump('480', 130, 'blue', { at: 1, until: 3 }), ...hump('480', 130, 'dim', { at: 3, w: 1.6, dash: [5, 5] }), ...hump(`(480+320*sin(pi/2*${upTo(3)}/3)^2)`, 65, 'gold', { at: 3, dur: .1 }), ...hump(`(480-320*sin(pi/2*${upTo(3)}/3)^2)`, 65, 'gold', { at: 3, dur: .1 }),
            T(800, 375, '996 to 1004', 'gold', 19, 4, { al: 'c' }), ...hump(`(800-320*sin(pi/2*${upTo(3)}/3)^2)`, 65, 'green', { at: 6, dur: .1 }), T(530, 415, 'home again', 'green', 19, 7) ] },
        { k: 'q', q: "Transform the equation $y'' + 3y = f$. You get",
          qn: 'Transform this equation: the second derivative of y, plus three y, equals f. What do you get?',
          o: ['$(3+\\omega^2)\\,\\hat y = \\hat f$', '$(3-\\omega^2)\\,\\hat y = \\hat f$', '$(3+i\\omega)\\,\\hat y = \\hat f$', "$\\hat y'' + 3\\hat y = \\hat f$"], c: 1, a: '$(3-\\omega^2)\\,\\hat y = \\hat f$',
          w: ["Each derivative is a factor $i\\omega$, and $(i\\omega)^2 = -\\omega^2$", 'A forgets that $i^2 = -1$; C differentiates only once', 'D has not used the rule: the derivatives should be gone'],
          an: 'Three minus omega squared, times y hat. Each derivative gives i omega, and i squared is minus one. The first option forgets that sign. And look what happened: a differential equation has become a division.' },
      ] },

      { t: 'Never both', sub: 'The uncertainty relation', s: [
        { k: 'draw', h: 'Squeeze one, and the other spreads',
          n: "Here's the most useful shape of all, the bell curve. Its transform is a bell again. Now squeeze the left one, and watch the right. It goes wide and flat. Stretch it, and the other turns into a needle. So you can be short in time, or narrow in frequency. Never both. Multiply the two spreads, and you get at least a half. Only the bell gets down to exactly a half.",
          items: [
            { t: 'line', x1: 70, y1: 400, x2: 440, y2: 400, col: 'axis', w: 1.8, at: 0 }, { t: 'line', x1: 515, y1: 400, x2: 895, y2: 400, col: 'axis', w: 1.8, at: 1 }, T(440, 424, 'time $t$', 'dim', 18, 0, { al: 'r' }), T(895, 424, 'frequency $\\omega$', 'dim', 18, 1, { al: 'r' }),
            ...bellT(1, { at: 0, until: 2 }), ...bellW(1, { at: 1, until: 2 }), ...bellT(S, { at: 2 }), ...bellW(S, { at: 2 }), T(80, 150, '$e^{-t^2/2s^2}$', 'blue', 22, 0), T(895, 150, '$s\\sqrt{2\\pi}\\;e^{-s^2\\omega^2/2}$', 'gold', 22, 1, { al: 'r' }),
            T(480, 482, '$\\Delta t\\cdot\\Delta\\omega \\ge \\dfrac12$', 'gold2', 28, 7, { al: 'c' }) ] },
        { k: 'calc', h: 'Is it still green?', q: 'A green laser, $\\lambda = 530\\,\\text{nm}$, gives a flash with $\\Delta t = 5.0\\,\\text{fs}$. How wide is its range of colours, at the least? ($c = 3.00\\times10^8\\,\\text{m s}^{-1}$)',
          qn: 'A green laser, of wavelength five hundred and thirty nanometres, gives a flash with a spread of five femtoseconds. How wide is its range of colours, at the least?',
          fig: [
            pathOf(300, v => { const x = -1 + 2 * v; return [590 + 320 * v, 230 - 85 * Math.exp(-x * x * 5) * Math.cos(26 * x)]; }, { col: 'green' }), { t: 'line', x1: 590, y1: 230, x2: 910, y2: 230, col: 'axis', w: 1.4 }, T(750, 128, 'a few waves long', 'green', 18, undefined, { al: 'c' }),
            { t: 'graph', x: 590, y: 340, w: 320, h: 100, xr: [450, 610], yr: [0, 1.1], fns: [{ f: 'exp(-((x-530)/14.9)^2/2)', col: 'gold', fill: 'rgba(232,189,98,.25)' }], step: 2 }, T(750, 462, '$530 \\pm 15$ nm', 'gold', 19, undefined, { al: 'c', step: 2 }) ],
          steps: [
            { s: '$\\Delta\\omega \\ge \\dfrac{1}{2\\Delta t} = \\dfrac{1}{2(5.0\\times10^{-15})} = 1.0\\times10^{14}\\,\\text{s}^{-1}$', why: 'femto is $10^{-15}$', n: 'One over two delta t: ten to the fourteen per second. It sounds enormous.' },
            { s: '$\\omega = \\dfrac{2\\pi c}{\\lambda} = 3.56\\times10^{15}\\,\\text{s}^{-1}$', why: 'the frequency of the light itself', n: 'But compare it with the light itself. Two pi c over lambda is thirty six times as large.' },
            { s: '$\\dfrac{\\Delta\\omega}{\\omega} = 2.8\\%, \\quad \\Delta\\lambda \\approx 2.8\\% \\times 530 = 15\\,\\text{nm}$', why: 'small changes: the same percentage', n: 'So the spread is two point eight per cent, and two point eight per cent of the wavelength is fifteen nanometres. Still green.' },
            { s: '$\\Delta t = 0.5\\,\\text{fs}$: $\\;28\\%$, or $\\pm150\\,\\text{nm}$. White.', why: 'ten times shorter, ten times wider', n: 'Make the flash ten times shorter, and the colours spread ten times wider, over everything you can see. So a green flash that short does not exist. It has to be white.' } ] },
        { k: 'q', q: 'A note lasts only a moment, with $\\Delta t = 0.10\\,\\text{s}$. How well can its frequency $\\nu = \\tfrac{\\omega}{2\\pi}$ be fixed, at best?',
          qn: 'A note lasts only a moment, with a spread in time of nought point one seconds. How well can its frequency, in hertz, be fixed at best?',
          o: ['$\\Delta\\nu = 0.80\\,\\text{Hz}$', '$\\Delta\\nu = 5.0\\,\\text{Hz}$', '$\\Delta\\nu = 0.050\\,\\text{Hz}$', 'as well as you like, with a good enough meter'], c: 0, a: '$\\Delta\\nu = \\dfrac{1}{4\\pi\\Delta t} = 0.80\\,\\text{Hz}$',
          w: ['$\\Delta\\omega \\ge \\tfrac{1}{2(0.10)} = 5.0\\,\\text{s}^{-1}$, and $\\Delta\\nu = \\tfrac{5.0}{2\\pi}$', '$5.0$ is $\\Delta\\omega$: divide by $2\\pi$ to get hertz', '$0.050$ multiplies by $\\Delta t$ where it should divide', 'A better meter cannot help: the note itself has no sharper pitch'],
          an: "Nought point eight hertz. Delta omega is at least five per second, and hertz needs another two pi. And no, a better meter won't help. The note itself hasn't got a sharper pitch. That's Heisenberg's uncertainty too: a particle is a wave, and a wave doesn't have both." },
      ] },

      { t: 'Smear and un-smear', sub: 'Convolution', s: [
        { k: 'draw', h: 'A box smeared by a box',
          n: "A shaky hand spoils a photo: every point becomes the same little streak, and all the streaks are added. That's called a convolution. Take the simplest one, a box smeared by a box. Slide the second over the first, and at each place write down how much they overlap. More and more, then all of it, then less again. Out comes a triangle. Smear once more, and it's a smooth hump, close to a bell. That's why sums of many random things come out as bells.",
          items: [
            { t: 'line', x1: 120, y1: 250, x2: 840, y2: 250, col: 'axis', w: 1.6, at: 2 }, { t: 'path', pts: [[C0 - BW / 2, 250], [C0 - BW / 2, 140], [C0 + BW / 2, 140], [C0 + BW / 2, 250]], col: 'blue', w: 4, at: 2 }, T(C0, 120, 'the box', 'blue', 19, 2, { al: 'c' }),
            ...Array.from({ length: 11 }, (_, i) => ({ t: 'line', x1: OL, y1: 145.5 + 10 * i, x2: OR, y2: 145.5 + 10 * i, col: 'rgba(232,189,98,.42)', w: 10, at: 3, dur: .1 })),
            ...[[`${GX}-${BW / 2}`, 250, `${GX}-${BW / 2}`, 140], [`${GX}-${BW / 2}`, 140, `${GX}+${BW / 2}`, 140], [`${GX}+${BW / 2}`, 140, `${GX}+${BW / 2}`, 250]].map(q => ({ t: 'line', x1: q[0], y1: q[1], x2: q[2], y2: q[3], col: 'lime', w: 3.4, at: 3, dur: .1 })), T(150, 185, 'overlap', 'gold', 21, 3.5),
            { t: 'line', x1: 120, y1: 480, x2: 840, y2: 480, col: 'axis', w: 1.6, at: 3 }, { t: 'line', x1: C0 - BW, y1: 480, x2: `${C0}+${BW}*${mn(CT, 0)}`, y2: `480-160*(1+${mn(CT, 0)})`, col: 'gold', w: 4.4, at: 3, dur: .1 }, { t: 'line', x1: `${C0}+${BW}*${mn(CT, 0)}`, y1: `480-160*(1+${mn(CT, 0)})`, x2: GX, y2: `480-160*(1-abs(${CT}))`, col: 'gold', w: 4.4, at: 3, dur: .1 }, { t: 'mover', x: GX, y: `480-160*(1-abs(${CT}))`, r: 8, col: 'gold2', at: 3 }, { t: 'line', x1: GX, y1: 256, x2: GX, y2: `480-160*(1-abs(${CT}))`, col: 'dim', w: 1.4, dash: [5, 6], at: 3, dur: .1 },
            T(150, 400, 'how much', 'gold', 21, 3.5), pathOf(200, v => { const x = -1.5 + 3 * v; return [C0 + BW * x, 480 - 160 * B3(x)]; }, { col: 'rose', at: 6, dur: 2 }), T(660, 400, 'smeared twice', 'rose', 19, 6) ] },
        { k: 'draw', h: 'By hand, with lists',
          n: "With lists you can do it by hand. Smear one, two, three with one, one, one. The one sets off a copy. The two sets off a copy twice as tall, one place later. The three, three times as tall, later again. Now add down the columns: one, three, six, five, three. A quick check: the sums are six and three, and the new list adds up to eighteen. And you've done this before. It's long multiplication, without the carrying.",
          items: [
            T(480, 128, '$(1, 2, 3) * (1, 1, 1)$', 'blue', 25, 1, { al: 'c' }),
            ...[[1, 1, 1, '', ''], ['', 2, 2, 2, ''], ['', '', 3, 3, 3]].flatMap((r, i) => [{ t: 'cells', x: 325, y: 165 + 68 * i, cell: 66, rows: [r], cols: [r.map(v => v === '' ? null : ['lime', 'blue', 'violet'][i])], at: 2 + i }, T(300, 198 + 68 * i, ['$1\\times$', '$2\\times$', '$3\\times$'][i], ['lime', 'blue', 'violet'][i], 22, 2 + i, { al: 'r' })]),
            { t: 'line', x1: 315, y1: 377, x2: 665, y2: 377, col: 'ink', w: 2.4, at: 5 }, { t: 'cells', x: 325, y: 386, cell: 66, rows: [[1, 3, 6, 5, 3]], cols: [['gold', 'gold', 'gold', 'gold', 'gold']], at: 5 }, T(690, 420, '$6 \\times 3 = 18$', 'green', 21, 6), T(480, 497, '$321 \\times 111 = 35\\,631$', 'dim', 22, 8, { al: 'c' }) ] },
        { k: 'eq', h: 'The convolution theorem',
          lines: ['(f*g)(t) = \\int_{-\\infty}^{\\infty} f(u)\\,g(t-u)\\,du', '\\widehat{f*g}(\\omega) = \\int f(u)\\,e^{-i\\omega u}\\,du\\cdot\\int g(v)\\,e^{-i\\omega v}\\,dv', '\\widehat{f*g} = \\hat f\\cdot\\hat g'], at: [0, 1.5, 3], box: 2,
          note: 'The middle step: put $t = u + v$, so $e^{-i\\omega t} = e^{-i\\omega u}\\,e^{-i\\omega v}$.',
          n: "In symbols: each value f of u sets off its own copy of g, starting at u. Now transform it. Write t as u plus v, and the exponential splits into two factors, one for each. So the double integral falls apart into two single ones. Smearing in time is plain multiplication in frequency." },
        { k: 'tip', warn: true, h: 'Which product?', wrong: '$\\widehat{f\\cdot g} = \\hat f\\cdot\\hat g$',
          p: 'The product belongs to the **convolution**: $\\widehat{f*g} = \\hat f\\cdot\\hat g$. A plain product $f\\cdot g$ in time becomes a smear in frequency.'.split('**').join(''), strikeAt: 1,
          n: "Here's a slip that costs marks: the transform of f times g is f hat times g hat. It isn't. Only the convolution turns into a product. Multiply two signals in time, and you smear their spectra instead." },
        { k: 'draw', h: 'Undo it: divide',
          n: "So un-smearing should be a division. A soft blur hardly touches the slow waves, and nearly wipes out the fast ones. Divide, and every wave gets its height back. But there's always a little noise, and you divide that as well. Where the blur left one part in three thousand, the noise comes out three thousand times as big. So divide only where the signal is above the noise, and give up the rest. Astronomers did that with the Hubble telescope for three years, until somebody flew up and corrected its mirror.",
          items: [
            { t: 'graph', x: 90, y: 160, w: 350, h: 260, xr: [0, 4], yr: [0, 1.6], fns: [{ f: 'exp(-x^2/2)', col: 'gold', fill: 'rgba(232,189,98,.18)' }], at: 1 }, { t: 'graph', x: 90, y: 160, w: 350, h: 260, xr: [0, 4], yr: [0, 1.6], acol: NO, fns: [{ f: '0.02+0.008*sin(40*x)', col: 'rose', w: 2.6 }], at: 3 }, T(105, 130, 'the blurred photo', 'gold', 20, 1), T(330, 385, 'noise', 'rose', 19, 3),
            { t: 'graph', x: 530, y: 160, w: 350, h: 260, xr: [0, 4], yr: [0, 1.6], fns: [{ f: '1', col: 'gold' }], at: 2 }, { t: 'graph', x: 530, y: 160, w: 350, h: 260, xr: [0, 4], yr: [0, 1.6], acol: NO, fns: [{ f: '(0.02+0.008*sin(40*x))*exp(x^2/2)', col: 'rose', w: 2.6, b: 3.1 }], at: 4, dur: 3 }, T(545, 130, 'after dividing', 'gold', 20, 2),
            { t: 'line', x1: 745, y1: 160, x2: 745, y2: 420, col: 'green', w: 2.4, dash: [7, 6], at: 5 }, T(735, 300, 'keep', 'green', 21, 5, { al: 'r' }), T(800, 300, 'give up', 'rose', 19, 5),
            T(90, 448, 'slow waves', 'dim', 18, 1), T(440, 448, 'fast waves', 'dim', 18, 1, { al: 'r' }), T(530, 448, 'slow waves', 'dim', 18, 2), T(880, 448, 'fast waves', 'dim', 18, 2, { al: 'r' }), T(480, 497, 'blur of width $s$: $\\;\\times\\,e^{-s^2\\omega^2/2}$. At $s\\omega = 4$: $\\;e^{8} = 2981$', 'ink', 20, 4, { al: 'c' }) ] },
        { k: 'q', q: 'What is $(2, 1) * (3, 5)$?',
          qn: 'What is the list two, one, convolved with the list three, five?',
          o: ['$(6, 5)$', '$(6, 13, 5)$', '$(5, 6)$', '$(6, 10, 3, 5)$'], c: 1, a: '$(6, 13, 5)$',
          w: ['$2\\times(3,5) = (6, 10)$, then $1\\times(3,5)$ one place later: $(6, 10+3, 5)$', '$(6,5)$ multiplies place by place', '$(6,10,3,5)$ forgets to add where the copies overlap', 'Check: $3\\times8 = 24 = 6+13+5$'],
          an: 'Six, thirteen, five. Two copies, six and ten, then three and five, one place later. They meet in the middle: ten plus three. Six, five is the usual slip, multiplying place by place. Check the sums: three times eight is twenty four.' },
      ] },

      { t: 'Music as numbers', sub: 'Sampling, and the wheel again', s: [
        { k: 'draw', h: 'Let the tone climb',
          n: "A computer keeps music as a list of numbers, measured here eight thousand times a second. A tone of one kilohertz gets eight dots in each wave. Plenty. Now let it climb, and watch the dots. Up to four kilohertz all is well, with two dots for each wave. Above that, the same dots fit a slower wave too, and that's the one you hear, sinking again. At seven kilohertz, the dots are exactly those of one. And there's the wheel. Seven eighths of a turn forwards looks just like one eighth back.",
          items: [
            { t: 'line', x1: 90, y1: 220, x2: 885, y2: 220, col: 'axis', w: 1.6, at: 0 }, T(885, 305, '1 ms', 'dim', 18, 0, { al: 'r' }),
            pathOf(200, v => [TX(v), 220 - 72 * Math.cos(TAU * v)], { col: 'blue', w: 2.6, at: 1, until: 3 }), ...Array.from({ length: 9 }, (_, n) => ({ t: 'circle', x: TX(n / 8), y: f1(220 - 72 * Math.cos(TAU * n / 8)), r: 8, fill: 'rose', col: 'rose', at: 1, until: 3 })),
            ...moving(190, v => [TX(v), `220-72*cos(2*pi*${NU}*${f4(v)})`], { col: 'blue', w: 2.2, at: 3 }), ...moving(90, v => [TX(v), `220-72*cos(2*pi*${AP}*${f4(v)})`], { col: 'gold', w: 4.4, at: 3 }),
            ...Array.from({ length: 9 }, (_, n) => ({ t: 'circle', x: TX(n / 8), y: `220-72*cos(2*pi*${NU}*${n}/8)`, r: 8, fill: 'rose', col: 'rose', at: 3, dur: .1 })),
            { t: 'arrow', x1: 90, y1: 430, x2: 885, y2: 430, col: 'axis', w: 2, at: 1 }, ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => T(90 + 95 * n, 455, String(n), 'dim', 18, 1, { al: 'c' })), T(885, 482, 'kHz', 'dim', 18, 1, { al: 'r' }), { t: 'line', x1: 470, y1: 345, x2: 470, y2: 430, col: 'green', w: 2.4, dash: [6, 6], at: 4 }, T(470, 330, 'half the rate', 'green', 19, 4, { al: 'c' }),
            { t: 'mover', x: `90+95*${NU}`, y: 405, r: 10, col: 'blue', at: 3 }, { t: 'mover', x: `90+95*${AP}`, y: 375, r: 10, col: 'gold', at: 3 }, T(90, 498, 'played', 'blue', 20, 3), T(210, 498, 'heard', 'gold', 20, 3) ] },
        { k: 'def', term: 'The sampling theorem',
          text: 'If $f$ contains no frequency of $B$ hertz or above, its values $2B$ times a second fix it completely, everywhere in between as well. A tone $\\nu$ above half the sampling rate $f_s$ comes back as the false tone $|\\nu - f_s|$ (for $\\tfrac{f_s}2 < \\nu < f_s$): **aliasing**.'.split('**').join(''),
          n: "If nothing reaches B hertz, then two B values a second fix the whole signal. Not roughly. Every moment in between. People hear up to about twenty kilohertz, so a CD takes forty four thousand one hundred values a second. And a tone of thirty kilohertz, which nobody can hear? Unfiltered, it comes back as fourteen point one, and that's your whistle. So every recorder filters first. Afterwards it's too late." },
        { k: 'q', q: 'A tone of $9$ kHz is recorded at $16\\,000$ values a second, with no filter. What do you hear?',
          qn: 'A tone of nine kilohertz is recorded at sixteen thousand values a second, with no filter. What do you hear?',
          o: ['$9$ kHz', '$7$ kHz', '$1$ kHz', 'nothing'], c: 1, a: '$7$ kHz',
          w: ['Half the rate is $8$ kHz, so $9$ is too high: $|9 - 16| = 7$', '$9$ would need more than $18\\,000$ values a second', '$1$ measures from half the rate. The tone folds back to $8 - 1$'],
          an: 'Seven. Half the rate is eight, and nine is one above it, so it folds back to one below. One kilohertz is only how far you went over. To keep the nine, you need more than eighteen thousand values.' },
      ] },

      { t: 'A second instead of half a day', sub: 'The fast Fourier transform', s: [
        { k: 'calc', h: 'The transform of four numbers', q: '$X_k = \\displaystyle\\sum_{n=0}^{3} x_n\\,(-i)^{kn}$. Find $X_0, X_1, X_2, X_3$ for $x = (1, 2, 3, 4)$.',
          qn: 'For a list of four numbers, the transform uses arrows that turn in quarters, powers of minus i. Find it for the list one, two, three, four.',
          fig: [
            { t: 'line', x1: 590, y1: 300, x2: 910, y2: 300, col: 'axis', w: 1.6 }, { t: 'line', x1: 790, y1: 145, x2: 790, y2: 460, col: 'axis', w: 1.6 },
            ...[[790, 300, 840, 300, 'lime', '1', 818, 282], [840, 300, 840, 400, 'blue', '2', 858, 350], [840, 400, 690, 400, 'violet', '3', 765, 420], [690, 400, 690, 200, 'rose', '4', 672, 320]].flatMap(([a, b, c, d, col, s, x, y]) => [{ t: 'arrow', x1: a, y1: b, x2: c, y2: d, col, w: 4.4, step: 1 }, T(x, y, `$${s}$`, col, 20, undefined, { al: 'c', step: 1 })]),
            { t: 'arrow', x1: 790, y1: 300, x2: 694, y2: 204, col: 'gold', w: 5, step: 1 }, T(700, 175, '$X_1 = -2 + 2i$', 'gold', 20, undefined, { al: 'c', step: 1 }) ],
          steps: [
            { s: '$X_0 = 1 + 2 + 3 + 4 = 10$', why: 'no turning: just the sum', n: 'For k equal to zero nothing turns. Just add: ten.' },
            { s: '$X_1 = 1 - 2i - 3 + 4i = -2 + 2i$', why: 'each term a quarter turn further back', n: 'For k equal to one, each number is turned a quarter further back. One to the right, two down, three left, four up. You end at minus two plus two i.' },
            { s: '$X_2 = 1 - 2 + 3 - 4 = -2, \\quad X_3 = -2 - 2i$', why: 'real numbers: $X_3 = \\overline{X_1}$', n: 'For two they turn by halves: plus, minus, plus, minus. And X three is the mirror image of X one, because the numbers are real.' },
            { s: '$\\dfrac14(100 + 8 + 4 + 8) = 30 = 1 + 4 + 9 + 16\\ \\checkmark$', why: 'the energy rule, for lists', n: 'Check the energy. A quarter of a hundred, eight, four and eight is thirty. And one, four, nine and sixteen make thirty too.' } ] },
        { k: 'draw', h: 'Halve it, and halve it again',
          n: "Done like that, N numbers take N squared steps. Now take the even places and the odd places apart. That's two transforms of half the length, plus N small steps to join them: about half the work. And if halving once is good, halve again. And again, until the squares are gone, and only the joining is left: N steps for each halving. A million numbers then take twenty million steps, not a million million. If the quick way takes a second, the slow way takes over fourteen hours.",
          items: [
            ...LV.flatMap(([x, s, m], j) => Array.from({ length: m }, (_, i) => ({ t: 'rect', x, y: 130 + s * i, w: s, h: s, col: 'gold', lw: j > 2 ? 1.4 : 2.4, fill: 'rgba(232,189,98,.3)', at: [0, 2, 3, 4, 4.4][j] }))),
            ...[[200, '$N^2$', 0], [440, '$\\tfrac12N^2$', 2], [590, '$\\tfrac14N^2$', 3], [695, '$\\tfrac18N^2$', 4], [787, '$\\cdots$', 4.4]].map(([x, s, at]) => T(x, 396, s, 'gold', 21, at, { al: 'c' })), ...[[440, '$+\\,N$', 2.5], [590, '$+\\,2N$', 3.4], [695, '$+\\,3N$', 4.2]].map(([x, s, at]) => T(x, 430, s, 'lime', 20, at, { al: 'c' })),
            { t: 'line', x1: 855, y1: 130, x2: 855, y2: 370, col: 'lime', w: 5, at: 4.6 }, T(868, 250, '$N$', 'lime', 21, 4.6), T(480, 490, 'in the end: $\\;N\\log_2N$ steps', 'lime', 26, 5, { al: 'c' }) ] },
        { k: 'tip', more: true, h: 'The notebook nobody opened',
          p: '1963: to tell a bomb test from an earthquake you need spectra from many stations. Richard Garwin saw John Tukey scribbling a faster way, and got James Cooley to program it. Published in 1965. Gauss had written it down in 1805, for the orbits of asteroids.',
          n: "In nineteen sixty three, people wanted to tell bomb tests from earthquakes, and that takes a lot of spectra. Richard Garwin saw John Tukey scribble a faster method in a meeting, and got James Cooley to program it, without saying what it was for. Later, historians found it in Gauss's papers from eighteen hundred and five. He hadn't thought it worth publishing." },
      ] },

      { t: 'Exam practice', sub: 'One box, three ways', s: [
        { k: 'xq', ctx: 'The box $f(t) = 1$ for $|t| < \\tfrac12$, and $0$ elsewhere. The triangle $g(t) = 1 - |t|$ for $|t| < 1$, and $0$ elsewhere.',
          ctxn: 'Take the box f, which is one between minus a half and a half, and zero elsewhere. And the triangle g, one minus the absolute value of t, between minus one and one.',
          fig: [{ t: 'graph', x: 600, y: 300, w: 300, h: 140, xr: [-1.5, 1.5], yr: [0, 1.15], fns: [{ f: '(sign(x+0.5)-sign(x-0.5))/2', col: 'blue' }] }, { t: 'graph', x: 600, y: 300, w: 300, h: 140, xr: [-1.5, 1.5], yr: [0, 1.15], acol: NO, fns: [{ f: '(1-abs(x)+abs(1-abs(x)))/2', col: 'gold' }] }, T(810, 325, '$f$', 'blue', 21), T(855, 390, '$g$', 'gold', 21), T(895, 460, '$t$', 'dim', 19)],
          parts: [
            { q: 'Show that $\\hat f(\\omega) = \\dfrac{\\sin(\\omega/2)}{\\omega/2}$.', qn: 'Show that f hat is sine of half omega, over half omega.', m: 3,
              a: ['M1 $\\hat f = \\displaystyle\\int_{-1/2}^{1/2} e^{-i\\omega t}\\,dt$', 'M1 $= \\dfrac{e^{i\\omega/2} - e^{-i\\omega/2}}{i\\omega}$', 'A1 $= \\dfrac{2i\\sin(\\omega/2)}{i\\omega} = \\dfrac{\\sin(\\omega/2)}{\\omega/2}$'],
              an: 'Integrate the exponential from minus a half to a half. The difference of the two ends is two i times sine of half omega. The i cancels, and there it is.' },
            { q: 'Write down $\\hat g(\\omega)$, with a reason.', qn: 'Write down g hat, with a reason.', m: 2, a: ['M1 $g = f * f$, so $\\hat g = \\hat f\\cdot\\hat f$', 'A1 $\\hat g = \\left(\\dfrac{\\sin(\\omega/2)}{\\omega/2}\\right)^2$'], w: 'Check: $\\hat g(0) = 1$, the area of the triangle.',
              an: 'The triangle is the box smeared by itself, as we saw. So its transform is the square. The reason is worth a mark, so write it.' },
            { q: 'Use the energy rule for $f$ to find $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\sin^2u}{u^2}\\,du$.', qn: 'Use the energy rule for f to find the integral of sine squared u over u squared, over all u.', m: 3,
              a: ['M1 $1 = \\displaystyle\\int f^2\\,dt = \\dfrac{1}{2\\pi}\\int \\hat f^2\\,d\\omega$', 'M1 $u = \\tfrac\\omega2$, $\\;d\\omega = 2\\,du$', 'A1 $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\sin^2u}{u^2}\\,du = \\pi$'], w: 'Losing the $2$ from $d\\omega = 2\\,du$ gives $2\\pi$.',
              an: "The box has energy one. So one over two pi, times the integral of f hat squared, is one. Put u for half omega, and the integral is pi. You'd have trouble doing that one directly." } ] },
        { k: 'sum', h: 'What to take with you',
          p: ['$\\hat f(\\omega) = \\displaystyle\\int f(t)\\,e^{-i\\omega t}\\,dt$, and $\\hat f(0)$ is the area', 'Short in time, wide in frequency: $\\Delta t\\cdot\\Delta\\omega \\ge \\tfrac12$', 'Smearing is a product: $\\widehat{f*g} = \\hat f\\cdot\\hat g$', 'Sample at more than twice the highest frequency, and filter first', 'The fast transform: $N\\log_2N$ steps, not $N^2$'],
          n: "So every signal has two faces. Short in one is wide in the other. A smear in one is a product in the other, and a product you can undo. Measure often enough, and a list of numbers is the music. Too seldom, and it lies to you. So next time a wheel runs backwards in a film, you know exactly who to blame: twenty four pictures a second." },
      ] },
    ],
  });
})();
