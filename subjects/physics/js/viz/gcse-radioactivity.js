/* Twistor visual lecture — Cambridge IGCSE 0625 5.2.3–5.2.4 Radioactive decay and half-life. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  /* 400 nuclei with a half-life of 4 s: each gets a random decay time from the exponential distribution */
  const TH = 4, NN = 400, DT = (() => { const R = rng(3); return Array.from({ length: NN }, () => (-Math.log(1 - R()) * TH) / Math.LN2); })();
  const left = (t) => DT.reduce((n, d) => n + (d > t ? 1 : 0), 0);
  const grid = (r, x, y, t, s = 13, a = 1) => { const c = C(); DT.forEach((d, i) => { const gx = x + (i % 20) * s, gy = y + Math.floor(i / 20) * s, on = d > t, fl = !on && t - d < 0.25; r.circle(gx, gy, s * 0.36, { c: on ? c.orange : c.greyD, w: 1, fill: on ? c.orange : c.greyD, fa: on ? 0.8 : 0.35, a }); if (fl) r.glow(gx, gy, 12, c.yellow, 0.7 * a); }); };

  const hook = {
    say: ['Here are four hundred unstable nuclei. Each one will decay at some moment, but there is no way to predict which one goes next, or when.', ['And yet the group behaves with perfect regularity: every four seconds, about half of whatever is left has decayed. This lecture is about that strange combination, randomness and regularity.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 18, n = left(t);
      V.head(r, S, 'Radioactive decay · 0625 5.2.3–5.2.4', 'Random, yet predictable');
      grid(r, 90, 160, t);
      r.txt(`${n} left`, 220, 440, { size: 18, sans: true, align: 'center', c: c.orange });
      const G = V.graph(r, { x: 520, y: 420, w: 360, h: 240, xr: [0, 18], yr: [0, 420], xt: 4, yt: 100, xl: 'time / s', yl: 'nuclei left', grid: true });
      G.draw(S.at(0, 0.8)); const a1 = S.at(1, 0.6); if (a1 > 0) G.curve((x) => NN * Math.pow(0.5, x / TH), 0, 18, { c: c.greyB, w: 1.5, dash: [6, 5], a: a1 });
      const pts = []; for (let u = 0; u <= t; u += 0.1) pts.push([u, left(u)]); G.lines(pts, { c: c.orange, w: 2.5 });
    }
  };

  /* a small chart of proton number Z against neutron number N, showing where a decay moves a nucleus */
  const chart = (r, x0, y0, move, a = 1) => {
    const c = C(), s = 30; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) r.rect(x0 + i * s, y0 - (j + 1) * s, s - 2, s - 2, { c: c.greyD, w: 1, a: 0.6 * a });
    r.arrow(x0, y0 + 6, x0 + 7 * s + 14, y0 + 6, { c: c.dim, w: 1.5, head: 8, a }); r.arrow(x0 - 6, y0, x0 - 6, y0 - 7 * s - 14, { c: c.dim, w: 1.5, head: 8, a });
    r.txt('neutrons N', x0 + 3.5 * s, y0 + 24, { size: 12, sans: true, align: 'center', c: c.greyB, a }); r.txt('protons Z', x0 - 14, y0 - 7 * s - 22, { size: 12, sans: true, c: c.greyB, a });
    const P = [x0 + 4 * s + s / 2 - 1, y0 - 4 * s + s / 2 - 1]; r.rect(P[0] - s / 2 + 1, P[1] - s / 2 + 1, s - 2, s - 2, { fill: c.orange, fa: 0.7, stroke: false, a }); r.txt('parent', P[0] + s * 0.7, P[1], { size: 11, sans: true, c: c.orange, a });
    if (move) { const [dn, dz, col] = move, Q = [P[0] + dn * s, P[1] - dz * s]; r.rect(Q[0] - s / 2 + 1, Q[1] - s / 2 + 1, s - 2, s - 2, { fill: col, fa: 0.7, stroke: false, a }); r.arrow(P[0], P[1], Q[0], Q[1], { c: c.ink, w: 2.5, head: 10, a }); }
  };

  const decay = {
    say: ['Radioactive decay is a change in an unstable nucleus, in which it emits an alpha particle, a beta particle or a gamma ray. It is spontaneous and random.', 'In alpha decay the nucleus loses two protons and two neutrons. Its proton number falls by two and its nucleon number by four, so it becomes a different element: radium-226 becomes radon-222.', 'In beta decay, a neutron in the nucleus changes into a proton and an electron, and the electron is emitted. The proton number goes up by one and the nucleon number stays the same: carbon-14 becomes nitrogen-14.', ['Gamma emission changes neither number; the nucleus just loses energy. Nuclei with too many neutrons tend to decay by beta emission; nuclei that are too heavy tend to decay by alpha emission.', 1]],
    draw(r, S) {
      const c = C(), k = S.b;
      V.head(r, S, 'Alpha and beta decay', 'Changing the nucleus');
      const mv = k === 1 ? [-2, -2, c.red] : k === 2 ? [-1, 1, c.blueA] : null; chart(r, 110, 420, mv, S.at(0, 0.6));
      if (k === 3) r.txt('γ: no change in N or Z', 215, 440, { size: 13, sans: true, align: 'center', c: c.green });
      V.eq(r, S, 1, '^{226}_{\\,88}\\text{Ra} \\to ^{222}_{\\,86}\\text{Rn} + ^{4}_{2}\\text{He}', 640, 190, { size: 26 });
      const a1 = S.at(1, 0.6, 1); if (a1 > 0) r.txt('A − 4,  Z − 2', 640, 240, { size: 15, sans: true, align: 'center', c: c.red, a: a1 });
      V.eq(r, S, 2, '^{14}_{\\,6}\\text{C} \\to ^{14}_{\\,7}\\text{N} + ^{\\;0}_{-1}\\text{e}', 640, 300, { size: 26 });
      const a2 = S.at(2, 0.6, 1); if (a2 > 0) { r.txt('A same,  Z + 1', 640, 350, { size: 15, sans: true, align: 'center', c: c.blueA, a: a2 }); r.txt('in the nucleus: neutron → proton + electron', 640, 378, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 }); }
      const a3 = S.at(3, 0.6, 2); if (a3 > 0) r.txt('too many neutrons → β  ·  too heavy → α', 640, 432, { size: 15, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  const halflife = {
    say: ['The half-life of an isotope is the time taken for half of the nuclei in a sample to decay. Equally, it is the time for the count rate from the sample to halve.', 'Start at four hundred counts per minute. After one half-life, two hundred. After two half-lives, one hundred; after three, fifty. Each half-life halves what is left.', ['To find a half-life from a graph, pick any starting value, find where it has fallen to half, and read off the time taken. Here it takes four hours, whichever starting point you choose.', 1]],
    draw(r, S) {
      const c = C(), T = 4, f = (x) => 400 * Math.pow(0.5, x / T);
      V.head(r, S, 'Half-life', 'Halving, again and again');
      const G = V.graph(r, { x: 110, y: 420, w: 560, h: 260, xr: [0, 16], yr: [0, 420], xt: 2, yt: 50, ytl: 100, xl: 'time / h', yl: 'count rate / counts per minute', grid: true });
      G.draw(S.at(0, 0.8)); G.curve(f, 0, 16, { c: c.orange, w: 3, p: S.at(0, 2) });
      [[1, T, 200], [1, 2 * T, 100], [1, 3 * T, 50]].forEach(([k, x, y], i) => { const a = S.at(k, 0.6, i * 1.2); if (a > 0) { G.guides(x, y, { a, c: c.yellow }); G.dot(x, y, { r: 5, c: c.yellow, a }); G.text(`${y}`, x + 0.3, y + 22, { c: c.yellow, size: 13, a }); } });
      const a2 = S.at(2, 0.6); if (a2 > 0) { G.guides(2, f(2), { a: a2, c: c.green }); G.guides(6, f(6), { a: a2, c: c.green }); r.arrow(G.X(2), G.Y(0) - 10, G.X(6), G.Y(0) - 10, { c: c.green, w: 2, head: 8, both: true, a: a2 }); r.txt('4 h', G.X(4), G.Y(0) - 22, { size: 14, sans: true, align: 'center', c: c.green, a: a2 }); }
      V.eq(r, S, 1, 'N = N_0 \\times \\left(\\tfrac{1}{2}\\right)^{n}', 800, 200, { size: 24 });
      const a1 = S.at(1, 0.6, 1); if (a1 > 0) r.txt('n = number of half-lives', 800, 248, { size: 13, sans: true, align: 'center', c: c.greyB, a: a1 });
    }
  };

  const bgscene = {
    say: ['In a real measurement the detector also counts background radiation. As the source decays, the count rate does not fall to zero: it levels off at the background count rate.', 'So before finding a half-life, subtract the background from every reading. Then the corrected count rate halves in each half-life.', ['Without subtracting, the halving looks slower and slower, and you would overestimate the half-life.', 1]],
    draw(r, S) {
      const c = C(), T = 4, bg = 40, f = (x) => 360 * Math.pow(0.5, x / T);
      V.head(r, S, 'Allowing for background', 'Corrected count rate');
      const G = V.graph(r, { x: 110, y: 420, w: 560, h: 260, xr: [0, 20], yr: [0, 420], xt: 4, yt: 100, xl: 'time / h', yl: 'count rate / counts per minute', grid: true });
      G.draw(S.at(0, 0.8)); G.curve((x) => f(x) + bg, 0, 20, { c: c.ink, w: 2.5, p: S.at(0, 2) });
      const a0 = S.at(0, 0.6, 1.5); if (a0 > 0) { G.curve(() => bg, 0, 20, { c: c.greyB, w: 1.5, dash: [6, 5], a: a0 }); G.text('background 40', 14.5, 20, { c: c.greyB, size: 13, a: a0 }); G.text('measured', 7, 195, { c: c.ink, size: 13, a: a0 }); }
      const a1 = S.at(1, 0.8); if (a1 > 0) { G.curve(f, 0, 20, { c: c.orange, w: 3, p: a1 }); G.text('corrected', 5.3, 112, { c: c.orange, size: 13, a: a1 }); G.guides(T, f(T), { c: c.orange, a: a1 }); }
      V.eq(r, S, 1, '\\text{corrected} = \\text{measured} - 40', 820, 200, { size: 20 });
    }
  };

  const uses = {
    say: ['The type of radiation and the half-life decide what an isotope is good for.', 'A smoke alarm uses an alpha source: alpha ionises the air strongly but travels only a few centimetres, and a long half-life means the alarm lasts for years. Gauges that control the thickness of paper or metal foil use beta, which is partly absorbed by the sheet.', ['Gamma rays, which penetrate well, sterilise medical equipment, irradiate food and treat cancer. A tracer used to diagnose illness inside the body must emit gamma, so it can be detected outside, and have a short half-life, of hours, so it does not stay radioactive in the patient for long.', 1]],
    draw(r, S) {
      const c = C(), cards = [['smoke alarm', 'α', 'long half-life', c.red, 1], ['thickness gauge', 'β', 'long half-life', c.blueA, 1], ['sterilising, food irradiation', 'γ', 'long half-life', c.green, 2], ['treating cancer', 'γ', 'penetrates to the tumour', c.green, 2], ['medical tracer', 'γ', 'short half-life (hours)', c.green, 2]];
      V.head(r, S, 'Choosing an isotope', 'Radiation type and half-life');
      cards.forEach(([n, t, h, col, k], i) => { const a = S.at(k, 0.6, (i % 3) * 0.8); if (a <= 0) return; const x = 170 + (i % 3) * 310, y = i < 3 ? 200 : 350; r.rr(x - 140, y - 55, 280, 110, 12, { fill: '#0d1118', fa: 1, c: col, w: 1.5, a }); r.txt(n, x, y - 26, { size: 15, sans: true, align: 'center', c: c.ink, a }); r.txt(t, x, y + 6, { size: 26, align: 'center', c: col, a }); r.txt(h, x, y + 36, { size: 13, sans: true, align: 'center', c: c.greyB, a }); });
    }
  };

  const exam = {
    say: ['An exam-style question. The corrected count rate from a radioactive sample falls from eight hundred to one hundred counts per minute in twenty-four hours.', ['Calculate the half-life, and find the corrected count rate after a further sixteen hours. Pause and try.', 6], 'Eight hundred, four hundred, two hundred, one hundred: three halvings, so three half-lives in twenty-four hours. The half-life is eight hours.', ['Sixteen more hours is two more half-lives: one hundred, fifty, twenty-five. The corrected count rate is twenty-five counts per minute.', 1]],
    draw(r, S) {
      const c = C(), steps = [800, 400, 200, 100], more = [50, 25];
      V.head(r, S, 'Exam practice', 'Half-life from data');
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      steps.forEach((v, i) => { const al = i === 0 || i === 3 ? S.at(0, 0.6) : S.at(2, 0.6, i * 0.5); if (al <= 0) return; const x = 160 + i * 170; r.rr(x - 55, 230, 110, 56, 10, { fill: '#0d1118', fa: 1, c: c.orange, w: 1.5, a: al }); r.txt(String(v), x, 258, { size: 22, sans: true, align: 'center', c: c.ink, a: al }); if (i && S.at(2, 0.6) > 0) r.txt('× ½', x - 85, 226, { size: 13, sans: true, align: 'center', c: c.yellow, a: S.at(2, 0.6, i * 0.5) }); });
      V.eq(r, S, 2, '3\\,T_{1/2} = 24\\ \\text{h} \\Rightarrow T_{1/2} = 8\\ \\text{h}', 480, 350, { size: 24, c: WL.C.green });
      more.forEach((v, i) => { const al = S.at(3, 0.6, i * 0.7); if (al <= 0) return; const x = 420 + i * 170; r.rr(x - 55, 400, 110, 50, 10, { fill: '#0d1118', fa: 1, c: c.green, w: 1.5, a: al }); r.txt(String(v), x, 425, { size: 20, sans: true, align: 'center', c: c.green, a: al }); });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('+16 h = 2 half-lives:', 150, 425, { size: 15, sans: true, c: c.greyB, a: a3 });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Decay is spontaneous and random. Alpha decay lowers the nucleon number by four and the proton number by two; beta decay turns a neutron into a proton, raising the proton number by one.', 'The half-life is the time for half the nuclei, or the count rate, to halve. Subtract background before finding it.', ['Choose an isotope by its radiation and its half-life.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'Radioactive decay');
      V.eq(r, S, 1, '\\alpha: A-4,\\ Z-2 \\qquad \\beta: A,\\ Z+1', 480, 170, { size: 24 });
      const a2 = S.at(2, 0.8); if (a2 > 0) { const G = V.graph(r, { x: 280, y: 400, w: 400, h: 160, xr: [0, 12], yr: [0, 1.1], grid: false, xl: 'time', yl: 'count rate', xtl: false, ytl: false }); G.draw(a2); G.curve((x) => Math.pow(0.5, x / 3), 0, 12, { c: c.orange, p: a2 }); [3, 6, 9].forEach((x) => G.guides(x, Math.pow(0.5, x / 3), { a: a2, c: c.yellow })); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('type of radiation + half-life → use', 480, 445, { size: 16, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  WL.vizDef('gcse-radioactivity', {
    hook: [hook], demo: false,
    plan: ['What happens in alpha and beta decay', 'Half-life', 'Allowing for background radiation', 'Choosing an isotope for a job'],
    chapters: [['Alpha and beta decay', [decay]], ['Half-life', [halflife, bgscene]], ['Uses of radioactivity', [uses]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
