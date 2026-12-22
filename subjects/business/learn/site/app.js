/* EcBiz Business: the study site. It reads the Business app's own content (lessons, one-page sheets, revision
   summaries, compare notes, the glossary, the syllabus points, the concept videos and the multiple-choice banks)
   and shows it in the Quilio / Fresh Sociology layout. Paper 1 and Paper 2 practice, mocks, the local AI marker,
   the checklist, games and progress stay in the Business app. */
(function () {
  'use strict';
  if (window.BizDeepLinks) window.BizDeepLinks.redirectIfNeeded();
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const { esc, md, icon } = window.Sheets;
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start');
  const DATA = '../data/';
  const done = new Set(store.get('biz.done', []));
  const stats = store.get('biz.stats', { c: 0, cr: 0 });
  const plural = (n, w) => `${n.toLocaleString('en-GB')} ${w}${n === 1 ? '' : 's'}`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const SEC_ICON = ['briefcase', 'users', 'megaphone', 'factory', 'coins', 'globe'];
  const points = (amount, label, claim) => { try { if (window.FreshPoints) return window.FreshPoints.earn('Business', amount, label, claim); } catch (e) { } };
  /* MCQ mastery — same raw localStorage keys as the workspace. Every study-site
     MCQ path (home question, lesson quiz, quick quiz) shares these no-op-safe
     helpers, so the module may load late or be absent in a test harness. */
  const MASTERY = window.BizMcqMastery;
  const mRecord = (id, ok) => { if (!MASTERY || typeof MASTERY.record !== 'function') return; try { MASTERY.record(id, !!ok); } catch (e) { } };
  const mFilter = list => { if (!MASTERY || typeof MASTERY.filter !== 'function') return list; try { return MASTERY.filter(list, q => q && (q.id != null ? q.id : q.q)).items; } catch (e) { return list; } };
  const mNote = () => { if (!MASTERY || typeof MASTERY.noteHtml !== 'function') return ''; try { return MASTERY.noteHtml(MASTERY.hiddenCount(), 'hm-note'); } catch (e) { return ''; } };
  const TOOLS = [['#practice', 'Paper 1 practice', 'Over 4,000 short-answer cases, marked here on your device by the local AI.'], ['#practice/p2', 'Paper 2 case studies', '3,000 full case studies with the longer analyse and evaluate questions, marked here.'], ['#tool/mocks', 'Mock exams', 'Timed Paper 1 and Paper 2 mocks.'], ['#tool/marker', 'AI marker', 'Paste any answer and get it marked against the Cambridge rules.'], ['#tool/checklist', 'Checklist', 'Rate every syllabus point and see what to revise next.'], ['../../key-notes/#business-studies', 'Key notes', 'One short card for each part of the syllabus, with the words to use and the mistake to avoid.'], ['#tool/boss', 'Boss battle', 'A revision game that uses the question bank.'], ['#tool/progress', 'Your progress', 'Saved answers, mock results and checklist ratings.'], ['#pastpapers', 'Verified past papers', 'Real Cambridge questions, mark schemes and links to the original PDFs.'], ['#diagnostic', 'Diagnostic test', '20-question placement test across all six sections. Shows your score, where to start, and your three weakest topics.']];

  /* ---------- which content belongs to which lesson ----------
     Every content record now carries its 0264 code; a lesson owns the records
     whose code matches one of its syllabusCodes (an exact code wins over a
     parent prefix). */

  let D = null, SECS = [], LESSONS = [], BY = {}, TOP = {}, GL = new Map(), GLID = {}, VIDEOS = null, SHEET_LESSON = {};
  /* Which lesson owns a 0264 code: an exact syllabus code wins, otherwise the
     longest matching parent code does. */
  const codeOwner = code => {
    const s = String(code || '');
    const exact = LESSONS.find(L => (L.codes || []).includes(s));
    if (exact) return exact.id;
    let best = null;
    for (const L of LESSONS) for (const c of (L.codes || [])) {
      if (s.startsWith(c + '.') && (!best || c.length > best.c.length)) best = { id: L.id, c };
    }
    return best && best.id;
  };
  function build(d) {
    D = d;
    d.glossary.forEach(g => { GLID[g.id] = g; const k = g.term.toLowerCase(); GL.set(k, g); GL.set(k.replace(/\s*\(.*\)$/, ''), g); });
    SECS = Object.values(d.lessons).map((s, i) => ({ i, n: s.code, title: s.title, short: s.shortTitle, desc: s.description, hash: 's' + s.code, lessons: [] }));
    Object.values(d.lessons).forEach((s, i) => s.lessons.forEach(l => {
      const T = SECS[i], codes2 = l.syllabusCodes.filter(c => c.split('.').length === 2), sub3 = l.syllabusCodes.filter(c => c.split('.').length === 3);
      const L = { id: 'l' + l.id.replace('.', '-'), num: l.id, raw: l, sec: T, title: l.title, mins: l.minutes, codes: l.syllabusCodes };
      L.blurb = l.objective;
      T.lessons.push(L); LESSONS.push(L); BY[L.id] = L;
    }));
    SECS.forEach(T => TOP[T.hash] = T);
    const allSheets = d.sheets.flatMap(sh => sh.blocks);
    /* A one-page sheet block carries its 0264 sub-topic code, but the number a
       student sees on its card must be the number of the lesson that owns it —
       the same number as that lesson's own header (Lesson 1.1, not 1.2). */
    SHEET_LESSON = {};
    allSheets.forEach(b => { const o = codeOwner(b.code); if (o && BY[o]) SHEET_LESSON[b.code] = BY[o].num; });
    LESSONS.forEach(L => {
      const l = L.raw, codes2 = l.syllabusCodes.filter(c => c.split('.').length === 2), sub3 = l.syllabusCodes.filter(c => c.split('.').length === 3);
      L.sheets = allSheets.filter(b => codeOwner(b.code) === L.id);
      L.rev = d.rev.filter(r => codes2.includes(r.topic));
      L.cmp = d.cmp.filter(c => codes2.includes(c.topic));
      L.syl = d.syl.filter(p => codes2.includes(p.topicCode) || sub3.includes(p.subtopicCode));
      L.cards = d.glossary.filter(g => codeOwner(String(g.syllabusRef || '').split(' ')[0]) === L.id);
      const used = l.concepts.flatMap(c => [...String(c.text).matchAll(/\[\[(.+?)\]\]/g)].map(m => findTerm(m[1]))).filter(g => g && !L.cards.includes(g));
      L.cards = [...new Set([...L.cards, ...used])];
      L.mcqCodes = l.syllabusCodes;
    });
  }
  const getJSON = f => fetch(DATA + f + '?v=biz-T7').then(r => { if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); });
  const toVideo = (v, syl) => ({ id: v.video_id, code: v.chapter_code, unit: v.unit_number || +String(v.video_id).replace(/^VID_U(\d).*/, '$1'), title: v.video_title, chapter: v.chapter_title, secs: v.target_duration_sec, scenes: (v.scenes || []).map(s => s.on_screen_title).filter(Boolean), goals: v.learning_objectives || [], syl: !!syl });
  /* The two full catalogues are never part of boot. Only the Videos route fetches them; a missing
     syllabus file must never take the whole library down, so it degrades to the manifest alone. */
  function loadVideos() {
    return VIDEOS || (VIDEOS = Promise.all([
      getJSON('videos_manifest.json'),
      getJSON('syllabus_videos.json').catch(() => ({ videos: [] }))
    ]).then(([m, s]) => [...(m.videos || []).map(v => toVideo(v, false)), ...((s && s.videos) || []).map(v => toVideo(v, true))]).catch(e => { VIDEOS = null; throw e; }));
  }
  /* A lesson only needs its own strip, so it fetches the committed slice for that lesson
     (a few KB) instead of the two multi-megabyte catalogue files. */
  const SLICES = {};
  function loadLessonVideos(L) {
    return SLICES[L.id] || (SLICES[L.id] = getJSON('video-slices/' + L.id + '.json')
      .then(d => (d && d.videos) || [])
      .catch(e => { delete SLICES[L.id]; throw e; }));
  }
  /* Tiny counts file so the Tools card can show the total without loading a catalogue. */
  let VCOUNTS = null;
  const loadVideoCounts = () => VCOUNTS || (VCOUNTS = getJSON('video-counts.json').catch(e => { VCOUNTS = null; throw e; }));
  const paintVideoCounts = () => loadVideos().then(V => {
    const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
    set('#vidCount', V.length.toLocaleString('en-GB'));
    set('#vidTopicCount', V.filter(v => !v.syl).length.toLocaleString('en-GB'));
    set('#vidSyllabusCount', V.filter(v => v.syl).length.toLocaleString('en-GB'));
    set('#toolsVideoCount', V.length.toLocaleString('en-GB'));
    set('#hmVideoCount', (Models.count + V.length).toLocaleString('en-GB'));
  }).catch(() => { });
  const watch = v => `#films`;
  const lessonVideos = (V, L) => V.filter(v => codeOwner(v.code) === L.id);

  /* ---------- the question bank: one section file at a time, only when needed ---------- */
  const QB = {};
  function loadSection(n) { return QB[n] || (QB[n] = getJSON(`mcq-section${n}.json`).then(a => mFilter(a.filter(q => q.options && q.correctOption)).map(q => ({ id: q.id, sec: n, code: String(q.chapter || '').split(' ')[0], chapter: String(q.chapter || '').replace(/^[\d.]+\s*/, ''), q: q.question, keys: Object.keys(q.options), options: Object.values(q.options), answer: Object.keys(q.options).indexOf(q.correctOption), why: (q.explanation && q.explanation.correct_reason) || '', wrong: (q.explanation && q.explanation.distractor_reasons) || {} }))).catch(e => { delete QB[n]; throw e; })); }
  const seeded = (arr, seed) => { const a = arr.slice(); let s = Math.abs(seed) % 2147483647 || 7; for (let i = a.length - 1; i > 0; i--) { s = s * 16807 % 2147483647; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hashNum = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7);

  /* ---------- text: [[term]] becomes a key term you can tap for its glossary definition ---------- */
  function findTerm(t) { const k = t.toLowerCase(); return GL.get(k) || GL.get(k.replace(/s$/, '')) || GL.get(k.replace(/ies$/, 'y')) || GL.get(k + 's') || null; }
  const rich = s => esc(s).replace(/\[\[(.+?)\]\]/g, (m, t) => { const g = findTerm(t); return g ? `<button type="button" class="kt" data-gl="${esc(g.id)}">${t}</button>` : `<b class="kt-plain">${t}</b>`; });
  const plain = s => String(s || '').replace(/\[\[(.+?)\]\]/g, '$1');
  let pop = null, popTip = 0, popHide = 0, hovered = null, hoverPop = false;
  function showTerm(btn, focusClose) {
    clearTimeout(popHide); clearTimeout(popTip);
    closeTerm(); const g = GLID[btn.dataset.gl]; if (!g) return;
    hoverPop = (focusClose === false);
    pop = document.createElement('div'); pop.className = 'kt-pop panel'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', g.term);
    pop.innerHTML = `<b>${esc(g.term)}</b><p>${esc(g.definition)}</p>${g.examAdvice ? `<p class="kt-tip"><span>Exam advice</span>${esc(g.examAdvice)}</p>` : ''}<button type="button" class="kt-x" aria-label="Close">×</button>`;
    document.body.append(pop); const r = btn.getBoundingClientRect(), pw = Math.min(340, innerWidth - 24); pop.style.width = pw + 'px';
    pop.style.left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2)) + 'px'; const below = r.bottom + 8 + pop.offsetHeight < innerHeight; pop.style.top = (below ? r.bottom + 8 : Math.max(8, r.top - pop.offsetHeight - 8)) + scrollY + 'px';
    /* A hovered popover must not take focus from the reader; a clicked one still does. */
    if (focusClose !== false) pop.querySelector('.kt-x').focus({ preventScroll: true });
  }
  function closeTerm() { clearTimeout(popTip); clearTimeout(popHide); hovered = null; hoverPop = false; if (pop) { pop.remove(); pop = null; } }
  document.addEventListener('click', e => { const b = e.target.closest('[data-gl]'); if (b) { e.preventDefault(); showTerm(b); return; } if (pop && (!e.target.closest('.kt-pop') || e.target.closest('.kt-x'))) closeTerm(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTerm(); });
  /* Desktop hover: show the same popover after a short dwell so moving across a line of key
     terms does not flicker. Touch devices keep the click/tap path above. */
  function canHover() { try { return matchMedia('(hover: hover) and (pointer: fine)').matches; } catch (e) { return false; } }
  function hoverIn(btn) {
    clearTimeout(popHide); clearTimeout(popTip);
    if (hovered === btn && pop) return;
    hovered = btn;
    popTip = setTimeout(() => {
      if (hovered !== btn || !btn.isConnected) return;
      showTerm(btn, false); hovered = btn; hoverPop = true;   /* closeTerm resets both */
    }, 140);
  }
  function hoverOut(btn, related) {
    if (hovered !== btn) return;
    if (related && related.closest && (related.closest('.kt-pop') === pop || related.closest('[data-gl]'))) return;
    clearTimeout(popTip); hovered = null;
    popHide = setTimeout(() => { if (!hovered && hoverPop && pop) closeTerm(); }, 220);
  }
  document.addEventListener('pointerover', e => {
    if (!canHover() || e.pointerType !== 'mouse') return;
    const b = e.target.closest && e.target.closest('[data-gl]'); if (b) hoverIn(b);
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    if (!canHover() || e.pointerType !== 'mouse') return;
    const b = e.target.closest && e.target.closest('[data-gl]'); if (b) hoverOut(b, e.relatedTarget);
  }, { passive: true });
  document.addEventListener('pointerover', e => {
    if (!canHover() || e.pointerType !== 'mouse' || !pop || !e.target.closest || !e.target.closest('.kt-pop')) return;
    clearTimeout(popHide); clearTimeout(popTip); hovered = null;   /* pointer is inside the popover */
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    if (!canHover() || e.pointerType !== 'mouse' || !pop || !e.target.closest || !e.target.closest('.kt-pop')) return;
    if (e.relatedTarget && e.relatedTarget.closest && (e.relatedTarget.closest('.kt-pop') || e.relatedTarget.closest('[data-gl]'))) return;
    popHide = setTimeout(() => { if (!hovered && hoverPop && pop) closeTerm(); }, 220);
  }, { passive: true });

  /* ---------- start screen ---------- */
  let tw = null, twTimer = 0, twHold = 0, twSeen = !window.IntersectionObserver;
  function twLabel(id, o) {
    $('#twName').innerHTML = `<b>${esc(o.label)}</b>One big idea from the course, drawn live.`;
    $('#twSay').textContent = o.say;
    $('#twKey').innerHTML = o.key.map(k => `<span><i style="background:${k[1]}"></i>${esc(k[0])}</span>`).join('');
    $$('#twChips button').forEach(b => b.classList.toggle('is-on', b.dataset.v === id));
  }
  function twCycle() { clearTimeout(twTimer); if (!tw || tw.reduce) return; twTimer = setTimeout(() => { if (startEl.hidden) return; if (twSeen && Date.now() > twHold) tw.next(); twCycle(); }, 10000); }
  function startShow() {
    startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0; homeMore();
    if (!tw) {
      tw = new Town.View($('#town'), { onChange: twLabel, light: true });
      $('#twChips').innerHTML = Town.ORDER.map(k => `<button type="button" data-v="${k}">${esc(Town.IDEAS[k].label)}</button>`).join('');
      $('#twChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; twHold = Date.now() + 40000; tw.set(b.dataset.v); });
      tw.set('chain', true);
      /* the scene has its own band under the building: it is drawn only while that band is on screen */
      if (window.IntersectionObserver) new IntersectionObserver(es => { twSeen = es[es.length - 1].isIntersecting; if (twSeen && !startEl.hidden) tw.start(); else tw.stop(); }, { root: startEl, rootMargin: '80px 0px' }).observe($('#town'));
    }
    if (twSeen) tw.start(); twCycle();
  }
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; if (tw) tw.stop(); clearTimeout(twTimer); }

  /* ---------- home ---------- */
  const LAB = [['breakEven', 'Break-even', 'l4-3'], ['cashFlow', 'Cash flow', 'l5-2'], ['addedValue', 'Added value', 'l1-1'], ['plc', 'Product life cycle', 'l3-3'], ['income', 'Income statement', 'l5-3'], ['ratios', 'Ratios', 'l5-4'], ['scale', 'Economies of scale', 'l4-3'], ['cycle', 'Business cycle', 'l6-1'], ['exchange', 'Exchange rates', 'l6-2']];
  let homeBuilt = false, labAt = 0, hmQ = null, sheetAt = 0;
  function labMount() { const host = $('#hmFig'); if (!host) return; const [name, , lid] = LAB[labAt], L = BY[lid]; host.innerHTML = '<div></div>'; Models.mount(name, host.firstChild); $('#hmFigLink').innerHTML = L ? `This model lives in <a href="#${L.id}">${L.num} · ${esc(L.title)}</a>, with the notes that explain it.` : ''; $$('#hmLabTabs button').forEach((b, i) => b.classList.toggle('is-on', i === labAt)); }
  function sheetMount() { const host = $('#hmSheet'); if (!host) return; const all = LESSONS.flatMap(L => L.sheets.map(b => [b, L])); const [b, L] = all[sheetAt % all.length]; host.innerHTML = window.Sheets.block(b, L.num); $('#hmSheetLink').innerHTML = `From <a href="#${L.id}">${L.num} · ${esc(L.title)}</a>`; }
  async function hmQuestion() {
    const box = $('#hmQ'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a question…</p>';
    try { const n = 1 + (Math.random() * 6 | 0), Q = mFilter(await loadSection(n)), q = Q[Math.random() * Q.length | 0]; hmQ = q;
      box.innerHTML = `<p class="hm-q-from">Section ${n} · ${esc(q.chapter)}</p><p class="hm-q-text">${esc(q.q)}</p><div class="opts">${q.options.map((o, k) => `<button type="button" data-hmo="${k}"><i class="optk">${q.keys[k]}</i>${esc(o)}</button>`).join('')}</div><div class="fb" hidden></div>` + mNote();
    } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; }
  }
  let hmHit = null;
  async function hmWritten() { const box = $('#hmPractice'); if (!box) return; try { const LP = await loadLessonPractice(), ids = Object.keys(LP), lid = ids[Math.random() * ids.length | 0], sc = LP[lid][Math.random() * LP[lid].length | 0], q = sc.questions[Math.random() * 3 | 0] || sc.questions[0], L = LESSONS.find(x => x.num === lid); hmHit = [sc, q, 1]; box.innerHTML = `<p class="hm-q-from">Paper 1 · ${L ? 'Lesson ' + L.num + ' · ' + esc(L.title) : esc(sc.unit)}</p>` + BizPractice.caseHtml(sc, 1) + BizPractice.questionHtml(sc, q, 1); if (!box.dataset.wired) { box.dataset.wired = 1; BizPractice.wire(box, () => hmHit, writtenDone); if (window.BizFlagBookmark) window.BizFlagBookmark.mount(box); } } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; } }
  function hmTerm() { const g = D.glossary[Math.random() * D.glossary.length | 0]; $('#hmTerm').innerHTML = `<div class="hm-term"><span class="term-badge" aria-hidden="true">${icon('lightbulb')}</span><div><h3>${esc(g.term)}</h3><p>${esc(g.definition)}</p>${g.examAdvice ? `<p class="hm-note" style="margin-top:8px"><b>Exam advice:</b> ${esc(g.examAdvice)}</p>` : ''}</div></div>`; }
  function homeMore() {
    const host = $('#homeMore'); if (homeBuilt) {
      labMount(); homeProgress();
      if (window.BizHomeBanners && typeof window.BizHomeBanners.mount === 'function') {
        window.BizHomeBanners.mount(host);   // idempotent: refreshes points + review count only
      }
      return;
    } homeBuilt = true;
    const nConcepts = LESSONS.reduce((a, L) => a + L.raw.concepts.length, 0), nSheets = LESSONS.reduce((a, L) => a + L.sheets.length, 0);
    host.innerHTML = `
      <section class="hm-strip" aria-label="The site in numbers">${[[LESSONS.length, 'lessons'], [SECS.length, 'sections, in syllabus order'], [nConcepts, 'key ideas explained'], [D.glossary.length, 'key terms'], ['12,000', 'multiple-choice questions'], [Models.count, 'live models and videos']].map((f, i) => `<div><b${i === 5 ? ' id="hmVideoCount"' : ''}>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</section>
      <section class="hm-sec hm-practice"><header><p class="kicker">Exam practice · marked by local AI</p><h2>Answer a real exam question. Get it marked now.</h2><p>Write your answer below. The local AI marks it on your device with the Cambridge rules for knowledge, application, analysis and evaluation, and tells you how to reach full marks. <span id="hmP1Count">The whole Paper 1 bank</span> and <span id="hmP2Count">the Paper 2 case studies</span> are waiting in Practice.</p></header>
        <div id="hmPractice"><p class="def-wait">Finding a question…</p></div><div class="hm-row"><a class="btn small" href="#practice">Open all practice questions ${ARROW}</a><button type="button" class="chip" data-hm="w">Another question</button></div></section>
      <section class="hm-sec"><header><p class="kicker">Live models</p><h2>Do not just read the formula. Run the business.</h2><p>Every model below is running now. Change a price, a cost or a payment date and watch the numbers and the chart respond.</p></header>
        <div class="seg" id="hmLabTabs" role="group" aria-label="Choose a live model">${LAB.map((l, i) => `<button type="button" data-lab="${i}">${l[1]}</button>`).join('')}</div>
        <div id="hmFig"></div><p class="hm-note" id="hmFigLink"></p><div class="hm-row"><a class="chip" href="#models">See all ${Models.count} live models ${ARROW}</a></div></section>
      <section class="hm-sec"><header><p class="kicker">One-page sheets</p><h2>A whole topic, on one page.</h2><p>${nSheets} visual revision sheets: formulas, flows, comparisons and tables, each inside the lesson it belongs to.</p></header>
        <div class="hm-sheet panel" id="hmSheet"></div><p class="hm-note" id="hmSheetLink"></p><div class="hm-row"><button type="button" class="chip" data-hm="s">Another sheet</button></div></section>
      <section class="hm-sec hm-two">
        <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"><p class="def-wait">Got a minute? Tap below to fetch a question from the bank.</p></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Show a question</button><a class="chip" href="#quiz">Quick quiz</a></div></div>
        <div class="hm-card panel"><header><p class="kicker">One key term</p><h2>Learn a term.</h2></header><div id="hmTerm"></div><div class="hm-row"><button type="button" class="chip" data-hm="t">Another term</button><a class="chip" href="#terms">All key terms</a></div></div>
      </section>
      <section class="hm-sec"><header><p class="kicker">Exam practice and tools</p><h2>Then put it to the test.</h2><p>The Business workspace keeps everything that marks your answers: Paper 1 and Paper 2 practice with the local AI marker, mock exams, the checklist, games and your progress.</p></header>
        <div class="toolrow">${TOOLS.map(t => `<a class="toolcard panel" href="${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></a>`).join('')}</div></section>
      <section class="hm-sec"><header><p class="kicker">Six sections, one straight path</p><h2>Start where you are.</h2></header><div id="hmResume"></div><div class="hm-stages" id="hmStages"></div></section>
      <footer class="hm-foot"><a href="#practice">Exam practice</a><a href="#business">All sections</a><a href="#models">Live models</a><a href="#films">Videos</a><a href="#terms">Key terms</a><a href="#flashcards">Flashcards</a><a href="#quiz">Quick quiz</a><a href="#record">Your record</a>${TOOLS.map(t => `<a href="${t[0]}">${t[1]}</a>`).join('')}<a href="../../../#subjects">All Fresh subjects</a></footer>`;
    if (window.BizHomeBanners && typeof window.BizHomeBanners.mount === 'function') {
      window.BizHomeBanners.mount(host);
    }
    /* B4: fill the "live models and videos" stat from the counts file instead of
       leaving the placeholder "…". B3: the case totals in the copy come from the
       bank indexes, not from a hard-coded claim. */
    const setText = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
    loadVideoCounts().then(c => {
      const n = c && Number(c.total);
      setText('#hmVideoCount', (Models.count + (n > 0 ? n : 0)).toLocaleString('en-GB'));
    }).catch(() => setText('#hmVideoCount', Models.count.toLocaleString('en-GB')));
    Promise.all([getJSON('paper1-index.json').catch(() => null), getJSON('paper2-index.json').catch(() => null)]).then(([i1, i2]) => {
      if (i1 && offered1(i1)) setText('#hmP1Count', offered1(i1).toLocaleString('en-GB') + ' Paper 1 cases');
      if (i2 && Number(i2.total)) setText('#hmP2Count', Number(i2.total).toLocaleString('en-GB') + ' Paper 2 case studies');
    });
    host.addEventListener('click', e => {
      const lab = e.target.closest('[data-lab]'); if (lab) { labAt = +lab.dataset.lab; Models.clear(); labMount(); return; }
      const hm = e.target.closest('[data-hm]'); if (hm) { if (hm.dataset.hm === 'q') hmQuestion(); else if (hm.dataset.hm === 'w') hmWritten(); else if (hm.dataset.hm === 's') { sheetAt++; sheetMount(); } else hmTerm(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) { const q = hmQ, pick = +o.dataset.hmo; markOpts($('#hmQ'), q, pick, 'home'); }
    });
    $('#hmPractice').insertAdjacentHTML('beforebegin', BizPractice.panelHtml()); BizPractice.mountPanel($('.hm-practice')); hmWritten();
    /* Boot stays light: the MCQ bank and both video catalogues are only fetched
       when a question is requested or the Videos/Tools view is opened. */
    sheetAt = Math.random() * 40 | 0; labMount(); sheetMount(); hmTerm(); homeProgress();
  }
  function homeProgress() {
    const last = BY[store.get('biz.last', '')];
    $('#hmResume').innerHTML = last ? `<div class="resume panel"><div><span class="kicker">Carry on where you stopped</span><b>${last.num} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : '';
    $('#hmStages').innerHTML = SECS.map(T => { const d = T.lessons.filter(L => done.has(L.id)).length; return `<a class="hm-stage panel" href="#${T.hash}" style="--hue:var(--ch${T.i})"><b>Section ${T.n}</b><span>${esc(T.short)}</span><div class="meter"><i style="--v:${Math.round(d / T.lessons.length * 100)}%"></i></div><small>${plural(T.lessons.length, 'lesson')} · ${d} done</small></a>`; }).join('');
  }

  /* ---------- views ---------- */
  const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb">${parts.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`;
  const hue = T => `--hue:var(--ch${T.i})`;
  const badge = L => done.has(L.id) ? '' : Models.has(L.id) ? '<i class="live-dot">Live</i>' : '';
  function vBoard() {
    document.title = 'EcBiz Business';
    const last = BY[store.get('biz.last', '')];
    view.innerHTML = `<div class="page"><header class="page-head"><p class="kicker">Cambridge IGCSE Business</p><h1>Six sections, one straight path.</h1><p>Pick a section, then a lesson. Every lesson has the notes, a one-page sheet, key points, the arguments for and against, key terms and questions for its part of the syllabus.</p></header>
      ${last ? `<div class="resume panel"><div><span class="kicker">Carry on where you stopped</span><b>${last.num} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : ''}
      <div class="sec-rows">${SECS.map(T => { const d = T.lessons.filter(L => done.has(L.id)).length; return `<section class="sec-row panel" style="${hue(T)}"><a class="sec-row-head" href="#${T.hash}"><span class="sec-num">${T.n}</span><span><small>Section ${T.n}</small><b>${esc(T.title)}</b><em>${esc(T.desc)}</em></span><span class="sec-ring" style="--p:${Math.round(d / T.lessons.length * 100)}"><i>${d}/${T.lessons.length}</i></span></a><div class="sec-tiles">${T.lessons.map(L => `<a class="sec-tile${done.has(L.id) ? ' is-done' : ''}" href="#${L.id}"><b>${L.num}</b><span>${esc(L.title)}</span>${done.has(L.id) ? `<i class="tick is-done">${TICK}</i>` : Models.has(L.id) ? '<i class="live-dot">Live</i>' : ''}</a>`).join('')}</div></section>`; }).join('')}</div>
      <div class="toolrow" style="margin-top:22px">${TOOLS.map(t => `<a class="toolcard panel" href="${t[0]}"><b>${t[1]}</b><span>${t[2]}</span></a>`).join('')}</div></div>`;
  }
  function vSection(T) {
    document.title = `${T.title} · EcBiz Business`; const i = SECS.indexOf(T), prev = SECS[i - 1], next = SECS[i + 1];
    const strap = (D.sheets.find(s => s.code === T.n) || {}).strap;
    view.innerHTML = `<div class="page" style="${hue(T)}">${crumbs([['#business', 'Business'], ['', 'Section ' + T.n]])}
      <header class="page-head"><p class="kicker">Section ${T.n}</p><h1>${esc(T.title)}</h1><p>${esc(strap || T.desc)}</p></header>
      <section class="topic panel"><div class="topic-no"><b>${T.n}</b>${icon(SEC_ICON[T.i])}</div><div class="topic-main"><h2>${esc(T.short)}<small>${plural(T.lessons.length, 'lesson')} · work through them in order</small></h2><div class="cards">${T.lessons.map(L => `<a class="lcard panel" href="#${L.id}"><div class="lcard-top"><b>${L.num}</b>${done.has(L.id) ? `<span class="tick is-done">${TICK}</span>` : Models.has(L.id) ? '<span class="live-dot">Live</span>' : ''}</div><h3>${esc(L.title)}</h3><p>${esc(L.blurb)}</p><div class="lcard-foot"><span>${L.mins} min</span><span>${plural(L.raw.concepts.length, 'key idea')}</span><span>${plural(L.cards.length, 'term')}</span></div></a>`).join('')}</div></div></section>
      <div class="toolrow" style="margin-top:18px"><a class="toolcard panel" href="#tool/checklist/${T.n}"><b>Section ${T.n} checklist</b><span>Rate each syllabus point in this section.</span></a><a class="toolcard panel" href="#tool/compare/${T.n}"><b>Compare notes</b><span>Every method side by side: purpose, advantages and disadvantages.</span></a><a class="toolcard panel" href="#tool/sheets/${T.n}"><b>Printable sheets</b><span>The section's one-page sheets in the Business workspace.</span></a></div>
      <nav class="lect-nav" aria-label="Sections">${prev ? `<a href="#${prev.hash}"><small>Previous section</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next section</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></div>`;
  }

  let CUR = null, cleanups = [];
  function deckHtml(cards) { return cards.length ? `<div class="mini-deck" data-deck><button type="button" class="fc" data-flip><div class="fc-in"><div class="fc-face fc-front"><span class="fc-meta">Key term</span><b></b></div><div class="fc-face fc-back"><span class="fc-meta">Definition</span><span></span></div></div></button><div class="fc-ctl"><button type="button" class="chip" data-deckmove="-1">← Back</button><span class="fc-count"></span><button type="button" class="chip" data-deckmove="1">Next →</button><button type="button" class="chip" data-deckshuffle>Shuffle</button></div></div>` : ''; }
  function deckWire(root, cards) {
    const d = $('[data-deck]', root); if (!d) return; let at = 0, deck = cards.slice();
    const show = () => { const c = $('.fc', d); c.classList.remove('is-flip'); $('.fc-front b', d).textContent = deck[at][0]; setTimeout(() => { $('.fc-back span:last-child', d).textContent = deck[at][1]; }, 120); $('.fc-count', d).textContent = `${at + 1} of ${deck.length}`; };
    d.addEventListener('click', e => { if (e.target.closest('[data-flip]')) { $('.fc', d).classList.toggle('is-flip'); return; } const m = e.target.closest('[data-deckmove]'); if (m) { at = (at + +m.dataset.deckmove + deck.length) % deck.length; show(); } if (e.target.closest('[data-deckshuffle]')) { deck = seeded(deck, Date.now() % 100000); at = 0; show(); } });
    show();
  }
  const mcqHtml = qs => qs.map(q => `<div class="q" data-qid="${esc(q.id)}"><div class="q-top"><p>${esc(q.q)}</p><i>1 mark</i></div><div class="opts">${q.options.map((o, k) => `<button type="button" data-o="${k}"><i class="optk">${q.keys[k]}</i>${esc(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`).join('');
  function markOpts(qEl, q, pick, source) {
    /* Shared by the home question ([data-hmo]), the quick quiz ([data-o]) and
       the lesson quiz ([data-o]) — one mastery record and one ledger entry per answer. */
    const ok = pick === q.answer; mRecord(q.id, ok); if (window.BizMcq) window.BizMcq.record({ correct: ok, source: source || 'quiz', qid: q.id }); stats.c++; if (ok) stats.cr++; store.set('biz.stats', stats);
    $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.answer) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
    const fb = $('.fb', qEl); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no');
    fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${!ok && q.wrong[q.keys[pick]] ? esc(q.wrong[q.keys[pick]]) + ' ' : ''}${esc(q.why)}`;
    if (ok) points(3, 'Correct quiz answer', 'biz-q:' + q.id);
    return ok;
  }
  const cmpHtml = c => `<details class="cmp panel"><summary><b>${esc(c.name)}</b><span>Purpose, advantages, disadvantages</span></summary><div class="cmp-grid"><div><h5>Purpose</h5><ul>${c.purpose.map(x => `<li>${md(x)}</li>`).join('')}</ul></div><div class="cmp-adv"><h5>Advantages</h5><ul>${c.advantages.map(x => `<li>${md(x)}</li>`).join('')}</ul></div><div class="cmp-dis"><h5>Disadvantages</h5><ul>${c.disadvantages.map(x => `<li>${md(x)}</li>`).join('')}</ul></div></div></details>`;
  function sylHtml(L) {
    const by = {}; L.syl.forEach(p => (by[p.subtopicCode + ' ' + p.subtopicTitle] = by[p.subtopicCode + ' ' + p.subtopicTitle] || []).push(p));
    const ticked = new Set(store.get('biz.syl', []));
    return Object.entries(by).map(([h, ps]) => `<div class="syl-group"><h5>${esc(h)}</h5><ul>${ps.map(p => `<li><label><input type="checkbox" data-syl="${esc(p.id)}"${ticked.has(p.id) ? ' checked' : ''}><span>${esc(p.text)}</span></label></li>`).join('')}</ul></div>`).join('');
  }
  function practiceHtml(p) {
    return `<div class="practice panel"><p class="pr-cmd"><span class="tag">${esc(p.commandWord)}</span></p><p class="pr-case">${esc(p.scenario)}</p><p class="pr-q">${esc(p.question)}</p><div class="opts" data-pr>${p.options.map((o, k) => `<button type="button" data-pro="${k}">${esc(o)}</button>`).join('')}</div><div class="fb" hidden></div><details class="pr-model" hidden><summary>Model answer</summary><p>${esc(p.modelAnswer)}</p></details></div>`;
  }
  function vLesson(L) {
    const T = L.sec, k = LESSONS.indexOf(L), prev = LESSONS[k - 1], next = LESSONS[k + 1], l = L.raw; store.set('biz.last', L.id);
    document.title = `${L.title} · EcBiz Business`;
    const secs = [...l.concepts.map(c => c.lead), L.sheets.length && 'On one page', L.rev.length && 'Key points', L.cmp.length && 'Weigh it up', 'Word drop', 'Exam tip', L.syl.length && 'What the syllabus asks'].filter(Boolean);
    let n = 0; const H = t => `<h2 id="sec-${++n}" data-secno="${n}"><i>${n}</i><span>${esc(t)}</span></h2>`;
    const isDone = done.has(L.id);
    view.innerHTML = `<div class="lecture biz-lecture" style="${hue(T)}"><aside class="rail side" hidden aria-label="Lessons in this section"><div class="rail-box panel"><h4>Section ${T.n}</h4>${T.lessons.map(x => `<a href="#${x.id}" class="${x === L ? 'is-on' : ''}${done.has(x.id) ? ' is-done' : ''}"><b>${x.num}</b><span>${esc(x.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Section overview</a><a href="#business" style="grid-template-columns:1fr">All sections</a></div></aside>
      <article class="sheet"><nav class="lesson-steps" aria-label="Lessons in Section ${T.n}">${T.lessons.map((x, i) => `<a href="#${x.id}" class="${x === L ? 'is-on' : ''}${done.has(x.id) ? ' is-done' : ''}"><b>${x.num}</b><span>${esc(x.title)}</span></a>`).join('')}</nav>${crumbs([['#business', 'Business'], ['#' + T.hash, T.short], ['', L.num]])}
      <header class="lect-head" style="margin-top:14px"><div class="lect-tags"><span class="tag">Lesson ${L.num}</span>${L.codes.length ? `<span class="code-chip" title="Cambridge syllabus point this lesson covers">Syllabus ${L.codes.map(c => esc(c)).join(' · ')}</span>` : ''}<span>${L.mins} min</span><span>${esc(l.chapter || '')}</span>${Models.has(L.id) ? '<span class="live-dot">Live</span>' : ''}</div><h1>${esc(L.title)}</h1><div class="first-look"><span class="lbl">By the end</span>${esc(l.objective)}</div></header>
      <div class="sec-chips" role="group" aria-label="Jump to a section">${secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(s)}</button>`).join('')}</div>
      <div id="lessonFilms"></div>${Models.list(L.id).map(m => `<div class="fig" data-fig="${m}"></div>`).join('')}
      <div class="notes">
        ${l.concepts.map(c => `${H(c.lead)}<p>${rich(c.text)}</p>${c.note ? `<div class="call key"><span class="lbl">Remember</span>${esc(c.note)}</div>` : ''}`).join('')}
        ${L.sheets.length ? `${H('On one page')}<div class="sheets">${L.sheets.map(b => window.Sheets.block(b, L.num)).join('')}</div>` : ''}
        ${L.rev.length ? `${H('Key points')}${L.rev.map(r => `<p class="sub-codes">${esc(r.topic)} · ${esc(r.title)}</p><div class="kp-grid">${r.points.map((p, i) => `<div class="kp"><b>${i + 1}</b><span>${esc(p)}</span></div>`).join('')}</div>`).join('')}` : ''}
        ${L.cmp.length ? `${H('Weigh it up')}<p>Exam answers that analyse and evaluate need both sides. Open any method to see its purpose, advantages and disadvantages.</p><div class="cmp-list">${L.cmp.map(cmpHtml).join('')}</div>` : ''}
        <div id="word-drop-container"></div>
        ${H('Exam tip')}<div class="call exam"><span class="lbl">Exam tip</span>${esc(l.examTip)}</div>
        ${L.syl.length ? `${H('What the syllabus asks')}<p>Every point Cambridge lists for this lesson. Tick each one when you can explain it without notes.</p><div class="syl">${sylHtml(L)}</div>` : ''}
      </div>
      ${l.practice ? `<section class="block"><h2>Try it</h2><p class="sub">An exam-style question on this lesson, with the working and a model answer.</p>${practiceHtml(l.practice)}</section>` : ''}
      ${L.cards.length ? `<section class="block"><h2>Key terms</h2><p class="sub">Say the definition out loud, then flip the card.</p>${deckHtml(L.cards.map(g => [g.term, g.definition]))}</section>` : ''}
      <section class="block"><h2>Check yourself</h2><p class="sub">Multiple-choice questions from the Business question bank for this part of the syllabus.</p><div class="quiz" id="lessonQuiz"><p class="def-wait">Loading questions…</p></div><div class="hm-row"><button type="button" class="chip" data-more>More questions</button><a class="chip" href="#practice">Practice, marked by local AI ${ARROW}</a><a class="chip" href="#tool/checklist/${T.n}">Section ${T.n} checklist</a></div></section>
      <section class="block" id="lessonCase"><h2>Exam practice</h2><p class="sub">Practice cases on this lesson in the style of Paper 1. Answer each part, then mark it yourself or have it marked on your device.</p><div id="lessonCaseBody"><p class="def-wait">Loading the cases…</p></div><div class="hm-row"><a class="chip" href="#practice" data-prunit="${T.n}">More Section ${T.n} cases in Practice ${ARROW}</a></div></section>
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel"><h4>In this lesson</h4>${secs.map((s, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${esc(s)}</span></a>`).join('')}</div></aside></div>`;
    CUR = { L, qs: [], page: 0 };
    deckWire(view, L.cards.map(g => [g.term, g.definition]));
    $$('[data-fig]', view).forEach(el => Models.mount(el.dataset.fig, el));
    loadLessonVideos(L).then(vs => { if (!CUR || CUR.L !== L) return; $('#lessonFilms').innerHTML = vs.map(videoCard).join(''); }).catch(() => { });
    loadLessonPractice().then(LP => { if (!CUR || CUR.L !== L) return; const sets = LP[L.num] || [], host = $('#lessonCaseBody'); if (!sets.length) { $('#lessonCase').hidden = true; return; } let at = 0; const draw = () => { host.querySelector('.lc-body').innerHTML = BizPractice.setHtml(sets[at], 1); $$('[data-lc]', host).forEach((b, i) => b.classList.toggle('is-on', i === at)); }; host.innerHTML = BizPractice.panelHtml() + `<div class="case-nav"><span class="seg">${sets.map((s, i) => `<button type="button" data-lc="${i}">Case ${i + 1}</button>`).join('')}</span></div><div class="lc-body"></div>`; cleanups.push(BizPractice.mountPanel(host)); host.addEventListener('click', e => { const b = e.target.closest('[data-lc]'); if (b) { at = +b.dataset.lc; draw(); } }); BizPractice.wire(host, id => { for (const s of sets) for (const q of s.questions) if (BizPractice.qid(s, q) === id) return [s, q, 1]; }, writtenDone); if (window.BizFlagBookmark) cleanups.push(window.BizFlagBookmark.mount(host)); draw(); }).catch(() => { $('#lessonCaseBody').innerHTML = '<p class="def-wait">The cases did not load. Check your connection.</p>'; });
    Promise.all([loadSection(T.n)]).then(([Q]) => { if (!CUR || CUR.L !== L) return; CUR.qs = seeded(mFilter(Q).filter(q => L.mcqCodes.includes(q.code)), hashNum(L.id)); moreQs(); }).catch(() => { $('#lessonQuiz').innerHTML = '<p class="def-wait">The questions did not load. Check your connection.</p>'; });
    if (window.IntersectionObserver) { const links = $$('.rail.toc a'), io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === en.target.dataset.secno)); }), { rootMargin: '-80px 0px -70% 0px' }); $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect()); }
    if (window.BizLessonExtras) {
      const container = $('#word-drop-container');
      if (container) {
        const stopLE = window.BizLessonExtras.mount(container, { mode: 'lesson', lesson: L.raw, lessonId: L.id });
        if (typeof stopLE === 'function') cleanups.push(stopLE);
      }
    }
    if (window.BizCommandCoach) {
      const stopCC = window.BizCommandCoach.mount(view, { scope: 'lessons' });
      if (typeof stopCC === 'function') cleanups.push(stopCC);
    }
  }
  const videoCard = v => `<a class="vid panel" href="${watch(v)}" data-vid="${esc(v.id)}"><span class="vid-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span><span class="vid-main"><small>${v.syl ? 'Syllabus point video' : 'Concept video'} · ${Math.round(v.secs / 60)} min · ${v.scenes.length} animated scenes</small><b>${esc(v.title)}</b><span>${v.goals.map(esc).join(' · ')}</span></span><span class="vid-go">Watch ${ARROW}</span></a>`;
  function moreQs() { if (!CUR) return; const box = $('#lessonQuiz'), slice = CUR.qs.slice(CUR.page * 5, CUR.page * 5 + 5); if (!slice.length) { box.insertAdjacentHTML('beforeend', '<p class="def-wait">That is every question for this part of the syllabus.</p>'); $('[data-more]', view).disabled = true; return; } if (CUR.page === 0) box.innerHTML = `<p class="hm-note" style="margin-bottom:10px">${plural(CUR.qs.length, 'question')} for this lesson. Five at a time.</p>`; box.insertAdjacentHTML('beforeend', mcqHtml(slice)); $$('.biz-mcq-mastery-note', box).forEach(x => x.remove()); box.insertAdjacentHTML('beforeend', mNote()); CUR.page++; }

  let LPRAC = null; const PAPER = {};
  const loadLessonPractice = () => LPRAC || (LPRAC = fetch('data/lesson-practice.json').then(r => { if (!r.ok) throw new Error('practice'); return r.json(); }).catch(e => { LPRAC = null; throw e; }));
  const loadPaper = n => PAPER[n] || (PAPER[n] = getJSON(`paper${n}.json`).catch(e => { delete PAPER[n]; throw e; }));
  /* Hand-picked cases (data/featured-p1.json, featured-p2.json, made by tools/featured-cases.cjs): a short set of the most
     realistic cases, read by hand, shown first, exact copies of bank cases, so answers and bookmarks carry over. Paper 1
     then has the cases written for Fresh (data/new-cases-p1.json, ids P1_NEW_...), tagged New and never "hand-picked". */
  const FEAT = {};
  const loadFeatured = n => FEAT[n] || (FEAT[n] = getJSON(`featured-p${n}.json`).then(d => (d && d.cases) || []).catch(e => { delete FEAT[n]; throw e; }));
  const isNew = s => /^P1_NEW_/.test((s && s.scenario_id) || ''), unitOf = s => (/Unit\s+(\d)/.exec((s && s.unit) || '') || [])[1] || '';
  /* Paper 1 cases on offer: the bank without the ones its check left out (left_out in paper1-index.json). */
  const offered1 = i => Number(i.total) - ((i.left_out || []).length);
  function writtenDone(id, r) { if (r && r.totalScore > 0) points(5, 'Written answer marked', 'biz-written:' + id); }
  function vPractice(paper, pin) {
    document.title = 'Exam practice · EcBiz Business';
    const saved = store.get('biz.pr', null);
    /* New visitors start on the hand-picked cases; a section someone already chose is kept. */
    const P = Object.assign({ unit: 'best', p2set: 'best', at: {}, q: '' }, saved || {});
    if (!P.at || typeof P.at !== 'object') P.at = {};
    /* A saved search (P.q) would otherwise filter/hide cases the moment the
       practice page loads in a new session, before the student has typed
       anything in this visit. Clear it so the first load always shows every
       case; the student can search again if they want. */
    P.q = '';
    view.innerHTML = `<div class="page">${crumbs([['#business', 'Business'], ['', 'Exam practice']])}<header class="page-head"><p class="kicker">Cambridge IGCSE Business</p><h1>Exam practice</h1><p>Every practice case, in one place. Write your answers and the local AI marks them on your device using the Cambridge rules for knowledge, application, analysis and evaluation, then shows you how to reach full marks.</p></header>
      <div id="prBank">
      <div id="prAi"></div>
      <div class="quiz-top pr-top"><span class="seg" id="prPaper"><a class="${paper === 1 ? 'is-on' : ''}" href="#practice">Paper 1 · <span id="prN1">cases</span></a><a class="${paper === 2 ? 'is-on' : ''}" href="#practice/p2">Paper 2 · <span id="prN2">case studies</span></a></span><span class="quiz-score" id="prCount"></span></div>
      ${paper === 1 ? `<div class="quiz-top"><span class="seg" id="prUnit"><button type="button" data-v="best" class="pr-best${P.unit === 'best' ? ' is-on' : ''}">Hand-picked and new</button>${SECS.map(T => `<button type="button" data-v="${T.n}" class="${T.n === P.unit ? 'is-on' : ''}">Section ${T.n}</button>`).join('')}</span></div>` : `<div class="quiz-top"><span class="seg" id="prSet"><button type="button" data-v="best" class="pr-best${P.p2set !== 'all' ? ' is-on' : ''}">Hand-picked</button><button type="button" data-v="all" class="${P.p2set === 'all' ? 'is-on' : ''}">All case studies</button></span></div>`}
      <p class="pr-note" id="prNote"></p>
      <div class="case-nav"><button type="button" class="chip" data-nav="-1">← Previous</button><button type="button" class="chip" data-nav="1">Next →</button><button type="button" class="chip" data-nav="r">Random case</button><span class="grow"></span><input type="search" id="prFind" placeholder="Find a case: a word or topic" aria-label="Find a case" value="${esc(P.q || '')}"><label class="pr-jump"><span>Case</span><input type="number" id="prJump" min="1" inputmode="numeric" placeholder="#" aria-label="Jump to case number"><button type="button" class="chip" data-jump-go>Go</button></label></div>
      <div id="prCase"><p class="def-wait">Loading ${paper === 1 ? 'the Paper 1 cases' : 'the Paper 2 case studies'}… The first time takes a few seconds.</p></div>
      <div class="case-nav"><button type="button" class="chip" data-nav="-1">← Previous case</button><button type="button" class="chip" data-nav="1">Next case →</button><span class="grow"></span><a class="chip" href="#tool/mocks">Timed mock exams ${ARROW}</a></div>
      </div></div>`;
    $('#prAi').innerHTML = BizPractice.panelHtml(); cleanups.push(BizPractice.mountPanel($('#prAi')));
    /* Headline counts come from the data files, never from a hard-coded claim. */
    Promise.all([getJSON('paper1-index.json').catch(() => null), getJSON('paper2-index.json').catch(() => null)]).then(([i1, i2]) => {
      const n1 = i1 && offered1(i1), n2 = i2 && Number(i2.total);
      if (n1 && $('#prN1')) $('#prN1').textContent = n1.toLocaleString('en-GB') + ' cases';
      if (n2 && $('#prN2')) $('#prN2').textContent = n2.toLocaleString('en-GB') + ' case studies';
    });
    if (paper === 1 && window.BizPastPapersMode) {
      cleanups.push(window.BizPastPapersMode.mount($('#prBank'), {
        mode: 'practice',
        paper: 1,
        onMarked: writtenDone     // same points hook main practice uses at line 252
      }));
    }
    loadPaper(paper).then(ALL => {
      if (!location.hash.startsWith('#practice')) return;
      let cur = null;
      const save = () => store.set('biz.pr', P);
      const doneN = () => Object.keys(store.get('biz.written', {})).length;
      const best = () => paper === 1 ? P.unit === 'best' : P.p2set !== 'all';
      /* a search keeps its own place, so clearing it goes back to the case that was open */
      const key = () => (paper === 1 ? 'p1-' + P.unit : best() ? 'p2-best' : 'p2') + ((P.q || '').trim() ? '-find' : '');
      let feat = [];
      /* Paper 1 sections step over the cases the bank check left out. P.at keeps the case's place among all of the
         section's cases, as it always has; what the student sees is its number among the cases that are offered. */
      const kept = () => paper === 1 && !best() && !(P.q || '').trim() && ALL && typeof ALL.kept === 'function' ? ALL.kept(P.unit) : null;
      const countFor = () => { const K = kept(); return K ? K.length : best() ? feat.length : (ALL && typeof ALL.caseCount === 'function') ? ALL.caseCount(P.unit) : Number((ALL && ALL.total) || 0); };
      const rankOf = i => { const K = kept(); if (!K) return i; const r = K.findIndex(x => x >= i); return r < 0 ? K.length - 1 : r; };
      const placeAt = r => { const K = kept(); return K ? K[Math.max(0, Math.min(K.length - 1, r))] : r; };
      const caseAt = i => best() ? Promise.resolve(feat[i] || null) : ALL.caseAt(P.unit, i);
      const note = () => { const el = $('#prNote'); if (!el) return; el.innerHTML = best() ? paper === 1 ? `<b>Hand-picked:</b> ${feat.length ? feat.filter(s => !isNew(s)).length + ' ' : ''}of the most realistic cases in the bank, six from each section. <b>New:</b> ${feat.length ? feat.filter(isNew).length + ' ' : ''}cases written for Fresh with AI, two for each section, not checked by a teacher. The sections hold ${(ALL && ALL.index ? offered1(ALL.index) : 4000).toLocaleString('en-GB')} machine-made cases.` : `<b>Hand-picked:</b> ${feat.length ? feat.length + ' ' : ''}of the most realistic cases, checked by hand. The full bank holds 3,000 machine-made practice cases.` : paper === 1 ? `Machine-made practice cases. A computer check has left out the ones that ask the same thing twice, copy another case or have a very short answer. For the best ones, choose <b>Hand-picked and new</b>.` : `Machine-made practice cases. For the most realistic ones, choose <b>Hand-picked</b>.`; };
      /* A search still needs the whole bank; navigation by number does not. */
      let list = null;
      function searchList() {
        const q = (P.q || '').toLowerCase().trim();
        if (!q) return null;
        if (best()) return feat.filter(s => JSON.stringify(s).toLowerCase().includes(q));
        return (ALL.filter ? ALL.filter(s => (paper === 2 || String(s.unit).startsWith('Unit ' + P.unit + ':')) && JSON.stringify(s).toLowerCase().includes(q)) : []);
      }
      function paintCase(sc, i, n, label) {
        $('#prCount').innerHTML = n ? `Case <b>${i + 1}</b> of ${Number(n).toLocaleString('en-GB')} · ${doneN()} answers marked` : '';
        $('#prCase').innerHTML = sc ? `<div class="case-box panel"><div class="case-head"><h2>${label}</h2>${isNew(sc) ? '<span class="pr-tag">New</span>' : best() && !pin ? '<span class="pr-tag">Hand-picked</span>' : ''}<span class="code-chip">${esc(sc.scenario_id)}</span></div>${BizPractice.setHtml(sc, paper)}</div>` : '<p class="def-wait">No cases match. Try another word.</p>';
      }
      const label = (i, sc) => best() ? (paper === 1 ? 'Section ' + unitOf(sc) + ' case' : 'Hand-picked case ' + (i + 1)) : paper === 1 ? 'Section ' + esc(P.unit) + ' case ' + (i + 1) : 'Case study ' + (i + 1);
      /* #practice/case/<id>: one case on its own, opened from a bookmark. Any other move goes back to the usual list. */
      const unpin = () => { if (pin) { pin = ''; replaceHash(paper === 1 ? 'practice' : 'practice/p2'); } };
      function drawPinned() {
        const id = pin, show = sc => { if (pin !== id || !location.hash.startsWith('#practice')) return; cur = sc; if (!sc) { unpin(); draw(); return; } paintCase(sc, 0, 0, 'Saved case'); };
        (isNew({ scenario_id: id }) ? loadFeatured(1).then(a => a.find(s => s.scenario_id === id)) : ALL.caseById ? ALL.caseById(id) : Promise.resolve(null)).then(show, () => show(null));
      }
      function draw() {
        if (pin) { note(); drawPinned(); return; }
        if (best() && !feat.length) {
          loadFeatured(paper).then(a => { feat = a; if (!feat.length) { if (paper === 1) P.unit = '1'; else P.p2set = 'all'; } note(); draw(); }, () => { if (paper === 1) P.unit = '1'; else P.p2set = 'all'; note(); draw(); });
          return;
        }
        note();
        const k = key();
        const q = (P.q || '').toLowerCase().trim();
        if (q) {
          list = searchList();
          let i = Math.min(P.at[k] || 0, Math.max(0, (list || []).length - 1)); P.at[k] = i; save();
          cur = list && list[i];
          paintCase(cur, i, (list || []).length, label(i, cur));
          return;
        }
        list = null;
        const n = countFor() || 1, r = Math.min(rankOf(P.at[k] || 0), Math.max(0, n - 1));
        let i = placeAt(r); P.at[k] = i; save();
        if (!best() && (!ALL || typeof ALL.caseAt !== 'function')) return;
        caseAt(i).then(sc => {
          if (!location.hash.startsWith('#practice') || P.at[k] !== i || key() !== k) return;
          cur = sc;
          paintCase(sc, r, n, label(r, sc));
        });
      }
      const step = d => {
        if (pin) { unpin(); draw(); return; }
        const k = key();
        const n = list ? list.length : countFor();
        if (!n) return;
        P.at[k] = placeAt(d === 'r' ? Math.random() * n | 0 : Math.max(0, Math.min(n - 1, rankOf(P.at[k] || 0) + d)));
        draw(); window.scrollTo({ top: $('#prPaper').getBoundingClientRect().top + scrollY - 80 });
      };
      const goTo = () => {
        unpin();
        const box = $('#prJump'), n = list ? list.length : countFor();
        const want = Math.max(1, Math.min(n || 1, parseInt(box.value, 10) || 1));
        P.at[key()] = placeAt(want - 1); box.value = ''; draw();
        window.scrollTo({ top: $('#prPaper').getBoundingClientRect().top + scrollY - 80 });
      };
      $('.page', view).addEventListener('click', e => {
        const n = e.target.closest('[data-nav]'); if (n) step(n.dataset.nav === 'r' ? 'r' : +n.dataset.nav);
        if (e.target.closest('[data-jump-go]')) goTo();
        const u = e.target.closest('#prUnit button'); if (u) { unpin(); P.unit = u.dataset.v; $$('#prUnit button').forEach(b => b.classList.toggle('is-on', b === u)); save(); draw(); }
        const v = e.target.closest('#prSet button'); if (v) { unpin(); P.p2set = v.dataset.v; $$('#prSet button').forEach(b => b.classList.toggle('is-on', b === v)); save(); draw(); }
      });
      const jumpBox = $('#prJump');
      if (jumpBox) jumpBox.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); goTo(); } });
      /* A lazy-bank finish calls p2Redraw(), which fires a synthetic #prFind input event. Read the
         flag now (before the debounce) so the redraw keeps the position the navigation just set. */
      let tmr = 0; $('#prFind').addEventListener('input', e => { const redo = !!e.__p2redo; clearTimeout(tmr); tmr = setTimeout(() => { if (redo && pin) return; unpin(); P.q = e.target.value; if (!redo && P.q.trim()) P.at[key()] = 0; draw(); }, 250); });
      BizPractice.wire($('#prCase'), id => { if (!cur) return; const q = cur.questions.find(x => BizPractice.qid(cur, x) === id); return q && [cur, q, paper]; }, writtenDone);
      if (window.BizFlagBookmark) cleanups.push(window.BizFlagBookmark.mount($('#prCase')));
      draw();
    }).catch(() => { $('#prCase').innerHTML = `<p class="def-wait">The cases did not load. Check your connection, or try again in a moment.</p>`; });
  }

  /* ---------- tools from the old workspace, running inside this site ---------- */
  /* ---------- tools: built into this site (site/tools.js), nothing from the old workspace ---------- */
  const OLD_TOOL = { glossary: '#terms', flashcards: '#flashcards', sections: '#business', videos: '#films', practice: '#practice', paper1: '#practice', paper2: '#practice/p2', lessons: '#business' };
  function vTools() {
    document.title = 'Tools · EcBiz Business';
    const L = (window.BizTools && window.BizTools.list) || [], groups = [...new Set(L.map(t => t[3]))];
    view.innerHTML = `<div class="page">${crumbs([['#business', 'Business'], ['', 'Tools']])}<header class="page-head"><h1>Tools</h1><p>Everything else for revision: progress, the syllabus checklist, mocks, the AI marker, past papers, quizzes and games. Everything is saved on this device.</p></header>
      ${groups.map(g => `<section class="tool-group"><h2>${esc(g)}</h2><div class="toolrow">${L.filter(t => t[3] === g).map(t => `<a class="toolcard panel" href="${t[4] || '#tool/' + t[0]}"><b>${esc(t[1])}</b><span>${esc(t[2])}</span></a>`).join('')}</div></section>`).join('')}
      <section class="tool-group"><h2>Also here</h2><div class="toolrow"><a class="toolcard panel" href="#terms"><b>Glossary</b><span>Every key term, with filters.</span></a><a class="toolcard panel" href="#flashcards"><b>Flashcards</b><span>Spaced review of every deck.</span></a><a class="toolcard panel" href="#films"><b>Concept videos</b><span><span id="toolsVideoCount">…</span> narrated videos.</span></a><a class="toolcard panel" href="#pastpapers"><b>Verified past papers</b><span>Real Cambridge questions, mark schemes and links to the original PDFs.</span></a></div></section></div>`;
    loadVideoCounts().then(c => {
      if (!location.hash.startsWith('#tools')) return;
      const el = $('#toolsVideoCount'); if (el) el.textContent = Number(c.total).toLocaleString('en-GB');
    }).catch(() => { });
  }
  /* Old links looked like "open=checklist&section=3"; new ones are "checklist/3". */
  const toolName = rest => /^open=/.test(rest) ? (new URLSearchParams(rest).get('open') || 'progress') : (rest.indexOf('/') > -1 ? rest.slice(0, rest.indexOf('/')) : rest);
  const TOOL_ALIAS = { 'ai-marker': 'marker', archive: 'papers', 'chapter-sheets': 'sheets', 'boss-battle': 'boss', 'study-space': 'focus', dashboard: 'progress', mistakes: 'review' };
  const TOOL_NAMES = ['progress', 'checklist', 'review', 'achievements', 'mocks', 'marker', 'papers', 'quiz', 'drill', 'compare', 'sheets', 'formulas', 'boss', 'focus', 'themes', 'info', 'export', 'sources', 'help'];
  function knownTool(name) {
    if (!name) return false;
    if (name === 'pastpapers' || OLD_TOOL[name]) return true;
    const n = TOOL_ALIAS[name] || name;
    if (TOOL_NAMES.includes(n)) return true;
    try { const T = window.BizTools && window.BizTools.list, L = typeof T === 'function' ? T() : (Array.isArray(T) ? T : []); return L.some(t => t[0] === n); } catch (e) { return false; }
  }
  function vTool(rest) {
    const name = toolName(rest); let arg = '';
    if (/^open=/.test(rest)) { const q = new URLSearchParams(rest); arg = q.get('section') || q.get('unit') || q.get('paper') || q.get('theme') || ''; }
    else { const k = rest.indexOf('/'); if (k > -1) arg = rest.slice(k + 1); }
    if (name === 'pastpapers') { vPastPapers(); return; }
    /* The 3D lab is a page of its own (learn/lab/), declared in BizTools.list with its real address. */
    if (name === 'lab3d') { location.replace('lab/'); return; }

    // Shared function to add standard tools nav (breadcrumb + tab row) above page content
    // This makes themes, avatar, boss match the Chapter sheets style
    function addToolsNav(pageName) {
      const t = (window.BizTools && window.BizTools.list) ? window.BizTools.list.find(x => x[0] === pageName) : null;
      const title = t ? t[1] : pageName;
      const navHtml = window.BizTools && window.BizTools.nav ? window.BizTools.nav.navHtml(pageName) : '';
      if (!navHtml) return;
      // Insert nav as first child of view, before any page content
      const navWrapper = document.createElement('div');
      navWrapper.className = 'bt-page-nav bt-noprint';
      navWrapper.innerHTML = navHtml;
      // Prepend to view so it sits above whatever the page renders
      view.insertBefore(navWrapper, view.firstChild);
      return () => { if (navWrapper.parentNode) navWrapper.remove(); };
    }

    if (name === 'themes' && window.BizThemeShop && typeof window.BizThemeShop.mount === 'function') {
      document.title = 'Site themes · EcBiz Business';
      /* Mount first: both themes and avatar clear host.innerHTML on mount, which
         would wipe a nav inserted beforehand. addToolsNav prepends to view, so
         it still sits above the page content. */
      const stop = window.BizThemeShop.mount(view);
      if (typeof stop === 'function') cleanups.push(stop);
      const navCleanup = addToolsNav('themes');
      if (navCleanup) cleanups.push(navCleanup);
      return;
    }
    if (window.BizInfoPages && window.BizInfoPages.isPage(name)) {
      const stopInfo = window.BizInfoPages.mount(view, name);
      if (typeof stopInfo === 'function') cleanups.push(stopInfo);
      return;
    }
    /* The Boss battle is mounted by BizBossCanvas, not BizTools.render, so
       without this the tab keeps the title of the previous tool. */
    if (name === 'boss') document.title = 'Boss battle · EcBiz Business';
    if (OLD_TOOL[name]) { location.replace(OLD_TOOL[name]); return; }
    if (!window.BizTools) { view.innerHTML = `<div class="page">${crumbs([['#business', 'Business'], ['#tools', 'Tools']])}<p class="def-wait">The tools did not load. Reload the page to try again.</p></div>`; return; }
    const stop = (name === 'boss' && window.BizBossCanvas && typeof window.BizBossCanvas.mount === 'function')
      ? window.BizBossCanvas.mount(view, { section: arg })
      : window.BizTools.render(name, view, arg);
    if (typeof stop === 'function') cleanups.push(stop);
    // Add nav for boss battle after mount (so it survives showScreen re-renders)
    if (name === 'boss') {
      const navCleanup = addToolsNav('boss');
      if (navCleanup) cleanups.push(navCleanup);
    }
  }

  /* Verified Cambridge past papers: the shared reader fetches its own question files, so the route itself
     stays fetch-free. render() returns a cleanup function, which belongs to the router's cleanup list. */
  function vPastPapers() {
    document.title = 'Verified past papers · EcBiz Business';
    view.innerHTML = `<div class="page">${crumbs([['#business', 'Business'], ['#tools', 'Tools'], ['', 'Verified past papers']])}<header class="page-head"><p class="kicker">Cambridge IGCSE Business</p><h1>Verified past papers</h1><p>Real Cambridge questions with their official mark schemes. Browse by paper and session, then open a question for the case context and links to the original PDFs.</p></header><div id="pastPapers"><p class="def-wait">Loading the past papers…</p></div></div>`;
    if (window.BizPastPapers && typeof window.BizPastPapers.render === 'function') {
      const stop = window.BizPastPapers.render($('#pastPapers'));
      if (typeof stop === 'function') cleanups.push(stop);
    } else {
      $('#pastPapers').innerHTML = `<div class="bt-empty panel"><h2>Past papers are not available yet</h2><p>The verified past-paper reader has not loaded on this page. Reload to try again, or open the <a href="#tool/papers">past-paper archive in Tools</a>.</p><a class="btn small" href="#tools">Back to tools</a></div>`;
    }
  }

  function vModels() {
    document.title = 'Live models · EcBiz Business';
    const all = Models.all();
    /* Group the chips under the six syllabus sections, using the section names the rest of the site shows. */
    const secOf = m => { const L = (m.lectures || []).map(id => BY[id]).find(Boolean); return L ? L.sec : null; };
    const groups = SECS.map(T => ({ T, items: all.filter(m => secOf(m) === T) })).filter(g => g.items.length);
    const loose = all.filter(m => !secOf(m));
    if (loose.length) groups.push({ T: null, items: loose });
    const first = all[0] && all[0].name;
    /* Narrow screens show one group at a time: the selected model's group starts open, and tapping a heading
       opens that group (closing the others). Wide screens show all six groups beside the model and the
       headings are plain labels, not controls. */
    const compact = window.matchMedia ? window.matchMedia('(max-width: 1179px)') : { matches: false };
    const groupMeta = groups.map(g => {
      const n = g.T ? g.T.n : 'other', gid = 'dgGroup' + n;
      const label = g.T ? `Section ${esc(g.T.n)} · ${esc(g.T.title)}` : 'More live models';
      return { g, n, gid, label };
    });
    const headHtml = ({ g, gid, label }) => compact.matches
      ? `<button type="button" class="dg-gbtn" data-dg-toggle aria-expanded="true" aria-controls="${gid}"><span class="dg-gtitle">${label}</span><span class="dg-gcount" aria-label="${g.items.length} models">${g.items.length}</span><span class="dg-gchev" aria-hidden="true"></span></button>`
      : `<span class="dg-gstatic"><span class="dg-gtitle">${label}</span><span class="dg-gcount" aria-label="${g.items.length} models">${g.items.length}</span></span>`;
    const tabsHtml = groupMeta.map(meta => `<div class="dg-group is-open" data-dg-group="${esc(meta.n)}"><h3 class="dg-ghead">${headHtml(meta)}</h3><div class="dg-gchips" id="${meta.gid}">${meta.g.items.map(m => `<button type="button" class="chip${m.name === first ? ' is-on' : ''}" data-sim="${esc(m.name)}">${esc(m.title)}</button>`).join('')}</div></div>`).join('');
    view.innerHTML = `<div class="page dg-page">${crumbs([['#business', 'Business'], ['', 'Live models']])}<header class="page-head"><h1>Live models</h1><p>${all.length} live models. Each one turns a Business formula or diagram into something you can change: pick one, move the controls and watch the numbers follow.</p></header>
      <section class="dg-live panel" aria-label="Live model"><div class="dg-tabs" role="group" aria-label="Choose a live model">${tabsHtml}</div><div class="dg-stage" id="dgStage"></div><p class="dg-used" id="dgUsed"></p></section></div>`;
    const tabs = $('.dg-tabs', view), stage = $('#dgStage'), used = $('#dgUsed');
    const groupEls = $$('.dg-group', tabs);
    const setOpen = (g, on) => { g.classList.toggle('is-open', on); const b = $('.dg-gbtn', g); if (b) b.setAttribute('aria-expanded', on ? 'true' : 'false'); };
    const renderHeads = () => groupEls.forEach((el, i) => {
      const head = $('.dg-ghead', el), meta = groupMeta[i];
      if (compact.matches && !$('.dg-gbtn', head)) head.innerHTML = headHtml(meta);
      else if (!compact.matches && !$('.dg-gstatic', head)) head.innerHTML = headHtml(meta);
    });
    const show = name => {
      Models.clear();
      stage.innerHTML = '<div></div>';
      Models.mount(name, stage.firstChild);
      const m = all.find(x => x.name === name), ls = m.lectures.filter(id => BY[id]).slice(0, 4);
      used.innerHTML = ls.length ? `<span>In the notes:</span> ${ls.map(id => `<a href="#${id}">${BY[id].num} · ${esc(BY[id].title)}</a>`).join('')}` : '';
      $$('[data-sim]', view).forEach(b => b.classList.toggle('is-on', b.dataset.sim === name));
    };
    /* On compact screens, tapping a chip brings the model card into view; the offset clears any sticky header. */
    const revealStage = () => {
      let offset = 12;
      [$('.bar'), $('.fresh-subject-bar')].forEach(el => {
        if (!el) return;
        const pos = getComputedStyle(el).position;
        if (pos !== 'sticky' && pos !== 'fixed') return;
        const bottom = el.getBoundingClientRect().bottom;
        if (bottom > 0) offset = Math.max(offset, bottom + 12);
      });
      const top = stage.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };
    const syncGroups = () => {
      renderHeads();
      if (compact.matches) {
        const on = $('[data-sim].is-on', tabs), g = on && on.closest('.dg-group');
        groupEls.forEach(x => setOpen(x, x === g));
      } else groupEls.forEach(x => setOpen(x, true));
    };
    tabs.addEventListener('click', e => {
      const b = e.target.closest('[data-sim]');
      if (b) { show(b.dataset.sim); if (compact.matches) revealStage(); return; }
      if (!compact.matches) return;
      const t = e.target.closest('[data-dg-toggle]'); if (!t) return;
      const g = t.closest('.dg-group'), open = !g.classList.contains('is-open');
      if (open) groupEls.forEach(x => setOpen(x, x === g));
      else setOpen(g, open);
    });
    if (compact.addEventListener) compact.addEventListener('change', syncGroups);
    else if (compact.addListener) compact.addListener(syncGroups);
    cleanups.push(() => { if (compact.removeEventListener) compact.removeEventListener('change', syncGroups); else if (compact.removeListener) compact.removeListener(syncGroups); });
    show(first);
    syncGroups();
  }
  function vFilms() {
    document.title = 'Videos · EcBiz Business';
    view.innerHTML = `<div class="page">${crumbs([['#business', 'Business'], ['', 'Videos']])}<header class="page-head"><h1>Concept videos</h1><p><span id="vidCount">…</span> narrated, animated videos: <span id="vidTopicCount">…</span> topic videos and <span id="vidSyllabusCount">…</span> syllabus point videos, with narration and quick questions inside. Captions are available on the topic videos. Press play on any of them to watch it here.</p></header><div id="vidList"><p class="def-wait">Loading the videos…</p></div></div>`;
    paintVideoCounts();
    loadVideos().then(V => {
      if (!location.hash.startsWith('#films')) return;
      $('#vidList').innerHTML = SECS.map(T => {
        const vs = V.filter(v => String(v.unit) === T.n);
        if (!vs.length) return '';
        const rows = list => list.map(v => { const L = LESSONS.find(x => x.sec === T && lessonVideos([v], x).length); return videoCard(v) + (L ? `<p class="hm-note vid-in">Notes: <a href="#${L.id}">${L.num} · ${esc(L.title)}</a></p>` : ''); }).join('');
        const topic = vs.filter(v => !v.syl), syl = vs.filter(v => v.syl);
        return `<section class="vid-sec" style="${hue(T)}"><h2><span class="chap-ico">${icon(SEC_ICON[T.i])}</span>Section ${T.n} · ${esc(T.short)} <small>(${vs.length} videos)</small></h2>${rows(topic)}${syl.length ? `<h3 class="kicker" style="margin:20px 0 10px">Syllabus point videos <span class="hm-note" style="display:inline">${syl.length} in this section</span></h3>${rows(syl)}` : ''}</section>`;
      }).join('');
    }).catch(() => { if (location.hash.startsWith('#films')) $('#vidList').innerHTML = `<p class="def-wait">The video list did not load. <a href="#films">Open the videos in the Business workspace</a>.</p>`; });
  }
  function vTerms() {
    document.title = 'Key terms · EcBiz Business';
    const rows = D.glossary.slice().sort((a, b) => a.term.localeCompare(b.term)), home = g => LESSONS.find(L => L.cards.includes(g));
    /* One toolbar: filter, count and the A–Z sort sit on the same row, and there
       is no "Reset lesson progress" button or empty extra panel on a glossary. */
    view.innerHTML = `<div class="page">${crumbs([['#business', 'Business'], ['', 'Key terms']])}<header class="page-head"><h1>Key terms</h1><p>All ${rows.length} glossary terms, with exam advice. Prefer cards? Try the <a href="#flashcards">flashcards</a>.</p></header><div class="filterbar tm-bar"><input id="tmFilter" type="search" placeholder="Filter terms" aria-label="Filter key terms" autocomplete="off"><span class="hm-note" id="tmCount"></span><span class="seg tm-sort" id="tmSort" role="group" aria-label="Sort key terms"><button type="button" data-sort="az" class="is-on" aria-pressed="true">A–Z</button><button type="button" data-sort="za" aria-pressed="false">Z–A</button></span></div><div class="def-list">${rows.map(g => { const L = home(g); return `<a class="def-item panel" href="${L ? '#' + L.id : '#terms'}" data-t="${esc((g.term + ' ' + g.definition).toLowerCase())}"><b>${esc(g.term)}</b><span>${esc(g.definition)}</span>${g.examAdvice ? `<span class="def-tip">${esc(g.examAdvice)}</span>` : ''}<i>${L ? L.num + ' · ' + esc(L.title) : esc(g.syllabusRef || g.unit || '')}</i></a>`; }).join('')}</div></div>`;
    const f = $('#tmFilter'), list = $('.def-list', view);
    const apply = () => { const q = f.value.trim().toLowerCase(); let n = 0; $$('.def-item', view).forEach(a => { a.hidden = !!q && !a.dataset.t.includes(q); if (!a.hidden) n++; }); $('#tmCount').textContent = `${n} ${n === 1 ? 'term' : 'terms'}`; };
    f.addEventListener('input', apply); apply();
    $('#tmSort').addEventListener('click', e => {
      const b = e.target.closest('button[data-sort]'); if (!b || !list) return;
      const dir = b.dataset.sort === 'za' ? -1 : 1;
      $$('#tmSort button').forEach(x => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      const items = Array.prototype.slice.call(list.children);
      items.sort((x, y) => dir * String((x.querySelector('b') || {}).textContent || '').localeCompare(String((y.querySelector('b') || {}).textContent || '')));
      items.forEach(el => list.appendChild(el));
    });
    if (window.BizCommandCoach) {
      const stopCC = window.BizCommandCoach.mount(view, { scope: 'terms' });
      if (typeof stopCC === 'function') cleanups.push(stopCC);
      /* the command-word list is a chip row, so it belongs in the toolbar too */
      const cc = $('[data-biz-command-coach-list]', view);
      const bar = $('.tm-bar');
      if (cc && bar) bar.appendChild(cc);
    }
  }
  function cardList() {
    const seen = new Set(), out = [];
    SECS.forEach(T => T.lessons.forEach(L => L.cards.forEach(g => { const id = 'g' + g.id; if (seen.has(id)) return; seen.add(id); out.push({ id, front: g.term, back: g.definition, deck: 's' + T.n, where: 'Section ' + T.n + ' · ' + L.num + ' ' + L.title, link: '#' + L.id }); })));
    return out;
  }
  function vCards() {
    document.title = 'Flashcards · EcBiz Business';
    cleanups.push(FreshCards.mount(view, { storeKey: 'biz.cards', kicker: 'Cambridge IGCSE Business', crumbs: crumbs([['#business', 'Business'], ['', 'Flashcards']]), cards: cardList(), back: true, dirKey: 'biz.cards.dir',
      decks: SECS.map(T => ({ key: 's' + T.n, label: T.title, short: 'Section ' + T.n, hue: `var(--ch${T.i})` })),
      onRecall: (c, before) => { if (before === 'new') points(1, 'Flashcard recalled', 'biz-card:' + c.id); } }));
  }
  function vQuiz() {
    document.title = 'Quick quiz · EcBiz Business'; let s = store.get('biz.qz', 0);
    view.innerHTML = `<div class="page">${crumbs([['#business', 'Business'], ['', 'Quick quiz']])}<header class="page-head"><h1>Quick quiz</h1><p>Ten multiple-choice questions from the Business question bank, one section at a time.</p></header><div class="quiz-top"><span class="seg" id="qzCh">${SECS.map(T => `<button type="button" data-v="${T.i}" class="${T.i === s ? 'is-on' : ''}">Section ${T.n}</button>`).join('')}</span><button type="button" class="chip" id="qzNew">New quiz</button><span class="quiz-score" id="qzScore"></span></div><div class="quiz panel" style="padding:18px" id="qzBox"><p class="def-wait">Choosing questions…</p></div></div>`;
    let Q = [], right = 0, n = 0;
    const make = () => { $('#qzBox').innerHTML = '<p class="def-wait">Choosing questions…</p>'; loadSection(SECS[s].n).then(all => { Q = seeded(mFilter(all), Date.now() % 100000).slice(0, 10); right = n = 0; $('#qzScore').textContent = ''; $('#qzBox').innerHTML = mcqHtml(Q) + mNote(); }).catch(() => { $('#qzBox').innerHTML = '<p class="def-wait">The questions did not load.</p>' + mNote(); }); };
    $('#qzCh').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; s = +b.dataset.v; store.set('biz.qz', s); $$('#qzCh button').forEach(x => x.classList.toggle('is-on', x === b)); make(); });
    $('#qzNew').addEventListener('click', make);
    $('#qzBox').addEventListener('click', e => { const o = e.target.closest('[data-o]'), qEl = e.target.closest('.q'); if (!o || !qEl || o.disabled) return; const q = Q.find(x => x.id === qEl.dataset.qid); n++; if (markOpts(qEl, q, +o.dataset.o, 'quiz')) right++; $('#qzScore').innerHTML = `<b>${right}</b> / ${n}${n === Q.length ? ` · ${Math.round(right / n * 100)}%` : ''}`; });
    make();
  }
  function vRecord() {
    document.title = 'Your record · EcBiz Business'; const syl = store.get('biz.syl', []).length;
    view.innerHTML = `<div class="page">${crumbs([['#business', 'Business'], ['', 'Your record']])}<header class="page-head"><h1>Your record</h1><p>What you have done on this device in the study site. Saved answers, mock results and checklist ratings are in <a href="#tool/progress">My progress</a>.</p></header><div class="rec-grid">${SECS.map(T => { const d = T.lessons.filter(L => done.has(L.id)).length; return `<a class="rec-card panel" href="#${T.hash}" style="${hue(T)}"><span class="kicker">Section ${T.n}</span><b>${d} / ${T.lessons.length}</b><span>lessons done</span><div class="meter"><i style="--v:${Math.round(d / T.lessons.length * 100)}%"></i></div></a>`; }).join('')}<div class="rec-card panel" style="--hue:var(--ch1)"><span class="kicker">Multiple choice</span><b>${stats.cr} / ${stats.c}</b><span>answered correctly</span></div><div class="rec-card panel" style="--hue:var(--ch4)"><span class="kicker">Syllabus points</span><b>${syl} / ${D.syl.length}</b><span>ticked as known</span></div>${(() => { const ids = cardList().map(c => c.id), n = FreshCards.summary('biz.cards', ids); return `<a class="rec-card panel" href="#flashcards" style="--hue:var(--ch0)"><span class="kicker">Flashcards</span><b>${n.mastered} / ${ids.length}</b><span>mastered · ${n.learning} learning · ${n.due} due</span><div class="meter"><i style="--v:${Math.round(n.mastered / Math.max(1, ids.length) * 100)}%"></i></div></a>`; })()}</div></div>`;
  }

  /* ---------- concept videos play inside the page ---------- */
  document.addEventListener('click', e => {
    const card = e.target.closest('.vid[data-vid]'); if (!card) return; e.preventDefault();
    const id = card.dataset.vid, box = document.createElement('div'); box.className = 'vid-frame'; box.dataset.vidFor = id;
    card.hidden = true; card.after(box);
    if (!window.BizVideo) { box.innerHTML = '<p class="def-wait">The video player did not load. Reload the page to try again.</p>'; return; }
    let stop = null; const close = () => { if (stop) stop(); stop = null; box.remove(); card.hidden = false; };
    stop = window.BizVideo.mount(box, id, { onClose: close }); cleanups.push(() => { if (stop) stop(); stop = null; });
    /* Scroll the player below the sticky header, never under it: the title bar
       and the close (X) button must stay visible. block:'center' ignored the
       sticky bar and clipped both on phones. */
    const sticky = $('#bar');
    const barH = (sticky && !sticky.hidden ? sticky.getBoundingClientRect().height : 0) || 0;
    const y = box.getBoundingClientRect().top + window.scrollY - barH - 12;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  });

  /* ---------- clicks ---------- */
  view.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]'); if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const pru = e.target.closest('[data-prunit]'); if (pru) { const P = store.get('biz.pr', {}); P.unit = pru.dataset.prunit; P.q = ''; store.set('biz.pr', P); }
    if (e.target.closest('[data-more]')) { moreQs(); return; }
    const o = e.target.closest('#lessonQuiz [data-o]'); if (o && CUR && !o.disabled) { const qEl = o.closest('.q'), q = CUR.qs.find(x => x.id === qEl.dataset.qid); if (q) markOpts(qEl, q, +o.dataset.o, 'lesson'); return; }
    const pr = e.target.closest('[data-pro]'); if (pr && CUR && !pr.disabled) { const p = CUR.L.raw.practice, box = pr.closest('.practice'), pick = +pr.dataset.pro, ok = pick === p.correctIndex; $$('[data-pro]', box).forEach((b, k) => { b.disabled = true; if (k === p.correctIndex) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); }); const fb = $('.fb', box); fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${esc(p.explanation)}`; $('.pr-model', box).hidden = false; if (ok) points(3, 'Correct practice answer', 'biz-practice:' + CUR.L.id); return; }
    const act = e.target.closest('[data-act="done"]'); if (act && CUR) { const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('biz.done', [...done]); const on = done.has(id); if (on) points(10, 'Lesson completed', 'biz-lesson:' + id); act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, tried the questions, understood it?'; $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); }); }
  });
  view.addEventListener('change', e => { const c = e.target.closest('[data-syl]'); if (!c) return; const s = new Set(store.get('biz.syl', [])); if (c.checked) s.add(c.dataset.syl); else s.delete(c.dataset.syl); store.set('biz.syl', [...s]); });
  startEl.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  /* The old header marked exactly one tab as current — the tab for the view on
     screen — and gave it aria-current. Derive that tab from the hash so a tool
     page (including #tool/mocks) lights up Tools, never a sticky Practice pill. */
  function navTarget(h) {
    if (!h || h === 'start' || h === 'enter') return '';
    if (h.startsWith('tool/')) return 'tools';
    /* The past-paper reader is a tool page even though it has a top-level
       alias, so it must light up the same header pill as #tool/pastpapers. */
    if (h === 'pastpapers') return 'tools';
    const head = h.split('/')[0];
    if (['practice', 'business', 'models', 'films', 'terms', 'flashcards'].includes(head)) return head;
    return TOP[h] || BY[h] ? 'business' : '';
  }
  function updateNav(h) {
    const target = navTarget(h);
    $$('.bar .tool[data-tool]').forEach(a => {
      const on = a.dataset.tool === target;
      a.classList.toggle('is-on', on);
      /* Practice's filled style is an active state, not a permanent class. */
      a.classList.toggle('tool-practice', on && a.dataset.tool === 'practice');
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  /* ---------- router ---------- */
  /* Old bookmark names with no view of their own: each goes to the real route
     that now holds that content. */
  const HASH_ALIAS = { videos: 'films', formulas: 'tool/formulas', mocks: 'tool/mocks', boss: 'tool/boss', 'boss-battle': 'tool/boss' };
  function replaceHash(h) { try { history.replaceState(null, '', '#' + h); } catch (e) { try { location.hash = h; } catch (e2) { } } }
  function route() {
    if (/^#a-level(\/|$)/.test(location.hash)) return;   // the A Level pages draw these (../../a-level/embed.js)
    let h = decodeURIComponent(location.hash.slice(1));
    if (HASH_ALIAS[h]) { h = HASH_ALIAS[h]; replaceHash(h); }
    Models.clear(); cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); closeTerm();
    if (h === 'enter') { replaceHash('start'); }
    updateNav(h);
    if (!h || h === 'start' || h === 'enter') return startShow();
    startHide();
    let handled = true;
    if (h === 'business') vBoard(); else if (h === 'models') vModels(); else if (h === 'films') vFilms(); else if (h === 'terms') vTerms(); else if (h === 'flashcards') vCards(); else if (h === 'quiz') vQuiz(); else if (h === 'diagnostic') { document.title = 'Diagnostic test · EcBiz Business'; const stop = window.BizDiagnostic && window.BizDiagnostic.mount(view); if (typeof stop === 'function') cleanups.push(stop); } else if (h === 'record') vRecord(); else if (h === 'practice') vPractice(1); else if (h === 'practice/p2') vPractice(2); else if (/^practice\/case\/P[12]_[A-Z0-9_]+$/.test(h)) vPractice(+h[15], h.slice(14)); else if (h === 'tools') vTools(); else if (h === 'pastpapers' || h === 'tool/pastpapers') vPastPapers();
    else if (h === 'export' || h === 'sources' || h === 'help' || h.indexOf('info/') === 0) {
      const page = h.indexOf('info/') === 0 ? h.slice(5) : h;
      if (window.BizInfoPages && window.BizInfoPages.isPage(page)) {
        const stopInfo = window.BizInfoPages.mount(view, page);
        if (typeof stopInfo === 'function') cleanups.push(stopInfo);
      } else handled = false;
    }
    else if (h.startsWith('video/')) {
      const vid = decodeURIComponent(h.slice(6));
      document.title = 'Video · EcBiz Business';
      const stop = window.BizVideoBridge && window.BizVideoBridge.route(view, vid, {
        postId: vid,
        onOpen: hit => { if (hit && hit.title) document.title = hit.title + ' · EcBiz Business'; },
        onClose: () => { location.hash = '#films'; }
      });
      if (typeof stop === 'function') cleanups.push(stop);
    }
    else if (window.BizQuizAliases && window.BizQuizAliases.isAlias(h)) {
      const stop = window.BizQuizAliases.apply(view, { alias: h });
      if (typeof stop === 'function') cleanups.push(stop);
    }
    else if (h.startsWith('tool/')) { const rest = h.slice(5); if (knownTool(toolName(rest))) vTool(rest); else handled = false; }
    else if (TOP[h]) vSection(TOP[h]); else if (BY[h]) vLesson(BY[h]); else handled = false;
    /* Anything that matches no route lands on the home screen with the canonical
       hash in the address bar, never an empty shell. */
    if (!handled) { replaceHash('start'); updateNav('start'); return startShow(); }
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + (BY[h] ? BY[h].sec.hash : h)));
    window.scrollTo(0, 0);
  }

  /* ---------- search: lessons, key ideas and key terms ---------- */
  let SEARCH = [];
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() { const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch(); const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k).slice(0, 12); resEl.hidden = false; resEl.innerHTML = out.length ? out.map((x, i) => `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}"><b>${x.L.num}</b><span>${esc(x.t)}${x.k ? `<em>${x.k === 1 ? 'key idea' : 'key term'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “break-even” or “motivation”.</div>'; }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- behind every page: drifting coins and boxes ---------- */
  (function air() {
    if (getComputedStyle($('#air')).display === 'none') return;   /* look.css leaves them out: nothing drifts behind the reading */
    const c = $('#air'), g = c.getContext('2d'), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, M = []; let W = 0, H = 0, last = 0;
    function size() { const d = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; c.width = Math.round(W * d); c.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); }
    size(); for (let i = 0; i < 24; i++) M.push({ x: Math.random() * W, y: Math.random() * H, vy: 6 + Math.random() * 10, r: 3 + Math.random() * 4, a: Math.random() * 6.28, box: i % 3 === 0 });
    function draw() { g.clearRect(0, 0, W, H); for (const m of M) { if (m.box) { g.save(); g.translate(m.x, m.y); g.rotate(m.a * 0.3); g.fillStyle = 'rgba(63,143,95,.12)'; g.strokeStyle = 'rgba(63,143,95,.22)'; g.fillRect(-m.r, -m.r, m.r * 2, m.r * 2); g.strokeRect(-m.r, -m.r, m.r * 2, m.r * 2); g.restore(); } else { const w = Math.abs(Math.cos(m.a)) * m.r; g.fillStyle = 'rgba(201,154,30,.2)'; g.beginPath(); g.ellipse(m.x, m.y, Math.max(.6, w), m.r, 0, 0, 6.283); g.fill(); g.strokeStyle = 'rgba(201,154,30,.28)'; g.stroke(); } } }
    function frame(t) { requestAnimationFrame(frame); if (document.hidden || !startEl.hidden || t - last < 33) return; const dt = Math.min(.1, (t - last) / 1000); last = t; for (const m of M) { m.y -= m.vy * dt; m.a += dt * 1.2; if (m.y < -20) { m.y = H + 20; m.x = Math.random() * W; } } draw(); }
    addEventListener('resize', () => { size(); draw(); }); draw(); if (!still) requestAnimationFrame(frame);
  })();

  /* ---------- boot: load the Business app's data, then draw ----------
     Deliberately no videos_manifest.json or syllabus_videos.json here: the page is
     usable without them and only the Videos route / a lesson's own slice fetches video data. */
  function fail(e) { console.error(e); dispatchEvent(new Event('fresh-science-error')); }
  const BOOT_NAMES = ['lessons', 'one-page-sheets', 'revision-summaries', 'compare-notes-static', 'glossary', 'syllabus-static'];
  const bootData = window.BizBootLoader
    ? window.BizBootLoader.boot(BOOT_NAMES)
    : Promise.all(BOOT_NAMES.map(n => getJSON(n + '.json')));
  bootData.then(([lessons, sheets, rev, cmp, glossary, syl]) => {
    if (window.BizStorageBridge && typeof window.BizStorageBridge.migrateOnce === 'function') {
      window.BizStorageBridge.migrateOnce();
    }
    build({ lessons, sheets, rev, cmp, glossary, syl });
    SEARCH = LESSONS.flatMap(L => [{ L, t: L.title, k: 0 }, ...L.raw.concepts.map(c => ({ L, t: c.lead + ': ' + plain(c.text).slice(0, 90) + '…', k: 1 })), ...L.cards.map(g => ({ L, t: g.term, k: 2 }))]).map(x => ({ ...x, hay: (x.t + ' ' + x.L.num + ' ' + x.L.sec.short).toLowerCase() }));
    $('#stagePick').innerHTML = SECS.map(T => `<a href="#${T.hash}" style="${hue(T)}"><b aria-label="Section ${T.n}">${T.n}</b><i>${esc(T.short)}</i></a>`).join('');
    $('#tabs').innerHTML = SECS.map(T => `<a href="#${T.hash}" style="${hue(T)}" title="${esc(T.title)}">${T.n}</a>`).join('');
    /* B3: the hero's case counts come from the bank indexes, not from the copy. */
    Promise.all([getJSON('paper1-index.json').catch(() => null), getJSON('paper2-index.json').catch(() => null)]).then(([i1, i2]) => {
      const a = $('#heroP1'), b = $('#heroP2');
      if (a && i1 && offered1(i1)) a.textContent = offered1(i1).toLocaleString('en-GB');
      if (b && i2 && Number(i2.total)) b.textContent = Number(i2.total).toLocaleString('en-GB');
    });
    addEventListener('hashchange', route); route();
    try {
      /* The header ends at Tools: no BizChrome header mount. Only the footer. */
      if (window.BizChrome && typeof window.BizChrome.renderFooter === 'function') window.BizChrome.renderFooter();
      if (window.BizFeedbackLink) window.BizFeedbackLink.inject();
      if (window.BizDialogKeys) window.BizDialogKeys.mount(document, {});
    } catch (e) { }
    dispatchEvent(new Event('fresh-science-ready'));
    window.BIZ = { LESSONS, BY, SECS, sheetLesson: SHEET_LESSON, loadSection, loadVideos, loadLessonVideos };
  }).catch(fail);
})();
