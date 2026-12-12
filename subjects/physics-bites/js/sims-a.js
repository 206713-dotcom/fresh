/* Physics Bites: simulations, set A (mechanics, energy, gases, heating, decay, capacitors).
   Each one registers with PB.sim(id, def); see sim-kit.js for the kit. */
(function () {
  const PB = window.PB;
  if (!PB || !PB.sim) return;
  const g = 9.8, PI = Math.PI;
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  /* Solid objects on the night picture (roads, beams, supports, pistons): a lighter indigo, never a white block */
  const SOLID = '#232866', SOLID2 = '#343a85';

  /* Number with d decimals, a real minus sign and no "-0.0" */
  function fx(v, d) {
    let s = (+v).toFixed(d || 0);
    if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);
    return s.replace('-', '−');
  }
  function nice(range, n) {
    if (!(range > 0)) return 1;
    const raw = range / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
  }
  function niceCeil(v, n) { const s = nice(v, n || 5); return Math.max(s, Math.ceil(v / s - 1e-9) * s); }
  function decs(step) { return Math.max(0, -Math.floor(Math.log10(step) + 1e-9)); }

  function dline(k, x1, y1, x2, y2, c, w, dash) {
    const ctx = k.ctx; ctx.save(); ctx.setLineDash(dash || [5, 5]); k.line(x1, y1, x2, y2, c, w || 1.5); ctx.restore();
  }

  /* A graph box with grid, tick numbers, a title above and an axis name below.
     o = { x0, x1, y0, y1, xt, yt (tick steps), title, xl } */
  function chart(k, x, y, w, h, o) {
    const ctx = k.ctx, C = k.C;
    const X = (v) => x + (v - o.x0) / (o.x1 - o.x0) * w, Y = (v) => y + h - (v - o.y0) / (o.y1 - o.y0) * h;
    k.rect(x, y, w, h, C.paper);
    const xs = o.xt || nice(o.x1 - o.x0, 5), ys = o.yt || nice(o.y1 - o.y0, 4);
    const xv = [], yv = [];
    for (let i = Math.ceil(o.x0 / xs - 1e-9); i * xs <= o.x1 + xs * 1e-6; i++) xv.push(i * xs);
    for (let i = Math.ceil(o.y0 / ys - 1e-9); i * ys <= o.y1 + ys * 1e-6; i++) yv.push(i * ys);
    ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.beginPath();
    xv.forEach((v) => { const p = Math.round(X(v)) + 0.5; ctx.moveTo(p, y); ctx.lineTo(p, y + h); });
    yv.forEach((v) => { const p = Math.round(Y(v)) + 0.5; ctx.moveTo(x, p); ctx.lineTo(x + w, p); });
    ctx.stroke();
    if (o.y0 < 0 && o.y1 > 0) k.line(x, Y(0), x + w, Y(0), C.line, 1);
    k.rect(x, y, w, h, null, C.line, 1);
    const xd = decs(xs), yd = decs(ys);
    xv.forEach((v) => k.text(fx(v, xd), X(v), y + h + 10, C.soft, 12, 'center'));
    yv.forEach((v) => k.text(fx(v, yd), x - 5, Y(v), C.soft, 12, 'right'));
    if (o.title) k.text(o.title, x, y - 12, C.ink, 13, 'left', 600);
    if (o.xl) k.text(o.xl, x + w, y + h + 25, C.soft, 12, 'right');
    return {
      X, Y,
      clip(fn) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore(); },
      plot(pts, color, lw, dash) {
        if (pts.length < 2) return;
        this.clip(() => {
          ctx.strokeStyle = color; ctx.lineWidth = lw || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
          if (dash) ctx.setLineDash(dash);
          ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])))); ctx.stroke();
        });
      },
      hline(v, color, dash) { if (v >= Math.min(o.y0, o.y1) && v <= Math.max(o.y0, o.y1)) dline(k, x, Y(v), x + w, Y(v), color, 1.5, dash); },
      vline(v, color, dash) { if (v >= o.x0 && v <= o.x1) dline(k, X(v), y, X(v), y + h, color, 1.5, dash); }
    };
  }

  /* ---------------------------------------------------------------- 1. Motion graphs */
  PB.sim('motion', {
    title: 'Motion graphs',
    try: 'Make the acceleration negative and watch the car slow down and stop.',
    build(k) {
      k.aspect = 0.62;
      const C = k.C, ctx = k.ctx, TEND = 8;
      let t = 0, run = false;
      const u = k.slider('Starting speed u', 0, 20, 1, 6, (v) => v + ' m/s', reset);
      const a = k.slider('Acceleration a', -3, 3, 0.5, 1.5, (v) => fx(v, 1) + ' m/s²', reset);
      const go = k.button('Go', () => { if (t > 0) reset(); else { run = true; go.textContent = 'Reset'; } }, true);
      function reset() { t = 0; run = false; go.textContent = 'Go'; }
      const tStop = () => (a.value < 0 ? u.value / -a.value : Infinity);
      function at(tt) { const ts = Math.min(tt, tStop()); return [u.value * ts + 0.5 * a.value * ts * ts, u.value + a.value * ts]; }

      function car(x) {
        ctx.fillStyle = C.blue; ctx.beginPath();
        ctx.moveTo(x - 50, 58); ctx.lineTo(x - 50, 46); ctx.lineTo(x - 38, 44); ctx.lineTo(x - 30, 33); ctx.lineTo(x - 14, 33);
        ctx.lineTo(x - 6, 44); ctx.lineTo(x, 46); ctx.lineTo(x, 58); ctx.closePath(); ctx.fill();
        k.circle(x - 39, 59, 6, C.soft); k.circle(x - 11, 59, 6, C.soft);
      }

      return {
        frame(dt) {
          if (run) { t += dt; if (t >= TEND) { t = TEND; run = false; } }
          const [s, v] = at(t);
          const sMax = niceCeil(Math.max(at(TEND)[0], 10));
          const vMax = niceCeil(Math.max(u.value, at(TEND)[1], 2) * 1.08);
          k.clear();
          // road with distance marks
          k.rect(0, 65, 600, 14, SOLID);
          const R0 = 60, R1 = 570, step = nice(sMax, 5);
          for (let d = 0; d <= sMax + 1e-9; d += step) {
            const px = R0 + d / sMax * (R1 - R0);
            k.line(px, 65, px, 79, C.line, 1.5);
            k.text(fx(d, decs(step)) + (d + step > sMax + 1e-9 ? ' m' : ''), px, 91, C.soft, 12, 'center');
          }
          car(R0 + s / sMax * (R1 - R0));
          // distance-time
          const n = 60, ts = tStop(), pts = [];
          for (let i = 0; i <= n; i++) pts.push(i * t / n);
          if (ts < t) pts.push(ts);
          pts.sort((p, q) => p - q);
          const dt1 = chart(k, 50, 134, 235, 180, { x0: 0, x1: TEND, y0: 0, y1: sMax, xt: 2, title: 'Distance (m)', xl: 'time (s)' });
          dt1.plot(pts.map((q) => [q, at(q)[0]]), C.blue);
          // velocity-time, with the area under it shaded
          const vt = chart(k, 345, 134, 235, 180, { x0: 0, x1: TEND, y0: 0, y1: vMax, xt: 2, title: 'Velocity (m/s)', xl: 'time (s)' });
          if (t > 0) {
            vt.clip(() => {
              ctx.fillStyle = 'rgba(127,180,255,0.18)'; ctx.beginPath(); ctx.moveTo(vt.X(0), vt.Y(0));
              pts.forEach((q) => ctx.lineTo(vt.X(q), vt.Y(at(q)[1]))); ctx.lineTo(vt.X(t), vt.Y(0)); ctx.closePath(); ctx.fill();
            });
            vt.plot(pts.map((q) => [q, at(q)[1]]), C.blue);
            if (t > 2.5) {
              const mid = at(t / 2)[1];
              if (vt.Y(0) - vt.Y(mid) > 40) k.text('area = distance', vt.X(t / 2), (vt.Y(0) + vt.Y(mid * 0.9)) / 2, C.blue, 12, 'center', 600);
            }
            // tangent on the distance-time graph: its slope is the speed now
            dt1.plot([[t - 1.3, s - 1.3 * v], [t + 1.3, s + 1.3 * v]], C.green, 2, [6, 4]);
            k.circle(dt1.X(t), dt1.Y(s), 4, C.blue);
            k.circle(vt.X(t), vt.Y(v), 4, C.blue);
            dline(k, 168, 302, 188, 302, C.green, 2, [5, 3]);
            k.text('slope = speed', 279, 302, C.green, 12, 'right', 600);
          } else {
            k.text('Press Go', vt.X(4), vt.Y(vMax / 2), C.soft, 13, 'center');
            k.text('Press Go', dt1.X(4), dt1.Y(sMax / 2), C.soft, 13, 'center');
          }
          k.readout(`Time <b>${fx(t, 1)} s</b> · Velocity <b>${fx(v, 1)} m/s</b> · Distance <b>${fx(s, 1)} m</b>`);
          return run;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 2. Projectiles */
  PB.sim('projectile', {
    title: 'Projectiles',
    try: 'Launch at 30°, then at 60° with the same speed: the range is the same.',
    build(k) {
      const C = k.C, ctx = k.ctx, GY = 296, OX = 40, S = 5.6;
      let cur = null, prev = null, tf = 0, fly = false;
      const ang = k.slider('Angle', 5, 85, 1, 45, (v) => v + '°');
      const spd = k.slider('Speed', 5, 30, 1, 20, (v) => v + ' m/s');
      k.button('Launch', () => { if (cur) prev = cur; cur = calc(spd.value, ang.value); tf = 0; fly = true; }, true);
      function calc(v, deg) {
        const th = deg * PI / 180, vx = v * Math.cos(th), vy = v * Math.sin(th);
        return { v, deg, vx, vy, T: 2 * vy / g, R: v * v * Math.sin(2 * th) / g, H: vy * vy / (2 * g) };
      }
      const P = (c, tt) => [OX + c.vx * tt * S, GY - (c.vy * tt - 0.5 * g * tt * tt) * S];
      function path(c, t1, col, w, dash) {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
        ctx.beginPath(); for (let i = 0; i <= 50; i++) { const p = P(c, t1 * i / 50); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
        ctx.stroke(); ctx.restore();
      }
      return {
        frame(dt) {
          if (fly) { tf += dt; if (tf >= cur.T) { tf = cur.T; fly = false; } }
          k.clear();
          k.rect(0, GY, 600, 40, SOLID); k.line(0, GY, 600, GY, C.line, 2);
          for (let m = 0; m <= 95; m += 10) { const px = OX + m * S; k.line(px, GY, px, GY + 6, C.soft, 1); k.text(m + (m === 90 ? ' m' : ''), px, GY + 18, C.soft, 12, 'center'); }
          if (prev) {
            path(prev, prev.T, C.soft, 1.5, [5, 5]);
            dline(k, 16, 18, 40, 18, C.soft, 1.5, [5, 5]);
            k.text(`last throw: ${prev.deg}°, ${prev.v} m/s, range ${fx(prev.R, 1)} m`, 48, 18, C.soft, 12);
          }
          // launcher and the launch velocity
          const th = ang.value * PI / 180, L = 2.4 * spd.value;
          k.arrow(OX, GY, OX + L * Math.cos(th), GY - L * Math.sin(th), C.blue, 2.5);
          ctx.fillStyle = C.soft; ctx.beginPath(); ctx.arc(OX, GY, 9, PI, 0); ctx.fill();
          if (cur) {
            path(cur, tf, C.blue, 2.5);
            const p = P(cur, tf);
            if (!fly) {
              const ax = OX + cur.vx * cur.T / 2 * S, ay = GY - cur.H * S;
              dline(k, ax, ay, ax, GY, C.green, 1.5, [4, 4]);
              k.text('max height ' + fx(cur.H, 1) + ' m', ax + 8, Math.max(ay - 12, 14), C.green, 13, 'left', 600);
              k.text('range ' + fx(cur.R, 1) + ' m', p[0], GY - 28, C.ink, 13, 'center', 600);
            }
            k.circle(p[0], p[1], 7, C.blue);
            if (fly) {
              const h = cur.vy * tf - 0.5 * g * tf * tf;
              k.readout(`Time <b>${fx(tf, 2)} s</b> · Height <b>${fx(h, 1)} m</b> · Across <b>${fx(cur.vx * tf, 1)} m</b>`);
            } else k.readout(`Range <b>${fx(cur.R, 1)} m</b> · Max height <b>${fx(cur.H, 1)} m</b> · Time of flight <b>${fx(cur.T, 2)} s</b>`);
          } else k.readout('Set the angle and speed, then press <b>Launch</b>.');
          return fly;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 3. Forces, F = ma */
  PB.sim('forces', {
    title: 'Force and acceleration',
    try: 'Double the mass and watch the acceleration halve.',
    build(k) {
      k.aspect = 0.6;
      const C = k.C, B = 0.5, TEND = 10, FS = 6; // drag = B v², arrow 6 px per newton
      let v = 0, t = 0, trace = [[0, 0]], scroll = 0;
      const F = k.slider('Push force', 0, 20, 1, 10, (x) => x + ' N', restartIfDone);
      const m = k.slider('Mass', 1, 10, 1, 2, (x) => x + ' kg', restartIfDone);
      const air = k.choice([['off', 'No air resistance'], ['on', 'Air resistance']], 'off', reset);
      k.button('Reset', reset, true);
      function reset() { v = 0; t = 0; trace = [[0, 0]]; scroll = 0; }
      function restartIfDone() { if (t >= TEND) reset(); }
      const drag = () => (air.value === 'on' ? B * v * v : 0);
      return {
        frame(dt) {
          if (t < TEND) {
            const n = 4, h = Math.min(dt, TEND - t) / n;
            for (let i = 0; i < n; i++) { v = Math.max(0, v + (F.value - drag()) / m.value * h); t += h; }
            if (dt > 0) trace.push([t, v]);
            scroll = (scroll + Math.min(v * 30, 900) * dt) % 40;
          }
          const D = drag(), Rf = F.value - D, acc = Rf / m.value;
          k.clear();
          // ground, moving marks show the speed
          k.line(0, 122, 600, 122, C.soft, 2);
          for (let x = -scroll; x < 600; x += 40) k.line(x, 122, x - 8, 132, C.line, 2);
          // trolley
          const x0 = 165, x1 = 265;
          k.rect(x0, 82, 100, 30, C.blue);
          k.text(m.value + ' kg', 215, 97, C.onFill, 13, 'center', 600);
          k.circle(x0 + 20, 115, 7, C.soft); k.circle(x1 - 20, 115, 7, C.soft);
          if (F.value > 0) {
            k.arrow(x1, 90, x1 + F.value * FS, 90, C.orange, 3);
            k.text('Push ' + F.value + ' N', x1 + 4, 72, C.orange, 13, 'left', 600);
          }
          if (D > 0.05) {
            k.arrow(x0, 104, x0 - D * FS, 104, C.red, 3);
            k.text('Drag ' + fx(D, 1) + ' N', x0 - 4, 72, C.red, 13, 'right', 600);
          }
          // resultant
          if (Math.abs(Rf) > 0.05) {
            k.arrow(215, 154, 215 + Rf * FS, 154, C.purple, 3);
            k.text('Resultant ' + fx(Rf, 1) + ' N', Rf > 0 ? 215 + Rf * FS + 10 : 215 + 10, 154, C.purple, 13, 'left', 600);
          } else k.text(v > 0.05 ? 'Forces balance: steady speed' : 'No resultant force', 215, 154, C.purple, 13, 'center', 600);
          // speed-time graph
          let vm = 0; trace.forEach((p) => { if (p[1] > vm) vm = p[1]; });
          const vt = air.value === 'on' ? Math.sqrt(F.value / B) : Infinity;
          const ahead = air.value === 'on' ? Math.max(v, vt) : v + F.value / m.value * (TEND - t);
          const ymax = niceCeil(Math.max(vm, ahead, 1) * 1.08);
          const ch = chart(k, 50, 192, 525, 122, { x0: 0, x1: TEND, y0: 0, y1: ymax, xt: 1, title: 'Speed (m/s)', xl: 'time (s)' });
          if (air.value === 'on' && vt > 0) {
            ch.hline(vt, C.red, [5, 5]);
            k.text('terminal speed ' + fx(vt, 1) + ' m/s', 568, ch.Y(vt) + (ch.Y(vt) < 206 ? 10 : -10), C.red, 12, 'right', 600);
          }
          ch.plot(trace, C.blue);
          k.readout(`Resultant force <b>${fx(Rf, 1)} N</b> · Acceleration <b>${fx(acc, 2)} m/s²</b> · Speed <b>${fx(v, 1)} m/s</b>`);
          return t < TEND;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 4. Mass on a spring */
  PB.sim('spring', {
    title: 'Mass on a spring',
    try: 'Make the mass 4 times bigger: the period only doubles.',
    build(k) {
      const C = k.C, ctx = k.ctx, A = 0.15, PXM = 400, TOP = 26, AX = 105, L0 = 80, GX = 225, GY = 30, GW = 355, GH = 280, WIN = 5;
      let x = A, v = 0, t = 0, still = 0, tr = [];
      const m = k.slider('Mass', 0.1, 2, 0.1, 0.5, (q) => fx(q, 1) + ' kg');
      const kk = k.slider('Spring constant k', 5, 100, 1, 20, (q) => q + ' N/m');
      const d = k.slider('Damping', 0, 1, 0.05, 0.1, (q) => fx(q, 2));
      k.button('Pull', () => { x = A; v = 0; tr = []; still = 0; }, true);
      const restEnd = () => { const e = m.value * g / kk.value; return TOP + L0 + 100 * e / (e + 0.5); };
      function spring(y1) {
        const n = 14, top = TOP + 6, bot = y1 - 6, seg = (bot - top) / n;
        ctx.strokeStyle = C.ink; ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.beginPath();
        ctx.moveTo(AX, TOP); ctx.lineTo(AX, top);
        for (let i = 0; i < n; i++) ctx.lineTo(AX + (i % 2 ? -12 : 12), top + seg * (i + 0.5));
        ctx.lineTo(AX, bot); ctx.lineTo(AX, y1); ctx.stroke();
      }
      return {
        frame(dt) {
          const w0 = Math.sqrt(kk.value / m.value), z = 0.2 * d.value;
          if (dt > 0) {
            const n = Math.ceil(dt / 0.002), h = dt / n;
            for (let i = 0; i < n; i++) { v += (-w0 * w0 * x - 2 * z * w0 * v) * h; x += v * h; }
            t += dt; tr.push([t, x]);
            while (tr.length > 2 && tr[1][0] < t - WIN) tr.shift();
            still = Math.abs(x) < 3e-4 && Math.abs(v) < 3e-3 ? still + dt : 0;
          }
          const T = 2 * PI * Math.sqrt(m.value / kk.value), e = m.value * g / kk.value;
          const bw = 36 + 22 * Math.cbrt(m.value / 2), bh = 26 + 14 * Math.cbrt(m.value / 2);
          const rest = restEnd(), end = rest + x * PXM, cy = end + bh / 2, restC = rest + bh / 2;
          k.clear();
          // support
          k.rect(55, TOP - 12, 100, 12, SOLID); k.line(55, TOP, 155, TOP, C.soft, 2);
          spring(end);
          k.rect(AX - bw / 2, end, bw, bh, C.blue);
          k.text(fx(m.value, 1) + ' kg', AX, cy, C.onFill, 12, 'center', 600);
          // graph: position against time, at the same height as the mass
          k.rect(GX, GY, GW, GH, C.paper, C.line, 1);
          k.text('Position against time (last 5 s)', GX, GY - 14, C.ink, 13, 'left', 600);
          dline(k, AX + bw / 2 + 4, restC, GX + GW, restC, C.line, 1.5, [5, 5]);
          k.text('rest', GX - 6, restC - 10, C.soft, 12, 'right');
          ctx.save(); ctx.beginPath(); ctx.rect(GX, GY, GW, GH); ctx.clip();
          ctx.strokeStyle = C.blue; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
          tr.forEach((p, i) => { const px = GX + GW - (t - p[0]) * GW / WIN, py = restC + p[1] * PXM; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
          ctx.stroke(); ctx.restore();
          k.circle(GX + GW, cy, 4, C.blue);
          // one period, to scale with the graph
          const by = GY + GH - 16, bx = GX + 12, bl = T * GW / WIN;
          k.line(bx, by, bx + bl, by, C.green, 2); k.line(bx, by - 6, bx, by + 6, C.green, 2); k.line(bx + bl, by - 6, bx + bl, by + 6, C.green, 2);
          k.text('one period T = ' + fx(T, 2) + ' s', bx, by - 16, C.green, 13, 'left', 600);
          k.readout(`Period <b>${fx(T, 2)} s</b> · Extension at rest <b>${e < 1 ? fx(e * 100, 1) + ' cm' : fx(e, 2) + ' m'}</b>`);
          return still < WIN;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 5. Moments on a see-saw */
  PB.sim('moments', {
    title: 'Moments',
    try: 'Drag the weights along the beam until it balances.',
    build(k) {
      const C = k.C, ctx = k.ctx, PX = 300, PY = 212, S = 240, HALF = 1.1, MAXT = 10 * PI / 180;
      let th = 0, drag = -1;
      const W = [k.slider('Left weight', 1, 10, 1, 6, (q) => q + ' N'), k.slider('Right weight', 1, 10, 1, 3, (q) => q + ' N')];
      const d = [0.4, 0.6];
      const size = (w) => 20 + 3 * w;
      const local = (i) => [(i ? 1 : -1) * d[i] * S, -5 - size(W[i].value) / 2];
      const world = ([lx, ly]) => [PX + lx * Math.cos(th) - ly * Math.sin(th), PY + lx * Math.sin(th) + ly * Math.cos(th)];
      const moment = (i) => W[i].value * d[i];
      k.pointer((type, x, y) => {
        if (type === 'down' || type === 'hover') {
          let hit = -1;
          for (let i = 0; i < 2; i++) { const [cx, cy] = world(local(i)); if (Math.hypot(x - cx, y - cy) < size(W[i].value) / 2 + 12) hit = i; }
          ctx.canvas.style.cursor = hit >= 0 ? 'grab' : '';
          if (type === 'down') drag = hit;
        } else if (type === 'move' && drag >= 0) {
          const lx = (x - PX) * Math.cos(th) + (y - PY) * Math.sin(th);
          d[drag] = clamp(Math.round(((drag ? 1 : -1) * lx / S) * 20) / 20, 0.1, 1.0);
        } else if (type === 'up') drag = -1;
      });
      return {
        frame(dt) {
          const ma = Math.round(moment(0) * 100), mc = Math.round(moment(1) * 100);
          const target = mc > ma ? MAXT : mc < ma ? -MAXT : 0;
          th += (target - th) * (1 - Math.exp(-dt * 5));
          k.clear();
          k.line(20, PY + 54, 580, PY + 54, C.line, 2);
          ctx.fillStyle = SOLID2; ctx.beginPath(); ctx.moveTo(PX, PY + 5); ctx.lineTo(PX - 26, PY + 54); ctx.lineTo(PX + 26, PY + 54); ctx.closePath(); ctx.fill();
          // beam, drawn turned with the tilt
          ctx.save(); ctx.translate(PX, PY); ctx.rotate(th);
          k.rect(-HALF * S, -5, 2 * HALF * S, 10, SOLID, C.soft, 1);
          for (let i = -10; i <= 10; i++) if (i) k.line(i * 0.1 * S, -5, i * 0.1 * S, i % 5 ? -1 : 3, C.soft, 1);
          for (let i = 0; i < 2; i++) {
            const s = size(W[i].value), lx = (i ? 1 : -1) * d[i] * S;
            k.rect(lx - s / 2, -5 - s, s, s, i ? C.green : C.blue);
            k.text(W[i].value + ' N', lx, -5 - s / 2, C.onFill, 12, 'center', 600);
            const col = i ? C.green : C.blue;
            k.line(0, 14, lx, 14, col, 1.5); k.line(0, 9, 0, 19, col, 1.5); k.line(lx, 9, lx, 19, col, 1.5);
            k.text(fx(d[i], 2) + ' m', lx / 2, 27, col, 12, 'center', 600);
          }
          ctx.restore();
          k.circle(PX, PY, 3.5, C.ink);
          for (let i = 0; i < 2; i++) {
            const [cx, cy] = world(local(i)), s = size(W[i].value);
            k.arrow(cx, cy + s / 2 + 2, cx, cy + s / 2 + 14 + 4 * W[i].value, C.orange, 2.5);
          }
          // the two moments
          k.text('Anticlockwise moment', 140, 24, C.soft, 13, 'center');
          k.text(`${W[0].value} N × ${fx(d[0], 2)} m = ${fx(moment(0), 2)} N m`, 140, 44, C.blue, 14, 'center', 600);
          k.text('Clockwise moment', 460, 24, C.soft, 13, 'center');
          k.text(`${W[1].value} N × ${fx(d[1], 2)} m = ${fx(moment(1), 2)} N m`, 460, 44, C.green, 14, 'center', 600);
          if (ma === mc) k.text('Balanced: the moments are equal', PX, 84, C.green, 15, 'center', 700);
          else k.text(ma > mc ? 'Turns anticlockwise' : 'Turns clockwise', PX, 84, C.soft, 14, 'center', 600);
          k.readout(`Anticlockwise <b>${fx(moment(0), 2)} N m</b> · Clockwise <b>${fx(moment(1), 2)} N m</b>`);
          return Math.abs(target - th) > 1e-4;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 6. Energy on a ramp */
  PB.sim('ramp', {
    title: 'Energy on a ramp',
    try: 'Turn friction on and watch the thermal bar grow while the total stays the same.',
    build(k) {
      const C = k.C, ctx = k.ctx, X0 = 220, GY = 300, S = 36.5, Q = 4.5, XM = 5.2, RB = 10, M = 1, FR = 0.18;
      const f = (x) => x * x / Q, fp = (x) => 2 * x / Q;
      let x = 0, u = 0, E = 0, E0 = 0, moving = false, vb = null;
      const H = k.slider('Release height', 1, 5, 0.5, 3, (q) => fx(q, 1) + ' m', place);
      const fr = k.choice([['off', 'No friction'], ['on', 'Friction']], 'off', place);
      const btn = k.button('Release', () => { if (moving || x !== -Math.sqrt(Q * H.value)) place(); else moving = true; btn.textContent = moving ? 'Reset' : 'Release'; }, true);
      function place() { x = -Math.sqrt(Q * H.value); u = 0; E0 = E = M * g * H.value; moving = false; vb = null; btn.textContent = 'Release'; }
      place();
      const P = (xm, ym) => [X0 + xm * S, GY - ym * S];
      function step(h) {
        const sl = fp(x), c = 1 / Math.sqrt(1 + sl * sl);
        u += -g * sl * c * h;
        if (fr.value === 'on') E -= FR * u * u * h * M;
        const xn = clamp(x + u * c * h, -XM, XM);
        const left = E - M * g * f(xn);
        if (left <= 0) u = 0; else u = Math.sign(u || -sl) * Math.sqrt(2 * left / M);
        if ((x < 0) !== (xn < 0)) vb = Math.abs(u);
        x = xn;
      }
      return {
        frame(dt) {
          if (moving) {
            const n = 6; for (let i = 0; i < n; i++) step(dt / n);
            if (fr.value === 'on' && E < 0.004 * E0) { E = 0; x = 0; u = 0; moving = false; btn.textContent = 'Reset'; }
          }
          const ke = 0.5 * M * u * u, gpe = M * g * f(x), th = Math.max(0, E0 - ke - gpe);
          k.clear();
          // track
          ctx.beginPath();
          for (let i = 0; i <= 60; i++) { const xm = -XM + 2 * XM * i / 60, [px, py] = P(xm, f(xm)); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
          ctx.lineTo(X0 + XM * S, 330); ctx.lineTo(X0 - XM * S, 330); ctx.closePath(); ctx.fillStyle = SOLID; ctx.fill();
          ctx.beginPath();
          for (let i = 0; i <= 60; i++) { const xm = -XM + 2 * XM * i / 60, [px, py] = P(xm, f(xm)); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
          ctx.strokeStyle = C.soft; ctx.lineWidth = 4; ctx.stroke();
          // release height
          const hy = GY - H.value * S;
          const hx = Math.sqrt(Q * H.value) * S; dline(k, X0 - hx, hy, X0 + hx, hy, C.line, 1.5, [5, 5]);
          k.text('h = ' + fx(H.value, 1) + ' m', X0, hy - 11, C.soft, 12, 'center');
          // ball sits on the track
          const sl = fp(x), c = 1 / Math.sqrt(1 + sl * sl), r = RB / S;
          const [bx, by] = P(x - sl * c * r, f(x) + c * r);
          k.circle(bx, by, RB, C.blue);
          // energy bars
          const bars = [['GPE', gpe, C.blue], ['KE', ke, C.orange]];
          if (fr.value === 'on') bars.push(['Thermal', th, C.purple]);
          const bw = 38, gap = 16, tot = bars.length * bw + (bars.length - 1) * gap, sx = 515 - tot / 2, base = 286, sc = 190 / (M * g * 5);
          k.text('Energy', 515, 26, C.ink, 13, 'center', 600);
          bars.forEach(([name, val, col], i) => {
            const bx2 = sx + i * (bw + gap), hgt = val * sc;
            k.rect(bx2, base - hgt, bw, hgt, col);
            k.text(name, bx2 + bw / 2, base + 12, C.ink, 12, 'center', 600);
            k.text(fx(val, 1) + ' J', bx2 + bw / 2, base + 28, C.soft, 12, 'center');
          });
          k.line(sx - 6, base, sx + tot + 6, base, C.soft, 1.5);
          dline(k, sx - 6, base - E0 * sc, sx + tot + 6, base - E0 * sc, C.ink, 1.5, [4, 4]);
          k.text('total ' + fx(E0, 1) + ' J', 515, base - E0 * sc - 11, C.ink, 12, 'center');
          const vtxt = vb == null ? (fr.value === 'on' ? '–' : fx(Math.sqrt(2 * g * H.value), 1) + ' m/s') : fx(vb, 1) + ' m/s';
          k.readout(`Speed at bottom <b>${vtxt}</b> · KE <b>${fx(ke, 1)} J</b> · GPE <b>${fx(gpe, 1)} J</b>`);
          return moving;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 7. Collisions */
  PB.sim('collide', {
    title: 'Collisions and momentum',
    try: 'Make it sticky: momentum stays the same, but kinetic energy drops.',
    build(k) {
      const C = k.C, S = 56, RY = 150, TEND = 7;
      let xa, xb, va, vb, t = 0, run = false, hit = false, stuck = false;
      const ma = k.slider('Mass A', 1, 5, 0.5, 2, (q) => fx(q, 1) + ' kg', reset);
      const mb = k.slider('Mass B', 1, 5, 0.5, 2, (q) => fx(q, 1) + ' kg', reset);
      const ua = k.slider('Speed A', 0, 6, 0.5, 4, (q) => fx(q, 1) + ' m/s', reset);
      const ub = k.slider('Speed B', -4, 4, 0.5, 0, (q) => fx(q, 1) + ' m/s', reset);
      const kind = k.choice([['el', 'Bouncy (elastic)'], ['st', 'Sticky']], 'el', reset);
      const go = k.button('Go', () => { if (t > 0 || run) reset(); else { run = true; go.textContent = 'Reset'; } }, true);
      const wid = (m) => 46 + 10 * m;
      function reset() { xa = 1.3; xb = 6.4; va = ua.value; vb = ub.value; t = 0; run = false; hit = false; stuck = false; go.textContent = 'Go'; }
      reset();
      const pB = () => ma.value * ua.value + mb.value * ub.value;
      const kB = () => 0.5 * ma.value * ua.value ** 2 + 0.5 * mb.value * ub.value ** 2;
      function cart(xm, w, v, m, col, name) {
        const cx = 20 + xm * S;
        k.rect(cx - w / 2, RY - 42, w, 32, col);
        k.text(name + ' ' + fx(m, 1) + ' kg', cx, RY - 26, C.onFill, 12, 'center', 600);
        k.circle(cx - w / 2 + 12, RY - 6, 6, C.soft); k.circle(cx + w / 2 - 12, RY - 6, 6, C.soft);
        if (v === null) return; // stuck to the other cart: its arrow shows them both
        if (Math.abs(v) > 0.01) {
          k.arrow(cx, RY - 54, cx + v * 12, RY - 54, col, 2.5);
          k.text(fx(v, 1) + ' m/s', cx, RY - 70, col, 12, 'center', 600);
        } else k.text('at rest', cx, RY - 58, C.soft, 12, 'center');
      }
      function bar(y, label, val, scale, col, show) {
        k.text(label, 92, y, C.soft, 12, 'right');
        if (!show) { k.text('–', 104, y, C.soft, 13); return; }
        const w = Math.abs(val) * scale;
        k.rect(100, y - 7, w, 14, col);
        k.text(fx(val, 1), 106 + w, y, C.ink, 13, 'left', 600);
      }
      return {
        frame(dt) {
          if (run) {
            const n = 4, h = dt / n;
            for (let i = 0; i < n; i++) {
              xa += va * h; xb += vb * h;
              const gap = (xb - xa) * S - (wid(ma.value) + wid(mb.value)) / 2;
              if (!hit && gap <= 0 && va > vb) {
                hit = true; const A = ma.value, Bm = mb.value;
                if (kind.value === 'el') { const a2 = ((A - Bm) * va + 2 * Bm * vb) / (A + Bm), b2 = ((Bm - A) * vb + 2 * A * va) / (A + Bm); va = a2; vb = b2; }
                else { va = vb = (A * va + Bm * vb) / (A + Bm); stuck = true; }
              }
            }
            t += dt;
            const off = (q) => q < -1.5 || q > 12;
            if (t > TEND || (off(xa) && off(xb))) run = false;
          }
          const pA = ma.value * va + mb.value * vb, kA = 0.5 * ma.value * va * va + 0.5 * mb.value * vb * vb;
          k.clear();
          k.line(0, RY, 600, RY, C.soft, 3);
          cart(xa, wid(ma.value), stuck ? null : va, ma.value, C.blue, 'A');
          cart(xb, wid(mb.value), vb, mb.value, C.green, 'B');
          if (stuck && Math.abs(va) > 0.01) { const cx = 20 + (xa + xb) / 2 * S; k.arrow(cx, RY - 92, cx + va * 12, RY - 92, C.ink, 2.5); k.text('together ' + fx(va, 1) + ' m/s', cx, RY - 106, C.ink, 12, 'center', 600); }
          let msg = '';
          if (ua.value <= ub.value) msg = 'A never catches B: give A more speed.';
          else if (hit) msg = kind.value === 'el' ? 'Elastic: momentum and kinetic energy are both kept.' : 'Sticky: momentum kept, some KE lost as heat.';
          if (msg) k.text(msg, 300, 22, C.ink, 13, 'center', 600);
          // before and after
          const ps = 300 / Math.max(Math.abs(pB()), Math.abs(pA), 1), ks = 300 / Math.max(kB(), 1);
          k.text('Momentum (kg m/s)', 20, 186, C.ink, 13, 'left', 600);
          bar(208, 'before', pB(), ps, C.blue, true);
          bar(228, 'after', pA, ps, C.blue, hit);
          k.text('Kinetic energy (J)', 20, 262, C.ink, 13, 'left', 600);
          bar(284, 'before', kB(), ks, C.orange, true);
          bar(304, 'after', kA, ks, C.orange, hit);
          k.readout(`Momentum before <b>${fx(pB(), 1)}</b> · after <b>${hit ? fx(pA, 1) : '–'} kg m/s</b> · KE before <b>${fx(kB(), 1)}</b> · after <b>${hit ? fx(kA, 1) : '–'} J</b>`);
          return run;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 8. Orbits */
  PB.sim('orbit', {
    title: 'Orbits',
    try: 'Move the planet closer to the star: it goes faster and its year gets shorter.',
    build(k) {
      k.aspect = 0.62;
      const C = k.C, CX = 190, CY = 186, YEAR = 4; // one year takes 4 s on screen
      const disp = (r) => 80 * Math.sqrt(r); // squeezed so near and far orbits both fit (not to scale)
      let phi = 0.6;
      const r = k.slider('Orbit radius', 0.4, 4, 0.1, 1, (q) => fx(q, 1) + ' AU');
      return {
        frame(dt) {
          const R = r.value, T = Math.pow(R, 1.5), v = 29.78 / Math.sqrt(R), D = disp(R);
          phi += 2 * PI / T * dt / YEAR;
          k.clear();
          k.circle(CX, CY, disp(1), null, C.grid, 1.5);
          k.text("Earth's orbit", CX + disp(1) * 0.72 + 6, CY + disp(1) * 0.72 + 8, C.soft, 12, 'left');
          k.circle(CX, CY, D, null, C.line, 1.5);
          k.circle(CX, CY, 12, C.yellow);
          const px = CX + D * Math.cos(phi), py = CY - D * Math.sin(phi);
          const tx = -Math.sin(phi), ty = -Math.cos(phi);
          const gl = Math.min(clamp(30 / (R * R), 8, 70), D - 22);
          if (gl > 3) k.arrow(px - Math.cos(phi) * 9, py + Math.sin(phi) * 9, px - Math.cos(phi) * (9 + gl), py + Math.sin(phi) * (9 + gl), C.orange, 2.5);
          k.arrow(px + tx * 9, py + ty * 9, px + tx * (9 + 1.6 * v), py + ty * (9 + 1.6 * v), C.blue, 2.5);
          k.circle(px, py, 7, C.blue);
          k.arrow(16, 352, 40, 352, C.blue, 2.5); k.text('speed', 46, 352, C.blue, 12, 'left', 600);
          k.arrow(100, 352, 124, 352, C.orange, 2.5); k.text('gravity, towards the star', 130, 352, C.orange, 12, 'left', 600);
          // speed against radius
          const ch = chart(k, 420, 40, 160, 255, { x0: 0, x1: 4, y0: 0, y1: 60, xt: 1, yt: 10, title: 'Orbit speed (km/s)', xl: 'radius (AU)' });
          const pts = []; for (let i = 0; i <= 50; i++) { const q = 0.25 + 3.75 * i / 50; pts.push([q, 29.78 / Math.sqrt(q)]); }
          ch.plot(pts, C.line, 2);
          dline(k, ch.X(R), ch.Y(v), ch.X(R), ch.Y(0), C.blue, 1, [3, 3]);
          k.circle(ch.X(R), ch.Y(v), 5, C.blue);
          k.text('closer = faster', 500, 345, C.ink, 13, 'center', 600);
          k.readout(`Radius <b>${fx(R, 1)} AU</b> · Speed <b>${fx(v, 1)} km/s</b> · Period <b>${fx(T, 2)} years</b> (T² = r³)`);
          return true;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 9. Gas in a box */
  PB.sim('gas', {
    title: 'Gas pressure',
    try: 'Heat the gas, then squash it with the piston: both raise the pressure.',
    build(k) {
      const C = k.C, ctx = k.ctx, N = 60, RP = 4, BX = 30, BY = 32, BH = 268, V0 = 200, TAUE = 2;
      const wOf = (V) => 146 * V + 2 * RP; // inside width so that V is proportional to the space the particles have
      const xs = new Float32Array(N), ys = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
      const Ts = k.slider('Temperature', 100, 600, 10, 300, (q) => q + ' K', rescale);
      const Vs = k.slider('Volume', 1, 3, 0.1, 2, (q) => fx(q, 1) + ' L');
      let Tcur = 300;
      { // random directions, speeds spread like a real gas (mean of v² fixed by T)
        const f = []; let s2 = 0;
        for (let i = 0; i < N; i++) { const q = clamp(Math.sqrt(-Math.log(1 - Math.random())), 0.2, 2.2); f.push(q); s2 += q * q; }
        const nrm = Math.sqrt(N / s2);
        for (let i = 0; i < N; i++) {
          const a = Math.random() * 2 * PI, sp = V0 * f[i] * nrm;
          xs[i] = BX + RP + Math.random() * (wOf(2) - 2 * RP); ys[i] = BY + RP + Math.random() * (BH - 2 * RP);
          vx[i] = sp * Math.cos(a); vy[i] = sp * Math.sin(a);
        }
      }
      function rescale() { const s = Math.sqrt(Ts.value / Tcur); for (let i = 0; i < N; i++) { vx[i] *= s; vy[i] *= s; } Tcur = Ts.value; }
      const pExp = (T, V) => 100 * (T / 300) * (2 / V); // kPa, from pV = nRT with 100 kPa at 300 K and 2 L
      // impulse per second on all walls / wall length is the 2D pressure; calibrated to kPa
      const kpa = (imp, V) => (imp / (2 * ((wOf(V) - 2 * RP) + (BH - 2 * RP)))) / (N * V0 * V0 / (2 * (wOf(2) - 2 * RP) * (BH - 2 * RP))) * 100;
      function expected(V) {
        let imp = 0, hits = 0; const iw = wOf(V) - 2 * RP, ih = BH - 2 * RP;
        for (let i = 0; i < N; i++) { const ax = Math.abs(vx[i]), ay = Math.abs(vy[i]); imp += 2 * ax * ax / iw + 2 * ay * ay / ih; hits += ax / iw + ay / ih; }
        return [imp, hits];
      }
      let [impE, hitE] = expected(2);
      return {
        frame(dt) {
          const V = Vs.value, right = BX + wOf(V);
          let imp = 0, hits = 0;
          for (let i = 0; i < N; i++) {
            if (xs[i] > right - RP) { xs[i] = right - RP; vx[i] = -Math.abs(vx[i]); }
            xs[i] += vx[i] * dt; ys[i] += vy[i] * dt;
            if (xs[i] < BX + RP) { xs[i] = 2 * (BX + RP) - xs[i]; vx[i] = -vx[i]; imp += 2 * Math.abs(vx[i]); hits++; }
            if (xs[i] > right - RP) { xs[i] = 2 * (right - RP) - xs[i]; vx[i] = -vx[i]; imp += 2 * Math.abs(vx[i]); hits++; }
            if (ys[i] < BY + RP) { ys[i] = 2 * (BY + RP) - ys[i]; vy[i] = -vy[i]; imp += 2 * Math.abs(vy[i]); hits++; }
            if (ys[i] > BY + BH - RP) { ys[i] = 2 * (BY + BH - RP) - ys[i]; vy[i] = -vy[i]; imp += 2 * Math.abs(vy[i]); hits++; }
          }
          if (dt > 0) { impE += imp / TAUE - impE * dt / TAUE; hitE += hits / TAUE - hitE * dt / TAUE; }
          const p = kpa(impE, V);
          k.clear();
          // box: three walls and a piston
          k.rect(BX, BY, wOf(V) + 2, BH, C.paper);
          ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath();
          ctx.moveTo(right + 14, BY - 1.5); ctx.lineTo(BX - 1.5, BY - 1.5); ctx.lineTo(BX - 1.5, BY + BH + 1.5); ctx.lineTo(right + 14, BY + BH + 1.5); ctx.stroke();
          k.rect(right, BY, 12, BH, SOLID2, C.soft, 1);
          k.rect(right + 12, BY + BH / 2 - 5, 524 - right - 12, 10, SOLID, C.line, 1);
          ctx.fillStyle = C.blue; ctx.beginPath();
          for (let i = 0; i < N; i++) { ctx.moveTo(xs[i] + RP, ys[i]); ctx.arc(xs[i], ys[i], RP, 0, 2 * PI); }
          ctx.fill();
          k.text('Wall hits per second: ' + Math.round(hitE), BX, 16, C.soft, 13);
          // pressure gauge, with the pV = nRT value marked
          const gx = 556, gw = 24, gy0 = 300, gh = 256, sc = gh / 450;
          k.text('Pressure', gx + gw, 20, C.ink, 13, 'right', 600);
          k.rect(gx, gy0 - gh, gw, gh, C.paper, C.line, 1);
          k.rect(gx + 1, gy0 - Math.min(p, 450) * sc, gw - 2, Math.min(p, 450) * sc, C.green);
          for (let q = 0; q <= 400; q += 100) { k.line(gx - 4, gy0 - q * sc, gx, gy0 - q * sc, C.soft, 1); k.text(String(q), gx - 7, gy0 - q * sc, C.soft, 12, 'right'); }
          const pe = pExp(Ts.value, V);
          k.line(gx - 2, gy0 - pe * sc, gx + gw + 2, gy0 - pe * sc, C.ink, 2);
          k.text('kPa', gx + gw / 2, gy0 + 14, C.soft, 12, 'center');
          k.readout(`Temperature <b>${Ts.value} K</b> · Volume <b>${fx(V, 1)} L</b> · Pressure <b>≈ ${Math.round(p)} kPa</b>`);
          return true;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 10. Heating curve */
  PB.sim('heating', {
    title: 'Heating curve',
    try: 'Watch the temperature stay flat while the ice melts and the water boils.',
    build(k) {
      const C = k.C, ctx = k.ctx, MS = 0.5, CI = 2100, CW = 4200, LF = 3.34e5, LV = 2.26e6, PLAY = 20;
      const E1 = MS * CI * 20, E2 = E1 + MS * LF, E3 = E2 + MS * CW * 100, E4 = E3 + MS * LV;
      let t = 0, run = false, prev = null;
      const P = k.slider('Heater power', 100, 2000, 50, 1000, (q) => q + ' W', reset);
      const btn = k.button('Start', () => { if (t > 0) reset(); else { run = true; btn.textContent = 'Reset'; } }, true);
      function reset() { if (t > 0) prev = { P: btnP, t }; t = 0; run = false; btn.textContent = 'Start'; }
      let btnP = P.value;
      function state(E) {
        if (E < E1) return { T: -20 + E / (MS * CI), melt: 0, boil: 0, name: 'ice' };
        if (E < E2) return { T: 0, melt: (E - E1) / (MS * LF), boil: 0, name: 'ice melting' };
        if (E < E3) return { T: (E - E2) / (MS * CW), melt: 1, boil: 0, name: 'water' };
        if (E < E4) return { T: 100, melt: 1, boil: (E - E3) / (MS * LV), name: 'water boiling' };
        return { T: 100, melt: 1, boil: 1, name: 'all steam' };
      }
      function curve(pw, t1) {
        const pts = [[0, -20]];
        [E1, E2, E3, E4].forEach((E) => { if (E / pw < t1) pts.push([E / pw / 60, state(E).T]); });
        pts.push([t1 / 60, state(pw * t1).T]);
        return pts;
      }
      return {
        frame(dt) {
          if (!run) btnP = P.value;
          const tEnd = E4 / P.value;
          const axisMin = niceCeil(Math.max(tEnd, prev ? prev.t : 0) / 60, 6), speed = axisMin * 60 / PLAY;
          if (run) { t += dt * speed; if (t >= tEnd) { t = tEnd; run = false; } }
          const E = P.value * t, st = state(E);
          k.clear();
          // beaker on a hot plate
          const L = 44, R = 166, TOPY = 104, BOT = 250, inner = BOT - 3;
          const liquid = st.melt * (1 - st.boil), wh = 92 * liquid;
          if (wh > 0.5) k.rect(L, inner - wh, R - L, wh, 'rgba(127,180,255,0.24)');
          const ice = 1 - st.melt, cubes = [[60, 230], [92, 230], [124, 230], [150, 232], [76, 202], [110, 204]];
          if (ice > 0.001) cubes.forEach(([cx, cy]) => { const s = 26 * Math.sqrt(ice); k.rect(cx - s / 2, cy - s / 2 + (26 - s) / 2, s, s, 'rgba(190,220,255,0.22)', '#b4d4ff', 1.5); });
          if (st.name === 'water boiling' && run) {
            ctx.strokeStyle = C.blue; ctx.lineWidth = 1.2; ctx.beginPath();
            for (let i = 0; i < 9; i++) {
              const bx = 54 + i * 13, ph = ((t / speed) * 40 + i * 37) % Math.max(wh, 1), by = inner - ph;
              ctx.moveTo(bx + 3 + (i % 3), by); ctx.arc(bx, by, 3 + (i % 3), 0, 2 * PI);
            }
            ctx.stroke();
          }
          if (st.boil > 0) {
            ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.beginPath();
            for (let i = 0; i < 3; i++) {
              const sx = 76 + i * 30, sy = TOPY - 4 - ((t / speed) * 10 + i * 7) % 12;
              ctx.moveTo(sx, sy); ctx.bezierCurveTo(sx - 7, sy - 7, sx + 7, sy - 13, sx, sy - 20);
            }
            ctx.stroke();
          }
          ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath();
          ctx.moveTo(L - 3, TOPY); ctx.lineTo(L - 3, BOT); ctx.lineTo(R + 3, BOT); ctx.lineTo(R + 3, TOPY); ctx.stroke();
          k.rect(30, BOT + 4, 150, 14, SOLID2);
          if (run) k.line(38, BOT + 4, 172, BOT + 4, C.orange, 3);
          k.text(fx(st.T, 1) + ' °C', 105, 26, C.ink, 18, 'center', 700);
          k.text(st.name, 105, 48, C.soft, 13, 'center', 600);
          k.text('Heater ' + P.value + ' W', 105, 290, C.soft, 12, 'center');
          k.text('time sped up ×' + Math.round(speed), 105, 308, C.soft, 12, 'center');
          // temperature against time
          const ch = chart(k, 255, 30, 322, 254, { x0: 0, x1: axisMin, y0: -20, y1: 120, yt: 20, title: 'Temperature (°C)', xl: 'time (minutes)' });
          if (prev) ch.plot(curve(prev.P, prev.t), C.line, 2);
          if (t > 0) {
            ch.plot(curve(P.value, t), C.blue);
            if (t > E1 / P.value) k.text('melting', ch.X((E1 / P.value + Math.min(t, E2 / P.value)) / 120), ch.Y(0) - 14, C.blue, 12, 'left', 600);
            if (t > E3 / P.value) k.text('boiling', ch.X((E3 / P.value + Math.min(t, E4 / P.value)) / 120), ch.Y(100) - 12, C.blue, 12, 'center', 600);
          }
          if (prev && !run) k.text('grey: last run at ' + prev.P + ' W', 573, 270, C.soft, 12, 'right');
          k.readout(`Temperature <b>${fx(st.T, 1)} °C</b> · State <b>${st.name}</b> · Energy supplied <b>${fx(E / 1000, 0)} kJ</b>`);
          return run;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 11. Radioactive decay */
  PB.sim('decay', {
    title: 'Radioactive decay',
    try: 'Count how long it takes for half the nuclei to decay, then half again.',
    build(k) {
      const C = k.C, ctx = k.ctx, NN = 400, COLS = 20, PITCH = 13.5, GX0 = 26, GY0 = 40;
      const dec = new Float32Array(NN);
      let t = 0, run = false, n = NN, trace = [[0, NN]];
      const H = k.slider('Half-life', 1, 10, 0.5, 2, (q) => fx(q, 1) + ' s', reset);
      const btn = k.button('Start', () => { if (t > 0) reset(); else { run = true; btn.textContent = 'Reset'; } }, true);
      function reset() { dec.fill(-1); t = 0; n = NN; trace = [[0, NN]]; run = false; btn.textContent = 'Start'; }
      reset();
      return {
        frame(dt) {
          const th = H.value, tEnd = 5 * th;
          if (run) {
            const step = Math.min(dt, tEnd - t), p = 1 - Math.pow(0.5, step / th);
            t += step;
            for (let i = 0; i < NN; i++) if (dec[i] < 0 && Math.random() < p) { dec[i] = t; n--; }
            trace.push([t, n]);
            if (t >= tEnd - 1e-9) run = false;
          }
          k.clear();
          k.text('400 nuclei', GX0, 20, C.ink, 13, 'left', 600);
          const groups = [[], [], []]; // undecayed, just decayed, decayed
          for (let i = 0; i < NN; i++) groups[dec[i] < 0 ? 0 : t - dec[i] < 0.3 ? 1 : 2].push(i);
          [C.blue, C.orange, C.line].forEach((col, gi) => {
            ctx.fillStyle = col; ctx.beginPath();
            groups[gi].forEach((i) => { const x = GX0 + 6 + (i % COLS) * PITCH, y = GY0 + 6 + Math.floor(i / COLS) * PITCH; ctx.moveTo(x + 5, y); ctx.arc(x, y, 5, 0, 2 * PI); });
            ctx.fill();
          });
          const ch = chart(k, 352, 40, 225, 248, { x0: 0, x1: 5 * th, y0: 0, y1: 400, xt: th, yt: 100, title: 'Undecayed nuclei N', xl: 'time (s), lines every half-life' });
          [200, 100, 50].forEach((q) => ch.hline(q, C.line, [4, 4]));
          const smooth = []; for (let i = 0; i <= 60; i++) { const q = 5 * th * i / 60; smooth.push([q, NN * Math.pow(0.5, q / th)]); }
          ch.plot(smooth, C.line, 2);
          ch.plot(trace, C.blue);
          k.readout(`Time <b>${fx(t, 1)} s</b> · Undecayed <b>${n}</b> · Half-lives passed <b>${fx(t / th, 1)}</b>`);
          return run || groups[1].length > 0;
        }
      };
    }
  });

  /* ---------------------------------------------------------------- 12. Capacitor */
  PB.sim('capacitor', {
    title: 'Capacitor discharge',
    try: 'Double R or C and the time constant τ = RC doubles.',
    build(k) {
      const C = k.C, ctx = k.ctx, V0 = 6;
      let V = V0, run = null; // run = { mode: 'dis' | 'chg', from, t }
      const R = k.slider('Resistance R', 1, 10, 0.5, 5, (q) => fx(q, 1) + ' kΩ', stop);
      const Cs = k.slider('Capacitance C', 100, 1000, 10, 470, (q) => q + ' μF', stop);
      k.button('Discharge', () => { run = { mode: 'dis', from: V, t: 0, on: true }; }, true);
      k.button('Charge', () => { run = { mode: 'chg', from: V, t: 0, on: true }; });
      function stop() { run = null; }
      const vAt = (r, tt, tau) => (r.mode === 'dis' ? r.from * Math.exp(-tt / tau) : V0 - (V0 - r.from) * Math.exp(-tt / tau));
      return {
        frame(dt) {
          const tau = R.value * 1e3 * Cs.value * 1e-6, tEnd = 5 * tau;
          const rate = tEnd < 5 ? tEnd / 5 : tEnd > 15 ? tEnd / 15 : 1;
          if (run && run.on) { run.t = Math.min(run.t + dt * rate, tEnd); V = vAt(run, run.t, tau); if (run.t >= tEnd) run.on = false; }
          const chg = run && run.mode === 'chg', I = (chg ? V0 - V : V) / (R.value * 1e3) * 1e3; // mA
          k.clear();
          // circuit: C on the left, R on top, switch on the right picks the cell (charge) or a plain wire (discharge)
          ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath();
          ctx.moveTo(50, 158); ctx.lineTo(50, 70); ctx.lineTo(115, 70); ctx.moveTo(175, 70); ctx.lineTo(240, 70); ctx.lineTo(240, 120);
          ctx.moveTo(50, 172); ctx.lineTo(50, 262); ctx.lineTo(270, 262); ctx.lineTo(270, 236);
          ctx.moveTo(270, 220); ctx.lineTo(270, 172); ctx.moveTo(210, 172); ctx.lineTo(210, 262);
          ctx.stroke();
          k.line(26, 158, 74, 158, C.ink, 4); k.line(26, 172, 74, 172, C.ink, 4); // capacitor plates
          k.rect(115, 60, 60, 20, C.paper, C.ink, 2); // resistor
          k.line(256, 222, 284, 222, C.ink, 2); k.line(263, 236, 277, 236, C.ink, 4); // cell: long plate is +
          k.text('6 V', 292, 229, C.ink, 12, 'left', 600);
          k.circle(240, 124, 4, C.ink); k.circle(210, 168, 4, C.ink); k.circle(270, 168, 4, C.ink);
          const toChg = run ? chg : false;
          k.line(240, 124, toChg ? 268 : 212, 166, C.ink, 2.5);
          k.text('R = ' + fx(R.value, 1) + ' kΩ', 145, 46, C.ink, 13, 'center', 600);
          k.text('C', 12, 165, C.ink, 13, 'center', 600);
          k.text('C = ' + Cs.value + ' μF', 86, 172, C.soft, 12, 'left');
          // charge on the plates
          const nq = Math.round(V / V0 * 4);
          for (let i = 0; i < nq; i++) { k.text('+', 32 + i * 12, 148, C.red, 13, 'center', 700); k.text('−', 32 + i * 12, 183, C.blue, 13, 'center', 700); }
          k.text('V = ' + fx(V, 2) + ' V', 86, 150, C.ink, 14, 'left', 700);
          if (run && run.on && I > 0.005) {
            const dir = chg ? -1 : 1;
            k.arrow(145 - dir * 22, 96, 145 + dir * 22, 96, C.teal, 2.5);
            k.text('I = ' + fx(I, 2) + ' mA', 145, 114, C.teal, 12, 'center', 600);
          }
          k.text(toChg ? 'switch to the cell: charging' : 'switch to the wire: discharging', 150, 296, C.soft, 12, 'center');
          // voltage against time
          const ch = chart(k, 345, 34, 232, 250, { x0: 0, x1: tEnd, y0: 0, y1: 6, yt: 1, title: 'Voltage across C (V)', xl: 'time (s)' });
          ch.vline(tau, C.green, [5, 4]);
          k.text('τ = ' + fx(tau, 2) + ' s', ch.X(tau) + 5, 46, C.green, 12, 'left', 600);
          if (run) {
            const mark = run.mode === 'dis' ? 0.37 * run.from : V0 - 0.37 * (V0 - run.from);
            if (Math.abs(mark - run.from) > 0.2) {
              ch.hline(mark, C.green, [5, 4]);
              k.text(run.mode === 'dis' ? '37%' : '63%', 570, ch.Y(mark) - 9, C.green, 12, 'right', 600);
            }
            const pts = []; for (let i = 0; i <= 60; i++) { const q = run.t * i / 60; pts.push([q, vAt(run, q, tau)]); }
            ch.plot(pts, C.blue);
            k.circle(ch.X(run.t), ch.Y(V), 4, C.blue);
          } else k.text('Press Discharge', ch.X(tEnd / 2), ch.Y(3), C.soft, 13, 'center');
          const sp = (q) => fx(q, q < 10 ? 1 : 0), speedTxt = rate === 1 ? 'real time' : rate < 1 ? 'slowed down ×' + sp(1 / rate) : 'sped up ×' + sp(rate);
          k.text(speedTxt, 345, 309, C.soft, 12, 'left');
          k.readout(`τ = RC <b>${fx(tau, 2)} s</b> · V <b>${fx(V, 2)} V</b> · Time <b>${fx(run ? run.t : 0, tau < 1 ? 2 : 1)} s</b>`);
          return !!(run && run.on);
        }
      };
    }
  });
})();
