/* Fresh Beyond: Practice sets (forked from Quilio's practice-sets.js). Every topic's questions arranged into fixed,
   numbered sets of ten, the same on every device, so a class can all do "Set 2" together. Each set mixes multiple choice,
   numbers, formulas and written answers, and is marked as you go. Diagram questions and the mistakes notebook are gone.
   Routes: #practice-sets · #practice-sets/<topic hash> · #practice-sets/<topic hash>/<set number> */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const G = () => window.GC, esc = s => G().esc(String(s)), ARROW = '<span aria-hidden="true">→</span>';
  const SIZE = 10, store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const done = () => store.get('bx.ps', {});
  // a fixed shuffle, so Set 2 is the same Set 2 on every device
  const seeded = (arr, seed) => { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const rnd = () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const topics = () => (G().IDX ? G().IDX.stages : []).flatMap(S => S.topics);
  const topicBy = hash => topics().find(t => t.hash === hash);
  async function setsFor(T) {
    await G().lectData(T.lectures);
    const all = seeded(T.lectures.flatMap(L => window.Revise.itemsOf(L, G().REC[L.id])), T.hash), n = Math.max(1, Math.ceil(all.length / SIZE)), sets = Array.from({ length: n }, () => []);
    all.forEach(it => { let m = 0; sets.forEach((x, i) => { if (x.length < sets[m].length) m = i; }); sets[m].push(it); });   // the smallest set each time, so sets differ by at most one
    const order = { c: 0, n: 1, x: 2, q: 3 };   // quick questions first in each set
    return all.length ? sets.map(x => x.sort((a, b) => order[a.k] - order[b.k])) : [];
  }
  const kindName = { c: 'multiple choice', n: 'number', x: 'formula', q: 'written' };
  const mix = set => { const c = {}; set.forEach(it => { const k = kindName[it.k] || 'question'; c[k] = (c[k] || 0) + 1; }); return Object.entries(c).map(([k, v]) => `${v} ${k}`).join(' · '); };
  const crumbs = list => G().crumbs([['#practice-sets', 'Practice sets']].concat(list));
  function hub(view) {
    const D = done(), stages = G().IDX.stages;
    view.innerHTML = `<div class="page ps">${G().crumbs([['', 'Practice sets']])}<header class="page-head"><h1>Practice sets</h1><p>Every topic's questions in numbered sets of ten, the same on every device, so a class can all do “Set 2” together. Each set mixes multiple choice, numbers, formulas and written answers, marked as you go.</p></header>
      <p class="hm-row"><a class="chip" href="#tests">Course tests, against the clock</a><a class="chip" href="#examples">Worked examples</a><a class="chip" href="#sheets">Formula sheets</a></p>
      ${G().IDX.sections.map(X => `<h2 class="ps-part">${esc(X.title)}</h2>${stages.filter(S => S.sec === X.id).map(S => `<details class="ps-stage" data-sec="${S.sec}"${S.topics.some(T => Object.keys(D).some(x => x.startsWith(T.hash + '/'))) ? ' open' : ''}><summary><h3>${esc(S.label)}</h3><span>${S.topics.length} topics</span></summary>${S.mock && S.all.length ? `<p class="hm-row"><a class="chip is-on" href="#mock/${S.id}">${M1(S).name}: 25 questions in 60 minutes</a></p>` : ""}${S.topics.length ? `<div class="ps-topics">${S.topics.map(T => { const k = Object.keys(D).filter(x => x.startsWith(T.hash + '/')).length; return `<a class="panel ps-topic" href="#practice-sets/${T.hash}"><span class="ps-n">${esc(T.n)}</span><b>${esc(T.title)}</b><small>${T.lectures.length} lectures${k ? ` · ${k} set${k === 1 ? '' : 's'} done` : ''}</small></a>`; }).join('')}</div>` : '<p class="fine">This course is being written.</p>'}</details>`).join('')}`).join('')}</div>`;
  }
  async function topicPage(view, T) {
    view.innerHTML = `<div class="page ps">${crumbs([['', T.title]])}<header class="page-head"><p class="kicker">${esc(T.stage.label)} · Topic ${esc(T.n)}</p><h1>${esc(T.title)}</h1><p id="psSub">Loading the sets…</p></header><div class="ps-sets"></div></div>`;
    const sets = await setsFor(T), D = done(); if (!$('.ps-sets', view)) return;
    $('#psSub').textContent = sets.length ? `${sets.length} set${sets.length === 1 ? '' : 's'} · ${sets.reduce((a, s) => a + s.length, 0)} questions from ${T.lectures.length} lectures. Pick a set and work through it in order.` : 'The questions for this topic are being written.';
    $('.ps-sets', view).innerHTML = sets.map((s, k) => { const r = D[T.hash + '/' + (k + 1)]; return `<a class="panel ps-set${r ? ' is-done' : ''}" href="#practice-sets/${T.hash}/${k + 1}"><b>Set ${k + 1}</b><span>${s.length} questions</span><small>${esc(mix(s))}</small>${r ? `<em>Best: ${r.got}/${r.max}</em>` : ''}</a>`; }).join('');
  }
  async function setPage(view, T, n) {
    view.innerHTML = `<div class="page ps">${crumbs([['#practice-sets/' + T.hash, T.title], ['', 'Set ' + n]])}<p class="fine">Loading Set ${n}…</p></div>`;
    const sets = await setsFor(T), set = sets[n - 1]; if (!set) return topicPage(view, T);
    const page = $('.page', view); if (!page) return;
    page.innerHTML = `${crumbs([['#practice-sets/' + T.hash, T.title], ['', 'Set ' + n]])}
      <header class="page-head ps-head"><p class="kicker">${esc(T.stage.label)} · ${esc(T.title)}</p><h1>Set ${n} <small>of ${sets.length}</small></h1><p>${set.length} questions · ${esc(mix(set))}</p><div class="ps-bar"><i></i></div><p class="ps-count"><b>0</b> of ${set.length} answered</p></header>
      <div class="sheet ps-sheet"><div class="quiz ps-quiz">${set.map((it, k) => `<div class="ps-item" data-k="${k}">${window.Revise.card(it, 'Q' + (k + 1))}</div>`).join('')}</div></div>
      <div class="ps-end"></div>
      <nav class="ps-nav">${n > 1 ? `<a class="chip" href="#practice-sets/${T.hash}/${n - 1}">← Set ${n - 1}</a>` : '<span></span>'}<a class="chip" href="#practice-sets/${T.hash}">All sets</a>${n < sets.length ? `<a class="chip" href="#practice-sets/${T.hash}/${n + 1}">Set ${n + 1} →</a>` : '<span></span>'}</nav>`;
    const res = {}, total = set.length, t0 = Date.now();
    const tally = () => {
      const k = Object.keys(res).length, got = Object.values(res).reduce((a, r) => a + r[0], 0), max = Object.values(res).reduce((a, r) => a + r[1], 0);
      $('.ps-bar i', page).style.width = (k / total * 100) + '%'; $('.ps-count', page).innerHTML = `<b>${k}</b> of ${total} answered`;
      if (k < total) return; const secs = Math.round((Date.now() - t0) / 1000), key = T.hash + '/' + n, D = done(), was = D[key];
      if (!was || got > was.got) { D[key] = { got, max, at: Date.now() }; store.set('bx.ps', D); }
      $('.ps-end', page).innerHTML = `<section class="panel ps-done"><p class="kicker">Set ${n} complete</p><h2>${got} / ${max} marks</h2><p>${Math.round(got / Math.max(1, max) * 100)}% · ${Math.floor(secs / 60)} min ${secs % 60} s${was ? ` · best before: ${was.got}/${was.max}` : ''}</p><div class="hm-row">${n < sets.length ? `<a class="btn" href="#practice-sets/${T.hash}/${n + 1}">Next: Set ${n + 1} ${ARROW}</a>` : ''}<a class="chip" href="#practice-sets/${T.hash}/${n}" data-ps="again">Do this set again</a></div></section>`;
      $('.ps-end', page).scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    page.addEventListener('bx-answer', e => { const box = e.target.closest('.ps-item'), q = e.target.closest('.q'); if (!box || !q) return; const k = +box.dataset.k; if (res[k]) return; const it = set[k], marks = it.q.k || 1;
      let got = 0; if (it.k === 'q') got = Math.min(marks, (q.dataset.pts || '').split('').map(Number).reduce((a, b) => a + b, 0)); else got = q.dataset.res === '1' ? marks : 0;
      res[k] = [got, marks]; tally(); });
    page.addEventListener('click', e => { if (e.target.closest('[data-ps="again"]')) { e.preventDefault(); setPage(view, T, n); } });
  }

  /* ---------- OFM mock: 25 multiple-choice questions in 60 minutes, marked at the end ----------
     Routes: #mock · #mock/<course> · #mock/<course>/<part>. The questions are the C: questions of one part (one STPM semester),
     drawn at random each time; #mock/<course>/m<n> is one of the fixed, hard full-syllabus papers in data/mocks/. Nothing is
     marked until the end (or until time runs out); then every question is reviewed. */
  const MOCK_N = 25, MOCK_MIN = 60;
  // what each course's mock is called and says about itself
  const MOCKS = {
    ofm: { name: 'OFM mock', p: 'OFM rounds 1 and 2 are papers of 25 multiple-choice questions in 60 minutes on the STPM syllabus.', quick: '${M1(S).quick}', full: 'fixed papers at the hard end of round 2, each across the whole syllabus (Semesters 1 to 3), the same paper on every device. Every question has a worked explanation once you finish.', data: true },
    bp0: { name: 'Round 0 mock', p: 'BPhO Round 0 is 25 multiple-choice questions in 60 minutes, with no calculator. Nothing is taken off for a wrong answer, so leave no question blank.', quick: 'Quick mock from half the course', full: 'fixed papers across every Round 0 topic, the same paper on every device. Put the calculator away. Every question has a worked explanation once you finish.', data: false },
  }, M1 = S => MOCKS[S.id] || MOCKS.ofm;
  let mockTimer = 0; window.addEventListener('hashchange', () => { clearInterval(mockTimer); mockTimer = 0; });
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  // the fixed, hard papers (data/mocks/): the same paper on every device, the whole syllabus, with the data booklet beside it
  let mocksP = null;
  const mocks = () => (mocksP = mocksP || fetch('data/mocks/index.json?v=2').then(r => r.ok ? r.json() : { papers: [] }).catch(() => ({ papers: [] })));
  const DATA = [['g', '9.81\\ \\text{m s}^{-2}'], ['G', '6.67\\times10^{-11}\\ \\text{N m}^2\\,\\text{kg}^{-2}'], ['k = \\tfrac{1}{4\\pi\\varepsilon_0}', '8.99\\times10^{9}\\ \\text{N m}^2\\,\\text{C}^{-2}'], ['\\varepsilon_0', '8.85\\times10^{-12}\\ \\text{F m}^{-1}'], ['\\mu_0', '4\\pi\\times10^{-7}\\ \\text{H m}^{-1}'], ['e', '1.60\\times10^{-19}\\ \\text{C}'], ['m_e', '9.11\\times10^{-31}\\ \\text{kg}'], ['m_p', '1.67\\times10^{-27}\\ \\text{kg}'], ['u', '1.66\\times10^{-27}\\ \\text{kg} = 931.5\\ \\text{MeV}/c^2'], ['h', '6.63\\times10^{-34}\\ \\text{J s}'], ['c', '3.00\\times10^{8}\\ \\text{m s}^{-1}'], ['N_A', '6.02\\times10^{23}\\ \\text{mol}^{-1}'], ['k_B', '1.38\\times10^{-23}\\ \\text{J K}^{-1}'], ['R', '8.31\\ \\text{J K}^{-1}\\,\\text{mol}^{-1}'], ['\\sigma', '5.67\\times10^{-8}\\ \\text{W m}^{-2}\\,\\text{K}^{-4}']];
  function mock(view, h) {
    const [, cid, pid] = h.split('/'), courses = G().IDX.stages.filter(S => S.mock), S = courses.find(x => x.id === cid) || (courses.length === 1 ? courses[0] : null);
    document.title = `${S ? M1(S).name : 'Mock papers'} · Fresh Beyond`; clearInterval(mockTimer);
    const best = store.get('bx.mock', {});
    if (!S) { view.innerHTML = `<div class="page ps">${G().crumbs([['', 'Mock papers']])}<header class="page-head"><h1>Mock papers</h1><p>${courses.length ? 'Choose a course.' : 'No course has mock papers yet.'}</p></header><div class="ps-topics">${courses.map(c => `<a class="panel ps-topic" href="#mock/${c.id}"><b>${esc(c.label)}</b></a>`).join('')}</div></div>`; return; }
    if (/^m\d+$/.test(pid || '')) return fixed(view, S, pid, h);
    const P = S.parts.find(p => p.id === pid);
    if (!P) {
      view.innerHTML = `<div class="page ps">${G().crumbs([['#' + S.hash, S.label], ['', M1(S).name]])}<header class="page-head"><p class="kicker">${esc(S.label)}</p><h1>${M1(S).name}</h1><p>${M1(S).p}</p></header>
        <section id="mockPapers"></section>
        <h2 class="ps-h">${M1(S).quick}</h2><p class="fine">The questions are drawn at random from one part's lectures each time, and nothing is marked until you finish.</p>
        ${S.parts.length ? `<div class="ps-sets">${S.parts.map((p, k) => { const b = best[S.id + '/' + p.id]; return `<a class="panel ps-set" href="#mock/${S.id}/${p.id}"><b>${esc((S.partTitles || {})[p.id] || 'Part ' + (k + 1))}</b><span>${MOCK_N} questions · ${MOCK_MIN} minutes</span>${b ? `<em>Best: ${b.got}/${b.n}</em>` : ''}</a>`; }).join('')}</div>` : '<div class="panel empty"><h2>Being written</h2><p>The mock papers appear when the lectures are ready.</p></div>'}</div>`;
      mocks().then(ix => {
        const host = view.querySelector('#mockPapers'), list = (ix.papers || []).filter(x => (x.course || ix.course || 'ofm') === S.id); if (!host || !list.length) return;
        host.innerHTML = `<h2 class="ps-h">Full mock papers</h2><p class="fine">${list.length} ${M1(S).full}</p>
          <div class="ps-sets">${list.map(x => { const b = best[S.id + '/' + x.id]; return `<a class="panel ps-set" href="#mock/${S.id}/${x.id}"><b>${esc(x.title)}</b><span>${MOCK_N} questions · ${MOCK_MIN} minutes${x.sub ? ' · ' + esc(x.sub) : ''}</span>${b ? `<em>Best: ${b.got}/${b.n}</em>` : ''}</a>`; }).join('')}</div>`;
      });
      return;
    }
    view.innerHTML = `<div class="page ps"><p class="fine">Setting the paper…</p></div>`;
    const Ls = S.all.filter(L => L.part === P.id);
    G().lectData(Ls).then(() => {
      if (location.hash !== '#mock/' + S.id + '/' + P.id) return;
      const pool = Ls.flatMap(L => { const r = G().REC[L.id]; return r ? r.c.map((q, i) => ({ L, q, i })) : []; }), paper = shuffle(pool).slice(0, MOCK_N);
      if (!paper.length) { view.innerHTML = `<div class="page ps"><div class="panel empty"><h2>No questions yet</h2><p>This part's lectures are still being written.</p><a class="btn" href="#mock/${S.id}">Back</a></div></div>`; return; }
      run(view, h, S, P.id, (S.partTitles || {})[P.id] || 'Mock', paper, '');
    });
  }
  function fixed(view, S, id, h) {
    view.innerHTML = `<div class="page ps"><p class="fine">Setting the paper…</p></div>`;
    mocks().then(ix => {
      const x = (ix.papers || []).find(p => p.id === id && (p.course || ix.course || 'ofm') === S.id);
      if (!x) { view.innerHTML = `<div class="page ps"><div class="panel empty"><h2>No such paper</h2><a class="btn" href="#mock/${S.id}">Back</a></div></div>`; return; }
      return fetch('data/mocks/' + x.file + '?v=' + (ix.v || 1)).then(r => r.json()).then(p => {
        if (location.hash !== '#' + h) return;
        const lec = id => S.all.find(L => L.id === id) || S.all[0];
        const paper = p.q.map((q, i) => ({ L: lec(q.l), q, i }));
        const data = !M1(S).data ? '' : `<details class="panel mock-data"><summary>Data (constants you may use)</summary><dl>${DATA.map(([k, v]) => `<div><dt>${G().inline('$' + k + '$')}</dt><dd>${G().inline('$' + v + '$')}</dd></div>`).join('')}</dl></details>`;
        run(view, h, S, id, x.title, paper, data);
      });
    }).catch(() => { view.innerHTML = `<div class="page ps"><div class="panel empty"><h2>The paper could not be loaded</h2><a class="btn" href="#mock/${S.id}">Back</a></div></div>`; });
  }
  // sit a paper: timed, nothing marked until the end (or until time runs out), then every question reviewed
  // t: { name, mins, back, again } for a test that is not an OFM mock
  function run(view, h, S, id, title, paper, extra, t) {
    const T = t || { name: M1(S).name, mins: MOCK_MIN, back: '#mock/' + S.id, again: () => mock(view, h) }, MINS = T.mins;
    const picks = new Array(paper.length).fill(-1), end = Date.now() + MINS * 60000, here = t ? '#' + h : `#mock/${S.id}/${id}`;
    view.innerHTML = `<div class="page ps mock">${G().crumbs([['#' + S.hash, S.label], [T.back, T.name], ['', title]])}
      <header class="page-head"><p class="kicker">${T.name} · ${esc(title)}</p><h1>${paper.length} questions, ${MINS} minutes</h1><p>Choose one answer for each question; you can change your mind until you finish. Nothing is marked until the end.</p></header>
      ${extra}
      <div class="mock-bar panel" role="status"><span class="mock-time" id="mockTime">${clock(MINS * 60)}</span><span id="mockDone">0 of ${paper.length} answered</span><nav class="mock-nav" aria-label="Questions">${paper.map((x, k) => `<a href="${here}" data-mq="${k}">${k + 1}</a>`).join('')}</nav><button type="button" class="btn small" data-mock="finish">Finish and mark</button></div>
      <div class="sheet ps-sheet"><div class="quiz">${paper.map((x, k) => `<div class="q mock-q" id="mq-${k}" data-mi="${k}"><div class="q-top"><p>${G().inline(x.q.q)}</p><span class="q-meta"><i>1 mark</i></span></div><div class="opts">${x.q.o.map((o, j) => `<button type="button" data-mo="${j}" aria-pressed="false"><i>${'ABCDE'[j]}</i><span>${G().inline(o)}</span></button>`).join('')}</div><div class="fb" hidden></div></div>`).join('')}</div></div>
      <div class="ps-end" id="mockEnd"></div></div>`;
    const page = view.querySelector('.mock'), left = () => Math.max(0, Math.round((end - Date.now()) / 1000));
    const tickT = () => { const t = left(), el = document.getElementById('mockTime'); if (!el) { clearInterval(mockTimer); return; } el.textContent = clock(t); el.classList.toggle('is-low', t < 300); if (!t) finish(true); };
    mockTimer = setInterval(tickT, 1000);
    let finished = false;
    function finish(timeUp) {
      if (finished) return; finished = true; clearInterval(mockTimer);
      const best = store.get('bx.mock', {}); let got = 0;
      paper.forEach((x, k) => {
        const el = document.getElementById('mq-' + k), ok = picks[k] === x.q.a; if (ok) got++; el.dataset.res = ok ? '1' : '0';
        el.querySelectorAll('.opts button').forEach((b, j) => { b.disabled = true; b.setAttribute('aria-pressed', 'false'); if (j === x.q.a) b.classList.add('is-right'); else if (j === picks[k]) b.classList.add('is-wrong'); });
        const fb = el.querySelector('.fb'); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.innerHTML = `<b>${ok ? 'Correct.' : picks[k] < 0 ? 'Not answered.' : 'Not quite.'}</b> ${x.q.y ? G().inline(x.q.y) : ''} <a href="#${x.L.id}">${esc(x.L.code)} · ${esc(x.L.title)}</a>`;
      });
      const key = S.id + '/' + id, b = best[key]; if (!b || got > b.got) { best[key] = { got, n: paper.length, at: Date.now() }; store.set('bx.mock', best); }
      const used = MINS * 60 - left(); if (got) G().reward(10, T.name + ' completed', 'mock:' + key + ':' + new Date().toISOString().slice(0, 10));
      document.getElementById('mockEnd').innerHTML = `<section class="panel ps-done"><p class="kicker">${timeUp ? 'Time is up' : 'Paper marked'}</p><h2>${got} / ${paper.length}</h2><p>${Math.round(got / paper.length * 100)}% · ${clock(used)} used${b ? ` · best before: ${b.got}/${b.n}` : ''}. Every question is reviewed above, with a link to its lecture.</p><div class="hm-row"><a class="btn" href="${here}" data-mock="again">${/^m\d+$/.test(id) ? 'Sit this paper again' : 'Another paper'}</a><a class="chip" href="${T.back}">Choose another paper</a></div></section>`;
      const fbtn = page.querySelector('[data-mock="finish"]'); fbtn.disabled = true; fbtn.textContent = 'Marked'; document.getElementById('mockEnd').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    page.addEventListener('click', e => {
      const o = e.target.closest('[data-mo]');
      if (o && !finished) { const el = o.closest('.mock-q'), k = +el.dataset.mi; picks[k] = +o.dataset.mo; el.querySelectorAll('[data-mo]').forEach(b => b.setAttribute('aria-pressed', String(b === o))); page.querySelectorAll('.mock-nav a')[k].classList.add('is-on'); document.getElementById('mockDone').textContent = `${picks.filter(p => p >= 0).length} of ${paper.length} answered`; return; }
      const n = e.target.closest('[data-mq]'); if (n) { e.preventDefault(); const t = document.getElementById('mq-' + n.dataset.mq); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      const f = e.target.closest('[data-mock="finish"]');
      if (f && !finished) { const un = picks.filter(p => p < 0).length; if (un && !f.dataset.sure) { f.dataset.sure = '1'; f.textContent = `${un} unanswered: press again to finish`; setTimeout(() => { if (f.isConnected && !finished) { delete f.dataset.sure; f.textContent = 'Finish and mark'; } }, 4000); return; } finish(false); return; }
      if (e.target.closest('[data-mock="again"]')) { e.preventDefault(); T.again(); }
    });
  }
  // twenty questions from across one course, topics taken in turn, a new paper each time (#tests/<course>)
  function test(view, S) {
    const h = 'tests/' + S.hash; document.title = `${S.label}: test · Fresh Beyond`; clearInterval(mockTimer); view.innerHTML = '<div class="page ps"><p class="fine">Setting the paper…</p></div>';
    G().stageData(S).then(() => {
      if (location.hash !== '#' + h) return;
      const pools = shuffle(S.topics).map(T => shuffle(T.lectures.flatMap(L => { const r = G().REC[L.id]; return r ? r.c.map((q, i) => ({ L, q, i })) : []; }))), paper = [];
      while (paper.length < 20 && pools.some(p => p.length)) pools.forEach(p => { if (p.length && paper.length < 20) paper.push(p.pop()); });
      run(view, h, S, 'all', S.label, paper, '', { name: 'Course test', mins: 30, back: '#tests', again: () => test(view, S) });
    });
  }
  function page(view, h) {
    const parts = h.split('/'); document.title = 'Practice sets · Fresh Beyond';
    if (parts.length === 1) return hub(view);
    const T = topicBy(parts[1]); if (!T) return hub(view);
    if (parts[2]) return setPage(view, T, Math.max(1, parseInt(parts[2], 10) || 1));
    return topicPage(view, T);
  }
  window.PracticeSets = { page, setsFor, mock, test };
})();
