/* Fresh Geography: mock papers (#mocks, #mock/<id>), loaded only when one is opened (app.js, vMock).
   One original paper for each written paper of Cambridge IGCSE Geography 0460, 2027–2029, in the format of the syllabus and its
   specimen papers: Papers 1 and 2 have a compulsory 25-mark question and two of three more (75 marks, 1 h 45); Paper 4 has two
   compulsory 30-mark questions (60 marks, 1 h 30). A part worth 5 marks keeps 1 for the judgement; the last part of each question
   is marked in levels (7 marks: 6–7, 3–5, 1–2; Paper 4's 6 marks: 5–6, 3–4, 1–2).
   Papers are js/mocks/<id>.js; their figures are js/figs/m1.js, m2.js and m4.js (js/fig.js's kit, with GeoMock.axes and GeoMock.handle).

   GeoMock.add({ id, stage, n, t, mins, marks, data: {what the figures and tables draw}, qs: [{ n, sec: 'A'|'B', t, topic, also, items: [ITEM] }] })
   ITEM  { txt } text   { box } the hypotheses   { fig, src: [credit, url] } a figure   { tb: title, head, rows | from (a key of data), dp: [places or 's' for +/−], hide: [[row, col]], note } a table
         { id, lab, k: marks, L: the lesson it comes from, ao: 1 knowledge | 2 skills | 3 judgement, q, … } a question part, with one of:
           pick: [options], a: [right ones], why          tick boxes, marked here
           num: [{ l, u, v, tol }], work                  a number (or a letter), marked here
           plot: [{ key, l, v, tol, u }], on: figure, work   plotted on the figure, marked here
           p: [[point, keys, 'r'?]], a: model, res        marked by key words (js/kw.js); the student can change any tick. 'r' is the reserved mark.
                                                          self: 1 (the 5-mark parts): the student ticks the points
           lvl: 'A'|'B'|'P', and either ind: [content], L1, L2, L3: [answer, why]   or dse: example, use: [parts of the case study], name
   Saved in this browser: geo.mock.<id> (the paper in progress or finished) and geo.mocks (results). */
