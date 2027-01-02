// BPhO Round 2, 5.3: Alternating current. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: current gold, resistor or lamp rose, coil blue, capacitor violet, supply lime.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(2), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  // charge wobbling to and fro on a wire, as alternating current does: d is its direction along the loop
  const wob = (x, y, dx, dy, it = {}) => ({ t: 'mover', x: `${x}+${dx}*sin(2.4*t)`, y: `${y}+${dy}*sin(2.4*t)`, r: 5, col: 'gold', ...it });
  // the turning triangle: 120 along the current, 160 a quarter turn ahead, 0.9 px a volt
  const A = '(0.55*t)', TX = 250, TY = 320, K = .9, vR = f1(120 * K), vL = f1(160 * K), hR = `${vR}*sin${A}`, hL = `${vL}*cos${A}`;
  // smoothing: peak 12 V, 50 Hz bridge, RC = 50 ms; 20 px a millisecond, 22 px a volt
  const SX = 120, SY = 430, sm = [], rc = []; {
    let v = 0; for (let i = 0; i <= 300; i++) { const t = i / 10, s = 12 * Math.abs(Math.sin(PI * t / 10)); v = i ? Math.max(s, v * Math.exp(-.1 / 50)) : 0; sm.push([f1(SX + 20 * t), f1(SY - 22 * v)]); rc.push([f1(SX + 20 * t), f1(SY - 22 * s)]); }
  }
  const SI = [0, 8, 16, 24, 32, 40, 50, 90, 130, 134, 138, 142, 146, 150, 190, 230, 234, 238, 242, 246, 250, 300], SU = '(3*(t-10*floor(t/10)))', smY = table(SI.map(i => i / 10), SI.map(i => sm[i][1]), SU);
  // the phase shifter: P slides round a semicircle as the resistor changes
  const OX = 400, OY = 470, OR = 290, D = '(1.45+1.1*sin(0.6*t))', PX = `${OX}+${OR}*cos${D}`, PY = `${OY}-${OR}*sin${D}`;
  const step = (x, y, w, h1, h2, d) => [[x, y], [x, y - h1], [x + w * d, y - h1], [x + w * d, y + h2], [x + w, y + h2], [x + w, y - h1], [x + w + w * d, y - h1], [x + w + w * d, y + h2], [x + 2 * w, y + h2]];

  BVL.add('b2-5-3', {
    title: 'Alternating current',
    intro: 'Two meters on a 200 volt supply show 120 and 160 volts, and neither is wrong. Rms for any wave, phasors without complex numbers, power factor, pylons, smoothing, filters, and a circuit that turns time with a knob.',
    chapters: [
      { t: 'Eighty volts too many', sub: 'Two honest meters', s: [
        { k: 'draw', h: 'Where do the extra volts come from?',
          n: "Here's a lamp and a coil, in series, on a two hundred volt mains supply. Put a voltmeter across the lamp. A hundred and twenty volts. Now the same meter across the coil. A hundred and sixty. That makes two hundred and eighty, from a supply of two hundred. The meter isn't broken, and Kirchhoff hasn't been sacked. So where did eighty extra volts come from?",
          items: [
            { t: 'circuit', parts: [{ t: 'lamp', a: [150, 290], b: [450, 290], on: true }, { t: 'ind', a: [450, 290], b: [750, 290] }, { t: 'wire', a: [750, 290], b: [750, 440] }, { t: 'ac', a: [750, 440], b: [150, 440] }, { t: 'wire', a: [150, 440], b: [150, 290] }], at: 0 },
            { t: 'text', x: 450, y: 484, s: 'supply: $200\\,\\text{V}$', al: 'c', px: 24, col: 'lime', at: 0 },
            ...[[250, 440, 1, 0], [340, 440, 1, 0], [560, 440, 1, 0], [650, 440, 1, 0], [750, 365, 0, -1], [150, 365, 0, 1], [200, 290, -1, 0], [400, 290, -1, 0], [500, 290, -1, 0], [700, 290, -1, 0]].map(([x, y, a, b]) => wob(x, y, 20 * a, 20 * b, { at: 0 })),
            { t: 'circuit', parts: [{ t: 'wire', a: [225, 290], b: [225, 190] }, { t: 'V', a: [225, 190], b: [375, 190] }, { t: 'wire', a: [375, 190], b: [375, 290] }], col: 'rose', at: 1 }, { t: 'text', x: 300, y: 142, s: '$120\\,\\text{V}$', al: 'c', px: 28, col: 'rose', at: 2 },
            { t: 'circuit', parts: [{ t: 'wire', a: [525, 290], b: [525, 190] }, { t: 'V', a: [525, 190], b: [675, 190] }, { t: 'wire', a: [675, 190], b: [675, 290] }], col: 'blue', at: 3 }, { t: 'text', x: 600, y: 142, s: '$160\\,\\text{V}$', al: 'c', px: 28, col: 'blue', at: 4 },
            { t: 'text', x: 858, y: 190, s: '$120+160$', al: 'c', px: 24, at: 5 }, { t: 'text', x: 858, y: 230, s: '$= 280\\,?$', al: 'c', px: 30, col: 'gold', at: 5 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .5, 1, 1.4, 1.8],
          p: ['Find the rms value of a wave of any shape', 'Add voltages that peak at different times', 'Say where the power goes, and what it costs to send', 'Design a smooth supply and a simple filter', 'Slide a wave in time by turning one knob'],
          n: "You'll have the answer in a few minutes. And the same picture will do motors, pylons and power supplies, with no complex numbers anywhere." } ] },

      { t: 'What a heater feels', sub: 'Square, mean, root', s: [
        { k: 'draw', h: 'An average that isn\'t zero',
          n: "The mains has an average of exactly zero. Up for a hundredth of a second, down for the next. A heater gets hot anyway, because power goes as V squared, and a square is never negative. So square the curve. How high is its average? Look at the hills above the half way line. Turn them over, and they fill the valleys exactly. So the average of the square is a half. Take the root to get back to volts, and there's your peak over root two.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 500, h: 130, xr: [0, 2], yr: [-1, 1], fns: [{ f: 'sin(2*pi*x)', col: 'lime' }], trace: { f: 0, x: '0.25*t-2*floor(0.125*t)' }, at: 0 }, { t: 'text', x: 92, y: 140, s: '$V$', al: 'r', col: 'lime', at: 0 }, { t: 'text', x: 642, y: 195, s: 'time', px: 18, col: 'dim', at: 0 },
            { t: 'graph', x: 110, y: 320, w: 500, h: 150, xr: [0, 2], yr: [0, 1], fns: [{ f: 'sin(2*pi*x)^2', col: 'gold', fill: 'rgba(232,189,98,.22)' }], trace: { f: 0, x: '0.25*t-2*floor(0.125*t)' }, at: 3 }, { t: 'text', x: 92, y: 330, s: '$V^2$', al: 'r', col: 'gold', at: 3 }, { t: 'text', x: 642, y: 470, s: 'time', px: 18, col: 'dim', at: 3 },
            { t: 'line', x1: 110, y1: 395, x2: 625, y2: 395, col: 'rose', w: 3, dash: [9, 7], at: 5 }, { t: 'text', x: 640, y: 395, s: 'a half', px: 20, col: 'rose', at: 5 },
            { t: 'text', x: 810, y: 225, s: '$\\langle V^2\\rangle = \\tfrac12V_0^2$', al: 'c', px: 26, col: 'rose', at: 7 }, { t: 'text', x: 810, y: 330, s: '$V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt2}$', al: 'c', px: 28, at: 8 } ] },
        { k: 'calc', h: 'A wave that is no sine', q: 'A voltage is $+15\\,\\text{V}$ for $1.0\\,\\text{ms}$, then $-5.0\\,\\text{V}$ for $3.0\\,\\text{ms}$, again and again. Find its mean, its rms value and the power it gives a $5.0\\,\\Omega$ resistor.',
          qn: 'A voltage sits at plus fifteen volts for one millisecond, then minus five volts for three, again and again. Find the mean, the rms value, and the power in a five ohm resistor.',
          fig: [ { t: 'line', x1: 590, y1: 320, x2: 930, y2: 320, col: 'dim', w: 2 }, { t: 'path', pts: step(600, 320, 155, 135, 45, .25), col: 'lime', w: 4 }, { t: 'text', x: 648, y: 176, s: '$+15$', px: 20 }, { t: 'text', x: 690, y: 388, s: '$-5$', px: 20, al: 'c' }, { t: 'text', x: 930, y: 342, s: '$t$', al: 'r' }, { t: 'line', x1: 595, y1: 242, x2: 925, y2: 242, col: 'rose', w: 3, dash: [9, 7], step: 2 }, { t: 'text', x: 868, y: 222, s: 'rms', col: 'rose', al: 'c', px: 20, step: 2 } ],
          steps: [
            { s: 'Mean: $\\dfrac{15(1)-5(3)}4 = 0$', why: 'equal areas above and below', n: 'The mean first. Fifteen times one, minus five times three. Zero. A moving coil meter would just sit there.' },
            { s: 'Mean square: $\\dfrac{225(1)+25(3)}4 = 75\\,\\text{V}^2$', why: 'square first, then share out the time', n: 'Now square, then average. Two hundred and twenty five for one millisecond, twenty five for three. That averages seventy five.' },
            { s: '$V_{\\text{rms}} = \\sqrt{75} = 8.7\\,\\text{V}$', why: 'not $15/\\sqrt2$: this is no sine wave', n: 'Root: eight point seven volts. Root two belongs to sine waves, and this is not one.' },
            { s: '$P = \\dfrac{75}{5.0} = 15\\,\\text{W}$', why: 'use the mean square directly', n: 'The power is the mean square over R. Fifteen watts, from a voltage that averages nothing.' } ] },
        { k: 'q', q: 'A $4\\,\\text{V}$ battery is in series with an AC source of $3\\,\\text{V}$ rms. A true rms meter across both shows',
          qn: 'A four volt battery is in series with an AC source of three volts rms. What does a true rms meter across the pair show?',
          o: ['$7\\,\\text{V}$', '$4\\,\\text{V}$', '$5\\,\\text{V}$', '$1\\,\\text{V}$'], c: 2, a: '$5\\,\\text{V}$',
          fig: [ { t: 'line', x1: 590, y1: 440, x2: 920, y2: 440, col: 'dim', w: 2 }, { t: 'path', pts: Array.from({ length: 81 }, (_, i) => [590 + 4 * i, f1(300 - 35 * 4.243 * Math.sin(i / 80 * 4 * PI))]), col: 'lime', w: 4 }, { t: 'line', x1: 590, y1: 300, x2: 920, y2: 300, col: 'gold', w: 2.5, dash: [8, 7] }, { t: 'text', x: 926, y: 284, s: '$4\\,\\text{V}$', al: 'r', col: 'gold', px: 20 }, { t: 'text', x: 926, y: 460, s: '$0$', al: 'r', px: 18, col: 'dim' } ],
          w: ['$\\langle(4+v)^2\\rangle = 16 + 8\\langle v\\rangle + \\langle v^2\\rangle$', 'The middle term averages to zero: $16+9 = 25$', 'The powers add. The voltages do not'],
          an: 'Five. Square the sum, and the cross term averages away. Sixteen plus nine is twenty five. It is the powers that add.' } ] },

      { t: 'Three parts, three habits', sub: 'Early, late, or on time', s: [
        { k: 'draw', h: 'A capacitor: the current comes first',
          n: "Here's a fact that does most of the work today. The slope of a sine wave is another sine wave, omega times as big, and a quarter of a cycle early. Now take a capacitor. Its charge is C V, so its current is C times the slope of V. Watch the gold arrow. The current peaks first, and the voltage peaks a quarter cycle later. Of course it does. The charge has to arrive before there's any voltage.",
          items: [
            { t: 'phasor', x: 190, y: 300, r: 125, w: .9, ph: [{ a: .72, p: 0, label: 'V', col: 'violet' }, { a: 1, p: PI / 2, label: 'I', col: 'gold' }], wave: { x: 370, w: 480, cyc: 1.6 }, at: 1 },
            { t: 'text', x: 610, y: 476, s: 'further right: further back in time', al: 'c', px: 18, col: 'dim', at: 2 },
            { t: 'text', x: 610, y: 128, s: '$I = C\\times$ slope of $V$', al: 'c', px: 24, col: 'gold', at: 3 }, { t: 'text', x: 190, y: 476, s: '$I$ a quarter turn ahead', al: 'c', px: 20, at: 5 } ] },
        { k: 'draw', h: 'A coil: the current comes late',
          n: "A coil does the opposite. Its voltage is L times the slope of the current. So now the voltage goes first, and the current trails a quarter cycle behind. That makes sense too. You shove, and a while later it's moving. A coil has inertia. A resistor has no such opinions. Its current and voltage rise and fall together.",
          items: [
            { t: 'phasor', x: 190, y: 300, r: 125, w: .9, ph: [{ a: 1, p: PI / 2, label: 'V', col: 'blue' }, { a: .72, p: 0, label: 'I', col: 'gold' }], wave: { x: 370, w: 480, cyc: 1.6 }, at: 0 },
            { t: 'text', x: 610, y: 128, s: '$V = L\\times$ slope of $I$', al: 'c', px: 24, col: 'blue', at: 1 }, { t: 'text', x: 190, y: 476, s: '$I$ a quarter turn behind', al: 'c', px: 20, at: 2 } ] },
        { k: 'tbl', h: 'Reactance: volts per amp', rows: [['', 'resistor', 'coil', 'capacitor'], ['$V/I$', '$R$', '$\\omega L$', '$\\dfrac1{\\omega C}$'], ['very slow', '$R$', 'a wire', 'a gap'], ['very fast', '$R$', 'a gap', 'a wire'], ['mean power', '$I^2R$', '$0$', '$0$']],
          n: "Divide the volts by the amps. A coil gives omega L. A capacitor gives one over omega C. Now go to extremes. At low frequency a coil is just a wire, and a capacitor is a gap. At high frequency they swap. Those two lines check half the formulas you'll ever write." },
        { k: 'q', q: 'A lamp is in series with a capacitor across an AC supply of fixed rms voltage. The frequency is slowly raised. The lamp',
          qn: 'A lamp is in series with a capacitor, on a supply of fixed voltage. Slowly raise the frequency. What does the lamp do?',
          o: ['gets dimmer', 'gets brighter', 'stays the same', 'goes out'], c: 1, a: 'Gets brighter',
          fig: [ { t: 'circuit', parts: [{ t: 'ac', a: [610, 420], b: [900, 420] }, { t: 'wire', a: [900, 420], b: [900, 230] }, { t: 'cap', a: [900, 230], b: [755, 230] }, { t: 'lamp', a: [755, 230], b: [610, 230], on: true }, { t: 'wire', a: [610, 230], b: [610, 420] }] } ],
          w: ['$\\dfrac1{\\omega C}$ falls as $\\omega$ rises', 'So the current grows, up to what the lamp alone would take', 'Very fast: the capacitor is as good as a wire'],
          an: 'Brighter. One over omega C falls, so more current flows. At very high frequency the capacitor might as well be a wire.' } ] },

      { t: 'Add them like arrows', sub: 'The eighty volts explained', s: [
        { k: 'draw', h: 'At every instant they do add up',
          n: "Back to the lamp and the coil. One current, so draw that first. The lamp's voltage points along it. The coil's is a quarter turn ahead. Tip to tail, they make the supply. Now let the whole thing turn. The height of each arrow is its voltage at this moment. Lamp plus coil is the supply, always. Kirchhoff is happy. But the two never peak together, and a meter only tells you about sizes.",
          items: [
            { t: 'arrow', x1: TX, y1: TY, x2: TX + 205, y2: TY, col: 'gold', w: 1.8, at: 1, until: 5 }, { t: 'text', x: TX + 218, y: TY, s: '$I$', col: 'gold', at: 1, until: 5 },
            { t: 'arrow', x1: TX, y1: TY, x2: TX + vR, y2: TY, col: 'rose', w: 5, at: 2, until: 5 }, { t: 'text', x: TX + 54, y: TY + 26, s: '$120$', al: 'c', col: 'rose', at: 2, until: 5 },
            { t: 'arrow', x1: TX + vR, y1: TY, x2: TX + vR, y2: TY - vL, col: 'blue', w: 5, at: 3, until: 5 }, { t: 'text', x: TX + vR + 14, y: TY - 76, s: '$160$', col: 'blue', at: 3, until: 5 },
            { t: 'arrow', x1: TX, y1: TY, x2: TX + vR, y2: TY - vL, col: 'lime', w: 5, at: 4, until: 5 }, { t: 'text', x: TX + 36, y: TY - 92, s: '$200$', al: 'r', col: 'lime', at: 4, until: 5 },
            { t: 'arrow', x1: TX, y1: TY, x2: `${TX}+205*cos${A}`, y2: `${TY}-205*sin${A}`, col: 'gold', w: 1.8, at: 5, dur: .1 },
            { t: 'arrow', x1: TX, y1: TY, x2: `${TX}+${vR}*cos${A}`, y2: `${TY}-${hR}`, col: 'rose', w: 5, at: 5, dur: .1 },
            { t: 'arrow', x1: `${TX}+${vR}*cos${A}`, y1: `${TY}-${hR}`, x2: `${TX}+${vR}*cos${A}-${vL}*sin${A}`, y2: `${TY}-${hR}-${hL}`, col: 'blue', w: 5, at: 5, dur: .1 },
            { t: 'arrow', x1: TX, y1: TY, x2: `${TX}+${vR}*cos${A}-${vL}*sin${A}`, y2: `${TY}-${hR}-${hL}`, col: 'lime', w: 5, at: 5, dur: .1 },
            { t: 'line', x1: 560, y1: TY, x2: 900, y2: TY, col: 'dim', w: 2, at: 5 },
            { t: 'line', x1: 620, y1: TY, x2: 620, y2: `${TY}-${hR}`, col: 'rose', w: 20, at: 5, dur: .1 }, { t: 'line', x1: 700, y1: `${TY}-${hR}`, x2: 700, y2: `${TY}-${hR}-${hL}`, col: 'blue', w: 20, at: 5, dur: .1 }, { t: 'line', x1: 790, y1: TY, x2: 790, y2: `${TY}-${hR}-${hL}`, col: 'lime', w: 20, at: 5, dur: .1 },
            { t: 'line', x1: 600, y1: `${TY}-${hR}`, x2: 720, y2: `${TY}-${hR}`, col: 'dim', w: 1.6, at: 5 }, { t: 'line', x1: 680, y1: `${TY}-${hR}-${hL}`, x2: 812, y2: `${TY}-${hR}-${hL}`, col: 'dim', w: 1.6, at: 5 },
            { t: 'text', x: 620, y: 522, s: 'lamp', al: 'c', px: 19, col: 'rose', at: 5 }, { t: 'text', x: 700, y: 522, s: 'coil', al: 'c', px: 19, col: 'blue', at: 5 }, { t: 'text', x: 790, y: 522, s: 'supply', al: 'c', px: 19, col: 'lime', at: 5 },
            { t: 'text', x: 710, y: 118, s: 'heights: the voltages now', al: 'c', px: 19, at: 6 } ] },
        { k: 'eq', h: 'Pythagoras, not addition', lines: ['V^2 = (IR)^2 + (I\\omega L)^2', '200^2 = 120^2 + 160^2', 'Z = \\frac VI = \\sqrt{R^2 + \\omega^2L^2} \\qquad \\tan\\phi = \\frac{\\omega L}R'], box: 2, note: 'For a capacitor put $\\dfrac1{\\omega C}$ in place of $\\omega L$; its arrow points the other way, a quarter turn behind.',
          n: "So use Pythagoras. A hundred and twenty squared plus a hundred and sixty squared is two hundred squared. That's the missing eighty volts: there never were any. Divide by the current, and you get Z, the impedance. And phi is how far the current lags." },
        { k: 'calc', h: 'What is that coil?', q: 'The lamp takes $0.50\\,\\text{A}$ and the supply is $50\\,\\text{Hz}$. Find the inductance of the ideal coil. How much power would a resistor have wasted in its place?',
          qn: 'The lamp takes half an amp, and the supply is fifty hertz. Find the inductance of the coil. And how much power would be wasted if you used a resistor instead?',
          fig: [ { t: 'arrow', x1: 640, y1: 430, x2: 790, y2: 430, col: 'rose', w: 4 }, { t: 'text', x: 715, y: 456, s: '$120$', al: 'c', col: 'rose' }, { t: 'arrow', x1: 790, y1: 430, x2: 790, y2: 230, col: 'blue', w: 4 }, { t: 'text', x: 804, y: 330, s: '$160$', col: 'blue' }, { t: 'arrow', x1: 640, y1: 430, x2: 790, y2: 230, col: 'lime', w: 4 }, { t: 'text', x: 700, y: 310, s: '$200$', al: 'r', col: 'lime' }, { t: 'arrow', x1: 790, y1: 430, x2: 890, y2: 430, col: 'rose', w: 4, step: 2 }, { t: 'text', x: 842, y: 456, s: '$+80$', al: 'c', col: 'rose', step: 2 } ],
          steps: [
            { s: '$\\omega L = \\dfrac{160}{0.50} = 320\\,\\Omega$', why: 'volts across the coil per amp', n: 'The coil has a hundred and sixty volts across it, and half an amp through it. Three hundred and twenty ohms.' },
            { s: '$L = \\dfrac{320}{2\\pi(50)} = 1.0\\,\\text{H}$', why: '$\\omega = 2\\pi f$', n: 'Divide by two pi times fifty, and L is one henry. A fat coil, with iron in it.' },
            { s: 'Resistor: $(200-120)(0.50) = 40\\,\\text{W}$', why: 'its voltage is in step, so plain subtraction works', n: 'A resistor is in step with the lamp, so it would take a plain eighty volts. Times half an amp, forty watts of heat.' },
            { s: 'Ideal coil: $0\\,\\text{W}$', why: 'it gives back all it takes', n: 'The coil wastes none. Same job, and nothing gets hot. Old tube lights used exactly this.' } ] },
        { k: 'calc', h: 'Three meters, no wattmeter', q: 'A real coil, with resistance $r$, is in series with $7.0\\,\\Omega$. Rms voltages: $14\\,\\text{V}$ across the $7.0\\,\\Omega$, $30\\,\\text{V}$ across the coil, $40\\,\\text{V}$ across both. Find the heat made in the coil.',
          qn: 'Now a real coil, with some resistance, in series with seven ohms. The voltmeter gives fourteen volts across the seven ohms, thirty across the coil, and forty across both. How much heat is made in the coil?',
          fig: [ { t: 'arrow', x1: 600, y1: 400, x2: 705, y2: 400, col: 'rose', w: 4 }, { t: 'text', x: 652, y: 426, s: '$14$', al: 'c', col: 'rose' }, { t: 'arrow', x1: 705, y1: 400, x2: 840, y2: 220, col: 'blue', w: 4 }, { t: 'text', x: 790, y: 328, s: '$30$', col: 'blue' }, { t: 'arrow', x1: 600, y1: 400, x2: 840, y2: 220, col: 'lime', w: 4 }, { t: 'text', x: 702, y: 296, s: '$40$', al: 'r', col: 'lime' }, { t: 'line', x1: 705, y1: 400, x2: 890, y2: 400, col: 'dim', dash: [6, 6] }, { t: 'angle', x: 705, y: 400, r: 42, a0: 0, a1: .927, col: 'gold' }, { t: 'text', x: 756, y: 376, s: '$\\phi$', col: 'gold' }, { t: 'line', x1: 840, y1: 400, x2: 840, y2: 226, col: 'dim', dash: [6, 6], step: 2 }, { t: 'text', x: 800, y: 426, s: '$18$', al: 'c', col: 'gold', step: 2 } ],
          steps: [
            { s: '$I = \\dfrac{14}{7.0} = 2.0\\,\\text{A}$', why: 'the resistor is an ammeter', n: "The resistor tells you the current. Two amps." },
            { s: '$40^2 = 14^2 + 30^2 + 2(14)(30)\\cos\\phi$', why: 'the three voltages make one triangle', n: "The three readings make a triangle. But it has no right angle, because this coil isn't ideal. So use the cosine rule, with phi measured from the current." },
            { s: '$\\cos\\phi = 0.60$, so $Ir = 30(0.60) = 18\\,\\text{V}$', why: 'the part of the coil\'s voltage in step with $I$', n: 'Cos phi is nought point six, so eighteen of those thirty volts are in step with the current.' },
            { s: '$P = 18\\times2.0 = 36\\,\\text{W}$', why: 'in letters: $(V_s^2 - V_R^2 - V_d^2)/2R$', n: 'Times two amps, thirty six watts. This works for any device you like, with nothing but a voltmeter.' } ] } ] },

      { t: 'Current you pay for and don\'t use', sub: 'Power factor', s: [
        { k: 'draw', h: 'The coil borrows and gives back',
          n: "Hang a perfect coil on the mains. Volts times amps looks like a lot of power. So plot it, moment by moment. For a quarter of a cycle, energy pours in and builds the magnetic field. For the next quarter, it all comes back out. On average, nothing. But the borrowed current still runs along the cable, and the cable gets warm. Somebody pays for that.",
          items: [
            { t: 'graph', x: 100, y: 130, w: 560, h: 150, xr: [0, 2], yr: [-1, 1], fns: [{ f: 'cos(2*pi*x)', col: 'blue' }, { f: '0.7*sin(2*pi*x)', col: 'gold' }], at: 0 }, { t: 'text', x: 676, y: 140, s: '$V$', col: 'blue', at: 0 }, { t: 'text', x: 676, y: 240, s: '$I$', col: 'gold', at: 0 },
            { t: 'graph', x: 100, y: 330, w: 560, h: 150, xr: [0, 2], yr: [-.5, .5], fns: [{ f: '0.42*sin(4*pi*x)', col: 'rose', fill: 'rgba(240,140,150,.3)' }], trace: { f: 0, x: '0.2*t-2*floor(0.1*t)' }, at: 2 }, { t: 'text', x: 676, y: 350, s: 'power, $VI$', col: 'rose', px: 20, at: 2 }, { t: 'text', x: 676, y: 405, s: 'time', px: 18, col: 'dim', at: 2 },
            { t: 'text', x: 135, y: 385, s: 'in', al: 'c', px: 20, at: 3 }, { t: 'text', x: 205, y: 424, s: 'out', al: 'c', px: 20, at: 4 },
            { t: 'text', x: 800, y: 455, s: 'mean: zero', al: 'c', px: 24, col: 'gold', at: 5 } ] },
        { k: 'eq', h: 'Only the part in step counts', lines: ['P = VI\\cos\\phi', '\\text{loads in parallel:}\\quad \\text{add } VI\\cos\\phi,\\ \\text{ add } VI\\sin\\phi', '(VI)_{\\text{total}} = \\sqrt{(\\text{sum})^2 + (\\text{sum})^2}'], box: 0, note: '$\\cos\\phi$ is the power factor. Count $VI\\sin\\phi$ as plus for coils and minus for capacitors: one hands over just what the other needs.',
          n: "Split the current in two. The part in step with the voltage does the work: V I cos phi. The sideways part does nothing but travel. With several loads in parallel, add up the working parts, add up the sideways parts, then use Pythagoras. Coils count as plus, capacitors as minus. So a capacitor beside a motor can cancel its sideways current." },
        { k: 'tip', warn: true, h: 'Nine and twelve make...', wrong: 'A heater takes $9\\,\\text{A}$ and an ideal coil beside it takes $12\\,\\text{A}$, so the cable carries $21\\,\\text{A}$.',
          p: 'In parallel the currents are the arrows, and these two are at right angles: $\\sqrt{9^2+12^2} = 15\\,\\text{A}$.', strikeAt: 1,
          n: "Nine amps in a heater, twelve in a coil beside it, so twenty one in the cable? No. Currents have timing too. These two are a quarter cycle apart, so the cable carries fifteen." },
        { k: 'q', q: 'A factory has a power factor of $0.60$. Capacitors bring it up to $1$, with the same voltage and the same useful power. The heat lost in the supply cable falls to',
          qn: 'A factory runs at a power factor of nought point six. Capacitors bring it up to one, for the same useful power. What does the heat lost in the cable fall to?',
          o: ['$36\\%$ of before', '$60\\%$ of before', '$40\\%$ of before', '$64\\%$ of before'], c: 0, a: '$36\\%$',
          fig: [ { t: 'arrow', x1: 640, y1: 210, x2: 790, y2: 210, col: 'rose', w: 4 }, { t: 'text', x: 715, y: 186, s: 'useful: $0.6$', al: 'c', px: 19, col: 'rose' }, { t: 'arrow', x1: 790, y1: 210, x2: 790, y2: 410, col: 'blue', w: 4 }, { t: 'text', x: 804, y: 310, s: 'sideways: $0.8$', px: 19, col: 'blue' }, { t: 'arrow', x1: 640, y1: 210, x2: 788, y2: 406, col: 'gold', w: 4 }, { t: 'text', x: 694, y: 330, s: 'total: $1$', al: 'r', px: 19, col: 'gold' } ],
          w: ['$I = \\dfrac P{V\\cos\\phi}$, so the current falls to $0.60$ of before', 'The loss goes as $I^2$: $0.60^2 = 0.36$'],
          an: 'Thirty six per cent. The current falls to nought point six, and the loss goes as its square.' } ] },

      { t: 'Why we build pylons', sub: 'Transformers', s: [
        { k: 'draw', h: 'Same power, different cable',
          n: "A village needs thirty kilowatts at two hundred and fifty volts, through half an ohm of cable. That's a hundred and twenty amps, and seven kilowatts of it just warms the countryside. So use a transformer. Twenty times the turns, twenty times the volts, and a twentieth of the current. Loss goes as the current squared, so it's four hundred times smaller. Eighteen watts. At the far end, a second transformer brings it back down to something you can put in a wall.",
          items: [
            { t: 'rect', x: 60, y: 145, w: 120, h: 70, col: 'ink', at: 0 }, { t: 'text', x: 120, y: 180, s: 'generator', al: 'c', px: 19, at: 0 }, { t: 'rect', x: 780, y: 145, w: 120, h: 70, col: 'ink', at: 0 }, { t: 'text', x: 840, y: 180, s: 'village', al: 'c', px: 19, at: 0 },
            { t: 'line', x1: 180, y1: 180, x2: 780, y2: 180, col: 'red', w: 4, at: 0 }, { t: 'flow', pts: [[180, 180], [780, 180]], speed: 150, n: 30, col: 'gold', at: 1 }, { t: 'text', x: 480, y: 222, s: '$120\\,\\text{A}$ through $0.50\\,\\Omega$: loses $7200\\,\\text{W}$', al: 'c', px: 22, col: 'rose', at: 1 },
            { t: 'rect', x: 60, y: 345, w: 120, h: 70, col: 'ink', at: 2 }, { t: 'text', x: 120, y: 380, s: 'generator', al: 'c', px: 19, at: 2 }, { t: 'rect', x: 780, y: 345, w: 120, h: 70, col: 'ink', at: 2 }, { t: 'text', x: 840, y: 380, s: 'village', al: 'c', px: 19, at: 2 },
            { t: 'line', x1: 180, y1: 380, x2: 225, y2: 380, col: 'ink', at: 2 }, { t: 'line', x1: 735, y1: 380, x2: 780, y2: 380, col: 'ink', at: 2 },
            ...[[245, 275], [685, 715]].flatMap(([a, b]) => [{ t: 'circle', x: a, y: 380, r: 26, col: 'blue', w: 3, at: 2 }, { t: 'circle', x: b, y: 380, r: 26, col: 'blue', w: 3, at: 2 }]), { t: 'text', x: 260, y: 436, s: 'turns $1:20$', al: 'c', px: 19, col: 'blue', at: 3 }, { t: 'text', x: 700, y: 436, s: 'turns $20:1$', al: 'c', px: 19, col: 'blue', at: 6 },
            { t: 'line', x1: 301, y1: 380, x2: 659, y2: 380, col: 'dim', w: 3, at: 2 }, { t: 'flow', pts: [[301, 380], [659, 380]], speed: 40, n: 4, col: 'gold', at: 3 }, { t: 'text', x: 480, y: 350, s: '$6.0\\,\\text{A}$: loses $18\\,\\text{W}$', al: 'c', px: 22, col: 'lime', at: 5 }, { t: 'text', x: 480, y: 480, s: '$P_{\\text{loss}} = I^2r = \\dfrac{P^2r}{V^2}$', al: 'c', px: 26, at: 4 } ] },
        { k: 'q', q: 'A $2\\,\\Omega$ heater is connected to an ideal transformer that steps the voltage down by ten. To the supply, heater and transformer together look like a resistor of',
          qn: 'A two ohm heater hangs on a transformer that steps the voltage down by ten. What resistance does the supply think it is feeding?',
          o: ['$0.02\\,\\Omega$', '$20\\,\\Omega$', '$200\\,\\Omega$', '$2\\,\\Omega$'], c: 2, a: '$200\\,\\Omega$',
          fig: [ { t: 'circuit', parts: [{ t: 'ac', a: [590, 410], b: [590, 230] }, { t: 'wire', a: [590, 230], b: [690, 230] }, { t: 'ind', a: [690, 230], b: [690, 410] }, { t: 'wire', a: [690, 410], b: [590, 410] }, { t: 'ind', a: [770, 410], b: [770, 230] }, { t: 'wire', a: [770, 230], b: [870, 230] }, { t: 'res', a: [870, 230], b: [870, 410] }, { t: 'wire', a: [870, 410], b: [770, 410] }] }, { t: 'line', x1: 724, y1: 250, x2: 724, y2: 390, col: 'dim', w: 3 }, { t: 'line', x1: 736, y1: 250, x2: 736, y2: 390, col: 'dim', w: 3 }, { t: 'text', x: 892, y: 320, s: '$2\\,\\Omega$' }, { t: 'text', x: 730, y: 205, s: '$10:1$', al: 'c' } ],
          w: ['A tenth of the volts on the heater, so a tenth of the current', 'And the supply gives only a tenth of that current', 'Volts per amp: $10\\times10 = 100$ times larger'],
          an: 'Two hundred. The heater gets a tenth of the voltage, so a tenth of the current. And the supply provides only a tenth of that. Ten times ten.' } ] },

      { t: 'Making it smooth', sub: 'Ripple and filters', s: [
        { k: 'draw', h: 'Short, fierce gulps',
          n: "Four diodes flip every half cycle the right way up. Then a capacitor fills at each peak, and feeds the load on the way down. What's left over is the ripple. Between peaks it loses charge, I times t, so the voltage drops by I t over C. Now notice when the diodes are on. Only here, just before each peak. All the charge for the whole half cycle has to squeeze through in that moment. So the diodes carry several times the load current, in gulps.",
          items: [
            { t: 'line', x1: SX, y1: SY, x2: 740, y2: SY, col: 'dim', w: 2, at: 0 }, { t: 'line', x1: SX, y1: SY, x2: SX, y2: 130, col: 'dim', w: 2, at: 0 }, { t: 'text', x: SX - 16, y: 140, s: '$V$', al: 'r', at: 0 }, { t: 'text', x: 756, y: SY, s: 'time', px: 18, col: 'dim', at: 0 },
            { t: 'path', pts: rc, col: 'dim', w: 2.4, dash: [7, 7], at: 0 }, { t: 'path', pts: sm, col: 'lime', w: 4, at: 1 }, { t: 'mover', x: `${SX}+20*${SU}`, y: smY, r: 7, col: 'gold', at: 1.5 },
            { t: 'text', x: 838, y: 182, s: 'ripple', al: 'c', px: 20, at: 2 }, { t: 'text', x: 838, y: 240, s: '$\\Delta V = \\dfrac{I\\,t}C$', al: 'c', px: 24, col: 'lime', at: 3 },
            ...[[133, 150], [233, 250]].map(([a, b]) => ({ t: 'rect', x: SX + 2 * a, y: 452, w: 2 * (b - a), h: 44, col: 'rose', fill: 'rgba(240,140,150,.4)', at: 5 })), { t: 'text', x: 640, y: 476, s: 'diodes on', px: 19, col: 'rose', at: 5 }, { t: 'text', x: 838, y: 340, s: 'same charge in, out', al: 'c', px: 18, col: 'gold', at: 6 } ] },
        { k: 'q', q: 'A bridge rectifier on $50\\,\\text{Hz}$ mains feeds $0.50\\,\\text{A}$ to a load, with $5000\\,\\mu\\text{F}$ across it. The ripple is about',
          qn: 'A bridge on fifty hertz mains feeds half an amp to a load, with five thousand microfarads across it. Roughly how big is the ripple?',
          o: ['$2.0\\,\\text{V}$', '$1.0\\,\\text{V}$', '$0.50\\,\\text{V}$', '$0.10\\,\\text{V}$'], c: 1, a: '$1.0\\,\\text{V}$',
          fig: [ { t: 'path', pts: Array.from({ length: 121 }, (_, i) => [590 + 2.7 * i, f1(430 - 200 * Math.abs(Math.sin(i / 120 * 3 * PI)))]), col: 'dim', w: 2.5, dash: [7, 7] }, { t: 'line', x1: 590, y1: 430, x2: 920, y2: 430, col: 'dim', w: 2 }, { t: 'brace', x1: 644, y1: 200, x2: 752, y2: 200, col: 'gold' }, { t: 'text', x: 698, y: 178, s: '$10\\,\\text{ms}$', al: 'c', col: 'gold', px: 20 } ],
          w: ['A bridge gives $100$ peaks a second: $t = 10\\,\\text{ms}$', '$\\Delta V = \\dfrac{0.50\\times0.010}{0.0050} = 1.0\\,\\text{V}$', '$2.0\\,\\text{V}$ would be a single diode'],
          an: 'One volt. A bridge gives a hundred peaks a second, so it drains for ten milliseconds. Two volts is what a single diode would leave.' },
        { k: 'draw', h: 'A filter: who gets the volts?',
          n: "Put a resistor and a capacitor in series, and take the output across the capacitor. What happens? Extremes first. Slow signals see a gap, so nearly all the voltage is across it, and they get through. Fast ones see a wire, and get nothing. That's a low pass filter. In between, it's arrows again, and the change comes when omega R C is about one.",
          items: [
            { t: 'circuit', parts: [{ t: 'res', a: [90, 190], b: [290, 190] }, { t: 'cap', a: [290, 190], b: [290, 400] }, { t: 'wire', a: [290, 190], b: [380, 190] }, { t: 'wire', a: [90, 400], b: [380, 400] }, { t: 'node', a: [90, 190] }, { t: 'node', a: [90, 400] }, { t: 'node', a: [380, 190] }, { t: 'node', a: [380, 400] }], at: 0 }, { t: 'text', x: 90, y: 295, s: 'in', al: 'c', px: 21, col: 'lime', at: 0 }, { t: 'text', x: 390, y: 295, s: 'out', al: 'c', px: 21, col: 'violet', at: 0 }, { t: 'text', x: 190, y: 160, s: '$R$', al: 'c', at: 0 }, { t: 'text', x: 260, y: 295, s: '$C$', al: 'r', at: 0 },
            { t: 'graph', x: 520, y: 150, w: 360, h: 260, xr: [0, 6], yr: [0, 1.15], fns: [{ f: '1/sqrt(1+x^2)', col: 'violet' }], yt: [[1, '1']], xt: [[1, '1'], [5, '5']], trace: { f: 0, x: '2.6+2.5*sin(0.7*t-1.5)' }, at: 2 }, { t: 'text', x: 870, y: 452, s: '$\\omega RC$', al: 'r', at: 2 }, { t: 'text', x: 535, y: 124, s: 'out ÷ in', px: 19, at: 2 }, { t: 'text', x: 600, y: 172, s: 'slow: passes', px: 19, col: 'lime', at: 3 }, { t: 'text', x: 870, y: 318, s: 'fast: lost', al: 'r', px: 19, col: 'rose', at: 4 }, { t: 'text', x: 235, y: 476, s: '$\\dfrac{V_{\\text{out}}}{V_{\\text{in}}} = \\dfrac1{\\sqrt{1+(\\omega RC)^2}}$', al: 'c', px: 23, at: 6 } ] } ] },

      { t: 'One knob, any timing', sub: 'And how to collect the marks', s: [
        { k: 'draw', h: 'The corner that can\'t leave the circle',
          n: "Here's a lovely one. A supply runs from A to B, with a tap O in the middle. A variable resistor goes from A to P, and a capacitor from P to B. Same current in both, so their arrows always meet at a right angle. And where do you find right angles standing on a fixed line? On a semicircle. So turn the knob, and P can only slide round. O P is a radius. The output never changes size. Only its timing moves.",
          items: [
            { t: 'line', x1: OX - OR, y1: OY, x2: OX + OR, y2: OY, col: 'lime', w: 5, at: 1 }, { t: 'text', x: OX - OR - 22, y: OY, s: '$A$', al: 'c', at: 1 }, { t: 'text', x: OX + OR + 22, y: OY, s: '$B$', al: 'c', at: 1 }, { t: 'text', x: OX, y: OY + 32, s: '$O$', al: 'c', at: 1 }, { t: 'circle', x: OX, y: OY, r: 5, fill: 'ink', col: 'ink', at: 1 },
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => [f1(OX + OR * Math.cos(PI - i * PI / 60)), f1(OY - OR * Math.sin(i * PI / 60))]), col: 'dim', w: 2, dash: [8, 7], at: 5 },
            { t: 'line', x1: OX - OR, y1: OY, x2: PX, y2: PY, col: 'rose', w: 4, at: 2, dur: .1 }, { t: 'line', x1: PX, y1: PY, x2: OX + OR, y2: OY, col: 'violet', w: 4, at: 2, dur: .1 }, { t: 'line', x1: OX, y1: OY, x2: PX, y2: PY, col: 'gold', w: 5, at: 2, dur: .1 }, { t: 'circle', x: PX, y: PY, r: 8, fill: 'gold', col: 'gold', at: 2 },
            { t: 'text', x: 828, y: 150, s: '$A$ to $P$: resistor', al: 'c', px: 20, col: 'rose', at: 2 }, { t: 'text', x: 828, y: 192, s: '$P$ to $B$: capacitor', al: 'c', px: 20, col: 'violet', at: 2 }, { t: 'text', x: 840, y: 300, s: 'output $OP$', al: 'c', px: 21, col: 'gold', at: 7 }, { t: 'text', x: 840, y: 338, s: 'always $\\tfrac12V$', al: 'c', px: 23, col: 'gold', at: 7 } ] },
        { k: 'tip', oly: true, h: 'How far has it turned?', p: 'The angle at $A$ has $\\tan A = \\dfrac{1}{\\omega RC}$. The angle at the centre is twice that: $\\delta = 2\\tan^{-1}\\dfrac1{\\omega RC}$. $R = 0$ gives $180^\\circ$; $R$ very large gives $0$. It works only if nothing draws current from $P$.',
          n: "How far does it turn? At A, the tangent is the capacitor's arrow over the resistor's. And the angle at the centre of a circle is twice the angle at the edge. Check the ends: with R zero, P is wired to A, half a cycle out. With R huge, no current flows, and P sits with B. Physics from a theorem you learned at fourteen." },
        { k: 'tip', h: 'Round 2: draw the shared thing first', p: '1. Series: draw $I$. Parallel: draw $V$. 2. Measure every angle from it. 3. Say what happens at $\\omega\\to0$ and $\\omega\\to\\infty$. 4. Resonance in series circuits is not required, so look for a triangle first.',
          n: "In series, draw the current first. In parallel, draw the voltage first. Then every other arrow has somewhere to point. And before you trust a formula, try it very slow and very fast." },
        { k: 'xq', ctx: 'A pump motor takes $1.84\\,\\text{kW}$ at $230\\,\\text{V}$ rms, $50\\,\\text{Hz}$, power factor $0.80$ lagging, through a $1.5\\,\\Omega$ cable.',
          ctxn: 'In the style of Round two. A pump motor takes one point eight four kilowatts, at two hundred and thirty volts and fifty hertz, with a power factor of nought point eight. Its cable has a resistance of one and a half ohms.',
          fig: [ { t: 'circuit', parts: [{ t: 'ac', a: [600, 500], b: [600, 345] }, { t: 'res', a: [600, 345], b: [730, 345] }, { t: 'wire', a: [730, 345], b: [850, 345] }, { t: 'res', a: [850, 345], b: [850, 422] }, { t: 'ind', a: [850, 422], b: [850, 500] }, { t: 'wire', a: [850, 500], b: [600, 500] }, { t: 'cap', a: [770, 345], b: [770, 500] }], at: 0 }, { t: 'text', x: 665, y: 318, s: '$1.5\\,\\Omega$', al: 'c', px: 19, at: 0 }, { t: 'text', x: 870, y: 422, s: 'motor', px: 18, at: 0 }, { t: 'text', x: 742, y: 422, s: '$C$', al: 'r', px: 20, at: 0 } ],
          parts: [
            { q: 'Find the current and the cable loss.', qn: 'First, with no capacitor, the current and the power lost in the cable.', m: 3,
              a: ['M1 $I = \\dfrac P{V\\cos\\phi} = \\dfrac{1840}{230\\times0.80}$', 'A1 $I = 10\\,\\text{A}$', 'A1 Loss $= 10^2\\times1.5 = 150\\,\\text{W}$'],
              an: 'Power is V I cos phi, so the current is ten amps. I squared r is a hundred and fifty watts.' },
            { q: 'Which $C$ beside it makes the power factor $1$?', qn: 'Next, the capacitor that brings the power factor up to one.', m: 3,
              a: ['M1 Sideways part: $1840\\times\\tan\\phi = 1840\\times0.75 = 1380$', 'M1 Capacitor: $VI = \\omega CV^2 = 1380$', 'A1 $C = \\dfrac{1380}{314\\times230^2} = 83\\,\\mu\\text{F}$'],
              an: "The sideways part is the power times tan phi, thirteen eighty. The capacitor must supply exactly that, and its volts times amps is omega C V squared. So C is eighty three microfarads." },
            { q: 'Fit $2C$ instead. What is the loss now? Why?', qn: 'Last, someone fits twice that capacitance. What happens to the loss in the cable, and why?', m: 3,
              a: ['M1 Net sideways part: $1380 - 2760 = -1380$', 'A1 Current back to $10\\,\\text{A}$, loss $150\\,\\text{W}$: nothing is saved', 'B1 The current now comes before the voltage instead of after it'], w: '"More capacitance is always better" is the trap.',
              an: "Now it's too much. The sideways part is thirteen eighty again, the other way round. So the current is ten amps, and the loss is a hundred and fifty watts. All that money, nothing saved." } ] },
        { k: 'sum', p: ['Rms: square, mean, root. $\\sqrt2$ is for sine waves only', 'Capacitor: current early. Coil: current late', 'Different timing: add as arrows, $Z = \\sqrt{R^2+X^2}$', '$P = VI\\cos\\phi$, and cables lose $I^2r$ on all of $I$', 'Ripple: $\\Delta V = I/(f_rC)$, and the diodes gulp', 'Very slow, very fast: coil and capacitor swap wire and gap'],
          n: "So the two meters were both right. A hundred and twenty and a hundred and sixty do make two hundred, when they don't peak together. Draw the thing they share, measure the angles from it, and let Pythagoras do the rest." } ] },
    ],
  });
})();
