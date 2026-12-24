/* Twistor visual lecture — Cambridge 9702 23.2: random decay, activity A = λN, half-life, exponential decay x = x₀e^(−λt). See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* 400 nuclei, each with an exponentially distributed decay time (half-life 2 s): a fixed random sample */
  const TH = 2, LAM = Math.LN2 / TH;
  const NUC = (() => { const R = rng(41), o = []; for (let i = 0; i < 400; i++) o.push(-Math.log(1 - R()) / LAM); return o; })();
  const CLICKS = (() => { const R = rng(8), o = []; let t = 0; while (t < 60) { t += -Math.log(1 - R()) / 3; o.push(t); } return o; })();   /* Poisson clicks, mean 3 per second */

  const hook = {
    say: ['Hold a Geiger counter near a radioactive source and listen. The clicks come irregularly: sometimes three close together, sometimes a long gap. Count them over ten-second intervals, and the counts jump about from one interval to the next, although the source has not changed.', ['No measurement is at fault. The fluctuations are telling us that radioactive decay is random. This lecture is about how something completely unpredictable for one nucleus becomes perfectly predictable for many.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 60, X0 = 100, W = 760, span = 10, a1 = S.at(1, 0.6);
      V.head(r, S, 'Radioactive decay · 9702 23.2', 'Clicks at random');
      r.line(X0, 200, X0 + W, 200, { c: c.greyD, w: 1 }); CLICKS.forEach((ct) => { if (ct <= t && ct > t - span) { const x = X0 + W - ((t - ct) / span) * W, age = t - ct; r.line(x, 180, x, 220, { c: c.yellow, w: 2, a: Math.max(0.3, 1 - age * 0.3) }); } }); r.txt('last 10 s of clicks', X0 + W / 2, 245, { size: 13, sans: true, align: 'center', c: c.greyB });
      const counts = []; for (let k = 0; k < 6; k++) counts.push(CLICKS.filter((ct) => ct >= k * 10 && ct < (k + 1) * 10).length);
      if (a1 > 0) counts.forEach((n, k) => { const x = 220 + k * 90, H = n * 4; r.rect(x, 430 - H, 50, H, { fill: c.orange, fa: 0.5, c: c.orange, w: 1.5, a: a1 }); r.txt(`${n}`, x + 25, 430 - H - 12, { size: 14, sans: true, align: 'center', c: c.ink, a: a1 }); r.txt(`${k * 10}–${k * 10 + 10} s`, x + 25, 448, { size: 11, sans: true, align: 'center', c: c.greyB, a: a1 }); });
    }
  };

  /* random and spontaneous; the population decays smoothly */
  const random = {
    say: ['Radioactive decay is random: there is no way to predict which nucleus will decay next, or when. Each nucleus simply has a fixed probability of decaying in each second, the same whatever its history.', 'It is also spontaneous: the decay is not affected by anything outside the nucleus, not temperature, pressure, or chemical combination.', ['Yet with hundreds of nuclei, the number left falls smoothly and predictably. Watch: the yellow grid empties at random, but the count follows the smooth curve. In each half-life, about half of those left decay.', 1]],
    draw(r, S) {
      const c = C(), t = Math.min(10, S.since(0) * 0.6), left = NUC.filter((d) => d > t).length, G = V.graph(r, { x: 560, y: 430, w: 330, h: 260, xr: [0, 10], yr: [0, 420], xt: 2, yt: 100, xl: 't / s', yl: 'N', grid: true });
      V.head(r, S, 'Random and spontaneous', 'Unpredictable singly, predictable together');
      NUC.forEach((d, i) => { const x = 100 + (i % 20) * 20, y = 150 + Math.floor(i / 20) * 14, on = d > t; r.circle(x, y, 5, { fill: on ? c.yellow : c.greyD, fa: on ? 0.9 : 0.4, stroke: false }); });
      G.draw(1); G.curve((u) => 400 * Math.exp(-LAM * u), 0, 10, { c: c.blueA, w: 2, a: 0.7 }); const pts = []; for (let u = 0; u <= t; u += 0.1) pts.push([G.X(u), G.Y(NUC.filter((d) => d > u).length)]); if (pts.length > 1) r.poly(pts, { c: c.yellow, w: 2.5 }); G.dot(t, left, { r: 5, c: c.yellow });
      r.txt(`N = ${left}`, 300, 450, { size: 16, sans: true, align: 'center', c: c.yellow });
      const a2 = S.at(2, 0.6); if (a2 > 0) [1, 2, 3].forEach((k) => { r.line(G.X(k * TH), G.Y(0), G.X(k * TH), G.Y(400 / Math.pow(2, k)), { c: c.green, w: 1, dash: [3, 4], a: a2 }); r.txt(`${400 / Math.pow(2, k)}`, G.X(k * TH) + 4, G.Y(400 / Math.pow(2, k)) - 10, { size: 12, sans: true, c: c.green, a: a2 }); });
    }
  };

  /* activity and the decay constant; half-life */
  const activity = {
    say: ['The activity of a sample is the number of nuclei decaying per second, measured in becquerels. Because each nucleus has the same probability per second, lambda, of decaying, the activity is proportional to the number present: A equals lambda N. Lambda is the decay constant.', 'So the more nuclei there are, the faster they decay: the recipe for exponential decay. N equals N nought e to the minus lambda t, and the activity, and the count rate, follow the same curve.', ['The half-life is the time for half the nuclei to decay. Setting N to half N nought: e to the minus lambda t half equals one half, so t half equals l n two over lambda, about point six nine three over lambda.', 1]],
    draw(r, S) {
      const c = C(), G = V.graph(r, { x: 120, y: 430, w: 520, h: 270, xr: [0, 5], yr: [0, 1.1], xt: 1, yt: 0.25, xl: 't / t½', yl: 'N / N₀', grid: true, yfmt: (v) => v.toFixed(2) }), q = S.b >= 1 ? 5 : 5 * ease(clamp(S.since(0) / 4)), a2 = S.at(2, 0.6);
      V.head(r, S, 'Activity and half-life', 'A = λN');
      G.draw(1); G.curve((u) => Math.pow(0.5, u), 0, 5, { upto: q, c: c.yellow, w: 3 });
      if (a2 > 0) [1, 2, 3].forEach((k) => { const y = Math.pow(0.5, k); r.line(G.X(0), G.Y(y), G.X(k), G.Y(y), { c: c.green, w: 1, dash: [3, 4], a: a2 }); r.line(G.X(k), G.Y(0), G.X(k), G.Y(y), { c: c.green, w: 1, dash: [3, 4], a: a2 }); });
      V.eq(r, S, 0, 'A = \\lambda N', 790, 160, { size: 28, c: WL.C.yellow });
      V.eq(r, S, 1, 'x = x_{0}e^{-\\lambda t}', 790, 240, { size: 26 });
      V.eq(r, S, 2, 't_{\\frac{1}{2}} = \\frac{\\ln 2}{\\lambda} = \\frac{0.693}{\\lambda}', 790, 330, { size: 24, c: WL.C.green });
    }
  };

  /* a log graph turns the exponential into a straight line */
  const logs = {
    say: ['Experimental data on decay are easier to analyse on a log graph. Take natural logs of x equals x nought e to the minus lambda t: l n x equals l n x nought minus lambda t.', ['So a graph of l n of activity against time is a straight line. Its gradient is minus lambda, and its intercept is l n of the starting activity. Random scatter in the counts shows up as points scattered about the line.', 1]],
    draw(r, S) {
      const c = C(), R = rng(3), lam = 0.35, A0 = 800, G = V.graph(r, { x: 140, y: 430, w: 480, h: 260, xr: [0, 10], yr: [3, 7.2], xt: 2, yt: 1, xl: 't / min', yl: 'ln(A / Bq)', grid: true }), a1 = S.at(1, 0.6);
      V.head(r, S, 'A straight-line test', 'ln A = ln A₀ − λt');
      V.eq(r, S, 0, '\\ln x = \\ln x_{0} - \\lambda t', 780, 160, { size: 24, c: WL.C.yellow });
      G.draw(1); for (let k = 0; k <= 10; k++) { const A = A0 * Math.exp(-lam * k) * (1 + 0.08 * (R() - 0.5) * 2); V.cross(r, G.X(k), G.Y(Math.log(A)), { c: c.ink }); }
      if (a1 > 0) { G.curve((t) => Math.log(A0) - lam * t, 0, 10, { c: c.green, w: 2.5, a: a1 }); r.txt('gradient = −λ', G.X(6), G.Y(Math.log(A0) - lam * 6) - 16, { size: 14, sans: true, c: c.green, a: a1 }); r.txt('intercept = ln A₀', G.X(0) + 10, G.Y(Math.log(A0)) - 14, { size: 13, sans: true, c: c.green, a: a1 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. Iodine-131 has a half-life of eight point zero days. A sample contains one point zero microgram of it; the mass of one atom is one hundred and thirty-one u.', ['Calculate the decay constant, the initial activity, and the activity after twenty-four days. Pause and try.', 7], 'Lambda is point six nine three over the half-life in seconds: eight days is six hundred and ninety-one thousand two hundred seconds, so lambda is one point zero times ten to the minus six per second. The number of atoms: ten to the minus nine kilograms over one thirty-one times one point six six times ten to the minus twenty-seven: four point six times ten to the fifteen.', ['A equals lambda N: four point six times ten to the nine becquerels. Twenty-four days is three half-lives, so the activity falls to an eighth: five point eight times ten to the eight becquerels.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Iodine-131');
      r.txt('t½ = 8.0 days,  m = 1.0 μg,  atom mass = 131 u,  1 u = 1.66 × 10⁻²⁷ kg', 480, 160, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 7)); r.circle(460, 210, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 486, 211, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, '\\lambda = \\frac{0.693}{8.0 \\times 86\\,400} = 1.0\\times10^{-6}\\ \\text{s}^{-1}, \\quad N = \\frac{1.0\\times10^{-9}}{131\\times1.66\\times10^{-27}} = 4.6\\times10^{15}', 480, 270, { size: 17 });
      V.eq(r, S, 3, 'A = \\lambda N = 4.6\\times10^{9}\\ \\text{Bq} \\quad \\rightarrow \\quad \\tfrac{1}{8}A = 5.8\\times10^{8}\\ \\text{Bq after 24 days}', 480, 360, { size: 19, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Decay is random, so count rates fluctuate, and spontaneous, unaffected by external conditions. Each nucleus has a fixed probability per unit time of decaying, the decay constant lambda.', 'Activity A equals lambda N. Number of nuclei, activity and count rate all fall exponentially: x equals x nought e to the minus lambda t.', ['Half-life: t half equals l n two over lambda.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Radioactive decay');
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('random (count rates fluctuate) · spontaneous (no external influence)', 480, 180, { size: 17, sans: true, align: 'center', c: c.ink, a: a1 });
      V.eq(r, S, 2, 'A = \\lambda N \\qquad x = x_{0}e^{-\\lambda t}', 480, 280, { size: 28 });
      V.eq(r, S, 3, 't_{\\frac{1}{2}} = \\frac{0.693}{\\lambda}', 480, 380, { size: 28, box: [260, 90], c: WL.C.yellow });
    }
  };

  WL.vizDef('al-decay', {
    hook: [hook], demo: false,
    plan: ['Random and spontaneous decay', 'Activity and the decay constant', 'Half-life and exponential decay'],
    chapters: [['Randomness', [random]], ['Activity and half-life', [activity, logs]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
