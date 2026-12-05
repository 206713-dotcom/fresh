/* Twistor visual lecture — Cambridge 9702 7.3: the Doppler effect for sound from a moving source, f₀ = fₛv / (v ± vₛ). See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;

  /* wavefronts from a source moving at vs px/s; wave speed v px/s; one front every T s. Returns the source position. */
  const fronts = (r, t, o) => {
    const c = C(), xs = (q) => o.x0 + o.vs * q, a = o.a == null ? 1 : o.a, cx = r.ctx;
    cx.save(); cx.beginPath(); cx.rect(0, 112, 960, 428); cx.clip();   /* keep the wavefronts out of the title */
    for (let n = Math.floor(t / o.T); n >= 0 && n > Math.floor(t / o.T) - (o.N || 14); n--) { const te = n * o.T, R = o.v * (t - te); if (R <= 0) continue; const fade = clamp(1 - R / (o.Rmax || 520)); if (fade <= 0) continue; r.circle(xs(te), o.y, R, { c: o.c || c.blueA, w: 1.6, a: a * fade }); }
    cx.restore();
    const X = xs(t); r.circle(X, o.y, 9, { fill: c.red, fa: 1, c: c.red, w: 1, a }); return X;
  };
  /* a label on a dark tag, readable over wavefronts */
  const tag = (r, s, x, y, col, a = 1) => { const w = 9 + s.length * 7.2; r.rr(x - w / 2, y - 11, w, 22, 6, { fill: '#0d1118', fa: 0.9, c: col, w: 1, a }); r.txt(s, x, y, { size: 14, sans: true, align: 'center', c: col, a }); };
  const ear = (r, x, y, lab, col, a = 1) => { const c = C(); r.circle(x, y, 11, { c: col, w: 2, fill: col, fa: 0.25, a }); r.txt(lab, x, y + 28, { size: 13, sans: true, align: 'center', c: col, a }); };

  const hook = {
    say: ['An ambulance races past with its siren on. As it approaches, the pitch is high; the moment it passes, the pitch drops. The siren itself never changed.', ['The sound waves are squashed together in front of the moving source and stretched out behind it. That change in observed frequency is the Doppler effect.', 1]],
    draw(r, S) {
      const c = C(), t = S.w % 9, X = fronts(r, t, { x0: 140, y: 280, v: 110, vs: 70, T: 0.45, Rmax: 420 });
      V.head(r, S, 'The Doppler effect · 9702 7.3', 'Why does the siren’s pitch drop?');
      ear(r, 520, 380, 'listener', c.yellow); r.line(60, 280, 900, 280, { c: c.greyD, w: 1, dash: [4, 6] });
      const a1 = S.at(1, 0.6); if (a1 > 0) tag(r, X < 520 ? 'approaching: waves bunched → higher pitch' : 'receding: waves stretched → lower pitch', 480, 450, X < 520 ? c.yellow : c.blueA, a1);
    }
  };

  /* wavelength in front and behind: λ' = (v ∓ vs)T */
  const squeeze = {
    say: ['Here is what happens. The source emits one wavefront every period T. Between emissions, the last wavefront travels a distance v T outwards, but the source chases after it a distance v s T.', 'So in front of the source the wavefronts are closer together: the wavelength is v minus v s, times T. Behind, the source has moved away from the last wavefront, and the wavelength is v plus v s, times T.', ['The waves still travel at the speed of sound in air, v: a moving source cannot change the speed of the wave, only its spacing.', 1]],
    draw(r, S) {
      const c = C(), v = 110, vs = 55, T = 0.8, tf = 3.4, t = S.b >= 1 ? tf : Math.min(S.since(0) * 0.6, tf), X = fronts(r, t, { x0: 300, y: 270, v, vs, T, Rmax: 600, N: 6 });
      V.head(r, S, 'Wavefronts from a moving source', 'Bunched in front, stretched behind');
      r.arrow(X + 14, 270, X + 60, 270, { c: c.red, w: 2.5, head: 9 }); r.txt('vₛ', X + 40, 254, { size: 14, sans: true, c: c.red });
      const a1 = S.at(1, 0.6);
      if (a1 > 0) {
        const n = Math.floor(t / T), xf = (k) => 300 + vs * k * T + v * (t - k * T), xb = (k) => 300 + vs * k * T - v * (t - k * T);
        r.arrow(xf(n), 360, xf(n - 1), 360, { c: c.yellow, w: 1.5, head: 7, both: true, a: a1 }); tag(r, '(v − vₛ)T', (xf(n) + xf(n - 1)) / 2 + 16, 384, c.yellow, a1);
        r.arrow(xb(n - 1), 360, xb(n), 360, { c: c.blueA, w: 1.5, head: 7, both: true, a: a1 }); tag(r, '(v + vₛ)T', (xb(n) + xb(n - 1)) / 2, 384, c.blueA, a1);
      }
      const a2 = S.at(2, 0.6); if (a2 > 0) tag(r, 'every wavefront still spreads at v, centred where it was emitted', 480, 446, c.greyB, a2);
    }
  };

  /* the formula: f₀ = v / λ' */
  const formula = {
    say: ['A stationary observer in front receives waves of wavelength v minus v s, times T, still travelling at v. So the observed frequency is v divided by that wavelength.', 'Replace one over T by the source frequency f s: the observed frequency is f s times v over v minus v s: higher than f s. For a source moving away, the minus becomes a plus, and the frequency is lower.', ['These equations are for a source moving along the line joining it to a stationary observer, with speeds measured relative to the air.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'The Doppler equation', 'Observed frequency');
      V.eq(r, S, 0, 'f_{o} = \\frac{v}{\\lambda\'} = \\frac{v}{(v - v_{s})T}', 480, 170, { size: 26 });
      V.eq(r, S, 1, 'f_{o} = \\frac{f_{s}\\,v}{v - v_{s}} \\quad \\text{(approaching)}', 480, 260, { size: 26, c: WL.C.yellow });
      V.eq(r, S, 1, 'f_{o} = \\frac{f_{s}\\,v}{v + v_{s}} \\quad \\text{(receding)}', 480, 340, { size: 26, c: WL.C.blueA, dl: 2 });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('source moving along the line to a stationary observer;  v = speed of sound', 480, 420, { size: 14, sans: true, align: 'center', c: c.greyB, a: a2 });
    }
  };

  /* what a listener measures as a 600 Hz source at 30 m/s passes: a step for a listener on the line, smooth for one to the side */
  const graph = {
    say: ['What does a listener actually hear? A siren of six hundred hertz drives past at thirty metres per second; the speed of sound is three hundred and forty. Approaching: six hundred times three forty over three ten, six hundred and fifty-eight hertz.', 'Receding: six hundred times three forty over three seventy, five hundred and fifty-one hertz. For a listener right on its path the drop is sudden, at the instant the source passes.', ['Stand at the roadside instead and the drop is smooth: only the part of the velocity along the line of sight counts, and that part shrinks to zero as the source goes by.', 1]],
    draw(r, S) {
      const c = C(), fs = 600, v = 340, vs = 30, fa = (fs * v) / (v - vs), fr = (fs * v) / (v + vs), G = V.graph(r, { x: 140, y: 420, w: 560, h: 240, xr: [-10, 10], yr: [520, 680], xt: 5, yt: 40, xl: 't / s', yl: 'f / Hz', grid: true }), ga = S.at(0, 0.8);
      V.head(r, S, 'What the listener hears', 'f against time as the siren passes');
      G.draw(ga); r.line(G.X(-10), G.Y(fs), G.X(10), G.Y(fs), { c: c.greyB, w: 1, dash: [5, 5], a: ga }); r.txt('fₛ = 600 Hz', G.X(10) + 8, G.Y(fs), { size: 13, sans: true, c: c.greyB, a: ga });
      const step = (t) => (t < 0 ? fa : fr), a0 = S.at(0, 0.6, 2), a1 = S.at(1, 0.6);
      if (a0 > 0) G.curve(step, -10, -0.001, { c: c.yellow, w: 3, a: a0 }); if (a1 > 0) { G.curve(step, 0.001, 10, { c: c.blueA, w: 3, a: a1 }); r.line(G.X(0), G.Y(fa), G.X(0), G.Y(fr), { c: c.greyB, w: 1.5, dash: [3, 3], a: a1 }); }
      if (a0 > 0) r.txt(`${fa.toFixed(0)} Hz`, G.X(-5), G.Y(fa) - 14, { size: 14, sans: true, align: 'center', c: c.yellow, a: a0 }); if (a1 > 0) r.txt(`${fr.toFixed(0)} Hz`, G.X(5), G.Y(fr) + 18, { size: 14, sans: true, align: 'center', c: c.blueA, a: a1 });
      const a2 = S.at(2, 0.6); if (a2 > 0) { const d = 40, f = (t) => (fs * v) / (v + (vs * vs * t) / Math.hypot(vs * t, d)); G.curve(f, -10, 10, { c: c.green, w: 2.5, a: a2, dash: [7, 5] }); r.txt('listener 40 m from the road', G.X(2.4), G.Y(640), { size: 13, sans: true, c: c.green, a: a2 }); }
    }
  };

  const exam = {
    say: ['An exam-style question. A car horn emits sound of frequency four hundred and fifty hertz. The car moves directly towards a stationary observer at twenty-five metres per second. The speed of sound is three hundred and thirty metres per second.', ['Calculate the frequency heard by the observer, and the frequency heard after the car has passed. Pause and try.', 6], 'Approaching: four fifty times three thirty, over three thirty minus twenty-five: four hundred and eighty-seven hertz.', ['Receding: four fifty times three thirty, over three thirty plus twenty-five: four hundred and eighteen hertz.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'A car horn');
      r.line(80, 260, 520, 260, { c: c.greyB, w: 2 }); r.rr(140, 226, 90, 26, 8, { fill: c.red, fa: 0.6, c: c.red, w: 2 }); r.circle(160, 256, 7, { fill: '#111', fa: 1, c: c.ink, w: 1.5 }); r.circle(210, 256, 7, { fill: '#111', fa: 1, c: c.ink, w: 1.5 }); V.force(r, 236, 239, 1, 0, 50, '25 m s⁻¹', { c: c.green, size: 13, w: 2.5 }); ear(r, 470, 240, 'observer', c.yellow);
      r.txt('fₛ = 450 Hz,  v = 330 m s⁻¹', 300, 320, { size: 15, sans: true, align: 'center', c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(620, 140, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 646, 141, { size: 16, sans: true, c: c.yellow, a }); }
      V.eq(r, S, 2, 'f_{o} = \\frac{450 \\times 330}{330 - 25} = 487\\ \\text{Hz}', 720, 240, { size: 22 });
      V.eq(r, S, 3, 'f_{o} = \\frac{450 \\times 330}{330 + 25} = 418\\ \\text{Hz}', 720, 330, { size: 22, c: WL.C.green });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'A source moving through the air bunches the waves ahead of it and stretches them behind; the wave speed is unchanged.', 'For a source moving towards a stationary observer, f o equals f s v over v minus v s; moving away, v plus v s.', ['Approaching: higher frequency. Receding: lower frequency. The source itself never changes.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Summary', 'The Doppler effect');
      V.eq(r, S, 2, 'f_{o} = \\frac{f_{s}\\,v}{v \\pm v_{s}}', 480, 220, { size: 34, box: [320, 96] });
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.txt('−  approaching: higher', 480, 330, { size: 17, sans: true, align: 'center', c: c.yellow, a: a3 }); r.txt('+  receding: lower', 480, 362, { size: 17, sans: true, align: 'center', c: c.blueA, a: a3 }); }
    }
  };

  WL.vizDef('al-doppler', {
    hook: [hook], demo: false,
    plan: ['Wavefronts from a moving source', 'Deriving the Doppler equation', 'What a listener hears'],
    chapters: [['A moving source', [squeeze, formula]], ['What you hear', [graph]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
