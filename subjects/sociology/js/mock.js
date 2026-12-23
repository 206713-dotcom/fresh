/* Fresh Sociology mock papers: full IGCSE 0495 papers, sat with a timer and marked here.
   Loaded by app.js only when #mocks or #mock/<id> is opened. The papers are text files in src/mocks/, read by parse() below
   (the page and scripts/sociology-check.mjs read them the same way).

   == id | paper number | letter        starts a paper
   # number | topic number | title      starts a question (40 marks)
   <<< … >>>                            the source, in the same blocks as lecture notes
   P: a(i) | marks | kind | lecture ids | question
   + point :: keys                      kind pts: one mark a point, up to the part's marks
   + point :: keys >> development :: keys   kind dev: one mark for the point, one for developing it; [s] or [l] in front
                                        when the question asks for one strength and one limitation
   F: / X: point :: keys                kind lev: indicative content for (F) and against (X) the view; J: the judgement
   K: thing to include :: keys          kind plan: what the research plan must have
   A: paragraph                         the model answer, one line a paragraph */
(function (root) {
  'use strict';
  const PAPERS = [
    { id: 'p1a', paper: 1, letter: 'A', q: 'Housework survey · home education · gender identity · the welfare state' },
    { id: 'p1b', paper: 1, letter: 'B', q: 'Youth football study · retirement · the media · meritocracy' },
    { id: 'p2a', paper: 2, letter: 'A', q: 'The nuclear family · the purpose of education · crime statistics' },
    { id: 'p2b', paper: 2, letter: 'B', q: 'Conjugal roles · ethnicity and class · poverty and crime' },
  ];
  // Time, marks and choice of questions: Cambridge IGCSE Sociology 0495, syllabus for examination in 2025 to 2027.
  const FORMAT = {
    1: { title: 'Research methods, identity and inequality', mins: 120, marks: 80, need: 2, must: [1], rule: 'Answer <strong>two</strong> questions: Question 1, and either Question 2 or Question 3.' },
    2: { title: 'Family, education and crime', mins: 105, marks: 80, need: 2, must: [], rule: 'Answer <strong>two</strong> questions from the three.' },
  };
  const LEVELS = {   // our own short wording of what each level needs
    8: [['Level 3', 7, 8, 'Good knowledge. Three points, each explained and backed with evidence, in sociological terms.'], ['Level 2', 4, 6, 'Some knowledge. Most points have evidence or explanation, but some are only partly developed.'], ['Level 1', 1, 3, 'Limited knowledge. Points are described or listed, with little evidence.'], ['No marks', 0, 0, 'Nothing that answers the question.']],
    10: [['Level 3', 8, 10, 'Good knowledge. Two developed points on each side, in sociological terms, and a judgement that answers the question.'], ['Level 2', 4, 7, 'Some knowledge and some developed points. May have no conclusion. An answer on one side only cannot get more than 5.'], ['Level 1', 1, 3, 'Limited, common-sense or list-like points, often on one side.'], ['No marks', 0, 0, 'Nothing that answers the question.']],
    14: [['Level 4', 12, 14, 'Excellent knowledge of the debate. Three developed points with evidence on each side, and a balanced conclusion.'], ['Level 3', 8, 11, 'Good knowledge. Both sides covered, with some points well developed, but it may lack balance.'], ['Level 2', 4, 7, 'Some knowledge, partly developed. An answer on one side only cannot get more than 6.'], ['Level 1', 1, 3, 'Limited knowledge. Short, list-like, often on one side, with no conclusion.'], ['No marks', 0, 0, 'Nothing that answers the question.']],
  };
  const CAP = { 10: 5, 14: 6 };
  const PLAN = [   // the research plan: three marks out of 4, added together
    ['m', 'Methods and evidence', ['Nothing to credit', 'Brief or a list', 'Some description of methods, sampling or secondary evidence', 'Fairly detailed and mostly accurate on all of them', 'Detailed and accurate: two primary methods, sampling and one secondary source']],
    ['r', 'Reasons for your choices', ['Nothing to credit', 'Very simple reasons', 'Reasons for some choices only', 'Reasons for most choices, with some use of ideas such as validity', 'Accurate reasons for every choice, using reliability, validity or representativeness']],
    ['c', 'Linked to the topic', ['Nothing to credit', 'General links only', 'Some links, or just repeating the question', 'Most choices are linked to this topic', 'Every choice is clearly linked to this topic and these people']],
  ];

  function parse(text, Guide, warn) {
    let P = null, Q = null, p = null, m; const lines = String(text).replace(/\r\n?/g, '\n').split('\n'), bad = s => { if (warn) warn.push((P ? P.id : '?') + ': ' + s); };
    const point = s => { const k = s.lastIndexOf(' :: '); if (k < 0) { bad('no keys on "' + s.slice(0, 50) + '"'); return [s.trim(), '']; } return [s.slice(0, k).trim(), s.slice(k + 4).trim()]; };
    for (let i = 0; i < lines.length; i++) {
      const L = lines[i]; if (!L.trim()) continue;
      if ((m = /^== (\S+) \| (\d) \| (\S+)$/.exec(L))) { P = { id: m[1], paper: +m[2], letter: m[3], qs: [] }; continue; }
      if ((m = /^# (\d) \| (\d) \| (.+)$/.exec(L))) { Q = { n: +m[1], topic: +m[2], title: m[3].trim(), src: null, parts: [] }; P.qs.push(Q); p = null; continue; }
      if (L.trim() === '<<<') { const body = []; while (lines[++i].trim() !== '>>>') body.push(lines[i]); Q.src = Guide.parseNotes(body, P.id, warn); continue; }
      if ((m = /^P: (\S+) \| (\d+) \| (pts|dev|lev|plan) \| ([^|]+) \| (.+)$/.exec(L))) { p = { l: m[1], k: +m[2], kind: m[3], L: m[4].split(',').map(s => s.trim()), q: m[5].trim(), key: Q.n + m[1], pts: [], f: [], x: [], j: '', inc: [], a: [] }; Q.parts.push(p); continue; }
      if (p && L.startsWith('+ ')) {
        if (p.kind === 'pts') { p.pts.push(point(L.slice(2))); continue; }
        const g = /^\+ \[([sl])\] /.exec(L), two = L.slice(g ? 6 : 2).split(' >> '); if (two.length !== 2) { bad('a developed point needs " >> ": ' + L.slice(0, 50)); continue; }
        p.pts.push([...point(two[0]), ...point(two[1]), g ? g[1] : '']); continue;
      }
      if (p && L.startsWith('F: ')) p.f.push(point(L.slice(3)));
      else if (p && L.startsWith('X: ')) p.x.push(point(L.slice(3)));
      else if (p && L.startsWith('J: ')) p.j = L.slice(3).trim();
      else if (p && L.startsWith('K: ')) p.inc.push(point(L.slice(3)));
      else if (p && L.startsWith('A: ')) p.a.push(L.slice(3).trim());
      else bad('stray line "' + L.slice(0, 50) + '"');
    }
    return P;
  }

  /* Marks a short part by its key ideas. Returns the score and, for each point, [point made, development made]. */
  function markPart(p, answer, Guide) {
    const t = Guide.norm(answer || '');
    if (p.kind === 'pts') { const hits = p.pts.map(x => [Guide.hit(t, x[1]), false]); return { hits, score: Math.min(p.k, hits.filter(h => h[0]).length) }; }
    if (p.kind !== 'dev') return { hits: [], score: 0 };
    const hits = p.pts.map(x => { const a = Guide.hit(t, x[1]); return [a, a && Guide.hit(t, x[3])]; });
    const val = i => (hits[i][0] ? 1 : 0) + (hits[i][1] ? 1 : 0), best = (idx, n) => idx.map(val).sort((a, b) => b - a).slice(0, n).reduce((a, b) => a + b, 0), all = p.pts.map((_, i) => i);
    const score = p.pts.some(x => x[4]) ? ['s', 'l'].reduce((a, g) => a + best(all.filter(i => p.pts[i][4] === g), 1), 0) : best(all, p.k / 2);
    return { hits, score };
  }
  const covered = (list, answer, Guide) => { const t = Guide.norm(answer || ''); return list.map(x => Guide.hit(t, x[1])); };

  const api = { PAPERS, FORMAT, LEVELS, PLAN, CAP, parse, markPart, covered };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  /* ---------- the page ---------- */
  const S = window.SOC, { esc, inline, plain, store, BY, plural, blocks, ARROW } = S, G = window.Guide, V = document.querySelector('script[src*="js/mock.js"]').src.split('?')[1] || '';
  const view = document.getElementById('view'), $ = s => view.querySelector(s), $$ = s => [...view.querySelectorAll(s)];
  const loaded = {}, KEY = id => 'soc.mock.' + id, RES = 'soc.mocks';
  const load = id => loaded[id] || (loaded[id] = fetch(`src/mocks/${id}.txt?${V}`).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(t => parse(t, G)).catch(e => { delete loaded[id]; throw e; }));
  const name = m => `Paper ${m.paper} · Mock ${m.letter}`;
  const clock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return `${h ? h + ':' + String(m).padStart(2, '0') : m}:${String(s % 60).padStart(2, '0')}`; };
  const long = s => { const all = Math.round(s / 60), h = Math.floor(all / 60), m = all % 60; return [h ? plural(h, 'hour') : '', m || !h ? plural(m, 'minute') : ''].filter(Boolean).join(' '); };
  const words = t => (String(t || '').trim().match(/\S+/g) || []).length;
  const results = () => { const r = store.get(RES, {}); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; };
  const date = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
  const script = src => new Promise(ok => { const s = document.createElement('script'); s.src = src; s.onload = s.onerror = ok; document.head.appendChild(s); });
  let school = null;   // what the school's mock covers: planner-syllabus.js and mock-date.js are the only places that say so
  const schoolFacts = () => school || (school = Promise.all([window.FreshSyllabus ? 0 : script('../../planner-syllabus.js'), window.FreshMockDate ? 0 : script('../../mock-date.js')]).then(() => ({ syl: window.FreshSyllabus && window.FreshSyllabus.data.sociology, when: window.FreshMockDate && window.FreshMockDate.span })));
  const paperOff = (syl, n) => ((syl && syl.papersOff) || []).includes(n - 1), topicOff = (syl, t) => ((syl && syl.off) || []).includes(t - 1);
  const day = k => { const [y, m, d] = k.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }); };

  function list() {
    document.title = 'Mock papers · Fresh Sociology';
    const R = results();
    const card = m => {
      const F = FORMAT[m.paper], run = store.get(KEY(m.id), null), r = R[m.id], last = r && r[0];
      const state = run && run.stage === 'sit' ? `In progress${run.timed ? ` · ${long(run.left)} left` : ''}` : run && run.stage === 'mark' ? 'Finished · ready to mark' : last ? `Last result ${last.got} / ${last.out} · ${date(last.at)}` : 'Not started';
      return `<a class="mk-card panel" href="#mock/${m.id}">${Street.win(Rooms.pic(['exam', 'research', 'education', 'crime'][PAPERS.indexOf(m) % 4]), m.paper)}<span class="kicker">${name(m)}</span><b>${esc(F.title)}</b><p>${esc(m.q)}</p><small>${long(F.mins * 60)} · ${F.marks} marks · ${m.paper === 1 ? 'Question 1 and one other' : 'two questions of three'}</small><span class="mk-state${run || last ? ' is-on' : ''}">${state} ${ARROW}</span></a>`;
    };
    view.innerHTML = S.pageOf('exam', S.hero('exam', `<p class="kicker">IGCSE 0495</p><h1>Mock papers</h1><p>Full papers in the format of the Cambridge syllabus for 2025 to 2027. Sit one with the timer, mark it here, and see which lectures to go back to.</p>`, [['#igcse', 'IGCSE'], ['', 'Mock papers']]), `
      <p class="mk-school" id="mkSchool" hidden></p>
      <div class="mk-cards">${PAPERS.map(card).join('')}</div>
      <section class="block"><h2>What each question asks for</h2><p class="sub">Every question is worth 40 marks, so aim for about an hour on each in Paper 1 and 50 minutes on each in Paper 2.</p>
        <div class="mk-two"><div class="notes"><h3>Question 1, research methods</h3>${table([['Part', 'Marks', 'What to do'], ['(a) i, ii, iii', '2, 4, 6', 'Use the source: identify, then explain its strengths and limitations'], ['(b)', '2', 'State two'], ['(c)', '4', 'One strength and one limitation, each explained'], ['(d)', '10', 'Evaluate: two points each side and a judgement'], ['(e)', '12', 'A research plan: two primary methods with sampling, one secondary source, and reasons']])}</div>
        <div class="notes"><h3>Every other question</h3>${table([['Part', 'Marks', 'What to do'], ['(a) i, ii', '2, 2', 'Define two terms'], ['(b)', '2', 'Give two'], ['(c) and (d)', '6, 6', 'Explain three points: one mark for each and one for developing it'], ['(e)', '8', 'Discuss: three developed points with evidence'], ['(f)', '14', 'Evaluate: three points each side and a conclusion']])}</div></div></section>
      <p class="mk-note">The questions, sources and mark schemes are original, written by Fresh. They are not past papers, and the level guide is in our own words. Short parts are marked by looking for key ideas; you mark the longer ones against the levels and a model answer. Everything stays in this browser.</p>`);
    schoolFacts().then(({ syl, when }) => {
      const el = $('#mkSchool'); if (!el || !syl) return;
      const P = [1, 2].filter(n => !paperOff(syl, n)), off = [1, 2, 3, 4, 5, 6].filter(t => topicOff(syl, t)), names = off.map(t => S.STAGE.igcse.topics[t - 1].title);
      el.innerHTML = `<strong>In your school's mocks${when ? `, ${day(when.from)} to ${day(when.to)}` : ''}:</strong> ${P.length === 2 ? 'both papers' : P.length ? 'Paper ' + P[0] + ' only' : 'neither paper'}${names.length ? `, without ${esc(names.join(' or '))}` : ', all six topics'}. Topic 7, the media, is not examined at IGCSE.`; el.hidden = false;
    });
  }
  const table = rows => `<div class="tb-wrap"><table><thead><tr>${rows[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  async function paper(id) {
    const m = PAPERS.find(x => x.id === id); if (!m) { location.replace('#mocks'); return; }
    document.title = `${name(m)} · Fresh Sociology`;
    view.innerHTML = `<div class="page">${crumb(m)}<p class="def-wait">Opening the paper…</p></div>`;
    let P; try { P = await load(id); } catch (e) { if (S.here('mock/' + id)) view.innerHTML = `<div class="page">${crumb(m)}<p class="def-wait">The paper did not load. Check your connection, then <a href="#mock/${id}" data-mk="retry">try again</a>.</p></div>`; bind({ retry: () => paper(id) }); return; }
    if (!S.here('mock/' + id)) return;
    const run = store.get(KEY(id), null);
    if (!run || !run.stage) intro(m, P); else if (run.stage === 'sit') { run.paused = run.timed || run.paused; sit(m, P, run); } else if (run.stage === 'mark') marking(m, P, run); else result(m, P, run);
  }
  const crumb = m => S.crumbs([['#sociology', 'Sociology'], ['#mocks', 'Mock papers'], ['', name(m)]]);
  let acts = {}; const bind = a => { acts = a; };
  view.addEventListener('click', e => { const b = e.target.closest('[data-mk]'); if (!b || !view.contains(b)) return; const f = acts[b.dataset.mk]; if (f) { e.preventDefault(); f(b); } });

  function intro(m, P) {
    const F = FORMAT[m.paper]; let timed = true;
    view.innerHTML = `<div class="page mk" style="--hue:var(--igcse)">${S.hero('exam', `<p class="kicker">${name(m)}</p><h1>${esc(F.title)}</h1><p>${F.rule}</p>`, [['#mocks', 'Mock papers'], ['', name(m)]])}
      <section class="panel mk-intro"><dl class="mk-facts"><div><dt>Time</dt><dd>${long(F.mins * 60)}</dd></div><div><dt>Marks</dt><dd>${F.marks}, 40 for each question</dd></div><div><dt>Questions</dt><dd>${P.qs.map(q => `${q.n}. ${esc(q.title)}${F.must.includes(q.n) ? ' (everyone answers this one)' : ''}`).join('<br>')}</dd></div></dl>
        <p>Read all three questions before you choose. You can pause at any time: your answers and the time left are kept in this browser, even if you close the page.</p>
        <div class="mk-row"><span id="mkTimed">Timer</span><span class="seg" role="group" aria-labelledby="mkTimed"><button type="button" class="is-on" aria-pressed="true" data-mk="on">On</button><button type="button" aria-pressed="false" data-mk="off">Off</button></span></div>
        <div class="mk-row"><button type="button" class="btn" data-mk="start">Start the paper ${ARROW}</button><a class="btn ghost" href="#mocks">All mock papers</a></div></section></div>`;
    const set = v => { timed = v; $$('.seg [data-mk]').forEach(b => { const on = (b.dataset.mk === 'on') === v; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); };
    bind({ on: () => set(true), off: () => set(false), start: () => { const run = { v: 1, stage: 'sit', timed, left: F.mins * 60, paused: false, at: Date.now(), used: 0, q: 1, ans: {}, m: {} }; store.set(KEY(m.id), run); sit(m, P, run); window.scrollTo(0, 0); } });
  }

  const label = p => p.l.replace(/^([a-z])(\((.+)\))?$/, (_, a, b) => `(${a})${b || ''}`);
  const source = q => q.src ? `<section class="mk-src notes" aria-label="Source A">${blocks(q.src)}<p class="mk-made">This study and its figures were invented for this paper.</p></section>` : '';
  const chosen = (P, F, run) => { const n = q => q.parts.reduce((a, p) => a + words(run.ans[p.key]), 0); return P.qs.map(q => [q.n, n(q)]).filter(x => x[1] > 0); };

  function sit(m, P, run) {
    const F = FORMAT[m.paper]; let last = Date.now(), tick = 0, dirty = false;
    const save = () => { store.set(KEY(m.id), run); dirty = false; };
    const spend = () => { const now = Date.now(), d = (now - last) / 1000; last = now; if (run.paused) return; if (d > 90) { run.paused = true; save(); draw(); return; } run.used += d; if (run.timed) run.left -= d; };
    const rows = p => p.kind === 'pts' ? 2 : p.kind === 'dev' ? p.k + 1 : p.k === 8 ? 12 : p.k + 4;
    const body = q => `${q.src ? source(q) : ''}<ol class="mk-parts">${q.parts.map(p => `<li class="mk-part"><div class="mk-q"><b>${label(p)}</b><p id="mkq-${p.key}">${inline(p.q)}</p><i>${plural(p.k, 'mark')}</i></div><textarea rows="${rows(p)}" data-a="${p.key}" aria-labelledby="mkq-${p.key}" spellcheck="false">${esc(run.ans[p.key] || '')}</textarea>${p.k > 6 ? `<small class="mk-wc">${plural(words(run.ans[p.key]), 'word')}</small>` : ''}</li>`).join('')}</ol>`;
    const time = () => { const t = $('#mkTime'); if (!t) return; t.innerHTML = run.timed ? `<b>${clock(run.left)}</b> left` : 'Timer off'; t.classList.toggle('is-low', run.timed && run.left < 600); };
    const timerLabel = () => `<span class="mk-w">Turn timer ${run.timed ? 'off' : 'on'}</span><span class="mk-n">${run.timed ? 'No' : 'Use'} timer</span>`;
    function draw() {
      const q = P.qs.find(x => x.n === run.q) || P.qs[0];
      view.innerHTML = `<div class="page mk" style="--hue:var(--igcse)"><div class="mk-bar panel"><span class="mk-time" id="mkTime"></span><span class="mk-acts">${run.paused ? '' : `<button type="button" class="chip" data-mk="timer">${timerLabel()}</button><button type="button" class="chip" data-mk="pause">Pause</button><button type="button" class="btn small" data-mk="finish">Finish</button>`}</span></div>
        <p class="mk-say" id="mkSay" role="status"></p>
        ${run.paused ? `<section class="panel mk-intro mk-paused"><h1>Paused</h1><p>${name(m)}: ${esc(F.title)}. ${run.timed ? `${long(run.left)} left.` : 'The timer is off.'} Your answers are saved in this browser.</p><div class="mk-row"><button type="button" class="btn" data-mk="resume">Carry on ${ARROW}</button><a class="btn ghost" href="#mocks">All mock papers</a><button type="button" class="chip" data-mk="again">Start again</button></div></section>`
        : `<header class="mk-head"><h1>${name(m)}</h1><p>${F.rule}</p></header>
        <nav class="mk-tabs" aria-label="Questions">${P.qs.map(x => `<button type="button" data-mk="q" data-n="${x.n}" aria-current="${x === q}" class="${x === q ? 'is-on' : ''}"><b>Question ${x.n}</b><span>${esc(x.title)}</span></button>`).join('')}</nav>
        ${body(q)}
        <div class="mk-row mk-end">${P.qs.filter(x => x !== q).map(x => `<button type="button" class="chip" data-mk="q" data-n="${x.n}">Go to Question ${x.n}</button>`).join('')}<button type="button" class="btn" data-mk="finish">Finish and mark</button></div>`}</div>`;
      time();
    }
    const say = t => { const s = $('#mkSay'); if (s) s.textContent = t; };
    tick = setInterval(() => {
      const before = run.left; spend(); if (run.paused) return; time();
      if (run.timed && before >= 600 && run.left < 600) say('Ten minutes left.');
      if (run.timed && run.left <= 0) { run.timed = false; run.over = true; save(); draw(); say('Time is up. Finish and mark now, or carry on without the timer.'); return; }
      if (dirty || Math.round(run.left) % 5 === 0) save();
    }, 1000);
    const leave = () => { spend(); save(); }, onInput = e => { const t = e.target.closest('[data-a]'); if (!t) return; run.ans[t.dataset.a] = t.value; dirty = true; const w = t.parentNode.querySelector('.mk-wc'); if (w) w.textContent = plural(words(t.value), 'word'); };
    view.addEventListener('input', onInput); window.addEventListener('pagehide', leave);
    let over = false; const end = () => { if (over) return; over = true; clearInterval(tick); view.removeEventListener('input', onInput); window.removeEventListener('pagehide', leave); };
    S.onLeave(() => { if (!over) leave(); end(); });
    bind({
      q: b => { spend(); run.q = +b.dataset.n; save(); draw(); const h = $('.mk-tabs'); if (h) h.scrollIntoView({ block: 'start' }); const on = $('.mk-tabs .is-on'); if (on) on.focus({ preventScroll: true }); },
      pause: () => { spend(); run.paused = true; save(); draw(); window.scrollTo(0, 0); }, resume: () => { last = Date.now(); run.paused = false; save(); draw(); window.scrollTo(0, 0); },
      timer: () => { spend(); run.timed = !run.timed; if (run.timed && run.left < 60) run.left = 600; save(); const b = $('[data-mk="timer"]'); if (b) b.innerHTML = timerLabel(); time(); },
      again: () => { if (!confirm('Start this paper again? Your answers to it will be deleted.')) return; end(); try { localStorage.removeItem(KEY(m.id)); } catch (e) { } intro(m, P); },
      finish: () => {
        const c = chosen(P, F, run), blank = c.length ? P.qs.filter(q => c.some(x => x[0] === q.n)).flatMap(q => q.parts).filter(p => !words(run.ans[p.key])).length : 0;
        if (!c.length) { say('Write at least one answer before you finish.'); $('#mkSay').scrollIntoView({ block: 'center' }); return; }
        const msg = [c.length < F.need ? `You have answered ${plural(c.length, 'question')}, and the paper asks for two.` : '', blank ? `${plural(blank, 'part')} ${blank === 1 ? 'is' : 'are'} blank.` : '', 'Finish and mark?'].filter(Boolean).join(' ');
        if (!confirm(msg)) return;
        spend(); end(); run.stage = 'mark'; run.pick = pick(P, F, c); store.set(KEY(m.id), run); marking(m, P, run); window.scrollTo(0, 0);
      },
    });
    draw();
  }
  // Which questions count: the compulsory one if it was answered, then the ones with most written, up to the paper's two.
  const pick = (P, F, c) => { const s = c.slice().sort((a, b) => (F.must.includes(b[0]) - F.must.includes(a[0])) || b[1] - a[1]); const need = F.must.length && !s.some(x => F.must.includes(x[0])) ? F.need - 1 : F.need; return s.slice(0, need).map(x => x[0]).sort(); };

  const auto = p => p.kind === 'pts' || p.kind === 'dev';
  function got(p, run) {
    const m = run.m[p.key], t = run.ans[p.key];
    if (!words(t)) return 0;
    if (auto(p)) return typeof m === 'number' ? m : markPart(p, t, G).score;
    if (p.kind === 'plan') return m && PLAN.every(c => typeof m[c[0]] === 'number') ? PLAN.reduce((a, c) => a + m[c[0]], 0) : null;
    return typeof m === 'number' ? m : null;
  }

  function marking(m, P, run) {
    const F = FORMAT[m.paper], save = () => store.set(KEY(m.id), run), Qs = () => P.qs.filter(q => run.pick.includes(q.n)), parts = () => Qs().flatMap(q => q.parts);
    const answered = chosen(P, F, run).map(x => x[0]);
    const model = p => `<details class="mk-model"><summary>Model answer</summary>${p.a.map(a => `<p>${inline(a)}</p>`).join('')}</details>`;
    const mine = p => words(run.ans[p.key]) ? `<blockquote class="mk-mine"><span class="lbl">Your answer · ${plural(words(run.ans[p.key]), 'word')}</span>${esc(run.ans[p.key].trim()).replace(/\n+/g, '<br>')}</blockquote>` : '<p class="mk-none">You left this blank: 0 marks.</p>';
    const ticks = (list, hit) => `<ul class="pts">${list.map((x, i) => `<li class="${hit && hit[i] ? 'hit' : ''}">${inline(x[0])}</li>`).join('')}</ul>`;
    function short(p) {
      const blank = !words(run.ans[p.key]), r = markPart(p, run.ans[p.key], G), g = got(p, run), order = p.pts.map((_, i) => i).sort((a, b) => (r.hits[b][0] - r.hits[a][0]) || (r.hits[b][1] - r.hits[a][1]) || a - b);
      const li = i => { const x = p.pts[i], h = r.hits[i]; return p.kind === 'pts' ? `<li class="${h[0] ? 'hit' : ''}">${inline(x[0])}</li>` : `<li class="${h[0] ? 'hit' : ''}">${x[4] ? `<small>${x[4] === 's' ? 'Strength' : 'Limitation'}</small> ` : ''}${inline(x[0])}<span class="mk-dev${h[1] ? ' hit' : ''}">${inline(x[2])}</span></li>`; };
      const rule = p.kind === 'pts' ? (p.pts.length > p.k ? `Any ${p.k} of these, one mark each.` : 'One mark each.') : p.pts[0][4] ? 'One strength and one limitation: a mark for each point and one for developing it.' : `Any ${p.k / 2} of these: a mark for each point and one for developing it.`;
      return `${blank ? '' : `<div class="mk-give"><span>Marked by key ideas. Change it if you disagree.</span><span class="mk-step"><button type="button" data-mk="less" data-p="${p.key}" aria-label="One mark less for ${label(p)}"${g <= 0 ? ' disabled' : ''}>−</button><b aria-live="polite">${g} / ${p.k}</b><button type="button" data-mk="more" data-p="${p.key}" aria-label="One mark more for ${label(p)}"${g >= p.k ? ' disabled' : ''}>+</button></span></div>`}
        <details class="mk-model"${blank ? '' : ' open'}><summary>Mark scheme</summary><p class="mk-rule">${rule}</p><ul class="pts">${order.map(li).join('')}</ul></details>${model(p)}`;
    }
    const chips = (p, name, from, to, val, crit) => Array.from({ length: to - from + 1 }, (_, i) => from + i).map(n => `<button type="button" data-mk="give" data-p="${p.key}" data-v="${n}"${crit ? ` data-c="${crit}"` : ''} class="${val === n ? 'is-on' : ''}" aria-pressed="${val === n}" aria-label="${name}: ${plural(n, 'mark')}">${n}</button>`).join('');
    function essay(p) {
      const t = run.ans[p.key], blank = !words(t), hf = covered(p.f, t, G), hx = covered(p.x, t, G), v = run.m[p.key], n = a => a.filter(Boolean).length;
      const one = !blank && p.x.length && (!n(hf) || !n(hx)), short = !blank && words(t) < { 8: 90, 10: 120, 14: 180 }[p.k];
      const side = p.x.length ? `<div class="mk-two"><div><h4>For the view</h4>${ticks(p.f, hf)}</div><div><h4>Against the view</h4>${ticks(p.x, hx)}</div></div><p class="mk-rule"><strong>A judgement:</strong> ${inline(p.j)}</p>` : ticks(p.f, hf);
      return `<details class="mk-model" open><summary>What a good answer could include</summary><p class="mk-rule">${blank ? '' : 'A tick means your answer seems to mention it. '}You do not need every point, and other correct points score too.</p>${side}</details>${model(p)}
        ${blank ? '' : `${one ? `<p class="mk-warn">Your answer seems to cover one side only. If so, it cannot get more than ${CAP[p.k]}.</p>` : ''}${short ? '<p class="mk-warn">This is short for the marks. Look closely at whether each point is developed.</p>' : ''}
        <div class="mk-levels" role="group" aria-label="Your mark for ${label(p)}"><p>Which level fits best? Tap your mark.</p>${LEVELS[p.k].map(l => `<div class="${v >= l[1] && v <= l[2] ? 'is-on' : ''}"><b>${l[0]}</b><span>${l[3]}</span><span class="mk-chips">${chips(p, l[0], l[1], l[2], v)}</span></div>`).join('')}</div>`}`;
    }
    function plan(p) {
      const t = run.ans[p.key], blank = !words(t), v = run.m[p.key] || {}, h = covered(p.inc, t, G);
      return `<details class="mk-model" open><summary>What the plan needs</summary><p class="mk-rule">${blank ? '' : 'A tick means your answer seems to have it. '}Any suitable methods can score.</p>${ticks(p.inc, h)}</details>${model(p)}
        ${blank ? '' : `<div class="mk-levels" role="group" aria-label="Your marks for ${label(p)}"><p>Give yourself 0 to 4 for each of these. They are added together.</p>${PLAN.map(c => `<div class="mk-crit${typeof v[c[0]] === 'number' ? ' is-on' : ''}"><b>${c[1]}</b><span>${typeof v[c[0]] === 'number' ? `${v[c[0]]}: ${c[2][v[c[0]]]}.` : `4: ${c[2][4]}. 2: ${c[2][2].toLowerCase()}.`}</span><span class="mk-chips">${chips(p, c[1], 0, 4, v[c[0]], c[0])}</span></div>`).join('')}</div>`}`;
    }
    const card = p => { const g = got(p, run); return `<li class="mk-part" id="mkp-${p.key}"><div class="mk-q"><b>${label(p)}</b><p>${inline(p.q)}</p><i class="${g === null ? 'is-todo' : ''}">${g === null ? `to mark, out of ${p.k}` : `${g} / ${p.k}`}</i></div>${mine(p)}${auto(p) ? short(p) : p.kind === 'plan' ? plan(p) : essay(p)}</li>`; };
    const foot = () => { const all = parts(), left = all.filter(p => got(p, run) === null).length; return `<span class="mk-time">${left ? `<b>${left}</b> ${left === 1 ? 'answer' : 'answers'} for you to mark` : '<b>All marked</b>'}</span><span class="mk-acts"><button type="button" class="btn small" data-mk="done">${left ? 'Next to mark' : 'See my result'}</button></span>`; };
    const choice = () => answered.length > run.pick.length || (F.must.length && answered.length > 1 && !run.pick.includes(1)) ? `<div class="mk-row mk-count"><span>The paper counts ${F.must.length ? 'Question 1 and one other' : 'two questions'}. Count:</span>${answered.filter(n => !F.must.includes(n)).map(n => `<button type="button" class="chip${run.pick.includes(n) ? ' is-on' : ''}" aria-pressed="${run.pick.includes(n)}" data-mk="count" data-n="${n}">Question ${n}</button>`).join('')}</div>` : '';
    function draw() {
      view.innerHTML = `<div class="page mk" style="--hue:var(--igcse)"><div class="mk-bar panel" id="mkFoot">${foot()}</div>${crumb(m)}<header class="mk-head"><h1>Mark your answers</h1><p>Short parts are marked for you. For the longer ones, compare your answer with the points, the model and the levels, then choose a mark.</p></header>${choice()}
        ${Qs().map(q => `<section class="mk-sec"><h2>Question ${q.n} · ${esc(q.title)}</h2>${q.src ? `<details class="mk-model"><summary>Source A</summary>${source(q)}</details>` : ''}<ol class="mk-parts">${q.parts.map(card).join('')}</ol></section>`).join('')}
        <div class="mk-row mk-end"><button type="button" class="btn" data-mk="done">${parts().some(p => got(p, run) === null) ? 'Next to mark' : 'See my result'}</button></div></div>`;
    }
    const redo = (p, focus) => {
      const el = document.getElementById('mkp-' + p.key), open = [...el.querySelectorAll('details')].map(d => d.open); el.outerHTML = card(p);
      const now = document.getElementById('mkp-' + p.key); [...now.querySelectorAll('details')].forEach((d, i) => { d.open = !!open[i]; }); const f = now.querySelector(focus); if (f && !f.disabled) f.focus({ preventScroll: true });
      $('#mkFoot').innerHTML = foot(); $('.mk-end [data-mk]').textContent = parts().some(x => got(x, run) === null) ? 'Next to mark' : 'See my result';
    };
    const find = b => parts().find(p => p.key === b.dataset.p), step = d => b => { const p = find(b); run.m[p.key] = Math.max(0, Math.min(p.k, got(p, run) + d)); save(); redo(p, `[data-mk="${b.dataset.mk}"]`); };
    bind({
      less: step(-1), more: step(1),
      give: b => { const p = find(b), v = +b.dataset.v, c = b.dataset.c; if (c) run.m[p.key] = { ...(run.m[p.key] || {}), [c]: v }; else run.m[p.key] = v; save(); redo(p, `[data-v="${v}"]${c ? `[data-c="${c}"]` : ''}`); },
      count: b => { const n = +b.dataset.n; if (run.pick.includes(n)) return; const others = run.pick.filter(x => !F.must.includes(x)); if (others.length) run.pick.splice(run.pick.indexOf(others[0]), 1); run.pick.push(n); run.pick.sort(); save(); draw(); },
      done: () => { const p = parts().find(x => got(x, run) === null); if (p) { const el = document.getElementById('mkp-' + p.key); el.tabIndex = -1; el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'start' }); return; } finish(m, P, run); window.scrollTo(0, 0); },
    });
    draw();
  }

  function finish(m, P, run) {
    const F = FORMAT[m.paper], Qs = P.qs.filter(q => run.pick.includes(q.n)), sum = (l, f) => l.reduce((a, x) => a + f(x), 0), total = sum(Qs, q => sum(q.parts, p => got(p, run)));
    run.stage = 'done'; const all = results(), out = F.need * 40, rec = { at: run.at, got: total, out, t: Object.fromEntries(Qs.map(q => [q.topic, sum(q.parts, p => got(p, run))])) };
    all[m.id] = [rec, ...(Array.isArray(all[m.id]) ? all[m.id] : []).filter(r => r.at !== run.at)].slice(0, 10); store.set(RES, all);
    if (!run.paid && Qs.some(q => sum(q.parts, p => words(run.ans[p.key])) >= 150)) { run.paid = 1; S.points(40, 'Mock paper finished', 'mock:' + m.id + ':' + run.at); }
    store.set(KEY(m.id), run); result(m, P, run);
  }

  function result(m, P, run) {
    const F = FORMAT[m.paper], Qs = P.qs.filter(q => run.pick.includes(q.n)), sum = (l, f) => l.reduce((a, x) => a + f(x), 0), g = q => sum(q.parts, p => got(p, run)), total = sum(Qs, g), out = F.need * 40;
    const kinds = [['Short answers', p => auto(p)], ['Discuss and evaluate', p => p.kind === 'lev'], ['Research plan', p => p.kind === 'plan']].map(([t, f]) => { const l = Qs.flatMap(q => q.parts).filter(f); return [t, sum(l, p => got(p, run)), sum(l, p => p.k)]; }).filter(x => x[2]);
    const lost = {}; Qs.flatMap(q => q.parts).forEach(p => { const d = p.k - got(p, run); if (d / p.k > 0.3) p.L.forEach((id, i) => { (lost[id] = lost[id] || { d: 0, parts: [] }).d += i ? d / 2 : d; lost[id].parts.push(p.key.replace(/^(\d)(\w)/, '$1($2)')); }); });
    const go = Object.entries(lost).filter(([id]) => BY[id]).sort((a, b) => b[1].d - a[1].d).slice(0, 6), bar = (t, a, b, sub) => `<div class="mk-res"><div><b>${esc(t)}</b><span>${a} / ${b}</span></div><div class="meter"><i style="--v:${Math.round(a / b * 100)}%"></i></div>${sub || ''}</div>`;
    const past = (results()[m.id] || []).filter(r => r.at !== run.at);
    view.innerHTML = `<div class="page mk" style="--hue:var(--igcse)">${S.hero('exam', `<p class="kicker">${name(m)}</p><h1>${total} out of ${out}</h1><p>${Qs.length < F.need ? 'You answered one question, and the paper asks for two, so the other 40 marks are lost. ' : ''}${run.used >= 60 ? `You wrote for ${long(run.used)}. ` : ''}${past.length ? `Last time you got ${past[0].got} out of ${past[0].out}. ` : ''}This is a practice mark, not a grade: Cambridge sets new grade boundaries for every exam session.</p>`, [['#mocks', 'Mock papers'], ['', name(m)]])}
      <div class="mk-two"><section class="panel mk-intro"><h2>By topic</h2>${Qs.map(q => bar(q.title, g(q), 40, `<a href="#igcse-t${q.topic}">Topic ${q.topic} lectures</a>`)).join('')}</section><section class="panel mk-intro"><h2>By type of question</h2>${kinds.map(k => bar(...k)).join('')}</section></div>
      <section class="panel mk-intro"><h2>What to revise</h2>${go.length ? `<p>You lost marks on questions these lectures cover. Start at the top.</p><ol class="mk-go">${go.map(([id, x]) => `<li><a href="#${id}"><b>${BY[id].code}</b><span>${esc(BY[id].title)}</span><i>Question ${x.parts.join(', ')}</i></a></li>`).join('')}</ol>` : '<p>No part lost more than a third of its marks. Try the other paper, or the questions you did not choose in this one.</p>'}</section>
      <div class="mk-row"><button type="button" class="btn" data-mk="back">Look at my answers again</button><a class="btn ghost" href="#mocks">All mock papers</a><button type="button" class="chip" data-mk="again">Sit this paper again</button></div></div>`;
    bind({
      back: () => { run.stage = 'mark'; store.set(KEY(m.id), run); marking(m, P, run); window.scrollTo(0, 0); },
      again: () => { if (!confirm('Sit this paper again? Your answers will be deleted. Your result is kept.')) return; try { localStorage.removeItem(KEY(m.id)); } catch (e) { } intro(m, P); window.scrollTo(0, 0); },
    });
  }

  window.SocMock = { open(h) { bind({}); if (h === 'mocks') list(); else return paper(h.slice(5)); } };
})(typeof window !== 'undefined' ? window : globalThis);
