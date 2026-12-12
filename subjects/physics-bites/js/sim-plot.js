/* Physics Bites: a graph that moves, for the videos (and anywhere a formula is easier seen than read).
   PB.mountSim('plot', el, { spec }) with
   spec = {
     x: [x0, x1], y: [y0, y1], xl: 'x-axis name (unit)', yl: 'y-axis name (unit)',
     params: [{ n: 'A', label: 'Amplitude A', min, max, step, v, unit }],   sliders (at most 3), named in the formulas by n
     curves: [{ f: 'A*cos(w*x)', c: 'blue', label: 'x = A cos ωt', dash: false, x: [a, b] }],   at most 4; f may use x, t, the params and Math (sin, exp, PI…);
                 x (optional) draws the curve, and its shaded area, only from a to b
     trace: 0,     a dot runs along curve 0, with its x and y read out (named xn, yn with units xu, yu: 's', 'm', 'v', 'm/s')
     ghost: true,  every curve also stays drawn faintly at the starting values, so a change can be compared with the start
     area: 0,      shade under curve 0
     time: true,   t (seconds) runs on, for waves that move
     marks: [{ x: 'expr' } | { y: 'expr' }, label],   dashed lines at a value
     dots: [{ x: 'expr', y: 'expr', label, c }],      labelled points
     read: [{ label: 'Period T', f: '2*PI/w', unit: 's', d: 2 }]   more numbers in the readout
     legend: 'tl' | 'tr' | 'bl' | 'br'   the corner for the legend (top left by default)
   } */
