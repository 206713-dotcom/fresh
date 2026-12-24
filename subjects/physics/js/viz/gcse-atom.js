/* Twistor visual lecture — Cambridge IGCSE 0625 5.1 The nuclear model of the atom. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  /* alpha particles fired past one gold nucleus: Coulomb repulsion integrated once; points every 0.02 s, relative to the nucleus */
  const PATHS = (() => {
    const v0 = 200, k = (6 * v0 * v0) / 2, out = [];
    [-150, -118, -90, -68, -50, -36, -25, -16, -9, -4, -1.2, 0.4, 2.5, 6, 12, 20, 30, 43, 60, 82, 110, 145].forEach((b) => {
      let x = -470, y = b, vx = v0, vy = 0; const pts = [];
      for (let i = 0; i < 2600; i++) {
        const r2 = x * x + y * y, r3 = Math.pow(r2, 1.5) + 1e-9, ax = (k * x) / r3, ay = (k * y) / r3, dt = 0.002;
        vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt; if (i % 10 === 0) pts.push([x, y]);
        if (x > 480 || x < -480 || y < -178 || y > 168) break;
      }
      out.push(pts);
    });
    return out;
  })();
  /* a nucleus of np protons (red) and nn neutrons (grey), packed in a sunflower pattern of radius R */
  const nucleus = (r, x, y, np, nn, R, a = 1) => {
    const c = C(), n = np + nn, s = Math.max(3, (R / Math.sqrt(n)) * 0.95); let p = 0;
    for (let i = 0; i < n; i++) {
      const ph = i * 2.39996, rr = R * Math.sqrt((i + 0.5) / n), isP = p < np && (i % 2 === 0 || n - i <= np - p); if (isP) p++;
      r.circle(x + rr * Math.cos(ph), y + rr * Math.sin(ph), s, { c: isP ? c.red : c.greyB, w: 1.2, fill: isP ? c.red : c.greyD, fa: 0.85, a });
    }
  };

  const hook = {
    say: ['In 1909, Hans Geiger and Ernest Marsden fired alpha particles at a sheet of gold foil, only a few hundred atoms thick, and counted where they went.', 'Almost all of them went straight through. A few were deflected. And about one in every few thousand bounced almost straight back.', ['Rutherford was astonished: it was like firing a shell at tissue paper and having it come back at you. The explanation changed our picture of the atom.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, cx = 480, cy = 290;
      V.head(r, S, 'The atom · 0625 5.1', 'Bullets through tissue paper');
      r.rect(90, cy - 30, 70, 60, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 }); r.txt('alpha source', 125, cy + 50, { size: 13, sans: true, align: 'center', c: c.greyB });
      r.rect(cx - 4, cy - 110, 8, 220, { fill: c.gold, fa: 0.9, stroke: false }); r.txt('gold foil', cx, cy - 125, { size: 13, sans: true, align: 'center', c: c.gold });
      r.circle(cx, cy, 190, { c: c.greyD, w: 10, a: 0.6 }); r.txt('detecting screen', cx + 150, cy + 175, { size: 12, sans: true, c: c.greyB });
      for (let k = 0; k < 9; k++) { const ph = ((t * 0.9 + k / 9) % 1); r.dot(lerp(165, cx - 6, ph), cy + (k - 4) * 6, { r: 2.6, c: c.yellow, a: 0.8 }); }
      const a1 = S.at(1, 0.6);
      if (a1 > 0) {
        const hits = [[0, 1], [0.05, 1], [-0.04, 1], [0.12, 0.8], [-0.2, 0.7], [0.55, 0.6], [-0.9, 0.5], [2.9, 1]];
        hits.forEach(([ang, w], i) => { const ph = (t * 0.7 + i * 0.37) % 1, fl = Math.max(0, 1 - ph * 3) * w; if (fl > 0) { const x = cx + 190 * Math.cos(ang), y = cy - 190 * Math.sin(ang); r.glow(x, y, 16, c.yellow, 0.7 * fl * a1); r.dot(x, y, { r: 3, c: c.yellow, a: fl * a1 }); } });
        r.txt('straight through: almost all', cx + 200, cy - 20, { size: 13, sans: true, c: c.green, a: a1 }); r.txt('bounced back: very few', 150, cy - 130, { size: 13, sans: true, c: c.red, a: a1 });
      }
    }
  };

  const model = {
    say: ['Today’s model: at the centre of every atom is a tiny nucleus, made of protons and neutrons. Electrons move around it, far away.', 'The nucleus is tiny: an atom is tens of thousands of times wider than its nucleus. Almost all of the atom is empty space.', 'Protons have a charge of plus one, electrons minus one, and neutrons none. A neutral atom has as many electrons as protons, so its charges cancel.', ['If an atom loses an electron it becomes a positive ion; if it gains one, a negative ion.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, cx = 320, cy = 290, lose = S.b >= 3 ? ease((S.since(3) - 1) / 1.5) : 0;
      V.head(r, S, 'Inside the atom', 'A tiny nucleus and orbiting electrons');
      nucleus(r, cx, cy, 3, 4, 14);
      [[150, 70, 0.3, 1.0], [150, 70, 2.4, -0.8], [110, 120, 1.2, 1.3]].forEach(([A, Bb, tilt, w], i) => {
        const pts = []; for (let j = 0; j <= 60; j++) { const u = (j / 60) * TAU; pts.push([cx + A * Math.cos(u) * Math.cos(tilt) - Bb * Math.sin(u) * Math.sin(tilt), cy + A * Math.cos(u) * Math.sin(tilt) + Bb * Math.sin(u) * Math.cos(tilt)]); }
        r.poly(pts, { c: c.blueD, w: 1.2, a: 0.6 });
        const u = w * t + i * 2, ex = cx + A * Math.cos(u) * Math.cos(tilt) - Bb * Math.sin(u) * Math.sin(tilt), ey = cy + A * Math.cos(u) * Math.sin(tilt) + Bb * Math.sin(u) * Math.cos(tilt);
        if (i === 2 && lose > 0) { const fx = lerp(ex, 90, lose), fy = lerp(ey, 140, lose); r.dot(fx, fy, { r: 6, c: c.blueA, a: 1 - 0.3 * lose }); r.txt('−', fx, fy - 14, { size: 14, sans: true, align: 'center', c: c.blueA }); }
        else { r.dot(ex, ey, { r: 6, c: c.blueA }); r.txt('−', ex, ey - 14, { size: 14, sans: true, align: 'center', c: c.blueA }); }
      });
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('atom ≈ 10⁻¹⁰ m across; nucleus ≈ 10⁻¹⁵ m', cx, 450, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 * (1 - S.at(2, 0.5)) });
      const a2 = S.at(2, 0.6);
      if (a2 > 0) [['proton', '+1', c.red], ['neutron', '0', c.greyB], ['electron', '−1', c.blueA]].forEach(([n, q, col], i) => { const y = 190 + i * 50; r.circle(640, y, 9, { c: col, w: 1.5, fill: col, fa: 0.8, a: a2 }); r.txt(n, 664, y, { size: 16, sans: true, c: c.ink, a: a2 }); r.txt(q, 860, y, { size: 18, sans: true, align: 'right', c: col, a: a2 }); });
      if (a2 > 0) r.txt('relative charge', 860, 152, { size: 12, sans: true, align: 'right', c: c.greyB, a: a2 });
      const a3 = S.at(3, 0.6, 2.4); if (a3 > 0) { r.txt('3 protons, 2 electrons', 760, 390, { size: 15, sans: true, align: 'center', c: c.ink, a: a3 }); r.txt('positive ion (+1)', 760, 418, { size: 17, sans: true, align: 'center', c: c.red, a: a3 }); }
    }
  };

  const scattering = {
    say: ['Here is what happens close to one gold nucleus. Most alpha particles pass far from it, through empty space, and fly straight on. So the atom is mostly empty space.', 'Alpha particles are positive. The few that pass close to the nucleus are pushed away and deflected: so the nucleus must be positively charged.', 'Very rarely, one heads almost straight at the nucleus and is thrown back. For that, the nucleus must be tiny, and contain almost all of the atom’s mass.', ['Mostly empty space; a small, positive, massive nucleus at the centre. That is the nuclear model, and this experiment is its evidence.', 1]],
    draw(r, S) {
      const c = C(), cx = 480, cy = 290, T = 4.6, ph = (S.w % T) / T;
      V.head(r, S, 'Alpha-particle scattering', 'The evidence for the nucleus');
      r.glow(cx, cy, 26, c.red, 0.5); r.dot(cx, cy, { r: 6, c: c.red }); r.txt('+', cx, cy - 16, { size: 15, sans: true, align: 'center', c: c.red });
      PATHS.forEach((pts, i) => {
        const b = Math.abs(pts[0][1]), close = b < 13, hit = b < 2, show = S.b >= 2 || !close || (S.b >= 1 && !hit);
        if (!show) return;
        const col = hit ? c.red : close ? c.orange : c.yellow, P = pts.map(([x, y]) => [cx + x, cy + y]);
        r.poly(P, { c: col, w: 1.2, a: close ? 0.5 : 0.22 });
        const j = Math.min(P.length - 1, Math.floor(ph * 230)); if (j < P.length - 1) r.dot(P[j][0], P[j][1], { r: 3.2, c: col });
      });
      const notes = [['mostly empty space', c.yellow], ['nucleus is positive', c.orange], ['nucleus is tiny and massive', c.red]];
      const an = S.at(0, 0.6, 1.5); if (an > 0) r.rr(650, 372, 290, 92, 10, { fill: '#0d1118', fa: 0.88, stroke: false, a: an });
      notes.forEach(([t, col], k) => { const a = S.at(k, 0.6, 1.5); if (a > 0) r.txt(t, 668, 394 + k * 26, { size: 15, sans: true, c: col, a }); });
    }
  };

  const nucleusScene = {
    say: ['Every nucleus is described by two numbers. The proton number, Z, is the number of protons: it decides which element the atom is. The nucleon number, A, is the total number of protons and neutrons.', 'So the number of neutrons is A minus Z. In nuclide notation, A is written at the top left of the symbol and Z at the bottom left. Carbon-12 has six protons and six neutrons.', 'Isotopes are atoms of the same element with different numbers of neutrons: same proton number, different nucleon number. Carbon-14 has six protons, like all carbon, but eight neutrons.', ['Isotopes have the same chemistry, because they have the same number of electrons, but their nuclei can behave very differently: carbon-14 is radioactive.', 1]],
    draw(r, S) {
      const c = C(), iso = S.at(2, 1);
      V.head(r, S, 'Protons, neutrons and isotopes', 'Nuclide notation');
      nucleus(r, 250, 300, 6, 6, 34); r.txt('carbon-12', 250, 380, { size: 15, sans: true, align: 'center', c: c.ink });
      V.eq(r, S, 1, '^{12}_{\\,6}\\text{C}', 250, 175, { size: 40 });
      const a1 = S.at(1, 0.6); if (a1 > 0) { r.txt('A = 12 (nucleons)', 340, 160, { size: 14, sans: true, c: c.yellow, a: a1 }); r.txt('Z = 6 (protons)', 340, 192, { size: 14, sans: true, c: c.red, a: a1 }); r.txt('neutrons: 12 − 6 = 6', 250, 410, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      if (iso > 0) { nucleus(r, 700, 300, 6, 8, 38, iso); r.txt('carbon-14', 700, 380, { size: 15, sans: true, align: 'center', c: c.ink, a: iso }); r.txt('neutrons: 14 − 6 = 8', 700, 410, { size: 14, sans: true, align: 'center', c: c.greyB, a: iso }); }
      V.eq(r, S, 2, '^{14}_{\\,6}\\text{C}', 700, 175, { size: 40 });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('isotopes: same Z, different A', 480, 452, { size: 16, sans: true, align: 'center', c: c.yellow, a: a3 });
      const a0 = S.at(0, 0.6); if (a0 > 0 && S.b < 1) r.txt('red: protons · grey: neutrons', 480, 452, { size: 14, sans: true, align: 'center', c: c.greyB, a: a0 });
    }
  };

  /* fission and fusion, each a short animation looping every 6 s */
  const fission = {
    say: ['In nuclear fission, a large nucleus such as uranium-235 absorbs a neutron and splits into two smaller nuclei, releasing two or three neutrons and a lot of energy.', 'The nucleon numbers and proton numbers balance on both sides of the equation: two hundred and thirty-six nucleons before and after; ninety-two protons before and after.', 'In nuclear fusion, two light nuclei join to make a heavier one. Two isotopes of hydrogen fuse to form helium, releasing a neutron and energy. This is what powers the Sun.', ['In both, the total mass of the products is slightly less than the mass before. That missing mass has become energy.', 1]],
    draw(r, S) {
      const c = C(), fus = S.b >= 2, t = fus ? S.since(2) % 6 : S.w % 6, cx = 330, cy = 280;
      V.head(r, S, 'Fission and fusion', 'Splitting and joining nuclei');
      if (!fus) {
        const nx = lerp(80, cx - 52, clamp(t / 1.5)); if (t < 1.5) { r.dot(nx, cy, { r: 6, c: c.greyB }); r.txt('n', nx, cy - 14, { size: 12, sans: true, align: 'center', c: c.greyB }); }
        const sp = clamp((t - 2) / 2), wob = t > 1.5 && t < 2 ? 4 * Math.sin(t * 40) : 0;
        if (t < 2) { r.circle(cx + wob, cy, 46, { c: c.red, w: 2, fill: c.red, fa: 0.35 }); r.txt('U-235', cx, cy, { size: 14, sans: true, align: 'center', c: c.ink }); }
        else {
          r.glow(cx, cy, 60 * (1 - sp) + 10, c.yellow, 0.6 * (1 - sp));
          r.circle(cx - 150 * ease(sp), cy - 70 * ease(sp), 32, { c: c.orange, w: 2, fill: c.orange, fa: 0.35 }); r.txt('Ba-141', cx - 150 * ease(sp), cy - 70 * ease(sp), { size: 13, sans: true, align: 'center', c: c.ink });
          r.circle(cx + 150 * ease(sp), cy + 70 * ease(sp), 28, { c: c.orange, w: 2, fill: c.orange, fa: 0.35 }); r.txt('Kr-92', cx + 150 * ease(sp), cy + 70 * ease(sp), { size: 13, sans: true, align: 'center', c: c.ink });
          [[1, -0.6], [0.4, 1], [-0.9, 0.5]].forEach(([dx, dy]) => r.dot(cx + dx * 230 * sp, cy + dy * 160 * sp, { r: 6, c: c.greyB }));
        }
        V.eq(r, S, 1, '^{235}_{\\,92}\\text{U} + ^{1}_{0}\\text{n} \\to ^{141}_{\\,56}\\text{Ba} + ^{92}_{36}\\text{Kr} + 3\\,^{1}_{0}\\text{n}', 480, 440, { size: 24, out: 2 });
      } else {
        const j = clamp(t / 1.6), sp = clamp((t - 1.8) / 2);
        if (t < 1.8) { r.circle(lerp(150, cx - 20, ease(j)), cy, 16, { c: c.blueA, w: 2, fill: c.blueA, fa: 0.4 }); r.txt('H-2', lerp(150, cx - 20, ease(j)), cy - 26, { size: 12, sans: true, align: 'center', c: c.blueA }); r.circle(lerp(510, cx + 22, ease(j)), cy, 19, { c: c.blueA, w: 2, fill: c.blueA, fa: 0.4 }); r.txt('H-3', lerp(510, cx + 22, ease(j)), cy - 28, { size: 12, sans: true, align: 'center', c: c.blueA }); }
        else { r.glow(cx, cy, 70 * (1 - sp) + 10, c.yellow, 0.7 * (1 - sp)); r.circle(cx - 40 * sp, cy, 22, { c: c.green, w: 2, fill: c.green, fa: 0.4 }); r.txt('He-4', cx - 40 * sp, cy - 32, { size: 12, sans: true, align: 'center', c: c.green }); r.dot(cx + 240 * sp, cy - 40 * sp, { r: 6, c: c.greyB }); r.txt('n', cx + 240 * sp, cy - 40 * sp - 14, { size: 12, sans: true, align: 'center', c: c.greyB }); }
        V.eq(r, S, 2, '^{2}_{1}\\text{H} + ^{3}_{1}\\text{H} \\to ^{4}_{2}\\text{He} + ^{1}_{0}\\text{n}', 480, 440, { size: 26 });
      }
      const a1 = S.at(1, 0.6) * (1 - S.at(2, 0.5)); if (a1 > 0) { r.txt('top: 235 + 1 = 141 + 92 + 3', 780, 200, { size: 15, sans: true, align: 'center', c: c.yellow, a: a1 }); r.txt('bottom: 92 + 0 = 56 + 36 + 0', 780, 228, { size: 15, sans: true, align: 'center', c: c.red, a: a1 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('mass after < mass before → energy', 780, 214, { size: 15, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  const exam = {
    say: ['An exam-style question. A nucleus of an isotope of potassium is written with nucleon number forty and proton number nineteen.', ['State the numbers of protons, neutrons and electrons in a neutral atom of potassium-40, and say how an atom of potassium-39 differs. Pause and try.', 6], 'The proton number is nineteen, so there are nineteen protons, and a neutral atom has nineteen electrons too. Neutrons: forty minus nineteen, twenty-one.', ['Potassium-39 also has nineteen protons, because it is the same element, but only twenty neutrons: it is another isotope of potassium.', 1]],
    draw(r, S) {
      const c = C();
      V.head(r, S, 'Exam practice', 'Reading nuclide notation');
      V.eq(r, S, 0, '^{40}_{19}\\text{K}', 230, 260, { size: 64 });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(110, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 136, 151, { size: 16, sans: true, c: c.yellow, a }); }
      const rows = [['protons', '19', c.red, 2], ['electrons', '19', c.blueA, 2], ['neutrons', '40 − 19 = 21', c.greyB, 2], ['potassium-39', '19 p, 20 n', c.green, 3]];
      rows.forEach(([n, v, col, k], i) => { const al = S.at(k, 0.6, (i % 3) * 0.6); if (al > 0) { r.txt(n, 520, 190 + i * 52, { size: 18, sans: true, c: c.ink, a: al }); r.txt(v, 880, 190 + i * 52, { size: 18, sans: true, align: 'right', c: col, a: al }); } });
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'An atom is a tiny, positive nucleus of protons and neutrons, with electrons around it; it is mostly empty space, as alpha-particle scattering showed.', 'The proton number Z fixes the element; the nucleon number A counts protons plus neutrons. Isotopes have the same Z but different numbers of neutrons.', ['Fission splits a heavy nucleus; fusion joins light ones. Both release energy, and both equations balance in A and Z.', 1]],
    draw(r, S) {
      const c = C(), a1 = S.at(1, 0.8);
      V.head(r, S, 'Summary', 'The nuclear atom');
      if (a1 > 0) { nucleus(r, 200, 290, 3, 4, 14, a1); r.circle(200, 290, 110, { c: c.blueD, w: 1.2, a: 0.6 * a1 }); r.dot(310, 290, { r: 6, c: c.blueA, a: a1 }); r.txt('mostly empty space', 200, 430, { size: 14, sans: true, align: 'center', c: c.greyB, a: a1 }); }
      V.eq(r, S, 2, '^{A}_{Z}\\text{X}', 560, 220, { size: 44, box: [150, 100] });
      const a2 = S.at(2, 0.6); if (a2 > 0) r.txt('neutrons = A − Z', 560, 300, { size: 16, sans: true, align: 'center', c: c.ink, a: a2 });
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.txt('fission: heavy → two lighter', 780, 380, { size: 15, sans: true, align: 'center', c: c.orange, a: a3 }); r.txt('fusion: light → heavier', 780, 410, { size: 15, sans: true, align: 'center', c: c.blueA, a: a3 }); }
    }
  };

  WL.vizDef('gcse-atom', {
    hook: [hook], demo: false,
    plan: ['The nuclear model of the atom', 'The evidence: alpha-particle scattering', 'Protons, neutrons and isotopes', 'Fission and fusion'],
    chapters: [['The nuclear atom', [model]], ['Alpha-particle scattering', [scattering]], ['Nuclide notation and isotopes', [nucleusScene]], ['Fission and fusion', [fission]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
