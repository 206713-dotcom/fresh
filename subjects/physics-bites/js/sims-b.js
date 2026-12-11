/* Physics Bites: simulations, set B (waves, light, electricity, magnetism, fields, photons). Needs js/sim-kit.js.
   Each one: one picture, a few controls, a one-line readout. Real formulas, calm flat drawing. */
(function () {
  const PB = window.PB;
  if (!PB || !PB.sim) return;
  const TAU = Math.PI * 2, DEG = Math.PI / 180;
  const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const minus = (s) => String(s).replace('-', '−');
  /* Night picture: magnet poles are deep tints (solid, so what is behind stays hidden) with bright outlines and letters;
     PANEL is a lighter indigo for solid objects such as the lamp and the metal plate */
  const NPOLE = '#3b293f', SPOLE = '#243054', PANEL = '#2b3175';
  /* n significant figures, keeping trailing zeros (0.200, 30.0) */
  function sf(x, n) {
    if (!isFinite(x)) return '∞';
    if (x === 0) return '0';
    const r = Number(x.toPrecision(n));
    const d = Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(r))));
    return minus(r.toFixed(Math.min(d, 6)));
  }
  function dashed(k, pat, fn) { k.ctx.save(); k.ctx.setLineDash(pat); fn(); k.ctx.restore(); }
  function poly(k, pts, c, w) {
    const x = k.ctx; x.strokeStyle = c; x.lineWidth = w || 2; x.lineJoin = 'round'; x.lineCap = 'round'; x.beginPath();
    pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]))); x.stroke();
  }
  /* Text on a small background box so it stays readable over lines */
  function tag(k, s, x, y, c, size, align, weight, bg) {
    size = size || 13; const ctx = k.ctx;
    ctx.font = `${weight || 600} ${size * (k.textScale || 1)}px ${FONT}`;
    const w = ctx.measureText(s).width;
    const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    const sz = size * (k.textScale || 1);
    k.rect(x0 - 4, y - sz * 0.75, w + 8, sz * 1.5, bg || k.C.bg);
    k.text(s, x, y, c, size, align, weight || 600);
  }
  /* A horizontal bracket from x1 to x2 at height y with a label in the middle */
  function bracket(k, x1, x2, y, s, c) {
    c = c || k.C.ink;
    k.line(x1, y, x2, y, c, 1.5); k.line(x1, y - 7, x1, y + 7, c, 1.5); k.line(x2, y - 7, x2, y + 7, c, 1.5);
    tag(k, s, (x1 + x2) / 2, y, c, 13, 'center', 700);
  }

  /* 1. Waves ------------------------------------------------------------------------------------------- */
  PB.sim('waves', {
    title: 'Waves',
    try: 'Turn up the frequency and watch the wavelength get shorter.',
    build(k) {
      const C = k.C, V = 2.0, X0 = 60, X1 = 540, YC = 190, PXM = 120, LS = 2.0; // 4 m shown; stationary string 2.0 m
      let mode = 't';
      const snap = () => { const n = clamp(Math.round(fq.value / 0.5), 1, 5); if (Math.abs(fq.value - n * 0.5) > 1e-9) fq.set(n * 0.5); };
      k.choice([['t', 'Transverse'], ['l', 'Longitudinal'], ['s', 'Stationary']], mode, (v) => { mode = v; if (v === 's') snap(); });
      const fq = k.slider('Frequency', 0.5, 3, 0.1, 1, (v) => v.toFixed(1) + ' Hz', () => { if (mode === 's') snap(); });
      const am = k.slider('Amplitude', 0.1, 0.5, 0.05, 0.3, (v) => v.toFixed(2) + ' m');
      const BEAD = '#6f8fd0';
      return {
        frame(dt, t) {
          k.clear();
          const f = fq.value, A = am.value * PXM, w = TAU * f;
          let lam, n = 0, fs = f;
          if (mode === 's') {
            n = clamp(Math.round(f / 0.5), 1, 5); fs = n * V / (2 * LS); lam = 2 * LS / n;
            const Lp = X1 - X0, c = Math.cos(TAU * fs * t);
            k.rect(X0 - 10, YC - 44, 10, 88, C.line); k.rect(X1, YC - 44, 10, 88, C.line);
            dashed(k, [5, 5], () => {
              for (const sg of [1, -1]) {
                const p = []; for (let i = 0; i <= 96; i++) p.push([X0 + Lp * i / 96, YC - sg * A * Math.sin(n * Math.PI * i / 96)]);
                poly(k, p, C.line, 1.5);
              }
            });
            const p = []; for (let i = 0; i <= 120; i++) p.push([X0 + Lp * i / 120, YC - A * c * Math.sin(n * Math.PI * i / 120)]);
            poly(k, p, C.blue, 3);
            for (let j = 0; j <= n; j++) { const x = X0 + Lp * j / n; k.circle(x, YC, 5, C.ink); k.text('N', x, YC + A + 24, C.ink, 14, 'center', 700); }
            for (let j = 0; j < n; j++) k.text('A', X0 + Lp * (j + 0.5) / n, YC - A - 22, C.green, 14, 'center', 700);
            const lp = lam * Lp / LS;
            if (lp <= Lp + 1) bracket(k, X0, X0 + lp, 52, 'λ = ' + lam.toFixed(2) + ' m');
            else bracket(k, X0, X1, 52, '½λ = ' + (lam / 2).toFixed(2) + ' m');
            k.text('A string 2.0 m long, fixed at both ends', X0, 22, C.soft, 13);
            k.text('N = node (never moves)  ·  A = antinode (moves most)', 300, 318, C.soft, 13, 'center');
          } else {
            lam = V / f; const lp = lam * PXM;
            k.text('Wave travels', X1 - 76, 22, C.soft, 13, 'right');
            k.arrow(X1 - 68, 22, X1, 22, C.soft, 2);
            if (mode === 't') {
              k.line(X0, YC, X1, YC, C.grid, 1);
              const N = 41, H = 20, p = [];
              for (let i = 0; i < N; i++) { const x = X0 + (X1 - X0) * i / (N - 1); p.push([x, YC - A * Math.sin(w * t - TAU * (x - X0) / lp)]); }
              poly(k, p, 'rgba(127,180,255,0.32)', 2);
              p.forEach(([x, y], i) => { if (i !== H) k.circle(x, y, 4.5, BEAD); });
              const [hx, hy] = p[H];
              dashed(k, [4, 4], () => k.line(hx, YC - A - 6, hx, YC + A + 6, C.soft, 1.2));
              k.circle(hx, hy, 8, C.blue);
              k.text('This bead only moves up and down', hx, YC + A + 28, C.blue, 13, 'center', 600);
            } else {
              const a = Math.min(A * 0.4, 0.8 * lp / TAU), sp = 10, H = X0 + 24 * sp;
              for (let x = X0; x <= X1 + 0.1; x += sp) {
                const s = a * Math.sin(w * t - TAU * (x - X0) / lp), hl = Math.abs(x - H) < 0.5;
                if (!hl) k.line(x + s, YC - 55, x + s, YC + 55, BEAD, 2);
              }
              const hs = a * Math.sin(w * t - TAU * (H - X0) / lp);
              k.line(H + hs, YC - 55, H + hs, YC + 55, C.blue, 4);
              k.text('This layer only moves back and forth', H, YC - 72, C.blue, 13, 'center', 600);
              const ph = (f * t) % 1;
              for (let m = -1; m <= 7; m++) {
                const xc = X0 + lp * (ph + m), xr = xc + lp / 2;
                if (xc >= X0 - 4 && xc <= X1 + 4) k.text('C', xc, YC + 74, C.ink, 14, 'center', 700);
                if (xr >= X0 - 4 && xr <= X1 + 4) k.text('R', xr, YC + 74, C.soft, 14, 'center', 700);
              }
              k.text('C = compression (squashed)  ·  R = rarefaction (spread out)', 300, 318, C.soft, 13, 'center');
            }
            bracket(k, X0, X0 + lp, 62, 'λ = ' + lam.toFixed(2) + ' m');
          }
          k.readout(`Frequency <b>${fs.toFixed(1)} Hz</b>${mode === 's' ? ` (harmonic ${n})` : ''} · Wavelength <b>${lam.toFixed(2)} m</b> · v = fλ = <b>${(fs * lam).toFixed(1)} m/s</b>`);
          return true;
        }
      };
    }
  });

  /* 2. Refraction -------------------------------------------------------------------------------------- */
  PB.sim('refraction', {
    title: 'Refraction',
    try: 'Choose Material → air, then push the angle past the critical angle.',
    build(k) {
      const C = k.C, M = { water: [1.33, 'Water'], glass: [1.5, 'Glass'], diamond: [2.42, 'Diamond'] };
      const ang = k.slider('Angle of incidence', 0, 89, 1, 35, (v) => v + '°');
      const mat = k.choice([['water', 'Water'], ['glass', 'Glass'], ['diamond', 'Diamond']], 'glass');
      const dir = k.choice([['in', 'Air → material'], ['out', 'Material → air']], 'in');
      const OX = 300, OY = 168, L = 160, TINT = '#1d2648';
      function ray(x1, y1, x2, y2, w, alpha) {
        k.ctx.globalAlpha = alpha;
        k.line(x1, y1, x2, y2, C.blue, w);
        k.arrow(x1 + (x2 - x1) * 0.44, y1 + (y2 - y1) * 0.44, x1 + (x2 - x1) * 0.56, y1 + (y2 - y1) * 0.56, C.blue, w);
        k.ctx.globalAlpha = 1;
      }
      function arc(a0, a1, lab, la) {
        const ctx = k.ctx; ctx.strokeStyle = C.soft; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(OX, OY, 44, a0, a1); ctx.stroke();
        if (Math.abs(a1 - a0) > 6 * DEG) k.text(lab, OX + 60 * Math.cos(la), OY + 60 * Math.sin(la), C.ink, 14, 'center', 700);
      }
      return {
        frame() {
          const [n, name] = M[mat.value], out = dir.value === 'out', H = k.h;
          const n1 = out ? n : 1, n2 = out ? 1 : n, i = ang.value * DEG;
          const s = n1 * Math.sin(i) / n2, tir = s > 1, r = tir ? 0 : Math.asin(s), crit = Math.asin(1 / n);
          k.clear();
          k.rect(0, out ? 0 : OY, 600, out ? OY : H - OY, TINT);
          k.line(0, OY, 600, OY, 'rgba(127,180,255,0.55)', 2);
          const ml = `${name}  (n = ${n.toFixed(2)})`;
          k.text(out ? ml : 'Air  (n = 1.00)', 16, 22, C.ink, 14, 'left', 600);
          k.text(out ? 'Air  (n = 1.00)' : ml, 16, H - 20, C.ink, 14, 'left', 600);
          dashed(k, [6, 5], () => k.line(OX, 12, OX, H - 12, C.soft, 1.5));
          k.text('normal', OX + 8, 20, C.soft, 12);
          if (out) {
            dashed(k, [2, 4], () => k.line(OX, OY, OX - 150 * Math.sin(crit), OY - 150 * Math.cos(crit), C.soft, 1.5));
            tag(k, 'critical angle ' + (crit / DEG).toFixed(1) + '°', OX - 150 * Math.sin(crit), OY - 150 * Math.cos(crit) - 12, C.soft, 12, 'center', 600, TINT);
          }
          let R = 1;
          if (!tir) {
            const ci = Math.cos(i), ct = Math.cos(r);
            const rs = ((n1 * ci - n2 * ct) / (n1 * ci + n2 * ct)) ** 2, rp = ((n1 * ct - n2 * ci) / (n1 * ct + n2 * ci)) ** 2;
            R = (rs + rp) / 2;
          }
          ray(OX, OY, OX + L * Math.sin(i), OY - L * Math.cos(i), tir ? 3 : 2, tir ? 1 : 0.16 + 0.84 * R);
          ray(OX - L * Math.sin(i), OY - L * Math.cos(i), OX, OY, 3, 1);
          arc(-Math.PI / 2 - i, -Math.PI / 2, 'i', -Math.PI / 2 - i / 2);
          if (!tir) {
            ray(OX, OY, OX + L * Math.sin(r), OY + L * Math.cos(r), 3, 1);
            arc(Math.PI / 2 - r, Math.PI / 2, 'r', Math.PI / 2 - r / 2);
          } else {
            k.text('Total internal reflection:', OX + 24, OY + 48, C.ink, 15, 'left', 700);
            k.text('no light gets out', OX + 24, OY + 70, C.ink, 15, 'left', 700);
          }
          const cs = (crit / DEG).toFixed(1) + '°';
          k.readout(tir
            ? `Angle of refraction <b>none</b> · Critical angle <b>${cs}</b> · <b>Total internal reflection</b>`
            : `Angle of refraction <b>${(r / DEG).toFixed(1)}°</b> · Critical angle <b>${cs}</b>`);
          return false;
        }
      };
    }
  });

  /* 3. Converging lens --------------------------------------------------------------------------------- */
  PB.sim('lens', {
    title: 'Converging lens',
    try: 'Slide the object inside F and watch the image turn virtual.',
    build(k) {
      k.aspect = 0.6;
      const C = k.C, F = 10, S = 6, LX = 270, AY = 180, HO = 48, FP = F * S, RAY = C.orange;
      const us = k.slider('Object distance u', 5, 40, 0.5, 25, (v) => v.toFixed(1) + ' cm');
      const far = (x, y, dx, dy) => { const s = 2000 / Math.hypot(dx, dy); return [x + dx * s, y + dy * s]; };
      const ghost = (x1, y1, x2, y2) => { k.ctx.globalAlpha = 0.7; dashed(k, [5, 5], () => k.line(x1, y1, x2, y2, RAY, 1.5)); k.ctx.globalAlpha = 1; };
      return {
        frame() {
          const ctx = k.ctx, u = us.value, up = u * S, ox = LX - up, oy = AY - HO, H = k.h;
          const atInf = Math.abs(u - F) < 1e-9, real = u > F;
          const v = atInf ? Infinity : u * F / (u - F), m = atInf ? Infinity : -v / u;
          k.clear();
          k.line(0, AY, 600, AY, C.line, 1.5);
          ctx.beginPath(); ctx.ellipse(LX, AY, 11, 150, 0, 0, TAU); ctx.fillStyle = 'rgba(95,214,200,0.14)'; ctx.fill();
          ctx.strokeStyle = C.teal; ctx.lineWidth = 2; ctx.stroke();
          for (const q of [-2, -1, 1, 2]) {
            const x = LX + q * FP; k.line(x, AY - 5, x, AY + 5, C.soft, 2);
            tag(k, Math.abs(q) === 2 ? '2F' : 'F', x, AY + 18, C.soft, 12, 'center', 700);
          }
          k.text('Focal length f = 10 cm', 14, H - 18, C.soft, 13);
          // ray 1: parallel, then through F
          k.line(ox, oy, LX, oy, RAY, 2);
          let p = far(LX, oy, FP, HO); k.line(LX, oy, p[0], p[1], RAY, 2);
          // ray 2: straight through the centre
          p = far(ox, oy, up, HO); k.line(ox, oy, p[0], p[1], RAY, 2);
          // ray 3: through F on the object side (or from its direction), then parallel
          const hl = atInf ? Infinity : HO * FP / (FP - up);
          if (Math.abs(hl) < 150) { k.line(ox, oy, LX, AY - hl, RAY, 2); k.line(LX, AY - hl, 620, AY - hl, RAY, 2); }
          let note = '';
          if (atInf) note = 'Rays leave parallel: no image (at infinity)';
          else {
            if (!real) {
              p = far(LX, oy, -FP, -HO); ghost(LX, oy, p[0], p[1]);
              p = far(ox, oy, -up, -HO); ghost(ox, oy, p[0], p[1]);
              if (Math.abs(hl) < 150) ghost(LX, AY - hl, 0, AY - hl);
            }
            const ix = LX + v * S, itop = AY - m * HO;
            if (ix > 2 && ix < 598) {
              if (real) k.arrow(ix, AY, ix, itop, C.green, 3);
              else dashed(k, [6, 5], () => k.arrow(ix, AY, ix, itop, C.green, 3));
              const il = real ? 'Image (real)' : 'Image (virtual)';
              if (itop > 30 && itop < H - 30) tag(k, il, ix, itop + (m < 0 ? 16 : -16), C.green, 13, 'center', 700);
              else { tag(k, il, ix + (real ? 10 : -10), (AY + clamp(itop, 0, H)) / 2, C.green, 13, real ? 'left' : 'right', 700); if (itop < 0 || itop > H) note = 'The image is taller than the picture'; }
            } else note = real ? 'Image is off the picture to the right' : 'Image is off the picture to the left';
          }
          k.arrow(ox, AY, ox, oy, C.blue, 3);
          tag(k, 'Object', ox, oy - 16, C.blue, 13, 'center', 700);
          if (note) k.text(note, 588, 20, C.ink, 13, 'right', 600);
          k.readout(atInf
            ? 'Object at F · Image at <b>infinity</b>'
            : `Image distance v = <b>${sf(v, 3)} cm</b> · Magnification <b>${sf(Math.abs(m), 3)}</b> · <b>${real ? 'Real, inverted' : 'Virtual, upright'}</b>`);
          return false;
        }
      };
    }
  });

  /* 4. Series and parallel ----------------------------------------------------------------------------- */
  PB.sim('circuit', {
    title: 'Series and parallel',
    try: 'Switch to Parallel and watch the current split between the branches.',
    build(k) {
      const C = k.C, L = 70, R = 500, T = 60, B = 280, J = 300, BY = 170, AX = 170;
      const mode = k.choice([['s', 'Series'], ['p', 'Parallel']], 's');
      const vs = k.slider('Battery', 1, 12, 0.5, 6, (v) => v.toFixed(1) + ' V');
      const r1 = k.slider('R₁', 1, 20, 1, 10, (v) => v + ' Ω');
      const r2 = k.slider('R₂', 1, 20, 1, 20, (v) => v + ' Ω');
      function mk(pts) { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; } return { pts, seg, tot }; }
      function at(P, s) {
        for (let i = 0; i < P.seg.length; i++) {
          if (s <= P.seg[i]) { const a = P.pts[i], b = P.pts[i + 1], f = s / P.seg[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; }
          s -= P.seg[i];
        }
        return P.pts[P.pts.length - 1];
      }
      const P = {
        s: mk([[L, BY - 12], [L, T], [R, T], [R, B], [L, B], [L, BY + 12]]),
        m1: mk([[L, BY - 12], [L, T], [J, T]]), m2: mk([[J, B], [L, B], [L, BY + 12]]),
        b1: mk([[J, T], [J, B]]), b2: mk([[J, T], [R, T], [R, B], [J, B]])
      };
      const ph = {}, SP = 22;
      function dots(key, path, I, dt) {
        ph[key] = ((ph[key] || 0) + Math.min(320, 80 * I) * dt) % SP;
        for (let s = ph[key]; s < path.tot; s += SP) { const [x, y] = at(path, s); k.circle(x, y, 3.2, C.blue); }
      }
      function res(x, y, vert) { if (vert) k.rect(x - 12, y - 32, 24, 64, C.paper, C.ink, 2); else k.rect(x - 32, y - 12, 64, 24, C.paper, C.ink, 2); }
      function sideLabels(x, name, V, I) {
        k.text(name, x + 20, BY - 20, C.ink, 13, 'left', 600);
        k.text(sf(V, 3) + ' V', x + 20, BY, C.green, 13, 'left', 700);
        if (I != null) k.text(sf(I, 3) + ' A', x + 20, BY + 20, C.blue, 13, 'left', 700);
      }
      return {
        frame(dt) {
          const V = vs.value, R1 = r1.value, R2 = r2.value, ser = mode.value === 's';
          const Rt = ser ? R1 + R2 : R1 * R2 / (R1 + R2), I = V / Rt;
          k.clear();
          if (ser) {
            poly(k, P.s.pts, C.ink, 2.5);
            dots('s', P.s, I, dt);
          } else {
            for (const q of ['m1', 'm2', 'b1', 'b2']) poly(k, P[q].pts, C.ink, 2.5);
            dots('m', P.m1, I, dt); dots('m', P.m2, I, 0);
            dots('b1', P.b1, V / R1, dt); dots('b2', P.b2, V / R2, dt);
            k.circle(J, T, 4.5, C.ink); k.circle(J, B, 4.5, C.ink);
          }
          // battery (long plate +)
          k.line(L - 22, BY - 6, L + 22, BY - 6, C.ink, 3); k.line(L - 11, BY + 6, L + 11, BY + 6, C.ink, 7);
          k.text('+', L - 34, BY - 9, C.ink, 15, 'center', 700); k.text('−', L - 34, BY + 9, C.ink, 15, 'center', 700);
          k.text(V.toFixed(1) + ' V', L + 30, BY, C.ink, 14, 'left', 700);
          // ammeter in the main line
          k.circle(AX, T, 15, C.paper, C.ink, 2); k.text('A', AX, T + 1, C.ink, 14, 'center', 700);
          k.text(sf(I, 3) + ' A', AX, T + 30, C.blue, 13, 'center', 700);
          if (ser) {
            res(340, T); res(R, BY, true);
            k.text('R₁ = ' + R1 + ' Ω', 340, T - 26, C.ink, 13, 'center', 600);
            k.text(sf(I * R1, 3) + ' V', 340, T + 28, C.green, 13, 'center', 700);
            sideLabels(R, 'R₂ = ' + R2 + ' Ω', I * R2, null);
            k.text('Series: the same current flows through both; the p.d. is shared.', 300, 314, C.soft, 13, 'center');
          } else {
            res(J, BY, true); res(R, BY, true);
            sideLabels(J, 'R₁ = ' + R1 + ' Ω', V, V / R1);
            sideLabels(R, 'R₂ = ' + R2 + ' Ω', V, V / R2);
            k.text('Parallel: each branch gets the full p.d.; the current splits.', 300, 314, C.soft, 13, 'center');
          }
          k.readout(`Total resistance <b>${sf(Rt, 3)} Ω</b> · Current <b>${sf(I, 3)} A</b> · Power <b>${sf(V * I, 3)} W</b>`);
          return true;
        }
      };
    }
  });

  /* 5. The motor effect -------------------------------------------------------------------------------- */
  PB.sim('motor', {
    title: 'The motor effect',
    try: 'Reverse the current and watch the force flip.',
    build(k) {
      const C = k.C, LEN = 0.1, CX = 300, CY = 168;
      const cur = k.slider('Current', -5, 5, 0.5, 3, (v) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + ' A');
      const bf = k.slider('Field B', 0, 1, 0.05, 0.5, (v) => v.toFixed(2) + ' T');
      let y = 0, vy = 0;
      return {
        frame(dt) {
          const I = cur.value, B = bf.value, F = B * Math.abs(I) * LEN, up = I > 0; // + = out of the page: force up
          const target = F === 0 ? 0 : (up ? -1 : 1) * F / 0.5 * 22;
          if (dt > 0) { vy += (-140 * (y - target) - 13 * vy) * dt; y += vy * dt; }
          const moving = Math.abs(vy) > 0.3 || Math.abs(y - target) > 0.3;
          if (!moving) { y = target; vy = 0; }
          const ctx = k.ctx, wy = CY + y;
          k.clear();
          k.rect(40, 56, 120, 224, NPOLE, C.red, 2); k.text('N', 100, 168, C.red, 40, 'center', 800);
          k.rect(440, 56, 120, 224, SPOLE, C.blue, 2); k.text('S', 500, 168, C.blue, 40, 'center', 800);
          if (B > 0) {
            ctx.globalAlpha = 0.25 + 0.75 * B;
            for (const fy of [80, 124, 168, 212, 256]) { k.line(160, fy, 440, fy, C.teal, 1.5); k.arrow(378, fy, 398, fy, C.teal, 1.5); }
            ctx.globalAlpha = 1;
            k.text('field', 166, 68, C.teal, 12, 'left', 600);
          }
          k.circle(CX, wy, 20, C.paper, C.blue, 3);
          if (I > 0) k.circle(CX, wy, 5.5, C.blue);
          else if (I < 0) { k.line(CX - 9, wy - 9, CX + 9, wy + 9, C.blue, 3); k.line(CX - 9, wy + 9, CX + 9, wy - 9, C.blue, 3); }
          if (F > 0) {
            const len = 18 + F / 0.5 * 50, s = up ? -1 : 1, y0 = wy + s * 24;
            k.arrow(CX, y0, CX, y0 + s * len, C.orange, 5);
            tag(k, 'F = ' + sf(F, 2) + ' N', CX + 14, y0 + s * len * 0.6, C.orange, 14, 'left', 700);
          }
          k.text(I > 0 ? 'Current out of the page  ⊙' : I < 0 ? 'Current into the page  ⊗' : 'No current', CX, 24, C.blue, 14, 'center', 700);
          k.text("Fleming's left-hand rule:", 300, 302, C.soft, 12.5, 'center', 600); k.text('First finger = Field · seCond = Current · thuMb = Motion', 300, 320, C.soft, 12, 'center');
          k.readout(F === 0
            ? `Force <b>0 N</b> · ${B === 0 ? 'no magnetic field' : 'no current'}`
            : `Force F = BIL = <b>${sf(F, 2)} N</b> ${up ? 'upwards' : 'downwards'} · Wire length <b>0.10 m</b>`);
          return moving;
        }
      };
    }
  });

  /* 6. Electromagnetic induction ----------------------------------------------------------------------- */
  PB.sim('induction', {
    title: 'Electromagnetic induction',
    try: 'Push the magnet in fast, then slowly, and compare the needle.',
    build(k) {
      k.aspect = 0.62;
      const C = k.C, AY = 140, ML = 150, MH = 36, CU = '#e39a5f', CUB = '#7a5236', COIL = [];
      for (let x = 322; x <= 482; x += 16) COIL.push(x);
      const XC = 402, REST = 40, IN = XC - ML / 2, PXPS = 500; // 1 px = 2 mm, so 1 m/s = 500 px/s
      const flux = (m) => { const c = m + ML / 2; let s = 0; for (const x of COIL) { const d = (x - c) / 46; s += 1 / Math.pow(1 + d * d, 1.5); } return s; };
      let g = 0; for (let m = -100; m < 600; m++) g = Math.max(g, Math.abs(flux(m + 0.5) - flux(m - 0.5)));
      const K = 50 / (g * PXPS); // 50 mV at the steepest point at 1 m/s
      let mx = REST, auto = null, drag = null, prevPhi = null, emf = 0, needle = 0, peak = 0;
      k.button('Push in', () => { auto = IN; peak = 0; }, true);
      k.button('Pull out', () => { auto = REST; peak = 0; });
      const spd = k.slider('Speed', 0.1, 1, 0.1, 0.5, (v) => v.toFixed(1) + ' m/s');
      k.pointer((type, x, y) => {
        const over = x > mx - 6 && x < mx + ML + 6 && Math.abs(y - AY) < MH / 2 + 12;
        if (type === 'down' && over) { drag = x - mx; auto = null; peak = 0; }
        else if (type === 'move' && drag != null) mx = clamp(x - drag, 10, 450);
        else if (type === 'up') drag = null;
        k.ctx.canvas.style.cursor = drag != null ? 'grabbing' : over ? 'grab' : '';
      });
      return {
        frame(dt) {
          if (auto != null && dt > 0) {
            const st = spd.value * PXPS * dt;
            if (Math.abs(auto - mx) <= st) { mx = auto; auto = null; } else mx += Math.sign(auto - mx) * st;
          }
          const phi = flux(mx);
          if (dt > 0 && prevPhi != null) emf += ((phi - prevPhi) / dt * K - emf) * Math.min(1, dt / 0.05);
          prevPhi = phi;
          if (dt > 0) needle += (clamp(emf / 50, -1.1, 1.1) - needle) * Math.min(1, dt / 0.06);
          peak = Math.max(peak, Math.abs(emf));
          const ctx = k.ctx, X0 = COIL[0], X1 = COIL[COIL.length - 1];
          k.clear();
          k.text('Drag the magnet, or use the buttons', 16, 24, C.soft, 13);
          k.text('Coil', XC, 80, C.soft, 13, 'center', 600);
          // wires and meter
          poly(k, [[X0, AY + 44], [X0, 322], [326, 322]], CU, 2);
          poly(k, [[X1, AY + 44], [X1, 322], [478, 322]], CU, 2);
          ctx.fillStyle = C.paper; ctx.strokeStyle = C.line; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect ? ctx.roundRect(326, 270, 152, 94, 10) : ctx.rect(326, 270, 152, 94); ctx.fill(); ctx.stroke();
          const PX = XC, PY = 352;
          ctx.strokeStyle = C.soft; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(PX, PY, 54, -Math.PI / 2 - 60 * DEG, -Math.PI / 2 + 60 * DEG); ctx.stroke();
          for (let a = -60; a <= 60; a += 15) { const r = a * DEG, l = a === 0 ? 10 : 6; k.line(PX + 54 * Math.sin(r), PY - 54 * Math.cos(r), PX + (54 - l) * Math.sin(r), PY - (54 - l) * Math.cos(r), C.soft, 1.5); }
          k.text('0', PX, PY - 66, C.ink, 12, 'center', 700);
          k.text('−', PX - 62, PY - 40, C.ink, 14, 'center', 700); k.text('+', PX + 62, PY - 40, C.ink, 14, 'center', 700);
          k.text('mV', PX + 52, PY - 6, C.soft, 12, 'center');
          const na = needle * 60 * DEG;
          k.line(PX, PY, PX + 50 * Math.sin(na), PY - 50 * Math.cos(na), C.ink, 2.5); k.circle(PX, PY, 4, C.ink);
          k.text('Centre-zero meter', 316, 344, C.soft, 12, 'right');
          // coil back halves, magnet, coil front halves
          ctx.lineWidth = 2; ctx.strokeStyle = CUB;
          for (const x of COIL) { ctx.beginPath(); ctx.ellipse(x, AY, 8, 44, 0, Math.PI / 2, Math.PI * 1.5); ctx.stroke(); }
          k.rect(mx, AY - MH / 2, ML / 2, MH, SPOLE, C.blue, 2); k.rect(mx + ML / 2, AY - MH / 2, ML / 2, MH, NPOLE, C.red, 2);
          k.text('S', mx + ML / 4, AY + 1, C.blue, 18, 'center', 800); k.text('N', mx + ML * 0.75, AY + 1, C.red, 18, 'center', 800);
          ctx.lineWidth = 2.5; ctx.strokeStyle = CU;
          for (const x of COIL) { ctx.beginPath(); ctx.ellipse(x, AY, 8, 44, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke(); }
          const e = Math.abs(emf) < 0.05 ? 0 : emf;
          k.readout(`Induced e.m.f. <b>${e === 0 ? '0' : (e > 0 ? '+' : '−') + Math.abs(e).toFixed(1)} mV</b> · Peak <b>${peak.toFixed(1)} mV</b> · Faster = bigger e.m.f.`);
          const busy = auto != null || drag != null || Math.abs(emf) > 0.02 || Math.abs(needle) > 0.002;
          if (!busy) { emf = 0; needle = 0; }
          return busy;
        }
      };
    }
  });

  /* 7. Electric fields --------------------------------------------------------------------------------- */
  PB.sim('efield', {
    title: 'Electric fields',
    try: 'Drag a charge, then move the small test charge around.',
    build(k) {
      const C = k.C, KQ = 45e6; // k·q for 5 nC, with 1 px = 1 mm: E = KQ / r(px)² in N/C
      const qs = [{ x: 210, y: 168, s: 1 }, { x: 390, y: 168, s: -1 }];
      const pair = k.choice([['pm', '+ and −'], ['pp', '+ and +']], 'pm', (v) => { qs[1].s = v === 'pm' ? -1 : 1; });
      const test = { x: 300, y: 72 };
      let drag = null;
      const E = (x, y) => {
        let ex = 0, ey = 0;
        for (const q of qs) {
          const dx = x - q.x, dy = y - q.y, r = Math.hypot(dx, dy); if (r < 1e-6) continue;
          const rr = Math.max(r, 16), e = q.s * KQ / (rr * rr); ex += e * dx / r; ey += e * dy / r;
        }
        return [ex, ey];
      };
      k.pointer((t, x, y) => {
        x = clamp(x, 12, 588); y = clamp(y, 12, k.h - 12);
        if (t === 'down') { drag = qs.find((q) => Math.hypot(q.x - x, q.y - y) < 26) || test; }
        if ((t === 'down' && drag === test) || t === 'hover') { test.x = x; test.y = y; }
        else if (t === 'move' && drag) {
          drag.x = x; drag.y = y;
          if (drag !== test) {
            const o = qs[0] === drag ? qs[1] : qs[0], d = Math.hypot(drag.x - o.x, drag.y - o.y);
            if (d < 44) { const ux = d ? (drag.x - o.x) / d : 1, uy = d ? (drag.y - o.y) / d : 0; drag.x = o.x + ux * 44; drag.y = o.y + uy * 44; }
          } else { test.x = x; test.y = y; }
        } else if (t === 'up') drag = null;
      });
      const fmtE = (m) => Number(m.toPrecision(2)).toLocaleString('en-GB');
      return {
        frame() {
          const ctx = k.ctx;
          k.clear();
          for (let gy = 18; gy < k.h; gy += 30) for (let gx = 15; gx < 600; gx += 30) {
            if (qs.some((q) => Math.hypot(q.x - gx, q.y - gy) < 22)) continue;
            const [ex, ey] = E(gx, gy), m = Math.hypot(ex, ey); if (m < 1e-9) continue;
            const lg = Math.log10(m / 100), len = clamp(7 + 2.5 * lg, 7, 15), ux = ex / m * len / 2, uy = ey / m * len / 2;
            ctx.globalAlpha = clamp(0.16 + 0.24 * lg, 0.16, 0.85);
            k.arrow(gx - ux, gy - uy, gx + ux, gy + uy, C.ink, 1.6);
          }
          ctx.globalAlpha = 1;
          for (const q of qs) { k.circle(q.x, q.y, 17, q.s > 0 ? C.red : C.blue); k.text(q.s > 0 ? '+' : '−', q.x, q.y + 1, C.onFill, 22, 'center', 800); }
          const [ex, ey] = E(test.x, test.y), m = Math.hypot(ex, ey);
          if (m > 0) { const len = Math.min(80, 30 * Math.log10(1 + m / 300)); k.arrow(test.x, test.y, test.x + ex / m * (len + 8), test.y + ey / m * (len + 8), C.orange, 3); }
          k.circle(test.x, test.y, 7.5, C.paper, C.ink, 1.5); k.text('+', test.x, test.y + 0.5, C.ink, 12, 'center', 800);
          k.text('test charge', test.x + 12, test.y - 14, C.soft, 12, 'left', 600);
          k.readout(`Field at the test charge <b>${fmtE(m)} N/C</b> · Charges <b>${pair.value === 'pm' ? '+5 nC and −5 nC' : '+5 nC each'}</b> · Arrows <b>3 cm</b> apart`);
          return false;
        }
      };
    }
  });

  /* 8. Doppler effect ---------------------------------------------------------------------------------- */
  PB.sim('doppler', {
    title: 'Doppler effect',
    try: 'Speed the source up, then push it past the wave speed.',
    build(k) {
      const C = k.C, VW = 70, PER = 0.45, Y = 168, F0 = 440, VS = 340;
      const sp = k.slider('Source speed', 0, 1.2, 0.05, 0.5, (v) => `${v.toFixed(2)} × wave speed (${Math.round(v * VS)} m/s)`);
      let x = 90, tt = 0, next = 0; const fronts = [];
      function step(dt) {
        tt += dt; x += sp.value * VW * dt;
        if (x > 510) x = 90;
        while (tt >= next) { fronts.push({ x: x - sp.value * VW * (tt - next), t: next }); next += PER; }
        while (fronts.length && VW * (tt - fronts[0].t) > 760) fronts.shift();
      }
      for (let i = 0; i < 150; i++) step(0.02);
      function person(px, s, align) {
        k.circle(px, Y - 16, 7, C.ink); k.line(px, Y - 8, px, Y + 16, C.ink, 3);
        k.line(px, Y + 16, px - 7, Y + 32, C.ink, 3); k.line(px, Y + 16, px + 7, Y + 32, C.ink, 3);
        k.line(px - 9, Y, px + 9, Y, C.ink, 3);
        tag(k, s, align === 'left' ? 8 : 592, Y - 44, C.ink, 13, align, 700);
      }
      return {
        frame(dt) {
          if (dt > 0) step(dt);
          const ctx = k.ctx, m = sp.value;
          k.clear();
          for (const f of fronts) {
            const r = VW * (tt - f.t); if (r <= 0) continue;
            ctx.globalAlpha = clamp(1 - r / 640, 0.12, 0.85); k.circle(f.x, Y, r, null, C.blue, 2);
          }
          ctx.globalAlpha = 1;
          if (m >= 1) {
            const th = Math.asin(1 / m), Lc = 900;
            k.line(x, Y, x - Lc * Math.cos(th), Y - Lc * Math.sin(th), C.red, 2.5);
            k.line(x, Y, x - Lc * Math.cos(th), Y + Lc * Math.sin(th), C.red, 2.5);
            tag(k, m > 1 ? 'Faster than the wave: shock wave' : 'As fast as the wave: shock wave', clamp(x, 150, 450), 24, C.red, 14, 'center', 700);
          }
          k.circle(x, Y, 9, C.blue);
          if (m > 0) k.arrow(x + 12, Y, x + 16 + 36 * m, Y, C.ink, 2.5);
          const fF = F0 / (1 - m), fB = F0 / (1 + m);
          person(26, `Hears ${Math.round(fB)} Hz`, 'left');
          person(574, m >= 1 ? 'Silence, then a boom' : `Hears ${Math.round(fF)} Hz`, 'right');
          tag(k, 'Source plays 440 Hz', 300, 318, C.soft, 13, 'center', 600);
          k.readout(`In front <b>${m >= 1 ? 'shock wave' : Math.round(fF) + ' Hz'}</b> · Behind <b>${Math.round(fB)} Hz</b> · Source <b>440 Hz</b>, sound at <b>340 m/s</b>`);
          return true;
        }
      };
    }
  });

  /* 9. Two-source interference ------------------------------------------------------------------------- */
  PB.sim('interference', {
    title: 'Two-source interference',
    try: 'Move the sources closer together and watch the fringes spread out.',
    build(k) {
      const C = k.C, S = 3, GW = 146, GH = 112, RW = GW * S, HH = GH * S, PXCM = 10, SX = 20, SCX = 440, D = (SCX - SX) / PXCM, YM = HH / 2;
      let dirty = true, last = -1, kr1 = null, kr2 = null;
      const lam = k.slider('Wavelength λ', 1.5, 3, 0.1, 2, (v) => v.toFixed(1) + ' cm', () => { dirty = true; });
      const sep = k.slider('Source separation a', 4, 12, 0.5, 8, (v) => v.toFixed(1) + ' cm', () => { dirty = true; });
      const off = document.createElement('canvas'); off.width = GW; off.height = GH;
      const octx = off.getContext('2d'), img = octx.createImageData(GW, GH);
      let scr = [], firstMax = null;
      const src = () => { const a = sep.value * PXCM; return [YM - a / 2, YM + a / 2]; };
      function prep() {
        const kk = TAU / (lam.value * PXCM), [y1, y2] = src();
        kr1 = new Float32Array(GW * GH); kr2 = new Float32Array(GW * GH);
        for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
          const px = (i + 0.5) * S, py = (j + 0.5) * S, q = j * GW + i;
          kr1[q] = kk * Math.hypot(px - SX, py - y1); kr2[q] = kk * Math.hypot(px - SX, py - y2);
        }
        const lp = lam.value * PXCM, dl = (y) => Math.abs(Math.hypot(SCX - SX, y - y2) - Math.hypot(SCX - SX, y - y1));
        scr = []; for (let y = 0; y < HH; y += 2) scr.push(Math.cos(Math.PI * dl(y + 1) / lp) ** 2);
        firstMax = null;
        if (dl(YM - 4000) > lp) { let lo = YM, hi = YM - 4000; for (let n = 0; n < 50; n++) { const mid = (lo + hi) / 2; if (dl(mid) < lp) lo = mid; else hi = mid; } firstMax = lo; }
      }
      function render(t) {
        const d = img.data, w = TAU * 0.8 * t;
        for (let q = 0, p = 0; q < kr1.length; q++, p += 4) {
          const v = (Math.cos(kr1[q] - w) + Math.cos(kr2[q] - w) + 2) / 4; // 0 trough … 1 crest
          d[p] = 16 + 82 * v; d[p + 1] = 19 + 120 * v; d[p + 2] = 47 + 165 * v; d[p + 3] = 255; // dark trough … blue crest
        }
        octx.putImageData(img, 0, 0);
      }
      return {
        frame(dt, t) {
          const ctx = k.ctx;
          if (dirty) { prep(); dirty = false; last = -1; }
          if (last < 0 || t - last >= 1 / 15 || t < last) { render(t); last = t; }
          k.clear();
          ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, RW, HH);
          const [y1, y2] = src();
          for (const yy of [y1, y2]) k.circle(SX, yy, 5, C.ink, C.bg, 2);
          // screen strip and brightness graph
          k.rect(SCX, 0, 18, HH, C.onFill);
          const gr = ctx.createLinearGradient(0, 0, 0, HH);
          scr.forEach((I, n) => gr.addColorStop(clamp((n * 2 + 1) / HH, 0, 1), `rgba(255,226,120,${I.toFixed(3)})`));
          ctx.fillStyle = gr; ctx.fillRect(SCX, 0, 18, HH);
          k.rect(462, 0, 138, HH, C.paper); k.line(462, 0, 462, HH, C.line, 1);
          const pts = scr.map((I, n) => [470 + I * 110, n * 2 + 1]);
          poly(k, pts, C.blue, 2);
          k.line(470, 0, 470, HH, C.grid, 1);
          if (firstMax != null && YM - firstMax < YM - 14) {
            const xb = 590;
            k.line(xb, firstMax, xb, YM, C.ink, 1.5); k.line(xb - 6, firstMax, xb + 6, firstMax, C.ink, 1.5); k.line(xb - 6, YM, xb + 6, YM, C.ink, 1.5);
            tag(k, 'x', xb - 12, (firstMax + YM) / 2, C.ink, 14, 'center', 700, C.paper);
          }
          else { tag(k, 'Next bright fringe', 531, HH - 40, C.soft, 12, 'center', 600, C.paper); tag(k, 'is off the screen', 531, HH - 22, C.soft, 12, 'center', 600, C.paper); }
          tag(k, 'Screen', 531, 14, C.ink, 13, 'center', 700, C.paper);
          const x = lam.value * D / sep.value;
          k.readout(`Fringe spacing x = λD/a = <b>${x.toFixed(1)} cm</b> (screen D = <b>${D} cm</b> away)`);
          return true;
        }
      };
    }
  });

  /* 10. Photoelectric effect --------------------------------------------------------------------------- */
  function band(nm) { return nm < 380 ? 'UV' : nm < 450 ? 'violet' : nm < 495 ? 'blue' : nm < 570 ? 'green' : nm < 590 ? 'yellow' : nm < 620 ? 'orange' : nm <= 750 ? 'red' : 'IR'; }
  function wlRGB(nm) {
    if (nm < 380) return [160, 120, 255];
    if (nm > 750) return [215, 80, 80];
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1;
    return [r, g, b].map((c) => Math.round(90 + c * 165)); // lifted so every colour reads on the night picture
  }
  PB.sim('photo', {
    title: 'Photoelectric effect',
    try: 'Make red light very bright, then switch to violet.',
    build(k) {
      const C = k.C, HC = 1239.84, PHI = { na: [2.28, 'Sodium'], zn: [4.3, 'Zinc'] };
      const wl = k.slider('Wavelength', 150, 900, 5, 400, (v) => `${v} nm (${band(v)})`);
      const it = k.slider('Intensity', 0, 100, 5, 60, (v) => v + '%');
      const metal = k.choice([['na', 'Sodium (2.28 eV)'], ['zn', 'Zinc (4.3 eV)']], 'na');
      const LX = 114, LY0 = 44, LY1 = 68, PY = 262, PX0 = 320, PX1 = 470;
      const photons = [], elec = []; let acc = 0;
      return {
        frame(dt) {
          const ctx = k.ctx, nm = wl.value, I = it.value / 100, E = HC / nm, [phi, name] = PHI[metal.value], KE = E - phi;
          const [cr, cg, cb] = wlRGB(nm), col = `rgb(${cr},${cg},${cb})`;
          // new photons (rate ∝ intensity); each that lands may free one electron
          acc += I * 26 * dt;
          while (acc >= 1) { acc -= 1; photons.push({ s: 0, y0: LY0 + 4 + Math.random() * (LY1 - LY0 - 8), ex: PX0 + 10 + Math.random() * (PX1 - PX0 - 20) }); }
          for (let n = photons.length - 1; n >= 0; n--) {
            const p = photons[n]; p.s += dt / 0.9;
            if (p.s >= 1) {
              photons.splice(n, 1);
              if (KE > 0 && Math.random() < 0.6) { const a = (Math.random() - 0.5) * 1.1, v = 70 * Math.sqrt(KE) * (0.9 + 0.1 * Math.random()); elec.push({ x: p.ex, y: PY - 5, vx: v * Math.sin(a), vy: -v * Math.cos(a) }); }
            }
          }
          for (let n = elec.length - 1; n >= 0; n--) { const e = elec[n]; e.x += e.vx * dt; e.y += e.vy * dt; if (e.y < -10 || e.x < -10 || e.x > 610) elec.splice(n, 1); }
          k.clear();
          // beam
          if (I > 0) {
            ctx.globalAlpha = 0.08 + 0.14 * I; ctx.fillStyle = col;
            ctx.beginPath(); ctx.moveTo(LX, LY0); ctx.lineTo(PX1, PY); ctx.lineTo(PX0, PY); ctx.lineTo(LX, LY1); ctx.closePath(); ctx.fill();
            ctx.globalAlpha = 1;
          }
          // lamp
          k.rect(30, 36, 84, 40, PANEL, C.line, 1); k.rect(LX - 4, LY0 - 2, 6, LY1 - LY0 + 4, col);
          k.text('Lamp', 72, 92, C.soft, 12, 'center', 600);
          k.text(`${band(nm) === 'UV' || band(nm) === 'IR' ? band(nm) + ' (invisible)' : band(nm)[0].toUpperCase() + band(nm).slice(1) + ' light'}, ${nm} nm`, 16, 124, col, 14, 'left', 700);
          // photons as short wiggles
          for (const p of photons) {
            const x0 = LX, y0 = p.y0, dx = p.ex - x0, dy = PY - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
            const cx = x0 + dx * p.s, cy = y0 + dy * p.s, pts = [];
            for (let q = -10; q <= 10; q += 2) { const o = 3.5 * Math.sin(q * 0.75 + p.s * 40); pts.push([cx + ux * q - uy * o, cy + uy * q + ux * o]); }
            poly(k, pts, col, 2);
          }
          // plate
          k.rect(250, PY, 290, 18, '#3a4086', C.soft, 1.5);
          k.text(`${name} plate · work function φ = ${phi} eV`, 395, 302, C.ink, 13, 'center', 600);
          for (const e of elec) k.circle(e.x, e.y, 4, C.blue);
          k.circle(498, 24, 4, C.blue); k.text('electron', 508, 24, C.soft, 12);
          if (KE <= 0 && I > 0) tag(k, 'No electrons escape', 395, 230, C.red, 14, 'center', 700);
          k.readout(KE > 0
            ? `Photon energy hf = <b>${E.toFixed(2)} eV</b> · Max KE = hf − φ = <b>${KE.toFixed(2)} eV</b>`
            : `Photon energy hf = <b>${E.toFixed(2)} eV</b> · <b>No electrons: photon energy below work function</b>`);
          return I > 0 || photons.length > 0 || elec.length > 0;
        }
      };
    }
  });
})();
