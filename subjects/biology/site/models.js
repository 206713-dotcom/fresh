/* Fresh Biology: live models. Each M.<name>(root) fills one .fig element. The numbers are illustrative, chosen
   to show the shape of each IGCSE graph; change a control and the chart and the explanation update together. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, M = {}, kills = new Set(); let uid = 0;
  const reduce = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const C = { g: '#2f6b4f', p: '#e8875a', ink: '#132c27', ink2: '#3d5a4c', ink3: '#6f877a', gold: '#c99a1e', lav: '#8a6ee6', red: '#d64545', blue: '#4f86c6', line: 'rgba(19,44,39,.14)', leaf: '#4fa35f' };
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), f0 = x => Math.round(x), f1 = x => (Math.round(x * 10) / 10).toFixed(1);
  function cv(canvas, h) { const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function loop(canvas, step) {
    let on = false, raf = 0, last = 0, dead = false; const still = reduce();
    const tick = t => { if (!on || dead) return; const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t; step(dt, t / 1000); raf = requestAnimationFrame(tick); };
    let io = null;
    if (still || !window.IntersectionObserver) { if (still) setTimeout(() => { if (!dead) step(1, 0); }, 0); else { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } }
    else { io = new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !on) { on = true; last = performance.now(); raf = requestAnimationFrame(tick); } else if (!v) { on = false; cancelAnimationFrame(raf); } }); io.observe(canvas); }
    kills.add(() => { dead = true; on = false; cancelAnimationFrame(raf); if (io) io.disconnect(); });
    return { poke: () => { if (still) step(1, performance.now() / 1000); } };
  }
  function frame(root, title, note) { root.className = 'fig'; root.innerHTML = `<div class="fig-head"><h3>${title}</h3><span class="live-dot">Live</span></div><div class="fig-body"></div>${note ? `<p class="fig-note">${note}</p>` : ''}`; return root.querySelector('.fig-body'); }
  const id = p => `bio${++uid}-${p}`;
  const slider = (label, min, max, step, val, key) => { const i = id(key); return `<label for="${i}"><span>${label} <b data-out="${key}"></b></span><input id="${i}" data-k="${key}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`; };
  const seg = (items, on, key) => `<div class="seg" role="group" data-seg="${key}">${items.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(on) ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
  function wire(body, state, ui, L) {
    body.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; state[k] = +e.target.value; ui(); L.poke(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-seg] button'); if (!b) return; const s = b.parentElement; [...s.children].forEach(c => c.classList.toggle('is-on', c === b)); state[s.dataset.seg] = isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v; ui(); L.poke(); });
  }
  const out = (body, k, v) => { const o = body.querySelector(`[data-out="${k}"]`); if (o) o.textContent = v; };
  function plot(g, w, h, xl, yl, pad = { l: 46, r: 22, t: 22, b: 36 }) {
    const X = u => pad.l + u * (w - pad.l - pad.r), Y = v => h - pad.b - v * (h - pad.t - pad.b);
    g.clearRect(0, 0, w, h); g.strokeStyle = C.ink2; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X(0), Y(1.02)); g.lineTo(X(0), Y(0)); g.lineTo(X(1.02), Y(0)); g.stroke();
    txt(g, yl, X(0) - 6, Y(1.05), C.ink2, 12, 'left'); txt(g, xl, X(1.02), Y(0) + 22, C.ink2, 12, 'right');
    return { X, Y };
  }
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) { g.fillStyle = col; g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function curve(g, P, f, col, w = 3.2, n = 120, dash) { g.save(); g.strokeStyle = col; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); for (let i = 0; i <= n; i++) { const u = i / n; i ? g.lineTo(P.X(u), P.Y(f(u))) : g.moveTo(P.X(u), P.Y(f(u))); } g.stroke(); g.restore(); }
  function dot(g, P, x, y, col = C.gold, r = 5) { g.fillStyle = col; g.beginPath(); g.arc(P.X(x), P.Y(y), r, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); }
  function vline(g, P, x, y, col = C.ink3) { g.save(); g.strokeStyle = col; g.setLineDash([3, 4]); g.lineWidth = 1.2; g.beginPath(); g.moveTo(P.X(x), P.Y(0)); g.lineTo(P.X(x), P.Y(y)); g.stroke(); g.restore(); }
  const ease = (o, k, target, dt) => { o[k] += (target - o[k]) * cl(dt * 7); return o[k]; };

  /* ---------- 1. enzymes: temperature and pH ---------- */
  M.enzyme = function (root) {
    const body = frame(root, 'Enzyme activity', 'Activity rises with temperature as molecules collide more often, up to the optimum. Above it the active site changes shape: the enzyme is denatured and the substrate no longer fits.');
    const S = { mode: 'temp', temp: 37, ph: 7, opt: 7 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${seg([['temp', 'Temperature'], ['ph', 'pH']], 'temp', 'mode')}${slider('Temperature (°C)', 0, 70, 1, 37, 'temp')}${slider('pH', 1, 13, 0.5, 7, 'ph')}${seg([[2, 'Pepsin (pH 2)'], [7, 'Amylase (pH 7)'], [9, 'Lipase (pH 9)']], 7, 'opt')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { x: 37 / 70 };
    const fT = u => { const T = u * 70; return T <= 37 ? 0.06 + 0.9 * Math.pow(T / 37, 1.6) : Math.max(0.02, 0.96 * (1 - Math.pow((T - 37) / 21, 2))); };
    const fP = u => { const p = 1 + u * 12; return Math.max(0.02, 0.96 * Math.exp(-Math.pow((p - S.opt) / 1.6, 2))); };
    function ui() { out(body, 'temp', S.temp + '°C'); out(body, 'ph', S.ph); body.querySelector('[data-k=temp]').closest('label').hidden = S.mode !== 'temp'; body.querySelector('[data-k=ph]').closest('label').hidden = S.mode !== 'ph'; body.querySelector('[data-seg=opt]').hidden = S.mode !== 'ph';
      const v = S.mode === 'temp' ? fT(S.temp / 70) : fP((S.ph - 1) / 12), T = S.temp;
      read.innerHTML = `<span>Rate of reaction</span><span class="big">${f0(v * 100)}%</span><span>${S.mode === 'temp' ? (T < 30 ? 'Low kinetic energy: fewer successful collisions between enzyme and substrate.' : T <= 40 ? 'Near the optimum (about 37 °C for human enzymes): the most enzyme–substrate complexes form.' : T < 58 ? 'Above the optimum: the active site is changing shape and the enzyme is denaturing.' : 'Denatured: the active site has lost its shape, so the substrate cannot bind.') : Math.abs(S.ph - S.opt) < 1 ? 'At the optimum pH the active site has its best shape.' : 'Away from the optimum pH the active site changes shape, so fewer substrates fit.'}</span>`; }
    const L = loop(c, dt => { const tx = S.mode === 'temp' ? S.temp / 70 : (S.ph - 1) / 12, x = ease(sh, 'x', tx, dt), f = S.mode === 'temp' ? fT : fP, P = plot(g, w, h, S.mode === 'temp' ? 'Temperature (°C)' : 'pH', 'Rate');
      if (S.mode === 'temp') [0, 20, 37, 60].forEach(T => txt(g, T, P.X(T / 70), P.Y(0) + 12, C.ink3, 11, 'center')); else [1, 4, 7, 10, 13].forEach(p => txt(g, p, P.X((p - 1) / 12), P.Y(0) + 12, C.ink3, 11, 'center'));
      curve(g, P, f, C.g); vline(g, P, x, f(x)); dot(g, P, x, f(x));
      if (S.mode === 'temp') { txt(g, 'Optimum', P.X(37 / 70), P.Y(1.0), C.g, 12, 'center', 700); txt(g, 'Denatured', P.X(0.9), P.Y(0.12), C.red, 12, 'center', 700); } });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 2. photosynthesis: limiting factors ---------- */
  M.photo = function (root) {
    const body = frame(root, 'Limiting factors in photosynthesis', 'The rate rises with light intensity until something else limits it. Raising carbon dioxide or temperature lifts the plateau. Whatever is in shortest supply is the limiting factor.');
    const S = { light: 50, co2: 1, temp: 25 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Light intensity', 0, 100, 1, 50, 'light')}${seg([[1, 'Low CO₂ (0.04%)'], [2, 'High CO₂ (0.1%)']], 1, 'co2')}${seg([[15, '15 °C'], [25, '25 °C']], 25, 'temp')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { l: 0.5 };
    const cap = () => (S.co2 === 2 ? 0.88 : 0.55) * (S.temp === 25 ? 1 : 0.7);
    const rate = (u, cp = cap()) => cp * (1 - Math.exp(-u * 4.2));
    function ui() { out(body, 'light', S.light + '%'); const u = S.light / 100, r = rate(u), limited = r < cap() * 0.9;
      read.innerHTML = `<span>Rate of photosynthesis</span><span class="big">${f0(r * 100)}</span><span><b>Limiting factor:</b> ${limited ? 'light intensity' : S.co2 === 1 ? 'carbon dioxide concentration' : S.temp === 15 ? 'temperature' : 'none of these: something else, such as chlorophyll or the enzymes'}</span><span>${limited ? 'More light would increase the rate.' : 'More light makes no difference here; raise the factor that is limiting.'}</span>`; }
    const L = loop(c, dt => { const u = ease(sh, 'l', S.light / 100, dt), P = plot(g, w, h, 'Light intensity', 'Rate');
      [[1, 15], [1, 25], [2, 15], [2, 25]].forEach(([co, T]) => { if (co === S.co2 && T === S.temp) return; const cp = (co === 2 ? 0.88 : 0.55) * (T === 25 ? 1 : 0.7); curve(g, P, x => rate(x, cp), 'rgba(19,44,39,.15)', 2, 80, [5, 5]); });
      curve(g, P, x => rate(x), C.leaf); vline(g, P, u, rate(u)); dot(g, P, u, rate(u)); txt(g, `${S.co2 === 2 ? 'High' : 'Low'} CO₂, ${S.temp} °C`, P.X(1), P.Y(cap()) - 12, C.leaf, 12, 'right', 700); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 3. osmosis in potato tissue ---------- */
  M.osmosis = function (root) {
    const body = frame(root, 'Osmosis in potato tissue', 'Water moves by osmosis from a dilute solution (high water potential) to a concentrated one (low water potential) across the partially permeable membrane. Where the line crosses zero, the cells and the solution have the same water potential.');
    const S = { c: 0.2 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Sucrose solution (mol/dm³)', 0, 1, 0.05, 0.2, 'c')}<div class="read"></div></div></div>`;
    const cvs = body.querySelector('canvas'), { g, w, h } = cv(cvs, 320), read = body.querySelector('.read'), sh = { c: 0.2 };
    const mc = c => 14 - 40 * c + 12 * c * c;   // % change in mass
    function ui() { out(body, 'c', S.c.toFixed(2)); const m = mc(S.c);
      read.innerHTML = `<span>Change in mass</span><span class="big">${m > 0 ? '+' : ''}${f1(m)}%</span><span>${Math.abs(m) < 1 ? 'Little net movement: the solution has about the same water potential as the cells.' : m > 0 ? 'The solution is more dilute than the cell contents, so water enters the cells by osmosis. They become turgid.' : 'The solution is more concentrated, so water leaves the cells by osmosis. They become flaccid and may plasmolyse.'}</span>`; }
    const L = loop(cvs, (dt, t) => { const c = ease(sh, 'c', S.c, dt); g.clearRect(0, 0, w, h); const pad = { l: 46, r: 22, t: 22, b: 36 }, X = u => pad.l + u * (w - pad.l - pad.r) * 0.62, Y = v => pad.t + (16 - v) / 32 * (h - pad.t - pad.b);
      g.strokeStyle = C.ink2; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X(0), Y(16)); g.lineTo(X(0), Y(-16)); g.moveTo(X(0), Y(0)); g.lineTo(X(1.02), Y(0)); g.stroke(); txt(g, '% mass change', X(0) - 4, Y(16) - 10, C.ink2, 12); txt(g, 'mol/dm³', X(1.02), Y(0) + 16, C.ink2, 12, 'right');
      [-10, 10].forEach(v => txt(g, (v > 0 ? '+' : '') + v, X(0) - 6, Y(v), C.ink3, 11, 'right'));
      g.save(); g.strokeStyle = C.blue; g.lineWidth = 3.2; g.beginPath(); for (let i = 0; i <= 60; i++) { const u = i / 60; i ? g.lineTo(X(u), Y(mc(u))) : g.moveTo(X(u), Y(mc(u))); } g.stroke(); g.restore();
      g.fillStyle = C.gold; g.beginPath(); g.arc(X(c), Y(mc(c)), 6, 0, TAU); g.fill();
      const bx = pad.l + (w - pad.l - pad.r) * 0.82, by = h * 0.5, m = mc(c), s = 34 * (1 + m / 60);
      g.fillStyle = 'rgba(79,134,198,' + (0.08 + c * 0.35) + ')'; g.fillRect(bx - 54, by - 70, 108, 140); g.strokeStyle = C.ink3; g.strokeRect(bx - 54, by - 70, 108, 140);
      g.fillStyle = '#f1e2b0'; g.strokeStyle = '#b8862b'; g.lineWidth = 2; g.fillRect(bx - s / 2, by - s, s, s * 2); g.strokeRect(bx - s / 2, by - s, s, s * 2);
      for (let k = 0; k < 6; k++) { const p = (t * 0.5 + k / 6) % 1, dir = m > 0 ? 1 : -1, x = bx + (dir > 0 ? lerpN(-50, -s / 2, p) : lerpN(-s / 2, -50, p)), y = by - 50 + k * 18; g.fillStyle = 'rgba(79,134,198,.9)'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }
      txt(g, 'potato', bx, by + s + 14, C.ink2, 11.5, 'center'); });
    const lerpN = (a, b, u) => a + (b - a) * u;
    wire(body, S, ui, L); ui();
  };

  /* ---------- 4. surface area to volume ratio ---------- */
  M.sav = function (root) {
    const body = frame(root, 'Surface area to volume ratio', 'As a cube gets bigger, its volume grows faster than its surface area, so the surface area to volume ratio falls. Large organisms need exchange surfaces and transport systems because diffusion alone is too slow.');
    const S = { s: 2 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Side length (cm)', 1, 6, 1, 2, 's')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 300), read = body.querySelector('.read'), sh = { s: 2 };
    function ui() { const s = S.s, sa = 6 * s * s, v = s * s * s; out(body, 's', s + ' cm');
      read.innerHTML = `<span>Surface area : volume</span><span class="big">${f1(sa / v)} : 1</span><span class="eqn">SA = 6 × ${s}² = ${sa} cm² · V = ${s}³ = ${v} cm³</span><span>${s <= 2 ? 'A high ratio: substances can diffuse in and out quickly enough for the whole volume.' : 'A lower ratio: the centre is far from the surface, so diffusion alone would be too slow.'}</span>`; }
    const L = loop(c, (dt, t) => { const s = ease(sh, 's', S.s, dt); g.clearRect(0, 0, w, h); const unit = Math.min(w * 0.08, 30), cx = w * 0.32, cy = h * 0.56, a = s * unit, d = a * 0.45;
      g.lineWidth = 2; g.strokeStyle = C.g; g.fillStyle = 'rgba(79,163,95,.18)'; g.beginPath(); g.rect(cx - a / 2, cy - a / 2, a, a); g.fill(); g.stroke();
      g.fillStyle = 'rgba(79,163,95,.28)'; g.beginPath(); g.moveTo(cx - a / 2, cy - a / 2); g.lineTo(cx - a / 2 + d, cy - a / 2 - d); g.lineTo(cx + a / 2 + d, cy - a / 2 - d); g.lineTo(cx + a / 2, cy - a / 2); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = 'rgba(79,163,95,.36)'; g.beginPath(); g.moveTo(cx + a / 2, cy - a / 2); g.lineTo(cx + a / 2 + d, cy - a / 2 - d); g.lineTo(cx + a / 2 + d, cy + a / 2 - d); g.lineTo(cx + a / 2, cy + a / 2); g.closePath(); g.fill(); g.stroke();
      for (let k = 0; k < 10; k++) { const p = (t * 0.4 + k / 10) % 1, side = k % 4, depth = p * Math.min(a / 2, 40); const x = side === 0 ? cx - a / 2 + depth : side === 1 ? cx + a / 2 - depth : cx - a / 2 + (k / 10) * a, y = side < 2 ? cy - a / 2 + (k / 10) * a : side === 2 ? cy - a / 2 + depth : cy + a / 2 - depth; g.fillStyle = 'rgba(201,154,30,' + (1 - p) + ')'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }
      const bx = w * 0.66, bw = w * 0.28, rows = [1, 2, 3, 4, 5, 6]; rows.forEach((n, i) => { const r = 6 / n, y = h * 0.14 + i * (h * 0.13); txt(g, n + ' cm', bx - 8, y, n === S.s ? C.ink : C.ink3, 12, 'right', n === S.s ? 700 : 500); g.fillStyle = n === S.s ? C.g : 'rgba(79,163,95,.3)'; g.fillRect(bx, y - 7, bw * r / 6, 14); txt(g, f1(r) + ':1', bx + bw * r / 6 + 6, y, C.ink2, 11.5); }); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 5. monohybrid crosses ---------- */
  M.cross = function (root) {
    const body = frame(root, 'Genetic crosses', 'Each parent passes on one allele of the gene. The Punnett square shows every possible combination of gametes; with complete dominance, any offspring with a dominant allele shows the dominant phenotype.');
    const S = { p1: 'Aa', p2: 'Aa' };
    const opts = [['AA', 'AA (homozygous dominant)'], ['Aa', 'Aa (heterozygous)'], ['aa', 'aa (homozygous recessive)']];
    body.innerHTML = `<div class="fig-split"><div class="punnett"></div><div class="ctl"><label><span>Parent 1</span></label>${seg(opts.map(o => [o[0], o[0]]), 'Aa', 'p1')}<label><span>Parent 2</span></label>${seg(opts.map(o => [o[0], o[0]]), 'Aa', 'p2')}<div class="read"></div></div></div>`;
    const grid = body.querySelector('.punnett'), read = body.querySelector('.read');
    const sort = x => x.split('').sort((a, b) => a === 'A' ? -1 : b === 'A' ? 1 : 0).join('');
    function ui() { const g1 = S.p1.split(''), g2 = S.p2.split(''), cells = g1.map(a => g2.map(b => sort(a + b))), flat = cells.flat(), n = k => flat.filter(x => x === k).length, dom = flat.filter(x => x.includes('A')).length;
      grid.innerHTML = `<table class="pq"><tr><th></th>${g2.map(b => `<th>${b}</th>`).join('')}</tr>${g1.map((a, i) => `<tr><th>${a}</th>${cells[i].map(x => `<td class="${x.includes('A') ? 'dom' : 'rec'}">${x}</td>`).join('')}</tr>`).join('')}</table><p class="pq-key"><span class="dom">Dominant phenotype</span><span class="rec">Recessive phenotype</span></p>`;
      read.innerHTML = `<span>Genotype ratio</span><span class="big">${['AA', 'Aa', 'aa'].filter(k => n(k)).map(k => n(k) + ' ' + k).join(' : ')}</span><span><b>Phenotype ratio:</b> ${dom} dominant : ${4 - dom} recessive${dom && dom < 4 ? ` (${dom}:${4 - dom})` : ''}</span><span><b>Chance of a recessive phenotype:</b> ${(4 - dom) * 25}%</span>${S.p1 !== 'Aa' && S.p2 === 'aa' || S.p2 !== 'Aa' && S.p1 === 'aa' ? '<span style="font-size:13px">Crossing with aa is a test cross: it reveals whether the other parent is AA or Aa.</span>' : ''}`; }
    body.addEventListener('click', e => { const b = e.target.closest('[data-seg] button'); if (!b) return; const s = b.parentElement; [...s.children].forEach(c => c.classList.toggle('is-on', c === b)); S[s.dataset.seg] = b.dataset.v; ui(); });
    ui();
  };

  /* ---------- 6. population growth ---------- */
  M.population = function (root) {
    const body = frame(root, 'Population growth', 'In a closed culture, a population shows a lag phase, an exponential (log) phase, a stationary phase where births equal deaths, and a death phase when food runs out or waste builds up.');
    const S = { t: 40, food: 1 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Time', 0, 100, 1, 40, 't')}${seg([[1, 'Normal food supply'], [1.5, 'More food']], 1, 'food')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 300), read = body.querySelector('.read'), sh = { t: 0.4 };
    const K = () => 0.6 * S.food;
    const pop = u => { const k = K(), grow = k / (1 + Math.exp(-14 * (u - 0.3))) * cl(u * 8), die = u > 0.7 ? Math.pow((u - 0.7) / 0.3, 1.6) * k * 0.85 : 0; return Math.max(0.01, Math.min(grow, k) - die); };
    const phase = u => u < 0.15 ? ['Lag', 'Organisms adjust to the new conditions; few divide yet.'] : u < 0.45 ? ['Exponential (log)', 'Plenty of food and space: numbers double at a steady rate.'] : u < 0.7 ? ['Stationary', 'Limiting factors such as food: births equal deaths.'] : ['Death', 'Food runs out and toxic waste builds up: deaths exceed births.'];
    function ui() { const u = S.t / 100, ph = phase(u); out(body, 't', ph[0]); read.innerHTML = `<span>Phase</span><span class="big">${ph[0]}</span><span>${ph[1]}</span>`; }
    const L = loop(c, dt => { const u = ease(sh, 't', S.t / 100, dt), P = plot(g, w, h, 'Time', 'Population');
      [0.15, 0.45, 0.7].forEach(b => { g.save(); g.strokeStyle = C.line; g.setLineDash([3, 5]); g.beginPath(); g.moveTo(P.X(b), P.Y(0)); g.lineTo(P.X(b), P.Y(1)); g.stroke(); g.restore(); });
      [['Lag', 0.075], ['Log', 0.3], ['Stationary', 0.575], ['Death', 0.85]].forEach(([n, x]) => txt(g, n, P.X(x), P.Y(1.0), C.ink3, 12, 'center', 600));
      curve(g, P, pop, C.g); vline(g, P, u, pop(u)); dot(g, P, u, pop(u)); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 7. natural selection: peppered moths ---------- */
  M.selection = function (root) {
    const body = frame(root, 'Natural selection', 'Moths vary in colour. Birds eat the moths they can see, so moths that match the bark survive and breed, passing on their alleles. Over generations the better-camouflaged form becomes more common.');
    const S = { bark: 'dark', gen: 0, dark: 0.1, run: 0 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${seg([['light', 'Pale bark (clean air)'], ['dark', 'Soot-dark bark (polluted)']], 'dark', 'bark')}<button type="button" class="btn small" data-gen>Next generation</button><button type="button" class="chip" data-reset>Start again</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), moths = [];
    const fit = () => S.bark === 'dark' ? [0.45, 0.85] : [0.85, 0.45];   // survival of [pale, dark] moths
    function breed() { const [fp, fd] = fit(), d = S.dark * fd, l = (1 - S.dark) * fp; S.dark = d / (d + l); S.gen++; S.hist.push(S.dark); }
    function reset() { S.gen = 0; S.dark = S.bark === 'dark' ? 0.1 : 0.9; S.hist = [S.dark]; }
    reset();
    function ui() { read.innerHTML = `<span>Generation ${S.gen}</span><span class="big">${Math.round(S.dark * 100)}% dark</span><span>${S.bark === 'dark' ? 'On sooty bark, pale moths stand out and are eaten more often.' : 'On pale bark, dark moths stand out and are eaten more often.'}</span><span style="font-size:13px">This is natural selection: variation, a selection pressure, survival of the better adapted, and the inheritance of their alleles.</span>`; }
    body.addEventListener('click', e => { const b = e.target.closest('[data-seg] button'); if (b) { [...b.parentElement.children].forEach(x => x.classList.toggle('is-on', x === b)); S.bark = b.dataset.v; ui(); return; } if (e.target.closest('[data-gen]')) { breed(); ui(); } if (e.target.closest('[data-reset]')) { reset(); ui(); } });
    for (let i = 0; i < 40; i++) moths.push({ x: Math.random(), y: Math.random(), r: Math.random() });
    const L = loop(c, (dt, t) => { g.clearRect(0, 0, w, h); const tw = w * 0.55;
      g.fillStyle = S.bark === 'dark' ? '#3b3a36' : '#d9d2bf'; g.fillRect(0, 0, tw, h); for (let k = 0; k < 14; k++) { g.strokeStyle = S.bark === 'dark' ? 'rgba(0,0,0,.35)' : 'rgba(120,110,90,.35)'; g.beginPath(); g.moveTo(k * tw / 14, 0); g.bezierCurveTo(k * tw / 14 + 10, h * 0.3, k * tw / 14 - 10, h * 0.6, k * tw / 14 + 5, h); g.stroke(); }
      moths.forEach((m, i) => { const dark = m.r < S.dark, x = 12 + m.x * (tw - 24), y = 12 + m.y * (h - 24); g.fillStyle = dark ? '#2a2723' : '#e6e0cc'; g.strokeStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(x - 5, y, 7, 4, -0.5, 0, TAU); g.ellipse(x + 5, y, 7, 4, 0.5, 0, TAU); g.fill(); g.stroke(); });
      const bx = tw * (0.5 + 0.4 * Math.sin(t * 0.7)), by = h * (0.3 + 0.2 * Math.cos(t * 1.1)); g.fillStyle = '#c05d6f'; g.beginPath(); g.moveTo(bx - 14, by); g.quadraticCurveTo(bx, by - 10 - 6 * Math.sin(t * 8), bx + 14, by); g.quadraticCurveTo(bx, by + 4, bx - 14, by); g.fill();
      const gx = tw + 26, gw = w - gx - 10, gh = h - 60; g.strokeStyle = C.ink2; g.beginPath(); g.moveTo(gx, 20); g.lineTo(gx, 20 + gh); g.lineTo(gx + gw, 20 + gh); g.stroke(); txt(g, '% dark moths', gx, 10, C.ink2, 11.5); txt(g, 'Generation', gx + gw, 20 + gh + 18, C.ink2, 11.5, 'right');
      const n = Math.max(10, S.hist.length); g.strokeStyle = C.g; g.lineWidth = 3; g.beginPath(); S.hist.forEach((v, i) => { const x = gx + i / (n - 1) * gw, y = 20 + gh - v * gh; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.lineWidth = 1;
      S.hist.forEach((v, i) => { g.fillStyle = C.gold; g.beginPath(); g.arc(gx + i / (n - 1) * gw, 20 + gh - v * gh, 3.5, 0, TAU); g.fill(); }); });
    ui();
  };

  /* ---------- 8. exercise and heart rate ---------- */
  M.heart = function (root) {
    const body = frame(root, 'Exercise, heart rate and breathing', 'During exercise, muscles respire faster and need more oxygen and glucose, and must remove more carbon dioxide. Heart rate and breathing rate rise. Afterwards they take time to return to resting levels; a fitter person recovers faster.');
    const S = { ex: 0, fit: 1 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Exercise intensity', 0, 100, 5, 0, 'ex')}${seg([[1, 'Average fitness'], [1.3, 'Very fit']], 1, 'fit')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 300), read = body.querySelector('.read'), sh = { hr: 70, br: 14 }, trace = [];
    const target = () => ({ hr: (70 / S.fit) + S.ex * 1.15 / S.fit, br: 14 + S.ex * 0.3 / S.fit });
    function ui() { out(body, 'ex', S.ex ? S.ex + '%' : 'resting'); const tg = target(); read.innerHTML = `<span>Heart rate</span><span class="big">${f0(tg.hr)} bpm</span><span><b>Breathing rate:</b> ${f0(tg.br)} breaths per minute</span><span>${S.ex > 60 ? 'Hard exercise: some respiration is anaerobic, producing lactic acid and an oxygen debt.' : S.ex ? 'More oxygen and glucose are delivered to the muscles, and carbon dioxide is removed faster.' : 'At rest. Move the slider to start exercising.'}</span>`; }
    const L = loop(c, (dt, t) => { const tg = target(); sh.hr += (tg.hr - sh.hr) * cl(dt * 0.8 * S.fit); sh.br += (tg.br - sh.br) * cl(dt * 0.8 * S.fit); const ph = (t * sh.hr / 60) % 1, beat = ph < 0.08 ? Math.sin(ph / 0.08 * Math.PI) : ph > 0.1 && ph < 0.14 ? -0.25 * Math.sin((ph - 0.1) / 0.04 * Math.PI) : 0; trace.push(beat); if (trace.length > 240) trace.shift();
      g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(214,69,69,.12)'; for (let x = 0; x < w; x += 20) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h * 0.55); g.stroke(); }
      g.strokeStyle = C.red; g.lineWidth = 2.4; g.beginPath(); trace.forEach((v, i) => { const x = i / 240 * w, y = h * 0.3 - v * h * 0.2; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.lineWidth = 1;
      const hx = w * 0.82, hy = h * 0.3, sc = 1 + beat * 0.12; g.fillStyle = '#d64545'; g.beginPath(); g.moveTo(hx, hy + 18 * sc); g.bezierCurveTo(hx - 34 * sc, hy - 6 * sc, hx - 14 * sc, hy - 28 * sc, hx, hy - 12 * sc); g.bezierCurveTo(hx + 14 * sc, hy - 28 * sc, hx + 34 * sc, hy - 6 * sc, hx, hy + 18 * sc); g.fill();
      const lung = 1 + 0.15 * Math.sin(t * sh.br / 60 * TAU); g.fillStyle = 'rgba(232,135,90,.35)'; g.strokeStyle = C.p; [-1, 1].forEach(sd => { g.beginPath(); g.ellipse(w * 0.5 + sd * 34, h * 0.78, 26 * lung, 36 * lung, 0, 0, TAU); g.fill(); g.stroke(); }); txt(g, 'lungs', w * 0.5, h * 0.97, C.ink3, 11, 'center');
      txt(g, f0(sh.hr) + ' bpm', w * 0.82, h * 0.55, C.red, 16, 'center', 700); txt(g, f0(sh.br) + ' /min', w * 0.5, h * 0.6, C.p, 14, 'center', 700); });
    wire(body, S, ui, L); ui();
  };

  /* ---------- 9. energy through a food chain ---------- */
  M.energy = function (root) {
    const body = frame(root, 'Energy through a food chain', 'Only a small fraction of the energy at one trophic level is passed to the next. The rest is lost, mostly as heat from respiration, and in undigested material and excretion. That is why food chains rarely have more than four or five levels.');
    const S = { eff: 10, sun: 10000 };
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${slider('Energy transferred to the next level', 5, 20, 1, 10, 'eff')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read'), sh = { e: 10 };
    const LV = ['Producer', 'Primary consumer', 'Secondary consumer', 'Tertiary consumer'];
    const vals = e => LV.map((n, i) => S.sun * Math.pow(e / 100, i));
    function ui() { out(body, 'eff', S.eff + '%'); const v = vals(S.eff); read.innerHTML = `<span>Energy reaching the top</span><span class="big">${f0(v[3])} kJ</span><span>from ${f0(v[0]).toLocaleString('en-GB')} kJ in the producers</span><span class="eqn">Efficiency = energy passed on ÷ energy received × 100</span>`; }
    const L = loop(c, (dt, t) => { const e = ease(sh, 'e', S.eff, dt), v = vals(e); g.clearRect(0, 0, w, h); const mx = Math.log10(v[0]);
      v.forEach((x, i) => { const bw = Math.max(18, (Math.log10(Math.max(1, x)) / mx) * w * 0.72), y = h - 40 - i * (h - 60) / 4, bh = (h - 70) / 4 - 6; g.fillStyle = ['#4fa35f', '#9bd18a', '#e8875a', '#d64545'][i]; g.fillRect(w / 2 - bw / 2, y - bh, bw, bh); txt(g, LV[i], w / 2, y - bh / 2, '#fff', 12.5, 'center', 600); txt(g, f0(x).toLocaleString('en-GB') + ' kJ', w / 2 + bw / 2 + 8, y - bh / 2, C.ink2, 12, 'left', 600);
        if (i < 3) { const p = (t * 0.5 + i * 0.3) % 1; g.fillStyle = `rgba(214,69,69,${0.7 * (1 - p)})`; txt(g, 'heat', w / 2 - bw / 2 - 30 - p * 20, y - bh / 2 - p * 14, `rgba(214,69,69,${1 - p})`, 11.5, 'center', 700); } });
      txt(g, 'Pyramid of energy (bar widths on a log scale)', w / 2, h - 12, C.ink3, 11.5, 'center'); });
    wire(body, S, ui, L); ui();
  };

  window.Models = {
    names: { enzyme: 'Enzyme activity', photo: 'Limiting factors in photosynthesis', osmosis: 'Osmosis in potato tissue', sav: 'Surface area to volume ratio', cross: 'Genetic crosses', population: 'Population growth', selection: 'Natural selection', heart: 'Exercise, heart rate and breathing', energy: 'Energy through a food chain' },
    mount(name, el) { try { M[name](el); } catch (e) { el.remove(); console.error('model ' + name, e); } },
    clear() { kills.forEach(k => { try { k(); } catch (e) { } }); kills.clear(); },
  };
})();