(function (root) {
  'use strict';
  const PAPERS = {}, add = P => { PAPERS[P.id] = P; };
  const parts = Q => Q.items.filter(x => x.id);
  const LEVELS = {
    A: [['Level 3', [6, 7], 'Balanced and developed all the way through, with a clear judgement or decision supported by evidence.'], ['Level 2', [3, 4, 5], 'Developed points that show good understanding, with a limited judgement or decision.'], ['Level 1', [1, 2], 'Simple statements that show limited understanding.'], ['Level 0', [0], 'Nothing that answers the question.']],
    B: [['Level 3', [6, 7], 'A named example, with developed points and detailed knowledge that belongs to that place. Every part of the question is covered.'], ['Level 2', [3, 4, 5], 'Developed points that show good knowledge, but less detail about the place.'], ['Level 1', [1, 2], 'Simple statements with little detail. They could be about anywhere.'], ['Level 0', [0], 'Nothing that answers the question.']],
    P: [['Level 3', [5, 6], 'Balanced and developed, uses data throughout, and ends in a judgement supported by the results.'], ['Level 2', [3, 4], 'Some developed points and some data, with a limited judgement.'], ['Level 1', [1, 2], 'Simple statements that use little data.'], ['Level 0', [0], 'Nothing that answers the question.']],
  };

  /* ---------- marking (used by test/mocks.js too) ---------- */
  const number = s => { const m = /-?\d*\.?\d+/.exec(String(s == null ? '' : s).replace(/[−–]/g, '-').replace(/(\d)[ ,](?=\d{3}\b)/g, '$1')); return m ? +m[0] : NaN; };
  const near = (f, v) => typeof f.v === 'string' ? new RegExp('(^|[^a-z])' + f.v + '([^a-z]|$)', 'i').test(String(v == null ? '' : v)) : Math.abs(number(v) - f.v) <= (f.tol || 0) + 1e-9;
  // ticks → marks: the reserved mark is only for its own point, so the other points can earn at most the rest
  function tally(it, ticks) {
    const has = it.p.some(p => p[2] === 'r'), r = it.p.filter((p, i) => p[2] === 'r' && ticks[i]).length, n = it.p.filter((p, i) => p[2] !== 'r' && ticks[i]).length;
    return has ? Math.min(it.k - 1, n) + Math.min(1, r) : Math.min(it.k, n);
  }
  function mark(it, ans, self, KW) {   // → { got, max, ticks, blank, wait: the student still has to mark it }
    const max = it.k;
    if (it.pick) { const a = Array.isArray(ans) ? ans : []; return { max, got: it.a.filter(i => a.includes(i)).length * (it.k / it.a.length), blank: !a.length }; }
    if (it.num) { const a = ans || []; return { max, ok: it.num.map((f, i) => near(f, a[i])), got: it.num.filter((f, i) => near(f, a[i])).length, blank: !a.some(x => String(x == null ? '' : x).trim()) }; }
    if (it.plot) { const a = ans || {}; return { max, got: it.plot.filter(f => a[f.key] != null && near(f, a[f.key])).length, blank: !it.plot.some(f => a[f.key] != null) }; }
    const txt = String(it.dse ? (ans || {}).t || '' : ans || '').trim(), blank = !txt;
    if (it.lvl) return { max, blank, wait: !blank && (self == null || self.m == null), got: blank || !self || self.m == null ? 0 : self.m };
    const t = KW.norm(txt), hits = it.p.map(p => !blank && KW.hit(t, p[1])), ticks = self && self.t ? self.t : it.self ? it.p.map(() => false) : hits;
    return { max, blank, hits, ticks, wait: !blank && !!it.self && !(self && self.t), got: blank ? 0 : tally(it, ticks) };
  }
  const api = { PAPERS, add, parts, LEVELS, mark, tally, near, number };
  root.GeoMock = api;
  if (typeof document === 'undefined') { if (typeof module !== 'undefined' && module.exports) module.exports = api; return; }

  /* ---------- drawing help for the figures ---------- */
  let CTX = null;   // the paper on screen: { P, run, review, save }
  api.data = id => PAPERS[id].data;
  // axes: o = { x: [left, right], y: [bottom, top], yr: [min, max], yt: [ticks], yf, yl, xr, xt: [[value, label]], xl, tick }
  api.axes = (f, o) => {
    const C = f.C, [x0, x1] = o.x, [y0, y1] = o.y, X = v => x0 + (v - o.xr[0]) / (o.xr[1] - o.xr[0]) * (x1 - x0), Y = v => y0 - (v - o.yr[0]) / (o.yr[1] - o.yr[0]) * (y0 - y1);
    (o.ym || []).forEach(v => f.line(x0, Y(v), x1, Y(v), { stroke: C.faint, 'stroke-width': 1 }));
    o.yt.forEach(v => { f.line(x0, Y(v), x1, Y(v), { stroke: C.line, 'stroke-width': 1 }); f.text(x0 - 8, Y(v) + 5, o.yf ? o.yf(v) : v, { al: 'end', cls: 'sm' }); });
    (o.xt || []).forEach(([v, s]) => { if (o.tick !== false) f.line(X(v), y0, X(v), y0 + 5, { stroke: C.ink3, 'stroke-width': 1 }); if (s !== '') f.text(X(v), y0 + 22, s, { al: 'middle', cls: 'sm' }); });
    f.line(x0, y0, x1, y0, { stroke: C.ink, 'stroke-width': 1.4 }); f.line(x0, y0, x0, y1, { stroke: C.ink, 'stroke-width': 1.4 });
    if (o.yl) f.text(6, y1 - 16, o.yl, { cls: 'sm' }); if (o.xl) f.text((x0 + x1) / 2, y0 + 46, o.xl, { al: 'middle', cls: 'sm' });
    return { X, Y };
  };
  api.key = (f, x, y, list, gap) => list.forEach(([col, s, dash], i) => { const px = x + i * (gap || 190); if (dash != null) f.line(px, y - 5, px + 22, y - 5, { stroke: col, 'stroke-width': 3, 'stroke-dasharray': dash || null }); else f.rect(px, y - 12, 16, 14, { fill: col, stroke: 'none' }); f.text(px + 28, y, s, { cls: 'sm' }); });
  // something the student plots: o = { key, l, dir: 'y'|'x', area: [x, y, w, h], to(v) → pixel, from(pixel) → v, min, max, step, ghost(g), draw(g, v, colour) }
  api.handle = (f, o) => {
    const rev = CTX && CTX.review, it = CTX && CTX.plots[o.key], g = f.g(), C = f.C, get = () => CTX && CTX.run.ans[it.id] ? CTX.run.ans[it.id][o.key] : null;
    const show = () => { f.clear(g); const v = get(); if (v != null) o.draw(g, v, rev ? (near(it.f, v) ? C.good : C.bad) : C.cool); else if (!rev) o.ghost(g); if (rev && !(v != null && near(it.f, v))) o.draw(g, it.f.v, C.good); };
    show(); if (rev || !CTX) return;
    const put = v => { v = f.clamp(Math.round(v / o.step) * o.step, o.min, o.max); const a = CTX.run.ans[it.id] || (CTX.run.ans[it.id] = {}); a[o.key] = +v.toFixed(3); CTX.save(); show(); zone.setAttribute('aria-valuenow', a[o.key]); };
    const zone = f.rect(...o.area, { fill: 'transparent', stroke: 'none' }); f.set(zone, { role: 'slider', tabindex: 0, 'aria-label': o.l + ': tap to plot, then use the arrow keys', 'aria-valuemin': o.min, 'aria-valuemax': o.max, 'aria-valuenow': get() == null ? o.min : get() });
    zone.style.cursor = 'crosshair'; let down = false;
    const at = e => { const p = f.pt(e); put(o.from(o.dir === 'x' ? p[0] : p[1])); };
    zone.addEventListener('pointerdown', e => { down = e.pointerType === 'mouse'; at(e); if (down) try { zone.setPointerCapture(e.pointerId); } catch (x) { } });
    zone.addEventListener('pointermove', e => { if (down) at(e); }); zone.addEventListener('pointerup', () => { down = false; });
    const nudge = d => put(get() == null ? (o.min + o.max) / 2 : get() + d * o.step);
    zone.addEventListener('keydown', e => { const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); nudge(d); } });
    const lab = o.dir === 'x' ? ['left', 'right'] : ['down', 'up'];
    f.btn(`${o.l}: ${lab[0]}`, () => nudge(-1)); f.btn(`${o.l}: ${lab[1]}`, () => nudge(1));
  };

  /* ---------- the pages ---------- */
  let A = null, timer = 0, lastTick = 0, saveT = 0;
  const mins = m => m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ' ' + m % 60 + ' min' : ''}` : m + ' min';
  const clock = s => { s = Math.max(0, Math.round(s)); const h = s / 3600 | 0, m = (s % 3600) / 60 | 0, x = s % 60; return `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}`; };
  const KEY = id => 'geo.mock.' + id;
  const has = (it, v) => it.pick ? !!(v && v.length) : it.num ? !!(v && v.some(x => String(x || '').trim())) : it.plot ? !!v && it.plot.every(f => v[f.key] != null) : !!String((it.dse ? (v || {}).t : v) || '').trim();
  const chosen = (P, run) => P.qs.filter(Q => Q.sec === 'A' || (run.pick || []).includes(Q.n));
  const sat = (P, run) => chosen(P, run).flatMap(Q => parts(Q).map(it => ({ Q, it })));
  const score = (P, run) => { const R = sat(P, run).map(z => ({ ...z, r: mark(z.it, run.ans[z.it.id], run.self[z.it.id], A.KW) })); return { R, got: R.reduce((s, z) => s + z.r.got, 0), max: P.marks, wait: R.filter(z => z.r.wait) }; };

  // what the school's own mock covers (planner-syllabus.js, kept by the school's list; mock-date.js has the dates)
  const off = () => { const S = root.FreshSyllabus, D = root.FreshMockDate; if (!S || !D || ['past', 'unset'].includes(D.status())) return null; const set = new Set(S.off('geography')); return n => set.has('geography:' + (22 + n)); };
  const when = year => new Date(root.FreshMockDate.span.from + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', timeZone: 'UTC', ...(year ? { year: 'numeric' } : {}) });
  const tag = Q => { const o = off(); if (!o || typeof Q.topic !== 'number') return ''; const no = [Q.topic, ...(Q.also || [])].every(o); return `<span class="gm-tag${no ? ' no' : ''}">${no ? 'Not in' : 'In'} the ${when()} mock</span>`; };
  function schoolNote() {
    const o = off(); if (!o) return ''; const out = A.GEO.topics.filter(t => o(t.n)).map(t => t.title.toLowerCase());
    return `<p class="gm-note"><b>For the school’s mocks in ${when(true)}:</b> the list the school gave leaves out ${out.length > 1 ? out.slice(0, -1).join(', ') + ' and ' + out[out.length - 1] : out[0] || 'nothing'}. Questions on everything else are marked “In the ${when()} mock”.</p>`;
  }

  function hub() {
    document.title = 'Mock papers · Geography | Fresh';
    const res = A.store.get('geo.mocks', []);
    A.view.innerHTML = A.pageOf('mocks', A.hero('mocks', `<h1>Mock papers</h1><p>One full paper for each written exam, in the 2027–2029 format, with the real time and marks. Sit it in one go or pause and come back. Short answers are marked for you; you mark the longer ones with the mark scheme.</p>`, { crumbs: A.crumbs([['#geography', 'Geography'], ['', 'Mock papers']]) }), `
      <div class="gm-papers">${A.IDX.stages.filter(S => ['p1', 'p2', 'p4'].includes(S.id)).map(S => { const run = A.store.get(KEY(S.id), null), last = res.find(r => r.id === S.id), P = META[S.id];
        return `<a class="ps-cta-card panel gm-paper" href="#mock/${S.id}" style="${A.hue(S)}">${A.pic({ p1: 't4', p2: 't9', p4: 'f2' }[S.id])}<b>${S.label}</b><h2>${A.esc(S.name)}</h2><p>${P.how}</p><small>${A.esc(S.years)}</small><span class="gm-state">${run && run.t0 && !run.end ? 'In progress: carry on' : last ? `Last time ${last.got} / ${last.max}${last.wait ? ', not all marked yet' : ''}` : 'Not tried yet'}</span></a>`; }).join('')}</div>
      ${schoolNote()}
      <p class="gm-note">The questions are original and copy no past paper. Places marked fictional, and their data, are invented. Your mark is a guide, not a grade: Cambridge sets the grade boundaries for each exam.</p>`, 'pg-mocks');
  }
  const META = {
    p1: { how: 'Question 1 on tectonic hazards, then two from rivers, coasts and climate change.' },
    p2: { how: 'Question 1 on a town, with a map extract, then two from population, development, and economies and food.' },
    p4: { how: 'Two fieldwork investigations: a river and a town centre. You answer both.' },
  };

  async function open(id) {
    const S = A.STAGE_BY[id]; if (!S || !META[id]) { location.replace('#mocks'); return; }
    A.view.innerHTML = `<div class="page"><p class="def-wait">Opening the paper…</p></div>`;
    const ok = await A.script(`js/mocks/${id}.js`); if (!A.here('mock/' + id)) return;
    if (!ok || !PAPERS[id]) { A.view.innerHTML = '<div class="page"><p class="def-wait">The paper did not load. Check your connection, then open it again.</p></div>'; return; }
    const P = PAPERS[id], run = Object.assign({ ans: {}, self: {}, pick: [], used: 0, timer: true, paused: false, q: 1 }, A.store.get(KEY(id), {}));
    const plots = {}; P.qs.forEach(Q => parts(Q).forEach(it => (it.plot || []).forEach(f => { plots[f.key] = { id: it.id, f }; })));
    CTX = { P, S, run, plots, review: !!run.end, save: () => { clearTimeout(saveT); saveT = setTimeout(flush, 300); count(); } };
    draw();
  }
  function flush() { if (CTX) A.store.set(KEY(CTX.P.id), CTX.run); }
  function leave() { clearInterval(timer); timer = 0; if (CTX) { flush(); CTX = null; } }

  function draw(top) {
    clearInterval(timer); timer = 0; if (!CTX) return; const { P, S, run } = CTX;
    (CTX.stop || []).forEach(f => f()); CTX.stop = [];
    document.title = `${S.label} mock · Geography | Fresh`;
    if (run.end) review(); else if (!run.t0) start(); else if (run.paused) paused(); else sit();
    const st = A.mount(A.view); if (st) CTX.stop.push(st);
    if (top) A.view.scrollIntoView({ block: 'start', behavior: 'auto' }), window.scrollTo(0, 0);
  }
  const crumbs = () => A.crumbs([['#geography', 'Geography'], ['#mocks', 'Mock papers'], ['', CTX.S.label]]);
  const shell = (inner, head) => { const { S } = CTX; A.view.innerHTML = A.pageOf({ css: A.hue(S) }, head || '', (head ? '' : crumbs()) + inner, 'gm'); };   // with no picture above it while the paper is being sat
  const title = () => { const { P, S } = CTX; return A.hero(A.PAPER[S.id], `<p class="kicker">Mock paper · ${mins(P.mins)} · ${P.marks} marks</p><h1>${S.label}: ${A.esc(S.name)}</h1>`, { crumbs: crumbs() }); };
  function chooser() {
    const { P, run } = CTX, B = P.qs.filter(Q => Q.sec === 'B'); if (!B.length) return '';
    return `<div class="gm-choose" role="group" aria-label="Section B: choose two questions">${B.map(Q => { const on = run.pick.includes(Q.n); return `<button type="button" data-gm="pick" data-n="${Q.n}" aria-pressed="${on}"><i aria-hidden="true">${on ? A.TICK : ''}</i><span><b>Question ${Q.n}</b>${A.esc(Q.t)}</span>${tag(Q)}</button>`; }).join('')}</div>`;
  }
  function start() {
    const { P, run } = CTX, B = P.qs.some(Q => Q.sec === 'B');
    shell(`<section class="panel gm-card gm-intro"><h2>Before you start</h2>
      <ul>${B ? '<li><b>Section A:</b> Question 1. Everyone answers it (25 marks).</li><li><b>Section B:</b> two of Questions 2, 3 and 4 (25 marks each).</li>' : '<li>Answer both questions. Each is worth 30 marks.</li>'}
      <li>Have a pencil, a ruler, some paper and a calculator with you, as in the exam.</li><li>You have about a minute and a half for each mark. The number in brackets after each question is its marks.</li><li>Your answers are saved in this browser as you go.</li></ul>
      ${B ? `<h3>Choose two questions for Section B</h3><p class="gm-sub">You can change your mind at any time. Your answers are kept.</p>${chooser()}${schoolNote()}` : ''}
      <label class="gm-check"><input type="checkbox" data-gm-timer${run.timer ? ' checked' : ''}> Time me: ${mins(P.mins)}. The clock stops while you pause or leave the page.</label>
      <div class="gm-go"><button type="button" class="btn" data-gm="begin">Start the paper</button><a class="btn ghost" href="#mocks">Back</a></div></section>`, title());
  }
  function paused() {
    const { P, run } = CTX, left = P.mins * 60 - run.used;
    shell(`<section class="panel gm-card"><h2>Paused</h2><p>${run.timer ? (left > 0 ? `${clock(left)} left.` : `The time is up. You have used ${clock(run.used)}.`) : 'The timer is off.'} Your answers are saved in this browser, so you can close the page and carry on later.</p>
      <div class="gm-go"><button type="button" class="btn" data-gm="resume">Carry on</button><a class="btn ghost" href="#mocks">Leave</a><button type="button" class="chip" data-gm="restart">Start again from the beginning</button></div></section>`, title());
  }
  const rows = k => ({ 1: 2, 2: 3, 3: 4, 4: 6, 5: 9 }[k] || 13);
  const fmt = (v, dp) => typeof v !== 'number' || dp == null ? v : dp === 's' ? (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) : v.toFixed(dp);
  function stimulus(x) {
    const { P } = CTX;
    if (x.txt) return `<p class="gm-txt">${A.inline(x.txt)}</p>`;
    if (x.box) return `<div class="gm-box">${x.box.split('<br>').map(s => `<p>${A.inline(s)}</p>`).join('')}</div>`;
    if (x.fig) return `<figure class="gfig gm-fig" id="fig-${x.fig}" data-fig="${x.fig}" data-file="${x.fig.split('-')[0]}"><div class="gfig-wait">Drawing the figure…</div></figure><p class="gm-under"><button type="button" class="chip" data-gm="big" aria-pressed="false">Enlarge</button>${x.src ? `<span>Source: <a href="${A.esc(x.src[1])}" target="_blank" rel="noopener">${A.esc(x.src[0])}</a></span>` : ''}</p>`;
    const body = (x.rows || P.data[x.from].map((r, i) => r.map((v, j) => !CTX.review && x.hide && x.hide.some(h => h[0] === i && h[1] === j) ? '?' : fmt(v, (x.dp || [])[j])))).map(r => r.map(String));
    return `<div class="gm-tb"><p class="gm-cap">${A.esc(x.tb)}</p>${A.table([x.head, ...body])}${x.note ? `<p class="gm-tbn">${A.esc(x.note)}</p>` : ''}</div>`;
  }
  function field(it) {
    const { run } = CTX, v = run.ans[it.id];
    if (it.pick) { const many = it.a.length > 1; return `<div class="gm-ticks" role="group" aria-label="${many ? `Tick ${it.a.length} answers` : 'Tick one answer'}">${it.pick.map((o, i) => { const on = (v || []).includes(i); return `<button type="button" data-gm="tick" data-id="${it.id}" data-i="${i}" aria-pressed="${on}"><i aria-hidden="true">${on ? A.TICK : ''}</i>${A.inline(o)}</button>`; }).join('')}</div>`; }
    if (it.num) return `<div class="gm-nums">${it.num.map((f, i) => `<label>${A.esc(f.l)} <input type="text" inputmode="${typeof f.v === 'string' || f.v < 0 ? 'text' : 'decimal'}" autocomplete="off" data-gm-num="${it.id}" data-i="${i}" value="${A.esc((v || [])[i] || '')}">${f.u ? ` ${A.esc(f.u)}` : ''}</label>`).join('')}</div>`;
    if (it.plot) return `<p class="gm-plot">Tap the figure above where the value goes, then use the buttons under it to move it a little. <a href="#mock/${CTX.P.id}" data-gm="fig" data-fig="${it.on}">Go to the figure</a></p>`;
    if (it.dse) { const my = A.mine()[it.dse], m = my && A.GEO.meta[my]; return `<label class="gm-name">${A.esc(it.name)} <input type="text" autocomplete="off" data-gm-name="${it.id}" value="${A.esc((v || {}).n || '')}"></label><p class="gm-sub">${m ? `You chose <b>${A.esc(m.title)}</b> as your case study.` : 'You have not chosen a case study for this yet. Write about any you have studied.'}</p><textarea data-gm-t="${it.id}" rows="${rows(it.k)}" aria-label="Your answer to ${it.lab}">${A.esc((v || {}).t || '')}</textarea>`; }
    return `<textarea data-gm-t="${it.id}" rows="${rows(it.k)}" aria-label="Your answer to ${it.lab}">${A.esc(v || '')}</textarea>`;
  }
  const partHead = it => `<div class="gm-q"><b class="gm-lab">${A.esc(it.lab)}</b><p>${A.inline(it.q)} <span class="gm-k">[${it.k}]</span></p></div>`;
  function nav() {
    const { P, run } = CTX, tabs = run.end ? [['res', 'Result']].concat(chosen(P, run).map(Q => [Q.n, 'Question ' + Q.n])) : P.qs.map(Q => [Q.n, 'Question ' + Q.n]);
    return `<nav class="gm-tabs" aria-label="Questions">${tabs.map(([n, l]) => { const Q = P.qs.find(q => q.n === n), out = Q && Q.sec === 'B' && !run.pick.includes(n); return `<button type="button" data-gm="q" data-n="${n}" aria-current="${String(run.q) === String(n)}" class="${out ? 'is-out' : ''}"><span>${l}</span>${Q && !run.end ? `<i data-count="${n}"></i>` : ''}</button>`; }).join('')}</nav>`;
  }
  function sit() {
    const { P, run } = CTX, Q = P.qs.find(q => q.n === +run.q) || P.qs[0], i = P.qs.indexOf(Q), inn = Q.sec === 'A' || run.pick.includes(Q.n), two = P.qs.some(q => q.sec === 'B');
    shell(`<div class="gm-bar"><div class="gm-clock"><b id="gmClock" role="timer"></b><button type="button" class="chip" data-gm="pause">Pause</button><button type="button" class="chip" data-gm="timer">${run.timer ? 'No timer' : 'Time me'}</button><span class="grow"></span><button type="button" class="btn small" data-gm="finish">Finish</button></div>${nav()}</div><p class="gm-late" id="gmLate" role="status"></p>
      <section class="panel gm-paperq"><header><p class="kicker">${two ? `Section ${Q.sec} · ` : ''}${parts(Q).reduce((n, it) => n + it.k, 0)} marks</p><h1>Question ${Q.n}: ${A.esc(Q.t)}</h1></header>
      ${Q.sec === 'B' ? `<p class="gm-sub">Section B: answer two of these three questions.</p>${chooser()}` : ''}
      ${inn ? '' : `<p class="gm-note">You can read this question, but you are not answering it. Choose it above to answer it${run.pick.length > 1 ? ', in place of one of the others' : ''}.</p>`}
      <fieldset${inn ? '' : ' disabled'}>${Q.items.map(x => x.id ? `<div class="gm-part" id="gm-${x.id}">${partHead(x)}${field(x)}</div>` : stimulus(x)).join('')}</fieldset></section>
      <div class="gm-go">${i ? `<button type="button" class="btn ghost" data-gm="q" data-n="${P.qs[i - 1].n}">Question ${P.qs[i - 1].n}</button>` : ''}${P.qs[i + 1] ? `<button type="button" class="btn" data-gm="q" data-n="${P.qs[i + 1].n}">Question ${P.qs[i + 1].n}</button>` : '<button type="button" class="btn" data-gm="finish">Finish</button>'}</div>`);
    count(); lastTick = Date.now(); tick(); timer = setInterval(tick, 1000);
  }
  function count() {
    if (!CTX || CTX.run.end) return; const { P, run } = CTX;
    A.$$('[data-count]').forEach(el => { const Q = P.qs.find(q => q.n === +el.dataset.count), all = parts(Q); el.textContent = Q.sec === 'B' && !run.pick.includes(Q.n) ? 'not chosen' : `${all.filter(it => has(it, run.ans[it.id])).length} of ${all.length}`; });
  }
  function tick() {
    if (!CTX) return clearInterval(timer); const { P, run } = CTX, now = Date.now(), d = (now - lastTick) / 1000; lastTick = now;
    if (run.timer && !document.hidden) { run.used += Math.min(d, 5); if (Math.floor(run.used) % 5 === 0) flush(); }
    const el = A.$('#gmClock'); if (!el) return; const left = P.mins * 60 - run.used;
    el.textContent = !run.timer ? 'Timer off' : left > 0 ? `${clock(left)} left` : `${clock(-left)} over`; el.classList.toggle('over', run.timer && left <= 0);
    const say = !run.timer ? '' : left <= 0 ? 'The time is up. In the exam you would stop here. You can finish now, or carry on to complete the paper.' : left <= 600 ? 'Ten minutes left.' : '', L = A.$('#gmLate');
    if (L && L.textContent !== say) L.textContent = say;
  }

  /* ---------- after the paper ---------- */
  function record() {
    const { P, run } = CTX, s = score(P, run), list = A.store.get('geo.mocks', []).filter(r => !(r.id === P.id && r.at === run.end));
    list.unshift({ id: P.id, at: run.end, got: s.got, max: s.max, wait: s.wait.length, used: Math.round(run.used), pick: run.pick }); A.store.set('geo.mocks', list.slice(0, 30));
  }
  function review() {
    const { P, run } = CTX, Q = P.qs.find(q => String(q.n) === String(run.q));
    shell(`<div class="gm-bar">${nav()}</div>${Q && run.q !== 'res' ? reviewQ(Q) : result()}`, title());
    if (Q) A.$$('[data-gm-case]').forEach(fillCase);
  }
  function result() {
    const { P, run } = CTX, s = score(P, run), g = {}, les = {}, ao = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
    s.R.forEach(({ it, r }) => { const L = A.BY[it.L], k = L.topic.hash; (g[k] = g[k] || { L, got: 0, max: 0 }).got += r.got; g[k].max += r.max; (les[it.L] = les[it.L] || { L, got: 0, max: 0 }).got += r.got; les[it.L].max += r.max; ao[it.ao][0] += r.got; ao[it.ao][1] += r.max; });
    const pct = x => Math.round(x[0] / x[1] * 100), rev = Object.values(les).filter(x => x.got < x.max).sort((a, b) => (b.max - b.got) - (a.max - a.got)).slice(0, 6);
    const waitQ = [...new Set(s.wait.map(z => z.Q.n))], bar = (name, got, max, href) => `<li><span>${href ? `<a href="${href}">${name}</a>` : name}</span><i class="meter"><i style="--v:${max ? got / max * 100 : 0}%"></i></i><b>${got} / ${max}</b></li>`;
    return `<section class="panel gm-card gm-res"><div class="gm-score"><b>${s.got}</b><span>out of ${s.max}${s.wait.length ? ' so far' : ` · ${pct([s.got, s.max])}%`}</span></div>
        <div><h2>${s.wait.length ? `You still have ${A.plural(s.wait.length, 'answer')} to mark` : 'All marked'}</h2><p>${s.wait.length ? `The 5-mark answers and the ones marked in levels are yours to mark, with the mark scheme beside them. They are worth ${s.wait.reduce((t, z) => t + z.it.k, 0)} marks.` : 'Your mark is a guide, not a grade. Look at where the marks went, then open the lessons below.'}</p>
        <p class="gm-sub">${run.timer ? `Time used: ${clock(run.used)} of ${clock(P.mins * 60)}.` : 'Sat with the timer off.'}${s.R.some(z => z.r.blank) ? ` ${A.plural(s.R.filter(z => z.r.blank).length, 'part')} left blank.` : ''}</p>
        <div class="gm-go">${waitQ.map(n => `<button type="button" class="btn small" data-gm="q" data-n="${n}">Mark Question ${n}</button>`).join('')}<button type="button" class="chip" data-gm="restart">Take the paper again</button></div></div></section>
      <div class="gm-two"><section class="panel gm-card"><h2>By topic</h2><ul class="gm-bars">${Object.values(g).map(x => bar(`${x.L.stage.label} · ${A.esc(x.L.topic.title)}`, x.got, x.max, '#' + x.L.topic.hash)).join('')}</ul></section>
      <section class="panel gm-card"><h2>By kind of question</h2><ul class="gm-bars">${bar('Knowledge and understanding', ...ao[1])}${bar('Reading and using sources, and data skills', ...ao[2])}${bar('Judging and deciding', ...ao[3])}</ul></section></div>
      <section class="panel gm-card"><h2>${rev.length ? 'Lessons to go over' : 'No marks lost'}</h2>${rev.length ? `<p class="gm-sub">Where you lost the most marks first.${s.wait.length ? ' This changes as you mark your answers.' : ''}</p><ol class="gm-les">${rev.map(x => `<li style="${A.hue(x.L.stage)}"><a href="#${x.L.id}"><b>${x.L.stage.label} ${x.L.code}</b> ${A.esc(x.L.title)}</a><span>${A.plural(x.max - x.got, 'mark')} lost</span></li>`).join('')}</ol>` : ''}</section>`;
  }
  const answerBox = (txt, name) => `<div class="gm-ans"><span>Your answer</span>${name ? `<p><b>${A.esc(name)}</b></p>` : ''}${txt ? txt.split(/\n+/).map(p => `<p>${A.esc(p)}</p>`).join('') : '<p class="gm-blank">Left blank.</p>'}</div>`;
  const chip = (it, r) => `<span class="gm-got ${r.wait ? 'wait' : r.got === r.max ? 'ok' : r.got ? '' : 'no'}" id="gm-got-${it.id}">${r.wait ? 'Not marked yet' : `${r.got} / ${r.max}`}</span>`;
  function reviewPart(it) {
    const { run } = CTX, v = run.ans[it.id], self = run.self[it.id], r = mark(it, v, self, A.KW), L = A.BY[it.L]; let h = '';
    if (it.pick) h = `<div class="gm-ticks">${it.pick.map((o, i) => { const on = (v || []).includes(i), ok = it.a.includes(i); return `<div class="${ok ? 'is-right' : on ? 'is-wrong' : ''}"><i aria-hidden="true">${on ? A.TICK : ''}</i>${A.inline(o)}${ok ? '<em>right</em>' : on ? '<em>wrong</em>' : ''}</div>`; }).join('')}</div><p class="gm-why">${A.inline(it.why)}</p>`;
    else if (it.num) h = `<ul class="gm-numr">${it.num.map((f, i) => `<li class="${r.ok[i] ? 'ok' : 'no'}">${A.esc(f.l)}: <b>${A.esc((v || [])[i] || 'blank')}</b>${r.ok[i] ? '' : ` (answer: ${typeof f.v === 'number' && f.v < 0 ? '−' + -f.v : f.v}${f.u ? ' ' + f.u : ''})`}</li>`).join('')}</ul><p class="gm-why">${A.inline(it.work)}</p>`;
    else if (it.plot) h = `<p class="gm-why">${r.blank ? 'Not plotted. ' : r.got === r.max ? 'Plotted correctly. ' : ''}${A.inline(it.work)} The figure above shows the right answer in green${r.got < r.max && !r.blank ? ' and yours in red' : ''}.</p>`;
    else if (it.lvl) {
      const lv = LEVELS[it.lvl], m = self && self.m;
      h = answerBox(it.dse ? (v || {}).t : v, it.dse && (v || {}).n);
      if (!r.blank) h += `<div class="gm-mark"><h4>Which level fits your answer best?</h4><p class="gm-sub">Read the whole answer, choose the level that fits best, then the mark: the top of the level if it clearly fits, the bottom if it only just does.</p>${lv.map(([n, ms, d]) => `<div class="gm-lv"><div><b>${n}</b><span>${d}</span></div><div class="gm-ms">${ms.map(x => `<button type="button" data-gm="lvl" data-id="${it.id}" data-m="${x}" aria-pressed="${m === x}" aria-label="${A.plural(x, 'mark')}">${x}</button>`).join('')}</div></div>`).join('')}</div>`;
      if (it.dse) h += `<div data-gm-case="${it.id}"></div>`;
      else h += `<details class="gm-more"${r.blank ? ' open' : ''}><summary>What a good answer could include</summary><ul>${it.ind.map(x => `<li>${A.inline(x)}</li>`).join('')}</ul></details><details class="gm-more"><summary>An answer at each level</summary><div class="lvls">${[it.L1, it.L2, it.L3].map(([a, w], k) => `<div class="lvl lvl-${k + 1}"><span class="lvl-tag">Level ${k + 1}</span><p class="lvl-a">${A.inline(a)}</p><p class="lvl-why"><b>Why it is Level ${k + 1}.</b> ${A.inline(w)}</p></div>`).join('')}</div></details>`;
    } else {
      const n = it.p.length - (it.p.some(p => p[2] === 'r') ? 1 : 0), free = it.k - (it.p.some(p => p[2] === 'r') ? 1 : 0);
      h = answerBox(v);
      h += `<div class="gm-mark"><h4>Mark scheme${n > free ? `: any ${free} of these${free < it.k ? ', and the kept mark' : ''}` : ''}</h4>${r.blank ? '' : `<p class="gm-sub">${it.self ? 'Tick each point your answer makes. Points with words that match yours are pointed out, but only you can judge them.' : 'Ticked by looking for key words. If it missed something you wrote, or was too kind, change the ticks.'}</p>`}
        <ul class="gm-pts">${it.p.map((p, i) => `<li>${r.blank ? '<i class="gm-dot"></i>' : ''}<label>${r.blank ? '' : `<input type="checkbox" data-gm-pt="${it.id}" data-i="${i}"${r.ticks[i] ? ' checked' : ''}>`}<span>${A.inline(p[0])}${p[2] === 'r' ? ' <em>kept mark</em>' : ''}${!r.blank && it.self && r.hits[i] ? ' <em class="hint">words found</em>' : ''}</span></label></li>`).join('')}</ul>${it.res ? `<p class="gm-sub">${A.esc(it.res)}, so without it the most you can get is ${it.k - 1}.</p>` : ''}
        ${it.self && r.wait ? `<button type="button" class="chip" data-gm="zero" data-id="${it.id}">None of these: 0 marks</button>` : ''}</div>
        <details class="gm-more"${r.blank ? ' open' : ''}><summary>A full-mark answer</summary><p>${A.inline(it.a)}</p></details>`;
    }
    return `<div class="gm-part gm-rev" id="gm-${it.id}">${partHead(it)}<div class="gm-revh">${chip(it, r)}<a href="#${L.id}">Lesson: ${L.stage.label} ${L.code} ${A.esc(L.title)}</a></div>${h}</div>`;
  }
  function reviewQ(Q) {
    const { P, run } = CTX, ps = parts(Q).map(it => mark(it, run.ans[it.id], run.self[it.id], A.KW)), list = chosen(P, run), nx = list[list.indexOf(Q) + 1];
    return `<section class="panel gm-paperq"><header><p class="kicker" id="gmQsum">${qsum(ps)}</p><h1>Question ${Q.n}: ${A.esc(Q.t)}</h1></header>${Q.items.map(x => x.id ? reviewPart(x) : stimulus(x)).join('')}<p class="report-row"><button type="button" class="chip report" data-report="Mock ${CTX.S.label} question ${Q.n}">Report a mistake</button></p></section>
      <div class="gm-go">${nx ? `<button type="button" class="btn" data-gm="q" data-n="${nx.n}">Question ${nx.n}</button>` : ''}<button type="button" class="btn${nx ? ' ghost' : ''}" data-gm="q" data-n="res">See the result</button></div>`;
  }
  const qsum = ps => { const w = ps.filter(r => r.wait).length; return `${ps.reduce((s, r) => s + r.got, 0)} of ${ps.reduce((s, r) => s + r.max, 0)} marks${w ? ` so far · ${A.plural(w, 'answer')} for you to mark` : ''}`; };
  function remark(id) {   // after the student marks something: the part's chip, the question's total and the saved result
    const { P, run } = CTX, Q = P.qs.find(q => parts(q).some(it => it.id === id)), it = parts(Q).find(x => x.id === id), r = mark(it, run.ans[id], run.self[id], A.KW), c = A.$('#gm-got-' + id);
    if (c) c.outerHTML = chip(it, r); const z = A.$(`[data-gm="zero"][data-id="${id}"]`); if (z) z.remove();
    const sum = A.$('#gmQsum'); if (sum) sum.textContent = qsum(parts(Q).map(x => mark(x, run.ans[x.id], run.self[x.id], A.KW))); flush(); record();
  }
  // a case-study answer: what the student's own case study (or one they pick) gives them for this question, with its sources one tap away
  async function fillCase(box) {
    const { P } = CTX, it = P.qs.flatMap(parts).find(x => x.id === box.dataset.gmCase), d = A.GEO.dse.find(x => x.ref === it.dse), my = A.mine()[it.dse], id = box.dataset.pick || my;
    const picks = `<div class="gm-cases">${d.options.map(o => `<button type="button" class="chip wrap" data-gm="case" data-c="${o}" aria-pressed="${o === id}">${A.esc(A.GEO.meta[o].title)}${o === my ? ' (yours)' : ''}</button>`).join('')}</div>`;
    const head = '<h4>What you could have used</h4>';
    if (!id) { box.innerHTML = `<div class="gm-mark">${head}<p class="gm-sub">Pick the case study you wrote about, or the one you want to learn.</p>${picks}</div>`; return; }
    const C = await A.caseData(id); if (!box.isConnected) return;
    box.innerHTML = `<div class="gm-mark">${head}<p class="gm-sub">Every fact here has its source on the case study’s page. You need three or four of them, developed, not all of them.</p>${picks}${C ? it.use.map((i, k) => `<details class="gm-more"${k ? '' : ' open'}><summary>${A.esc(C.parts[i].h)}</summary><ul>${C.parts[i].items.map(x => `<li>${x.t}</li>`).join('')}</ul></details>`).join('') : '<p class="def-wait">The case study did not load. Check your connection.</p>'}<p><a href="#c/${id}">Open ${A.esc(A.GEO.meta[id].title)}: sources, and an answer at each level</a></p></div>`;
  }

  /* ---------- what the buttons do ---------- */
  function click(e) {
    if (!CTX) return; const b = e.target.closest('[data-gm]'); if (!b) return; const { P, run } = CTX, act = b.dataset.gm;
    if (act === 'fig') { e.preventDefault(); const f = document.getElementById('fig-' + b.dataset.fig); if (f) f.scrollIntoView({ block: 'center' }); return; }
    if (act === 'big') { const f = b.parentElement.previousElementSibling, on = f.classList.toggle('is-big'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Make smaller' : 'Enlarge'; return; }
    if (act === 'pick') {
      const n = +b.dataset.n, i = run.pick.indexOf(n); if (i >= 0) run.pick.splice(i, 1); else { run.pick.push(n); if (run.pick.length > 2) run.pick.shift(); } flush();
      const y = window.scrollY; draw(); window.scrollTo(0, y); const nb = A.$(`[data-gm="pick"][data-n="${n}"]`); if (nb) nb.focus({ preventScroll: true }); return;
    }
    if (act === 'begin') { run.t0 = Date.now(); run.q = 1; flush(); return draw(true); }
    if (act === 'pause') { run.paused = true; flush(); return draw(true); }
    if (act === 'resume') { run.paused = false; flush(); return draw(true); }
    if (act === 'timer') { run.timer = !run.timer; lastTick = Date.now(); b.textContent = run.timer ? 'No timer' : 'Time me'; tick(); return flush(); }
    if (act === 'q') { run.q = b.dataset.n === 'res' ? 'res' : +b.dataset.n; flush(); return draw(true); }
    if (act === 'tick') {
      const it = P.qs.flatMap(parts).find(x => x.id === b.dataset.id), i = +b.dataset.i, max = it.a.length; let v = (run.ans[it.id] || []).slice();
      if (v.includes(i)) v = v.filter(x => x !== i); else { v.push(i); if (v.length > max) v.shift(); }
      run.ans[it.id] = v; A.$$(`[data-gm="tick"][data-id="${it.id}"]`).forEach(x => { const on = v.includes(+x.dataset.i); x.setAttribute('aria-pressed', on); x.firstElementChild.innerHTML = on ? A.TICK : ''; }); return CTX.save();
    }
    if (act === 'finish') {
      const S = sat(P, run), B = P.qs.some(Q => Q.sec === 'B'), miss = S.filter(z => !has(z.it, run.ans[z.it.id])).length;
      if (B && run.pick.length < 2) { if (!confirm(`You have chosen ${run.pick.length ? 'only one question' : 'no questions'} in Section B, so you can score ${25 + 25 * run.pick.length} at most. Finish anyway?`)) return; }
      else if (!confirm(`${miss ? `${A.plural(miss, 'part')} not answered yet. ` : ''}Finish the paper and mark it?`)) return;
      run.end = Date.now(); run.q = 'res'; CTX.review = true; flush(); record(); A.earn(10, 'Mock paper finished', 'mock:' + P.id); return draw(true);
    }
    if (act === 'restart') { if (!confirm(run.end ? 'Take the paper again? Your answers will be cleared. Your result stays in the list.' : 'Start again? Your answers to this paper will be cleared.')) return; const id = P.id; CTX = null; try { localStorage.removeItem(KEY(id)); } catch (x) { } open(id); return window.scrollTo(0, 0); }
    if (act === 'lvl') { const id = b.dataset.id; run.self[id] = { m: +b.dataset.m }; A.$$(`[data-gm="lvl"][data-id="${id}"]`).forEach(x => x.setAttribute('aria-pressed', x === b)); return remark(id); }
    if (act === 'zero') { const it = P.qs.flatMap(parts).find(x => x.id === b.dataset.id); run.self[it.id] = { t: it.p.map(() => false) }; return remark(it.id); }
    if (act === 'case') { const box = b.closest('[data-gm-case]'); box.dataset.pick = b.dataset.c; return fillCase(box); }
  }
  function input(e) {
    if (!CTX) return; const t = e.target, { P, run } = CTX;
    if (t.dataset.gmT) { const it = P.qs.flatMap(parts).find(x => x.id === t.dataset.gmT); if (it.dse) run.ans[it.id] = { ...(run.ans[it.id] || {}), t: t.value }; else run.ans[it.id] = t.value; return CTX.save(); }
    if (t.dataset.gmName) { run.ans[t.dataset.gmName] = { ...(run.ans[t.dataset.gmName] || {}), n: t.value }; return CTX.save(); }
    if (t.dataset.gmNum) { const a = (run.ans[t.dataset.gmNum] || []).slice(); a[+t.dataset.i] = t.value; run.ans[t.dataset.gmNum] = a; return CTX.save(); }
    if (t.dataset.gmPt) { const id = t.dataset.gmPt; run.self[id] = { t: A.$$(`[data-gm-pt="${id}"]`).map(x => x.checked) }; return remark(id); }
    if (t.hasAttribute('data-gm-timer')) { run.timer = t.checked; flush(); }
  }
  api.show = async (app, id) => {
    if (!A) { A = app; A.view.addEventListener('click', click); A.view.addEventListener('input', input); document.addEventListener('visibilitychange', () => { lastTick = Date.now(); if (document.hidden) flush(); }); window.addEventListener('pagehide', flush); }
    if (id) return open(id); hub();
  };
  api.leave = leave;
})(typeof window !== 'undefined' ? window : globalThis);
