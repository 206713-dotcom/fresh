/* Fresh Sociology: live models, part two, and the list that ties every model to its lectures. */
(function () {
  'use strict';
  const { W, C, PAL, INK, INK2, INK3, LINE, esc, cl, lerp, ez, pct, cv, loop, frame, id, seg, segHtml, person, rr, txt, arrow, rng, kills, TAU } = window.__SOC_W;

  /* ---------- 6. the dark figure of crime ---------- */
  W.crimefunnel = function (root) {
    const body = frame(root, 'The dark figure of crime', 'An illustrative model, not real statistics: the percentages are made up to show how the process works. Every crime has to pass through each stage to appear in official records or end in a conviction. Everything that falls out before "recorded" is the dark figure.');
    const S = [['noticed', 'Noticed by a victim or witness', 80], ['reported', 'Reported to the police', 45], ['recorded', 'Recorded by the police', 75], ['solved', 'Solved (someone charged)', 30], ['convicted', 'Ends in a conviction', 75]];
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${S.map(s => `<label><span>${s[1]} <b></b></span><input type="range" min="5" max="100" step="1" value="${s[2]}" data-k="${s[0]}"></label>`).join('')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 360), read = body.querySelector('.read'), ins = [...body.querySelectorAll('input')];
    const v = {}; S.forEach(s => v[s[0]] = s[2] / 100);
    const shown = [1, 1, 1, 1, 1, 1];
    function counts() { const n = [1000]; S.forEach((s, k) => n.push(Math.round(n[k] * v[s[0]]))); return n; }
    function ui() { const n = counts(); ins.forEach(i => { i.previousElementSibling.querySelector('b').textContent = Math.round(v[i.dataset.k] * 100) + '%'; });
      read.innerHTML = `<span>Of 1,000 crimes committed</span><span class="big">${n[3].toLocaleString('en-GB')}</span><span>appear in police-recorded statistics. The dark figure is <b>${(1000 - n[3]).toLocaleString('en-GB')}</b>.</span><span>Only <b>${n[5]}</b> end in a conviction.</span><span style="font-size:13.5px">This is why sociologists also use victim surveys and self-report studies.</span>`; }
    ins.forEach(i => i.addEventListener('input', () => { v[i.dataset.k] = +i.value / 100; ui(); L.poke(); }));
    const L = loop(c, (dt, t) => {
      const n = counts(); n.forEach((x, k) => { shown[k] += (x / 1000 - shown[k]) * cl(dt * 6); });
      g.clearRect(0, 0, w, h);
      const top = 10, gap = 42, rowH = (h - 20 - gap) / 6, maxW = w - 30, waterY = top + rowH * 3 + gap / 2;   // the waterline has a strip of its own, so its words never sit on a bar
      g.fillStyle = 'rgba(79,134,198,.08)'; g.fillRect(0, waterY, w, h - waterY); g.strokeStyle = 'rgba(79,134,198,.5)'; g.lineWidth = 1.5; g.beginPath(); for (let x = 0; x <= w; x += 6) g.lineTo(x, waterY + Math.sin(x * 0.05 + t * 2) * 2.2); g.stroke();
      txt(g, 'Visible: in official statistics', 8, waterY - 10, { c: INK2, px: 11.5 }); txt(g, 'Hidden: the dark figure', 8, waterY + 14, { c: '#2f5fbf', px: 11.5, w: 500 });
      const labels = ['All crimes committed', ...S.map(s => s[1])], cols = [INK3, C.violet, C.coral, C.teal, C.gold, C.pink];
      const order = [0, 1, 2, 3, 4, 5].map(k => k);
      // draw the funnel from the bottom (all crime, under the water) up to the top (convictions)
      order.forEach(k => { const row = 5 - k, y = top + row * rowH + (row > 2 ? gap : 0), bw = Math.max(4, shown[k] * maxW), x = (w - bw) / 2; g.fillStyle = cols[k]; g.globalAlpha = k <= 2 ? 0.3 : 0.85; rr(g, x, y + 4, bw, rowH - 10, 8); g.fill(); g.globalAlpha = 1;
        const say = `${labels[k]}: ${n[k].toLocaleString('en-GB')}`, yy = y + rowH / 2 - 1; g.font = '500 12.5px Jost, system-ui, sans-serif'; const need = g.measureText(say).width;
        if (bw > need + 12) txt(g, say, w / 2, yy, { c: k <= 2 ? INK : k === 4 ? INK : '#fff', w: 500, px: 12.5, al: 'center' }); else if (x + bw + 8 + need < w - 4) txt(g, say, x + bw + 8, yy, { w: 500, px: 12.5 }); else txt(g, say, w / 2, yy, { w: 500, px: 12.5, al: 'center', halo: '#fff' }); });
    });
    ui();
  };

  /* ---------- 7. deviancy amplification spiral ---------- */
  W.amplify = function (root) {
    const body = frame(root, 'How a moral panic grows', 'Based on Wilkins (1964) and Cohen (1972). An illustrative model: each round, media coverage raises public concern, concern brings a police crackdown, and the crackdown both finds more deviance and pushes the labelled group further out. Turn the dials and watch whether the spiral grows or dies away.');
    const mid = id('m'), pid = id('p');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${mid}"><span>Media exaggeration <b></b></span><input id="${mid}" type="range" min="0" max="100" value="70"></label><label for="${pid}"><span>Police and public reaction <b></b></span><input id="${pid}" type="range" min="0" max="100" value="60"></label><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="chip" data-a="run">Run the spiral</button><button type="button" class="chip" data-a="reset">Reset</button></div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 340), ins = body.querySelectorAll('input'), read = body.querySelector('.read');
    const STEPS = ['Some deviance', 'Media exaggerate it', 'Public concern: a moral panic', 'Police crack down', 'More arrests: more deviance found', 'Group pushed further out'];
    let media = 0.7, police = 0.6, rounds = [1], run = false, acc = 0, stepAt = 0;
    const gain = () => 0.55 + media * 0.5 + police * 0.45;
    function ui() { ins[0].previousElementSibling.querySelector('b').textContent = Math.round(media * 100); ins[1].previousElementSibling.querySelector('b').textContent = Math.round(police * 100); const k = gain(), last = rounds[rounds.length - 1];
      read.innerHTML = `<span>Each round multiplies recorded deviance by</span><span class="big">×${k.toFixed(2)}</span><span>${k > 1.02 ? '<b>Amplification:</b> the reaction creates more of the deviance it fears.' : k < 0.98 ? '<b>The panic fades:</b> calm reporting lets the issue die down.' : 'Balanced: the problem stays about the same size.'}</span><span>Round ${rounds.length - 1} · recorded deviance ${Math.round(last * 100)} (start = 100)</span>`; }
    ins[0].addEventListener('input', () => { media = +ins[0].value / 100; ui(); L.poke(); }); ins[1].addEventListener('input', () => { police = +ins[1].value / 100; ui(); L.poke(); });
    body.querySelector('[data-a=run]').addEventListener('click', () => { if (rounds.length > 7) rounds = [1]; run = true; L.poke(() => run); }); body.querySelector('[data-a=reset]').addEventListener('click', () => { rounds = [1]; run = false; stepAt = 0; ui(); L.poke(); });
    const L = loop(c, (dt, t) => {
      if (run) { acc += dt; if (acc > 0.32) { acc = 0; stepAt++; if (stepAt % STEPS.length === 0) { rounds.push(Math.min(6, rounds[rounds.length - 1] * gain())); ui(); if (rounds.length > 7) run = false; } } }
      g.clearRect(0, 0, w, h);
      const cx = w < 460 ? w * 0.28 : Math.min(w * 0.36, 200), k1 = Math.min(1, (cx - 6) / (18 + 122.5 * Math.min(1.6, gain()))), cy = h / 2, last = rounds[rounds.length - 1];
      // the spiral path
      g.strokeStyle = 'rgba(201,101,126,.25)'; g.lineWidth = 2; g.beginPath(); for (let a = 0; a < TAU * 3; a += 0.05) { const r = (18 + a * 6.5 * Math.min(1.6, gain())) * k1; g.lineTo(cx + Math.cos(a - Math.PI / 2) * r, cy + Math.sin(a - Math.PI / 2) * r * 0.9); } g.stroke();
      const cur = stepAt % STEPS.length, turn = Math.floor(stepAt / STEPS.length);
      STEPS.forEach((s, k) => { const a = k / STEPS.length * TAU, r = (30 + (turn + k / STEPS.length) * 6.5 * TAU * Math.min(1.6, gain()) * 0.32) * k1, x = cx + Math.cos(a - Math.PI / 2) * Math.min(r, cx - 10), y = cy + Math.sin(a - Math.PI / 2) * Math.min(r, cy - 30) * 0.9, on = k === cur && (run || stepAt);
        g.fillStyle = on ? C.pink : '#fff'; g.strokeStyle = C.pink; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, on ? 9 : 6, 0, TAU); g.fill(); g.stroke(); });
      txt(g, STEPS[cur], cx, h - 14, { c: C.pink, w: 600, px: 13, al: 'center' });
      // bar chart of recorded deviance by round
      const bx = cx * 2 + 20, bw = w - bx - 16, mx = Math.max(2, ...rounds);
      txt(g, 'Recorded deviance by round', bx, 16, { c: INK2, px: 12 });
      for (let k = 0; k < 8; k++) { const val = rounds[k], x = bx + k * (bw / 8), bh = val ? (val / mx) * (h - 70) : 0; g.fillStyle = k === rounds.length - 1 ? C.pink : 'rgba(201,101,126,.35)'; if (val) { rr(g, x + 3, h - 30 - bh, bw / 8 - 6, bh, 4); g.fill(); } txt(g, String(k), x + bw / 16, h - 16, { c: INK3, px: 11, al: 'center' }); }
      // a crowd of the labelled group, pushed out more each round
      const n = Math.min(40, Math.round(6 * last)); for (let k = 0; k < n; k++) { const a = k * 2.4, r = (6 + Math.sqrt(k) * 6) * k1; person(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8 + 6, 3.4, C.pink, 0.75); }
    });
    ui();
  };

  /* ---------- 8. the self-fulfilling prophecy ---------- */
  W.prophecy = function (root) {
    const body = frame(root, 'The self-fulfilling prophecy', 'An illustrative model of Rosenthal and Jacobson (1968) and labelling theory. Two pupils start the year with exactly the same ability. The only difference is the label the teacher gives Pupil B. The second slider lets Pupil B reject the label, as some pupils in Fuller\'s (1984) study did.');
    const lid = id('l'), aid = id('a');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><div class="seg" role="group"><button type="button" data-v="-1">Labelled "struggling"</button><button type="button" data-v="0">No label</button><button type="button" data-v="1" class="is-on">Labelled "bright"</button></div><label for="${aid}"><span>How far Pupil B accepts the label <b></b></span><input id="${aid}" type="range" min="0" max="100" value="80"></label><button type="button" class="chip" data-a="play">Play the school year</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 330), sl = body.querySelector('input'), read = body.querySelector('.read');
    let label = 1, accept = 0.8, month = 10, playing = false, acc = 0;
    const path = (lab, ac) => { const out = [60]; let self = 0; for (let m = 1; m <= 10; m++) { self += (lab * ac * 1 - self) * 0.35; out.push(out[m - 1] + self * 2.2 + (m % 3 === 0 ? 0.4 : 0)); } return out; };
    function ui() { sl.previousElementSibling.querySelector('b').textContent = Math.round(accept * 100) + '%'; const a = path(0, 0), b = path(label, accept), d = b[10] - a[10];
      read.innerHTML = `<span>End of year score, Pupil B minus Pupil A</span><span class="big">${d > 0 ? '+' : ''}${d.toFixed(0)}</span><span>${label === 0 ? 'Same treatment, same results.' : label > 0 ? 'More attention, praise and harder work raised B\'s confidence and results.' : 'Lower expectations, less attention and easier work lowered B\'s confidence and results.'}</span><span style="font-size:13.5px"><b>The chain:</b> label → expectation → how the pupil is treated → the pupil\'s self-image → results that match the label.</span>`; }
    seg(body.querySelector('.seg'), v => { label = +v; ui(); L.poke(); }); sl.addEventListener('input', () => { accept = +sl.value / 100; ui(); L.poke(); });
    body.querySelector('[data-a=play]').addEventListener('click', () => { month = 0; playing = true; L.poke(() => playing); });
    const L = loop(c, (dt, t) => {
      if (playing) { acc += dt; if (acc > 0.35) { acc = 0; month++; if (month >= 10) playing = false; } }
      g.clearRect(0, 0, w, h);
      const x0 = 44, x1 = w - 90, y0 = h - 34, y1 = 26, X = m => x0 + m / 10 * (x1 - x0), Y = s => y0 - (s - 30) / 60 * (y0 - y1);
      g.strokeStyle = 'rgba(19,44,39,.06)'; for (let s = 30; s <= 90; s += 10) { g.beginPath(); g.moveTo(x0, Y(s)); g.lineTo(x1, Y(s)); g.stroke(); txt(g, String(s), x0 - 8, Y(s), { c: INK3, px: 11, al: 'right' }); }
      ['Sep', 'Nov', 'Jan', 'Mar', 'May', 'Jul'].forEach((m, k) => txt(g, m, X(k * 2), y0 + 16, { c: INK3, px: 11, al: 'center' }));
      const A = path(0, 0), B = path(label, accept), m = Math.min(10, month);
      [[A, C.teal, 'Pupil A'], [B, label > 0 ? C.violet : label < 0 ? C.coral : C.teal, 'Pupil B']].forEach(([p, col, name], k) => { g.strokeStyle = col; g.lineWidth = 3; g.setLineDash(k ? [] : [6, 5]); g.beginPath(); for (let i = 0; i <= m; i++) { const x = X(i), y = Y(p[i]); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]); const yE = Y(p[m]); person(g, X(m) + 14, yE + 6, 7, col); const near = Math.abs(A[m] - B[m]) < 9; if (!near || !k) txt(g, near ? 'A and B' : name, X(m) + 28, yE, { c: col, w: 600, px: 12.5 }); });
      if (label !== 0) { const bx = X(0) + 6, by = Y(60) - 46; g.fillStyle = '#fff'; g.strokeStyle = label > 0 ? C.violet : C.coral; g.lineWidth = 1.5; rr(g, bx, by, 132, 26, 13); g.fill(); g.stroke(); txt(g, label > 0 ? 'Teacher: “B is bright”' : 'Teacher: “B is struggling”', bx + 66, by + 13, { c: label > 0 ? C.violet : C.coral, w: 500, px: 12, al: 'center' }); }
    });
    ui();
  };

  /* ---------- 9. population pyramid ---------- */
  W.demography = function (root) {
    const body = frame(root, 'Build a population', 'A simple model of a population that has settled into a steady shape. Fewer births each year make the base narrower; longer lives make the top wider. Both together give an ageing population. The model ignores migration and sudden events such as wars or baby booms.');
    const fid = id('f'), lid = id('l');
    const PRE = [['young', 'Young population', 5, 58], ['mid', 'Middle', 2.1, 76], ['old', 'Ageing population', 1.3, 85]];
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${fid}"><span>Children per woman <b></b></span><input id="${fid}" type="range" min="1" max="6" step="0.1" value="2.1"></label><label for="${lid}"><span>Life expectancy at birth <b></b></span><input id="${lid}" type="range" min="45" max="90" step="1" value="76"></label>${segHtml(PRE.map(p => [p[0], p[1]]), 'mid')}<div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 360), ins = body.querySelectorAll('input'), read = body.querySelector('.read');
    let tfr = 2.1, e0 = 76; const shown = new Array(18).fill(0);
    function survival(e) { // Gompertz adult mortality plus child mortality that rises as life expectancy falls
      const k = 0.085, child = cl((80 - e) / 160, 0, 0.35); let lo = 1e-6, hi = 0.05, S = [];
      for (let it = 0; it < 40; it++) { const b = (lo + hi) / 2; S = []; let s = 1, sum = 0; for (let a = 0; a < 100; a++) { S.push(s); sum += s; const q = (a < 5 ? child / 5 : 0) + (1 - Math.exp(-(b / k) * (Math.exp(k * (a + 1)) - Math.exp(k * a)))); s *= (1 - Math.min(0.99, q)); } if (sum > e) lo = b; else hi = b; }
      return S;
    }
    function dist() { const S = survival(e0), r = Math.log(tfr / 2.05) / 28, bands = []; for (let b = 0; b < 18; b++) { let s = 0; for (let a = b * 5; a < b * 5 + 5 && a < 100; a++) s += Math.exp(-r * a) * S[a]; bands.push(s); } const tot = bands.reduce((x, y) => x + y, 0); return bands.map(x => x / tot); }
    function ui() { ins[0].previousElementSibling.querySelector('b').textContent = tfr.toFixed(1); ins[1].previousElementSibling.querySelector('b').textContent = e0 + ' years'; const d = dist(), kids = d.slice(0, 3).reduce((a, b) => a + b, 0), old = d.slice(13).reduce((a, b) => a + b, 0), work = 1 - kids - old;
      read.innerHTML = `<span>Aged 65 and over</span><span class="big">${pct(old)}</span><span><b>Under 15:</b> ${pct(kids)} · <b>15 to 64:</b> ${pct(work)}</span><span><b>Dependency ratio:</b> ${Math.round((kids + old) / work * 100)} dependants for every 100 people of working age</span><span>${old > 0.2 ? 'An ageing population: more pensions, health and social care, and more beanpole families.' : kids > 0.35 ? 'A young population: more spending on schools and pressure to create jobs.' : 'A fairly balanced population.'}</span>`; }
    ins.forEach((i, k) => i.addEventListener('input', () => { if (k) e0 = +i.value; else tfr = +i.value; ui(); L.poke(); }));
    seg(body.querySelector('.seg'), v => { const p = PRE.find(x => x[0] === v); tfr = p[2]; e0 = p[3]; ins[0].value = tfr; ins[1].value = e0; ui(); L.poke(); });
    const L = loop(c, (dt) => {
      const d = dist(); d.forEach((x, k) => { shown[k] += (x - shown[k]) * cl(dt * 6); });
      g.clearRect(0, 0, w, h); const cx = w / 2, top = 14, bh = (h - 40) / 18, mx = 0.16;
      for (let b = 0; b < 18; b++) { const y = h - 26 - (b + 1) * bh, v = shown[b], bw = Math.min(1, v / mx) * (w / 2 - 50), old = b >= 13, kid = b < 3;
        const col1 = old ? C.coral : kid ? C.gold : C.violet;
        g.fillStyle = col1; g.globalAlpha = 0.88; rr(g, cx - 4 - bw * 0.49, y + 1, bw * 0.49, bh - 2, 3); g.fill(); g.globalAlpha = 0.62; rr(g, cx + 4, y + 1, bw * 0.51, bh - 2, 3); g.fill(); g.globalAlpha = 1;
        if (b % 2 === 0) txt(g, `${b * 5}`, 10, y + bh / 2, { c: INK3, px: 10.5 }); }
      txt(g, 'Men', cx - 60, h - 10, { c: INK2, px: 12, al: 'center' }); txt(g, 'Women', cx + 60, h - 10, { c: INK2, px: 12, al: 'center' }); txt(g, 'Age', 10, top, { c: INK3, px: 10.5 });
      txt(g, '65+', w - 14, h - 26 - 14.5 * bh, { c: C.coral, px: 11.5, al: 'right', w: 600 }); txt(g, 'Under 15', w - 14, h - 26 - 1.5 * bh, { c: C.gold, px: 11.5, al: 'right', w: 600 });
    });
    ui();
  };

  /* ---------- 10. media effects models ---------- */
  const MODELS = {
    hypo: ['Hypodermic syringe', 'The media inject a message straight into a passive audience, and everyone reacts in the same way.', 'Bandura, Ross and Ross (1961): children who watched an adult hit a Bobo doll were more likely to copy the aggression.', 'Audiences are not passive, and laboratory experiments are artificial.'],
    twostep: ['Two-step flow', 'Messages reach opinion leaders first, who pass them on to others, filtered through their own views.', 'Katz and Lazarsfeld (1955): personal influence from people we know mattered more than the media themselves.', 'Social media blur the line: everyone can now be an opinion leader.'],
    uses: ['Uses and gratifications', 'Audiences actively choose media to meet their own needs: information, identity, relationships, diversion.', 'Blumler and McQuail (1968) identified the different needs viewers used political programmes to meet.', 'Overstates free choice, and ignores the media setting the options in the first place.'],
    recep: ['Reception analysis', 'The same message is decoded differently: a preferred reading, a negotiated reading or an oppositional reading, depending on the audience\'s social position.', 'Hall (1973) on encoding and decoding; Morley (1980) found groups read the same news programme in different ways.', 'Can underplay how often audiences do accept the preferred reading.'],
  };
  W.effects = function (root) {
    const body = frame(root, 'Media effects: four models', 'The screen on the left sends out the same message (orange). Watch how each model says the audience on the right responds.');
    body.innerHTML = `${segHtml(Object.keys(MODELS).map(k => [k, MODELS[k][0]]), 'hypo')}<div class="fig-split"><canvas></canvas><div class="ctl"><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 320), read = body.querySelector('.read');
    let model = 'hypo', t0 = performance.now() / 1000; const R = rng(5), aud = []; for (let k = 0; k < 30; k++) aud.push({ x: w * 0.5 + (k % 6) * (w * 0.08), y: 40 + Math.floor(k / 6) * ((h - 80) / 4), grp: k % 3, col: [200, 194, 216], leader: k % 6 === 0, pick: Math.floor(R() * 4) });
    function ui() { const m = MODELS[model]; read.innerHTML = `<span class="big" style="font-size:22px">${m[0]}</span><span>${esc(m[1])}</span><span><b>Evidence:</b> ${esc(m[2])}</span><span><b>But:</b> ${esc(m[3])}</span>`; }
    seg(body.querySelector('.seg'), v => { model = v; t0 = performance.now() / 1000; aud.forEach(a => a.col = [200, 194, 216]); ui(); L.poke(); });
    const ORANGE = [232, 135, 90], TEALc = [63, 143, 95], VIO = [138, 110, 230], GOLD = [212, 167, 44], BLUE = [79, 134, 198];
    const L = loop(c, (dt, t) => {
      const age = (t - t0) % 7; g.clearRect(0, 0, w, h);
      const sx = 30, sy = h / 2 - 34; g.fillStyle = '#132c27'; rr(g, sx, sy, 86, 60, 8); g.fill(); g.fillStyle = 'rgb(232,135,90)'; rr(g, sx + 6, sy + 6, 74, 48, 5); g.fill(); g.fillStyle = '#132c27'; g.fillRect(sx + 36, sy + 60, 14, 10); g.fillRect(sx + 24, sy + 70, 38, 4);
      const send = (a, delay, tgtCol, from) => { const u = cl((age - delay) / 1.2); if (u <= 0) return; const fx = from ? from.x : sx + 86, fy = from ? from.y - 6 : sy + 30; if (u < 1) { const x = lerp(fx, a.x, ez(u)), y = lerp(fy, a.y - 6, ez(u)); g.fillStyle = `rgb(${ORANGE})`; g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fill(); g.strokeStyle = 'rgba(232,135,90,.25)'; g.beginPath(); g.moveTo(fx, fy); g.lineTo(x, y); g.stroke(); } else for (let k = 0; k < 3; k++) a.col[k] += (tgtCol[k] - a.col[k]) * cl(dt * 4); };
      aud.forEach((a, k) => {
        if (model === 'hypo') send(a, (k % 6) * 0.08, ORANGE);
        if (model === 'twostep') { if (a.leader) send(a, 0, ORANGE); else { const ld = aud[k - (k % 6)]; send(a, 1.4 + (k % 6) * 0.12, a.grp === 0 ? ORANGE : [lerp(232, 138, 0.5), lerp(135, 110, 0.5), lerp(90, 230, 0.5)], ld); } }
        if (model === 'uses') { const want = [ORANGE, TEALc, VIO, GOLD][a.pick]; const u = cl((age - (k % 7) * 0.1) / 1.4); for (let q = 0; q < 3; q++) a.col[q] += (want[q] - a.col[q]) * cl(dt * 3 * u); if (u > 0 && u < 1) { arrow(g, a.x - 10, a.y - 6, lerp(a.x - 10, sx + 92, u * 0.5), lerp(a.y - 6, sy + 30, u * 0.5), `rgb(${want})`, 1.5, 0.6); } }
        if (model === 'recep') send(a, (k % 6) * 0.08, a.grp === 0 ? ORANGE : a.grp === 1 ? [lerp(232, 79, 0.5), lerp(135, 134, 0.5), lerp(90, 198, 0.5)] : BLUE);
      });
      aud.forEach(a => { if (model === 'twostep' && a.leader) { g.strokeStyle = 'rgba(212,167,44,.9)'; g.lineWidth = 2; g.beginPath(); g.arc(a.x, a.y - 4, 13, 0, TAU); g.stroke(); } person(g, a.x, a.y, 7, `rgb(${a.col.map(Math.round)})`); });
      if (model === 'twostep') txt(g, 'Ringed: opinion leaders', w * 0.5, h - 12, { c: C.gold, px: 12, w: 600 });
      if (model === 'recep') txt(g, 'Rows read it as preferred · negotiated · oppositional, by social group', w * 0.5 - 10, h - 12, { c: INK2, px: 11.5 });
      if (model === 'uses') txt(g, 'Each person reaches for the content that meets their needs', w * 0.5 - 10, h - 12, { c: INK2, px: 11.5 });
      if (model === 'hypo') txt(g, 'One message in, one identical effect out', w * 0.5, h - 12, { c: INK2, px: 11.5 });
    });
    ui();
  };

  /* ---------- 11. Merton's strain theory ---------- */
  const MERTON = [['Conformity', '+', '+', 'Accepts the goal of success and works for it through legitimate means such as education and work.', 'A student studies hard for a well-paid career.'], ['Innovation', '+', '−', 'Accepts the goal but turns to illegitimate means when legal routes are blocked.', 'Theft, fraud or selling drugs to get money.'], ['Ritualism', '−', '+', 'Gives up on the goal but keeps following the rules out of habit.', 'A worker with no hope of promotion who still follows every procedure.'], ['Retreatism', '−', '−', 'Rejects both goals and means and drops out of society.', 'Some people dependent on drugs or alcohol.'], ['Rebellion', '±', '±', 'Rejects both and replaces them with new goals and means.', 'Revolutionary political or religious groups.']];
  W.strain = function (root) {
    const body = frame(root, 'Merton\'s five adaptations', 'Merton (1938): society sets a shared goal (success, usually money) but not everyone has equal access to the legitimate means. The strain between goals and means pushes people into one of five adaptations. Click one.');
    body.innerHTML = `<div class="merton" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px"></div><div class="read" style="margin-top:12px"></div>`;
    const box = body.querySelector('.merton'), read = body.querySelector('.read'); let sel = 1;
    const cols = [C.teal, C.coral, C.gold, C.violet, C.pink];
    function ui() { box.innerHTML = MERTON.map((m, k) => `<button type="button" data-k="${k}" style="text-align:left;border:2px solid ${k === sel ? cols[k] : 'transparent'};background:#fff;border-radius:14px;padding:12px;box-shadow:0 2px 10px rgba(19,44,39,.07);display:grid;gap:8px;font:inherit;color:${INK};cursor:pointer"><b style="font-weight:600;color:${cols[k]}">${m[0]}</b><span style="display:flex;gap:6px;font-size:13px"><span style="padding:2px 8px;border-radius:99px;background:${m[1] === '+' ? '#e3f6ec' : m[1] === '−' ? '#fdeceb' : '#fff3df'}">Goals ${m[1]}</span><span style="padding:2px 8px;border-radius:99px;background:${m[2] === '+' ? '#e3f6ec' : m[2] === '−' ? '#fdeceb' : '#fff3df'}">Means ${m[2]}</span></span></button>`).join(''); const m = MERTON[sel]; read.innerHTML = `<span class="big" style="font-size:22px;color:${cols[sel]}">${m[0]}</span><span>${esc(m[3])}</span><span><b>Example:</b> ${esc(m[4])}</span><span style="font-size:13.5px"><b>Evaluate:</b> Merton explains crime for money well, but not crimes with no financial motive such as vandalism; he also assumes everyone shares the same goals.</span>`; }
    box.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; sel = +b.dataset.k; ui(); });
    ui();
  };

  /* ---------- 12. news values ---------- */
  const STORIES = [
    ['Local bakery wins regional prize', { proximity: 3, positive: 2 }], ['Celebrity couple splits up', { elite: 3, personal: 3 }], ['Floods hit capital city, thousands evacuated', { negative: 3, scale: 3, unexpected: 2 }], ['Prime minister announces new tax', { elite: 3, scale: 2, continuity: 2 }],
    ['Study finds slight rise in recycling', { positive: 1, scale: 1 }], ['Teenage gang fight outside shopping mall', { negative: 3, proximity: 2, unexpected: 2 }], ['Peace talks continue in distant region', { continuity: 2, scale: 2 }], ['Footballer scores record goal', { elite: 2, personal: 2, positive: 2 }],
  ];
  const PAPERS = { tabloid: ['Popular national paper', { personal: 2.2, elite: 1.6, negative: 1.8, unexpected: 1.5, proximity: 1.2, positive: 0.6, scale: 0.8, continuity: 0.6 }], quality: ['Serious national paper', { scale: 2.2, elite: 1.6, continuity: 1.8, negative: 1.2, unexpected: 1, personal: 0.5, proximity: 0.8, positive: 0.6 }], local: ['Local paper', { proximity: 3, positive: 1.4, negative: 1.2, personal: 1.2, elite: 0.6, scale: 0.6, continuity: 0.5, unexpected: 1 }], feed: ['Social media feed', { personal: 2, negative: 2, unexpected: 2, elite: 1.4, positive: 1.2, proximity: 0.8, scale: 0.6, continuity: 0.3 }] };
  W.news = function (root) {
    const body = frame(root, 'Be the gatekeeper', 'Galtung and Ruge (1965) argued that stories are selected for their news values. Choose an outlet: each one weights the news values differently, so the same eight stories become a different front page. The stories and weights are made up to show the idea.');
    body.innerHTML = `${segHtml(Object.keys(PAPERS).map(k => [k, PAPERS[k][0]]), 'tabloid')}<div class="fig-split" style="margin-top:12px"><div class="np" style="background:#fff;border:1px solid ${LINE};border-radius:12px;padding:16px;font-family:var(--body);box-shadow:0 8px 24px rgba(19,44,39,.08)"></div><div class="ctl"><div class="read"></div></div></div>`;
    const np = body.querySelector('.np'), read = body.querySelector('.read'); let paper = 'tabloid';
    function ui() { const wts = PAPERS[paper][1], scored = STORIES.map(([t, v], i) => [t, Object.keys(v).reduce((a, k) => a + v[k] * (wts[k] || 0), 0), v, i]).sort((a, b) => b[1] - a[1]);
      np.innerHTML = `<div style="font:500 12px var(--display);letter-spacing:.16em;text-transform:uppercase;color:${INK3};border-bottom:3px double ${INK};padding-bottom:6px;margin-bottom:10px">${PAPERS[paper][0]}</div><div style="font:${paper === 'tabloid' ? '700 28px/1.05 var(--display)' : '600 24px/1.15 var(--body)'};margin-bottom:8px">${esc(scored[0][0])}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;border-top:1px solid ${LINE};padding-top:8px;font-size:15px;line-height:1.3">${esc(scored[1][0])}<span>${esc(scored[2][0])}</span></div>`;
      read.innerHTML = `<span>Made the front page because of</span><span class="big" style="font-size:20px">${Object.keys(scored[0][2]).map(k => ({ proximity: 'closeness', positive: 'good news', elite: 'elite people', personal: 'personalisation', negative: 'bad news', scale: 'size of impact', unexpected: 'the unexpected', continuity: 'an ongoing story' }[k])).join(', ')}</span><span><b>Spiked (left out):</b> ${scored.slice(5).map(s => esc(s[0])).join('; ')}</span><span style="font-size:13.5px">Gatekeepers (editors, and now algorithms) decide what we see, which sets the agenda for what we think is important.</span>`; }
    seg(body.querySelector('.seg'), v => { paper = v; ui(); });
    ui();
  };

  /* ---------- 13. choosing a method: PET ---------- */
  const METHODS = {
    questionnaire: ['Questionnaire', [5, 2, 4, 5, 4], 'Quick and cheap to reach many people, with standardised questions positivists value. But closed questions limit answers, and response rates can be low.'],
    structured: ['Structured interview', [4, 2, 3, 3, 4], 'Standardised like a questionnaire, but the interviewer can explain questions and gets a better response rate. Interviewer effect and social desirability can bias answers.'],
    unstructured: ['Unstructured interview', [2, 5, 2, 2, 3], 'A guided conversation that builds rapport and lets people explain in their own words, giving rich, valid data interpretivists value. Hard to repeat or compare, and time-consuming.'],
    covert: ['Covert participant observation', [1, 5, 1, 2, 1], 'Joining a group without them knowing can reveal real behaviour in hidden groups. But it involves deception and no informed consent, and is hard to record.'],
    overt: ['Overt participant observation', [2, 4, 2, 2, 4], 'The group knows, so it is more ethical, and the researcher can ask questions. The Hawthorne effect may change behaviour.'],
    experiment: ['Laboratory experiment', [5, 2, 2, 3, 2], 'Controls variables to test cause and effect, and is easy to repeat. But it is artificial, so behaviour may not reflect real life, and many social questions cannot be tested this way.'],
    stats: ['Official statistics', [4, 3, 5, 5, 5], 'Free, large-scale and good for trends and comparisons. But they are socially constructed: what is counted, and how, reflects decisions by officials.'],
    documents: ['Personal documents', [1, 4, 1, 4, 3], 'Diaries, letters and social media posts give insight into meanings and feelings. But they may be unrepresentative, and authenticity and credibility must be checked (Scott, 1990).'],
  };
  W.pet = function (root) {
    const body = frame(root, 'Weigh up a method', 'A rough guide for comparing methods, not a fixed rule: how well a method does always depends on the topic and the people studied. Higher is better on every axis (for ethics, higher means fewer ethical problems).');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><select aria-label="Choose a method">${Object.keys(METHODS).map(k => `<option value="${k}">${METHODS[k][0]}</option>`).join('')}</select><label style="display:flex;gap:8px;align-items:center"><input type="checkbox"> Compare with</label><select aria-label="Method to compare with" disabled>${Object.keys(METHODS).map(k => `<option value="${k}"${k === 'unstructured' ? ' selected' : ''}>${METHODS[k][0]}</option>`).join('')}</select><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 330), sels = body.querySelectorAll('select'), chk = body.querySelector('input[type=checkbox]'), read = body.querySelector('.read');
    const AX = ['Reliability', 'Validity', 'Representativeness', 'Practicality', 'Ethics'];
    let a = 'questionnaire', b = 'unstructured', cmp = false; const shA = [0, 0, 0, 0, 0], shB = [0, 0, 0, 0, 0];
    function ui() { const m = METHODS[a]; read.innerHTML = `<span class="big" style="font-size:22px">${m[0]}</span><span>${esc(m[2])}</span><span style="font-size:13.5px">${m[1][0] >= 4 ? 'Tends to be preferred by <b>positivists</b>: reliable, quantitative data.' : m[1][1] >= 4 ? 'Tends to be preferred by <b>interpretivists</b>: valid, qualitative data.' : 'Used by both approaches.'}</span>`; }
    sels[0].addEventListener('change', () => { a = sels[0].value; ui(); L.poke(); }); sels[1].addEventListener('change', () => { b = sels[1].value; L.poke(); }); chk.addEventListener('change', () => { cmp = chk.checked; sels[1].disabled = !cmp; L.poke(); });
    const L = loop(c, (dt) => {
      METHODS[a][1].forEach((v, k) => shA[k] += (v - shA[k]) * cl(dt * 6)); METHODS[b][1].forEach((v, k) => shB[k] += (v - shB[k]) * cl(dt * 6));
      g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2 + 8, R = Math.min(w, h) * 0.34, P = (k, v) => { const an = -Math.PI / 2 + k / 5 * TAU; return [cx + Math.cos(an) * R * v / 5, cy + Math.sin(an) * R * v / 5]; };
      for (let r = 1; r <= 5; r++) { g.strokeStyle = 'rgba(19,44,39,.08)'; g.beginPath(); for (let k = 0; k <= 5; k++) { const p = P(k % 5, r); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.stroke(); }
      AX.forEach((t, k) => { const p = P(k, 6.1); txt(g, t, p[0], p[1], { c: INK2, px: 12, al: 'center', w: 500 }); g.strokeStyle = 'rgba(19,44,39,.08)'; g.beginPath(); g.moveTo(cx, cy); const q = P(k, 5); g.lineTo(q[0], q[1]); g.stroke(); });
      const poly = (vals, col, fill) => { g.beginPath(); vals.forEach((v, k) => { const p = P(k, v); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = col; g.lineWidth = 2.5; g.stroke(); vals.forEach((v, k) => { const p = P(k, v); g.fillStyle = col; g.beginPath(); g.arc(p[0], p[1], 3.5, 0, TAU); g.fill(); }); };
      if (cmp) poly(shB, C.coral, 'rgba(232,135,90,.12)'); poly(shA, C.violet, 'rgba(63,143,95,.18)');
      if (cmp) { txt(g, '● ' + METHODS[a][0], 12, 14, { c: C.violet, px: 12, w: 500 }); txt(g, '● ' + METHODS[b][0], 12, 32, { c: C.coral, px: 12, w: 500 }); }
    });
    ui();
  };

  /* ---------- 14. family types ---------- */
  const FAM = {
    nuclear: ['Nuclear family', 'Two adults and their dependent children living together. Murdock and Parsons saw it as the most functional type.', [[0, 0, 'a'], [1, 0, 'a'], [0.3, 1, 'c'], [0.7, 1, 'c']], [[0, 1, 'm'], [0, 2], [1, 3], [0, 3], [1, 2]]],
    extended: ['Extended family (vertical)', 'Three or more generations living together or keeping close contact. Common in many societies, for example where grandparents help with childcare.', [[0, 0, 'g'], [1, 0, 'g'], [0, 1, 'a'], [1, 1, 'a'], [0.5, 2, 'c']], [[0, 1, 'm'], [0, 2], [2, 3, 'm'], [2, 4], [3, 4]]],
    lone: ['Lone-parent family', 'One parent and their dependent children, most often after divorce or separation, or when a parent has never married. Most are headed by mothers.', [[0.5, 0, 'a'], [0.25, 1, 'c'], [0.75, 1, 'c']], [[0, 1], [0, 2]]],
    reconstituted: ['Reconstituted (blended) family', 'A couple where at least one partner has children from a previous relationship. Children may have step-parents and step-siblings, and links to another household.', [[0, 0, 'a'], [1, 0, 'a'], [1.7, 0, 'x'], [0, 1, 'c'], [1, 1, 'c'], [1.7, 1, 'c']], [[0, 1, 'm'], [0, 3], [1, 4], [2, 4, 'd'], [0, 4, 's']]],
    beanpole: ['Beanpole family', 'Long and thin: four generations alive at once, but few aunts, uncles and cousins, because people live longer and have fewer children (Brannen, 2003).', [[0.5, 0, 'g'], [0.5, 1, 'g'], [0.5, 2, 'a'], [0.5, 3, 'c']], [[0, 1], [1, 2], [2, 3]]],
    samesex: ['Same-sex family', 'Two partners of the same sex, with or without children. Legal recognition varies widely between countries.', [[0, 0, 'a'], [1, 0, 'a'], [0.5, 1, 'c']], [[0, 1, 'm'], [0, 2], [1, 2]]],
    single: ['Single-person household', 'One person living alone. A household, but not a family. Growing because of later marriage, divorce and longer lives.', [[0.5, 0.5, 'a']], []],
  };
  W.family = function (root) {
    const body = frame(root, 'Family and household types', 'Choose a type to see who is in it and how they are linked. Solid lines join parents and children; double lines join couples; dashed lines link to another household.');
    body.innerHTML = `${segHtml(Object.keys(FAM).map(k => [k, FAM[k][0].replace(/ \(.*\)/, '')]), 'nuclear')}<div class="fig-split" style="margin-top:12px"><canvas></canvas><div class="ctl"><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 300), read = body.querySelector('.read'); let type = 'nuclear', t0 = 0;
    function ui() { const f = FAM[type]; read.innerHTML = `<span class="big" style="font-size:22px">${f[0]}</span><span>${esc(f[1])}</span>`; }
    seg(body.querySelector('.seg'), v => { type = v; t0 = performance.now() / 1000; ui(); L.poke(); });
    const ROLE = { a: C.violet, c: C.gold, g: C.teal, x: INK3 };
    const L = loop(c, (dt, t) => {
      const f = FAM[type], u = ez((t - t0) / 0.9), rows = Math.max(...f[2].map(p => p[1])) + 1, maxX = Math.max(1, ...f[2].map(p => p[0])), X = x => w / 2 + (x - maxX / 2) * Math.min(150, (w - 120) / Math.max(1, maxX)), gapY = Math.min(78, (h - 122) / Math.max(1, rows - 1)), Y = y => 62 + Math.max(0, (h - 122 - (rows - 1) * gapY) / 2) + y * gapY;
      g.clearRect(0, 0, w, h);
      if (type !== 'single') { g.fillStyle = 'rgba(63,143,95,.05)'; rr(g, 20, 14, (type === 'reconstituted' ? X(1.35) : w - 20) - 20, h - 28, 18); g.fill(); txt(g, 'One household', 30, 28, { c: INK3, px: 11.5 }); }
      else { const hx = w / 2, hy = h / 2 + 10; g.fillStyle = 'rgba(63,143,95,.08)'; g.beginPath(); g.moveTo(hx - 70, hy - 10); g.lineTo(hx, hy - 70); g.lineTo(hx + 70, hy - 10); g.lineTo(hx + 56, hy - 10); g.lineTo(hx + 56, hy + 60); g.lineTo(hx - 56, hy + 60); g.lineTo(hx - 56, hy - 10); g.closePath(); g.fill(); }
      f[3].forEach(([a, b, k], i) => { const A = f[2][a], B = f[2][b], ax = X(A[0]), ay = Y(A[1]), bx = X(B[0]), by = Y(B[1]), uu = cl(u * 1.6 - i * 0.12); g.save(); g.globalAlpha = uu; g.strokeStyle = k === 'd' ? INK3 : k === 's' ? C.coral : INK2; g.lineWidth = 2; if (k === 'd' || k === 's') g.setLineDash([5, 5]); if (k === 'm') { g.beginPath(); g.moveTo(ax, ay - 12); g.lineTo(lerp(ax, bx, uu), ay - 12); g.moveTo(ax, ay - 7); g.lineTo(lerp(ax, bx, uu), ay - 7); g.stroke(); } else { g.beginPath(); g.moveTo(ax, ay + 4); g.lineTo(lerp(ax, bx, uu), lerp(ay + 4, by - 26, uu)); g.stroke(); } g.restore(); });
      f[2].forEach((p, i) => { const x = X(p[0]), y = Y(p[1]), s = (p[2] === 'c' ? 8 : 11) * cl(u * 1.5 - i * 0.08); if (s > 0.5) person(g, x, y, s, ROLE[p[2]]); });
      [['Grandparents', 'g', 88], ['Children', 'c', 158], ['Adults', 'a', 216]].forEach(([s, k, x]) => { g.fillStyle = ROLE[k]; g.beginPath(); g.arc(w - x - 14, h - 14, 4, 0, TAU); g.fill(); txt(g, s, w - x - 6, h - 14, { c: INK2, px: 12 }); });
    });
    ui();
  };

  /* ---------- which live models belong to which lecture ---------- */
  const MAP = {
    'k3-1-1': ['lens'], 'k3-2-1': ['agents'], 'k3-3-1': ['family'], 'k3-3-2': ['demography'], 'k3-4-3': ['prophecy'], 'k3-5-1': ['crimefunnel'], 'k3-5-2': ['strain'], 'k3-6-1': ['lorenz', 'mobility'], 'k3-6-3': ['effects'], 'k3-7-1': ['sampling'], 'k3-7-2': ['pet'],
    'si-1-1': ['pet'], 'si-1-3': ['sampling'], 'si-1-4': ['pet'], 'si-1-5': ['pet'], 'si-1-7': ['pet', 'sampling'], 'si-2-3': ['agents'], 'si-3-2': ['lorenz'], 'si-3-3': ['mobility'], 'si-3-4': ['lorenz'], 'si-3-7': ['lens'],
    'si-4-1': ['family'], 'si-4-2': ['lens'], 'si-4-5': ['demography'], 'si-5-1': ['lens'], 'si-5-6': ['prophecy'], 'si-6-2': ['crimefunnel'], 'si-6-3': ['strain'], 'si-6-4': ['prophecy', 'lens'], 'si-6-6': ['amplify'], 'si-7-2': ['lens'], 'si-7-3': ['news'], 'si-7-5': ['effects'],
    'sa-1-2': ['agents'], 'sa-1-5': ['lens'], 'sa-2-2': ['pet'], 'sa-2-3': ['pet', 'sampling'], 'sa-2-4': ['pet'], 'sa-3-1': ['family'], 'sa-3-2': ['lens'], 'sa-3-3': ['lens'], 'sa-3-7': ['demography'],
    'sl-1-1': ['lens'], 'sl-1-2': ['lens'], 'sl-1-3': ['mobility'], 'sl-1-4': ['prophecy'], 'sl-2-4': ['lorenz'], 'sl-3-1': ['lens'], 'sl-3-3': ['news', 'amplify'], 'sl-3-5': ['effects'], 'sl-4-2': ['lens'],
  };
  const NAMES = {
    sampling: ['Draw a sample', 'Research methods'], pet: ['Weigh up a method', 'Research methods'],
    agents: ['Who socialises you?', 'Identity and socialisation'], lens: ['Look through a theory', 'Identity and socialisation'], family: ['Family and household types', 'Family'], demography: ['Build a population', 'Family'],
    lorenz: ['How unequal is it?', 'Inequality'], mobility: ['Open or closed?', 'Inequality'],
    prophecy: ['The self-fulfilling prophecy', 'Education'],
    crimefunnel: ['The dark figure of crime', 'Crime and deviance'], strain: ['Merton\'s five adaptations', 'Crime and deviance'], amplify: ['How a moral panic grows', 'Crime and deviance'],
    news: ['Be the gatekeeper', 'Media'], effects: ['Media effects: four models', 'Media'],
  };
  window.Widgets = {
    has: lid => !!MAP[lid], list: lid => MAP[lid] || [], count: Object.keys(NAMES).filter(k => W[k]).length,
    all: () => Object.keys(NAMES).filter(k => W[k]).map(k => ({ name: k, title: NAMES[k][0], group: NAMES[k][1], lectures: Object.keys(MAP).filter(l => MAP[l].includes(k)) })),
    mount(name, el, opts) { try { W[name](el, opts); } catch (e) { el.remove(); if (window.console) console.error('model ' + name, e); } },
    clear() { kills.forEach(k => { try { k(); } catch (e) { } }); kills.clear(); },
  };
})();
