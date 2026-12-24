// OFM 19.1 video lesson: alternating current, rms values, R, L and C in AC, reactance and phasors.
// Colours kept through the lesson: current gold, supply voltage blue, resistor voltage rose, inductor violet,
// capacitor green, power lime.
(function () {
  const PI = Math.PI;
  // pixel position of a point (x, y) on a graph item g
  const gp = (g, x, y) => [g.x + (x - g.xr[0]) / (g.xr[1] - g.xr[0]) * g.w, g.y + g.h - (y - g.yr[0]) / (g.yr[1] - g.yr[0]) * g.h];

  // ch1: mains voltage, two cycles in milliseconds
  const G1 = { t: 'graph', x: 120, y: 125, w: 740, h: 330, xr: [0, 40], yr: [-400, 400],
    fns: [{ f: '325*sin(2*pi*x/20)', col: 'blue' }], xt: [[10, '10'], [20, '20'], [30, '30'], [40, '40']], yt: [[325, '325'], [230, '230'], [-325, '−325']],
    trace: { x: '40*(t/9-floor(t/9))' } };
  const y230 = gp(G1, 0, 230)[1];
  // ch2: one sine current; I and I squared (in units of the peak)
  const G0 = { t: 'graph', x: 120, y: 135, w: 720, h: 320, xr: [0, 4 * PI], yr: [-1.3, 1.3], fns: [{ f: 'sin(x)', col: 'gold' }], trace: { x: '4*pi*(t/7-floor(t/7))' } };
  const G2 = { t: 'graph', x: 110, y: 120, w: 700, h: 350, xr: [0, 4 * PI], yr: [-1.2, 1.2], seq: true,
    fns: [{ f: 'sin(x)', col: 'gold' }, { f: 'sin(x)^2', col: 'lime', fill: 'rgba(228,238,178,.12)' }], yt: [[1, '1'], [-1, '−1']] };
  const y05 = gp(G2, 0, 0.5)[1], y07 = gp(G2, 0, Math.SQRT1_2)[1];
  // ch3: inductor, current and voltage
  const G3 = { t: 'graph', x: 110, y: 135, w: 720, h: 320, xr: [0, 4 * PI], yr: [-1.3, 1.3], seq: true,
    fns: [{ f: 'sin(x)', col: 'gold' }, { f: 'cos(x)', col: 'violet' }], yt: [[1, '1'], [-1, '−1']] };
  const t3a = gp(G3, 2 * PI - 0.7, -0.7), t3b = gp(G3, 2 * PI + 0.7, 0.7), p3v = gp(G3, 2 * PI, 1), p3i = gp(G3, 2 * PI + PI / 2, 1), y30 = gp(G3, 0, 0)[1];
  // ch4: capacitor, voltage and current
  const G4 = { t: 'graph', x: 110, y: 135, w: 720, h: 320, xr: [0, 4 * PI], yr: [-1.3, 1.3], seq: true,
    fns: [{ f: 'sin(x)', col: 'green' }, { f: 'cos(x)', col: 'gold' }], yt: [[1, '1'], [-1, '−1']] };
  const p4v = gp(G4, PI / 2 + 2 * PI, 1), p4z = gp(G4, 2 * PI, 0);
  // ch4: reactance against frequency
  const G5 = { t: 'graph', x: 130, y: 120, w: 640, h: 340, xr: [0, 3], yr: [0, 6], seq: true,
    fns: [{ f: '1.5', col: 'rose', dash: [6, 6] }, { f: '2*x', col: 'violet' }, { f: '2/x', col: 'green' }],
    pts: [{ x: 1, y: 2, label: 'XL = XC', col: 'gold2' }] };
  // ch6: power in a resistor and in an inductor
  const G6a = { t: 'graph', x: 110, y: 115, w: 520, h: 170, xr: [0, 4 * PI], yr: [-0.7, 1.15], fns: [{ f: 'sin(x)^2', col: 'lime', fill: 'rgba(228,238,178,.14)' }], guides: [{ y: 0.5, col: 'lime' }] };
  const G6b = { t: 'graph', x: 110, y: 330, w: 520, h: 180, xr: [0, 4 * PI], yr: [-0.75, 0.75], seq: true, fns: [{ f: 'sin(x)', col: 'gold', dash: [5, 6] }, { f: 'sin(x)*cos(x)', col: 'lime', fill: 'rgba(228,238,178,.14)' }], at: 2 };
  // worked example 3: two phasors tip to tail, 25 px per volt
  const tip2 = [725 + 8 * 25 * Math.cos(PI / 3), 400 - 8 * 25 * Math.sin(PI / 3)];

  BVL.add('ofm-19-1', {
    title: 'Alternating current: rms, R, L and C in AC, reactance and phasors',
    intro: 'Why a current that averages zero still boils a kettle, what rms really means, why an inductor makes the current lag and a capacitor makes it lead, and how turning arrows called phasors add voltages that peak at different times.',
    chapters: [
      { t: 'A current that averages zero', sub: 'The mains puzzle', s: [
        { k: 'draw', h: 'Malaysian mains: $230\\,\\text{V}$, $50\\,\\text{Hz}$', n: 'Here is the voltage of a wall socket, swinging up to three hundred and twenty five volts, then down to minus three hundred and twenty five. Its average over a cycle is zero. Yet the label says two hundred and thirty volts, and a kettle boils on it. Where does that number come from?',
          items: [G1, { t: 'text', x: 870, y: 290, s: '$t$ / ms', col: 'dim' }, { t: 'text', x: 80, y: 112, s: '$V$ / V', col: 'dim' },
            { t: 'text', x: 520, y: 492, s: 'mean over a cycle $= 0$', col: 'dim', al: 'c', at: 1 },
            { t: 'line', x1: 120, y1: y230, x2: 860, y2: y230, col: 'gold', dash: [6, 6], at: 2 },
            { t: 'text', x: 690, y: y230 - 16, s: '230 V: never the peak', col: 'gold', at: 2.4 }] },
        { k: 'pts', h: 'By the end you can', p: ['Convert peak and rms values', 'Say why the current lags in $L$ and leads in $C$', 'Use $X_L = \\omega L$ and $X_C = 1/\\omega C$', 'Add out-of-step voltages with phasors'], n: "By the end, you'll convert peak and rms values, explain why current lags in an inductor and leads in a capacitor, use their reactances, and add out-of-step voltages with phasors." },
      ] },
      { t: 'Root mean square', sub: 'The steady current with the same heating', s: [
        { k: 'draw', h: 'Heating cares about $I^2$, not $I$', n: "Here is a current, I nought sine omega t, where omega is two pi f. A resistor heats at I squared R, and I squared ignores the sign. So square it: the lime curve never goes negative. Its mean is exactly one half. The square root of that mean is zero point seven zero seven. That's the root mean square.",
          items: [G2, { t: 'text', x: 820, y: 300, s: '$t$', col: 'dim' },
            { t: 'text', x: 820, y: gp(G2, 0, -0.75)[1], s: '$I$', col: 'gold', at: 0 }, { t: 'tex', x: 640, y: 112, s: 'I = I_0 \\sin\\omega t,\\ \\ \\omega = 2\\pi f', px: 20, at: 0.5 },
            { t: 'text', x: 820, y: gp(G2, 0, 0.95)[1], s: '$I^2$', col: 'lime', at: 2.5 },
            { t: 'line', x1: 110, y1: y05, x2: 810, y2: y05, col: 'lime', dash: [7, 6], at: 3 },
            { t: 'text', x: 830, y: y05 + 4, s: 'mean $= \\tfrac12$', col: 'lime', at: 3.2 },
            { t: 'line', x1: 110, y1: y07, x2: 810, y2: y07, col: 'gold2', dash: [3, 5], at: 4 },
            { t: 'text', x: 830, y: y07 + 2, s: '$\\sqrt{\\tfrac12} = 0.707$', col: 'gold2', at: 4.2 }] },
        { k: 'eq', h: 'Derivation: $I_\\text{rms} = I_0/\\sqrt2$', lines: ['P = I^2 R = I_0^2 R \\sin^2 \\omega t', '\\sin^2 \\omega t = \\tfrac12 (1 - \\cos 2\\omega t) \\ \\Rightarrow\\ \\langle \\sin^2 \\omega t \\rangle = \\tfrac12', '\\langle P \\rangle = \\tfrac12 I_0^2 R = I_\\text{rms}^2 R', 'I_\\text{rms} = \\dfrac{I_0}{\\sqrt2} \\approx 0.707\\, I_0, \\qquad V_\\text{rms} = \\dfrac{V_0}{\\sqrt2}'], box: 3, at: [0, 1, 2, 3], note: 'Definition: $I_\\text{rms}$ is the steady current giving the same mean power in a resistor.', n: "The power is I nought squared R sine squared omega t. Sine squared is a half of one minus cos two omega t, and the cosine averages to zero. So the mean power is a half I nought squared R. A steady current giving the same power is the rms current, I nought over root two. That's the definition to learn." },
        { k: 'calc', h: 'A kettle on the mains', q: 'A $2.0\\,\\text{kW}$ kettle runs on $230\\,\\text{V}$ rms, $50\\,\\text{Hz}$. Find the peak voltage, the rms and peak currents, and the resistance.', qn: 'A two point zero kilowatt kettle runs on two hundred and thirty volts rms, fifty hertz. Find the peak voltage, the rms and peak currents, and the resistance.',
          fig: [{ t: 'graph', x: 590, y: 170, w: 320, h: 230, xr: [0, 4 * PI], yr: [-1.2, 1.2], fns: [{ f: 'sin(x)', col: 'blue' }, { f: '0.55*sin(x)', col: 'gold' }] },
            { t: 'text', x: 600, y: 440, s: '$V$ and $I$ in step', col: 'dim' }, { t: 'text', x: 880, y: 175, s: '$V$', col: 'blue' }, { t: 'text', x: 880, y: 236, s: '$I$', col: 'gold' }],
          steps: [
            { s: '$V_0 = \\sqrt2 \\times 230 = 325\\,\\text{V}$', why: 'rms to peak: multiply by $\\sqrt2$', n: 'Two hundred and thirty is rms, so multiply by root two: the peak is three hundred and twenty five volts.' },
            { s: '$I_\\text{rms} = \\dfrac{P}{V_\\text{rms}} = \\dfrac{2000}{230} = 8.70\\,\\text{A}$, $I_0 = \\sqrt2 \\times 8.70 = 12.3\\,\\text{A}$', why: 'the rating is a mean power, $I_\\text{rms}V_\\text{rms}$', n: 'The rating is a mean power, I r m s times V r m s. So the rms current is eight point seven zero amps, and the peak is twelve point three amps.' },
            { s: '$R = \\dfrac{V_\\text{rms}^2}{P} = \\dfrac{230^2}{2000} = 26.5\\,\\Omega$', why: 'rms values fit every DC power formula', n: 'Rms values fit the d c power formulas, so R is V r m s squared over P: twenty six point five ohms.' }] },
        { k: 'q', q: 'A square wave switches between $+12\\,\\text{V}$ and $-12\\,\\text{V}$. What is its rms value?', qn: 'A square wave switches between plus twelve volts and minus twelve volts. What is its rms value?', o: ['$8.5\\,\\text{V}$', '$12\\,\\text{V}$', '$6.0\\,\\text{V}$', '$17\\,\\text{V}$'], c: 1, a: '$12\\,\\text{V}$', w: ['$V^2 = 144\\,\\text{V}^2$ at every instant', '$8.5\\,\\text{V}$ wrongly uses the sine factor $1/\\sqrt2$', '$6.0\\,\\text{V}$ halves it; $17\\,\\text{V}$ multiplies by $\\sqrt2$'], an: 'B, twelve volts: the square is one hundred and forty four at every instant, so the rms is twelve. Eight point five is the trap, since root two belongs to sine waves only. Six halves it; seventeen multiplies by root two.', m: 1 },
        { k: 'tip', warn: true, h: 'Root two is for sine waves only', wrong: '$V_\\text{rms} = V_0/\\sqrt2$ for any alternating voltage', p: 'Square, average, root. A square wave has $V_\\text{rms} = V_0$; a sawtooth or triangle has $V_0/\\sqrt3$.', n: "A common mistake: using V nought over root two for any alternating voltage. It's wrong. For other shapes, square, average, then root. A sawtooth gives V nought over root three.", strikeAt: 1 },
      ] },
      { t: 'Resistor and inductor', sub: 'In step, and a quarter cycle behind', s: [
        { k: 'draw', h: 'Phasors, and a resistor', n: "Meet the phasor. It's an arrow as long as the peak, turning anticlockwise at omega. The height of its tip traces the wave. For a resistor, V equals I R at every instant. So the current arrow lies along the voltage arrow, and the waves rise and fall together.",
          items: [{ t: 'circuit', parts: [{ t: 'ac', a: [70, 420], b: [70, 200] }, { t: 'wire', a: [70, 200], b: [140, 200] }, { t: 'res', a: [140, 200], b: [140, 420] }, { t: 'wire', a: [140, 420], b: [70, 420] }], at: 3 },
            { t: 'text', x: 160, y: 310, s: '$R$', col: 'rose', at: 3.3 },
            { t: 'phasor', x: 330, y: 320, r: 110, w: 1.2, ph: [{ a: 1, p: 0, label: 'V', col: 'blue' }], wave: { x: 480, w: 440, cyc: 2 }, at: 1, dur: 1.6, until: 4 },
            { t: 'text', x: 600, y: 480, s: 'height of the tip $= V_0 \\sin \\omega t$', col: 'blue', al: 'c', at: 2, until: 4 },
            { t: 'phasor', x: 330, y: 320, r: 110, w: 1.2, ph: [{ a: 1, p: 0, label: 'V', col: 'blue' }, { a: 0.6, p: 0, label: '', col: 'gold' }], wave: { x: 480, w: 440, cyc: 2 }, at: 4, dur: 1.2 },
            { t: 'text', x: 700, y: 150, s: '$V$', col: 'blue', at: 4 }, { t: 'text', x: 740, y: 150, s: '$I$', col: 'gold', at: 4 },
            { t: 'tex', x: 700, y: 490, s: 'V_0/I_0 = R', px: 22, at: 4.5 }] },
        { k: 'draw', h: 'An inductor: the current lags', n: 'Now a pure inductor. The supply voltage balances the back e m f, so it equals L d I by d t. Where the current crosses zero it changes fastest, so the voltage peaks there. The current peaks a quarter cycle later. It lags.',
          items: [G3, { t: 'text', x: 840, y: gp(G3, 0, -0.9)[1], s: '$I$', col: 'gold', at: 0 }, { t: 'text', x: 840, y: gp(G3, 0, 0.9)[1], s: '$V_L = L\\,\\dfrac{dI}{dt}$', col: 'violet', at: 1 },
            { t: 'line', x1: t3a[0], y1: t3a[1], x2: t3b[0], y2: t3b[1], col: 'gold2', w: 2, at: 2 },
            { t: 'line', x1: p3v[0], y1: p3v[1], x2: p3v[0], y2: y30, col: 'violet', dash: [4, 5], w: 1.6, at: 2.5 },
            { t: 'line', x1: p3i[0], y1: p3i[1], x2: p3i[0], y2: y30, col: 'gold', dash: [4, 5], w: 1.6, at: 3 },
            { t: 'brace', x1: p3v[0], y1: 125, x2: p3i[0], y2: 125, col: 'gold2', at: 3.4 }, { t: 'text', x: (p3v[0] + p3i[0]) / 2, y: 108, s: '$T/4$', col: 'gold2', al: 'c', at: 3.4 }] },
        { k: 'draw', h: 'ELI: voltage before current in $L$', n: 'As phasors, the violet voltage arrow turns a quarter turn ahead of the gold current arrow. Remember ELI: in an inductor L, the voltage E comes before the current I.',
          items: [{ t: 'phasor', x: 210, y: 320, r: 120, w: 1.2, ph: [{ a: 1, p: PI / 2, label: 'VL', col: 'violet' }, { a: 0.6, p: 0, label: 'I', col: 'gold' }], wave: { x: 380, w: 520, cyc: 2 }, at: 0, dur: 1.6 },
            { t: 'text', x: 640, y: 490, s: '$E\\ \\ L\\ \\ I$: $V$ leads $I$ by $\\pi/2$', col: 'violet', al: 'c', at: 1 }] },
        { k: 'eq', h: 'Derivation: inductive reactance', lines: ['I = I_0 \\sin \\omega t', 'V = L\\,\\dfrac{dI}{dt} = \\omega L I_0 \\cos \\omega t = \\omega L I_0 \\sin\\!\\left(\\omega t + \\tfrac{\\pi}{2}\\right)', 'X_L = \\dfrac{V_0}{I_0} = \\omega L = 2\\pi f L'], box: 2, note: 'In ohms. $X_L$ grows with $f$; for DC it is zero.', n: 'Differentiate the current: the voltage is omega L I nought cos omega t, a sine shifted forward by pi over two. The ratio of peaks is the reactance, X L equals omega L, in ohms. It grows with frequency.' },
        { k: 'q', q: 'A pure $0.40\\,\\text{H}$ inductor is connected to $12\\,\\text{V}$ rms, $50\\,\\text{Hz}$. Find the rms current.', qn: 'A pure zero point four zero henry inductor is connected to twelve volts rms, fifty hertz. Find the rms current.', a: '$I_\\text{rms} = 0.0955\\,\\text{A}$', w: ['$X_L = 2\\pi f L = 2\\pi(50)(0.40) = 126\\,\\Omega$', '$I = V/X_L = 12/126 = 0.0955\\,\\text{A}$, lagging by $\\pi/2$'], an: 'X L is two pi times fifty times zero point four, one hundred and twenty six ohms. Twelve over that is zero point zero nine five five amps, lagging by a quarter cycle.', m: 2 },
      ] },
      { t: 'The capacitor', sub: 'The current leads', s: [
        { k: 'draw', h: 'A capacitor: the current leads', n: "Now a capacitor. Its charge is C V, and the current is the rate of flow of charge onto the plates. At the voltage peak it's full, and for an instant no charge flows. The current is largest as the voltage crosses zero. So the current peaks a quarter cycle first.",
          items: [G4, { t: 'text', x: 840, y: gp(G4, 0, -0.9)[1], s: '$V_C$', col: 'green', at: 0 }, { t: 'text', x: 840, y: gp(G4, 0, 0.9)[1], s: '$I = C\\,\\dfrac{dV}{dt}$', col: 'gold', at: 1 },
            { t: 'circle', x: p4v[0], y: p4v[1], r: 9, col: 'green', at: 2 }, { t: 'text', x: p4v[0] + 14, y: p4v[1] - 16, s: 'full, $I = 0$', col: 'green', at: 2.2 },
            { t: 'circle', x: p4z[0], y: p4z[1], r: 9, col: 'gold', at: 3 }, { t: 'text', x: p4z[0], y: 140, al: 'c', s: '$V = 0$, $I$ largest', col: 'gold', at: 3.2 }] },
        { k: 'draw', h: 'ICE: current before voltage in $C$', n: 'As phasors, the gold current arrow is now a quarter turn ahead. Remember ICE: in a capacitor C, the current comes before the voltage. Together they spell CIVIL.',
          items: [{ t: 'phasor', x: 210, y: 320, r: 120, w: 1.2, ph: [{ a: 1, p: 0, label: 'VC', col: 'green' }, { a: 0.6, p: PI / 2, label: 'I', col: 'gold' }], wave: { x: 380, w: 520, cyc: 2 }, at: 0, dur: 1.6 },
            { t: 'text', x: 640, y: 490, s: '$I\\ \\ C\\ \\ E$: $I$ leads $V$ by $\\pi/2$', col: 'green', al: 'c', at: 1 },
            { t: 'text', x: 640, y: 120, s: 'C I V I L', col: 'gold2', al: 'c', px: 26, at: 2 }] },
        { k: 'eq', h: 'Derivation: capacitive reactance', lines: ['Q = CV = CV_0 \\sin \\omega t', 'I = \\dfrac{dQ}{dt} = \\omega C V_0 \\cos \\omega t = \\omega C V_0 \\sin\\!\\left(\\omega t + \\tfrac{\\pi}{2}\\right)', 'X_C = \\dfrac{V_0}{I_0} = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}'], box: 2, note: 'In ohms. $X_C$ falls as $f$ rises; for DC it is infinite.', n: 'The charge is C V nought sine omega t. Differentiate: the current is omega C V nought cos omega t, a quarter cycle ahead. So X C is one over omega C: small at high frequency, infinite for d c.' },
        { k: 'draw', h: 'Reactance against frequency', n: "Here it's on one graph. A resistor, dashed, ignores frequency. X L is a straight line through the origin. X C is a hyperbola, huge at low frequency. They cross at resonance, the heart of the next lesson.",
          items: [G5, { t: 'text', x: 780, y: 470, s: '$f$', col: 'dim' }, { t: 'text', x: 92, y: 112, s: '$X$ / $\\Omega$', col: 'dim' },
            { t: 'text', x: 660, y: gp(G5, 0, 1.5)[1] - 16, s: '$R$', col: 'rose', at: 1 },
            { t: 'text', x: gp(G5, 2.45, 0)[0], y: gp(G5, 0, 5.6)[1], s: '$X_L = 2\\pi f L$', col: 'violet', at: 2 },
            { t: 'text', x: gp(G5, 0.42, 0)[0], y: gp(G5, 0, 5.4)[1], s: '$X_C = \\dfrac{1}{2\\pi f C}$', col: 'green', at: 3 }] },
        { k: 'q', q: 'The frequency of the supply to a capacitor is doubled; the rms voltage stays the same. The rms current', qn: 'The frequency of the supply to a capacitor is doubled, and the rms voltage stays the same. What happens to the rms current?', o: ['halves', 'doubles', 'quadruples', 'stays the same'], c: 1, a: 'It doubles.', w: ['$X_C = 1/(2\\pi f C)$ halves when $f$ doubles', '$I = V/X_C$, so $I$ doubles', '"Halves" is the inductor\'s rule; "the same" treats $C$ like a resistor'], an: "B, it doubles. Doubling f halves X C, so V over X C doubles. Halves is the inductor's rule. Unchanged treats the capacitor like a resistor. Quadruples needs a square that isn't there.", m: 1 },
        { k: 'calc', h: 'A capacitor on the mains', q: 'A $22\\,\\mu\\text{F}$ capacitor is connected to $230\\,\\text{V}$ rms, $50\\,\\text{Hz}$. Find its reactance, the rms current and the largest charge on it.', qn: 'A twenty two microfarad capacitor is connected to two hundred and thirty volts rms, fifty hertz. Find its reactance, the rms current, and the largest charge on it.',
          fig: [{ t: 'circuit', parts: [{ t: 'ac', a: [620, 400], b: [620, 200] }, { t: 'wire', a: [620, 200], b: [860, 200] }, { t: 'cap', a: [860, 200], b: [860, 400] }, { t: 'wire', a: [860, 400], b: [620, 400] }] },
            { t: 'text', x: 880, y: 300, s: '$C$', col: 'green' }, { t: 'text', x: 600, y: 300, s: '230 V', col: 'blue', al: 'r' },
            { t: 'phasor', x: 740, y: 300, r: 60, w: 0, ph: [{ a: 1, p: 0, label: 'V', col: 'green' }, { a: 0.7, p: PI / 2, label: 'I', col: 'gold' }], step: 1 }],
          steps: [
            { s: '$X_C = \\dfrac{1}{2\\pi f C} = \\dfrac{1}{2\\pi (50)(22\\times10^{-6})} = 145\\,\\Omega$', why: 'microfarads to farads first', n: 'Convert to twenty two times ten to the minus six farads. Then one over two pi f C is one hundred and forty five ohms.' },
            { s: '$I_\\text{rms} = \\dfrac{V_\\text{rms}}{X_C} = \\dfrac{230}{145} = 1.59\\,\\text{A}$, leading by $\\pi/2$', why: 'reactance is a ratio of rms values too', n: 'Reactance is a ratio of rms values too, so the rms current is one point five nine amps. It leads the voltage by a quarter cycle.' },
            { s: '$Q_0 = C V_0 = (22\\times10^{-6})(325) = 7.16\\times10^{-3}\\,\\text{C}$', why: 'the charge peaks with the voltage', n: 'The charge peaks with the voltage, so use three hundred and twenty five volts: Q nought is seven point one six times ten to the minus three coulombs.' }] },
        { k: 'tip', h: 'How STPM marks phase', p: 'Write "the current leads the voltage by $\\pi/2$ rad", a quarter of a period. Name which quantity leads. On sketches, mark the shift as $T/4$.', n: 'Exam tip: write that the current leads the voltage by pi over two radians, a quarter period. Always name which one leads. On a sketch, mark the shift as T over four.' },
      ] },
      { t: 'Phasors add voltages', sub: 'Out of step means Pythagoras', s: [
        { k: 'draw', h: 'Series $R$ and $C$: one current', n: 'In series, one current flows through R and C. Draw it first, as the reference. The resistor\'s voltage is in step with it. The capacitor\'s voltage lags it by ninety degrees, so it points down. The supply is the vector sum. The current leads the supply by the angle phi.',
          items: [{ t: 'arrow', x1: 180, y1: 140, x2: 300, y2: 140, col: 'gold', at: 1 }, { t: 'text', x: 310, y: 140, s: '$I$ (reference)', col: 'gold', at: 1 },
            { t: 'arrow', x1: 180, y1: 220, x2: 500, y2: 220, col: 'rose', at: 2 }, { t: 'text', x: 340, y: 198, s: '$V_R = IR$', col: 'rose', al: 'c', at: 2.2 },
            { t: 'arrow', x1: 500, y1: 220, x2: 500, y2: 440, col: 'green', at: 3 }, { t: 'text', x: 515, y: 330, s: '$V_C = IX_C$', col: 'green', at: 3.2 },
            { t: 'arrow', x1: 180, y1: 220, x2: 500, y2: 440, col: 'blue', at: 4 }, { t: 'text', x: 300, y: 365, s: '$V$', col: 'blue', at: 4.2 },
            { t: 'angle', x: 180, y: 220, r: 60, a0: -Math.atan2(220, 320), a1: 0, at: 5 }, { t: 'text', x: 248, y: 244, s: '$\\phi$', col: 'gold', at: 5 },
            { t: 'tex', x: 760, y: 240, s: 'V = \\sqrt{V_R^2 + V_C^2}', px: 22, at: 4.5 },
            { t: 'tex', x: 760, y: 310, s: '\\tan\\phi = \\dfrac{V_C}{V_R} = \\dfrac{X_C}{R}', px: 22, at: 5.3 }] },
        { k: 'q', q: 'In a series $RC$ circuit, AC voltmeters read $8.0\\,\\text{V}$ across $R$ and $15\\,\\text{V}$ across $C$. The supply voltage is', qn: 'In a series R C circuit, a c voltmeters read eight point zero volts across the resistor and fifteen volts across the capacitor. What is the supply voltage?', o: ['$23\\,\\text{V}$', '$7.0\\,\\text{V}$', '$17\\,\\text{V}$', '$12\\,\\text{V}$'], c: 2, a: '$17\\,\\text{V}$', w: ['$V_R$ and $V_C$ are $90^\\circ$ apart: use Pythagoras', '$\\sqrt{8.0^2 + 15^2} = 17\\,\\text{V}$', '$23\\,\\text{V}$ adds rms readings; $12\\,\\text{V}$ wrongly divides by $\\sqrt2$'], an: 'C, seventeen volts: the voltages peak a quarter cycle apart, so use Pythagoras. Twenty three adds them as if in step, and seven subtracts. Twelve divides by root two, but the readings were already rms.', m: 1 },
        { k: 'calc', h: 'Adding two waves of one frequency', q: 'Add $5.0\\sin\\omega t$ and $8.0\\sin(\\omega t + 60^\\circ)$ (in V). Find the peak, the rms and the phase of the sum.', qn: 'Add five point zero sine omega t and eight point zero sine of omega t plus sixty degrees, in volts. Find the peak, the rms and the phase of the sum.',
          fig: [{ t: 'arrow', x1: 600, y1: 400, x2: 725, y2: 400, col: 'rose' }, { t: 'text', x: 662, y: 422, s: '5.0', col: 'rose', al: 'c' },
            { t: 'arrow', x1: 725, y1: 400, x2: tip2[0], y2: tip2[1], col: 'violet' }, { t: 'text', x: 800, y: 300, s: '8.0', col: 'violet' },
            { t: 'line', x1: 725, y1: 400, x2: 860, y2: 400, col: 'dim', dash: [4, 5], w: 1.4 }, { t: 'angle', x: 725, y: 400, r: 36, a0: 0, a1: PI / 3 }, { t: 'text', x: 770, y: 385, s: '$60^\\circ$', col: 'gold' },
            { t: 'arrow', x1: 600, y1: 400, x2: tip2[0], y2: tip2[1], col: 'blue', step: 1 }, { t: 'text', x: 680, y: 290, s: '$V_0$', col: 'blue', step: 1 },
            { t: 'angle', x: 600, y: 400, r: 70, a0: 0, a1: Math.atan2(8 * Math.sin(PI / 3), 9), step: 3 }, { t: 'text', x: 680, y: 382, s: '$\\alpha$', col: 'gold', step: 3 }],
          steps: [
            { s: 'Same frequency: add the phasors tip to tail', why: 'they turn together at a fixed angle', n: 'Same frequency means the arrows turn together at a fixed sixty degrees, so add them tip to tail, like forces.' },
            { s: '$V_0^2 = 5.0^2 + 8.0^2 + 2(5.0)(8.0)\\cos 60^\\circ = 129$, so $V_0 = 11.4\\,\\text{V}$', why: 'cosine rule; not $13\\,\\text{V}$, the peaks never coincide', n: 'The cosine rule gives one hundred and twenty nine, so the peak is eleven point four volts. Not thirteen: the peaks never coincide.' },
            { s: '$V_\\text{rms} = 11.4/\\sqrt2 = 8.03\\,\\text{V}$', why: 'the sum is still a sine wave', n: 'The sum is still a sine wave, so root two is allowed. The rms is eight point zero three volts.' },
            { s: '$\\tan\\alpha = \\dfrac{8.0 \\sin 60^\\circ}{5.0 + 8.0\\cos 60^\\circ} \\Rightarrow \\alpha = 37.6^\\circ$', why: 'vertical component over horizontal', n: 'For the phase, divide the vertical component by the horizontal one. The sum leads the five volt wave by thirty seven point six degrees.' }] },
      ] },
      { t: 'Power, and beyond STPM', sub: 'Energy that comes back, and harmonics', s: [
        { k: 'draw', h: 'Power: kept or given back', n: "The power is V times I, in lime. In a resistor it's never negative, with mean a half I nought V nought. In an inductor it's positive while the field builds up, then negative as the field hands the energy back. Its mean is zero.",
          items: [G6a, { t: 'text', x: 650, y: 170, s: 'resistor', col: 'rose', at: 0 }, { t: 'text', x: 650, y: 205, s: 'mean $\\tfrac12 I_0 V_0$', col: 'lime', at: 1 },
            G6b, { t: 'text', x: 650, y: 370, s: 'inductor', col: 'violet', at: 2 }, { t: 'text', x: 650, y: 405, s: 'stores, then returns', col: 'dim', at: 2.5 }, { t: 'text', x: 650, y: 440, s: 'mean $= 0$', col: 'lime', at: 3 }] },
        { k: 'eq', h: 'Mean power with a phase difference', lines: ['V = V_0 \\sin \\omega t, \\quad I = I_0 \\sin(\\omega t - \\phi)', 'VI = \\tfrac12 V_0 I_0 \\left[\\cos\\phi - \\cos(2\\omega t - \\phi)\\right]', '\\langle P \\rangle = I_\\text{rms} V_\\text{rms} \\cos\\phi'], box: 2, note: 'Resistor: $\\phi = 0$. Pure $L$ or $C$: $\\phi = \\pm 90^\\circ$, so $\\langle P \\rangle = 0$.', n: 'Let the current lag by phi. The product to sum identity splits V I into two terms. The second swings at two omega and averages to zero. So the mean power is I r m s V r m s cos phi. For a pure inductor or capacitor, cos phi is zero.' },
        { k: 'tip', oly: true, h: 'Different frequencies: mean squares add', p: 'Over a common period $\\langle \\sin m\\omega t \\sin n\\omega t \\rangle = 0$ for $m \\ne n$. So for $V = V_d + \\sum a_n \\sin n\\omega t$: $V_\\text{rms}^2 = V_d^2 + \\tfrac12 \\sum a_n^2$.', n: 'Olympiad corner. Sine waves at different whole multiples of a frequency are orthogonal: their product averages to zero. So for a steady part plus harmonics, the mean squares add. Two amps d c plus a sine of peak two amps has rms root six, two point four amps.' },
        { k: 'q', q: 'A voltage $v = 6.0\\sin\\omega t + 8.0\\sin 3\\omega t$ (in V) is applied to a resistor. Its rms value is', qn: 'A voltage v equals six point zero sine omega t plus eight point zero sine three omega t, in volts, is applied to a resistor. What is its rms value?', o: ['$7.1\\,\\text{V}$', '$9.9\\,\\text{V}$', '$10\\,\\text{V}$', '$14\\,\\text{V}$'], c: 0, a: '$7.1\\,\\text{V}$', w: ['Different frequencies: $v_\\text{rms}^2 = \\tfrac12(6.0^2 + 8.0^2) = 50\\,\\text{V}^2$', '$9.9\\,\\text{V}$ adds the peaks, then divides by $\\sqrt2$', '$10\\,\\text{V}$ forgets the half; $14\\,\\text{V}$ adds the peaks'], an: 'A, seven point one volts: half of thirty six plus sixty four is fifty, and its root is seven point one. Nine point nine adds the peaks first. Ten forgets the half, and fourteen adds peaks that never coincide.', m: 1 },
      ] },
      { t: 'Exam practice', sub: 'An STPM structured question', s: [
        { k: 'xq', ctx: 'A $15\\,\\mu\\text{F}$ capacitor is connected to a supply $V = 340 \\sin(100\\pi t)$, with $V$ in volts and $t$ in seconds.', ctxn: 'A fifteen microfarad capacitor is connected to a supply V equals three hundred and forty sine one hundred pi t.', parts: [
          { q: 'State the rms voltage and the frequency of the supply.', m: 2, a: ['B1 $V_\\text{rms} = 340/\\sqrt2 = 240\\,\\text{V}$', 'B1 $f = 100\\pi/2\\pi = 50\\,\\text{Hz}$'], an: 'One mark for three hundred and forty over root two, two hundred and forty volts. One mark for fifty hertz, since omega is one hundred pi.' },
          { q: 'Calculate the reactance of the capacitor and the rms current.', m: 3, a: ['M1 $X_C = 1/(\\omega C) = 1/(100\\pi \\times 15\\times10^{-6})$', 'A1 $X_C = 212\\,\\Omega$', 'A1 $I_\\text{rms} = 240/212 = 1.13\\,\\text{A}$'], w: 'Using the peak 340 V gives the peak current, 1.60 A, not the rms.', an: 'Method mark for one over omega C with numbers in. Answer mark for two hundred and twelve ohms. Then one point one three amps rms.' },
          { q: 'State the phase of the current relative to the voltage. Explain why the capacitor takes no average power.', m: 3, a: ['B1 the current leads the voltage by $\\pi/2$ (a quarter period, $5\\,\\text{ms}$)', 'M1 $\\langle P \\rangle = I_\\text{rms}V_\\text{rms}\\cos\\phi$ with $\\cos 90^\\circ = 0$', 'A1 energy $\\tfrac12 CV^2$ stored in one quarter cycle is returned to the supply in the next'], an: 'One mark: the current leads by pi over two, five milliseconds. One for cos phi equals zero. One for the energy: stored as a half C V squared for a quarter cycle, then returned.' },
          { q: 'The frequency is doubled at the same rms voltage. Find the new rms current.', m: 1, a: ['B1 $X_C$ halves, so $I_\\text{rms} = 2.27\\,\\text{A}$'], an: 'X C halves, so the current doubles to two point two seven amps.' }] },
        { k: 'sum', p: ['$I_\\text{rms} = \\sqrt{\\langle I^2 \\rangle}$; $I_0/\\sqrt2$ for a sine wave only', 'Resistor: in phase; $L$: current lags by $\\pi/2$; $C$: current leads by $\\pi/2$', '$X_L = \\omega L$ rises with $f$; $X_C = 1/\\omega C$ falls with $f$', 'Same frequency: add phasors. Different frequencies: add mean squares', '$\\langle P \\rangle = I_\\text{rms}V_\\text{rms}\\cos\\phi$: zero for pure $L$ or $C$'], n: "OK, let's put it all together. Rms is the root of the mean square; root two is for sine waves only. Current lags in an inductor and leads in a capacitor. X L rises with frequency, X C falls. Phasors add one frequency; different frequencies add mean squares. Mean power is I V cos phi." },
      ] },
    ],
  });
})();
