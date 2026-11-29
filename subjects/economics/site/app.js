/* EcBiz Economics: the study site. It reads the Economics app's own content (catalog, notes, explanations,
   key points, worked examples, diagrams, flashcards and the question bank) and shows it in the Quilio / Fresh
   Sociology layout. Practice, mock papers, the local AI marker, games and progress stay in the Economics app. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start');
  const APP = '../economics.html', GAMES = '../economics-games.html';
  const done = new Set(store.get('econ.done', []));
  const stats = store.get('econ.stats', { c: 0, cr: 0 });
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = [
    '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12h7M12 8.5v7"/>',
    '<path d="M4 4v16h16"/><path d="m6 7 12 10M6 17 18 7"/>',
    '<rect x="3.5" y="9" width="7" height="11" rx="1"/><path d="M14 20V5l6 3v12"/><path d="M6 12.5h2M6 15.5h2M16.5 11h1M16.5 14h1M16.5 17h1"/>',
    '<path d="M4 20V11l8-6 8 6v9"/><path d="M9 20v-5h6v5"/><path d="M3 21h18"/>',
    '<path d="M4 18c3-1 4-5 8-5s5 3 8 2"/><path d="M4 12c3-1 4-5 8-5s5 3 8 2"/>',
    '<circle cx="12" cy="12" r="8.5"/><path d="M3.8 9h16.4M3.8 15h16.4M12 3.5c-2.4 2.6-3.6 5.4-3.6 8.5s1.2 5.9 3.6 8.5c2.4-2.6 3.6-5.4 3.6-8.5S14.4 6.1 12 3.5z"/>',
    '<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h4"/>',
  ];
  const points = (amount, label, claim) => { try { if (window.FreshPoints) return window.FreshPoints.earn('Economics', amount, label, claim); } catch (e) { } };

  /* ---------- the course, built from the Economics app's catalogue ---------- */
  const firstSentence = s => { const m = /^(.+?[.!?])(\s|$)/.exec(String(s || '')); return m ? m[1] : String(s || ''); };
  const words = arr => arr.join(' ').split(/\s+/).length;
  const pointsFor = id => lessonPoints[id] || foundationPoints[id] || [];
  const LESSONS = [], BY = {}, CH = [];
  catalog.forEach((c, ci) => {
    const T = { i: ci, n: ci < 6 ? String(ci + 1) : 'Skills', title: c.title, hash: 'c' + (ci + 1), groups: [], lessons: [] };
    c.groups.forEach(g => { const G = { title: g.title, lessons: [] }; T.groups.push(G);
      g.lessons.forEach(l => {
        const e = explanations[l.id] || [l.title], note = syllabusNotes[l.id], pts = pointsFor(l.id);
        const text = [...e.slice(1), ...(note ? note.paragraphs : []), ...pts.map(p => p.join(' ')), ...(workedNotes[l.id] || [])];
        const L = { id: 'l' + l.id, num: l.id, title: l.title, source: l.url || 'https://www.savemyexams.com/igcse/economics/cie/25/revision-notes/', group: g.title, topic: T, code: `${T.n === 'Skills' ? 'S' : T.n}.${T.lessons.length + 1}`,
          blurb: firstSentence(e[1] || ''), codes: note ? note.codes : [], mins: Math.max(3, Math.round(words(text) / 190)), np: pts.length, nc: (flashcardDecks[l.id] || []).length };
        L.topics = [...new Set(L.codes.map(c => c.split('.').slice(0, 2).join('.')))];
        T.lessons.push(L); G.lessons.push(L); LESSONS.push(L); BY[L.id] = L;
      }); });
    CH.push(T);
  });
  const TOP = {}; CH.forEach(T => TOP[T.hash] = T);

  /* ---------- key terms in the notes: highlighted, tap for the definition (like Chemistry and Business) ---------- */
  const GLOSS = (() => { const m = new Map(), add = (t, d, L) => { const k = String(t || '').toLowerCase().trim(); if (k.length < 3 || m.has(k) || /formula|function$|^rise in|^simultaneous|^revenue with|^determinants/.test(k)) return; m.set(k, { term: String(t).trim(), def: d, L }); };
    LESSONS.forEach(L => pointsFor(L.num).forEach(p => add(p[0], p[1], L)));
    (typeof supplementaryGlossary !== 'undefined' ? supplementaryGlossary : []).forEach(p => add(p[0], p[1], null));
    return [...m.values()].sort((a, b) => b.term.length - a.term.length); })();
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // the lesson's own terms first, then the whole glossary; each term is marked once per lesson, at most 18 per lesson
  function rich(text, L, used) {
    let html = esc(text);
    const own = new Set(pointsFor(L.num).map(p => String(p[0]).toLowerCase()));
    const order = GLOSS.map((g, i) => [g, i]).sort((a, b) => (own.has(b[0].term.toLowerCase()) - own.has(a[0].term.toLowerCase())) || (b[0].term.length - a[0].term.length));
    for (const [g, i] of order) {
      if (used.size >= 18) break; const k = g.term.toLowerCase(); if (used.has(k)) continue;
      const re = new RegExp(`(^|[^\\w>-])(${reEsc(g.term)}s?)(?=[^\\w<]|$)`, 'i');
      if (re.test(html) && !new RegExp(`<button[^>]*>[^<]*${reEsc(g.term)}`, 'i').test(html)) { html = html.replace(re, (m, a, b) => `${a}<button type="button" class="kt" data-gl="${i}">${b}</button>`); used.add(k); }
    }
    return html;
  }
  let pop = null;
  function showTerm(btn) {
    closeTerm(); const g = GLOSS[+btn.dataset.gl]; if (!g) return;
    pop = document.createElement('div'); pop.className = 'kt-pop panel'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', g.term);
    pop.innerHTML = `<b>${esc(g.term)}</b><p>${esc(g.def)}</p>${g.L ? `<p class="kt-tip"><span>Key point in</span><a href="#${g.L.id}">Chapter ${g.L.topic.n} · ${esc(g.L.title)}</a></p>` : ''}<button type="button" class="kt-x" aria-label="Close">×</button>`;
    document.body.append(pop); const r = btn.getBoundingClientRect(), pw = Math.min(340, innerWidth - 24); pop.style.width = pw + 'px';
    pop.style.left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2)) + 'px'; const below = r.bottom + 8 + pop.offsetHeight < innerHeight; pop.style.top = (below ? r.bottom + 8 : Math.max(8, r.top - pop.offsetHeight - 8)) + scrollY + 'px';
  }
  function closeTerm() { if (pop) { pop.remove(); pop = null; } }
  document.addEventListener('click', e => { const b = e.target.closest('[data-gl]'); if (b) { e.preventDefault(); showTerm(b); return; } if (pop && (!e.target.closest('.kt-pop') || e.target.closest('.kt-x') || e.target.closest('.kt-pop a'))) closeTerm(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTerm(); });


  /* Match the old practice workspace, including its 2027 additions and revised mark schemes. */
  const questionScripts = new Map();
  function loadQuestionScript(file) {
    if (!questionScripts.has(file)) {
      const request = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = file;
        script.onload = resolve;
        script.onerror = () => {
          script.remove();
          reject(new Error('Could not load ' + file));
        };
        document.head.append(script);
      }).catch(error => {
        questionScripts.delete(file);
        throw error;
      });
      questionScripts.set(file, request);
    }
    return questionScripts.get(file);
  }
  let qbank;
  function loadQuestions() {
    if (!qbank) {
      qbank = (async () => {
        for (const file of ['study.js?v=20261106-credit-points', 'practice-2027.js?v=study-improvements', 'exam-practice.js?v=1', 'structured-practice.js?v=1']) {
          await loadQuestionScript(file);
        }
        return [...questions, ...examPracticeQuestions];
      })().catch(error => {
        qbank = undefined;
        throw error;
      });
    }
    return qbank;
  }
  const MCQ = Q => Q.filter(q => q.type === 'MCQ' && Array.isArray(q.options) && Number.isInteger(q.answer));
  const WRITTEN = Q => Q.filter(q => !q.options && q.scheme);
  function lessonMcq(Q, L) { const pool = MCQ(Q); const t = L.topics.length ? pool.filter(q => L.topics.includes(q.topic)) : pool.filter(q => q.c === L.topic.i); return t.length ? t : pool.filter(q => q.c === L.topic.i); }
  const seeded = (arr, seed) => { const a = arr.slice(); let s = seed % 2147483647 || 7; for (let i = a.length - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };


  /* Display the original EcBiz diagrams in the current layout. */
  function figures(id, scope = 'lesson') {
    const schedule = id === 2879 ? equilibriumSchedule() : '';
    return [lessonVisual(id), schedule + syllabusVisuals(id)].map(html => html
      .replaceAll('lesson-market-figure', `${scope}-market-${id}`)
      .replaceAll('<path d="', '<path pathLength="1" d="')
      .replaceAll('<figure>', '<figure class="econ-fig">'));
  }
  function wireDiagrams(root) {
    $$('[data-market-shift]', root).forEach(button => {
      button.onclick = () => {
        const shifted = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(shifted));
        button.nextElementSibling.innerHTML = drawMarket(Number(button.dataset.marketShift), shifted);
      };
    });
  }
  const DIAGRAMS = LESSONS.filter(L => {
    L.hasDiagram = figures(L.num).some(Boolean);
    return L.hasDiagram;
  });
  const EXAMPLES = LESSONS.filter(L => workedNotes[L.num]);

  /* ---------- start screen ---------- */
  let mk = null, mkTimer = 0, mkHold = 0;
  function mkLabel(id, o) {
    $('#mkName').innerHTML = `<b>${esc(o.label)}</b>Move the pointer over the market to nudge the traders.`;
    const lesson = BY[{ equilibrium: 'l2880', demand: 'l2875', supply: 'l2877', ceiling: 'l2888', flow: 'l2922', trade: 'l2944' }[id]];
    $('#mkSay').textContent = lesson?.blurb || '';
    $('#mkKey').innerHTML = o.key.map(k => `<span><i style="background:${k[1]}"></i>${esc(k[0])}</span>`).join('');
    $$('#mkChips button').forEach(b => b.classList.toggle('is-on', b.dataset.v === id));
  }
  function mkCycle() { clearTimeout(mkTimer); if (!mk || mk.reduce) return; mkTimer = setTimeout(() => { if (startEl.hidden) return; if (Date.now() > mkHold) mk.next(); mkCycle(); }, 10000); }
  function startShow() {
    startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0; homeMore();
    if (!mk) {
      mk = new Market.View($('#market'), { onChange: mkLabel });
      $('#mkChips').innerHTML = Market.ORDER.map(k => `<button type="button" data-v="${k}">${esc(Market.IDEAS[k].label)}</button>`).join('');
      $('#mkChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; mkHold = Date.now() + 40000; mk.set(b.dataset.v); });
      mk.set('equilibrium', true);
    }
    mk.start(); mkCycle();
  }
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; if (mk) mk.stop(); clearTimeout(mkTimer); }

  /* ---------- home ---------- */

  let homeBuilt = false, hmQ = null;
  const featuredDiagrams = DIAGRAMS.filter(L => [2871, 2875, 2877, 2880, 2888, 2929].includes(L.num));
  const featuredExamples = EXAMPLES.filter((L, i, all) => all.findIndex(item => item.topic === L.topic) === i);
  function homeDiagram(L) {
    const host = $('#hmFig');
    host.innerHTML = figures(L.num, 'home').join('');
    wireDiagrams(host);
    $('#hmFigLink').innerHTML = `<a href="#${L.id}">${esc(L.title)}</a>`;
    $$('#hmLabTabs button').forEach(button => button.classList.toggle('is-on', button.dataset.lab === L.id));
  }
  function exampleHtml(L) {
    const [title, answer] = workedNotes[L.num];
    return `<div class="call exam"><h3>${esc(title)}</h3><p>${esc(answer)}</p></div>`;
  }
  function homeExample(L) {
    $('#hmExample').innerHTML = exampleHtml(L);
    $('#hmExampleLink').innerHTML = `<a href="#${L.id}">${esc(L.title)}</a>`;
    $$('#hmExampleTabs button').forEach(button => button.classList.toggle('is-on', button.dataset.example === L.id));
  }

  async function hmQuestion() {
    const box = $('#hmQ'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a question…</p>';
    try { const Q = MCQ(await loadQuestions()); const q = Q[Math.random() * Q.length | 0]; hmQ = q;
      box.innerHTML = `<p class="hm-q-from">Chapter ${q.c + 1} · ${esc(q.topicName || q.chapter)}</p><p class="hm-q-text">${esc(q.q)}</p>${EconPractice.sourceHtml(q)}<div class="opts">${q.options.map((o, k) => `<button type="button" data-hmo="${k}">${esc(o)}</button>`).join('')}</div><div class="fb" hidden></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; }
  }
  let hmW = [];
  async function hmWritten() { const box = $('#hmPractice'); if (!box) return; try { const Q = WRITTEN(await loadQuestions()); hmW = Q; const pool = Q.filter(q => q.marks <= 4), q = pool[Math.random() * pool.length | 0]; box.innerHTML = EconPractice.cardHtml(q); if (!box.dataset.wired) { box.dataset.wired = 1; EconPractice.wire(box, id => hmW.find(x => x.id === id), writtenDone); } } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; } }
  function hmTerm() {
    const all = LESSONS.flatMap(L => pointsFor(L.num).map(p => [p, L])); const [p, L] = all[Math.random() * all.length | 0];
    $('#hmTerm').innerHTML = `<div class="hm-term"><span class="term-badge" aria-hidden="true">${ico(ICON[L.topic.i])}</span><div><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p><p style="margin-top:8px"><a href="#${L.id}">Chapter ${L.topic.n} · ${esc(L.title)} ${ARROW}</a></p></div></div>`;
  }
  function homeMore() {
    const host = $('#homeMore'); if (homeBuilt) { homeProgress(); return; } homeBuilt = true;
    const nP = LESSONS.reduce((a, L) => a + L.np, 0), nC = LESSONS.reduce((a, L) => a + L.nc, 0);
    host.innerHTML = `
      <section class="hm-strip" aria-label="The site in numbers">${[[LESSONS.length, 'lessons'], [CH.length, 'chapters, in syllabus order'], [nP, 'key points'], [nC, 'flashcards'], ['…', 'practice questions'], [DIAGRAMS.length, 'lessons with diagrams']].map(([count, label]) => `<div><b${label === 'practice questions' ? ' id="hmQuestionCount"' : ''}>${count.toLocaleString('en-GB')}</b><span>${label}</span></div>`).join('')}</section>
      <section class="hm-sec hm-practice"><header><p class="kicker">Exam practice · marked by local AI</p><h2>Try a written question</h2><p>Answer a question from the EcBiz practice bank and check it against its mark scheme.</p></header>
        <div id="hmPractice"><p class="def-wait">Finding a question…</p></div><div class="hm-row"><a class="btn small" href="#practice">Open all practice questions ${ARROW}</a><button type="button" class="chip" data-hm="w">Another question</button></div></section>
      <section class="hm-sec"><header><p class="kicker">Diagrams</p><h2>Read an Economics diagram</h2></header>
        <div class="seg" id="hmLabTabs" role="group" aria-label="Choose a diagram">${featuredDiagrams.map(L => `<button type="button" data-lab="${L.id}">${esc(L.title)}</button>`).join('')}</div>
        <div id="hmFig" class="notes"></div><p class="hm-note" id="hmFigLink"></p><div class="hm-row"><a class="chip" href="#models">Browse diagrams ${ARROW}</a></div></section>
      <section class="hm-sec"><header><p class="kicker">Worked examples</p><h2>See how to apply the notes</h2></header>
        <div class="seg" id="hmExampleTabs" role="group" aria-label="Choose a worked example">${featuredExamples.map(L => `<button type="button" data-example="${L.id}">${esc(L.title)}</button>`).join('')}</div>
        <div id="hmExample"></div><p class="hm-note" id="hmExampleLink"></p><div class="hm-row"><a class="chip" href="#films">Browse worked examples ${ARROW}</a></div></section>
      <section class="hm-sec hm-two">
        <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button><a class="chip" href="#quiz">Quick quiz</a></div></div>
        <div class="hm-card panel"><header><p class="kicker">One key term</p><h2>Learn a term.</h2></header><div id="hmTerm"></div><div class="hm-row"><button type="button" class="chip" data-hm="t">Another term</button><a class="chip" href="#terms">All key terms</a></div></div>
      </section>
      <section class="hm-sec"><header><p class="kicker">Exam practice and tools</p><h2>Then put it to the test.</h2><p>The Economics workspace keeps everything that marks your answers: structured questions with the local AI marker, mock papers, the checklist, revision tools and games.</p></header>
        <div class="toolrow">${TOOLS.map(t => `<a class="toolcard panel" href="${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></a>`).join('')}</div></section>
      <section class="hm-sec"><header><p class="kicker">Seven chapters, one straight path</p><h2>Start where you are.</h2></header><div id="hmResume"></div><div class="hm-stages" id="hmStages"></div></section>
      <footer class="hm-foot"><a href="#practice">Exam practice</a><a href="#economics">All chapters</a><a href="#models">Diagrams</a><a href="#films">Worked examples</a><a href="#terms">Key terms</a><a href="#flashcards">Flashcards</a><a href="#quiz">Quick quiz</a><a href="#record">Your record</a>${TOOLS.map(t => `<a href="${t[0]}">${t[1]}</a>`).join('')}<a href="#tool/sources">Sources &amp; coverage</a><a href="../../privacy.html">Privacy notice</a><a href="../../">All Fresh subjects</a><span>Jeremy Tan (11K)</span></footer>`;
    host.addEventListener('click', e => {
      const lab = e.target.closest('[data-lab]'); if (lab) { homeDiagram(BY[lab.dataset.lab]); return; }
      const example = e.target.closest('[data-example]'); if (example) { homeExample(BY[example.dataset.example]); return; }
      const hm = e.target.closest('[data-hm]'); if (hm) { if (hm.dataset.hm === 'q') hmQuestion(); else if (hm.dataset.hm === 'w') hmWritten(); else hmTerm(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) { const q = hmQ, pick = +o.dataset.hmo, ok = pick === q.answer; $$('#hmQ .opts button').forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); }); const fb = $('#hmQ .fb'); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why || '')}`; if (ok) points(3, 'Correct quiz answer', 'question:' + q.id); }
    });
    $('#hmPractice').insertAdjacentHTML('beforebegin', EconPractice.panelHtml()); EconPractice.mountPanel($('.hm-practice')); hmWritten();
    homeDiagram(featuredDiagrams[0]);
    homeExample(featuredExamples[0]);
    hmQuestion();
    hmTerm();
    homeProgress();
    loadQuestions().then(Q => {
      $('#hmQuestionCount').textContent = (MCQ(Q).length + WRITTEN(Q).length).toLocaleString('en-GB');
    }).catch(() => { $('#hmQuestionCount').parentElement.hidden = true; });
  }
  const TOOLS = [['#practice', 'Exam practice', 'Every Paper 1 and Paper 2 question, marked here on your device by the local AI.'], ['#tool/revision-test', 'Mock papers', 'Full Paper 1 and Paper 2 mocks under timed conditions.'], ['#tool/revision-checklist', 'Checklist', 'Rate every syllabus point and see what to revise next.'], ['#tool/revision', 'Revision tools', 'Topic notes, quizzes and corrections.'], ['#tool/games', 'Games', 'Economics revision games.'], ['#tool/progress', 'Your progress', 'Saved answers and mock results from the workspace.']];
  function homeProgress() {
    const last = BY[store.get('econ.last', '')];
    $('#hmResume').innerHTML = last ? `<div class="resume panel"><div><span class="kicker">Carry on where you stopped</span><b>Chapter ${last.topic.n} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : '';
    $('#hmStages').innerHTML = CH.map(T => { const d = T.lessons.filter(L => done.has(L.id)).length; return `<a class="hm-stage panel" href="#${T.hash}" style="--hue:var(--ch${T.i})"><b>${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</b><span>${esc(T.title)}</span><div class="meter"><i style="--v:${Math.round(d / T.lessons.length * 100)}%"></i></div><small>${plural(T.lessons.length, 'lesson')} · ${d} done</small></a>`; }).join('');
  }

  /* ---------- views ---------- */
  const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb">${parts.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`;
  const hue = T => `--hue:var(--ch${T.i})`;
  function vBoard() {
    document.title = 'EcBiz Economics';
    const last = BY[store.get('econ.last', '')];
    view.innerHTML = `<div class="page"><header class="page-head"><p class="kicker">Cambridge IGCSE Economics 0455</p><h1>Seven chapters, one straight path.</h1><p>Pick a chapter, then a lesson. Find lesson notes, key points, diagrams, flashcards and questions by chapter.</p></header>
      ${last ? `<div class="resume panel"><div><span class="kicker">Carry on where you stopped</span><b>Chapter ${last.topic.n} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : ''}
      <div class="chap-grid">${CH.map(T => { const d = T.lessons.filter(L => done.has(L.id)).length; return `<section class="chap panel" style="${hue(T)}"><a class="chap-head" href="#${T.hash}"><span class="chap-ico">${ico(ICON[T.i])}</span><span><small>${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</small><b>${esc(T.title)}</b></span></a><div class="meter"><i style="--v:${Math.round(d / T.lessons.length * 100)}%"></i></div><ol>${T.lessons.map(L => `<li><a href="#${L.id}" class="${done.has(L.id) ? 'is-done' : ''}"><span class="tick">${TICK}</span><span>${esc(L.title)}</span>${L.hasDiagram ? '<i class="live-dot">Diagram</i>' : ''}</a></li>`).join('')}</ol></section>`; }).join('')}</div>
      <div class="toolrow" style="margin-top:22px">${TOOLS.map(t => `<a class="toolcard panel" href="${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></a>`).join('')}</div></div>`;
  }
  function vChapter(T) {
    document.title = `${T.title} · EcBiz Economics`; const i = CH.indexOf(T), prev = CH[i - 1], next = CH[i + 1];
    view.innerHTML = `<div class="page" style="${hue(T)}">${crumbs([['#economics', 'Economics'], ['', T.i < 6 ? 'Chapter ' + T.n : 'Exam skills']])}
      <header class="page-head"><p class="kicker">${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</p><h1>${esc(T.title)}</h1><p>${plural(T.lessons.length, 'lesson')} in ${plural(T.groups.length, 'part')}. Work through them in order.</p></header>
      ${T.groups.map(G => `<section class="topic panel"><div class="topic-no"><b>${T.n === 'Skills' ? '✎' : T.n}</b>${ico(ICON[T.i])}</div><div class="topic-main"><h2>${esc(G.title)}<small>${plural(G.lessons.length, 'lesson')}</small></h2><div class="cards">${G.lessons.map(L => `<a class="lcard panel" href="#${L.id}"><div class="lcard-top"><b>${L.code}</b>${done.has(L.id) ? `<span class="tick is-done">${TICK}</span>` : L.hasDiagram ? '<span class="live-dot">Diagram</span>' : ''}</div><h3>${esc(L.title)}</h3><p>${esc(L.blurb)}</p><div class="lcard-foot"><span>${L.mins} min read</span><span>${plural(L.np, 'key point')}</span><span>${plural(L.nc, 'card')}</span></div></a>`).join('')}</div></div></section>`).join('')}
      <nav class="lect-nav" aria-label="Chapters">${prev ? `<a href="#${prev.hash}"><small>Previous chapter</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next chapter</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></div>`;
  }

  let CUR = null, cleanups = [];
  function deckHtml(cards) { return cards.length ? `<div class="mini-deck" data-deck><button type="button" class="fc" data-flip><div class="fc-in"><div class="fc-face fc-front"><span class="fc-meta">Flashcard</span><b></b></div><div class="fc-face fc-back"><span class="fc-meta">Answer</span><span></span></div></div></button><div class="fc-ctl"><button type="button" class="chip" data-deckmove="-1">← Back</button><span class="fc-count"></span><button type="button" class="chip" data-deckmove="1">Next →</button><button type="button" class="chip" data-deckshuffle>Shuffle</button></div></div>` : ''; }
  function deckWire(root, cards) {
    const d = $('[data-deck]', root); if (!d) return; let at = 0, deck = cards.slice();
    const show = () => { const c = $('.fc', d); c.classList.remove('is-flip'); $('.fc-front b', d).textContent = deck[at][0]; setTimeout(() => { $('.fc-back span:last-child', d).textContent = deck[at][1]; }, 120); $('.fc-count', d).textContent = `${at + 1} of ${deck.length}`; };
    d.addEventListener('click', e => { if (e.target.closest('[data-flip]')) { $('.fc', d).classList.toggle('is-flip'); return; } const m = e.target.closest('[data-deckmove]'); if (m) { at = (at + +m.dataset.deckmove + deck.length) % deck.length; show(); } if (e.target.closest('[data-deckshuffle]')) { deck = seeded(deck, Date.now() % 100000); at = 0; show(); } });
    show();
  }
  function mcqHtml(qs) { return qs.map((q, i) => `<div class="q" data-qid="${esc(q.id)}"><div class="q-top"><p>${esc(q.q)}</p><i>1 mark</i></div>${EconPractice.sourceHtml(q)}<div class="opts">${q.options.map((o, k) => `<button type="button" data-o="${k}">${esc(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`).join(''); }
  function vLesson(L) {
    const T = L.topic, k = LESSONS.indexOf(L), prev = LESSONS[k - 1], next = LESSONS[k + 1], id = L.num; store.set('econ.last', L.id);
    document.title = `${L.title} · EcBiz Economics`;
    const e = explanations[id] || [L.title], note = syllabusNotes[id], pts = pointsFor(id), worked = workedNotes[id], cards = flashcardDecks[id] || [];
    const [figA, figB] = figures(id), secs = [e[0], note && note.title, pts.length && 'Key points', worked && worked[0]].filter(Boolean);
    let n = 0; const H = t => `<h2 id="sec-${++n}" data-secno="${n}"><i>${n}</i><span>${esc(t)}</span></h2>`;
    const isDone = done.has(L.id), used = new Set();
    view.innerHTML = `<div class="lecture" style="${hue(T)}"><aside class="rail side" aria-label="Lessons in this chapter"><div class="rail-box panel"><h4>${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</h4>${T.lessons.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Chapter overview</a><a href="#economics" style="grid-template-columns:1fr">All chapters</a></div></aside>
      <article class="sheet">${crumbs([['#economics', 'Economics'], ['#' + T.hash, T.title], ['', L.code]])}
      <header class="lect-head" style="margin-top:14px"><div class="lect-tags"><span class="tag">0455 ${L.code}</span>${L.codes.map(c => `<span class="code-chip">${esc(c)}</span>`).join('')}<span>${L.mins} min read</span><span>${plural(L.nc, 'flashcard')}</span>${L.hasDiagram ? '<span class="live-dot">Diagram</span>' : ''}</div><h1>${esc(L.title)}</h1><div class="first-look"><span class="lbl">First look</span>${esc(e[1] || L.blurb)}</div></header>
      <div class="sec-chips" role="group" aria-label="Jump to a section">${secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(s)}</button>`).join('')}</div>
      <div class="notes">
        ${H(e[0])}${e.slice(2).map(p => `<p>${rich(p, L, used)}</p>`).join('')}${figA}
        ${note ? `${H(note.title)}<p class="sub-codes">Cambridge 0455 · ${note.codes.map(esc).join(' · ')}</p>${note.paragraphs.map(p => `<p>${rich(p, L, used)}</p>`).join('')}${figB}` : figB}
        ${pts.length ? `${H('Key points')}<div class="kp-grid">${pts.map(p => `<div class="kp"><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div>`).join('')}</div>` : ''}
        ${worked ? `${H(worked[0])}<div class="call exam"><span class="lbl">Worked example</span>${rich(worked[1], L, used)}</div>` : ''}
      </div>
      ${cards.length ? `<section class="block"><h2>Flashcards</h2><p class="sub">Say the answer out loud, then flip the card.</p>${deckHtml(cards)}</section>` : ''}
      <section class="block"><h2>Check yourself</h2><p class="sub">Multiple-choice questions from the Economics question bank for this part of the syllabus.</p><div class="quiz" id="lessonQuiz"><p class="def-wait">Loading questions…</p></div><div class="hm-row"><button type="button" class="chip" data-more>More questions</button><a class="chip" href="#practice">Practice, marked by local AI ${ARROW}</a></div></section>
      <section class="block" id="lessonWrittenBlock"><h2>Exam practice</h2><p class="sub">Written exam questions for this part of the syllabus. Answer here and the local AI marks it against the Cambridge mark scheme.</p><div id="lessonWritten"><p class="def-wait">Loading questions…</p></div></section>
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <p class="hm-note"><a href="${esc(L.source)}">Source lesson on Save My Exams</a></p>
      <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel"><h4>In this lesson</h4>${secs.map((s, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${esc(s)}</span></a>`).join('')}</div></aside></div>`;
    CUR = { L, qs: [], page: 0 };
    deckWire(view, cards);
    wireDiagrams(view);
    loadQuestions().then(Q => { if (!CUR || CUR.L !== L) return; const W = WRITTEN(Q), mine = W.filter(q => L.topics.length ? L.topics.includes(q.topic) : q.c === L.topic.i), pick = seeded(mine, id).sort((a, b) => a.marks - b.marks).slice(0, 3), host = $('#lessonWritten'); if (!pick.length) { $('#lessonWrittenBlock').hidden = true; return; } host.innerHTML = EconPractice.panelHtml() + pick.map(q => EconPractice.cardHtml(q)).join('') + `<div class="hm-row"><a class="chip" href="#practice" data-prtopic="${esc(pick[0].topic)}" data-prch="${L.topic.i}">All ${mine.length} written questions on this topic ${ARROW}</a></div>`; cleanups.push(EconPractice.mountPanel(host)); EconPractice.wire(host, qid => W.find(x => x.id === qid), writtenDone); })
    loadQuestions().then(Q => { if (!CUR || CUR.L !== L) return; CUR.qs = seeded(lessonMcq(Q, L), id); moreQs(); }).catch(() => { $('#lessonQuiz').innerHTML = '<p class="def-wait">The questions did not load. Check your connection.</p>'; });
    if (window.IntersectionObserver) { const links = $$('.rail.toc a'), io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === en.target.dataset.secno)); }), { rootMargin: '-80px 0px -70% 0px' }); $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect()); }
  }
  function moreQs() { if (!CUR) return; const box = $('#lessonQuiz'), slice = CUR.qs.slice(CUR.page * 5, CUR.page * 5 + 5); if (!slice.length) { box.insertAdjacentHTML('beforeend', '<p class="def-wait">That is every question for this part of the syllabus.</p>'); $('[data-more]', view).disabled = true; return; } if (CUR.page === 0) box.innerHTML = ''; box.insertAdjacentHTML('beforeend', mcqHtml(slice)); CUR.page++; }
  function answer(qEl, q, pick) {
    const ok = pick === q.answer; stats.c++; if (ok) stats.cr++; store.set('econ.stats', stats);
    $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
    const fb = $('.fb', qEl); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why || q.scheme || '')}`;
    if (ok) points(3, 'Correct quiz answer', 'question:' + q.id);
  }

  function writtenDone(q, r) { if (r && r.score > 0) points(5, 'Written answer marked', 'econ-written:' + q.id); }
  function vPractice() {
    document.title = 'Exam practice · EcBiz Economics';
    const P = Object.assign({ mode: 'w', c: 0, topic: '', marks: 0 }, store.get('econ.pr', {}));
    view.innerHTML = `<div class="page">${crumbs([['#economics', 'Economics'], ['', 'Exam practice']])}<header class="page-head"><p class="kicker">Cambridge IGCSE Economics 0455</p><h1>Exam practice</h1><p>Every practice question, in one place. Write your answer and the local AI marks it on your device against the Cambridge mark scheme, with feedback on what to add for full marks.</p></header>
      <div id="prAi"></div>
      <div class="quiz-top pr-top"><span class="seg" id="prMode"><button type="button" data-v="w">Written · Paper 2</button><button type="button" data-v="m">Multiple choice · Paper 1</button></span><span class="quiz-score" id="prCount"></span></div>
      <div class="quiz-top"><span class="seg" id="prCh">${CH.slice(0, 6).map(T => `<button type="button" data-v="${T.i}">Ch ${T.n}</button>`).join('')}</span><select id="prTopic" class="pr-select" aria-label="Topic"></select><span class="seg" id="prMarks"></span></div>
      <div id="prList"><p class="def-wait">Loading the question bank…</p></div><div class="hm-row"><button type="button" class="chip" id="prMore" hidden>Show more</button><a class="chip" href="#tool/revision-test">Full mock papers in the workspace ${ARROW}</a></div></div>`;
    $('#prAi').innerHTML = EconPractice.panelHtml(); cleanups.push(EconPractice.mountPanel($('#prAi')));
    const questionList = $('#prList');
    loadQuestions().then(Q => {
      if (!questionList.isConnected) return;
      const W = WRITTEN(Q), M = MCQ(Q); let list = [], page = 0;
      const save = () => store.set('econ.pr', P);
      const topics = () => [...new Map((P.mode === 'w' ? W : M).filter(q => q.c === P.c).map(q => [q.topic, q.topicName || q.chapter])).entries()].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }));
      function draw() {
        $$('#prMode button').forEach(b => b.classList.toggle('is-on', b.dataset.v === P.mode)); $$('#prCh button').forEach(b => b.classList.toggle('is-on', +b.dataset.v === P.c));
        const ts = topics(); if (P.topic && !ts.some(t => t[0] === P.topic)) P.topic = '';
        $('#prTopic').innerHTML = `<option value="">All topics in Chapter ${P.c + 1}</option>` + ts.map(([t, n]) => `<option value="${esc(t)}"${t === P.topic ? ' selected' : ''}>${esc(t)} ${esc(n)}</option>`).join('');
        $('#prMarks').hidden = P.mode !== 'w'; $('#prMarks').innerHTML = [[0, 'All marks'], [2, '2 marks'], [4, '4 marks'], [6, '6 marks'], [8, '8 marks']].map(([v, t]) => `<button type="button" data-v="${v}" class="${v === P.marks ? 'is-on' : ''}">${t}</button>`).join('');
        list = (P.mode === 'w' ? W : M).filter(q => q.c === P.c && (!P.topic || q.topic === P.topic) && (P.mode !== 'w' || !P.marks || q.marks === P.marks));
        if (P.mode === 'w') list.sort((a, b) => a.topic.localeCompare(b.topic, undefined, { numeric: true }) || a.marks - b.marks);
        const doneW = Object.keys(store.get('econ.written', {})).length;
        $('#prCount').innerHTML = P.mode === 'w' ? `${list.length} questions · <b>${doneW}</b> of ${W.length} answered` : `${list.length} questions`;
        page = 0; $('#prList').innerHTML = ''; more(); save();
      }
      function more() { const slice = list.slice(page * 10, page * 10 + 10); if (!page && !slice.length) $('#prList').innerHTML = '<p class="def-wait">No questions match. Try another topic.</p>'; $('#prList').insertAdjacentHTML('beforeend', P.mode === 'w' ? slice.map((q, k) => EconPractice.cardHtml(q, page * 10 + k + 1)).join('') : `<div class="quiz">${mcqHtml(slice)}</div>`); page++; $('#prMore').hidden = page * 10 >= list.length; }
      $('#prMode').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; P.mode = b.dataset.v; P.topic = ''; draw(); });
      $('#prCh').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; P.c = +b.dataset.v; P.topic = ''; draw(); });
      $('#prMarks').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; P.marks = +b.dataset.v; draw(); });
      $('#prTopic').addEventListener('change', e => { P.topic = e.target.value; draw(); });
      $('#prMore').addEventListener('click', more);
      EconPractice.wire($('#prList'), qid => W.find(x => x.id === qid), writtenDone);
      $('#prList').addEventListener('click', e => { const o = e.target.closest('[data-o]'), qEl = e.target.closest('.q'); if (!o || !qEl || o.disabled) return; const q = M.find(x => x.id === qEl.dataset.qid); if (q) answer(qEl, q, +o.dataset.o); });
      draw();
    }).catch(() => { questionList.innerHTML = '<p class="def-wait">The question bank did not load. Check your connection.</p>'; });
  }

  /* ---------- tools from the old workspace, running inside this site ---------- */
  const TOOLBOX = [
    ['Your progress', [['progress', 'My progress', 'Marks, saved answers, weak topics and mock history.', 1], ['revision-checklist', 'Syllabus checklist', 'Rate every syllabus point and see what to revise next.', 1], ['flashcard-review', 'Flashcard review', 'Spaced review of every deck with ratings.', 0]]],
    ['Revision tools', [['revision', 'Revision tools', 'All the revision tools in one place.', 1], ['revision-topics', 'Topic notes and quizzes', 'Read a summary, then answer questions on it.', 0], ['revision-diagrams', 'Diagram practice', 'Label axes, shift curves and mark the changes.', 1], ['revision-examples', 'Compare sample answers', 'See how written answers earn their marks.', 0]]],
    ['Exams', [['revision-test', 'Test builder and mocks', 'Build a custom test or sit a full original mock.', 1], ['revision-papers', 'Past papers', 'Cambridge past papers and specimen materials.', 1], ['revision-corrections', 'Mock corrections', 'Review missed marks and redo answers.', 0], ['revision-mistakes', 'Mistakes log', 'Retry the questions you missed.', 0], ['revision-writing', 'Written-answer review', 'Get a mark and feedback for any answer you write.', 0]]],
    ['Reference', [['sources', 'Sources & coverage', 'Syllabus and sources used for the EcBiz material.', 0]]],
    ['Games', [['games', 'Economics games', 'Revision games, missions and a campaign.', 1]]],
  ];
  const toolSrc = rest => rest === 'games' || rest.startsWith('games') ? '../economics-games.html#games' : '../economics.html#' + rest;
  const toolInfo = rest => TOOLBOX.flatMap(g => g[1]).find(t => rest === t[0] || rest.startsWith(t[0] + '&') || rest.startsWith(t[0] + '/')) || null;
  function vTools() {
    document.title = 'Tools · EcBiz Economics';
    view.innerHTML = `<div class="page">${crumbs([['#economics', 'Economics'], ['', 'Tools']])}<header class="page-head"><h1>Tools</h1><p>Everything else for revision: progress, checklists, mocks, reviews and games. They all open here, inside this site.</p></header>
      ${TOOLBOX.map(([g, ts]) => `<section class="tool-group"><h2>${esc(g)}</h2><div class="toolrow">${ts.map(t => `<a class="toolcard panel" href="#tool/${t[0]}"><b>${esc(t[1])}</b><span>${esc(t[2])}</span></a>`).join('')}</div></section>`).join('')}</div>`;
  }
  let toolFrame = null;
  function vTool(rest) {
    const t = toolInfo(rest) || [rest, 'Tool', ''];
    document.title = `${t[1]} · EcBiz Economics`;
    view.innerHTML = `<div class="page tool-page">${crumbs([['#economics', 'Economics'], ['#tools', 'Tools'], ['', t[1]]])}<div class="tool-head"><h1>${esc(t[1])}</h1><div class="tool-jump">${TOOLBOX.flatMap(g => g[1]).filter(x => x[3]).map(x => `<a class="chip${x === t ? ' is-on' : ''}" href="#tool/${x[0]}">${esc(x[1])}</a>`).join('')}</div></div><div class="tool-wrap panel"><iframe class="tool-frame" src="${esc(toolSrc(rest))}" title="${esc(t[1])}" allow="autoplay; fullscreen; clipboard-write"></iframe></div></div>`;
    toolFrame = $('.tool-frame', view);
  }
  addEventListener('message', e => {
    if (e.origin !== location.origin || !e.data) return;
    if (e.data.type === 'fresh-embed-nav' && toolFrame && e.source === toolFrame.contentWindow) {
      const h = e.data.site === 'games' ? '#tool/games' : '#tool/' + (decodeURIComponent((e.data.hash || '').slice(1)) || 'progress');
      if (h && location.hash !== h) { try { history.replaceState(null, '', h); } catch (er) { } const t = toolInfo(h.slice(6)); if (t) { document.title = `${t[1]} · EcBiz Economics`; const h1 = $('.tool-head h1', view); if (h1) h1.textContent = t[1]; $$('.tool-jump a', view).forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#tool/' + t[0])); } }
    }
  });
  function vDiagrams() {
    document.title = 'Diagrams · EcBiz Economics';
    view.innerHTML = `<div class="page">${crumbs([['#economics', 'Economics'], ['', 'Diagrams']])}<header class="page-head"><h1>Diagrams</h1><p>Browse the diagrams by lesson or practise labelling and shifting curves.</p><a class="chip" href="#tool/revision-diagrams">Diagram practice ${ARROW}</a></header><nav class="lm-pick panel" aria-label="Choose a lesson diagram"><div class="lm-list">${DIAGRAMS.map(L => `<button type="button" class="chip" data-jump="diagram-${L.id}">${esc(L.title)}</button>`).join('')}</div></nav>${DIAGRAMS.map(L => `<section class="sim-item notes" id="diagram-${L.id}"><h2>${esc(L.title)}</h2>${figures(L.num, 'gallery').join('')}<p class="hm-note"><a href="#${L.id}">Open lesson ${ARROW}</a></p></section>`).join('')}</div>`;
    wireDiagrams(view);
  }
  function vExamples() {
    document.title = 'Worked examples · EcBiz Economics';
    view.innerHTML = `<div class="page">${crumbs([['#economics', 'Economics'], ['', 'Worked examples']])}<header class="page-head"><h1>Worked examples</h1><p>See how to apply the notes, then compare how sample exam answers earn marks.</p><a class="chip" href="#tool/revision-examples">Compare marked answers ${ARROW}</a></header><div class="films-grid">${EXAMPLES.map(L => `<div>${exampleHtml(L)}<p class="hm-note"><a href="#${L.id}">${esc(L.title)}</a></p></div>`).join('')}</div></div>`;
  }
  function vTerms() {
    document.title = 'Key terms · EcBiz Economics';
    const rows = LESSONS.flatMap(L => pointsFor(L.num).map(p => [p[0], p[1], L])).concat((typeof supplementaryGlossary !== 'undefined' ? supplementaryGlossary : []).map(p => [p[0], p[1], null])).sort((a, b) => a[0].localeCompare(b[0]));
    view.innerHTML = `<div class="page">${crumbs([['#economics', 'Economics'], ['', 'Key terms']])}<header class="page-head"><h1>Key terms</h1><p>Every key point and glossary term in one searchable list. Prefer cards? Try the <a href="#flashcards">flashcards</a>.</p></header><div class="filterbar"><input id="tmFilter" type="search" placeholder="Filter terms" aria-label="Filter key terms" autocomplete="off"><span class="hm-note" id="tmCount"></span></div><div class="def-list">${rows.map(r => `<a class="def-item panel" href="${r[2] ? '#' + r[2].id : '#terms'}" data-t="${esc((r[0] + ' ' + r[1]).toLowerCase())}"><b>${esc(r[0])}</b><span>${esc(r[1])}</span><i>${r[2] ? 'Chapter ' + r[2].topic.n + ' · ' + esc(r[2].title) : 'Glossary'}</i></a>`).join('')}</div></div>`;
    const f = $('#tmFilter'), apply = () => { const q = f.value.trim().toLowerCase(); let n = 0; $$('.def-item', view).forEach(a => { a.hidden = !!q && !a.dataset.t.includes(q); if (!a.hidden) n++; }); $('#tmCount').textContent = `${n} terms`; }; f.addEventListener('input', apply); apply();
  }
  function cardList() {
    const seen = new Set(), out = [];
    CH.forEach(T => T.lessons.forEach(L => (flashcardDecks[L.num] || []).forEach(([f, b]) => { const id = FreshCards.cardId(f + '|' + b); if (seen.has(id)) return; seen.add(id); out.push({ id, front: f, back: b, deck: 'c' + T.i, where: (T.i < 6 ? 'Ch ' + T.n : 'Skills') + ' · ' + L.title, link: '#' + L.id }); })));
    return out;
  }
  function vCards() {
    document.title = 'Flashcards · EcBiz Economics';
    cleanups.push(FreshCards.mount(view, { storeKey: 'econ.cards', kicker: 'Cambridge IGCSE Economics 0455', crumbs: crumbs([['#economics', 'Economics'], ['', 'Flashcards']]), cards: cardList(),
      decks: CH.map(T => ({ key: 'c' + T.i, label: T.title, short: T.i < 6 ? 'Chapter ' + T.n : 'Exam skills', hue: `var(--ch${T.i})` })),
      onRecall: (c, before) => { if (before === 'new') points(1, 'Flashcard recalled', 'econ-card:' + c.id); } }));
  }
  function vQuiz() {
    document.title = 'Quick quiz · EcBiz Economics'; let ch = store.get('econ.qz', -1);
    view.innerHTML = `<div class="page">${crumbs([['#economics', 'Economics'], ['', 'Quick quiz']])}<header class="page-head"><h1>Quick quiz</h1><p>Ten multiple-choice questions from the Economics question bank.</p></header><div class="quiz-top"><span class="seg" id="qzCh"><button type="button" data-v="-1" class="${ch === -1 ? 'is-on' : ''}">All</button>${CH.slice(0, 6).map(T => `<button type="button" data-v="${T.i}" class="${T.i === ch ? 'is-on' : ''}">Ch ${T.n}</button>`).join('')}</span><button type="button" class="chip" id="qzNew">New quiz</button><span class="quiz-score" id="qzScore"></span></div><div class="quiz panel" style="padding:18px" id="qzBox"><p class="def-wait">Choosing questions…</p></div></div>`;
    let Q = [], right = 0, n = 0;
    const make = () => loadQuestions().then(all => { const pool = MCQ(all).filter(q => ch < 0 || q.c === ch); Q = seeded(pool, Date.now() % 100000).slice(0, 10); right = n = 0; $('#qzScore').textContent = ''; $('#qzBox').innerHTML = mcqHtml(Q); }).catch(() => { $('#qzBox').innerHTML = '<p class="def-wait">The questions did not load.</p>'; });
    $('#qzCh').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ch = +b.dataset.v; store.set('econ.qz', ch); $$('#qzCh button').forEach(x => x.classList.toggle('is-on', x === b)); make(); });
    $('#qzNew').addEventListener('click', make);
    $('#qzBox').addEventListener('click', e => { const o = e.target.closest('[data-o]'), qEl = e.target.closest('.q'); if (!o || !qEl || o.disabled) return; const q = Q.find(x => x.id === qEl.dataset.qid); const ok = +o.dataset.o === q.answer; answer(qEl, q, +o.dataset.o); n++; if (ok) right++; $('#qzScore').innerHTML = `<b>${right}</b> / ${n}${n === Q.length ? ` · ${Math.round(right / n * 100)}%` : ''}`; });
    make();
  }
  function vRecord() {
    document.title = 'Your record · EcBiz Economics';
    view.innerHTML = `<div class="page">${crumbs([['#economics', 'Economics'], ['', 'Your record']])}<header class="page-head"><h1>Your record</h1><p>What you have done on this device in the study site. Saved answers, mock results and checklist ratings are in <a href="#tool/progress">your Economics progress</a>.</p></header><div class="rec-grid">${CH.map(T => { const d = T.lessons.filter(L => done.has(L.id)).length; return `<a class="rec-card panel" href="#${T.hash}" style="${hue(T)}"><span class="kicker">${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</span><b>${d} / ${T.lessons.length}</b><span>lessons done</span><div class="meter"><i style="--v:${Math.round(d / T.lessons.length * 100)}%"></i></div></a>`; }).join('')}<div class="rec-card panel" style="--hue:var(--ch1)"><span class="kicker">Multiple choice</span><b>${stats.cr} / ${stats.c}</b><span>answered correctly</span></div>${(() => { const ids = cardList().map(c => c.id), n = FreshCards.summary('econ.cards', ids); return `<a class="rec-card panel" href="#flashcards" style="--hue:var(--ch0)"><span class="kicker">Flashcards</span><b>${n.mastered} / ${ids.length}</b><span>mastered · ${n.learning} learning · ${n.due} due</span><div class="meter"><i style="--v:${Math.round(n.mastered / Math.max(1, ids.length) * 100)}%"></i></div></a>`; })()}</div></div>`;
  }

  /* ---------- clicks ---------- */
  view.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]'); if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const prt = e.target.closest('[data-prtopic]'); if (prt) store.set('econ.pr', { mode: 'w', c: +prt.dataset.prch, topic: prt.dataset.prtopic, marks: 0 });
    if (e.target.closest('[data-more]')) { moreQs(); return; }
    const o = e.target.closest('#lessonQuiz [data-o]'); if (o && CUR && !o.disabled) { const qEl = o.closest('.q'), q = CUR.qs.find(x => x.id === qEl.dataset.qid); if (q) answer(qEl, q, +o.dataset.o); return; }
    const act = e.target.closest('[data-act="done"]'); if (act && CUR) { const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('econ.done', [...done]); const on = done.has(id); if (on) points(10, 'Lesson completed', 'econ-lesson:' + id); act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, tried the questions, understood it?'; $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); }); }
  });
  startEl.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  /* ---------- router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; toolFrame = null; closeSearch(); closeTerm();
    if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } }
    if (!h || h === 'start' || h === 'enter') return startShow();
    startHide();
    if (h === 'economics') vBoard(); else if (h === 'models') vDiagrams(); else if (h === 'films') vExamples(); else if (h === 'terms') vTerms(); else if (h === 'flashcards') vCards(); else if (h === 'quiz') vQuiz(); else if (h === 'record') vRecord(); else if (h === 'practice') vPractice(); else if (h === 'tools') vTools(); else if (h.startsWith('tool/')) vTool(h.slice(5));
    else if (TOP[h]) vChapter(TOP[h]); else if (BY[h]) vLesson(BY[h]); else vBoard();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + (BY[h] ? BY[h].topic.hash : h)));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', a.dataset.tool === (h.startsWith('tool/') ? 'tools' : h)));
    window.scrollTo(0, 0);
  }

  /* ---------- search: lessons, parts and key terms ---------- */
  const SEARCH = LESSONS.flatMap(L => [{ L, t: L.title, k: 0 }, ...pointsFor(L.num).map(p => ({ L, t: p[0], k: 1 })), ...(L.codes.length ? [{ L, t: L.codes.join(' '), k: 2 }] : [])]).map(x => ({ ...x, hay: (x.t + ' ' + x.L.group).toLowerCase() }));
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() { const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch(); const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k).slice(0, 12); resEl.hidden = false; resEl.innerHTML = out.length ? out.map((x, i) => `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}"><b>Ch ${x.L.topic.n} ${x.L.code}</b><span>${esc(x.t)}${x.k ? `<em>${x.k === 1 ? 'key point' : 'syllabus code'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “elasticity” or “inflation”.</div>'; }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- behind every page: drifting coins ---------- */
  (function air() {
    const c = $('#air'), g = c.getContext('2d'), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, M = []; let W = 0, H = 0, last = 0;
    function size() { const d = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; c.width = Math.round(W * d); c.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); }
    size(); for (let i = 0; i < 26; i++) M.push({ x: Math.random() * W, y: Math.random() * H, vy: 6 + Math.random() * 10, r: 3 + Math.random() * 4, a: Math.random() * 6.28 });
    function draw(dt) { g.clearRect(0, 0, W, H); for (const m of M) { m.y -= m.vy * dt; m.a += dt * 1.2; if (m.y < -20) { m.y = H + 20; m.x = Math.random() * W; } const w = Math.abs(Math.cos(m.a)) * m.r; g.fillStyle = 'rgba(201,154,30,.22)'; g.beginPath(); g.ellipse(m.x, m.y, Math.max(.6, w), m.r, 0, 0, 6.283); g.fill(); g.strokeStyle = 'rgba(201,154,30,.3)'; g.stroke(); } }
    function frame(t) { requestAnimationFrame(frame); if (document.hidden || !startEl.hidden || t - last < 33) return; const dt = Math.min(.1, (t - last) / 1000); last = t; draw(dt); }
    addEventListener('resize', () => { size(); draw(0); }); draw(0); if (!still) requestAnimationFrame(frame);
  })();

  /* ---------- boot ---------- */
  $('#stagePick').innerHTML = CH.slice(0, 6).map(T => `<a href="#${T.hash}" style="${hue(T)}"><b>Ch ${T.n}</b><i>${esc(T.title)}</i></a>`).join('');
  $('#tabs').innerHTML = CH.map(T => `<a href="#${T.hash}" style="${hue(T)}" title="${esc(T.title)}">${T.i < 6 ? T.n : '✎'}</a>`).join('');
  addEventListener('hashchange', route); route();
  dispatchEvent(new Event('fresh-science-ready'));
  window.ECON = { LESSONS, BY, CH, loadQuestions };
})();
