/* EcBiz Economics: the study site. It reads the Economics app's own content (catalog, notes, explanations,
   key points, worked examples, diagrams, flashcards and the question bank) and shows it in the Quilio / Fresh
   Sociology layout. Practice, mock papers, the local AI marker, games and progress stay in the Economics app. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start');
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
  const DEEP_WORDS = 330; // about how long a Go deeper section is (lesson-deep.js, loaded later), so the reading time counts it
  catalog.forEach((c, ci) => {
    const T = { i: ci, n: ci < 6 ? String(ci + 1) : 'Skills', title: c.title, hash: 'c' + (ci + 1), groups: [], lessons: [] };
    c.groups.forEach(g => { const G = { title: g.title, lessons: [], code: ci < 6 ? `${ci + 1}.${T.groups.length + 1}` : '' }; T.groups.push(G);
      g.lessons.forEach(l => {
        const e = explanations[l.id] || [l.title], note = syllabusNotes[l.id], pts = pointsFor(l.id);
        const text = [...e.slice(1), ...(note ? note.paragraphs : []), ...pts.map(p => p.join(' ')), ...(workedNotes[l.id] || [])];
        const L = { id: 'l' + l.id, num: l.id, title: l.title, source: l.url || 'https://www.savemyexams.com/igcse/economics/cie/25/revision-notes/', group: g.title, topic: T, code: `${T.n === 'Skills' ? 'S' : T.n}.${T.lessons.length + 1}`,
          blurb: firstSentence(e[1] || ''), codes: note ? note.codes : [], mins: Math.max(3, Math.round((words(text) + DEEP_WORDS) / 190)), np: pts.length, nc: (flashcardDecks[l.id] || []).length };
        L.topics = [...new Set(L.codes.map(c => c.split('.').slice(0, 2).join('.')))];
        T.lessons.push(L); G.lessons.push(L); LESSONS.push(L); BY[L.id] = L;
      });
      // lessons are numbered inside their syllabus topic: 2.3, or 2.10a, 2.10b ... when a topic has several
      if (G.code) G.lessons.forEach((L, k) => { L.code = G.lessons.length > 1 ? G.code + 'abcdefghij'[k] : G.code; L.sub = G.code; });
    });
    CH.push(T);
  });
  const TOP = {}; CH.forEach(T => TOP[T.hash] = T);

  /* ---------- key terms in the notes ---------- */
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
      if (re.test(html) && !new RegExp(`<button[^>]*>[^<]*${reEsc(g.term)}`, 'i').test(html)) { html = html.replace(re, (m, a, b) => `${a}<button type="button" class="kt" data-gl="${i}" aria-expanded="false">${b}</button>`); used.add(k); }
    }
    return html;
  }
  let pop = null, termButton = null, termCloseTimer;
  function showTerm(btn) {
    clearTimeout(termCloseTimer);
    if (termButton === btn) return;
    closeTerm(); const g = GLOSS[+btn.dataset.gl]; if (!g) return;
    termButton = btn;
    pop = document.createElement('div'); pop.className = 'kt-pop panel'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', g.term);
    pop.id = 'econ-term-popover';
    btn.setAttribute('aria-expanded', 'true');
    btn.setAttribute('aria-controls', pop.id);
    btn.setAttribute('aria-describedby', 'econ-term-definition');
    pop.innerHTML = `<b>${esc(g.term)}</b><p id="econ-term-definition">${esc(g.def)}</p>${g.L ? `<p class="kt-tip"><span>Key point in</span><a href="#${g.L.id}">Chapter ${g.L.topic.n} · ${esc(g.L.title)}</a></p>` : ''}<button type="button" class="kt-x" aria-label="Close definition">×</button>`;
    document.body.append(pop); const r = btn.getBoundingClientRect(), pw = Math.min(340, innerWidth - 24); pop.style.width = pw + 'px';
    pop.style.left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2)) + 'px'; const below = r.bottom + 8 + pop.offsetHeight < innerHeight; pop.style.top = (below ? r.bottom + 8 : Math.max(8, r.top - pop.offsetHeight - 8)) + scrollY + 'px';
  }
  function closeTerm() {
    clearTimeout(termCloseTimer);
    if (!pop) return;
    termButton.setAttribute('aria-expanded', 'false');
    termButton.removeAttribute('aria-controls');
    termButton.removeAttribute('aria-describedby');
    pop.remove();
    pop = termButton = null;
  }
  const insideTerm = node => node instanceof Node && (termButton?.contains(node) || pop?.contains(node));
  function scheduleTermClose(next) {
    if (!pop || insideTerm(next)) return;
    clearTimeout(termCloseTimer);
    termCloseTimer = setTimeout(closeTerm, 160);
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    if (pop?.contains(e.target)) { clearTimeout(termCloseTimer); return; }
    const term = e.target.closest('[data-gl]');
    if (term) showTerm(term);
  });
  document.addEventListener('pointerout', e => {
    if ((e.pointerType === 'mouse' || e.pointerType === 'pen') && insideTerm(e.target) &&
        !termButton.matches(':focus-visible') && !pop.contains(document.activeElement)) scheduleTermClose(e.relatedTarget);
  });
  document.addEventListener('focusin', e => {
    const term = e.target.closest('[data-gl]:focus-visible');
    if (term) showTerm(term);
    if (insideTerm(e.target)) clearTimeout(termCloseTimer);
  });
  document.addEventListener('focusout', e => {
    if (insideTerm(e.target) && !termButton.matches(':hover') && !pop.matches(':hover')) scheduleTermClose(e.relatedTarget);
  });
  document.addEventListener('click', e => {
    const term = e.target.closest('[data-gl]');
    if (term) {
      showTerm(term);
      if (e.detail === 0) pop?.querySelector('a, button').focus();
      return;
    }
    if (pop && (!pop.contains(e.target) || e.target.closest('.kt-x, .kt-pop a'))) {
      if (e.target.closest('.kt-x') && pop.contains(document.activeElement)) termButton.focus();
      closeTerm();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && pop) {
      if (pop.contains(document.activeElement)) termButton.focus();
      closeTerm();
    }
  });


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
  const loadPaper1 = () => loadQuestionScript('paper1-bank.js?v=2027-rebuild-1');
  let previousMCQs = new Map();
  const archivedQuestion = id => previousMCQs.get(id);
  const archiveFor = ids => Array.from(ids, archivedQuestion).filter(Boolean);
  let qbank;
  function loadQuestions() {
    if (!qbank) {
      qbank = (async () => {
        for (const file of ['study.js?v=20261106-credit-points', 'practice-2027.js?v=study-improvements', 'exam-practice.js?v=calculation-marking-1', 'structured-practice.js?v=1']) {
          await loadQuestionScript(file);
        }
        await loadPaper1();
        const merged = [...questions, ...examPracticeQuestions];
        previousMCQs = new Map(merged.filter(question => question.options).map(question => [question.id, question]));
        const written = merged.filter(question => !question.options);
        questions.length = 0;
        questions.push(...EconPaper1.build().practice, ...written);
        return questions;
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
  let mk = null, mkTimer = 0, mkHold = 0, mkSeen = null, mkOn = false;
  function mkLabel(id, o) {
    $('#mkName').innerHTML = `<b>${esc(o.label)}</b>`;
    const lesson = BY[{ equilibrium: 'l2880', demand: 'l2875', supply: 'l2877', ceiling: 'l2888', flow: 'l2922', trade: 'l2944' }[id]];
    $('#mkSay').textContent = lesson?.blurb || '';
    $('#mkKey').innerHTML = o.key.map(k => `<span><i style="background:${k[1]}"></i>${esc(k[0])}</span>`).join('');
    $$('#mkChips button').forEach(b => b.classList.toggle('is-on', b.dataset.v === id));
  }
  function mkCycle() { clearTimeout(mkTimer); if (!mk || mk.reduce) return; mkTimer = setTimeout(() => { if (startEl.hidden || (mkSeen && !mkOn)) return; if (Date.now() > mkHold) mk.next(); mkCycle(); }, 10000); }
  function startShow() {
    document.title = 'EcBiz Economics';
    startEl.hidden = false; view.hidden = true; view.innerHTML = ''; homeMore();
    if (!mk) {
      mk = new Market.View($('#market'), { onChange: mkLabel });
      $('#mkChips').innerHTML = Market.ORDER.map(k => `<button type="button" data-v="${k}">${esc(Market.IDEAS[k].label)}</button>`).join('');
      $('#mkChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; mkHold = Date.now() + 40000; mk.set(b.dataset.v); });
      mk.set('equilibrium', true);
    }
    if (!mkSeen && window.IntersectionObserver) { mkSeen = new IntersectionObserver(es => { mkOn = es[es.length - 1].isIntersecting; if (mkOn && !startEl.hidden) { mk.start(); mkCycle(); } else mk.stop(); }); mkSeen.observe($('#market')); }
    else if (mkOn || !mkSeen) { mk.start(); mkCycle(); }
  }
  function startHide() { startEl.hidden = true; view.hidden = false; if (mk) mk.stop(); clearTimeout(mkTimer); }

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
      box.innerHTML = `<p class="hm-q-from">Chapter ${q.c + 1} · ${esc(q.topicName || q.chapter)}</p><p class="hm-q-text">${esc(q.q)}</p>${EconPractice.sourceHtml(q)}${EconPaper1View.stimulus(q)}${EconPaper1View.buttons(q, 'data-hmo')}<div class="fb" hidden></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; }
  }
  let hmW = [];
  async function hmWritten() { const box = $('#hmPractice'); if (!box) return; try { const Q = WRITTEN(await loadQuestions()); hmW = Q; const pool = Q.filter(q => q.marks <= 4), q = pool[Math.random() * pool.length | 0]; box.innerHTML = EconPractice.cardHtml(q); if (!box.dataset.wired) { box.dataset.wired = 1; EconPractice.wire(box, id => hmW.find(x => x.id === id), writtenDone); } } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; } }
  function hmTerm() {
    const all = LESSONS.flatMap(L => pointsFor(L.num).map(p => [p, L])); const [p, L] = all[Math.random() * all.length | 0];
    $('#hmTerm').innerHTML = `<div class="hm-term"><span class="term-badge" aria-hidden="true">${ico(ICON[L.topic.i])}</span><div><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p><p style="margin-top:8px"><a href="#${L.id}">Chapter ${L.topic.n} · ${esc(L.title)} ${ARROW}</a></p></div></div>`;
  }
  function homeMore() {
    if (homeBuilt) return;
    homeBuilt = true;
    const host = $('#homeMore');
    host.innerHTML = `
      <section class="hm-sec hm-practice"><header><h2>Written practice</h2></header>
        <div id="hmPractice"><p class="def-wait">Finding a question…</p></div><div class="hm-row"><a class="btn small" href="#practice">All practice questions ${ARROW}</a><button type="button" class="chip" data-hm="w">Another question</button></div></section>
      <section class="hm-sec"><header><h2>Diagrams</h2></header>
        <div class="seg" id="hmLabTabs" role="group" aria-label="Choose a diagram">${featuredDiagrams.map(L => `<button type="button" data-lab="${L.id}">${esc(L.title)}</button>`).join('')}</div>
        <div id="hmFig" class="notes"></div><p class="hm-note" id="hmFigLink"></p><div class="hm-row"><a class="chip" href="#models">Browse diagrams ${ARROW}</a></div></section>
      <section class="hm-sec"><header><h2>Worked examples</h2></header>
        <div class="seg" id="hmExampleTabs" role="group" aria-label="Choose a worked example">${featuredExamples.map(L => `<button type="button" data-example="${L.id}">${esc(L.title)}</button>`).join('')}</div>
        <div id="hmExample"></div><p class="hm-note" id="hmExampleLink"></p><div class="hm-row"><a class="chip" href="#films">Browse worked examples ${ARROW}</a></div></section>
      <section class="hm-sec hm-two">
        <div class="hm-card panel"><header><h2>Multiple choice</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button><a class="chip" href="#quiz">Quick quiz</a></div></div>
        <div class="hm-card panel"><header><h2>Key term</h2></header><div id="hmTerm"></div><div class="hm-row"><button type="button" class="chip" data-hm="t">Another term</button><a class="chip" href="#terms">All key terms</a></div></div>
      </section>
      <footer class="hm-foot"><a href="#tool/sources">Sources &amp; coverage</a><a href="../../privacy.html">Privacy notice</a></footer>`;
    host.addEventListener('click', e => {
      const lab = e.target.closest('[data-lab]'); if (lab) { homeDiagram(BY[lab.dataset.lab]); return; }
      const example = e.target.closest('[data-example]'); if (example) { homeExample(BY[example.dataset.example]); return; }
      const hm = e.target.closest('[data-hm]'); if (hm) { if (hm.dataset.hm === 'q') hmQuestion(); else if (hm.dataset.hm === 'w') hmWritten(); else hmTerm(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) { const q = hmQ, pick = +o.dataset.hmo, ok = pick === q.answer; EconPractice.saveAttempt(q.id, String(pick), Number(ok)); $$('#hmQ [data-hmo]').forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); }); const fb = $('#hmQ .fb'); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why || '')}`; if (ok) points(3, 'Correct quiz answer', 'question:' + q.id); }
    });
    $('#hmPractice').insertAdjacentHTML('beforebegin', markingSettingsHtml());
    mountMarkingSettings($('.hm-practice .marking-settings'));
    hmWritten();
    homeDiagram(featuredDiagrams[0]);
    homeExample(featuredExamples[0]);
    hmQuestion();
    hmTerm();
  }

  /* ---------- views ---------- */
  const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb">${parts.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`;
  const hue = T => `--hue:var(--ch${T.i});--sky:var(--sky${T.i});--gnd:var(--gnd${T.i})`;
  // the coloured band at the top of a page: its title on the left and a drawing (look-art.js) standing on the ground at the right
  const band = (pic, inner, style = '') => `<div class="lk-band" data-pic="${pic}" style="${style}"><div class="lk-band-in">${inner}</div>${EconArt.pic(pic)}</div>`;
  function vBoard() {
    document.title = 'Lessons · EcBiz Economics';
    const last = BY[store.get('econ.last', '')];
    view.innerHTML = `<div class="page">${band('harbour', '<header class="page-head"><h1>Lessons</h1></header>')}
      ${last ? `<div class="resume panel"><div><span class="kicker">Continue studying</span><b>${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Resume ${ARROW}</a></div>` : ''}
      <nav class="chap-grid" aria-label="Chapters">${CH.map(T => {
        const completed = T.lessons.filter(L => done.has(L.id)).length;
        const total = T.lessons.length;
        return `<a class="chap panel" href="#${T.hash}" style="${hue(T)}"><div class="lk-scene">${EconArt.pic(EconArt.CHAPTER[T.i])}</div><div class="chap-head"><span>${T.i < 6 ? `<small>Chapter ${T.n}</small>` : ''}<b>${esc(T.title)}</b></span></div>
          <div class="chapter-meta"><span>${plural(total, 'lesson')}</span><span>${completed} complete</span></div>
          <div class="meter" aria-hidden="true"><i style="--v:${Math.round(completed / total * 100)}%"></i></div></a>`;
      }).join('')}</nav></div>`;
  }
  function vChapter(T) {
    document.title = `${T.title} · EcBiz Economics`; const i = CH.indexOf(T), prev = CH[i - 1], next = CH[i + 1];
    view.innerHTML = `<div class="page" style="${hue(T)}">${band(EconArt.CHAPTER[T.i], `${crumbs([['#economics', 'Lessons'], ['', T.i < 6 ? 'Chapter ' + T.n : 'Exam skills']])}
      <header class="page-head"><p class="kicker">${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</p><h1>${esc(T.title)}</h1></header>`)}
      ${T.groups.map(G => `<section class="topic panel"><div class="topic-no"><b>${T.n === 'Skills' ? '✎' : T.n}</b>${ico(ICON[T.i])}</div><div class="topic-main"><h2>${G.code ? `<span class="topic-code">${G.code}</span>` : ''}${esc(G.title)}<small>${plural(G.lessons.length, 'lesson')}</small></h2><div class="cards">${G.lessons.map(L => `<a class="lcard panel" href="#${L.id}"><div class="lcard-top"><b>${L.code}</b>${done.has(L.id) ? `<span class="tick is-done">${TICK}</span>` : L.hasDiagram ? '<span class="live-dot">Diagram</span>' : ''}</div><h3>${esc(L.title)}</h3><p>${esc(L.blurb)}</p><div class="lcard-foot"><span>${L.mins} min read</span><span>${plural(L.np, 'key point')}</span><span>${plural(L.nc, 'card')}</span></div></a>`).join('')}</div></div></section>`).join('')}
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
  function mcqHtml(qs) { return qs.map((q, i) => `<div class="q" data-qid="${esc(q.id)}"><div class="q-top"><p>${esc(q.q)}</p><i>1 mark</i></div>${EconPractice.sourceHtml(q)}${EconPaper1View.stimulus(q)}${EconPaper1View.buttons(q, 'data-o')}<div class="fb" hidden></div></div>`).join(''); }
  function vLesson(L) {
    const T = L.topic, k = LESSONS.indexOf(L), prev = LESSONS[k - 1], next = LESSONS[k + 1], id = L.num; store.set('econ.last', L.id);
    document.title = `${L.title} · EcBiz Economics`;
    const e = explanations[id] || [L.title], note = syllabusNotes[id], pts = pointsFor(id), worked = workedNotes[id], cards = flashcardDecks[id] || [];
    const model = EconLessonModels.get(id);
    const [figA, figB] = figures(id);
    const secs = [e[0], note && note.title, model && 'Interactive diagram', pts.length && 'Key points', worked && worked[0]].filter(Boolean);
    let n = 0; const H = t => `<h2 id="sec-${++n}" data-secno="${n}"><i>${n}</i><span>${esc(t)}</span></h2>`;
    const isDone = done.has(L.id), used = new Set();
    view.innerHTML = `<div class="lk-lesson" style="${hue(T)}">${band(EconArt.CHAPTER[T.i], `${crumbs([['#economics', 'Lessons'], ['#' + T.hash, T.title], ['', L.code]])}
      <header class="lect-head"><div class="lect-tags"><span class="tag">${L.sub ? 'Syllabus 0455 · ' + L.sub : 'Exam skills ' + L.code}</span>${L.codes.map(c => `<span class="code-chip">${esc(c)}</span>`).join('')}<span>${L.mins} min read</span><span>${plural(L.nc, 'flashcard')}</span>${L.hasDiagram ? '<span class="live-dot">Diagram</span>' : ''}</div><h1>${esc(L.title)}</h1></header>`)}<div class="lecture"><aside class="rail side" aria-label="Lessons in this chapter"><div class="rail-box panel"><h4>${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</h4>${T.lessons.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Chapter overview</a><a href="#economics" style="grid-template-columns:1fr">All chapters</a></div></aside>
      <article class="sheet"><div class="lk-open"><div class="first-look"><span class="lbl">First look</span>${esc(e[1] || L.blurb)}</div>
      <section class="econ-lesson-video" aria-label="Lesson video" data-lesson-video></section>
      <div class="sec-chips" role="group" aria-label="Jump to a section">${secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(s)}</button>`).join('')}</div></div>
      <div class="notes">
        ${H(e[0])}${e.slice(2).map(p => `<p>${rich(p, L, used)}</p>`).join('')}${figA}
        ${note ? `${H(note.title)}<p class="sub-codes">Cambridge 0455 · ${note.codes.map(esc).join(' · ')}</p>${note.paragraphs.map(p => `<p>${rich(p, L, used)}</p>`).join('')}${figB}` : figB}
        ${model ? H('Interactive diagram') + '<section class="econ-model" data-lesson-model aria-label="Interactive diagram"></section>' : ''}
        ${pts.length ? `${H('Key points')}<div class="kp-grid">${pts.map(p => `<div class="kp"><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div>`).join('')}</div>` : ''}
        ${worked ? `${H(worked[0])}<div class="call exam"><span class="lbl">Worked example</span>${rich(worked[1], L, used)}</div>` : ''}
      </div>
      ${cards.length ? `<section class="block" id="lesson-flashcards"><h2>Flashcards</h2><p class="sub">Say the answer out loud, then flip the card.</p>${deckHtml(cards)}</section>` : ''}
      <section class="block"><h2>Check yourself</h2><p class="sub">Recall the main ideas, then try exam-style questions.</p>${EconLessonChecks.recall(pts, esc)}<h3>Multiple choice</h3><div class="quiz" id="lessonQuiz"><p class="def-wait">Loading questions…</p></div><div class="hm-row"><button type="button" class="chip" data-more disabled>More practice questions</button><a class="chip" href="#practice">Practice, marked by local AI ${ARROW}</a></div></section>
      <section class="block" id="lessonWrittenBlock"><h2>Exam practice</h2><p class="sub">Written exam questions for this part of the syllabus. Answer here and the local AI marks it against the Cambridge mark scheme.</p><div id="lessonWritten"><p class="def-wait">Loading questions…</p></div></section>
      <div class="done-row"><p>${isDone ? 'Lesson complete' : ''}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <p class="hm-note"><a href="${esc(L.source)}">Source lesson on Save My Exams</a></p>
      <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel"><h4>In this lesson</h4>${secs.map((s, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${esc(s)}</span></a>`).join('')}</div></aside></div></div>`;
    const lessonView = CUR = { L, qs: [], page: 0 };
    cleanups.push(EconLessonVideo.mount($('[data-lesson-video]', view), L));
    if (model) cleanups.push(EconLessonModelPlayer.mount($('[data-lesson-model]', view), model));
    deckWire(view, cards);
    wireDiagrams(view);
    loadLessonPractice(lessonView, pts);
    mountDeep(lessonView);
    if (window.IntersectionObserver) { const links = $$('.rail.toc a'), io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === en.target.dataset.secno)); }), { rootMargin: '-80px 0px -70% 0px' }); $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect()); }
  }
  /* Go deeper (lesson-deep.js, loaded with the first lesson that has one): a fuller explanation, a diagram,
     a worked example, common mistakes as Not this / Write this, and an exam tip, added as the notes' last section. */
  function deepHtml(d, n) {
    const fig = f => f ? window.econDeepFigure(f) : '';
    const chain = c => c ? `<section class="deep-chain"><h3 class="deep-h">Chain of reasoning</h3><p><b>${esc(c[0])}</b></p><ol>${c[1].map(t => `<li>${esc(t)}</li>`).join('')}</ol></section>` : '';
    const table = t => t ? `<div class="deep-table"><table class="syllabus-table"><thead><tr>${t[0].map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    return `<h2 id="sec-${n}" data-secno="${n}"><i>${n}</i><span>Go deeper</span></h2><div class="deep">${d.steps.map(p => `<p>${esc(p)}</p>`).join('')}${chain(d.chain)}${fig(d.fig)}${fig(d.fig2)}${table(d.table)}
      ${d.ex ? `<div class="call exam"><span class="lbl">Worked example · ${esc(d.ex[0])}</span>${esc(d.ex[1])}</div>` : ''}
      ${d.not && d.not.length ? `<h3 class="deep-h">Common mistakes</h3><div class="deep-nw">${d.not.map(([no, yes]) => `<div class="nw"><p class="nw-no"><b>Not this</b>${esc(no)}</p><p class="nw-yes"><b>Write this</b>${esc(yes)}</p></div>`).join('')}</div>` : ''}
      ${d.tip ? `<div class="call deep-tip"><span class="lbl">Exam tip</span>${esc(d.tip)}</div>` : ''}</div>`;
  }
  function mountDeep(lessonView) {
    const show = () => {
      if (CUR !== lessonView || !window.lessonDeep) return;
      const d = window.lessonDeep[lessonView.L.num], notes = $('.notes', view);
      if (!d || !notes || $('.deep', notes)) return;
      const n = notes.querySelectorAll('h2[data-secno]').length + 1;
      // a page opened at its flashcards (#l2881/cards), or already read past the notes, stays where it is
      const after = $('#lesson-flashcards'), was = after ? after.getBoundingClientRect().top : innerHeight;
      notes.insertAdjacentHTML('beforeend', deepHtml(d, n));
      if (was < innerHeight / 2) window.scrollBy({ top: after.getBoundingClientRect().top - was, behavior: 'instant' });
      const chips = $('.sec-chips', view); if (chips) chips.insertAdjacentHTML('beforeend', `<button type="button" class="chip" data-sec="${n}">${n}. Go deeper</button>`);
      const toc = $('.rail.toc .rail-box', view); if (toc) toc.insertAdjacentHTML('beforeend', `<a href="#${lessonView.L.id}" data-sec="${n}"><span>${n}. Go deeper</span></a>`);
    };
    if (window.lessonDeep) show(); else loadQuestionScript('lesson-deep.js?v=3').then(show, () => { });
  }
  function loadLessonPractice(lessonView, points) {
    const { L } = lessonView;
    const quiz = $('#lessonQuiz');
    const written = $('#lessonWritten');
    quiz.innerHTML = '<p class="def-wait" role="status">Loading questions…</p>';
    written.innerHTML = '<p class="def-wait">Loading questions…</p>';
    loadQuestions().then(bank => {
      if (CUR !== lessonView) return;
      lessonView.qs = EconLessonChecks.order(seeded(lessonMcq(bank, L), L.num), points);
      moreQs();
      const pool = WRITTEN(bank);
      const related = pool.filter(q => L.topics.length ? L.topics.includes(q.topic) : q.c === L.topic.i);
      // one short, one 6-mark and one 8-mark question, each the closest to this lesson's own words
      const plain = s => String(s).toLowerCase().match(/[a-z]{4,}/g) || [];
      const own = new Set([L.title, ...points.map(p => p[0]), ...(syllabusNotes[L.num] ? [syllabusNotes[L.num].title] : [])].flatMap(plain).filter(w => !/^(what|which|with|when|from|that|does|have|and|causes|consequences|effects|policies|used|types|between|different|measures|change|changes)$/.test(w)).map(w => w.slice(0, 6)));
      const fit = q => new Set(plain(q.q).map(w => w.slice(0, 6)).filter(w => own.has(w))).size;
      const best = marks => seeded(related.filter(q => marks.includes(q.marks)), L.num).sort((a, b) => fit(b) - fit(a))[0];
      const pick = [best([2]) || best([4]), best([6]), best([8])].filter(Boolean);
      if (!pick.length) {
        $('#lessonWrittenBlock').hidden = true;
        return;
      }
      written.innerHTML = markingSettingsHtml() + pick.map(q => EconPractice.cardHtml(q)).join('') +
        `<div class="hm-row"><a class="chip" href="#practice" data-prtopic="${esc(pick[0].topic)}" data-prch="${L.topic.i}">All ${related.length} written questions on this topic ${ARROW}</a></div>`;
      cleanups.push(mountMarkingSettings($('.marking-settings', written)));
      EconPractice.wire(written, id => pool.find(q => q.id === id), writtenDone);
    }, () => {
      if (CUR !== lessonView) return;
      quiz.innerHTML = '<p role="alert">The questions did not load.</p><button type="button" class="chip">Try again</button>';
      written.innerHTML = '<p class="def-wait">Use Try again in Check yourself to reload the practice questions.</p>';
      quiz.querySelector('button').onclick = () => loadLessonPractice(lessonView, points);
    });
  }

  function moreQs() {
    if (!CUR) return;
    const box = $('#lessonQuiz');
    const more = $('[data-more]', view);
    const start = CUR.page * 5;
    const next = CUR.qs.slice(start, start + 5);
    if (CUR.page === 0) box.innerHTML = '';
    if (next.length) {
      box.insertAdjacentHTML('beforeend', mcqHtml(next));
      CUR.page++;
    } else if (CUR.page === 0) box.innerHTML = '<p class="def-wait">There are no multiple-choice questions for this lesson.</p>';
    more.disabled = CUR.page * 5 >= CUR.qs.length;
  }
  function answer(qEl, q, pick) {
    const ok = pick === q.answer; stats.c++; if (ok) stats.cr++; store.set('econ.stats', stats);
    $$('[data-o]', qEl).forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
    const fb = $('.fb', qEl); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(q.why || q.scheme || '')}`;
    EconPractice.saveAttempt(q.id, String(pick), Number(ok));
    if (ok) points(3, 'Correct quiz answer', 'question:' + q.id);
  }

  const markingSettingsHtml = () => '<details class="marking-settings" open><summary class="chip">Marking settings</summary>' +
    EconPractice.panelHtml() + '</details>';
  function mountMarkingSettings(settings) {
    const fit = () => { settings.open = !phoneLayout.matches; };
    fit();
    phoneLayout.addEventListener('change', fit);
    const unmount = EconPractice.mountPanel(settings);
    return () => { phoneLayout.removeEventListener('change', fit); unmount(); };
  }
  function writtenDone(q, r) { if (r && r.score > 0) points(5, 'Written answer marked', 'econ-written:' + q.id); }
  function vPractice([preset, value, markType, missedId] = []) {
    document.title = 'Exam practice · EcBiz Economics';
    const P = Object.assign({ mode: 'w', c: 0, topic: '', marks: 0 }, store.get('econ.pr', {}));
    let selectedId = preset === 'question' ? value : '';
    let savedOnly = preset === 'saved';
    const bookmarkKey = 'ecbiz-economics-practice-bookmarks';
    const bookmarks = () => new Set(store.get(bookmarkKey, []));
    const bookmarkLabel = saved => saved ? 'Saved' : 'Save for later';
    view.innerHTML = `<div class="page">${band('ledger', `${crumbs([['#economics', 'Lessons'], ['', 'Exam practice']])}<header class="page-head"><p class="kicker">Cambridge IGCSE Economics 0455</p><h1>Exam practice</h1><button type="button" class="chip" id="prBookmarks" aria-pressed="false">Saved questions</button></header>`)}
      ${markingSettingsHtml()}
      <p id="prBookmarkStatus" class="hm-note" role="status"></p>
      <div class="quiz-top pr-top"><span class="seg" id="prMode"><button type="button" data-v="w">Written · Paper 2</button><button type="button" data-v="m">Multiple choice · Paper 1</button></span><span class="quiz-score" id="prCount"></span></div>
      <div class="quiz-top" id="prFilters"><span class="seg" id="prCh">${CH.slice(0, 6).map(T => `<button type="button" data-v="${T.i}">Ch ${T.n}</button>`).join('')}</span><select id="prTopic" class="pr-select" aria-label="Topic"></select><span class="seg" id="prMarks"></span></div>
      <button type="button" class="chip" id="prClearQuestion" hidden>Show all questions on this topic</button>
      <div id="prList"><p class="def-wait">Loading the question bank…</p></div><div class="hm-row"><button type="button" class="chip" id="prMore" hidden>Show more</button><a class="chip" href="#tool/revision-test">Mock exams ${ARROW}</a></div></div>`;
    cleanups.push(mountMarkingSettings($('.marking-settings', view)));
    const questionList = $('#prList');
    function openBank() {
      questionList.innerHTML = '<p class="def-wait" role="status">Loading the question bank…</p>';
      loadQuestions().then(drawBank).catch(() => {
        if (!questionList.isConnected) return;
        questionList.innerHTML = '<p role="alert">The question bank did not load.</p><button class="btn small" type="button">Try again</button>';
        questionList.querySelector('button').onclick = openBank;
      });
    }
    function drawBank(Q) {
      if (!questionList.isConnected) return;
      const W = WRITTEN(Q), M = MCQ(Q); let list = [], page = 0;
      if (preset === 'mock-next') {
        const saved = EconPractice.saved();
        const attempt = store.get('ecbiz-revision-test', null);
        const used = new Set([missedId, ...(attempt?.ids ?? [])]);
        const candidates = (markType === '1' ? M : W).filter(q => q.topic === value && !used.has(q.id));
        const alternatives = (markType === '1' ? W : M).filter(q => q.topic === value && !used.has(q.id));
        const sameMarks = candidates.filter(q => q.marks === Number(markType));
        const pick = [sameMarks, candidates, alternatives].flatMap(pool =>
          [pool.find(q => !saved[q.id]?.answer), pool[0]]).find(Boolean);
        if (!pick) {
          questionList.innerHTML = '<p role="status">No other question is available for this topic.</p>';
          return;
        }
        selectedId = pick.id;
      }
      const match = selectedId ? Q.find(q => q.id === selectedId) ?? archivedQuestion(selectedId)
        : ['topic', 'followup'].includes(preset) ? Q.find(q => q.topic === value) : null;
      if (match) Object.assign(P, { c: match.c, topic: match.topic, marks: 0 });
      if (match && selectedId) P.mode = match.options ? 'm' : 'w';
      if (match && preset === 'followup') P.mode = 'm';
      if (!match && selectedId) selectedId = '';
      if (/^[0-5]$/.test(preset)) Object.assign(P, { c: Number(preset), topic: '', marks: 0 });
      if (preset === 'mcq' || preset === 'structured') Object.assign(P, { mode: preset === 'mcq' ? 'm' : 'w', topic: '', marks: 0 });
      const save = () => store.set('econ.pr', P);
      const topics = () => [...new Map((P.mode === 'w' ? W : M).filter(q => q.c === P.c).map(q => [q.topic, q.topicName || q.chapter])).entries()].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }));
      function draw() {
        $$('#prMode button').forEach(b => b.classList.toggle('is-on', b.dataset.v === P.mode)); $$('#prCh button').forEach(b => b.classList.toggle('is-on', +b.dataset.v === P.c));
        const ts = topics(); if (P.topic && !ts.some(t => t[0] === P.topic)) P.topic = '';
        $('#prTopic').innerHTML = `<option value="">All topics in Chapter ${P.c + 1}</option>` + ts.map(([t, n]) => `<option value="${esc(t)}"${t === P.topic ? ' selected' : ''}>${esc(t)} ${esc(n)}</option>`).join('');
        $('#prBookmarks').setAttribute('aria-pressed', String(savedOnly));
        $('#prFilters').hidden = savedOnly;
        $('#prMarks').hidden = savedOnly || P.mode !== 'w'; $('#prMarks').innerHTML = [[0, 'All marks'], [2, '2 marks'], [4, '4 marks'], [6, '6 marks'], [8, '8 marks']].map(([v, t]) => `<button type="button" data-v="${v}" class="${v === P.marks ? 'is-on' : ''}">${t}</button>`).join('');
        const bookmarked = bookmarks();
        const archived = savedOnly ? archiveFor(bookmarked) : selectedId ? archiveFor([selectedId]) : [];
        list = (P.mode === 'w' ? W : [...M, ...archived]).filter(q => savedOnly ? bookmarked.has(q.id) :
          q.c === P.c && (!P.topic || q.topic === P.topic) && (P.mode !== 'w' || !P.marks || q.marks === P.marks) && (!selectedId || q.id === selectedId));
        if (P.mode === 'w') list.sort((a, b) => a.topic.localeCompare(b.topic, undefined, { numeric: true }) || a.marks - b.marks);
        const saved = EconPractice.saved();
        if (preset === 'followup' && P.mode === 'm' && P.topic === value) {
          list.sort((a, b) => Number(!!saved[a.id]?.answer) - Number(!!saved[b.id]?.answer));
        }
        const doneW = W.filter(q => saved[q.id]?.answer).length;
        $('#prClearQuestion').hidden = !selectedId;
        $('#prCount').innerHTML = P.mode === 'w' ? `${list.length} questions · <b>${doneW}</b> of ${W.length} answered` : `${list.length} questions`;
        page = 0; $('#prList').innerHTML = ''; more(); save();
      }
      function more() {
        const slice = list.slice(page * 10, page * 10 + 10);
        const host = $('#prList');
        if (!page && !slice.length) {
          host.innerHTML = '<p class="def-wait">' + (savedOnly
            ? 'No saved questions for this paper. Switch papers or return to the question bank to save some.'
            : 'No questions match. Try another topic.') + '</p>';
        }
        const wrap = document.createElement('div');
        if (P.mode === 'm') wrap.className = 'quiz';
        wrap.innerHTML = P.mode === 'w' ? slice.map((q, k) => EconPractice.cardHtml(q, page * 10 + k + 1)).join('') : mcqHtml(slice);
        const saved = bookmarks();
        for (const card of $$('[data-wq], [data-qid]', wrap)) {
          const id = card.dataset.wq ?? card.dataset.qid;
          const active = saved.has(id);
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'chip pr-bookmark';
          button.dataset.bookmark = id;
          button.setAttribute('aria-pressed', String(active));
          button.textContent = bookmarkLabel(active);
          button.setAttribute('aria-label', 'Save question for later');
          (card.querySelector('.wq-row') ?? card).append(button);
        }
        host.append(wrap);
        page++;
        $('#prMore').hidden = page * 10 >= list.length;
      }
      $('#prBookmarks').onclick = () => { savedOnly = !savedOnly; selectedId = ''; draw(); };
      $('#prList').addEventListener('click', event => {
        const button = event.target.closest('[data-bookmark]');
        if (!button) return;
        const saved = bookmarks();
        const id = button.dataset.bookmark;
        const active = !saved.has(id);
        if (active) saved.add(id);
        else saved.delete(id);
        try {
          localStorage.setItem(bookmarkKey, JSON.stringify([...saved]));
        } catch {
          $('#prBookmarkStatus').textContent = 'This browser could not save the change.';
          return;
        }
        button.setAttribute('aria-pressed', String(active));
        button.textContent = bookmarkLabel(active);
        $('#prBookmarkStatus').textContent = active ? 'Question saved for later.' : 'Question removed from saved questions.';
        if (savedOnly) {
          draw();
          $('#prBookmarks').focus();
        }
      });
      $('#prClearQuestion').onclick = () => { selectedId = ''; draw(); };
      $('#prMode').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; selectedId = ''; P.mode = b.dataset.v; P.topic = ''; draw(); });
      $('#prCh').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; selectedId = ''; P.c = +b.dataset.v; P.topic = ''; draw(); });
      $('#prMarks').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; selectedId = ''; P.marks = +b.dataset.v; draw(); });
      $('#prTopic').addEventListener('change', e => { selectedId = ''; P.topic = e.target.value; draw(); });
      $('#prMore').addEventListener('click', more);
      EconPractice.wire($('#prList'), qid => W.find(x => x.id === qid), writtenDone);
      $('#prList').addEventListener('click', e => { const o = e.target.closest('[data-o]'), qEl = e.target.closest('.q'); if (!o || !qEl || o.disabled) return; const q = M.find(x => x.id === qEl.dataset.qid); if (q || archivedQuestion(qEl.dataset.qid)) answer(qEl, q ?? archivedQuestion(qEl.dataset.qid), +o.dataset.o); });
      draw();
    }
    openBank();
  }

  /* ---------- revision tools ---------- */
  const TOOLBOX = [
    ['Your progress', [['progress', 'My progress', 'Marks, saved answers, weak topics and mock history.', 1], ['revision-checklist', 'Syllabus checklist', 'Rate every syllabus point and see what to revise next.', 1], ['flashcard-review', 'Flashcard review', 'Spaced review of every deck with ratings.', 0]]],
    ['Revision tools', [['revision', 'Revision tools', 'All the revision tools in one place.', 1], ['revision-topics', 'Topic notes and quizzes', 'Read a summary, then answer questions on it.', 0], ['revision-review', 'Revise today', 'Review due cards, retry a mistake and check a weak topic.', 0], ['revision-diagrams', 'Diagram practice', 'Label axes, shift curves and mark the changes.', 1], ['revision-examples', 'Compare sample answers', 'See how written answers earn their marks.', 0]]],
    ['Exams', [['revision-test', 'Mock exams', 'Build a custom test or sit a full original mock.', 1], ['revision-drills', 'Paper 2 source drills', 'Practise using extracts and data in short written exercises.', 0], ['revision-papers', 'Past papers', 'Cambridge past papers and specimen materials.', 1], ['revision-history', 'Mock history', 'Review completed papers and scores.', 0], ['revision-corrections', 'Mock corrections', 'Review missed marks and redo answers.', 0], ['revision-mistakes', 'Mistakes log', 'Retry the questions you missed.', 0], ['revision-writing', 'Written-answer review', 'Get a mark and feedback for any answer you write.', 0]]],
    ['Reference', [['sources', 'Sources & coverage', 'Syllabus and sources used for the EcBiz material.', 0], ['syllabus', 'Syllabus coverage', 'Find lessons by syllabus requirement.', 0]]],
    ['Games', [['games', 'Economics games', 'Revision games, missions and a campaign.', 1]]],
  ];
  const toolInfo = rest => TOOLBOX.flatMap(g => g[1]).find(t => rest === t[0] || rest.startsWith(t[0] + '&') || rest.startsWith(t[0] + '/')) || null;
  function vTools() {
    document.title = 'Tools · EcBiz Economics';
    view.innerHTML = `<div class="page">${band('crane', `${crumbs([['#economics', 'Lessons'], ['', 'Tools']])}<header class="page-head"><h1>Tools</h1></header>`)}
      ${TOOLBOX.map(([g, ts]) => `<section class="tool-group"><h2>${esc(g)}</h2><div class="toolrow">${ts.map(t => `<a class="toolcard panel" href="#tool/${t[0]}"><span class="lk-scene">${EconArt.pic(EconArt.toolPic(t[0]))}</span><b>${esc(t[1])}</b><span>${esc(t[2])}</span></a>`).join('')}</div></section>`).join('')}</div>`;
  }
  function vTool(rest) {
    const [page] = rest.split('/');
    const title = toolInfo(rest)?.[1] || 'Revision tools';
    document.title = title + ' · EcBiz Economics';
    view.innerHTML = `<div class="page tool-page">${band(EconArt.toolPic(page), `${crumbs([['#tools', 'Tools'], ['', title]])}<header class="page-head"><h1>${esc(title)}</h1><p data-sub hidden></p></header>`)}
      <div class="native-tool">
        ${EconTools.usesMarker.has(page) ? markingSettingsHtml() : ''}
        <section data-tool-content aria-busy="true"><p class="def-wait" role="status">Loading ${esc(title.toLowerCase())}…</p></section>
      </div></div>`;
    const host = $('[data-tool-content]', view);
    cleanups.push(EconArt.mirror(host, $('.lk-band', view)));
    const settings = $('.marking-settings', view);
    if (settings) cleanups.push(mountMarkingSettings(settings));
    function open() {
      host.setAttribute('aria-busy', 'true');
      EconTools.mount(host, rest, loadQuestions).then(() => {
        host.removeAttribute('aria-busy');
      }).catch(error => {
        if (!host.isConnected) return;
        console.error('Could not open Economics tool', rest, error);
        host.removeAttribute('aria-busy');
        host.innerHTML = '<p role="alert">This tool could not load.</p><button class="btn small" type="button">Try again</button>';
        host.querySelector('button').onclick = open;
      });
    }
    open();
  }
  function vDiagrams() {
    document.title = 'Diagrams · EcBiz Economics';
    const live = window.Models ? Models.all() : [];
    const chName = T => T.i < 6 ? 'Chapter ' + T.n : 'Exam skills';
    const groups = CH.map(T => ({ T, list: DIAGRAMS.filter(L => L.topic.i === T.i) })).filter(G => G.list.length);
    view.innerHTML = `<div class="page dg-page">${band('easel', `${crumbs([['#economics', 'Lessons'], ['', 'Diagrams']])}<header class="page-head"><p class="kicker">See it, move it, draw it</p><h1>Diagrams</h1><p>Play with a live model first, then learn the exam diagrams chapter by chapter.</p><a class="chip" href="#tool/revision-diagrams">Diagram practice ${ARROW}</a></header>`)}
      ${live.length ? `<section class="dg-live panel" aria-labelledby="dgLiveH"><div class="dg-live-head"><div><span class="kicker">Live simulations</span><h2 id="dgLiveH">Move the market yourself</h2></div><div class="dg-tabs" role="group" aria-label="Choose a simulation">${live.map((m, i) => `<button type="button" class="chip${i ? '' : ' is-on'}" data-sim="${m.name}">${esc(m.title)}</button>`).join('')}</div></div><div class="dg-stage" id="dgStage"></div><p class="dg-used" id="dgUsed"></p></section>` : ''}
      <section class="dg-drawn" aria-labelledby="dgDrawnH"><header class="dg-head"><span class="kicker">Exam diagrams</span><h2 id="dgDrawnH">${DIAGRAMS.length} diagrams to know</h2><nav class="lm-pick" aria-label="Jump to a chapter"><div class="lm-list">${groups.map(({ T }) => `<button type="button" class="chip" data-jump="dg-ch-${T.i}">${chName(T)}</button>`).join('')}</div></nav></header>
      ${groups.map(({ T, list }) => `<section class="dg-chapter" id="dg-ch-${T.i}" style="${hue(T)}"><h3 class="dg-ch-title"><small>${chName(T)}</small>${esc(T.title)}</h3><div class="dg-grid">${list.map(L => `<article class="sim-item notes dg-card panel" id="diagram-${L.id}"><h2>${esc(L.title)}</h2>${figures(L.num, 'gallery').join('')}<p class="hm-note"><a href="#${L.id}">Open lesson ${ARROW}</a></p></article>`).join('')}</div></section>`).join('')}
      </section></div>`;
    wireDiagrams(view);
    if (!live.length) return;
    const stage = $('#dgStage'), used = $('#dgUsed');
    const show = name => {
      Models.clear();
      stage.innerHTML = '<div></div>';
      Models.mount(name, stage.firstChild);
      const m = live.find(x => x.name === name), ls = m.lectures.map(id => BY[id]).filter(Boolean).slice(0, 3);
      used.innerHTML = ls.length ? `<span>In the lessons:</span> ${ls.map(L => `<a href="#${L.id}">${esc(L.title)}</a>`).join('')}` : '';
      $$('[data-sim]', view).forEach(b => b.classList.toggle('is-on', b.dataset.sim === name));
    };
    $('.dg-tabs', view).addEventListener('click', e => { const b = e.target.closest('[data-sim]'); if (b) show(b.dataset.sim); });
    show(live[0].name);
    cleanups.push(() => Models.clear());
  }
  function vExamples() {
    document.title = 'Worked examples · EcBiz Economics';
    view.innerHTML = `<div class="page">${band('calculator', `${crumbs([['#economics', 'Lessons'], ['', 'Worked examples']])}<header class="page-head"><h1>Worked examples</h1><a class="chip" href="#tool/revision-examples">Compare marked answers ${ARROW}</a></header>`)}<div class="films-grid">${EXAMPLES.map(L => `<div>${exampleHtml(L)}<p class="hm-note"><a href="#${L.id}">${esc(L.title)}</a></p></div>`).join('')}</div></div>`;
  }
  function vTerms() {
    document.title = 'Key terms · EcBiz Economics';
    const rows = LESSONS.flatMap(L => pointsFor(L.num).map(p => [p[0], p[1], L])).concat((typeof supplementaryGlossary !== 'undefined' ? supplementaryGlossary : []).map(p => [p[0], p[1], null])).sort((a, b) => a[0].localeCompare(b[0]));
    view.innerHTML = `<div class="page">${band('letters', `${crumbs([['#economics', 'Lessons'], ['', 'Key terms']])}<header class="page-head"><h1>Key terms</h1></header>`)}<div class="filterbar"><input id="tmFilter" type="search" placeholder="Filter terms" aria-label="Filter key terms" autocomplete="off"><span class="hm-note" id="tmCount"></span></div><div class="def-list">${rows.map(r => `<a class="def-item panel" href="${r[2] ? '#' + r[2].id : '#terms'}" data-t="${esc((r[0] + ' ' + r[1]).toLowerCase())}"><b>${esc(r[0])}</b><span>${esc(r[1])}</span><i>${r[2] ? 'Chapter ' + r[2].topic.n + ' · ' + esc(r[2].title) : 'Glossary'}</i></a>`).join('')}</div></div>`;
    const f = $('#tmFilter'), apply = () => { const q = f.value.trim().toLowerCase(); let n = 0; $$('.def-item', view).forEach(a => { a.hidden = !!q && !a.dataset.t.includes(q); if (!a.hidden) n++; }); $('#tmCount').textContent = `${n} terms`; }; f.addEventListener('input', apply); apply();
  }
  function cardList() {
    const seen = new Set(), out = [];
    CH.forEach(T => T.lessons.forEach(L => (flashcardDecks[L.num] || []).forEach(([f, b]) => { const id = FreshCards.cardId(f + '|' + b); if (seen.has(id)) return; seen.add(id); out.push({ id, front: f, back: b, deck: 'c' + T.i, where: (T.i < 6 ? 'Ch ' + T.n : 'Skills') + ' · ' + L.title, link: '#' + L.id }); })));
    return out;
  }
  function vCards() {
    document.title = 'Flashcards · EcBiz Economics';
    cleanups.push(FreshCards.mount(view, { storeKey: 'econ.cards', kicker: 'Cambridge IGCSE Economics 0455', crumbs: crumbs([['#economics', 'Lessons'], ['', 'Flashcards']]), cards: cardList(),
      decks: CH.map(T => ({ key: 'c' + T.i, label: T.title, short: T.i < 6 ? 'Chapter ' + T.n : 'Exam skills', hue: `var(--ch${T.i})` })),
      onRecall: (c, before) => { if (before === 'new') points(1, 'Flashcard recalled', 'econ-card:' + c.id); } }));
    cleanups.push(EconArt.frame(view, 'notes'));
  }
  function vQuiz() {
    document.title = 'Quick quiz · EcBiz Economics'; let ch = store.get('econ.qz', -1);
    view.innerHTML = `<div class="page">${band('containers', `${crumbs([['#economics', 'Lessons'], ['', 'Quick quiz']])}<header class="page-head"><h1>Quick quiz</h1><p>Ten multiple-choice questions from the Economics question bank.</p></header>`)}<div class="quiz-top"><span class="seg" id="qzCh"><button type="button" data-v="-1" class="${ch === -1 ? 'is-on' : ''}">All</button>${CH.slice(0, 6).map(T => `<button type="button" data-v="${T.i}" class="${T.i === ch ? 'is-on' : ''}">Ch ${T.n}</button>`).join('')}</span><button type="button" class="chip" id="qzNew">New quiz</button><span class="quiz-score" id="qzScore"></span></div><div class="quiz panel" style="padding:18px" id="qzBox"><p class="def-wait">Choosing questions…</p></div></div>`;
    const box = $('#qzBox');
    const score = $('#qzScore');
    let Q = [], right = 0, n = 0, request = 0;
    const make = () => {
      const id = ++request;
      const chapter = ch;
      box.innerHTML = '<p class="def-wait" role="status">Choosing questions…</p>';
      score.textContent = '';
      return loadQuestions().then(all => {
        if (!box.isConnected || id !== request) return;
        const pool = MCQ(all).filter(q => chapter < 0 || q.c === chapter);
        Q = seeded(pool, Date.now() % 100000).slice(0, 10);
        right = n = 0;
        box.innerHTML = Q.length ? mcqHtml(Q) : '<p class="def-wait">No questions are available for this chapter.</p>';
      }, () => {
        if (!box.isConnected || id !== request) return;
        box.innerHTML = '<p role="alert">The questions did not load.</p><button type="button" class="chip">Try again</button>';
        box.querySelector('button').onclick = make;
      });
    };
    $('#qzCh').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ch = +b.dataset.v; store.set('econ.qz', ch); $$('#qzCh button').forEach(x => x.classList.toggle('is-on', x === b)); make(); });
    $('#qzNew').addEventListener('click', make);
    box.addEventListener('click', e => { const o = e.target.closest('[data-o]'), qEl = e.target.closest('.q'); if (!o || !qEl || o.disabled) return; const q = Q.find(x => x.id === qEl.dataset.qid); const ok = +o.dataset.o === q.answer; answer(qEl, q, +o.dataset.o); n++; if (ok) right++; score.innerHTML = `<b>${right}</b> / ${n}${n === Q.length ? ` · ${Math.round(right / n * 100)}%` : ''}`; });
    make();
  }
  function vRecord() {
    document.title = 'My progress · EcBiz Economics';
    view.innerHTML = `<div class="page">${band('coins', `${crumbs([['#economics', 'Lessons'], ['', 'Your record']])}<header class="page-head"><h1>My progress</h1><a class="chip" href="#tool/progress">Marks and mock results ${ARROW}</a></header>`)}<div class="rec-grid">${CH.map(T => { const d = T.lessons.filter(L => done.has(L.id)).length; return `<a class="rec-card panel" href="#${T.hash}" style="${hue(T)}"><span class="kicker">${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</span><b>${d} / ${T.lessons.length}</b><span>lessons done</span><div class="meter"><i style="--v:${Math.round(d / T.lessons.length * 100)}%"></i></div></a>`; }).join('')}<div class="rec-card panel" style="--hue:var(--ch1)"><span class="kicker">Multiple choice</span><b>${stats.cr} / ${stats.c}</b><span>answered correctly</span></div>${(() => { const ids = cardList().map(c => c.id), n = FreshCards.summary('econ.cards', ids); return `<a class="rec-card panel" href="#flashcards" style="--hue:var(--ch0)"><span class="kicker">Flashcards</span><b>${n.mastered} / ${ids.length}</b><span>mastered · ${n.learning} learning · ${n.due} due</span><div class="meter"><i style="--v:${Math.round(n.mastered / Math.max(1, ids.length) * 100)}%"></i></div></a>`; })()}</div></div>`;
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
  const more = $('#course-more');
  const phoneLayout = matchMedia('(max-width: 620px)');
  let activeRoute = '';
  const navLinks = $$('.course-links a', bar), strip = $('.course-links', bar);
  function updateNavigation(h) {
    activeRoute = h;
    const target = !h || h === 'enter' ? 'start'
      : TOP[h] || BY[h.split('/')[0]] ? 'economics'
      : h.startsWith('practice/') ? 'practice'
      : h.startsWith('tool/') ? 'tool/' + h.slice(5).split(/[&/]/)[0] : h;
    const compact = phoneLayout.matches;
    const home = target === 'start';
    const homeLink = $('.course-brand a[href="#start"]', bar);
    if (compact && home) homeLink.setAttribute('aria-current', 'page');
    else homeLink.removeAttribute('aria-current');
    const current = navLinks.find(link => link.hash === '#' + target &&
      !link.classList.contains(compact ? 'course-wide-link' : 'course-compact-link'))
      || (home ? null : navLinks.find(link => link.hash === '#' + (h.startsWith('tool/') ? 'tools' : 'economics')));
    for (const link of navLinks) {
      link.classList.toggle('is-on', link === current);
      if (link === current) link.setAttribute('aria-current', target === h || target === 'start' ? 'page' : 'location');
      else link.removeAttribute('aria-current');
    }
    more.classList.toggle('is-on', !!current && more.contains(current));
    // on phones the tabs scroll sideways: bring the current one into view
    if (current && !more.contains(current) && strip.scrollWidth > strip.clientWidth + 1) {
      const a = current.getBoundingClientRect(), s = strip.getBoundingClientRect(), reach = s.right - more.offsetWidth;
      if (a.left < s.left || a.right > reach) strip.scrollLeft += a.left - s.left - 12;
    }
  }
  phoneLayout.addEventListener('change', () => updateNavigation(activeRoute));
  bar.addEventListener('click', event => {
    if (event.target.closest('.course-links a')) more.open = false;
  });
  document.addEventListener('click', event => {
    if (more.open && !more.contains(event.target)) more.open = false;
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && more.open) {
      more.open = false;
      $('summary', more).focus();
    }
  });
  // where the tabs scroll sideways the menu is fixed (econ.css): line its right edge up with More, on screen
  more.addEventListener('toggle', () => {
    const menu = $('.course-menu', more);
    menu.style.left = menu.style.right = '';
    if (!more.open || getComputedStyle(menu).position !== 'fixed') return;
    const s = $('summary', more).getBoundingClientRect(), w = menu.offsetWidth, W = document.documentElement.clientWidth;
    menu.style.right = 'auto';
    menu.style.left = Math.max(10, Math.min(W - w - 10, s.right - w)) + 'px';
  });
  // keyboard users who tab past the last menu item leave the menu closed behind them
  more.addEventListener('focusout', event => {
    if (more.open && event.relatedTarget && !more.contains(event.relatedTarget)) more.open = false;
  });

  /* ---------- the bar: measured so jumps land clear of it; on small screens it tucks away while you read ---------- */
  const measureBar = (function barFit() {
    const root = document.documentElement;
    const small = matchMedia('(max-width: 760px), (max-height: 520px)');
    const measure = () => root.style.setProperty('--bar-h', Math.round(bar.getBoundingClientRect().height) + 'px');
    if (window.ResizeObserver) new ResizeObserver(measure).observe(bar);
    addEventListener('resize', measure);
    if (document.fonts) document.fonts.ready.then(measure);
    let lastY = scrollY;
    // --bar-shown is the part of the screen the bar covers right now (0 while tucked), for sticky things below it
    const tuck = on => {
      if (bar.classList.contains('is-tucked') === on && root.style.getPropertyValue('--bar-shown')) return;
      bar.classList.toggle('is-tucked', on);
      root.style.setProperty('--bar-shown', on ? '0px' : 'var(--bar-h)');
    };
    const show = () => tuck(false);
    function check() {
      const y = Math.max(0, scrollY), dy = y - lastY;
      if (!small.matches || y <= bar.offsetHeight || more.open || bar.contains(document.activeElement)) { show(); lastY = y; return; }
      if (Math.abs(dy) < 8) return;
      tuck(dy > 0);
      lastY = y;
    }
    addEventListener('scroll', check, { passive: true });   // scroll events already arrive at most once a frame
    bar.addEventListener('focusin', show);
    more.addEventListener('toggle', show);
    if (small.addEventListener) small.addEventListener('change', show);
    return measure;
  })();

  function route() {
    if (/^#a-level(\/|$)/.test(location.hash)) return;   // the A Level pages draw these (../a-level/embed.js)
    let hash = location.hash.slice(1);
    try { hash = decodeURIComponent(hash); } catch {}
    const h = EcBizRoutes.canonical(hash);
    const [page, ...params] = h.split('/');
    if (hash && h !== hash) history.replaceState(null, '', '#' + h);
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); closeTerm();
    more.open = false;
    updateNavigation(h);
    window.scrollTo(0, 0);
    if (!h || h === 'start' || h === 'enter') return startShow();
    startHide();
    if (h === 'economics') vBoard(); else if (h === 'models') vDiagrams(); else if (h === 'films') vExamples(); else if (h === 'terms') vTerms(); else if (h === 'flashcards') vCards(); else if (h === 'quiz') vQuiz(); else if (h === 'record') vRecord(); else if (page === 'practice') vPractice(params); else if (h === 'tools') vTools(); else if (h.startsWith('tool/')) vTool(h.slice(5));
    else if (TOP[h]) vChapter(TOP[h]); else if (BY[page]) {
      vLesson(BY[page]);
      if (params[0] === 'cards') $('#lesson-flashcards')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else vBoard();

  }

  /* ---------- search: lessons, parts and key terms ---------- */
  const SEARCH = LESSONS.flatMap(L => [{ L, t: L.title, k: 0 }, ...pointsFor(L.num).map(p => ({ L, t: p[0], k: 1 })), ...(L.codes.length ? [{ L, t: L.codes.join(' '), k: 2 }] : [])]).map(x => ({ ...x, hay: (x.t + ' ' + x.L.group).toLowerCase() }));
  const qIn = $('#q'), resEl = $('#results');
  const searchPlaceholder = qIn.placeholder;
  const fitSearch = () => { qIn.placeholder = phoneLayout.matches ? 'Search' : searchPlaceholder; };
  fitSearch();
  phoneLayout.addEventListener('change', fitSearch);
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() { const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch(); const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k).slice(0, 12); resEl.hidden = false; resEl.innerHTML = out.length ? out.map((x, i) => `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}"><b>Ch ${x.L.topic.n} ${x.L.code}</b><span>${esc(x.t)}${x.k ? `<em>${x.k === 1 ? 'key point' : 'syllabus code'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “elasticity” or “inflation”.</div>'; }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- boot ---------- */
  bar.hidden = false; measureBar();
  addEventListener('hashchange', route); route();
  dispatchEvent(new Event('fresh-science-ready'));
  window.ECON = { LESSONS, BY, CH, loadQuestions, loadPaper1, archivedQuestion, archiveFor, cardList };
})();
