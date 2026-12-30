/* EcBiz Business: the Business workspace tools, rebuilt natively inside the study site. Nothing here loads the old
   workspace (../Business.html) in a frame. Each page keeps the content, rules and data of the old view in
   ../js/views/*.js and reads and writes the same localStorage keys (prefixed "ecbiz_") in the same shapes, so a
   student's progress, checklist ratings, saved answers, mock history and mistakes carry straight over.
   The study site's own keys (biz.done, biz.stats, biz.syl, biz.cards, biz.written) are counted too.
   window.BizTools = { list, render(name, host, arg) }; render returns a cleanup function. */
(function () {
  'use strict';

  /* ================================================================ */
  /* Shared helpers                                                    */
  /* ================================================================ */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const para = s => String(s == null ? '' : s).split(/\n+/).filter(x => x.trim()).map(p => `<p>${esc(p)}</p>`).join('');
  const num = v => { const n = Number(v); return isFinite(n) ? n : 0; };
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const has = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
  const plural = (n, w, pl) => `${Number(n).toLocaleString('en-GB')} ${n === 1 ? w : (pl || w + 's')}`;
  const pad2 = n => (n < 10 ? '0' : '') + n;
  const clock = s => { s = Math.max(0, Math.floor(num(s))); return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60); };
  const words = t => { t = String(t || '').trim(); return t ? t.split(/\s+/).length : 0; };
  const localDay = () => { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); };
  const todayUTC = () => new Date().toISOString().slice(0, 10);
  const dateLabel = ts => { const d = new Date(typeof ts === 'number' ? ts : (ts || 0)); return isNaN(d.getTime()) || !ts ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a, n) => shuffle(a).slice(0, Math.min(n, a.length));
  const reduceMotion = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ARROW = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const TICK = '<svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const SECTION_NAMES = { 1: 'Understanding business activity', 2: 'People in business', 3: 'Marketing', 4: 'Operations management', 5: 'Financial information and decisions', 6: 'External influences on business activity' };
  const SHORT = { 1: 'Business activity', 2: 'People in business', 3: 'Marketing', 4: 'Operations', 5: 'Finance', 6: 'External influences' };
  const SECS = ['1', '2', '3', '4', '5', '6'];
  const secHue = n => `--hue:var(--ch${(+n || 1) - 1})`;

  /* the old workspace's store: every key is prefixed "ecbiz_"; a few keys fall back to their original names, and
     a value that is not JSON is returned as the raw string, exactly as js/core.js does */
  const LEGACY = { studyPos: 'study_pos', studyFocusMins: 'study_focus_mins', studyGhost: 'study_ghost', studyMiniMode: 'study_minimode', studyStreak: 'study_streak', glossaryMastered: 'mastered_terms', boss_max_ammo: 'max_ammo', p1_studio_state: 'practice_session_state', p2_position: 'p2_last_position', coins: 'study_coins' };
  const S = {
    raw(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    get(k, d) {
      try {
        let raw = localStorage.getItem('ecbiz_' + k);
        if (raw === null && LEGACY[k]) raw = localStorage.getItem('ecbiz_' + LEGACY[k]);
        if (raw === null) return d;
        try { return JSON.parse(raw); } catch (e) { return raw; }
      } catch (e) { return d; }
    },
    set(k, v) { try { localStorage.setItem('ecbiz_' + k, JSON.stringify(v)); } catch (e) { } },
    del(k) { try { localStorage.removeItem('ecbiz_' + k); } catch (e) { } },
    obj(k) { const v = S.get(k, {}); return isObj(v) ? v : {}; },
    arr(k) { const v = S.get(k, []); return Array.isArray(v) ? v : []; },
  };
  /* the study site's own keys (no prefix) */
  const N = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  /* MCQ mastery: one shared global on both pages. These helpers keep every
     rotation (quiz, drill, boss battle) free of questions answered correctly
     on two separate days in the last week; no-ops if the module is absent. */
  const MASTERY = window.BizMcqMastery;
  const mRecord = (id, ok) => { if (!MASTERY || typeof MASTERY.record !== 'function') return; try { MASTERY.record(id, !!ok); } catch (e) { } };
  const mFilter = list => { if (!MASTERY || typeof MASTERY.filter !== 'function') return list; try { return MASTERY.filter(list, q => q && (q.id != null ? q.id : q)).items; } catch (e) { return list; } };
  const mNote = (cls) => { if (!MASTERY || typeof MASTERY.noteHtml !== 'function') return ''; try { return MASTERY.noteHtml(MASTERY.hiddenCount(), cls || 'hm-note'); } catch (e) { return ''; } };

  /* GIS Points, shared across Fresh */
  const FP = () => window.FreshPoints || null;
  const earn = (n, label, claim) => { try { const f = FP(); if (f) return Promise.resolve(f.earn('Business', n, label, claim)).catch(() => false); } catch (e) { } return Promise.resolve(false); };
  const claimed = c => { try { return !!(FP() && FP().hasClaim('Business', c)); } catch (e) { return false; } };
  const balance = () => { try { return FP() ? FP().balance() : 0; } catch (e) { return 0; } };

  /* the Business data files, fetched once */
  const DATA = '../data/', J = {};
  const getJSON = f => J[f] || (J[f] = fetch(DATA + f).then(r => { if (!r.ok) throw new Error(f + ' did not load (' + r.status + ')'); return r.json(); }).catch(e => { delete J[f]; throw e; }));
  const mcqSection = n => getJSON(`mcq-section${n}.json`).then(a => mFilter((Array.isArray(a) ? a : []).filter(q => q && q.options && q.correctOption)));
  const mcqAll = () => Promise.all(SECS.map(mcqSection)).then(parts => [].concat(...parts));
  const secOfId = id => { const m = /_U(\d)_/.exec(String(id)); return m ? m[1] : ''; };
  const LETTERS = ['A', 'B', 'C', 'D'];

  /* the marker (js/views/ai-marker.js) through the practice module, which loads it unchanged */
  const BP = () => window.BizPractice || null;
  const modelHtml = (t, marks) => BP() && BP().modelHtml ? BP().modelHtml(t, marks) : para(t);
  const loadMarker = () => BP() ? BP().load() : Promise.reject(new Error('The marker is not available on this page.'));
  const aiPanel = (host, cleanups) => { const P = BP(); if (!P || !host) return; host.innerHTML = P.panelHtml(); const off = P.mountPanel(host); if (typeof off === 'function') cleanups.push(off); };
  const aiBusyText = () => { const A = window.EC && window.EC.ai; return A && A.isReady && A.isReady() && A.getMode && A.getMode() !== 'instant' ? 'The local AI is marking… this can take a minute an answer.' : 'Marking…'; };
  const AO = { ao1: 'Knowledge', ao2: 'Application', ao3: 'Analysis', ao4: 'Evaluation' };
  /* the same result card practice.js draws */
  const localFailNote = r => {
    const A = window.EC && window.EC.ai;
    const st = A && typeof A.state === 'function' ? A.state() : null;
    if (!r || r.isAiEvaluated || !st || st.localAiRequested !== true) return '';
    const reason = r.localAiNote;
    return `<p class="bt-muted">Marked by the Instant Examiner — local AI: ${esc(reason || '')}</p>`;
  };
  function resultHtml(r, max, model) {
    if (r && r.unmarkable) return `<div class="call warn panel" data-bt-no-scheme><b>${esc(r.reason || "No mark scheme for this question, so it can't be marked")}.</b><p>Paste the official mark scheme or model answer above, or enter a question from the question bank.</p></div>`;
    max = r.maxMarks || max; const pct = Math.round(num(r.totalScore) / Math.max(1, max) * 100), ao = r.aoBreakdown || {};
    const list = (t, a) => a && a.length ? `<div class="wr-sec"><h5>${t}</h5><ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
    return `<div class="wr"><div class="wr-score"><div class="ring" style="--p:${pct}"><b>${esc(r.totalScore)}</b><span>/ ${max}</span></div><div><p class="kicker">${r.isAiEvaluated ? 'Marked by the local AI' : 'Marked by the instant examiner'}${r.level ? ' · ' + esc(r.level) : ''}</p><p>${esc(String(r.examinerNotes || r.feedback || '').replace(/^\[[^\]]*\]\s*/, ''))}</p></div></div>${localFailNote(r)}
      ${Object.keys(AO).some(k => ao[k] && ao[k].max) ? `<div class="wr-sec wr-ao"><h5>Assessment objectives</h5>${Object.keys(AO).filter(k => ao[k] && ao[k].max).map(k => `<div><span>${AO[k]}</span><span class="meter"><i style="--v:${Math.round(num(ao[k].score) / num(ao[k].max) * 100)}%"></i></span><b>${num(ao[k].score)}/${num(ao[k].max)}</b>${ao[k].feedback ? `<small>${esc(ao[k].feedback)}</small>` : ''}</div>`).join('')}</div>` : ''}
      ${list('What worked', r.strengths)}${list('How to reach full marks', r.improvements)}
      ${Array.isArray(r.marksAwarded) && r.marksAwarded.length ? `<div class="wr-sec wr-marks"><h5>Mark by mark</h5><p style="margin:0 0 6px"><small>Each quote is copied exactly from your answer. A mark with no quote is not awarded.</small></p><ol>${r.marksAwarded.map(m => `<li><b>${esc(m.ao)} +${esc(m.mark)}</b><blockquote>${esc(m.quote)}</blockquote><small>${esc(m.why)}</small></li>`).join('')}</ol></div>` : ''}
      ${Array.isArray(r.marksWithheld) && r.marksWithheld.length ? `<div class="wr-sec wr-held"><h5>Marks withheld</h5><ul>${r.marksWithheld.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${(r.modelAnswerSnippet || model) ? `<details class="wr-model"><summary>Model answer</summary>${modelHtml(r.modelAnswerSnippet || model, max)}</details>` : ''}</div>`;
  }
  const mark = payload => loadMarker().then(EC => Promise.resolve(EC.autoMark(payload))).then(r => { if (!r) throw new Error('The answer could not be marked.'); return r; });
  /* one submission record in the shape the old progress dashboard reads (ecbiz_submissions) */
  function saveSubmission(rec) { const subs = S.arr('submissions'); subs.unshift(rec); S.set('submissions', subs.slice(0, 100)); }
  function gradeFor(p) { return p >= 80 ? { grade: 'A*', label: 'Outstanding (A*)' } : p >= 70 ? { grade: 'A', label: 'Excellent (A)' } : p >= 60 ? { grade: 'B', label: 'Good (B)' } : p >= 50 ? { grade: 'C', label: 'Competent (C)' } : p >= 40 ? { grade: 'D', label: 'Developing (D)' } : { grade: 'U', label: 'Ungraded (U)' }; }
  /* Mock grades come only from loaded Cambridge threshold tables (site/grade-boundaries.js), never guessed bands. */
  const mockEst = (mark, totalMarks, paper) => (window.BizMockGrade && typeof window.BizMockGrade.estimate === 'function' ? window.BizMockGrade.estimate(mark, totalMarks, paper) : null);
  const mockProxyText = () => (window.BizMockGrade && window.BizMockGrade.PROXY_TEXT) || '0450 June 2026 proxy. 0264 grade thresholds do not exist yet, the first 0264 exams are in 2027.';
  const mockSourceLink = eg => eg && eg.source ? `<a class="bt-mock-source" data-mock-source href="${esc(eg.source)}" target="_blank" rel="noopener noreferrer">${esc(window.BizMockGrade && window.BizMockGrade.PROXY_SOURCE_LABEL ? window.BizMockGrade.PROXY_SOURCE_LABEL : 'Source: grade threshold table')}</a>` : '';
  const mockProxyNoteHtml = eg => eg && eg.proxy ? `<small class="bt-proxy-note" data-mock-proxy-note>${esc(mockProxyText())}</small>${mockSourceLink(eg) ? `<small class="bt-proxy-src">${mockSourceLink(eg)}</small>` : ''}` : '';
  const isMockRecord = r => /^mock-/i.test(String(r.questionId || r.id || '')) || /\(mock\)\s*$/i.test(String(r.questionTitle || ''));
  function csvCell(v) { let t = String(v == null ? '' : v); if (/^[\s\u0000-\u001f]*[=+@-]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; }
  function download(name, text, type) { const blob = new Blob([text], { type: type || 'text/csv;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
  /* a little confetti, made of spans; nothing when the reader prefers less motion */
  function confetti(n) {
    if (reduceMotion()) return; const box = document.createElement('div'); box.className = 'bt-confetti'; box.setAttribute('aria-hidden', 'true');
    const C = ['#203e32', '#e4eeb2', '#f6bb83', '#c99a1e', '#3f8f5f', '#b79cff'];
    for (let i = 0; i < (n || 60); i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random() * 100}%;background:${C[i % C.length]};--dx:${(Math.random() - .5) * 200}px;--r:${Math.random() * 720 - 360}deg;animation-delay:${Math.random() * .25}s;animation-duration:${1.4 + Math.random()}s`; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(() => box.remove(), 3000);
  }
  let toastT = 0;
  function toast(msg) { let t = document.querySelector('.bt-toast'); if (!t) { t = document.createElement('div'); t.className = 'bt-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = msg; t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), 3200); }
  /* practice links: open Practice on a section, the way the site's own section links do */
  function practiceUnit(n) { const P = N.get('biz.pr', {}) || {}; P.unit = String(n); P.q = ''; N.set('biz.pr', P); }
  let beepCtx = null;
  function beep(freq, dur) { try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; beepCtx = beepCtx || new C(); const ctx = beepCtx, o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(freq, ctx.currentTime); g.gain.setValueAtTime(0.06, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur); o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + dur); } catch (e) { } }

  /* ================================================================ */
  /* The tools, the chips between them and the page shell              */
  /* ================================================================ */
  /* These are the proper Tools destinations for the three features that used
     to be chrome buttons: Mock exams -> mocks, Local AI -> marker, Theme -> the
     theme shop registered by site/theme-shop.js. No second header UI here. */
  const list = [
    ['progress', 'My progress', 'Marks, skills breakdown, saved answers and CSV download.', 'Your progress'],
    ['checklist', 'Syllabus checklist', 'Rate every syllabus point and quiz yourself on the weak ones.', 'Your progress'],
    ['review', 'Review', 'Mistakes to revisit, your Wrong Only bank and answers to improve.', 'Your progress'],
    ['achievements', 'Achievements', 'Fourteen milestones with GIS Points to claim.', 'Your progress'],
    ['mocks', 'Mock exams', 'Timed Paper 1 and Paper 2 mocks, marked here on your device.', 'Exams and marking'],
    ['marker', 'Local AI marking', 'Paste any question and answer and get it marked by the local AI or the instant examiner.', 'Exams and marking'],
    ['papers', 'Specimen papers', 'Cambridge specimen papers, mark schemes, the syllabus and a revision guide.', 'Exams and marking'],
    ['quiz', 'MCQ challenge', 'The daily and weekly 60-second challenge, plus practice rounds.', 'Exams and marking'],
    ['drill', 'MCQ drill', 'Drill multiple-choice questions by section and topic, with a Wrong Only bank.', 'Exams and marking'],
    ['compare', 'For and against', 'Every method side by side, as notes or as flashcards.', 'Revision'],
    ['sheets', 'Chapter sheets', 'Printable chapter sheets for each section, with print or PDF.', 'Revision'],
    ['formulas', 'Formulas', 'All 17 syllabus formulas with live search.', 'Revision'],
    ['boss', 'Boss battle', 'Beat six Business bosses with the question bank and earn GIS Points.', 'Play and focus'],
    /* The 3D lab is its own page (learn/lab/), not a tool page inside the app: t[4] carries its real
       address so the Tools card and the chip row link straight to it. */
    ['lab3d', '3D lab', 'Walk the Hearth & Grain bakery: ingredients, packaging and energy, what the £2.50 loaf is made of.', 'Play and focus', 'lab/'],
    ['focus', 'Study space', 'A focus timer and a calm study room with ambient sound.', 'Play and focus'],
    ['themes', 'Theme shop', 'Five site themes; unlock with GIS Points.', 'Play and focus'],
  ];
  /* The "Take the tour" card for the Tools page. It is deliberately not in
     `list`: that array drives the tool-page chip row, whose order and count
     are pinned by tests/tools-nav.test.mjs. tour.js appends this card to the
     Tools page's "Also here" row instead, in the same .toolcard style. */
  const TOUR = { name: 'tour', title: 'Take the tour', description: 'A quick, skippable look at where everything lives.' };
  const CHIP = { progress: 'My progress', checklist: 'Checklist', review: 'Review', achievements: 'Achievements', mocks: 'Mock exams', marker: 'Local AI marking', papers: 'Specimen papers', quiz: 'MCQ challenge', drill: 'MCQ drill', compare: 'For and against', sheets: 'Chapter sheets', formulas: 'Formulas', boss: 'Boss battle', lab3d: '3D lab', focus: 'Study space', themes: 'Themes' };
  const ALIAS = { 'ai-marker': 'marker', archive: 'papers', 'chapter-sheets': 'sheets', 'boss-battle': 'boss', 'study-space': 'focus', dashboard: 'progress', mistakes: 'review' };
  const info = name => list.find(t => t[0] === name);
  const crumbs = title => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#business">Business</a><span><a href="#tools">Tools</a></span><span>${esc(title)}</span></nav>`;
  /* the tools of the same group; the rest are in the Menu and on the Tools page */
  const jump = name => `<nav class="bt-jump" aria-label="Tools">${list.map(t => `<a class="chip${t[0] === name ? ' is-on' : ''}${t[3] === (info(name) || [])[3] ? '' : ' is-far'}" href="${t[4] || '#tool/' + t[0]}"${t[0] === name ? ' aria-current="page"' : ''}>${esc(CHIP[t[0]] || t[1])}</a>`).join('')}<a class="chip bt-jump-all" href="#tools">All tools</a></nav>`;
  const navHtml = name => {
    const t = info(name);
    if (!t) return '';
    return crumbs(t[1]) + jump(name);
  };
  function shell(name, t) {
    return `<div class="page bt-page bt-${name}" data-bt-page="${name}">${crumbs(t[1])}<header class="bt-head"><p class="kicker">${esc(t[3])}</p><h1>${esc(t[1])}</h1></header>${jump(name)}<div class="bt-body"><p class="def-wait">Loading…</p></div></div>`;
  }
  const PAGES = {};
  function fail(body, err) { if (body && body.isConnected) body.innerHTML = `<div class="bt-empty panel"><h2>This page did not load</h2><p>${esc((err && err.message) || err || 'Something went wrong.')} Check your connection and try again.</p><a class="btn small" href="#tools">Back to Tools</a></div>`; }
  function render(name, host, arg) {
    name = ALIAS[name] || name; let t = info(name);
    if (!t || !PAGES[name]) { name = 'progress'; t = info(name); }
    document.title = `${t[1]} · EcBiz Business`;
    host.innerHTML = shell(name, t);
    const root = host.querySelector('.bt-page'), body = root.querySelector('.bt-body'), cleans = [];
    /* Bring the active tool chip into the opaque part of the horizontal nav row
       by moving ONLY the row's own scrollLeft (never scroll the page sideways). */
    try {
      const nav = root.querySelector('.bt-jump'), on = nav && nav.querySelector('.chip.is-on');
      if (nav && on) {
        const nr = nav.getBoundingClientRect(), cr = on.getBoundingClientRect(), padL = 20, padR = 28;
        if (cr.left < nr.left + padL) nav.scrollLeft += (cr.left - nr.left) - padL;
        else if (cr.right > nr.right - padR) nav.scrollLeft += (cr.right - nr.right) + padR;
        if (nav.scrollLeft < 0) nav.scrollLeft = 0;
      }
    } catch (e) { }
    root.addEventListener('click', e => { const u = e.target.closest('[data-bt-unit]'); if (u) practiceUnit(u.dataset.btUnit); });
    const ctx = { root, body, arg: arg == null ? '' : String(arg), cleanup: f => cleans.push(f), alive: () => root.isConnected };
    try { const r = PAGES[name](ctx); if (typeof r === 'function') cleans.push(r); else if (r && typeof r.then === 'function') r.catch(err => fail(body, err)); }
    catch (err) { console.error(err); fail(body, err); }
    return () => { cleans.splice(0).forEach(f => { try { f(); } catch (e) { } }); };
  }

  /* information pages — G10: export / sources / help rendered through the
     shared info-pages module (also reachable as #info/<name> in app.js). */
  ['export', 'sources', 'help'].forEach(name => {
    PAGES[name] = ({ body, cleanup }) => {
      if (!window.BizInfoPages) { body.innerHTML = '<div class="bt-empty panel"><p>The information pages did not load. Reload to try again.</p></div>'; return; }
      const stop = window.BizInfoPages.mount(body, name);
      if (typeof stop === 'function') cleanup(stop);
      return stop;
    };
  });
  PAGES.info = ({ body, arg, cleanup }) => {
    const name = String(arg || '').split('/')[0] || 'help';
    if (!window.BizInfoPages || !window.BizInfoPages.isPage(name)) { body.innerHTML = '<div class="bt-empty panel"><p>Page not found.</p></div>'; return; }
    const stop = window.BizInfoPages.mount(body, name);
    if (typeof stop === 'function') cleanup(stop);
    return stop;
  };

  /* ================================================================ */
  /* progress — My progress (js/views/progress.js)                     */
  /* ================================================================ */
  const AO_META = [{ key: 'ao1', name: 'Knowledge', desc: 'Vocabulary and definitions' }, { key: 'ao2', name: 'Application', desc: 'Case study integration' }, { key: 'ao3', name: 'Analysis', desc: 'Causal chains of reasoning' }, { key: 'ao4', name: 'Evaluation', desc: 'Justified recommendations' }];
  const RECORD_FIELDS = ['studentAnswer', 'answer', 'questionTitle', 'question', 'prompt', 'result', 'totalScore', 'aoBreakdown', 'maxMarks', 'marks', 'wordCount', 'timeSpentSeconds'];
  /* keys that hold question banks or settings, not answers (the old dashboard counted some of them by mistake) */
  const NOT_ANSWERS = /^ecbiz_(mcq_review|mcq_wrong|mcq_completed|mcq_correct|mcq_acc_answered|mcq_acc_correct|mcq_by_source|mcq_migrated_v1|mcq_migrated_v2|boss_wrong_questions|question_flags|flagged_question_ids|quickquiz_state|challenge_history|finance_exam_draft|recall_ratings|claimed_achievements|avatar_customization|bookmarked_questions|boss_filters|mocks_results)$/;
  const looksLikeRecord = v => isObj(v) && RECORD_FIELDS.some(f => has(v, f));
  const parseV = raw => { try { return JSON.parse(raw); } catch (e) { return raw; } };
  function normalise(raw, sourceKey) {
    const r = isObj(raw) ? raw : {}; let result = r.result; if (typeof result === 'string') result = parseV(result); if (!isObj(result)) result = r;
    const ao = result.aoBreakdown || r.aoBreakdown || {};
    let answer = r.studentAnswer; if (answer == null) answer = r.answer; if (answer == null && typeof raw === 'string') answer = raw; answer = answer == null ? '' : String(answer); if (answer === '[object Object]') answer = '';
    let maxMarks = result.maxMarks; if (maxMarks == null) maxMarks = r.marks; if (maxMarks == null) maxMarks = r.maxMarks;
    let notes = result.examinerNotes; if (notes == null) notes = r.examinerNotes;
    const breakdown = {}; AO_META.forEach(m => { const p = ao[m.key] || {}; breakdown[m.key] = { score: num(p.score), max: num(p.max) }; });
    return { id: String(r.id || ''), questionId: String(r.questionId || ''), questionTitle: String(r.questionTitle || r.question || r.title || r.prompt || r.questionId || sourceKey), questionText: String(r.questionPrompt || r.questionText || r.scenarioContext || ''),
      paper: r.paper != null ? r.paper : (r.paperNumber != null ? r.paperNumber : ''), unit: String(r.unit || ''), wordCount: num(r.wordCount) || words(answer), timeSpentSeconds: num(r.timeSpentSeconds), timestamp: String(r.timestamp || result.evaluatedAt || ''),
      studentAnswer: answer, totalScore: num(result.totalScore != null ? result.totalScore : r.totalScore), maxMarks: num(maxMarks), examinerNotes: notes == null ? '' : String(notes), ao: breakdown, hasAO: !!(ao.ao1 || ao.ao2 || ao.ao3 || ao.ao4), fullResult: result,
      marks: num(r.marks != null ? r.marks : maxMarks), percentage: num(result.percentage != null ? result.percentage : (num(maxMarks) > 0 ? Math.round(num(result.totalScore) / num(maxMarks) * 100) : 0)), source: 'workspace' };
  }
  const ratingCount = v => !isObj(v) ? 0 : Object.keys(v).filter(k => { const x = v[k]; return isObj(x) ? (x.rating !== undefined || x.score !== undefined) : (x === true || (x !== '' && x != null && num(x) > 0) || typeof x === 'string' && x !== ''); }).length;
  /* the study site's Practice saves {answer, score, at} per question id "scenario:part"; the mark value follows the paper's pattern */
  function writtenMax(id) { const [sid, part] = String(id).split(':'); if (/^P2/i.test(sid)) return /\(b\)/i.test(part || '') ? 12 : 8; return { a: 2, b: 4, c: 6, d: 8 }[String(part || '').toLowerCase()] || 0; }
  function writtenTitle(id) { const [sid, part] = String(id).split(':'); return `${/^P2/i.test(sid) ? 'Paper 2' : 'Paper 1'} · ${sid}${part ? ' · ' + (/^\w$/.test(part) ? '(' + part + ')' : part) : ''}`; }
  function collectData() {
    const records = [], drafts = [], ratings = [], submissionKeys = [], seen = {};
    const addDraft = (item, key) => { if (drafts.length >= 60) return; let text = '', title = key; if (isObj(item)) { text = item.answer != null ? item.answer : item.answerText != null ? item.answerText : item.studentAnswer != null ? item.studentAnswer : item.text != null ? item.text : ''; title = item.questionTitle || item.title || item.question || item.questionId || key; } else if (item != null) text = item; text = text == null ? '' : String(text); if (!text.trim()) return; drafts.push({ key: String(key), title: String(title), text }); };
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i); if (!key || key.indexOf('ecbiz_') !== 0 || NOT_ANSWERS.test(key)) continue;
        const raw = S.raw(key); if (raw === null) continue; const value = parseV(raw); let added = 0;
        if (/rating/i.test(key)) { const c = ratingCount(value); if (c > 0) ratings.push({ key, count: c }); continue; }
        const tryRecord = (item, src) => { if (!looksLikeRecord(item)) return; const rec = normalise(item, src), d = 'r:' + (rec.id || (rec.questionId + '|' + rec.timestamp) || src); if (has(seen, d)) return; seen[d] = 1; records.push(rec); added++; };
        if (Array.isArray(value)) value.forEach(it => tryRecord(it, key)); else if (looksLikeRecord(value)) tryRecord(value, key); else if (isObj(value)) Object.keys(value).forEach(k => { if (looksLikeRecord(value[k])) tryRecord(value[k], k); });
        if (added > 0 && /submission|result|response/i.test(key) && submissionKeys.indexOf(key) < 0) submissionKeys.push(key);
        if (added === 0 && /answer|draft/i.test(key)) { if (Array.isArray(value)) value.forEach(it => addDraft(it, key)); else if (isObj(value)) Object.keys(value).forEach(k => addDraft(value[k], k)); else if (typeof value === 'string') addDraft(value, key); }
      }
    } catch (e) { }
    const W = N.get('biz.written', {}) || {};
    Object.keys(W).forEach(id => {
      const v = W[id]; if (!isObj(v) || !String(v.answer || '').trim()) return;
      if (v.score == null) { addDraft({ answer: v.answer, questionTitle: writtenTitle(id) + ' (study site, not marked yet)' }, id); return; }
      const max = writtenMax(id);
      records.push({ id: 'site:' + id, questionId: id, questionTitle: writtenTitle(id), questionText: '', paper: /^P2/i.test(id) ? 2 : 1, unit: '', wordCount: words(v.answer), timeSpentSeconds: 0, timestamp: v.at ? new Date(v.at).toISOString() : '', studentAnswer: String(v.answer), totalScore: num(v.score), maxMarks: max, examinerNotes: 'Marked in the study site’s Practice. Open the question there to see the full feedback again.', ao: { ao1: { score: 0, max: 0 }, ao2: { score: 0, max: 0 }, ao3: { score: 0, max: 0 }, ao4: { score: 0, max: 0 } }, hasAO: false, fullResult: { totalScore: num(v.score), maxMarks: max }, marks: max, percentage: max ? Math.round(num(v.score) / max * 100) : 0, source: 'site' });
    });
    records.sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)));
    return { records, drafts, ratings, submissionKeys };
  }
  function siteNumbers() {
    const done = N.get('biz.done', []) || [], syl = N.get('biz.syl', []) || [];
    const lessons = window.BIZ && window.BIZ.LESSONS ? window.BIZ.LESSONS.length : 24;
    let cards = { mastered: 0, learning: 0, due: 0, total: 0 };
    try { const R = N.get('biz.cards', {}) || {}, ids = Object.keys(R); if (window.FreshCards && ids.length) { const s = window.FreshCards.summary('biz.cards', ids); cards = Object.assign({ total: ids.length }, s); } } catch (e) { }
    const mocks = S.arr('mocks_results');
    return { done: Array.isArray(done) ? done.length : 0, lessons, mcq: num(S.get('mcq_completed', 0)), mcqRight: num(S.get('mcq_correct', 0)), syl: Array.isArray(syl) ? syl.length : 0, cards, mocks, rated: Object.keys(S.obj('subpoint_ratings_v2')).length, focus: num(S.get('completed_focus_sessions', S.get('studySessions', 0))) };
  }
  /* Unit strength (progress.js, performance build): per unit, checklist ratings (hard 0, moderate 50, easy 100), marked
     answers and Wrong Only quiz entries are averaged, weighted by how much evidence each unit has */
  const unitOf = v => { const t = String(v == null ? '' : v); let m = /(?:unit|section)\s*([1-6])\b/i.exec(t) || /^\s*([1-6])(?:[\s.:-]|$)/.exec(t); return m ? +m[1] : 0; };
  const unitFromId = id => { const t = String(id == null ? '' : id); const m = /^\s*([1-6])(?:\.|\s|$)/.exec(t) || /(?:^|_)U([1-6])(?:_|$)/i.exec(t) || /(?:^|_)S(?:EC(?:TION)?)?([1-6])(?:_|$)/i.exec(t); return m ? +m[1] : 0; };
  function unitStrength(siteRecs) {
    const U = SECS.map(n => ({ unit: +n, title: SECTION_NAMES[n], sum: 0, ev: 0, attempts: 0 })), seen = {};
    const pctOf = r => { const res = isObj(r.result) ? r.result : r; if (res.percentage != null || r.percentage != null) return Math.max(0, Math.min(100, Math.round(num(res.percentage != null ? res.percentage : r.percentage)))); const mx = num(res.maxMarks != null ? res.maxMarks : (r.maxMarks != null ? r.maxMarks : r.marks)); return mx > 0 ? Math.round(num(res.totalScore != null ? res.totalScore : r.totalScore) / mx * 100) : null; };
    const add = l => (Array.isArray(l) ? l : []).forEach(r => { if (!isObj(r)) return; const k = r.id ? 'id:' + r.id : 'q:' + (r.questionId || '') + '|' + (r.timestamp || ''); if (seen[k]) return; seen[k] = 1; const c = unitOf(r.unit != null ? r.unit : (r.sectionCode != null ? r.sectionCode : r.section)); const p = pctOf(r); if (!c || p == null) return; U[c - 1].sum += p; U[c - 1].ev++; U[c - 1].attempts++; });
    add(S.get('submissions', [])); add(S.get('mocks_results', []));
    siteRecs.forEach(r => { const c = unitFromId(r.questionId); if (c && r.maxMarks) { U[c - 1].sum += r.percentage; U[c - 1].ev++; U[c - 1].attempts++; } });
    const R = S.obj(RATINGS_KEY); Object.keys(R).forEach(id => { const v = String(isObj(R[id]) ? R[id].rating : R[id]).toLowerCase(), s = v === 'easy' ? 100 : v === 'moderate' ? 50 : v === 'hard' ? 0 : null, c = unitFromId(id); if (s == null || !c) return; U[c - 1].sum += s; U[c - 1].ev++; U[c - 1].attempts++; });
    const W = S.obj('mcq_wrong'); Object.keys(W).forEach(id => { const c = unitFromId(id); if (!c) return; const ok = Array.isArray((W[id] || {}).correctDates) ? W[id].correctDates.length : 0, n = 1 + ok; U[c - 1].sum += Math.round(100 * ok / n); U[c - 1].ev++; U[c - 1].attempts += n; });
    U.forEach(u => { u.pct = u.ev ? Math.round(u.sum / u.ev) : null; u.label = u.pct == null ? '' : u.pct >= 80 ? 'Strong' : u.pct >= 50 ? 'Getting there' : 'Needs work'; });
    const ev = U.filter(u => u.pct != null); let hi = null, lo = null; ev.forEach(u => { if (!hi || u.pct > hi.pct) hi = u; if (!lo || u.pct < lo.pct) lo = u; });
    return `<h3 class="bt-h3">Unit strength</h3><p class="hm-note">Based on your marked answers, checklist ratings and quiz results, in syllabus order.${ev.length >= 2 ? ` Needs work: Unit ${lo.unit} ${esc(lo.title)}. Strongest: Unit ${hi.unit} ${esc(hi.title)}.` : ''}</p><div class="bt-units">${U.map(u => `<a class="bt-unit" href="#s${u.unit}" style="${secHue(u.unit)}"><span class="bt-unit-n">${u.unit}</span><span class="bt-unit-m"><b>${esc(u.title)}${ev.length >= 2 && u === hi ? ' <i class="bt-pill">Strongest unit</i>' : ''}</b><span class="meter"><i style="--v:${u.pct || 0}%"></i></span><small>${u.pct == null ? 'No data yet · 0 attempts' : plural(u.attempts, 'attempt') + ' · ' + u.label}</small></span><b class="bt-unit-p">${u.pct == null ? '—' : u.pct + '%'}</b></a>`).join('')}</div>`;
  }
  /* Ranked weakest topics (item 11). Two merged sources:
     - syllabus points rated Hard or Moderate in the checklist (the page's own
       per-topic evidence; unrated points are never listed);
     - practice accuracy per unit, from the records the unit buckets use.
     Order: rated-hard points, then rated-moderate points, then units by
     ascending accuracy; ties by fewer attempts, then name. Read-only. */
  const WEAK_CAP = 8;
  const WEAK_RANK = { hard: 0, moderate: 1 };
  function weakTopics(recs, syl, rv) {
    const by = {}, seen = {};
    (Array.isArray(syl) ? syl : []).forEach(p => {
      if (!isObj(p) || p.id == null) return;
      const rating = String((rv || {})[p.id] || '').toLowerCase();
      if (!has(WEAK_RANK, rating)) return;
      const section = unitOf(p.sectionCode) || unitFromId(p.id);
      by['p:' + p.id] = {
        kind: 'point', rank: WEAK_RANK[rating], rating: rating,
        name: String(p.text || p.subtopicTitle || p.id),
        section: section, subtopic: String(p.subtopicCode || ''),
        unit: section, attempts: 0, pct: null
      };
    });
    (Array.isArray(recs) ? recs : []).forEach(r => {
      if (!isObj(r) || !(num(r.maxMarks) > 0)) return;
      const k0 = (r.id || r.questionId || '') + '|' + (r.timestamp || '') + '|' + r.totalScore + '|' + r.maxMarks;
      if (seen[k0]) return; seen[k0] = 1;
      const unit = unitOf(r.unit) || unitFromId(r.questionId || r.id);
      if (!unit || !SECTION_NAMES[unit]) return;
      const k = 'u' + unit;
      const b = by[k] || (by[k] = { kind: 'unit', rank: 2, unit: unit, name: SECTION_NAMES[unit], score: 0, max: 0, attempts: 0 });
      b.score += num(r.totalScore); b.max += num(r.maxMarks); b.attempts++;
    });
    return Object.keys(by).map(k => {
      const b = by[k];
      if (b.kind === 'unit') { b.pct = Math.max(0, Math.min(100, Math.round(b.score / b.max * 100))); delete b.score; delete b.max; }
      return b;
    }).sort((a, b) => {
      if (a.rank !== b.rank) return a.rank - b.rank;
      if (a.kind === 'unit' && a.pct !== b.pct) return a.pct - b.pct;
      if (a.attempts !== b.attempts) return a.attempts - b.attempts;
      return a.name < b.name ? -1 : (a.name > b.name ? 1 : 0);
    });
  }
  function weakSection(recs, showAll, syl, rv) {
    const topics = weakTopics(recs, syl, rv);
    const head = '<h2>Weakest topics first</h2><p class="hm-note">Rated-hard syllabus points first, then rated-moderate points, then units by lowest accuracy. Unrated points are not listed.</p>';
    if (!topics.length) {
      return `<section class="bt-sec panel bt-pad biz-weak" id="pg-weak">${head}<div class="bt-empty"><p>This list appears after you rate a few syllabus points or answer some practice questions — it ranks the topics you find hardest.</p><a class="btn small" href="#tool/checklist">Rate syllabus points</a> <a class="btn small" href="#practice">Start practising</a></div></section>`;
    }
    const rows = showAll ? topics : topics.slice(0, WEAK_CAP);
    const list = rows.map((t, i) => {
      if (t.kind === 'point') {
        const dest = t.section ? '#tool/checklist/' + t.section : '#tool/checklist';
        return `<div class="bt-hist-row"><div><b title="${esc(t.name)}">${i + 1}. ${esc(t.name)}</b><small>Rated ${esc(t.rating)} · Section ${esc(t.section || '—')}${t.subtopic ? ' · ' + esc(t.subtopic) : ''}</small></div><span>${t.rating === 'hard' ? 'Hard' : 'Moderate'}</span><a class="chip" href="${dest}" title="Open the checklist at this point's section, where it has its own recall quiz">Practise this topic</a></div>`;
      }
      return `<div class="bt-hist-row"><div><b>${i + 1}. ${esc(t.name)}</b><small>Unit ${t.unit} · ${plural(t.attempts, 'attempt')}</small></div><span>${t.pct}%</span><a class="chip" href="#practice" data-bt-unit="${t.unit}">Practise this topic</a></div>`;
    }).join('');
    const more = topics.length > WEAK_CAP ? `<button type="button" class="chip" data-bt="weak">${showAll ? 'Show fewer' : 'Show all ' + topics.length + ' topics'}</button>` : '';
    return `<section class="bt-sec panel bt-pad biz-weak" id="pg-weak">${head}<div class="bt-hist biz-weak-list">${list}</div>${more}</section>`;
  }
  function buildCsv(data, syl, lessons) {
    const rows = [['Subject', 'Activity', 'Item', 'Status', 'Answer', 'Details', 'Updated at'], ['Fresh', 'GIS Points', 'Balance', String(balance()), '', '', ''], ['Business Studies', 'Quick Quiz', 'MCQs completed', S.raw('ecbiz_mcq_completed') || '0', '', '', ''], ['Business Studies', 'Quick Quiz', 'MCQs correct', mcqAnsweredLine(), '', '', '']];
    data.records.forEach(rec => rows.push(['Business Studies', rec.source === 'site' ? 'Exam practice (study site)' : 'Exam practice', rec.questionId || rec.questionTitle, rec.totalScore + '/' + rec.maxMarks, rec.studentAnswer, rec.questionTitle + '\n' + JSON.stringify(rec.fullResult || {}), rec.timestamp]));
    const rv = parseV(S.raw('ecbiz_subpoint_ratings_v2') || '{}') || {};
    (syl || []).forEach(p => rows.push(['Business Studies', 'Syllabus checklist', String(p.id), rv[p.id] || 'Unrated', '', String(p.text || ''), '']));
    const lp = parseV(S.raw('ecbiz_interactive_lessons_progress_v1') || '{}') || {};
    (lessons || []).forEach(l => { const p = lp[l.id]; if (p) rows.push(['Business Studies', 'Interactive lesson', l.id, p.rating || '', '', l.title, p.completedAt || '']); });
    const bw = parseV(S.raw('ecbiz_boss_wrong_questions') || '{}') || {};
    Object.keys(bw).forEach(id => { const r = bw[id] || {}; rows.push(['Business Studies', 'Boss Battle review', id, (r.missCount || 0) + ' misses', '', (r.question || '') + '\nAnswer: ' + (r.correctAnswer || ''), r.lastMissedAt ? new Date(r.lastMissedAt).toISOString() : '']); });
    const comp = parseV(S.raw('ecbiz_completed_questions') || '[]'); (Array.isArray(comp) ? comp : []).forEach(id => rows.push(['Business Studies', 'Completed question', id, 'Done', '', '', '']));
    data.drafts.forEach(d => rows.push(['Business Studies', 'Answer draft', d.key, 'In progress', d.text, '', '']));
    const site = siteNumbers(), doneIds = N.get('biz.done', []) || [];
    (Array.isArray(doneIds) ? doneIds : []).forEach(id => { const L = window.BIZ && window.BIZ.BY && window.BIZ.BY[id]; rows.push(['Business Studies', 'Study site lesson', L ? L.num : id, 'Done', '', L ? L.title : '', '']); });
    rows.push(['Business Studies', 'Study site multiple choice', 'Answered correctly', site.mcqRight + '/' + site.mcq, '', '', '']);
    (N.get('biz.syl', []) || []).forEach(id => rows.push(['Business Studies', 'Study site syllabus tick', id, 'Known', '', '', '']));
    return '﻿' + rows.map(r => r.map(csvCell).join(',')).join('\r\n');
  }
  PAGES.progress = ({ body }) => {
    const csvData = Promise.all([getJSON('syllabus-static.json').catch(() => []), getJSON('lessons.json').catch(() => [])]);
    let open = -1, weakAll = false, sylPoints = null;
    function draw() {
      const data = collectData(), recs = data.records, graded = recs.filter(r => r.maxMarks > 0);
      let earned = 0, max = 0; graded.forEach(r => { earned += r.totalScore; max += r.maxMarks; });
      const avg = max ? Math.round(earned / max * 100) : 0, grade = graded.length ? gradeFor(avg) : null, site = siteNumbers();
      const aoT = {}; AO_META.forEach(m => aoT[m.key] = { score: 0, max: 0 }); recs.forEach(r => { if (r.hasAO) AO_META.forEach(m => { aoT[m.key].score += r.ao[m.key].score; aoT[m.key].max += r.ao[m.key].max; }); });
      const mastered = S.arr('glossaryMastered').length, totalTerms = 275;
      const stat = (label, value, sub, link) => `<div class="bt-stat panel"><span class="kicker">${label}</span><b>${esc(value)}</b><span>${esc(sub)}</span>${link || ''}</div>`;
      const best = site.mocks.reduce((a, m) => Math.max(a, num(m.percentage)), 0);
      body.innerHTML = `
        <p class="bt-lede">Progress is saved in this browser, together with your earlier Business progress. Clearing site data removes it, so keep using the same browser and device.</p>
        <div class="bt-actions"><button type="button" class="btn small" data-bt="csv">Download progress CSV</button>${data.submissionKeys.length ? '<button type="button" class="chip bt-danger" data-bt="clear">Clear history</button>' : ''}<a class="chip" href="#tool/checklist">Syllabus checklist ${ARROW}</a><p class="bt-err" role="alert" hidden></p></div>
        <nav class="bt-anchors" aria-label="On this page"><a href="#" data-bt-to="pg-sum">Summary</a><a href="#" data-bt-to="pg-site">Study site</a><a href="#" data-bt-to="pg-skills">Skills breakdown</a><a href="#" data-bt-to="pg-hist">Saved answers</a></nav>
        <section class="bt-stats" id="pg-sum" aria-label="Progress summary">
          ${stat('Written questions practised', recs.length, 'Written 2, 4, 6, 8 and 12-mark answers only — multiple choice counts on the MCQ card', '<a href="#" data-bt-to="pg-hist">Review saved answers →</a>')}
          ${stat('Average mark', avg + '%', `${earned} / ${max} marks earned`, '<a href="#" data-bt-to="pg-skills">See marks by skill →</a>')}
          ${stat('Projected grade', grade ? grade.grade : '—', grade ? grade.label : 'Complete one question to see it', '<a href="#practice">Continue exam practice →</a>')}
          ${stat('0264 glossary mastery', `${mastered} / ${totalTerms}`, `${Math.round(mastered / totalTerms * 100)}% of the syllabus vocabulary mastered`, '<a href="#terms">Open key terms →</a>')}
        </section>
        <section class="bt-sec" id="pg-site"><h2>In the study site</h2><div class="bt-stats bt-stats-6">
          ${stat('Lessons done', `${site.done} / ${site.lessons}`, 'Marked as done in the lessons', '<a href="#business">All lessons →</a>')}
          ${stat('Multiple choice', String(site.mcq), `MCQs answered · ${mcqAnsweredLine()}`, '<a href="#tool/drill">MCQ drill →</a>')}
          ${stat('Checklist', `${site.rated} / 254`, `syllabus points rated · ${site.syl} ticked as known in lessons`, '<a href="#tool/checklist">Rate points →</a>')}
          ${stat('Flashcards', `${site.cards.mastered}`, `mastered · ${site.cards.learning || 0} learning · ${site.cards.due || 0} due`, '<a href="#flashcards">Flashcards →</a>')}
          ${stat('Mock exams', site.mocks.length, site.mocks.length ? `best ${best}% · last ${dateLabel(site.mocks[0].date)}` : 'None taken yet', '<a href="#tool/mocks">Take a mock →</a>')}
          ${stat('Focus sessions', site.focus, 'completed in the study space', '<a href="#tool/focus">Study space →</a>')}
        </div></section>
        <section class="bt-sec panel bt-pad" id="pg-skills"><h2>Skills breakdown</h2><div class="bt-ao">${AO_META.map(m => { const t = aoT[m.key], p = t.max ? Math.round(t.score / t.max * 100) : 0; return `<div class="bt-ao-card"><div><b>AO${m.key.slice(2)} ${m.name}</b><span>${p}%</span></div><span class="meter"><i style="--v:${p}%"></i></span><small>${t.score} / ${t.max} marks (${m.desc})</small></div>`; }).join('')}</div>${recs.some(r => r.source === 'site') ? '<p class="hm-note">Answers marked in the study site’s Practice count towards your marks and grade; their skills breakdown is shown with each result there.</p>' : ''}${unitStrength(recs.filter(r => r.source === 'site'))}</section>
        ${weakSection(recs, weakAll, sylPoints, S.obj(RATINGS_KEY))}
        <section class="bt-sec panel bt-pad" id="pg-hist"><h2>Saved answers and feedback</h2>
          ${!recs.length && !data.drafts.length ? `<div class="bt-empty"><p>No questions answered yet.</p><a class="btn small" href="#practice">Start your first question ${ARROW}</a></div>` : `<div class="bt-recs">${recs.map((r, i) => recHtml(r, i, open === i)).join('')}</div>`}
          ${data.drafts.length ? `<h3 class="bt-h3">Unmarked answer drafts</h3><div class="bt-recs">${data.drafts.map(d => `<details class="bt-rec"><summary><b>${esc(d.title)}</b><span>in progress</span></summary><p class="bt-answer">${esc(d.text)}</p><small class="bt-muted">Stored under ${esc(d.key)}</small></details>`).join('')}</div>` : ''}
        </section>`;
      body._data = data;
    }
    function recHtml(r, i, isOpen) {
      const mockRec = isMockRecord(r), me = mockRec ? mockEst(r.totalScore, num(r.maxMarks), r.paper) : null;
      const g = mockRec ? null : (r.maxMarks ? gradeFor(r.percentage) : null), bits = [r.timestamp ? dateLabel(r.timestamp) : '', r.wordCount + ' words', r.timeSpentSeconds ? 'Time ' + clock(r.timeSpentSeconds) : ''].filter(Boolean);
      const badge = me ? `<i class="bt-grade" data-g="${esc(me.grade)}"${me.proxy ? ' data-proxy="1"' : ''} title="${esc(me.proxy ? mockProxyText() : 'Grade estimate')}">${esc(me.grade)}</i>${me.proxy ? '<small class="bt-proxy-tag">proxy</small>' : ''}` : '';
      return `<div class="bt-rec${isOpen ? ' is-open' : ''}"><div class="bt-rec-top"><div><b>${esc(r.questionTitle)}</b><span>${esc(bits.join(' · '))}${me && me.proxy ? ' · 0450 proxy grade estimate' : ''}</span></div><div class="bt-rec-score"><span>${r.totalScore} / ${mockRec ? (r.maxMarks || '?') : (r.marks || r.maxMarks || '?')} marks</span>${mockRec ? badge : (g ? `<i class="bt-grade" data-g="${g.grade}">${g.grade}</i>` : '')}<button type="button" class="chip" data-bt="rec" data-i="${i}" aria-expanded="${isOpen}">${isOpen ? 'Collapse' : 'Review answer'}</button></div></div>
        ${isOpen ? `<div class="bt-rec-body">${me && me.proxy ? `<p class="hm-note" data-mock-proxy-note>${esc(mockProxyText())}</p><p class="bt-proxy-src">${mockSourceLink(me)}</p>` : ''}${r.questionText || r.paper !== '' || r.unit ? `<div class="bt-box"><h5>Question</h5>${r.paper !== '' || r.unit ? `<p class="bt-muted">${[r.paper !== '' ? 'Paper ' + esc(r.paper) : '', esc(r.unit)].filter(Boolean).join(' · ')}</p>` : ''}${r.questionText ? `<p class="bt-answer">${esc(r.questionText)}</p>` : ''}</div>` : ''}
          <div class="bt-box"><h5>Your answer</h5><p class="bt-answer">${r.studentAnswer ? esc(r.studentAnswer) : 'No answer text saved.'}</p></div>
          <div class="bt-box"><h5>Examiner assessment</h5><p>${esc(r.examinerNotes)}</p>${r.hasAO ? `<div class="bt-ao-mini">${AO_META.map(m => `<div><small>AO${m.key.slice(2)}</small><b>${r.ao[m.key].score} / ${r.ao[m.key].max}</b></div>`).join('')}</div>` : ''}${r.source === 'site' ? `<a class="chip" href="#practice${/^P2/i.test(r.questionId) ? '/p2' : ''}">Open Practice ${ARROW}</a>` : ''}</div></div>` : ''}</div>`;
    }
    body.addEventListener('click', e => {
      const to = e.target.closest('[data-bt-to]'); if (to) { e.preventDefault(); const t = document.getElementById(to.dataset.btTo); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      const b = e.target.closest('[data-bt]'); if (!b) return; const a = b.dataset.bt;
      if (a === 'rec') { const i = +b.dataset.i; open = open === i ? -1 : i; const y = scrollY; draw(); scrollTo(0, y); }
      else if (a === 'weak') { weakAll = !weakAll; const y = scrollY; draw(); scrollTo(0, y); }
      else if (a === 'csv') { const err = body.querySelector('.bt-err'); csvData.then(([syl, lessons]) => { const ls = []; (Array.isArray(lessons) ? lessons : Object.values(lessons || {})).forEach(s => (s && s.lessons || []).forEach(l => ls.push({ id: String(l.id), title: String(l.title || '') }))); try { download('fresh-business-studies-progress-' + todayUTC() + '.csv', buildCsv(body._data, syl, ls)); err.hidden = true; } catch (x) { err.textContent = 'This browser could not export your progress. Check whether site storage and downloads are available.'; err.hidden = false; } }); }
      else if (a === 'clear') { if (!confirm('Clear your saved exam answers and feedback from this browser? Checklist ratings, the study site’s Practice answers and everything else stay.')) return; body._data.submissionKeys.forEach(k => { try { if (k === 'ecbiz_submissions') localStorage.setItem(k, '[]'); else localStorage.removeItem(k); } catch (x) { } }); open = -1; draw(); }
    });
    /* The weakest-topics block needs the syllabus point titles; reuse the
       syllabus request the CSV export already makes, then redraw once. */
    csvData.then(([syl]) => {
      sylPoints = Array.isArray(syl) ? syl : [];
      if (body.isConnected) draw();
    }).catch(() => { });
    draw();
  };

  /* ================================================================ */
  /* checklist — Syllabus checklist (js/views/checklist.js)            */
  /* ================================================================ */
  const RATINGS_KEY = 'subpoint_ratings_v2';
  const RATE = [['hard', 'Hard'], ['moderate', 'Moderate'], ['easy', 'Easy']];
  const FILTERS = [['all', 'All points'], ['unrated', 'Unrated'], ['hard', 'Hard'], ['moderate', 'Moderate'], ['easy', 'Easy']];
  PAGES.checklist = ({ body, arg, alive, cleanup }) => {
    const st = { section: SECS.includes(arg) ? arg : 'all', filter: 'all', query: '', expanded: { '1.1': true }, ratings: S.obj(RATINGS_KEY), drill: null, answers: {}, summary: false };
    let all = [], groups = [], byId = {}, gloss = [], svData = null; const vids = new Map();
    const ticked = new Set(N.get('biz.syl', []) || []);
    const ratingOf = id => st.ratings[id] || 'unrated';
    const counts = l => { const o = { all: l.length, unrated: 0, hard: 0, moderate: 0, easy: 0 }; l.forEach(p => o[ratingOf(p.id)]++); return o; };
    function visible() { const w = st.query.toLowerCase().trim().split(/\s+/).filter(Boolean); const scoped = all.filter(p => (st.section === 'all' || p.sectionCode === st.section) && w.every(x => p.search.includes(x))); return { w, scoped, vis: st.filter === 'all' ? scoped : scoped.filter(p => ratingOf(p.id) === st.filter), counts: counts(scoped) }; }
    const rateBtns = id => `<div class="bt-rate" role="group" aria-label="Confidence">${RATE.map(([v, l]) => `<button type="button" data-bt="rate" data-id="${esc(id)}" data-v="${v}" data-r="${v}" aria-pressed="${ratingOf(id) === v}">${l}</button>`).join('')}</div>`;
    function glossFor(text) { const t = String(text || '').toLowerCase(); return gloss.find(g => { const n = String(g.term || '').toLowerCase(); return n && (n === t || t.includes(n)); }) || null; }
    function example(p) { const g = glossFor(p.text), out = []; if (g) { if (g.definition) out.push(esc(g.definition)); if (g.exampleContext) out.push('For example: ' + esc(g.exampleContext)); if (g.examAdvice) out.push('Exam tip: ' + esc(g.examAdvice)); } else if (p.markScheme) out.push(esc(p.markScheme)); return out.length ? out.join('<br>') : 'Identify the key business concept, explain how it works, and apply it to a relevant business example.'; }
    function guidance(p) { const g = glossFor(p.text); if (g) return `<p>${esc(g.definition)}</p>${g.exampleContext ? `<p>${esc(g.exampleContext)}</p>` : ''}${g.examAdvice ? `<p>${esc(g.examAdvice)}</p>` : ''}`; if (p.markScheme) return `<div class="mark-scheme">${esc(p.markScheme)}</div>`; return '<p>State the key idea, explain its effect on a business, and support it with a relevant example.</p>'; }
    function lessonFor(p) { const L = window.BIZ && window.BIZ.LESSONS ? window.BIZ.LESSONS.find(l => (l.codes || []).includes(p.topicCode)) : null; return L; }
    function sectionHtml(s, ids, searching) {
      const topics = s.topics.filter(t => t.points.some(p => ids.has(p.id))); if (!topics.length) return '';
      return `<section class="bt-cl-sec panel" style="${secHue(s.code)}"><header class="bt-cl-sechead"><h2><span>${esc(s.code)}</span>${esc(s.label)}</h2><a class="chip" href="#practice" data-bt-unit="${esc(s.code)}">Practise exam questions ${ARROW}</a></header>${topics.map(t => {
        const key = (searching ? 'f-' : '') + t.code, isOpen = has(st.expanded, key) ? st.expanded[key] : searching, rated = t.points.filter(p => st.ratings[p.id]).length, L = lessonFor(t.points[0]);
        return `<div class="bt-cl-topic"><button type="button" class="bt-cl-toggle" data-bt="topic" data-code="${esc(key)}" aria-expanded="${isOpen}"><span class="code-chip">${esc(t.code)}</span><b>${esc(t.title)}</b><small>${rated}/${t.points.length} rated</small><i aria-hidden="true">›</i></button>${isOpen ? `<div class="bt-cl-body"><div class="hm-row">${L ? `<a class="chip" href="#${L.id}">Lesson ${esc(L.num)} · ${esc(L.title)}</a>` : ''}<a class="chip" href="#practice" data-bt-unit="${esc(s.code)}">Practise exam questions ${ARROW}</a></div>${t.subtopics.map(sub => { const ps = sub.points.filter(p => ids.has(p.id)); return ps.length ? `<div class="bt-cl-sub"><h4><span>${esc(sub.code)}</span>${esc(sub.title)}${vids.has(sub.code) ? ` <a class="bt-vid" href="#films" title="${esc(vids.get(sub.code))}">▶ Video</a>` : ''}</h4><ul>${ps.map(p => `<li class="bt-cl-pt" data-r="${ratingOf(p.id)}"><p>${esc(p.text)}${ticked.has(p.id) ? ' <span class="bt-known" title="Ticked as known in a lesson">' + TICK + ' known</span>' : ''}</p><div class="bt-cl-acts">${rateBtns(p.id)}<button type="button" class="chip" data-bt="recall" data-id="${esc(p.id)}" aria-label="Recall: ${esc(p.text)}">Recall ${ARROW}</button></div></li>`).join('')}</ul></div>` : ''; }).join('')}</div>` : ''}</div>`;
      }).join('')}</section>`;
    }
    function dialogHtml() {
      const d = st.drill; if (!d || !d.points.length) return '';
      if (st.summary) return `<div class="bt-dlg-in"><header><div><p class="kicker">Active recall · review</p><h2>What a strong answer says</h2></div><button type="button" class="chip" data-bt="dclose" aria-label="Close">✕</button></header><div class="bt-dlg-scroll">${d.points.map((p, i) => { const a = st.answers[p.id] || ''; return `<section class="bt-dlg-item"><h3>${i + 1}. ${esc(p.text)}</h3><p><b>Your answer:</b> ${a ? esc(a) : '<em>Not answered</em>'}</p><div class="bt-box"><b>What you could have said:</b><br>${example(p)}</div><small class="bt-muted">Your rating: ${esc(ratingOf(p.id) === 'unrated' ? 'not rated' : ratingOf(p.id))}</small></section>`; }).join('')}</div><footer><button type="button" class="btn small" data-bt="dretry">Retry missed</button><button type="button" class="chip" data-bt="dclose">Back to checklist</button></footer></div>`;
      const i = Math.min(d.index, d.points.length - 1), p = d.points[i];
      return `<div class="bt-dlg-in"><header><div><p class="kicker">Active recall · ${i + 1} of ${d.points.length}</p><h2>${esc(p.subtopicTitle)}</h2></div><button type="button" class="chip" data-bt="dclose" aria-label="Close">✕</button></header><div class="bt-dlg-scroll"><p class="bt-recall-q">Explain what you remember about <b>${esc(p.text)}</b>.</p><label class="bt-label">Your answer<textarea class="bt-ta" data-bt-ans rows="4">${esc(st.answers[p.id] || '')}</textarea></label><details class="bt-box"><summary>Show guidance</summary>${guidance(p)}</details><p class="bt-muted">How confident are you now?</p>${rateBtns(p.id)}</div><footer><button type="button" class="chip" data-bt="dprev"${i === 0 ? ' disabled' : ''}>← Previous</button><a class="chip" href="#practice" data-bt-unit="${esc(p.sectionCode)}">Exam practice</a><button type="button" class="btn small" data-bt="dnext">${i + 1 === d.points.length ? 'Finish' : 'Next'} ${ARROW}</button></footer></div>`;
    }
    function drawDialog() { let dlg = body.querySelector('dialog.bt-dlg'); if (!st.drill) { if (dlg && dlg.open) dlg.close(); return; } dlg.innerHTML = dialogHtml(); if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } } const ta = dlg.querySelector('[data-bt-ans]'); if (ta && !st.summary) ta.focus(); }
    function draw() {
      const v = visible(), c = counts(all), rated = c.all - c.unrated, pct = c.all ? Math.round(rated / c.all * 100) : 0;
      const mastery = c.all ? Math.round(all.reduce((s, p) => { const r = ratingOf(p.id); return s + (r === 'easy' ? 100 : r === 'moderate' ? 60 : r === 'hard' ? 20 : 0); }, 0) / c.all) : 0;
      const searching = v.w.length > 0 || st.filter !== 'all', ids = new Set(v.vis.map(p => p.id));
      body.querySelector('.bt-cl-hero-n').innerHTML = `<div class="bt-cl-prog"><div><span>Points rated</span><b>${rated > 0 && pct === 0 ? '&lt;1' : pct}%</b></div><span class="meter"><i style="--v:${pct}%"></i></span><p>${rated} of ${c.all} syllabus points</p><p>Overall mastery: <b>${mastery}%</b> <small>(Easy 100 · Moderate 60 · Hard 20)</small></p></div>${c.hard ? `<button type="button" class="btn small" data-bt="hard">Review hard points (${c.hard}) ${ARROW}</button>` : ''}`;
      body.querySelector('.bt-cl-rail').innerHTML = `<button type="button" data-bt="sec" data-code="all" aria-pressed="${st.section === 'all'}"><b>All sections</b><small>${rated} of ${c.all} rated</small></button>${groups.map(s => `<button type="button" data-bt="sec" data-code="${s.code}" aria-pressed="${st.section === s.code}" style="${secHue(s.code)}"><span>${s.code}</span><b>${esc(s.label)}</b><small>${s.ids.filter(id => st.ratings[id]).length} of ${s.ids.length} rated</small></button>`).join('')}`;
      body.querySelector('.bt-cl-filters').innerHTML = FILTERS.map(([k, l]) => `<button type="button" data-bt="filter" data-v="${k}" data-r="${k}" aria-pressed="${st.filter === k}">${l} <small>${v.counts[k]}</small></button>`).join('');
      const topics = [...new Set(v.vis.map(p => p.topicCode))], allOpen = topics.length && topics.every(t => { const k = (searching ? 'f-' : '') + t; return has(st.expanded, k) ? st.expanded[k] : searching; });
      body.querySelector('.bt-cl-status').innerHTML = `<p role="status">${plural(v.vis.length, 'matching point')}</p><div class="hm-row">${topics.length ? `<button type="button" class="chip" data-bt="${allOpen ? 'collapse' : 'expand'}">${allOpen ? 'Collapse topics' : 'Expand topics'}</button>` : ''}${rated ? '<button type="button" class="chip bt-danger" data-bt="reset">Reset ratings</button>' : ''}<button type="button" class="chip" data-bt="csv">Export CSV</button><button type="button" class="btn small" data-bt="launch"${v.vis.length ? '' : ' disabled'}>Start recall</button></div>`;
      body.querySelector('.bt-cl-list').innerHTML = v.vis.length ? groups.map(s => sectionHtml(s, ids, searching)).join('') : '<div class="bt-empty panel"><h2>No matching points</h2><p>Try a different search, section or confidence filter.</p><button type="button" class="chip" data-bt="clearf">Clear filters</button></div>';
      if (window.BizChecklistVideo) window.BizChecklistVideo.mount(body, { videos: svData });
    }
    function startRecall(points) { if (!points.length) return; st.drill = { points: points.slice(), index: 0 }; st.answers = {}; st.summary = false; drawDialog(); }
    function rate(id, v) { if (!byId[id]) return; if (st.ratings[id] === v) delete st.ratings[id]; else { st.ratings[id] = v; earn(2, 'Checklist topic rated', 'checklist:' + id); } S.set(RATINGS_KEY, st.ratings); }
    function exportCsv() { const rows = [['ID', 'Section', 'Topic', 'Subtopic', 'Statement', 'Rating', 'Note']]; all.forEach(p => rows.push([p.id, p.sectionTitle, p.topicCode + ' ' + p.topicTitle, p.subtopicCode + ' ' + p.subtopicTitle, p.text, ratingOf(p.id) === 'unrated' ? '' : ratingOf(p.id), ticked.has(p.id) ? 'Ticked as known in a lesson' : ''])); download('ecbiz-syllabus-checklist.csv', '﻿' + rows.map(r => r.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(',')).join('\r\n'), 'text/csv;charset=utf-8;'); }
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-bt]'); if (!b || b.disabled) return; const a = b.dataset.bt, id = b.dataset.id;
      if (a === 'rate') { rate(id, b.dataset.v); const y = scrollY; draw(); if (st.drill) { const dlg = body.querySelector('dialog.bt-dlg'), r = dlg.querySelector('.bt-rate'); if (r) r.outerHTML = rateBtns(id); } scrollTo(0, y); }
      else if (a === 'recall') { if (byId[id]) startRecall([byId[id]]); }
      else if (a === 'hard') startRecall(all.filter(p => ratingOf(p.id) === 'hard'));
      else if (a === 'launch') startRecall(visible().vis);
      else if (a === 'topic') { st.expanded[b.dataset.code] = b.getAttribute('aria-expanded') !== 'true'; const y = scrollY; draw(); scrollTo(0, y); }
      else if (a === 'expand' || a === 'collapse') { const v = visible(), s = v.w.length > 0 || st.filter !== 'all'; [...new Set(v.vis.map(p => p.topicCode))].forEach(t => st.expanded[(s ? 'f-' : '') + t] = a === 'expand'); draw(); }
      else if (a === 'sec') { st.section = b.dataset.code; draw(); }
      else if (a === 'filter') { st.filter = b.dataset.v; draw(); }
      else if (a === 'clearf') { st.query = ''; st.section = 'all'; st.filter = 'all'; body.querySelector('.bt-cl-search input').value = ''; draw(); }
      else if (a === 'reset') { if (!confirm('Reset all Business syllabus confidence ratings?')) return; all.forEach(p => delete st.ratings[p.id]); S.set(RATINGS_KEY, st.ratings); draw(); }
      else if (a === 'csv') exportCsv();
      else if (a === 'dclose') { st.drill = null; st.summary = false; drawDialog(); }
      else if (a === 'dprev' && st.drill && st.drill.index > 0) { st.drill.index--; drawDialog(); }
      else if (a === 'dnext' && st.drill) { if (st.drill.index + 1 >= st.drill.points.length) st.summary = true; else st.drill.index++; drawDialog(); }
      else if (a === 'dretry' && st.drill) { let m = st.drill.points.filter(p => ratingOf(p.id) !== 'easy' || !String(st.answers[p.id] || '').trim()); if (!m.length) m = st.drill.points.slice(); st.drill = { points: m, index: 0 }; st.answers = {}; st.summary = false; drawDialog(); }
    });
    body.addEventListener('input', e => { if (e.target.matches('.bt-cl-search input')) { st.query = e.target.value; draw(); } else if (e.target.matches('[data-bt-ans]') && st.drill) { const p = st.drill.points[st.drill.index]; st.answers[p.id] = e.target.value; } });
    body.addEventListener('change', e => { if (e.target.matches('.bt-cl-select')) { st.section = e.target.value; draw(); } });
    return Promise.all([getJSON('syllabus-static.json'), getJSON('glossary.json').catch(() => []), getJSON('syllabus_videos.json').catch(() => null)]).then(([data, g, sv]) => {
      if (!alive()) return; svData = sv; gloss = Array.isArray(g) ? g : []; ((sv && sv.videos) || []).forEach(v => { if (v && v.chapter_code && !vids.has(v.chapter_code)) vids.set(v.chapter_code, v.video_title || 'Video'); });
      all = (data || []).map(p => ({ ...p, search: [p.sectionTitle, p.topicCode, p.topicTitle, p.subtopicCode, p.subtopicTitle, p.text].join(' ').toLowerCase() })); byId = {}; all.forEach(p => byId[p.id] = p);
      const si = {}, ti = {}, sti = {}; groups = [];
      all.forEach(p => { let s = si[p.sectionCode]; if (!s) { s = si[p.sectionCode] = { code: p.sectionCode, title: p.sectionTitle, label: p.sectionTitle.replace(/^\d+\.\s*/, ''), topics: [], ids: [] }; groups.push(s); } s.ids.push(p.id); const tk = p.sectionCode + '/' + p.topicCode; let t = ti[tk]; if (!t) { t = ti[tk] = { code: p.topicCode, title: p.topicTitle, subtopics: [], points: [] }; s.topics.push(t); } t.points.push(p); const sk = p.sectionCode + '/' + p.subtopicCode; let sub = sti[sk]; if (!sub) { sub = sti[sk] = { code: p.subtopicCode, title: p.subtopicTitle, points: [] }; t.subtopics.push(sub); } sub.points.push(p); });
      if (st.section !== 'all') { const s = groups.find(x => x.code === st.section); if (s && s.topics[0]) st.expanded[s.topics[0].code] = true; }
      body.innerHTML = `<section class="bt-cl-hero panel"><div><p class="kicker">Cambridge IGCSE Business · 0264</p><h2>Rate what you remember, then quiz yourself on the points that need more practice.</h2><p class="hm-note">Every point in the syllabus, in syllabus order. Your ratings are saved on this device.</p></div><div class="bt-cl-hero-n"></div></section>
        <div class="bt-cl-work"><aside class="bt-cl-side" aria-label="Syllabus sections"><h3 class="kicker">Syllabus sections</h3><select class="bt-cl-select" aria-label="Syllabus section"><option value="all">All sections</option>${groups.map(s => `<option value="${s.code}"${st.section === s.code ? ' selected' : ''}>${esc(s.title)}</option>`).join('')}</select><nav class="bt-cl-rail"></nav></aside>
        <div class="bt-cl-main"><div class="bt-cl-tools panel"><label class="bt-cl-search"><span class="sr">Search the syllabus</span><input type="search" placeholder="Search terms or topic codes" autocomplete="off"></label><div class="bt-cl-filters" role="group" aria-label="Filter by confidence"></div><div class="bt-cl-status"></div></div><div class="bt-cl-list"></div></div></div><dialog class="bt-dlg" aria-label="Active recall"></dialog>`;
      const dlg = body.querySelector('dialog.bt-dlg'); dlg.addEventListener('close', () => { if (st.drill) { st.drill = null; st.summary = false; } }); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
      draw();
      if (window.BizChecklistVideo) window.BizChecklistVideo.mount(body, { videos: svData, label: '▶ Video' });
      if (window.BizChecklistVideo && cleanup) cleanup(() => window.BizChecklistVideo.unmount());
    });
  };

  /* ================================================================ */
  /* The MCQ banks' shared records: Wrong Only, Mistake Review, Boss   */
  /* (quiz.js, boss.js, misc.js "review")                              */
  /* ================================================================ */
  const MASTERY_DAYS = 2;
  function readWrong() {
    const raw = S.get('mcq_wrong', {}), map = {};
    if (Array.isArray(raw)) { raw.forEach(id => { if (typeof id === 'string') map[id] = { id, correctDates: [], missedAt: Date.now() }; }); S.set('mcq_wrong', map); return map; }
    if (isObj(raw)) Object.keys(raw).forEach(id => { const v = raw[id] || {}; const e = { id, correctDates: Array.isArray(v.correctDates) ? v.correctDates : [], missedAt: typeof v.missedAt === 'number' ? v.missedAt : Date.now() }; if (v.source) e.source = v.source; if (isObj(v.sources)) e.sources = v.sources; map[id] = e; });
    return map;
  }
  const wrongIds = () => Object.keys(readWrong());
  function recordIncorrect(id, source) { if (!id) return; const m = readWrong(); const e = isObj(m[id]) ? m[id] : { id, correctDates: [] }; e.id = id; e.correctDates = []; e.missedAt = Date.now(); if (source) e.source = source; m[id] = e; S.set('mcq_wrong', m); }
  function recordCorrect(id) { const m = readWrong(), e = m[id]; if (!e) return { mastered: false, days: 0 }; const d = e.correctDates.slice(), t = localDay(); if (!d.includes(t)) d.push(t); if (d.length >= MASTERY_DAYS) { delete m[id]; S.set('mcq_wrong', m); return { mastered: true, days: d.length }; } e.correctDates = d; S.set('mcq_wrong', m); return { mastered: false, days: d.length }; }
  const bumpCompleted = () => S.set('mcq_completed', num(S.get('mcq_completed', 0)) + 1);
  /* Correct-answer counterpart and accuracy pair. Since the one-ledger change
     every surface writes these counters through BizMcq.record below — one call
     per countable answer, one flag driving the lifetime correct count and the
     accuracy pair, so they can never drift apart. These helpers stay only as
     the fallback for a page still running an older cached tools.js. */
  const bumpCorrect = () => S.set('mcq_correct', num(S.get('mcq_correct', 0)) + 1);
  const bumpAccuracy = ok => {
    S.set('mcq_acc_answered', num(S.get('mcq_acc_answered', 0)) + 1);
    if (ok) S.set('mcq_acc_correct', num(S.get('mcq_acc_correct', 0)) + 1);
  };
  const mcqAnsweredLine = () => {
    const done = num(S.get('mcq_completed', 0)), correct = num(S.get('mcq_correct', 0));
    /* One count, one percentage, both from the same two fields: correct over
       completed, rounded. Nothing answered yet means nothing to divide — show
       the plain count, not a fake 0%. The accuracy pair feeds nothing here. */
    if (!(done > 0)) return `${correct} correct`;
    return `${correct} correct, ${Math.round(correct / done * 100)}% accuracy`;
  };

  /* ONE recorder for every multiple-choice answer on the site (drill, challenge,
     boss, review, video recap, lesson quiz, quick quiz, home question, diagnostic).
     The only place that writes the MCQ counters, so the progress card's big number
     and grey line always move together. */
  const BizMcq = {
    record(rec) {
      rec = rec || {};
      const ok = !!rec.correct, src = String(rec.source || 'other').slice(0, 24), qid = rec.qid == null ? '' : String(rec.qid);
      S.set('mcq_completed', num(S.get('mcq_completed', 0)) + 1);
      if (ok) S.set('mcq_correct', num(S.get('mcq_correct', 0)) + 1);
      S.set('mcq_acc_answered', num(S.get('mcq_acc_answered', 0)) + 1);
      if (ok) S.set('mcq_acc_correct', num(S.get('mcq_acc_correct', 0)) + 1);
      if (!ok && qid) {
        const m = readWrong(), e = isObj(m[qid]) ? m[qid] : { id: qid, correctDates: [] };
        e.id = qid; e.correctDates = []; e.missedAt = Date.now(); e.source = src;
        const s = isObj(e.sources) ? e.sources : {}; s[src] = num(s[src]) + 1; e.sources = s;
        m[qid] = e; S.set('mcq_wrong', m);
      }
      const by = S.obj('mcq_by_source'), b = isObj(by[src]) ? by[src] : { answered: 0, correct: 0 };
      b.answered = num(b.answered) + 1; if (ok) b.correct = num(b.correct) + 1;
      by[src] = b; S.set('mcq_by_source', by);
    }
  };

  /* One-time catch-ups, each guarded by its own flag and run once. v1 raised
     the ledger to the study site's old biz.stats counts for visitors whose
     early answers were only counted there. v2 reconciles the two correct
     counters, which the old split ledgers had let drift a few apart; the card
     must show one number, so both take the higher value and stay equal (the
     recorder moves them together from then on). Neither pass ever double
     counts: each only raises a counter to a value, and each runs once. */
  (function migrateMcqLedger() {
    try {
      if (S.get('mcq_migrated_v2', false)) return;
      const st = N.get('biz.stats', { c: 0, cr: 0 }) || {};
      const c = Math.max(0, Math.floor(num(st.c))), cr = Math.max(0, Math.floor(num(st.cr)));
      if (c > 0) {
        if (num(S.get('mcq_completed', 0)) < c) S.set('mcq_completed', c);
        if (num(S.get('mcq_acc_answered', 0)) < c) S.set('mcq_acc_answered', c);
        if (num(S.get('mcq_correct', 0)) < cr) S.set('mcq_correct', cr);
        if (num(S.get('mcq_acc_correct', 0)) < cr) S.set('mcq_acc_correct', cr);
      }
      const cMax = Math.max(num(S.get('mcq_correct', 0)), num(S.get('mcq_acc_correct', 0)));
      if (num(S.get('mcq_correct', 0)) < cMax) S.set('mcq_correct', cMax);
      if (num(S.get('mcq_acc_correct', 0)) < cMax) S.set('mcq_acc_correct', cMax);
      S.set('mcq_migrated_v2', true);
    } catch (e) { }
  })();
  const reviewMap = () => S.obj('mcq_review');
  function reviewMiss(q, difficulty) { const m = reviewMap(), old = m[q.id] || {}, ks = LETTERS.filter(k => q.options && q.options[k] != null); m[q.id] = { id: q.id, question: q.question, options: ks.map(k => q.options[k]), correctIndex: ks.indexOf(q.correctOption), correctOption: q.correctOption, optionKeys: ks, chapter: q.chapter, unit: q.section, explanation: (q.explanation && q.explanation.correct_reason) || '', reason: '', difficulty, missedAt: Date.now(), missCount: num(old.missCount) + 1 }; S.set('mcq_review', m); }
  function bossMiss(q, difficulty) { const m = S.obj('boss_wrong_questions'), old = m[q.id] || {}; m[q.id] = { id: q.id, unit: q.section, chapter: q.chapter, difficulty, question: q.question, correctAnswer: q.correctAnswer || q.options[q.correctOption], missCount: num(old.missCount) + 1, lastMissedAt: Date.now() }; S.set('boss_wrong_questions', m); }
  function bossHit(id) { const m = S.obj('boss_wrong_questions'), e = m[id]; if (!e) return; if (num(e.missCount) <= 1) delete m[id]; else e.missCount = num(e.missCount) - 1; S.set('boss_wrong_questions', m); }
  /* one multiple-choice question, drawn the same way everywhere */
  const why = (q, letter) => { const x = q.explanation || {}; return letter === q.correctOption ? (x.correct_reason || '') : ((x.distractor_reasons || {})[letter] || ''); };
  function mcqCard(q, sel, opts) {
    opts = opts || {}; const answered = sel != null;
    return `<div class="bt-q"><p class="bt-q-meta">${esc(opts.meta || ('Section ' + (q.section || secOfId(q.id)) + ' · ' + q.chapter))}</p><h3 class="bt-q-text">${esc(q.question)}</h3><div class="bt-opts">${LETTERS.filter(k => q.options[k] != null).map(k => { const ok = k === q.correctOption, me = k === sel, cls = answered ? (ok ? ' is-right' : me ? ' is-wrong' : ' is-dim') : ''; const r = answered && (ok || me) ? why(q, k) : ''; return `<button type="button" class="bt-opt${cls}" data-bt="${opts.act || 'answer'}" data-k="${k}"${answered ? ' disabled' : ''}><i>${answered && ok ? TICK : answered && me ? '✕' : k}</i><span>${esc(q.options[k])}${r ? `<small>${ok ? 'Why correct: ' : 'Why wrong: '}${esc(r)}</small>` : ''}</span></button>`; }).join('')}</div></div>`;
  }

  /* ================================================================ */
  /* review — Mistake Review (misc.js "review")                        */
  /* ================================================================ */
  PAGES.review = ({ body, alive }) => {
    const st = { tab: 'mistakes', view: 'list', ids: [], idx: 0, sel: null, fb: null, notice: '', active: null };
    const entries = () => { const m = reviewMap(); return Object.keys(m).map(id => { const e = m[id]; if (isObj(e) && !e.id) e.id = id; return e; }).filter(isObj).sort((a, b) => num(b.missedAt) - num(a.missedAt)); };
    const save = m => S.set('mcq_review', m);
    /* A reviewed question must always show its own options. Older saved entries
       (or entries written with a different option order) could mix options from
       other questions; resolve every entry against the MCQ bank by its ID and
       rebuild the option list in place whenever it does not match. */
    function repairReviewEntries() {
      const m = reviewMap(), list = Object.keys(m).map(id => m[id]).filter(isObj);
      if (!list.length) return;
      const bySec = {};
      list.forEach(e => { const s = secOfId(e.id); if (s) (bySec[s] = bySec[s] || []).push(e); });
      Promise.all(Object.keys(bySec).map(n => mcqSection(n).catch(() => []))).then(parts => {
        if (!alive()) return;
        const bank = {};
        parts.forEach(p => p.forEach(q => { bank[q.id] = q; }));
        let changed = false;
        list.forEach(e => {
          const q = bank[e.id]; if (!q || !q.options) return;
          const ks = LETTERS.filter(k => q.options[k] != null);
          const bankOpts = ks.map(k => q.options[k]);
          const bankIdx = ks.indexOf(q.correctOption);
          const mine = Array.isArray(e.options) ? e.options : [];
          const sorted = a => a.slice().sort();
          const sameSet = mine.length === bankOpts.length && sorted(mine).join('\u0001') === sorted(bankOpts).join('\u0001');
          const sameKey = num(e.correctIndex) === bankIdx && mine[bankIdx] === bankOpts[bankIdx];
          if (!sameSet || !sameKey || typeof e.question !== 'string') {
            e.options = bankOpts; e.correctIndex = bankIdx; e.correctOption = q.correctOption; e.optionKeys = ks;
            if (q.question) e.question = q.question;
            changed = true;
          }
        });
        if (changed) { save(m); draw(); }
      }).catch(() => { });
    }
    function moveToWrong(id) { const m = reviewMap(); if (!m[id]) return; delete m[id]; save(m); const w = readWrong(); w[id] = { id, correctDates: [], missedAt: Date.now() }; S.set('mcq_wrong', w); st.notice = `Moved to MCQ Wrong Only. Answer it correctly on ${MASTERY_DAYS} different days to clear it.`; }
    const optList = (e, practice) => `<div class="bt-opts">${(Array.isArray(e.options) ? e.options : []).map((o, i) => { const ok = i === num(e.correctIndex), me = st.sel === i; if (!practice) return `<div class="bt-opt${ok ? ' is-right' : ''}"><i>${ok ? TICK : LETTERS[i]}</i><span>${esc(o)}</span></div>`; const cls = st.fb ? (ok ? ' is-right' : me ? ' is-wrong' : ' is-dim') : ''; return `<button type="button" class="bt-opt${cls}" data-bt="ans" data-i="${i}"${st.fb ? ' disabled' : ''}><i>${st.fb && ok ? TICK : st.fb && me ? '✕' : LETTERS[i]}</i><span>${esc(o)}</span></button>`; }).join('')}</div>`;
    function mistakes() {
      const E = entries();
      if (st.view === 'practice') {
        const e = reviewMap()[st.ids[st.idx]] || st.active;
        if (!e) return `<div class="bt-empty panel"><p>This question has already been cleared from your review list.</p><button type="button" class="btn small" data-bt="next">Continue ${ARROW}</button></div>`;
        return `<div class="panel bt-pad"><div class="bt-row-between"><b>Question ${st.idx + 1} of ${st.ids.length}</b><button type="button" class="chip" data-bt="list">← Back to review list</button></div><p class="bt-q-meta">${e.unit ? 'Section ' + esc(e.unit) + ' · ' : ''}${esc(e.chapter)}</p><h3 class="bt-q-text">${esc(e.question)}</h3>${optList(e, true)}${st.fb ? `<div class="fb ${st.fb.ok ? 'ok' : 'no'}" role="status"><b>${esc(st.fb.msg)}</b> ${esc(e.explanation)}</div><div class="hm-row"><button type="button" class="btn small" data-bt="next">${st.idx < st.ids.length - 1 ? 'Next question' : 'Finish practice'} ${ARROW}</button><button type="button" class="chip" data-bt="movep">Move to Wrong Only</button></div>` : ''}</div>`;
      }
      if (!E.length) return `<div class="bt-empty panel"><p class="kicker">Nothing to review</p><h2>Your review list is empty</h2><p>Any question you answer incorrectly in the Boss battle lands here for review and practice.</p><a class="btn small" href="#tool/boss">Play Boss battle ${ARROW}</a></div>`;
      return `<div class="bt-row-between"><p class="hm-note">${plural(E.length, 'mistake')} banked from the Boss battle.</p><div class="hm-row"><button type="button" class="btn small" data-bt="all">Practise all (${E.length})</button><button type="button" class="chip" data-bt="moveall">Move all to Wrong Only</button><button type="button" class="chip bt-danger" data-bt="clear">Clear review list</button></div></div><div class="bt-cards">${E.map(e => `<article class="panel bt-pad bt-mist"><div class="bt-row-between"><span class="bt-q-meta">${e.unit ? 'Section ' + esc(e.unit) + ' · ' : ''}${esc(e.chapter)} · missed ${num(e.missCount)}×</span><small class="bt-muted">${esc(dateLabel(e.missedAt))}</small></div><h3 class="bt-q-text">${esc(e.question)}</h3>${optList(e, false)}<p class="bt-scheme"><b>Mark scheme:</b> ${esc(e.explanation)}</p><div class="hm-row"><button type="button" class="chip" data-bt="one" data-id="${esc(e.id)}">Practise this</button><button type="button" class="chip" data-bt="move" data-id="${esc(e.id)}">Move to Wrong Only</button><button type="button" class="chip bt-danger" data-bt="remove" data-id="${esc(e.id)}">Remove</button></div></article>`).join('')}</div>`;
    }
    function wrongTab() {
      const W = readWrong(), ids = Object.keys(W).sort((a, b) => W[b].missedAt - W[a].missedAt);
      if (!ids.length) return `<div class="bt-empty panel"><h2>Your Wrong Only bank is empty</h2><p>Questions you get wrong in the MCQ drill go here. Each one leaves after you answer it correctly on ${MASTERY_DAYS} different days.</p><a class="btn small" href="#tool/drill">Open the MCQ drill ${ARROW}</a></div>`;
      return `<div class="bt-row-between"><p class="hm-note">${plural(ids.length, 'question')} in Wrong Only. Each needs a correct answer on ${MASTERY_DAYS} different days to clear.</p><a class="btn small" href="#tool/drill/wrong">MCQ drill: Wrong Only ${ARROW}</a></div><div class="bt-cards" data-bt-wrong>${ids.slice(0, 60).map(id => `<article class="panel bt-pad" data-qid="${esc(id)}"><div class="bt-row-between"><span class="bt-q-meta">${esc(id)}</span><small class="bt-muted">${W[id].correctDates.length}/${MASTERY_DAYS} days correct</small></div><p class="def-wait">Loading the question…</p></article>`).join('')}</div>${ids.length > 60 ? `<p class="hm-note">And ${ids.length - 60} more.</p>` : ''}`;
    }
    function answersTab() {
      const d = collectData(), low = d.records.filter(r => r.maxMarks && r.percentage < 60), bm = S.arr('bookmarked_questions');
      return `<p class="hm-note">Marked answers that scored under 60%, answers you started but did not mark, and questions you bookmarked. Try each one again in Practice.</p>
        ${low.length ? `<h3 class="bt-h3">Answers to improve (${low.length})</h3><div class="bt-recs">${low.slice(0, 40).map(r => `<details class="bt-rec"><summary><b>${esc(r.questionTitle)}</b><span>${r.totalScore} / ${r.maxMarks} · ${r.percentage}%</span></summary>${r.questionText ? `<p class="bt-answer">${esc(r.questionText)}</p>` : ''}<div class="bt-box"><h5>Your answer</h5><p class="bt-answer">${esc(r.studentAnswer || 'No answer text saved.')}</p></div>${r.examinerNotes ? `<p class="hm-note">${esc(r.examinerNotes)}</p>` : ''}<a class="chip" href="#practice${/^P2/i.test(r.questionId) || r.paper == 2 ? '/p2' : ''}">Try it again in Practice ${ARROW}</a></details>`).join('')}</div>` : ''}
        ${d.drafts.length ? `<h3 class="bt-h3">Started, not marked (${d.drafts.length})</h3><div class="bt-recs">${d.drafts.map(x => `<details class="bt-rec"><summary><b>${esc(x.title)}</b><span>${words(x.text)} words</span></summary><p class="bt-answer">${esc(x.text)}</p><a class="chip" href="#practice">Finish it in Practice ${ARROW}</a></details>`).join('')}</div>` : ''}
        ${bm.length ? `<h3 class="bt-h3">Bookmarked questions (${bm.length})</h3><div class="hm-row">${bm.map(id => `<a class="chip" href="#practice" title="Bookmarked">${esc(id)}</a>`).join('')}</div>` : ''}
        ${!low.length && !d.drafts.length && !bm.length ? `<div class="bt-empty panel"><h2>Nothing to revisit yet</h2><p>Answers you score under 60% on will appear here.</p><a class="btn small" href="#practice">Exam practice ${ARROW}</a></div>` : ''}`;
    }
    function fillWrong() {
      const box = body.querySelector('[data-bt-wrong]'); if (!box) return; const ids = [...box.querySelectorAll('[data-qid]')].map(n => n.dataset.qid), secs = [...new Set(ids.map(secOfId).filter(Boolean))];
      Promise.all(secs.map(n => mcqSection(n).catch(() => []))).then(parts => { if (!alive() || !box.isConnected) return; const by = {}; parts.forEach(p => p.forEach(q => by[q.id] = q)); box.querySelectorAll('[data-qid]').forEach(n => { const q = by[n.dataset.qid], w = n.querySelector('.def-wait'); if (!w) return; if (!q) { w.textContent = 'This question is no longer in the bank.'; return; } const d = document.createElement('div'); d.innerHTML = `<h3 class="bt-q-text">${esc(q.question)}</h3><p class="bt-scheme"><b>Answer:</b> ${esc(q.correctOption)}. ${esc(q.options[q.correctOption])}</p><p class="hm-note">${esc(why(q, q.correctOption))}</p>`; w.replaceWith(d); }); });
    }
    function draw() {
      const n = entries().length, w = wrongIds().length;
      body.innerHTML = `<p class="bt-lede">Practise a mistake here until you are happy with it, then move it to <b>Wrong Only</b> to drill it in the MCQ bank. A question leaves Wrong Only after you answer it correctly on ${MASTERY_DAYS} different days; getting it wrong resets the count.</p>
        <div class="seg bt-tabs" role="tablist"><button type="button" role="tab" data-bt="tab" data-v="mistakes" class="${st.tab === 'mistakes' ? 'is-on' : ''}" aria-selected="${st.tab === 'mistakes'}">Mistakes · ${n}</button><button type="button" role="tab" data-bt="tab" data-v="wrong" class="${st.tab === 'wrong' ? 'is-on' : ''}" aria-selected="${st.tab === 'wrong'}">Wrong Only · ${w}</button><button type="button" role="tab" data-bt="tab" data-v="answers" class="${st.tab === 'answers' ? 'is-on' : ''}" aria-selected="${st.tab === 'answers'}">Answers to revisit</button></div>
        ${st.notice ? `<div class="fb ok bt-gap" role="status">${esc(st.notice)}</div>` : ''}<div class="bt-tabbody">${st.tab === 'mistakes' ? mistakes() : st.tab === 'wrong' ? wrongTab() : answersTab()}</div>`;
      if (st.tab === 'wrong') fillWrong();
    }
    function start(ids) { if (!ids.length) return; st.ids = ids.slice(); st.idx = 0; st.sel = null; st.fb = null; st.notice = ''; st.active = reviewMap()[ids[0]]; st.view = 'practice'; draw(); }
    function next() { if (st.idx < st.ids.length - 1) { st.idx++; st.sel = null; st.fb = null; st.active = reviewMap()[st.ids[st.idx]]; } else { st.view = 'list'; st.ids = []; st.fb = null; } draw(); }
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-bt]'); if (!b || b.disabled) return; const a = b.dataset.bt, id = b.dataset.id;
      if (a === 'tab') { st.tab = b.dataset.v; st.view = 'list'; st.notice = ''; draw(); }
      else if (a === 'list') { st.view = 'list'; st.fb = null; draw(); }
      else if (a === 'all') start(entries().map(x => x.id));
      else if (a === 'one') start([id]);
      else if (a === 'ans') { const m = reviewMap(), cur = m[st.ids[st.idx]] || st.active; if (!cur || st.fb) return; st.active = cur; st.sel = +b.dataset.i; const okR = st.sel === num(cur.correctIndex); mRecord(cur.id, okR); if (window.BizMcq) window.BizMcq.record({ correct: okR, source: 'review', qid: cur.id }); if (okR) { delete m[cur.id]; save(m); st.fb = { ok: true, msg: 'Correct. This question has been cleared from your review list.' }; } else { if (m[cur.id]) { m[cur.id].missCount = num(m[cur.id].missCount) + 1; m[cur.id].missedAt = Date.now(); save(m); } st.fb = { ok: false, msg: 'Not quite. It stays in your review list so you can try again another time.' }; } draw(); }
      else if (a === 'next') next();
      else if (a === 'move') { moveToWrong(id); draw(); }
      else if (a === 'movep') { if (st.active) moveToWrong(st.active.id); next(); }
      else if (a === 'moveall') { const E = entries(); E.forEach(x => moveToWrong(x.id)); st.notice = `Moved ${plural(E.length, 'question')} to MCQ Wrong Only.`; st.view = 'list'; draw(); }
      else if (a === 'remove') { const m = reviewMap(); delete m[id]; save(m); draw(); }
      else if (a === 'clear') { if (!confirm('Remove every question from your review list?')) return; save({}); st.notice = ''; draw(); }
    });
    draw();
    repairReviewEntries();
  };

  /* ================================================================ */
  /* achievements — 14 milestones (misc.js "achievements")             */
  /* ================================================================ */
  PAGES.achievements = ({ body }) => {
    let filter = 'all';
    function defs() {
      let subs = S.arr('submissions');
      if (!subs.length) { try { for (let i = 0; i < localStorage.length && subs.length < 100; i++) { const k = localStorage.key(i); if (!k || k.indexOf('ecbiz_') !== 0) continue; const v = parseV(S.raw(k)); if (Array.isArray(v)) v.forEach(it => { if (isObj(it) && (it.result || it.totalScore != null || it.aoBreakdown)) subs.push(it); }); } } catch (e) { } }
      const W = N.get('biz.written', {}) || {}; Object.keys(W).forEach(id => { const v = W[id]; if (isObj(v) && v.score != null) subs = subs.concat([{ result: { totalScore: num(v.score), maxMarks: writtenMax(id) } }]); });
      const rated = Object.keys(S.obj(RATINGS_KEY)).length, custom = S.get('avatar_customization', null);
      const styled = !!(isObj(custom) && ((Array.isArray(custom.unlockedItems) && custom.unlockedItems.length > 6) || custom.hairId !== 'hair-1' || custom.topId !== 'top-1' || custom.bottomId !== 'bot-1' || custom.shoeId !== 'shoe-1'));
      const mastered = S.arr('glossaryMastered').length + S.arr('mastered_terms').length + (siteNumbers().cards.mastered || 0);
      let hi = 0, ao2 = false;
      subs.forEach(s => { const r = isObj(s && s.result) ? s.result : s; if (!isObj(r)) return; let p = num(r.percentage); if (!p && num(r.maxMarks) > 0) p = Math.round(num(r.totalScore) / num(r.maxMarks) * 100); if (p > hi) hi = p; const ao = r.aoBreakdown || s.aoBreakdown || {}; if ((ao.ao2 && num(ao.ao2.score) > 0) || (r.ruleEnforcement && r.ruleEnforcement.appWordsPassed)) ao2 = true; });
      const ct = S.get('used_custom_timer', false), focus = Math.max(0, num(S.get('completed_focus_sessions', 0))), boss = Math.max(0, num(S.get('boss_battles_count', 0)));
      const d = (id, title, desc, cat, reward, icon, req, cur, href) => ({ id, title, desc, cat, reward, icon, req, href, cur: Math.max(0, Math.min(req, Math.floor(num(cur)))) });
      return [
        d('first_submission', 'First Exam Step', 'Submit your first Cambridge Paper 1 or Paper 2 question response.', 'exam', 5, '✍️', 1, subs.length, '#practice'),
        d('ao2_keyword_scan', 'Context Champion', 'Use real case study facts to meet the strict AO2 application rules.', 'exam', 5, '🎯', 1, ao2 ? 1 : 0, '#practice'),
        d('merit_scholar_70', 'Merit Scholar', 'Score 70% or higher on any Cambridge exam question response.', 'exam', 10, '🏅', 70, hi, '#practice'),
        d('distinction_full_marks', 'Distinction Mastery', 'Score full marks on any assessment question.', 'exam', 15, '🌟', 100, hi, '#practice'),
        d('submissions_5', 'Dedicated Candidate', 'Complete 5 or more question submissions.', 'exam', 10, '📚', 5, subs.length, '#practice'),
        d('submissions_10', 'Cambridge Veteran', 'Complete 10 or more marked question responses.', 'exam', 15, '🏆', 10, subs.length, '#tool/mocks'),
        d('checklist_5', 'Syllabus Triage', 'Rate 5 syllabus points (Easy, Moderate, Hard) in the 0264 checklist.', 'syllabus', 5, '📋', 5, rated, '#tool/checklist'),
        d('checklist_15', 'Confidence Auditor', 'Rate 15 syllabus points to pinpoint your knowledge gaps.', 'syllabus', 10, '🔍', 15, rated, '#tool/checklist'),
        d('checklist_25', 'Curriculum Cartographer', 'Rate 25 syllabus points across Sections 1 and 2.', 'syllabus', 15, '🗺️', 25, rated, '#tool/checklist'),
        d('focus_session_done', 'Deep Focus Novice', 'Complete at least one timed focus session in the study space.', 'focus', 5, '🎧', 1, focus, '#tool/focus'),
        d('custom_focus_time', 'Tailored Pacing', 'Choose your own focus length (such as 12, 13 or 15 minutes) in the study space.', 'focus', 5, '⏱️', 1, ct === true || ct === 'true' ? 1 : 0, '#tool/focus'),
        d('boss_battle_init', 'Arena Contender', 'Enter the Boss battle arena and fight the syllabus bosses.', 'combat', 5, '⚔️', 1, boss, '#tool/boss'),
        d('avatar_stylist', 'Cambridge Couturier', 'Personalise your student avatar.', 'scholar', 5, '🎨', 1, styled ? 1 : 0, ''),
        d('mastered_glossary_5', 'Terminology Master', 'Master 5 or more key Cambridge business terms (glossary or flashcards).', 'scholar', 5, '📖', 5, mastered, '#flashcards'),
      ];
    }
    function draw() {
      const cl = S.arr('claimed_achievements'), D = defs().filter(x => x.id !== 'avatar_stylist' || x.cur >= x.req || cl.includes(x.id));
      const stOf = x => { const done = x.cur >= x.req, c = cl.includes(x.id); return { done, c, can: done && !c }; };
      const ready = D.filter(x => stOf(x).can).length, shown = D.filter(x => { const s = stOf(x); return filter === 'claimable' ? s.can : filter === 'progress' ? !s.done : filter === 'claimed' ? s.c : true; });
      body.innerHTML = `<section class="bt-ach-top panel"><div><p class="kicker">Achievements and milestones</p><h2>Hit study targets, then claim bonus GIS Points.</h2></div><div class="bt-ach-n"><div><b>${D.filter(x => cl.includes(x.id)).length} / ${D.length}</b><span>claimed</span></div><div><b>◎ ${balance().toLocaleString('en-GB')}</b><span>GIS Points</span></div></div></section>
        <div class="bt-row-between bt-gap"><div class="seg" role="group" aria-label="Filter">${[['all', `All (${D.length})`], ['claimable', `Ready to claim${ready ? ' · ' + ready : ''}`], ['progress', 'In progress'], ['claimed', 'Claimed']].map(([k, l]) => `<button type="button" data-bt="f" data-v="${k}" class="${filter === k ? 'is-on' : ''}">${l}</button>`).join('')}</div>${ready ? `<button type="button" class="btn small" data-bt="all">Claim all rewards (${ready})</button>` : ''}</div>
        <div class="bt-ach-list">${shown.length ? shown.map(x => { const s = stOf(x), p = Math.min(100, Math.round(x.cur / x.req * 100)); return `<article class="bt-ach panel${s.can ? ' is-ready' : s.c ? ' is-claimed' : ''}"><span class="bt-ach-ico" aria-hidden="true">${x.icon}</span><div class="bt-ach-main"><div><b>${esc(x.title)}</b><span class="bt-pill">+${x.reward} GIS Points</span></div><p>${esc(x.desc)}</p><div class="bt-ach-bar"><span class="meter"><i style="--v:${p}%"></i></span><small>${x.cur} / ${x.req}</small></div></div><div class="bt-ach-act">${s.c ? `<span class="bt-claimed">${TICK} Claimed</span>` : s.can ? `<button type="button" class="btn small" data-bt="claim" data-id="${x.id}">Claim +${x.reward}</button>` : (x.href ? `<a class="chip" href="${x.href}">${p}% · keep going</a>` : `<span class="bt-muted">${p}% done</span>`)}</div></article>`; }).join('') : '<div class="bt-empty panel"><p>No achievements match this filter.</p></div>'}</div>`;
      body._defs = D;
    }
    function award(x) { const c = S.arr('claimed_achievements'); if (c.includes(x.id)) return 0; c.push(x.id); S.set('claimed_achievements', c); earn(x.reward, 'Achievement: ' + x.title, 'achievement:' + x.id).then(() => { if (body.isConnected) draw(); }); return x.reward; }
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-bt]'); if (!b) return; const a = b.dataset.bt;
      if (a === 'f') { filter = b.dataset.v; draw(); }
      else if (a === 'claim') { const x = body._defs.find(d => d.id === b.dataset.id); if (x && x.cur >= x.req && award(x)) { confetti(70); toast(`Claimed ${x.title}: +${x.reward} GIS Points`); draw(); } }
      else if (a === 'all') { let t = 0; body._defs.forEach(x => { if (x.cur >= x.req) t += award(x); }); if (t) { confetti(120); toast(`Claimed every reward ready: +${t} GIS Points`); } draw(); }
    });
    const onPts = () => { if (body.isConnected) draw(); }; addEventListener('fresh:gis-points-change', onPts);
    draw(); return () => removeEventListener('fresh:gis-points-change', onPts);
  };

  /* ================================================================ */
  /* papers — Document Archive (misc.js "archive")                     */
  /* ================================================================ */
  PAGES.papers = ({ body }) => {
    const docs = [
      { title: 'Cambridge IGCSE Business 0264 Specimen Paper 1 (2027)', desc: 'Official Cambridge examination Paper 1 (short answer and data response). 80 marks, 1 hour 30 minutes.', cat: 'Official 0264 specimen', specimen: true, url: 'https://www.cambridgeinternational.org/Images/718443-2027-specimen-paper-1.pdf', mark: 'https://www.cambridgeinternational.org/Images/718522-2027-specimen-paper-1-mark-scheme.pdf' },
      { title: 'Cambridge IGCSE Business 0264 Specimen Paper 2 (2027)', desc: 'Official Cambridge examination Paper 2 (case study). 80 marks, 1 hour 30 minutes, with a case insert.', cat: 'Official 0264 specimen', specimen: true, url: 'https://www.cambridgeinternational.org/Images/718446-2027-specimen-paper-2.pdf', mark: 'https://www.cambridgeinternational.org/Images/718525-2027-specimen-paper-2-mark-scheme.pdf', insert: 'https://www.cambridgeinternational.org/Images/718535-2027-specimen-paper-2-insert.pdf' },
      { title: 'Cambridge IGCSE Business Studies 0264 Syllabus (2027–2029)', desc: 'The full syllabus: assessment objectives AO1–AO4, subject content and grading.', cat: 'Official syllabus', url: 'https://www.cambridgeinternational.org/Images/718123-2027-2029-syllabus.pdf' },
    ];
    const link = (u, l, p) => `<a class="${p ? 'btn small' : 'chip'}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(l)} ↗</a>`;
    body.innerHTML = `<p class="bt-lede">Free access to the official Cambridge International 0264 specimen papers, mark schemes, case insert and syllabus, plus a revision guide. Cambridge papers open from Cambridge’s own site in a new tab.</p>
      <div class="bt-docs">${docs.map(d => `<article class="panel bt-doc"><div class="bt-row-between"><span class="tag">${esc(d.cat)}</span>${d.specimen ? '<span class="bt-pill">First exam 2027</span>' : ''}</div><h2>${esc(d.title)}</h2><p>${esc(d.desc)}</p><div class="hm-row">${link(d.url, d.local ? 'Open the PDF' : 'Question paper PDF', true)}${d.mark ? link(d.mark, 'Mark scheme PDF') : ''}${d.insert ? link(d.insert, 'Case study insert') : ''}</div></article>`).join('')}</div>
      <section class="panel bt-pad bt-gap"><h2 class="bt-h3">Cambridge portals</h2><p class="hm-note">Paper archives and PDFs come straight from the official Cambridge pages, and from the PapaCambridge archive of the earlier 0450 papers.</p><div class="hm-row">${link('https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-business-0264/', 'Cambridge 0264 qualification page')}${link('https://pastpapers.papacambridge.com/papers/caie/igcse-business-studies-0450', 'Old past papers archive (PapaCambridge, 0450)')}</div></section>
      <section class="panel bt-pad bt-gap"><h2 class="bt-h3">Practise in the same format here</h2><div class="hm-row"><a class="chip" href="#tool/mocks">Mock exams ${ARROW}</a><a class="chip" href="#practice">Paper 1 practice</a><a class="chip" href="#practice/p2">Paper 2 case studies</a><a class="chip" href="#tool/marker">Local AI marking</a></div></section>`;
  };

  /* ================================================================ */
  /* compare — Advantages, disadvantages and purpose (compare.js)      */
  /* ================================================================ */
  const RECALL_KEY = 'recall_ratings';
  const RECALL = [['easy', 'Easy', 'I can recall this'], ['medium', 'Medium', 'I remember some of it'], ['hard', 'Hard', 'I need to revise this']];
  PAGES.compare = ({ body, arg, alive }) => {
    const st = { section: SECS.includes(arg) ? arg : '1', mode: 'notes', query: '', topic: 'all', i: 0, flip: false, hint: false };
    let notes = []; const sums = {};
    const cap = s => { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };
    const hintOf = t => { const w = String(t || '').replace(/\*\*/g, '').trim().split(/\s+/); return w.slice(0, Math.max(1, Math.ceil(w.length * .25))).join(' '); };
    const secNotes = () => notes.filter(n => n.section === st.section);
    const hay = n => [n.name, n.topic, ...(n.purpose || []), ...(n.advantages || []), ...(n.disadvantages || []), ...(n.uses || [])].join(' ').toLowerCase();
    const cards = () => secNotes().flatMap(n => [['purpose', 'Purpose', 'Purpose of', n.purpose], ['advantages', 'Advantages', 'Advantages of', n.advantages], ['disadvantages', 'Disadvantages', 'Disadvantages of', n.disadvantages]].map(([k, l, p, items]) => ({ id: n.id + '-' + k, kind: k, label: l, title: p + ' ' + cap(n.name), topic: n.topic, items: items || [] })));
    const PROMPT = { purpose: 'What is the core role, definition or main objective of this in business?', advantages: 'What are the key benefits, strategic upsides or cost advantages?', disadvantages: 'What are the main drawbacks, limits or financial risks?' };
    const block = (k, label, items) => `<section class="bt-cmp-b" data-k="${k}"><h4><span>${label}</span><small>${plural((items || []).length, 'point')}</small></h4><ul>${(items || []).map(x => `<li>${md(x)}</li>`).join('')}</ul></section>`;
    function notesHtml() {
      const q = st.query.trim().toLowerCase(), vis = secNotes().filter(n => (st.topic === 'all' || n.topic === st.topic) && (!q || hay(n).includes(q))), topics = [...new Set(secNotes().map(n => n.topic))];
      const by = {}; vis.forEach(n => (by[n.topic] = by[n.topic] || []).push(n));
      return `<div class="bt-cmp-tools"><input type="search" class="bt-input" data-bt-q placeholder="Search a method or idea" value="${esc(st.query)}" aria-label="Search the notes"><select class="bt-input" data-bt-topic aria-label="Topic"><option value="all">All topics</option>${topics.map(t => `<option value="${esc(t)}"${st.topic === t ? ' selected' : ''}>Topic ${esc(t)}${sums[st.section + '|' + t] ? ' · ' + esc(sums[st.section + '|' + t].title) : ''}</option>`).join('')}</select></div>
        <p class="hm-note">${plural(vis.length, 'entry', 'entries')} in Section ${st.section}</p>
        ${vis.length ? Object.keys(by).map(t => { const s = sums[st.section + '|' + t]; return `<section class="bt-cmp-group"><h2>Topic ${esc(t)}${s && s.title ? ': ' + esc(s.title) : ''}</h2>${s && s.points && s.points.length ? `<details class="bt-rec"><summary><b>Topic ${esc(t)} syllabus summary</b></summary><ul class="bt-ul">${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></details>` : ''}${by[t].map(n => `<article class="panel bt-cmp"><header><span class="code-chip">Topic ${esc(n.topic)}</span><h3>${esc(cap(n.name))}</h3></header><div class="bt-cmp-grid">${block('purpose', 'Purpose', n.purpose)}${block('advantages', 'Advantages', n.advantages)}${block('disadvantages', 'Disadvantages', n.disadvantages)}</div>${n.uses && n.uses.length ? `<details class="bt-cmp-uses"><summary>How to recommend and justify ${esc(cap(n.name))} (exam technique)</summary><ul class="bt-ul">${n.uses.map(u => `<li>${md(u)}</li>`).join('')}</ul></details>` : ''}</article>`).join('')}</section>`; }).join('') : `<div class="bt-empty panel"><p>No notes match ${st.query ? '“' + esc(st.query) + '”' : 'these filters'} in Section ${st.section}.</p><button type="button" class="chip" data-bt="clear">Clear search filters</button></div>`}`;
    }
    function cardsHtml() {
      const C = cards(), R = S.obj(RECALL_KEY); if (!C.length) return '<div class="bt-empty panel"><p>No flashcards in this section.</p></div>';
      if (st.i >= C.length) st.i = 0; const c = C[st.i];
      return `<div class="bt-fc-wrap"><div class="bt-row-between"><span class="bt-muted">Card ${st.i + 1} of ${C.length} · Topic ${esc(c.topic)}</span>${R[c.id] ? `<span class="bt-pill" data-r="${esc(R[c.id])}">Rated ${esc(R[c.id])}</span>` : ''}</div>
        <button type="button" class="bt-fc panel${st.flip ? ' is-flip' : ''}" data-bt="flip" data-k="${c.kind}" aria-label="${st.flip ? 'Show the question' : 'Show the answer'}"><span class="tag">${c.label}</span><b>${esc(c.title)}</b>${st.flip ? `<ul class="bt-ul">${c.items.map(x => `<li>${md(x)}</li>`).join('')}</ul>` : `<p>${esc(PROMPT[c.kind])}</p>${st.hint ? `<ul class="bt-ul bt-hint">${c.items.map(x => `<li>${esc(hintOf(x))}…</li>`).join('')}</ul>` : ''}<small>Tap the card to turn it over</small>`}</button>
        <div class="hm-row bt-center"><button type="button" class="chip" data-bt="prev">← Back</button>${st.flip ? '' : `<button type="button" class="chip" data-bt="hint">${st.hint ? 'Hide hint' : 'Show a hint'}</button>`}<button type="button" class="chip" data-bt="next">Next →</button></div>
        <div class="bt-rec-rate"><p>${st.flip ? 'How well did you remember ' + esc(c.title) + '?' : 'Turn the card over, then rate how well you remembered it:'}</p><div>${RECALL.map(([k, l, h]) => `<button type="button" data-bt="rate" data-v="${k}" data-r="${k}"${st.flip ? '' : ' disabled'}><b>${l}</b><small>${h}</small></button>`).join('')}</div></div>
        <section class="panel bt-pad"><div class="bt-row-between"><h3 class="bt-h3">Your revision progress</h3><span class="bt-muted">Section ${st.section} · ${C.length} cards</span></div><div class="bt-rec-cols">${RECALL.map(([k, l]) => { const m = C.filter(x => R[x.id] === k); return `<div data-r="${k}"><h4>${l} <small>${m.length}</small></h4>${m.length ? `<ul>${m.map(x => `<li><button type="button" class="bt-link" data-bt="open" data-id="${esc(x.id)}">${esc(x.title)}</button></li>`).join('')}</ul>` : '<p class="bt-muted">None yet</p>'}</div>`; }).join('')}</div></section></div>`;
    }
    function draw(keepFocus) {
      body.querySelector('.bt-cmp-body').innerHTML = st.mode === 'notes' ? notesHtml() : cardsHtml();
      body.querySelectorAll('[data-bt="mode"]').forEach(b => b.classList.toggle('is-on', b.dataset.v === st.mode)); body.querySelectorAll('[data-bt="sec"]').forEach(b => b.classList.toggle('is-on', b.dataset.v === st.section));
      body.querySelector('.bt-cmp-label').textContent = `Section ${st.section}: ${SECTION_NAMES[st.section]}`;
      if (keepFocus) { const i = body.querySelector('[data-bt-q]'); if (i) { i.focus(); try { i.setSelectionRange(i.value.length, i.value.length); } catch (e) { } } }
    }
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-bt]'); if (!b || b.disabled) return; const a = b.dataset.bt, n = cards().length || 1;
      if (a === 'mode') { st.mode = b.dataset.v; st.i = 0; st.flip = false; st.hint = false; draw(); }
      else if (a === 'sec') { st.section = b.dataset.v; st.topic = 'all'; st.i = 0; st.flip = false; draw(); }
      else if (a === 'clear') { st.query = ''; st.topic = 'all'; draw(); }
      else if (a === 'flip') { st.flip = !st.flip; draw(); }
      else if (a === 'hint') { st.hint = !st.hint; draw(); }
      else if (a === 'prev' || a === 'next') { st.i = (st.i + (a === 'next' ? 1 : -1) + n) % n; st.flip = false; st.hint = false; draw(); }
      else if (a === 'rate') { const R = S.obj(RECALL_KEY), c = cards()[st.i]; R[c.id] = b.dataset.v; S.set(RECALL_KEY, R); st.i = (st.i + 1) % n; st.flip = false; st.hint = false; draw(); }
      else if (a === 'open') { const k = cards().findIndex(c => c.id === b.dataset.id); if (k >= 0) { st.i = k; st.flip = false; draw(); body.querySelector('.bt-fc').scrollIntoView({ behavior: 'smooth', block: 'center' }); } }
    });
    let t = 0; body.addEventListener('input', e => { if (e.target.matches('[data-bt-q]')) { clearTimeout(t); const v = e.target.value; t = setTimeout(() => { st.query = v; draw(true); }, 200); } });
    body.addEventListener('change', e => { if (e.target.matches('[data-bt-topic]')) { st.topic = e.target.value; draw(); } });
    const onKey = e => { if (st.mode !== 'cards' || !body.isConnected || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = cards().length || 1; st.i = (st.i + (e.key === 'ArrowRight' ? 1 : -1) + n) % n; st.flip = false; draw(); } };
    document.addEventListener('keydown', onKey);
    getJSON('compare-notes-static.json').then(n => getJSON('revision-summaries.json').catch(() => []).then(s => [n, s])).then(([n, s]) => {
      if (!alive()) return; notes = Array.isArray(n) ? n : []; (Array.isArray(s) ? s : []).forEach(x => sums[x.section + '|' + x.topic] = x);
      body.innerHTML = `<p class="bt-lede">Follow the Cambridge 0264 syllabus. In <b>Full notes</b>, read the whole purpose, advantages and disadvantages of every method. In the <b>Flashcard deck</b>, recall each part on its own, with a hint if you need one, then rate yourself.</p>
        <div class="bt-row-between bt-gap"><div class="seg" role="group" aria-label="Mode"><button type="button" data-bt="mode" data-v="notes">Full notes</button><button type="button" data-bt="mode" data-v="cards">Flashcard deck</button></div><div class="seg bt-secs" role="group" aria-label="Section">${SECS.map(n => `<button type="button" data-bt="sec" data-v="${n}">Section ${n}</button>`).join('')}</div></div>
        <p class="bt-cmp-label kicker"></p><div class="bt-cmp-body"></div>`;
      draw();
    });
    return () => document.removeEventListener('keydown', onKey);
  };

  /* ================================================================ */
  /* sheets — one-page chapter summaries (misc.js "chapter-sheets")    */
  /* ================================================================ */
  PAGES.sheets = ({ body, arg, alive }) => {
    const st = { code: SECS.includes(arg) ? arg : String(S.get('chapterSheet', '1') || '1'), q: '' };
    let sheets = [];
    const blockText = b => JSON.stringify(b).toLowerCase();
    /* A sheet block keeps its 0264 sub-topic code in the data, but the card a
       student reads must show the number of the lesson that owns it — the same
       number as that lesson's own header. app.js publishes the map. */
    const sheetNum = c => (window.BIZ && window.BIZ.sheetLesson && window.BIZ.sheetLesson[c]) || c;
    const cmpNum = s => String(s || '').split('.').map(Number);
    const cmpCode = (a, b) => {
      const x = cmpNum(sheetNum(a.code)), y = cmpNum(sheetNum(b.code));
      for (let k = 0; k < Math.max(x.length, y.length); k++) { const d = (x[k] || 0) - (y[k] || 0); if (d) return d; }
      const xa = cmpNum(a.code), ya = cmpNum(b.code);
      for (let k = 0; k < Math.max(xa.length, ya.length); k++) { const d = (xa[k] || 0) - (ya[k] || 0); if (d) return d; }
      return 0;
    };
    function draw() {
      const i = Math.max(0, sheets.findIndex(s => s.code === st.code)), sh = sheets[i], prev = sheets[i - 1], next = sheets[i + 1];
      const q = st.q.trim().toLowerCase(), blocks = (sh.blocks || []).slice().sort(cmpCode), vis = q ? blocks.filter(b => blockText(b).includes(q)) : blocks, panels = blocks.reduce((a, b) => a + (b.visuals || []).length, 0);
      body.querySelectorAll('[data-bt="sel"]').forEach(b => b.classList.toggle('is-on', b.dataset.v === sh.code));
      body.querySelector('.bt-sheet').innerHTML = `<header class="bt-sheet-head" style="${secHue(sh.code)}"><div><p class="kicker">Section ${esc(sh.code)} · Chapter summary · Cambridge IGCSE Business 0264</p><h2>${esc(sh.title)}</h2>${sh.strap ? `<p>${esc(sh.strap)}</p>` : ''}</div><dl><div><dt>Topics</dt><dd>${blocks.length}</dd></div><div><dt>Panels</dt><dd>${panels}</dd></div></dl></header>
        ${q ? `<p class="bt-filter-note bt-noprint">${vis.length} of ${blocks.length} topics match “${esc(st.q)}” <button type="button" class="bt-link" data-bt="clr">Clear</button></p>` : ''}
        <div class="sheets">${vis.map(b => window.Sheets ? window.Sheets.block(b, sheetNum(b.code)) : `<section class="sheet-block"><h3>${esc(b.title)}</h3></section>`).join('')}</div>
        <footer class="bt-sheet-foot"><span>EcBiz · Section ${esc(sh.code)} chapter summary · Cambridge IGCSE Business 0264</span><a class="bt-noprint" href="#s${esc(sh.code)}">Section ${esc(sh.code)} lessons ${ARROW}</a></footer>`;
      body.querySelector('.bt-sheet-pager').innerHTML = `${prev ? `<button type="button" class="bt-pg" data-bt="sel" data-v="${esc(prev.code)}"><small>Previous</small>← Section ${esc(prev.code)}: ${esc(prev.title)}</button>` : '<span></span>'}${next ? `<button type="button" class="bt-pg bt-pg-next" data-bt="sel" data-v="${esc(next.code)}"><small>Next</small>Section ${esc(next.code)}: ${esc(next.title)} →</button>` : '<span></span>'}`;
    }
    body.addEventListener('click', e => { const b = e.target.closest('[data-bt]'); if (!b) return; const a = b.dataset.bt; if (a === 'sel') { st.code = b.dataset.v; st.q = ''; body.querySelector('[data-bt-q]').value = ''; S.set('chapterSheet', st.code); draw(); if (b.classList.contains('bt-pg')) body.querySelector('.bt-sheet').scrollIntoView({ behavior: 'smooth' }); } else if (a === 'clr') { st.q = ''; body.querySelector('[data-bt-q]').value = ''; draw(); } else if (a === 'print') { document.documentElement.classList.add('bt-printing'); window.print(); } });
    let t = 0; body.addEventListener('input', e => { if (e.target.matches('[data-bt-q]')) { clearTimeout(t); t = setTimeout(() => { st.q = e.target.value; draw(); }, 200); } });
    const after = () => document.documentElement.classList.remove('bt-printing'); addEventListener('afterprint', after);
    getJSON('one-page-sheets.json').then(s => {
      if (!alive()) return; sheets = Array.isArray(s) ? s : []; if (!sheets.length) { body.innerHTML = '<div class="bt-empty panel"><p>No chapter sheets available.</p></div>'; return; }
      if (!sheets.some(x => x.code === st.code)) st.code = sheets[0].code;
      body.innerHTML = `<div class="bt-sheet-bar bt-noprint"><div class="seg bt-secs" role="group" aria-label="Six chapter summaries">${sheets.map(x => `<button type="button" data-bt="sel" data-v="${esc(x.code)}" title="${esc(x.title)}">Section ${esc(x.code)}</button>`).join('')}</div><div class="hm-row"><input type="search" class="bt-input" data-bt-q placeholder="Search this sheet" aria-label="Search this summary sheet"><button type="button" class="btn small" data-bt="print">Print or save as PDF</button></div></div>
        <article class="bt-sheet panel bt-print-area"></article><nav class="bt-sheet-pager bt-noprint" aria-label="Other sections"></nav>`;
      draw();
    });
    return () => { removeEventListener('afterprint', after); after(); };
  };

  /* ================================================================ */
  /* formulas — every formula on the syllabus (site/formulas.js)       */
  /* ================================================================ */
  /* The 17-item Cambridge 0264 "Formulas and ratios" list, searchable.
     The page module owns its own data and markup; this only mounts it. */
  PAGES.formulas = ({ body, cleanup }) => {
    if (!window.BizFormulas || typeof window.BizFormulas.mount !== 'function') {
      body.innerHTML = `<div class="bt-empty panel"><h2>The formulas did not load</h2><p>Reload the page to try again.</p><a class="btn small" href="#tools">Back to Tools</a></div>`;
      return;
    }
    const stop = window.BizFormulas.mount(body);
    if (typeof stop === 'function') cleanup(stop);
    return stop;
  };

  /* ================================================================ */
  /* mocks — Mock exams (js/views/mocks.js)                            */
  /* ================================================================ */
  const EXAMS = [
    { id: 'paper1_full_exam', paper: 1, label: 'Paper 1 · Full exam', title: 'Full Paper 1 exam', secs: 90 * 60, dur: '1 hour 30 minutes', total: 80, mix: '4 × (2 + 4 + 6 + 8 marks) = 80 marks · 4 compulsory questions', desc: 'Four compulsory questions in the real Paper 1 format: short answers and structured data responses, each with its own stimulus material.' },
    { id: 'paper2_full_exam', paper: 2, label: 'Paper 2 · Full exam', title: 'Full Paper 2 exam', secs: 90 * 60, dur: '1 hour 30 minutes', total: 80, mix: '4 × (8 + 12 marks) = 80 marks · 4 compulsory questions', desc: 'Four compulsory questions from one case study insert with Appendices 1–3, as in the real 80-mark Paper 2.' },
    { id: 'paper1', paper: 1, label: 'Paper 1', title: 'Paper 1 mock', secs: 30 * 60, dur: '30 minutes', total: 20, mix: '1 × 2-mark · 1 × 4-mark · 1 × 6-mark · 1 × 8-mark', desc: 'One full Paper 1 case, followed by all four structured questions in the same order as the real exam.' },
    { id: 'paper2_full', paper: 2, label: 'Paper 2 · Full', title: 'Paper 2 full mock', secs: 60 * 60, dur: '1 hour', total: 40, mix: '2 × 8-mark · 2 × 12-mark', desc: 'A full Paper 2 case study insert with Appendices 1–3, two 8-mark questions and two 12-mark questions.' },
    { id: 'paper2_short', paper: 2, label: 'Paper 2 · Short', title: 'Paper 2 short mock', secs: 30 * 60, dur: '30 minutes', total: 20, mix: '1 × 8-mark · 1 × 12-mark', desc: 'A short Paper 2 case study insert with Appendices 1–3, one 8-mark question and one 12-mark question.' },
  ];
  const MS_LABELS = { knowledge_max_1: 'Knowledge (AO1)', knowledge_max_2: 'Knowledge (AO1)', application_max_1: 'Application (AO2)', application_max_2: 'Application (AO2)', analysis_max_2: 'Analysis (AO3)', evaluation_max_2: 'Evaluation (AO4)', application_analysis_max_6: 'Application and analysis (AO2/AO3)', points_max_2: 'Points identified (AO1)', identification_max_2: 'Identification (AO1)', identification_max_4: 'Identification (AO1)', explanation_max_4: 'Explanation (AO2/AO3)', explanation_max_6: 'Explanation (AO2/AO3)', working_max_2: 'Method and working', working_max_4: 'Method and working', answer_max_2: 'Result / answer', level_1_1_to_4: 'Level 1 (1–4 marks)', level_2_5_to_8: 'Level 2 (5–8 marks)', level_3_9_to_12: 'Level 3 (9–12 marks)', working_marks: 'Working and method' };
  const flatScheme = sc => Object.keys(sc || {}).map(k => { const v = sc[k], pts = (Array.isArray(v) ? v : [v]).filter(x => x != null && String(x).trim()).map(String); return pts.length ? { label: MS_LABELS[k] || k.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()), points: pts } : null; }).filter(Boolean);
  const caseText = v => v == null ? '' : typeof v === 'string' ? v : JSON.stringify(v, null, 2);
  function p2Context(sc) { const c = sc.case_study_insert || {}, fin = c.appendix_2_financial_data; let sum = ''; if (fin && fin.rows && fin.rows.length) sum = (fin.title || 'Financials') + ': ' + fin.rows.filter(r => r && r.length).map(r => r[0] + ' (£' + r[r.length - 1] + 'm)').join(', '); return [c.main_stem, caseText(c.appendix_1_marketing_ops), sum, caseText(c.appendix_3_external_environment)].filter(x => String(x || '').trim()).join('\n'); }
  const tableHtml = t => t && t.rows ? `${t.title ? `<h6>${esc(t.title)}</h6>` : ''}<div class="bt-tablewrap"><table>${t.headers ? `<thead><tr>${t.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>` : ''}<tbody>${t.rows.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : para(caseText(t));
  /* Case banks are lazy, ~100-case chunks. A mock needs a whole syllabus
     section, so map a unit to its chunk range once from the small indexes and
     join those chunks into the same pooled array the old full section files
     produced. Section N is 1000 cases in Paper 1, ~500 in Paper 2. The raw
     chunks live in paperN.sections/ under the canonical paperN-section-N.json
     name (the same name as the gz chunk, minus .gz); nothing is fetched from
     the data root and no monolithic bank is used. A one-off server blip must
     not poison the tab, so use the same short retry as study-site practice.js:
     two retries after 250 ms, cached in-flight promises keyed by the full
     path (subdirectory included), and failed entries evicted so a later
     attempt can fetch the chunk again. */
  const CHUNK_TRIES = 2, CHUNK_BACKOFF = 250, CHUNK_J = Object.create(null);
  const chunkFetch = typeof window.fetch === 'function' ? window.fetch.bind(window) : (typeof fetch === 'function' ? fetch : null);
  function chunkJSON(path) {
    if (CHUNK_J[path]) return CHUNK_J[path];
    function attempt(left) {
      return Promise.resolve().then(() => chunkFetch(DATA + path, { cache: 'force-cache' })).then(r => {
        if (!r.ok) throw new Error(path + ' ' + r.status);
        return r.json();
      }).catch(err => {
        if (!left) throw err;
        return new Promise(resolve => setTimeout(resolve, CHUNK_BACKOFF)).then(() => attempt(left - 1));
      });
    }
    CHUNK_J[path] = attempt(CHUNK_TRIES).catch(err => { delete CHUNK_J[path]; throw err; });
    return CHUNK_J[path];
  }
  const P1_LEFT_OUT = new Set();
  const P1_CHUNKS = chunkJSON('paper1-index.json').then(idx => {
    const size = idx.chunkSize || 100, byUnit = {};
    Object.keys(idx.unit_positions || {}).forEach(unit => {
      const seen = [...new Set((idx.unit_positions[unit] || []).map(pos => Math.floor((Number(pos) - 1) / size) + 1))];
      /* Ten chunks hold ~160 cases of this unit: enough to build a paper,
         without downloading the whole interleaved bank for a mock. */
      byUnit[unit] = seen.slice(0, 10);
    });
    /* cases the bank check left out (tools/check-paper1.mjs): a new paper does not use them */
    (idx.left_out || []).forEach(pos => P1_LEFT_OUT.add(Number(pos)));
    return byUnit;
  }).catch(() => ({}));
  const p1Pos = id => { const m = /^P1_(?:U(\d)_)?SET_(\d+)$/.exec(String(id)); return m ? (m[1] ? (+m[2] - 1) * 6 + +m[1] : +m[2]) : 0; };
  const p1UnitOf = s => (/Unit\s+(\d)/.exec(s.unit || '') || [])[1] || '';
  /* Paper 2: the old machine-made cases are left out (paper2-index.json left_out). The 300 written cases sit in the
     chunks flagged handWritten (one per syllabus section), which every Paper 2 mock loads: the only cases a paper is
     built from are the ones the site offers. */
  const P2_LEFT_OUT = new Set();
  const P2_NEW_CHUNKS = [];
  const P2_CHUNKS = chunkJSON('paper2-index.json').then(idx => {
    (idx.left_out || []).forEach(pos => P2_LEFT_OUT.add(Number(pos)));
    const secs = Array.isArray(idx.sections) && idx.sections.length ? idx.sections : [];
    const hand = secs.filter(s => s.handWritten).map(s => +s.n);
    hand.forEach(n => { if (P2_NEW_CHUNKS.indexOf(n) < 0) P2_NEW_CHUNKS.push(n); });
    P2_NEW_CHUNKS.sort((a, b) => a - b);
    if (secs.length) return secs.map(s => +s.n).filter(n => hand.indexOf(n) < 0);
    const size = idx.sectionSize || 55;
    return Array.from({ length: Math.ceil((idx.total || 3000) / size) }, (_, i) => i + 1);
  }).catch(() => [1, 2, 3, 4, 5, 6]);
  const p2Pos = id => { const m = /^P2_SET_(\d+)$/.exec(String(id)); return m ? +m[1] : 0; };
  const p1Sec = (n, unit) => P1_CHUNKS.then(byUnit => {
    const nums = unit && byUnit[unit] && byUnit[unit].length ? byUnit[unit] : (byUnit[String(n)] || [n]);
    return Promise.all(nums.map(k => chunkJSON(`paper1.sections/paper1-section-${k}.json`))).then(parts => [].concat(...parts));
  });
  const p2Sec = n => P2_CHUNKS.then(nums => {
    const k = Math.max(1, Number(n) || 1);
    /* Written cases first: section k of a Paper 2 mock takes its own chunk of new cases (50 of them). */
    if (P2_NEW_CHUNKS.length) {
      const pick = P2_NEW_CHUNKS.length >= k ? [P2_NEW_CHUNKS[k - 1]] : P2_NEW_CHUNKS.slice();
      return Promise.all(pick.map(c => chunkJSON(`paper2.sections/paper2-section-${c}.json`))).then(parts => [].concat(...parts));
    }
    const per = Math.max(1, Math.ceil(nums.length / 6));
    const from = (k - 1) * per + 1;
    return Promise.all(nums.slice(from - 1, from - 1 + per).map(c => chunkJSON(`paper2.sections/paper2-section-${c}.json`))).then(parts => [].concat(...parts));
  });
  PAGES.mocks = ({ body, alive, cleanup }) => {
    const cl = []; cleanup(() => cl.forEach(f => f()));
    let stage = 'select', exam = null, answers = {}, results = {}, deadline = 0, left = 0, timer = 0, cur = 0, out = false, saveT = 0, p1Unit = 'mixed';
    /* The chooser has two tabs. "papers" is the picker as it always was; "formulas"
       is the revision tab, built only when it is opened, so nothing from it runs
       while a paper is on screen. The tab is remembered for this session. */
    let mockTab = (() => { try { const v = sessionStorage.getItem('fresh:mock-tab'); return v === 'formulas' ? 'formulas' : 'papers'; } catch (e) { return 'papers'; } })();
    let mfMounted = false;
    let layout = (() => { const v = S.get('exam_layout'); if (v === 'stacked' || v === 'columns') return v; const o = S.get('mock_layout'); if (o === 'stacked' || o === 'columns') { S.set('exam_layout', o); S.del('mock_layout'); return o; } return 'stacked'; })();
    const examMode = on => document.documentElement.classList.toggle('bt-exam-on', !!on);
    cl.push(() => { clearInterval(timer); examMode(false); clearTimeout(saveT); });
    const doneIds = () => S.arr('completed_questions');
    const cfg = id => EXAMS.find(c => c.id === id);
    /* a draft: the old fields plus bt.picks, so a reload rebuilds the very same questions */
    function readDraft() { const d = S.get('finance_exam_draft', null); if (!isObj(d) || !cfg(d.examId)) return null; const age = Date.now() - num(d.savedAt); if (!num(d.savedAt) || Math.abs(age) > 7 * 864e5) return null; const l = num(d.deadline) ? Math.ceil((num(d.deadline) - Date.now()) / 1000) : num(d.timeLeft); return l > 0 ? d : null; }
    function saveDraft() { if (!exam || stage !== 'active') return; S.set('finance_exam_draft', { answers, deadline, timeLeft: left, currentIndex: cur, caseTab: 'narrative', examId: exam.id, showCaseStudy: true, savedAt: Date.now(), bt: exam.src }); }
    /* ---- building a paper, with the same rules as the workspace ---- */
    const hasText = q => !!String(q.question_text || '').trim() || (q.sub_parts || []).some(sp => sp && String(sp.question_text || '').trim());
    function buildQ(paper, sc, q, label, extra) {
      const sid = sc.scenario_id, parts = paper === 2 && Array.isArray(q.sub_parts) && q.sub_parts.length ? q.sub_parts.map((sp, i) => ({ id: sid + '-' + q.number + '-' + i, label: sp.part || '', marks: num(sp.marks), text: sp.question_text || '', model: sp.model_answer || '' })) : [{ id: sid + '-' + (q.part || q.number), label: '', marks: q.mark_value, text: q.question_text || '', model: q.model_answer || '' }].filter(x => String(x.text).trim()); /* a part with no question is never shown */
      const id = sid + '-' + (q.part || q.number), cut = id.lastIndexOf('-');
      return Object.assign({ id, canonical: cut >= 0 ? id.slice(0, cut) + '_' + id.slice(cut + 1) : id, number: label, marks: q.mark_value, parts, scheme: flatScheme(q.mark_scheme), raw: q, sc, paper, doneId: paper === 1 ? sid + '_' + q.part : sid + '-' + q.number }, extra || {});
    }
    function fromPicks(c, picks, pool) {
      const by = {}; pool.forEach(s => by[s.scenario_id] = s); const qs = [];
      picks.forEach((p, i) => { const sc = by[p[0]]; if (!sc) return; const q = (sc.questions || []).find(x => (x.part || x.number) === p[1]); if (!q || !hasText(q)) return;
        if (c.id === 'paper1_full_exam') { const k = [...new Set(picks.map(x => x[0]))].indexOf(p[0]); qs.push(buildQ(1, sc, q, `Question ${k + 1}(${q.part})`, { caseStem: sc.scenario_stem, caseLabel: `Case ${k + 1} · ${sc.scenario_id}` })); }
        else qs.push(buildQ(c.paper, sc, q, c.paper === 1 ? `Question ${i + 1} (${q.part})` : q.number)); });
      const sc0 = by[picks[0] && picks[0][0]] || {};
      return { id: c.id, paper: c.paper, title: c.title, durationSeconds: c.secs, totalMarks: qs.reduce((s, q) => s + q.marks, 0), questions: qs, scenarioId: c.id === 'paper1_full_exam' ? '4 cases · Full Paper 1' : sc0.scenario_id, unit: c.id === 'paper1_full_exam' ? 'Cambridge IGCSE Business 0264' : sc0.unit, sc: c.id === 'paper1_full_exam' ? null : sc0 };
    }
    function choose(c, pool) {
      /* the chunks hold every section, so keep the cases of the section the student chose */
      if (c.paper === 1) { const keep = pool.filter(s => !P1_LEFT_OUT.has(p1Pos(s.scenario_id)) && (p1Unit === 'mixed' || p1UnitOf(s) === p1Unit)); if (keep.length >= 4) pool = keep; }
      if (c.paper === 2) { const keep = pool.filter(s => !P2_LEFT_OUT.has(p2Pos(s.scenario_id))); if (keep.length >= 4) pool = keep; }
      const done = doneIds(), isDone = (sid, q) => done.includes(c.paper === 1 ? sid + '_' + q.part : sid + '-' + q.number);
      if (c.id === 'paper1_full_exam') {
        const M = { a: 2, b: 4, c: 6, d: 8 }, full = s => ['a', 'b', 'c', 'd'].every(p => (s.questions || []).some(q => q.part === p && q.mark_value === M[p]));
        let P = pool.filter(s => full(s) && s.questions.every(q => !isDone(s.scenario_id, q))); if (P.length < 4) P = pool.filter(s => s.questions.some(q => !isDone(s.scenario_id, q))); if (P.length < 4) P = pool;
        /* a mixed paper takes its four cases from four different sections */
        const spread = () => { const by = {}; P.forEach(s => (by[p1UnitOf(s)] = by[p1UnitOf(s)] || []).push(s)); const us = Object.keys(by); return p1Unit === 'mixed' && us.length >= 4 ? pick(us, 4).sort().map(u => pick(by[u], 1)[0]) : pick(P, 4); };
        const picks = []; spread().forEach(s => ['a', 'b', 'c', 'd'].forEach(p => { const f = s.questions.find(q => q.part === p && q.mark_value === M[p] && !isDone(s.scenario_id, q)) || s.questions.find(q => q.part === p && q.mark_value === M[p]); if (f) picks.push([s.scenario_id, f.part]); })); return picks;
      }
      if (c.paper === 1) {
        const el = pool.filter(s => s.questions.some(q => !isDone(s.scenario_id, q))), s = (el.length ? el : pool)[Math.floor(Math.random() * (el.length || pool.length))];
        const picked = []; [2, 4, 6, 8].forEach(m => { const f = s.questions.find(q => q.mark_value === m && !isDone(s.scenario_id, q)); if (f) picked.push(f); });
        const und = s.questions.filter(q => !isDone(s.scenario_id, q)), src = picked.length === 4 ? picked : und.length ? und : s.questions; return src.map(q => [s.scenario_id, q.part]);
      }
      const need = c.id === 'paper2_full' ? 2 : c.id === 'paper2_full_exam' ? 4 : 1;
      const pairs = (s, ex) => { const m = {}; s.questions.forEach(q => { const k = q.number.split('(')[0] || q.number; (m[k] = m[k] || []).push(q); }); return Object.values(m).filter(p => p.some(q => q.mark_value === 8) && p.some(q => q.mark_value === 12) && (!ex || p.every(q => !isDone(s.scenario_id, q)))); };
      const el = pool.filter(s => pairs(s, true).length >= need), use = el.length > 0, P = use ? el : pool, s = P[Math.floor(Math.random() * P.length)];
      let cp = pairs(s, use); if (cp.length < need) cp = pairs(s, false); const nums = new Set(); pick(cp, need).forEach(p => p.forEach(q => nums.add(q.number)));
      return s.questions.filter(q => nums.has(q.number)).map(q => [s.scenario_id, q.number]);
    }
    function poolFor(c, src) {
      const load = (paper, n, unit) => (paper === 1 ? p1Sec(n, unit) : p2Sec(n));
      if (src && Array.isArray(src.secs) && src.secs.length) return Promise.all(src.secs.map(n => load(c.paper, n, String(n)))).then(a => [].concat(...a));
      /* Paper 2 mocks are built from all six written-case chunks (one per syllabus section), so the pool is the full set of 300 offered cases. */
      let secs; if (c.paper === 2) secs = [1, 2, 3, 4, 5, 6]; else if (p1Unit !== 'mixed') secs = [+p1Unit]; else secs = c.id === 'paper1_full_exam' ? pick([1, 2, 3, 4, 5, 6], 2) : [1 + Math.floor(Math.random() * 6)];
      return Promise.all(secs.map(n => load(c.paper, n, String(n)))).then(a => { const pool = [].concat(...a); pool._secs = secs; return pool; });
    }
    function start(id, draft) {
      const c = cfg(id); if (!c) return;
      if (!draft) S.del('finance_exam_draft');
      body.innerHTML = `<div class="bt-empty panel"><p class="kicker">Mock exam</p><h2>${draft ? 'Restoring your saved paper…' : 'Preparing your paper…'}</h2><p>Loading the case study and questions. The first time can take a few seconds.</p><span class="bt-spin" aria-hidden="true"></span></div>`;
      const src = draft && draft.bt;
      poolFor(c, src).then(pool => {
        if (!alive()) return; const picks = src && Array.isArray(src.picks) && src.picks.length ? src.picks : choose(c, pool);
        exam = fromPicks(c, picks, pool); if (!exam.questions.length) throw new Error('No questions were found for this paper.');
        exam.src = { secs: (src && src.secs) || pool._secs, picks };
        answers = {}; results = {}; cur = 0; out = false;
        if (draft) { Object.keys(draft.answers || {}).forEach(k => answers[k] = String(draft.answers[k] == null ? '' : draft.answers[k])); cur = Math.min(Math.max(0, num(draft.currentIndex)), exam.questions.length - 1); left = Math.min(num(draft.deadline) ? Math.ceil((num(draft.deadline) - Date.now()) / 1000) : num(draft.timeLeft), exam.durationSeconds); }
        else left = exam.durationSeconds;
        deadline = Date.now() + left * 1000; stage = 'active'; examMode(true); saveDraft(); drawActive(); clearInterval(timer); timer = setInterval(tick, 500); scrollTo(0, 0);
      }).catch(err => { if (alive()) { body.innerHTML = `<div class="bt-empty panel"><h2>The mock exam did not load</h2><p>${esc(err.message)}</p><button type="button" class="btn small" data-bt="choose">Back to the papers</button></div>`; } });
    }
    function tick() { if (!alive() || stage !== 'active') { clearInterval(timer); examMode(false); return; } left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000)); paintClock(); if (left <= 0) finish(true); }
    const tone = () => left <= 60 ? 'is-red' : left <= 300 ? 'is-amber' : '';
    function paintClock() { body.querySelectorAll('[data-bt-clock]').forEach(n => { n.textContent = clock(left); n.parentNode.className = 'bt-clock ' + tone(); }); }
    const answered = q => q.parts.every(p => String(answers[p.id] || '').trim());
    const stats = () => { let a = 0, t = 0; exam.questions.forEach(q => q.parts.forEach(p => { t++; if (String(answers[p.id] || '').trim()) a++; })); return { a, t }; };
    const totalWords = () => Object.keys(answers).reduce((s, k) => s + words(answers[k]), 0);
    function caseHtml(q) {
      const sc = q && q.caseStem ? null : exam.sc;
      if (q && q.caseStem) return `<details class="bt-case panel" open><summary><span class="kicker">Stimulus</span><b>${esc(q.caseLabel)}</b></summary><div class="wq-case">${para(q.caseStem)}</div></details>`;
      if (!sc) return '';
      if (exam.paper === 1) return `<details class="bt-case panel" open><summary><span class="kicker">Case study</span><b>${esc(sc.scenario_id)} · ${esc(sc.unit || '')}</b></summary><div class="wq-case">${para(sc.scenario_stem)}</div></details>`;
      const c = sc.case_study_insert || {};
      return `<details class="bt-case panel" open><summary><span class="kicker">Case study insert</span><b>${esc(sc.scenario_id)}</b></summary><div class="wq-case">${para(c.main_stem)}${c.appendix_1_marketing_ops ? `<h6>Appendix 1 · Marketing and operations</h6>${para(caseText(c.appendix_1_marketing_ops))}` : ''}${c.appendix_2_financial_data ? `<h6>Appendix 2 · Financial data</h6>${tableHtml(c.appendix_2_financial_data)}` : ''}${c.appendix_3_external_environment ? `<h6>Appendix 3 · External environment</h6>${para(caseText(c.appendix_3_external_environment))}` : ''}</div></details>`;
    }
    function drawActive() {
      const q = exam.questions[cur], s = stats(), pct = Math.round(s.a / Math.max(1, s.t) * 100);
      body.innerHTML = `<div class="bt-exam">
        <div class="bt-exam-bar panel"><div class="bt-exam-t"><p class="kicker">${esc(cfg(exam.id).label)} · ${exam.totalMarks} marks</p><b>${esc(exam.title)}</b></div><span class="bt-clock ${tone()}" role="timer" aria-label="Time left">⏱ <span data-bt-clock>${clock(left)}</span></span><div class="bt-exam-acts"><span class="seg bt-layout" role="group" aria-label="Exam layout"><button type="button" data-bt="layout" data-v="stacked" class="${layout === 'stacked' ? 'is-on' : ''}">Stacked</button><button type="button" data-bt="layout" data-v="columns" class="${layout === 'columns' ? 'is-on' : ''}">Side by side</button></span><button type="button" class="btn small" data-bt="submit">Finish and mark</button><button type="button" class="chip" data-bt="exit">Exit</button></div>
          <div class="bt-exam-prog"><span class="meter"><i style="--v:${pct}%"></i></span><small data-bt-count>${s.a} of ${s.t} parts answered · ${totalWords()} words</small></div></div>
        <nav class="bt-qnav" aria-label="Questions">${exam.questions.map((x, i) => `<button type="button" data-bt="go" data-i="${i}" class="${i === cur ? 'is-on' : ''}${answered(x) ? ' is-done' : ''}" aria-current="${i === cur}">${esc(String(x.number).replace(/^Question\s*/, 'Q'))}<small>${x.marks}m</small></button>`).join('')}</nav>
        <div class="bt-exam-grid${layout === 'columns' ? ' is-cols' : ''}"><div class="bt-exam-case">${caseHtml(q)}</div>
          <section class="bt-exam-q panel" style="${secHue(secOfId(q.sc.scenario_id) || 1)}"><div class="bt-row-between"><span class="tag">${esc(q.number)}</span><span class="bt-muted">${q.marks} marks</span></div>
            ${q.parts.map(p => `<div class="bt-part" data-bt-part="${esc(p.id)}"><p class="wq-q">${p.label ? `<b>${esc(p.label)}</b> ` : ''}${esc(p.text)} <span class="mk">[${p.marks}]</span></p><textarea class="bt-ta" data-bt-part="${esc(p.id)}" rows="${p.marks >= 8 ? 10 : p.marks >= 4 ? 6 : 3}" placeholder="Write your answer here…" aria-label="Your answer to ${esc(q.number)} ${esc(p.label)}">${esc(answers[p.id] || '')}</textarea>${window.BizPhotoAnswer ? window.BizPhotoAnswer.markup() : ''}<small class="bt-muted" data-bt-wc="${esc(p.id)}">${words(answers[p.id])} words</small></div>`).join('')}
            <div class="bt-row-between"><button type="button" class="chip" data-bt="go" data-i="${cur - 1}"${cur === 0 ? ' disabled' : ''}>← Previous</button>${cur < exam.questions.length - 1 ? `<button type="button" class="btn small" data-bt="go" data-i="${cur + 1}">Next question ${ARROW}</button>` : '<button type="button" class="btn small" data-bt="submit">Finish and mark</button>'}</div></section></div>
        <p class="hm-note bt-center">The paper submits itself when the clock reaches zero. Your answers are saved as you type, so a reload carries on where you stopped.</p></div>`;
    }
    function payload(q, p, answer) { const keys = q.raw.qwen_marking_keys || {}, stem = q.paper === 2 ? p2Context(q.sc) : q.sc.scenario_stem; return { questionId: q.sc.scenario_id + ':' + (q.raw.part || q.raw.number), scenarioId: q.sc.scenario_id, part: q.raw.part || q.raw.number, unit: q.sc.unit, paper: q.paper, markValue: p.marks, mark_value: p.marks, questionText: p.text, question_text: p.text, caseStem: stem, caseMainStem: stem, scenario_stem: stem, case_stem: stem, answer, markScheme: q.raw.mark_scheme || {}, mark_scheme: q.raw.mark_scheme || {}, validAppWords: keys.valid_app_words || [], qwen_marking_keys: keys, modelAnswer: p.model, model_answer: p.model, indicativeKnowledgePoints: ((q.raw.mark_scheme || {}).points_max_2 || (q.raw.mark_scheme || {}).identification_max_4 || (q.raw.mark_scheme || {}).identification_max_2 || (q.raw.mark_scheme || {}).knowledge_max_2 || []) }; }
    async function finish(auto) {
      if (stage !== 'active') return; clearInterval(timer); stage = 'marking'; out = !!auto; S.del('finance_exam_draft'); examMode(false); scrollTo(0, 0);
      const todo = []; exam.questions.forEach(q => q.parts.forEach(p => { if (String(answers[p.id] || '').trim()) todo.push([q, p]); }));
      body.innerHTML = `<div class="bt-empty panel"><p class="kicker">${auto ? 'Time is up' : 'Paper submitted'}</p><h2>Marking your paper…</h2><p data-bt-mk>Getting the marker ready.</p><span class="meter"><i data-bt-mkbar style="--v:0%"></i></span><div data-bt-ai></div></div>`;
      aiPanel(body.querySelector('[data-bt-ai]'), cl);
      for (let i = 0; i < todo.length; i++) {
        if (!alive()) return; const [q, p] = todo[i], n = body.querySelector('[data-bt-mk]'); if (n) n.textContent = `Marking answer ${i + 1} of ${todo.length}. ${aiBusyText()}`;
        try { results[p.id] = await mark(payload(q, p, answers[p.id].trim())); } catch (e) { results[p.id] = { totalScore: 0, maxMarks: p.marks, examinerNotes: 'This answer could not be marked: ' + ((e && e.message) || 'unknown error'), failed: true }; }
        const bar = body.querySelector('[data-bt-mkbar]'); if (bar) bar.style.setProperty('--v', Math.round((i + 1) / todo.length * 100) + '%');
      }
      if (!alive()) return; stage = 'finished'; saveResults(); drawFinished();
    }
    const qScore = q => q.parts.reduce((s, p) => s + Math.min(p.marks, num(results[p.id] && results[p.id].totalScore)), 0);
    const total = () => exam.questions.reduce((s, q) => s + qScore(q), 0);
    function saveResults() {
      const tot = total(), pct = exam.totalMarks ? Math.round(tot / exam.totalMarks * 100) : 0, now = Date.now(), id = 'mock-' + exam.id + '-' + now, used = exam.durationSeconds - left, selfMarks = {}, ao = {};
      exam.questions.forEach(q => { selfMarks[q.id] = qScore(q); q.parts.forEach(p => { const b = (results[p.id] && results[p.id].aoBreakdown) || {}; Object.keys(AO).forEach(k => { if (b[k] && b[k].max) { ao[k] = ao[k] || { score: 0, max: 0 }; ao[k].score += num(b[k].score); ao[k].max += num(b[k].max); } }); }); });
      const ai = Object.values(results).some(r => r && r.isAiEvaluated), date = new Date(now).toISOString();
      const rec = { id, examId: exam.id, title: exam.title, paper: exam.paper, scenarioId: exam.scenarioId, unit: exam.unit, date, selfScore: tot, totalMarks: exam.totalMarks, percentage: pct, timeUsedSeconds: used, totalWords: totalWords(), questionsAnswered: exam.questions.filter(answered).length, questionCount: exam.questions.length, ranOutOfTime: out, answers, selfMarks, marking: ai ? 'local-ai' : 'instant' };
      const R = S.arr('mocks_results'); R.unshift(rec); S.set('mocks_results', R.slice(0, 30));
      saveSubmission({ id, questionId: id, questionTitle: exam.title + ' (mock)', marks: tot, paper: exam.paper, syllabus: '0264', unit: exam.unit, studentAnswer: exam.questions.map(q => q.parts.map(p => `${q.number}${p.label ? ' ' + p.label : ''}: ${answers[p.id] || ''}`).join('\n')).join('\n\n'), wordCount: rec.totalWords, timeSpentSeconds: used, result: { totalScore: tot, maxMarks: exam.totalMarks, percentage: pct, aoBreakdown: ao, strengths: [], improvements: [], examinerNotes: 'Timed mock exam · marked by the ' + (ai ? 'local AI' : 'instant examiner'), modelAnswerSnippet: '', isAiEvaluated: ai, evaluatedAt: date }, timestamp: date });
      const done = doneIds(); exam.questions.forEach(q => { if (q.doneId && !done.includes(q.doneId)) done.push(q.doneId); if (!done.includes(q.canonical)) done.push(q.canonical); }); S.set('completed_questions', done);
      if (pct >= 50) earn(10, 'Mock exam completed', 'mock:' + exam.id + ':' + todayUTC());
    }
    function drawFinished() {
      const tot = total(), pct = exam.totalMarks ? Math.round(tot / exam.totalMarks * 100) : 0, eg = mockEst(tot, exam.totalMarks, exam.paper);
      const mg = window.BizMockGrade || {}, cfgLoaded = !!(window.BizGradeBoundaries && window.BizGradeBoundaries.loaded);
      const noGradeText = !cfgLoaded ? (mg.NO_BOUNDARIES_TEXT || 'Grade boundaries are not loaded yet — showing your mark only.')
        : (mg.SHORT_MOCK_TEXT || 'Full 80-mark papers only — no grade estimate for a shorter mock.');
      const estHtml = eg
        ? `<div class="bt-mock-est"><span class="kicker">Grade estimate${eg.proxy ? ' · proxy' : ''}</span><b class="bt-grade-big" data-mock-grade="${esc(eg.grade)}">${esc(eg.grade)}</b>${eg.proxy ? mockProxyNoteHtml(eg) : `<small>Official 0264 boundaries${eg.session ? ' · ' + esc(eg.session) : ''}</small>`}</div>`
        : `<div class="bt-mock-est"><span class="kicker">Grade estimate</span><p class="hm-note" data-mock-no-boundaries style="margin:4px 0 0;max-width:30ch">${esc(noGradeText)}</p>${cfgLoaded && Number(exam.totalMarks) === 80 && window.BizGradeBoundaries.proxy ? `<p class="hm-note" data-mock-proxy-note style="margin:4px 0 0">${esc(mockProxyText())}</p>${mockSourceLink(window.BizGradeBoundaries)}` : ''}</div>`;
      body.innerHTML = `<section class="bt-res-top panel"><div><p class="kicker">Exam review · ${esc(exam.title)}</p><h2>${out ? 'Time’s up!' : 'Exam submitted'}</h2><p>${out ? 'The clock reached zero and your paper was submitted automatically. ' : ''}Each answer below has been marked with the Cambridge 0264 rules, next to the mark scheme and a model answer.</p></div><div class="bt-res-score"><div class="ring" style="--p:${pct}"><b>${tot}</b><span>/ ${exam.totalMarks}</span></div>${estHtml}</div></section>
        <div class="bt-stats bt-gap">${[['Time used', clock(exam.durationSeconds - left)], ['Questions answered', exam.questions.filter(answered).length + ' / ' + exam.questions.length], ['Marks available', exam.totalMarks], ['Words written', totalWords()]].map(s => `<div class="bt-stat panel"><span class="kicker">${s[0]}</span><b>${esc(s[1])}</b></div>`).join('')}</div>
        ${exam.sc ? caseHtml(null).replace(' open>', '>') : ''}
        <div class="bt-review">${exam.questions.map(q => `<article class="panel bt-pad bt-rq" style="${secHue(secOfId(q.sc.scenario_id) || 1)}"><div class="bt-row-between"><h3>${esc(q.number)}</h3><span class="tag">${qScore(q)} / ${q.marks} marks</span></div>${q.caseStem ? `<details class="bt-rec"><summary><b>${esc(q.caseLabel)}</b></summary><div class="wq-case">${para(q.caseStem)}</div></details>` : ''}
          ${q.parts.map(p => { const r = results[p.id], a = String(answers[p.id] || '').trim(); return `<div class="bt-part"><p class="wq-q">${p.label ? `<b>${esc(p.label)}</b> ` : ''}${esc(p.text)} <span class="mk">[${p.marks}]</span></p><div class="bt-box"><h5>Your answer</h5><p class="bt-answer">${a ? esc(a) : '<em>Not answered · 0 marks</em>'}</p></div>${r ? resultHtml(r, p.marks, p.model) : `<details class="wr-model"><summary>Model answer</summary>${modelHtml(p.model, p.marks)}</details>`}</div>`; }).join('')}
          ${q.scheme.length ? `<details class="bt-rec"><summary><b>Mark scheme</b></summary>${q.scheme.map(s => `<p class="hm-note"><b>${esc(s.label)}</b></p><ul class="bt-ul">${s.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}</details>` : ''}</article>`).join('')}</div>
        <div class="hm-row bt-center bt-gap"><button type="button" class="btn small" data-bt="retake">Retake with new questions</button><button type="button" class="chip" data-bt="choose">Choose another paper</button><a class="chip" href="#tool/progress">My progress ${ARROW}</a></div>`;
    }
    /* Days to mock. The date lives in /mock-date.js — the same module the Fresh
       planner band reads — so the two can never show different numbers. Nothing
       here guesses a date: if the module is missing the chip says so. */
    function countdownHtml() {
      const M = window.FreshMockDate;
      let text = 'Mock dates not set', live = false;
      if (M && typeof M.label === 'function') {
        try { text = M.label(); } catch (e) { /* keep the fallback wording */ }
        live = text === 'Today' || text === 'Mocks have started';
      }
      return `<p class="mf-countdown${live ? ' is-live' : ''}" data-mf-countdown>${esc(text)}</p>`;
    }
    function tabsHtml() {
      const tab = (id, label) => `<button type="button" class="chip mf-tab" role="tab" id="mf-tab-${id}" data-mf-tab="${id}" aria-controls="mf-panel-${id}" aria-selected="${mockTab === id}" tabindex="${mockTab === id ? 0 : -1}">${label}</button>`;
      return `<div class="mf-tabs" role="tablist" aria-label="Mock exam sections" data-mf-tablist>${tab('papers', 'Choose a paper')}${tab('formulas', 'Study formulas<span class="mf-tab-n" data-mf-tab-n hidden></span>')}</div>`;
    }
    function applyTab(name, focus) {
      if (name !== 'formulas') name = 'papers';
      mockTab = name;
      try { sessionStorage.setItem('fresh:mock-tab', name); } catch (e) { }
      body.querySelectorAll('[data-mf-tab]').forEach(t => {
        const on = t.dataset.mfTab === name;
        t.setAttribute('aria-selected', String(on));
        t.setAttribute('tabindex', on ? '0' : '-1');
        t.classList.toggle('is-on', on);
      });
      body.querySelectorAll('[data-mf-panel]').forEach(p => { p.hidden = p.dataset.mfPanel !== name; });
      if (focus) { const t = body.querySelector(`[data-mf-tab="${name}"]`); if (t) t.focus(); }
      if (name === 'formulas') openFormulas();
    }
    /* Built on first open and then kept, so switching back is instant and a paper
       that is running never carries any of it. */
    function openFormulas() {
      const host = body.querySelector('[data-mf-panel="formulas"]');
      if (!host) return;
      /* drawSelect() rebuilds the page (after a paper is discarded or exited), so
         an empty host means the tab has to be built again, not skipped. */
      if (mfMounted && host.firstElementChild) return;
      if (!window.BizMockFormulas || typeof window.BizMockFormulas.mount !== 'function') {
        host.innerHTML = '<div class="bt-empty panel"><p>The formulas did not load. Reload the page to try again.</p></div>';
        return;
      }
      mfMounted = true;
      const stop = window.BizMockFormulas.mount(host, {
        onCount: n => {
          const badge = body.querySelector('[data-mf-tab-n]');
          if (!badge || !alive()) return;
          badge.textContent = String(n);
          badge.hidden = false;
        }
      });
      if (typeof stop === 'function') cl.push(stop);
    }
    function drawSelect() {
      stage = 'select'; const d = readDraft(), R = S.arr('mocks_results');
      body.innerHTML = countdownHtml() + tabsHtml() +
        `<div id="mf-panel-papers" role="tabpanel" aria-labelledby="mf-tab-papers" data-mf-panel="papers"><p class="bt-lede">Sit a timed Cambridge 0264 paper with real case material. The clock runs, the site steps out of the way, and when you finish every answer is marked on your device with the Cambridge rules for knowledge, application, analysis and evaluation.</p><div data-bt-ai></div>
        ${d ? `<div class="bt-draft panel"><div><span class="kicker">Paper in progress</span><b>${esc(cfg(d.examId).title)}</b><small>${clock(num(d.deadline) ? Math.ceil((num(d.deadline) - Date.now()) / 1000) : num(d.timeLeft))} left · saved ${esc(dateLabel(d.savedAt))}</small></div><div class="hm-row"><button type="button" class="btn small" data-bt="resume">Resume the paper ${ARROW}</button><button type="button" class="chip bt-danger" data-bt="discard">Discard</button></div></div>` : ''}
        <div class="bt-row-between bt-gap"><h2 class="bt-h3">Choose a paper</h2><label class="bt-inline">Paper 1 topics <select class="bt-input" data-bt-unit-sel><option value="mixed">Mixed sections</option>${SECS.map(n => `<option value="${n}"${p1Unit === n ? ' selected' : ''}>Section ${n} · ${SHORT[n]}</option>`).join('')}</select></label></div>
        <div class="bt-exams">${EXAMS.map(c => `<button type="button" class="bt-exam-card panel" data-bt="start" data-id="${c.id}" data-p="${c.paper}"><span class="tag">${esc(c.label)}</span><b>${esc(c.title)}</b><span>${esc(c.desc)}</span><small>${esc(c.mix)}</small><span class="bt-exam-foot"><i>⏱ ${esc(c.dur)}</i><i>${c.total} marks</i><em>Start ${ARROW}</em></span></button>`).join('')}</div>
        <section class="panel bt-pad bt-gap"><h2 class="bt-h3">Your mock history</h2>${window.BizGradeBoundaries && window.BizGradeBoundaries.loaded && window.BizGradeBoundaries.proxy ? `<p class="hm-note bt-proxy-history-note" data-mock-proxy-note>${esc(mockProxyText())}</p><p class="hm-note bt-proxy-src">${mockSourceLink(window.BizGradeBoundaries)}</p>` : ''}${R.length ? `<div class="bt-hist">${R.slice(0, 12).map(r => { const eg = mockEst(num(r.selfScore), num(r.totalMarks), r.paper); return `<div class="bt-hist-row"><div><b>${esc(r.title || r.examId)}</b><small>${esc(dateLabel(r.date))} · ${clock(num(r.timeUsedSeconds))} used · ${num(r.questionsAnswered)}/${num(r.questionCount)} answered${r.marking ? ' · auto-marked' : ' · self-marked'}${r.ranOutOfTime ? ' · ran out of time' : ''}${eg && eg.proxy ? ' · 0450 proxy grade estimate' : ''}</small></div><span>${num(r.selfScore)} / ${num(r.totalMarks)}</span>${eg ? `<i class="bt-grade" data-g="${esc(eg.grade)}"${eg.proxy ? ' data-proxy="1" title="0450 June 2026 proxy grade estimate"' : ''}>${esc(eg.grade)}</i>` : ''}</div>`; }).join('')}</div>` : '<p class="hm-note">No mocks yet. Your results will be kept here, and in My progress.</p>'}</section>
        <p class="hm-note">Before you start: the paper fills the screen while the clock runs, and submits itself at zero. You can finish early at any time.</p></div>
        <div id="mf-panel-formulas" role="tabpanel" aria-labelledby="mf-tab-formulas" data-mf-panel="formulas" hidden></div>`;
      applyTab(mockTab, false);
      aiPanel(body.querySelector('[data-bt-ai]'), cl); loadMarker().catch(() => { });
    }
    body.addEventListener('click', e => {
      const tabBtn = e.target.closest('[data-mf-tab]');
      if (tabBtn) { applyTab(tabBtn.dataset.mfTab, false); return; }
      const photoBtn = e.target.closest('[data-photo-answer]');
      if (photoBtn && typeof photoBtn.closest === 'function') {
        const part = photoBtn.closest('.bt-part');
        const ta = part ? part.querySelector('textarea[data-bt-part]') : null;
        if (ta) {
          const partId = ta.getAttribute('data-bt-part');
          const openPhoto = () => window.BizPhotoAnswer.open(ta, { replace: () => {
            answers[partId] = ta.value;
            saveDraft();
            const wc = body.querySelector('[data-bt-wc="' + CSS.escape(partId) + '"]');
            if (wc) wc.textContent = words(ta.value) + ' words';
            ta.dispatchEvent(new Event('input', { bubbles: true }));
          } });
          if (window.BizPhotoAnswer) openPhoto();
          else {
            const s = document.createElement('script');
            s.src = 'site/biz-photo-answer.js?v=biz-2';
            s.onload = openPhoto;
            document.head.appendChild(s);
          }
        }
        return;
      }
      const b = e.target.closest('[data-bt]'); if (!b || b.disabled) return; const a = b.dataset.bt;
      if (a === 'start') { const d = readDraft(); if (d && d.examId !== b.dataset.id && !confirm('Start a new paper? The paper you have in progress will be discarded.')) return; const go = () => start(b.dataset.id, d && d.examId === b.dataset.id ? d : null), P = BP(); if (P && P.offerAI) P.offerAI().then(() => { if (alive()) go(); }); else go(); }   // the AI is recommended before the clock starts
      else if (a === 'resume') { const d = readDraft(); if (d) start(d.examId, d); }
      else if (a === 'discard') { if (confirm('Discard the paper in progress?')) { S.del('finance_exam_draft'); drawSelect(); } }
      else if (a === 'go') { const i = +b.dataset.i; if (i >= 0 && i < exam.questions.length) { cur = i; saveDraft(); drawActive(); scrollTo(0, 0); } }
      else if (a === 'layout') { layout = b.dataset.v; S.set('exam_layout', layout); drawActive(); }
      else if (a === 'submit') { const un = exam.questions.filter(q => !answered(q)).length; if (un && !confirm(`You still have ${plural(un, 'unanswered question')}. Submit the exam anyway?`)) return; finish(false); }
      else if (a === 'exit') { if (!confirm('Exit the mock exam? Your answers will be discarded.')) return; clearInterval(timer); S.del('finance_exam_draft'); examMode(false); exam = null; drawSelect(); scrollTo(0, 0); }
      else if (a === 'retake') start(exam.id, null);
      else if (a === 'choose') { drawSelect(); scrollTo(0, 0); }
    });
    body.addEventListener('input', e => { const t = e.target.closest('[data-bt-part]'); if (!t) return; answers[t.dataset.btPart] = t.value; const wc = body.querySelector(`[data-bt-wc="${CSS.escape(t.dataset.btPart)}"]`); if (wc) wc.textContent = words(t.value) + ' words'; const s = stats(), c = body.querySelector('[data-bt-count]'); if (c) { c.textContent = `${s.a} of ${s.t} parts answered · ${totalWords()} words`; c.previousElementSibling.firstChild.style.setProperty('--v', Math.round(s.a / Math.max(1, s.t) * 100) + '%'); } body.querySelectorAll('.bt-qnav button').forEach((n, i) => n.classList.toggle('is-done', answered(exam.questions[i]))); clearTimeout(saveT); saveT = setTimeout(saveDraft, 400); });
    body.addEventListener('change', e => { if (e.target.matches('[data-bt-unit-sel]')) p1Unit = e.target.value; });
    /* The chooser tabs are a real tablist: Left/Right wrap, Home/End jump. */
    body.addEventListener('keydown', e => {
      const list = e.target.closest && e.target.closest('[data-mf-tablist]');
      if (!list || ['ArrowLeft', 'ArrowRight', 'Home', 'End'].indexOf(e.key) < 0) return;
      e.preventDefault();
      const names = Array.prototype.map.call(list.querySelectorAll('[data-mf-tab]'), t => t.dataset.mfTab);
      const at = names.indexOf(mockTab);
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? names.length - 1 : e.key === 'ArrowRight' ? (at + 1) % names.length : (at - 1 + names.length) % names.length;
      applyTab(names[next], true);
    });
    drawSelect();
  };

  /* ================================================================ */
  /* marker — AI marker (the ai-marker.js page)                        */
  /* ================================================================ */
  const QTYPES = [['paper1_2m', 'Paper 1 · 2 marks (knowledge)', 2, 1], ['paper1_4m', 'Paper 1 · 4 marks', 4, 1], ['paper1_6m', 'Paper 1 · 6 marks', 6, 1], ['paper1_8m', 'Paper 1 · 8 marks', 8, 1], ['paper2_8m_a', 'Paper 2 (a) · 8 marks (levels)', 8, 2], ['paper2_12m_b', 'Paper 2 (b) · 12 marks (levels)', 12, 2]];

  /* Bank lookup for the marker tool page. The compact index maps a hash of the
     normalised question text to the paper1 section file(s) containing it, and
     a hash of the normalised case stem to the paper2 section/scenario plus
     short hashes of its questions. The exact strings are confirmed in that
     section before its own scheme is used. Nothing is ever invented: if the
     bank has no scheme, there is no match. */
  const normQuestion = s => String(s == null ? '' : s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const questionHash = s => {
    const text = normQuestion(s);
    let fnv = 0x811c9dc5, djb = 5381;
    const bytes = typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(text)
      : Array.from(unescape(encodeURIComponent(text)), c => c.charCodeAt(0));
    for (let i = 0; i < bytes.length; i++) {
      const b = bytes[i];
      fnv = Math.imul(fnv ^ b, 0x01000193) >>> 0;
      djb = (Math.imul(djb, 33) + b) >>> 0;
    }
    return (fnv >>> 0).toString(16).padStart(8, '0') + (djb >>> 0).toString(16).padStart(8, '0');
  };
  const schemeHasPoints = ms => isObj(ms) && Object.keys(ms).some(k => {
    const v = ms[k];
    return Array.isArray(v) ? v.some(x => String(x || '').trim()) : String(v || '').trim();
  });
  let bankIndexPromise = null; const bankSections = {};
  const bankIndex = () => bankIndexPromise || (bankIndexPromise = getJSON('marker-question-index.json').catch(e => { bankIndexPromise = null; throw e; }));
  const bankSection = path => bankSections[path] || (bankSections[path] = fetch(DATA + path).then(r => { if (!r.ok) throw new Error(path + ' did not load'); return r.json(); }).catch(e => { delete bankSections[path]; throw e; }));
  const otherP2Stem = c => [c.backgroundStory, c.operationsAndWorkforce, c.marketAndStrategy]
    .filter(Boolean).join('\n\n') || c.overviewSummary || '';
  async function findBankQuestion(qtext, stem) {
    const norm = normQuestion(qtext), normStem = normQuestion(stem);
    if (!norm) return null;
    const h = questionHash(norm);
    let idx;
    try { idx = await bankIndex(); } catch (e) { return null; }
    /* Paper 1: the question text alone identifies the bank question. */
    const list = idx && idx.questions && idx.questions[h];
    if (Array.isArray(list) && list.length) {
      for (const n of list) {
        let sec;
        try { sec = await bankSection((idx.sectionPath || 'paper1.sections/paper1-section-') + n + '.json'); } catch (e) { continue; }
        if (!Array.isArray(sec)) continue;
        for (const sc of sec) {
          for (const q of (sc && sc.questions) || []) {
            if (normQuestion(q && q.question_text) !== norm) continue;
            if (!schemeHasPoints(q.mark_scheme)) continue;
            return { question: q, scenario: sc, paper: 1 };
          }
        }
      }
    }
    /* Paper 2: a question only means something with its case, so the exact
       normalised case stem AND question text must both match. */
    const p2 = idx && idx.paper2;
    if (!normStem || !p2 || !p2.cases) return null;
    const entry = p2.cases[questionHash(normStem)];
    if (!Array.isArray(entry) || !Array.isArray(entry[2]) || entry[2].indexOf(h.slice(0, 8)) === -1) return null;
    const path = entry[0] === 0 ? 'other-paper2-cases.json'
      : (p2.sectionPath || 'paper2.sections/paper2-section-') + entry[0] + '.json';
    let bank;
    try { bank = await bankSection(path); } catch (e) { return null; }
    const sc = Array.isArray(bank) ? bank[entry[1]] : null;
    if (!sc) return null;
    const p2Stem = entry[0] === 0 ? otherP2Stem(sc)
      : ((sc.case_study_insert && sc.case_study_insert.main_stem) || '');
    if (normQuestion(p2Stem) !== normStem) return null;
    for (const q of (sc.questions || [])) {
      if (normQuestion(q && (q.question_text || q.questionText)) !== norm) continue;
      if (!schemeHasPoints(q.mark_scheme)) continue;
      return { question: q, scenario: sc, stem: p2Stem, paper: 2 };
    }
    return null;
  }
  PAGES.marker = ({ body, cleanup }) => {
    const cl = []; cleanup(() => cl.forEach(f => f())); let scheme = {};
    const recent = () => S.arr('submissions').filter(s => isObj(s) && String(s.id || '').indexOf('marker-') === 0).slice(0, 8);
    function drawRecent() { const R = recent(), box = body.querySelector('[data-bt-recent]'); if (!box) return; box.innerHTML = R.length ? `<h2 class="bt-h3">Recently marked here</h2><div class="bt-hist">${R.map(r => { const p = num(r.result && r.result.percentage), g = gradeFor(p); return `<div class="bt-hist-row"><div><b>${esc(r.questionTitle)}</b><small>${esc(dateLabel(r.timestamp))} · ${num(r.wordCount)} words${r.result && r.result.level ? ' · ' + esc(r.result.level) : ''}</small></div><span>${num(r.result && r.result.totalScore)} / ${num(r.result && r.result.maxMarks)}</span><i class="bt-grade" data-g="${g.grade}">${g.grade}</i></div>`; }).join('')}</div><p class="hm-note">These are saved to <a href="#tool/progress">My progress</a> with the full feedback.</p>` : ''; }
    body.innerHTML = `<div class="bt-warn panel"><b>Practice feedback only, not an official grade.</b> The marker uses the instant examiner (the Cambridge 0264 rules) and, if you download it, a local AI model that runs on your device. Marks are indicative: always check the mark scheme and your teacher’s judgement.</div><div data-bt-ai></div>
      <section class="panel bt-pad bt-marker"><div class="bt-row-between"><label class="bt-inline">Question type <select class="bt-input" data-bt-type>${QTYPES.map(t => `<option value="${t[0]}"${t[0] === 'paper1_8m' ? ' selected' : ''}>${t[1]}</option>`).join('')}</select></label><button type="button" class="chip" data-bt="example">Use a practice question</button></div>
        <label class="bt-label">Question <span class="bt-muted">(optional, but it makes the marking more accurate)</span><input type="text" class="bt-input" data-bt-qtext placeholder="For example: Explain two benefits of division of labour for this business."></label>
        <details class="bt-box" data-bt-more><summary>Case facts, case study and model answer (optional)</summary>
          <label class="bt-label">Case facts for application, separated by commas<input type="text" class="bt-input" data-bt-app placeholder="For example: mill, loggers, £250,000, 4%"></label>
          <label class="bt-label">Case study<textarea class="bt-ta" data-bt-case rows="4" placeholder="Paste the case facts…"></textarea></label>
          <label class="bt-label">Model answer or mark scheme extract<textarea class="bt-ta" data-bt-model rows="3" placeholder="Paste the official model answer or key mark scheme points…"></textarea></label></details>
        <label class="bt-label">Your answer<textarea class="bt-ta" data-bt-answer rows="10" placeholder="Paste your full exam answer here (2 to 12 marks)…"></textarea></label>
        <div class="bt-row-between"><small class="bt-muted" data-bt-wc>0 words</small><div class="hm-row"><span class="wq-status" data-bt-status aria-live="polite"></span><button type="button" class="btn small" data-bt="mark">Mark my answer</button></div></div></section>
      <div data-bt-result aria-live="polite"></div><section class="panel bt-pad bt-gap" data-bt-recent></section>`;
    aiPanel(body.querySelector('[data-bt-ai]'), cl); loadMarker().catch(() => { }); drawRecent();
    const $b = s => body.querySelector(s);
    body.addEventListener('input', e => { if (e.target.matches('[data-bt-answer]')) $b('[data-bt-wc]').textContent = words(e.target.value) + ' words'; });
    body.addEventListener('click', async e => {
      const b = e.target.closest('[data-bt]'); if (!b || b.disabled) return;
      if (b.dataset.bt === 'example') {
        try { const LP = await fetch('data/lesson-practice.json').then(r => { if (!r.ok) throw new Error('not found'); return r.json(); }), ks = Object.keys(LP), sets = LP[ks[Math.floor(Math.random() * ks.length)]], sc = sets[Math.floor(Math.random() * sets.length)], q = sc.questions[Math.floor(Math.random() * sc.questions.length)];
          $b('[data-bt-type]').value = 'paper1_' + q.mark_value + 'm'; $b('[data-bt-qtext]').value = q.question_text || ''; $b('[data-bt-case]').value = sc.scenario_stem || ''; $b('[data-bt-model]').value = q.model_answer || ''; $b('[data-bt-app]').value = ((q.qwen_marking_keys || {}).valid_app_words || []).join(', '); scheme = q.mark_scheme || {}; $b('[data-bt-more]').open = true; $b('[data-bt-status]').textContent = `Loaded ${sc.scenario_id} (${q.part}). Write your answer, then mark it.`; $b('[data-bt-answer]').focus();
        } catch (er) { $b('[data-bt-status]').textContent = 'A practice question did not load. Check your connection.'; }
        return;
      }
      if (b.dataset.bt !== 'mark') return;
      const ans = $b('[data-bt-answer]').value.trim(), st = $b('[data-bt-status]'); if (!ans) { st.textContent = 'Paste an answer first.'; $b('[data-bt-answer]').focus(); return; }
      const t = QTYPES.find(x => x[0] === $b('[data-bt-type]').value) || QTYPES[3], qtext = $b('[data-bt-qtext]').value.trim(), stem = $b('[data-bt-case]').value, model = $b('[data-bt-model]').value, app = $b('[data-bt-app]').value.split(',').map(x => x.trim()).filter(Boolean);
      b.disabled = true;
      let pScheme = scheme, pStem = stem, pApp = app, pModel = model, pMarks = t[2], pType = t[0], pPaper = t[3], note = '';
      try {
        const pasted = !!model.trim() || schemeHasPoints(scheme);
        if (!pasted) {
          st.textContent = 'Looking for this question in the bank…';
          const found = await findBankQuestion(qtext, stem);
          if (!found) {
            $b('[data-bt-result]').innerHTML = resultHtml({ unmarkable: true, reason: "No mark scheme for this question, so it can't be marked" }, t[2], model);
            st.textContent = '';
            $b('[data-bt-result]').scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
          const bq = found.question, sc = found.scenario;
          pScheme = bq.mark_scheme; pModel = bq.model_answer || '';
          pStem = found.paper === 2 ? found.stem : (sc.scenario_stem || stem);
          pApp = ((bq.qwen_marking_keys || {}).valid_app_words || []).slice();
          pMarks = num(bq.mark_value || bq.marks) || t[2];
          pPaper = found.paper;
          pType = pPaper === 2 ? (pMarks >= 12 ? 'paper2_12m_b' : 'paper2_8m_a') : ('paper1_' + pMarks + 'm');
          const opt = QTYPES.find(x => x[0] === pType);
          if (opt) $b('[data-bt-type]').value = pType;
          /* Keep `scheme` as the user-pasted scheme only: a bank hit must not
             leak its scheme into the next scheme-less question. */
          note = `Matched a bank question (Paper ${pPaper}, ${pMarks} marks) — marking against its own mark scheme.`;
        }
        const p = { answer: ans, questionId: 'marker', questionType: pType, paper: pPaper, markValue: pMarks, mark_value: pMarks, questionText: qtext, question_text: qtext, caseStem: pStem, caseMainStem: pStem, scenario_stem: pStem, model_answer: pModel, modelAnswer: pModel, mark_scheme: pScheme, markScheme: pScheme, qwen_marking_keys: { valid_app_words: pApp }, validAppWords: pApp, requireScheme: true };
        st.textContent = note || aiBusyText();
        const r = await mark(p);
        $b('[data-bt-result]').innerHTML = resultHtml(r, pMarks, pModel); st.textContent = note;
        if (r && !r.unmarkable) {
          const now = new Date().toISOString(), label = (QTYPES.find(x => x[0] === pType) || t)[1];
          saveSubmission({ id: 'marker-' + Date.now(), questionId: 'marker', questionTitle: 'AI marker · ' + label + (qtext ? ' · ' + qtext.slice(0, 80) : ''), questionText: qtext, marks: pMarks, paper: pPaper, syllabus: '0264', unit: '', studentAnswer: ans, wordCount: words(ans), timeSpentSeconds: 0, result: Object.assign({}, r, { maxMarks: r.maxMarks || pMarks, percentage: r.percentage != null ? r.percentage : Math.round(num(r.totalScore) / pMarks * 100), evaluatedAt: now }), timestamp: now });
          drawRecent();
        }
        $b('[data-bt-result]').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (er) { st.textContent = (er && er.message) || 'The answer could not be marked. Try again.'; }
      finally { b.disabled = false; }
    });
    body.addEventListener('change', e => { if (e.target.matches('[data-bt-qtext],[data-bt-type]')) scheme = {}; });
  };

  /* ================================================================ */
  /* quiz — Daily and weekly 60-second challenge (quiz.js)             */
  /* ================================================================ */
  const imul = Math.imul || ((a, b) => { const ah = (a >>> 16) & 0xffff, al = a & 0xffff, bh = (b >>> 16) & 0xffff, bl = b & 0xffff; return ((al * bl) + ((((ah * bl + al * bh) & 0xffff) << 16))) | 0; });
  const hashString = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = imul(h, 0x01000193); } return Math.abs(h); };
  const mulberry32 = seed => { let a = seed; return () => { let t = (a += 0x6d2b79f5) | 0; t = imul(t ^ (t >>> 15), t | 1); t ^= t + imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const isoWeekKey = () => { const n = new Date(), d = new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())), day = d.getUTCDay() || 7; d.setUTCDate(d.getUTCDate() + 4 - day); const y = new Date(Date.UTC(d.getUTCFullYear(), 0, 1)); return d.getUTCFullYear() + '-W' + pad2(Math.ceil(((d - y) / 864e5 + 1) / 7)); };
  const REWARD = { daily: 10, weekly: 20 }, CH_SECS = 60;
  PAGES.quiz = ({ body, alive, cleanup }) => {
    const _qa = window.BizQuizAliases;
    const _aliasMode = _qa && typeof _qa.takeMode === 'function' ? _qa.takeMode() : '';
    let items = [], timer = 0, bmMounted = false; const st = { type: _aliasMode === 'practice' ? 'practice' : 'daily', q: null, id: '', secs: CH_SECS, running: false, revealed: false, submitted: false, sel: null, sound: S.get('boss_sound', true) !== false, streak: 0, rounds: 0, right: 0 };
    cleanup(() => clearInterval(timer));
    cleanup(() => { if (window.BizFlagBookmark) window.BizFlagBookmark.unmount(); });
    const hist = () => { const h = S.get('challenge_history', {}); return isObj(h) ? h : {}; };
    const tone = f => { if (st.sound) beep(f[0], f[1]); };
    function build() {
      clearInterval(timer); st.running = st.revealed = st.submitted = false; st.sel = null; st.secs = CH_SECS;
      const practice = st.type === 'practice', rng = practice ? Math.random : mulberry32(hashString(st.id = st.type === 'daily' ? 'daily-' + todayUTC() : 'weekly-' + isoWeekKey()));
      if (practice) st.id = 'practice';
      let pool = mFilter(items); if (st.type === 'weekly') { const adv = pool.filter(q => q.questionType !== '2-Mark'); if (adv.length) pool = adv; }
      if (!pool.length) { st.q = null; draw(); return; }
      /* The question's own four option texts, or null when the entry cannot
       * supply four non-empty options and a matching correct option. */
      const own = q => {
        const src = (q && q.options) || {}, keys = Object.keys(src).filter(k => String(src[k] || '').trim());
        if (keys.length !== 4 || !q || !keys.includes(q.correctOption)) return null;
        return { texts: keys.map(k => src[k]), correct: src[q.correctOption] };
      };
      let target = null, ownOpts = null;
      for (let n = 0; n < pool.length && n < 40; n++) {
        const cand = pool[Math.floor(rng() * pool.length)], o = own(cand);
        if (o) { target = cand; ownOpts = o; break; }
      }
      if (!target) { st.q = null; draw(); return; }
      const all = ownOpts.texts.slice(); all.sort(() => rng() - .5);
      st.q = { target, options: all, correct: ownOpts.correct }; draw();
    }
    function save(sel, ok, bonus) { if (st.type === 'practice') return; const h = hist(); h[st.id] = { challengeId: st.id, dateCompleted: new Date().toISOString(), isCorrect: !!ok, timeRemainingSeconds: st.secs, bonusCoinsEarned: bonus || 0, selectedOption: sel }; S.set('challenge_history', h); }
    function reveal() { st.revealed = true; st.running = true; st.secs = CH_SECS; st.submitted = false; st.sel = null; tone([600, .1]); draw(); clearInterval(timer); timer = setInterval(() => { if (!alive() || !st.running) { clearInterval(timer); return; } st.secs--; if (st.secs <= 0) { clearInterval(timer); st.running = false; st.submitted = true; st.sel = 'TIME_EXPIRED'; save('TIME_EXPIRED', false, 0); if (st.type === 'practice') { st.rounds++; st.streak = 0; } tone([300, .2]); draw(); return; } if (st.secs <= 10) tone([950, .05]); paintTimer(); }, 1000); }
    function submit(i) {
      if (st.submitted || st.secs <= 0 || !st.q) return; if (st.type !== 'practice' && hist()[st.id]) return;
      clearInterval(timer); st.running = false; st.submitted = true; st.sel = st.q.options[i]; const ok = st.sel === st.q.correct, bonus = ok && st.type !== 'practice' ? REWARD[st.type] : 0;
      mRecord(st.q.target.id, ok);
      if (ok) { tone([1200, .15]); confetti(60); if (bonus) earn(bonus, st.type === 'daily' ? 'Daily challenge solved' : 'Weekly challenge solved', 'challenge:' + st.id); } else tone([250, .15]);
      if (st.type === 'practice') { st.rounds++; if (ok) { st.right++; st.streak++; } else st.streak = 0; }
      if (window.BizMcq) window.BizMcq.record({ correct: ok, source: 'challenge', qid: st.q.target.id }); else { bumpCompleted(); if (ok && st.type !== 'practice') bumpCorrect(); bumpAccuracy(ok); } save(st.sel, ok, bonus); draw();
    }
    const barTone = s => s > 30 ? '' : s > 10 ? ' is-amber' : ' is-red';
    function paintTimer() { const b = body.querySelector('[data-bt-tbar]'), t = body.querySelector('[data-bt-ttext]'); if (b) { b.style.width = Math.round(st.secs / CH_SECS * 100) + '%'; b.className = 'bt-tbar-i' + barTone(st.secs); } if (t) { t.textContent = clock(st.secs); t.className = 'bt-ttext' + barTone(st.secs); } }
    function draw() {
      const H = hist(), rec = st.type !== 'practice' ? H[st.id] : null, q = st.q, done = rec && !st.submitted;
      const histRows = Object.values(H).filter(isObj).sort((a, b) => String(b.dateCompleted).localeCompare(String(a.dateCompleted))).slice(0, 10);
      const days = Object.keys(H).filter(k => /^daily-/.test(k) && H[k].isCorrect).length;
      let card;
      if (!q) card = '<div class="bt-empty"><p>No questions available.</p></div>';
      else if (done) card = `<div class="bt-ch-done"><span class="bt-ch-badge${rec.isCorrect ? ' is-ok' : ''}">${rec.isCorrect ? TICK : '✕'}</span><h3>${st.type === 'daily' ? 'Today’s' : 'This week’s'} challenge is done</h3><p>${rec.isCorrect ? `You solved it with ${rec.timeRemainingSeconds}s to spare and earned ${rec.bonusCoinsEarned} GIS Points.` : rec.selectedOption === 'TIME_EXPIRED' ? 'The clock ran out this time.' : 'Not this time.'} A new ${st.type} challenge arrives ${st.type === 'daily' ? 'tomorrow (UTC)' : 'next week'}.</p><div class="hm-row bt-center"><button type="button" class="chip" data-bt="review">Review the question</button><button type="button" class="btn small" data-bt="type" data-v="practice">Play practice rounds ${ARROW}</button></div></div>`;
      else if (!st.revealed && !st.submitted) card = `<div class="bt-ch-ready"><p class="kicker">${st.type === 'practice' ? 'Practice round' : st.type === 'daily' ? 'Daily challenge · ' + todayUTC() : 'Weekly challenge · ' + isoWeekKey()}</p><h3>${st.type === 'practice' ? 'One question. Sixty seconds. No pressure.' : `One question. Sixty seconds. +${REWARD[st.type]} GIS Points.`}</h3><p>${st.type === 'practice' ? 'Practice rounds never run out. Keep a streak going.' : 'You get one attempt. The question appears when you start the clock.'}</p><button type="button" class="btn" data-bt="reveal">Start the clock ${ARROW}</button></div>`;
      else card = `<div class="bt-ch-q" data-qid="${esc(q.target.id)}"><div class="bt-tbar"><i class="bt-tbar-i${barTone(st.secs)}" data-bt-tbar style="width:${Math.round(st.secs / CH_SECS * 100)}%"></i></div><div class="bt-row-between"><span class="bt-q-meta">Section ${esc(q.target.section)} · ${esc(q.target.chapter)}</span><b class="bt-ttext${barTone(st.secs)}" data-bt-ttext>${clock(st.secs)}</b></div><h3 class="bt-q-text">${esc(q.target.question)}</h3><div class="bt-opts">${q.options.map((o, i) => { const ok = o === q.correct, me = o === st.sel, cls = st.submitted ? (ok ? ' is-right' : me ? ' is-wrong' : ' is-dim') : ''; return `<button type="button" class="bt-opt${cls}" data-bt="opt" data-i="${i}"${st.submitted ? ' disabled' : ''}><i>${st.submitted && ok ? TICK : st.submitted && me ? '✕' : LETTERS[i]}</i><span>${esc(o)}</span></button>`; }).join('')}</div>${st.submitted ? `<div class="fb ${st.sel === q.correct ? 'ok' : 'no'}"><b>${st.sel === q.correct ? 'Correct.' : st.sel === 'TIME_EXPIRED' ? 'Time’s up.' : 'Not quite.'}</b> ${esc((q.target.explanation && q.target.explanation.correct_reason) || '')}</div>${st.type === 'practice' ? `<div class="hm-row bt-center"><button type="button" class="btn small" data-bt="again">Next round ${ARROW}</button></div>` : ''}` : ''}</div>`;
      body.innerHTML = `<p class="bt-lede">Test your recall under a 60-second clock. The daily and weekly challenges are the same for everyone and reset in UTC, worth +${REWARD.daily} and +${REWARD.weekly} GIS Points. Practice rounds are unlimited.</p>
        <div class="bt-row-between bt-gap"><div class="seg" role="group" aria-label="Challenge">${[['daily', 'Daily'], ['weekly', 'Weekly'], ['practice', 'Practice rounds']].map(([k, l]) => `<button type="button" data-bt="type" data-v="${k}" class="${st.type === k ? 'is-on' : ''}">${l}${k !== 'practice' && H[k === 'daily' ? 'daily-' + todayUTC() : 'weekly-' + isoWeekKey()] ? ' ✓' : ''}</button>`).join('')}</div><div class="hm-row">${st.type === 'practice' ? `<span class="bt-pill">${st.right}/${st.rounds} right · streak ${st.streak}</span>` : ''}<button type="button" class="chip" data-bt="sound" aria-pressed="${st.sound}">${st.sound ? 'Sound on' : 'Sound off'}</button></div></div>
        <section class="bt-ch panel">${card}</section>
        <section class="panel bt-pad bt-gap"><div class="bt-row-between"><h2 class="bt-h3">Challenge history</h2><span class="bt-muted">${plural(days, 'daily challenge')} solved</span></div>${histRows.length ? `<div class="bt-hist">${histRows.map(r => `<div class="bt-hist-row"><div><b>${esc(String(r.challengeId).replace(/^daily-/, 'Daily · ').replace(/^weekly-/, 'Weekly · '))}</b><small>${esc(dateLabel(r.dateCompleted))}${r.selectedOption === 'TIME_EXPIRED' ? ' · time ran out' : ' · ' + num(r.timeRemainingSeconds) + 's left'}</small></div><span>${r.bonusCoinsEarned ? '+' + r.bonusCoinsEarned + ' pts' : ''}</span><i class="bt-grade" data-g="${r.isCorrect ? 'A' : 'U'}">${r.isCorrect ? TICK : '✕'}</i></div>`).join('')}</div>` : '<p class="hm-note">No challenges yet. Start with today’s.</p>'}</section>
        <div class="hm-row bt-gap"><a class="chip" href="#tool/drill">MCQ drill ${ARROW}</a><a class="chip" href="#tool/review">Review mistakes</a><a class="chip" href="#flashcards">Flashcards</a></div>${mNote()}`;
      if (!bmMounted) { bmMounted = true; if (window.BizFlagBookmark) window.BizFlagBookmark.mount(body, { selector: '[data-qid]' }); }
    }
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-bt]'); if (!b || b.disabled) return; const a = b.dataset.bt;
      if (a === 'type') { st.type = b.dataset.v; build(); }
      else if (a === 'reveal') reveal();
      else if (a === 'opt') submit(+b.dataset.i);
      else if (a === 'again') { build(); reveal(); }
      else if (a === 'sound') { st.sound = !st.sound; draw(); }
      else if (a === 'review') { const r = hist()[st.id] || {}; st.revealed = true; st.submitted = true; st.sel = r.selectedOption; st.secs = num(r.timeRemainingSeconds); draw(); }
    });
    body.innerHTML = '<div class="bt-empty panel"><p>Loading the question bank: 12,000 questions across all six sections…</p><span class="bt-spin" aria-hidden="true"></span></div>';
    return mcqAll().then(all => { if (!alive()) return; items = all; build(); });
  };

  /* ================================================================ */
  /* drill — Chapter active-recall drills (quiz.js "drill")            */
  /* ================================================================ */
  PAGES.drill = ({ body, arg, alive, cleanup }) => {
    const d0 = (() => { const d = S.get('quickquiz_state', null); return isObj(d) && Array.isArray(d.questions) && d.questions.length ? d : null; })();
    cleanup(() => { if (window.BizFlagBookmark) window.BizFlagBookmark.unmount(); });
    let bmMounted = false;
    const st = { section: SECS.includes(arg) ? arg : arg === 'wrong' ? 'all' : (d0 && typeof d0.selectedSection === 'string' && !arg ? d0.selectedSection : '1'), chapter: 'all', size: 3, wrong: arg === 'wrong', qs: [], i: 0, answered: false, sel: null, score: 0, streak: 0, best: 0, hist: [], done: false, notice: '' };
    let items = [], token = 0;
    const saveDraft = () => { if (st.done || !st.qs.length || !st.hist.length) return; S.set('quickquiz_state', { questions: st.qs, currentIndex: st.i, score: st.score, streak: st.streak, maxStreak: st.best, answersHistory: st.hist, quizSize: st.size, selectedSection: st.section, selectedSubTopic: st.chapter }); };
    const clearDraft = () => S.del('quickquiz_state');
    const chapters = () => [...new Set(items.map(q => q.chapter).filter(Boolean))].sort();
    const pool = () => { const w = st.wrong ? new Set(wrongIds()) : null; return mFilter(items).filter(q => (st.chapter === 'all' || q.chapter === st.chapter) && (!w || w.has(q.id))); };
    function newSet() { clearDraft(); if (st.chapter !== 'all' && !chapters().includes(st.chapter)) st.chapter = 'all'; st.qs = pick(pool(), st.size); Object.assign(st, { i: 0, answered: false, sel: null, score: 0, streak: 0, best: 0, hist: [], done: false, notice: '' }); draw(); }
    function load(then) {
      const my = ++token; body.querySelector('.bt-dr-main').innerHTML = `<p class="def-wait">Loading ${st.section === 'all' ? 'all 11,965 questions' : 'Section ' + st.section + ' questions'}…</p>`;
      const p = st.section !== 'all' ? mcqSection(st.section) : st.wrong ? Promise.all([...new Set(wrongIds().map(secOfId).filter(Boolean))].map(mcqSection)).then(a => [].concat(...a)) : mcqAll();
      p.then(a => { if (!alive() || my !== token) return; items = a; then ? then() : newSet(); }).catch(err => { if (alive()) body.querySelector('.bt-dr-main').innerHTML = `<div class="bt-empty"><p>The question bank did not load: ${esc(err.message)}</p></div>`; });
    }
    function rail() {
      const w = wrongIds().length;
      body.querySelector('.bt-dr-side').innerHTML = `<h3 class="kicker">Syllabus sections</h3><div class="bt-dr-secs">${['all', ...SECS].map(n => `<button type="button" data-bt="sec" data-v="${n}" aria-pressed="${st.section === n}"${n !== 'all' ? ` style="${secHue(n)}"` : ''}>${n === 'all' ? '<b>All units</b>' : `<span>${n}</span><b>${SHORT[n]}</b>`}</button>`).join('')}</div>
        <button type="button" class="bt-dr-wrong" data-bt="wrong" aria-pressed="${st.wrong}"><b>Wrong Only</b><small>${w} question${w === 1 ? '' : 's'} · cleared after ${MASTERY_DAYS} correct days</small></button>
        <div class="bt-dr-links"><a class="chip" href="#tool/review">Review mistakes</a><a class="chip" href="#flashcards">Flashcards</a><a class="chip" href="#practice">Practice</a><a class="chip" href="#tool/focus">Study space</a></div>`;
    }
    function results() {
      const t = st.qs.length, p = t ? Math.round(st.score / t * 100) : 0;
      return `<div class="bt-dr-res"><p class="kicker">Active recall assessment complete</p><h3>${st.score} / ${t} (${p}%)</h3><p>${st.score === t ? 'Full marks. You nailed every Cambridge definition and avoided every distractor.' : p >= 70 ? 'Strong performance. You identified most of the syllabus definitions correctly.' : `Recall improves fast with repetition. Use Wrong Only to drill the ones you missed: get each one right on ${MASTERY_DAYS} different days to clear it.`}</p><div class="hm-row bt-center"><button type="button" class="btn small" data-bt="new">Take another ${st.size} questions</button><button type="button" class="chip" data-bt="master">10-question master drill</button><a class="chip" href="#tool/review">Review mistakes</a></div></div>
        <h4 class="bt-h3">Session answers</h4><div class="bt-recs">${st.hist.map((a, i) => `<div class="bt-dr-h${a.isCorrect ? ' is-ok' : ''}"><small>Q${i + 1} · ${esc(a.item.chapter)} · #${esc(a.item.questionNumber || a.item.id)} · ${a.isCorrect ? 'Correct (+1)' : 'Incorrect (0)'}</small><b>${esc(a.item.question)}</b><p><span>Mark scheme:</span> ${esc(a.item.correctAnswer || a.item.options[a.item.correctOption])}</p>${a.isCorrect ? '' : `<p class="bt-muted"><span>Your choice:</span> ${esc(a.selected)}</p>`}</div>`).join('')}</div>`;
    }
    function draw() {
      rail(); const main = body.querySelector('.bt-dr-main'), ch = chapters(), q = st.qs[st.i];
      const head = `<div class="bt-dr-head"><div><p class="kicker">Cambridge active recall MCQ bank</p><h2>${st.section === 'all' ? 'All units' : 'Section ' + st.section + ' · ' + SHORT[st.section]}${st.wrong ? ' · Wrong Only' : ''}</h2><small class="bt-muted">${pool().length.toLocaleString('en-GB')} matching questions</small></div><div class="hm-row"><select class="bt-input" data-bt-ch aria-label="Filter by topic"><option value="all">All topics</option>${ch.map(c => `<option value="${esc(c)}"${st.chapter === c ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select><span class="seg" role="group" aria-label="Number of questions">${[3, 5, 10, 20].map(n => `<button type="button" data-bt="size" data-v="${n}" class="${st.size === n ? 'is-on' : ''}">${n}Q</button>`).join('')}</span><button type="button" class="chip" data-bt="new">New set</button><button type="button" class="chip" data-bt="shuffle">Shuffle</button></div></div>`;
      let inner;
      if (!st.qs.length) inner = `<div class="bt-empty"><p class="kicker">No questions match</p><h3>${st.wrong ? 'Your Wrong Only bank has nothing here' : 'Nothing in this filter'}</h3><div class="hm-row bt-center">${st.wrong ? '<button type="button" class="btn small" data-bt="allq">Show all questions</button>' : ''}<button type="button" class="chip" data-bt="resetch">Reset the topic filter</button></div></div>`;
      else if (st.done) inner = results();
      else inner = `<div class="bt-row-between bt-muted"><span><b>Question ${st.i + 1} of ${st.qs.length}</b> · Score ${st.score}</span>${st.streak > 1 ? `<span class="bt-pill">🔥 ${st.streak} question streak</span>` : ''}</div><span class="meter bt-gap-s"><i style="--v:${Math.round((st.i + (st.answered ? 1 : 0)) / st.qs.length * 100)}%"></i></span>
        ${mcqCard(q, st.answered ? st.sel : null, { meta: `Question #${q.questionNumber || q.id} · ${q.chapter}` })}
        ${st.answered ? `<div class="fb ${st.sel === q.correctOption ? 'ok' : 'no'}"><b>${st.sel === q.correctOption ? 'Correct option.' : 'Incorrect. Added to your Wrong Only bank.'}</b>${st.notice ? ' ' + esc(st.notice) : ''}</div>` : ''}
        <div class="bt-row-between"><span class="bt-muted">${st.answered ? 'Read the explanations before moving on.' : 'Choose one of the four options. Keys 1–4 or A–D work too.'}</span>${st.answered ? `<button type="button" class="btn small" data-bt="next">${st.i < st.qs.length - 1 ? 'Next question' : 'Finish and see results'} ${ARROW}</button>` : ''}</div>`;
      main.innerHTML = head + `<div class="bt-dr-card" data-qid="${esc(q ? (q.id || '') : '')}">${inner}</div>${mNote()}`;
      if (!bmMounted) { bmMounted = true; if (window.BizFlagBookmark) window.BizFlagBookmark.mount(main, { selector: '[data-qid]' }); }
    }
    function answer(k) {
      if (st.answered || st.done || !st.qs[st.i] || !LETTERS.includes(k)) return; const q = st.qs[st.i], ok = k === q.correctOption; st.answered = true; st.sel = k; if (window.BizMcq) window.BizMcq.record({ correct: ok, source: 'drill', qid: q.id }); else { bumpCompleted(); if (ok) bumpCorrect(); bumpAccuracy(ok); } mRecord(q.id, ok);
      if (ok) { st.score++; st.streak++; st.best = Math.max(st.best, st.streak); const p = recordCorrect(q.id); st.notice = p.mastered ? `Mastered! You answered it correctly on ${MASTERY_DAYS} different days, so it has left Wrong Only.` : p.days ? `Mastery progress ${p.days}/${MASTERY_DAYS} days. Get it right again on another day to clear it from Wrong Only.` : ''; earn(3, 'Correct MCQ answer', 'mcq:' + q.id); }
      else { st.streak = 0; recordIncorrect(q.id, 'drill'); st.notice = `Get it right on ${MASTERY_DAYS} different days to remove it.`; }
      st.hist.push({ item: q, selected: q.options[k] || '', isCorrect: ok }); saveDraft(); draw();
    }
    function next() { if (st.i < st.qs.length - 1) { st.i++; st.answered = false; st.sel = null; st.notice = ''; saveDraft(); } else { st.done = true; clearDraft(); if (st.qs.length && st.score / st.qs.length >= .7) { earn(10, 'MCQ drill passed', 'drill:' + todayUTC()); confetti(50); } } draw(); }
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-bt]'); if (!b || b.disabled) return; const a = b.dataset.bt;
      if (a === 'answer') answer(b.dataset.k); else if (a === 'next') next();
      else if (a === 'sec') { st.section = b.dataset.v; st.chapter = 'all'; load(); }
      else if (a === 'wrong') { st.wrong = !st.wrong; if (st.section === 'all') load(); else newSet(); }
      else if (a === 'allq') { st.wrong = false; st.section === 'all' ? load() : newSet(); }
      else if (a === 'size') { st.size = +b.dataset.v; newSet(); }
      else if (a === 'new') newSet(); else if (a === 'master') { st.size = 10; newSet(); }
      else if (a === 'resetch') { st.chapter = 'all'; newSet(); }
      else if (a === 'shuffle') { clearDraft(); st.qs = shuffle(st.qs); Object.assign(st, { i: 0, answered: false, sel: null, score: 0, streak: 0, best: 0, hist: [], done: false, notice: '' }); draw(); }
    });
    body.addEventListener('change', e => { if (e.target.matches('[data-bt-ch]')) { st.chapter = e.target.value; newSet(); } });
    const onKey = e => { if (!body.isConnected || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '') || e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key.toUpperCase(), m = { 1: 'A', 2: 'B', 3: 'C', 4: 'D' }[k] || (LETTERS.includes(k) ? k : null); if (m && !st.answered && st.qs.length && !st.done) { e.preventDefault(); answer(m); } else if (e.key === 'Enter' && st.answered && document.activeElement === document.body) next(); };
    document.addEventListener('keydown', onKey);
    body.innerHTML = `<p class="bt-lede">Active recall drills from the 0264 question bank, by section and topic. Every answer explains why each option is right or wrong. Questions you miss go to <b>Wrong Only</b> until you get them right on ${MASTERY_DAYS} different days.</p><div class="bt-dr"><aside class="bt-dr-side panel" aria-label="Sections"></aside><div class="bt-dr-main panel"></div></div>`;
    if (d0 && arg !== 'wrong' && d0.selectedSection === st.section) {
      Object.assign(st, { qs: mFilter(d0.questions || []), i: Math.max(0, num(d0.currentIndex)), score: num(d0.score), streak: num(d0.streak), best: num(d0.maxStreak), hist: Array.isArray(d0.answersHistory) ? d0.answersHistory : [], size: num(d0.quizSize) || 3, chapter: typeof d0.selectedSubTopic === 'string' ? d0.selectedSubTopic : 'all' });
      if (st.i >= st.qs.length) st.i = st.qs.length - 1; if (st.hist.length > st.i) { st.answered = true; const h = st.hist[st.i]; st.sel = LETTERS.find(k => st.qs[st.i].options[k] === h.selected) || null; }
      load(() => draw());
    } else load();
    return () => document.removeEventListener('keydown', onKey);
  };

  /* ================================================================ */
  /* boss — Boss battle (a turn-based take on js/views/boss.js)        */
  /* ================================================================ */
  const DIFFS = [
    { id: 'foundation', label: 'Foundation', badge: 'Core 0264', desc: 'Standard boss HP and a calm clock.', hp: 1, reward: 1, color: '#3f8f5f', seconds: 40 },
    { id: 'higher', label: 'Higher tier', badge: 'Grade 7–8 target', desc: '+35% boss HP and a faster clock.', hp: 1.35, reward: 1.6, color: '#c99a1e', seconds: 25 },
    { id: 'nightmare', label: 'A* Nightmare', badge: 'Grade 9 ruthless', desc: '+80% boss HP and a ruthless clock.', hp: 1.8, reward: 2.8, color: '#cf4338', seconds: 14 },
  ];
  const BOSSES = [
    { id: 'cash_flow_crisis', name: 'Cash-Flow Kraken', title: 'Terror of insolvency and liquidity', icon: '🐙', color: '#0284c7', hp: 220, shot: '💸' },
    { id: 'hostile_takeover', name: 'Takeover Titan', title: 'Predatory buyouts and shareholder clashes', icon: '🦈', color: '#e11d48', hp: 320, shot: '📉' },
    { id: 'diseconomy_dragon', name: 'Diseconomy Dragon', title: 'Bureaucracy and scale inefficiencies', icon: '🐉', color: '#ea580c', hp: 440, shot: '🔥' },
    { id: 'hyperinflation_hydra', name: 'Hyperinflation Hydra', title: 'Macroeconomic shocks and spiralling costs', icon: '🐍', color: '#10b981', hp: 560, shot: '💹' },
    { id: 'monopoly_overlord', name: 'Monopoly Overlord', title: 'Anti-trust hegemony and collusion', icon: '👁️', color: '#eab308', hp: 680, shot: '⚖️' },
    { id: 'grand_examiner', name: 'Cambridge Grand Examiner', title: 'Grade boundary 9 standard', icon: '👑', color: '#9333ea', hp: 800, shot: '⚡' },
  ];
  PAGES.boss = ({ body, alive, cleanup }) => {
    const filt = (() => { const f = S.obj('boss_filters'); return { units: Array.isArray(f.units) ? f.units.map(String).filter(u => SECS.includes(u)) : [], subsection: typeof f.subsection === 'string' ? f.subsection : 'all', focus: f.focus || 'all' }; })();
    const st = { stage: Math.max(1, Math.floor(num(S.get('boss_stage', 1))) || 1), diff: DIFFS.some(d => d.id === S.get('boss_difficulty')) ? S.get('boss_difficulty') : 'foundation', sound: S.get('boss_sound', true) !== false, units: filt.units };
    let g = null, timer = 0, pool = [], seen = new Set(), tok = 0;
    cleanup(() => { clearInterval(timer); tok++; });
    const diff = () => DIFFS.find(d => d.id === st.diff) || DIFFS[0];
    const bossFor = stage => { const b = BOSSES[(stage - 1) % BOSSES.length], loop = Math.floor((stage - 1) / BOSSES.length) + 1; return Object.assign({}, b, { stage, loop, maxHp: Math.round(b.hp * (1 + (stage - 1) * .16) * diff().hp) }); };
    const qSeconds = () => Math.max(8, Math.round(diff().seconds * Math.max(.7, 1 - .05 * (g.stage - 1))));
    const sfx = (f, d) => { if (st.sound) beep(f, d); };
    function lobby() {
      clearInterval(timer); g = null; const b = bossFor(st.stage), fought = num(S.get('boss_battles_count', 0)), miss = Object.keys(reviewMap()).length;
      body.innerHTML = `<section class="bt-arena bt-lobby" style="--boss:${b.color}"><div class="bt-lobby-boss"><span class="bt-boss-ico is-idle" aria-hidden="true">${b.icon}</span><div><p class="kicker">Stage ${b.stage} · loop ${b.loop}</p><h2>${esc(b.name)}</h2><p>${esc(b.title)}</p><span class="bt-pill">${b.maxHp} HP · ${esc(diff().label)}</span></div></div><button type="button" class="btn bt-fight" data-bt="fight">Fight ${ARROW}</button></section>
        <div class="bt-boss-grid bt-gap">
          <section class="panel bt-pad"><h3 class="bt-h3">Choose your boss</h3><div class="bt-bosses">${BOSSES.map((x, i) => { const s = i + 1 + (b.loop - 1) * BOSSES.length; return `<button type="button" data-bt="boss" data-v="${s}" aria-pressed="${(st.stage - 1) % BOSSES.length === i}" style="--boss:${x.color}"><span aria-hidden="true">${x.icon}</span><b>${esc(x.name)}</b><small>Stage ${s}</small></button>`; }).join('')}</div></section>
          <section class="panel bt-pad"><h3 class="bt-h3">Difficulty</h3><div class="bt-diffs">${DIFFS.map(d => `<button type="button" data-bt="diff" data-v="${d.id}" aria-pressed="${st.diff === d.id}" style="--d:${d.color}"><b>${d.label}</b><small>${esc(d.badge)} · ${d.seconds}s a question</small><span>${esc(d.desc)}</span></button>`).join('')}</div>
            <h3 class="bt-h3 bt-gap">Questions from</h3><div class="hm-row">${['all', ...SECS].map(n => `<button type="button" class="chip${(n === 'all' ? !st.units.length : st.units.includes(n)) ? ' is-on' : ''}" data-bt="unit" data-v="${n}">${n === 'all' ? 'All sections' : 'Section ' + n}</button>`).join('')}</div>
            <div class="hm-row bt-gap"><button type="button" class="chip" data-bt="sound" aria-pressed="${st.sound}">${st.sound ? 'Sound on' : 'Sound off'}</button></div></section></div>
        <section class="panel bt-pad bt-gap"><h3 class="bt-h3">How it works</h3><ul class="bt-ul"><li>Answer a question to strike the boss. Each correct answer in a row adds 20% damage, up to triple.</li><li>A wrong answer, or the clock running out, lets the boss hit back for 40 HP. Three correct answers earn an extra life.</li><li>+3 GIS Points for each new question you get right, and +15 for each stage you clear for the first time.</li><li>Every miss is saved to <a href="#tool/review">Review</a> so you can practise it.</li></ul><p class="hm-note">${plural(fought, 'battle')} fought · ${plural(miss, 'mistake')} waiting in Review · ◎ ${balance().toLocaleString('en-GB')} GIS Points</p></section>`;
    }
    function loadPool() {
      const my = ++tok, units = st.units.length ? st.units : SECS, first = units[Math.floor(Math.random() * units.length)];
      pool = []; seen = new Set();
      return mcqSection(first).then(a => { if (my !== tok) return; pool = shuffle(mFilter(a)); units.filter(u => u !== first).forEach(u => mcqSection(u).then(x => { if (my === tok) pool = pool.concat(shuffle(mFilter(x))); }).catch(() => { })); });
    }
    function fight() {
      S.set('boss_stage', st.stage); S.set('boss_difficulty', st.diff); S.set('boss_battles_count', num(S.get('boss_battles_count', 0)) + 1);
      body.innerHTML = '<div class="bt-empty panel"><p>The boss is waking up… loading the question bank.</p><span class="bt-spin" aria-hidden="true"></span></div>';
      loadPool().then(() => { if (!alive()) return; const b = bossFor(st.stage); g = { stage: st.stage, boss: b, bossHp: b.maxHp, hp: 100, lives: 1, tokens: 0, streak: 0, best: 0, score: 0, right: 0, asked: 0, q: null, fb: null, misses: [], state: 'q' }; sfx(220, .3); ask(); }).catch(err => { if (alive()) body.innerHTML = `<div class="bt-empty panel"><p>The question bank did not load: ${esc(err.message)}</p><button type="button" class="chip" data-bt="lobby">Back</button></div>`; });
    }
    function nextQ() { let q = pool.find(x => !seen.has(x.id)); if (!q) { seen = new Set(); q = pool[Math.floor(Math.random() * pool.length)]; } seen.add(q.id); return q; }
    function ask() { g.q = nextQ(); g.fb = null; g.state = 'q'; g.secs = qSeconds(); g.t0 = Date.now(); g.asked++; drawQ(); clearInterval(timer); timer = setInterval(() => { if (!alive() || !g || g.state !== 'q') { clearInterval(timer); return; } const l = g.secs - Math.floor((Date.now() - g.t0) / 1000); const bar = body.querySelector('[data-bt-tb]'), tx = body.querySelector('[data-bt-tt]'); if (bar) { bar.style.width = Math.max(0, l / g.secs * 100) + '%'; bar.className = 'bt-tbar-i' + (l <= 5 ? ' is-red' : l <= g.secs / 2 ? ' is-amber' : ''); } if (tx) tx.textContent = Math.max(0, l) + 's'; if (l <= 5 && l > 0) sfx(900, .04); if (l <= 0) { clearInterval(timer); resolve(null); } }, 250); }
    function float(text, who, cls) { const a = body.querySelector(who === 'boss' ? '.bt-b-boss' : '.bt-b-you'); if (!a) return; const f = document.createElement('span'); f.className = 'bt-float ' + (cls || ''); f.textContent = text; a.appendChild(f); setTimeout(() => f.remove(), 1300); }
    function anim(sel, cls) { const n = body.querySelector(sel); if (!n) return; n.classList.remove(cls); void n.offsetWidth; n.classList.add(cls); }
    function resolve(k) {
      if (!g || g.state !== 'q') return; clearInterval(timer); const q = g.q, ok = k === q.correctOption; g.state = 'fb'; g.sel = k;
      if (ok) {
        g.streak++; g.best = Math.max(g.best, g.streak); g.right++; const mult = 1 + Math.min(g.streak, 10) * .2, dmg = Math.round(55 * mult); g.bossHp = Math.max(0, g.bossHp - dmg); g.tokens++; let life = false; if (g.tokens >= 3) { g.tokens = 0; g.lives++; life = true; }
        g.score += Math.round(300 * mult); const claim = 'boss-question:' + q.id, pts = claimed(claim) ? 0 : 3; if (pts) earn(pts, 'Boss Battle answer', claim);
        bossHit(q.id); recordCorrect(q.id); mRecord(q.id, true); if (window.BizMcq) window.BizMcq.record({ correct: true, source: 'boss', qid: q.id }); else { bumpCompleted(); bumpCorrect(); bumpAccuracy(true); }
        g.fb = { ok: true, text: `You dealt ${dmg} damage${g.streak >= 3 ? ' (critical streak!)' : ''}. ${pts ? '+' + pts + ' GIS Points. ' : ''}${life ? 'You earned an extra life. ' : ''}` };
        drawQ(); anim('.bt-b-boss .bt-boss-ico', 'is-hit'); anim('.bt-shot-you', 'is-fly'); float('-' + dmg, 'boss', g.streak >= 3 ? 'is-crit' : ''); if (g.streak >= 3) float('CRITICAL ×' + mult.toFixed(1), 'boss', 'is-label'); sfx(g.streak >= 3 ? 1320 : 880, .12);
      } else {
        g.streak = 0; const dmg = 40; g.hp = Math.max(0, g.hp - dmg); reviewMiss(q, st.diff); bossMiss(q, st.diff); if (window.BizMcq) window.BizMcq.record({ correct: false, source: 'boss', qid: q.id }); else { bumpCompleted(); bumpAccuracy(false); } g.misses.push(q);
        g.fb = { ok: false, text: `${k ? 'Incorrect.' : 'Time ran out.'} Streak reset. The boss struck back: -${dmg} HP. The answer was ${q.correctOption}: ${q.options[q.correctOption]}.` };
        drawQ(); anim('.bt-shot-boss', 'is-fly'); setTimeout(() => { anim('.bt-b-you .bt-you-ico', 'is-hit'); anim('.bt-arena', 'is-shake'); float('-' + dmg, 'you'); }, 380); sfx(180, .25);
      }
    }
    function cont() {
      if (!g || g.state !== 'fb') return;
      if (g.bossHp <= 0) return victory();
      if (g.hp <= 0) { if (g.lives > 0) { g.lives--; g.hp = 100; toast('Extra life used. Back to full HP.'); } else return gameOver(); }
      ask();
    }
    function victory() {
      g.state = 'win'; clearInterval(timer); const claim = 'boss-stage:' + g.stage, r = claimed(claim) ? 0 : 15; if (r) earn(r, 'Boss Battle stage cleared', claim);
      g.score += Math.round((600 + g.stage * 180) * diff().reward); st.stage = g.stage + 1; S.set('boss_stage', st.stage); confetti(120); sfx(660, .15); setTimeout(() => sfx(990, .25), 160);
      const n = bossFor(st.stage);
      body.innerHTML = `<section class="bt-arena bt-end is-win" style="--boss:${g.boss.color}"><span class="bt-boss-ico is-down" aria-hidden="true">${g.boss.icon}</span><p class="kicker">Stage ${g.stage} cleared</p><h2>${esc(g.boss.name)} is defeated!</h2><p>${g.right} of ${g.asked} correct · best streak ${g.best} · score ${g.score.toLocaleString('en-GB')}${r ? ` · +${r} GIS Points` : ''}</p><div class="hm-row bt-center"><button type="button" class="btn" data-bt="fight">Next: ${esc(n.name)} (stage ${n.stage}) ${ARROW}</button><button type="button" class="chip bt-chip-dark" data-bt="lobby">Back to the lobby</button></div></section>${missList()}`;
    }
    function gameOver() {
      g.state = 'over'; clearInterval(timer);
      body.innerHTML = `<section class="bt-arena bt-end" style="--boss:${g.boss.color}"><span class="bt-boss-ico is-idle" aria-hidden="true">${g.boss.icon}</span><p class="kicker">Game over · stage ${g.stage}</p><h2>${esc(g.boss.name)} wins this round</h2><p>${g.right} of ${g.asked} correct · best streak ${g.best} · the boss had ${g.bossHp} of ${g.boss.maxHp} HP left</p><div class="hm-row bt-center"><button type="button" class="btn" data-bt="fight">Try again ${ARROW}</button><button type="button" class="chip bt-chip-dark" data-bt="lobby">Back to the lobby</button></div></section>${missList()}`;
    }
    const missList = () => g.misses.length ? `<section class="panel bt-pad bt-gap"><div class="bt-row-between"><h3 class="bt-h3">Questions to learn from (${g.misses.length})</h3><a class="chip" href="#tool/review">Practise them in Review ${ARROW}</a></div><div class="bt-recs">${g.misses.map(q => `<details class="bt-rec"><summary><b>${esc(q.question)}</b></summary><p class="bt-scheme"><b>Answer:</b> ${esc(q.correctOption)}. ${esc(q.options[q.correctOption])}</p><p class="hm-note">${esc(why(q, q.correctOption))}</p></details>`).join('')}</div></section>` : '';
    function drawQ() {
      const b = g.boss, q = g.q, bp = Math.round(g.bossHp / b.maxHp * 100);
      body.innerHTML = `<section class="bt-arena bt-battle" style="--boss:${b.color}">
          <div class="bt-b-top"><span class="bt-pill">Stage ${g.stage} · ${esc(diff().label)}</span><span class="bt-pill">Score ${g.score.toLocaleString('en-GB')}</span>${g.streak > 1 ? `<span class="bt-pill bt-streak">🔥 ${g.streak} streak</span>` : ''}<button type="button" class="chip bt-chip-dark" data-bt="flee">Leave</button></div>
          <div class="bt-b-field"><div class="bt-b-you"><span class="bt-you-ico" aria-hidden="true">🧑‍🎓</span><span class="bt-shot bt-shot-you" aria-hidden="true">✏️</span><div class="bt-hp"><span>You</span><i><b style="width:${g.hp}%"></b></i><small>${g.hp} HP · ${'❤️'.repeat(Math.min(g.lives, 6)) || 'no extra lives'}</small></div></div>
          <div class="bt-b-vs" aria-hidden="true">VS</div>
          <div class="bt-b-boss"><span class="bt-boss-ico is-idle" aria-hidden="true">${b.icon}</span><span class="bt-shot bt-shot-boss" aria-hidden="true">${b.shot}</span><div class="bt-hp is-boss"><span>${esc(b.name)}</span><i><b style="width:${bp}%"></b></i><small>${g.bossHp} / ${b.maxHp} HP</small></div></div></div>
          <div class="bt-tbar"><i class="bt-tbar-i" data-bt-tb style="width:${g.state === 'q' ? 100 : 0}%"></i></div></section>
        <section class="bt-bq panel">${g.state === 'q' ? `<div class="bt-row-between"><span class="bt-q-meta">Section ${esc(q.section)} · ${esc(q.chapter)}</span><b class="bt-ttext" data-bt-tt>${g.secs}s</b></div>` : ''}${mcqCard(q, g.state === 'fb' ? (g.sel || '') : null, { act: 'hit', meta: g.state === 'q' ? ' ' : `Section ${q.section} · ${q.chapter}` })}
          ${g.state === 'fb' ? `<div class="fb ${g.fb.ok ? 'ok' : 'no'}" role="status"><b>${g.fb.ok ? 'Direct hit!' : 'Ouch.'}</b> ${esc(g.fb.text)}</div><div class="hm-row bt-center"><button type="button" class="btn small" data-bt="cont">${g.bossHp <= 0 ? 'Finish the boss' : g.hp <= 0 ? (g.lives ? 'Use an extra life' : 'See the result') : 'Next question'} ${ARROW}</button></div>` : '<p class="hm-note bt-center">Keys 1–4 or A–D answer, Enter continues.</p>'}</section>`;
      const c = body.querySelector('[data-bt="cont"]'); if (c) c.focus({ preventScroll: true });
    }
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-bt]'); if (!b || b.disabled) return; const a = b.dataset.bt;
      if (a === 'boss') { st.stage = +b.dataset.v; S.set('boss_stage', st.stage); lobby(); }
      else if (a === 'diff') { st.diff = b.dataset.v; S.set('boss_difficulty', st.diff); lobby(); }
      else if (a === 'unit') { const v = b.dataset.v; if (v === 'all') st.units = []; else st.units = st.units.includes(v) ? st.units.filter(x => x !== v) : st.units.concat(v).sort(); if (st.units.length === 6) st.units = []; S.set('boss_filters', { units: st.units, subsection: filt.subsection, focus: filt.focus }); lobby(); }
      else if (a === 'sound') { st.sound = !st.sound; S.set('boss_sound', st.sound); lobby(); }
      else if (a === 'fight') fight();
      else if (a === 'hit') resolve(b.dataset.k);
      else if (a === 'cont') cont();
      else if (a === 'lobby') lobby();
      else if (a === 'flee') { if (confirm('Leave this battle? Your progress in this fight will be lost.')) { tok++; lobby(); } }
    });
    const onKey = e => { if (!g || !body.isConnected || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) return; const k = e.key.toUpperCase(), m = { 1: 'A', 2: 'B', 3: 'C', 4: 'D' }[k] || (LETTERS.includes(k) ? k : null); if (g.state === 'q' && m && g.q.options[m] != null) { e.preventDefault(); resolve(m); } else if (g.state === 'fb' && e.key === 'Enter' && !(document.activeElement && document.activeElement.closest('button'))) { e.preventDefault(); cont(); } };
    document.addEventListener('keydown', onKey); cleanup(() => document.removeEventListener('keydown', onKey));
    lobby();
  };

  /* ================================================================ */
  /* focus — Study space (misc.js "study-space")                       */
  /* ================================================================ */
  const ROOMS = { default: { name: 'Midnight Lo-Fi', sub: 'Cosy night-time study with a violet glow', price: 0 }, greenhouse: { name: 'Emerald Greenhouse', sub: 'A calm glasshouse full of rain and leaves', price: 50 }, cyberpunk: { name: 'Cyberpunk Neon', sub: 'A night-city arcade with neon light', price: 100 } };
  const SOUNDS = [['rain', 'Gentle rain'], ['lofi', 'Café murmur'], ['fire', 'Cosy hearth'], ['nature', 'Forest air']];
  /* ambient sound, made on the device (the workspace's audio files live on another site, so they are synthesised here) */
  function ambience() {
    let ctx = null, master = null, vol = .55; const on = {};
    const noise = (c, kind) => { const n = c.sampleRate * 2, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); let b0 = 0, b1 = 0, b2 = 0, last = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (kind === 'brown') { last = (last + .02 * w) / 1.02; d[i] = last * 3.5; } else { b0 = .99886 * b0 + w * .0555179; b1 = .99332 * b1 + w * .0750759; b2 = .969 * b2 + w * .153852; d[i] = (b0 + b1 + b2) * .12; } } const s = c.createBufferSource(); s.buffer = buf; s.loop = true; return s; };
    function start(id) {
      try { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; ctx = ctx || new C(); if (ctx.state === 'suspended') ctx.resume(); if (!master) { master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination); } } catch (e) { return; }
      const g = ctx.createGain(), f = ctx.createBiquadFilter(), src = noise(ctx, id === 'fire' ? 'brown' : 'pink'), extra = [];
      if (id === 'rain') { f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = .9; }
      else if (id === 'lofi') { f.type = 'bandpass'; f.frequency.value = 480; f.Q.value = .6; g.gain.value = .8; }
      else if (id === 'fire') { f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = .7; extra.push(setInterval(() => { try { const t = ctx.currentTime, o = ctx.createBufferSource(), cg = ctx.createGain(); o.buffer = noise(ctx, 'pink').buffer; cg.gain.setValueAtTime(.35 * Math.random(), t); cg.gain.exponentialRampToValueAtTime(.001, t + .05); o.connect(cg); cg.connect(master); o.start(t); o.stop(t + .06); } catch (e) { } }, 260)); }
      else { f.type = 'highpass'; f.frequency.value = 1400; g.gain.value = .25; extra.push(setInterval(() => { if (Math.random() > .45) return; try { const t = ctx.currentTime, o = ctx.createOscillator(), cg = ctx.createGain(), f0 = 2200 + Math.random() * 1600; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 1.35, t + .12); cg.gain.setValueAtTime(.0001, t); cg.gain.exponentialRampToValueAtTime(.05, t + .02); cg.gain.exponentialRampToValueAtTime(.0001, t + .16); o.connect(cg); cg.connect(master); o.start(t); o.stop(t + .18); } catch (e) { } }, 900)); }
      src.connect(f); f.connect(g); g.connect(master); src.start(); on[id] = { src, extra };
    }
    function stop(id) { const n = on[id]; if (!n) return; try { n.src.stop(); } catch (e) { } n.extra.forEach(clearInterval); delete on[id]; }
    return { toggle(id) { on[id] ? stop(id) : start(id); }, has: id => !!on[id], any: () => Object.keys(on).length > 0, stopAll() { Object.keys(on).forEach(stop); }, volume(v) { vol = v; if (master) master.gain.value = v; }, get vol() { return vol; } };
  }
  PAGES.focus = ({ body, alive, cleanup }) => {
    const clampI = (v, lo, hi, d) => { const n = parseInt(v, 10); return isFinite(n) ? Math.max(lo, Math.min(hi, n)) : d; };
    const sessions0 = S.get('completed_focus_sessions', null);
    const st = { focus: clampI(S.get('studyFocusMins', 25), 1, 180, 25), brk: clampI(S.get('studyBreakMins', 5), 1, 60, 5), ghost: S.get('studyGhost', false) === true, streak: Math.max(0, num(S.get('studyStreak', 0))), sessions: Math.max(0, num(sessions0 == null ? S.get('studySessions', 0) : sessions0)), mode: 'focus', running: false, left: 0, deadline: 0, elapsed: 0, unlocked: ['default'], room: 'default' };
    S.arr('study_themes').forEach(id => { if (ROOMS[id] && !st.unlocked.includes(id)) st.unlocked.push(id); }); const sa = S.get('study_active_theme', 'default'); if (ROOMS[sa] && st.unlocked.includes(sa)) st.room = sa;
    st.left = st.focus * 60; const amb = ambience(), title0 = document.title; let timer = 0, lastTick = 0;
    cleanup(() => { clearInterval(timer); amb.stopAll(); document.title = title0; });
    const persist = () => { S.set('completed_focus_sessions', st.sessions); S.set('studySessions', st.sessions); S.set('studyFocusMins', st.focus); S.set('studyBreakMins', st.brk); S.set('studyGhost', st.ghost); S.set('studyStreak', st.streak); S.set('study_themes', st.unlocked); S.set('study_active_theme', st.room); };
    const total = () => (st.mode === 'focus' ? st.focus : st.brk) * 60;
    const R = 92, CIRC = 2 * Math.PI * R;
    function paint() { const ring = body.querySelector('[data-bt-ring]'), t = body.querySelector('[data-bt-time]'); if (ring) ring.style.strokeDashoffset = String(CIRC * (1 - st.left / total())); if (t) t.textContent = clock(st.left); if (st.running) document.title = `${clock(st.left)} · ${st.mode === 'focus' ? 'Focus' : 'Break'} · EcBiz Business`; }
    function tick() {
      if (!alive()) { clearInterval(timer); amb.stopAll(); return; } if (!st.running) return;
      const now = Date.now(), nl = Math.max(0, Math.ceil((st.deadline - now) / 1000)); if (st.mode === 'focus') st.elapsed += Math.max(0, st.left - nl); st.left = nl; paint();
      if (st.left > 0) return; st.running = false; clearInterval(timer); document.title = title0;
      if (st.mode === 'focus') { if (st.elapsed >= 15 * 60) earn(10, 'Focus session completed', 'focus:' + todayUTC()).then(ok => { if (ok) toast('+10 GIS Points for focused study!'); }); st.sessions++; st.streak++; try { dispatchEvent(new CustomEvent('ecbiz_focus_session_done', { detail: { count: st.sessions, sessions: st.sessions } })); } catch (e) { } toast(`Focus session complete! Streak: ${st.streak}.`); confetti(50); beep(660, .2); setTimeout(() => beep(880, .3), 220); st.mode = 'break'; }
      else { toast('Break finished. Ready to dive back in?'); beep(520, .25); st.mode = 'focus'; }
      st.left = total(); st.elapsed = 0; persist(); draw();
    }
    function setFocus(m) { st.focus = clampI(m, 1, 180, 25); st.running = false; st.elapsed = 0; clearInterval(timer); if (st.mode === 'focus') st.left = st.focus * 60; try { localStorage.setItem('ecbiz_used_custom_timer', 'true'); } catch (e) { } persist(); toast(`Focus session set to ${st.focus} minutes.`); draw(); }
    function draw() {
      const room = ROOMS[st.room], pct = st.left / total();
      body.innerHTML = `<section class="bt-room${st.ghost ? ' is-ghost' : ''}${st.running ? ' is-running' : ''}" data-room="${st.room}" aria-label="Study room">
          <div class="bt-room-sky" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div class="bt-room-top"><div><p class="kicker">${esc(room.name)}</p><p class="bt-room-sub">${st.running ? (st.mode === 'focus' ? `Studying · ${st.focus}-minute session · earning GIS Points` : 'Recharging…') : `Ready to ${st.mode === 'focus' ? 'focus' : 'rest'} (${st.mode === 'focus' ? st.focus : st.brk} minutes)`}</p></div><div class="bt-room-badges"><span title="Focus sessions completed">🎧 ${st.sessions}</span><span title="Session streak">🔥 ${st.streak}</span><span title="GIS Points">◎ ${balance().toLocaleString('en-GB')}</span></div></div>
          <div class="bt-room-mid"><div class="bt-ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="${R}" class="bt-ring-bg"/><circle cx="100" cy="100" r="${R}" class="bt-ring-fg" data-bt-ring style="stroke-dasharray:${CIRC};stroke-dashoffset:${CIRC * (1 - pct)}"/></svg><div><b data-bt-time role="timer">${clock(st.left)}</b><span>${st.mode === 'focus' ? 'Focus' : 'Break'}</span></div></div>
            <div class="bt-room-ctl"><div class="seg" role="group" aria-label="Mode"><button type="button" data-bt="mode" data-v="focus" class="${st.mode === 'focus' ? 'is-on' : ''}">Focus</button><button type="button" data-bt="mode" data-v="break" class="${st.mode === 'break' ? 'is-on' : ''}">Break</button></div>
              <div class="hm-row bt-center"><button type="button" class="btn" data-bt="go">${st.running ? 'Pause' : st.left < total() ? 'Resume' : 'Start'}</button><button type="button" class="chip bt-chip-dark" data-bt="reset">Reset</button><button type="button" class="chip bt-chip-dark" data-bt="ghost" aria-pressed="${st.ghost}">${st.ghost ? 'Wake up' : 'Ghost mode'}</button></div></div></div>
          <div class="bt-room-more">
            <div><h3 class="kicker">Focus length</h3><div class="hm-row">${[5, 10, 12, 13, 15, 20, 25, 45].map(m => `<button type="button" class="chip bt-chip-dark${st.focus === m ? ' is-on' : ''}" data-bt="preset" data-v="${m}">${m}m</button>`).join('')}</div><form class="bt-custom" data-bt-form><label>Custom <input type="number" min="1" max="180" value="${st.focus}" class="bt-input" aria-label="Focus minutes"></label><button type="submit" class="chip bt-chip-dark">Set</button><label>Break <input type="number" min="1" max="60" value="${st.brk}" class="bt-input" data-bt-brk aria-label="Break minutes"></label></form></div>
            <div><h3 class="kicker">Ambient sound</h3><div class="hm-row">${SOUNDS.map(([id, l]) => `<button type="button" class="chip bt-chip-dark${amb.has(id) ? ' is-on' : ''}" data-bt="snd" data-v="${id}" aria-pressed="${amb.has(id)}">${l}</button>`).join('')}</div><label class="bt-vol">Volume <input type="range" min="0" max="1" step="0.05" value="${amb.vol}" data-bt-vol></label></div>
            <div><h3 class="kicker">Rooms</h3><div class="bt-rooms">${Object.keys(ROOMS).map(id => { const r = ROOMS[id], own = st.unlocked.includes(id); return `<button type="button" data-bt="room" data-v="${id}" data-room="${id}" aria-pressed="${st.room === id}"><b>${esc(r.name)}</b><small>${esc(r.sub)}</small><span>${st.room === id ? 'In use' : own ? 'Use this room' : `Unlock · ${r.price} GIS Points`}</span></button>`; }).join('')}</div></div></div>
        </section>
        <p class="hm-note bt-gap">Sessions of 15 minutes or more earn +10 GIS Points once a day. The timer keeps running while this page is open; leaving the page pauses your session. Ghost mode hides everything but the clock; tap the room to wake it.</p>
        <div class="hm-row"><a class="chip" href="#tool/drill">MCQ drill</a><a class="chip" href="#flashcards">Flashcards</a><a class="chip" href="#practice">Exam practice</a><a class="chip" href="#tool/achievements">Achievements</a></div>`;
    }
    function buy(id) { const r = ROOMS[id], f = FP(); if (!f || !f.transaction) { toast('GIS Points are not available here.'); return; } if (balance() < r.price) { toast(`You need ${r.price} GIS Points to unlock ${r.name}.`); return; } if (!confirm(`Unlock ${r.name} for ${r.price} GIS Points?`)) return; f.transaction('Business', w => w.adjust(-r.price, 'Study Space theme: ' + r.name)).then(ok => { if (!ok) { toast('That did not go through.'); return; } st.unlocked.push(id); st.room = id; persist(); toast(`${r.name} unlocked.`); if (alive()) draw(); }).catch(() => toast('That did not go through.')); }
    body.addEventListener('click', e => {
      const room = e.target.closest('.bt-room'); if (st.ghost && room && !e.target.closest('[data-bt="go"]')) { st.ghost = false; persist(); draw(); return; }
      const b = e.target.closest('[data-bt]'); if (!b) return; const a = b.dataset.bt;
      if (a === 'go') { if (st.running) { st.running = false; clearInterval(timer); document.title = title0; } else { st.running = true; st.deadline = Date.now() + st.left * 1000; clearInterval(timer); timer = setInterval(tick, 500); beep(600, .08); } draw(); }
      else if (a === 'reset') { st.running = false; clearInterval(timer); st.elapsed = 0; st.left = total(); document.title = title0; draw(); }
      else if (a === 'mode') { st.running = false; clearInterval(timer); st.mode = b.dataset.v; st.elapsed = 0; st.left = total(); document.title = title0; draw(); }
      else if (a === 'ghost') { st.ghost = !st.ghost; persist(); draw(); }
      else if (a === 'preset') setFocus(+b.dataset.v);
      else if (a === 'snd') { amb.toggle(b.dataset.v); draw(); }
      else if (a === 'room') { const id = b.dataset.v; if (st.unlocked.includes(id)) { st.room = id; persist(); draw(); } else buy(id); }
    });
    body.addEventListener('submit', e => { if (!e.target.matches('[data-bt-form]')) return; e.preventDefault(); const v = e.target.querySelector('input'); setFocus(v.value); });
    body.addEventListener('change', e => { if (e.target.matches('[data-bt-brk]')) { st.brk = clampI(e.target.value, 1, 60, 5); if (st.mode === 'break' && !st.running) st.left = total(); persist(); draw(); } });
    body.addEventListener('input', e => { if (e.target.matches('[data-bt-vol]')) amb.volume(+e.target.value); });
    draw();
  };

  window.BizMcq = BizMcq;
  window.BizTools = { list, render, nav: { crumbs, jump, navHtml }, tour: TOUR };
})();
