/* Twistor visual lecture — Cambridge IGCSE 0625 5.2.1, 5.2.2 and 5.2.5 Detecting radiation, alpha, beta and gamma, and safety. See js/tw-viz.js. */
(function () {
  const WL = window.WL, V = WL.vz, { clamp, lerp, ease } = V;
  const C = () => WL.C;
  const TAU = 2 * Math.PI;

  /* reproducible random clicks: a seeded generator and Poisson event times */
  const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const events = (rate, n, seed) => { const R = rng(seed), out = []; let t = 0; for (let i = 0; i < n; i++) { t += -Math.log(1 - R()) / rate; out.push(t); } return out; };
  const upto = (E, t) => { let lo = 0, hi = E.length; while (lo < hi) { const m = (lo + hi) >> 1; if (E[m] <= t) lo = m + 1; else hi = m; } return lo; };
  const BG = events(0.45, 900, 7), SRC = events(5.5, 9000, 11), DIRS = (() => { const R = rng(5); return Array.from({ length: 400 }, () => [R() * TAU, Math.floor(R() * 3)]); })();
  /* a G-M tube and counter; E are the event times; returns the count so far */
  const counter = (r, x, y, E, t, o = {}) => {
    const c = C(), a = o.a == null ? 1 : o.a, n = upto(E, t), flash = n > 0 && t - E[n - 1] < 0.09;
    r.rect(x - 90, y - 10, 70, 20, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5, a }); r.rect(x - 20, y - 6, 20, 12, { fill: '#3a414b', fa: 1, stroke: false, a }); r.txt('G-M tube', x - 55, y - 22, { size: 12, sans: true, align: 'center', c: c.greyB, a });
    r.line(x, y, x + 30, y, { c: c.greyB, w: 2, a }); r.rr(x + 30, y - 30, 120, 60, 8, { fill: '#0d1118', fa: 1, c: flash ? c.yellow : c.greyB, w: 2, a });
    r.txt(String(n - (o.from || 0)), x + 90, y, { size: 26, sans: true, align: 'center', c: flash ? c.yellow : c.ink, a }); r.txt(o.label || 'counts', x + 90, y + 46, { size: 12, sans: true, align: 'center', c: c.greyB, a });
    if (flash) r.glow(x - 90, y, 24, c.yellow, 0.5 * a);
    return n;
  };

  const hook = {
    say: ['Switch on a Geiger–Müller tube connected to a counter, with no radioactive source anywhere near it. It still clicks: tick… tick-tick… tick.', ['The clicks come at random, a few each second. This is background radiation, and it is around us all the time. This lecture is about what it is, and about the three kinds of nuclear radiation: alpha, beta and gamma.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Radiation · 0625 5.2', 'A counter that never stops');
      counter(r, 420, 290, BG, t);
      const G = V.graph(r, { x: 250, y: 455, w: 460, h: 50, xr: [0, 12], yr: [0, 1], grid: false, xl: 'time', xtl: false, ytl: false }); G.draw(S.at(0, 0.8));
      for (let i = Math.max(0, upto(BG, t - 12)); i < upto(BG, t); i++) { const x = G.X(12 - (t - BG[i])); r.line(x, 455, x, 415, { c: c.yellow, w: 2 }); }
      const a1 = S.at(1, 0.6); if (a1 > 0) r.txt('random clicks: background radiation', 480, 160, { size: 17, sans: true, align: 'center', c: c.yellow, a: a1 });
    }
  };

  const background = {
    say: ['Background radiation comes from natural and man-made sources: radon gas in the air, rocks and buildings, food and drink, and cosmic rays from space.', 'To measure radiation we use a detector, such as a Geiger–Müller tube, and a counter. The count rate is the number of counts per second, or per minute.', ['When you measure a source, the detector counts the background too. So first measure the background on its own, and subtract it: corrected count rate equals measured count rate minus background count rate.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Background radiation', 'Sources and corrected count rate');
      const src = [['radon gas in the air', 180, 170], ['rocks and buildings', 180, 250], ['food and drink', 180, 330], ['cosmic rays', 180, 410]];
      src.forEach(([n, x, y], i) => { const a = S.at(0, 0.6, i * 0.7); if (a <= 0) return; r.rr(x - 120, y - 22, 240, 44, 10, { fill: '#0d1118', fa: 1, c: c.yellow, w: 1.5, a }); r.txt(n, x, y, { size: 15, sans: true, align: 'center', c: c.ink, a }); });
      const a1 = S.at(1, 0.6); if (a1 > 0) counter(r, 560, 220, BG, t, { a: a1, label: 'background only' });
      const a2 = S.at(2, 0.6);
      if (a2 > 0) { counter(r, 560, 360, SRC, t, { a: a2, label: 'with the source' }); r.circle(440, 360, 12, { c: c.red, w: 2, fill: c.red, fa: 0.5, a: a2 }); r.txt('source', 440, 386, { size: 12, sans: true, align: 'center', c: c.red, a: a2 }); }
      V.eq(r, S, 2, '\\text{corrected} = \\text{measured} - \\text{background}', 480, 130, { size: 20, c: WL.C.green });
    }
  };

  /* the three emissions */
  const nature = {
    say: ['An unstable nucleus can emit three kinds of radiation. An alpha particle is two protons and two neutrons: a helium nucleus, with a charge of plus two.', 'A beta particle is a fast-moving electron, emitted from the nucleus, with a charge of minus one.', 'A gamma ray is electromagnetic radiation: no mass and no charge.', ['Emission is spontaneous and random: nothing triggers it, and it can go in any direction.', 1]],
    draw(r, S) {
      const c = C(), t = S.w;
      V.head(r, S, 'Alpha, beta and gamma', 'What they are');
      const P = [[200, 'alpha (α)', 'helium nucleus · charge +2', c.red], [480, 'beta (β)', 'fast electron · charge −1', c.blueA], [760, 'gamma (γ)', 'electromagnetic wave · no charge', c.green]];
      P.forEach(([x, n, d, col], k) => {
        const a = S.at(k, 0.6); if (a <= 0) return;
        if (k === 0) [[-9, -9, 1], [9, -9, 0], [-9, 9, 0], [9, 9, 1]].forEach(([dx, dy, p]) => r.circle(x + dx, 200 + dy, 11, { c: p ? c.red : c.greyB, w: 1.5, fill: p ? c.red : c.greyD, fa: 0.85, a }));
        if (k === 1) r.dot(x, 200, { r: 7, c: c.blueA, a });
        if (k === 2) { const pts = []; for (let i = 0; i <= 80; i++) { const u = -70 + (140 * i) / 80; pts.push([x + u, 200 - 16 * Math.sin(u * 0.2 - t * 6) * Math.exp(-(u * u) / 1800)]); } r.poly(pts, { c: c.green, w: 2.5, a }); }
        r.txt(n, x, 262, { size: 20, sans: true, align: 'center', c: col, a }); r.txt(d, x, 292, { size: 14, sans: true, align: 'center', c: c.greyB, a });
      });
      const a3 = S.at(3, 0.6);
      if (a3 > 0) { const cx = 480, cy = 395; r.circle(cx, cy, 12, { c: c.orange, w: 2, fill: c.orange, fa: 0.4, a: a3 }); DIRS.forEach(([ang, k], i) => { const t0 = i * 0.23, s = (S.since(3) - t0) * 140; if (s < 0 || s > 120) return; r.dot(cx + s * Math.cos(ang), cy + s * 0.45 * Math.sin(ang), { r: 3, c: [c.red, c.blueA, c.green][k], a: a3 * (1 - s / 120) }); }); }
    }
  };

  /* penetration: particles from three sources meet paper, aluminium and lead */
  const penetrate = {
    say: ['How far can each radiation get? Alpha particles are stopped by a sheet of paper, or a few centimetres of air.', 'Beta particles pass through paper, but are stopped by a few millimetres of aluminium.', ['Gamma rays pass through paper and aluminium. Several centimetres of lead, or thick concrete, are needed to absorb most of them.', 1]],
    draw(r, S) {
      const c = C(), t = S.w, rows = [[200, c.red, 150, 400, 'α'], [290, c.blueA, 250, 548, 'β'], [380, c.green, 380, 1e9, 'γ']];
      V.head(r, S, 'Penetrating power', 'Paper, aluminium, lead');
      [[400, 4, '#e8e6df', 'paper'], [540, 16, '#9aa3ad', 'aluminium, a few mm'], [700, 44, '#4d5866', 'lead, several cm']].forEach(([x, w, col, n]) => { r.rect(x - w / 2, 160, w, 260, { fill: col, fa: 0.85, stroke: false }); r.txt(n, x, 440, { size: 13, sans: true, align: 'center', c: c.greyB }); });
      rows.forEach(([y, col, sp, stop, name], k) => {
        const a = S.at(k, 0.6); if (a <= 0) return;
        r.rr(70, y - 18, 50, 36, 8, { fill: '#0d1118', fa: 1, c: col, w: 2, a }); r.txt(name, 95, y, { size: 18, align: 'center', c: col, a });
        const dtl = 0.3, n = Math.floor(t / dtl);
        for (let i = n - 16; i <= n; i++) { if (i < 0) continue; const x = 125 + (t - i * dtl) * sp, lead = k === 2 && (i * 7919) % 10 < 7; if (x > (lead ? 690 : stop) || x > 930) continue; r.dot(x, y + ((i * 37) % 9) - 4, { r: k === 0 ? 5 : 3.5, c: col, a }); }
      });
    }
  };

  const ionising = {
    say: ['Nuclear radiation is ionising: as it passes through matter it knocks electrons out of atoms, leaving ions behind. That is what makes it dangerous to living cells.', 'Alpha particles are the most ionising. They carry a large charge and a lot of kinetic energy and move relatively slowly, so they interact with almost every atom they pass, and lose their energy within a few centimetres of air.', ['Beta particles are less ionising, and gamma rays, with no charge, are the least ionising of all. The less a radiation ionises, the further it penetrates.', 1]],
    draw(r, S) {
      const c = C(), rows = [[190, c.red, 'α', 170, 3], [300, c.blueA, 'β', 650, 28], [410, c.green, 'γ', 790, 120]];
      V.head(r, S, 'Ionising power', 'Ions left along the track');
      rows.forEach(([y, col, name, len, gap], k) => {
        const a = k === 0 ? Math.max(S.at(0, 0.6), S.at(1, 0.6)) : S.at(2, 0.6, (k - 1) * 0.8); if (a <= 0) return;
        r.txt(name, 70, y, { size: 22, align: 'center', c: col, a }); const L = len * clamp(S.since(k === 0 ? 0 : 2) / 2);
        r.line(100, y, 100 + L, y, { c: col, w: 2, a: 0.6 * a });
        for (let x = 104; x < 100 + L; x += gap) { const j = ((x * 13) % 11) - 5; r.txt('+', x, y - 10 + j, { size: 11, sans: true, align: 'center', c: c.orange, a }); r.dot(x + 4, y + 10 - j, { r: 2, c: c.blueA, a }); }
        r.txt(k === 0 ? 'strongly ionising, range a few cm of air' : k === 1 ? 'moderately ionising' : 'weakly ionising', 100, y + 34, { size: 13, sans: true, c: c.greyB, a });
      });
    }
  };

  /* deflection in a magnetic field into the page, and in an electric field between plates */
  const fields = {
    say: ['Alpha and beta particles are charged, so electric and magnetic fields deflect them. Gamma rays carry no charge, and pass straight through.', 'In a magnetic field, alpha and beta curve in opposite directions, because their charges are opposite. Beta particles curve much more sharply, because they have far less mass.', ['Between charged plates, alpha particles are pulled towards the negative plate and beta particles towards the positive plate. Again, gamma goes straight on.', 1]],
    draw(r, S) {
      const c = C(), elec = S.b >= 2, t = S.w, x0 = 300;
      V.head(r, S, 'Deflection by fields', 'Charge decides the direction');
      if (!elec) { r.rect(x0, 150, 520, 290, { c: c.blueD, w: 1, a: 0.5 }); V.bfield(r, x0, 150, 520, 290, { gap: 44, c: c.blueA, a: 0.4 }); r.txt('magnetic field into the page', 560, 140, { size: 13, sans: true, align: 'center', c: c.blueA }); }
      else { r.rect(x0, 150, 520, 14, { fill: c.red, fa: 0.6, stroke: false }); r.rect(x0, 426, 520, 14, { fill: c.blueA, fa: 0.6, stroke: false }); r.txt('+', x0 - 18, 157, { size: 22, sans: true, align: 'center', c: c.red }); r.txt('−', x0 - 18, 433, { size: 22, sans: true, align: 'center', c: c.blueA }); }
      r.rect(90, 274, 90, 32, { fill: c.greyD, fa: 1, c: c.greyB, w: 1.5 }); r.txt('source', 135, 291, { size: 13, sans: true, align: 'center', c: c.greyB });
      const path = (kind) => { const pts = [[180, 290], [x0, 290]]; for (let i = 1; i <= 60; i++) { const u = (520 * i) / 60, x = x0 + u; let y = 290; if (kind === 'a') y = elec ? 290 + 0.00028 * u * u : 290 - 0.00036 * u * u; if (kind === 'b') { if (elec) y = 290 - 0.0026 * u * u; else { const R = 170, th = Math.min(u / R, 1.5); pts.push([x0 + R * Math.sin(th), 290 + R * (1 - Math.cos(th))]); continue; } } pts.push([x, y]); } return pts.filter(([, y]) => y > 158 && y < 432); };
      [['a', c.red, 'α'], ['b', c.blueA, 'β'], ['g', c.green, 'γ']].forEach(([k, col, name], i) => {
        const a = i === 2 ? S.at(0, 0.6) : S.at(1, 0.6, i * 0.5); if (a <= 0) return; const P = path(k);
        r.poly(P, { c: col, w: 2, a: 0.5 * a }); V.flow(r, P, t, { speed: 120, gap: 30, c: col, a }); const [ex, ey] = P[P.length - 1]; r.txt(name, ex + 14, ey, { size: 18, align: 'left', c: col, a });
      });
    }
  };

  const safety = {
    say: ['Ionising radiation can damage living cells. It can kill cells, or cause mutations in their D.N.A., which can lead to cancer.', 'So radioactive sources are moved, used and stored safely: handled with tongs, never with bare hands, kept in lead-lined containers, and used for as short a time as possible.', ['Three ways to reduce your exposure: spend less time near a source, keep further away from it, and put shielding between you and it.', 1]],
    draw(r, S) {
      const c = C(), a2 = S.at(2, 0.6);
      V.head(r, S, 'Using radiation safely', 'Time, distance, shielding');
      const a0 = S.at(0, 0.6); if (a0 > 0) ['cell death', 'mutations', 'cancer'].forEach((n, i) => r.txt('· ' + n, 120, 180 + i * 30, { size: 17, sans: true, c: c.red, a: a0 * (1 - S.at(2, 0.5)) }));
      const a1 = S.at(1, 0.6); if (a1 > 0) ['tongs, not hands', 'lead-lined box for storage', 'as short a time as possible'].forEach((n, i) => r.txt('· ' + n, 520, 180 + i * 30, { size: 17, sans: true, c: c.green, a: a1 * (1 - S.at(2, 0.5)) }));
      if (a2 > 0) {
        [['less time', 0.5, 'half the time, half the dose'], ['more distance', 0.25, 'twice as far: about a quarter'], ['shielding', 0.1, 'lead between you and the source']].forEach(([n, f, d], i) => {
          const x = 200 + i * 280; r.txt(n, x, 170, { size: 18, sans: true, align: 'center', c: c.yellow, a: a2 });
          r.rect(x - 70, 400 - 160, 50, 160, { fill: c.red, fa: 0.45, c: c.red, w: 1.5, a: a2 }); const h = 160 * f * S.at(2, 1.2, 0.6 + i * 0.4); r.rect(x + 20, 400 - h, 50, h, { fill: c.green, fa: 0.55, c: c.green, w: 1.5, a: a2 });
          r.txt('before', x - 45, 418, { size: 12, sans: true, align: 'center', c: c.greyB, a: a2 }); r.txt('after', x + 45, 418, { size: 12, sans: true, align: 'center', c: c.greyB, a: a2 }); r.txt(d, x, 446, { size: 13, sans: true, align: 'center', c: c.greyB, a: a2 });
        });
        r.txt('dose', 110, 230, { size: 12, sans: true, c: c.greyB, a: a2 });
      }
    }
  };

  const exam = {
    say: ['An exam-style question. A student measures the count rate from a source with different absorbers in front of it. The background count rate is twenty-five counts per minute.', ['With no absorber: four hundred and fifty-five. With paper: four hundred and fifty-two. With three millimetres of aluminium: twenty-six. With two centimetres of lead: twenty-five. Which radiation does the source emit? Pause and try.', 6], 'Paper hardly changes the count rate, so there is no alpha. Three millimetres of aluminium brings the count rate down to the background level, so the source emits beta.', ['If there were gamma, the count with aluminium would stay well above background. So the source emits beta only. Its corrected count rate with no absorber is four hundred and thirty counts per minute.', 1]],
    draw(r, S) {
      const c = C(), rows = [['no absorber', 455], ['paper', 452], ['3 mm aluminium', 26], ['2 cm lead', 25]];
      V.head(r, S, 'Exam practice', 'Identifying the radiation');
      r.txt('absorber', 160, 160, { size: 14, sans: true, c: c.greyB }); r.txt('counts / min', 470, 160, { size: 14, sans: true, align: 'right', c: c.greyB });
      rows.forEach(([n, v], i) => { const y = 200 + i * 44; r.txt(n, 160, y, { size: 18, sans: true, c: c.ink }); r.txt(String(v), 470, y, { size: 18, sans: true, align: 'right', c: c.ink }); });
      r.txt('background: 25 counts / min', 160, 390, { size: 15, sans: true, c: c.greyB });
      const a = V.on(S, 1, 2); if (a > 0) { const f = clamp(S.since(1) / (S.D[1] || 6)); r.circle(620, 150, 15, { c: c.yellow, w: 3, p: f, a }); r.txt('your turn', 646, 151, { size: 16, sans: true, c: c.yellow, a }); }
      const a2 = S.at(2, 0.6); if (a2 > 0) { r.txt('paper: no change → no α', 560, 230, { size: 16, sans: true, c: c.red, a: a2 }); r.txt('aluminium: down to background → β', 560, 262, { size: 16, sans: true, c: c.blueA, a: a2 }); }
      const a3 = S.at(3, 0.6); if (a3 > 0) { r.txt('nothing left after Al → no γ', 560, 294, { size: 16, sans: true, c: c.green, a: a3 }); r.txt('β only · corrected 455 − 25 = 430', 560, 340, { size: 17, sans: true, c: c.yellow, a: a3 }); }
    }
  };

  const summary = {
    say: ['The lecture in one picture.', 'Background radiation is always present, from radon, rocks and buildings, food and drink, and cosmic rays. Subtract it to get the corrected count rate.', 'Alpha is a helium nucleus: strongly ionising, stopped by paper. Beta is a fast electron, stopped by a few millimetres of aluminium. Gamma is an electromagnetic wave, weakly ionising, reduced by thick lead. Fields deflect alpha and beta oppositely, not gamma.', ['Ionising radiation harms cells: minimise the time, maximise the distance, and use shielding.', 1]],
    draw(r, S) {
      const c = C(), a2 = S.at(2, 0.8);
      V.head(r, S, 'Summary', 'Nuclear radiation');
      V.eq(r, S, 1, '\\text{corrected} = \\text{measured} - \\text{background}', 480, 150, { size: 20 });
      if (a2 > 0) [['α', 'He nucleus, +2', 'stopped by paper', 'strong', c.red], ['β', 'electron, −1', 'stopped by Al', 'medium', c.blueA], ['γ', 'EM wave, 0', 'reduced by lead', 'weak', c.green]].forEach(([n, d, p, i2, col], i) => { const y = 230 + i * 50; r.txt(n, 150, y, { size: 22, align: 'center', c: col, a: a2 }); r.txt(d, 200, y, { size: 15, sans: true, c: c.ink, a: a2 }); r.txt(p, 440, y, { size: 15, sans: true, c: c.ink, a: a2 }); r.txt(i2 + ' ionising', 650, y, { size: 15, sans: true, c: c.greyB, a: a2 }); });
      const a3 = S.at(3, 0.6); if (a3 > 0) r.txt('time · distance · shielding', 480, 420, { size: 18, sans: true, align: 'center', c: c.yellow, a: a3 });
    }
  };

  WL.vizDef('gcse-radiation', {
    hook: [hook], demo: false,
    plan: ['Background radiation and how we detect it', 'Alpha, beta and gamma: what they are', 'How far they penetrate, how strongly they ionise', 'Deflection in fields', 'Handling sources safely'],
    chapters: [['Background radiation', [background]], ['Alpha, beta and gamma', [nature, penetrate, ionising]], ['Deflection in fields', [fields]], ['Safety', [safety]], ['An exam question', [exam]]],
    skip: ['derivation', 'why', 'breaks', 'problems'], summary: [summary]
  });
})();
