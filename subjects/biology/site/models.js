/* Fresh Biology: live models. Each M.<name>(root) fills one .fig element. The numbers are illustrative, chosen
   to show the shape of each IGCSE graph or experiment; change a control and the picture, the graph and the
   explanation update together. Canvas only, drawn only while on screen; with reduced motion each one is a still
   picture that redraws when a control changes. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, M = {}, kills = new Set(); let uid = 0;
  const RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const C = { g: '#2f6b4f', p: '#e8875a', ink: '#132c27', ink2: '#3d5a4c', ink3: '#6f877a', gold: '#c99a1e', lav: '#8a6ee6', red: '#d64545', blue: '#4f86c6', line: 'rgba(19,44,39,.14)', leaf: '#4fa35f', grid: 'rgba(19,44,39,.075)', panel: 'rgba(19,44,39,.035)', water: '#dcebf7', deox: '#5f7fc0', ox: '#d4555f' };
  const FONT = 'Jost, system-ui, sans-serif';
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f0 = x => Math.round(x), f1 = x => (Math.round(x * 10) / 10).toFixed(1);
  const lerp = (a, b, u) => a + (b - a) * u, sm = u => { u = cl(u); return u * u * (3 - 2 * u); };
  const fmt = n => Math.round(n).toLocaleString('en-GB');

  // a few layout rules for the controls these models add (all prefixed mdl-)
  if (!document.getElementById('mdl-css')) { const st = document.createElement('style'); st.id = 'mdl-css'; st.textContent = `.mdl-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.mdl-hint{font-size:13px;color:var(--ink-3,#6f877a);line-height:1.4}.mdl-steps{margin:2px 0 0;padding:0;list-style:none;display:grid;gap:3px;font-size:13.5px}.mdl-steps li{padding:3px 8px;border-radius:8px;color:var(--ink-3,#6f877a)}.mdl-steps li.is-done{color:var(--ink-2,#3d5a4c)}.mdl-steps li.is-now{background:rgba(79,163,95,.14);color:var(--ink,#132c27);font-weight:500}.mdl-tally{display:grid;gap:5px;font-size:13px}.mdl-tally div{display:grid;grid-template-columns:minmax(0,1fr) 92px;gap:8px;align-items:center}.mdl-tally i{display:block;height:8px;border-radius:4px;background:rgba(19,44,39,.08);position:relative;overflow:hidden}.mdl-tally i b,.mdl-tally i s{position:absolute;left:0;top:0;bottom:0;border-radius:4px}.mdl-tally i s{border-right:2px solid #132c27;background:none}.read .sub{font-size:13px;color:var(--ink-3,#6f877a)}.ctl select{height:40px}`; document.head.append(st); }

  /* ---------- the kit ---------- */
  function view(canvas, hOf) {
    const g = canvas.getContext('2d'), V = { g, w: 0, h: 0, canvas };
    V.fit = () => { const w = Math.max(240, Math.round(canvas.clientWidth || canvas.parentElement.clientWidth || 600)), h = Math.round(hOf(w)), dpr = Math.min(window.devicePixelRatio || 1, 2); if (w === V.w && h === V.h) return false; V.w = w; V.h = h; canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); return true; };
    V.fit(); return V;
  }
  // runs step(dt, t) every frame while the canvas is on screen; with reduced motion, once per change at time stillT
  function loop(V, step, stillT = 0) {
    let on = false, raf = 0, last = 0, dead = false, io = null, ro = null;
    const draw = () => { if (!dead) step(RM ? 1 : 0, RM ? stillT : performance.now() / 1000); };
    const tick = t => { if (!on || dead) return; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; step(dt, t / 1000); raf = requestAnimationFrame(tick); };
    const start = () => { if (on || dead) return; on = true; last = performance.now(); raf = requestAnimationFrame(tick); }, stop = () => { on = false; cancelAnimationFrame(raf); };
    if (RM) setTimeout(draw, 0);
    else if (window.IntersectionObserver) { io = new IntersectionObserver(es => { es[es.length - 1].isIntersecting ? start() : stop(); }); io.observe(V.canvas); }
    else start();
    if (window.ResizeObserver) { ro = new ResizeObserver(() => { if (V.fit()) draw(); }); ro.observe(V.canvas); }
    kills.add(() => { dead = true; stop(); if (io) io.disconnect(); if (ro) ro.disconnect(); });
    return { poke: () => { if (RM) draw(); } };
  }
  function frame(root, title, note) { root.className = 'fig'; root.innerHTML = `<div class="fig-head"><h3>${title}</h3><span class="live-dot">Live</span></div><div class="fig-body"></div>${note ? `<p class="fig-note">${note}</p>` : ''}`; return root.querySelector('.fig-body'); }
  const id = p => `bio${++uid}-${p}`;
  const slider = (label, min, max, step, val, key) => { const i = id(key); return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
  const seg = (items, on, key, label) => `<div class="seg" role="group"${label ? ` aria-label="${label}"` : ''} data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(on)}" class="${String(v) === String(on) ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
  const lab = s => `<span class="mdl-hint">${s}</span>`;
  const playBtn = () => RM ? '' : '<button type="button" class="btn small" data-play aria-pressed="false">Play</button>';
  const canvasEl = d => `<canvas role="img" aria-label="${d}"></canvas>`;
  function wire(body, S, ui, L) {
    body.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; const v = e.target.value; S[k] = isNaN(+v) ? v : +v; ui('input', k); L.poke(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-seg] button'); if (!b) return; const s = b.parentElement; [...s.children].forEach(c => { c.classList.toggle('is-on', c === b); c.setAttribute('aria-pressed', c === b); }); const v = b.dataset.v; S[s.dataset.seg] = isNaN(+v) ? v : +v; ui('seg', s.dataset.seg); L.poke(); });
  }
  const out = (body, k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o && o.textContent !== String(v)) o.textContent = v; };
  const setH = (el, html) => { if (el && el._h !== html) { el._h = html; el.innerHTML = html; } };
  // a time slider with a Play button: returns adv(dt), called every frame
  function player(body, S, k, max, secs, ui) {
    const b = body.querySelector('[data-play]'), inp = body.querySelector(`[data-k="${k}"]`);
    const set = on => { S.play = on; if (b) { b.textContent = on ? 'Pause' : S[k] >= max ? 'Play again' : 'Play'; b.setAttribute('aria-pressed', on); } };
    if (b) b.addEventListener('click', () => { if (!S.play && S[k] >= max) S[k] = 0; set(!S.play); });
    if (inp) inp.addEventListener('input', () => set(false));
    return { adv: dt => { if (!S.play || RM) return; S[k] = Math.min(max, S[k] + dt * max / secs); if (inp) inp.value = S[k]; if (S[k] >= max) set(false); ui('play'); }, set };
  }
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500, halo = '') { g.fillStyle = col; g.font = `${w} ${Math.max(12, px)}px ${FONT}`; g.textAlign = al; g.textBaseline = 'middle'; if (halo) { g.strokeStyle = halo; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillText(s, x, y); }
  function fitPx(g, s, maxW, px, w = 500) { let p = px; g.font = `${w} ${p}px ${FONT}`; while (p > 9 && g.measureText(s).width > maxW) { p -= 0.5; g.font = `${w} ${p}px ${FONT}`; } return p; }
  function rr(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else { g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); } }
  function circ(g, x, y, r) { g.beginPath(); g.arc(x, y, Math.max(0.1, r), 0, TAU); }
  // axes with ticks, grid and labels inside region R; returns data -> pixel maps
  function axes(g, R, xa, ya, o = {}) {
    const L = o.l != null ? o.l : 50, B = o.b != null ? o.b : 40, T = o.t != null ? o.t : 14, Rt = o.r != null ? o.r : 14;
    const b = { x: R.x + L, y: R.y + T, w: R.w - L - Rt, h: R.h - T - B };
    const X = v => b.x + (v - xa.min) / (xa.max - xa.min) * b.w, Y = v => b.y + b.h - (v - ya.min) / (ya.max - ya.min) * b.h;
    g.save(); g.lineWidth = 1; g.strokeStyle = C.grid;
    (ya.ticks || []).forEach(v => { g.beginPath(); g.moveTo(b.x, Math.round(Y(v)) + 0.5); g.lineTo(b.x + b.w, Math.round(Y(v)) + 0.5); g.stroke(); });
    if (ya.min < 0 && ya.max > 0) { g.strokeStyle = C.ink3; g.lineWidth = 1.2; g.beginPath(); g.moveTo(b.x, Y(0)); g.lineTo(b.x + b.w, Y(0)); g.stroke(); }
    g.strokeStyle = C.ink2; g.lineWidth = 1.4; g.beginPath(); g.moveTo(b.x, b.y - 4); g.lineTo(b.x, b.y + b.h); g.lineTo(b.x + b.w + 4, b.y + b.h); g.stroke();
    const fx = xa.fmt || (v => String(v)), fy = ya.fmt || (v => String(v));
    g.lineWidth = 1.2;
    (xa.ticks || []).forEach(v => { g.strokeStyle = C.ink2; g.beginPath(); g.moveTo(X(v), b.y + b.h); g.lineTo(X(v), b.y + b.h + 4); g.stroke(); txt(g, fx(v), X(v), b.y + b.h + 13, C.ink3, 11, 'center'); });
    (ya.ticks || []).forEach(v => { g.strokeStyle = C.ink2; g.beginPath(); g.moveTo(b.x - 4, Y(v)); g.lineTo(b.x, Y(v)); g.stroke(); txt(g, fy(v), b.x - 7, Y(v), C.ink3, 11, 'right'); });
    if (xa.label) { const p = fitPx(g, xa.label, b.w + 20, 12); txt(g, xa.label, b.x + b.w / 2, b.y + b.h + 29, C.ink2, p, 'center'); }
    if (ya.label) { const p = fitPx(g, ya.label, b.h + T, 12); g.save(); g.translate(R.x + 10, b.y + b.h / 2); g.rotate(-Math.PI / 2); txt(g, ya.label, 0, 0, C.ink2, p, 'center'); g.restore(); }
    g.restore();
    return { X, Y, b };
  }
  function fpath(g, A, f, x0, x1, col, lw = 3, dash, n = 120) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = f(x); i ? g.lineTo(A.X(x), A.Y(y)) : g.moveTo(A.X(x), A.Y(y)); } g.stroke(); g.restore(); }
  function spath(g, A, xs, ys, col, lw = 3, dash, upto = Infinity) { g.save(); g.strokeStyle = col; g.lineWidth = lw; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); let first = true; for (let i = 0; i < xs.length && xs[i] <= upto; i++) { const x = A.X(xs[i]), y = A.Y(ys[i]); first ? g.moveTo(x, y) : g.lineTo(x, y); first = false; } g.stroke(); g.restore(); }
  function pt(g, x, y, col = C.gold, r = 5.5) { g.fillStyle = col; circ(g, x, y, r); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); }
  function guide(g, A, x, y) { g.save(); g.strokeStyle = C.ink3; g.setLineDash([3, 4]); g.lineWidth = 1.1; g.beginPath(); g.moveTo(A.X(x), A.b.y + A.b.h); g.lineTo(A.X(x), A.Y(y)); g.lineTo(A.b.x, A.Y(y)); g.stroke(); g.restore(); }
  function cursor(g, A, x) { const top = A.b.y + Math.min(20, A.b.h * 0.24); g.save(); // it starts under the names along the top
    g.strokeStyle = C.ink2; g.setLineDash([4, 4]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(A.X(x), top); g.lineTo(A.X(x), A.b.y + A.b.h); g.stroke(); g.restore(); }
  // a small labelled pill next to a point, kept inside the canvas
  function tag(V, x, y, s, col = C.ink, below) { const g = V.g; g.font = `600 12px ${FONT}`; const tw = g.measureText(s).width + 14, th = 22; let tx = x > V.w * 0.45 && x - 10 - tw > 4 ? x - 10 - tw : x + 10, ty = below ? y + 10 : y - th - 8; if (tx + tw > V.w - 4) tx = x - 10 - tw; if (tx < 4) tx = 4; if (ty < 4) ty = y + 10; if (ty + th > V.h - 4) ty = y - th - 8; rr(g, tx, ty, tw, th, 7); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = col; g.lineWidth = 1.4; g.stroke(); txt(g, s, tx + 7, ty + th / 2 + 0.5, col, 12, 'left', 600); }
  function panel(g, P) { rr(g, P.x, P.y, P.w, P.h, 12); g.fillStyle = C.panel; g.fill(); }
  function arrow(g, x1, y1, x2, y2, col, lw = 2, head = 7) { const a = Math.atan2(y2 - y1, x2 - x1); g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - Math.cos(a) * head * 0.6, y2 - Math.sin(a) * head * 0.6); g.stroke(); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - head * Math.cos(a - 0.45), y2 - head * Math.sin(a - 0.45)); g.lineTo(x2 - head * Math.cos(a + 0.45), y2 - head * Math.sin(a + 0.45)); g.closePath(); g.fill(); g.restore(); }
  // graph beside a picture on wide canvases, above it on narrow ones
  function split(V, frac = 0.58, gh = 250) { if (V.w >= 560) { const gw = Math.round(V.w * frac); return { wide: true, gr: { x: 0, y: 0, w: gw, h: V.h }, pic: { x: gw + 6, y: 10, w: V.w - gw - 16, h: V.h - 20 } }; } return { wide: false, gr: { x: 0, y: 0, w: V.w, h: gh }, pic: { x: 10, y: gh + 4, w: V.w - 20, h: V.h - gh - 12 } }; }
  const hSplit = (desk, pic) => w => w >= 560 ? desk : 250 + pic;
  const seeded = s => () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

  /* ---------- 1. enzymes: temperature and pH ---------- */
  M.enzyme = function (root) {
    const body = frame(root, 'Enzyme activity', 'Illustrative numbers. Rate rises with temperature as molecules move faster and collide more often, up to the optimum. Above it the active site changes shape: the enzyme is denatured and the substrate no longer fits. Away from the optimum pH the active site changes shape too.');
    const S = { mode: 'temp', temp: 37, ph: 7, opt: 7 };
    body.innerHTML = `<div class="fig-split">${canvasEl('Graph of rate of reaction against temperature or pH, beside an enzyme and its substrate')}<div class="ctl">${seg([['temp', 'Change temperature'], ['ph', 'Change pH']], 'temp', 'mode', 'What to change')}${slider('Temperature', 0, 70, 1, 37, 'temp')}${slider('pH', 1, 13, 0.5, 7, 'ph')}<div data-optbox>${lab('Enzyme')}${seg([[2, 'Pepsin (stomach)'], [7, 'Amylase (mouth)'], [8, 'Trypsin (small intestine)']], 7, 'opt', 'Enzyme')}</div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, hSplit(340, 200)), read = body.querySelector('.read'), sh = { x: 37, d: 0 }, an = { c: 0.2 };
    const fT = T => 100 * (T <= 37 ? 0.06 + 0.9 * Math.pow(T / 37, 1.6) : Math.max(0.02, 0.96 * (1 - Math.pow((T - 37) / 21, 2))));
    const fP = p => 100 * Math.max(0.02, 0.96 * Math.exp(-Math.pow((p - S.opt) / 1.6, 2)));
    const den = () => S.mode === 'temp' ? cl((S.temp - 41) / 16) : cl((Math.abs(S.ph - S.opt) - 1.2) / 3);
    const rate = () => S.mode === 'temp' ? fT(S.temp) : fP(S.ph);
    const name = () => ({ 2: 'Pepsin', 7: 'Amylase', 8: 'Trypsin' })[S.opt];
    function ui() {
      if (S._m !== S.mode) { S._m = S.mode; sh.x = S.mode === 'temp' ? S.temp : S.ph; sh.d = den(); }
      out(body, 'temp', S.temp + ' °C'); out(body, 'ph', S.ph.toFixed(1));
      body.querySelector('[data-k=temp]').closest('label').hidden = S.mode !== 'temp'; body.querySelector('[data-k=ph]').closest('label').hidden = S.mode !== 'ph'; body.querySelector('[data-optbox]').hidden = S.mode !== 'ph';
      const v = rate(), T = S.temp, off = Math.abs(S.ph - S.opt);
      const why = S.mode === 'temp' ? (T < 15 ? 'Cold: enzyme and substrate molecules have little kinetic energy, so they collide less often and few enzyme–substrate complexes form. The enzyme is not denatured: warm it up and the rate rises again.' : T < 34 ? 'As the temperature rises, molecules move faster and collide more often, so more enzyme–substrate complexes form each second.' : T <= 40 ? 'Near the optimum (about 37 °C for human enzymes): the most enzyme–substrate complexes form each second.' : T < 58 ? 'Above the optimum the enzyme starts to denature: bonds holding its shape break, the active site changes shape and fewer substrate molecules fit.' : 'Denatured: the active site has permanently lost its shape, so the substrate cannot fit. Cooling it will not bring the activity back.')
        : off < 1 ? `At its optimum pH (about ${S.opt}) ${name().toLowerCase()}'s active site has the right shape, so the substrate fits and the rate is highest.` : off < 2.5 ? 'Away from the optimum pH the active site starts to change shape, so fewer substrate molecules fit and the rate falls.' : `Far from its optimum pH ${name().toLowerCase()} is denatured: its active site has changed shape and the substrate no longer fits.`;
      setH(read, `<span>Rate of reaction</span><span class="big">${f0(v)}</span><span class="sub">arbitrary units, at ${S.mode === 'temp' ? T + ' °C' : 'pH ' + S.ph.toFixed(1)}</span><span>${why}</span>`);
    }
    function blob(g, ex, ey, R, dp, a, d, t) {
      g.beginPath(); for (let i = 0; i <= 96; i++) { const th = -Math.PI + i / 96 * TAU; let r = R; if (Math.abs(th) < a) r = R - dp * (1 - Math.abs(th) / a) * (1 - 0.8 * d); r += d * R * (0.12 * Math.sin(3 * th + 0.8) + 0.2 * Math.sin(7 * th + 0.4) * Math.exp(-th * th / 0.4)); r += 0.6 * Math.sin(th * 5 + t * 3); const x = ex + r * Math.cos(th), y = ey + r * Math.sin(th); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath();
    }
    function piece(g, pts, ox, oy, col, alpha = 1) { g.save(); g.globalAlpha = alpha; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy)); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(19,44,39,.45)'; g.lineWidth = 1.4; g.stroke(); g.restore(); }
    const L = loop(V, (dt, t) => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h);
      const tx = S.mode === 'temp' ? S.temp : S.ph, x = (sh.x += (tx - sh.x) * cl(dt * 7)), d = (sh.d += (den() - sh.d) * cl(dt * 5)), lay = split(V);
      const temp = S.mode === 'temp', f = temp ? fT : fP;
      const A = axes(g, lay.gr, temp ? { min: 0, max: 70, ticks: [0, 10, 20, 30, 40, 50, 60, 70], label: 'Temperature / °C' } : { min: 1, max: 13, ticks: [1, 3, 5, 7, 9, 11, 13], label: 'pH' }, { min: 0, max: 105, ticks: [0, 20, 40, 60, 80, 100], label: 'Rate of reaction (arbitrary units)' });
      if (temp) { g.fillStyle = 'rgba(214,69,69,.07)'; g.fillRect(A.X(45), A.b.y, A.X(70) - A.X(45), A.b.h); txt(g, 'denaturing', A.X(62), A.Y(62), C.red, 11.5, 'center', 600); }
      const ox = temp ? 37 : S.opt; g.save(); g.strokeStyle = 'rgba(47,107,79,.5)'; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(A.X(ox), A.Y(0)); g.lineTo(A.X(ox), A.Y(100)); g.stroke(); g.restore();
      txt(g, A.b.w < 360 ? 'optimum' : temp ? 'optimum 37 °C' : 'optimum pH ' + S.opt, A.X(ox) + (S.opt > 6 || temp ? 5 : -5), A.Y(5), C.g, 11.5, S.opt > 6 || temp ? 'left' : 'right', 600);
      fpath(g, A, f, temp ? 0 : 1, temp ? 70 : 13, C.g, 3.2, null, 140);
      const y = f(x); guide(g, A, x, y); pt(g, A.X(x), A.Y(y)); tag(V, A.X(x), A.Y(y), `${temp ? f0(x) + ' °C' : 'pH ' + f1(x)}: ${f0(y)}`, C.ink);
      // the enzyme and its substrate
      const P = lay.pic; panel(g, P);
      const R = Math.min(P.w * 0.2, P.h * 0.27, 62), ex = P.x + P.w * 0.34, ey = P.y + P.h * 0.47, a = 0.5, dp = R * 0.5, fits = d < 0.45;
      const sp = fits ? 0.12 + 0.75 * rate() / 100 : 0.3; if (!RM) an.c = (an.c + dt * sp) % 1; const cyc = RM ? 0.5 : an.c;
      const hh = R * Math.sin(a), ax = R * Math.cos(a) - (R - dp), back = ax + R * 0.38;
      const sub = [[0, 0], [ax, -hh], [back, -hh * 0.8], [back, hh * 0.8], [ax, hh]], top = [[0, 0], [ax, -hh], [back, -hh * 0.8], [back, 0]], bot = [[0, 0], [back, 0], [back, hh * 0.8], [ax, hh]];
      const tipX = ex + R - dp, far = P.x + P.w - 10 - back - tipX, jig = RM ? 0 : (S.mode === 'temp' ? S.temp / 70 : 0.5) * 1.6 * Math.sin(t * 23);
      g.fillStyle = '#d7ebdc'; g.strokeStyle = C.g; g.lineWidth = 2; blob(g, ex, ey, R, dp, a, d, RM ? 0 : t); g.fill(); g.stroke();
      let status;
      if (fits) {
        if (cyc < 0.4) { const k = sm(cyc / 0.4); piece(g, sub, tipX + (1 - k) * far, ey - (1 - k) * R * 0.5 + jig, C.gold); status = 'Substrate moving towards the active site'; }
        else if (cyc < 0.66) { piece(g, sub, tipX, ey, C.gold); status = 'Enzyme–substrate complex'; }
        else { const k = sm((cyc - 0.66) / 0.34); piece(g, top, tipX + k * far * 0.8, ey - k * R * 0.9, C.p, 1 - k * 0.6); piece(g, bot, tipX + k * far * 0.8, ey + k * R * 0.9, C.p, 1 - k * 0.6); status = 'Products leave; the enzyme is unchanged'; }
      } else {
        const k = cyc < 0.45 ? sm(cyc / 0.45) : cyc < 0.55 ? 1 : 1 - sm((cyc - 0.55) / 0.45);
        piece(g, sub, tipX + R * 0.3 + (1 - k) * far * 0.85, ey + jig + (cyc > 0.45 && cyc < 0.55 ? 3 * Math.sin(cyc * 120) : 0), C.gold); status = 'Active site has changed shape: substrate does not fit';
      }
      const pxs = Math.min(12.5, P.w / 22);
      txt(g, 'Enzyme', ex - R * 0.15, ey + R + 14, C.g, pxs, 'center', 600);
      txt(g, 'Active site', ex + R * 0.7, ey - R - 10, C.ink2, pxs, 'center', 500);
      txt(g, 'Substrate', P.x + P.w - 8, P.y + 14, C.gold, pxs, 'right', 600);
      const sp2 = fitPx(g, status, P.w - 16, 12.5, 600); txt(g, status, P.x + P.w / 2, P.y + P.h - 14, fits ? C.ink2 : C.red, sp2, 'center', 600);
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 2. photosynthesis: limiting factors ---------- */
  M.photo = function (root) {
    const body = frame(root, 'Limiting factors in photosynthesis', 'Illustrative numbers. The rate rises with light intensity until something else limits it; then the line levels off. Raising carbon dioxide concentration or temperature raises the plateau. The factor in shortest supply is the limiting factor.');
    const S = { light: 40, co2: 4, temp: 25 };
    body.innerHTML = `<div class="fig-split">${canvasEl('Graph of rate of photosynthesis against light intensity, beside pondweed giving off bubbles of oxygen')}<div class="ctl">${slider('Light intensity (lamp closer)', 0, 100, 1, 40, 'light')}${lab('Carbon dioxide concentration')}${seg([[4, '0.04% (air)'], [10, '0.1% (extra CO₂)']], 4, 'co2', 'Carbon dioxide')}${lab('Temperature')}${seg([[15, '15 °C'], [25, '25 °C']], 25, 'temp', 'Temperature')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, hSplit(340, 210)), read = body.querySelector('.read'), sh = { l: 40 }, bubbles = []; let acc = 0;
    const capOf = (co, T) => (co === 10 ? 0.9 : 0.55) * (T === 25 ? 1 : 0.65);
    const rate = (l, cp = capOf(S.co2, S.temp)) => 100 * cp * (1 - Math.exp(-l / 100 * 4.2));
    const limiter = () => { const cp = capOf(S.co2, S.temp); if (rate(S.light) < 0.9 * 100 * cp) return 'light'; return S.co2 === 4 ? 'co2' : S.temp === 15 ? 'temp' : 'other'; };
    const LN = { light: 'light intensity', co2: 'carbon dioxide concentration', temp: 'temperature', other: 'something else (such as chlorophyll or enzymes)' };
    function ui() {
      out(body, 'light', S.light); const r = rate(S.light), lim = limiter(), bpm = f0(r * 0.6);
      setH(read, `<span>Rate of photosynthesis</span><span class="big">${bpm} <small style="font-size:16px">bubbles per minute</small></span><span class="sub">${f0(r)} arbitrary units</span><span><b>Limiting factor:</b> ${LN[lim]}</span><span>${lim === 'light' ? 'Light energy is in short supply. Moving the lamp closer increases the rate.' : lim === 'other' ? 'Light, carbon dioxide and temperature are all high, so something else now limits the rate.' : `More light makes no difference here: the line has levelled off. Raise the ${LN[lim]} to increase the rate.`}</span>`);
    }
    const L = loop(V, (dt, t) => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const l = (sh.l += (S.light - sh.l) * cl(dt * 7)), lay = split(V), cp = capOf(S.co2, S.temp);
      const A = axes(g, lay.gr, { min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], label: 'Light intensity (arbitrary units)' }, { min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], label: 'Rate of photosynthesis (arbitrary units)' });
      [[4, 15], [4, 25], [10, 15], [10, 25]].forEach(([co, T]) => { if (co === S.co2 && T === S.temp) return; fpath(g, A, x => rate(x, capOf(co, T)), 0, 100, 'rgba(19,44,39,.2)', 1.6, [5, 5], 80); });
      fpath(g, A, x => rate(x), 0, 100, C.leaf, 3.4);
      txt(g, `— ${S.co2 === 10 ? '0.1' : '0.04'}% CO₂, ${S.temp} °C`, A.b.x + 8, A.b.y + 4, C.g, 11.5, 'left', 600); txt(g, '- - other conditions', A.b.x + 8, A.b.y + 19, C.ink3, 11, 'left');
      const lim = limiter(); txt(g, 'light limits', A.X(16) + 8, A.Y(rate(16)) + 14, C.ink3, 11, 'left', 600, '#fff');
      if (cp * 100 < 80) txt(g, S.co2 === 4 ? 'CO₂ limits' : S.temp === 15 ? 'temperature limits' : '', A.X(70), A.Y(100 * cp) + 18, C.ink3, 11, 'center', 600, '#fff');
      const y = rate(l); guide(g, A, l, y); pt(g, A.X(l), A.Y(y)); tag(V, A.X(l), A.Y(y), f0(y) + (lim === 'light' ? ' (light limiting)' : ''), C.g);
      // pondweed in a beaker beside a lamp
      const P = lay.pic; panel(g, P); const bx = P.x + P.w * 0.46, bw = P.w * 0.46, by = P.y + P.h * 0.16, bh = P.h * 0.66;
      const lampX = P.x + 16 + (1 - l / 100) * P.w * 0.2, lampY = by + bh * 0.4, on = l > 1;
      if (on) { g.save(); g.strokeStyle = `rgba(201,154,30,${0.12 + l / 300})`; g.lineWidth = 1.4; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(lampX + 14, lampY + k * 5); g.lineTo(bx - 4, lampY + k * 16); g.stroke(); } g.restore(); }
      g.fillStyle = C.ink2; rr(g, lampX - 10, lampY - 16, 18, 32, 4); g.fill(); g.fillStyle = on ? '#f3cf5a' : '#c9d1cc'; circ(g, lampX + 10, lampY, 7); g.fill();
      txt(g, 'lamp', lampX, lampY + 28, C.ink3, 11, 'center');
      g.fillStyle = S.co2 === 10 ? '#d3e6f4' : C.water; g.fillRect(bx, by + 10, bw, bh - 10); g.strokeStyle = C.ink3; g.lineWidth = 1.6; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by + bh); g.lineTo(bx + bw, by + bh); g.lineTo(bx + bw, by); g.stroke();
      const wx = bx + bw * 0.5, wy0 = by + bh - 6, wy1 = by + bh * 0.42; g.strokeStyle = C.leaf; g.lineWidth = 2.4; g.beginPath(); g.moveTo(wx, wy0); g.lineTo(wx, wy1); g.stroke();
      for (let k = 0; k < 7; k++) { const yy = wy0 - (wy0 - wy1) * (k + 0.5) / 7, s = k % 2 ? 1 : -1; g.beginPath(); g.moveTo(wx, yy); g.quadraticCurveTo(wx + s * 10, yy - 2, wx + s * 16, yy - 9); g.stroke(); }
      const bpm = rate(S.light) * 0.6;
      if (!RM) { acc += dt * bpm / 60 * 2; while (acc > 1) { acc--; bubbles.push({ y: 0, x: (Math.random() - 0.5) * 3 }); } for (let i = bubbles.length - 1; i >= 0; i--) { bubbles[i].y += dt * 46; if (wy1 - bubbles[i].y < by + 12) bubbles.splice(i, 1); } }
      const show = RM ? Array.from({ length: Math.round(bpm / 9) }, (_, i) => ({ y: 8 + i * 14, x: 0 })) : bubbles;
      g.strokeStyle = C.blue; g.lineWidth = 1.3; g.fillStyle = '#fff'; show.forEach(b => { const yy = wy1 - 4 - b.y; if (yy < by + 12) return; circ(g, wx + b.x + Math.sin(b.y / 9) * 1.5, yy, 3.2); g.fill(); g.stroke(); });
      const fs = Math.min(11.5, P.w / 22); txt(g, 'oxygen', wx - 8, wy1 - bh * 0.2, C.blue, fs, 'right', 600); txt(g, 'bubbles', wx - 8, wy1 - bh * 0.2 + 13, C.blue, fs, 'right', 600);
      txt(g, S.co2 === 10 ? 'water + hydrogencarbonate' : 'pond water', bx + bw / 2, by + bh + 13, C.ink3, fs, 'center');
      txt(g, `${S.temp} °C`, bx + bw / 2, by - 4, C.ink3, fs, 'center');
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 3. osmosis in potato tissue ---------- */
  M.osmosis = function (root) {
    const body = frame(root, 'Osmosis in potato tissue', 'Illustrative results. Water moves by osmosis from a dilute solution (higher water potential) to a more concentrated one (lower water potential) through a partially permeable membrane. Where the line crosses zero, the potato cells and the solution have the same water potential.');
    const S = { c: 0.2 };
    body.innerHTML = `<div class="fig-split">${canvasEl('Graph of percentage change in mass of potato against sucrose concentration, with a potato cylinder and a plant cell')}<div class="ctl">${slider('Sucrose solution (mol/dm³)', 0, 1, 0.05, 0.2, 'c')}<div class="read"></div></div></div>`;
    const cvs = body.querySelector('canvas'), V = view(cvs, hSplit(350, 230)), read = body.querySelector('.read'), sh = { c: 0.2 };
    const mc = c => 14 - 40 * c + 12 * c * c, c0 = (40 - Math.sqrt(1600 - 4 * 12 * 14)) / 24;
    const state = m => m > 2 ? 'Turgid' : m >= -5 ? 'Flaccid' : 'Plasmolysed';
    function ui() {
      out(body, 'c', S.c.toFixed(2)); const m = mc(S.c), st = state(m);
      setH(read, `<span>Change in mass</span><span class="big">${m > 0 ? '+' : ''}${f1(m)}%</span><span class="sub">Cells: ${st.toLowerCase()}</span><span>${Math.abs(m) < 1.2 ? 'Little net movement of water: the solution has about the same water potential as the cell contents.' : m > 0 ? 'The solution has a higher water potential than the cells, so water enters the cells by osmosis. The potato gains mass; the vacuoles swell and push the membrane against the cell wall: the cells are turgid.' : `The solution has a lower water potential than the cells, so water leaves the cells by osmosis. The potato loses mass and the cells become flaccid.${m < -5 ? ' The membrane pulls away from the cell wall: the cells are plasmolysed.' : ''}`}</span>`);
    }
    function cell(g, x, y, w, h, m, c) {
      const inset = m > 2 ? 2.5 : m >= -5 ? 3.5 : 3.5 + (-m - 5) * 1.9;
      rr(g, x, y, w, h, 8); g.fillStyle = `rgba(79,134,198,${0.1 + c * 0.35})`; g.fill(); g.strokeStyle = '#7d8f3a'; g.lineWidth = 4; g.stroke();
      const ix = x + inset + 2, iy = y + inset + 2, iw = w - 2 * inset - 4, ih = h - 2 * inset - 4; rr(g, ix, iy, iw, ih, 6 + Math.max(0, inset - 4) * 0.8); g.fillStyle = '#e9f3d8'; g.fill(); g.strokeStyle = C.g; g.lineWidth = 1.4; g.stroke();
      const vs = cl(0.6 + m * 0.017, 0.32, 0.84); rr(g, ix + iw * (1 - vs) / 2, iy + ih * (1 - vs) / 2, iw * vs, ih * vs, 8); g.fillStyle = '#cfe3f5'; g.fill(); g.strokeStyle = 'rgba(79,134,198,.7)'; g.lineWidth = 1.2; g.stroke();
      g.fillStyle = '#9fb886'; circ(g, ix + iw * 0.18, iy + ih * 0.2, Math.min(iw, ih) * 0.08); g.fill();
    }
    const L = loop(V, (dt, t) => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const c = (sh.c += (S.c - sh.c) * cl(dt * 7)), m = mc(c), lay = split(V);
      const A = axes(g, lay.gr, { min: 0, max: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], fmt: v => v.toFixed(1), label: 'Concentration of sucrose / mol per dm³' }, { min: -16, max: 16, ticks: [-15, -10, -5, 0, 5, 10, 15], fmt: v => (v > 0 ? '+' : '') + v, label: 'Change in mass / %' });
      fpath(g, A, mc, 0, 1, C.blue, 3.2);
      g.strokeStyle = C.ink3; g.lineWidth = 1.4; circ(g, A.X(c0), A.Y(0), 5); g.stroke(); txt(g, `no change at ≈ ${c0.toFixed(2)}`, A.X(c0) + 8, A.Y(0) - 11, C.ink3, 11, 'left', 600);
      txt(g, 'water enters', A.b.x + 6, A.Y(15) + 2, C.blue, 11, 'left', 600); txt(g, 'water leaves', A.X(0.78), A.Y(-13), C.red, 11, 'right', 600);
      guide(g, A, c, m); pt(g, A.X(c), A.Y(m)); tag(V, A.X(c), A.Y(m), `${c.toFixed(2)} mol/dm³: ${m > 0 ? '+' : ''}${f1(m)}%`, C.ink);
      const P = lay.pic; panel(g, P); const side = P.w > P.h * 0.95, hw = side ? P.w / 2 : P.w, hh = side ? P.h : P.h / 2;
      // beaker with a potato cylinder; arrows show the net movement of water
      const bxc = P.x + hw / 2, byc = P.y + hh * 0.5, BW = Math.min(hw * 0.62, 120), BH = Math.min(hh * 0.66, 150);
      g.fillStyle = `rgba(79,134,198,${0.08 + c * 0.32})`; g.fillRect(bxc - BW / 2, byc - BH / 2 + 8, BW, BH - 8); g.strokeStyle = C.ink3; g.lineWidth = 1.6; g.beginPath(); g.moveTo(bxc - BW / 2, byc - BH / 2); g.lineTo(bxc - BW / 2, byc + BH / 2); g.lineTo(bxc + BW / 2, byc + BH / 2); g.lineTo(bxc + BW / 2, byc - BH / 2); g.stroke();
      const pw = BW * 0.26 * (1 + m / 100 * 2.5), ph = BH * 0.62 * (1 + m / 100 * 2.5); rr(g, bxc - pw / 2, byc - ph / 2 + 6, pw, ph, 4); g.fillStyle = '#f1e2b0'; g.fill(); g.strokeStyle = '#b8862b'; g.lineWidth = 1.8; g.stroke();
      for (let k = 0; k < 8; k++) { const p = RM ? (k + 0.5) / 8 : (t * 0.45 + k / 8) % 1, dir = Math.abs(m) < 1.2 ? (k % 2 ? 1 : -1) : m > 0 ? 1 : -1, s = k % 2 ? 1 : -1, yy = byc - ph * 0.35 + (k >> 1) * ph * 0.22, xo = bxc + s * (pw / 2 + BW * 0.2), xi = bxc + s * pw * 0.2, xx = dir > 0 ? lerp(xo, xi, p) : lerp(xi, xo, p); g.fillStyle = `rgba(79,134,198,${0.95 - 0.5 * Math.abs(p - 0.5)})`; circ(g, xx, yy, 2.6); g.fill(); }
      const fs = Math.min(11.5, hw / 13); txt(g, 'potato in sucrose solution', bxc, byc + BH / 2 + 12, C.ink3, fs, 'center');
      if (Math.abs(m) >= 1.2) txt(g, m > 0 ? 'water in →' : '← water out', bxc, byc - BH / 2 - 7, m > 0 ? C.blue : C.red, fs, 'center', 600);
      // one plant cell from the tissue
      const cx = side ? P.x + hw + hw / 2 : P.x + hw / 2, cy = side ? P.y + hh / 2 : P.y + hh + hh / 2, CW = Math.min(hw * 0.62, 120), CH = Math.min(hh * 0.5, 100);
      cell(g, cx - CW / 2, cy - CH / 2, CW, CH, m, c);
      txt(g, state(m), cx, cy - CH / 2 - 12, state(m) === 'Plasmolysed' ? C.red : C.g, 13, 'center', 600);
      txt(g, 'cell wall', cx - CW / 2, cy + CH / 2 + 12, '#6d7d30', fs, 'left'); txt(g, 'vacuole', cx + CW / 2, cy + CH / 2 + 12, C.blue, fs, 'right');
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 4. surface area to volume ratio ---------- */
  M.sav = function (root) {
    const body = frame(root, 'Surface area to volume ratio', 'As a cube gets bigger its volume grows faster than its surface area, so the surface area to volume ratio falls. In the agar-cube practical, dye diffuses in from every face at the same rate, so it reaches all of a small cube quickly but only the outside of a large one. Dye speed is illustrative.');
    const S = { s: 2, t: 4 };
    body.innerHTML = `<div class="fig-split">${canvasEl('Graph of surface area to volume ratio against side length, and an agar cube cut in half to show how far dye has diffused')}<div class="ctl">${slider('Side of the cube', 1, 6, 1, 2, 's')}${slider('Time in the dye', 0, 10, 1, 4, 't')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, hSplit(330, 220)), read = body.querySelector('.read'), sh = { s: 2, t: 4 };
    const dep = t => 0.08 * t, reach = (s, t) => 1 - Math.pow(Math.max(0, s - 2 * dep(t)) / s, 3);
    function ui() {
      const s = S.s, sa = 6 * s * s, v = s * s * s; out(body, 's', s + ' cm'); out(body, 't', S.t + ' min');
      setH(read, `<span>Surface area : volume</span><span class="big">${f1(sa / v)} : 1</span><span class="eqn">SA = 6 × ${s}² = ${sa} cm²<br>V = ${s}³ = ${v} cm³<br>ratio = ${sa} ÷ ${v} = ${f1(sa / v)}</span><span>After ${S.t} min the dye has reached <b>${f0(reach(s, S.t) * 100)}%</b> of the cube.</span><span>${s <= 2 ? 'A high ratio: every part of it is close to the surface, so diffusion alone supplies it quickly.' : 'A lower ratio: the centre is far from the surface, so diffusion alone is too slow. Large organisms need exchange surfaces (such as alveoli and villi) and transport systems.'}</span>`);
    }
    const L = loop(V, dt => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const s = (sh.s += (S.s - sh.s) * cl(dt * 7)), tm = (sh.t += (S.t - sh.t) * cl(dt * 7)), lay = split(V, 0.52);
      const A = axes(g, lay.gr, { min: 0, max: 6.4, ticks: [1, 2, 3, 4, 5, 6], label: 'Side length / cm' }, { min: 0, max: 6.5, ticks: [0, 1, 2, 3, 4, 5, 6], label: 'Surface area : volume ratio' });
      fpath(g, A, x => 6 / x, 0.93, 6.4, C.g, 3);
      for (let n = 1; n <= 6; n++) { g.fillStyle = n === S.s ? C.gold : '#fff'; g.strokeStyle = C.g; g.lineWidth = 1.6; circ(g, A.X(n), A.Y(6 / n), n === S.s ? 6 : 4); g.fill(); g.stroke(); }
      guide(g, A, s, 6 / s); tag(V, A.X(s), A.Y(6 / s), `${f1(6 / s)} : 1`, C.ink);
      // an agar cube, cut in half: coloured where the dye has reached
      const P = lay.pic; panel(g, P); const unit = Math.min(P.w * 0.86, P.h * 0.72) / (6 * 1.42), a = s * unit, d = a * 0.42, cx = P.x + P.w / 2 - d / 2, cy = P.y + P.h * 0.53 + d / 2, x0 = cx - a / 2, y0 = cy - a / 2;
      const dye = 'rgba(214,92,120,.78)', agar = '#f6efd2';
      g.lineWidth = 1.4; g.strokeStyle = 'rgba(120,40,60,.6)';
      g.fillStyle = 'rgba(214,92,120,.62)'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + d, y0 - d); g.lineTo(x0 + a + d, y0 - d); g.lineTo(x0 + a, y0); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = 'rgba(190,70,100,.7)'; g.beginPath(); g.moveTo(x0 + a, y0); g.lineTo(x0 + a + d, y0 - d); g.lineTo(x0 + a + d, y0 + a - d); g.lineTo(x0 + a, y0 + a); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = tm > 0 ? dye : agar; g.fillRect(x0, y0, a, a); const inner = Math.max(0, a - 2 * dep(tm) * unit); g.fillStyle = agar; g.fillRect(cx - inner / 2, cy - inner / 2, inner, inner); g.strokeRect(x0, y0, a, a);
      const fs = Math.min(11.5, P.w / 20); txt(g, `${S.s} cm`, cx, y0 + a + 12, C.ink2, fs, 'center', 600);
      txt(g, 'cut face', P.x + 10, P.y + 14, C.ink3, fs, 'left'); txt(g, `${f0(reach(s, tm) * 100)}% reached`, P.x + P.w - 10, P.y + 14, '#a63c5a', fs + 0.5, 'right', 600);
      txt(g, 'pale centre: no dye yet', P.x + P.w / 2, P.y + P.h - 10, C.ink3, fs, 'center');
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 5. genetic crosses ---------- */
  M.cross = function (root) {
    const body = frame(root, 'Genetic crosses', 'Each parent passes on one allele of the gene in each gamete. The Punnett square shows every possible pair of gametes, and each square is an equal chance. With codominance both alleles show in the phenotype; with sex linkage the gene is on the X chromosome.');
    const MODES = {
      dom: { name: 'Dominant and recessive', p1: [['AA', 'AA (homozygous dominant)'], ['Aa', 'Aa (heterozygous)'], ['aa', 'aa (homozygous recessive)']], p2: null, d1: 'Aa', d2: 'Aa', l1: 'Parent 1', l2: 'Parent 2',
        al: x => x.match(/./g), sort: (a, b) => (a === 'A' ? 0 : 1) - (b === 'A' ? 0 : 1), ph: x => x.includes('A') ? 'Dominant phenotype' : 'Recessive phenotype', order: ['Dominant phenotype', 'Recessive phenotype'], col: { 'Dominant phenotype': ['#e4f3e8', '#2f6b4f'], 'Recessive phenotype': ['#fbe9e6', '#b3423a'] } },
      abo: { name: 'Blood groups', p1: [['IᴬIᴬ', 'IᴬIᴬ (group A)'], ['IᴬIᴼ', 'IᴬIᴼ (group A)'], ['IᴮIᴮ', 'IᴮIᴮ (group B)'], ['IᴮIᴼ', 'IᴮIᴼ (group B)'], ['IᴬIᴮ', 'IᴬIᴮ (group AB)'], ['IᴼIᴼ', 'IᴼIᴼ (group O)']], p2: null, d1: 'IᴬIᴼ', d2: 'IᴮIᴼ', l1: 'Parent 1', l2: 'Parent 2',
        al: x => x.match(/I./g), sort: (a, b) => 'ᴬᴮᴼ'.indexOf(a[1]) - 'ᴬᴮᴼ'.indexOf(b[1]), ph: x => x.includes('Iᴬ') && x.includes('Iᴮ') ? 'Group AB' : x.includes('Iᴬ') ? 'Group A' : x.includes('Iᴮ') ? 'Group B' : 'Group O', order: ['Group A', 'Group B', 'Group AB', 'Group O'], col: { 'Group A': ['#e4f3e8', '#2f6b4f'], 'Group B': ['#e3ecf8', '#2f5f9a'], 'Group AB': ['#efe8fb', '#6a4fc4'], 'Group O': ['#fbe9e6', '#b3423a'] } },
      sex: { name: 'Sex-linked (colour blindness)', p1: [['XᴺXᴺ', 'XᴺXᴺ (normal)'], ['XᴺXⁿ', 'XᴺXⁿ (carrier)'], ['XⁿXⁿ', 'XⁿXⁿ (colour blind)']], p2: [['XᴺY', 'XᴺY (normal)'], ['XⁿY', 'XⁿY (colour blind)']], d1: 'XᴺXⁿ', d2: 'XᴺY', l1: 'Mother', l2: 'Father',
        al: x => x.match(/X.|Y/g), sort: (a, b) => (a === 'Y' ? 2 : a === 'Xᴺ' ? 0 : 1) - (b === 'Y' ? 2 : b === 'Xᴺ' ? 0 : 1), ph: x => x.includes('Y') ? (x.includes('Xⁿ') ? 'Colour-blind son' : 'Unaffected son') : x === 'XⁿXⁿ' ? 'Colour-blind daughter' : x.includes('Xⁿ') ? 'Carrier daughter' : 'Unaffected daughter', order: ['Unaffected daughter', 'Carrier daughter', 'Colour-blind daughter', 'Unaffected son', 'Colour-blind son'], col: { 'Unaffected daughter': ['#e4f3e8', '#2f6b4f'], 'Carrier daughter': ['#fbf1da', '#8a6a12'], 'Colour-blind daughter': ['#fbe9e6', '#b3423a'], 'Unaffected son': ['#e3ecf8', '#2f5f9a'], 'Colour-blind son': ['#fbe9e6', '#b3423a'] } },
    };
    const S = { mode: 'dom', p1: 'Aa', p2: 'Aa', kids: [] };
    const sel = (k, opts, v) => `<select data-k="${k}" aria-label="${k === 'p1' ? 'First parent' : 'Second parent'}">${opts.map(o => `<option value="${o[0]}"${o[0] === v ? ' selected' : ''}>${o[1]}</option>`).join('')}</select>`;
    body.innerHTML = `<div class="fig-split"><div class="punnett"></div><div class="ctl">${seg([['dom', 'Dominant / recessive'], ['abo', 'Blood groups (codominance)'], ['sex', 'Sex-linked']], 'dom', 'mode', 'Kind of cross')}<div data-par></div><div class="mdl-row"><button type="button" class="btn small" data-kids>Have 20 offspring</button><button type="button" class="chip" data-clear>Clear</button></div><div class="read"></div></div></div>`;
    const grid = body.querySelector('.punnett'), read = body.querySelector('.read'), par = body.querySelector('[data-par]');
    const Md = () => MODES[S.mode];
    function pars() { const m = Md(); par.innerHTML = `<label><span>${m.l1}</span>${sel('p1', m.p1, S.p1)}</label><label style="margin-top:10px"><span>${m.l2}</span>${sel('p2', m.p2 || m.p1, S.p2)}</label>`; }
    function cells() { const m = Md(), g1 = m.al(S.p1), g2 = m.al(S.p2); return { g1, g2, cells: g1.map(a => g2.map(b => ([a, b].sort(m.sort)).join(''))) }; }
    function ui() {
      const m = Md(), { g1, g2, cells: cs } = cells(), flat = cs.flat(), phs = flat.map(m.ph), n = k => flat.filter(x => x === k).length, np = k => phs.filter(x => x === k).length;
      const geno = [...new Set(flat)].sort((a, b) => m.al(a).map(x => 'AaᴬᴮᴼᴺⁿY'.indexOf(x.slice(-1))).join('') < m.al(b).map(x => 'AaᴬᴮᴼᴺⁿY'.indexOf(x.slice(-1))).join('') ? -1 : 1);
      const order = m.order.filter(k => np(k));
      grid.innerHTML = `<table class="pq"><caption style="caption-side:top;font:500 13px var(--display);color:var(--ink-3);padding-bottom:4px">Gametes from ${m.l2.toLowerCase()} →</caption><tr><th style="font-size:12px;color:var(--ink-3)">${m.l1}<br>↓</th>${g2.map(b => `<th>${b}</th>`).join('')}</tr>${g1.map((a, i) => `<tr><th>${a}</th>${cs[i].map(x => { const c = m.col[m.ph(x)]; return `<td style="background:${c[0]};color:${c[1]};font-size:${x.length > 3 ? 21 : 26}px" title="${m.ph(x)}">${x}</td>`; }).join('')}</tr>`).join('')}</table><p class="pq-key" style="flex-wrap:wrap;justify-content:center">${order.map(k => `<span style="display:inline-flex;align-items:center;gap:6px"><i style="width:12px;height:12px;border-radius:4px;background:${m.col[k][0]};border:1px solid ${m.col[k][1]}"></i>${k}</span>`).join('')}</p>`;
      const tot = S.kids.length, tally = order.map(k => { const e = np(k) / 4, a = tot ? S.kids.filter(x => x === k).length : 0; return `<div><span>${k}<br><i><b style="width:${tot ? a / tot * 100 : 0}%;background:${m.col[k][1]}"></b><s style="width:${e * 100}%"></s></i></span><span style="text-align:right">${tot ? `${a} of ${tot}` : '–'}<br><span class="sub">expected ${f0(e * 100)}%</span></span></div>`; }).join('');
      const test = S.mode === 'dom' && (S.p1 === 'aa' || S.p2 === 'aa') && S.p1 !== S.p2;
      setH(read, `<span>Genotypes</span><span class="big" style="font-size:24px">${geno.map(k => n(k) + ' ' + k).join(' : ')}</span><span><b>Phenotypes:</b> ${order.map(k => `${np(k)} ${k.replace(' phenotype', '').replace(/^\w/, ch => ch.toLowerCase())}`).join(' : ')}</span><span><b>Probability of each square:</b> 1 in 4 (25%)</span>${test ? '<span class="sub">Crossing with aa is a test cross: any recessive offspring show that the other parent is heterozygous (Aa).</span>' : ''}${S.mode === 'abo' ? '<span class="sub">Iᴬ and Iᴮ are codominant; both are dominant to Iᴼ.</span>' : ''}${S.mode === 'sex' ? '<span class="sub">Sons get their only X chromosome from their mother, so one recessive allele makes a son colour blind.</span>' : ''}<div class="mdl-tally">${tally}</div><span class="sub">${tot ? 'Black lines: the expected proportion. Fertilisation is random, so small families rarely match the ratio exactly.' : 'Press “Have 20 offspring” to see how real families compare with the ratio.'}</span>`);
    }
    body.addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; S[k] = e.target.value; S.kids = []; ui(); });
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (b) { [...b.parentElement.children].forEach(c => { c.classList.toggle('is-on', c === b); c.setAttribute('aria-pressed', c === b); }); S.mode = b.dataset.v; S.p1 = Md().d1; S.p2 = Md().d2; S.kids = []; pars(); ui(); return; }
      if (e.target.closest('[data-kids]')) { const m = Md(), { g1, g2 } = cells(); for (let i = 0; i < 20; i++) { const a = g1[Math.random() * 2 | 0], c2 = g2[Math.random() * 2 | 0]; S.kids.push(m.ph([a, c2].sort(m.sort).join(''))); } ui(); }
      if (e.target.closest('[data-clear]')) { S.kids = []; ui(); }
    });
    pars(); ui();
  };

  /* ---------- 6. population growth ---------- */
  M.population = function (root) {
    const body = frame(root, 'Population growth', 'Illustrative numbers for yeast in a closed flask. The curve has a lag phase, an exponential (log) phase, a stationary phase where births equal deaths, and a death phase when food runs out and toxic waste builds up.');
    const S = { t: 18, food: 1, temp: 30, play: false };
    body.innerHTML = `<div class="fig-split">${canvasEl('Sigmoid population growth curve with lag, log, stationary and death phases, beside a flask of yeast')}<div class="ctl">${slider('Time', 0, 60, 0.5, 18, 't')}<div class="mdl-row">${playBtn()}</div>${lab('Glucose at the start')}${seg([[1, 'Normal'], [1.6, 'More glucose']], 1, 'food', 'Food')}${lab('Temperature')}${seg([[20, '20 °C'], [30, '30 °C']], 30, 'temp', 'Temperature')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, hSplit(330, 200)), read = body.querySelector('.read'), sh = { t: 18 }, R0 = seeded(7), spots = Array.from({ length: 140 }, () => [R0(), R0(), R0() * TAU]);
    const par = () => { const r = S.temp === 30 ? 0.62 : 0.4, K = 60 * S.food, tm = 4 + 6.2 / r * 0.55 * (S.temp === 30 ? 1 : 1.15), tD = tm + 14 * S.food * (S.temp === 30 ? 1 : 1.25); return { r, K, tm, tD }; };
    const N = t => { const { r, K, tm, tD } = par(), grow = 1 + (K - 1) / (1 + Math.exp(-r * (t - tm))), x = t - tD, dieOff = x > 0 ? Math.exp(-0.11 * x * x / (x + 4)) : 1; return grow * dieOff; };
    const bounds = () => { const { r, tm, tD } = par(); return [tm - 2.6 / r, tm + 2.4 / r, tD]; };
    const phase = t => { const [a, b, d] = bounds(); return t < a ? ['Lag phase', 'The yeast cells adjust to the new conditions and make enzymes; few cells divide yet.'] : t < b ? ['Exponential (log) phase', 'Plenty of glucose and space and no limiting factors: the number of cells doubles at a steady rate.'] : t < d ? ['Stationary phase', 'Limiting factors such as glucose now limit growth: the birth rate equals the death rate, so numbers stay level.'] : ['Death phase', 'The glucose has run out and toxic waste (such as ethanol) builds up: the death rate is higher than the birth rate.']; };
    function ui() { out(body, 't', f0(S.t) + ' h'); const ph = phase(S.t); setH(read, `<span>${ph[0]}</span><span class="big">${f0(N(S.t))}</span><span class="sub">million cells per cm³ after ${f0(S.t)} hours</span><span>${ph[1]}</span>${S.temp === 20 ? '<span class="sub">At 20 °C enzymes work more slowly, so the yeast grows more slowly.</span>' : ''}${S.food > 1 ? '<span class="sub">More glucose: the flask supports a larger population for longer.</span>' : ''}`); }
    const PL = player(body, S, 't', 60, 14, ui);
    const L = loop(V, (dt, tt) => {
      PL.adv(dt); const { g, w, h } = V; g.clearRect(0, 0, w, h); const t = (sh.t += (S.t - sh.t) * cl(dt * (S.play ? 30 : 7))), lay = split(V);
      const A = axes(g, lay.gr, { min: 0, max: 60, ticks: [0, 10, 20, 30, 40, 50, 60], label: 'Time / hours' }, { min: 0, max: 112, ticks: [0, 20, 40, 60, 80, 100], label: 'Yeast cells / million per cm³' });
      const bd = bounds(), names = A.b.w > 300 ? ['Lag', 'Log', 'Stationary', 'Death'] : ['Lag', 'Log', 'Stat.', 'Death'], xs = [0, ...bd, 60];
      bd.forEach(b => { g.save(); g.strokeStyle = C.line; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(A.X(b), A.b.y); g.lineTo(A.X(b), A.b.y + A.b.h); g.stroke(); g.restore(); });
      names.forEach((n, i) => { const mid = (Math.max(0, xs[i]) + Math.min(60, xs[i + 1])) / 2; if (xs[i + 1] - xs[i] > 3) txt(g, n, A.X(mid), A.b.y + 8, phase(t)[0].startsWith(['Lag', 'Exp', 'Sta', 'Dea'][i]) ? C.ink : C.ink3, 11.5, 'center', 600); });
      fpath(g, A, N, 0, 60, 'rgba(47,107,79,.25)', 3, null, 150); fpath(g, A, N, 0, t, C.g, 3.4, null, 150);
      pt(g, A.X(t), A.Y(N(t))); tag(V, A.X(t), A.Y(N(t)), `${f0(t)} h: ${f0(N(t))}`, C.ink);
      // the flask
      const P = lay.pic; panel(g, P); const fx = P.x + P.w / 2, fb = P.y + P.h * 0.86, FW = Math.min(P.w * 0.7, 170), FH = Math.min(P.h * 0.64, 170), neck = FW * 0.22;
      g.beginPath(); g.moveTo(fx - neck / 2, fb - FH); g.lineTo(fx - neck / 2, fb - FH * 0.62); g.lineTo(fx - FW / 2, fb); g.lineTo(fx + FW / 2, fb); g.lineTo(fx + neck / 2, fb - FH * 0.62); g.lineTo(fx + neck / 2, fb - FH); g.strokeStyle = C.ink3; g.lineWidth = 1.8; g.stroke();
      const lv = 0.62, yl = fb - FH * 0.62 * lv, hwAt = y => lerp(FW / 2, neck / 2, (fb - y) / (FH * 0.62)); g.save(); g.beginPath(); g.moveTo(fx - hwAt(yl), yl); g.lineTo(fx - FW / 2, fb); g.lineTo(fx + FW / 2, fb); g.lineTo(fx + hwAt(yl), yl); g.closePath(); g.fillStyle = '#f4ecd2'; g.fill(); g.clip();
      const n = N(t), alive = Math.round(n / 100 * spots.length), [, , tD] = bd, dead = t > tD ? Math.round((par().K * 1.0 - n) / 100 * spots.length * 0.6) : 0;
      for (let i = 0; i < Math.min(spots.length, alive + dead); i++) { const [u, v, ph] = spots[i], y = fb - 4 - v * (fb - yl - 8) + (RM ? 0 : Math.sin(tt * 1.5 + ph) * 1.5), x = fx + (u - 0.5) * 2 * (hwAt(y) - 5); g.fillStyle = i < alive ? '#c99a1e' : '#b9b3a2'; circ(g, x, y, 2.6); g.fill(); }
      g.restore();
      const fs = Math.min(11.5, P.w / 18), food = cl(1 - Math.max(0, t - par().tm + 3) / (tD - par().tm + 3));
      txt(g, 'yeast in glucose solution', fx, fb + 12, C.ink3, fs, 'center');
      txt(g, 'glucose left', P.x + 10, P.y + 14, C.ink3, fs, 'left'); g.fillStyle = 'rgba(19,44,39,.08)'; rr(g, P.x + 10, P.y + 24, P.w * 0.4, 7, 3); g.fill(); g.fillStyle = C.leaf; rr(g, P.x + 10, P.y + 24, Math.max(0, P.w * 0.4 * food), 7, 3); g.fill();
      if (dead) txt(g, 'grey: dead cells', P.x + P.w - 10, P.y + 14, C.ink3, fs, 'right');
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 7. natural selection: peppered moths ---------- */
  M.selection = function (root) {
    const body = frame(root, 'Natural selection', 'Moths vary in colour. Birds eat the moths they can see most easily, so moths that match the bark are more likely to survive and breed, passing on their alleles. Over many generations the better-camouflaged form becomes more common. A simplified model: each generation 10 of the 30 moths are eaten, and offspring look like their parents.');
    const S = { bark: 'dark', gen: 0, hist: [], anim: 0, ate: 0 };
    body.innerHTML = `<div class="fig-split">${canvasEl('Moths resting on tree bark beside a graph of the percentage of dark moths in each generation')}<div class="ctl">${lab('Tree bark')}${seg([['light', 'Pale, lichen-covered (clean air)'], ['dark', 'Dark with soot (polluted air)']], 'dark', 'bark', 'Tree bark')}<div class="mdl-row"><button type="button" class="btn small" data-gen>Next generation</button><button type="button" class="chip" data-ten>Run 10 generations</button><button type="button" class="chip" data-reset>Start again</button></div>${lab('Be the bird: tap the moths you can see before pressing Next generation.')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 340 : 470), read = body.querySelector('.read'); let moths = [];
    const RB = seeded(11), streaks = Array.from({ length: 26 }, () => [RB(), RB() * 0.6 + 0.2, RB()]);
    const place = (dark, keep = []) => { const out = keep.slice(); let tries = 0; while (out.length < 30 && tries++ < 4000) { const m = { x: 0.06 + Math.random() * 0.88, y: 0.06 + Math.random() * 0.88, dark: typeof dark === 'function' ? dark() : dark, a: Math.random() - 0.5, eaten: 0, fade: 1 }; if (out.every(o => Math.hypot(o.x - m.x, (o.y - m.y) * 0.8) > 0.11)) out.push(m); } return out; };
    const pDark = () => moths.length ? moths.filter(m => m.dark).length / moths.length : 0;
    function reset() { S.gen = 0; S.ate = 0; const start = S.bark === 'dark' ? 3 : 27; moths = place(false); moths.forEach((m, i) => m.dark = i < start); S.hist = [pDark()]; }
    const vis = m => (S.bark === 'dark') === m.dark ? 1 : 4;   // how easily a bird sees it
    function eat() { let left = 10 - moths.filter(m => m.eaten).length; while (left-- > 0) { const live = moths.filter(m => !m.eaten), tot = live.reduce((s, m) => s + vis(m), 0); let r = Math.random() * tot; for (const m of live) { r -= vis(m); if (r <= 0) { m.eaten = 1; break; } } } }
    function breed() { const surv = moths.filter(m => !m.eaten); moths = place(() => surv[Math.random() * surv.length | 0].dark, surv); S.gen++; S.hist.push(pDark()); S.ate = 0; }
    function nextGen(quick) { eat(); S.last = { pale: moths.filter(m => m.eaten && !m.dark).length, dark: moths.filter(m => m.eaten && m.dark).length }; if (quick || RM) breed(); else S.anim = 1; }
    reset();
    function ui() {
      const pd = pDark(), L2 = S.last;
      setH(read, `<span>Generation ${S.gen}</span><span class="big">${f0(pd * 100)}% dark</span>${L2 ? `<span class="sub">Eaten last generation: ${L2.pale} pale, ${L2.dark} dark</span>` : ''}<span>${S.bark === 'dark' ? 'On soot-darkened bark, pale moths stand out and are eaten more often, so dark moths are more likely to survive and reproduce.' : 'On pale bark, dark moths stand out and are eaten more often, so pale moths are more likely to survive and reproduce.'}</span><span class="sub">Natural selection: variation, a selection pressure (birds), survival of the better adapted, and the passing on of their alleles to the next generation.</span>`);
    }
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-seg] button'); if (b) { [...b.parentElement.children].forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); S.bark = b.dataset.v; ui(); L.poke(); return; }
      if (S.anim > 0) return;
      if (e.target.closest('[data-gen]')) nextGen(); else if (e.target.closest('[data-ten]')) { for (let i = 0; i < 10; i++) nextGen(true); } else if (e.target.closest('[data-reset]')) { S.last = null; reset(); } else return;
      ui(); L.poke();
    });
    let lay = null;
    c.addEventListener('click', e => { if (!lay || S.anim > 0) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) * V.w / r.width, y = (e.clientY - r.top) * V.h / r.height, B = lay.bark; let best = null, bd = 22; moths.forEach(m => { if (m.eaten) return; const d = Math.hypot(B.x + m.x * B.w - x, B.y + m.y * B.h - y); if (d < bd) { bd = d; best = m; } }); if (best && moths.filter(m => m.eaten).length < 10) { best.eaten = 1; if (RM) best.fade = 0; L.poke(); } });
    const L = loop(V, (dt, t) => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const wide = w >= 560;
      const bark = wide ? { x: 0, y: 0, w: w * 0.52, h } : { x: 0, y: 0, w, h: 230 }, gr = wide ? { x: w * 0.52 + 4, y: 0, w: w * 0.48 - 4, h } : { x: 0, y: 240, w, h: h - 240 }; lay = { bark };
      if (S.anim > 0) { S.anim -= dt * 1.4; if (S.anim <= 0) { S.anim = 0; breed(); ui(); } }
      rr(g, bark.x, bark.y, bark.w, bark.h, 12); g.fillStyle = S.bark === 'dark' ? '#3f3d38' : '#d8d2bf'; g.fill(); g.save(); g.clip();
      streaks.forEach(([u, a, v]) => { g.strokeStyle = S.bark === 'dark' ? 'rgba(0,0,0,.32)' : 'rgba(110,100,80,.28)'; g.lineWidth = 1.2 + v * 2.5; const x = bark.x + u * bark.w; g.beginPath(); g.moveTo(x, bark.y); g.bezierCurveTo(x + 12 * a, bark.y + bark.h * 0.35, x - 12 * a, bark.y + bark.h * 0.65, x + 6, bark.y + bark.h); g.stroke(); });
      if (S.bark === 'light') for (let i = 0; i < 18; i++) { const u = streaks[i][0], v = streaks[(i + 5) % 26][2]; g.fillStyle = 'rgba(150,170,120,.25)'; circ(g, bark.x + u * bark.w, bark.y + v * bark.h, 9 + 6 * streaks[i][1]); g.fill(); }
      const k = Math.min(1.2, Math.max(0.8, bark.w / 340));
      moths.forEach(m => { if (m.eaten && !RM && S.anim === 0 && m.fade > 0) { /* tapped: fade out */ m.fade = Math.max(0, m.fade - dt * 2.5); } if (m.eaten && S.anim > 0) m.fade = Math.min(m.fade, Math.max(0, S.anim)); if (m.eaten && RM) m.fade = 0; if (m.fade <= 0.01) return; const x = bark.x + m.x * bark.w, y = bark.y + m.y * bark.h; g.save(); g.globalAlpha = m.fade; g.translate(x, y); g.rotate(m.a * 0.6); g.scale(k, k); g.fillStyle = m.dark ? '#26231f' : '#ece6d2'; g.strokeStyle = m.dark ? 'rgba(0,0,0,.5)' : 'rgba(90,80,60,.45)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -2); g.quadraticCurveTo(-13, -9, -14, 4); g.quadraticCurveTo(-6, 6, 0, 3); g.quadraticCurveTo(6, 6, 14, 4); g.quadraticCurveTo(13, -9, 0, -2); g.fill(); g.stroke(); g.fillStyle = m.dark ? '#111' : '#9c9483'; g.fillRect(-1.2, -4, 2.4, 9); g.restore(); if (m.eaten) { g.strokeStyle = C.red; g.lineWidth = 2; circ(g, x, y, 15 * k); g.stroke(); } });
      g.restore();
      const eaten = moths.filter(m => m.eaten).length; txt(g, `${eaten ? eaten + ' of 10 eaten' : 'Tap a moth to eat it'}`, bark.x + 10, bark.y + bark.h - 12, S.bark === 'dark' ? '#f3eedc' : C.ink, 12, 'left', 600);
      const n = Math.max(10, S.hist.length - 1), A = axes(g, gr, { min: 0, max: n, ticks: Array.from({ length: Math.floor(n / Math.ceil(n / 5)) + 1 }, (_, i) => i * Math.ceil(n / 5)), label: 'Generation' }, { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], label: 'Dark moths / %' });
      spath(g, A, S.hist.map((_, i) => i), S.hist.map(v => v * 100), C.g, 3);
      S.hist.forEach((v, i) => { pt(g, A.X(i), A.Y(v * 100), i === S.hist.length - 1 ? C.gold : C.g, i === S.hist.length - 1 ? 5.5 : 3.5); });
      const lv = S.hist[S.hist.length - 1]; tag(V, A.X(S.hist.length - 1), A.Y(lv * 100), `${f0(lv * 100)}% dark`, C.ink, lv > 0.7);
    }, 0);
    ui();
  };

  /* ---------- 8. exercise, heart rate and breathing ---------- */
  M.heart = function (root) {
    const body = frame(root, 'Exercise, heart rate and breathing', 'Illustrative numbers. During exercise muscles respire faster: they need more oxygen and glucose and make more carbon dioxide, so heart rate and breathing rate rise. Afterwards both stay high for a while before returning to resting levels; a fitter person has a lower resting heart rate and recovers faster.');
    const S = { t: 7, ex: 60, fit: 1, show: 'hr', play: false };
    body.innerHTML = `<div class="fig-split">${canvasEl('Graph of heart rate or breathing rate before, during and after exercise, with a pulse trace, a beating heart and breathing lungs')}<div class="ctl">${slider('Time', 0, 20, 0.1, 7, 't')}<div class="mdl-row">${playBtn()}</div>${slider('Exercise intensity', 10, 100, 5, 60, 'ex')}${lab('Person')}${seg([[1, 'Average fitness'], [2, 'Very fit']], 1, 'fit', 'Fitness')}${lab('Graph shows')}${seg([['hr', 'Heart rate'], ['br', 'Breathing rate']], 'hr', 'show', 'Graph')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 380 : 400), read = body.querySelector('.read'), sh = { t: 7 };
    const T0 = 3, T1 = 11; let ser = null, key = '';
    function series() { const k = S.ex + '|' + S.fit; if (k === key) return ser; key = k; const fit = S.fit === 2, rh = fit ? 58 : 72, rb = fit ? 12 : 15, ph = S.ex * (fit ? 0.9 : 1.15), pb = S.ex * (fit ? 0.22 : 0.3), up = fit ? 0.5 : 0.7, down = fit ? 1.1 + S.ex / 100 : 2 + S.ex / 50; let hr = rh, br = rb; const ts = [], H = [], B = []; for (let i = 0; i <= 400; i++) { const t = i * 0.05, on = t >= T0 && t < T1, th = rh + (on ? ph : 0), tb = rb + (on ? pb : 0), tau = on ? up : down; hr += (th - hr) * 0.05 / tau; br += (tb - br) * 0.05 / tau; ts.push(t); H.push(hr); B.push(br); } ser = { ts, H, B, rh, rb }; return ser; }
    const at = (arr, t) => arr[Math.round(cl(t / 0.05, 0, 400))];
    function ui() {
      out(body, 't', f1(S.t) + ' min'); out(body, 'ex', S.ex + '%'); const s = series(), hr = at(s.H, S.t), br = at(s.B, S.t), on = S.t >= T0 && S.t < T1, after = S.t >= T1;
      setH(read, `<span>${on ? 'Exercising' : after ? 'Recovering' : 'Resting'}</span><span class="big">${f0(hr)} <small style="font-size:16px">beats per minute</small></span><span><b>Breathing rate:</b> ${f0(br)} breaths per minute</span><span>${!on && !after ? `At rest. Resting heart rate: ${s.rh} bpm.` : on ? `Muscles contract more, so they respire faster. The heart beats faster to deliver more oxygen and glucose and remove carbon dioxide; breathing is faster and deeper.${S.ex >= 70 ? ' Hard exercise: some respiration is anaerobic, making lactic acid.' : ''}` : `Heart rate and breathing stay high for a while after exercise${S.ex >= 70 ? ' to repay the oxygen debt: lactic acid is carried in the blood to the liver, where it is broken down with oxygen' : ' while carbon dioxide is removed'}. They then fall back to resting levels.`}</span>${S.fit === 2 ? '<span class="sub">Very fit: a lower resting heart rate, a smaller rise and a faster recovery.</span>' : ''}`);
    }
    const PL = player(body, S, 't', 20, 16, ui);
    const ecg = p => p < 0.06 ? 0.12 * Math.sin(p / 0.06 * Math.PI) : p > 0.1 && p < 0.12 ? -0.15 * Math.sin((p - 0.1) / 0.02 * Math.PI) : p >= 0.12 && p < 0.16 ? Math.sin((p - 0.12) / 0.04 * Math.PI) : p >= 0.16 && p < 0.19 ? -0.25 * Math.sin((p - 0.16) / 0.03 * Math.PI) : p > 0.3 && p < 0.42 ? 0.22 * Math.sin((p - 0.3) / 0.12 * Math.PI) : 0;
    const L = loop(V, (dt, now) => {
      PL.adv(dt); const { g, w, h } = V; g.clearRect(0, 0, w, h); const t = (sh.t += (S.t - sh.t) * cl(dt * (S.play ? 30 : 7))), s = series(), hrA = S.show === 'hr';
      const gr = { x: 0, y: 0, w, h: h - 118 };
      const A = axes(g, gr, { min: 0, max: 20, ticks: [0, 4, 8, 12, 16, 20], label: 'Time / minutes' }, hrA ? { min: 40, max: 200, ticks: [40, 80, 120, 160, 200], label: 'Heart rate / beats per min' } : { min: 0, max: 60, ticks: [0, 15, 30, 45, 60], label: 'Breathing rate / per min' });
      g.fillStyle = 'rgba(232,135,90,.1)'; g.fillRect(A.X(T0), A.b.y, A.X(T1) - A.X(T0), A.b.h); txt(g, 'exercise', A.X((T0 + T1) / 2), A.b.y + 9, '#b5612f', 11.5, 'center', 600); txt(g, 'recovery', A.X(Math.min(19, T1 + 3.5)), A.b.y + 9, C.ink3, 11.5, 'center', 600);
      const arr = hrA ? s.H : s.B, col = hrA ? C.red : C.p; spath(g, A, s.ts, arr, 'rgba(19,44,39,.18)', 3); spath(g, A, s.ts, arr, col, 3.2, null, t);
      const v = at(arr, t); cursor(g, A, t); pt(g, A.X(t), A.Y(v)); tag(V, A.X(t), A.Y(v), `${f0(v)} ${hrA ? 'bpm' : 'per min'}`, col);
      // pulse trace, heart and lungs at the time chosen
      const st = { x: 0, y: h - 108, w, h: 104 }; panel(g, st); const hr = at(s.H, t), br = at(s.B, t), tw = st.w * (w < 480 ? 0.44 : 0.52), tn = RM ? 0 : now;
      g.save(); rr(g, st.x + 8, st.y + 8, tw, st.h - 16, 8); g.fillStyle = '#fff'; g.fill(); g.clip(); g.strokeStyle = 'rgba(214,69,69,.1)'; g.lineWidth = 1; for (let x = st.x + 8; x < st.x + 8 + tw; x += 14) { g.beginPath(); g.moveTo(x, st.y); g.lineTo(x, st.y + st.h); g.stroke(); }
      g.strokeStyle = C.red; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 200; i++) { const tau = tn - 3 + i / 200 * 3, p = ((tau * hr / 60) % 1 + 1) % 1, x = st.x + 8 + i / 200 * tw, y = st.y + st.h * 0.62 - ecg(p) * st.h * 0.42; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
      txt(g, 'pulse (3 s)', st.x + 14, st.y + 18, C.ink3, 11, 'left');
      const rest = st.w - tw - 16, hx = st.x + tw + 16 + rest * 0.27, hy = st.y + st.h * 0.42, bp = ((tn * hr / 60) % 1), sc = 0.85 + (bp > 0.12 && bp < 0.2 ? 0.15 : 0), u = Math.min(1, rest / 200);
      g.fillStyle = C.red; g.beginPath(); g.moveTo(hx, hy + 18 * sc * u); g.bezierCurveTo(hx - 30 * sc * u, hy - 4 * sc * u, hx - 13 * sc * u, hy - 26 * sc * u, hx, hy - 11 * sc * u); g.bezierCurveTo(hx + 13 * sc * u, hy - 26 * sc * u, hx + 30 * sc * u, hy - 4 * sc * u, hx, hy + 18 * sc * u); g.fill();
      txt(g, f0(hr) + ' bpm', hx, st.y + st.h - 16, C.red, 13, 'center', 700);
      const lx = st.x + tw + 16 + rest * 0.74, lung = 1 + 0.16 * Math.sin(tn * br / 60 * TAU); g.fillStyle = 'rgba(232,135,90,.35)'; g.strokeStyle = C.p; g.lineWidth = 1.5; [-1, 1].forEach(sd => { g.beginPath(); g.ellipse(lx + sd * 13 * u, hy, 10 * u * lung, 19 * u * lung, sd * 0.15, 0, TAU); g.fill(); g.stroke(); });
      txt(g, f0(br) + ' per min', lx, st.y + st.h - 16, '#b5612f', 13, 'center', 700);
    }, 0);
    wire(body, S, (k) => { ui(); }, L); ui();
  };

  /* ---------- 9. energy through a food chain ---------- */
  M.energy = function (root) {
    const body = frame(root, 'Energy through a food chain', 'Illustrative numbers. Only a small fraction of the energy at one trophic level passes to the next. The rest is lost: mostly as heat from respiration, and in parts that are not eaten, faeces and urine. That is why food chains rarely have more than four or five trophic levels.');
    const S = { eff: 10, lv: 4, scale: 'true' };
    body.innerHTML = `<div class="fig-split">${canvasEl('Pyramid of energy with energy lost as heat at each trophic level')}<div class="ctl">${slider('Energy passed to the next level', 5, 20, 1, 10, 'eff')}${lab('Trophic levels')}${seg([[3, '3'], [4, '4'], [5, '5']], 4, 'lv', 'Trophic levels')}${lab('Bar widths')}${seg([['true', 'To scale'], ['log', 'Log scale (to see the top)']], 'true', 'scale', 'Scale')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 340 : 330), read = body.querySelector('.read'), sh = { e: 10 }, dots = []; let acc = 0;
    const NAMES = ['Producers', 'Primary consumers', 'Secondary consumers', 'Tertiary consumers', 'Quaternary consumers'], SHORT = ['Producers', 'Primary', 'Secondary', 'Tertiary', 'Quaternary'], COLS = ['#4fa35f', '#8cc47c', '#e8a35a', '#d66b4a', '#b4485a'];
    const E0 = 20000, vals = e => Array.from({ length: S.lv }, (_, i) => E0 * Math.pow(e / 100, i));
    function ui() {
      out(body, 'eff', S.eff + '%'); const v = vals(S.eff), top = v[v.length - 1];
      setH(read, `<span>Energy reaching the ${NAMES[S.lv - 1].toLowerCase()}</span><span class="big">${top < 10 ? f1(top) : fmt(top)} kJ</span><span class="sub">per m² per year, from ${fmt(E0)} kJ in the producers (${top / E0 * 100 < 0.1 ? (top / E0 * 100).toFixed(3) : f1(top / E0 * 100)}%)</span><span class="eqn">efficiency = energy passed on ÷ energy received × 100</span><span>At each level ${100 - S.eff}% is not passed on: it is released as heat by respiration, or lost in uneaten parts, faeces and urine (which pass to decomposers).</span>`);
    }
    const L = loop(V, (dt, t) => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const e = (sh.e += (S.eff - sh.e) * cl(dt * 7)), v = vals(e), n = S.lv, narrow = w < 480, nameW = narrow ? 70 : 140, valW = narrow ? 70 : 96;
      const bx0 = nameW + 8, bx1 = w - valW - 8, bw = bx1 - bx0, cx = (bx0 + bx1) / 2, top = 18, bot = h - 34, rowH = (bot - top) / n, bh = Math.min(42, rowH - 8);
      const wid = x => S.scale === 'log' ? Math.max(6, Math.log10(Math.max(1, x)) / Math.log10(E0) * bw) : Math.max(1.5, x / E0 * bw);
      const rows = v.map((x, i) => ({ x, y: bot - (i + 0.5) * rowH, bw: wid(x) }));
      // energy packets moving up; most are lost as heat at each level
      if (!RM) { acc += dt * 14; while (acc > 1 && dots.length < 90) { acc--; dots.push({ lv: 0, p: 0, off: (Math.random() - 0.5), lost: 0, side: Math.random() < 0.5 ? -1 : 1 }); } }
      for (let i = dots.length - 1; i >= 0; i--) { const d = dots[i]; d.p += dt * 0.9; if (d.lost) { d.lost += dt; if (d.lost > 1.2) dots.splice(i, 1); continue; } if (d.p >= 1) { if (d.lv + 1 >= n || Math.random() > e / 100) { d.lost = 0.001; } else { d.lv++; d.p = 0; } } }
      rows.forEach((r, i) => { g.fillStyle = COLS[i]; rr(g, cx - r.bw / 2, r.y - bh / 2, r.bw, bh, Math.min(6, r.bw / 2)); g.fill(); txt(g, narrow ? SHORT[i] : NAMES[i], nameW, r.y, C.ink2, narrow ? 11.5 : 12.5, 'right', 600); txt(g, (r.x < 10 ? f1(r.x) : fmt(r.x)) + ' kJ', w - valW, r.y, C.ink, narrow ? 11.5 : 12.5, 'left', 600); });
      dots.forEach(d => { const r = rows[d.lv]; if (!r) return; const x = cx + d.off * Math.min(r.bw, 60) * 0.8; if (d.lost) { const k = d.lost / 1.2, hx = x + d.side * (6 + k * 34), hy = r.y - bh / 2 - 2 - k * 22 + Math.sin(k * 12) * 3; g.fillStyle = `rgba(214,69,69,${0.85 * (1 - k)})`; circ(g, hx, hy, 2.6); g.fill(); return; } const y = lerp(r.y + bh / 2 - 4, r.y - rowH + bh / 2, d.p); g.fillStyle = 'rgba(201,154,30,.95)'; circ(g, x, y, 2.6); g.fill(); });
      if (RM) rows.forEach((r, i) => { if (i < n - 1) for (let k = 0; k < 6; k++) { const sd = k % 2 ? 1 : -1, q = (k >> 1) / 3, x = cx + sd * (6 + q * 34), y = r.y - bh / 2 - 4 - q * 18; g.fillStyle = `rgba(214,69,69,${0.85 - q * 0.5})`; circ(g, x, y, 2.6); g.fill(); } });
      txt(g, '● energy passed on', bx0, h - 12, C.gold, 11.5, 'left', 600); txt(g, '● lost as heat', bx0 + g.measureText('● energy passed on').width + 16, h - 12, C.red, 11.5, 'left', 600);
    }, 0);
    wire(body, S, () => { dots.length = 0; ui(); }, L); ui();
  };

  /* ---------- 10. diffusion across a membrane ---------- */
  M.diffusion = function (root) {
    const body = frame(root, 'Diffusion across a membrane', 'Particles move randomly. More of them cross from where they are concentrated to where they are dilute than cross back, so there is a net movement down the concentration gradient until the concentrations are equal. Diffusion is faster with a steeper gradient, a higher temperature, a larger surface area and a shorter distance. Speeds are illustrative.');
    const S = { n: 80, temp: 25, area: 2, dist: 'thin' };
    body.innerHTML = `<div class="fig-split">${canvasEl('Particles moving randomly across a membrane, with a graph of the number on each side over time')}<div class="ctl">${slider('Particles on the left at the start', 20, 120, 10, 80, 'n')}${slider('Temperature', 5, 60, 5, 25, 'temp')}${lab('Surface area (gaps in the membrane)')}${seg([[2, 'Small'], [5, 'Large']], 2, 'area', 'Surface area')}${lab('Distance (membrane thickness)')}${seg([['thin', 'Short (thin)'], ['thick', 'Long (thick)']], 'thin', 'dist', 'Distance')}<div class="mdl-row"><button type="button" class="chip" data-reset>Start again</button></div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, hSplit(330, 230)), read = body.querySelector('.read'), NR = 10;
    let ps = [], T = 0, crossR = 0, crossL = 0, hist = [];
    const speed = () => 40 + 3 * S.temp, half = () => S.dist === 'thin' ? 0.016 : 0.055, GH = 0.09;
    const gaps = () => Array.from({ length: S.area }, (_, i) => (i + 0.5) / S.area);
    const kModel = () => 0.0009 * S.area * speed() / (S.dist === 'thin' ? 1 : 2.4);
    const model = t => { const eq = (S.n + NR) / 2; return eq + (S.n - eq) * Math.exp(-2 * kModel() * t); };
    function reset() { ps = []; T = 0; crossR = crossL = 0; hist = [[0, S.n]]; const add = (n, lo, hi) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU; ps.push({ u: lo + Math.random() * (hi - lo), v: 0.04 + Math.random() * 0.92, a, side: lo < 0.5 ? 0 : 1 }); } }; add(S.n, 0.03, 0.5 - half() - 0.02); add(NR, 0.5 + half() + 0.02, 0.97); }
    reset();
    const counts = () => { if (RM) { const l = Math.round(model(12)); return [l, S.n + NR - l]; } let l = 0; ps.forEach(p => { if (p.u < 0.5) l++; }); return [l, ps.length - l]; };
    function ui(src) {
      if (src === 'input' || src === 'seg') reset(); out(body, 'n', S.n); out(body, 'temp', S.temp + ' °C');
      const [l, r] = counts(), net = RM ? S.n - l : crossR - crossL, eq = Math.abs(l - r) <= 6;
      setH(read, `<span>Net movement to the right</span><span class="big">${net}</span><span class="sub">${RM ? 'after 12 seconds' : `crossed → ${crossR} · crossed ← ${crossL}`} · now ${l} left, ${r} right</span><span>${eq ? 'About equal on both sides: particles still cross both ways, but in equal numbers, so there is no net movement.' : 'More particles on the left, so more cross from left to right than back: net movement down the concentration gradient.'}</span><span class="sub">This setting: ${S.n - NR > 60 ? 'steep' : 'shallow'} gradient, ${S.temp >= 35 ? 'warm (faster particles)' : 'cool (slower particles)'}, ${S.area === 5 ? 'large' : 'small'} surface area, ${S.dist === 'thin' ? 'short' : 'long'} distance.</span>`);
    }
    let since = 0;
    const L = loop(V, dt => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const lay = split(V, 0.5), P = lay.pic, B = { x: P.x + 4, y: P.y + 18, w: P.w - 8, h: P.h - 26 };
      if (!RM) {
        T += dt; const sp = speed(), hf = half(), gs = gaps();
        ps.forEach(p => { p.a += (Math.random() - 0.5) * 6 * Math.sqrt(dt) * 1.4; const du = Math.cos(p.a) * sp * dt / B.w, dv = Math.sin(p.a) * sp * dt / B.h; let nu = p.u + du, nv = p.v + dv;
          if (nu < 0.01 || nu > 0.99) { p.a = Math.PI - p.a; nu = p.u; } if (nv < 0.02 || nv > 0.98) { p.a = -p.a; nv = p.v; }
          const inBand = x => Math.abs(x - 0.5) < hf, gapOf = y => gs.find(c => Math.abs(y - c) < GH / 2 - 0.012);
          if (inBand(nu) || (p.u < 0.5) !== (nu < 0.5)) { if (inBand(p.u)) { if (gapOf(nv) == null) { p.a = -p.a; nv = p.v; } } else if (gapOf(nv) == null || gapOf(p.v) == null) { p.a = Math.PI - p.a; nu = p.u; } }
          p.u = nu; p.v = nv; const s = p.u < 0.5 - hf ? 0 : p.u > 0.5 + hf ? 1 : p.side; if (s !== p.side) { s ? crossR++ : crossL++; p.side = s; } });
        since += dt; if (since > 0.25 && T <= 40) { since = 0; hist.push([T, counts()[0]]); ui(); }
      }
      // the box and its membrane
      rr(g, B.x, B.y, B.w, B.h, 10); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = C.line; g.lineWidth = 1.2; g.stroke();
      const mx = B.x + B.w / 2, hw = half() * B.w; g.fillStyle = '#cdb56a'; g.fillRect(mx - hw, B.y, hw * 2, B.h); g.fillStyle = '#fff'; gaps().forEach(cg => g.fillRect(mx - hw - 1, B.y + (cg - GH / 2) * B.h, hw * 2 + 2, GH * B.h)); g.strokeStyle = '#b8a35c'; g.lineWidth = 1; g.strokeRect(mx - hw, B.y, hw * 2, B.h);
      const draw = (u, v) => { g.fillStyle = C.lav; circ(g, B.x + u * B.w, B.y + v * B.h, 3.2); g.fill(); };
      if (RM) { const [l] = counts(), R2 = seeded(5 + S.n + S.area); for (let i = 0; i < S.n + NR; i++) draw(i < l ? 0.03 + R2() * (0.45 - half()) : 0.52 + half() + R2() * (0.45 - half()), 0.04 + R2() * 0.92); } else ps.forEach(p => draw(p.u, p.v));
      const [l, r] = counts(); txt(g, `left: ${l}`, B.x + 4, P.y + 8, C.ink2, 12, 'left', 600); txt(g, `right: ${r}`, B.x + B.w - 4, P.y + 8, C.ink2, 12, 'right', 600); txt(g, 'membrane', mx, P.y + 8, '#8a7630', 11.5, 'center', 600);
      // the graph
      const A = axes(g, lay.gr, { min: 0, max: 40, ticks: [0, 10, 20, 30, 40], label: 'Time / s' }, { min: 0, max: 130, ticks: [0, 30, 60, 90, 120], label: 'Number of particles' });
      const eq = (S.n + NR) / 2; g.save(); g.setLineDash([3, 4]); g.strokeStyle = C.ink3; g.beginPath(); g.moveTo(A.b.x, A.Y(eq)); g.lineTo(A.b.x + A.b.w, A.Y(eq)); g.stroke(); g.restore(); txt(g, 'equal', A.b.x + A.b.w - 2, A.Y(eq) - 9, C.ink3, 11, 'right');
      if (RM) { fpath(g, A, model, 0, 40, C.lav, 3); fpath(g, A, x => S.n + NR - model(x), 0, 40, C.blue, 3); pt(g, A.X(12), A.Y(model(12))); }
      else { spath(g, A, hist.map(p => p[0]), hist.map(p => p[1]), C.lav, 2.6); spath(g, A, hist.map(p => p[0]), hist.map(p => S.n + NR - p[1]), C.blue, 2.6); const lp = hist[hist.length - 1]; pt(g, A.X(lp[0]), A.Y(lp[1]), C.lav, 4.5); pt(g, A.X(lp[0]), A.Y(S.n + NR - lp[1]), C.blue, 4.5); }
      txt(g, 'left side', A.X(3), A.Y(S.n) - 4, C.lav, 11.5, 'left', 600); txt(g, 'right side', A.X(5), A.Y(NR) - 2, C.blue, 11.5, 'left', 600);
    }, 0);
    body.addEventListener('click', e => { if (e.target.closest('[data-reset]')) { reset(); ui(); L.poke(); } });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 11. the cardiac cycle ---------- */
  M.cardiac = function (root) {
    const body = frame(root, 'The cardiac cycle', 'In each heartbeat the atria contract first, pushing blood into the ventricles. Then the ventricles contract: the atrioventricular valves close and blood is forced out through the semilunar valves into the arteries. Then the heart relaxes and fills; the semilunar valves close to stop blood flowing back. The heart is drawn from the front, so its right side is on your left.');
    const S = { hr: 72, slow: 1, stage: -1, play: !RM };
    body.innerHTML = `<div class="fig-split">${canvasEl('Front view of the heart showing which chambers contract and which valves are open during the cardiac cycle')}<div class="ctl"><div class="mdl-row">${RM ? '' : '<button type="button" class="btn small" data-play aria-pressed="true">Pause</button>'}</div>${lab('Go to a stage')}${seg([[0, 'Atria contract'], [1, 'Ventricles contract'], [2, 'Heart relaxes and fills']], RM ? 1 : -1, 'stage', 'Stage')}${slider('Heart rate', 50, 180, 1, 72, 'hr')}${RM ? '' : `${lab('Speed')}${seg([[0.2, 'Slow motion'], [1, 'Real time']], 0.2, 'slow', 'Speed')}`}<div class="read"></div></div></div>`;
    if (!RM) S.slow = 0.2; else S.stage = 1;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 440 : Math.round(Math.min(w, 420) * 1.0 + 92)), read = body.querySelector('.read'), an = { p: 0.3 };
    const FR = [0.13, 0.4, 1];   // atrial systole, ventricular systole, diastole (fractions of one beat)
    const stageOf = p => p < FR[0] ? 0 : p < FR[1] ? 1 : 2, mid = [0.065, 0.27, 0.7];
    const STG = [
      ['Atria contract', 'The atria contract and push blood through the open atrioventricular valves into the ventricles. The ventricles are relaxed.', 'Atria: contracting · Ventricles: relaxed', 'Atrioventricular valves: open · Semilunar valves: closed'],
      ['Ventricles contract', 'The ventricles contract. Pressure in them rises, so the atrioventricular valves close (stopping backflow into the atria) and the semilunar valves open: blood is forced into the pulmonary artery and the aorta.', 'Atria: relaxed · Ventricles: contracting', 'Atrioventricular valves: closed · Semilunar valves: open'],
      ['Heart relaxes and fills', 'The heart muscle relaxes. The semilunar valves close, stopping blood flowing back from the arteries. Blood from the vena cava and pulmonary vein fills the atria and flows on into the ventricles.', 'Atria: relaxed · Ventricles: relaxed', 'Atrioventricular valves: open · Semilunar valves: closed'],
    ];
    const playB = body.querySelector('[data-play]');
    const setPlay = on => { S.play = on; if (playB) { playB.textContent = on ? 'Pause' : 'Play'; playB.setAttribute('aria-pressed', on); } };
    if (playB) playB.addEventListener('click', () => { setPlay(!S.play); if (S.play) { S.stage = -1; body.querySelectorAll('[data-seg=stage] button').forEach(b => { b.classList.remove('is-on'); b.setAttribute('aria-pressed', false); }); } });
    function ui(src, k) {
      out(body, 'hr', S.hr + ' bpm'); if (src === 'seg' && k === 'stage') { setPlay(false); an.p = mid[S.stage]; }
      const st = STG[stageOf(an.p)], beat = 60 / S.hr;
      setH(read, `<span>Stage</span><span class="big" style="font-size:26px">${st[0]}</span><span>${st[1]}</span><span class="sub">${st[2]}<br>${st[3]}</span><span class="sub">One beat lasts 60 ÷ ${S.hr} = ${beat.toFixed(2)} s. A faster heart rate mostly shortens the time spent relaxing.</span>`);
    }
    const L = loop(V, (dt, t) => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h);
      if (S.play && !RM) { an.p = (an.p + dt * S.hr / 60 * S.slow) % 1; ui('play'); }
      const p = an.p, sg = stageOf(p), aC = sg === 0 ? Math.sin(p / FR[0] * Math.PI) : 0, vC = sg === 1 ? Math.sin((p - FR[0]) / (FR[1] - FR[0]) * Math.PI) : 0;
      const avOpen = sg !== 1, slOpen = sg === 1;
      const size = Math.min(w - 24, h - 98, 380), ox = (w - size) / 2, oy = 8, U = (x, y) => [ox + x * size, oy + y * size];
      const fs = cl(size / 30, 10.5, 12.5);
      // vessels
      const tube = (x0, x1, y0, y1, col) => { const [a, b] = U(x0, y0), [c2, d] = U(x1, y1); g.fillStyle = col; g.fillRect(a, b, c2 - a, d - b); g.strokeStyle = 'rgba(19,44,39,.45)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(a, b); g.lineTo(a, d); g.moveTo(c2, b); g.lineTo(c2, d); g.stroke(); };
      const blueF = '#d3dbef', redF = '#f3d3d6';
      tube(0.13, 0.23, 0.1, 0.28, blueF); tube(0.77, 0.87, 0.1, 0.28, redF); tube(0.38, 0.47, 0.1, 0.53, blueF); tube(0.53, 0.62, 0.1, 0.53, redF);
      // chambers
      const chamber = (x0, y0, x1, y1, col, c, wall) => { const k = c * 0.035; const [a, b] = U(x0 + k, y0 + k), [c2, d] = U(x1 - k, y1 - k); rr(g, a, b, c2 - a, d - b, size * 0.04); g.fillStyle = col; g.fill(); g.strokeStyle = c > 0.05 ? '#8a2f3a' : 'rgba(19,44,39,.55)'; g.lineWidth = wall + c * 3; g.stroke(); };
      chamber(0.06, 0.28, 0.37, 0.49, blueF, aC, 2); chamber(0.63, 0.28, 0.94, 0.49, redF, aC, 2);
      chamber(0.06, 0.53, 0.47, 0.95, blueF, vC, 3); chamber(0.53, 0.53, 0.94, 0.95, redF, vC, 5);
      // openings between atria and ventricles, with the atrioventricular valves
      const av = (x0, x1, col) => { const [a, b] = U(x0, 0.47), [c2] = U(x1, 0.47), [, d] = U(0, 0.55); g.fillStyle = col; g.fillRect(a, b, c2 - a, d - b); const len = (c2 - a) / 2, yv = U(0, 0.53)[1], ang = avOpen ? 1.2 : 0.08; g.strokeStyle = C.ink; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(a, yv); g.lineTo(a + Math.cos(ang) * len, yv + Math.sin(ang) * len); g.moveTo(c2, yv); g.lineTo(c2 - Math.cos(ang) * len, yv + Math.sin(ang) * len); g.stroke(); };
      av(0.15, 0.3, blueF); av(0.7, 0.85, redF);
      // semilunar valves at the base of the arteries
      const sl = (x0, x1) => { const [a, y] = U(x0, 0.5), [c2] = U(x1, 0.5), len = (c2 - a) / 2; g.strokeStyle = C.ink; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); if (slOpen) { g.moveTo(a + 1, y); g.lineTo(a + 3, y - len * 0.95); g.moveTo(c2 - 1, y); g.lineTo(c2 - 3, y - len * 0.95); } else { g.moveTo(a, y - 2); g.quadraticCurveTo(a + len * 0.5, y + len * 0.35, a + len, y - 1); g.moveTo(c2, y - 2); g.quadraticCurveTo(c2 - len * 0.5, y + len * 0.35, c2 - len, y - 1); } g.stroke(); };
      sl(0.38, 0.47); sl(0.53, 0.62);
      // septum
      const [sx, sy] = U(0.47, 0.53), [sx2, sy2] = U(0.53, 0.95); g.fillStyle = '#e7c9c4'; g.fillRect(sx, sy, sx2 - sx, sy2 - sy);
      // flow arrows for this stage
      const fl = (pts, col) => { const k = RM ? 0.6 : (t * 1.2) % 1; for (let j = 0; j < pts.length - 1; j++) { const [a, b] = U(...pts[j]), [c2, d] = U(...pts[j + 1]); arrow(g, a, b, lerp(a, c2, 0.35 + 0.65 * k), lerp(b, d, 0.35 + 0.65 * k), col, 2.4, 8); } };
      const dB = '#3d5fa5', dR = '#a8323f';
      if (sg === 0) { fl([[0.225, 0.39], [0.225, 0.68]], dB); fl([[0.775, 0.39], [0.775, 0.68]], dR); }
      if (sg === 1) { fl([[0.42, 0.8], [0.425, 0.16]], dB); fl([[0.58, 0.8], [0.575, 0.16]], dR); }
      if (sg === 2) { fl([[0.18, 0.11], [0.18, 0.27]], dB); fl([[0.82, 0.11], [0.82, 0.27]], dR); }
      // labels
      const T2 = (s, x, y, col = C.ink2, al = 'center', wgt = 600) => { const [a, b] = U(x, y); txt(g, s, a, b, col, fs, al, wgt); };
      T2('Vena cava', 0.18, 0.02, dB); T2('Aorta', 0.6, 0.02, dR); T2('Pulmonary vein', 0.84, 0.02, dR); T2('Pulmonary artery', 0.425, 0.065, dB);
      T2('Right atrium', 0.215, 0.35); T2('Left atrium', 0.785, 0.35);
      T2('Right', 0.25, 0.76); T2('ventricle', 0.25, 0.8); T2('Left', 0.735, 0.76); T2('ventricle', 0.735, 0.8);
      // timeline of one beat
      const tl = { x: Math.max(16, (w - 460) / 2), y: oy + size + 14, w: Math.min(w - 32, 460), h: 16 }; const names = ['Atria', 'Ventricles', 'Relaxed and filling'];
      [0, FR[0], FR[1]].forEach((a, i) => { const b = FR[i]; g.fillStyle = i === sg ? ['#7f97cf', '#d4555f', '#9fc4a8'][i] : 'rgba(19,44,39,.1)'; rr(g, tl.x + a * tl.w + 1, tl.y, (b - a) * tl.w - 2, tl.h, 5); g.fill(); txt(g, (b - a) * tl.w > 44 || i !== 0 ? names[i] : 'A', tl.x + (a + b) / 2 * tl.w, tl.y + tl.h + 12, i === sg ? C.ink : C.ink3, 11, 'center', 600); });
      g.fillStyle = C.ink; g.fillRect(tl.x + p * tl.w - 1, tl.y - 4, 2.5, tl.h + 8);
      txt(g, `one beat = ${(60 / S.hr).toFixed(2)} s`, tl.x + tl.w, tl.y - 9, C.ink3, 11, 'right');
      const vs = `Atrioventricular valves ${avOpen ? 'open' : 'closed'} · semilunar valves ${slOpen ? 'open' : 'closed'}`, vp = fitPx(g, vs, w - 16, 12.5, 600); txt(g, vs, w / 2, tl.y + tl.h + 32, C.ink, vp, 'center', 600);
    }, 0.27);
    if (RM) an.p = mid[1];
    wire(body, S, ui, L); ui();
  };

  /* ---------- 12. breathing: ventilation of the lungs ---------- */
  M.breathing = function (root) {
    const body = frame(root, 'Breathing in and out', 'Breathing in: the diaphragm contracts and flattens and the external intercostal muscles contract, moving the ribs up and out. The volume of the thorax increases, so the pressure inside falls below atmospheric pressure and air is pushed into the lungs. Breathing out is the reverse. Volumes are illustrative.');
    const S = { p: 0, view: 'chest', play: false, dir: 0 };
    body.innerHTML = `<div class="fig-split">${canvasEl('The chest or a bell-jar model with lungs, ribs and diaphragm, and gauges for lung volume and pressure')}<div class="ctl">${seg([['chest', 'The chest'], ['jar', 'Bell-jar model']], 'chest', 'view', 'View')}${slider('Diaphragm', 0, 100, 1, 0, 'p')}<div class="mdl-row">${RM ? '' : '<button type="button" class="btn small" data-play aria-pressed="false">Breathe automatically</button>'}</div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 360 : 440), read = body.querySelector('.read'), sh = { p: 0, v: 0 }; let prevP = 0, ph = 0;
    const playB = body.querySelector('[data-play]'), setPlay = on => { S.play = on; if (playB) { playB.textContent = on ? 'Stop' : 'Breathe automatically'; playB.setAttribute('aria-pressed', on); } };
    if (playB) playB.addEventListener('click', () => { if (!S.play) ph = Math.asin(cl(S.p / 50 - 1, -1, 1)) + Math.PI / 2; setPlay(!S.play); });
    body.querySelector('[data-k=p]').addEventListener('input', () => setPlay(false));
    function ui(src) {
      if (src === 'input') { S.dir = Math.sign(S.p - prevP); prevP = S.p; S.at = performance.now(); }
      out(body, 'p', S.p < 15 ? 'relaxed (domed)' : S.p > 85 ? 'contracted (flat)' : 'contracting'); const dir = S.dir, vol = 2.5 + S.p / 100 * 0.5, jar = S.view === 'jar';
      const chain = dir > 0 ? (jar ? 'Pulling the rubber sheet down increases the volume inside the jar, so the pressure falls below atmospheric pressure. Air rushes in through the tube and the balloons inflate.' : 'Breathing in: the diaphragm contracts and flattens; the external intercostal muscles contract and the ribs move up and out. Volume of the thorax increases → pressure falls below atmospheric → air flows in.') : dir < 0 ? (jar ? 'Letting the sheet go back up decreases the volume inside the jar, so the pressure rises above atmospheric pressure. Air is pushed out and the balloons deflate.' : 'Breathing out: the diaphragm relaxes and domes upwards; the external intercostal muscles relax and the ribs move down and in (internal intercostals contract in forced breathing). Volume decreases → pressure rises → air flows out.') : 'No movement: the pressure in the lungs equals the air pressure outside, so no air flows. Move the slider to breathe.';
      setH(read, `<span>Lung volume</span><span class="big">${vol.toFixed(2)} dm³</span><span class="sub">Pressure in the lungs: ${dir > 0 ? 'lower than' : dir < 0 ? 'higher than' : 'the same as'} the air outside</span><span>${chain}</span>${jar ? '<span class="sub">Limits of the model: a real diaphragm contracts rather than being pulled; the jar has no ribs or intercostal muscles and cannot change shape.</span>' : ''}`);
    }
    function gauges(g, P, vol, dp) {
      if (P.w < 460) { const x0 = P.x + 78, bw = P.w - 96, y1 = P.y + P.h - 50, y2 = P.y + P.h - 24, mx = x0 + bw / 2;
        txt(g, 'volume', P.x + 10, y1 + 5, C.ink3, 11, 'left'); rr(g, x0, y1, bw, 10, 5); g.fillStyle = 'rgba(19,44,39,.07)'; g.fill(); rr(g, x0, y1, bw * (0.35 + vol * 0.6), 10, 5); g.fillStyle = C.p; g.fill();
        txt(g, 'pressure', P.x + 10, y2 + 5, C.ink3, 11, 'left'); rr(g, x0, y2, bw, 10, 5); g.fillStyle = 'rgba(19,44,39,.07)'; g.fill(); const pw = cl(dp, -1, 1) * bw * 0.45; g.fillStyle = dp < 0 ? C.blue : C.red; g.fillRect(Math.min(mx, mx - pw), y2, Math.abs(pw), 10); g.strokeStyle = C.ink2; g.lineWidth = 1.4; g.beginPath(); g.moveTo(mx, y2 - 3); g.lineTo(mx, y2 + 13); g.stroke();
        txt(g, 'lower', x0, y2 + 20, C.ink3, 10, 'left'); txt(g, '= air outside', mx, y2 + 20, C.ink3, 10, 'center'); txt(g, 'higher', x0 + bw, y2 + 20, C.ink3, 10, 'right'); return; }
      const gw = 14, gy = P.y + 30, gh = P.h - 76, vx = P.x + P.w - 116, px = P.x + P.w - 58, my = gy + gh / 2;
      txt(g, 'volume', vx + gw / 2, gy - 14, C.ink3, 11, 'center'); rr(g, vx, gy, gw, gh, 6); g.fillStyle = 'rgba(19,44,39,.07)'; g.fill(); const vh = gh * (0.35 + vol * 0.6); rr(g, vx, gy + gh - vh, gw, vh, 6); g.fillStyle = C.p; g.fill();
      txt(g, 'pressure', px + gw / 2, gy - 14, C.ink3, 11, 'center'); rr(g, px, gy, gw, gh, 6); g.fillStyle = 'rgba(19,44,39,.07)'; g.fill(); g.fillStyle = dp < 0 ? C.blue : C.red; const ph2 = cl(dp, -1, 1) * gh * 0.45; g.fillRect(px, Math.min(my, my - ph2), gw, Math.abs(ph2)); g.strokeStyle = C.ink2; g.lineWidth = 1.4; g.beginPath(); g.moveTo(px - 3, my); g.lineTo(px + gw + 3, my); g.stroke();
      txt(g, 'higher', px + gw + 5, gy + 8, C.ink3, 10, 'left'); txt(g, '= air', px + gw + 5, my - 6, C.ink3, 10, 'left'); txt(g, 'outside', px + gw + 5, my + 6, C.ink3, 10, 'left'); txt(g, 'lower', px + gw + 5, gy + gh - 8, C.ink3, 10, 'left');
      txt(g, 'in the lungs', (vx + px + gw) / 2, gy + gh + 16, C.ink3, 11, 'center');
    }
    const L = loop(V, (dt, t) => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h);
      if (S.play && !RM) { ph += dt * TAU / 5; const np = 50 - 50 * Math.cos(ph); S.dir = Math.sign(np - S.p) || S.dir; S.p = np; prevP = np; const inp = body.querySelector('[data-k=p]'); inp.value = np; ui('play'); }
      if (!RM && !S.play && S.dir && performance.now() - (S.at || 0) > 600) { S.dir = 0; ui(); }
      const p = (sh.p += (S.p - sh.p) * cl(dt * 8)) / 100, vel = RM ? S.dir * 0.6 : cl((S.p - (sh.last || S.p)) / Math.max(dt, 0.001) / 60, -1, 1); sh.last = S.p; sh.v += (vel - sh.v) * cl(dt * 6); const dp = RM ? -S.dir * 0.6 : -sh.v;
      const P = { x: 8, y: 8, w: w - 16, h: h - 16 }; panel(g, P); const D = P.w < 460 ? { x: P.x, y: P.y, w: P.w, h: P.h - 70 } : { x: P.x, y: P.y, w: P.w - 112, h: P.h }, cx = D.x + D.w / 2, s = Math.min(D.w / 380, D.h / 330);
      const air = Math.abs(dp) > 0.08 ? (dp < 0 ? 1 : -1) : 0, fs = cl(11 * s + 1, 10.5, 12.5);
      if (S.view === 'jar') {
        const top = D.y + 40 * s, bot = D.y + D.h - 70 * s, jw = 190 * s;
        g.strokeStyle = 'rgba(79,134,198,.7)'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(cx - jw / 2, bot); g.lineTo(cx - jw / 2, top + 50 * s); g.quadraticCurveTo(cx - jw / 2, top, cx - 20 * s, top); g.lineTo(cx + 20 * s, top); g.quadraticCurveTo(cx + jw / 2, top, cx + jw / 2, top + 50 * s); g.lineTo(cx + jw / 2, bot); g.stroke();
        g.fillStyle = C.ink2; g.fillRect(cx - 18 * s, top - 10 * s, 36 * s, 16 * s);
        g.strokeStyle = C.ink2; g.lineWidth = 4 * s; g.beginPath(); g.moveTo(cx, top - 34 * s); g.lineTo(cx, top + 50 * s); g.moveTo(cx, top + 50 * s); g.lineTo(cx - 32 * s, top + 80 * s); g.moveTo(cx, top + 50 * s); g.lineTo(cx + 32 * s, top + 80 * s); g.stroke();
        const br = (26 + 16 * p) * s; [-1, 1].forEach(sd => { g.fillStyle = 'rgba(232,135,90,.45)'; g.strokeStyle = C.p; g.lineWidth = 1.6; g.beginPath(); g.ellipse(cx + sd * (36 + 10 * p) * s, top + 80 * s + br * 0.9, br * 0.8, br, 0, 0, TAU); g.fill(); g.stroke(); });
        const sag = (8 + 46 * p) * s; g.fillStyle = 'rgba(19,44,39,.65)'; g.beginPath(); g.moveTo(cx - jw / 2, bot); g.quadraticCurveTo(cx, bot + sag * 2, cx + jw / 2, bot); g.lineTo(cx + jw / 2, bot + 4); g.quadraticCurveTo(cx, bot + sag * 2 + 4, cx - jw / 2, bot + 4); g.closePath(); g.fill();
        g.strokeStyle = C.ink2; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, bot + sag + 2); g.lineTo(cx, bot + sag + 16 * s); g.stroke(); g.fillStyle = C.ink2; circ(g, cx, bot + sag + 18 * s, 4 * s); g.fill();
        txt(g, 'glass bell jar (chest wall)', cx + jw / 2 + 4, top + 20 * s, C.ink3, fs, 'left'); txt(g, 'balloons (lungs)', cx, top + 80 * s + br * 2 + 14 * s, '#b5612f', fs, 'center', 600); txt(g, 'rubber sheet (diaphragm)', cx, bot + sag + 34 * s, C.ink2, fs, 'center', 600); txt(g, 'tube (trachea)', cx + 8, top - 30 * s, C.ink3, fs, 'left');
        if (air) arrow(g, cx - 14 * s, air > 0 ? top - 52 * s : top - 22 * s, cx - 14 * s, air > 0 ? top - 22 * s : top - 52 * s, C.blue, 2.4);
      } else {
        const top = D.y + 40 * s, dome = D.y + D.h - 60 * s - (34 * (1 - p)) * s, ribW = (100 + 14 * p) * s, lift = 10 * p * s;
        g.strokeStyle = C.ink2; g.lineWidth = 5 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, top - 26 * s); g.lineTo(cx, top + 34 * s); g.lineTo(cx - 30 * s, top + 58 * s); g.moveTo(cx, top + 34 * s); g.lineTo(cx + 30 * s, top + 58 * s); g.stroke();
        const lw = (58 + 14 * p) * s, lh = dome - top - 50 * s; [-1, 1].forEach(sd => { g.fillStyle = 'rgba(232,135,90,.42)'; g.strokeStyle = C.p; g.lineWidth = 1.6; g.beginPath(); const x0 = cx + sd * 14 * s, y0 = top + 46 * s; g.moveTo(x0, y0); g.quadraticCurveTo(cx + sd * (lw + 22 * s), y0 - 10 * s, cx + sd * (lw + 8 * s), dome - 6 * s); g.quadraticCurveTo(cx + sd * 30 * s, dome + 4 * s, x0, y0 + lh * 0.75); g.closePath(); g.fill(); g.stroke(); });
        for (let i = 0; i < 6; i++) { const y = top + 30 * s + i * (dome - top - 34 * s) / 6 - lift * (1 - i / 8); [-1, 1].forEach(sd => { g.strokeStyle = '#a08a5a'; g.lineWidth = 3.2 * s; g.beginPath(); g.moveTo(cx + sd * 10 * s, y - 4 * s * p); g.quadraticCurveTo(cx + sd * ribW * 0.9, y - 14 * s + 10 * s * (1 - p), cx + sd * (ribW + 10 * s), y + 14 * s * (1 - p)); g.stroke(); }); if (i < 5) [-1, 1].forEach(sd => { g.strokeStyle = p > 0.05 && (S.dir > 0 || RM && S.dir >= 0) ? C.red : 'rgba(214,69,69,.35)'; g.lineWidth = 1.4; const yy = y + (dome - top - 34 * s) / 12; for (let k = 0; k < 3; k++) { const xx = cx + sd * (ribW + 4 * s - k * 6 * s); g.beginPath(); g.moveTo(xx, yy - 6 * s); g.lineTo(xx + sd * 3 * s, yy + 6 * s); g.stroke(); } }); }
        g.strokeStyle = C.g; g.lineWidth = 5 * s; g.beginPath(); g.moveTo(cx - ribW - 14 * s, dome + 32 * s * (1 - p) + 6 * s); g.quadraticCurveTo(cx, dome - 44 * s * (1 - p) - 6 * s, cx + ribW + 14 * s, dome + 32 * s * (1 - p) + 6 * s); g.stroke();
        txt(g, 'trachea', cx + 8, top - 22 * s, C.ink3, fs, 'left'); txt(g, 'lungs', cx - lw * 0.55, top + 46 * s + lh * 0.45, '#b5612f', fs, 'center', 600, '#fbe3d6'); txt(g, 'ribs', cx + ribW + 16 * s, top + 34 * s, '#8a7444', fs, 'left', 600); txt(g, 'intercostal', cx + ribW + 16 * s, top + 78 * s, C.red, fs, 'left', 600); txt(g, 'muscles', cx + ribW + 16 * s, top + 92 * s, C.red, fs, 'left', 600);
        txt(g, p > 0.5 ? 'diaphragm (contracted, flatter)' : 'diaphragm (relaxed, domed)', cx, Math.min(D.y + D.h - 12, dome + 52 * s), C.g, fs, 'center', 600);
        if (air) arrow(g, cx - 16 * s, air > 0 ? top - 50 * s : top - 18 * s, cx - 16 * s, air > 0 ? top - 18 * s : top - 50 * s, C.blue, 2.4);
      }
      if (air) txt(g, air > 0 ? 'air in' : 'air out', cx - 24 * s, D.y + 12, C.blue, 12, 'right', 600);
      gauges(g, P, p, dp);
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 13. transpiration: a bubble potometer ---------- */
  M.transpire = function (root) {
    const body = frame(root, 'Transpiration and the potometer', 'Water evaporates from the surfaces of mesophyll cells into the air spaces and water vapour diffuses out through the stomata. A potometer measures water uptake, which is close to the rate of transpiration (a little water is used or kept by the cells). Rates are illustrative.');
    const S = { light: 1, temp: 25, hum: 50, wind: 1, jelly: 'none' };
    body.innerHTML = `<div class="fig-split">${canvasEl('A leafy shoot in a bubble potometer, with an air bubble moving along a scale as the shoot takes up water')}<div class="ctl">${lab('Light')}${seg([[0.3, 'Dim (stomata closing)'], [1, 'Bright (stomata open)']], 1, 'light', 'Light')}${slider('Temperature', 10, 35, 1, 25, 'temp')}${slider('Humidity', 20, 90, 5, 50, 'hum')}${lab('Wind')}${seg([[1, 'Still air'], [1.6, 'Fan on']], 1, 'wind', 'Wind')}${lab('Petroleum jelly on the leaves')}<select data-k="jelly" aria-label="Petroleum jelly on the leaves"><option value="none">None</option><option value="upper">Upper surfaces</option><option value="lower">Lower surfaces</option><option value="both">Both surfaces</option></select><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 360 : 360), read = body.querySelector('.read'), vap = []; let pos = 0, mins = 0, acc = 0;
    const JF = { none: 1, upper: 0.85, lower: 0.2, both: 0.05 };
    const rate = () => 4 * S.light * (0.45 + 0.03 * (S.temp - 10)) * ((100 - S.hum) / 60) * S.wind * JF[S.jelly];
    function ui(src) {
      if (src === 'input' || src === 'seg') { pos = 0; mins = 0; } out(body, 'temp', S.temp + ' °C'); out(body, 'hum', S.hum + '%'); const r = rate();
      const notes = [S.light < 1 ? 'Dim light: stomata close, so less water vapour diffuses out.' : 'Bright light: stomata are open.', S.temp >= 28 ? 'Warm: water evaporates faster and vapour diffuses faster.' : S.temp <= 15 ? 'Cool: slower evaporation and diffusion.' : '', S.hum >= 70 ? 'Humid air: a shallow water vapour gradient, so slower diffusion out of the leaf.' : S.hum <= 35 ? 'Dry air: a steep water vapour gradient.' : '', S.wind > 1 ? 'Wind blows away the water vapour near the leaf, keeping the gradient steep.' : '', S.jelly === 'lower' || S.jelly === 'both' ? 'Jelly on the lower surface blocks most stomata, which are mainly on the underside of the leaf.' : S.jelly === 'upper' ? 'Jelly on the upper surface makes little difference: few stomata there.' : ''].filter(Boolean);
      setH(read, `<span>Rate of water uptake</span><span class="big">${f1(r)} <small style="font-size:16px">mm per minute</small></span><span class="sub">${RM ? 'the bubble moves this far along the scale each minute' : `bubble moved ${f1(pos)} mm in ${f1(mins)} min`}</span><span>${notes.join(' ')}</span>`);
    }
    const L = loop(V, (dt, t) => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const r = rate(), narrow = w < 480;
      if (!RM) { mins += dt * 0.5; pos += r * dt * 0.5; if (pos > 50) { pos = 0; mins = 0; } acc += dt * r * 1.2; while (acc > 1) { acc--; vap.push({ lf: Math.random() * 5 | 0, k: 0, s: Math.random() }); } ui('tick'); }
      const capY = h * 0.84, x0 = w * (narrow ? 0.14 : 0.2), x1 = w * 0.86, stemX = x0, bung = h * 0.56, scale = (x1 - x0 - 30) / 50;
      // water in the tubes
      g.fillStyle = C.water; g.fillRect(stemX - 8, bung, 16, capY - bung + 5); g.fillRect(stemX - 8, capY - 5, x1 - stemX + 8, 10); g.fillRect(x1 - 5, capY - 5, 10, h * 0.08);
      g.strokeStyle = C.ink3; g.lineWidth = 1.4; g.strokeRect(stemX - 8, bung, 16, capY - bung - 5); g.beginPath(); g.moveTo(stemX - 8, capY - 5); g.lineTo(stemX - 8, capY + 5); g.lineTo(x1 + 5, capY + 5); g.lineTo(x1 + 5, capY + h * 0.08); g.moveTo(stemX + 8, capY - 5); g.lineTo(x1 - 5, capY - 5); g.lineTo(x1 - 5, capY + h * 0.08); g.stroke();
      const bw = Math.min(70, w * 0.13); g.fillStyle = C.water; g.fillRect(x1 - bw / 2, capY + h * 0.03, bw, h * 0.11); g.strokeStyle = C.ink3; g.beginPath(); g.moveTo(x1 - bw / 2, capY + h * 0.0); g.lineTo(x1 - bw / 2, capY + h * 0.14); g.lineTo(x1 + bw / 2, capY + h * 0.14); g.lineTo(x1 + bw / 2, capY + h * 0.0); g.stroke();
      for (let mm = 0; mm <= 50; mm += 5) { const x = x1 - 15 - mm * scale; g.strokeStyle = C.ink3; g.lineWidth = 1; g.beginPath(); g.moveTo(x, capY + 6); g.lineTo(x, capY + (mm % 10 ? 10 : 13)); g.stroke(); if (mm % 10 === 0) txt(g, mm, x, capY + 21, C.ink3, 10.5, 'center'); }
      txt(g, 'scale / mm', x1 - 15 - 25 * scale, capY + 34, C.ink3, 11, 'center');
      const bp = RM ? r * 5 : pos, bx = x1 - 15 - Math.min(50, bp) * scale; rr(g, bx - 7, capY - 4, 14, 8, 4); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = C.ink2; g.lineWidth = 1.4; g.stroke(); txt(g, 'air bubble', bx, capY - 13, C.ink2, 11, 'center', 600);
      arrow(g, bx - 12, capY - 26, bx - 34, capY - 26, C.blue, 1.6, 6);
      g.fillStyle = C.ink2; g.fillRect(stemX - 11, bung - 8, 22, 12); txt(g, 'bung (airtight)', stemX + 16, bung - 2, C.ink3, 11, 'left');
      // shoot
      const topY = h * 0.1; g.strokeStyle = '#5d8a4a'; g.lineWidth = 3.2; g.beginPath(); g.moveTo(stemX, bung); g.lineTo(stemX, topY); g.stroke();
      const leaves = [0, 1, 2, 3, 4].map(i => { const y = topY + 18 + i * (bung - topY - 40) / 4, sd = i % 2 ? 1 : -1, len = Math.min(70, w * 0.13); return { x: stemX + sd * len * 0.55, y: y + 6, sd, len }; });
      const lc = S.jelly === 'both' ? '#8fb07a' : '#4fa35f';
      leaves.forEach(L2 => { g.save(); g.translate(L2.x, L2.y); g.rotate(L2.sd * 0.35); g.fillStyle = lc; g.beginPath(); g.ellipse(0, 0, L2.len * 0.55, L2.len * 0.2, 0, 0, TAU); g.fill(); if (S.jelly !== 'none') { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 1.5; g.setLineDash([3, 3]); g.beginPath(); g.ellipse(0, 0, L2.len * 0.5, L2.len * 0.16, 0, S.jelly === 'upper' ? Math.PI : 0, S.jelly === 'upper' ? TAU : (S.jelly === 'lower' ? Math.PI : TAU)); g.stroke(); } g.strokeStyle = '#2f6b4f'; g.lineWidth = 1; g.setLineDash([]); g.beginPath(); g.moveTo(-L2.len * 0.5, 0); g.lineTo(L2.len * 0.5, 0); g.stroke(); g.restore(); });
      // water vapour leaving the leaves (mostly from the underside)
      const show = RM ? Array.from({ length: Math.round(r * 5) }, (_, i) => ({ lf: i % 5, k: ((i * 0.37) % 1), s: (i * 0.61) % 1 })) : vap;
      for (let i = show.length - 1; i >= 0; i--) { const v = show[i]; if (!RM) { v.k += dt * 0.7; if (v.k > 1) { vap.splice(i, 1); continue; } } const L2 = leaves[v.lf], x = L2.x + (v.s - 0.5) * L2.len * 0.8 + v.k * 30 * (S.wind > 1 ? 2.2 : 0.4), y = L2.y + 6 + v.k * 26; g.fillStyle = `rgba(79,134,198,${0.95 * (1 - v.k * 0.8)})`; circ(g, x, y, 2.8); g.fill(); }
      // surroundings
      const ix = w - 12, fs = narrow ? 11 : 12; txt(g, S.light > 0.5 ? 'bright light' : 'dim light', ix, 16, S.light > 0.5 ? '#a37a12' : C.ink3, fs, 'right', 600); txt(g, `${S.temp} °C · humidity ${S.hum}%`, ix, 34, C.ink3, fs, 'right');
      if (S.light > 0.5) { g.fillStyle = '#f3cf5a'; circ(g, ix - (narrow ? 82 : 96), 16, 7); g.fill(); }
      if (S.wind > 1) { const fx = narrow ? stemX + 130 : w * 0.44, fy = narrow ? h * 0.2 : h * 0.24, ang = RM ? 0.3 : t * 9; g.strokeStyle = C.ink3; g.lineWidth = 1.2; for (let k = 0; k < 3; k++) { const a = ang + k * TAU / 3; g.beginPath(); g.ellipse(fx + Math.cos(a) * 8, fy + Math.sin(a) * 8, 8, 3, a, 0, TAU); g.stroke(); } txt(g, 'fan', fx, fy + 22, C.ink3, 11, 'center'); g.strokeStyle = 'rgba(79,134,198,.35)'; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(fx - 18, fy - 10 + k * 10); g.lineTo(fx - 50, fy - 10 + k * 10); g.stroke(); } }
      // a stoma, close up
      const sx = narrow ? w - 48 : w * 0.62, sy = narrow ? h * 0.36 : h * 0.42, open = S.light > 0.5 ? 1 : 0.25; rr(g, sx - 40, sy - 42, 80, 76, 10); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = C.line; g.lineWidth = 1; g.stroke(); txt(g, open > 0.5 ? 'stoma: open' : 'stoma: closing', sx, sy - 30, C.ink2, 11, 'center', 600); txt(g, 'magnified', sx, sy + 24, C.ink3, 10, 'center'); [-1, 1].forEach(sd => { g.fillStyle = '#7fbf6a'; g.strokeStyle = C.g; g.lineWidth = 1.2; g.beginPath(); g.ellipse(sx + sd * (6 + 5 * open), sy, 7, 15, 0, 0, TAU); g.fill(); g.stroke(); }); g.fillStyle = '#26402f'; g.beginPath(); g.ellipse(sx, sy, Math.max(0.6, 4.5 * open), 11, 0, 0, TAU); g.fill();
      if (!RM) txt(g, `time: ${f1(mins)} min`, x1 - 15 - 25 * scale, capY - 40, C.ink2, 12, 'center', 600); txt(g, 'water vapour', leaves[1].x + 34, leaves[1].y + 30, C.blue, 11, 'left', 600);
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 14. the pupil reflex ---------- */
  M.pupil = function (root) {
    const body = frame(root, 'The pupil reflex', 'A reflex action: automatic and fast. Light falling on the retina is the stimulus. In bright light the circular muscles of the iris contract and the radial muscles relax, so the pupil gets smaller and less light enters, protecting the retina. In dim light the reverse happens. Diameters are illustrative.');
    const S = { light: 30 };
    body.innerHTML = `<div class="fig-split">${canvasEl('An eye whose pupil narrows in bright light and widens in dim light, beside a graph of pupil diameter against light intensity')}<div class="ctl">${slider('Light intensity', 0, 100, 1, 30, 'light')}<div class="mdl-row"><button type="button" class="chip" data-torch>Shine a torch</button><button type="button" class="chip" data-dark>Dim the room</button></div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 320 : 470), read = body.querySelector('.read'), sh = { d: 0 };
    const dia = l => 8 - 6 * Math.pow(l / 100, 0.65); sh.d = dia(S.light);
    function ui() {
      out(body, 'light', S.light < 20 ? 'dim' : S.light > 75 ? 'bright' : 'medium'); const d = dia(S.light), bright = S.light >= 50;
      setH(read, `<span>Pupil diameter</span><span class="big">${f1(d)} mm</span><span>${bright ? 'Bright light: the <b>circular muscles contract</b> and the <b>radial muscles relax</b>. The pupil constricts, so less light enters and the retina is protected from damage.' : 'Dim light: the <b>radial muscles contract</b> and the <b>circular muscles relax</b>. The pupil dilates, so more light enters and we can see better.'}</span><span class="sub">The pathway: light (stimulus) → receptors in the retina → sensory neurone → brain → motor neurone → iris muscles (effector). The circular and radial muscles are an antagonistic pair.</span>`);
    }
    const L = loop(V, dt => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const wide = w >= 560, d = (sh.d += (dia(S.light) - sh.d) * cl(dt * 3)), l = S.light / 100;
      const E = wide ? { x: 8, y: 8, w: w * 0.5 - 12, h: h - 16 } : { x: 8, y: 8, w: w - 16, h: 220 }, G = wide ? { x: w * 0.5, y: 0, w: w * 0.5, h } : { x: 0, y: 236, w, h: h - 236 };
      const bg = Math.round(lerp(70, 238, l)); rr(g, E.x, E.y, E.w, E.h, 12); g.fillStyle = `rgb(${bg},${bg + 4},${bg - 4})`; g.fill();
      const cx = E.x + E.w / 2, cy = E.y + E.h * 0.44, ew = Math.min(E.w * 0.44, 150, (E.h - 60) / 1.15), eh = ew * 0.55, Ri = eh * 0.9;
      g.save(); g.beginPath(); g.moveTo(cx - ew, cy); g.quadraticCurveTo(cx, cy - eh * 1.55, cx + ew, cy); g.quadraticCurveTo(cx, cy + eh * 1.55, cx - ew, cy); g.closePath(); g.fillStyle = '#fbfaf6'; g.fill(); g.strokeStyle = '#7b5a48'; g.lineWidth = 2; g.stroke(); g.clip();
      g.fillStyle = '#c9a86a'; circ(g, cx, cy, Ri); g.fill(); const rp = Ri * d / 10.5, contr = S.light >= 50;
      g.strokeStyle = contr ? 'rgba(79,134,198,.45)' : C.blue; g.lineWidth = contr ? 1 : 2.4; for (let k = 0; k < 28; k++) { const a = k / 28 * TAU; g.beginPath(); g.moveTo(cx + Math.cos(a) * (rp + 5), cy + Math.sin(a) * (rp + 5)); g.lineTo(cx + Math.cos(a) * (Ri - 3), cy + Math.sin(a) * (Ri - 3)); g.stroke(); }
      g.strokeStyle = contr ? C.p : 'rgba(232,135,90,.5)'; g.lineWidth = contr ? 2.6 : 1.2; for (let k = 0; k < 3; k++) { circ(g, cx, cy, rp + 3 + k * 3.2); g.stroke(); }
      g.fillStyle = '#111'; circ(g, cx, cy, rp); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; circ(g, cx - Ri * 0.32, cy - Ri * 0.32, Ri * 0.09); g.fill(); g.restore();
      const fc = l > 0.45 ? C.ink : '#f2f2ea', fs = 12; g.strokeStyle = fc; g.lineWidth = 1;
            const ly = E.y + E.h - 34; g.fillStyle = C.p; g.fillRect(E.x + 14, ly - 4, 14, 4); txt(g, `circular muscles: ${contr ? 'contract' : 'relax'}`, E.x + 34, ly - 2, fc, fs, 'left', contr ? 700 : 500);
      g.fillStyle = C.blue; g.fillRect(E.x + 14, ly + 14, 14, 4); txt(g, `radial muscles: ${contr ? 'relax' : 'contract'}`, E.x + 34, ly + 16, fc, fs, 'left', contr ? 500 : 700);
      txt(g, contr ? 'pupil constricted' : 'pupil dilated', E.x + E.w - 12, E.y + 16, fc, fs, 'right', 600);
      const A = axes(g, G, { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], label: 'Light intensity (arbitrary units)' }, { min: 0, max: 9, ticks: [0, 2, 4, 6, 8], label: 'Pupil diameter / mm' });
      fpath(g, A, dia, 0, 100, C.g, 3); guide(g, A, S.light, dia(S.light)); pt(g, A.X(S.light), A.Y(dia(S.light))); tag(V, A.X(S.light), A.Y(dia(S.light)), `${f1(dia(S.light))} mm`, C.ink);
    }, 0);
    body.addEventListener('click', e => { const b = e.target.closest('[data-torch],[data-dark]'); if (!b) return; S.light = b.hasAttribute('data-torch') ? 95 : 8; body.querySelector('[data-k=light]').value = S.light; ui(); L.poke(); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 15. blood glucose and negative feedback ---------- */
  M.glucose = function (root) {
    const body = frame(root, 'Controlling blood glucose', 'Negative feedback. When blood glucose rises above normal, the pancreas secretes insulin, which makes the liver and muscles take up glucose and the liver store it as glycogen. When it falls below normal, the pancreas secretes glucagon, which makes the liver break glycogen down to glucose and release it. In type 1 diabetes the pancreas makes no insulin. Values are illustrative.');
    const S = { t: 2, who: 'ok', meal: 'sugar', ex: 1, play: false };
    body.innerHTML = `<div class="fig-split">${canvasEl('Graph of blood glucose over six hours after a meal, with insulin and glucagon levels below')}<div class="ctl">${slider('Time after waking', 0, 6, 0.05, 2, 't')}<div class="mdl-row">${playBtn()}</div>${lab('Person')}${seg([['ok', 'Healthy'], ['t1', 'Type 1 diabetes'], ['inj', 'Type 1 + insulin injection']], 'ok', 'who', 'Person')}${lab('Meal at 1 hour')}${seg([['sugar', 'Sugary drink'], ['starch', 'Starchy meal']], 'sugar', 'meal', 'Meal')}${lab('Exercise from 4 to 5 hours')}${seg([[0, 'No'], [1, 'Yes']], 1, 'ex', 'Exercise')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 380 : 420), read = body.querySelector('.read'), sh = { t: 2 }; let ser = null, key = '';
    function series() {
      const k = S.who + S.meal + S.ex; if (k === key) return ser; key = k; const t1 = S.who !== 'ok';
      let G = t1 && S.who === 't1' ? 9 : 5, I = S.who === 't1' ? 0 : 1, N = 1; const tau = S.meal === 'sugar' ? 14 : 40, L0 = 9, ts = [], Gs = [], Is = [], Ns = [];
      for (let m = 0; m <= 360; m++) {
        const s = m - 60, A = s > 0 ? L0 * s * Math.exp(-s / tau) / (tau * tau) : 0;
        let It = S.who === 't1' ? 0 : Math.max(0.1, 1 + 1.4 * (G - 5)); if (S.who === 'inj') { It = 1; const q = m - 50; if (q > 0) It += 3.6 * q * Math.exp(-q / 35) / 35 * Math.E; }
        const Nt = Math.max(0.3, 1 + 1.6 * (5 - G)); I += (It - I) / (S.who === 'inj' ? 1 : 12); N += (Nt - N) / 15;
        const exer = S.ex && m >= 240 && m < 300 ? 0.035 : 0;
        G += A + 0.06 + 0.05 * (N - 1) - 0.004 * G - 0.008 * Math.max(0, I) * G - exer - (G > 10 ? 0.012 * (G - 10) : 0);
        ts.push(m / 60); Gs.push(G); Is.push(I); Ns.push(N);
      }
      ser = { ts, Gs, Is, Ns }; return ser;
    }
    const at = (a, t) => a[Math.round(cl(t * 60, 0, 360))];
    function ui() {
      const s = series(), t = S.t, G = at(s.Gs, t), I = at(s.Is, t), N = at(s.Ns, t), mm = Math.round(t * 60); out(body, 't', `${Math.floor(mm / 60)} h ${String(mm % 60).padStart(2, '0')} min`);
      const ev = t >= 1 && t < 2.5 ? 'After the meal, glucose is absorbed from the small intestine into the blood. ' : S.ex && t >= 4 && t < 5 ? 'Exercise: muscles take up more glucose for respiration. ' : '', inj = S.who === 'inj';
      const ins = inj ? 'the injected insulin' : 'insulin from the pancreas';
      const what = S.who === 't1' ? 'The pancreas makes no insulin, so the liver and muscles take up little glucose and it stays high. Above about 10 mmol/dm³ glucose appears in the urine.' : G > 6.2 ? `Above normal: ${inj ? 'the pancreas cannot make insulin, so the injected insulin does its job.' : 'the pancreas secretes <b>insulin</b>.'} The liver and muscle cells take up glucose and the liver converts it to glycogen, so blood glucose falls.` : I > 1.4 ? `There is still a lot of ${ins} in the blood, so the liver and muscles keep taking up glucose and storing it as glycogen.${G < 4.8 ? ' Glucose has dipped a little below normal.' : ''}` : G < 4.8 || N > 1.3 ? 'Below normal: the pancreas secretes <b>glucagon</b>. The liver converts glycogen to glucose and releases it into the blood, so blood glucose rises.' : 'Within the normal range: little insulin or glucagon is needed.';
      setH(read, `<span>Blood glucose</span><span class="big">${f1(G)} <small style="font-size:16px">mmol/dm³</small></span><span class="sub">insulin ${f1(I)} · glucagon ${f1(N)} (arbitrary units)</span><span>${ev}${what}</span>${S.who === 'ok' ? '<span class="sub">Negative feedback: a change away from normal causes a response that brings the level back.</span>' : S.who === 'inj' ? '<span class="sub">Treatment for type 1 diabetes: insulin injections, timed with meals, and a carefully planned diet.</span>' : ''}`);
    }
    const PL = player(body, S, 't', 6, 16, ui);
    const L = loop(V, dt => {
      PL.adv(dt); const { g, w, h } = V; g.clearRect(0, 0, w, h); const t = (sh.t += (S.t - sh.t) * cl(dt * (S.play ? 30 : 7))), s = series(), hb = 116;
      const A = axes(g, { x: 0, y: 0, w, h: h - hb }, { min: 0, max: 6, ticks: [0, 1, 2, 3, 4, 5, 6], label: '' }, { min: 0, max: 16, ticks: [0, 4, 8, 12, 16], label: 'Blood glucose / mmol per dm³' }, { b: 22 });
      g.fillStyle = 'rgba(79,163,95,.12)'; g.fillRect(A.b.x, A.Y(7), A.b.w, A.Y(4) - A.Y(7)); txt(g, 'normal range', A.b.x + A.b.w - 4, A.Y(7) - 9, C.g, 11, 'right', 600);
      if (S.who === 't1') { g.save(); g.setLineDash([3, 4]); g.strokeStyle = C.red; g.beginPath(); g.moveTo(A.b.x, A.Y(10)); g.lineTo(A.b.x + A.b.w, A.Y(10)); g.stroke(); g.restore(); txt(g, 'glucose in urine above this', A.b.x + 6, A.Y(10) - 9, C.red, 11, 'left', 600); }
      const ev = (x, s2, col) => { g.save(); g.setLineDash([2, 3]); g.strokeStyle = col; g.beginPath(); g.moveTo(A.X(x), A.b.y); g.lineTo(A.X(x), A.b.y + A.b.h); g.stroke(); g.restore(); txt(g, s2, A.X(x) + 4, A.b.y + 8, col, 11, 'left', 600); };
      ev(1, 'meal', '#b5612f'); if (S.ex) { g.fillStyle = 'rgba(232,135,90,.09)'; g.fillRect(A.X(4), A.b.y, A.X(5) - A.X(4), A.b.h); txt(g, 'exercise', A.X(4.5), A.b.y + 8, '#b5612f', 11, 'center', 600); } if (S.who === 'inj') { ev(50 / 60, '', C.blue); txt(g, 'insulin injected', A.X(50 / 60) + 4, A.b.y + 24, C.blue, 11, 'left', 600); }
      spath(g, A, s.ts, s.Gs, 'rgba(19,44,39,.18)', 3); spath(g, A, s.ts, s.Gs, C.red, 3.2, null, t); const G = at(s.Gs, t); cursor(g, A, t); pt(g, A.X(t), A.Y(G)); tag(V, A.X(t), A.Y(G), `${f1(G)} mmol/dm³`, C.red);
      const B = axes(g, { x: 0, y: h - hb, w, h: hb }, { min: 0, max: 6, ticks: [0, 1, 2, 3, 4, 5, 6], label: 'Time / hours' }, { min: 0, max: 5, ticks: [0, 5], label: 'Hormones' }, { t: 10 });
      spath(g, B, s.ts, s.Is.map(v => Math.min(5, v)), C.blue, 2.4); spath(g, B, s.ts, s.Ns.map(v => Math.min(5, v)), C.p, 2.4); cursor(g, B, t);
      txt(g, '— insulin', B.b.x + 6, B.b.y + 4, C.blue, 11, 'left', 600); txt(g, '— glucagon', B.b.x + 74, B.b.y + 4, '#c46a3a', 11, 'left', 600);
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 16. vaccination and the immune response ---------- */
  M.immunity = function (root) {
    const body = frame(root, 'Vaccination and immunity', 'A vaccine contains harmless antigens. Lymphocytes respond by making antibodies and memory cells (active immunity). If the real pathogen arrives later, memory cells give a secondary response: faster, with far more antibodies, so the pathogen is destroyed before it causes symptoms. Antibodies given to a person (passive immunity) protect only for a short time and leave no memory cells. Numbers are illustrative.');
    const S = { t: 80, first: 'vac', meet: 60, play: false };
    body.innerHTML = `<div class="fig-split">${canvasEl('Graph of antibody concentration over time showing primary and secondary responses, and the number of pathogens below')}<div class="ctl">${slider('Time', 0, 120, 1, 80, 't')}<div class="mdl-row">${playBtn()}</div>${lab('On day 0')}${seg([['none', 'Nothing'], ['vac', 'Vaccination'], ['pas', 'Antibodies given (passive)']], 'vac', 'first', 'Day 0')}${slider('The pathogen arrives on day', 10, 100, 1, 60, 'meet')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 380 : 420), read = body.querySelector('.read'), sh = { t: 80 }; let ser = null, key = '';
    const resp = (s, lag, tp, amp, dec) => s < lag ? 0 : s < tp ? amp * sm((s - lag) / (tp - lag)) : amp * Math.exp(-(s - tp) / dec);
    function series() {
      const k = S.first + S.meet; if (k === key) return ser; key = k; const ts = [], As = [], Ps = []; let P = 0, peak = 0;
      for (let i = 0; i <= 1200; i++) { const t = i * 0.1, E = S.meet; let a = 0;
        if (S.first === 'vac') a += resp(t, 4, 14, 1, 12); if (S.first === 'pas') a += 2.2 * Math.exp(-t / 10) * sm(t / 0.6);
        a += S.first === 'vac' ? resp(t - E, 1, 6, 6, 30) : resp(t - E, 4, 14, 1.4, 14);
        if (t >= E && i > 0 && Math.abs(t - E) < 0.05) P = 1; if (P > 0) { P *= Math.exp((1.4 - 2.5 * a) * 0.1); if (P < 1) P = 0; P = Math.min(P, 1e6); } peak = Math.max(peak, P);
        ts.push(t); As.push(a); Ps.push(P); }
      ser = { ts, As, Ps, peak }; return ser;
    }
    const at = (a, t) => a[Math.round(cl(t * 10, 0, 1200))];
    function ui() {
      out(body, 't', 'day ' + f0(S.t)); out(body, 'meet', S.meet); const s = series(), t = S.t, a = at(s.As, t), ill = s.peak > 1000, E = S.meet;
      const now = t < 4 && S.first === 'vac' ? 'The vaccine’s antigens are recognised by lymphocytes; antibodies are not made straight away.' : S.first === 'vac' && t < E ? 'Primary response: lymphocytes make antibodies specific to the antigen, and memory cells. The antibody level then falls, but the memory cells remain.' : S.first === 'pas' && t < E ? 'Passive immunity: the antibodies were made by someone else (for example passed in breast milk). They are broken down and no memory cells are made.' : t < E ? 'No immunity to this pathogen yet.' : S.first === 'vac' ? 'Secondary response: memory cells divide quickly and lymphocytes make many more antibodies, faster.' : 'Primary response to the pathogen: antibodies are made slowly, so the pathogen multiplies first.';
      setH(read, `<span>Day ${f0(t)}</span><span class="big">${f1(a)}</span><span class="sub">antibody concentration (arbitrary units)</span><span>${now}</span><span><b>Outcome when the pathogen arrives on day ${E}:</b> ${ill ? 'the pathogen multiplies to large numbers first, so the person becomes ill before the antibodies destroy it.' : 'the pathogen is destroyed before it can multiply enough to cause symptoms: the person is immune.'}</span>`);
    }
    const PL = player(body, S, 't', 120, 16, ui);
    const L = loop(V, dt => {
      PL.adv(dt); const { g, w, h } = V; g.clearRect(0, 0, w, h); const t = (sh.t += (S.t - sh.t) * cl(dt * (S.play ? 30 : 7))), s = series(), hb = 118;
      const A = axes(g, { x: 0, y: 0, w, h: h - hb }, { min: 0, max: 120, ticks: [0, 20, 40, 60, 80, 100, 120], label: '' }, { min: 0, max: 7, ticks: [0, 2, 4, 6], label: 'Antibody concentration' }, { b: 22 });
      const ev = (x, s2, col) => { g.save(); g.setLineDash([2, 3]); g.strokeStyle = col; g.beginPath(); g.moveTo(A.X(x), A.b.y); g.lineTo(A.X(x), A.b.y + A.b.h); g.stroke(); g.restore(); txt(g, s2, A.X(x) + 4, A.b.y + 8, col, 11, 'left', 600); };
      if (S.first !== 'none') ev(0, S.first === 'vac' ? 'vaccine' : 'antibodies given', C.lav); ev(S.meet, 'pathogen', C.red);
      spath(g, A, s.ts, s.As, 'rgba(19,44,39,.18)', 3); spath(g, A, s.ts, s.As, C.lav, 3.2, null, t);
      cursor(g, A, t);
      if (S.first === 'vac' && t > 16) txt(g, 'primary', A.X(14), A.Y(1) - 12, C.ink3, 11, 'center', 600);
      if (t > S.meet + 7) { const pk = S.first === 'vac' ? 6 : 1.4; const v2 = S.first === 'vac', lx = A.X(S.meet + (v2 ? 11 : 14)), left = v2 && lx + 58 > A.b.x + A.b.w; txt(g, v2 ? 'secondary' : 'primary', left ? A.X(S.meet) - 6 : lx, A.Y(pk) - (v2 ? 0 : 12), C.ink3, 11, left ? 'right' : v2 ? 'left' : 'center', 600, '#fff'); }
      const a = at(s.As, t); pt(g, A.X(t), A.Y(a)); tag(V, A.X(t), A.Y(a), f1(a), C.lav);
      const B = axes(g, { x: 0, y: h - hb, w, h: hb }, { min: 0, max: 120, ticks: [0, 20, 40, 60, 80, 100, 120], label: 'Time / days' }, { min: 0, max: 6, ticks: [0, 3, 6], fmt: v => v ? '10' + (v === 3 ? '³' : '⁶') : '1', label: 'Pathogens' }, { t: 10 });
      g.save(); g.setLineDash([3, 4]); g.strokeStyle = C.red; g.beginPath(); g.moveTo(B.b.x, B.Y(3)); g.lineTo(B.b.x + B.b.w, B.Y(3)); g.stroke(); g.restore();
      spath(g, B, s.ts, s.Ps.map(p => p > 0 ? Math.max(0, Math.log10(p)) : 0), 'rgba(214,69,69,.25)', 2.4); spath(g, B, s.ts, s.Ps.map(p => p > 0 ? Math.max(0, Math.log10(p)) : 0), C.red, 2.4, null, t); cursor(g, B, t);
      txt(g, 'symptoms above this', B.b.x + B.b.w - 2, B.Y(3) - 10, C.red, 11, 'right', 600, '#fff');
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 17. antibiotic resistance ---------- */
  M.resistance = function (root) {
    const body = frame(root, 'Antibiotic resistance', 'A random mutation can make a bacterium resistant to an antibiotic. The antibiotic kills the non-resistant bacteria; the resistant ones survive, reproduce and pass on the resistance, so it becomes more common: natural selection. To slow this, antibiotics are used only when essential and the full course is taken. Each dot stands for many bacteria; numbers are illustrative.');
    const S = { abx: 1, round: 0, anim: 0, hist: [], used: [] };
    body.innerHTML = `<div class="fig-split">${canvasEl('Bacteria in a dish, resistant ones in orange, with a graph of the percentage resistant after each round')}<div class="ctl">${lab('This round')}${seg([[1, 'Give the antibiotic'], [0, 'No antibiotic']], 1, 'abx', 'This round')}<div class="mdl-row"><button type="button" class="btn small" data-next>Next round</button><button type="button" class="chip" data-reset>Start again</button></div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), V = view(c, w => w >= 560 ? 330 : 470), read = body.querySelector('.read'); let bugs = [], last = null;
    const N = 200, spot = () => { const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 0.92; return [Math.cos(a) * r, Math.sin(a) * r]; };
    function reset() { bugs = Array.from({ length: N }, (_, i) => { const [x, y] = spot(); return { x, y, res: i === 0, st: 0, k: 1 }; }); S.round = 0; S.hist = [pr()]; S.used = []; last = null; }
    const pr = () => bugs.filter(b => b.res && b.st !== 2).length / Math.max(1, bugs.filter(b => b.st !== 2).length);
    function kill() { let ks = 0, kr = 0; bugs.forEach(b => { const p = S.abx ? (b.res ? 0 : 0.95) : 0.3; if (Math.random() < p) { b.st = 2; b.res ? kr++ : ks++; } }); last = { ks, kr, abx: S.abx }; }
    function grow() { const live = bugs.filter(b => b.st !== 2); bugs = live.map(b => ({ ...b, st: 0, k: 1 })); while (bugs.length < N) { const par = live[Math.random() * live.length | 0], [x, y] = spot(); bugs.push({ x, y, res: par.res || Math.random() < 0.003, st: 1, k: RM ? 1 : 0 }); } S.round++; S.hist.push(pr()); S.used.push(last.abx); }
    reset();
    function ui() {
      const p = pr(); setH(read, `<span>After round ${S.round}</span><span class="big">${f0(p * 100)}% resistant</span>${last ? `<span class="sub">Last round: ${last.ks} non-resistant and ${last.kr} resistant dots died</span>` : ''}<span>${!last ? 'At the start one bacterium (orange) has a mutation that makes it resistant. Choose a round with or without the antibiotic.' : last.abx ? 'The antibiotic killed most of the non-resistant bacteria. The resistant ones survived and reproduced, passing on the resistance, so a bigger proportion of the population is now resistant.' : 'With no antibiotic, resistant and non-resistant bacteria die and reproduce at about the same rate, so the proportion stays about the same: there is no selection for resistance.'}</span>${p > 0.9 ? '<span class="sub">The antibiotic no longer works against this population, as with MRSA.</span>' : ''}`);
    }
    body.addEventListener('click', e => {
      if (S.anim > 0) return;
      if (e.target.closest('[data-next]')) { kill(); if (RM) grow(); else S.anim = 2; ui(); L.poke(); }
      else if (e.target.closest('[data-reset]')) { reset(); ui(); L.poke(); }
    });
    const L = loop(V, dt => {
      const { g, w, h } = V; g.clearRect(0, 0, w, h); const wide = w >= 560;
      if (S.anim > 0) { const was = S.anim; S.anim -= dt * 1.6; if (was > 1 && S.anim <= 1) { grow(); ui(); } if (S.anim < 0) S.anim = 0; }
      bugs.forEach(b => { if (b.st === 1 && b.k < 1) b.k = Math.min(1, b.k + dt * 2.2); });
      const D = wide ? { x: 8, y: 8, w: w * 0.42, h: h - 16 } : { x: 8, y: 8, w: w - 16, h: 230 }, G = wide ? { x: w * 0.42 + 16, y: 0, w: w * 0.58 - 16, h } : { x: 0, y: 246, w, h: h - 246 };
      const R = Math.min(D.w, D.h - 30) / 2, cx = D.x + D.w / 2, cy = D.y + R + 4;
      g.fillStyle = '#f5f0dc'; circ(g, cx, cy, R); g.fill(); g.strokeStyle = C.ink3; g.lineWidth = 2; g.stroke();
      const fade = S.anim > 1 ? (S.anim - 1) : 0;
      bugs.forEach(b => { const x = cx + b.x * R * 0.94, y = cy + b.y * R * 0.94; let r = 3.4 * (b.st === 1 ? b.k : 1), a = 1; if (b.st === 2) { a = fade; r = 3.4; } if (a <= 0.02 || r <= 0.2) return; g.save(); g.globalAlpha = a; g.fillStyle = b.st === 2 ? '#a9a9a0' : b.res ? C.p : C.g; g.beginPath(); g.ellipse(x, y, r * 1.5, r, (b.x * 7) % 3, 0, TAU); g.fill(); g.restore(); });
      txt(g, '● non-resistant', D.x + 2, D.y + D.h - 6, C.g, 11.5, 'left', 600); txt(g, '● resistant', D.x + D.w - 2, D.y + D.h - 6, '#c46a3a', 11.5, 'right', 600);
      const n = Math.max(8, S.hist.length - 1), A = axes(g, G, { min: -0.5, max: n + 0.5, ticks: Array.from({ length: n + 1 }, (_, i) => i).filter(i => n <= 10 || i % 2 === 0), label: 'Round' }, { min: 0, max: 100, ticks: [0, 25, 50, 75, 100], label: 'Resistant / %' });
      const bwid = Math.max(4, A.b.w / (n + 1) * 0.6);
      S.hist.forEach((v, i) => { g.fillStyle = C.p; g.fillRect(A.X(i) - bwid / 2, A.Y(v * 100), bwid, A.Y(0) - A.Y(v * 100)); if (i > 0 && S.used[i - 1]) { g.fillStyle = C.lav; g.fillRect(A.X(i) - bwid / 2, A.Y(0) + 1, bwid, 4); } });
      txt(g, '▬ antibiotic given', A.b.x + 6, A.b.y + 6, C.lav, 11, 'left', 600);
      const lv = S.hist[S.hist.length - 1]; tag(V, A.X(S.hist.length - 1), A.Y(lv * 100), f0(lv * 100) + '%', C.ink);
    }, 0);
    wire(body, S, ui, L); ui();
  };

  /* ---------- 18. eutrophication ---------- */
  M.eutroph = function (root) {
    const body = frame(root, 'Eutrophication', 'Fertiliser washed into a lake adds nitrate ions. Algae grow quickly and cover the surface, blocking light, so plants below cannot photosynthesise and die. Decomposers (bacteria) feed on the dead plants and algae; their aerobic respiration uses up the dissolved oxygen, so fish and other animals die. A model with illustrative numbers.');
    const S = { t: 0, amt: 1, play: false };
    body.innerHTML = `<div class="fig-split">${canvasEl('A lake changing over twelve weeks after fertiliser runoff, beside a graph of algae, bacteria and dissolved oxygen')}<div class="ctl">${slider('Time', 0, 12, 0.1, 0, 't')}<div class="mdl-row">${playBtn()}</div>${lab('Fertiliser washed in by rain in week 1')}${seg([[0, 'None'], [0.3, 'A little'], [1, 'A lot']], 1, 'amt', 'Fertiliser')}<ol class="mdl-steps"></ol><div class="read"></div></div></div>`;
    if (RM) { S.t = 8; body.querySelector('[data-k=t]').value = 8; }
    const c = body.querySelector('canvas'), V = view(c, hSplit(350, 220)), read = body.querySelector('.read'), steps = body.querySelector('.mdl-steps'), sh = { t: S.t }; let ser = null, key = '';
    const RF = seeded(3), fishes = Array.from({ length: 6 }, () => [RF(), RF(), RF()]), weed = Array.from({ length: 9 }, () => [RF(), RF()]);
    function series() {
      if (key === String(S.amt)) return ser; key = String(S.amt); let N = 0.1, A = 0.05, D = 0.05, P = 1, B = 0.05, O = 1, F = 1; const rows = [];
      for (let s = -4000; s <= 1200; s++) { const t = s * 0.01, inflow = t >= 1 && t < 2 ? S.amt * 1.2 : 0, L = 1 - 0.9 * A;
        const dA = 2.4 * A * (N / (N + 0.25)) * (1 - A) - 0.35 * A, dN = inflow - 0.9 * A * N / (N + 0.25) + 0.05 * (0.1 - N) + 0.08 * B * D, pd = 1.4 * Math.max(0, 0.8 - L) * P;
        const dD = 0.35 * A + pd - 0.8 * B * D / (D + 0.2) - 0.02 * D, dB = 1.4 * B * D / (D + 0.2) - 0.35 * B + 0.004, dO = (0.25 + 0.6 * P * L) * (1 - O) - 1.3 * B * O, dF = -3 * Math.max(0, 0.45 - O) * F;
        N += dN * 0.01; A += dA * 0.01; D += dD * 0.01; P = Math.max(0, P - pd * 0.01); B += dB * 0.01; O += dO * 0.01; F = Math.max(0, F + dF * 0.01);
        if (s === 0) { P = 1; F = 1; } if (s >= 0 && s % 5 === 0) rows.push({ t, N, A, P, B, O, F, L, inflow }); }
      const o0 = rows[0].O; rows.forEach(r => { r.Oc = r.O / o0; }); ser = rows; return ser;
    }
    const at = t => { const s = series(); return s[Math.round(cl(t / 0.05, 0, s.length - 1))]; };
    const STEPS = ['Fertiliser washes in: more nitrate ions in the water', 'Algae grow quickly: an algal bloom', 'Algae block the light; plants below die', 'Decomposers (bacteria) increase, feeding on the dead plants and algae', 'Aerobic respiration by decomposers uses up the dissolved oxygen', 'Fish and other animals that need oxygen die'];
    function reached(t) { const s = series(); let n = 0; for (const r of s) { if (r.t > t) break; const k = r.inflow > 0 ? 1 : 0; n = Math.max(n, k, r.A > 0.2 ? 2 : 0, r.P < 0.9 ? 3 : 0, r.B > 0.3 ? 4 : 0, r.Oc < 0.7 ? 5 : 0, r.F < 0.9 ? 6 : 0); } return n; }
    function ui() {
      out(body, 't', 'week ' + f1(S.t)); const r = at(S.t), n = reached(S.t), stepNow = n;
      steps.innerHTML = STEPS.map((s, i) => `<li class="${i + 1 === stepNow ? 'is-now' : i + 1 < stepNow ? 'is-done' : ''}">${i + 1}. ${s}</li>`).join('');
      setH(read, `<span>Dissolved oxygen</span><span class="big">${f0(r.Oc * 100)}%</span><span class="sub">of the level before the fertiliser · fish alive: ${f0(r.F * 100)}%</span><span>${S.amt === 0 ? 'No extra nitrate: algae, plants and decomposers stay in balance and the oxygen stays high.' : n === 0 ? 'Before the rain: the lake is clear, plants photosynthesise and the water is full of oxygen.' : STEPS[n - 1] + '.'}</span>`);
    }
    const PL = player(body, S, 't', 12, 18, ui);
    const L = loop(V, (dt, tt) => {
      PL.adv(dt); const { g, w, h } = V; g.clearRect(0, 0, w, h); const t = (sh.t += (S.t - sh.t) * cl(dt * (S.play ? 30 : 7))), lay = split(V, 0.5), s = series(), r = at(t);
      const A = axes(g, lay.gr, { min: 0, max: 12, ticks: [0, 2, 4, 6, 8, 10, 12], label: 'Time / weeks' }, { min: 0, max: 110, ticks: [0, 25, 50, 75, 100], label: 'Level (% of maximum)' });
      const xs = s.map(q => q.t), line = (f, col) => { spath(g, A, xs, s.map(f), 'rgba(19,44,39,.12)', 2.4); spath(g, A, xs, s.map(f), col, 2.8, null, t); };
      line(q => q.Oc * 100, C.blue); line(q => q.A * 100, C.leaf); line(q => Math.min(100, q.B * 45), '#b5612f');
      cursor(g, A, t); const lg = [['oxygen', C.blue], ['algae', C.leaf], ['bacteria', '#b5612f']]; lg.forEach(([n, col], i) => txt(g, '— ' + n, A.b.x + 6 + i * 70, A.b.y + 4, col, 11, 'left', 600));
      pt(g, A.X(t), A.Y(r.Oc * 100), C.blue, 5); tag(V, A.X(t), A.Y(r.Oc * 100), `O₂ ${f0(r.Oc * 100)}%`, C.blue, r.Oc > 0.8);
      // the lake
      const P = lay.pic, wy = P.y + P.h * 0.3, by = P.y + P.h - 6; rr(g, P.x, P.y, P.w, P.h, 12); g.fillStyle = '#eef3e6'; g.fill();
      g.fillStyle = '#c9b88a'; g.fillRect(P.x, P.y + P.h * 0.16, P.w * 0.3, wy - P.y - P.h * 0.16 + 6); g.strokeStyle = '#7fa860'; g.lineWidth = 2; for (let k = 0; k < 5; k++) { const x = P.x + 8 + k * P.w * 0.055; g.beginPath(); g.moveTo(x, P.y + P.h * 0.16); g.lineTo(x, P.y + P.h * 0.11); g.stroke(); } txt(g, 'field', P.x + P.w * 0.15, P.y + P.h * 0.07, C.ink3, 11, 'center', 600);
      if (r.inflow > 0) { for (let k = 0; k < 3; k++) arrow(g, P.x + P.w * 0.12 + k * 12, wy - 6 + k * 3, P.x + P.w * 0.32 + k * 12, wy + 18 + k * 6, '#7a5c22', 1.8, 6); txt(g, 'fertiliser runoff', P.x + P.w * 0.32, P.y + P.h * 0.07, '#7a5c22', 11, 'left', 600); }
      const clear = 1 - 0.75 * r.A, wc = `rgb(${Math.round(lerp(120, 205, clear))},${Math.round(lerp(150, 225, clear))},${Math.round(lerp(110, 238, clear))})`;
      g.fillStyle = wc; g.beginPath(); g.moveTo(P.x + P.w * 0.3, wy); g.lineTo(P.x + P.w - 6, wy); g.lineTo(P.x + P.w - 6, by); g.lineTo(P.x + 6, by); g.lineTo(P.x + 6, wy + 14); g.lineTo(P.x + P.w * 0.3, wy + 14); g.closePath(); g.fill();
      const ah = 2 + r.A * 16; g.fillStyle = 'rgba(79,163,95,.9)'; g.fillRect(P.x + P.w * 0.3, wy, P.w * 0.7 - 6, ah); if (r.A > 0.2) txt(g, 'algal bloom', P.x + P.w * 0.6, wy - 10, '#2f6b4f', 11, 'center', 600);
      if (r.L > 0.25) { g.save(); g.strokeStyle = `rgba(201,154,30,${0.45 * r.L})`; g.lineWidth = 1.2; g.setLineDash([4, 5]); for (let k = 0; k < 4; k++) { const x = P.x + P.w * (0.42 + k * 0.14); g.beginPath(); g.moveTo(x, wy + ah); g.lineTo(x - 10, wy + ah + (by - wy) * r.L * r.L * 0.9); g.stroke(); } g.restore(); }
      weed.forEach(([u, v]) => { const x = P.x + P.w * (0.25 + u * 0.68), hh = 18 + v * 22, alive = r.P; g.strokeStyle = `rgb(${Math.round(lerp(140, 70, alive))},${Math.round(lerp(110, 150, alive))},${Math.round(lerp(60, 70, alive))})`; g.lineWidth = 2.4; g.beginPath(); g.moveTo(x, by); g.quadraticCurveTo(x + 6, by - hh / 2, x - 3 * (1 - alive) * 3, by - hh * (0.4 + 0.6 * alive)); g.stroke(); });
      const nb = Math.round(Math.min(40, r.B * 18)); for (let k = 0; k < nb; k++) { const x = P.x + P.w * (0.22 + ((k * 0.618) % 1) * 0.72), y = by - 6 - ((k * 0.37) % 1) * (by - wy) * 0.4; g.fillStyle = '#b5612f'; g.fillRect(x, y, 3, 1.8); }
      const nf = fishes.length, alive = Math.round(r.F * nf);
      fishes.forEach(([u, v, ph], i) => { const dead = i >= alive, x = P.x + P.w * (0.28 + u * 0.6) + (dead || RM ? 0 : Math.sin(tt * 0.8 + ph * 6) * 10), y = dead ? wy + ah + 6 : wy + 26 + v * (by - wy - 50); g.save(); g.translate(x, y); if (dead) g.scale(1, -1); g.fillStyle = dead ? '#9a9a90' : '#e0a040'; g.beginPath(); g.ellipse(0, 0, 9, 4.5, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-8, 0); g.lineTo(-14, -4); g.lineTo(-14, 4); g.closePath(); g.fill(); g.restore(); });
      if (r.P > 0.3 && r.L > 0.4 && !RM) for (let k = 0; k < 4; k++) { const ph = (tt * 0.4 + k / 4) % 1, x = P.x + P.w * (0.32 + k * 0.17), y = lerp(by - 20, wy + ah + 4, ph); g.strokeStyle = 'rgba(79,134,198,.7)'; g.lineWidth = 1; circ(g, x, y, 2.3); g.stroke(); }
      txt(g, `week ${f1(t)}`, P.x + P.w - 10, P.y + 14, C.ink2, 12, 'right', 600);
    }, 8);
    wire(body, S, ui, L); ui();
  };

  window.Models = {
    names: { enzyme: 'Enzyme activity', photo: 'Limiting factors in photosynthesis', osmosis: 'Osmosis in potato tissue', sav: 'Surface area to volume ratio', cross: 'Genetic crosses', population: 'Population growth', selection: 'Natural selection', heart: 'Exercise, heart rate and breathing', energy: 'Energy through a food chain',
      diffusion: 'Diffusion across a membrane', cardiac: 'The cardiac cycle', breathing: 'Breathing in and out', transpire: 'Transpiration and the potometer', pupil: 'The pupil reflex', glucose: 'Controlling blood glucose', immunity: 'Vaccination and immunity', resistance: 'Antibiotic resistance', eutroph: 'Eutrophication' },
    list: [['diffusion', 'Diffusion'], ['transpire', 'Transpiration'], ['cardiac', 'Cardiac cycle'], ['breathing', 'Breathing'], ['immunity', 'Vaccination'], ['pupil', 'Pupil reflex'], ['glucose', 'Blood glucose'], ['resistance', 'Antibiotic resistance'], ['eutroph', 'Eutrophication']],
    lessons: {
      diffusion: ['lesson-t03-detail-diffusion', 'lesson-gis-y10-diffusion'],
      transpire: ['lesson-t08-detail-vascular', 'lesson-gis-y10-transpiration', 'lesson-gis-y10-measuring-transpiration'],
      cardiac: ['lesson-gis-y11-heart', 'lesson-gis-y11-cardiac-cycle'],
      breathing: ['lesson-t11-detail-ventilation', 'lesson-gis-y11-breathing-system', 'lesson-gis-y11-ventilation'],
      immunity: ['lesson-t10-detail-immunity', 'lesson-gis-y10-active-immunity', 'lesson-gis-y10-vaccination'],
      pupil: ['lesson-t14-detail-nerves', 'lesson-gis-y11-eye', 'lesson-gis-y11-pupil-accommodation'],
      glucose: ['lesson-gis-y11-blood-glucose'],
      resistance: ['lesson-t15-detail-drugs', 'lesson-gis-y10-antibiotics', 'lesson-t18-detail-resistance'],
      eutroph: ['lesson-t20-detail-eutrophication', 'lesson-gis-y10-eutrophication', 'lesson-gis-y10-pollution-land-water'],
    },
    mount(name, el) { try { M[name](el); } catch (e) { el.remove(); console.error('model ' + name, e); } },
    clear() { kills.forEach(k => { try { k(); } catch (e) { } }); kills.clear(); },
  };
})();
