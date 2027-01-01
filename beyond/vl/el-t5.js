// Electronics and Signals, topic 5. Waves on wires, and machines that hold still. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the signal on the wire gold, what comes back and errors rose, the cable blue, fields and the calm result lime, the controller violet.
(function () {
  const PI = Math.PI, f3 = v => (+v).toFixed(4);
  // a moving curve: short lines whose ends are expressions in t. y(x) gives the expression at x.
  const curve = (x0, x1, n, y, o) => Array.from({ length: n }, (_, i) => { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; return Object.assign({ t: 'line', x1: a, x2: b, y1: y(a), y2: y(b), dur: 0.4 }, o); });
  const loop = T => `(t-${T}*floor(t/${T}))`;

  // the voltage along a cable while a step runs to and fro: a[n] sets off on pass n. tp = seconds on the board for one pass.
  const step = (x0, x1, base, px, a, tp, K) => x => { const s = (x - x0) / (x1 - x0); return `${base}-${px}*(` + a.map((v, n) => `${f3(v)}/(1+exp(${f3(K * (n % 2 ? n + 1 - s : n + s))}-${f3(K / tp)}*t))`).join('+') + ')'; };
  const G = -2 / 3, V1 = 5 / 3, ring = [V1, V1, V1 * G, V1 * G, V1 * G * G, V1 * G * G, V1 * G ** 3, V1 * G ** 3, V1 * G ** 4, V1 * G ** 4, V1 * G ** 5, V1 * G ** 5];
  const hook = step(190, 790, 400, 72, ring, 2.4, 90), calm = step(190, 790, 250, 62, [1, 1], 3, 90);

  // what the chip sees: volts at the end against time, for each stretch between two arrivals (ns, V)
  const END = [[0, 0], [5, 10 / 3], [15, 10 / 9], [25, 70 / 27], [35, 130 / 81]];
  const stair = (X, Y, n, last) => { const p = [[X(0), Y(0)]]; for (let i = 1; i <= n; i++) { p.push([X(END[i][0]), Y(END[i - 1][1])], [X(END[i][0]), Y(END[i][1])]); } p.push([X(last), Y(END[n][1])]); return p; };
  const gX = t => 610 + 7 * t, gY = v => 430 - 80 * v;
  const piece = (i, to) => [[gX(END[i][0]), gY(i ? END[i - 1][1] : 0)], [gX(END[i][0]), gY(END[i][1])], [gX(to), gY(END[i][1])]];

  // a pulse running to the end of a cable and back: g = the share that returns. 620 px in 3 s, again every 6.4 s.
  const pulse = (base, g) => x => { const u = `200*${loop(6.4)}`; return `${base}-34*exp(-((${f3(x - 130)}-${u})/26)^2)-${f3(34 * g)}*exp(-((${f3(x - 1370)}+${u})/26)^2)`; };

  // a voltage seeping into a cable with an open end (images at the end): time in seconds, D = 1/R'C'
  const erfc = z => `exp(-1.09500815*${z}-0.75651138*${z}^2)`;
  const seep = (h) => x => { const s = (x - 130) / 700, q = `(0.04+0.34*${loop(9)})`, z = d => `(${f3(d * 3 / (2 * Math.sqrt(2.5)))}/sqrt(${q}))`; return `450-${h}*(${erfc(z(s))}+${erfc(z(2 - s))}-${erfc(z(2 + s))}-${erfc(z(4 - s))})`; };

  // the tap: the error after each round
  const tX = n => 480 + 50 * n, tY = e => 315 - 82 * e, tap = k => Array.from({ length: 9 }, (_, n) => [n, Math.pow(1 - k, n)]).filter(p => Math.abs(p[1]) < 2.25).map(p => [tX(p[0]), tY(p[1])]);

  // the drone: three controllers, worked out from y'' = -c y' + Kp(10-y) + Ki∫(10-y) - g  (Kp = g). One second of flight takes 1.6 s here.
  const TT = '(0.5*(6+0.6*t-abs(6-0.6*t)))', hp = e => `480-95*(${e}-7.5)`;
  // each: end height, [size, rate] of the plain part, [rate, cos, sin, turn] of the swinging part
  const FLY = { P: [9, 0, 1, 1.3, -1, -0.4562, 2.8496], PI: [10, -0.7331, 2.067, 0.2665, -0.2669, -0.5398, 2.9389], PID: [10, -0.1825, 4.2436, 0.8782, -0.8175, -1.1854, 1.2591] };
  const say = ([h, A, a, b, c, d, w], T) => `(${h}+${A}*exp(-${a}*${T})+exp(-${b}*${T})*(${c}*cos(${w}*${T})+${d}*sin(${w}*${T})))`;
  const val = ([h, A, a, b, c, d, w], T) => h + A * Math.exp(-a * T) + Math.exp(-b * T) * (c * Math.cos(w * T) + d * Math.sin(w * T));
  const track = e => Array.from({ length: 121 }, (_, i) => [430 + i / 120 * 6 * 75, 480 - 95 * (val(e, i / 20) - 7.5)]);
  const DRONE = [{ d: 'M-26 -7 H26 L18 9 H-18 Z', fill: 'rgba(201,180,255,.9)', col: 'violet', w: 2 }, { d: 'M-62 -8 H62', col: 'ink', w: 4 }, { d: 'M-88 -18 H-36 M36 -18 H88', col: 'gold2', w: 4 }, { d: 'M-62 -18 V-8 M62 -18 V-8', col: 'ink', w: 3 }, { d: 'M-16 9 L-22 22 M16 9 L22 22', col: 'ink', w: 3 }];
  const fly = (k, c, at, until) => [{ t: 'art', x: 215, y: hp(say(FLY[k], TT)), paths: DRONE, at, until }, { t: 'path', pts: track(FLY[k]), col: c, w: 3, at, dur: 1.4 }, { t: 'circle', x: `430+75*${TT}`, y: hp(say(FLY[k], TT)), r: 7, col: c, fill: c, at, until }];

  // a stick falling from a small lean, mass at the top: lean = 3 degrees times cosh(t/tau), shown five times slower
  const lean = tau => { const u = loop(8), e = `(0.0262*(exp(${f3(1 / (5 * tau))}*${u})+exp(-${f3(1 / (5 * tau))}*${u})))`; return `(0.5*(1.5+${e}-abs(1.5-${e})))`; };
  const stick = (x, y, L, tau, c, r, at) => [{ t: 'line', x1: x, y1: y, x2: `${x}+${L}*sin(${lean(tau)})`, y2: `${y}-${L}*cos(${lean(tau)})`, col: c, w: 6, at }, { t: 'circle', x: `${x}+${L}*sin(${lean(tau)})`, y: `${y}-${L}*cos(${lean(tau)})`, r, col: c, fill: c, at }];

  BVL.add('el-t5', {
    title: 'Waves on wires, and machines that hold still',
    intro: 'Two volts go into a cable and the chip at the end gets three point three. The reason is an echo, and the same sum that explains it also explains a shower that runs hot and cold, a drone that hovers and a stick on your palm.',
    chapters: [
      { t: 'Two volts in, three point three out', sub: 'What the chip at the end really sees', s: [
        { k: 'draw', h: 'One metre of cable, one step',
          n: "Here's a supply of two volts, one metre of cable, and a chip at the far end. Switch on. A step of voltage runs down the cable. Now watch what the chip gets. Three point three volts, from a supply of two. Then one point one. Then two point six. If that chip was built for two and a half, it may already be dead. So who added the extra?",
          items: [
            { t: 'rect', x: 60, y: 430, w: 110, h: 60, col: 'violet', fill: 'rgba(201,180,255,.12)', at: 0 }, { t: 'text', x: 115, y: 460, s: '$2\\,\\text{V}$', al: 'c', px: 18, at: 0 },
            { t: 'line', x1: 170, y1: 447, x2: 810, y2: 447, col: 'blue', w: 4, at: 0.3 }, { t: 'line', x1: 170, y1: 473, x2: 810, y2: 473, col: 'blue', w: 4, at: 0.3 },
            { t: 'text', x: 480, y: 500, s: '$1\\,\\text{m}$ of cable', col: 'blue', al: 'c', px: 18, at: 0.3 },
            { t: 'rect', x: 810, y: 430, w: 90, h: 60, col: 'ink', fill: 'rgba(240,244,232,.10)', at: 0.6 }, { t: 'text', x: 855, y: 460, s: 'chip', al: 'c', px: 18, at: 0.6 },
            { t: 'line', x1: 190, y1: 400, x2: 800, y2: 400, col: 'dim', w: 1.4, at: 1 }, { t: 'line', x1: 190, y1: 256, x2: 790, y2: 256, col: 'dim', w: 1.6, dash: [6, 7], at: 1 }, { t: 'text', x: 180, y: 256, s: '$2\\,\\text{V}$', col: 'dim', al: 'r', at: 1 }, { t: 'text', x: 180, y: 400, s: '$0$', col: 'dim', al: 'r', at: 1 },
            { t: 'text', x: 200, y: 128, s: 'voltage along the cable', col: 'gold', px: 18, at: 1 },
            ...curve(190, 790, 66, hook, { col: 'gold', w: 4, at: 2 }),
            { t: 'line', x1: 700, y1: 160, x2: 800, y2: 160, col: 'rose', w: 2.4, dash: [6, 6], at: 4 }, { t: 'text', x: 812, y: 160, s: '$3.3\\,\\text{V}$', col: 'rose', px: 22, at: 4 },
            { t: 'line', x1: 700, y1: 320, x2: 800, y2: 320, col: 'rose', w: 2.4, dash: [6, 6], at: 5 }, { t: 'text', x: 812, y: 320, s: '$1.1\\,\\text{V}$', col: 'rose', px: 22, at: 5 },
            { t: 'line', x1: 700, y1: 213, x2: 800, y2: 213, col: 'rose', w: 2.4, dash: [6, 6], at: 6 }, { t: 'text', x: 812, y: 213, s: '$2.6\\,\\text{V}$', col: 'rose', px: 22, at: 6 } ] },
        { k: 'pts', h: 'Two questions, all lesson long', p: ['Something comes back. How much of it?', 'It comes back late. How late?', 'First on a wire: echoes', 'Then in a loop: cruise control, showers, drones'], at: [1, 1.5, 2, 3],
          n: "Nobody did. It's an echo. Something comes back, and it comes back late. Ask how much, and how late, and you know what a cable will do. Then we'll ask the same of machines that steer themselves." },
      ] },

      { t: 'When is a wire not a wire?', sub: 'Length against wavelength', s: [
        { k: 'draw', h: 'Same metal, two lives',
          n: "Signals on a wire go at about two thirds of the speed of light. That's twenty centimetres in a nanosecond. Take fifty metres of mains cable. At fifty hertz, one wave is four thousand kilometres long, so both ends rise and fall together. Just a wire. Now ten centimetres of circuit board, at one gigahertz. One wave is twenty centimetres. So when this end is up, that end is down. Longer than about a tenth of a wave, and we call it a line.",
          items: [
            { t: 'text', x: 480, y: 118, s: '$v\\approx2\\times10^{8}\\,\\text{m s}^{-1}=20\\,\\text{cm in a nanosecond}$', al: 'c', col: 'ink', at: 0.5 },
            { t: 'line', x1: 130, y1: 230, x2: 830, y2: 230, col: 'dim', w: 1.4, at: 2 }, { t: 'line', x1: 130, y1: '230-52*sin(1.6*t)', x2: 830, y2: '230-52*sin(1.6*t)', col: 'gold', w: 5, at: 2 },
            { t: 'circle', x: 130, y: '230-52*sin(1.6*t)', r: 9, col: 'gold', fill: 'gold', at: 2 }, { t: 'circle', x: 830, y: '230-52*sin(1.6*t)', r: 9, col: 'gold', fill: 'gold', at: 2 },
            { t: 'text', x: 130, y: 158, s: '$50\\,\\text{m}$ at $50\\,\\text{Hz}$: $\\;\\lambda=4000\\,\\text{km}$', col: 'blue', at: 3 }, { t: 'text', x: 830, y: 158, s: 'a wire', col: 'lime', al: 'r', px: 22, at: 4 },
            { t: 'line', x1: 130, y1: 415, x2: 830, y2: 415, col: 'dim', w: 1.4, at: 5 }, ...curve(130, 830, 50, x => `415-58*sin(1.6*t-${f3(PI * (x - 130) / 700)})`, { col: 'gold', w: 5, at: 5 }),
            { t: 'circle', x: 130, y: '415-58*sin(1.6*t)', r: 9, col: 'gold', fill: 'gold', at: 5 }, { t: 'circle', x: 830, y: '415+58*sin(1.6*t)', r: 9, col: 'rose', fill: 'rose', at: 5 },
            { t: 'text', x: 130, y: 332, s: '$10\\,\\text{cm}$ at $1\\,\\text{GHz}$: $\\;\\lambda=20\\,\\text{cm}$', col: 'blue', at: 6 }, { t: 'text', x: 830, y: 332, s: 'a line', col: 'rose', al: 'r', px: 22, at: 7 },
            { t: 'text', x: 480, y: 508, s: 'longer than about $\\tfrac{1}{10}\\lambda$: treat it as a line', al: 'c', col: 'gold2', at: 8 } ] },
        { k: 'q', q: 'Which of these has to be treated as a line? (On an overhead line the wave goes at $3\\times10^8\\,\\text{m s}^{-1}$, in the others at $2\\times10^8$.)',
          qn: 'Which of these has to be treated as a line? Compare each length with its own wave.',
          o: ['$1\\,\\text{cm}$ of track at $1\\,\\text{GHz}$', '$100\\,\\text{m}$ of speaker cable at $20\\,\\text{kHz}$', '$1500\\,\\text{km}$ of overhead line at $50\\,\\text{Hz}$', '$5\\,\\text{m}$ of mains cable at $50\\,\\text{Hz}$'], c: 2, a: '$1500\\,\\text{km}$ at $50\\,\\text{Hz}$: a quarter of a wave',
          w: ['$\\lambda=\\dfrac{3\\times10^8}{50}=6000\\,\\text{km}$, and $1500\\,\\text{km}$ is a quarter of it', 'A: $\\lambda=20\\,\\text{cm}$, so $1\\,\\text{cm}$ is only a twentieth', 'B: $\\lambda=10\\,\\text{km}$, a hundredth; D: nowhere near'],
          an: "The overhead line. Its wave is six thousand kilometres long, and it covers a quarter of that. The gigahertz track sounds obvious, but one centimetre is only a twentieth of its wave." },
        { k: 'draw', h: 'The first nanosecond',
          n: "So what does the supply feel when you switch on? Not the far end. It can't know about that yet. It feels empty cable, being filled. Behind the front there's a voltage between the wires, and a current along them. Every new metre takes charge, C prime times V. So the current must be C prime v V. Every new metre takes magnetic field too, and that costs voltage: L prime v I. Divide, and the speed drops out. Volts over amps is fixed by the cable alone. Call it Z nought.",
          items: [
            { t: 'line', x1: 90, y1: 140, x2: 880, y2: 140, col: 'blue', w: 4, at: 0 }, { t: 'line', x1: 90, y1: 260, x2: 880, y2: 260, col: 'blue', w: 4, at: 0 },
            { t: 'line', x1: 90, y1: 140, x2: `90+110*${loop(7.2)}`, y2: 140, col: 'gold', w: 8, at: 3 }, { t: 'line', x1: 90, y1: 260, x2: `90+110*${loop(7.2)}`, y2: 260, col: 'gold', w: 8, at: 3 },
            { t: 'line', x1: `90+110*${loop(7.2)}`, y1: 122, x2: `90+110*${loop(7.2)}`, y2: 278, col: 'gold2', w: 2, dash: [6, 6], at: 3 },
            ...Array.from({ length: 12 }, (_, i) => 125 + 62 * i).map(x => ({ t: 'arrow', x1: x, y1: 147, x2: x, y2: `148+52*(1+sign(90+110*${loop(7.2)}-${x}))`, col: 'lime', w: 2.4, at: 3 })),
            { t: 'text', x: 70, y: 200, s: '$V$', col: 'lime', al: 'r', px: 24, at: 4 }, { t: 'text', x: 110, y: 116, s: '$I\\rightarrow$', col: 'gold', at: 4 }, { t: 'text', x: 110, y: 286, s: '$\\leftarrow I$', col: 'gold', at: 4 }, { t: 'text', x: 870, y: 290, s: 'front, speed $v$', col: 'gold2', px: 18, al: 'r', at: 3 },
            { t: 'text', x: 200, y: 350, s: 'charge: $\\;I=C\'v\\,V$', col: 'gold', al: 'c', px: 23, at: 6 }, { t: 'text', x: 200, y: 405, s: 'field: $\\;V=L\'v\\,I$', col: 'lime', al: 'c', px: 23, at: 7 },
            { t: 'text', x: 690, y: 378, s: '$\\dfrac VI=Z_0=\\sqrt{\\dfrac{L\'}{C\'}}\\qquad v=\\dfrac1{\\sqrt{L\'C\'}}$', al: 'c', px: 25, at: 8 },
            { t: 'text', x: 480, y: 480, s: '$L\'=250\\,\\text{nH/m},\\;C\'=100\\,\\text{pF/m}$: $\\quad Z_0=50\\,\\Omega,\\;v=2\\times10^8\\,\\text{m s}^{-1}$', al: 'c', col: 'blue', at: 10 } ] },
        { k: 'tip', warn: true, h: 'Fifty ohms of what?', wrong: 'A $50\\,\\Omega$ cable is a resistor of $50\\,\\Omega$.', strikeAt: 1,
          p: '$50\\,\\Omega$ is the ratio of volts to amps in a wave on its way. Nothing gets warm: the energy travels on. An ohmmeter across the open cable shows no connection at all.',
          n: "You hear fifty ohm cable, and think of a resistor. It isn't one. An ohmmeter across the two wires shows no connection at all. Fifty ohms is volts over amps in a wave on its way." },
      ] },

      { t: 'What comes back', sub: 'The echo, and how to kill it', s: [
        { k: 'eq', h: 'Two laws meet at the end of the cable',
          lines: ['\\text{on the cable:}\\quad \\frac{V_1}{I_1}=Z_0 \\qquad \\text{at the load:}\\quad \\frac VI=Z_L', 'V=V_1+V_2 \\qquad I=\\frac{V_1-V_2}{Z_0}', 'V_1+V_2=\\frac{Z_L}{Z_0}\\,(V_1-V_2)', '\\Gamma=\\frac{V_2}{V_1}=\\frac{Z_L-Z_0}{Z_L+Z_0}'], box: 3, at: [0, 3, 4, 5],
          n: "At the end, something is plugged in: a load, Z L. The wave insists on volts over amps of Z nought. The load insists on Z L. So a second wave has to set off, backwards. The voltages add, but the currents subtract, since this one runs the other way. Solve for the share that returns. It's called gamma: Z L minus Z nought, over Z L plus Z nought." },
        { k: 'draw', h: 'Three ends for a fifty ohm cable',
          n: "Try three ends. Leave it open, and gamma is plus one. The pulse comes back upright, and for a moment the end stands at double the voltage. There's our extra. Short it, and gamma is minus one. It comes back upside down. Now put fifty ohms across the end. Nothing comes back. To the pulse, that looks like more cable.",
          items: [
            ...[[190, 1, 'open', '$\\Gamma=+1$', 'gold'], [320, -1, 'shorted', '$\\Gamma=-1$', 'rose'], [445, 0, '$50\\,\\Omega$', '$\\Gamma=0$', 'lime']].flatMap(([y, g, s, G2, c], i) => { const at = [1, 4, 6][i]; return [
              ...curve(130, 750, 62, pulse(y, g), { col: c, w: 4, at }), { t: 'line', x1: 120, y1: y + 26, x2: 760, y2: y + 26, col: 'blue', w: 3, at }, { t: 'line', x1: 120, y1: y + 42, x2: 760, y2: y + 42, col: 'blue', w: 3, at },
              { t: 'text', x: 800, y: y - 18, s: s, col: c, px: 22, at }, { t: 'text', x: 800, y: y + 16, s: G2, col: c, px: 22, at },
              ...(i === 0 ? [{ t: 'circle', x: 765, y: y + 26, r: 4, col: 'blue', at }, { t: 'circle', x: 765, y: y + 42, r: 4, col: 'blue', at }] : i === 1 ? [{ t: 'line', x1: 760, y1: y + 26, x2: 760, y2: y + 42, col: 'rose', w: 6, at }] : [{ t: 'rect', x: 755, y: y + 20, w: 12, h: 28, col: 'lime', fill: 'rgba(228,238,178,.25)', at }]) ]; }),
            { t: 'line', x1: 640, y1: 122, x2: 752, y2: 122, col: 'dim', w: 1.6, dash: [5, 6], at: 2 }, { t: 'text', x: 630, y: 122, s: 'double', col: 'dim', al: 'r', px: 18, at: 2 } ] },
        { k: 'q', q: 'A pulse goes into a buried cable, $v=2\\times10^8\\,\\text{m s}^{-1}$. After $860\\,\\text{ns}$ an echo comes back, upside down. What is wrong, and where?',
          qn: 'You send a pulse into a buried cable. Eight hundred and sixty nanoseconds later an echo comes back, upside down. What is wrong, and where?',
          o: ['torn apart, $172\\,\\text{m}$ away', 'torn apart, $86\\,\\text{m}$ away', 'crushed until the wires touch, $86\\,\\text{m}$ away', 'crushed until the wires touch, $172\\,\\text{m}$ away'], c: 2, a: 'Crushed, $86\\,\\text{m}$ away',
          w: ['$vt=172\\,\\text{m}$ is there and back: halve it', 'Upside down means $\\Gamma<0$: the load is smaller than $Z_0$, a short', 'Torn would be an open end, and come back upright'],
          an: "Crushed, eighty six metres away. The pulse covers a hundred and seventy two metres, but that's there and back. Upside down means gamma is negative, so the wires touch." },
      ] },

      { t: 'Why it rings', sub: 'Two echoes, over and over', s: [
        { k: 'calc', h: 'The chip, step by step', q: 'A $2.0\\,\\text{V}$ supply with $10\\,\\Omega$ inside drives a $50\\,\\Omega$ cable. One pass takes $5\\,\\text{ns}$. The chip is an open end. What voltage is at the chip after $5$, $15$ and $25\\,\\text{ns}$?',
          qn: 'Back to our chip. The supply has ten ohms inside. The cable is fifty ohms, one pass takes five nanoseconds, and the chip is an open end. What is the voltage there after five, fifteen and twenty five nanoseconds?',
          fig: [
            { t: 'arrow', x1: 610, y1: 430, x2: 905, y2: 430, col: 'axis', w: 1.8 }, { t: 'arrow', x1: 610, y1: 430, x2: 610, y2: 125, col: 'axis', w: 1.8 },
            { t: 'text', x: 622, y: 122, s: 'volts at the chip', col: 'dim', px: 17 }, { t: 'text', x: 905, y: 458, s: '$t$ in ns', col: 'dim', px: 17, al: 'r' },
            ...[5, 15, 25].map(n => ({ t: 'text', x: gX(n), y: 448, s: `$${n}$`, col: 'dim', al: 'c', px: 17 })), { t: 'line', x1: 610, y1: gY(2), x2: 890, y2: gY(2), col: 'dim', w: 1.5, dash: [5, 6] }, { t: 'text', x: 600, y: gY(2), s: '$2$', col: 'dim', al: 'r', px: 18 },
            { t: 'path', pts: piece(1, 15), col: 'gold', w: 4, step: 1 }, { t: 'text', x: gX(10), y: gY(10 / 3) - 18, s: '$3.33$', col: 'gold', al: 'c', step: 1 },
            { t: 'path', pts: piece(2, 25), col: 'rose', w: 4, step: 3 }, { t: 'text', x: gX(20), y: gY(10 / 9) + 20, s: '$1.11$', col: 'rose', al: 'c', step: 3 },
            { t: 'path', pts: piece(3, 35), col: 'gold', w: 4, step: 4 }, { t: 'text', x: gX(31), y: gY(70 / 27) - 18, s: '$2.59$', col: 'gold', al: 'c', step: 4 } ],
          steps: [
            { s: 'Sets off: $2.0\\times\\dfrac{50}{10+50}=1.67\\,\\text{V}$', why: 'the supply sees only the cable, $50\\,\\Omega$', n: 'The supply sees only the cable. Ten ohms and fifty share two volts, so one point six seven set off.' },
            { s: '$5\\,\\text{ns}$: $\\;\\Gamma=+1$, so $1.67+1.67=3.33\\,\\text{V}$', why: 'an open end doubles', n: 'At five nanoseconds it meets the open end, and doubles. Three point three three.' },
            { s: '$10\\,\\text{ns}$: $\\;\\Gamma_s=\\dfrac{10-50}{10+50}=-\\dfrac23$: $\\;-1.11\\,\\text{V}$ goes out', why: 'the supply end is an end too', n: "The echo gets home at ten. But home has only ten ohms, so gamma there is minus two thirds. Out goes minus one point one one. This is the step everybody forgets." },
            { s: '$15\\,\\text{ns}$: $\\;3.33-2(1.11)=1.11\\,\\text{V}$', why: 'it doubles at the open end again', n: 'That doubles at the chip too, so down we go to one point one one.' },
            { s: '$25\\,\\text{ns}$: $\\;1.11+2(0.74)=2.59\\,\\text{V}$', why: 'each round trip: times $-\\tfrac23$', n: 'Once more round: plus nought point seven four, doubled. Two point five nine. Engineers say the line is ringing.' } ] },
        { k: 'draw', h: 'One small resistor',
          n: "And here's the cure. Put forty ohms in series, right at the supply. With its own ten, that makes fifty. Now one volt sets off. At the open end it doubles to two, exactly what we wanted. The echo runs home, meets fifty ohms, and is swallowed. The chip gets one clean step.",
          items: [
            { t: 'circuit', parts: [{ t: 'res', a: [60, 300], b: [185, 300], col: 'violet' }], at: 1 }, { t: 'text', x: 122, y: 332, s: '$40\\,\\Omega$', col: 'violet', al: 'c', at: 1 }, { t: 'text', x: 110, y: 268, s: '$10+40=50$', col: 'violet', al: 'c', px: 18, at: 2 },
            { t: 'line', x1: 190, y1: 300, x2: 790, y2: 300, col: 'blue', w: 4, at: 0 }, { t: 'line', x1: 190, y1: 316, x2: 790, y2: 316, col: 'blue', w: 4, at: 0 }, { t: 'rect', x: 790, y: 285, w: 90, h: 46, col: 'ink', fill: 'rgba(240,244,232,.10)', at: 0 }, { t: 'text', x: 835, y: 308, s: 'chip', al: 'c', px: 18, at: 0 },
            { t: 'line', x1: 190, y1: 250, x2: 790, y2: 250, col: 'dim', w: 1.4, at: 3 }, { t: 'line', x1: 190, y1: 188, x2: 790, y2: 188, col: 'dim', w: 1.4, dash: [5, 7], at: 3 }, ...curve(190, 790, 60, calm, { col: 'lime', w: 4, at: 3 }), { t: 'text', x: 800, y: 126, s: '$2\\,\\text{V}$', col: 'lime', at: 4 }, { t: 'text', x: 180, y: 188, s: '$1\\,\\text{V}$', col: 'lime', al: 'r', at: 3 },
            { t: 'arrow', x1: 190, y1: 500, x2: 800, y2: 500, col: 'axis', w: 1.8, at: 5 }, { t: 'arrow', x1: 190, y1: 500, x2: 190, y2: 356, col: 'axis', w: 1.8, at: 5 }, { t: 'text', x: 812, y: 500, s: 'time', col: 'dim', px: 17, at: 5 }, { t: 'text', x: 180, y: 372, s: 'at the chip', col: 'dim', px: 17, al: 'r', at: 5 },
            { t: 'path', pts: stair(x => 190 + 13 * x, v => 500 - 40 * v, 4, 45), col: 'rose', w: 2.6, dash: [7, 6], at: 5 }, { t: 'text', x: 395, y: 372, s: 'before', col: 'rose', px: 18, at: 5 },
            { t: 'path', pts: [[190, 500], [255, 500], [255, 420], [775, 420]], col: 'lime', w: 4, at: 6, dur: 2 }, { t: 'text', x: 740, y: 396, s: 'after', col: 'lime', px: 18, al: 'c', at: 6 } ] },
      ] },

      { t: 'The cable with no wave', sub: 'The Atlantic, 1858', s: [
        { k: 'draw', h: 'Pressing harder does not help',
          n: "August eighteen fifty eight, and the first cable lies across the Atlantic. Three thousand kilometres. Its resistance kills the wave, and the voltage only seeps along, like heat in a rod. One dot needs about two seconds to cross. The company's electrician, Wildman Whitehouse, had a cure. Press harder. Look at double the voltage. It's twice as high everywhere, and arrives just as late. He put two thousand volts on it. Three weeks later the cable was dead.",
          items: [
            { t: 'art', x: 0, y: 0, at: 0, paths: [{ d: 'M0 540 V380 Q60 372 92 400 Q118 430 130 470 Q300 512 480 512 Q660 512 830 470 Q846 424 880 404 Q920 380 960 388 V540 Z', fill: 'rgba(228,238,178,.16)', col: 'lime', w: 2 }] },
            { t: 'text', x: 50, y: 355, s: 'Ireland', col: 'lime', al: 'c', px: 18, at: 0 }, { t: 'text', x: 952, y: 366, s: 'Newfoundland', col: 'lime', al: 'r', px: 17, at: 0 },
            { t: 'line', x1: 130, y1: 450, x2: 830, y2: 450, col: 'blue', w: 5, at: 0.3 }, { t: 'text', x: 480, y: 480, s: '$3000\\,\\text{km}$', col: 'blue', al: 'c', at: 1 },
            { t: 'text', x: 520, y: 122, s: 'voltage along the cable: $\\;t\\approx\\tfrac12R\'C\'l^2$', col: 'ink', al: 'c', px: 21, at: 3 },
            ...curve(130, 830, 48, seep(130), { col: 'gold', w: 4, at: 2, until: 6 }),
            ...curve(130, 830, 48, seep(130), { col: 'gold', w: 4, at: 6 }), ...curve(130, 830, 48, seep(260), { col: 'rose', w: 4, at: 6 }),
            { t: 'text', x: 120, y: 320, s: '$V$', col: 'gold', al: 'r', px: 22, at: 2 }, { t: 'text', x: 120, y: 192, s: '$2V$', col: 'rose', al: 'r', px: 22, at: 6 } ] },
        { k: 'q', q: 'A diffusion cable carries a dot in $1.8\\,\\text{s}$. You lay one of the same kind, twice as long, and use twice the voltage. A dot now takes about',
          qn: 'On such a cable a dot takes one point eight seconds. You lay another, twice as long, and use twice the voltage. How long does a dot take now?',
          o: ['$1.8\\,\\text{s}$', '$3.6\\,\\text{s}$', '$7.2\\,\\text{s}$', '$14\\,\\text{s}$'], c: 2, a: '$1.8\\times2^2=7.2\\,\\text{s}$',
          w: ['$t\\approx\\tfrac12R\'C\'l^2$: twice the length, four times as slow', 'The voltage is not in the formula at all', 'A lets the voltage pay for the length; B takes $l$ and not $l^2$'],
          an: "Seven point two seconds. Time goes as the length squared, and the voltage isn't in the formula. The real cure was William Thomson's: thicker copper, and a finer instrument at the far end." },
      ] },

      { t: 'Let it come back on purpose', sub: 'The control loop', s: [
        { k: 'draw', h: 'Look, compare, act',
          n: "So far the echo came uninvited. Now let's bring something back on purpose. Take a car's cruise control, set to a hundred. It measures your real speed, and takes the difference. That error moves the gas pedal, the pedal drives the car, and the new speed goes back to be compared. Too slow, more gas. Too fast, less. That minus sign does all the work. Then a hill comes along, and pushes the wrong way.",
          items: [
            { t: 'text', x: 62, y: 222, s: '$r=100$', col: 'gold', al: 'c', at: 2 }, { t: 'arrow', x1: 30, y1: 250, x2: 128, y2: 250, col: 'gold', at: 2 },
            { t: 'circle', x: 160, y: 250, r: 28, col: 'ink', w: 3, at: 3 }, { t: 'text', x: 143, y: 250, s: '$+$', al: 'c', px: 19, at: 3 }, { t: 'text', x: 160, y: 267, s: '$-$', al: 'c', col: 'rose', px: 21, at: 3 },
            { t: 'arrow', x1: 190, y1: 250, x2: 288, y2: 250, col: 'rose', at: 4 }, { t: 'text', x: 226, y: 178, s: '$e=r-y$', col: 'rose', al: 'c', at: 3.6 },
            { t: 'flow', pts: [[190, 250], [290, 250], [460, 250], [560, 250], [730, 250], [800, 250], [800, 430], [160, 430], [160, 282]], speed: 110, n: 12, col: 'gold', r: 5, at: 5 },
            { t: 'boxes', px: 20, list: [{ x: 375, y: 250, w: 166, h: 92, s: 'controller C', col: 'violet' }], at: 4 }, { t: 'arrow', x1: 462, y1: 250, x2: 558, y2: 250, col: 'violet', at: 4.3 }, { t: 'text', x: 510, y: 222, s: 'gas', col: 'violet', al: 'c', at: 4.3 },
            { t: 'boxes', px: 20, list: [{ x: 645, y: 250, w: 166, h: 92, s: 'car P', col: 'blue' }], at: 4.5 }, { t: 'arrow', x1: 732, y1: 250, x2: 905, y2: 250, col: 'lime', at: 4.6 }, { t: 'text', x: 860, y: 222, s: 'speed $y$', col: 'lime', al: 'c', at: 4.6 },
            { t: 'path', pts: [[800, 250], [800, 430], [160, 430], [160, 284]], col: 'lime', w: 3, at: 4.7, dur: 1.4 }, { t: 'text', x: 480, y: 458, s: 'measured speed goes back', col: 'lime', al: 'c', at: 4.7 },
            { t: 'arrow', x1: 645, y1: 128, x2: 645, y2: 198, col: 'rose', w: 4, at: 8 }, { t: 'text', x: 664, y: 140, s: 'hill: $-10\\,\\text{km/h}$', col: 'rose', at: 8 } ] },
        { k: 'calc', h: 'The same hill, with a controller', q: 'One per cent more gas gives $2\\,\\text{km/h}$. A hill costs $10\\,\\text{km/h}$. The controller gives $5\\%$ more gas for each km/h of error. How much speed do you lose?',
          qn: 'One per cent of gas gives two kilometres an hour. A hill costs ten. The controller adds five per cent for each kilometre an hour of error. How much speed do you lose?',
          fig: [{ t: 'text', x: 750, y: 128, s: 'speed lost on the hill, km/h', al: 'c', col: 'dim', px: 18, step: 1 }, { t: 'chart', x: 600, y: 170, w: 300, h: 240, vals: [10, 0.91, 0.1], dp: 2, max: 10.5, labels: ['no control', 'gain 10', 'gain 100'], cols: ['rose', 'lime', 'lime'], px: 17, step: 1 }],
          steps: [
            { s: 'Once round: $5\\times2=10\\,\\text{km/h}$ for each km/h of error', why: 'the loop gain, $CP=10$', n: 'Go once round. One of error buys five per cent of gas, and that gives ten back. Ten is the loop gain.' },
            { s: '$e=10-10e \\;\\Rightarrow\\; e=\\dfrac{10}{1+10}=0.91\\,\\text{km/h}$', why: 'what the hill takes, less what the gas gives', n: "The error is what the hill takes, minus what the gas gives back. So e is ten over eleven. Less than one." },
            { s: 'In general a disturbance shrinks to $\\dfrac{1}{1+CP}$', why: 'the controller never measured the hill', n: 'Every disturbance shrinks by one plus the loop gain. Nobody had to measure the hill.' },
            { s: 'Gain $100$: $\\dfrac{10}{101}=0.10\\,\\text{km/h}$. Never quite zero', why: 'no error would mean no extra gas', n: "A gain of a hundred leaves a tenth. But never zero, because with no error there'd be no extra gas. So why not a gain of a million?" } ] },
      ] },

      { t: 'Too much, too late', sub: 'The shower and the cable are one machine', s: [
        { k: 'draw', h: 'You already know this one',
          n: "Because of this. You turn the tap, and nothing happens for five seconds. The water's still in the pipe. So every round, you correct by K times the error you feel, and one minus K of it is left. K of a half is timid, but it gets there. One point seven is too hot, too cold, too hot, and slowly calm. Two point one is scald, freeze, scald, worse every time. Above two, it never settles.",
          items: [
            { t: 'path', pts: [[90, 480], [90, 140], [300, 140], [300, 180]], col: 'blue', w: 16, at: 0 }, { t: 'path', pts: [[90, 480], [90, 140], [300, 140], [300, 180]], col: 'bg1', w: 9, at: 0 },
            { t: 'art', x: 300, y: 190, at: 0, paths: [{ d: 'M-12 -12 H12 L40 12 H-40 Z', fill: 'blue', col: 'ink', w: 2 }] }, { t: 'art', x: 90, y: 470, at: 0, paths: [{ d: 'M-34 -7 H34 V7 H-34 Z M-7 -34 H7 V34 H-7 Z', fill: 'rose', col: 'ink', w: 2 }] }, { t: 'text', x: 140, y: 472, s: 'tap', col: 'rose', at: 1 },
            { t: 'flow', pts: [[90, 440], [90, 140], [300, 140], [300, 180]], speed: 105, n: 9, col: 'rose', r: 4.4, at: 1 }, ...[270, 290, 310, 330].map((x, i) => ({ t: 'flow', pts: [[x, 206], [x + (i - 1.5) * 8, 330]], speed: 170, n: 4, col: 'blue', r: 2.6, at: 0 })),
            { t: 'person', x: 300, y: 385, s: 1.25, col: 'violet', face: 'sad', at: 0 }, { t: 'text', x: 190, y: 250, s: '$5\\,\\text{s}$ late', col: 'rose', al: 'c', px: 22, at: 2 },
            { t: 'arrow', x1: 480, y1: 315, x2: 912, y2: 315, col: 'axis', w: 1.8, at: 3 }, { t: 'arrow', x1: 480, y1: 500, x2: 480, y2: 140, col: 'axis', w: 1.8, at: 3 }, { t: 'text', x: 492, y: 136, s: 'error: $e_{n+1}=(1-K)\\,e_n$', px: 20, at: 3 }, { t: 'text', x: 950, y: 338, s: 'rounds', col: 'dim', px: 17, al: 'r', at: 3 },
            { t: 'path', pts: tap(0.5), col: 'lime', w: 3.6, at: 4, dur: 2 }, { t: 'text', x: 492, y: 420, s: '$K=0.5$', col: 'lime', at: 4 },
            { t: 'path', pts: tap(1.7), col: 'gold', w: 3.6, at: 5, dur: 4 }, { t: 'text', x: 492, y: 450, s: '$K=1.7$', col: 'gold', at: 5 },
            { t: 'path', pts: tap(2.1), col: 'rose', w: 3.6, at: 6, dur: 4 }, { t: 'text', x: 492, y: 480, s: '$K=2.1$', col: 'rose', at: 6 },
            { t: 'text', x: 790, y: 512, s: 'calm only for $0<K<2$', al: 'c', col: 'ink', at: 7 } ] },
        { k: 'draw', h: 'Two machines, one sum',
          n: "Now put our chip beside it. How far was it from two volts? One point three three too high. Then nought point eight nine too low. Then nought point five nine too high. Each is minus two thirds of the one before. Give the tap a K of five thirds, and you get the same numbers. A ringing cable and a bad shower are one machine: something comes back late, with its sign turned round. All that matters is the size after one round. Below one, it calms down.",
          items: [
            ...[[90, 'gold', 'chip: volts away from $2\\,\\text{V}$', 1], [530, 'rose', 'tap, $K=\\tfrac53$: error', 5]].flatMap(([x0, c, s, at0], j) => [
              { t: 'text', x: x0 + 170, y: 124, s, col: c, al: 'c', px: 21, at: j ? 5 : 0 }, { t: 'line', x1: x0, y1: 290, x2: x0 + 350, y2: 290, col: 'axis', w: 1.8, at: j ? 5 : 0 },
              ...[4 / 3, -8 / 9, 16 / 27, -32 / 81, 64 / 243].flatMap((v, i) => { const h = Math.abs(v) * 84, at = j ? 5 + i * 0.2 : Math.min(4, 1 + i), x = x0 + 14 + i * 68; return [{ t: 'rect', x, y: v > 0 ? 290 - h : 290, w: 46, h, col: c, fill: j ? 'rgba(246,165,138,.35)' : 'rgba(232,189,98,.35)', at }, { t: 'text', x: x + 23, y: v > 0 ? 290 - h - 16 : 290 + h + 16, s: `$${v > 0 ? '+' : '-'}${Math.abs(v).toFixed(2)}$`, col: c, al: 'c', px: 18, at }]; }) ]),
            { t: 'text', x: 260, y: 432, s: '$\\Gamma_{\\text{supply}}\\,\\Gamma_{\\text{chip}}=-\\tfrac23$', col: 'gold', al: 'c', px: 23, at: 4 }, { t: 'text', x: 700, y: 432, s: '$1-K=-\\tfrac23$', col: 'rose', al: 'c', px: 23, at: 5.6 }, { t: 'text', x: 480, y: 290, s: '$=$', al: 'c', px: 34, at: 6 },
            { t: 'text', x: 480, y: 498, s: 'calm if the factor for one round is smaller than $1$ in size', al: 'c', col: 'lime', at: 7 } ] },
        { k: 'q', q: 'The water is $10^\\circ$ too cold. You correct by $K=1.4$ times the error, every time it reaches you. After three rounds the water is',
          qn: 'The water is ten degrees too cold, and your K is one point four. What is the water like after three rounds?',
          o: ['$0.64^\\circ$ too cold', '$0.64^\\circ$ too hot', '$2.2^\\circ$ too cold', '$27^\\circ$ too hot'], c: 1, a: '$10\\times(-0.4)^3=-0.64$: too hot',
          w: ['The factor is $1-1.4=-0.4$, and its sign flips each round', 'A forgets that three flips leave it turned round', 'C uses $0.6$, and D multiplies by $K$ itself'],
          an: "Nought point six four degrees too hot. One minus one point four is minus nought point four. Cube it, and the minus stays: cold has become hot. D multiplies by K itself, and boils you." },
        { k: 'tip', warn: true, h: 'More gain is always better?', wrong: 'The stronger the controller, the steadier the machine.', strikeAt: 1,
          p: 'Nyquist\'s rule, in short: find the frequency that comes round half a beat late. There "less" has become "more". If the gain there is $1$ or above, the loop swings by itself.',
          n: "So stronger means steadier? Only until the delay turns it round. Find the frequency that comes back half a beat late. For that one, less has turned into more. If the gain there is one or above, it swings all by itself." },
      ] },

      { t: 'Three letters', sub: 'Now, past and future', s: [
        { k: 'draw', h: 'A drone told to hover at ten metres',
          n: "Most controllers have the same three parts, P, I and D. Ask a drone for ten metres. With P alone, thrust goes with the error. But it needs thrust just to hang there, so it needs an error. It stops at nine. Now add I. It collects the missing metre, second after second, and keeps adding thrust until the error is gone. It gets to ten, but it comes in late, and bounces. So add D. That looks at the speed, and brakes before it arrives.",
          items: [
            { t: 'line', x1: 60, y1: 242.5, x2: 900, y2: 242.5, col: 'dim', w: 1.8, dash: [7, 7], at: 1 }, { t: 'text', x: 60, y: 224, s: '$10\\,\\text{m}$', col: 'dim', at: 1 }, { t: 'line', x1: 60, y1: 337.5, x2: 900, y2: 337.5, col: 'dim', w: 1.2, dash: [3, 8], at: 1 }, { t: 'text', x: 60, y: 354, s: '$9\\,\\text{m}$', col: 'dim', at: 1 },
            { t: 'arrow', x1: 430, y1: 480, x2: 905, y2: 480, col: 'axis', w: 1.8, at: 1 }, { t: 'arrow', x1: 430, y1: 480, x2: 430, y2: 130, col: 'axis', w: 1.8, at: 1 }, { t: 'text', x: 444, y: 128, s: 'height', col: 'dim', px: 17, at: 1 }, { t: 'text', x: 905, y: 502, s: 'time', col: 'dim', px: 17, al: 'r', at: 1 },
            ...fly('P', 'rose', 2, 5), { t: 'text', x: 820, y: 362, s: 'P: stays short', col: 'rose', al: 'c', at: 4 },
            ...fly('PI', 'gold', 5, 8), { t: 'text', x: 570, y: 172, s: 'P and I: gets there, bounces', col: 'gold', at: 7 },
            ...fly('PID', 'lime', 8), { t: 'text', x: 690, y: 290, s: 'P, I and D', col: 'lime', at: 8.5 }, { t: 'text', x: 660, y: 440, s: '$u=K_p\\,e+K_i\\int e\\,dt+K_d\\,\\dot e$', al: 'c', px: 23, at: 9 } ] },
        { k: 'calc', h: 'Choosing how a motor moves', q: 'A motor turns an arm: $\\ddot\\theta=u$, with $u=-K_p\\theta-K_d\\dot\\theta$. We want $\\omega=2\\,\\text{rad s}^{-1}$ and damping $\\zeta=0.7$. Find $K_p$, $K_d$ and the overshoot.',
          qn: 'A motor turns an arm, and its controller uses P and D. We want omega to be two, and a damping zeta of nought point seven. Find the two gains, and the overshoot.',
          fig: [
            { t: 'graph', x: 600, y: 160, w: 300, h: 250, xr: [0, 6], yr: [0, 2.1], fns: [{ f: '1-cos(2*x)', col: 'rose', dash: [6, 6], w: 2 }, { f: '1-exp(-1.4*x)*(cos(1.4283*x)+0.9802*sin(1.4283*x))', col: 'lime' }], xt: [2, 4, 6], yt: [[1, 'goal']], guides: [{ y: 1 }], trace: { f: 1, x: '3+2.8*sin(0.5*t-1.2)' }, step: 1 },
            { t: 'text', x: 612, y: 130, s: 'angle', col: 'dim', px: 17, step: 1 }, { t: 'text', x: 905, y: 450, s: 'seconds', col: 'dim', px: 17, al: 'r', step: 1 }, { t: 'text', x: 905, y: 130, s: 'no D: swings for ever', col: 'rose', al: 'r', px: 17, step: 1 }, { t: 'text', x: 612, y: 450, s: 'with D: $4.6\\%$ over', col: 'lime', step: 3 } ],
          steps: [
            { s: '$\\ddot\\theta+K_d\\dot\\theta+K_p\\theta=0$', why: 'put the controller into the motor', n: 'Put the controller into the motor. Out comes a damped spring, and we get to choose the spring.' },
            { s: 'Compare $\\ddot\\theta+2\\zeta\\omega\\dot\\theta+\\omega^2\\theta=0$: $\\;K_p=\\omega^2=4$', why: 'P is the stiffness', n: 'Compare it with the standard form. P is the stiffness: omega squared, which is four.' },
            { s: '$K_d=2\\zeta\\omega=2(0.7)(2)=2.8$', why: 'D is the damping', n: 'D is the damping: two zeta omega, two point eight. Leave it out, and the arm swings for ever.' },
            { s: 'Overshoot $=e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}=e^{-3.08}=4.6\\%$', why: 'depends on $\\zeta$ alone', n: 'The overshoot depends on zeta alone. Here, four point six per cent.' } ] },
        { k: 'draw', h: 'A broom, yes. A pencil, no',
          n: "One last machine: your hand, keeping a stick upright. Left alone, it falls. Here's a broom, and a pencil, five times slower than real life. The time to fall goes as root l over g. For the broom that's nought point three five seconds. For the pencil, nought point one two. You need about nought point two to react. So the broom waits for you, and the pencil doesn't. However much you practise.",
          items: [
            { t: 'line', x1: 60, y1: 450, x2: 500, y2: 450, col: 'dim', w: 2, at: 0 },
            ...stick(110, 448, 300, 0.34975, 'gold', 13, 2), ...stick(430, 448, 37.5, 0.12365, 'rose', 6, 2),
            { t: 'text', x: 120, y: 480, s: 'broom, $1.2\\,\\text{m}$', col: 'gold', al: 'c', at: 2 }, { t: 'text', x: 430, y: 480, s: 'pencil, $0.15\\,\\text{m}$', col: 'rose', al: 'c', at: 2 },
            { t: 'text', x: 735, y: 130, s: 'time to fall $\\sim\\sqrt{l/g}$', al: 'c', px: 22, at: 3 },
            ...[[200, 0.35, 'gold', 'broom', 4], [290, 0.20, 'violet', 'your reaction', 6], [380, 0.12, 'rose', 'pencil', 5]].flatMap(([y, v, c, s, at]) => [{ t: 'rect', x: 580, y, w: v * 720, h: 34, col: c, fill: c === 'gold' ? 'rgba(232,189,98,.35)' : c === 'rose' ? 'rgba(246,165,138,.35)' : 'rgba(201,180,255,.35)', at }, { t: 'text', x: 580, y: y - 16, s, col: c, px: 18, at }, { t: 'text', x: Math.max(592 + v * 720, s === 'pencil' ? 738 : 0), y: y + 17, s: `$${v.toFixed(2)}\\,\\text{s}$`, col: c, at }]),
            { t: 'line', x1: 724, y1: 190, x2: 724, y2: 430, col: 'violet', w: 2, dash: [6, 6], at: 7 } ] },
        { k: 'q', q: 'A heater with only a P controller holds a room at $19^\\circ$, not the $20^\\circ$ you asked for. You want exactly $20^\\circ$. Best cure?',
          qn: 'A heater with only a P controller holds a room at nineteen degrees, when you asked for twenty. What is the best way to get exactly twenty?',
          o: ['double $K_p$', 'add some I', 'add some D', 'measure more often'], c: 1, a: 'Add some I',
          w: ['I keeps adding until the error is zero', 'A only makes the gap smaller, and brings swinging closer', 'C acts on change, and at $19^\\circ$ nothing is changing', 'D: the controller already knows it is $19^\\circ$'],
          an: "Add some I. It goes on adding until the error is zero. Doubling P shrinks the gap but never closes it. D does nothing at all here, because at a steady nineteen, nothing is changing." },
        { k: 'tip', more: true, h: 'Chernobyl: a loop with the wrong sign',
          p: 'In that reactor, water turning to steam made the power go up, not down: more power, more steam, more power. Delay in the rods, and a sign that helps the error instead of fighting it. Before you trust any loop, ask for its sign, its gain and its delay.',
          n: "Nineteen eighty six, Chernobyl. In that reactor, more power made more steam, and more steam made more power. The sign of the loop was wrong, and the control rods came seconds late. So with any loop, ask three things: its sign, its gain, its delay." },
      ] },

      { t: 'Put it together', sub: 'One exam question, both halves', s: [
        { k: 'xq', ctx: 'A temperature sensor sends pulses down $20\\,\\text{m}$ of $75\\,\\Omega$ cable to a receiver of $225\\,\\Omega$. Behind it, a P controller with loop gain $9$ holds a tank at $60^\\circ\\text{C}$. Cold water flowing in would cool the tank by $8.0^\\circ\\text{C}$ if nothing were done.',
          ctxn: 'A temperature sensor sends pulses down twenty metres of seventy five ohm cable, to a receiver of two hundred and twenty five ohms. Behind it, a P controller with a loop gain of nine looks after a tank. Left alone, cold water would cool the tank by eight degrees.',
          parts: [
            { q: 'What share of the voltage comes back from the receiver? What resistor beside the receiver would stop it?', m: 4,
              a: ['M1 $\\Gamma=\\dfrac{225-75}{225+75}$', 'A1 $=+0.50$', 'M1 In parallel the two must make $75\\,\\Omega$: $\\dfrac1R=\\dfrac1{75}-\\dfrac1{225}$', 'A1 $R=113\\,\\Omega$'],
              w: 'A resistor in series would only make $225\\,\\Omega$ larger. It has to go across.',
              an: 'Gamma is a hundred and fifty over three hundred: a half. To stop it, the end must look like seventy five ohms. So put a resistor across the receiver, in parallel: a hundred and thirteen ohms.' },
            { q: 'How far does the tank cool with the controller on, and why is it not zero?', m: 3,
              a: ['M1 $\\dfrac{8.0}{1+9}$', 'A1 $=0.80^\\circ\\text{C}$', 'B1 With P alone, no error would mean no extra heating'],
              an: "Eight over one plus nine: nought point eight of a degree. It can't be zero, because with no error a P controller gives no extra heat." },
            { q: 'The sensor is moved far down the outlet pipe, and the tank starts to swing. Explain, and give a cure.', m: 2,
              a: ['B1 The news comes late, so the heater still adds when it should already take away', 'B1 A smaller gain (or the sensor moved back)'],
              an: "The news now comes late, so the heater is still adding when it should have stopped. Turn the gain down, or move the sensor back." } ] },
        { k: 'sum', p: ['Longer than about $\\tfrac1{10}\\lambda$: a line, with $Z_0=\\sqrt{L\'/C\'}$', 'Each end sends back $\\Gamma=\\dfrac{Z_L-Z_0}{Z_L+Z_0}$; end it in $Z_0$ and nothing returns', 'A loop shrinks a disturbance to $\\dfrac1{1+CP}$', 'Late and too strong: it swings. Calm if one round shrinks the error', 'P: now. I: what has gathered. D: where it is heading'], at: [2, 2.5, 4, 5, 6],
          n: "So who added the extra volts? Nobody. On a long wire, a step runs to the end, and each end sends back its gamma. An open end doubles it. A loop brings something back on purpose, and shrinks trouble by one plus its gain. Act too strongly on old news, and it rings like a cable. I removes the last bit of error, and D brakes in time. The lectures add a quarter wave of cable that hides a join, and what goes wrong when I keeps adding behind a valve that's already wide open." },
      ] },
    ],
  });
})();
