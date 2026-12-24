/* Fresh Biology Lab: the Cambridge IGCSE Biology 0610 practicals as interactive investigations. Each one has the
   aim, a variables sort, the method, animated apparatus you control, a results table you fill by taking readings
   (with repeats and a mean), a graph drawn from your own results, and conclusion and evaluation questions.
   Results are simulated with realistic random variation: they show the pattern, they are not real measurements. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, kills = new Set();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
  const noise = (sd = 1) => { let u = 0, v = 0; while (!u) u = Math.random(); v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v) * sd; };
  const round = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
  const C = { ink: '#0f2a2a', ink2: '#355654', ink3: '#6b8a87', teal: '#127a6b', mint: '#8ff0d0', coral: '#e0664f', gold: '#c98a12', blue: '#4f86c6', glass: 'rgba(170,210,220,.35)', line: 'rgba(15,42,42,.14)', water: 'rgba(120,190,220,.35)' };
  function cv(canvas, h) { const dpr = Math.min(devicePixelRatio || 1, 2), w = Math.max(280, canvas.clientWidth || canvas.parentElement.clientWidth || 600); canvas.style.height = h + 'px'; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); const g = canvas.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { g, w, h }; }
  function anim(canvas, step) { let raf = 0, last = performance.now(), dead = false; const still = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; const tick = t => { if (dead) return; const dt = Math.min(0.05, (t - last) / 1000); last = t; step(dt, t / 1000); raf = requestAnimationFrame(tick); }; if (still) step(1, 0); else raf = requestAnimationFrame(tick); const kill = () => { dead = true; cancelAnimationFrame(raf); }; kills.add(kill); return { poke: () => { if (still) step(1, performance.now() / 1000); } }; }
  function txt(g, s, x, y, col = C.ink, px = 13, al = 'left', w = 500) { px = Math.max(12, px); g.fillStyle = col; g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(s, x, y); }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function tube(g, x, y, w, h, fill, level = 0.6) { g.save(); g.fillStyle = fill; g.beginPath(); g.moveTo(x, y + h * (1 - level)); g.lineTo(x, y + h - w / 2); g.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); g.lineTo(x + w, y + h * (1 - level)); g.closePath(); g.fill(); g.strokeStyle = C.ink2; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + h - w / 2); g.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); g.lineTo(x + w, y); g.stroke(); g.restore(); }

  /* ---------- the investigations ---------- */
  const LIST = [];

  // 1. food tests
  LIST.push({
    id: 'food-tests', title: 'Food tests', topic: 't04', ref: '4.1', paper: 'Papers 5 and 6',
    aim: 'Find out which nutrients are present in different foods using the standard food tests.',
    vars: { iv: 'The food being tested', dv: 'The colour at the end of the test', cv: ['Volume of food solution', 'Volume of reagent', 'Temperature of the water bath for Benedict’s'] },
    method: ['Grind the food with water and filter it to make a solution.', 'Starch: add a few drops of iodine solution. Blue-black means starch is present.', 'Reducing sugar: add Benedict’s solution and heat in a water bath at about 80 °C. Green, yellow, orange then brick-red means increasing amounts of reducing sugar.', 'Protein: add biuret solution. Purple (lilac) means protein is present.', 'Fats and oils: shake with ethanol, then pour into water. A cloudy white emulsion means fat is present.', 'Vitamin C: add the food solution drop by drop to DCPIP. Blue to colourless means vitamin C is present.'],
    cols: ['Food', 'Test', 'Final colour', 'Result'], graph: null,
    questions: [['Benedict’s solution turns brick-red with a food. What does this show?', ['A large amount of reducing sugar', 'Protein is present', 'Starch is present', 'No reducing sugar'], 0, 'Brick-red is the strongest positive result for reducing sugar.'], ['Why must the Benedict’s test be heated?', ['The reaction only happens when heated', 'To kill bacteria', 'To dissolve the food', 'To stop the colour changing'], 0, 'Benedict’s reagent needs heating (about 80 °C) to react with reducing sugars.']],
    evaluate: ['Colour is judged by eye, so it is subjective: compare against a colour chart or a control tube.', 'Benedict’s is only semi-quantitative; a colorimeter would give a number.', 'Use a control tube with water instead of food to compare colours.'],
    build(stage, record) {
      const FOODS = { Potato: { starch: 1, sugar: 0.1, protein: 0.1, fat: 0, vitc: 0.2 }, Apple: { starch: 0, sugar: 0.7, protein: 0, fat: 0, vitc: 0.4 }, 'Egg white': { starch: 0, sugar: 0, protein: 1, fat: 0, vitc: 0 }, 'Olive oil': { starch: 0, sugar: 0, protein: 0, fat: 1, vitc: 0 }, 'Orange juice': { starch: 0, sugar: 0.9, protein: 0.05, fat: 0, vitc: 1 }, Milk: { starch: 0, sugar: 0.5, protein: 0.8, fat: 0.6, vitc: 0.05 }, Water: { starch: 0, sugar: 0, protein: 0, fat: 0, vitc: 0 } };
      const TESTS = { starch: ['Iodine', '#c98a12', '#1b1a3a', 'blue-black', 'orange-brown'], sugar: ['Benedict’s (heated)', '#3b78d8', '#b8401f', 'brick-red', 'blue'], protein: ['Biuret', '#7fb2e8', '#8a4fc4', 'purple', 'blue'], fat: ['Ethanol emulsion', 'rgba(230,240,245,.7)', '#f4f4ee', 'cloudy white', 'clear'], vitc: ['DCPIP', '#2f5fc0', 'rgba(230,240,245,.5)', 'colourless', 'blue'] };
      const S = { food: 'Potato', test: 'starch', p: 1 };
      stage.innerHTML = `<div class="lab-split"><canvas></canvas><div class="ctl"><label><span>Food</span><select data-k="food" class="pr-select">${Object.keys(FOODS).map(f => `<option>${f}</option>`).join('')}</select></label><label><span>Test</span><select data-k="test" class="pr-select">${Object.entries(TESTS).map(([k, t]) => `<option value="${k}">${t[0]}</option>`).join('')}</select></label><button type="button" class="btn small" data-run>Do the test</button><div class="read"></div></div></div>`;
      const c = stage.querySelector('canvas'), { g, w, h } = cv(c, 300), read = stage.querySelector('.read');
      const mix = (a, b, u) => { const p = x => x.startsWith('#') ? [parseInt(x.slice(1, 3), 16), parseInt(x.slice(3, 5), 16), parseInt(x.slice(5, 7), 16), 1] : x.match(/[\d.]+/g).map(Number); const A = p(a), B = p(b); return `rgba(${A.map((v, i) => i < 3 ? Math.round(lerp(v, B[i], u)) : lerp(A[3] ?? 1, B[3] ?? 1, u)).join(',')})`; };
      const result = () => { const amt = FOODS[S.food][S.test], T = TESTS[S.test]; if (S.test === 'sugar') return amt > 0.6 ? ['brick-red', 'Large amount of reducing sugar'] : amt > 0.3 ? ['orange', 'Some reducing sugar'] : amt > 0.05 ? ['green', 'Trace of reducing sugar'] : ['blue', 'No reducing sugar']; return amt > 0.15 ? [T[3], 'Positive'] : [T[4], 'Negative']; };
      stage.addEventListener('change', e => { const k = e.target.dataset.k; if (k) { S[k] = e.target.value; S.p = 0; read.innerHTML = ''; } });
      stage.addEventListener('click', e => { if (!e.target.closest('[data-run]')) return; S.p = 0.001; });
      anim(c, (dt, t) => {
        if (S.p > 0 && S.p < 1) S.p = Math.min(1, S.p + dt * 0.5);
        if (S.p >= 1 && !S.done) { S.done = true; const [col, res] = result(); read.innerHTML = `<span>Result</span><span class="big">${esc(col)}</span><span>${esc(res)}</span>`; record([S.food, TESTS[S.test][0], col, res]); }
        if (S.p < 1) S.done = false;
        g.clearRect(0, 0, w, h); const T = TESTS[S.test], amt = FOODS[S.food][S.test], u = cl(S.p * 1.2);
        if (S.test === 'sugar') { g.fillStyle = 'rgba(79,134,198,.18)'; rrect(g, w * 0.32, h * 0.5, w * 0.36, h * 0.4, 10); g.fill(); g.strokeStyle = C.ink3; g.stroke(); txt(g, 'Water bath ~80 °C', w * 0.5, h * 0.93, C.ink3, 12, 'center'); for (let k = 0; k < 6; k++) { const p = (t * 0.6 + k / 6) % 1; g.fillStyle = `rgba(255,255,255,${0.6 * (1 - p)})`; g.beginPath(); g.arc(w * (0.36 + k * 0.05), h * (0.88 - p * 0.35), 3, 0, TAU); g.fill(); } }
        const sugarCol = amt > 0.6 ? '#b8401f' : amt > 0.3 ? '#e08a2c' : amt > 0.05 ? '#7aa84a' : T[1];
        const end = S.test === 'sugar' ? sugarCol : amt > 0.15 ? T[2] : T[1];
        tube(g, w * 0.5 - 22, h * 0.12, 44, h * 0.66, S.p ? mix(T[1], end, u) : 'rgba(240,235,215,.8)', 0.55);
        if (S.p > 0 && S.p < 0.5) { const dy = (t * 3) % 1; g.fillStyle = T[1]; g.beginPath(); g.arc(w * 0.5, h * 0.06 + dy * h * 0.2, 4, 0, TAU); g.fill(); }
        txt(g, S.food, w * 0.5, h * 0.06, C.ink, 14, 'center', 600); txt(g, T[0], w * 0.5 + 40, h * 0.3, C.ink3, 12);
      });
    },
  });

  // 2. osmosis in potato
  LIST.push({
    id: 'osmosis-potato', title: 'Osmosis in potato tissue', topic: 't03', ref: '3.2', paper: 'Papers 5 and 6',
    aim: 'Find out how the concentration of a sucrose solution affects the change in mass of potato cylinders, and estimate the concentration of the potato cell contents.',
    vars: { iv: 'Concentration of sucrose solution', dv: 'Percentage change in mass of the potato cylinder', cv: ['Size and surface area of each cylinder', 'Time in the solution', 'Temperature', 'Same potato'] },
    method: ['Cut equal-sized potato cylinders with a cork borer and blot them dry.', 'Weigh each cylinder and record its starting mass.', 'Put one cylinder in each sucrose solution (0.0 to 1.0 mol/dm³) for 30 minutes.', 'Remove, blot dry with paper towel and reweigh.', 'Calculate the percentage change in mass. Repeat and find the mean.'],
    cols: ['Sucrose (mol/dm³)', 'Start mass (g)', 'End mass (g)', '% change'], graph: { x: 0, y: 3, xl: 'Sucrose concentration (mol/dm³)', yl: '% change in mass', zero: true },
    questions: [['Where the line crosses 0% change, what does this tell you?', ['The solution has the same water potential as the cells', 'The cells are dead', 'All the water has left', 'The cells are fully turgid'], 0, 'No net movement of water means the water potential is equal inside and outside.'], ['Why calculate percentage change instead of change in mass?', ['The cylinders start with different masses', 'It is easier to read', 'Mass cannot be measured', 'It removes all errors'], 0, 'Percentage change lets you compare cylinders that started at slightly different masses.']],
    evaluate: ['Blotting the cylinders dry is hard to do the same way every time: blot each for the same time.', 'Water evaporates from the cylinders while weighing: weigh quickly.', 'Repeat each concentration and calculate a mean to reduce the effect of random errors.'],
    build(stage, record) {
      const S = { c: 0.2, p: 0, start: 2 };
      stage.innerHTML = `<div class="lab-split"><canvas></canvas><div class="ctl"><label><span>Sucrose solution <b data-out></b></span><input type="range" min="0" max="1" step="0.2" value="0.2" data-k="c"></label><button type="button" class="btn small" data-run>Leave for 30 minutes, then weigh</button><div class="read"><span>Each run uses a fresh cylinder. Repeat each concentration for a fair mean.</span></div></div></div>`;
      const c = stage.querySelector('canvas'), { g, w, h } = cv(c, 300), read = stage.querySelector('.read'), out = stage.querySelector('[data-out]');
      const change = x => 14 - 40 * x + 12 * x * x;
      const setOut = () => out.textContent = S.c.toFixed(1) + ' mol/dm³'; setOut();
      stage.addEventListener('input', e => { if (e.target.dataset.k) { S.c = +e.target.value; S.p = 0; setOut(); } });
      stage.addEventListener('click', e => { if (!e.target.closest('[data-run]') || (S.p > 0 && S.p < 1)) return; S.start = round(1.8 + Math.random() * 0.4, 2); S.p = 0.001; });
      anim(c, (dt, t) => {
        if (S.p > 0 && S.p < 1) { S.p = Math.min(1, S.p + dt * 0.4); if (S.p >= 1) { const pc = change(S.c) + noise(1.2), end = round(S.start * (1 + pc / 100), 2), real = round((end - S.start) / S.start * 100, 1); read.innerHTML = `<span>Change in mass</span><span class="big">${real > 0 ? '+' : ''}${real}%</span><span>${S.start} g → ${end} g</span>`; S.m = end; record([S.c.toFixed(1), S.start.toFixed(2), end.toFixed(2), real]); } }
        g.clearRect(0, 0, w, h); const bx = w < 420 ? 12 : w * 0.18, bw = w < 420 ? 126 : w * 0.36, by = h * 0.18, bh = h * 0.7;
        g.fillStyle = `rgba(79,134,198,${0.1 + S.c * 0.35})`; rrect(g, bx, by + bh * 0.2, bw, bh * 0.8, 10); g.fill(); g.strokeStyle = C.ink2; g.lineWidth = 2; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx, by + bh); g.lineTo(bx + bw, by + bh); g.lineTo(bx + bw, by); g.stroke();
        const k = S.p > 0 ? cl(S.p) : 0, scale = 1 + change(S.c) / 60 * k, pw = 26 * scale, ph = 80 * scale;
        g.fillStyle = '#f1e2b0'; g.strokeStyle = '#b8862b'; g.fillRect(bx + bw / 2 - pw / 2, by + bh * 0.55 - ph / 2, pw, ph); g.strokeRect(bx + bw / 2 - pw / 2, by + bh * 0.55 - ph / 2, pw, ph);
        if (S.p > 0 && S.p < 1) for (let i = 0; i < 8; i++) { const p = (t * 0.6 + i / 8) % 1, inw = change(S.c) > 0, x = bx + bw / 2 + (inw ? lerp(-60, -pw / 2, p) : lerp(-pw / 2, -60, p)), y = by + bh * 0.35 + i * 10; g.fillStyle = 'rgba(79,134,198,.9)'; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); }
        txt(g, S.c.toFixed(1) + ' mol/dm³ sucrose', bx + bw / 2, by - 8, C.ink, 13, 'center', 600);
        const sx = w < 420 ? w - 76 : w * 0.72, sy = h * 0.72; g.fillStyle = '#e8eef0'; rrect(g, sx - 70, sy - 10, 140, 50, 8); g.fill(); g.strokeStyle = C.ink3; g.stroke(); g.fillStyle = '#0f2a2a'; rrect(g, sx - 46, sy, 92, 26, 4); g.fill();
        const m = S.p >= 1 ? S.m : S.start; txt(g, (S.p > 0 ? m : 0).toFixed(2) + ' g', sx, sy + 13, '#8ff0d0', 15, 'center', 600); txt(g, 'Balance', sx, sy + 52, C.ink3, 12, 'center');
        if (S.p > 0 && S.p < 1) txt(g, `${Math.round(S.p * 30)} min`, w * 0.72, h * 0.25, C.teal, 22, 'center', 600);
      });
    },
  });

  // 3. amylase and temperature
  LIST.push({
    id: 'amylase-temperature', title: 'Amylase and temperature', topic: 't05', ref: '5.1', paper: 'Papers 5 and 6',
    aim: 'Investigate how temperature affects the time taken for amylase to break down starch.',
    vars: { iv: 'Temperature of the water bath', dv: 'Time until iodine stays orange-brown (no starch left)', cv: ['Volume and concentration of amylase', 'Volume and concentration of starch', 'pH (use a buffer)'] },
    method: ['Put a drop of iodine solution in each well of a spotting tile.', 'Put the starch and the amylase in separate tubes in a water bath at the chosen temperature for 5 minutes.', 'Mix them and start the stopwatch.', 'Every 30 seconds, put a drop of the mixture onto a fresh iodine drop.', 'Stop when the iodine stays orange-brown: all the starch has been digested. Record the time. Rate = 1000 ÷ time.'],
    cols: ['Temperature (°C)', 'Time (s)', 'Rate (1000/time)'], graph: { x: 0, y: 2, xl: 'Temperature (°C)', yl: 'Rate (1000/time, s⁻¹)' },
    questions: [['Why is a buffer added?', ['To keep the pH constant, a control variable', 'To speed up the reaction', 'To stop the reaction', 'To change the colour'], 0, 'pH also affects enzymes, so it must stay the same.'], ['At 70 °C the starch was never digested. Why?', ['The amylase was denatured', 'There was too much starch', 'Iodine stops amylase', 'The enzyme was saturated'], 0, 'High temperature changes the shape of the active site, so starch cannot bind.']],
    evaluate: ['Testing only every 30 s means the end point could be up to 30 s out: test more often.', 'Judging the colour change is subjective: compare with a reference drop.', 'The mixture may not be at the bath temperature straight away: equilibrate for 5 minutes first.'],
    build(stage, record) {
      const S = { T: 35, p: 0, wells: 0, end: 0 };
      stage.innerHTML = `<div class="lab-split"><canvas></canvas><div class="ctl"><label><span>Water bath <b data-out></b></span><input type="range" min="10" max="70" step="10" value="30" data-k="T"></label><button type="button" class="btn small" data-run>Mix and start the stopwatch</button><div class="read"><span>Each well is tested 30 s after the last.</span></div></div></div>`;
      S.T = 30;
      const c = stage.querySelector('canvas'), { g, w, h } = cv(c, 300), read = stage.querySelector('.read'), out = stage.querySelector('[data-out]');
      const time = T => { if (T >= 70) return Infinity; const r = T <= 40 ? 0.15 + 0.85 * Math.pow((T - 5) / 35, 1.6) : Math.max(0.04, 1 - Math.pow((T - 40) / 28, 2)); return Math.max(30, Math.round((60 / r + noise(15)) / 30) * 30); };
      const setOut = () => out.textContent = S.T + ' °C'; setOut();
      stage.addEventListener('input', e => { if (e.target.dataset.k) { S.T = +e.target.value; S.p = 0; S.wells = 0; setOut(); } });
      stage.addEventListener('click', e => { if (!e.target.closest('[data-run]') || (S.p > 0 && S.p < 1)) return; S.end = time(S.T); S.p = 0.001; S.wells = 0; S.clock = 0; });
      anim(c, (dt, t) => {
        if (S.p > 0 && S.p < 1) { S.clock += dt * 90; const lim = Math.min(S.end, 600); S.wells = Math.min(12, Math.floor(S.clock / 30)); if (S.clock >= lim) { S.p = 1; const tt = S.end === Infinity ? null : S.end; read.innerHTML = tt ? `<span>Starch all digested after</span><span class="big">${tt} s</span><span>Rate = 1000 ÷ ${tt} = ${round(1000 / tt, 1)}</span>` : '<span>Starch never digested</span><span class="big">over 600 s</span><span>The amylase has been denatured.</span>'; record([S.T, tt ? tt : '> 600', tt ? round(1000 / tt, 1) : 0]); } }
        g.clearRect(0, 0, w, h); const cols = 6, cw = Math.min(56, w * 0.11), x0 = w * 0.5 - cols * cw / 2, y0 = h * 0.2, rh = cw + 8;
        g.fillStyle = '#f7f7f2'; rrect(g, x0 - 14, y0 - 14, cols * cw + 28, 2 * rh + 28, 14); g.fill(); g.strokeStyle = C.line; g.stroke();
        for (let i = 0; i < 12; i++) { const cx = x0 + (i % cols + 0.5) * cw, cy = y0 + Math.floor(i / cols) * rh + cw * 0.5; const tested = S.p > 0 && i < S.wells, starchLeft = tested && (i + 1) * 30 < Math.min(S.end, 600); g.fillStyle = !tested ? '#c98a12' : starchLeft ? '#1b1a3a' : '#c98a12'; g.beginPath(); g.arc(cx, cy, cw * 0.32, 0, TAU); g.fill(); txt(g, ((i + 1) * 30) + 's', cx, cy + cw * 0.32 + 10, C.ink3, 12, 'center'); }
        txt(g, 'Blue-black = starch still present', w * 0.5, y0 + 2 * rh + 32, C.ink2, 13, 'center'); txt(g, 'Orange-brown = all digested', w * 0.5, y0 + 2 * rh + 50, C.ink2, 13, 'center');
        const clock = S.p > 0 ? Math.min(S.clock || 0, 600) : 0; txt(g, `⏱ ${Math.floor(clock)} s`, w * 0.5, h * 0.08, C.teal, 18, 'center', 600);
      });
    },
  });

  // 4. light intensity and photosynthesis
  LIST.push({
    id: 'pondweed-light', title: 'Light intensity and photosynthesis', topic: 't06', ref: '6.1', paper: 'Papers 5 and 6',
    aim: 'Investigate how light intensity affects the rate of photosynthesis in pondweed, by counting the bubbles of oxygen.',
    vars: { iv: 'Distance of the lamp from the pondweed (light intensity)', dv: 'Number of bubbles released per minute', cv: ['Temperature (use a heat shield of water)', 'Carbon dioxide (add the same sodium hydrogencarbonate)', 'Same piece of pondweed'] },
    method: ['Place pondweed, cut end up, in a boiling tube of water with sodium hydrogencarbonate.', 'Put a beaker of water between the lamp and the tube to absorb heat.', 'Place the lamp at a measured distance and wait 2 minutes for the plant to adjust.', 'Count the bubbles released in one minute. Repeat three times.', 'Move the lamp and repeat at each distance.'],
    cols: ['Distance (cm)', 'Bubbles per minute'], graph: { x: 0, y: 1, xl: 'Distance of lamp (cm)', yl: 'Bubbles per minute' },
    questions: [['Why does the rate fall as the lamp moves away?', ['Light intensity falls, so less light energy for photosynthesis', 'The water cools down', 'Carbon dioxide runs out', 'The pondweed dies'], 0, 'Light intensity falls with distance (inverse square law), so light limits the rate.'], ['Why is counting bubbles not a very accurate measure?', ['Bubbles vary in size', 'Bubbles are always the same size', 'Oxygen is not produced', 'Counting is too slow'], 0, 'Bubble sizes vary; collecting the gas in a gas syringe and measuring the volume is more accurate.']],
    evaluate: ['Bubbles are different sizes: measure the volume of gas with a gas syringe instead.', 'The lamp also heats the water: use a heat shield, or an LED lamp.', 'Background light in the room changes: do it in a darkened room.'],
    build(stage, record) {
      const S = { d: 20, p: 0, count: 0 };
      stage.innerHTML = `<div class="lab-split"><canvas></canvas><div class="ctl"><label><span>Lamp distance <b data-out></b></span><input type="range" min="10" max="50" step="10" value="20" data-k="d"></label><button type="button" class="btn small" data-run>Count bubbles for 1 minute</button><div class="read"><span>Light intensity ∝ 1 / distance².</span></div></div></div>`;
      const c = stage.querySelector('canvas'), { g, w, h } = cv(c, 300), read = stage.querySelector('.read'), out = stage.querySelector('[data-out]');
      const rate = d => 60 * (1 - Math.exp(-(400 / (d * d)) * 1.6));
      const B = []; const setOut = () => out.textContent = S.d + ' cm'; setOut();
      stage.addEventListener('input', e => { if (e.target.dataset.k && !(S.p > 0 && S.p < 1)) { S.d = +e.target.value; setOut(); } else if (e.target.dataset.k) e.target.value = S.d; });
      stage.addEventListener('click', e => { if (!e.target.closest('[data-run]') || (S.p > 0 && S.p < 1)) return; S.p = 0.001; S.count = 0; S.dRun = S.d; S.target = Math.max(0, Math.round(rate(S.d) + noise(2))); });
      let acc = 0;
      anim(c, (dt, t) => {
        const r = rate(S.d) / 60; acc += dt * r * 4; while (acc > 1) { acc -= 1; B.push({ y: 0, x: (Math.random() - 0.5) * 6, s: 2 + Math.random() * 3 }); }
        if (S.p > 0 && S.p < 1) { S.p = Math.min(1, S.p + dt / 6); S.count = Math.round(S.target * S.p); if (S.p >= 1) { read.innerHTML = `<span>Bubbles in one minute</span><span class="big">${S.target}</span><span>Lamp at ${S.dRun} cm</span>`; record([S.dRun, S.target]); } }
        g.clearRect(0, 0, w, h); const tx = w * 0.62, ty = h * 0.1, th = h * 0.78;
        const lx = tx - 78 - S.d * Math.min(w * 0.008, (tx - 104) / 50); g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(lx, h * 0.45, 18, 0, TAU); g.fill(); g.strokeStyle = C.ink2; g.stroke(); const grd = g.createRadialGradient(lx, h * 0.45, 5, lx, h * 0.45, 140); grd.addColorStop(0, `rgba(255,220,120,${0.45 * 400 / (S.d * S.d)})`); grd.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = grd; g.beginPath(); g.arc(lx, h * 0.45, 140, 0, TAU); g.fill();
        txt(g, 'Lamp', lx, h * 0.45 + 30, C.ink2, 12, 'center'); g.strokeStyle = C.ink3; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(lx, h * 0.9); g.lineTo(tx, h * 0.9); g.stroke(); g.setLineDash([]); txt(g, S.d + ' cm', (lx + tx) / 2, h * 0.95, C.ink3, 12, 'center');
        g.fillStyle = 'rgba(120,190,220,.25)'; g.fillRect(tx - 70, ty + th * 0.3, 40, th * 0.6); txt(g, 'heat shield', tx - 50, ty + th * 0.25, C.ink3, 10, 'center');
        tube(g, tx, ty, 38, th, C.water, 0.9);
        g.strokeStyle = '#2f8a4a'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 5; k++) { g.moveTo(tx + 19, ty + th * 0.92); g.quadraticCurveTo(tx + 19 + (k - 2) * 8, ty + th * 0.7, tx + 19 + (k - 2) * 5, ty + th * 0.45); } g.stroke(); g.lineWidth = 1;
        for (const b of B) { b.y += dt * 60; g.strokeStyle = 'rgba(255,255,255,.95)'; g.fillStyle = 'rgba(200,235,250,.6)'; g.beginPath(); g.arc(tx + 19 + b.x, ty + th * 0.45 - b.y, b.s, 0, TAU); g.fill(); g.stroke(); }
        while (B.length && B[0].y > th * 0.35) B.shift();
        if (S.p > 0) { const qx = w < 420 ? w * 0.2 : w * 0.85; txt(g, `Count: ${S.count}`, qx, h * 0.1, C.teal, w < 420 ? 17 : 20, 'center', 600); txt(g, `${Math.round(S.p * 60)} s`, qx, h * 0.19, C.ink3, 13, 'center'); }
      });
    },
  });

  // 5. transpiration with a potometer
  LIST.push({
    id: 'potometer', title: 'Transpiration with a potometer', topic: 't08', ref: '8.2', paper: 'Papers 5 and 6',
    aim: 'Investigate how environmental conditions affect the rate of water uptake by a leafy shoot, measured with a potometer.',
    vars: { iv: 'The condition around the shoot (air movement, temperature, humidity or light)', dv: 'Distance the air bubble moves in 5 minutes', cv: ['Same leafy shoot', 'The other conditions kept the same', 'Same time for each reading'] },
    method: ['Cut a leafy shoot under water so no air enters the xylem.', 'Fit it into the potometer under water and seal the joints with petroleum jelly.', 'Introduce an air bubble into the capillary tube.', 'Measure how far the bubble moves in 5 minutes.', 'Reset the bubble with the reservoir and repeat in each condition.'],
    cols: ['Condition', 'Distance in 5 min (mm)', 'Rate (mm/min)'], graph: { x: 0, y: 2, bar: true, xl: 'Condition', yl: 'Rate of water uptake (mm/min)' },
    questions: [['Why does a fan increase the rate of transpiration?', ['It removes water vapour near the leaf, keeping the concentration gradient steep', 'It cools the leaf', 'It closes the stomata', 'It adds water to the leaf'], 0, 'Moving air blows away humid air, so water vapour diffuses out of the stomata faster.'], ['A potometer actually measures water uptake. Why is this not exactly transpiration?', ['Some water is used in photosynthesis and to keep cells turgid', 'Water cannot enter the shoot', 'The bubble moves backwards', 'Xylem stores all the water'], 0, 'Most of the water taken up is transpired, but a little is used by the plant.']],
    evaluate: ['Air leaks at the joints make the bubble move too fast: seal all joints under water.', 'Leaves differ in surface area: use the same shoot, or measure the leaf area.', 'Wait for the shoot to adjust to each new condition before timing.'],
    build(stage, record) {
      const COND = { 'Still air': 1, 'Fan (moving air)': 2.1, 'Warm (30 °C)': 1.7, 'Humid (bag over shoot)': 0.45, 'Dark': 0.35, 'Bright light': 1.4 };
      const S = { c: 'Still air', p: 0, pos: 0.08 };
      stage.innerHTML = `<div class="lab-split"><canvas></canvas><div class="ctl"><label><span>Condition</span><select data-k="c" class="pr-select">${Object.keys(COND).map(k => `<option>${k}</option>`).join('')}</select></label><button type="button" class="btn small" data-run>Time the bubble for 5 minutes</button><div class="read"><span>Reset the bubble between readings.</span></div></div></div>`;
      const c = stage.querySelector('canvas'), { g, w, h } = cv(c, 300), read = stage.querySelector('.read');
      stage.addEventListener('change', e => { if (e.target.dataset.k) { S.c = e.target.value; S.p = 0; S.pos = 0.08; } });
      stage.addEventListener('click', e => { if (!e.target.closest('[data-run]') || (S.p > 0 && S.p < 1)) return; S.p = 0.001; S.pos = 0.08; S.dist = Math.max(1, Math.round(COND[S.c] * 22 + noise(1.5))); });
      anim(c, (dt, t) => {
        if (S.p > 0 && S.p < 1) { S.p = Math.min(1, S.p + dt / 5); S.pos = 0.08 + S.p * S.dist / 60; if (S.p >= 1) { read.innerHTML = `<span>Bubble moved</span><span class="big">${S.dist} mm</span><span>Rate = ${S.dist} ÷ 5 = ${round(S.dist / 5, 1)} mm/min</span>`; record([S.c, S.dist, round(S.dist / 5, 1)]); } }
        g.clearRect(0, 0, w, h); const y = h * 0.72, x0 = w * 0.06, x1 = w * 0.78;
        g.strokeStyle = C.ink2; g.lineWidth = 2; g.strokeRect(x0, y - 5, x1 - x0, 10); g.fillStyle = C.water; g.fillRect(x0, y - 4, x1 - x0, 8);
        for (let k = 0; k <= 10; k++) { const x = lerp(x0, x1, k / 10); g.beginPath(); g.moveTo(x, y + 8); g.lineTo(x, y + 14); g.stroke(); txt(g, k * 10, x, y + 24, C.ink3, 10, 'center'); } txt(g, 'mm', x1 + 16, y + 24, C.ink3, 10);
        const bx = lerp(x1, x0, cl(S.pos)); g.fillStyle = '#fff'; g.strokeStyle = C.ink2; g.beginPath(); g.ellipse(bx, y, 9, 4, 0, 0, TAU); g.fill(); g.stroke(); txt(g, 'air bubble', Math.max(34, bx), y - 16, C.teal, 11.5, 'center', 600);
        g.strokeRect(x1, y - 60, 30, 65); g.fillStyle = C.water; g.fillRect(x1 + 2, y - 50, 26, 53);
        const sx = x1 + 15; g.strokeStyle = '#2f8a4a'; g.lineWidth = 3; g.beginPath(); g.moveTo(sx, y - 60); g.lineTo(sx, h * 0.12); g.stroke(); g.lineWidth = 1;
        for (let k = 0; k < 6; k++) { const ly = h * 0.15 + k * 18, sd = k % 2 ? 1 : -1; g.fillStyle = '#4fa35f'; g.beginPath(); g.ellipse(sx + sd * 18, ly, 18, 7, sd * 0.4, 0, TAU); g.fill(); if (S.p > 0 && S.p < 1) { const p = (t * COND[S.c] * 0.5 + k / 6) % 1; g.fillStyle = `rgba(79,134,198,${0.6 * (1 - p)})`; g.beginPath(); g.arc(sx + sd * (30 + p * 30), ly - p * 10, 2.5, 0, TAU); g.fill(); } }
        if (S.c.startsWith('Fan')) for (let k = 0; k < 4; k++) { const p = (t * 1.5 + k / 4) % 1; g.strokeStyle = `rgba(15,42,42,${0.4 * (1 - p)})`; g.beginPath(); g.moveTo(w * 0.98 - p * 80, h * 0.15 + k * 20); g.lineTo(w * 0.94 - p * 80, h * 0.15 + k * 20); g.stroke(); }
        txt(g, S.c, w * 0.5, h * 0.06, C.ink, 14, 'center', 600); if (S.p > 0) txt(g, `${(S.p * 5).toFixed(1)} min`, w * 0.2, h * 0.2, C.teal, 20, 'center', 600);
      });
    },
  });

  // 6. microscopy and magnification
  LIST.push({
    id: 'microscope', title: 'Microscopy and magnification', topic: 't02', ref: '2.1', paper: 'Papers 5 and 6',
    aim: 'Observe onion epidermis cells with a light microscope, measure them, and calculate the actual size using magnification.',
    vars: { iv: 'The objective lens used', dv: 'The size of the image', cv: ['Same slide and the same cell', 'Same eyepiece lens'] },
    method: ['Peel a thin layer of onion epidermis and lay it flat on a slide in a drop of iodine.', 'Lower a coverslip at an angle to avoid air bubbles.', 'Start with the lowest-power objective, focus with the coarse focus, then move to higher power and use the fine focus.', 'Measure the length of a cell on the image.', 'Actual size = image size ÷ magnification. Convert to micrometres (1 mm = 1000 µm).'],
    cols: ['Objective', 'Total magnification', 'Image length (mm)', 'Actual length (µm)'], graph: null,
    questions: [['The image of a cell is 30 mm long at ×100. What is its actual length?', ['300 µm', '3000 µm', '30 µm', '0.3 µm'], 0, 'Actual = image ÷ magnification = 30 mm ÷ 100 = 0.3 mm = 300 µm.'], ['Why is iodine used on onion cells?', ['It stains the nuclei and starch so they show clearly', 'It kills the cells', 'It magnifies the image', 'It removes air bubbles'], 0, 'The stain makes the transparent structures visible.']],
    evaluate: ['Measuring a small image with a ruler is imprecise: use an eyepiece graticule calibrated with a stage micrometer.', 'Cells vary in size: measure several and find the mean.', 'Air bubbles under the coverslip can hide cells: lower it slowly at an angle.'],
    build(stage, record) {
      const S = { obj: 10, actual: 240 + Math.round(Math.random() * 80) };
      stage.innerHTML = `<div class="lab-split"><canvas></canvas><div class="ctl"><div class="seg" role="group" data-obj>${[4, 10, 40].map(o => `<button type="button" data-v="${o}" class="${o === 10 ? 'is-on' : ''}">×${o} objective</button>`).join('')}</div><p class="hm-note">Eyepiece lens ×10</p><button type="button" class="btn small" data-run>Measure the highlighted cell</button><div class="read"></div></div></div>`;
      const c = stage.querySelector('canvas'), { g, w, h } = cv(c, 320), read = stage.querySelector('.read'), sh = { z: 10 };
      stage.addEventListener('click', e => { const b = e.target.closest('[data-obj] button'); if (b) { S.obj = +b.dataset.v; [...b.parentElement.children].forEach(x => x.classList.toggle('is-on', x === b)); return; } if (e.target.closest('[data-run]')) { const M = S.obj * 10, img = round(S.actual * M / 1000, 1); read.innerHTML = `<span>Image length</span><span class="big">${img} mm</span><span class="eqn">${img} mm ÷ ${M} = ${round(img / M * 1000, 0)} µm</span>`; record([`×${S.obj}`, `×${M}`, img, round(img / M * 1000, 0)]); } });
      anim(c, (dt, t) => {
        sh.z += (S.obj - sh.z) * cl(dt * 5); g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.46;
        g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip(); g.fillStyle = '#fbf6e8'; g.fillRect(0, 0, w, h);
        const s = sh.z / 10, cw = 120 * s, chh = 46 * s; g.strokeStyle = '#b8862b'; g.lineWidth = Math.max(1, 1.6 * s);
        for (let r = -6; r <= 6; r++) for (let k = -6; k <= 6; k++) { const x = cx + k * cw + (r % 2 ? cw / 2 : 0) - cw / 2, y = cy + r * chh - chh / 2; g.fillStyle = 'rgba(241,226,176,.55)'; g.fillRect(x, y, cw, chh); g.strokeRect(x, y, cw, chh); g.fillStyle = '#8a5a1e'; g.beginPath(); g.ellipse(x + cw * 0.3, y + chh * 0.5, 7 * s, 5 * s, 0, 0, TAU); g.fill(); }
        g.strokeStyle = C.coral; g.lineWidth = 3; g.strokeRect(cx - cw / 2, cy - chh / 2, cw, chh);
        g.restore(); g.strokeStyle = C.ink; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
        txt(g, `×${S.obj * 10}`, cx + R * 0.78, cy - R * 0.93, C.teal, 16, 'center', 700);
      });
    },
  });

  /* ---------- the shared lab bench: aim, variables, method, apparatus, results, graph, questions ---------- */
  function drawGraph(canvas, spec, rows) {
    const { g, w, h } = cv(canvas, 290), pad = { l: 52, r: 18, t: 46, b: 56 }; g.clearRect(0, 0, w, h);
    const pts = rows.map(r => [r[spec.x], Number(r[spec.y])]).filter(p => Number.isFinite(p[1]));
    if (!pts.length) { txt(g, 'Take some readings to draw the graph.', w / 2, h / 2, C.ink3, 14, 'center'); return; }
    const X = u => pad.l + u * (w - pad.l - pad.r), ys = pts.map(p => p[1]), lo = Math.min(0, ...ys), hi = Math.max(1, ...ys) * 1.1, Y = v => h - pad.b - (v - lo) / (hi - lo) * (h - pad.t - pad.b);
    g.strokeStyle = C.ink2; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(0), pad.t); g.lineTo(X(0), h - pad.b); g.lineTo(X(1), h - pad.b); g.stroke(); if (lo < 0) { g.strokeStyle = C.line; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(1), Y(0)); g.stroke(); }
    txt(g, spec.yl, 6, 10, C.ink2, 11.5); txt(g, spec.xl, X(1), h - 10, C.ink2, 11.5, 'right');
    [lo, (lo + hi) / 2, hi].forEach(v => txt(g, round(v, 1), X(0) - 6, Y(v), C.ink3, 10.5, 'right'));
    if (spec.bar) { const groups = [...new Set(pts.map(p => p[0]))], bw = (w - pad.l - pad.r) / groups.length; groups.forEach((k, i) => { const vs = pts.filter(p => p[0] === k).map(p => p[1]), m = vs.reduce((a, b) => a + b, 0) / vs.length, x = pad.l + bw * (i + 0.5); g.fillStyle = 'rgba(18,122,107,.75)'; g.fillRect(x - bw * 0.3, Y(m), bw * 0.6, Y(lo < 0 ? 0 : lo) - Y(m)); String(k).replace(/ \(.+\)/, '').split(' ').forEach((s, j) => txt(g, s, x, h - pad.b + 13 + j * 14, C.ink3, 12, 'center')); txt(g, round(m, 1), x, Y(m) - 8, C.ink, 11, 'center', 600); }); return; }
    const xs = pts.map(p => Number(p[0])), x0 = Math.min(...xs), x1 = Math.max(...xs) || 1, XU = v => X(x1 === x0 ? 0.5 : (v - x0) / (x1 - x0) * 0.92 + 0.04);
    [...new Set(xs)].sort((a, b) => a - b).forEach(v => txt(g, v, XU(v), h - pad.b + 12, C.ink3, 10.5, 'center'));
    const means = [...new Set(xs)].sort((a, b) => a - b).map(v => { const vs = pts.filter(p => Number(p[0]) === v).map(p => p[1]); return [v, vs.reduce((a, b) => a + b, 0) / vs.length]; });
    if (means.length > 1) { g.strokeStyle = C.coral; g.lineWidth = 2.4; g.beginPath(); means.forEach(([v, m], i) => i ? g.lineTo(XU(v), Y(m)) : g.moveTo(XU(v), Y(m))); g.stroke(); }
    pts.forEach(([v, y]) => { g.strokeStyle = C.teal; g.lineWidth = 2; const x = XU(Number(v)), yy = Y(y); g.beginPath(); g.moveTo(x - 4, yy - 4); g.lineTo(x + 4, yy + 4); g.moveTo(x + 4, yy - 4); g.lineTo(x - 4, yy + 4); g.stroke(); });
    txt(g, '× your readings   — line through the means', w - 6, 28, C.ink3, 12, 'right');
  }
  function mount(root, id, onPoints) {
    const L = LIST.find(x => x.id === id) || LIST[0];
    const store = { get() { try { return JSON.parse(localStorage.getItem('bio.lab.' + L.id) || '[]'); } catch (e) { return []; } }, set(v) { try { localStorage.setItem('bio.lab.' + L.id, JSON.stringify(v)); } catch (e) { } } };
    let rows = store.get();
    const allVars = [[L.vars.iv, 'iv'], [L.vars.dv, 'dv'], ...L.vars.cv.map(v => [v, 'cv'])].sort(() => Math.random() - 0.5);
    root.innerHTML = `<section class="lab-bench">
      <div class="lab-aim panel"><p class="kicker">Aim</p><p>${esc(L.aim)}</p></div>
      <div class="lab-steps"><section class="panel lab-vars"><h3>1. Sort the variables</h3><p class="hm-note">Tap each one to choose independent, dependent or control.</p><div class="vars">${allVars.map(([v, k], i) => `<button type="button" class="var-chip" data-var="${k}" data-i="${i}"><span>${esc(v)}</span><i>?</i></button>`).join('')}</div><p class="var-score hm-note"></p></section>
      <section class="panel lab-method"><h3>2. Method</h3><ol>${L.method.map(m => `<li>${esc(m)}</li>`).join('')}</ol></section></div>
      <section class="panel lab-app"><h3>3. Do the experiment</h3><div class="lab-stage"></div></section>
      <div class="lab-steps"><section class="panel lab-res"><h3>4. Your results <button type="button" class="chip" data-clear>Clear</button></h3><div class="lab-table"></div></section>
      ${L.graph ? `<section class="panel lab-graph"><h3>5. Graph</h3><canvas></canvas></section>` : ''}</div>
      <section class="panel lab-q"><h3>${L.graph ? 6 : 5}. Conclude and evaluate</h3>${L.questions.map((q, i) => `<div class="q bq" data-lq="${i}"><div class="q-top"><p>${esc(q[0])}</p></div><div class="opts">${q[1].map((o, k) => `<button type="button" data-lo="${k}">${esc(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`).join('')}
        <details class="wr-model"><summary>How to improve the investigation</summary><ul>${L.evaluate.map(x => `<li>${esc(x)}</li>`).join('')}</ul></details></section></section>`;
    const table = () => { const head = L.cols, body = rows.length ? rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('') : `<tr><td colspan="${head.length}" class="hm-note">No readings yet. Take some in step 3.</td></tr>`; root.querySelector('.lab-table').innerHTML = `<table><thead><tr>${head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table>${rows.length && L.graph && !L.graph.bar ? meanNote() : ''}`; const gc = root.querySelector('.lab-graph canvas'); if (gc) drawGraph(gc, L.graph, rows); };
    const meanNote = () => { const by = {}; rows.forEach(r => { const k = r[L.graph.x], v = Number(r[L.graph.y]); if (Number.isFinite(v)) (by[k] = by[k] || []).push(v); }); const ks = Object.keys(by).sort((a, b) => a - b); return `<p class="hm-note lab-means"><b>Means:</b> ${ks.map(k => `${esc(k)} → ${round(by[k].reduce((a, b) => a + b, 0) / by[k].length, 1)} (${by[k].length} reading${by[k].length === 1 ? '' : 's'})`).join(' · ')}</p>`; };
    const record = row => { rows.push(row); store.set(rows); table(); if (rows.length === 3 && onPoints) onPoints(5, 'Practical readings taken', 'bio-lab:' + L.id); };
    L.build(root.querySelector('.lab-stage'), record); table();
    root.addEventListener('click', e => {
      if (e.target.closest('[data-clear]')) { rows = []; store.set(rows); table(); return; }
      const v = e.target.closest('[data-var]'); if (v) { const order = ['?', 'Independent', 'Dependent', 'Control'], i = v.querySelector('i'); const n = (order.indexOf(i.textContent) + 1) % 4; i.textContent = order[n]; v.dataset.pick = ['', 'iv', 'dv', 'cv'][n]; const all = [...root.querySelectorAll('[data-var]')]; if (all.every(x => x.dataset.pick)) { const right = all.filter(x => x.dataset.pick === x.dataset.var).length; all.forEach(x => x.classList.toggle('is-right', x.dataset.pick === x.dataset.var)); all.forEach(x => x.classList.toggle('is-wrong', x.dataset.pick !== x.dataset.var)); root.querySelector('.var-score').textContent = right === all.length ? 'All correct.' : `${right} of ${all.length} correct. The wrong ones are marked: tap to change them.`; } return; }
      const o = e.target.closest('[data-lo]'); if (o && !o.disabled) { const qEl = o.closest('[data-lq]'), q = L.questions[+qEl.dataset.lq], pick = +o.dataset.lo, ok = pick === q[2]; qEl.querySelectorAll('[data-lo]').forEach((b, k) => { b.disabled = true; if (k === q[2]) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); }); const fb = qEl.querySelector('.fb'); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(q[3])}`; }
    });
    addEventListener('resize', table);
  }
  window.BioLab = { list: LIST, mount, clear() { kills.forEach(k => { try { k(); } catch (e) { } }); kills.clear(); } };
})();
