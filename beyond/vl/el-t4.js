// Electronics and Signals, topic 4: Electricity that does work. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the three phases gold, blue and rose; what comes out (power that arrives) lime; heat and losses red; coils and fields violet.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4), D3 = 2 * PI / 3, PH = ['gold', 'blue', 'rose'];
  const cyc = T => `(t-${T}*floor(t/${T}))`;                                          // time that starts again every T seconds
  const seg = (d, a, b) => `((abs(${d}-${f1(a)})-abs(${d}-${f1(b)})+${f1(b - a)})/2)`;  // the part of d between a and b
  const upTo = T => `((t+${T}-abs(t-${T}))/2)`;                                       // time that stops at T
  const txt = (x, y, s, col, at, px, al, o) => Object.assign({ t: 'text', x, y, s, col, px: px || 21, al: al || 'l', at }, o);
  const ln = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o);
  // dots that run along a path at v px/s; seen only while `on` (a string that is 1 or 0) says so
  const run = (pts, n, v, on, o) => {
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const T = f1(L[L.length - 1]);
    return Array.from({ length: n }, (_, k) => {
      const u = `(${v}*t+${f1(k * T / n)})`, P = `(${u}-${T}*floor(${u}/${T}))`, c = j => pts.slice(1).map((p, i) => { const d = p[j] - pts[i][j]; return d ? `+${f4(d / (L[i + 1] - L[i]))}*${seg(P, L[i], L[i + 1])}` : ''; }).join('').replace(/\+-/g, '-');
      return { t: 'mover', x: `${pts[0][0]}${c(0)}${on ? `+3000*(1-${on})` : ''}`, y: `${pts[0][1]}${c(1)}`, r: 5, col: 'gold', ...o };
    });
  };

  const KETTLE = [{ d: 'M-46 50L-36 -34Q0 -52 36 -34L46 50Z', fill: '#8b9a94', col: 'ink', w: 2.4 }, { d: 'M40 -6L72 -30L62 -36L36 -26', fill: '#8b9a94', col: 'ink', w: 2.4 }, { d: 'M-38 -24Q-92 -20 -46 38', col: 'ink', w: 6 }, { d: 'M-8 -46L-8 -56L8 -56L8 -46', col: 'ink', w: 4 }, { d: 'M-52 54L52 54', col: 'ink', w: 7 }];
  const MAST = [{ d: 'M-34 110L-8 -100L8 -100L34 110M-29 70L24 40M29 70L-24 40M-21 10L17 -20M21 10L-17 -20', col: 'ink', w: 3 }, { d: 'M-78 -44L78 -44M-52 -84L52 -84M-78 -44L-8 -62M78 -44L8 -62', col: 'ink', w: 3.4 }];
  const GX = [110, 295, 480, 665, 850], GY = [205, 205, 205, 205, 205];

  // the transformer: n turns of wire over a leg of the iron at x
  const turns = (x, y0, y1, n) => ({ d: Array.from({ length: n }, (_, i) => { const y = y0 + (y1 - y0) * i / (n - 1); return `M${x - 40} ${f1(y + 4)}Q${x} ${f1(y + 12)} ${x + 40} ${f1(y - 4)}`; }).join(''), col: 'gold', w: 4 });

  const B = k => `cos(1.1*t-${f4(k * D3)})`, AX = k => [Math.cos(PI / 2 - k * D3), -Math.sin(PI / 2 - k * D3)];       // coil k's axis (on the screen)
  // the buck: closed for 1 s, open for 3 s
  const OUTER = [[90, 440], [90, 180], [560, 180], [560, 440], [90, 440]], INNER = [[290, 440], [290, 180], [560, 180], [560, 440], [290, 440]];
  const SW = cyc(4), ON = `((1-sign(${SW}-1))/2)`, OFF = `((1+sign(${SW}-1))/2)`;
  // pulses whose width follows a sine
  const PWM = (() => { let d = 'M90 235'; const n = 26, w = 780 / n; for (let i = 0; i < n; i++) { const a = Math.sin((i + .5) / n * 4 * PI), on = Math.abs(a) * w * .96, x0 = 90 + i * w + (w - on) / 2, y = a > 0 ? 145 : 325; d += `L${f1(x0)} 235L${f1(x0)} ${y}L${f1(x0 + on)} ${y}L${f1(x0 + on)} 235`; } return d + 'L870 235'; })();

  BVL.add('el-t4', {
    title: 'Electricity that does work', challenge: true,
    intro: 'Why the masts carry three wires, why a motor is always a little late, what a kettle does to a whole continent, and how a switch, a coil and a diode shrank your charger.',
    chapters: [
      { t: 'The kettle Warsaw can feel', sub: 'One machine as large as a continent', s: [
        { k: 'draw', h: 'All in step',
          n: "From Lisbon to Warsaw, thousands of generators turn in step, as if one shaft ran through them all. Switch on a kettle in Madrid, and every one of them slows down. Not by much: about fifty billionths of a hertz each second. But somewhere a valve notices, and opens. And look up at the masts. The wires always come in threes. Why three?",
          items: [
            ln(60, 130, 900, 130, 'gold', 0, { w: 3 }), ...GX.flatMap((x, i) => [ln(x, 130, x, 155, 'gold', 0, { w: 3 }), { t: 'circle', x, y: GY[i], r: 48, col: 'ink', w: 3, fill: 'rgba(10,25,20,.7)', at: 0 }, { t: 'line', x1: `${x}-40*sin(2.2*t)`, y1: `${GY[i]}+40*cos(2.2*t)`, x2: `${x}+40*sin(2.2*t)`, y2: `${GY[i]}-40*cos(2.2*t)`, col: 'violet', w: 9, dur: .1, at: 0 }, { t: 'mover', x: `${x}+40*sin(2.2*t)`, y: `${GY[i]}-40*cos(2.2*t)`, r: 7, col: 'rose', at: 0 }, txt(x, 280, ['Lisbon', 'Madrid', 'Paris', 'Berlin', 'Warsaw'][i], 'dim', 0, 21, 'c')]),
            { t: 'art', x: 200, y: 410, s: 1.1, paths: KETTLE, at: 1 }, ...[0, 1, 2].map(i => ({ t: 'mover', x: `${186 + 14 * i}+7*sin(3*t+${i})`, y: `345-34*(0.7*t+${i / 3}-floor(0.7*t+${i / 3}))`, r: 4, col: 'rgba(240,244,232,.6)', at: 1 })),
            txt(320, 390, '$3$ kW more', 'rose', 1, 25), txt(320, 432, '$-0.000\\,000\\,05$ Hz a second', 'gold2', 2, 22),
            { t: 'art', x: 800, y: 415, paths: MAST, at: 4 }, ...[[-78, -44], [78, -44], [0, -100]].map(([a, b], i) => ({ t: 'circle', x: 800 + a, y: 425 + b + (i === 2 ? -12 : 0), r: 8, fill: PH[i], col: PH[i], at: 5 })) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say why power travels at high voltage', 'Explain the three wires, and the field that turns', 'Work out how fast the grid slows when a power station fails', 'Design the coil in a phone charger', 'Get the most out of a solar roof'],
          n: "By the end you'll know why, and you'll have worked out that kettle yourself. We begin with one village and its wire." },
      ] },

      { t: 'Volts for the road', sub: 'Fewer amps, less heat', s: [
        { k: 'calc', h: 'A village at the end of a line', q: 'A village needs $500$ kW. Its line has a resistance of $3\\ \\Omega$. How much is lost as heat at $230$ V, at $10$ kV and at $100$ kV?',
          qn: 'A village needs five hundred kilowatts, through a line of three ohms. How much is lost as heat at two hundred and thirty volts, at ten kilovolts, and at a hundred?',
          fig: [
            { t: 'line', x1: 600, y1: 180, x2: 880, y2: 180, col: 'gold', w: 3 }, { t: 'line', x1: 600, y1: 240, x2: 880, y2: 240, col: 'gold', w: 3 }, { t: 'circuit', parts: [{ t: 'ac', a: [600, 180], b: [600, 240] }] }, { t: 'art', x: 890, y: 212, paths: [{ d: 'M-32 32L-32 -14L0 -42L32 -14L32 32Z', fill: '#5a4a34', col: 'ink', w: 3 }, { d: 'M-10 32L-10 6L10 6L10 32', col: 'ink', w: 2.4 }] }, ...run([[620, 180], [850, 180]], 5, 60, null, { at: undefined }), ...run([[850, 240], [620, 240]], 5, 60, null, { at: undefined }), txt(735, 212, '$3\\ \\Omega$', 'ink', undefined, 24, 'c'),
            txt(600, 320, '$10$ kV', 'ink', undefined, 23, 'l', { step: 1 }), txt(925, 320, '$1.5\\,\\%$ lost', 'lime', undefined, 24, 'r', { step: 1 }), txt(600, 365, '$100$ kV', 'ink', undefined, 23, 'l', { step: 2 }), txt(925, 365, '$0.015\\,\\%$ lost', 'lime', undefined, 24, 'r', { step: 2 }), txt(600, 410, '$230$ V', 'ink', undefined, 23, 'l', { step: 3 }), txt(925, 410, '$28\\times$ the load', 'red', undefined, 24, 'r', { step: 3 }) ],
          steps: [
            { s: '$I=\\dfrac PU,\\qquad P_{\\text{lost}}=I^2R$', why: 'heat in the line depends on the current in the line', n: 'Heat in the line comes from the current in the line: I squared R. And the current is the power over the voltage.' },
            { s: '$10$ kV: $\\;I=50$ A, lost $50^2\\cdot3=7.5$ kW', why: '$1.5\\,\\%$ of $500$ kW', n: 'At ten kilovolts, fifty amps. Seven and a half kilowatts lost: one and a half per cent.' },
            { s: '$100$ kV: $\\;I=5$ A, lost $75$ W', why: 'ten times the volts, a hundredth of the heat', n: 'At a hundred, five amps, and seventy five watts. Ten times the volts, a hundredth of the heat.' },
            { s: '$230$ V: $\\;I=2174$ A, lost $14$ MW', why: 'far more than the village uses', n: 'At two hundred and thirty volts, over two thousand amps. The line would burn fourteen megawatts to deliver half of one. Forget it.' } ] },
        { k: 'draw', h: 'Changing volts without touching',
          n: "So you need high volts on the road and low volts at home. Here's the trade: two coils on one iron ring. The current on the left swings, so the field in the iron swings too. The same field runs through the right coil, and every turn of wire gets the same voltage. Half the turns, half the volts. The power stays the same, so you get twice the amps.",
          items: [
            { t: 'art', x: 0, y: 0, paths: [{ d: 'M300 150L660 150L660 440L300 440ZM356 206L356 384L604 384L604 206Z', fill: '#4a5a56', col: 'ink', w: 2.4 }], at: 1 }, { t: 'art', x: 0, y: 0, paths: [turns(328, 222, 368, 10)], at: 1 }, { t: 'art', x: 0, y: 0, paths: [turns(632, 258, 332, 5)], at: 1.4 },
            { t: 'rect', x: 356, y: 206, w: 248, h: 178, col: 'ink', fill: '#16302a', lw: 2, at: 1, dur: .3 },
            { t: 'arrow', x1: '480-85*sin(1.8*t)', y1: 178, x2: '480+85*sin(1.8*t)', y2: 178, col: 'violet', w: 7, dur: .2, at: 2 }, { t: 'arrow', x1: '480+85*sin(1.8*t)', y1: 412, x2: '480-85*sin(1.8*t)', y2: 412, col: 'violet', w: 7, dur: .2, at: 2 }, txt(480, 240, 'field', 'violet', 2, 23, 'c'),
            ln(288, 226, 160, 226, 'gold', 1, { w: 3 }), ln(288, 372, 160, 372, 'gold', 1, { w: 3 }), ln(160, 226, 160, 262, 'gold', 1, { w: 3 }), ln(160, 372, 160, 316, 'gold', 1, { w: 3 }), ln(672, 254, 800, 254, 'gold', 1.4, { w: 3 }), ln(672, 328, 800, 328, 'gold', 1.4, { w: 3 }), ln(800, 254, 800, 262, 'gold', 1.4, { w: 3 }), ln(800, 328, 800, 316, 'gold', 1.4, { w: 3 }),
            { t: 'meter', x: 160, y: 314, r: 50, f: '0.95*cos(1.8*t)', dur: .2, at: 2 }, { t: 'meter', x: 800, y: 314, r: 50, f: '0.475*cos(1.8*t)', dur: .2, at: 2 }, txt(160, 185, '$N_1$ turns', 'gold', 1, 23, 'c'), txt(800, 185, '$N_2$ turns', 'gold', 1.4, 23, 'c'), txt(480, 300, '$\\dfrac{U_2}{U_1}=\\dfrac{N_2}{N_1}$', 'gold2', 4, 27, 'c'), txt(480, 490, '$U_1I_1=U_2I_2$', 'lime', 5, 27, 'c') ] },
        { k: 'q', q: 'A transformer has $1000$ and $100$ turns. Somebody connects the first coil to a $12$ V car battery and waits. What does the second coil give?', qn: 'A transformer has a thousand turns and a hundred. Somebody connects the first coil to a twelve volt car battery, and waits. What does the second coil give?',
          o: ['$1.2$ V', '$120$ V', '$0$ V', '$12$ V'], c: 2, a: 'Nothing: a battery\'s current does not swing',
          w: ['Only a field that changes makes a voltage. This one stands still', 'There is one kick when you connect it and one when you take it off', '$1.2$ V uses the rule for swinging voltages. The first coil is now just a wire, and it gets hot'],
          an: "Nothing. Only a changing field makes a voltage, and a battery's field stands still. One point two volts would be right for a voltage that swings. Here the first coil is just a piece of wire, and it gets hot. That's why the grid swings at all." },
      ] },

      { t: 'Why three?', sub: 'Two gifts for one more wire', s: [
        { k: 'draw', h: 'One phase pushes in jerks',
          n: "Take a single swinging voltage first. Fifty times a second it goes up and down. Its power is voltage times current, and both swing together. So a hundred times a second, the power falls to nothing. A heater doesn't care. But a big motor gets a hundred shoves a second, with gaps in between.",
          items: [
            { t: 'graph', x: 100, y: 130, w: 500, h: 330, xr: [0, 6.2832], yr: [-1.15, 1.25], fns: [{ f: 'cos(x)', col: 'gold' }], at: 0, dur: 2 }, { t: 'graph', x: 100, y: 130, w: 500, h: 330, xr: [0, 6.2832], yr: [-1.15, 1.25], acol: 'rgba(0,0,0,0)', fns: [{ f: 'cos(x)^2', col: 'lime', fill: 'rgba(190,220,120,.22)' }], trace: { x: `1.2*${cyc(5.236)}` }, at: 2, dur: 2 },
            txt(596, 350, 'time', 'dim', 0, 20, 'r'), txt(545, 180, 'voltage', 'gold', 0.5, 22, 'c', { until: 2 }), txt(350, 490, 'power: $\\cos^2$, never below $0$', 'lime', 2, 24, 'c'),
            { t: 'circle', x: 775, y: 300, r: 90, col: 'ink', w: 4, at: 5 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'line', x1: 775, y1: 300, x2: `775+88*cos(1.3*t+0.25*sin(2.4*t)+${f4(i * PI / 3)})`, y2: `300+88*sin(1.3*t+0.25*sin(2.4*t)+${f4(i * PI / 3)})`, col: 'dim', w: 3, dur: .1, at: 5 })), { t: 'arrow', x1: 775, y1: 190, x2: '780+100*cos(1.2*t)^2', y2: 190, col: 'lime', w: 7, dur: .2, at: 5 }, txt(775, 430, 'push, gap, push, gap', 'rose', 5, 22, 'c') ] },
        { k: 'draw', h: 'Three arrows that cancel',
          n: "Now take three, each a third of a turn behind the last. Let them spin, and watch the waves they draw. Pick any moment and add the three heights. When one is right at the top, the other two are half way to the bottom. The sum is nought. Not on average: at every single moment. Three equal arrows, pointing evenly round a circle, have nothing left over.",
          items: [
            { t: 'phasor', x: 210, y: 310, r: 130, w: 0.9, ph: [0, 1, 2].map(k => ({ a: 1, p: -k * D3, col: PH[k], label: 'ABC'[k] })), wave: { x: 400, w: 470, cyc: 1.5 }, at: 0 },
            ln(635, 165, 635, 455, 'ink', 2, { dash: [6, 6], w: 2 }), txt(640, 490, '$A+B+C=0$, always', 'gold2', 4, 28, 'c') ] },
        { k: 'draw', h: 'Six wires become three',
          n: "What is that good for? Three circuits need six wires: three out, three back. Tie the three ways back together, and that one wire carries the sum of the currents. Nothing. So leave it out. Three wires now do the work of six. That's half the copper, all the way to Warsaw.",
          items: [
            ...[0, 1, 2].flatMap(k => { const y = 150 + 88 * k, c = PH[k]; return [{ t: 'circle', x: 130, y: y + 17, r: 30, col: c, w: 3.4, at: 1 }, txt(130, y + 18, 'ABC'[k], c, 1, 24, 'c'), ln(158, y, 800, y, c, 1, { w: 3.4 }), { t: 'rect', x: 800, y: y - 10, w: 66, h: 54, col: c, fill: 'rgba(10,25,20,.8)', at: 1 }, { t: 'arrow', x1: `470-70*cos(1.6*t-${f4(k * D3)})`, y1: y - 18, x2: `470+70*cos(1.6*t-${f4(k * D3)})`, y2: y - 18, col: c, w: 5, dur: .2, at: 1 }, ln(158, y + 34, 800, y + 34, 'dim', 1, { w: 2.6, until: 2, dur: .8 })]; }),
            ln(880, 177, 880, 430, 'dim', 2, { w: 3, until: 4 }), ...[0, 1, 2].map(k => ln(866, 177 + 88 * k, 880, 177 + 88 * k, 'dim', 2, { w: 3 })), ln(880, 430, 80, 430, 'dim', 2, { w: 3, until: 4 }), ln(80, 430, 80, 167, 'dim', 2, { w: 3, until: 4 }), ...[0, 1, 2].map(k => ln(80, 167 + 88 * k, 100, 167 + 88 * k, 'dim', 2, { w: 3 })), ln(880, 177, 880, 353, 'dim', 4, { w: 3, dur: .1 }), ln(80, 167, 80, 343, 'dim', 4, { w: 3, dur: .1 }),
            txt(480, 405, 'back: $I_A+I_B+I_C=0$', 'gold2', 2.6, 25, 'c'), { t: 'strike', x1: 300, y1: 446, x2: 660, y2: 414, at: 4, until: 5 }, txt(480, 490, 'six wires $\\to$ three', 'lime', 5, 29, 'c') ] },
        { k: 'eq', h: 'The second gift: steady power', lines: ['P=\\frac{\\hat U^2}{R}\\left[\\cos^2\\omega t+\\cos^2(\\omega t-120^\\circ)+\\cos^2(\\omega t-240^\\circ)\\right]', '\\cos^2 x=\\tfrac12+\\tfrac12\\cos2x', 'P=\\frac{\\hat U^2}{R}\\cdot\\frac32=3\\,U_{\\text{eff}}I_{\\text{eff}}'], box: 2, at: [0, 1, 3], note: 'With $U_{\\text{eff}}=\\hat U/\\sqrt2$, the $230$ V of a socket.',
          n: "And the power? Add up the three squares. Each square is a half, plus half a cosine at double speed. Those three double cosines are again a third of a turn apart, so they cancel. Three halves are left, and nothing in it swings. A motor on three phases gets one even push." },
        { k: 'q', q: 'Each of the three wires has $230$ V against the earth. What is there between two of the wires?', qn: 'Each of the three wires has two hundred and thirty volts against the earth. What is there between two of the wires?',
          o: ['$0$ V', '$230$ V', '$400$ V', '$460$ V'], c: 2, a: '$\\sqrt3\\times230=398$ V, called $400$',
          fig: [{ t: 'arrow', x1: 740, y1: 330, x2: 740, y2: 190, col: 'gold', w: 5 }, { t: 'arrow', x1: 740, y1: 330, x2: 861.2, y2: 400, col: 'blue', w: 5 }, { t: 'line', x1: 861.2, y1: 400, x2: 740, y2: 190, col: 'violet', w: 4, dash: [8, 7] }, { t: 'arrow', x1: 740, y1: 330, x2: 618.8, y2: 400, col: 'rose', w: 5 }, { t: 'text', x: 815, y: 280, s: '?', col: 'violet', px: 32 }, { t: 'text', x: 728, y: 255, s: '$230$', al: 'r', col: 'gold', px: 23 }],
          w: ['Two arrows of $230$, $120^\\circ$ apart. The gap between their tips is $2\\times230\\times\\sin60^\\circ=398$', '$460$ would need them to point in opposite directions. $0$ is the sum of all three, not the gap between two', 'That is why a cooker says $400$ V'],
          an: "Four hundred. It's the gap between the tips of two arrows, a third of a turn apart: root three times two hundred and thirty. Four hundred and sixty would need opposite arrows. Nought is the sum of all three, which is something else." },
      ] },

      { t: 'A field that turns', sub: 'The motor that is always late', s: [
        { k: 'draw', h: 'Three coils, one arrow',
          n: "Here's the best part. Put three coils round a ring, one on each phase. Each makes a field that only grows and shrinks along its own line. Now add the three. Their sum keeps its length, and it turns, fifty times a second. Put a magnet in the middle, and it follows. That's the motor in many electric cars. Nothing touches it. Nothing sparks.",
          items: [
            { t: 'circle', x: 280, y: 315, r: 176, col: 'dim', w: 3, at: 1 }, ...[0, 1, 2].flatMap(k => { const [a, b] = AX(k), X = r => f1(280 + r * a), Y = r => f1(315 + r * b), n = [-b, a]; return [...[-26, 0, 26].map(s => ln(f1(X(176) + s * n[0] - 13 * a), f1(Y(176) + s * n[1] - 13 * b), f1(X(176) + s * n[0] + 13 * a), f1(Y(176) + s * n[1] + 13 * b), PH[k], 1, { w: 9 })), ln(X(-145), Y(-145), X(145), Y(145), 'rgba(228,238,178,.25)', 2, { dash: [5, 7], w: 1.6 }), { t: 'arrow', x1: 280, y1: 315, x2: `280+92*${B(k)}*${f4(a)}`, y2: `315+92*${B(k)}*${f4(b)}`, col: PH[k], w: 5, dur: .1, at: 2 }]; }),
            { t: 'arrow', x1: 280, y1: 315, x2: `280+138*sin(1.1*t)*${seg('t', 5.4, 6.4)}`, y2: `315-138*cos(1.1*t)*${seg('t', 5.4, 6.4)}`, col: 'violet', w: 9, dur: .1, at: 2 },
            { t: 'circle', x: 700, y: 290, r: 128, col: 'dim', w: 3, at: 5 }, { t: 'art', x: `700+1500*(1-sign(t-12.4))`, y: 290, rot: '63.0254*t', s: `0.001+${seg('t', 12.4, 13.4)}`, paths: [{ d: 'M-26 0L-26 -96L26 -96L26 0Z', fill: '#a8503c', col: 'ink', w: 2 }, { d: 'M-26 0L-26 96L26 96L26 0Z', fill: '#335f8a', col: 'ink', w: 2 }], dur: .2, at: 2 }, txt(700, 465, 'the magnet follows', 'gold2', 5, 24, 'c'), txt(510, 140, 'sum: $\\tfrac32B$', 'violet', 3.6, 25, 'c') ] },
        { k: 'draw', h: 'Always a little late',
          n: "A cheaper motor has no magnet, only a cage of copper bars. The field sweeps past the bars, and the change drives a current in them. That current is pushed by the field, so the cage is dragged along. But it can't ever catch up. At the same speed it would feel no change: no current, no push. So it turns a little late. Here the field makes fifteen hundred turns a minute and the cage fourteen hundred and forty. The gap is called slip: four per cent.",
          items: [
            { t: 'circle', x: 270, y: 315, r: 185, col: 'dim', w: 3, at: 0 }, { t: 'circle', x: 270, y: 315, r: 104, col: '#e0a070', w: 4, at: 0 }, ...Array.from({ length: 12 }, (_, i) => ({ t: 'mover', x: `270+104*sin(1.15*t+${f4(i * PI / 6)})`, y: `315-104*cos(1.15*t+${f4(i * PI / 6)})`, r: i ? 9 : 14, col: i ? '#e0a070' : 'lime', at: 0 })),
            { t: 'arrow', x1: 270, y1: 315, x2: '270+172*sin(1.4*t)', y2: '315-172*cos(1.4*t)', col: 'violet', w: 7, dur: .2, at: 1 },
            txt(540, 170, 'the field: $1500$ a minute', 'violet', 6, 25), txt(540, 220, 'the cage: $1440$ a minute', '#e0a070', 6, 25), txt(540, 310, 'slip $=\\dfrac{60}{1500}=4\\,\\%$', 'gold2', 7, 26), txt(540, 405, '$n_{\\text{field}}=60f/(p/2)$', 'ink', 6.4, 26), txt(540, 455, '$p=4$ poles, $f=50$ Hz', 'dim', 6.6, 22), txt(270, 522, 'slip drawn too large', 'dim', 3, 19, 'c') ] },
        { k: 'q', q: 'A fan motor with $6$ poles on $50$ Hz runs at $970$ turns a minute. What is its slip?', qn: 'A fan motor with six poles, on fifty hertz, runs at nine hundred and seventy turns a minute. What is its slip?',
          o: ['$3\\,\\%$', '$35\\,\\%$', '$68\\,\\%$', '$0\\,\\%$'], c: 0, a: '$\\dfrac{1000-970}{1000}=3\\,\\%$',
          w: ['Six poles are three pairs: the field makes $60\\times50/3=1000$ turns a minute', '$35\\,\\%$ takes the $1500$ of a motor with four poles, $68\\,\\%$ the $3000$ of one with two', '$0$ would mean no current in the cage and no push'],
          an: "Three per cent. Six poles are three pairs, so the field turns a thousand times a minute. Thirty five per cent uses the fifteen hundred of a motor with four poles. And let the wind push the cage faster than the field, and the slip turns negative: the motor is a generator. That's a wind turbine." },
      ] },

      { t: 'When a power station fails', sub: 'Four seconds', s: [
        { k: 'calc', h: 'How fast does the grid slow down?', q: 'All the turning masses of a grid together store $1500$ GW s (gigawatts for a second). At $50$ Hz it suddenly loses power stations of $3$ GW. How fast does the frequency fall at first?',
          qn: 'All the spinning machines of a grid together store fifteen hundred gigawatt seconds. At fifty hertz, it suddenly loses three gigawatts of power stations. How fast does the frequency fall at first?',
          fig: [
            { t: 'graph', x: 640, y: 150, w: 270, h: 270, xr: [0, 8], yr: [49.5, 50.05], fns: [] }, { t: 'graph', x: 640, y: 150, w: 270, h: 270, xr: [0, 8], yr: [49.5, 50.05], acol: 'rgba(0,0,0,0)', fns: [{ f: '50-0.05*x', col: 'gold' }], step: 2 }, { t: 'circle', x: 640, y: 174.5, r: '8+2*sin(4*t)', fill: 'gold2', col: 'gold2' }, txt(628, 176, '$50.0$', 'dim', undefined, 20, 'r'), txt(628, 273, '$49.8$', 'dim', undefined, 20, 'r', { step: 3 }), { t: 'line', x1: 640, y1: 272.7, x2: 775, y2: 272.7, col: 'dim', dash: [6, 6], w: 1.6, step: 3 }, { t: 'line', x1: 775, y1: 272.7, x2: 775, y2: 420, col: 'dim', dash: [6, 6], w: 1.6, step: 3 }, txt(775, 442, '$4$ s', 'gold2', undefined, 22, 'c', { step: 3 }), txt(640, 122, '$f$ (Hz)', 'gold', undefined, 20, 'c'), txt(915, 442, 'time', 'dim', undefined, 20, 'r'),
            { t: 'mover', x: `640+33.75*${cyc(6)}`, y: `174.5+24.545*${cyc(6)}`, r: 7, col: 'gold2', step: 2 } ],
          steps: [
            { s: '$E=\\tfrac12J\\omega^2$, so $E\\propto f^2$', why: 'energy of something that turns', n: 'Turning energy goes with the square of the speed, so with the square of the frequency.' },
            { s: '$\\dfrac{dE}{dt}=2E\\cdot\\dfrac{1}{f}\\dfrac{df}{dt}=-P$', why: 'the missing power is taken out of the spin', n: 'A square changes by twice the share: one per cent slower is two per cent less energy. And the missing power comes out of the spin.' },
            { s: '$\\dfrac{df}{dt}=-\\dfrac{Pf}{2E}=-\\dfrac{3\\cdot50}{2\\cdot1500}=-0.05$ Hz/s', why: 'GW over GW s leaves one over seconds', n: 'So it falls by P f over two E: a twentieth of a hertz each second. Put in three kilowatts, and there is your kettle.' },
            { s: 'After $4$ s: $49.8$ Hz. Others must take over', why: 'near $49.0$ Hz whole districts are cut off', n: 'In four seconds it is at forty nine point eight, and others must jump in. At forty nine, whole districts go dark to save the rest. Solar panels have no spin to lend, so a sunny grid falls faster, and needs quick batteries.' } ] },
      ] },

      { t: "Don't burn it, chop it", sub: 'Inside your charger', s: [
        { k: 'draw', h: 'A switch wastes nothing',
          n: "Quick batteries, phones and cars all need one more trick. Your phone wants five volts, and the supply gives twenty. The old way burns off the rest. At two amps, forty watts go in, ten arrive, and thirty turn into heat. A switch is better. Closed, it has no voltage across it. Open, it has no current. Either way, the product is nought. Keep it closed a quarter of the time, and twenty volts make five on average.",
          items: [
            { t: 'rect', x: 400, y: 190, w: 120, h: 60, col: 'red', fill: 'rgba(160,50,30,.35)', at: 2 }, txt(460, 220, 'burn', 'ink', 2, 23, 'c'), ln(110, 220, 400, 220, 'dim', 2, { w: 2 }), ln(520, 220, 820, 220, 'dim', 2, { w: 2 }), txt(110, 180, '$20$ V, $2$ A: $40$ W', 'gold', 3, 24), txt(850, 180, '$5$ V, $2$ A: $10$ W', 'lime', 3, 24, 'r'), txt(545, 130, '$30$ W of heat', 'red', 3, 24),
            ...[0, 1, 2, 3].map(i => { const P = `(130*t+${i * 180}-720*floor((130*t+${i * 180})/720))`; return { t: 'mover', x: i ? `110+${seg(P, 0, 320)}+${(i - 2) * 30}*${seg(P, 300, 360)}/60+3000*(1+sign(${P}-440))/2` : `110+${P}`, y: i ? `220-${seg(P, 320, 440)}` : 220, r: 9, col: i ? 'red' : 'lime', at: 3 }; }),
            { t: 'path', pts: [[110, 480], [110, 340], [205, 340], [205, 480], [490, 480], [490, 340], [585, 340], [585, 480], [870, 480]], col: 'gold', w: 4, at: 5, dur: 3 }, { t: 'line', x1: 110, y1: 480, x2: 870, y2: 480, col: 'axis', w: 1.6, at: 5 },
            txt(222, 362, 'closed', 'gold', 5, 22), txt(345, 506, 'open', 'dim', 6, 22, 'c'), txt(98, 342, '$20$ V', 'gold', 5, 20, 'r'), { t: 'line', x1: 110, y1: 445, x2: 870, y2: 445, col: 'lime', dash: [9, 7], w: 3, at: 8 }, txt(870, 422, '$5$ V on average', 'lime', 8, 23, 'r'), txt(870, 362, '$D=\\tfrac14$', 'gold2', 8, 27, 'r') ] },
        { k: 'draw', h: 'The coil keeps it going',
          n: "But no phone wants twenty volts in short blows. So put a coil behind the switch. Close it. The supply pushes, and the current in the coil grows. Open it. A coil won't let its current stop, so it finds another way round: up through the diode. Slowly it sinks. Then the switch closes again. Up a bit, down a bit, and the phone hardly notices.",
          items: [
            { t: 'circuit', parts: [{ t: 'battery', a: [90, 250], b: [90, 360] }, { t: 'wire', a: [90, 180], b: [90, 250] }, { t: 'wire', a: [90, 360], b: [90, 440] }, { t: 'wire', a: [90, 180], b: [150, 180] }, { t: 'wire', a: [220, 180], b: [290, 180] }, { t: 'ind', a: [290, 180], b: [450, 180], col: 'violet' }, { t: 'wire', a: [450, 180], b: [560, 180] }, { t: 'wire', a: [560, 180], b: [560, 270] }, { t: 'res', a: [560, 270], b: [560, 350], col: 'lime' }, { t: 'wire', a: [560, 350], b: [560, 440] }, { t: 'wire', a: [560, 440], b: [90, 440] }, { t: 'diode', a: [290, 440], b: [290, 180], col: 'blue' }, { t: 'cap', a: [470, 180], b: [470, 440], col: 'dim' }], at: 1, dur: 1.6 },
            { t: 'circle', x: 150, y: 180, r: 5, fill: 'gold', col: 'gold', at: 1 }, { t: 'circle', x: 220, y: 180, r: 5, fill: 'gold', col: 'gold', at: 1 }, ln(150, 180, 218, 180, 'gold', 2, { w: 6, until: 4, dur: .1 }), ln(150, 180, 210, 142, 'gold', 4, { w: 6, until: 7, dur: .1 }), { t: 'line', x1: 150, y1: 180, x2: `218-8*${OFF}`, y2: `180-38*${OFF}`, col: 'gold', w: 6, dur: .1, at: 7 }, ln(150, 180, 210, 142, 'gold', 1, { w: 6, until: 2, dur: .1 }),
            ...run(OUTER, 16, 95, null, { at: 2, until: 4 }), ...run(INNER, 11, 95, null, { at: 4, until: 7, col: 'blue' }), ...run(OUTER, 16, 95, ON, { at: 7 }), ...run(INNER, 11, 95, OFF, { at: 7, col: 'blue' }),
            txt(185, 130, 'switch', 'gold', 1, 21, 'c'), txt(370, 145, 'coil', 'violet', 1, 22, 'c'), txt(275, 345, 'diode', 'blue', 5, 21, 'r'), txt(578, 312, 'phone', 'lime', 1, 21), txt(112, 305, '$20$ V', 'ink', 1, 22),
            { t: 'line', x1: 690, y1: 430, x2: 920, y2: 430, col: 'axis', w: 1.8, at: 3 }, { t: 'line', x1: 690, y1: 430, x2: 690, y2: 170, col: 'axis', w: 1.8, at: 3 }, { t: 'path', pts: [[690, 280], [718, 210]], col: 'violet', w: 4, at: 3, dur: 4 }, { t: 'path', pts: [[718, 210], [802, 280]], col: 'violet', w: 4, at: 4.6, dur: 6 }, { t: 'path', pts: [[802, 280], [830, 210], [914, 280]], col: 'violet', w: 4, at: 7, dur: 3 }, { t: 'mover', x: `690+28*${cyc(8)}`, y: `280-70*${seg(SW, 0, 1)}+23.33*${seg(SW, 1, 4)}`, r: 8, col: 'gold2', at: 7 }, txt(700, 145, 'coil current', 'violet', 3, 22), txt(920, 455, 'time', 'dim', 3, 20, 'r'), txt(335, 490, 'gold: switch closed.  blue: open', 'dim', 5, 21, 'c') ] },
        { k: 'eq', h: 'One sum for every converter', lines: ['\\text{coil: }\\;U=L\\frac{\\Delta I}{\\Delta t}\\;\\Rightarrow\\;\\text{voltage}\\times\\text{time adds to }0', '\\text{down: }\\;D(U_{\\text{in}}-U_{\\text{out}})-(1-D)U_{\\text{out}}=0\\;\\Rightarrow\\;U_{\\text{out}}=D\\,U_{\\text{in}}', '\\text{up: }\\;DU_{\\text{in}}+(1-D)(U_{\\text{in}}-U_{\\text{out}})=0\\;\\Rightarrow\\;U_{\\text{out}}=\\frac{U_{\\text{in}}}{1-D}'], at: [0, 2, 5], note: '$D$ is the share of the time in which the switch is closed.',
          n: "After each beat, the coil's current is back where it began. So voltage times time, on the coil, must add to nought. Here, closed, it has in minus out. Open, it has minus out. Solve that, and out is D times in. Put the coil in front of the switch instead, and the same sum gives more volts than you started with. That's a boost." },
        { k: 'tip', warn: true, h: 'More volts, not more power', wrong: 'A boost converter doubles the voltage, so it gives twice the power.',
          p: 'Twice the volts means half the amps, here and in a transformer. And never leave the diode out: a coil whose circuit is cut drives its current on with thousands of volts, as a spark.', strikeAt: 1,
          n: "So does a boost give you free power? No. Twice the volts, half the amps, as in the transformer. And never leave out the diode. Cut off a coil, and it pushes its current on with thousands of volts, as a spark." },
        { k: 'calc', h: 'Choose the coil', q: 'Your charger makes $5$ V from $20$ V and switches $400\\,000$ times a second. The current may swing by $0.50$ A. Which coil do you need?',
          qn: 'Your charger makes five volts from twenty, and switches four hundred thousand times a second. The current may swing by half an amp. Which coil do you need?',
          fig: [
            ln(620, 420, 920, 420, 'axis', undefined), ln(620, 420, 620, 160, 'axis', undefined), { t: 'path', pts: [[620, 320], [680, 200], [860, 320], [920, 200]], col: 'violet', w: 4 }, txt(620, 135, 'current', 'violet', undefined, 21, 'c'), txt(920, 445, 'time', 'dim', undefined, 20, 'r'), { t: 'line', x1: 680, y1: 200, x2: 680, y2: 420, col: 'dim', dash: [5, 6], w: 1.6, step: 1 }, { t: 'line', x1: 860, y1: 320, x2: 860, y2: 420, col: 'dim', dash: [5, 6], w: 1.6, step: 1 }, { t: 'brace', x1: 680, y1: 385, x2: 860, y2: 385, step: 1 }, txt(770, 362, '$1.875\\ \\mu$s', 'gold2', undefined, 22, 'c', { step: 1 }), { t: 'brace', x1: 885, y1: 200, x2: 885, y2: 320, step: 2 }, txt(872, 222, '$0.5$ A', 'gold2', undefined, 22, 'r', { step: 2 }) ],
          steps: [
            { s: '$D=\\dfrac{5}{20}=0.25$', why: 'down: $U_{\\text{out}}=DU_{\\text{in}}$', n: 'D is five over twenty: a quarter.' },
            { s: 'Open for $\\dfrac{0.75}{400\\,000}=1.875\\ \\mu$s', why: 'three quarters of each beat', n: 'So it is open for three quarters of each beat, just under two microseconds.' },
            { s: '$\\Delta I=\\dfrac{U\\,\\Delta t}{L}=\\dfrac{5\\times1.875\\times10^{-6}}{L}\\le0.50$ A', why: 'open, the coil has the $5$ V of the phone on it', n: 'In that time the coil has five volts on it, and its current sinks. That may be half an amp.' },
            { s: '$L=\\dfrac{9.4\\times10^{-6}}{0.50}=19\\ \\mu$H', why: 'at $50$ Hz it would be $8000$ times larger', n: 'Nineteen microhenries: smaller than a fingernail. At fifty hertz it would have to be eight thousand times larger. Faster switches, smaller coils. That is why chargers shrank.' } ] },
        { k: 'q', q: 'A boost converter runs on $12$ V, and its switch is closed $75\\,\\%$ of the time. What does it give?', qn: 'A boost converter runs on twelve volts, and its switch is closed three quarters of the time. What does it give?',
          o: ['$9$ V', '$16$ V', '$21$ V', '$48$ V'], c: 3, a: '$\\dfrac{12}{1-0.75}=48$ V',
          w: ['Closed, the coil has $12$ V for three parts of the time. Open, it must have $-36$ V for one part: $12-48=-36$', '$9$ V is the rule for going down. $16$ V divides by $D$ instead of $1-D$', '$21$ V adds three quarters instead of working out the balance'],
          an: "Forty eight. Check it with the sum: plus twelve for three parts of the time, minus thirty six for one part. It balances. Nine is the rule for going down, and sixteen divides by D instead of one minus D." },
      ] },

      { t: 'Sun, battery, road', sub: 'Everything at once', s: [
        { k: 'draw', h: 'Uphill in the fog',
          n: "Now a solar module. Ask it for a low voltage, and it gives a steady ten amps. Ask for too much, and the current collapses. Power is volts times amps, so it makes a hill. Tie the module straight to a battery of twenty four volts, and you stand here, at two hundred and forty watts. The top is near thirty three volts: three hundred. So a converter changes its D a little, looks whether the power rose, and goes on or turns back. All day long, it walks uphill in the fog.",
          items: [
            { t: 'graph', x: 130, y: 130, w: 720, h: 320, xr: [0, 42], yr: [0, 345], fns: [{ f: '200*(1-exp((x-40)/2.885))', b: 40, col: 'blue', dash: [9, 7] }], at: 1, dur: 2 }, { t: 'graph', x: 130, y: 130, w: 720, h: 320, xr: [0, 42], yr: [0, 345], acol: 'rgba(0,0,0,0)', fns: [{ f: '10*x*(1-exp((x-40)/2.885))', b: 40, col: 'gold', w: 5 }], trace: { x: '33-9*exp(-0.35*t)+0.9*sin(2.5*t)*(1-exp(-0.5*t))' }, at: 6, dur: .2 }, { t: 'graph', x: 130, y: 130, w: 720, h: 320, xr: [0, 42], yr: [0, 345], acol: 'rgba(0,0,0,0)', fns: [{ f: '10*x*(1-exp((x-40)/2.885))', b: 40, col: 'gold', w: 5 }], at: 3, dur: 2.5, until: 6.2 },
            txt(150, 240, 'current', 'blue', 1, 23), txt(330, 392, 'power', 'gold', 3, 25), { t: 'circle', x: 541.4, y: 228.3, r: 9, fill: 'rose', col: 'rose', at: 4 }, txt(525, 200, '$24$ V: $240$ W', 'rose', 4, 24, 'r'), { t: 'circle', x: 692, y: 171, r: 15, col: 'lime', w: 3.4, at: 5 }, txt(692, 135, '$33$ V: $300$ W', 'lime', 5, 24, 'c'), txt(850, 474, 'voltage', 'dim', 1, 21, 'r'), ...[10, 20, 30, 40].map(v => txt(f1(130 + v * 720 / 42), 470, `$${v}$`, 'dim', 1, 19, 'c')).slice(0, 3), txt(490, 515, 'change $D$, look, go on or turn back', 'gold2', 6, 23, 'c') ] },
        { k: 'q', q: 'A module is $60$ cells in a row, with nothing to lead round a bad one. A leaf covers one cell completely. What happens to the current of the whole module?', qn: 'A module is sixty cells in a row, with nothing to lead round a bad one. A leaf covers one cell completely. What happens to the current of the whole module?',
          o: ['it falls by one sixtieth', 'it falls to almost nothing', 'it stays the same', 'it halves'], c: 1, a: 'Almost nothing: in a row, all carry the same current',
          w: ['One way for the current, so the weakest cell decides for all sixty', '“One sixtieth” would be the loss in voltage, if the current could get past', 'So real modules have diodes that lead round a shaded part'],
          an: "Almost nothing. In a row there is only one way through, so the weakest cell decides for all. One sixtieth would be right if the current could get past. So real modules have diodes that lead it round." },
        { k: 'draw', h: 'Writing a sine wave with a switch',
          n: "A battery is steady, but a motor wants three swinging phases. So let fast switches write them. Long pulses in the middle of a swing, short ones at its ends, and then the same the other way up. The coils smooth it, and out comes a sine wave. At any frequency you like, so an electric car needs no gears. And when you brake, the same switches send the energy back into the battery.",
          items: [
            ln(90, 235, 885, 235, 'axis', 1, { w: 1.6 }), { t: 'art', x: 0, y: 0, paths: [{ d: PWM, col: 'gold', w: 3 }], at: 1, dur: 5 }, { t: 'path', pts: Array.from({ length: 121 }, (_, i) => [90 + 6.5 * i, f1(235 - 90 * Math.sin(i / 120 * 4 * PI))]), col: 'lime', w: 5, at: 3, dur: 2.5 }, txt(90, 375, 'pulses', 'gold', 1, 23), txt(250, 375, 'smoothed', 'lime', 3, 23),
            { t: 'circle', x: 740, y: 440, r: 60, col: 'ink', w: 9, at: 4 }, ...[0, 1, 2, 3, 4].map(i => ({ t: 'line', x1: 740, y1: 440, x2: `740+54*cos(0.28*${upTo(9)}^2+${f4(i * 2 * PI / 5)})`, y2: `440+54*sin(0.28*${upTo(9)}^2+${f4(i * 2 * PI / 5)})`, col: 'ink', w: 5, dur: .1, at: 4 })), txt(660, 440, '$0$ to $1000$ Hz, no gears', 'ink', 4, 24, 'r'), txt(660, 485, 'braking: energy goes back', 'lime', 5, 24, 'r') ] },
        { k: 'tip', more: true, h: 'The part nobody can name', p: 'The switch in trains, wind turbines and electric cars is often an IGBT: a sandwich of silicon that stops a thousand volts, carries hundreds of amps and obeys a gate that needs almost no power. Jayant Baliga worked it out around 1980.',
          n: "One name to take with you: Jayant Baliga. Around 1980 he worked out a switch of silicon that stops a thousand volts, carries hundreds of amps, and obeys a gate that needs almost no power. It sits in trains, wind turbines and stoves. Hardly anybody has heard of it." },
        { k: 'xq', ctx: 'On a roof, five solar modules each give $33$ V at $9.0$ A. Converters that lose $4\\,\\%$ bring this up to a battery of $48$ V. The battery holds $10$ kWh.',
          ctxn: 'On a roof, five solar modules each give thirty three volts at nine amps. Converters that lose four per cent bring this up to a battery of forty eight volts. It holds ten kilowatt hours.',
          parts: [
            { q: 'What current does one module send into the battery?', qn: 'What current does one module send into the battery?', m: 2,
              a: ['M1 $33\\times9.0\\times0.96=285$ W', 'A1 $285/48=5.9$ A'],
              an: 'Power first: two hundred and eighty five watts after the loss. Over forty eight volts, that is five point nine amps. More volts, fewer amps.' },
            { q: 'For what share of the time is the switch closed (leave out the loss)?', qn: 'For what share of the time is the switch closed?', m: 2,
              a: ['M1 $48=\\dfrac{33}{1-D}$', 'A1 $D=0.31$'],
              an: 'It goes up, so divide by one minus D. D is zero point three one.' },
            { q: 'How long does it take to fill the empty battery?', qn: 'How long does it take to fill the empty battery?', m: 2,
              a: ['M1 $5\\times285=1.43$ kW', 'A1 $10/1.43=7.0$ hours'],
              an: 'Five modules make one point four three kilowatts. So seven hours of full sun.' },
            { q: 'In the evening a kettle takes $2.4$ kW through a cable of $20$ m$\\Omega$. What is lost in it at $48$ V, and what at $400$ V?', qn: 'In the evening a kettle takes two point four kilowatts, through a cable of twenty milliohms. What is lost in it at forty eight volts, and at four hundred?', m: 3,
              a: ['M1 $I=2400/48=50$ A, and $6.0$ A at $400$ V', 'A1 $50^2\\times0.020=50$ W', 'A1 $6.0^2\\times0.020=0.72$ W'],
              w: 'Use the current in the cable, never $U^2/R$ with the full voltage.',
              an: 'Fifty amps lose fifty watts. Six amps lose less than one. It is the village again, in your own house.' } ] },
        { k: 'sum', p: ['$P_{\\text{lost}}=I^2R$: send power with many volts and few amps', 'Three phases: the currents add to $0$, the power is steady, the field turns', 'An induction motor must be late, or nothing pushes it', '$\\dfrac{df}{dt}=-\\dfrac{Pf}{2E}$: the spin of the grid buys seconds', 'Coil: voltage $\\times$ time adds to $0$. Down: $DU$. Up: $\\dfrac{U}{1-D}$'],
          n: "So, why three? Because three is the smallest number that needs no way back, pushes evenly, and makes a field that turns. Everything else today was one rule: more volts, fewer amps, with coils to trade between them. Next time you switch on a kettle, think of Warsaw." },
      ] },
    ],
  });
})();
