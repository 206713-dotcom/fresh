// The Neuron and the Brain, topic 1: How a nerve speaks. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: sodium rose, potassium blue, the voltage gold, the film of fat and myelin lime, poison and plugs red or violet.
(function () {
  const PI = Math.PI, TAU = PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); }, fr = v => v - Math.floor(v);
  const T = (x, y, s, at, col, px, al, e) => ({ t: 'text', x, y, s, at, col, px: px || 21, al, ...e }), L = (x1, y1, x2, y2, col, w, at, e) => ({ t: 'line', x1, y1, x2, y2, col, w, at, ...e }), A = (x1, y1, x2, y2, col, w, at, e) => ({ t: 'arrow', x1, y1, x2, y2, col, w, at, ...e });
  const S = (step, it) => Object.assign(it, { step, at: undefined });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 21, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const poly = (g, p, close) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (close) g.closePath(); };
  const keys = (a, K) => { if (a <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (a <= K[i][0]) return mix(K[i - 1][1], K[i][1], (a - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; };   // a value that follows [[seconds, value] …]
  const SKIN = '#c98f6b', FAT = 'rgba(228,238,178,.16)';

  /* ---------- Hodgkin and Huxley's equations (1952), for a rest of -70 mV and sodium at +60 ---------- */
  const DT = .005;
  function hh({ gna = 120, gk = 36, noplug = 0, pulse = [], T = 8 } = {}) {
    let V = -70, m = .0529, h = .596, n = .3177; const o = [], ENa = 60, EK = -82, EL = -70 + (120 * m ** 3 * h * (-70 - ENa) + 36 * n ** 4 * (-70 - EK)) / .3;
    for (let k = 0; k < T / DT; k++) {
      const t = k * DT, x = V + 5, q = (x + 40) / 10, r = (x + 55) / 10, am = Math.abs(q) < 1e-6 ? 1 : q / (1 - Math.exp(-q)), an = Math.abs(r) < 1e-6 ? .1 : .1 * r / (1 - Math.exp(-r)), p = DT * 2.5;
      m += p * (am * (1 - m) - 4 * Math.exp(-(x + 65) / 18) * m); if (!noplug) h += p * (.07 * Math.exp(-(x + 65) / 20) * (1 - h) - h / (1 + Math.exp(-(x + 35) / 10))); n += p * (an * (1 - n) - .125 * Math.exp(-(x + 65) / 80) * n);
      let I = 0; pulse.forEach(([a, b, c]) => { if (t >= a && t < b) I = c; }); V += DT * (I - gna * m ** 3 * h * (V - ENa) - gk * n ** 4 * (V - EK) - .3 * (V - EL)); o.push([V, m, n, h]);
    }
    return o;
  }
  const at = (R, t, j) => R[Math.round(cl(t / DT, 0, R.length - 1))][j || 0], PUSH = [15, 29, 38, 76].map(I => hh({ pulse: [[1, 1.2, I]], T: 8 })), ONE = PUSH[2];
  const MIX = { ok: hh({ pulse: [[1, 1.2, 60]] }), na: hh({ pulse: [[1, 1.2, 60]], gna: 12 }), k: hh({ pulse: [[1, 1.2, 60]], gk: 4 }), plug: hh({ pulse: [[1, 1.2, 60]], noplug: 1 }) };
  const WAVE = s => { const k = ease((s + .9) / .5) * (1 - ease((s - 2.5) / 3)); return at(ONE, s + 2.05) * k - 70 * (1 - k); };      // the impulse, s milliseconds after it passes
  const trace = (g, R, X, Y, t0, t1, c, w) => { if (t1 <= t0) return; g.save(); g.strokeStyle = c; g.lineWidth = w || 3.4; g.lineJoin = g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 260; i++) { const s = mix(t0, t1, i / 260); i ? g.lineTo(X(s), Y(at(R, s))) : g.moveTo(X(s), Y(at(R, s))); } g.stroke(); g.restore(); };

  /* ---------- the film of fat, ions and channels; outside is up ---------- */
  function film(g, K, x0, x1, y, gaps = []) { g.save(); g.fillStyle = FAT; g.fillRect(x0, y - 22, x1 - x0, 44); g.strokeStyle = 'rgba(228,238,178,.5)'; g.lineWidth = 2; for (let x = x0 + 8; x < x1; x += 15) { if (gaps.some(q => Math.abs(q - x) < 36)) continue; g.beginPath(); g.moveTo(x - 2.5, y - 17); g.lineTo(x - 2.5, y - 2); g.moveTo(x + 2.5, y - 17); g.lineTo(x + 2.5, y - 2); g.moveTo(x - 2.5, y + 17); g.lineTo(x - 2.5, y + 2); g.moveTo(x + 2.5, y + 17); g.lineTo(x + 2.5, y + 2); g.stroke(); K.dot(g, x, y - 21, 5.5, K.C.lime); K.dot(g, x, y + 21, 5.5, K.C.lime); } g.restore(); }
  const ion = (g, K, x, y, na, r = 9) => { K.dot(g, x, y, r, na ? K.C.rose : K.C.blue); g.save(); g.strokeStyle = '#0a1914'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - r * .5, y); g.lineTo(x + r * .5, y); g.moveTo(x, y - r * .5); g.lineTo(x, y + r * .5); g.stroke(); g.restore(); };
  function channel(g, K, x, y, open, na, plug) {      // two halves and a gate at the inner end; plug 0 … 1
    const c = na ? K.C.rose : K.C.blue, f = na ? '#7b4435' : '#2f5f86'; g.save(); g.translate(x, y); g.fillStyle = f; g.strokeStyle = c; g.lineWidth = 2.6; [-1, 1].forEach(s => { g.beginPath(); g.moveTo(s * 11, -34); g.quadraticCurveTo(s * 34, -42, s * 34, -16); g.lineTo(s * 34, 16); g.quadraticCurveTo(s * 34, 40, s * 11, 34); g.closePath(); g.fill(); g.stroke(); });
    [-1, 1].forEach(s => { g.save(); g.translate(s * 12, 26); g.rotate(s * open * 1.35); g.fillStyle = c; g.fillRect(s > 0 ? -12 : 0, -4, 12, 8); g.restore(); });
    if (plug != null) { const px = mix(52, 0, plug), py = mix(58, 40, plug); g.strokeStyle = K.C.violet; g.lineWidth = 3; g.beginPath(); g.moveTo(30, 28); g.quadraticCurveTo(56, 34, px, py); g.stroke(); K.dot(g, px, py, 12, K.C.violet); }
    g.restore();
  }
  const through = (g, K, x, y, na, k, t, n = 6) => { for (let i = 0; i < n; i++) { const u = fr(t * .75 + i / n), a = k * Math.sin(PI * u) * 1.6; fade(g, a, () => ion(g, K, x + 5 * Math.sin(i * 2 + 5 * u) + (Math.abs(u - .5) > .24 ? (rnd(i, 4) - .5) * 70 * (Math.abs(u - .5) - .24) * 4 : 0), y + (na ? -1 : 1) * mix(120, -120, u), na)); } };
  // a scale of voltages: a line with marks
  const scale = (x, Y, ticks, o = {}) => [L(x, Y(o.hi), x, Y(o.lo), 'axis', 2.4), ...ticks.flatMap(v => [L(x - 7, Y(v), x + 7, Y(v), 'axis', 2), T(x - 16, Y(v), String(v).replace('-', '−'), undefined, 'dim', 18, 'r')]), T(x, Y(o.hi) - 20, 'mV', undefined, 'dim', 18, 'c')];
  const Y1 = v => 440 - (v + 100) * 1.25;
  const DOTS = {};
  function crowd(g, n) {      // 250 dots in a row; drawn once, then copied
    if (typeof document === 'undefined') { g.fillRect(40, 120, 10, 10); return; }
    if (!DOTS.c) { const c = DOTS.c = document.createElement('canvas'); c.width = 1760; c.height = 720; const q = c.getContext('2d'); q.fillStyle = '#8cc8ff'; for (let j = 0; j < 200; j++) for (let i = 0; i < 250; i++) q.fillRect(i * 7.04 + 1.4, j * 3.6 + .5, 4, 2.3); }
    const h = Math.round(720 * n); if (h > 0) g.drawImage(DOTS.c, 0, 0, 1760, h, 40, 112, 880, h / 2);
  }
  const hand = 'M70 236C70 222 84 214 100 212L178 204C196 186 232 176 268 178L470 190C610 196 720 190 830 184V262C720 268 600 262 470 256L292 250C262 262 226 264 196 254L98 252C80 252 70 246 70 236Z';
  const DD = 4.15 / .012;

  BVL.add('ne-t1', {
    title: 'How a nerve speaks', challenge: true,
    intro: 'A message runs from your finger to your spine and arrives exactly as strong as it set off. No wire can do that. Salt water, a film of fat and a few thousand tiny doors can, and you can work out how with a logarithm and a weighted mean.',
    chapters: [
      { t: 'The message that does not fade', sub: 'A hand on a hot plate', s: [
        fx('Seventy centimetres, and nothing lost',
          "Touch a hot plate. Your hand is away before you feel a thing. A message has run up your arm to the spine, at fifteen metres a second. Here's the odd part. Put a plain voltage into a thin nerve fibre, and after one millimetre less than a third of it is left. But this message arrives after seventy centimetres as strong as it set off. So it's no current in a wire. What is it?",
          [{ t: 'art', x: 0, y: 0, at: 0, paths: [{ d: hand, fill: SKIN, col: '#e6bd98', w: 3 }, { d: 'M100 232L180 226M196 254C186 240 184 222 190 204', col: '#8d5c40', w: 2.4 }] }, { t: 'rect', x: 50, y: 258, w: 180, h: 16, col: 'red', fill: '#a33a2c', at: 0 }, T(140, 294, 'hot plate', 0, 'red', 20, 'c'), T(884, 170, 'spine', 2, 'dim', 20, 'c'), T(480, 158, '15 m/s', 2, 'gold', 22, 'c'),
            T(90, 350, 'a plain voltage', 4, 'dim', 20), T(90, 444, 'this message', 5, 'gold', 20), L(90, 410, 850, 410, 'axis', 2, 4), L(90, 510, 850, 510, 'axis', 2, 5), T(900, 380, 'gone', 4.5, 'dim', 20, 'c'), T(900, 480, 'all there', 5.5, 'gold', 20, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; K.line(g, 92, 234, 878, 224, 'rgba(245,220,162,.45)', 4); fade(g, on(1), () => { for (let i = 0; i < 5; i++) K.dot(g, 884, 196 + i * 17, 11, '#5f7d6d'); });
            const u = fr(Math.max(0, at(2)) / 3.4), x = mix(92, 878, u); if (at(2) > 0) fade(g, 1 - ease((u - .93) / .07), () => { K.dot(g, x, mix(234, 224, u), 17, 'rgba(232,189,98,.3)'); K.dot(g, x, mix(234, 224, u), 9, C.gold2); });
            const bump = (y, h, c) => { const X = mix(100, 840, u); g.strokeStyle = c; g.lineWidth = 3.6; g.beginPath(); for (let i = 0; i <= 60; i++) { const s = (i - 30) / 10; i ? g.lineTo(X + s * 9, y - h * Math.exp(-s * s)) : g.moveTo(X + s * 9, y - h * Math.exp(-s * s)); } g.stroke(); };
            fade(g, on(4), () => bump(410, 46 * Math.exp(-u * 740 / 48), C.ink)); fade(g, on(5), () => bump(510, 46, C.gold));
          }),
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Say where the voltage of a nerve comes from, and work it out', 'Tell the four acts of a nerve impulse', 'Explain why it never fades, and what makes it fast', 'Predict what a poison does to it'],
          n: "By the end you can work out the voltage of a nerve, tell the story of one impulse, and say what a poison will do to it. We start with salt water." },
      ] },

      { t: 'A salty battery', sub: 'Two pushes on one ion', s: [
        fx('Who is where',
          "A nerve cell is a bag of salt water, lying in salt water. But not the same salt. Outside there's a lot of sodium. Inside there's a lot of potassium. Pumps keep it so. Between the two lies a film of fat, five millionths of a millimetre thick, and no ion gets through fat.",
          [T(60, 118, 'outside', 0, 'dim', 20), T(660, 512, 'inside the cell', 0, 'dim', 20, 'r'), T(700, 190, 'sodium  Na$^+$', 2, 'rose', 23), T(700, 226, '145 out, 12 in', 2, 'ink', 20), T(700, 400, 'potassium  K$^+$', 3, 'blue', 23), T(700, 436, '5 out, 140 in', 3, 'ink', 20), T(700, 476, 'in millimol per litre', 3, 'dim', 18), T(700, 312, 'film of fat: $5\\,\\text{nm}$', 5, 'lime', 21)],
          (g, q) => {
            const { K, on } = q; film(g, K, 50, 660, 312); const put = (n, na, up, k, s) => { for (let i = 0; i < n; i++) { const c = 10, x = 78 + (i % c + .5 + .6 * (rnd(i, s) - .5)) * 57 + 5 * Math.sin(q.t * 1.3 + i * 2), y = (up ? 142 : 362) + (Math.floor(i / c) + .5 + .5 * (rnd(i, s + 1) - .5)) * 45 + 4 * Math.cos(q.t * 1.1 + i); fade(g, cl(k * 2 - i / n), () => ion(g, K, x, y, na)); } };
            put(29, 1, 1, on(2, 1.6), 1); put(28, 0, 0, on(3, 1.6), 3); [[170, 420, 1], [480, 392, 1], [352, 170, 0]].forEach(([x, y, na]) => fade(g, on(na ? 2.5 : 3.5), () => ion(g, K, x + 27 + 5 * Math.sin(q.t + x), y + 21 + 4 * Math.cos(q.t * 1.2), na)));
          }),
        fx('Potassium walks out, and is pulled back',
          "Now open some channels that let only potassium through. It wanders out, simply because it's crowded in here and empty out there. But every potassium ion takes a plus charge along. So the inside turns negative. And a negative inside pulls plus charges back. Very soon the two pushes are equal. For potassium it happens at minus eighty nine millivolts.",
          [T(60, 118, 'outside', 0, 'dim', 20), T(520, 512, 'inside', 0, 'dim', 20, 'r'), ...scale(820, v => 200 - v * 2.6, [0, -50, -89], { hi: 10, lo: -100 }).map(o => ({ ...o, at: 3 })), T(595, 228, 'crowding', 1.5, 'blue', 20, 'c'), T(595, 402, 'voltage', 4.3, 'gold', 20, 'c')],
          (g, q) => {
            const { K, C, t, at, on } = q; const o = on(0.5), V = -89 * (1 - Math.exp(-Math.max(0, at(2)) / 3)), CH = [150, 330]; film(g, K, 50, 520, 312, o > .01 ? CH : []); fade(g, o * 3, () => CH.forEach(x => channel(g, K, x, 312, o, 0)));
            for (let i = 0; i < 28; i++) fade(g, 1, () => ion(g, K, 78 + (i % 10 + .5 + .6 * (rnd(i, 3) - .5)) * 43 + 5 * Math.sin(t * 1.3 + i * 2), 372 + (Math.floor(i / 10) + .5) * 44 + 4 * Math.cos(t * 1.1 + i), 0));
            const pull = -V / 89; fade(g, on(1), () => { CH.forEach(x => { through(g, K, x, 312, 0, 1, t + x, 3); through(g, K, x + 2, 312, 0, pull, -t * .97 + 7 + x, 3); }); }); const out = [[90, 150], [210, 170], [260, 140], [400, 165], [470, 145]]; out.forEach(([x, y], i) => fade(g, ease(at(1.5 + i * .6)), () => ion(g, K, x + 5 * Math.sin(t + i), y, 0)));
            fade(g, on(3), () => { for (let i = 0; i < 9; i++) fade(g, cl(pull * 1.15 - i / 12) * 4, () => { K.line(g, 74 + i * 53, 349, 86 + i * 53, 349, C.gold, 4); K.line(g, 74 + i * 53, 274, 86 + i * 53, 274, C.gold, 4); K.line(g, 80 + i * 53, 268, 80 + i * 53, 280, C.gold, 4); }); });
            fade(g, on(1.5), () => K.arrow(g, 575, 312, 575, 246, C.blue, 9, 1, 22)); fade(g, on(4.3) * (pull > .05), () => K.arrow(g, 615, 316, 615, 316 + 66 * pull, C.gold, 9, 1, 22));
            fade(g, on(3), () => { K.line(g, 820, 200, 820, 200 - V * 2.6, C.gold, 12); q.say(`${V < -.5 ? '−' : ''}${Math.round(-V)} mV`, 846, cl(200 - V * 2.6, 200, 431), C.gold, 22, 'left'); });
          }),
        { k: 'eq', h: 'Nernst: where the two pushes balance', lines: ['\\underbrace{RT\\ln\\frac{[\\text{out}]}{[\\text{in}]}}_{\\text{crowding}} = \\underbrace{zF\\,E}_{\\text{voltage}}', 'E = \\frac{RT}{zF}\\ln\\frac{[\\text{out}]}{[\\text{in}]}', 'E = \\frac{61.5\\,\\text{mV}}{z}\\,\\log_{10}\\frac{[\\text{out}]}{[\\text{in}]}'], box: 2, at: [0.5, 2, 3], note: 'At $37^{\\circ}\\text{C}$. $E$ is always inside minus outside; $z$ is the charge of the ion.',
          n: "Put that into symbols. The crowding pushes with R T times the log of outside over inside. The voltage pushes with z F times E. Set them equal and solve for E. At body temperature the constants shrink to one number: sixty one point five millivolts for each factor of ten." },
        { k: 'calc', h: 'What does each ion want?', q: 'Outside and inside, in millimol per litre: K$^+$ $5$ and $140$, Na$^+$ $145$ and $12$, Ca$^{2+}$ $1.5$ and $0.0001$. Find $E$ for each.',
          qn: 'Potassium: five outside, a hundred and forty inside. Sodium: a hundred and forty five outside, twelve inside. Calcium, with charge two: one point five outside, and one ten thousandth inside. At which voltage is each one content?',
          fig: [...scale(740, Y1, [-100, -50, 0, 50, 100], { hi: 145, lo: -100 }), S(0, L(740, Y1(-89), 790, Y1(-89), 'blue', 6)), S(0, T(802, Y1(-89), 'K$^+$', 0, 'blue', 24)), S(1, L(740, Y1(66.6), 790, Y1(66.6), 'rose', 6)), S(1, T(802, Y1(66.6), 'Na$^+$', 0, 'rose', 24)), S(2, L(740, Y1(128), 790, Y1(128), 'violet', 6)), S(2, T(802, Y1(128), 'Ca$^{2+}$', 0, 'violet', 24))],
          steps: [
            { s: 'K$^+$: $61.5\\log\\dfrac{5}{140} = -89\\,\\text{mV}$', why: 'less outside: a negative log', n: 'Five over a hundred and forty is less than one, so the log is negative. Minus eighty nine.' },
            { s: 'Na$^+$: $61.5\\log\\dfrac{145}{12} = +67\\,\\text{mV}$', why: 'more outside: positive', n: 'Sodium: plus sixty seven. So sodium wants the inside positive.' },
            { s: 'Ca$^{2+}$: $\\dfrac{61.5}{2}\\log 15\\,000 = +128\\,\\text{mV}$', why: 'charge $2$: halve it', n: 'Calcium carries two charges, so halve the sixty one point five. The ratio is fifteen thousand, and still it only gives plus a hundred and twenty eight.' } ] },
        fx('How many have to leave?',
          "Does the cell have to empty itself for this? Let's count. Here are fifty thousand potassium ions. To change the voltage of a small round cell by a hundred millivolts, one of them has to leave. One. The film is so thin that a few charges make a huge field: fourteen million volts per metre. So the voltage jumps, and the salt water hardly notices.",
          [T(480, 500, '50 000 ions, and 1 leaves', 4, 'gold', 24, 'c')],
          (g, q) => { const { K, C, on, at } = q; crowd(g, cl(at(2) / 2.2)); const k = on(3, 1.6), x = mix(640, 690, k), y = mix(290, 300, k); fade(g, k * 3, () => { K.dot(g, x, y, mix(3, 21, k), C.gold); K.ring && 0; g.strokeStyle = C.bg0; g.lineWidth = 7; g.beginPath(); g.arc(x, y, mix(3, 24, k), 0, TAU); g.stroke(); g.strokeStyle = C.gold2; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, mix(3, 30, k) + 3 * Math.sin(q.t * 3) * k, 0, TAU); g.stroke(); }); }),
        { k: 'q', q: 'An ion with charge $+1$: $10$ outside, $100$ inside. At $37^{\\circ}\\text{C}$ its $E$ is', qn: 'An ion with one plus charge: ten outside, a hundred inside. What is its voltage E?',
          o: ['$+61.5\\,\\text{mV}$', '$-61.5\\,\\text{mV}$', '$-141.6\\,\\text{mV}$', '$-30.8\\,\\text{mV}$'], c: 1, a: '$E = 61.5\\log\\tfrac1{10} = -61.5\\,\\text{mV}$',
          fig: [{ t: 'rect', x: 600, y: 180, w: 310, h: 110, col: 'dim' }, { t: 'rect', x: 600, y: 290, w: 310, h: 150, col: 'lime', fill: FAT }, T(755, 235, '10 outside', undefined, 'ink', 24, 'c'), T(755, 365, '100 inside', undefined, 'ink', 24, 'c')],
          w: ['The ratio is out over in: $\\tfrac1{10}$, and its log is $-1$', 'Plus: you put inside on top', '$-141.6$: natural log with the $61.5$, which is made for $\\log_{10}$', '$-30.8$: halved, as for an ion with charge $2$'],
          an: "Minus sixty one point five. One tenth has the log minus one. With a plus sign you've turned the fraction over. Minus a hundred and forty two? You pressed the natural log. A quick check: a plus ion crowded inside goes out, and leaves the inside negative." },
      ] },

      { t: 'A tug of war', sub: 'When several doors are open', s: [
        fx('Whoever has more doors open, wins',
          "So potassium wants minus eighty nine, and sodium wants plus sixty seven. Who gets their way? Whoever has more channels open. At rest it's about seven potassium channels for each sodium channel, so the voltage sits near minus seventy. That's the resting voltage. Now open sodium channels, lots of them, until there are twenty for each potassium one. The marker flies across to plus sixty. You've only changed which doors are open.",
          [L(130, 300, 830, 300, 'axis', 3, 0), T(130, 262, '$-89$', 0, 'blue', 25, 'c'), T(830, 262, '$+67$', 0, 'rose', 25, 'c'), T(130, 226, 'potassium', 0, 'blue', 21, 'c'), T(830, 226, 'sodium', 0, 'rose', 21, 'c'), L(529.4, 290, 529.4, 310, 'axis', 2, 0), T(529.4, 328, '0', 0, 'dim', 18, 'c'), T(130, 500, '7 open', 3, 'blue', 21, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = v => 130 + (v + 89) / 156 * 700, n = Math.exp(Math.log(140) * ease(at(5) / 4.5)), V = (7 * -89 + n * 67) / (7 + n), x = X(at(5) < 0 ? mix(-12, -69.5, on(3, 1.8)) : V);
            const man = (x, y, c, s) => { K.dot(g, x, y - 7 * s, 5 * s, c); g.fillStyle = c; g.beginPath(); g.moveTo(x - 7 * s, y + 11 * s); g.quadraticCurveTo(x - 7 * s, y - 1 * s, x, y - 1 * s); g.quadraticCurveTo(x + 7 * s, y - 1 * s, x + 7 * s, y + 11 * s); g.fill(); };
            fade(g, on(3), () => { for (let i = 0; i < 7; i++) man(82 + (i % 4) * 32 + (i > 3 ? 16 : 0), 380 + Math.floor(i / 4) * 46, C.blue, 1.35); const m = Math.round(n); for (let i = 0; i < m; i++) man(m === 1 ? 830 : 620 + (i % 20) * 15.5, m === 1 ? 380 : 352 + Math.floor(i / 20) * 19, C.rose, mix(1.35, .6, cl((n - 1) / 12))); q.say(`${m} open`, 830, 500, C.rose, 21); });
            const pk = 7 / (7 + n); K.line(g, 130, 300, x, 300, C.blue, 3 + 9 * pk); K.line(g, x, 300, 830, 300, C.rose, 3 + 9 * (1 - pk)); K.dot(g, x, 300, 17, C.gold); K.dot(g, x, 300, 8, '#0a1914'); if (at(4) > 0) q.say(`${V < 0 ? '−' : '+'}${Math.abs(V).toFixed(0)} mV`, x, 168, C.gold, 30);
          }),
        { k: 'eq', h: 'The voltage is a weighted mean', lines: ['I_x = g_x\\,(V - E_x)', 'g_K(V-E_K) + g_{Na}(V-E_{Na}) = 0', 'V = \\frac{g_K E_K + g_{Na}E_{Na}}{g_K+g_{Na}}'], box: 2, at: [0, 2, 3], note: '$g$: the conductance, how many channels of a kind are open. More ions, more terms.',
          n: "Here's the sum behind it. Each ion carries a current: its conductance, g, times how far the voltage is from what it wants. At rest the currents add to zero. Solve for V, and it's a mean: each ion's wish, weighted by how many of its doors are open." },
        { k: 'calc', h: 'Rest, and then the flood', q: 'Take $E_K = -89$ and $E_{Na} = +67\\,\\text{mV}$. Find $V$ for $g_K : g_{Na} = 7:1$. Then the sodium conductance grows $140$ times. Find $V$ again. Why not $+67$?',
          qn: 'Potassium wants minus eighty nine, sodium plus sixty seven. Find the voltage when potassium has seven channels open for each one of sodium. Then sodium opens a hundred and forty times as many. Find it again. Why is it not sixty seven?',
          fig: [...scale(740, Y1, [-89, 0, 67], { hi: 95, lo: -100 }), S(0, { t: 'circle', x: 740, y: Y1(-69.5), r: 11, col: 'gold', fill: 'gold' }), S(0, T(766, Y1(-69.5), '$-69.5$', 0, 'gold', 23)), S(1, A(740, Y1(-60), 740, Y1(48), 'gold', 6, 0, { hs: 17 })), S(1, { t: 'circle', x: 740, y: Y1(59.6), r: 11, col: 'gold2', fill: 'gold2' }), S(1, T(766, Y1(59.6) + 9, '$+59.6$', 0, 'gold2', 23))],
          steps: [
            { s: '$V = \\dfrac{7(-89) + 1(67)}{8} = -69.5\\,\\text{mV}$', why: 'divide by all eight', n: 'Seven times minus eighty nine, plus sixty seven, over eight. Minus sixty nine point five.' },
            { s: '$V = \\dfrac{7(-89) + 140(67)}{147} = +59.6\\,\\text{mV}$', why: 'potassium has not changed', n: 'Now a hundred and forty times sixty seven, and potassium as before, over a hundred and forty seven. Plus sixty. The inside has turned positive.' },
            { s: 'K$^+$ still pulls: $\\dfrac{7}{147}\\times156 = 7.4\\,\\text{mV}$ short', why: '$156 = 67 + 89$', n: 'And why not sixty seven? Seven potassium doors are still open, and they hold it back by seven millivolts.' } ] },
        { k: 'q', q: 'The kidneys fail, and potassium in the blood doubles, from $4$ to $8$. What happens to $E_K$ of the heart cells?', qn: 'The kidneys fail, and the potassium in the blood doubles, from four to eight. What happens to the potassium voltage of the heart cells?',
          o: ['it doubles', 'it falls by $18.5\\,\\text{mV}$', 'it rises by $18.5\\,\\text{mV}$', 'nothing: the inside is unchanged'], c: 2, a: 'It rises by $61.5\\log 2 = 18.5\\,\\text{mV}$',
          fig: [...scale(740, Y1, [-100, -50, 0], { hi: 30, lo: -100 }), L(740, Y1(-95), 790, Y1(-95), 'blue', 6), T(806, Y1(-95), 'before', undefined, 'blue', 21), T(806, Y1(-55), 'after: ?', undefined, 'gold', 21)],
          w: ['Doubling the ratio adds $\\log 2 = 0.30$: a fixed step up', 'Blood is outside, so the fraction grows and $E_K$ goes up', 'It is the ratio that counts, not the inside alone'],
          an: "Up, by eighteen and a half. Doubling the ratio doesn't double the voltage, it adds a fixed step. That sounds harmless. But the heart cells now sit close to firing, and soon they can't recover between beats. The heart stops. That's why hospitals lock potassium chloride away." },
        { k: 'tip', warn: true, h: 'The pump is the charger', wrong: 'The pump makes the voltage of the nerve.', strikeAt: 1, p: 'Mostly the open K$^+$ channels make it. The pump, $3$ Na$^+$ out and $2$ K$^+$ in for each ATP, keeps the store full. Poison it, and a thick nerve still fires $100\\,000$ times.',
          n: "People write that the pump makes the voltage. Mostly, open potassium channels do. The pump is the charger. Poison the pump of a thick squid nerve, and it still fires a hundred thousand times. But charging costs. Your brain runs on about twenty watts, and up to half of that goes into these pumps." },
      ] },

      { t: 'The spark', sub: 'All or nothing', s: [
        fx('Four pushes',
          "Now give the nerve a small push. The voltage goes up a little, and sinks back. A bigger push: the same. Now one that just gets past a threshold, near minus fifty five. And bang. It shoots up to about plus forty, and comes down again, all in two milliseconds. And twice that push? The same spike. Not twice as high, just a moment earlier. All or nothing.",
          [L(100, 216 + 0, 100, 440, 'axis', 2.4, 0), ...[[40, '+40'], [0, '0'], [-55, '−55'], [-70, '−70']].map(([v, s]) => T(90, v === -70 ? 378 + 9 : v === -55 ? 351 : 254 - v * 1.77, s, 0, 'dim', 18, 'r')), L(100, 351.4, 900, 351.4, 'red', 2, 3, { dash: [8, 8] }), T(900, 332, 'threshold', 3, 'red', 19, 'r'), T(70, 132, 'mV', 0, 'dim', 18, 'c'), T(66, 462, 'push', 0, 'dim', 19, 'c'), T(600, 132, 'about 2 ms', 5, 'dim', 19, 'c')],
          (g, q) => {
            const { K, C, at } = q, Y = v => 254 - v * 1.77; K.line(g, 100, 150, 100, 400, C.axis, 2.4); [[0, .35, 1], [2, .7, 2], [3, 1, 3], [6, 2, 4]].forEach(([k, s], i) => { const x0 = 115 + i * 198, a = at(k); if (a < 0) return; const T1 = cl(a * (i === 2 ? 1.6 : 2.2), 0, 7), X = s => x0 + s * 26; g.fillStyle = C.violet; g.fillRect(X(1), 492 - s * 30, 13, s * 30 * cl(a * 3)); trace(g, PUSH[i], X, Y, .2, Math.max(.21, T1), i > 1 ? C.gold : C.ink, 4); K.dot(g, X(Math.max(.2, T1)), Y(at2(PUSH[i], T1)), 7, C.gold2); K.line(g, x0, 493, x0 + 180, 493, C.axis, 2); });
            function at2(R, s) { return R[Math.round(cl(s / DT, 40, R.length - 1))][0]; }
          }),
        fx('Four acts',
          "Slow it down ten thousand times, and watch the doors. Act one: past the threshold, the sodium gates swing open. Sodium rushes in, the voltage rises, and that opens even more gates. Nothing can stop it. Act two: half a millisecond later every gate gets a plug, from the inside. Act three: the potassium gates are slower, and only now do they open. Potassium goes out, and the voltage falls, even below rest. Act four: the plugs come out. Before that, this piece can't fire again.",
          [T(60, 118, 'outside', 0, 'dim', 19), T(530, 512, 'inside', 0, 'dim', 19, 'r'), T(170, 150, 'sodium gate', 1, 'rose', 20, 'c'), T(400, 150, 'potassium gate', 1, 'blue', 20, 'c'), T(266, 412, 'plug', 4, 'violet', 20), L(600, 130, 600, 440, 'axis', 2, 0), T(590, 177, '+40', 0, 'dim', 18, 'r'), T(590, 353, '−55', 0, 'dim', 18, 'r'), T(590, 385, '−70', 0, 'dim', 18, 'r'), T(615, 118, 'mV', 0, 'dim', 18), L(600, 351, 905, 351, 'red', 2, 0, { dash: [7, 8] }), T(905, 474, 'about 3 ms in all', 0, 'dim', 18, 'r'),
            T(640, 288, '1', 1, 'rose', 26, 'c'), T(692, 142, '2', 4, 'violet', 26, 'c'), T(756, 262, '3', 5, 'blue', 26, 'c'), T(820, 434, '4', 7, 'gold', 26, 'c')],
          (g, q) => {
            const { K, C, t, at } = q, U = k => t - at(k), s = keys(t, [[U(0), .9], [U(1), 1.35], [U(1.6), 1.8], [U(2), 1.97], [U(3.6), 2.14], [U(4), 2.2], [U(5), 2.36], [U(6), 2.5], [U(7), 3.6], [U(7) + 5, 5.3]]), R = ONE, V = at0(s, 0), m = cl((at0(s, 1) - .1) * 1.9), h = at0(s, 3), n = cl(at0(s, 2) ** 4 * 2.2 - .03), plug = cl((.5 - h) / .3), Y = v => 254 - v * 1.77 - 6, X = s => 600 + (s - .9) * 66;
            function at0(s, j) { return R[Math.round(cl(s / DT, 0, R.length - 1))][j]; }
            film(g, K, 50, 530, 310, [170, 400]); channel(g, K, 170, 310, m, 1, plug); channel(g, K, 400, 310, n, 0); through(g, K, 170, 310, 1, cl(m * (1 - plug) * 1.6), t); through(g, K, 400, 310, 0, cl(n * 1.3), t);
            [[80, 190], [110, 235], [240, 200], [290, 240], [300, 180], [480, 230], [500, 185], [330, 215]].forEach(([x, y], i) => ion(g, K, x + 4 * Math.sin(t + i), y, 1, 8)); [[80, 400], [110, 450], [200, 470], [300, 460], [340, 400], [460, 405], [490, 460], [350, 470]].forEach(([x, y], i) => ion(g, K, x + 4 * Math.cos(t + i), y, 0, 8));
            const plus = V > 0; for (let i = 0; i < 9; i++) q.say(plus ? '+' : '−', 78 + i * 54, 352, C.gold, 22); trace(g, R, X, Y, .9, s, C.gold, 4.4); K.dot(g, X(s), Y(V), 9, C.gold2);
          }),
        { k: 'tip', more: true, h: 'Four gates, guessed from a curve', p: 'Hodgkin and Huxley, 1952: the K$^+$ current goes with $n^4$, as if four gates must all be open. From $n = 0.32$ at rest to $0.90$: $\\dfrac{0.90^4}{0.32^4} = 63$ times the current. Fifty years later X-rays showed the channel: four equal parts.',
          n: "Hodgkin and Huxley worked this out in nineteen fifty two, on a giant nerve of the squid, before anybody knew that channels exist. To fit their curves for potassium they needed a fourth power, as if four gates all had to be open. Fifty years later X-rays showed the channel. It has four equal parts." },
        fx('How a nerve says: loud',
          "If every spike is the same, how does a nerve say loud? It sends more of them. A touch on the skin gives about ten a second. A prick, about eighty. And the limit? After each spike it needs two milliseconds before it's ready. So five hundred a second, at most. In a tenth of a second the brain can count anything from none to fifty. For finer levels you need more fibres.",
          [T(60, 160, 'touch', 2, 'lime', 23), T(60, 186, '10 a second', 2, 'dim', 18), T(60, 280, 'prick', 3, 'rose', 23), T(60, 306, '80 a second', 3, 'dim', 18), T(60, 400, 'the limit', 5, 'violet', 23), T(60, 426, '500 a second', 5, 'dim', 18), { t: 'brace', x1: 210, y1: 470, x2: 910, y2: 470, at: 2 }, T(560, 494, 'one tenth of a second', 2, 'dim', 19, 'c')],
          (g, q) => {
            const { K, C, t, on, at } = q; [[2, 10, 190, C.lime], [3, 80, 310, C.rose], [5, 500, 430, C.violet]].forEach(([k, f, y, c]) => fade(g, on(k), () => { K.line(g, 210, y, 910, y, C.axis, 2); const s0 = Math.max(0, at(k)) * .02, per = 7000 / f; g.save(); g.beginPath(); g.rect(208, 80, 704, 420); g.clip(); for (let i = -1; i * per < 700 + per; i++) { const x = 210 + i * per + fr(s0 * f) * per; K.line(g, x, y, x, y - 72, c, f > 100 ? 4 : 5); } g.restore(); }));
          }),
        { k: 'q', q: 'You press twice as hard on the skin. What changes in the nerve fibre?', qn: 'You press twice as hard on the skin. What changes in the nerve fibre?', o: ['each impulse is twice as high', 'the impulses run twice as fast', 'more impulses in each second', 'nothing'], c: 2, a: 'More impulses in each second',
          fig: [T(600, 200, 'light', undefined, 'dim', 20), T(600, 320, 'hard: ?', undefined, 'dim', 20), L(600, 280, 910, 280, 'axis', 2), L(600, 400, 910, 400, 'axis', 2), ...[640, 760, 880].map(x => L(x, 280, x, 225, 'gold', 5))],
          w: ['The height is set by $E_{Na}$ and the doors, not by the push', 'The speed is set by the fibre: its thickness and its wrapping', 'So loudness is a count: the same spikes, closer together'],
          an: "More of them. The push only decides whether the nerve fires, and how soon again. The height comes from the sodium, and the speed from the fibre." },
      ] },

      { t: 'A fuse that lays itself again', sub: 'Why nothing fades', s: [
        { k: 'draw', h: 'First, how a plain voltage dies', n: "Why does a plain voltage fade? A nerve fibre is a leaky garden hose. Some of the current runs along inside, and some leaks out through the wall. So it falls by the same share on each stretch: an exponential. For a thin branch the length constant, lambda, is zero point eight millimetres. After one millimetre, twenty nine percent is left.",
          items: [{ t: 'graph', x: 110, y: 150, w: 470, h: 310, xr: [0, 4], yr: [0, 1.05], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], yt: [[.5, '0.5'], [1, '1']], fns: [{ f: 'exp(-x/0.8165)', col: 'gold', w: 4 }], trace: { f: 0, x: '4*(t/6-floor(t/6))' }, at: 3, dur: 2 }, T(126, 126, 'share of the voltage left', 3, 'dim', 19), T(580, 498, 'mm along the fibre', 3, 'dim', 19, 'r'), T(262, 322, '$29\\%$ after $1\\,\\text{mm}$', 5, 'gold', 22), { t: 'circle', x: 227.5, y: 373, r: 8, col: 'gold2', fill: 'gold2', at: 5 },
            T(760, 200, '$V = V_0\\,e^{-x/\\lambda}$', 3, 'ink', 28, 'c'), T(760, 270, '$\\lambda = 0.82\\,\\text{mm}$', 4, 'lime', 25, 'c'), { t: 'path', pts: [[630, 360], [900, 360]], col: 'lime', w: 4, at: 1 }, { t: 'path', pts: [[630, 410], [900, 410]], col: 'lime', w: 4, at: 1 }, ...[670, 720, 770, 820, 870].flatMap((x, i) => [A(x, 412, x, 446 - 4 * i, 'rose', 5 - i * .8, 2 + .1 * i, { hs: 11 }), A(x - 28, 385, x + 8, 385, 'gold', 9 - i * 1.7, 2, { hs: 14 - i })]), T(765, 474, 'it leaks', 2, 'rose', 20, 'c')] },
        fx('Each piece lights the next',
          "An impulse is different. It's a fire on a fuse. Here sodium rushes in. Some of that charge runs ahead inside the fibre, lifts the next piece past the threshold, and its own gates open. So each piece makes the full spike again, from its own sodium. That's why nothing fades. And it can't turn back, since the gates behind are still plugged.",
          [T(70, 130, 'voltage', 0, 'gold', 20), T(905, 274, '−70', 0, 'dim', 18, 'r'), { t: 'rect', x: 620, y: 118, w: 26, h: 16, col: 'violet', fill: 'rgba(201,180,255,.5)', at: 6 }, T(656, 126, 'plugged: cannot fire', 6, 'violet', 19)],
          (g, q) => {
            const { K, C, t, on } = q, x0 = mix(30, 990, fr(t / 6.4 + .1)), v = 100, s = x => (x0 - x) / v, Y = V => 290 - (V + 70) * 1.15; K.line(g, 50, 290, 910, 290, C.axis, 1.8, [6, 7]); g.save(); g.beginPath(); g.rect(48, 100, 866, 420); g.clip();
            fade(g, on(6), () => { g.fillStyle = 'rgba(201,180,255,.28)'; g.fillRect(x0 - 330, 352, 300, 116); });
            g.strokeStyle = C.gold; g.lineWidth = 4.4; g.lineJoin = 'round'; g.beginPath(); for (let x = 50; x <= 912; x += 3) { const y = Y(WAVE(s(x))); x > 50 ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
            [340, 480].forEach(y => { g.fillStyle = FAT; g.fillRect(50, y - 9, 862, 18); for (let x = 58; x < 912; x += 13) { K.dot(g, x, y - 8, 3.6, C.lime); K.dot(g, x, y + 8, 3.6, C.lime); } });
            for (let i = 0; i < 24; i++) { const x = 68 + i * 36.5, V = WAVE(s(x)); q.say(V > -20 ? '+' : '−', x, 372, V > -20 ? C.gold : C.dim, 24); q.say(V > -20 ? '+' : '−', x, 450, V > -20 ? C.gold : C.dim, 24); }
            for (let i = -2; i < 3; i++) { const x = x0 - 24 + i * 13, a = .5 + .5 * Math.sin(t * 9 + i); K.arrow(g, x, 308 + 6 * a, x, 352, C.rose, 4, 1, 12); K.arrow(g, x, 512 - 6 * a, x, 468, C.rose, 4, 1, 12); } fade(g, on(3), () => K.arrow(g, x0 + 50, 411, x0 + 128, 411, C.gold2, 7, 1, 19)); g.restore();
          }),
        { k: 'q', q: 'In the laboratory you start an impulse in the middle of a fibre. It runs', qn: 'In the laboratory you start an impulse in the middle of a fibre. Where does it run?', o: ['only towards the end', 'only back to the cell', 'both ways', 'nowhere'], c: 2, a: 'Both ways',
          fig: [{ t: 'rect', x: 600, y: 285, w: 310, h: 46, col: 'lime', fill: FAT }, { t: 'circle', x: 755, y: 308, r: 12, col: 'gold', fill: 'gold' }, A(755, 215, 755, 280, 'violet', 5), T(755, 192, 'start here', undefined, 'violet', 20, 'c'), T(600, 360, 'cell', undefined, 'dim', 19), T(910, 360, 'end', undefined, 'dim', 19, 'r')],
          w: ['Nothing is plugged yet on either side, so both neighbours light', 'In your body it starts at one end, and behind it all is plugged', 'The fibre is no one-way street: only the traffic is'],
          an: "Both ways, like a fuse lit in the middle. There's nothing plugged on either side yet. In the body it goes one way only because it always starts at the same end." },
      ] },

      { t: 'Two ways to be fast', sub: 'Thick, or wrapped', s: [
        fx('Ow. And then, the other one',
          "You stub your toe. It's a metre from your spine, and three kinds of fibre set off at once. Touch: sixty metres a second. Sharp pain: fifteen. Slow pain: one. Touch is there first. Then comes the sharp one: ow! And now wait for it. The dull, burning one takes a whole second. Rubbing helps, because the fast touch fibres shut a gate in the spine for the slow ones.",
          [T(70, 128, 'toe', 1, 'dim', 20), T(800, 128, 'spine, 1 m', 1, 'dim', 20, 'c'), T(70, 166, 'touch, 60 m/s', 2, 'lime', 20), T(70, 266, 'sharp pain, 15 m/s', 3, 'rose', 20), T(70, 366, 'slow pain, 1 m/s', 4, 'violet', 20), L(800, 148, 800, 440, 'axis', 3, 1)],
          (g, q) => {
            const { K, C, t, at, on } = q, a = at(5), ms = keys(t, [[t - a, 0], [t - a + 2.4, 17], [t - at(6) + .2, 30], [t - at(6) + 1.6, 67], [t - at(7), 80], [t - at(8) + 4, 1000]]); [[196, 60, C.lime, 9, 2, '17 ms'], [296, 15, C.rose, 5, 3, '67 ms'], [396, 1, C.violet, 3, 4, '1 s']].forEach(([y, v, c, w, k, s]) => fade(g, on(k), () => { K.line(g, 70, y, 800, y, 'rgba(228,238,178,.3)', w + 5); const u = cl(ms * v / 1000); K.line(g, 70, y, mix(70, 800, u), y, c, w); K.dot(g, mix(70, 800, u), y, 12, c); if (u >= 1) q.say(s, 826, y, c, 25, 'left'); }));
            fade(g, on(5), () => q.say(`${Math.round(ms)} ms`, 435, 478, C.gold, 34));
          }),
        fx('Jumping from gap to gap',
          "So how does a fibre get fast? One way: be thick. The squid's is half a millimetre, and does twenty five metres a second. But the speed only grows with the square root of the thickness. Backboned animals found a better way. They wrap the fibre in fat, called myelin, and leave a small gap every millimetre. Only the gaps make a new spike, so the message jumps, and its speed grows with the thickness itself.",
          [T(60, 128, 'bare: $v \\propto \\sqrt d$', 1, 'ink', 22), T(60, 298, 'wrapped: $v \\propto d$', 4, 'lime', 22), T(900, 298, 'about $6\\,\\text{m/s}$ for each $\\mu\\text{m}$', 6, 'gold', 21, 'r'), T(900, 128, 'squid: $0.5\\,\\text{mm}$, $25\\,\\text{m/s}$', 2, 'gold', 21, 'r'), T(480, 496, 'myelin, with a gap each millimetre', 5, 'dim', 19, 'c')],
          (g, q) => {
            const { K, C, t, on } = q; fade(g, on(.6), () => { g.fillStyle = FAT; g.fillRect(50, 176, 860, 62); K.line(g, 50, 176, 910, 176, C.lime, 3); K.line(g, 50, 238, 910, 238, C.lime, 3); const x = mix(40, 930, fr(t / 12)); g.save(); g.beginPath(); g.rect(50, 170, 860, 76); g.clip(); for (let i = 0; i < 26; i++) { g.globalAlpha = .9 * (1 - i / 26); g.fillStyle = C.gold; g.fillRect(x - i * 4, 180, 4.4, 54); } g.restore(); });
            fade(g, on(4), () => { K.line(g, 50, 394, 910, 394, 'rgba(228,238,178,.35)', 26); const n = 7, w = 860 / n, f = fr(t / 2.1) * (n + 1), j = Math.floor(f), k = f - j; for (let i = 0; i < n; i++) { const x = 50 + i * w + 9; g.fillStyle = '#c9cf9a'; g.strokeStyle = '#8f9a66'; g.lineWidth = 2; g.beginPath(); if (g.roundRect) g.roundRect(x, 352, w - 18, 84, 26); else g.rect(x, 352, w - 18, 84); g.fill(); g.stroke(); [366, 380, 408, 422].forEach(y => K.line(g, x + 14, y, x + w - 32, y, 'rgba(90,100,60,.45)', 2)); } for (let i = 0; i <= n; i++) { const x = 50 + i * w, a = i === j ? 1 : i === j - 1 ? 1 - k : 0; if (a > 0) { K.dot(g, x, 394, 30, `rgba(245,220,162,${.35 * a})`); K.dot(g, x, 394, 13, `rgba(245,220,162,${a})`); } } if (k > .35 && j < n) K.arrow(g, 50 + j * w + 22, 394, 50 + j * w + 22 + (w - 46) * ease((k - .35) / .6), 394, C.gold, 7, 1, 18); });
          }),
        { k: 'calc', h: 'What the fat saves', q: 'A wrapped fibre $12\\,\\mu\\text{m}$ thick makes $6\\,\\text{m/s}$ per $\\mu\\text{m}$. A bare one follows $v = 25\\sqrt{d/500}$, $d$ in $\\mu\\text{m}$. How thick must a bare fibre be for the same speed?',
          qn: 'A wrapped fibre is twelve micrometres thick, and makes six metres a second for each micrometre. A bare one makes twenty five times the square root of d over five hundred, as the squid does. How thick must a bare fibre be to keep up?',
          fig: [S(1, { t: 'circle', x: 742, y: 290, r: 150, col: 'rose', fill: 'rgba(246,165,138,.22)', w: 3 }), { t: 'circle', x: 742, y: 290, r: .75, col: 'lime', fill: 'lime', w: 1 }, A(800, 212, 748, 284, 'lime', 2.4, undefined, { hs: 10 }), T(806, 196, 'wrapped', undefined, 'lime', 20, 'c'), S(1, T(742, 466, 'bare: $4.1\\,\\text{mm}$', 0, 'rose', 22, 'c'))],
          steps: [
            { s: '$v = 6\\times12 = 72\\,\\text{m/s}$', why: 'wrapped: $v \\propto d$', n: 'Six times twelve: seventy two metres a second.' },
            { s: '$d = 500\\left(\\dfrac{72}{25}\\right)^2 = 4150\\,\\mu\\text{m}$', why: 'undo the root: square it', n: 'For the bare one, turn the formula round. Seventy two over twenty five, squared, times five hundred. That is four millimetres, for one fibre! On the right is the wrapped one, to scale. Yes, that dot.' },
            { s: 'Area: $\\left(\\dfrac{4150}{12}\\right)^2 \\approx 120\\,000$ times', why: 'area goes with $d^2$', n: 'A hundred and twenty thousand times the area. A nerve of a million such fibres would be four metres across.' } ] },
        { k: 'q', q: 'You touch a nerve $3\\,\\text{cm}$ from a muscle, then $9\\,\\text{cm}$ away. The second twitch comes $1.5\\,\\text{ms}$ later than the first. How fast is the nerve?', qn: 'You touch a nerve three centimetres from a muscle, and then nine centimetres away. The second twitch comes one and a half milliseconds later than the first. How fast is the nerve?',
          o: ['$20\\,\\text{m/s}$', '$40\\,\\text{m/s}$', '$60\\,\\text{m/s}$', '$80\\,\\text{m/s}$'], c: 1, a: '$v = \\dfrac{0.06\\,\\text{m}}{0.0015\\,\\text{s}} = 40\\,\\text{m/s}$',
          fig: [{ t: 'art', x: 620, y: 300, paths: [{ d: 'M-36 0C-30 -40 30 -40 40 0C30 40 -30 40 -36 0Z', fill: '#9a4a3c', col: '#f6a58a', w: 3 }] }, L(660, 300, 905, 300, 'gold', 6), A(728, 230, 728, 290, 'ink', 4), A(864, 230, 864, 290, 'ink', 4), T(728, 210, '$3\\,\\text{cm}$', undefined, 'ink', 20, 'c'), T(864, 210, '$9\\,\\text{cm}$', undefined, 'ink', 20, 'c'), T(620, 364, 'muscle', undefined, 'rose', 20, 'c'), { t: 'brace', x1: 728, y1: 340, x2: 864, y2: 340 }, T(796, 366, '$6\\,\\text{cm}$', undefined, 'gold', 21, 'c')],
          w: ['The extra way is $9 - 3 = 6\\,\\text{cm}$, in $1.5\\,\\text{ms}$', '$60$ uses all $9\\,\\text{cm}$, $20$ only the $3\\,\\text{cm}$, $80$ adds them', 'Two places, so that the delay in the muscle cancels'],
          an: "Forty. Only the extra six centimetres count. Whatever time the muscle wastes, it wastes twice, so it cancels. Hermann Helmholtz did this with a frog, and got twenty seven metres a second. His teacher had said that nobody would ever measure it." },
      ] },

      { t: 'Poison', sub: 'Which door, and which act?', s: [
        fx('Three ways to break a spike',
          "Now you can read a poison. Here is a healthy spike. The pufferfish plugs the sodium channels from outside. What's missing? Act one. So no spike at all: numb lips, then weak muscles, then no breath. Next, a drug that keeps potassium channels shut. The spike goes up, but it can hardly come down. And some scorpions stop the plugs. The voltage goes up, and stays.",
          [T(100, 132, 'healthy', 1, 'gold', 21), T(100, 342, 'potassium gates shut', 6, 'blue', 21), T(530, 132, 'sodium gates blocked', 2, 'rose', 21), T(530, 342, 'no plugs', 8, 'violet', 21), ...[[100, 150], [530, 150], [100, 360], [530, 360]].flatMap(([x, y], i) => [L(x, y, x, y + 138, 'axis', 2, [1, 2, 6, 8][i]), T(x - 10, y + 128, '−70', [1, 2, 6, 8][i], 'dim', 17, 'r'), T(x - 10, y + 15, '+40', [1, 2, 6, 8][i], 'dim', 17, 'r')]), T(900, 508, '7 ms', 8, 'dim', 18, 'r'), T(470, 508, '7 ms', 6, 'dim', 18, 'r')],
          (g, q) => { const { K, C, at } = q; [['ok', 100, 150, 1, C.gold], ['na', 530, 150, 2, C.rose], ['k', 100, 360, 6, C.blue], ['plug', 530, 360, 8, C.violet]].forEach(([k, x0, y0, s, c], i) => { const a = at(s + .3); if (a < 0) return; const X = s => x0 + (s - .6) * 54, Y = v => y0 + 15 + (40 - v) * 1.03, e = Math.min(7.4, .61 + a * 1.9); K.line(g, x0, y0 + 138, x0 + 370, y0 + 138, C.axis, 1.6); if (i) { g.save(); g.globalAlpha *= .3; trace(g, MIX.ok, X, Y, .6, 7.4, C.gold, 2.4); g.restore(); } trace(g, MIX[k], X, Y, .6, e, c, 4.4); K.dot(g, X(e), Y(MIX[k][Math.round(e / DT)][0]), 7, c); }); }),
        { k: 'tip', h: 'Two questions for any poison', p: 'Which channel? Which act? Na$^+$ blocked: no impulse. K$^+$ blocked: a long one. Plug missing: it does not end. Myelin lost, as in multiple sclerosis: slow, or stopped at a gap.',
          n: "So for any poison, ask two things. Which channel? And which act is missing? The dentist blocks sodium channels too, in one tooth, for two hours. And in multiple sclerosis the body attacks the myelin. Then the message comes late, or not at all." },
      ] },

      { t: 'Challenge', sub: 'A fish on a plate', s: [
        { k: 'xq', ctx: 'A wrapped fibre $10\\,\\mu\\text{m}$ thick runs $0.90\\,\\text{m}$, at $6\\,\\text{m/s}$ per $\\mu\\text{m}$. $E_K = -89$, $E_{Na} = +67\\,\\text{mV}$. Somebody has eaten pufferfish.', ctxn: 'A wrapped fibre, ten micrometres thick, runs ninety centimetres, and makes six metres a second for each micrometre. Somebody has eaten pufferfish.',
          fig: [{ t: 'art', x: 790, y: 440, s: 1.05, paths: [{ d: 'M-70 0C-64 -58 44 -62 62 -8L100 -30V34L62 14C40 58 -60 52 -70 0Z', fill: '#b99a4e', col: '#f5dca2', w: 3 }, { d: 'M-46 -38L-54 -56M-20 -48L-22 -68M8 -48L12 -68M36 -36L46 -52M-46 32L-54 50M-18 42L-20 62M12 40L16 60M40 28L50 44', col: '#f5dca2', w: 3 }, { d: 'M-48 -12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z', fill: '#0a1914', col: '#f0f4e8', w: 2 }] }],
          parts: [
            { q: 'How long does a message take, before the meal?', qn: 'How long does a message take, before the meal?', m: 2, a: ['M1 $v = 6\\times10 = 60\\,\\text{m/s}$', 'A1 $t = 0.90/60 = 0.015\\,\\text{s} = 15\\,\\text{ms}$'], an: 'Sixty metres a second. Ninety centimetres over that is fifteen milliseconds.' },
            { q: 'At one moment $g_{Na} = 9\\,g_K$. Find $V$.', qn: 'At one moment the sodium conductance is nine times that of potassium. Find the voltage.', m: 2, a: ['M1 $V = \\dfrac{1(-89) + 9(67)}{10}$', 'A1 $V = +51\\,\\text{mV}$'], an: 'Minus eighty nine, plus nine times sixty seven, over ten: plus fifty one.' },
            { q: '$10\\,\\text{nmol/l}$ of the poison closes half of the Na$^+$ channels. What share is open at $90$?', qn: 'Ten nanomoles per litre of the poison close half of the sodium channels. What share is still open at ninety?', m: 2, a: ['M1 open share $= \\dfrac{1}{1 + 90/10}$', 'A1 $= 0.10$'], an: 'One over one plus nine: a tenth.' },
            { q: 'The victim cannot move, but the mind is clear. Explain both.', qn: 'The victim cannot move, but the mind is clear. Explain both.', m: 3, a: ['B1 Too little Na$^+$ flows in: the threshold is not passed on', 'B1 So no impulse reaches the muscles', 'B1 The poison does not get from the blood into the brain'], an: "With a tenth of the sodium channels, the fire can't light the next piece, so nothing reaches the muscles. And the brain is spared, as this poison can't get in from the blood." } ] },
        { k: 'sum', p: ['Nernst: $E = \\frac{61.5}{z}\\log\\frac{[\\text{out}]}{[\\text{in}]}$, one voltage for each ion', 'The voltage is a weighted mean of what the ions want', 'Spike: Na$^+$ in, plug, K$^+$ out, plugs out. All or nothing', 'Louder means more spikes, not larger ones', 'It never fades: each piece makes it anew', 'Fast: thick ($\\sqrt d$), or wrapped in fat ($d$)'],
          n: "So, back to the hot plate. What ran up your arm wasn't a current, and nothing travelled the whole way. Sodium took one small step in, here, and then here, and then here. Each bit of nerve only told its neighbour. Next time we'll see what happens at the end of the fibre, where there's no neighbour, just a gap." },
      ] },
    ],
  });
})();