(function () {
  const PB = window.PB;
  if (!PB || !PB.sim) return;
  const MATHN = 'sin,cos,tan,asin,acos,atan,atan2,sinh,cosh,tanh,exp,log,log10,sqrt,cbrt,abs,pow,min,max,floor,ceil,round,sign,hypot,PI,E'.split(',');
  function fx(v, d) { if (!isFinite(v)) return '—'; let s = (+v).toFixed(d); if (/^-0(\.0*)?$/.test(s)) s = s.slice(1); return s.replace('-', '−'); }
  function nice(range, n) { if (!(range > 0)) return 1; const raw = range / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p; }
  const decs = (step) => Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
  const autoD = (v) => { const a = Math.abs(v); return a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3; };

  PB.plotCompile = function (spec) {
    const names = ['x', 't'].concat((spec.params || []).map((p) => p.n));
    // Math's names, except any a slider uses (a slider called E is the slider, not Math.E)
    const math = 'const {' + MATHN.filter((m) => !names.includes(m)).join(',') + '}=Math;';
    const make = (f) => { const fn = new Function(...names, math + 'return (' + f + ');'); return (vals) => { try { return +fn(...vals); } catch (e) { return NaN; } }; };
    return { names, make };
  };

  PB.sim('plot', {
    title: 'Graph',
    try: 'Move the sliders and watch the graph change.',
    build(k, spec) {
      spec = spec || { x: [0, 10], y: [0, 10], curves: [] };
      k.aspect = 0.56;
      const C = k.C, ctx = k.ctx, P = spec.params || [];
      const { make } = PB.plotCompile(spec);
      const sl = P.map((p) => k.slider(p.label || p.n, p.min, p.max, p.step || (p.max - p.min) / 100, p.v != null ? p.v : p.min, (v) => fx(v, decs(p.step || 1)) + (p.unit ? ' ' + p.unit : '')));
      const curves = (spec.curves || []).map((c) => Object.assign({}, c, { fn: make(c.f) }));
      const mk = (spec.marks || []).map((m) => Object.assign({}, m, { fn: make(m.x != null ? m.x : m.y), axis: m.x != null ? 'x' : 'y' }));
      const dots = (spec.dots || []).map((d) => Object.assign({}, d, { fx: make(d.x), fy: make(d.y) }));
      const reads = (spec.read || []).map((r) => Object.assign({}, r, { fn: make(r.f) }));
      const [x0, x1] = spec.x, [y0, y1] = spec.y;
      const L = 66, R = 18, T = 26, B = 46, w = 600 - L - R;
      const v0 = P.map((p) => (p.v != null ? p.v : p.min));
      // a label beside a point, turned to the left if it would run off the graph
      const label = (txt, x, y, col) => { ctx.font = `600 ${12 * k.textScale}px system-ui, sans-serif`; const tw = ctx.measureText(txt).width;
        if (x + 5 + tw > L + w - 4) k.text(txt, x - 5, y, col, 12, 'right', 600); else k.text(txt, x + 5, y, col, 12, 'left', 600); };
      let t = 0;
      return {
        frame(dt) {
          const h = k.h - T - B;
          t += dt;
          const vals = (x) => [x, t].concat(sl.map((s) => s.value));
          const X = (v) => L + (v - x0) / (x1 - x0) * w, Y = (v) => T + h - (v - y0) / (y1 - y0) * h;
          k.clear();
          k.rect(L, T, w, h, C.paper);
          // grid and numbers
          const xs = nice(x1 - x0, 6), ys = nice(y1 - y0, 5);
          ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.beginPath();
          for (let v = Math.ceil(x0 / xs - 1e-9) * xs; v <= x1 + xs * 1e-6; v += xs) { const p = Math.round(X(v)) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, T + h); k.text(fx(v, decs(xs)), X(v), T + h + 12, C.soft, 12, 'center'); }
          for (let v = Math.ceil(y0 / ys - 1e-9) * ys; v <= y1 + ys * 1e-6; v += ys) { const p = Math.round(Y(v)) + 0.5; ctx.moveTo(L, p); ctx.lineTo(L + w, p); k.text(fx(v, decs(ys)), L - 6, Y(v), C.soft, 12, 'right'); }
          ctx.stroke();
          if (y0 < 0 && y1 > 0) k.line(L, Y(0), L + w, Y(0), C.line, 1.5);
          if (x0 < 0 && x1 > 0) k.line(X(0), T, X(0), T + h, C.line, 1.5);
          k.rect(L, T, w, h, null, C.line, 1);
          if (spec.xl) k.text(spec.xl, L + w, T + h + 32, C.soft, 13, 'right');
          if (spec.yl) k.text(spec.yl, L, T - 13, C.ink, 13, 'left', 600);
          ctx.save(); ctx.beginPath(); ctx.rect(L, T, w, h); ctx.clip();
          const N = 300, step = (x1 - x0) / N;
          // shaded area under a curve
          if (spec.area != null && curves[spec.area]) {
            const c = curves[spec.area]; ctx.fillStyle = 'rgba(127,180,255,0.16)'; ctx.beginPath(); ctx.moveTo(X(x0), Y(0));
            const a0 = c.x ? Math.max(x0, c.x[0]) : x0, a1 = c.x ? Math.min(x1, c.x[1]) : x1; ctx.lineTo(X(a0), Y(0));
            for (let i = 0; i <= N; i++) { const x = a0 + i * (a1 - a0) / N, y = c.fn(vals(x)); ctx.lineTo(X(x), Y(isFinite(y) ? y : 0)); }
            ctx.lineTo(X(a1), Y(0)); ctx.closePath(); ctx.fill();
          }
          // marks
          mk.forEach((m) => {
            const v = m.fn(vals(0)); if (!isFinite(v)) return;
            ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = C[m.c] || C.yellow; ctx.lineWidth = 1.5; ctx.beginPath();
            if (m.axis === 'x') { ctx.moveTo(X(v), T); ctx.lineTo(X(v), T + h); } else { ctx.moveTo(L, Y(v)); ctx.lineTo(L + w, Y(v)); }
            ctx.stroke(); ctx.restore();
            if (m.label) { if (m.axis === 'x') label(m.label, X(v), T + h - 12, C[m.c] || C.yellow); else k.text(m.label, L + w - 6, Y(v) - 10, C[m.c] || C.yellow, 12, 'right', 600); }
          });
          // the curves at the starting values, faint, to compare with
          if (spec.ghost && sl.some((s2, i) => s2.value !== v0[i])) curves.forEach((c) => {
            ctx.strokeStyle = 'rgba(163,168,210,0.55)'; ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]); ctx.beginPath(); let pen = false;
            for (let i = 0; i <= N; i++) { const x = x0 + i * step, y = c.fn([x, t].concat(v0)); if (!isFinite(y)) { pen = false; continue; } const py = Math.max(-2000, Math.min(2000, Y(y))); if (pen) ctx.lineTo(X(x), py); else ctx.moveTo(X(x), py); pen = true; }
            ctx.stroke(); ctx.setLineDash([]);
          });
          // curves
          curves.forEach((c) => {
            ctx.strokeStyle = C[c.c] || c.c || C.blue; ctx.lineWidth = 2.6; ctx.lineJoin = 'round'; ctx.setLineDash(c.dash ? [7, 5] : []);
            ctx.beginPath(); let pen = false;
            const c0 = c.x ? Math.max(x0, c.x[0]) : x0, c1 = c.x ? Math.min(x1, c.x[1]) : x1;
            for (let i = 0; i <= N; i++) {
              const x = c0 + i * (c1 - c0) / N, y = c.fn(vals(x));
              if (!isFinite(y) || Math.abs(y) > 1e6 * (Math.abs(y1 - y0) + 1)) { pen = false; continue; }
              const py = Math.max(-2000, Math.min(2000, Y(y)));
              if (pen) ctx.lineTo(X(x), py); else ctx.moveTo(X(x), py); pen = true;
            }
            ctx.stroke(); ctx.setLineDash([]);
          });
          ctx.restore();
          // labelled points
          dots.forEach((d) => {
            const x = d.fx(vals(0)), y = d.fy(vals(0)); if (!isFinite(x) || !isFinite(y) || x < x0 || x > x1 || y < y0 || y > y1) return;
            k.circle(X(x), Y(y), 5, C[d.c] || C.yellow); if (d.label) label(d.label, X(x) + 4, Y(y) - 10, C[d.c] || C.yellow);
          });
          // the moving dot
          let tx = null, ty = null;
          if (spec.trace != null && curves[spec.trace]) {
            tx = x0 + ((t / 6) % 1) * (x1 - x0); ty = curves[spec.trace].fn(vals(tx));
            if (isFinite(ty) && ty >= y0 && ty <= y1) {
              ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = C.soft; ctx.lineWidth = 1.2; ctx.beginPath();
              ctx.moveTo(X(tx), T + h); ctx.lineTo(X(tx), Y(ty)); ctx.lineTo(L, Y(ty)); ctx.stroke(); ctx.restore();
              k.circle(X(tx), Y(ty), 6, C.yellow, C.bg, 2);
            }
          }
          // legend
          const lab = curves.filter((c) => c.label), pos = spec.legend || 'tl';
          ctx.font = `600 ${13 * k.textScale}px system-ui, sans-serif`;
          const lw = lab.reduce((m, c) => Math.max(m, ctx.measureText(c.label).width), 0) + 34;
          let ly = pos[0] === 'b' ? T + h - 16 - 26 * (lab.length - 1) : T + 16;
          const lx = pos[1] === 'r' ? L + w - 8 - lw : L + 8;
          lab.forEach((c) => { const col = C[c.c] || c.c || C.blue;
            k.rect(lx, ly - 11, lw, 22, 'rgba(16,19,47,0.82)'); k.line(lx + 6, ly, lx + 22, ly, col, 3); k.text(c.label, lx + 28, ly, col, 13, 'left', 600); ly += 26; });
          // readout
          const bits = sl.map((s, i) => `${P[i].label || P[i].n} <b>${fx(s.value, decs(P[i].step || 1))}${P[i].unit ? ' ' + P[i].unit : ''}</b>`);
          reads.forEach((r) => { const v = r.fn(vals(0)); bits.push(`${r.label} <b>${fx(v, r.d != null ? r.d : autoD(v))}${r.unit ? ' ' + r.unit : ''}</b>`); });
          if (tx != null && isFinite(ty)) bits.push(`${spec.xn || 'x'} = ${fx(tx, decs(xs) + 1)}${spec.xu ? ' ' + spec.xu : ''} → ${spec.yn || 'y'} = <b>${fx(ty, autoD(ty))}${spec.yu ? ' ' + spec.yu : ''}</b>`);
          k.readout(bits.join(' · '));
          return spec.trace != null || !!spec.time;
        }
      };
    }
  });
})();
