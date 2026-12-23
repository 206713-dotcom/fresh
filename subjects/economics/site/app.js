/* EcBiz Economics: the study site. It reads the Economics app's own content (catalog, notes, explanations,
   key points, worked examples, diagrams, flashcards and the question bank) and shows it in Chemistry's page format
   (../../format.css): header card with a picture, chapters as wide blocks, lessons in three columns. Practice, mock papers, the local AI marker, games and progress stay in the Economics app. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const phoneLayout = matchMedia('(max-width: 620px)');
  const view = $('#view'), bar = $('#bar'), startEl = $('#start');
  const done = new Set(store.get('econ.done', []));
  const stats = store.get('econ.stats', { c: 0, cr: 0 });
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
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
    return [lessonVisual(id), schedule + syllabusVisuals(id)].map(html => dressFigures(html)
      .replaceAll('lesson-market-figure', `${scope}-market-${id}`));
  }
  function dressFigures(html) {
    return html
      .replaceAll('<path d="', '<path pathLength="1" d="')
      .replaceAll('<figure>', '<figure class="econ-fig">');
  }
  function wireDiagrams(root) {
    $$('[data-market-shift]', root).forEach(button => {
      button.onclick = () => {
        const shifted = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(shifted));
        button.nextElementSibling.innerHTML = dressFigures(drawMarket(Number(button.dataset.marketShift), shifted));
      };
    });
  }
  const DIAGRAMS = LESSONS.filter(L => {
    L.hasDiagram = figures(L.num).some(Boolean);
    return L.hasDiagram;
  });
  const EXAMPLES = LESSONS.filter(L => workedNotes[L.num]);

  /* ---------- start screen ---------- */
  // the market is drawn still; it moves for a while when the student picks an idea
  let mk = null, mkTimer = 0;
  function mkLabel(id, o) {
    $('#mkName').textContent = o.label + '.';
    const lesson = BY[{ equilibrium: 'l2880', demand: 'l2875', supply: 'l2877', ceiling: 'l2888', flow: 'l2922', trade: 'l2944' }[id]];
    $('#mkSay').textContent = `${lesson?.blurb || ''} The numbers are made up.`;
    $('#mkKey').innerHTML = o.key.map(k => `<span><i style="background:${k[1]}"></i>${esc(k[0])}</span>`).join('');
    $$('#mkChips button').forEach(b => { const on = b.dataset.v === id; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); });
  }
  function mkPlay() { clearTimeout(mkTimer); mk.start(); mkTimer = setTimeout(() => mk.stop(), 14000); }
  function startShow() {
    document.title = 'EcBiz Economics';
    startEl.hidden = false; view.hidden = true; view.innerHTML = '';
    if (mk) return;
    mk = new Market.View($('#market'), { onChange: mkLabel });
    $('#mkChips').innerHTML = Market.ORDER.map(k => `<button type="button" data-v="${k}">${esc(Market.IDEAS[k].label)}</button>`).join('');
    $('#mkChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; mk.set(b.dataset.v); mkPlay(); });
    mk.still('equilibrium');
    if (document.fonts) document.fonts.ready.then(() => mk.still('equilibrium'));
  }
  function startHide() { startEl.hidden = true; view.hidden = false; clearTimeout(mkTimer); if (mk) mk.stop(); }

  function exampleHtml(L) {
    const [title, answer] = workedNotes[L.num];
    return `<div class="call exam"><h3>${esc(title)}</h3><p>${esc(answer)}</p></div>`;
  }

  /* ---------- views ---------- */
  const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb">${parts.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`;
  const hue = T => `--hue:var(--ch${T.i})`;
  const chapter = T => T.i < 6 ? 'Chapter ' + T.n : 'Exam skills';
  // the top of every page: where you are, then the white card with the title and its drawing (look-art.js)
  const head = (pic, at, inner) => `${crumbs([['#economics', 'Economics'], ...at])}<header class="page-head has-qa">${EconArt.pic(pic)}${inner}</header>`;
  const tick = on => `<span class="tick${on ? ' is-done' : ''}">${on ? TICK : ''}</span>`;
  const row = L => `<li><a href="#${L.id}">${tick(done.has(L.id))}<b>${L.code}</b><span>${esc(L.title)}</span></a></li>`;
  function vBoard() {
    document.title = 'Economics · EcBiz Economics';
    const last = BY[store.get('econ.last', '')], n = LESSONS.filter(L => done.has(L.id)).length, small = phoneLayout.matches;
    // on phones a long chapter shows its first six lessons, and the rest behind one tap
    const list = T => { const cut = small && T.lessons.length > 8 ? 6 : T.lessons.length, rest = T.lessons.slice(cut);
      return `<ol class="lect-list">${T.lessons.slice(0, cut).map(row).join('')}</ol>${rest.length ? `<details class="more-lessons"><summary>${rest.length} more lessons</summary><ol class="lect-list">${rest.map(row).join('')}</ol></details>` : ''}`; };
    view.innerHTML = `<div class="page"><div class="stage-head">${head('harbour', [['', 'IGCSE']], `<p class="kicker">Cambridge IGCSE 0455</p><h1>IGCSE Economics</h1><p>Pick a chapter, then a lesson. Everything is numbered the way the syllabus numbers it.</p><div class="hm-row"><a class="chip" href="../key-notes/#economics">Key notes ${ARROW}</a></div>`)}
      <div class="stage-meta"><span>${n} of ${LESSONS.length} lessons done</span><div class="meter" aria-hidden="true"><i style="--v:${Math.round(n / LESSONS.length * 100)}%"></i></div></div></div>
      ${last ? `<div class="resume panel"><div><span class="kicker">Carry on where you stopped</span><b>${last.code} ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Resume ${ARROW}</a></div>` : ''}
      ${CH.map(T => `<section class="topic panel" style="${hue(T)}"><div class="topic-no has-qa">${EconArt.pic(EconArt.CHAPTER[T.i])}${T.i < 6 ? `<b>${T.n}</b>` : ''}</div><div class="topic-main"><h2><a href="#${T.hash}">${esc(T.title)}</a><small>${plural(T.lessons.length, 'lesson')}</small></h2>${list(T)}</div></section>`).join('')}
      <div class="ps-cta">${[['practice', 'ledger', 'Exam practice', 'Paper 1 and Paper 2 questions, marked as you go.'], ['tool/revision-test', 'clock', 'Mock exams', 'Full timed papers, or build your own test.'], ['models', 'easel', 'Diagrams', 'Move the curves, then learn the exam diagrams.'], ['tool/revision-checklist', 'clipboard', 'Syllabus checklist', 'Tick off every syllabus point as you learn it.']].map(([h, a, b, w]) => `<a class="ps-cta-card panel has-qa" href="#${h}">${EconArt.pic(a)}<b>${b}</b><span>${w}</span></a>`).join('')}</div></div>`;
  }
  function vChapter(T) {
    document.title = `${T.title} · EcBiz Economics`; const i = CH.indexOf(T), prev = CH[i - 1], next = CH[i + 1];
    view.innerHTML = `<div class="page" style="${hue(T)}">${head(EconArt.CHAPTER[T.i], [['', chapter(T)]], `<p class="kicker">${T.i < 6 ? '0455 · ' : ''}${chapter(T)}</p><h1>${esc(T.title)}</h1><p>${plural(T.lessons.length, 'lesson')}. Work through them in order.</p>`)}
      <div class="cards">${T.lessons.map(L => `<a class="lcard panel" href="#${L.id}"><div class="lcard-top"><b>${L.code}</b>${done.has(L.id) ? tick(true) : L.hasDiagram ? '<span class="live-dot">Diagram</span>' : ''}</div><h3>${esc(L.title)}</h3><p>${esc(L.blurb)}</p><ul>${pointsFor(L.num).slice(0, 4).map(p => `<li>${esc(p[0])}</li>`).join('')}</ul><div class="lcard-foot"><span>${L.mins} min read</span></div></a>`).join('')}</div>
      <div class="hm-row"><a class="chip" href="#practice${T.i < 6 ? '/' + T.i : ''}">Practise ${T.i < 6 ? chapter(T) : 'exam questions'} ${ARROW}</a></div>
      <nav class="lect-nav" aria-label="Chapters">${prev ? `<a href="#${prev.hash}"><small>${chapter(prev)}</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>${chapter(next)}</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></div>`;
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
    view.innerHTML = `<div class="lecture" style="${hue(T)}"><aside class="rail side" aria-label="Lessons in this chapter"><div class="rail-box panel"><h4>${chapter(T)}</h4>${T.lessons.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}</div><div class="rail-box panel"><h4>Go to</h4><a class="wide" href="#${T.hash}">${chapter(T)} overview</a><a class="wide" href="#practice${T.i < 6 ? '/' + T.i : ''}">Practise ${T.i < 6 ? chapter(T).toLowerCase() : ''}</a><a class="wide" href="#economics">All chapters</a></div></aside>
      <article class="sheet">${crumbs([['#economics', 'Economics'], ['#' + T.hash, (T.i < 6 ? T.n + ' ' : '') + T.title], ['', L.code]])}
      <header class="lect-head has-qa"><div class="lect-tags"><span class="tag">${L.sub ? '0455 · ' + L.sub : 'Exam skills'}</span><span>${L.mins} min read</span>${L.hasDiagram ? '<span class="live-dot">Diagram</span>' : ''}</div><h1>${esc(L.title)}</h1>${EconArt.pic(EconArt.lesson(id) || EconArt.CHAPTER[T.i])}
      <div class="first-look"><span class="lbl">First look</span>${esc(e[1] || L.blurb)}</div></header>
      <div class="sec-chips" role="group" aria-label="Jump to a section">${secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(s)}</button>`).join('')}</div>
      <details class="film-strip" id="lessonFilm"><summary><i>${PLAY}</i><span><b>Watch the lesson film</b><small>The same ideas, read aloud with moving diagrams</small></span></summary><section class="econ-lesson-video" aria-label="Lesson video" data-lesson-video></section></details>
      <div class="notes">
        ${H(e[0])}${e.slice(2).map(p => `<p>${rich(p, L, used)}</p>`).join('')}${figA}
        ${note ? `${H(note.title)}<p class="sub-codes">Cambridge 0455 · ${note.codes.map(esc).join(' · ')}</p>${note.paragraphs.map(p => `<p>${rich(p, L, used)}</p>`).join('')}${figB}` : figB}
        ${model ? H('Interactive diagram') + '<section class="econ-model" data-lesson-model aria-label="Interactive diagram"></section>' : ''}
        ${pts.length ? `${H('Key points')}<div class="kp-grid">${pts.map(p => `<div class="kp"><b>${esc(p[0])}</b><span>${esc(p[1])}</span></div>`).join('')}</div>` : ''}
        ${worked ? `${H(worked[0])}<div class="call exam"><span class="lbl">Worked example</span>${rich(worked[1], L, used)}</div>` : ''}
      </div>
      ${cards.length ? `<section class="block" id="lesson-flashcards"><h2>Flashcards</h2><p class="sub">Say the answer out loud, then flip the card.</p>${deckHtml(cards)}</section>` : ''}
      <section class="block" id="lesson-check"><h2>Check yourself</h2><p class="sub">Recall the main ideas, then try some multiple choice.</p>${EconLessonChecks.recall(pts, esc)}<h3>Multiple choice</h3><div class="quiz" id="lessonQuiz"><p class="def-wait">Loading questions…</p></div><div class="hm-row"><button type="button" class="chip" data-more disabled>More questions</button></div></section>
      <section class="block" id="lessonWrittenBlock"><h2>Exam practice</h2><p class="sub">Written exam questions on this part of the syllabus, marked against the Cambridge mark scheme on your own device.</p><div id="lessonWritten"><p class="def-wait">Loading questions…</p></div></section>
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <p class="hm-note"><a href="${esc(L.source)}">Source lesson on Save My Exams</a></p>
      <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel"><h4>In this lesson</h4>${secs.map((s, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${esc(s)}</span></a>`).join('')}</div><div class="rail-box panel"><h4>Then practise</h4>${cards.length ? `<a href="#${L.id}" data-jump="lesson-flashcards"><span>Flashcards</span></a>` : ''}<a href="#${L.id}" data-jump="lesson-check"><span>Check yourself</span></a><a href="#${L.id}" data-jump="lessonWrittenBlock"><span>Exam practice</span></a></div></aside></div>`;
    const lessonView = CUR = { L, qs: [], page: 0 };
    // the film is built when it is first opened, and stops when it is closed
    let stopFilm = null;
    $('#lessonFilm').addEventListener('toggle', e => {
      if (e.target.open) stopFilm ||= EconLessonVideo.mount($('[data-lesson-video]', view), L);
      else if (stopFilm) { stopFilm(); stopFilm = null; }
    });
    cleanups.push(() => stopFilm?.());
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
    if (window.lessonDeep) show(); else loadQuestionScript('lesson-deep.js?v=4').then(show, () => { });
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

  const markingSettingsHtml = () => '<details class="marking-settings"><summary class="chip">Marking settings</summary>' +
    EconPractice.panelHtml() + '</details>';
  const mountMarkingSettings = settings => EconPractice.mountPanel(settings);
  function writtenDone(q, r) { if (r && r.score > 0) points(5, 'Written answer marked', 'econ-written:' + q.id); }
  function vPractice([preset, value, markType, missedId] = []) {
    document.title = 'Exam practice · EcBiz Economics';
    const P = Object.assign({ mode: 'w', c: 0, topic: '', marks: 0 }, store.get('econ.pr', {}));
    let selectedId = preset === 'question' ? value : '';
    let savedOnly = preset === 'saved';
    const bookmarkKey = 'ecbiz-economics-practice-bookmarks';
    const bookmarks = () => new Set(store.get(bookmarkKey, []));
    const bookmarkLabel = saved => saved ? 'Saved' : 'Save for later';
    view.innerHTML = `<div class="page">${head('ledger', [['', 'Exam practice']], `<h1>Exam practice</h1><p>Paper 1 multiple choice and Paper 2 written questions on every topic. Choose a chapter, answer, and see where the marks are.</p><div class="hm-row"><button type="button" class="chip" id="prBookmarks" aria-pressed="false">Saved questions</button><a class="chip" href="#tool/revision-test">Mock exams ${ARROW}</a></div>`)}
      <div class="panel pr-choose"><div class="quiz-top pr-top"><span class="seg" id="prMode"><button type="button" data-v="w">Written · Paper 2</button><button type="button" data-v="m">Multiple choice · Paper 1</button></span><span class="quiz-score" id="prCount"></span></div>
      <div class="quiz-top" id="prFilters"><span class="seg" id="prCh">${CH.slice(0, 6).map(T => `<button type="button" data-v="${T.i}">Ch ${T.n}</button>`).join('')}</span><select id="prTopic" class="pr-select" aria-label="Topic"></select><span class="seg" id="prMarks"></span></div>${markingSettingsHtml()}</div>
      <p id="prBookmarkStatus" class="hm-note" role="status"></p>
      <button type="button" class="chip" id="prClearQuestion" hidden>Show all questions on this topic</button>
      <div id="prList"><p class="def-wait">Loading the question bank…</p></div><div class="hm-row"><button type="button" class="chip" id="prMore" hidden>Show more</button></div></div>`;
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
    ['Revise', [['revision-review', 'Revise today', 'Review due cards, retry a mistake and check a weak topic.', 0], ['revision-topics', 'Topic notes and quizzes', 'Read a summary, then answer questions on it.', 0], ['flashcard-review', 'Flashcard review', 'Spaced review of every deck with ratings.', 0], ['revision-diagrams', 'Diagram practice', 'Label axes, shift curves and mark the changes.', 1], ['revision-examples', 'Compare sample answers', 'See how written answers earn their marks.', 0], ['revision-checklist', 'Syllabus checklist', 'Rate every syllabus point and see what to revise next.', 1], ['games', 'Economics games', 'Revision games, missions and a campaign.', 1], ['revision', 'Revision tools', 'All the revision tools in one place.', 1]]],
    ['Exams and progress', [['revision-test', 'Mock exams', 'Build a custom test or sit a full original mock.', 1], ['revision-drills', 'Paper 2 source drills', 'Practise using extracts and data in short written exercises.', 0], ['revision-papers', 'Past papers', 'Cambridge past papers and specimen materials.', 1], ['revision-history', 'Mock history', 'Review completed papers and scores.', 0], ['revision-corrections', 'Mock corrections', 'Review missed marks and redo answers.', 0], ['revision-mistakes', 'Mistakes log', 'Retry the questions you missed.', 0], ['revision-writing', 'Written-answer review', 'Get a mark and feedback for any answer you write.', 0], ['progress', 'My progress', 'Marks, saved answers, weak topics and mock history.', 1]]],
    ['Course information', [['sources', 'Sources & coverage', 'Syllabus and sources used for the EcBiz material.', 0], ['syllabus', 'Syllabus coverage', 'Find lessons by syllabus requirement.', 0]]],
  ];
  const toolInfo = rest => TOOLBOX.flatMap(g => g[1]).find(t => rest === t[0] || rest.startsWith(t[0] + '&') || rest.startsWith(t[0] + '/')) || null;
  function vTools() {
    document.title = 'Tools · EcBiz Economics';
    view.innerHTML = `<div class="page">${head('crane', [['', 'All tools']], '<h1>All tools</h1><p>Everything else for revising: checklists, mocks, drills, corrections and games.</p>')}
      ${TOOLBOX.slice(0, 2).map(([g, ts]) => `<section class="tool-group"><h2>${esc(g)}</h2><div class="ps-topics">${ts.map(t => `<a class="ps-cta-card panel has-qa" href="#tool/${t[0]}">${EconArt.pic(EconArt.toolPic(t[0]))}<b>${esc(t[1])}</b><span>${esc(t[2])}</span></a>`).join('')}</div></section>`).join('')}<section class="tool-group"><h2>${esc(TOOLBOX[2][0])}</h2><div class="hm-row">${TOOLBOX[2][1].map(t => `<a class="chip" href="#tool/${t[0]}">${esc(t[1])}</a>`).join('')}</div></section></div>`;
  }
  function vTool(rest) {
    const [page] = rest.split('/');
    const title = toolInfo(rest)?.[1] || 'Revision tools';
    document.title = title + ' · EcBiz Economics';
    view.innerHTML = `<div class="page tool-page">${head(EconArt.toolPic(page), [['#tools', 'All tools'], ['', title]], `<h1>${esc(title)}</h1><p data-sub hidden></p>`)}
      <div class="native-tool">
        ${EconTools.usesMarker.has(page) ? markingSettingsHtml() : ''}
        <section data-tool-content aria-busy="true"><p class="def-wait" role="status">Loading ${esc(title.toLowerCase())}…</p></section>
      </div></div>`;
    const host = $('[data-tool-content]', view);
    cleanups.push(EconArt.mirror(host, $('.page-head', view)));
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
    view.innerHTML = `<div class="page dg-page">${head('easel', [['', 'Diagrams']], `<h1>Diagrams</h1><p>Move a live model first, then learn the exam diagrams chapter by chapter.</p><div class="hm-row"><a class="chip" href="#tool/revision-diagrams">Diagram practice ${ARROW}</a></div>`)}
      ${live.length ? `<section class="dg-live panel" aria-labelledby="dgLiveH"><div class="dg-live-head"><h2 id="dgLiveH">Move the market yourself</h2><div class="dg-tabs" role="group" aria-label="Choose a simulation">${live.map((m, i) => `<button type="button" class="chip${i ? '' : ' is-on'}" data-sim="${m.name}">${esc(m.title)}</button>`).join('')}</div></div><div class="dg-stage" id="dgStage"></div><p class="dg-used" id="dgUsed"></p></section>` : ''}
      <section class="dg-drawn" aria-labelledby="dgDrawnH"><header class="dg-head"><h2 id="dgDrawnH">Exam diagrams</h2><nav class="lm-pick" aria-label="Choose a chapter"><div class="lm-list" id="dgCh">${groups.map(({ T }, k) => `<button type="button" class="chip${k ? '' : ' is-on'}" data-dg="dg-ch-${T.i}" aria-pressed="${!k}">${chName(T)}</button>`).join('')}</div></nav></header>
      ${groups.map(({ T, list }, k) => `<section class="dg-chapter" id="dg-ch-${T.i}" style="${hue(T)}"${k ? ' hidden' : ''}><h3 class="dg-ch-title">${esc(T.title)}</h3><div class="dg-grid">${list.map(L => `<article class="sim-item notes dg-card panel" id="diagram-${L.id}"><h2>${esc(L.title)}</h2>${figures(L.num, 'gallery').join('')}<p class="hm-note"><a href="#${L.id}">Open lesson ${ARROW}</a></p></article>`).join('')}</div></section>`).join('')}
      </section></div>`;
    wireDiagrams(view);
    $('#dgCh').addEventListener('click', e => { const b = e.target.closest('[data-dg]'); if (!b) return; $$('#dgCh button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); }); $$('.dg-chapter', view).forEach(c => { c.hidden = c.id !== b.dataset.dg; }); });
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
    view.innerHTML = `<div class="page">${head('calculator', [['', 'Worked examples']], `<h1>Worked examples</h1><p>Every calculation and reasoned answer from the lessons, in chapter order.</p><div class="hm-row"><a class="chip" href="#tool/revision-examples">Compare marked answers ${ARROW}</a></div>`)}<div class="films-grid">${EXAMPLES.map(L => `<div class="panel ex-card" style="${hue(L.topic)}">${exampleHtml(L)}<p class="hm-note"><a href="#${L.id}">${esc(L.title)}</a></p></div>`).join('')}</div></div>`;
  }
  function vTerms() {
    document.title = 'Key terms · EcBiz Economics';
    const rows = LESSONS.flatMap(L => pointsFor(L.num).map(p => [p[0], p[1], L])).concat((typeof supplementaryGlossary !== 'undefined' ? supplementaryGlossary : []).map(p => [p[0], p[1], null])).sort((a, b) => a[0].localeCompare(b[0]));
    view.innerHTML = `<div class="page">${head('letters', [['', 'Key terms']], '<h1>Key terms</h1><p>Every definition in the course. Tap one to open its lesson.</p>')}<div class="panel pr-choose"><div class="filterbar"><input id="tmFilter" type="search" placeholder="Search every term" aria-label="Search every key term" autocomplete="off"><span class="hm-note" id="tmCount"></span></div><div class="lm-list" id="tmCh" role="group" aria-label="Choose a chapter">${CH.map(T => `<button type="button" class="chip" data-v="${T.i}">${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</button>`).join('')}<button type="button" class="chip" data-v="-1">Glossary</button><button type="button" class="chip" data-v="all">All, A to Z</button></div></div><div class="def-list">${rows.map(r => `<a class="def-item panel" href="${r[2] ? '#' + r[2].id : '#terms'}" data-c="${r[2] ? r[2].topic.i : -1}" data-t="${esc((r[0] + ' ' + r[1]).toLowerCase())}"><b>${esc(r[0])}</b><span>${esc(r[1])}</span><i>${r[2] ? chapter(r[2].topic) + ' · ' + esc(r[2].title) : 'Glossary'}</i></a>`).join('')}</div></div>`;
    let ch = '0';
    const f = $('#tmFilter'), apply = () => { const q = f.value.trim().toLowerCase(); let n = 0; $$('.def-item', view).forEach(a => { a.hidden = q ? !a.dataset.t.includes(q) : ch !== 'all' && a.dataset.c !== ch; if (!a.hidden) n++; }); $$('#tmCh button').forEach(b => { const on = !q && b.dataset.v === ch; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); }); $('#tmCount').textContent = `${n} terms`; };
    f.addEventListener('input', apply); $('#tmCh').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; ch = b.dataset.v; f.value = ''; apply(); }); apply();
  }
  function cardList() {
    const seen = new Set(), out = [];
    CH.forEach(T => T.lessons.forEach(L => (flashcardDecks[L.num] || []).forEach(([f, b]) => { const id = FreshCards.cardId(f + '|' + b); if (seen.has(id)) return; seen.add(id); out.push({ id, front: f, back: b, deck: 'c' + T.i, where: (T.i < 6 ? 'Ch ' + T.n : 'Skills') + ' · ' + L.title, link: '#' + L.id }); })));
    return out;
  }
  function vCards() {
    document.title = 'Flashcards · EcBiz Economics';
    cleanups.push(FreshCards.mount(view, { storeKey: 'econ.cards', kicker: 'Cambridge IGCSE Economics 0455', crumbs: crumbs([['#economics', 'Economics'], ['', 'Flashcards']]), art: EconArt.pic('notes'), cards: cardList(),
      decks: CH.map(T => ({ key: 'c' + T.i, label: T.title, short: T.i < 6 ? 'Chapter ' + T.n : 'Exam skills', hue: `var(--ch${T.i})` })),
      onRecall: (c, before) => { if (before === 'new') points(1, 'Flashcard recalled', 'econ-card:' + c.id); } }));
  }
  function vQuiz() {
    document.title = 'Quick quiz · EcBiz Economics'; let ch = store.get('econ.qz', -1);
    view.innerHTML = `<div class="page">${head('containers', [['', 'Quick quiz']], '<h1>Quick quiz</h1><p>Ten multiple-choice questions, a new set each time.</p>')}<div class="quiz-top"><span class="seg" id="qzCh"><button type="button" data-v="-1" class="${ch === -1 ? 'is-on' : ''}">All</button>${CH.slice(0, 6).map(T => `<button type="button" data-v="${T.i}" class="${T.i === ch ? 'is-on' : ''}">Ch ${T.n}</button>`).join('')}</span><button type="button" class="chip" id="qzNew">New quiz</button><span class="quiz-score" id="qzScore"></span></div><div class="quiz" id="qzBox"><p class="def-wait">Choosing questions…</p></div></div>`;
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
    view.innerHTML = `<div class="page">${head('coins', [['', 'My progress']], `<h1>My progress</h1><p>What you have done on this device.</p><div class="hm-row"><a class="chip" href="#tool/progress">Marks and mock results ${ARROW}</a></div>`)}<div class="rec-grid">${CH.map(T => { const d = T.lessons.filter(L => done.has(L.id)).length; return `<a class="rec-card panel" href="#${T.hash}" style="${hue(T)}"><span class="kicker">${T.i < 6 ? 'Chapter ' + T.n : 'Exam skills'}</span><b>${d} / ${T.lessons.length}</b><span>lessons done</span><div class="meter"><i style="--v:${Math.round(d / T.lessons.length * 100)}%"></i></div></a>`; }).join('')}<div class="rec-card panel" style="--hue:var(--ch1)"><span class="kicker">Multiple choice</span><b>${stats.cr} / ${stats.c}</b><span>answered correctly</span></div>${(() => { const ids = cardList().map(c => c.id), n = FreshCards.summary('econ.cards', ids); return `<a class="rec-card panel" href="#flashcards" style="--hue:var(--ch0)"><span class="kicker">Flashcards</span><b>${n.mastered} / ${ids.length}</b><span>mastered · ${n.learning} learning · ${n.due} due</span><div class="meter"><i style="--v:${Math.round(n.mastered / Math.max(1, ids.length) * 100)}%"></i></div></a>`; })()}</div></div>`;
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

  /* ---------- router ---------- */
  const more = $('#course-more');
  let activeRoute = '';
  const navLinks = $$('.course-links a', bar), course = $$('.tabs a', bar);
  function updateNavigation(h) {
    activeRoute = h;
    const target = !h || h === 'enter' ? 'start'
      : TOP[h] || BY[h.split('/')[0]] ? 'economics'
      : h.startsWith('practice/') ? 'practice'
      : h.startsWith('tool/') ? 'tool/' + h.slice(5).split(/[&/]/)[0] : h;
    const compact = phoneLayout.matches;
    const home = target === 'start';
    const aLevel = /^a-level/.test(h);
    course.forEach(a => { const on = aLevel ? a.hash === '#a-level' : !home && a.hash === '#economics'; a.classList.toggle('is-on', on); if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
    const current = navLinks.find(link => link.hash === '#' + target &&
      !link.classList.contains(compact ? 'course-wide-link' : 'course-compact-link'))
      || (home || aLevel ? null : navLinks.find(link => link.hash === '#' + (h.startsWith('tool/') ? 'tools' : 'economics')));
    for (const link of navLinks) {
      link.classList.toggle('is-on', link === current);
      if (link === current) link.setAttribute('aria-current', target === h || target === 'start' ? 'page' : 'location');
      else link.removeAttribute('aria-current');
    }
    more.classList.toggle('is-on', !!current && more.contains(current));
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
    if (/^#a-level(\/|$)/.test(location.hash)) { more.open = false; updateNavigation('a-level'); return; }   // the A Level pages draw these (../a-level/embed.js)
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
