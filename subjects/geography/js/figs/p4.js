/* Fresh Geography figures, Paper 4: geographical investigations (lessons f1-1 to f3-3). Format: js/fig.js.
   Numbers are model data, like the hypothetical data in the lessons, unless the lesson gives them. */
(function (G) {
  'use strict';
  const wrap = (s, n) => { const L = []; let cur = ''; String(s).split(' ').forEach(w => { if (cur && (cur + ' ' + w).length > n) { L.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }); if (cur) L.push(cur); return L.join('\n'); };
  const ink = c => ({ style: 'fill:' + c });
  const trim = (v, d) => String(+(+v).toFixed(d)).replace('-', '−');
  const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
  const mark = (f, x, y, ok, p) => ok
    ? f.path(`M${x - 7} ${y} l5 5.5 l9 -11`, { stroke: f.C.good, 'stroke-width': 2.8 }, p)
    : f.path(`M${x - 5.5} ${y - 5.5} l11 11 M${x + 5.5} ${y - 5.5} l-11 11`, { stroke: f.C.bad, 'stroke-width': 2.8 }, p);
  const pole = (f, x, y, h, p) => { const g = f.g({}, p); for (let i = 0; i < 4; i++) f.rect(x - 2.5, y - h + i * h / 4, 5, h / 4, { fill: i % 2 ? '#fff' : f.C.warm, stroke: f.C.ink2, 'stroke-width': 0.6 }, g); return g; };

  /* ---------------- f1-1 The route to enquiry ---------------- */
  G.def('p4-route-enquiry', {
    t: 'The route to geographical enquiry', k: 'sim', h: 400,
    c: 'Step through the seven stages with one enquiry: do pedestrian numbers fall with distance from the centre of the CBD? The evaluation at stage 7 often suggests a new hypothesis, so the route is a loop.',
    draw(f) {
      const C = f.C, cx = 320, cy = 205, rx = 205, ry = 140, N = 7;
      const ang = i => (-90 + i * 360 / N) * Math.PI / 180, at = a => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
      const names = ['Issue', 'Objectives', 'Collect\ndata', 'Select and\ncollate', 'Present', 'Analyse', 'Conclude,\nevaluate'];
      const mids = ['Do pedestrian\nnumbers fall?', 'Counts and\ndistances', '10-minute counts\nat every site', 'Results put\ntogether', 'A scatter graph', 'Describe and\nexplain', 'Accept, reject or\npartly accept'];
      const arcs = [];
      for (let i = 0; i < N; i++) {
        const p0 = at(ang(i) + 0.21), p1 = at(ang(i + 1) - 0.21);
        arcs.push(f.arrowPath(`M${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A${rx} ${ry} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`, { stroke: C.grey, 'stroke-width': 1.8 }));
      }
      const nodes = names.map((nm, i) => {
        const [x, y] = at(ang(i));
        const c = f.circle(x, y, 18, { fill: C.paper, stroke: C.ink3, 'stroke-width': 1.6 });
        const t = f.text(x, y + 5.5, String(i + 1), { cls: 'b', al: 'middle' });
        const ox = Math.cos(ang(i)), oy = Math.sin(ang(i)), al = ox > 0.3 ? 'start' : ox < -0.3 ? 'end' : 'middle';
        f.text(x + ox * 30, y + oy * 30 + (al === 'middle' ? (oy < 0 ? -2 : 14) : oy < 0 ? -4 : 6), nm, { cls: 'sm', al });
        return { c, t };
      });
      const loopT = f.text(214, 58, 'Starts again', { cls: 'sm mute', al: 'end' });
      const stageT = f.text(cx, 192, '', { cls: 'lg b', al: 'middle' }), midT = f.text(cx, 220, '', { cls: 'sm', al: 'middle' });
      f.steps([
        ['Issue, question or problem.', 'A topic is noticed through observation, discussion or reading, and turned into a hypothesis: <b>pedestrian numbers decrease with distance from the centre of the CBD</b>.'],
        ['Objectives defined.', 'Decide what data is relevant and how to collect it: <b>pedestrian counts</b> at sites along a transect, and each site\'s <b>distance</b> from the centre.'],
        ['Collection of data.', 'Fieldwork collects <b>primary data</b>: 10-minute counts at every site, all at the same time, timed with a stopwatch.'],
        ['Selection and collation.', 'The group\'s results are put together in one table, and the useful data is chosen.'],
        ['Presentation.', 'Results are shown in a suitable graph or map: here a <b>scatter graph</b> of count against distance, with a best-fit line.'],
        ['Analysis and interpretation.', 'Describe the pattern with figures, then explain it with geographical ideas: fewer shops and offices away from the centre, as land values fall.'],
        ['Conclusion and evaluation.', 'Accept, reject or partly accept the hypothesis with figures, judge the method, and suggest further work. The evaluation often suggests a <b>new hypothesis</b>, and the route starts again.']
      ], i => {
        nodes.forEach((n, k) => { f.set(n.c, { fill: k === i ? C.teal : k < i ? '#d4e6e3' : C.paper, stroke: k <= i ? C.teal : C.ink3 }); f.set(n.t, { cls: k === i ? 't b w' : 't b' }); });
        arcs.forEach((a, k) => { const col = k === N - 1 ? (i === N - 1 ? C.clay : C.grey) : k < i ? C.teal : C.grey; f.set(a, { stroke: col, 'marker-end': f.marker(col) }); });
        f.set(loopT, { cls: i === N - 1 ? 't sm b' : 't sm mute' });
        f.say(stageT, 'Stage ' + (i + 1)); f.say(midT, mids[i]);
      });
    }
  });

  G.def('p4-hypothesis-check', {
    t: 'Is it a testable hypothesis?', k: 'sim', h: 300,
    c: 'Pick a statement and decide for yourself, then press Check it to see which of the four tests it passes. The statements come from the lesson.',
    draw(f) {
      const C = f.C;
      const S = [
        ['Rivers change as they go along.', [1, 0, 0, 0], 'Too vague', 'Which feature changes, and which way? Nothing in it can be measured, so it cannot be tested.'],
        ['The mean depth of the river increases with distance downstream.', [1, 1, 1, 1], 'Testable', 'One measurable variable (depth), a direction (increases) and a geographical idea (the <b>Bradshaw model</b>).'],
        ['Do tourists like the National Park?', [0, 0, 0, 0], 'A question', 'It is a question, so it is a guiding question at best, and "like" is not defined. A rating scale could turn it into a hypothesis.'],
        ['Some people shop in the town centre.', [1, 1, 0, 0], 'Cannot be wrong', 'It will always be accepted, so it tests nothing. It needs a direction or a comparison.'],
        ['The CBD has better waste collection compared with the suburbs.', [1, 1, 1, 1], 'Testable', 'The syllabus example: it compares two named areas, waste collection can be observed and counted, and it is built on the idea of the <b>CBD</b>.']
      ];
      const tests = ['A statement', 'Can be measured', 'Says which way', 'Geographical idea'];
      f.rect(20, 14, 600, 94, { fill: '#fff', stroke: C.line, rx: 10 });
      const st = f.text(320, 60, '', { al: 'middle' });
      const icons = tests.map((t, k) => { const y = 150 + k * 38; f.circle(46, y - 5, 13, { fill: C.paper, stroke: C.line }); f.text(72, y, t, { cls: 'sm', al: 'start' }); return { y, g: f.g() }; });
      f.rect(372, 128, 248, 150, { fill: C.paper, stroke: C.line, rx: 10 });
      const verdT = f.text(496, 198, '', { cls: 'lg b', al: 'middle' }), subT = f.text(496, 230, '', { cls: 'sm mute', al: 'middle' });
      let cur = 0, shown = false;
      const upd = () => {
        const s = S[cur], txt = wrap(s[0], 34), n = txt.split('\n').length;
        f.set(st, { y: 67 - (n - 1) * 11 }); f.say(st, txt);
        icons.forEach((ic, k) => { f.clear(ic.g); if (shown) mark(f, 46, ic.y - 5, !!s[1][k], ic.g); else f.text(46, ic.y, '?', { cls: 'sm b mute', al: 'middle' }, ic.g); });
        const pass = s[1].reduce((a, b) => a + b, 0);
        f.say(verdT, shown ? s[2] : 'Testable?'); f.set(verdT, shown ? ink(pass === 4 ? C.good : C.bad) : { style: null });
        f.say(subT, shown ? `Passes ${pass} of 4 tests` : 'Decide, then check');
        f.out(shown ? `<b>${s[2]}.</b> ${s[3]}` : 'Is it a <b>statement</b>, with something to <b>measure</b>, a <b>direction</b> and a <b>geographical idea</b>? Decide, then press Check it.');
      };
      f.choice({ l: 'Statement', o: ['1', '2', '3', '4', '5'], v: 0, on: i => { cur = i; shown = false; upd(); } });
      f.btn('Check it', () => { shown = true; upd(); });
      upd();
    }
  });

  /* ---------------- f1-2 Sampling and safety ---------------- */
  G.def('p4-sampling', {
    t: 'Sampling pebbles on a beach', k: 'sim', h: 390,
    c: 'Each dot is a pebble, drawn by its size, on a beach with three zones. Choose a method and a sample size, then compare the sample mean with the true mean of all 300 pebbles. Model data, not a real beach.',
    draw(f) {
      const C = f.C, R = f.rand(11), P = [], X0 = 60, X1 = 600, AY = 322, X = v => X0 + (X1 - X0) * v / 120;
      f.rect(0, 26, 24, 198, { fill: C.sea, stroke: 'none' });
      f.rect(24, 26, 300, 198, { fill: '#e7d6a6', stroke: 'none' });
      f.rect(324, 26, 176, 198, { fill: C.sand, stroke: 'none' });
      f.rect(500, 26, 118, 198, { fill: '#ddd2ba', stroke: 'none' });
      f.rect(618, 26, 22, 198, { fill: C.rock, stroke: 'none' });
      [324, 500].forEach(x => f.line(x, 26, x, 224, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '4 4' }));
      f.text(4, 21, 'Sea', { cls: 'sm mute', al: 'start' }); f.text(636, 21, 'Cliff', { cls: 'sm mute', al: 'end' });
      [['Lower beach 50%', 174], ['Middle 30%', 412], ['Upper 20%', 559]].forEach(([s, x]) => f.text(x, 245, s, { cls: 'sm', al: 'middle' }));
      const ZB = [26, 48, 80], ZS = [16, 20, 30], ZC = [7, 19, 26.5];
      for (let c = 0; c < 30; c++) for (let r = 0; r < 10; r++) {
        const z = c < 15 ? 0 : c < 24 ? 1 : 2, v = Math.max(8, Math.round(ZB[z] + (c - ZC[z]) * 1.3 + (R() - 0.5) * ZS[z]));
        const x = 40 + c * 19.6 + (R() - 0.5) * 7, y = 36 + r * 19 + (R() - 0.5) * 7, rr = 2 + v / 28;
        P.push({ c, r, z, v, rr, el: f.circle(x, y, rr, { fill: C.rock, stroke: C.rock2, 'stroke-width': 0.8 }) });
      }
      const trueMean = P.reduce((s, p) => s + p.v, 0) / P.length;
      f.line(X0, AY, X1, AY, {});
      for (let v = 0; v <= 120; v += 20) { f.line(X(v), AY, X(v), AY + 5, {}); f.text(X(v), AY + 21, String(v), { cls: 'sm mute', al: 'middle' }); }
      f.text(X1, AY + 47, 'Pebble size (mm)', { cls: 'sm', al: 'end' });
      const dots = f.g();
      const tl = f.line(X(trueMean), 282, X(trueMean), AY, { stroke: C.good, 'stroke-width': 2, 'stroke-dasharray': '4 3' });
      const tt = f.text(f.clamp(X(trueMean), 100, 540), 276, `True mean ${Math.round(trueMean)} mm`, Object.assign({ cls: 'sm b halo', al: 'middle' }, ink(C.good)));
      const sl = f.line(0, 308, 0, AY, { stroke: C.warm, 'stroke-width': 3 });
      const stx = f.text(0, 302, '', Object.assign({ cls: 'sm b halo', al: 'middle' }, ink(C.warm)));
      void tl; void tt;
      let method = 0, seed = 1, off = 0.5;
      const pickRandom = (list, k, rnd) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, k); };
      const n = f.slider({ l: 'Sample size', min: 6, max: 60, step: 3, v: 15, u: 'pebbles', on: () => upd() });
      f.choice({ l: 'Method', o: ['Random', 'Systematic', 'Stratified'], v: 0, on: i => { method = i; upd(); } });
      f.btn('New sample', () => { seed++; off = (off + 0.37) % 1; upd(); });
      function upd() {
        const k = n.get(), rnd = f.rand(seed * 97 + k);
        let S = [], extra = '';
        if (method === 0) { S = pickRandom(P, k, rnd); }
        else if (method === 1) {
          const nr = f.clamp(Math.round(Math.sqrt(k / 3)), 1, 10), nc = f.clamp(Math.round(k / nr), 1, 30);
          for (let a = 0; a < nc; a++) for (let b = 0; b < nr; b++) { const c = Math.floor((a + off) * 30 / nc), r = Math.floor((b + 0.5) * 10 / nr); S.push(P[c * 10 + r]); }
          extra = ` Points at a regular interval: every ${trim(30 / nc, 1)} columns and every ${trim(10 / nr, 1)} rows. Quick, and spread evenly across the beach.`;
        } else {
          const share = [50, 30, 20], cnt = share.map(s => Math.round(s / 100 * k)); cnt[0] += k - cnt.reduce((a, b) => a + b, 0);
          [0, 1, 2].forEach(z => { S = S.concat(pickRandom(P.filter(p => p.z === z), cnt[z], rnd)); });
          extra = ` In proportion to each zone: 50 ÷ 100 × ${k} = ${cnt[0]} from the lower beach, ${cnt[1]} from the middle, ${cnt[2]} from the upper beach, chosen at random inside each zone.`;
        }
        const on = new Set(S);
        P.forEach(p => f.set(p.el, on.has(p) ? { fill: C.warm, stroke: C.ink, 'stroke-width': 1.2, r: p.rr + 1.5 } : { fill: C.rock, stroke: C.rock2, 'stroke-width': 0.8, r: p.rr }));
        f.clear(dots); S.forEach(p => f.circle(X(p.v), AY, 2.6, { fill: C.warm, stroke: 'none', opacity: 0.55 }, dots));
        const m = S.reduce((s, p) => s + p.v, 0) / S.length, err = Math.abs(m - trueMean);
        f.set(sl, { x1: X(m), x2: X(m) }); f.set(stx, { x: f.clamp(X(m), 100, 540) }); f.say(stx, `Sample mean ${Math.round(m)} mm`);
        const zc = [0, 1, 2].map(z => S.filter(p => p.z === z).length);
        if (method === 0) extra = ` Every pebble had an equal chance, so there is no bias from the person choosing, but by chance it took ${zc[0]} from the lower beach, ${zc[1]} from the middle and ${zc[2]} from the upper beach.`;
        f.out(`<b>${['Random', 'Systematic', 'Stratified'][method]} sample of ${S.length}</b>: sample mean <b>${Math.round(m)} mm</b>, true mean ${Math.round(trueMean)} mm, out by ${Math.round(err)} mm.${extra}${k <= 12 ? ' A small sample is easily thrown off by one unusual pebble.' : ''}`);
      }
      upd();
    }
  });

  G.def('p4-risk-matrix', {
    t: 'Rating the risk of a hazard', k: 'sim', h: 330,
    c: 'Pick a hazard from the lesson\'s risk assessment, then put the precautions in place and watch the risk fall. The ratings are one example; a real risk assessment rates each hazard for the actual site and day.',
    draw(f) {
      const C = f.C, x0 = 210, y0 = 28, cw = 120, ch = 76;
      const HZ = [
        ['Deep water', 'being swept off your feet', [2, 3], [1, 3], 'stay below knee depth, check the weather and the flow first, and work in groups with an adult'],
        ['Traffic', 'being hit by a vehicle', [2, 3], [1, 3], 'stand back from the kerb, never step into the road, and wear high-visibility vests'],
        ['Tides, cliffs', 'rock falls, or being cut off by the tide', [2, 3], [1, 3], 'keep away from the cliff foot, check tide times and work on a falling tide'],
        ['Slippery rocks', 'falls and injury', [3, 2], [1, 2], 'wear boots with grip, enter where the bank is low, and carry a first aid kit'],
        ['Weather', 'sunburn, heatstroke or cold', [3, 1], [1, 1], 'sunscreen, water, and warm or waterproof clothing; cancel in storms'],
        ['Polluted water', 'infection through cuts', [2, 2], [1, 2], 'cover cuts, wear gloves, and wash hands before eating']
      ];
      const LN = ['Unlikely', 'Possible', 'Likely'], SN = ['Minor', 'Serious', 'Major'];
      const cell = (L, S) => [x0 + (S - 1) * cw + cw / 2, y0 + (3 - L) * ch + ch / 2];
      for (let L = 1; L <= 3; L++) for (let S = 1; S <= 3; S++) {
        const sc = L * S, x = x0 + (S - 1) * cw, y = y0 + (3 - L) * ch;
        f.rect(x, y, cw, ch, { fill: sc <= 2 ? '#dcebd5' : sc <= 4 ? '#f5e5bd' : '#f2cbc2', stroke: C.paper, 'stroke-width': 2 });
        f.text(x + 9, y + 20, String(sc), { cls: 'sm mute', al: 'start' });
      }
      LN.forEach((s, i) => f.text(x0 - 10, y0 + (2 - i) * ch + ch / 2 + 5, s, { cls: 'sm', al: 'end' }));
      SN.forEach((s, i) => f.text(x0 + i * cw + cw / 2, y0 + 3 * ch + 22, s, { cls: 'sm', al: 'middle' }));
      f.text(x0 + 1.5 * cw, y0 + 3 * ch + 50, 'How serious the harm is', { cls: 'sm b', al: 'middle' });
      f.text(52, y0 + 1.5 * ch, 'How likely', { cls: 'sm b', al: 'middle', transform: `rotate(-90 52 ${y0 + 1.5 * ch})` });
      const g = f.g();
      let hz = 0, pre = 0;
      const upd = () => {
        const h = HZ[hz], a = h[2], b = h[3], A = cell(a[0], a[1]), B = cell(b[0], b[1]);
        f.clear(g);
        if (pre) { f.arrow(A[0], A[1] + (B[1] > A[1] ? 13 : -13), B[0], B[1] + (B[1] > A[1] ? -15 : 15), { stroke: C.ink, 'stroke-width': 2 }, g); f.circle(A[0], A[1], 11, { fill: 'none', stroke: C.ink3, 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }, g); f.circle(B[0], B[1], 12, { fill: C.good, stroke: '#fff', 'stroke-width': 2 }, g); }
        else f.circle(A[0], A[1], 12, { fill: C.bad, stroke: '#fff', 'stroke-width': 2 }, g);
        const lvl = s => s <= 2 ? 'low' : s <= 4 ? 'medium' : 'high', s1 = a[0] * a[1], s2 = b[0] * b[1];
        f.out(`<b>${h[0]}</b>: the risk is ${h[1]}. ${LN[a[0] - 1]} × ${SN[a[1] - 1].toLowerCase()}: score ${a[0]} × ${a[1]} = <b>${s1}</b>, a ${lvl(s1)} risk.` + (pre ? ` With precautions (${h[4]}) the harm becomes less likely: ${b[0]} × ${b[1]} = <b>${s2}</b>, a ${lvl(s2)} risk.` : ' Now put the precautions in place.'));
      };
      f.choice({ l: 'Hazard', o: HZ.map(h => h[0]), v: 0, on: i => { hz = i; upd(); } });
      f.choice({ l: 'Precautions', o: ['None yet', 'In place'], v: 0, on: i => { pre = i; upd(); } });
      upd();
    }
  });

  /* ---------------- f2-1 Questionnaires ---------------- */
  G.def('p4-questionnaire-sheet', {
    t: 'The layout of a questionnaire', k: 'dia', h: 420,
    c: 'A street questionnaire sheet, with about six to ten questions in a mix of formats. Tap a label, or press Hide labels and name each part.',
    draw(f) {
      const C = f.C, L = 208, Rx = 432;
      f.rect(L, 14, Rx - L, 398, { fill: '#fff', stroke: C.ink3, 'stroke-width': 1.2, rx: 6 });
      f.rect(290, 6, 60, 16, { fill: C.grey, stroke: C.ink3, rx: 4 });
      f.text(320, 48, 'Shopping survey', { cls: 'sm b', al: 'middle' });
      const bar = (x, y, w) => f.line(x, y, x + w, y, { stroke: C.line, 'stroke-width': 4 });
      bar(224, 64, 190); bar(224, 74, 176); bar(224, 84, 120);
      [[224, 98], [324, 98], [224, 116], [324, 116]].forEach(([x, y]) => { f.rect(x, y, 92, 14, { fill: 'none', stroke: C.line, 'stroke-width': 1 }); bar(x + 5, y + 7, 30); });
      const box = (x, y) => f.rect(x, y - 6, 11, 11, { fill: '#fff', stroke: C.ink3, 'stroke-width': 1 });
      const q = (n, y) => { f.text(222, y + 4, String(n), { cls: 'sm b', al: 'start' }); bar(240, y, 160); };
      q(1, 150); box(240, 168); bar(256, 168, 22); box(296, 168); bar(312, 168, 16);
      q(2, 196); for (let i = 0; i < 5; i++) { box(240 + i * 38, 214); bar(255 + i * 38, 214, 16); }
      q(3, 242); for (let i = 0; i < 5; i++) box(252 + i * 32, 260);
      q(4, 288); f.rect(240, 300, 176, 42, { fill: '#fff', stroke: C.line, 'stroke-width': 1 });
      f.text(320, 378, 'Thank you', { cls: 'sm', al: 'middle' });
      f.label(380, 42, 'Title', { at: [450, 42], al: 'start', d: 'says what the survey is about.' });
      f.label(428, 112, 'Date, time, place', { at: [450, 112], al: 'start', d: 'the date, time, location and name of the surveyor identify every sheet afterwards.' });
      f.label(420, 214, 'Multiple choice', { at: [450, 214], al: 'start', d: 'tick boxes that are easy to tally and graph. Offer every likely answer, and add "Other".' });
      f.label(416, 320, 'Open question', { at: [450, 320], al: 'start', d: 'answered in the person\'s own words: detailed, but slow to record and hard to group.' });
      f.label(224, 74, 'Introduction', { at: [190, 74], al: 'end', d: 'read out first: who you are, what the survey is for, that it takes two minutes and that answers are anonymous.' });
      f.label(240, 168, 'Closed question', { at: [190, 168], al: 'end', d: 'a fixed choice such as Yes or No: quick and easy to count, but with little detail.' });
      f.label(252, 260, 'Rating scale', { at: [190, 260], al: 'end', d: 'for example 1 (very poor) to 5 (very good): turns an opinion into a number, though people may pick the middle.' });
      f.label(286, 374, 'Polite ending', { at: [190, 374], al: 'end', d: 'finish with thank you: people gave you their time.' });
    }
  });

  G.def('p4-question-judge', {
    t: 'Good question or poor question?', k: 'sim', h: 300,
    c: 'Read each question as it would be printed, decide whether it is good or poor, then see why. The questions come from the lesson.',
    draw(f) {
      const C = f.C;
      const Q = [
        ['Don\'t you agree the new car park is ugly and spoils the town?', '', 0, 'Poor: leading', 'It is a <b>leading question</b>: "don\'t you agree" and "ugly" push people to say yes, and it asks two things at once. Better: What is your opinion of the new car park? Very good / Good / Neither / Poor / Very poor.'],
        ['What is your opinion of the new car park?', 'Very good / Good / Neither / Poor / Very poor', 1, 'Good', 'Neutral, about one idea, and the <b>rating scale</b> makes it quick to record and count.'],
        ['How often do you come here?', '', 0, 'Poor: vague', '"Often" means different things to different people. Give categories: Every day / Once a week / Once a month / Less often.'],
        ['How often do you visit this shopping centre?', 'Every day / Once a week / Once a month / Less often', 1, 'Good', 'Clear, with set <b>categories</b>, so everyone\'s answers can be compared.'],
        ['How old are you exactly?', '', 0, 'Poor: too personal', 'Exact age is too personal. Offer <b>age bands</b>: under 18, 18 to 40, 41 to 64, 65 and over.'],
        ['How did you travel here today?', 'Car / Bus / Walk / Cycle', 0, 'Poor: no "Other"', 'A <b>multiple-choice</b> question must offer every likely answer. Without "Other", someone who came by train cannot answer truthfully.'],
        ['How did you travel here today?', 'Car / Bus / Walk / Cycle / Other', 1, 'Good', 'A <b>closed</b>, multiple-choice question with "Other": quick to tally and graph.'],
        ['Where have you travelled from today?', 'Town, village or district only', 1, 'Good', 'The key question for a <b>sphere of influence</b>. It asks only for the town or district, not a full address, so it is not too personal.']
      ];
      f.rect(30, 14, 580, 186, { fill: '#fff', stroke: C.line, rx: 10 });
      const numT = f.text(48, 42, '', { cls: 'sm mute', al: 'start' }), scoreT = f.text(592, 42, '', { cls: 'sm mute', al: 'end' });
      const qT = f.text(320, 90, '', { al: 'middle' }), oT = f.text(320, 150, '', { cls: 'sm mute', al: 'middle' });
      const res = f.g();
      let i = 0, done = false, right = 0, tried = 0;
      const bG = f.btn('Good question', () => judge(1)), bP = f.btn('Poor question', () => judge(0)), bN = f.btn('Next', () => { i = (i + 1) % Q.length; show(); });
      function show() {
        done = false; const q = Q[i];
        f.say(numT, `Question ${i + 1} of ${Q.length}`); f.say(scoreT, tried ? `Score ${right} of ${tried}` : '');
        const qt = wrap(q[0], 34), qn = qt.split('\n').length; f.set(qT, { y: 86 - (qn - 1) * 12 }); f.say(qT, qt);
        f.set(oT, { y: 86 + qn * 13 + 22 }); f.say(oT, q[1] ? wrap(q[1], 36) : '(no answer choices)');
        f.clear(res); bG.disabled = false; bP.disabled = false; bN.disabled = true;
        f.out('Is this a good question for a street questionnaire? Think about <b>wording</b>, <b>format</b> and whether it is too personal.');
      }
      function judge(v) {
        if (done) return; done = true; tried++; const q = Q[i], ok = v === q[2]; if (ok) right++;
        f.say(scoreT, `Score ${right} of ${tried}`);
        f.clear(res); mark(f, 52, 248, ok, res);
        f.text(76, 255, (ok ? 'Right. ' : 'Not quite. ') + q[3], Object.assign({ cls: 'lg b', al: 'start' }, ink(q[2] ? C.good : C.bad)), res);
        bG.disabled = true; bP.disabled = true; bN.disabled = false;
        f.out(q[4]);
      }
      show();
    }
  });

  /* ---------------- f2-2 Observation ---------------- */
  G.def('p4-field-sketch', {
    t: 'Drawing a field sketch', k: 'sim', h: 380,
    c: 'Step through the order for drawing a field sketch of a river valley. Notice how a label names a feature but an annotation describes or explains it.',
    draw(f) {
      const C = f.C, gs = [];
      const step = () => { const g = f.g({ display: 'none' }); gs.push(g); return g; };
      const g0 = step(), g1 = step(), g2 = step(), g3 = step(), g3b = step(), g4 = step(), g5 = step();
      f.rect(30, 20, 580, 280, { fill: '#fffefa', stroke: C.ink, 'stroke-width': 1.6 }, g0);
      const sk = { stroke: C.ink, 'stroke-width': 1.6 };
      f.path(f.smooth([[30, 92], [110, 72], [200, 96], [300, 84], [400, 62], [500, 88], [610, 76]]), sk, g1);
      f.path(f.smooth([[30, 142], [120, 170], [200, 198], [262, 214]]), sk, g1);
      f.path(f.smooth([[610, 132], [520, 166], [430, 200], [372, 214]]), sk, g1);
      const ctr = [[322, 206], [352, 220], [338, 237], [282, 251], [248, 269], [262, 287], [300, 299]];
      const Lb = [], Rb = [];
      ctr.forEach((p, i) => { const a = ctr[Math.max(0, i - 1)], b = ctr[Math.min(ctr.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = 2 + i * 3.6; Lb.push([p[0] + dy / l * w, p[1] - dx / l * w]); Rb.push([p[0] - dy / l * w, p[1] + dx / l * w]); });
      f.poly(Lb.concat(Rb.slice().reverse()), { fill: C.water, stroke: 'none' }, g1);
      f.path(f.smooth(Lb), sk, g1); f.path(f.smooth(Rb), sk, g1);
      for (let k = 0; k < 6; k++) { const x = 226 + k * 4, y = 258 + k * 3.6; f.line(x, y, x - 7, y + 3, { stroke: C.ink2, 'stroke-width': 1.2 }, g2); }
      f.path(f.smooth([[226, 256], [232, 262], [236, 270], [240, 280]]), { stroke: C.ink, 'stroke-width': 2.4 }, g2);
      for (let k = 0; k < 14; k++) f.circle(268 + (k % 5) * 5 + (k > 9 ? 4 : 0), 262 + Math.floor(k / 5) * 6, 0.9, { fill: C.ink2, stroke: 'none' }, g2);
      [[380, 232, 520, 226], [420, 260, 600, 252], [60, 260, 200, 268]].forEach(([a, b, c, d]) => f.line(a, b, c, d, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '2 4' }, g2));
      [[150, 178], [172, 186], [462, 186], [486, 180]].forEach(([x, y]) => { f.line(x, y, x, y + 8, { stroke: C.ink2, 'stroke-width': 1.2 }, g2); f.circle(x, y - 3, 5, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.2 }, g2); });
      f.rect(470, 236, 22, 12, { fill: 'none', stroke: C.ink2, 'stroke-width': 1.2 }, g2); f.path('M468 236 L481 228 L494 236', { stroke: C.ink2, 'stroke-width': 1.2 }, g2);
      const lab = (x, y, s, ax, ay, g, al) => { if (ax != null) f.line(ax, ay, x, y, { stroke: C.ink2, 'stroke-width': 1 }, g); f.text(x + (al === 'end' ? -2 : 2), y + 5, s, { cls: 'sm halo', al: al || 'start' }, g); };
      [g3, g4].forEach(g => {
        f.line(446, 46, 432, 64, { stroke: C.ink2, 'stroke-width': 1 }, g); f.text(448, 46, 'Skyline', { cls: 'sm halo', al: 'start' }, g);
        f.line(560, 128, 540, 156, { stroke: C.ink2, 'stroke-width': 1 }, g); f.text(600, 124, 'Valley side', { cls: 'sm halo', al: 'end' }, g);
        f.text(596, 238, 'Floodplain', { cls: 'sm halo', al: 'end' }, g);
      });
      lab(130, 230, 'River cliff', 236, 262, g3b); lab(346, 268, 'Slip-off slope', 274, 270, g3b);
      f.line(236, 262, 160, 236, { stroke: C.ink2, 'stroke-width': 1 }, g4);
      f.text(44, 210, 'River cliff, 2 m high,\nundercut by erosion', { cls: 'sm halo', al: 'start' }, g4);
      f.line(274, 270, 344, 262, { stroke: C.ink2, 'stroke-width': 1 }, g4);
      f.text(348, 266, 'Slip-off slope:\nsand deposited', { cls: 'sm halo', al: 'start' }, g4);
      f.text(320, 328, 'Meander at site 3', { cls: 'b', al: 'middle' }, g5);
      f.text(320, 360, 'Facing north · 12 March · 10.00', { cls: 'sm', al: 'middle' }, g5);
      const show = [[g0], [g0, g1], [g0, g1, g2], [g0, g1, g2, g3, g3b], [g0, g1, g2, g4], [g0, g1, g2, g4, g5]];
      f.steps([
        ['Frame.', 'Draw a rectangle the same shape as the view.'],
        ['Main lines.', 'Draw the main lines first: the <b>skyline</b>, the valley sides and the river channel.'],
        ['Key features.', 'Add only the features that matter for the hypothesis: the river cliff, the slip-off slope, trees, hedges and a farm. Leave out clutter such as parked cars. No shading: it is not art.'],
        ['Labels.', 'A <b>label</b> names a feature: "River cliff". Each label points exactly to its feature.'],
        ['Annotations.', 'An <b>annotation</b> describes or explains: "River cliff, 2 m high, undercut by erosion" earns more than a name.'],
        ['Title and details.', 'Add a title, the location, the <b>direction you faced</b>, and the date and time, so the view can be found and checked again.']
      ], i => gs.forEach(g => f.set(g, { display: show[i].includes(g) ? null : 'none' })));
    }
  });

  G.def('p4-photo', {
    t: 'An annotated photograph', k: 'dia', h: 340,
    c: 'A fieldwork photograph of a groyne, taken facing south out to sea, so west is on the right. Tap a label, or press Hide labels and name each one.',
    draw(f) {
      const C = f.C;
      f.rect(40, 20, 560, 270, { fill: C.sky, stroke: 'none' });
      f.rect(40, 86, 560, 70, { fill: C.sea, stroke: 'none' });
      for (let i = 0; i < 5; i++) f.path(`M${60 + i * 110} ${104 + (i % 2) * 22} q14 -5 28 0 t28 0`, { stroke: C.water2, 'stroke-width': 1 });
      f.poly([[470, 156], [500, 96], [540, 70], [600, 64], [600, 156]], { fill: C.rock, stroke: C.rock2, 'stroke-width': 1 });
      f.rect(40, 156, 560, 134, { fill: C.sand, stroke: 'none' });
      f.poly([[309, 232], [318, 148], [322, 148], [331, 232]], { fill: C.soil2, stroke: C.ink2, 'stroke-width': 1 });
      f.rect(309, 228, 22, 60, { fill: C.soil, stroke: C.ink2, 'stroke-width': 1 });
      [242, 256, 270].forEach(y => f.line(309, y, 331, y, { stroke: C.soil2, 'stroke-width': 1 }));
      f.poly([[40, 274], [309, 281], [331, 247], [470, 236], [600, 232], [600, 290], [40, 290]], { fill: C.sand, stroke: 'none' });
      f.path('M40 274 L309 281 M331 247 L470 236 L600 232', { stroke: C.soil2, 'stroke-width': 1.6 });
      f.rect(358, 176, 6, 64, { fill: '#fff', stroke: C.ink2, 'stroke-width': 0.8 });
      for (let i = 0; i < 8; i += 2) f.rect(358, 176 + i * 8, 6, 8, { fill: C.ink, stroke: 'none' });
      f.rect(40, 20, 560, 270, { fill: 'none', stroke: C.ink3, 'stroke-width': 1.4 });
      f.text(320, 318, 'Site 2 · facing south · 12 March, 10.30', { cls: 'sm', al: 'middle' });
      f.label(319, 176, 'Groyne', { at: [232, 118], al: 'end', d: 'a label: it only names the feature.' });
      f.label(440, 244, 'Beach higher on\nthe west side', { at: [452, 190], al: 'start', d: 'an annotation: it describes what the photograph shows. Sand has piled up on the updrift side, so longshore drift runs from west to east.' });
      f.label(361, 196, 'Metre rule', { at: [396, 158], al: 'start', d: 'the scale object, so that heights such as the sand against the groyne can be judged.' });
      f.label(170, 278, 'Beach lower on\nthe east side', { at: [70, 212], al: 'start', d: 'an annotation: the downdrift side, where less sand is trapped.' });
    }
  });

  /* ---------------- f2-3 Counts ---------------- */
  G.def('p4-ped-count', {
    t: 'A 10-minute pedestrian count', k: 'sim', h: 350,
    c: 'Everyone who crosses the dashed line, in either direction, is tallied, with a total every 2 minutes. The clock runs 15 times faster than real time, and the flows are a model, not a real street.',
    draw(f) {
      const C = f.C, LX = 320, RATE = [9, 5, 2], SITES = ['CBD centre', '300 m out', '600 m out'];
      f.rect(0, 12, 640, 28, { fill: C.built, stroke: 'none' });
      for (let x = 30; x < 640; x += 96) f.rect(x, 26, 22, 14, { fill: C.paper, stroke: C.ink3, 'stroke-width': 1 });
      f.rect(0, 40, 640, 66, { fill: '#eeeae0', stroke: 'none' });
      f.rect(0, 106, 640, 22, { fill: C.road, stroke: 'none' });
      f.line(0, 106, 640, 106, { stroke: C.ink2, 'stroke-width': 2 });
      f.line(LX, 40, LX, 104, { stroke: C.warm, 'stroke-width': 2, 'stroke-dasharray': '5 4' });
      f.circle(LX, 100, 4, { fill: C.ink2, stroke: 'none' });
      const peds = [], pg = f.g();
      for (let i = 0; i < 36; i++) peds.push({ on: false, x: 0, y: 0, v: 0, el: f.circle(-20, -20, 5, { fill: C.ink2, stroke: '#fff', 'stroke-width': 1 }, pg) });
      const siteT = f.text(20, 148, '', { cls: 'sm b', al: 'start' }), clockT = f.text(620, 148, '', { cls: 'sm b', al: 'end' });
      f.text(30, 174, 'Minutes', { cls: 'sm mute', al: 'start' }); f.text(140, 174, 'Pedestrians (tally)', { cls: 'sm mute', al: 'start' }); f.text(610, 174, 'Total', { cls: 'sm mute', al: 'end' });
      const rows = [];
      for (let k = 0; k < 5; k++) { const y = 200 + k * 26; f.line(20, y - 18, 620, y - 18, { stroke: C.faint, 'stroke-width': 1 }); f.text(30, y, `${k * 2} to ${k * 2 + 2}`, { cls: 'sm', al: 'start' }); rows.push({ y, g: f.g(), t: f.text(610, y, '', { cls: 'sm b', al: 'end' }) }); }
      f.line(20, 312, 620, 312, { stroke: C.line, 'stroke-width': 1 });
      f.text(30, 334, 'Whole count', { cls: 'sm b', al: 'start' }); const totT = f.text(610, 334, '', { cls: 'sm b', al: 'end' });
      let site = 0, simMin = 0, cnt = [0, 0, 0, 0, 0], spawnIn = 0, rnd = f.rand(5), lastSec = -1;
      const tally = (g, n, y) => { f.clear(g); for (let i = 0; i < n; i++) { const grp = Math.floor(i / 5), j = i % 5, x = 140 + grp * 30; if (j < 4) f.line(x + j * 5, y - 13, x + j * 5, y + 2, { stroke: C.ink, 'stroke-width': 1.5 }, g); else f.line(x - 3, y - 2, x + 18, y - 10, { stroke: C.ink, 'stroke-width': 1.5 }, g); } };
      const say = () => {
        const tot = cnt.reduce((a, b) => a + b, 0);
        if (simMin >= 10) f.out(`Whole count <b>${tot}</b> pedestrians in 10 minutes. Hourly rate = ${tot} × (60 ÷ 10) = <b>${tot * 6} pedestrians per hour</b>. Compare sites only when the counts are the same length, at the same time of day.`);
        else f.out(`Counting at the <b>${SITES[site]}</b>: ${tot} so far. Each stroke is one person; every fifth crosses the four before it.`);
      };
      const reset = () => { simMin = 0; cnt = [0, 0, 0, 0, 0]; lastSec = -1; rows.forEach(r => { f.clear(r.g); f.say(r.t, ''); }); f.say(totT, ''); f.say(siteT, `Site: ${SITES[site]} · 12 March · 10.00`); say(); };
      f.choice({ l: 'Site', o: SITES, v: 0, on: i => { site = i; reset(); } });
      f.btn('Count again', reset);
      reset();
      f.loop((t, dt) => {
        const counting = simMin < 10;
        if (counting) simMin = Math.min(10, simMin + dt * 0.25);
        spawnIn -= dt;
        if (spawnIn <= 0) {
          const p = peds.find(q => !q.on);
          if (p) { const dir = rnd() < 0.5 ? 1 : -1; p.on = true; p.x = dir > 0 ? -8 : 648; p.y = 50 + rnd() * 48; p.v = dir * (70 + rnd() * 45); }
          spawnIn = -Math.log(1 - rnd()) / (RATE[site] * 0.25 * 1.35);
        }
        let changed = false;
        peds.forEach(p => {
          if (!p.on) return;
          const nx = p.x + p.v * dt;
          if (counting && (p.x - LX) * (nx - LX) < 0) { const k = Math.min(4, Math.floor(simMin / 2)); cnt[k]++; changed = true; }
          p.x = nx; if (p.x < -12 || p.x > 652) p.on = false;
          f.set(p.el, { cx: p.x.toFixed(1), cy: p.y.toFixed(1) });
        });
        peds.forEach(p => { if (!p.on) f.set(p.el, { cx: -20 }); });
        const sec = Math.floor(simMin * 60);
        if (sec !== lastSec) { lastSec = sec; f.say(clockT, `Stopwatch ${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`); }
        if (changed) { rows.forEach((r, k) => { tally(r.g, cnt[k], r.y); f.say(r.t, cnt[k] ? String(cnt[k]) : ''); }); f.say(totT, String(cnt.reduce((a, b) => a + b, 0))); say(); }
        if (counting && simMin >= 10) say();
      });
    }
  });

  G.def('p4-flow-line', {
    t: 'A flow line map of pedestrian counts', k: 'dia', h: 340,
    c: 'Counts from four streets around a town centre, each shown by a line whose width is proportional to the count. Hypothetical counts. Tap a street to read its count.',
    draw(f) {
      const C = f.C, cx = 300, cy = 170, K = 1 / 6;
      f.rect(0, 0, 640, 340, { fill: C.land, stroke: 'none' });
      [[30, cy, cx, cy], [cx, cy, 610, cy], [cx, 24, cx, cy], [cx, cy, cx, 316]].forEach(s => f.line(s[0], s[1], s[2], s[3], { stroke: '#fff', 'stroke-width': 12 }));
      [[30, cy, cx, cy], [cx, cy, 610, cy], [cx, 24, cx, cy], [cx, cy, cx, 316]].forEach(s => f.line(s[0], s[1], s[2], s[3], { stroke: C.grey, 'stroke-width': 1 }));
      const FL = [[40, cy - 8 - 120 * K / 2, cx - 14, cy - 8 - 120 * K / 2, 120], [cx + 14, cy - 8 - 90 * K / 2, 600, cy - 8 - 90 * K / 2, 90], [cx + 8 + 60 * K / 2, 34, cx + 8 + 60 * K / 2, cy - 14, 60], [cx + 8 + 30 * K / 2, cy + 14, cx + 8 + 30 * K / 2, 306, 30]];
      FL.forEach(([a, b, c, d, n]) => f.line(a, b, c, d, { stroke: C.warm, 'stroke-width': n * K, 'stroke-linecap': 'butt', opacity: 0.85 }));
      f.rect(cx - 9, cy - 9, 18, 18, { fill: C.ink, stroke: '#fff', 'stroke-width': 1.5 });
      f.label(150, cy + 6, 'High Street', { at: [150, cy + 26], al: 'middle', dot: false, d: '120 pedestrians in 10 minutes: the widest line, nearest the peak land value point.' });
      f.label(470, cy + 6, 'Station Road', { at: [470, cy + 26], al: 'middle', dot: false, d: '90 pedestrians in 10 minutes, so the line is three quarters as wide as High Street\'s.' });
      f.label(cx - 6, 90, 'Market Street', { at: [cx - 16, 90], al: 'end', dot: false, d: '60 pedestrians in 10 minutes: half the width of the High Street line.' });
      f.label(cx - 6, 250, 'Mill Lane', { at: [cx - 16, 250], al: 'end', dot: false, d: '30 pedestrians in 10 minutes: the thinnest line, the quietest street.' });
      f.label(cx, cy, 'Town centre', { at: [cx - 40, cy - 36], al: 'end', d: 'the centre of the CBD, where the streets meet.' });
      f.rect(430, 236, 196, 92, { fill: C.paper, stroke: C.line, rx: 8 });
      f.text(444, 258, 'Pedestrians in 10 min', { cls: 'sm b', al: 'start' });
      f.line(446, 282, 506, 282, { stroke: C.warm, 'stroke-width': 100 * K, 'stroke-linecap': 'butt', opacity: 0.85 }); f.text(516, 287, '100', { cls: 'sm', al: 'start' });
      f.line(446, 310, 506, 310, { stroke: C.warm, 'stroke-width': 50 * K, 'stroke-linecap': 'butt', opacity: 0.85 }); f.text(516, 315, '50', { cls: 'sm', al: 'start' });
    }
  });

  /* ---------------- f2-4 Environmental quality and land use ---------------- */
  G.def('p4-bipolar', {
    t: 'A bi-polar survey', k: 'sim', h: 360,
    c: 'Tap a box on each row to score the site from −3 to +3, then read the total. It starts with site A from the lesson.',
    draw(f) {
      const C = f.C, ROWS = [['lots of litter', 'no litter', 'litter'], ['very noisy', 'very quiet', 'noise'], ['much graffiti', 'no graffiti', 'graffiti'], ['no green space', 'much green space', 'green space'], ['heavy traffic', 'no traffic', 'traffic'], ['poor repair', 'good repair', 'buildings']];
      const BW = 34, BX = 320 - 3.5 * BW, sc = [2, -1, 3, -2, -1, 2], boxes = [];
      for (let s = -3; s <= 3; s++) f.text(BX + (s + 3.5) * BW, 38, sgn(s), { cls: 'sm mute', al: 'middle' });
      ROWS.forEach((r, i) => {
        const y = 66 + i * 40;
        f.text(BX - 10, y + 5, r[0], { cls: 'sm', al: 'end' }); f.text(BX + 7 * BW + 10, y + 5, r[1], { cls: 'sm', al: 'start' });
        boxes.push([]);
        for (let s = -3; s <= 3; s++) {
          const b = f.rect(BX + (s + 3) * BW + 1, y - 14, BW - 2, 28, { fill: '#fff', stroke: C.line, rx: 4, style: 'cursor:pointer' });
          b.addEventListener('click', () => { sc[i] = s; upd(); });
          boxes[i].push(b);
        }
      });
      const GX = v => 320 + v * 10, GY = 316;
      f.line(GX(-18), GY, GX(18), GY, { stroke: C.line, 'stroke-width': 1 });
      const gbar = f.rect(320, GY - 7, 0, 14, { stroke: 'none' });
      f.line(320, GY - 12, 320, GY + 12, { stroke: C.ink, 'stroke-width': 1.4 });
      [[-18, '−18'], [0, '0'], [18, '+18']].forEach(([v, s]) => f.text(GX(v), GY + 30, s, { cls: 'sm mute', al: 'middle' }));
      const totT = f.text(GX(18) + 18, GY + 5, '', { cls: 'sm b', al: 'start' });
      function upd() {
        boxes.forEach((row, i) => row.forEach((b, k) => { const s = k - 3, v = sc[i], inside = v !== 0 && Math.sign(s) === Math.sign(v) && Math.abs(s) <= Math.abs(v);
          f.set(b, { fill: s === v ? (v > 0 ? C.good : v < 0 ? C.bad : C.grey) : inside ? (v > 0 ? '#cfe8d8' : '#f4d0ca') : '#fff', stroke: s === v ? C.ink : C.line }); }));
        const tot = sc.reduce((a, b) => a + b, 0);
        f.set(gbar, { x: Math.min(320, GX(tot)), width: Math.abs(tot) * 10, fill: tot >= 0 ? C.good : C.bad });
        f.say(totT, 'Total ' + sgn(tot));
        const hi = sc.indexOf(Math.max(...sc)), lo = sc.indexOf(Math.min(...sc));
        f.out(`Total = ${sc.map(v => '(' + sgn(v) + ')').join(' + ')} = <b>${sgn(tot)}</b>, out of a possible +18. A higher total means better <b>environmental quality</b>. Best criterion here: ${ROWS[hi][2]}; worst: ${ROWS[lo][2]}. The positive description is on the same side in every row, or the scores could not be added.`);
      }
      upd();
    }
  });

  G.def('p4-land-use', {
    t: 'A land use survey along a street', k: 'sim', h: 370,
    c: 'Each building is coded by its use, on both sides of the street. Compare the ground floor with the upper floors, and the centre with further out; the bar at the top shows the mix. Hypothetical street.',
    draw(f) {
      const C = f.C;
      const COL = { R: '#ecd9a4', S: '#e28a6f', O: '#86abcd', E: '#c9a2d4', P: '#93c6b8', I: '#aaa293', T: '#8f8f8a', G: '#a3c983', V: '#ffffff', '-': 'none' };
      const NAME = { R: 'Homes', S: 'Shops', O: 'Offices', E: 'Cafés', P: 'Public', I: 'Industry', T: 'Transport', G: 'Parks', V: 'Vacant' };
      const LONG = { R: 'residential', S: 'shops', O: 'offices and finance', E: 'entertainment and food', P: 'public buildings', I: 'industry', T: 'transport', G: 'open space', V: 'vacant' };
      const DATA = [['SSOSESSPSE' + 'SOSSETSVOS', 'OORO-RVOOR' + 'ROOV-O-RRO'], ['RRSIRVEGRR' + 'SRTRVIROER', 'R-R-R--R-R' + '-R-R--R-R-']];
      const bar = f.g(), bld = [];
      for (let k = 0; k < 20; k++) {
        const side = k < 10 ? 0 : 1, x = 30 + (k % 10) * 58, y = side ? 214 : 70;
        const r = f.rect(x + 2, y, 54, 80, { fill: '#fff', stroke: C.ink3, 'stroke-width': 1 });
        bld.push({ r, t: f.text(x + 29, y + 47, '', { cls: 'b', al: 'middle' }) });
      }
      f.rect(0, 158, 640, 48, { fill: C.road, stroke: 'none' });
      f.line(0, 182, 640, 182, { stroke: '#fff', 'stroke-width': 1.5, 'stroke-dasharray': '12 10' });
      f.text(320, 176, 'High Street', { cls: 'sm w', al: 'middle' });
      f.rect(30, 22, 580, 26, { fill: 'none', stroke: C.ink3, 'stroke-width': 1 });
      const keys = Object.keys(NAME);
      keys.forEach((c, i) => { const row = i < 5 ? 0 : 1, x = 14 + (i % 5) * 126, y = 320 + row * 30; f.rect(x, y - 13, 18, 18, { fill: COL[c], stroke: C.ink3, 'stroke-width': 1 }); f.text(x + 9, y + 1, c, { cls: 'sm b', al: 'middle', style: 'font-size:calc(10px * var(--k,1))' }); f.text(x + 24, y + 1, NAME[c], { cls: 'sm', al: 'start' }); });
      let part = 0, floor = 0;
      const upd = () => {
        const codes = DATA[part][floor].split('');
        codes.forEach((c, k) => { f.set(bld[k].r, { fill: COL[c], stroke: c === '-' ? C.line : C.ink3, 'stroke-dasharray': c === 'V' || c === '-' ? '4 3' : null }); f.say(bld[k].t, c === '-' ? '' : c); });
        const used = codes.filter(c => c !== '-'), n = used.length, cnt = {};
        used.forEach(c => { cnt[c] = (cnt[c] || 0) + 1; });
        const order = keys.filter(c => cnt[c]).sort((a, b) => cnt[b] - cnt[a]);
        f.clear(bar); let x = 30; order.forEach(c => { const w = 580 * cnt[c] / n; f.rect(x, 22, w, 26, { fill: COL[c], stroke: C.ink3, 'stroke-width': 0.8 }, bar); x += w; });
        const top = order[0], pc = c => Math.round((cnt[c] || 0) / n * 100);
        const where = (floor ? 'Upper floors' : 'Ground floor') + (part ? ' further out' : ' near the centre');
        const note = part === 0 && floor === 0 ? 'Shops, offices and cafés dominate: this is the CBD.' : part === 0 ? 'Above the shops are offices and flats, missed if only the ground floor is recorded.' : floor === 0 ? 'Homes, industry and vacant units take over away from the centre.' : 'Many buildings out here have only one storey.';
        f.out(`${where}: ${cnt[top]} of ${n} units are ${LONG[top]}: ${cnt[top]} ÷ ${n} × 100 = <b>${pc(top)}%</b>. Vacant: ${cnt.V || 0} ÷ ${n} × 100 = <b>${pc('V')}%</b>. ${note}`);
      };
      f.choice({ l: 'Part of the street', o: ['Near the centre', 'Further out'], v: 0, on: i => { part = i; upd(); } });
      f.choice({ l: 'Floor', o: ['Ground floor', 'Upper floors'], v: 0, on: i => { floor = i; upd(); } });
      upd();
    }
  });

  /* ---------------- f2-5 Rivers ---------------- */
  G.def('p4-river-measure', {
    t: 'Measuring a river: area, velocity, discharge', k: 'sim', h: 362,
    c: 'Drag the five depth points, set the width and the float time, and the calculations update. It starts with the lesson\'s worked example. The depth scale is stretched (vertical exaggeration) so the shape can be seen.',
    draw(f) {
      const C = f.C, SY = 74, DS = 380, XS = 65, d = [0.12, 0.24, 0.30, 0.26, 0.18];
      const ground = f.path('', { fill: C.soil, stroke: C.soil2, 'stroke-width': 1.4 });
      const water = f.path('', { fill: C.water, stroke: 'none' });
      const surf = f.line(0, SY, 0, SY, { stroke: C.water2, 'stroke-width': 1.6 });
      const rules = f.g(), wA = f.g();
      const wT = f.text(320, 52, '', { cls: 'sm b halo', al: 'middle' });
      const hs = d.map((v, i) => { const h = f.circle(0, 0, 9, { fill: C.warm, stroke: '#fff', 'stroke-width': 2 }); f.drag(h, { label: 'Depth at point ' + (i + 1), on: (x, y) => { d[i] = f.clamp(Math.round((y - SY) / DS * 100) / 100, 0.02, 0.6); upd(); }, key: (dx, dy) => { d[i] = f.clamp(Math.round((d[i] + dy * 0.01) * 100) / 100, 0.02, 0.6); upd(); } }); return h; });
      f.text(20, 324, 'Point', { cls: 'sm mute', al: 'start' }); f.text(20, 350, 'Depth (m)', { cls: 'sm b', al: 'start' });
      const dT = d.map((v, i) => { f.text(150 + i * 78, 324, String(i + 1), { cls: 'sm mute', al: 'middle' }); return f.text(150 + i * 78, 350, '', { cls: 'sm', al: 'middle' }); });
      const mT = f.text(620, 350, '', { cls: 'sm b', al: 'end' });
      const W = f.slider({ l: 'Width', min: 2, max: 8, step: 0.1, v: 3.5, u: 'm', on: () => upd() });
      const T = f.slider({ l: 'Mean float time over 10 m', min: 8, max: 60, step: 1, v: 25, u: 's', on: () => upd() });
      function upd() {
        const w = W.get(), xL = 320 - w * XS / 2, xR = 320 + w * XS / 2;
        const bed = [[xL, SY]].concat(d.map((v, i) => [xL + (xR - xL) * (i + 1) / 6, SY + v * DS])).concat([[xR, SY]]);
        const s = f.smooth(bed), tail = s.replace(/^M[\d.\- ]+/, '');
        f.set(water, { d: s + 'Z' });
        f.set(ground, { d: `M0 44L${(xL - 16).toFixed(1)} 44L${xL.toFixed(1)} ${SY}${tail}L${(xR + 16).toFixed(1)} 44L640 44L640 308L0 308Z` });
        f.set(surf, { x1: xL, x2: xR });
        f.clear(rules); bed.slice(1, 6).forEach(([x, y], i) => { f.line(x, SY, x, y, { stroke: C.ink2, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, rules); f.set(hs[i], { cx: x.toFixed(1), cy: y.toFixed(1) }); });
        f.clear(wA); f.arrow(xL + 2, 62, xR - 2, 62, { stroke: C.ink, 'stroke-width': 1.3 }, wA); f.arrow(xR - 2, 62, xL + 2, 62, { stroke: C.ink, 'stroke-width': 1.3 }, wA);
        f.say(wT, `Width ${trim(w, 1)} m`);
        d.forEach((v, i) => f.say(dT[i], v.toFixed(2)));
        const sum = d.reduce((a, b) => a + b, 0), mean = sum / 5, area = w * mean, t = T.get(), vel = 10 / t, Q = area * vel, ms = Math.abs(mean * 100 - Math.round(mean * 100)) < 1e-6 ? mean.toFixed(2) : mean.toFixed(3);
        f.say(mT, `Mean ${ms}`);
        f.out(`Mean depth = (${d.map(v => v.toFixed(2)).join(' + ')}) ÷ 5 = <b>${ms} m</b>. Cross-sectional area = ${trim(w, 1)} × ${ms} = <b>${area.toFixed(2)} m²</b>. Velocity = 10 ÷ ${t} = <b>${vel.toFixed(2)} m/s</b>. Discharge = ${area.toFixed(2)} × ${vel.toFixed(2)} = <b>${Q.toFixed(Q < 0.1 ? 3 : 2)} m³/s</b> (cumecs).`);
      }
      upd();
    }
  });

  G.def('p4-float-velocity', {
    t: 'Timing a float over 10 metres', k: 'sim', h: 320,
    c: 'Drop a float three times: by the left bank, in the middle and by the right bank. The stopwatch starts at the first pole and stops at the second. The clock runs 4 times faster than real time; the speeds are a model.',
    draw(f) {
      const C = f.C, Y0 = 86, Y1 = 226, XS = 140, XE = 540, MPU = 10 / (XE - XS), SPD = 4;
      const LANES = [112, 156, 200], LN = ['by the left bank', 'in the middle', 'by the right bank'], V = [0.36, 0.5, 0.38];
      f.rect(0, 0, 640, Y0, { fill: '#cfdcae', stroke: 'none' }); f.rect(0, Y0, 640, Y1 - Y0, { fill: C.water, stroke: 'none' }); f.rect(0, Y1, 640, 40, { fill: '#cfdcae', stroke: 'none' });
      f.line(0, Y0, 640, Y0, { stroke: C.veg2, 'stroke-width': 1.4 }); f.line(0, Y1, 640, Y1, { stroke: C.veg2, 'stroke-width': 1.4 });
      const rip = []; const R0 = f.rand(3);
      for (let i = 0; i < 9; i++) rip.push({ x: R0() * 640, y: 98 + i * 14, el: f.line(0, 0, 0, 0, { stroke: '#fff', 'stroke-width': 1.2, opacity: 0.6 }) });
      const weed = f.g({ display: 'none' });
      [[290, 96], [306, 214], [322, 98], [338, 212]].forEach(([x, y]) => f.path(`M${x} ${y} q6 -6 12 0 t12 0`, { stroke: C.veg2, 'stroke-width': 2 }, weed));
      pole(f, XS, 82, 44); pole(f, XE, 82, 44);
      f.line(XS, 70, XE, 70, { stroke: C.sun, 'stroke-width': 1.4 });
      f.text(340, 62, '10 m', { cls: 'sm b halo', al: 'middle' });
      f.text(XS, 24, 'Start', { cls: 'sm', al: 'middle' }); f.text(XE, 24, 'Finish', { cls: 'sm', al: 'middle' });
      f.arrow(24, 156, 86, 156, { stroke: C.deep, 'stroke-width': 1.6 }); f.text(24, 146, 'Flow', { cls: 'sm', al: 'start' });
      const fl = f.circle(-20, 0, 7, { fill: C.sun, stroke: C.ink2, 'stroke-width': 1.2 });
      const swT = f.text(620, 252, 'Stopwatch 0.0 s', { cls: 'sm b', al: 'end' });
      const runT = [0, 1, 2].map(i => f.text(30 + i * 200, 300, '', { cls: 'sm', al: 'start' }));
      let times = [], run = null, weedy = 0, rnd = f.rand(9);
      const drop = f.btn('Drop a float', () => {
        if (times.length >= 3) { times = []; runT.forEach(t => f.say(t, '')); }
        const k = times.length, v = V[k] * (1 + (rnd() - 0.5) * 0.12);
        run = { k, x: 70, v, t: null, stuck: weedy && k !== 1 ? 6 + rnd() * 3 : 0, held: 0 };
        drop.disabled = true; say();
      });
      f.choice({ l: 'Banks', o: ['Clear', 'Weedy'], v: 0, on: i => { weedy = i; f.set(weed, { display: i ? null : 'none' }); } });
      const say = () => {
        runT.forEach((t, i) => f.say(t, times[i] != null ? `Run ${i + 1}: ${times[i].t} s` : run && run.k === i ? `Run ${i + 1}: timing` : ''));
        if (times.length < 3) { f.out(run ? `Float ${run ? LN[run.k] : ''}: dropped a little upstream, so it is moving at the speed of the water when it passes the first pole.` : `Press Drop a float for run ${times.length + 1}, ${LN[times.length]}.`); return; }
        const sum = times.reduce((a, b) => a + b.t, 0), mean = sum / 3, v = 10 / mean, bad = times.findIndex(x => x.stuck);
        f.out(`Mean time = (${times.map(x => x.t).join(' + ')}) ÷ 3 = <b>${trim(mean, 1)} s</b>. Velocity = 10 m ÷ ${trim(mean, 1)} s = <b>${trim(v, 2)} m/s</b>.` + (bad >= 0 ? ` Run ${bad + 1} was held up by weed: an <b>anomaly</b> that makes the velocity too low. Repeat it, or use a flow meter.` : '') + ' A float shows only the <b>surface</b> speed; water near the bed and banks is slower.');
      };
      say();
      f.loop((t, dt) => {
        rip.forEach(r => { r.x = (r.x + 36 * dt) % 680; f.set(r.el, { x1: (r.x - 40).toFixed(1), y1: r.y, x2: (r.x - 22).toFixed(1), y2: r.y }); });
        if (!run) { f.set(fl, { cx: -20 }); return; }
        const sdt = dt * SPD;
        if (run.stuck && run.x > 300 && run.held < run.stuck) run.held += sdt;
        else run.x += run.v / MPU * sdt;
        if (run.t == null && run.x >= XS) run.t = 0; else if (run.t != null && run.x < XE) run.t += sdt;
        f.set(fl, { cx: run.x.toFixed(1), cy: LANES[run.k] + Math.sin(t * 3) * 1.5 });
        f.say(swT, `Stopwatch ${run.t == null ? '0.0' : run.t.toFixed(1)} s`);
        if (run.x >= XE && !run.rec) { run.rec = true; times.push({ t: Math.round(run.t), stuck: !!run.stuck }); say(); }
        if (run.x > 660) { run = null; drop.disabled = false; drop.textContent = times.length >= 3 ? 'Start again' : 'Drop a float'; say(); }
      });
    }
  });

  G.def('p4-powers', {
    t: 'Powers\' scale of roundness', k: 'sim', h: 330,
    c: 'Compare the sample stone with the six classes on the chart and choose its class, then try another. The callipers measure its long axis. Judging by eye is subjective, so you may disagree with the answer by one class.',
    draw(f) {
      const C = f.C, NM = ['very angular', 'angular', 'sub-angular', 'sub-rounded', 'rounded', 'well rounded'];
      const stoneD = (cx, cy, R, cls, seed, asp) => {
        const r = f.rand(seed), n = 7, t = (cls - 1) / 5, V = [];
        for (let i = 0; i < n; i++) { const a = (i + (r() - 0.5) * 0.5) / n * Math.PI * 2, rr = R * (0.72 + r() * 0.36); V.push([cx + f.lerp(Math.cos(a) * rr, Math.cos(a) * R, t * 0.75) * asp, cy + f.lerp(Math.sin(a) * rr, Math.sin(a) * R, t * 0.75) * 0.78]); }
        const q = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1); let s = '';
        for (let i = 0; i < n; i++) { const v = V[i], p = V[(i + n - 1) % n], nx = V[(i + 1) % n], A = [f.lerp(v[0], p[0], t / 2), f.lerp(v[1], p[1], t / 2)], B = [f.lerp(v[0], nx[0], t / 2), f.lerp(v[1], nx[1], t / 2)]; s += (i ? 'L' : 'M') + q(A) + 'Q' + q(v) + ' ' + q(B); }
        return s + 'Z';
      };
      const lines = ['Very\nangular', 'Angular', 'Sub-\nangular', 'Sub-\nrounded', 'Rounded', 'Well\nrounded'];
      for (let c = 1; c <= 6; c++) { const x = 63 + (c - 1) * 103; f.path(stoneD(x, 56, 30, c, 40 + c, 1.15), { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 }); f.text(x, 104, String(c), { cls: 'b', al: 'middle' }); f.text(x, 134, lines[c - 1], { cls: 'sm mute', al: 'middle' }); }
      f.line(20, 178, 620, 178, { stroke: C.line, 'stroke-width': 1 });
      const st = f.path('', { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.6 }), cal = f.g();
      f.text(330, 220, 'Long axis', { cls: 'sm mute', al: 'start' });
      const lenT = f.text(330, 256, '', { cls: 'lg b', al: 'start' }), clsT = f.text(330, 298, '', { cls: 'sm b', al: 'start' });
      let seed = 3, cls = 4, len = 60, done = false;
      const ch = f.choice({ l: 'Class', o: ['1', '2', '3', '4', '5', '6'], v: 0, on: i => {
        if (done) return; done = true; const g = i + 1, d = Math.abs(g - cls);
        f.say(clsT, `Class ${cls}: ${NM[cls - 1]}`); f.set(clsT, ink(d === 0 ? C.good : d === 1 ? C.sun : C.bad));
        f.out(d === 0 ? `Right: class ${cls}, <b>${NM[cls - 1]}</b>.` : `This stone is class ${cls}, <b>${NM[cls - 1]}</b>; you chose ${g}. ${d === 1 ? 'Close: judging by eye is <b>subjective</b>, so two people may differ by a class.' : 'Look at how sharp the corners are compared with the chart.'} One person judging every stone keeps the results consistent.`);
      } });
      const unpress = () => ch.el.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false'));
      const next = () => {
        seed++; const r = f.rand(seed * 31); cls = 1 + Math.floor(r() * 6); len = 20 + Math.round(r() * 90); done = false;
        f.set(st, { d: stoneD(170, 250, 44, cls, seed * 7, 1.32) });
        const bb = st.getBBox(), a = bb.x, b = bb.x + bb.width;
        f.clear(cal);
        f.rect(a - 12, 300, b - a + 52, 8, { fill: C.grey, stroke: C.ink3, 'stroke-width': 1 }, cal);
        f.rect(a - 6, 238, 6, 64, { fill: C.ink3, stroke: 'none' }, cal); f.rect(b, 238, 6, 64, { fill: C.ink3, stroke: 'none' }, cal);
        f.say(lenT, `${len} mm`); f.say(clsT, 'Class ?'); f.set(clsT, { style: null }); unpress();
        f.out('Compare the stone\'s corners and edges with the chart, then choose its class.');
      };
      f.btn('Next stone', next);
      next();
    }
  });

  /* ---------------- f2-6 Beaches ---------------- */
  G.def('p4-beach-profile', {
    t: 'Measuring a beach profile', k: 'sim', h: 300,
    c: 'Step up the beach section by section, with two ranging poles, a tape measure and a clinometer. The distances and angles are the lesson\'s table, drawn to scale.',
    draw(f) {
      const C = f.C, SEC = [[6.0, 4], [8.0, 9], [5.0, 15], [4.0, -3], [7.0, 6]], K = 17, X0 = 64, BY = 240;
      const P = [[X0, BY]];
      SEC.forEach(([d, a]) => { const p = P[P.length - 1], r = a * Math.PI / 180; P.push([p[0] + d * Math.cos(r) * K, p[1] - d * Math.sin(r) * K]); });
      const end = P[5];
      f.rect(0, 0, 640, 300, { fill: C.sky, stroke: 'none' });
      f.poly([[end[0] + 4, end[1]], [end[0] + 12, 96], [end[0] + 30, 70], [640, 66], [640, 300], [end[0], 300]], { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.2 });
      f.poly([[0, BY + 22]].concat(P).concat([[end[0] + 4, end[1]], [end[0] + 4, 300], [0, 300]]), { fill: C.sand, stroke: 'none' });
      f.rect(0, BY, X0, 60, { fill: C.sea, stroke: 'none', opacity: 0.85 });
      f.text(8, 266, 'Sea', { cls: 'sm', al: 'start' });
      f.text(624, 56, 'Cliff', { cls: 'sm mute', al: 'end' });
      const g = f.g();
      const tx = (i, s, up) => { const a = P[i - 1], b = P[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = dy / l, ny = -dx / l, o = up ? 16 : -20; f.text(mx + nx * o, my + ny * o + 5, s, { cls: up ? 'sm b halo' : 'sm halo', al: 'middle' }, g); };
      const go = s => {
        f.clear(g);
        const built = s === 6 ? 5 : s;
        for (let i = 1; i <= built; i++) { f.line(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], { stroke: C.ink, 'stroke-width': 2.6 }, g); tx(i, sgn(SEC[i - 1][1]) + '°', true); tx(i, SEC[i - 1][0].toFixed(1) + ' m', false); }
        if (s === 0) pole(f, X0, BY, 34, g);
        if (s >= 1 && s <= 5) {
          const a = P[s - 1], b = P[s];
          pole(f, a[0], a[1], 34, g); pole(f, b[0], b[1], 34, g);
          f.line(a[0], a[1] - 26, b[0], b[1] - 26, { stroke: C.deep, 'stroke-width': 1.4, 'stroke-dasharray': '4 3' }, g);
          f.path(`M${a[0] + 3} ${a[1] - 26} a7 7 0 0 1 0 -9`, { stroke: C.ink, 'stroke-width': 2 }, g);
        }
        if (s === 6) { f.text(P[3][0], P[3][1] - 42, 'Berm', { cls: 'sm b halo', al: 'middle' }, g); }
      };
      const S = [['Set up.', 'Lay out a <b>transect</b> at right angles to the sea. One student holds a <b>ranging pole</b> upright at the water\'s edge.']];
      SEC.forEach(([d, a], i) => S.push([`Section ${i + 1}.`, (i ? 'The lower pole moves up to where the upper one stood. ' : '') + `The upper pole goes at the next <b>break of slope</b>, ${d.toFixed(1)} m away by tape measure. Sighting with the <b>clinometer</b> from a mark on the lower pole to the same height on the upper pole reads <b>${sgn(a)}°</b>.` + (a < 0 ? ' Downhill, so negative: the beach dips behind a ridge of shingle, a <b>berm</b>.' : a === 15 ? ' The steepest part, often where the largest pebbles lie.' : '')]));
      S.push(['The profile.', 'Each section is drawn at its angle with a protractor and to scale, starting from the end of the last one. The back of the beach is about 3.5 m above the water\'s edge, with a berm at section 4. Repeat on two more transects to compare.']);
      f.steps(S, go);
    }
  });

  G.def('p4-groyne-drift', {
    t: 'Longshore drift and a groyne', k: 'sim', h: 392,
    c: 'Change the direction the waves come from. Material builds up on the updrift side of the groyne, so measuring down from the top of the groyne on each side shows the direction of drift. The heights are the lesson\'s example.',
    draw(f) {
      const C = f.C, GX = 320, SH = 140;
      f.rect(0, 0, 640, 214, { fill: C.sea, stroke: 'none' });
      const sand = f.path('', { fill: C.sand, stroke: C.land2, 'stroke-width': 1.2 });
      f.rect(0, 0, 640, 50, { fill: C.land, stroke: 'none' }); f.line(0, 50, 640, 50, { stroke: C.land2, 'stroke-width': 1.4 });
      f.rect(GX - 4, 56, 8, 140, { fill: C.soil2, stroke: C.ink2, 'stroke-width': 1 });
      f.arrow(612, 44, 612, 14, { stroke: C.ink, 'stroke-width': 1.4 }); f.text(600, 34, 'N', { cls: 'sm b', al: 'end' });
      const waves = [], peb = [];
      for (let i = 0; i < 6; i++) waves.push({ s: i / 6, el: f.line(0, 0, 0, 0, { stroke: '#fff', 'stroke-width': 2, opacity: 0.8 }) });
      const pg = f.g();
      for (let i = 0; i < 3; i++) peb.push({ x: 40 + i * 120, ph: i * 0.4, el: f.circle(0, 0, 4.5, { fill: C.rock2, stroke: C.ink, 'stroke-width': 0.8 }, pg) });
      const upT = f.text(0, 104, '', { cls: 'sm b halo', al: 'end' }), dnT = f.text(0, 104, '', { cls: 'sm halo', al: 'start' });
      const wT = f.text(16, 204, '', { cls: 'sm halo', al: 'start' });
      f.line(0, 222, 640, 222, { stroke: C.line, 'stroke-width': 1 });
      f.text(16, 244, 'Seen from the sea', { cls: 'sm mute', al: 'start' });
      const side = f.g();
      f.text(40, 380, 'West', { cls: 'sm', al: 'start' }); f.text(600, 380, 'East', { cls: 'sm', al: 'end' });
      let dir = 1;
      const shore = x => x < GX ? SH + dir * 18 * Math.pow(x / GX, 2) : SH - dir * 18 * Math.pow((640 - x) / (640 - GX), 2);
      const upd = () => {
        let d = 'M0 50'; for (let x = 0; x <= GX - 4; x += 16) d += `L${x} ${shore(x).toFixed(1)}`; d += `L${GX - 4} ${shore(GX - 4).toFixed(1)}L${GX + 4} ${shore(GX + 4).toFixed(1)}`; for (let x = GX + 16; x <= 640; x += 16) d += `L${Math.min(x, 640)} ${shore(Math.min(x, 640)).toFixed(1)}`; d += 'L640 50Z';
        f.set(sand, { d });
        f.set(upT, dir > 0 ? { x: GX - 12, al: 'end' } : { x: GX + 12, al: 'start' }); f.say(upT, 'Updrift side');
        f.set(dnT, dir > 0 ? { x: GX + 12, al: 'start' } : { x: GX - 12, al: 'end' }); f.say(dnT, 'Downdrift');
        f.say(wT, `Waves from the south-${dir > 0 ? 'west' : 'east'}`);
        const top = 256, sc = 60, west = dir > 0 ? 0.4 : 1.3, east = dir > 0 ? 1.3 : 0.4, yw = top + west * sc, ye = top + east * sc;
        f.clear(side);
        f.poly([[30, yw + 6], [GX - 8, yw], [GX - 8, 364], [30, 364]], { fill: C.sand, stroke: C.land2, 'stroke-width': 1.2 }, side);
        f.poly([[GX + 8, ye], [610, ye + 6], [610, 364], [GX + 8, 364]], { fill: C.sand, stroke: C.land2, 'stroke-width': 1.2 }, side);
        f.rect(GX - 8, top, 16, 364 - top, { fill: C.soil, stroke: C.ink2, 'stroke-width': 1 }, side);
        f.line(GX - 30, top, GX + 30, top, { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, side);
        [[GX - 22, yw, west, 'end'], [GX + 22, ye, east, 'start']].forEach(([x, y, v, al]) => { f.arrow(x, top + 2, x, y - 2, { stroke: C.deep, 'stroke-width': 1.5 }, side); f.arrow(x, y - 2, x, top + 2, { stroke: C.deep, 'stroke-width': 1.5 }, side); f.text(x + (al === 'end' ? -8 : 8), (top + y) / 2 + 5, v.toFixed(1) + ' m', Object.assign({ cls: 'sm b', al }, ink(C.deep)), side); });
        f.out(`From the top of the groyne down to the beach: west side <b>${west.toFixed(1)} m</b>, east side <b>${east.toFixed(1)} m</b>. Difference = 1.3 − 0.4 = <b>0.9 m</b>. The beach is higher on the ${dir > 0 ? 'west' : 'east'}, the <b>updrift</b> side, so drift runs from <b>${dir > 0 ? 'west to east' : 'east to west'}</b>. Swash carries pebbles up the beach at an angle; backwash brings them straight back down.`);
      };
      f.choice({ l: 'Waves from the', o: ['South-west', 'South-east'], v: 0, on: i => { dir = i ? -1 : 1; peb.forEach((p, k) => { p.x = dir > 0 ? 40 + k * 120 : 600 - k * 120; }); upd(); } });
      upd();
      f.loop((t, dt) => {
        waves.forEach((w, i) => { w.s = (w.s + dt * 0.12) % 1; const y = 208 - w.s * 34, cx = 70 + (i % 3) * 210 + w.s * 34 * dir, h = 26; f.set(w.el, { x1: (cx - h).toFixed(1), y1: (y - h * dir).toFixed(1), x2: (cx + h).toFixed(1), y2: (y + h * dir).toFixed(1), opacity: (0.9 * Math.sin(Math.PI * w.s)).toFixed(2) }); });
        peb.forEach(p => {
          p.ph += dt / 1.6; if (p.ph >= 1) { p.ph -= 1; p.x += dir * 22; }
          const blocked = dir > 0 ? (p.x < GX && p.x + 22 > GX - 8) : (p.x > GX && p.x - 22 < GX + 8);
          if (blocked) { p.ph = 0; p.stay = (p.stay || 0) + dt; if (p.stay > 2) { p.stay = 0; p.x = dir > 0 ? 30 : 610; } }
          if (p.x > 640) p.x = GX + 30; if (p.x < 0) p.x = GX - 30;
          const sw = p.ph < 0.55, k = sw ? p.ph / 0.55 : 1 - (p.ph - 0.55) / 0.45, x = p.x + dir * 22 * (sw ? k : 1) * (blocked ? 0 : 1), y = shore(p.x) - 4 - k * 24;
          f.set(p.el, { cx: x.toFixed(1), cy: y.toFixed(1) });
        });
      });
    }
  });

  /* ---------------- f2-7 CBD and sphere of influence ---------------- */
  G.def('p4-cbd-edge', {
    t: 'Delimiting the CBD along a transect', k: 'sim', h: 372,
    c: 'Drag the dashed marker to where you think the edge of the CBD is, then check the other measures. The land use figures are the lesson\'s; the storeys and pedestrian counts are model data.',
    draw(f) {
      const C = f.C, xs = [0, 1, 2, 3, 4, 5].map(i => 110 + i * 86), Y0 = 212, Y1 = 58;
      const M = [
        { n: 'CBD land use', w: 'share of buildings in CBD use', t: 'Buildings in CBD use (%)', v: [100, 90, 75, 60, 25, 10], max: 100, ticks: [0, 25, 50, 75, 100], u: '%' },
        { n: 'Storeys', w: 'mean number of storeys', t: 'Mean storeys', v: [7, 6, 5, 4, 2, 2], max: 8, ticks: [0, 2, 4, 6, 8], u: ' storeys' },
        { n: 'Pedestrians', w: 'pedestrian count', t: 'Pedestrians in 5 minutes', v: [210, 160, 120, 90, 30, 15], max: 240, ticks: [0, 60, 120, 180, 240], u: '' }
      ];
      const ax = f.g(), bars = f.g();
      f.line(64, Y1 - 6, 64, Y0, {}); f.line(64, Y0, 600, Y0, {});
      xs.forEach((x, i) => f.text(x, Y0 + 20, (i * 100) + ' m', { cls: 'sm', al: 'middle' }));
      const GL = 342;
      f.line(40, GL, 600, GL, { stroke: C.ink2, 'stroke-width': 1.4 });
      M[1].v.forEach((s, i) => { const h = s * 10; f.rect(xs[i] - 26, GL - h, 52, h, { fill: M[0].v[i] >= 50 ? '#b9d3cf' : C.land, stroke: C.ink3, 'stroke-width': 1 }); for (let k = 1; k < s; k++) f.line(xs[i] - 26, GL - k * 10, xs[i] + 26, GL - k * 10, { stroke: C.ink3, 'stroke-width': 0.5 }); });
      f.text(320, 364, 'Distance from the peak land value point', { cls: 'sm', al: 'middle' });
      const mk = f.g();
      const ml = f.line(0, 34, 0, GL, { stroke: C.warm, 'stroke-width': 2, 'stroke-dasharray': '6 4' }, mk);
      const hit = f.rect(0, 34, 30, GL - 34, { fill: 'transparent', stroke: 'none' }, mk);
      const hd = f.circle(0, 246, 10, { fill: C.warm, stroke: '#fff', 'stroke-width': 2 }, mk);
      let b = 1, m = 0;
      const place = () => { const x = xs[b] + 43; f.set(ml, { x1: x, x2: x }); f.set(hit, { x: x - 15 }); f.set(hd, { cx: x }); };
      [hit, hd].forEach(el => f.drag(el, { label: 'Edge of the CBD', on: x => { b = f.clamp(Math.round((x - xs[0] - 43) / 86), 0, 4); upd(); }, key: dx => { b = f.clamp(b + dx, 0, 4); upd(); } }));
      function upd() {
        const D = M[m], Y = v => Y0 - (Y0 - Y1) * v / D.max;
        f.clear(ax); D.ticks.forEach(v => { f.line(60, Y(v), 64, Y(v), {}, ax); f.text(56, Y(v) + 4, String(v), { cls: 'sm mute', al: 'end' }, ax); });
        f.text(70, 24, D.t, { cls: 'sm b', al: 'start' }, ax);
        if (m === 0) f.line(64, Y(50), 600, Y(50), { stroke: C.ink3, 'stroke-width': 1, 'stroke-dasharray': '3 3' }, ax);
        f.clear(bars); D.v.forEach((v, i) => { f.rect(xs[i] - 18, Y(v), 36, Y0 - Y(v), { fill: C.teal, stroke: 'none', opacity: 0.85 }, bars); f.text(xs[i], Y(v) - 6, String(v), { cls: 'sm', al: 'middle' }, bars); });
        place();
        const a = D.v[b], c = D.v[b + 1], drops = D.v.slice(0, 5).map((v, i) => v - D.v[i + 1]), best = drops.indexOf(Math.max(...drops));
        f.out(b === best
          ? `Yes: between <b>${b * 100} m and ${(b + 1) * 100} m</b> the ${D.w} falls most sharply, from ${a}${D.u} to ${c}${D.u}${m === 0 ? ', and drops below half' : ''}. ${m === 0 ? 'Check the other measures: they agree, which makes the boundary more convincing.' : 'Several measures agree on the same edge.'}`
          : `Between ${b * 100} m and ${(b + 1) * 100} m the ${D.w} changes from ${a}${D.u} to ${c}${D.u}, a fall of ${a - c}. The edge goes where the change is <b>sharpest</b>: look for the biggest fall.`);
      }
      f.choice({ l: 'Measure', o: M.map(x => x.n), v: 0, on: i => { m = i; upd(); } });
      upd();
    }
  });

  G.def('p4-sphere', {
    t: 'A sphere of influence from desire lines', k: 'sim', h: 372,
    c: 'Each line joins where a shopper lives to the service. Change the service and the number of people asked. The supermarket uses the lesson\'s table; the other two are model data.',
    draw(f) {
      const C = f.C, cx = 320, cy = 188, K = 15;
      const SV = [
        { n: 'Corner shop', p: [0.7, 0.2, 0.08, 0.02, 0], note: 'Convenience goods, bought often, so people will not travel far: a <b>small sphere of influence</b>.' },
        { n: 'Supermarket', p: [0.36, 0.28, 0.22, 0.1, 0.04], note: 'Most customers live close by, but some come from further away.' },
        { n: 'Department store', p: [0.06, 0.1, 0.3, 0.34, 0.2], note: 'A high-order service, used rarely, so people travel further: a <b>large sphere of influence</b>.' }
      ], BIN = [0, 1, 2, 5, 10, 12];
      f.rect(0, 0, 640, 372, { fill: C.land, stroke: 'none' });
      [1, 2, 5, 10].forEach(k => { f.circle(cx, cy, k * K, { fill: 'none', stroke: C.ink3, 'stroke-width': 0.8, 'stroke-dasharray': '3 4' }); if (k > 1) f.text(cx, cy - k * K - 4, k + ' km', { cls: 'sm mute halo', al: 'middle' }); });
      const lines = f.g(), hull = f.path('', { fill: 'rgba(200,85,61,.08)', stroke: C.warm, 'stroke-width': 1.8, 'stroke-dasharray': '7 5' });
      f.rect(cx - 6, cy - 6, 12, 12, { fill: C.ink, stroke: '#fff', 'stroke-width': 1.5 });
      const nameT = f.text(cx + 12, cy + 22, '', { cls: 'sm b halo', al: 'start' });
      f.line(24, 352, 24 + 5 * K, 352, { stroke: C.ink, 'stroke-width': 2 }); f.text(24 + 2.5 * K, 344, '5 km', { cls: 'sm', al: 'middle' });
      let sv = 1;
      const N = f.slider({ l: 'People asked', min: 10, max: 60, step: 5, v: 50, on: () => upd() });
      const inv = (p, q) => { let acc = 0; for (let i = 0; i < 5; i++) { if (q <= acc + p[i] || i === 4) return BIN[i] + (BIN[i + 1] - BIN[i]) * f.clamp((q - acc) / (p[i] || 1), 0, 1); acc += p[i]; } return 0; };
      const hullOf = P => { const a = P.slice().sort((p, q) => p[0] - q[0] || p[1] - q[1]); if (a.length < 3) return a; const cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]); const lo = [], up = []; a.forEach(p => { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }); a.slice().reverse().forEach(p => { while (up.length > 1 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }); return lo.slice(0, -1).concat(up.slice(0, -1)); };
      function upd() {
        const S = SV[sv], n = N.get(), r = f.rand(17 + sv), pts = [];
        for (let k = 0; k < n; k++) {
          const dist = inv(S.p, (k + 0.5) / n), a = k * 2.39996 + r() * 0.5, ca = Math.cos(a), sa = Math.sin(a);
          const lim = Math.min(Math.abs(ca) > 1e-6 ? 300 / Math.abs(ca) : 1e9, Math.abs(sa) > 1e-6 ? 168 / Math.abs(sa) : 1e9), rr = Math.min(dist * K + 3, lim);
          pts.push({ dist, x: cx + ca * rr, y: cy + sa * rr });
        }
        f.clear(lines); pts.forEach(p => { f.line(p.x, p.y, cx, cy, { stroke: C.ink2, 'stroke-width': 0.9, opacity: 0.55 }, lines); f.circle(p.x, p.y, 2.6, { fill: C.warm, stroke: 'none' }, lines); });
        const drop = n >= 40 ? 2 : n >= 20 ? 1 : 0, near = pts.slice().sort((a, b) => a.dist - b.dist).slice(0, n - drop);
        const h = hullOf(near.map(p => [p.x, p.y])); f.set(hull, { d: h.length > 2 ? f.smooth(h, true) : '' });
        f.say(nameT, S.n);
        const w = pts.filter(p => p.dist < 2).length, pc = Math.round(w / n * 100);
        f.out(`<b>${w} of ${n}</b> shoppers live within 2 km: ${w} ÷ ${n} × 100 = <b>${pc}%</b>. ${S.note}${drop ? ` The dashed boundary leaves out the furthest ${drop === 1 ? 'one' : 'two'} as anomalies, which you would say in your write-up.` : ''}`);
      }
      f.choice({ l: 'Service', o: SV.map(s => s.n), v: 1, on: i => { sv = i; upd(); } });
      upd();
    }
  });

  /* ---------------- f3-1 Graphs ---------------- */
  G.def('p4-choose-graph', {
    t: 'Choosing the right graph', k: 'sim', h: 340,
    c: 'Pick a data set and a technique, and see whether it suits the data. The data sets are hypothetical, like those in the lesson.',
    draw(f) {
      const C = f.C, X0 = 90, X1 = 600, Y0 = 270, Y1 = 46;
      const D = [
        { n: 'Velocity', yl: 'Velocity (m/s)', xl: 'Distance downstream (km)', cl: 'Site', xlab: ['0.5', '2', '4', '6', '8'], cats: ['Site 1', 'Site 2', 'Site 3', 'Site 4', 'Site 5'], x: [0.5, 2, 4, 6, 8], y: [0.12, 0.18, 0.25, 0.22, 0.38], max: 0.4, tk: 0.1, dp: 1 },
        { n: 'Transport', yl: 'Shoppers', xl: 'How 40 shoppers travelled', cl: 'How 40 shoppers travelled', cats: ['Car', 'Bus', 'Walk', 'Cycle'], y: [18, 10, 8, 4], max: 20, tk: 5 },
        { n: 'Pebbles', yl: 'Pebble size (mm)', xl: 'Distance downstream (km)', cl: 'Site', cats: ['1', '2', '3', '4', '5', '6', '7', '8'], x: [1, 2, 3, 4, 5, 6, 7, 8], y: [92, 84, 75, 70, 60, 55, 47, 40], max: 100, tk: 20 },
        { n: 'Pedestrians', yl: 'Pedestrians in 10 minutes', xl: 'Time of day', cl: 'Time of day', cats: ['8.00', '10.00', '12.00', '14.00', '16.00', '18.00'], x: [8, 10, 12, 14, 16, 18], y: [40, 65, 110, 90, 75, 95], max: 120, tk: 30 }
      ];
      const V = [
        [[2, 'Change along a distance: a <b>line graph</b> against distance downstream shows how velocity changes along the river.'], [2, 'A <b>bar graph</b> of the velocity at each site is a good choice too.'], [0, 'A pie chart shows parts of a whole. Velocities at five sites do not add up to anything, so the slices mean nothing.'], [1, 'Possible: it shows whether velocity is related to distance, but five points is a small sample for a relationship.']],
        [[0, 'The categories have no order, so joining them with a line means nothing.'], [2, 'Separate categories: a <b>bar graph</b> compares them clearly.'], [2, 'Parts of a whole (40 shoppers): a <b>pie chart</b> works. Each 1% is 3.6°.'], [0, 'A scatter graph needs two sets of numbers; types of transport are categories.']],
        [[1, 'Possible, but a line joining the dots suggests every value in between was measured. Scatter graphs do not join the points.'], [1, 'Possible, but bars hide the relationship between the two sets of numbers.'], [0, 'Pebble sizes are not parts of a whole.'], [2, 'A relationship between two sets of numbers: a <b>scatter graph</b> with a best-fit line shows the negative correlation.']],
        [[2, 'Counts through the day at one site: time is continuous, so a <b>line graph</b> shows the change best.'], [1, 'Possible, but a line graph shows change over time more clearly.'], [0, 'Counts at different times are not parts of a whole.'], [1, 'Possible, but time is not something that affects pedestrians on its own; a line graph is the usual choice.']]
      ];
      const g = f.g(), badge = f.text(600, 26, '', { cls: 'sm b', al: 'end' });
      let ds = 0, tech = 0;
      function axes(d, numeric) {
        const Y = v => Y0 - (Y0 - Y1) * v / d.max;
        f.line(X0, Y1 - 8, X0, Y0, {}, g); f.line(X0, Y0, X1, Y0, {}, g);
        for (let v = 0; v <= d.max + 1e-9; v += d.tk) { f.line(X0 - 4, Y(v), X0, Y(v), {}, g); f.text(X0 - 8, Y(v) + 4, trim(v, d.dp || 0), { cls: 'sm mute', al: 'end' }, g); }
        f.text(X0 - 6, 26, d.yl, { cls: 'sm b', al: 'start' }, g);
        f.text((X0 + X1) / 2, 326, numeric ? d.xl : d.cl, { cls: 'sm', al: 'middle' }, g);
        return Y;
      }
      function upd() {
        const d = D[ds]; f.clear(g);
        const numeric = !!d.x && (tech === 0 || tech === 3), xs = d.x || d.y.map((v, i) => i + 1);
        if (tech === 2) {
          const tot = d.y.reduce((a, b) => a + b, 0), ccx = 345, ccy = 160, r = 104; let a0 = -Math.PI / 2;
          const order = d.y.map((v, i) => i).sort((a, b) => d.y[b] - d.y[a]), pal = [C.teal, C.sun, C.veg, C.slate, C.clay, C.water2, C.grey, C.soil];
          order.forEach((i, k) => { const a1 = a0 + d.y[i] / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0;
            f.path(`M${ccx} ${ccy}L${(ccx + r * Math.cos(a0)).toFixed(1)} ${(ccy + r * Math.sin(a0)).toFixed(1)}A${r} ${r} 0 ${big} 1 ${(ccx + r * Math.cos(a1)).toFixed(1)} ${(ccy + r * Math.sin(a1)).toFixed(1)}Z`, { fill: pal[k], stroke: '#fff', 'stroke-width': 1.5 }, g);
            const am = (a0 + a1) / 2, lx = ccx + (r + 16) * Math.cos(am), ly = ccy + (r + 16) * Math.sin(am);
            f.text(lx, ly + 5, d.cats[i], { cls: 'sm', al: Math.cos(am) > 0.2 ? 'start' : Math.cos(am) < -0.2 ? 'end' : 'middle' }, g); a0 = a1; });
        } else {
          const Y = axes(d, numeric);
          let X;
          if (numeric) { const lo = 0, hi = Math.max(...xs) * 1.08; X = v => X0 + 20 + (X1 - X0 - 30) * (v - lo) / (hi - lo); xs.forEach((v, i) => { f.line(X(v), Y0, X(v), Y0 + 4, {}, g); f.text(X(v), Y0 + 20, (d.xlab || d.cats)[i], { cls: 'sm mute', al: 'middle' }, g); }); }
          else { const step = (X1 - X0) / d.y.length; X = (v, i) => X0 + step * (i + 0.5); d.cats.forEach((c, i) => f.text(X(0, i), Y0 + 20, c, { cls: 'sm mute', al: 'middle' }, g)); }
          const P = d.y.map((v, i) => [numeric ? X(xs[i]) : X(0, i), Y(v)]);
          if (tech === 1) { const bw = (X1 - X0) / d.y.length * 0.56; P.forEach(p => f.rect(p[0] - bw / 2, p[1], bw, Y0 - p[1], { fill: C.teal, stroke: 'none', opacity: 0.85 }, g)); }
          if (tech === 0) { f.polyline(P, { stroke: C.teal, 'stroke-width': 2.4 }, g); P.forEach(p => f.circle(p[0], p[1], 3.5, { fill: C.teal, stroke: '#fff' }, g)); }
          if (tech === 3) {
            const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n, sxy = P.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0), sxx = P.reduce((a, p) => a + (p[0] - mx) ** 2, 0), m = sxx ? sxy / sxx : 0;
            const xa = P[0][0] - 20, xb = P[n - 1][0] + 20; f.line(xa, f.clamp(my + m * (xa - mx), Y1, Y0), xb, f.clamp(my + m * (xb - mx), Y1, Y0), { stroke: C.warm, 'stroke-width': 1.6, 'stroke-dasharray': '6 4' }, g);
            P.forEach(p => f.path(`M${p[0] - 5} ${p[1] - 5}l10 10M${p[0] + 5} ${p[1] - 5}l-10 10`, { stroke: C.ink, 'stroke-width': 1.8 }, g));
          }
        }
        const v = V[ds][tech];
        f.say(badge, ['Wrong choice', 'Possible', 'Good choice'][v[0]]); f.set(badge, ink([C.bad, C.sun, C.good][v[0]]));
        f.out(`<b>${['Wrong choice', 'Possible', 'Good choice'][v[0]]}.</b> ${v[1]}`);
      }
      f.choice({ l: 'Data', o: D.map(d => d.n), v: 0, on: i => { ds = i; upd(); } });
      f.choice({ l: 'Graph', o: ['Line', 'Bar', 'Pie', 'Scatter'], v: 0, on: i => { tech = i; upd(); } });
      upd();
    }
  });

  G.def('p4-pie-chart', {
    t: 'From counts to a pie chart', k: 'sim', h: 330,
    c: 'Change how many shoppers used each type of transport. Each count becomes a percentage, then an angle (1% = 3.6°), drawn clockwise from 12 o\'clock, largest first. Hypothetical counts.',
    draw(f) {
      const C = f.C, NM = ['Car', 'Bus', 'Walk', 'Cycle'], PAL = [C.teal, C.sun, C.veg, C.slate], v = [16, 6, 14, 4], ccx = 160, ccy = 160, r = 122;
      const pie = f.g(), bar = f.g();
      f.text(505, 40, '%', { cls: 'sm mute', al: 'end' }); f.text(612, 40, 'Angle', { cls: 'sm mute', al: 'end' });
      const rows = NM.map((n, i) => { const y = 74 + i * 36; f.rect(340, y - 13, 16, 16, { fill: PAL[i], stroke: 'none' }); return { a: f.text(364, y, '', { cls: 'sm', al: 'start' }), p: f.text(505, y, '', { cls: 'sm', al: 'end' }), d: f.text(612, y, '', { cls: 'sm b', al: 'end' }) }; });
      f.line(340, 214, 610, 214, { stroke: C.line, 'stroke-width': 1 });
      const tot = { a: f.text(364, 238, '', { cls: 'sm b', al: 'start' }), p: f.text(505, 238, '100', { cls: 'sm b', al: 'end' }), d: f.text(612, 238, '360°', { cls: 'sm b', al: 'end' }) };
      f.text(340, 278, 'Divided bar', { cls: 'sm mute', al: 'start' });
      let last = 2;
      const sl = NM.map((n, i) => f.slider({ l: n, min: 0, max: 30, step: 1, v: v[i], on: x => { v[i] = x; last = i; upd(); } }));
      void sl;
      function upd() {
        const T = v.reduce((a, b) => a + b, 0); f.clear(pie); f.clear(bar);
        if (!T) { f.out('Every count is zero: there is nothing to draw.'); return; }
        const order = [0, 1, 2, 3].sort((a, b) => v[b] - v[a]); let a0 = -Math.PI / 2, bx = 340;
        order.forEach(i => { if (!v[i]) return; const fr = v[i] / T, a1 = a0 + fr * Math.PI * 2;
          if (fr > 0.9999) f.circle(ccx, ccy, r, { fill: PAL[i], stroke: '#fff', 'stroke-width': 1.5 }, pie);
          else f.path(`M${ccx} ${ccy}L${(ccx + r * Math.cos(a0)).toFixed(1)} ${(ccy + r * Math.sin(a0)).toFixed(1)}A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${(ccx + r * Math.cos(a1)).toFixed(1)} ${(ccy + r * Math.sin(a1)).toFixed(1)}Z`, { fill: PAL[i], stroke: '#fff', 'stroke-width': 1.5 }, pie);
          a0 = a1; const w = 270 * fr; f.rect(bx, 290, w, 24, { fill: PAL[i], stroke: '#fff', 'stroke-width': 1 }, bar); bx += w; });
        f.rect(340, 290, 270, 24, { fill: 'none', stroke: C.ink3, 'stroke-width': 1 }, bar);
        f.line(ccx, ccy, ccx, ccy - r - 6, { stroke: C.ink, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, pie);
        NM.forEach((n, i) => { const p = v[i] / T * 100; f.say(rows[i].a, `${n} ${v[i]}`); f.say(rows[i].p, trim(p, 1)); f.say(rows[i].d, trim(p * 3.6, 1) + '°'); });
        f.say(tot.a, `Total ${T}`);
        const p = v[last] / T * 100;
        f.out(`${NM[last]}: ${v[last]} ÷ ${T} × 100 = <b>${trim(p, 1)}%</b>, then ${trim(p, 1)} × 3.6 = <b>${trim(p * 3.6, 1)}°</b>. Turn a count into a percentage first, then into degrees.`);
      }
      upd();
    }
  });

  /* ---------------- f3-2 Describing and analysing ---------------- */
  G.def('p4-describe-trend', {
    t: 'Describing a trend with figures', k: 'dia', h: 334,
    c: 'The lesson\'s velocity results, ready to describe: the overall trend first, then figures with units, then the anomaly. Tap a label, or press Hide labels and name each part.',
    draw(f) {
      const C = f.C, X = v => 80 + v * 63.75, Y = v => 270 - v * 575;
      const D = [[0.5, 0.12], [2, 0.18], [4, 0.25], [6, 0.22], [8, 0.38]];
      f.line(80, 34, 80, 270, {}); f.line(80, 270, 600, 270, {});
      for (let v = 0; v <= 0.4001; v += 0.1) { f.line(76, Y(v), 80, Y(v), {}); f.text(72, Y(v) + 4, trim(v, 1), { cls: 'sm mute', al: 'end' }); f.line(80, Y(v), 600, Y(v), { stroke: C.faint, 'stroke-width': 1 }); }
      for (let v = 0; v <= 8; v += 2) { f.line(X(v), 270, X(v), 274, {}); f.text(X(v), 290, String(v), { cls: 'sm mute', al: 'middle' }); }
      f.text(84, 24, 'Velocity (m/s)', { cls: 'sm b', al: 'start' });
      f.text(340, 320, 'Distance downstream (km)', { cls: 'sm', al: 'middle' });
      f.line(X(0.3), Y(0.109), X(8.2), Y(0.354), { stroke: C.clay, 'stroke-width': 1.6, 'stroke-dasharray': '7 5' });
      f.polyline(D.map(p => [X(p[0]), Y(p[1])]), { stroke: C.teal, 'stroke-width': 2.4 });
      D.forEach(p => f.circle(X(p[0]), Y(p[1]), 4, { fill: C.teal, stroke: '#fff' }));
      f.label(X(3), Y(0.193), 'Overall trend', { at: [236, 92], al: 'end', d: 'say it first, in words: velocity increases downstream.' });
      f.label(X(0.5), Y(0.12), 'Lowest: 0.12 m/s', { at: [132, 238], al: 'start', d: 'quote figures with units and where they come from: 0.12 m/s at site 1.' });
      f.label(X(8), Y(0.38), 'Highest: 0.38 m/s', { at: [560, 46], al: 'end', d: 'the second figure: 0.38 m/s at site 5, more than three times as fast as site 1.' });
      f.label(X(6), Y(0.22), 'Anomaly: site 4', { at: [596, 206], al: 'end', d: 'it does not fit the trend: velocity falls to 0.22 m/s, below site 3 (0.25 m/s). Name it with its figure, then suggest why.' });
    }
  });

  G.def('p4-averages', {
    t: 'Mean, median, mode and range', k: 'sim', h: 310,
    c: 'The lesson\'s seven pebbles on a dispersion line. Drag any pebble and watch the averages. Drag the 96 mm pebble further out: the mean moves, but the median does not.',
    draw(f) {
      const C = f.C, AY = 168, X = v => 50 + v * 4.5, v = [34, 48, 52, 52, 61, 70, 96];
      const rg = f.g(), meanL = f.line(0, AY + 6, 0, 236, { stroke: C.warm, 'stroke-width': 2.4 }), medL = f.line(0, AY + 6, 0, 272, { stroke: C.teal, 'stroke-width': 2.4, 'stroke-dasharray': '5 3' });
      f.line(40, AY, 600, AY, {});
      for (let k = 0; k <= 120; k += 20) { f.line(X(k), AY, X(k), AY + 5, {}); f.text(X(k), AY + 22, String(k), { cls: 'sm mute halo', al: 'middle' }); }
      f.text(600, 225, 'Long axis (mm)', { cls: 'sm halo', al: 'end' });
      const meanT = f.text(0, 254, '', Object.assign({ cls: 'sm b halo', al: 'middle' }, ink(C.warm))), medT = f.text(0, 292, '', Object.assign({ cls: 'sm b halo', al: 'middle' }, ink(C.teal)));
      const dots = v.map((x, i) => f.drag(f.circle(0, 0, 9, { fill: C.rock, stroke: C.rock2, 'stroke-width': 1.4 }), { label: 'Pebble ' + (i + 1), on: px => { v[i] = f.clamp(Math.round((px - 50) / 4.5), 0, 120); upd(); }, key: dx => { v[i] = f.clamp(v[i] + dx, 0, 120); upd(); } }));
      function upd() {
        const order = v.map((x, i) => i).sort((a, b) => v[a] - v[b]), lv = [];
        order.forEach(i => { const x = X(v[i]); let L = 0; while (lv.some(o => o.L === L && Math.abs(o.x - x) < 17)) L++; lv.push({ x, L }); f.set(dots[i], { cx: x.toFixed(1), cy: AY - 12 - L * 19 }); });
        const s = order.map(i => v[i]), sum = s.reduce((a, b) => a + b, 0), mean = sum / 7, med = s[3], rng = s[6] - s[0];
        const cnt = {}; s.forEach(x => { cnt[x] = (cnt[x] || 0) + 1; }); const mx = Math.max(...Object.values(cnt)), modes = Object.keys(cnt).filter(k => cnt[k] === mx);
        f.set(meanL, { x1: X(mean), x2: X(mean) }); f.set(medL, { x1: X(med), x2: X(med) });
        f.set(meanT, { x: f.clamp(X(mean), 70, 570) }); f.say(meanT, `Mean ${Math.round(mean)} mm`);
        f.set(medT, { x: f.clamp(X(med), 70, 570) }); f.say(medT, `Median ${med} mm`);
        f.clear(rg); const top = AY - 12 - Math.max(...lv.map(o => o.L)) * 19 - 26;
        f.line(X(s[0]), top, X(s[6]), top, { stroke: C.ink2, 'stroke-width': 1.4 }, rg); [s[0], s[6]].forEach(x => f.line(X(x), top - 5, X(x), top + 5, { stroke: C.ink2, 'stroke-width': 1.4 }, rg));
        f.text((X(s[0]) + X(s[6])) / 2, top - 9, `Range ${rng} mm`, { cls: 'sm b', al: 'middle' }, rg);
        f.out(`In order: ${s.join(', ')}. Mean = ${sum} ÷ 7 = <b>${Math.round(mean)} mm</b>. Median = the 4th value = <b>${med} mm</b>. Mode = <b>${mx > 1 ? (modes.length > 1 ? modes.join(' and ') + ' mm' : modes[0] + ' mm') : 'none'}</b>${mx > 1 ? '' : ' (no value repeats)'}. Range = ${s[6]} − ${s[0]} = <b>${rng} mm</b>.${Math.abs(mean - med) > 6 ? ' An extreme value pulls the mean away from most of the values; the median is better here.' : ''}`);
      }
      upd();
    }
  });

  G.def('p4-scatter-fit', {
    t: 'A scatter graph and a best-fit line', k: 'sim', h: 350,
    c: 'Pebble size at eight sites down a river. Drag any point: the best-fit line follows, and the readout describes the direction and strength of the relationship and names any anomaly. Hypothetical results.',
    draw(f) {
      const C = f.C, X = v => 80 + v * (520 / 9), Y = v => 290 - v * 2.5, P = [[1, 90], [2, 84], [3, 72], [4, 75], [5, 58], [6, 52], [7, 66], [8, 36]];
      for (let v = 0; v <= 100; v += 20) { f.line(80, Y(v), 600, Y(v), { stroke: C.faint, 'stroke-width': 1 }); f.text(72, Y(v) + 4, String(v), { cls: 'sm mute', al: 'end' }); }
      for (let v = 0; v <= 9; v++) f.text(X(v), 308, String(v), { cls: 'sm mute', al: 'middle' });
      f.line(80, 36, 80, 290, {}); f.line(80, 290, 600, 290, {});
      f.text(84, 26, 'Pebble size (mm)', { cls: 'sm b', al: 'start' }); f.text(340, 338, 'Distance downstream (km)', { cls: 'sm', al: 'middle' });
      const fit = f.line(0, 0, 0, 0, { stroke: C.warm, 'stroke-width': 2, 'stroke-dasharray': '7 5' }), ring = f.circle(-40, -40, 15, { fill: 'none', stroke: C.bad, 'stroke-width': 1.6, 'stroke-dasharray': '3 3' });
      const els = P.map((p, i) => f.drag(f.g(), { label: 'Site ' + (i + 1), on: (x, y) => { p[0] = f.clamp(Math.round((x - 80) / (520 / 9) * 10) / 10, 0.2, 8.8); p[1] = f.clamp(Math.round((290 - y) / 2.5), 2, 100); upd(); }, key: (dx, dy) => { p[0] = f.clamp(p[0] + dx * 0.2, 0.2, 8.8); p[1] = f.clamp(p[1] - dy * 2, 2, 100); upd(); } }));
      els.forEach(g => { f.circle(0, 0, 15, { fill: 'transparent', stroke: 'none' }, g); f.path('M-6 -6l12 12M6 -6l-12 12', { stroke: C.ink, 'stroke-width': 2.2 }, g); });
      function upd() {
        P.forEach((p, i) => els[i].setAttribute('transform', `translate(${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)})`));
        const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n;
        let sxy = 0, sxx = 0, syy = 0; P.forEach(p => { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) ** 2; syy += (p[1] - my) ** 2; });
        const m = sxx ? sxy / sxx : 0, c = my - m * mx, r = sxx && syy ? sxy / Math.sqrt(sxx * syy) : 0;
        let xa = 0, xb = 9; const yAt = x => m * x + c;
        [[0, 'a'], [9, 'b']].forEach(([x0, k]) => { let x = x0, y = yAt(x); if (y > 100) x = (100 - c) / m; else if (y < 0) x = -c / m; if (k === 'a') xa = x; else xb = x; });
        f.set(fit, { x1: X(xa), y1: Y(yAt(xa)), x2: X(xb), y2: Y(yAt(xb)) });
        const res = P.map(p => p[1] - yAt(p[0])), ab = res.map(Math.abs), worst = ab.indexOf(Math.max(...ab)), others = ab.filter((v, i) => i !== worst), avg = others.reduce((a, b) => a + b, 0) / others.length;
        const anom = ab[worst] > 10 && ab[worst] > 2.2 * avg;
        f.set(ring, anom ? { cx: X(P[worst][0]), cy: Y(P[worst][1]) } : { cx: -40, cy: -40 });
        const above = res.filter(v => v > 0.5).length, below = res.filter(v => v < -0.5).length;
        const ar = Math.abs(r), dir = r < 0 ? 'negative' : 'positive', str = ar >= 0.75 ? 'strong' : 'weak';
        f.out((ar < 0.4 ? '<b>No clear correlation</b>: the points are scattered with no pattern.' : `<b>${str[0].toUpperCase() + str.slice(1)} ${dir} correlation</b>: as distance downstream increases, pebble size ${r < 0 ? 'decreases' : 'increases'}${str === 'strong' ? ', and the points lie close to the line' : ', but the points are widely scattered'}.`)
          + ` The line has ${above} point${above === 1 ? '' : 's'} above it and ${below} below.` + (anom ? ` Site ${worst + 1} (${P[worst][1]} mm) lies far from the line: an <b>anomaly</b>. A tributary or a collapsed bank may have added larger stones.` : ''));
      }
      upd();
    }
  });

  /* ---------------- f3-3 Conclusions and evaluation ---------------- */
  G.def('p4-conclusion', {
    t: 'Reaching a conclusion', k: 'sim', h: 340,
    c: 'Drag the bars to change the results at five sites; the verdict and a model conclusion are rewritten with figures and any exceptions. It starts with the lesson\'s example.',
    draw(f) {
      const C = f.C, v = [0.15, 0.22, 0.19, 0.31, 0.40], xs = [0, 1, 2, 3, 4].map(i => 140 + i * 100), Y0 = 296, Y = x => Y0 - x * 380;
      f.text(20, 30, 'Hypothesis: velocity increases downstream', { cls: 'sm b', al: 'start' });
      const verd = f.text(620, 32, '', { cls: 'lg b', al: 'end' });
      for (let k = 0; k <= 0.6001; k += 0.2) { f.line(84, Y(k), 600, Y(k), { stroke: C.faint, 'stroke-width': 1 }); f.text(78, Y(k) + 4, trim(k, 1), { cls: 'sm mute', al: 'end' }); }
      f.line(84, 60, 84, Y0, {}); f.line(84, Y0, 600, Y0, {});
      f.text(30, 176, 'Velocity (m/s)', { cls: 'sm b', al: 'middle', transform: 'rotate(-90 30 176)' });
      xs.forEach((x, i) => f.text(x, Y0 + 22, 'Site ' + (i + 1), { cls: 'sm', al: 'middle' }));
      const bars = v.map((x, i) => { const g = f.g(); const r = f.rect(0, 0, 50, 0, { fill: C.teal, stroke: 'none', opacity: 0.85 }, g); const h = f.rect(0, 0, 50, 10, { fill: C.ink2, stroke: 'none', rx: 3 }, g); const t = f.text(xs[i], 0, '', { cls: 'sm b', al: 'middle' }); f.drag(g, { label: 'Velocity at site ' + (i + 1), on: (px, py) => { v[i] = f.clamp(Math.round((Y0 - py) / 380 * 100) / 100, 0.05, 0.6); upd(); }, key: (dx, dy) => { v[i] = f.clamp(Math.round((v[i] - dy * 0.01) * 100) / 100, 0.05, 0.6); upd(); } }); return { r, h, t }; });
      function upd() {
        v.forEach((x, i) => { f.set(bars[i].r, { x: xs[i] - 25, y: Y(x), height: Y0 - Y(x) }); f.set(bars[i].h, { x: xs[i] - 25, y: Y(x) - 4 }); f.set(bars[i].t, { y: Y(x) - 10 }); f.say(bars[i].t, x.toFixed(2)); });
        const falls = []; for (let i = 1; i < 5; i++) if (v[i] <= v[i - 1]) falls.push(i);
        const up = v[4] > v[0], V = !falls.length && up ? 2 : up && falls.length <= 2 ? 1 : 0;
        f.say(verd, ['False', 'Partly true', 'True'][V]); f.set(verd, ink([C.bad, C.sun, C.good][V]));
        const ex = falls.map(i => `site ${i + 1}, ${v[i] < v[i - 1] ? 'falling' : 'staying the same'} from ${v[i - 1].toFixed(2)} to ${v[i].toFixed(2)} m/s`).join(', and ');
        const s = V === 2 ? `The hypothesis is <b>true</b>. Velocity rose at every site, from ${v[0].toFixed(2)} m/s at site 1 to ${v[4].toFixed(2)} m/s at site 5.`
          : V === 1 ? `The hypothesis is <b>partly true</b>. Velocity rose from ${v[0].toFixed(2)} m/s at site 1 to ${v[4].toFixed(2)} m/s at site 5, but ${falls.length > 1 ? 'there are exceptions' : 'there is an exception'}: ${ex}.`
          : up ? `The hypothesis is <b>false</b>: velocity is higher at site 5 (${v[4].toFixed(2)} m/s) than at site 1 (${v[0].toFixed(2)} m/s), but it falls at ${falls.length} of the 4 steps, so there is no clear increase.`
          : `The hypothesis is <b>false</b>. Velocity ${v[4] < v[0] ? 'fell' : 'did not rise'} from ${v[0].toFixed(2)} m/s at site 1 to ${v[4].toFixed(2)} m/s at site 5.`;
        f.out(s + ' Decision, two figures with units, then the exceptions.');
      }
      upd();
    }
  });

  G.def('p4-reliable-accurate', {
    t: 'Reliable or accurate?', k: 'sim', h: 280,
    c: 'Take readings of the same river\'s velocity with different methods. Readings close together are reliable; readings close to the true value are accurate. The true value and the spreads are a model.',
    draw(f) {
      const C = f.C, AY = 210, X = v => 60 + (v - 0.25) / 0.3 * 520, TRUE = 0.4;
      const M = [
        { n: 'Float, calm day', m: 0.47, s: 0.008, txt: 'The readings are close together, so the method is <b>reliable</b>, but all of them are too high, so it is <b>not accurate</b>: a float shows only the surface speed, which is faster than the mean velocity.' },
        { n: 'Float, windy day', m: 0.47, s: 0.045, txt: 'The wind pushes the float about: the readings are spread out (<b>not reliable</b>) and too high on average (<b>not accurate</b>). Repeat on a calm day, or use a flow meter.' },
        { n: 'Flow meter', m: 0.4, s: 0.007, txt: 'Close together and close to the true value: <b>reliable and accurate</b>. A flow meter measures below the surface and is not affected by the wind.' },
        { n: 'Meter set up wrongly', m: 0.33, s: 0.006, txt: 'The same wrong reading every time: <b>reliable but not accurate</b>. Calibrating the instrument fixes it; repeating the readings does not.' }
      ];
      f.line(40, AY, 600, AY, {});
      for (let k = 0.25; k <= 0.5501; k += 0.05) { f.line(X(k), AY, X(k), AY + 5, {}); f.text(X(k), AY + 22, k.toFixed(2), { cls: 'sm mute', al: 'middle' }); }
      f.text(600, 262, 'Velocity (m/s)', { cls: 'sm', al: 'end' });
      f.line(X(TRUE), 78, X(TRUE), AY, { stroke: C.good, 'stroke-width': 2, 'stroke-dasharray': '5 4' });
      f.text(X(TRUE), 68, 'True mean velocity', Object.assign({ cls: 'sm b halo', al: 'middle' }, ink(C.good)));
      const relT = f.text(20, 28, '', { cls: 'sm b', al: 'start' }), accT = f.text(20, 56, '', { cls: 'sm b', al: 'start' });
      const dots = f.g(), meanM = f.path('', { fill: C.warm, stroke: 'none' });
      let mi = 0, R = [], rnd = f.rand(21);
      const gauss = () => { let u = 0, w = 0; while (!u) u = rnd(); while (!w) w = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * w); };
      const take = () => { if (R.length >= 30) R = []; for (let k = 0; k < 5; k++) R.push(f.clamp(M[mi].m + gauss() * M[mi].s, 0.26, 0.54)); upd(); };
      function upd() {
        f.clear(dots); const lv = [];
        R.slice().sort((a, b) => a - b).forEach(r => { const x = X(r); let L = 0; while (lv.some(o => o.L === L && Math.abs(o.x - x) < 9)) L++; lv.push({ x, L }); f.circle(x, AY - 7 - L * 10, 4.2, { fill: C.warm, stroke: '#fff', 'stroke-width': 1 }, dots); });
        if (!R.length) { f.set(meanM, { d: '' }); f.say(relT, ''); f.say(accT, ''); f.out(`Method: <b>${M[mi].n}</b>. Press Take 5 readings.`); return; }
        const mean = R.reduce((a, b) => a + b, 0) / R.length, sd = Math.sqrt(R.reduce((a, b) => a + (b - mean) ** 2, 0) / R.length);
        f.set(meanM, { d: `M${X(mean).toFixed(1)} ${AY + 1}l-6 9h12z` });
        const rel = sd < 0.02, acc = Math.abs(mean - TRUE) < 0.02;
        f.say(relT, 'Reliable: ' + (rel ? 'yes' : 'no')); f.set(relT, ink(rel ? C.good : C.bad));
        f.say(accT, 'Accurate: ' + (acc ? 'yes' : 'no')); f.set(accT, ink(acc ? C.good : C.bad));
        f.out(`${R.length} readings, mean ${mean.toFixed(2)} m/s (the orange triangle). ${M[mi].txt}`);
      }
      f.choice({ l: 'Method', o: M.map(m => m.n), v: 0, on: i => { mi = i; R = []; upd(); } });
      f.btn('Take 5 readings', take);
      upd();
    }
  });
})(window.GeoFig);
