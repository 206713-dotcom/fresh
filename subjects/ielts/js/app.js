/* Fresh IELTS: shell, router and views. Same format as Quilio Chemistry: stage, topic, lesson.
   Lessons are text in src/*.txt (format at the top of js/parse.js); data/tree.json is the lesson list (build.mjs).
   Saved in this browser only: ielts.done (finished lessons), ielts.last (the last lesson opened), ielts.cards (flashcards),
   ielts.target (the band calculator), and ielts.results, which the Test Room writes (js/shared.js). */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRESH_HOME = '../../', TESTS = '../ielts-test/index.html';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start'), SH = window.IELTSShared, KW = window.IELTSKw, ART = window.IELTSArt;   // ART: the drawings (js/art.js), styled by look.css
  let IDX = null, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], files = {}, CUR = null, cleanups = [];
  const done = new Set(store.get('ielts.done', []));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const hue = S => `--hue:var(--${S.id})`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const SPEAK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/></svg>';
  const earn = (n, label, key) => { try { if (window.FreshPoints) void window.FreshPoints.earn('IELTS', n, label, key); } catch (e) { } };

  /* ---------- speech: the device's own English voice (a British one first), for the example lines ---------- */
  const Say = {
    voice() { if (!window.speechSynthesis) return null; const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); return vs.find(v => /en-GB/i.test(v.lang) && v.localService) || vs.find(v => /en-GB/i.test(v.lang)) || vs.find(v => v.localService) || vs[0] || null; },
    say(text) { if (!window.speechSynthesis) return false; const v = this.voice(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text).replace(/\*\*/g, '')); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; u.rate = .95; speechSynthesis.speak(u); return true; },
    // the lines of a recording: the second speaker gets another voice, or a lower pitch when the device has only one
    lines(list) { if (!window.speechSynthesis) return; const a = this.voice(), vs = speechSynthesis.getVoices().filter(v => /^en[-_](GB|US|AU|IE)/i.test(v.lang) && v !== a), b = vs.find(v => a && v.lang === a.lang) || vs[0] || null; speechSynthesis.cancel();
      list.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t), v = i % 2 ? b || a : a; if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; u.rate = .92; if (i % 2 && !b) u.pitch = .8; speechSynthesis.speak(u); }); }
  };
  if (window.speechSynthesis) speechSynthesis.getVoices();
  const sayBtn = text => window.speechSynthesis ? `<button type="button" class="say" data-say="${esc(text)}" aria-label="Listen" title="Listen">${SPEAK}</button>` : '';
  document.addEventListener('click', e => { const b = e.target.closest('[data-say],[data-lines]'); if (b) { if (b.dataset.lines) Say.lines(JSON.parse(b.dataset.lines)); else Say.say(b.dataset.say); } });
  // "You hear: "…" "…"" in a Listening lesson: only the words of the recording are spoken, and "Listen first" can hide them
  const HEAR = /(You hear[^:"“]*:?\s*)((?:"[^"]+"\s*)+)/, heardIn = s => { const m = HEAR.exec(s); return m ? m[2].match(/"[^"]+"/g).map(x => plain(x.slice(1, -1))) : null; };
  const hearText = s => { const m = HEAR.exec(s); return m ? inline(s.slice(0, m.index) + m[1]) + `<span class="heard">${inline(m[2].trim())}</span> ` + inline(s.slice(m.index + m[0].length)) : inline(s); };
  const hearBtn = list => window.speechSynthesis ? `<button type="button" class="say" data-lines="${esc(JSON.stringify(list))}" aria-label="Hear the recording" title="Hear the recording">${SPEAK}</button>` : '';
  const showBtn = '<button type="button" class="chip show-w" data-act="words">Show the words</button>';

  /* ---------- text ---------- */
  function inline(s) {
    if (!s) return '';
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
  }
  const plain = s => String(s || '').replace(/\*\*/g, '');
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'Examiner', note: 'Note', analogy: 'Picture it' };
  function table(rows) {
    const head = rows[0], body = rows.slice(1), rh = head[0] === '';
    return `<div class="tb-wrap"><table class="${rh ? 'rowhead' : ''}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<${rh && i === 0 ? 'th' : 'td'}>${inline(c)}</${rh && i === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  // "!def term | meaning" → { term, mean }
  const word = d => ({ term: d[1], mean: d[2] });
  function blocks(B) {
    let h = '', sec = 0;
    for (const b of B) {
      switch (b[0]) {
        case 'h2': sec++; h += `<h2 id="sec-${sec}" data-secno="${sec}"><i>${sec}</i><span>${inline(b[1])}</span></h2>`; break;
        case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'tb': h += table(b[1]); break;
        case 'fig': { const f = (window.IELTS_FIGS || {})[b[1]]; if (f) h += `<div class="lesson-fig">${f.plan ? IELTSDraw.plan(f.plan) : IELTSDraw.chart(f)}</div>`; break; }
        case 'ex': { const hd = heardIn(b[1]); if (hd) { h += `<div class="ex hearable">${hearBtn(hd)}<div><p class="ex-t">${hearText(b[1])}</p>${b[2] ? `<p class="ex-n">${inline([b[2], b[3]].filter(Boolean).join(' | '))}</p>` : ''}${showBtn}</div></div>`; break; } }
        h += `<div class="ex">${sayBtn(b[1])}<div><p class="ex-t">${inline(b[1])}</p>${b[2] ? `<p class="ex-n">${inline([b[2], b[3]].filter(Boolean).join(' | '))}</p>` : ''}</div></div>`; break;
        case 'def': h += `<div class="call def"><span class="lbl">Term</span><b class="term">${esc(b[1])}</b> ${inline(b[2])}</div>`; break;
        default: h += `<div class="call ${b[0]}"><span class="lbl">${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
      }
    }
    return h;
  }

  /* ---------- data ---------- */
  const texts = {}, parts = {};
  const fileText = f => texts[f] || (texts[f] = fetch(f).then(r => { if (!r.ok) { console.warn('IELTS: missing', f, r.status); return ''; } return r.text(); }).catch(e => { console.warn('IELTS: failed', f, e); delete texts[f]; return ''; }));
  function apply(S, G) {
    S.all.forEach(L => { const g = G[L.id]; if (!g || L.applied) return; L.applied = true; L.secs = g.b.filter(b => b[0] === 'h2').map(b => b[1]); L.defs = g.b.filter(b => b[0] === 'def').map(word);
      L.secs.forEach(x => SEARCH.push({ L, t: x, k: 1, hay: plain(x).toLowerCase() })); L.defs.forEach(d => SEARCH.push({ L, t: `${d.term}: ${plain(d.mean)}`, k: 2, hay: `${d.term} ${d.mean}`.toLowerCase() })); });
  }
  function stageData(S) {
    return files[S.id] || (files[S.id] = Promise.all(S.files.map(fileText)).then(ts => { const G = {}; ts.forEach(t => Guide.parseGuides(t, G)); apply(S, G); return G; }).catch(e => { delete files[S.id]; throw e; }));
  }
  function lectData(L) {
    const S = L.stage; if (files[S.id] || !L.f) return stageData(S);
    const key = S.id + ':' + L.f.join(',');
    return parts[key] || (parts[key] = Promise.all(L.f.map(i => fileText(S.files[i]))).then(ts => { const G = {}; ts.forEach(t => Guide.parseGuides(t, G)); apply(S, G); return G; }));
  }
  const allData = () => Promise.all(IDX.stages.map(stageData));
  const here = h => decodeURIComponent(location.hash.slice(1)) === h;
  const stageDone = S => S.all.filter(l => done.has(l.id)).length;
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  // every term once (the first lesson that defines it)
  const allWords = () => { const seen = new Set(); return ALL.flatMap(L => (L.defs || []).map(d => ({ ...d, L }))).filter(w => { const k = w.term.toLowerCase(); return !seen.has(k) && seen.add(k); }); };

  /* ---------- start screen: the band calculator ---------- */
  const SK = [['L', 'Listening'], ['R', 'Reading'], ['W', 'Writing'], ['S', 'Speaking']];
  let bandBuilt = false;
  function bandPaint() {
    const t = store.get('ielts.target', { L: 6.5, R: 6.5, W: 6, S: 6.5 }), fmt = b => (b % 1 ? b.toFixed(1) : String(b));
    if (!bandBuilt) {
      bandBuilt = true;
      $('#bandRows').innerHTML = SK.map(([k, name]) => `<label class="band-row"><span>${ART.mark(k)}${name}</span><input type="range" min="4" max="9" step="0.5" value="${t[k]}" data-band="${k}" aria-label="${name} band"><b data-bandv="${k}"></b></label>`).join('');
      $('#bandRows').addEventListener('input', e => { const i = e.target.closest('[data-band]'); if (!i) return; const cur = store.get('ielts.target', { L: 6.5, R: 6.5, W: 6, S: 6.5 }); cur[i.dataset.band] = +i.value; store.set('ielts.target', cur); bandPaint(); });
    }
    SK.forEach(([k]) => { $(`[data-bandv="${k}"]`).textContent = fmt(t[k]); });
    const all = SH.overall(SK.map(([k]) => t[k])), scene = $('#scene');
    $('#bandOverall').textContent = fmt(all);
    if (scene.firstChild) ART.moveTo(scene, all); else scene.innerHTML = ART.climb({ band: all, view: '0 -6 1280 590' });   // the student stands on the step of the overall band
    $('#bandNote').innerHTML = `Band ${fmt(t.L)} in Listening is about <b>${SH.need('L', t.L)}</b> right out of 40. Band ${fmt(t.R)} in Reading is about <b>${SH.need('R', t.R)}</b> out of 40.`;
  }
  function startShow() { startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0; bandPaint(); homeMore(); }
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; }
  function paint() {
    $('#stagePick').innerHTML = IDX.stages.slice(0, 4).map(S => `<a href="#${S.hash}" style="${hue(S)}">${ART.mark(S.id)}<span><b>${S.label}</b><i>${S.years}</i></span></a>`).join('');
    $('#tabs').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}">${ART.mark(S.id)}${S.label}</a>`).join('');
  }

  /* ---------- what to study next: from the last practice test (the Test Room saves it) ---------- */
  const fmtBand = b => (typeof b === 'number' ? (b % 1 ? b.toFixed(1) : String(b)) : 'not taken');
  function studyNext(limit) {
    const r = SH.results()[0];
    if (!r) return `<div class="hm-card panel study-next"><header><p class="kicker">What to study next</p><h2>Take a practice test first.</h2></header><p class="hm-note">Sit a full test, or just one section, in the Test Room. Your answers are marked, you get a band for each skill, and the lessons to study next appear here.</p><div class="hm-row"><a class="btn small" href="${TESTS}">Open the Test Room ${ARROW}</a></div></div>`;
    const list = (r.study || []).filter(s => BY[s.id]).slice(0, limit || 5), b = r.bands || {};
    return `<div class="hm-card panel study-next"><header><p class="kicker">What to study next · from ${esc(r.title || 'your last test')}</p><h2>${r.overall != null ? `Overall band ${fmtBand(r.overall)}.` : 'Your last test.'}</h2></header>
      <div class="band-chips">${SK.filter(([k]) => b[k] != null).map(([k, name]) => `<span style="--hue:var(--${ART.key(k)})">${ART.mark(k)}${name}<b>${fmtBand(b[k])}</b></span>`).join('')}</div>
      ${list.length ? `<ol class="study-list">${list.map(s => { const L = BY[s.id]; return `<li style="${hue(L.stage)}"><a class="panel${done.has(L.id) ? ' is-done' : ''}" href="#${L.id}"><b>${L.stage.label} ${L.code}</b><span>${esc(L.title)}</span><small>${esc(s.why || '')}</small></a></li>`; }).join('')}</ol>` : '<p class="hm-note">Nothing stood out as weak in that test. Try the other test, or raise your target.</p>'}
      <div class="hm-row"><a class="chip" href="${TESTS}#result/${encodeURIComponent(r.id)}">See the full result</a><a class="chip" href="${TESTS}">Take another test</a></div></div>`;
  }

  /* ---------- home, under the hero ---------- */
  let homeBuilt = false, hmQ = null;
  async function hmQuestion() {
    const box = $('#hmQ'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a question…</p>';
    const last = BY[store.get('ielts.last', '')], S = (last && last.stage) || IDX.stages[Math.random() * IDX.stages.length | 0];
    try {
      const G = await stageData(S), pool = S.all.filter(l => G[l.id] && G[l.id].c.length), L = pool[Math.random() * pool.length | 0], rec = G[L.id], q = rec.c[Math.random() * rec.c.length | 0];
      hmQ = { L, q };
      box.innerHTML = `<p class="hm-q-from" style="${hue(S)}">${S.label} ${L.code} · ${esc(L.title)}</p><p class="hm-q-text">${inline(q.q)}</p><div class="opts">${q.o.map((o, k) => `<button type="button" data-hmo="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; }
  }
  function homeMore() {
    const host = $('#homeMore'); if (!IDX) return;
    if (homeBuilt) { homeProgress(); return; }
    homeBuilt = true;
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0), nQ = ALL.reduce((a, l) => a + l.q, 0), nW = ALL.reduce((a, l) => a + l.nd, 0);
    host.innerHTML = `
      <section class="hm-strip" aria-label="The site in numbers">${[[ALL.length, 'lessons'], [nT, 'topics'], [nS, 'ideas explained'], [nW, 'terms to know'], [nQ, 'questions, marked here'], [4, 'skills, one band each']].map(f => `<div><b>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</section>
      <section class="hm-sec hm-two">
        <div id="hmStudy"></div>
        <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button></div></div>
      </section>
      <section class="hm-sec"><header><p class="kicker">The test</p><h2>Four skills, one band each.</h2><p>IELTS Academic has four parts. Each gets a band from 0 to 9, and the overall band is their average.</p></header>
        <div class="hm-stages" id="hmStages"></div></section>
      <section class="hm-sec"><header><p class="kicker">Inside every lesson</p><h2>How a lesson works.</h2></header>
        <ol class="hm-how">${[['First look', 'The whole lesson in a few sentences, before any detail.'], ['Notes', 'A method for the question type, worked through on real-style examples.'], ['Useful language', 'Phrases and patterns to use, and the mistakes to avoid.'], ['What earns the marks', 'What the examiner rewards, with a mode that hides it so you can test yourself.'], ['Check yourself', 'Original questions, marked here on your device.']].map((x, i) => `<li style="--i:${i}"><b>${i + 1}</b><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol></section>
      <section class="hm-sec"><div id="hmResume"></div>
        <a class="hm-go" href="${TESTS}">${ART.room()}<div class="hm-go-in"><span class="kicker">Test Room</span><h2>Sit a full practice test.</h2><span class="hm-note">Listening, Reading, Writing and Speaking with the real timings. Listening and Reading are marked against the answer key. Writing and Speaking get an estimated band for each criterion, worked out on your own device, with suggestions.</span><span class="btn small">Open the Test Room ${ARROW}</span></div></a></section>
      <footer class="hm-foot"><a href="#ielts">All lessons</a><a href="${TESTS}">Test Room</a><a href="#glossary">Glossary</a><a href="#flashcards">Flashcards</a><a href="#about">About this site</a><a href="${FRESH_HOME}">Fresh home</a></footer>`;
    host.addEventListener('click', e => {
      if (e.target.closest('[data-hm]')) { hmQuestion(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) {
        const q = hmQ.q, pick = +o.dataset.hmo, ok = pick === q.a, fb = $('#hmQ .fb');
        $$('#hmQ .opts button').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)} <a href="#${hmQ.L.id}">Read the lesson ${ARROW}</a>`;
      }
    });
    hmQuestion(); homeProgress();
  }
  function homeProgress() {
    $('#hmStudy').innerHTML = studyNext(4);
    const last = BY[store.get('ielts.last', '')];
    $('#hmResume').innerHTML = last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : '';
    $('#hmStages').innerHTML = IDX.stages.map(S => { const d = stageDone(S); return `<a class="hm-stage panel" href="#${S.hash}" style="${hue(S)}"><span class="hm-art">${ART.skill(S.id)}</span><b>${S.label}</b><span>${S.years} · ${esc(S.spec)}</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><small>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lesson')} · ${d} done</small></a>`; }).join('');
  }

  /* ---------- views ---------- */
  function crumbs(ps) { return `<nav class="crumbs" aria-label="Breadcrumb">${ps.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  // the coloured band at the top of a page: where you are, the title, and a drawing
  const band = o => `<header class="band${o.cls ? ' ' + o.cls : ''}"${o.S ? ` style="${hue(o.S)}"` : ''}><div class="band-in"><div class="band-copy">${o.crumbs ? crumbs(o.crumbs) : ''}${o.top || ''}<h1>${o.h1}</h1>${o.p ? `<p>${o.p}</p>` : ''}${o.more || ''}</div><div class="band-art">${o.art || ''}</div></div></header>`;
  const fan = () => `<span class="fan">${IDX.stages.map((S, i) => `<i style="${hue(S)};--k:${i}">${ART.mark(S.id)}</i>`).join('')}</span>`;

  function vAbout() {
    document.title = 'About · IELTS | Fresh';
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0);
    view.innerHTML = `${band({ crumbs: [['#ielts', 'IELTS'], ['', 'About']], h1: 'About IELTS on Fresh', p: 'Lessons for IELTS Academic: the four skills, question type by question type, and the vocabulary and grammar that the Writing and Speaking bands depend on. It is built in the same format as Quilio Chemistry: parts, numbered topics and lessons. The Test Room beside it has full practice tests.', art: fan() })}<div class="page">
      <div class="facts" style="margin-bottom:26px">${[[IDX.stages.length, 'parts'], [nT, 'topics'], [ALL.length, 'lessons'], [nS, 'ideas explained']].map(f => `<div class="fact panel"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
      <div class="prose">
        <h2>How it is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}</strong></a> (${s.years}): ${esc(s.sub)}. ${plural(s.topics.length, 'topic')}, ${plural(s.all.length, 'lesson')}.</li>`).join('')}</ul>
        <h2>Honest notes</h2>
        <ul><li>This is IELTS Academic, the test universities ask for. General Training has a different Reading paper and a letter in Writing Task 1.</li><li>Every text, question and model answer is original, written for Fresh in the style of the test. Nothing is taken from real IELTS papers or published practice books.</li><li>Fresh is not connected with the organisations that run IELTS. The band tables here are approximate, and a band from the Test Room is an estimate, not an examiner's score.</li><li>The short written questions in Check yourself are marked by looking for key words, so always compare yours with the model answer.</li><li>The listen buttons use your device's own English voice. Nothing is recorded or sent.</li><li>Your ticks for finished lessons, your flashcards and your test results stay in this browser only.</li></ul>
      </div></div>`;
  }

  // the pages beside the lessons, each with its sign (the same as in the bar)
  const sign = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const TOOLS = [
    ['#start', sign('<path d="M4 20v-4h4v-4h4V8h4V4h4v16z"/>'), 'listen', 'IELTS home', 'The band calculator, what to study next and a question, on one page.'],
    [TESTS, sign('<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 3h5"/>'), 'read', 'Test Room', 'Full practice tests with the real timings, marked, with a band for each skill.'],
    ['#glossary', sign('<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M9 9h6M9 13h4"/>'), 'write', 'Glossary', 'Every IELTS term from every lesson, in one searchable list.'],
    ['#flashcards', sign('<rect x="3.5" y="6.5" width="13" height="13" rx="2"/><path d="M7.5 4.5h11a2 2 0 0 1 2 2v11"/>'), 'speak', 'Flashcards', 'See the term, say what it means, flip. The ones you miss come back sooner.'],
    ['#about', sign('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.6v.1"/>'), 'lang', 'About', 'What the site follows, and what it does not do.']
  ];
  function vHome() {
    document.title = 'IELTS | Fresh';
    const last = BY[store.get('ielts.last', '')];
    view.innerHTML = `${band({ cls: 'is-home', h1: `${IDX.stages.length} parts, one straight path.`, p: 'Pick a part, then a topic, then a lesson. Or sit a practice test and let it tell you where to start.', art: ART.climb({ band: 9, plain: true, view: '190 14 1090 446' }) })}<div class="page">
      ${last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : ''}
      <div class="board" style="--n:${IDX.stages.length}">${IDX.stages.map(S => { const d = stageDone(S); return `<section class="col panel" style="${hue(S)}" aria-label="${S.label}">
        <a class="col-art" href="#${S.hash}" tabindex="-1" aria-hidden="true">${ART.skill(S.id)}</a><div class="col-head"><h2><a href="#${S.hash}">${S.label}</a></h2><p>${S.years} · ${esc(S.spec)}</p></div>
        <div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div>
        <div class="col-stat"><span>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lesson')}</span><span>${d} done</span></div>
        <ol>${S.topics.map(T => `<li><a href="#${T.hash}"><b>${T.n}</b><span>${esc(T.title)}</span><i>${T.lectures.length}</i></a></li>`).join('')}</ol></section>`; }).join('')}</div>
      <div class="study-home">${studyNext(5)}</div>
      <div class="toolrow">${TOOLS.map(([href, ico, k, name, text]) => `<a class="toolcard panel" href="${href}" style="--hue:var(--${k})"><i class="tc-ico">${ico}</i><b>${name}</b><span>${text}</span></a>`).join('')}</div>
    </div>`;
  }

  const lectRow = l => `<li><a href="#${l.id}" class="${done.has(l.id) ? 'is-done' : ''}"><span class="row-art">${ART.lesson(l.id, l.stage.id)}</span><span class="tick">${TICK}</span><b>${l.code}</b><span>${esc(l.title)}</span><i>${l.mins} min</i></a></li>`;
  function vStage(S) {
    document.title = `${S.label} · IELTS | Fresh`;
    const d = stageDone(S);
    view.innerHTML = `${band({ S, cls: 'is-stage', crumbs: [['#ielts', 'IELTS'], ['', S.label]], top: `<p class="kicker">${S.years} · ${esc(S.spec)}</p>`, h1: S.label, p: `${esc(S.sub)}. ${esc(S.source)}`, art: ART.skill(S.id), more: `
        <div class="stage-meta"><span>${d} of ${S.all.length} lessons done</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><span>${plural(S.topics.length, 'topic')} · ${S.all.reduce((a, l) => a + l.ns, 0)} ideas · ${S.all.reduce((a, l) => a + l.q, 0)} questions</span></div>` })}<div class="page" style="${hue(S)}">
      ${S.topics.map(T => `<section class="topic"><div class="topic-no"><b>${T.n}</b></div><div class="topic-main"><h2><a href="#${T.hash}">${esc(T.title)}</a><small>${plural(T.lectures.length, 'lesson')}</small></h2><ol class="lect-list n${T.lectures.length}">${T.lectures.map(lectRow).join('')}</ol></div></section>`).join('')}
    </div>`;
  }

  function vTopic(T) {
    const S = T.stage, i = S.topics.indexOf(T), prev = S.topics[i - 1], next = S.topics[i + 1];
    document.title = `${T.title} · IELTS | Fresh`;
    view.innerHTML = `${band({ S, crumbs: [['#ielts', 'IELTS'], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]], top: `<p class="kicker">${S.label} · Topic ${T.n}</p>`, h1: esc(T.title), p: `${plural(T.lectures.length, 'lesson')} and ${T.lectures.reduce((a, l) => a + l.ns, 0)} ideas. Work through them in order.`, art: ART.skill(S.id) })}<div class="page" style="${hue(S)}">
      <div class="cards n${T.lectures.length}">${T.lectures.map(l => `<a class="lcard panel" href="#${l.id}"><span class="lcard-art">${ART.lesson(l.id, S.id)}</span><div class="lcard-top"><b>${l.code}</b>${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : ''}</div><h3>${esc(l.title)}</h3><p>${esc(l.blurb)}</p><ul data-secs="${l.id}">${(l.secs || []).map(x => `<li>${inline(x)}</li>`).join('')}</ul><div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.nd, 'term')}</span><span>${plural(l.q, 'question')}</span></div></a>`).join('')}</div>
      <nav class="lect-nav" aria-label="Topics">${prev ? `<a href="#${prev.hash}"><small>Previous topic</small><b>${prev.n} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next topic</small><b>${next.n} · ${esc(next.title)}</b></a>` : '<span></span>'}</nav>
    </div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && l.secs && !ul.children.length) ul.innerHTML = l.secs.map(x => `<li>${inline(x)}</li>`).join(''); }); }).catch(() => { });
  }

  function quizHtml(rec) {
    let h = '';
    const ask = q => { const hd = heardIn(q.q); return hd ? `<p>${hearText(q.q)}</p>${hearBtn(hd)}` : `<p>${inline(q.q)}</p>`; }, cls = q => heardIn(q.q) ? 'q hearable' : 'q';
    rec.c.forEach((q, i) => { h += `<div class="${cls(q)}" data-k="c" data-i="${i}"><div class="q-top">${ask(q)}<i>1 mark</i></div><div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`; });
    rec.q.forEach((q, i) => { h += `<div class="${cls(q)}" data-k="q" data-i="${i}"><div class="q-top">${ask(q)}<i>${plural(q.k, 'mark')}</i></div><textarea id="qq-${i}" aria-label="Your answer" placeholder="Write your answer, then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">Show mark scheme</button></div><div class="fb" hidden></div></div>`; });
    return h;
  }

  async function vLecture(L) {
    const S = L.stage, T = L.topic, k = S.all.indexOf(L), prev = S.all[k - 1], next = S.all[k + 1]; store.set('ielts.last', L.id); CUR = null;
    document.title = `${L.title} · IELTS | Fresh`;
    const side = `<aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>${S.label} · Topic ${T.n}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Topic ${T.n} overview</a><a href="#${S.hash}" style="grid-template-columns:1fr">All ${S.label} topics</a><a href="${TESTS}" style="grid-template-columns:1fr">Test Room</a></div></aside>`;
    view.innerHTML = `${band({ S, cls: 'is-lesson', crumbs: [['#ielts', 'IELTS'], ['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]], h1: esc(L.title), art: ART.lesson(L.id, S.id), more: `<div class="lect-tags"><span class="tag">${ART.mark(S.id)}${S.label} ${L.code}</span><span>${L.mins} min read</span><span>${plural(L.ns, 'idea')}</span><span>${plural(L.nd, 'term')}</span><span>${plural(L.q, 'question')}</span></div>` })}
      <div class="lecture" style="${hue(S)}">${side}<article class="sheet">
      <header class="lect-head"><div class="first-look" id="firstLook"><span class="lbl">First look</span>Loading the lesson…</div></header><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel" id="tocBox"><h4>In this lesson</h4></div></aside></div>`;
    let rec;
    try { rec = (await lectData(L))[L.id]; } catch (e) { rec = null; }
    if (!here(L.id)) return;
    if (!rec) { $('#firstLook').innerHTML = '<span class="lbl">Could not load</span>This lesson did not load. Check your connection and <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec };
    $('#tocBox').innerHTML = '<h4>In this lesson</h4>' + L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${inline(x)}</span></a>`).join('') + (L.q ? `<a href="#${L.id}" data-jump="quizBlock"><span>Check yourself</span></a>` : '');
    $('#firstLook').innerHTML = `<span class="lbl">First look</span>${inline(rec.s)}`;
    const isDone = done.has(L.id);
    $('#lectBody').innerHTML = `
      <div class="sec-chips" role="group" aria-label="Jump to an idea">${L.secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(plain(s))}</button>`).join('')}</div>
      ${window.speechSynthesis && (rec.b.some(b => b[0] === 'ex' && heardIn(b[1])) || rec.c.concat(rec.q).some(q => heardIn(q.q))) ? `<div class="hear-bar panel"><span><b>Practise by listening</b><small>Hide the words of every recording in this lesson. Press the speaker, work out the answer, then show the words.</small></span><button type="button" class="chip" data-act="hear" aria-pressed="false">Hide the words</button></div>` : ''}
      <div class="notes">${blocks(rec.b)}</div>
      ${rec.f.length ? `<section class="block"><h2>Useful language</h2><div class="formulas">${rec.f.map(f => `<div><span class="pat">${inline(f[0])}</span><span>${inline(f[1])}</span></div>`).join('')}</div></section>` : ''}
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block"><h2>What earns the marks <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">Say or write an answer to the left side, then check. The highlighted words are the ones that score.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd>${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${L.q ? `<section class="block" id="quizBlock"><h2>Check yourself</h2><p class="sub">Original questions in the style of the test, marked here on your device.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      <a class="try-test panel" href="${TESTS}">${ART.skill(S.id)}<span><b>Try it under test conditions</b><small>The Test Room has full ${S.id === 'lang' ? 'Writing and Speaking' : S.label} sections with the real timings, marked for you.</small></span>${ARROW}</a>
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it, worked through the examples, tried the questions?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${prev.code} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${next.code} · ${esc(next.title)}</b></a>` : `<a href="#${S.hash}"><small>End of ${S.label}</small><b>Back to all topics</b></a>`}</nav>`;
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
    }
  }

  /* ---------- glossary: every term on the site ---------- */
  function vGloss() {
    document.title = 'Glossary · IELTS | Fresh';
    view.innerHTML = `${band({ crumbs: [['#ielts', 'IELTS'], ['', 'Glossary']], h1: 'Every term, in one list.', p: 'The words IELTS teachers and examiners use, each from the lesson that explains it.', art: fan() })}<div class="page">
      <div class="filterbar"><input id="gq" type="search" placeholder="Filter: skim, overview, collocation…" aria-label="Filter the glossary"><a class="chip" href="#flashcards">Practise as flashcards</a></div>
      <div class="voc-list" id="glist"><p class="def-wait">Loading the terms…</p></div></div>`;
    allData().then(() => {
      if (!here('glossary')) return;
      const W = allWords().sort((a, b) => a.term.localeCompare(b.term));
      const draw = () => { const f = $('#gq').value.trim().toLowerCase(), out = W.filter(w => !f || (w.term + ' ' + w.mean).toLowerCase().includes(f));
        $('#glist').innerHTML = out.length ? out.map(w => `<div class="voc-item panel" style="${hue(w.L.stage)}">${ART.mark(w.L.stage.id)}<b>${esc(w.term)}</b><span class="en">${inline(w.mean)}</span><a href="#${w.L.id}">${w.L.stage.label} ${w.L.code}</a></div>`).join('') : '<p class="def-wait">No term matches.</p>'; };
      $('#gq').addEventListener('input', draw); draw();
    }).catch(() => { $('#glist').innerHTML = '<p class="def-wait">The terms did not load. Check your connection.</p>'; });
  }

  /* ---------- flashcards: term first; the ones you miss come back sooner ---------- */
  function vCards() {
    document.title = 'Flashcards · IELTS | Fresh';
    view.innerHTML = `${band({ crumbs: [['#ielts', 'IELTS'], ['', 'Flashcards']], h1: 'Say what it means, then flip.', p: 'Terms from every lesson. A card you miss comes back after a few others; one you know waits longer.', art: fan() })}<div class="page">
      <div class="fc-opts"><select id="fcStage" aria-label="Which part"><option value="">All parts</option>${IDX.stages.map(S => `<option value="${S.id}">${S.label}</option>`).join('')}</select></div>
      <div id="fcHost"><p class="def-wait">Loading the cards…</p></div></div>`;
    allData().then(() => {
      if (!here('flashcards')) return;
      const box = store.get('ielts.cards', {}), host = $('#fcHost');
      let deck = [], cur = null, seen = 0;
      const fill = () => { const s = $('#fcStage').value; deck = allWords().filter(w => !s || w.L.stage.id === s).sort((a, b) => (box[a.term] || 0) - (box[b.term] || 0) || Math.random() - .5); seen = 0; next(); };
      const next = () => { cur = deck.shift(); if (!cur) { host.innerHTML = '<div class="panel fc"><div class="fc-face"><p class="fc-en">That is every card in this set.</p><button type="button" class="btn small" data-fc="again">Go again</button></div></div>'; return; } draw(false); };
      const draw = open => { host.innerHTML = `<div class="panel fc${open ? ' is-open' : ''}" style="${hue(cur.L.stage)}" data-fc="flip" tabindex="0" role="button" aria-label="Flip the card"><div class="fc-face"><span class="fc-mark">${ART.mark(cur.L.stage.id)}</span>${open ? `<p class="fc-en2">${esc(cur.term)}</p><p class="fc-en">${inline(cur.mean)}</p><a href="#${cur.L.id}">${cur.L.stage.label} ${cur.L.code} · ${esc(cur.L.title)}</a>` : `<p class="fc-term">${esc(cur.term)}</p><p class="fc-en2">Tap to see what it means</p>`}</div></div>
        ${open ? '<div class="fc-row"><button type="button" class="btn small ghost" data-fc="miss">Again</button><button type="button" class="btn small" data-fc="got">Got it</button></div>' : ''}<p class="fc-stat">${seen} done · ${deck.length + 1} left</p>`; };
      host.addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (!b) return; const a = b.dataset.fc;
        if (a === 'flip') draw(true); else if (a === 'again') fill();
        else { if (a === 'got') { box[cur.term] = (box[cur.term] || 0) + 1; earn(1, 'Flashcard known', 'card:' + cur.term); } else { box[cur.term] = 0; deck.splice(Math.min(3, deck.length), 0, cur); } store.set('ielts.cards', box); seen++; next(); } });
      host.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-fc="flip"]')) { e.preventDefault(); draw(true); } });
      $('#fcStage').addEventListener('change', fill); fill();
    }).catch(() => { $('#fcHost').innerHTML = '<p class="def-wait">The cards did not load. Check your connection.</p>'; });
  }

  /* ---------- marking the Check yourself questions ---------- */
  function onQuiz(e) {
    const qEl = e.target.closest('.q'); if (!qEl || !CUR) return false; const kind = qEl.dataset.k, i = +qEl.dataset.i, fb = $('.fb', qEl), rec = CUR.rec;
    const o = e.target.closest('[data-o]'), act = e.target.closest('[data-act]');
    const key = 'practice:' + CUR.L.id + ':' + kind + ':' + i;
    if (kind === 'c' && o) {
      const q = rec.c[i], pick = +o.dataset.o, ok = pick === q.a;
      if (ok) earn(3, 'Correct quiz answer', key);
      $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)}`; return true;
    }
    if (kind === 'q' && act) {
      const q = rec.q[i], txt = $('textarea', qEl).value.trim(), model = `<p style="margin-top:8px"><b>Model answer.</b> ${inline(q.a)}</p>`;
      if (act.dataset.act === 'model' || !txt) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>Mark scheme${q.p.length > q.k ? `: any ${q.k} from` : ''}</b><ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>${model}`; return true; }
      const t = KW.norm(txt), hits = q.p.map(p => KW.hit(t, p[1])), score = Math.min(q.k, hits.filter(Boolean).length);
      if (score > 0) earn(10, 'Written practice marked', key);
      fb.hidden = false; fb.className = 'fb ' + (score === q.k ? 'ok' : score ? '' : 'no'); fb.innerHTML = `<b>${score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}<ul class="pts">${q.p.map((p, k) => `<li class="${hits[k] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul>${model}<p style="margin-top:6px;color:var(--ink-3);font-size:14px">Marked by looking for key words, so check your answer against the model as well.</p>`;
      return true;
    }
    return false;
  }

  startEl.addEventListener('click', e => { const j = e.target.closest('[data-jump]'); if (!j) return; e.preventDefault(); const t = document.getElementById(j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });

  /* ---------- clicks inside the view ---------- */
  view.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]');
    if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (onQuiz(e)) return;
    const act = e.target.closest('[data-act]'); if (!act) { const dd = e.target.closest('.ms.is-test dd'); if (dd) dd.classList.add('is-open'); return; }
    if (act.dataset.act === 'retry') { e.preventDefault(); route(); }
    if (act.dataset.act === 'hear') { const sh = act.closest('.sheet'), on = sh.classList.toggle('hear-only'); $$('.hearable.is-shown', sh).forEach(x => x.classList.remove('is-shown')); act.setAttribute('aria-pressed', on); act.textContent = on ? 'Show all the words' : 'Hide the words'; }
    if (act.dataset.act === 'words') act.closest('.hearable').classList.add('is-shown');
    if (act.dataset.act === 'test') { const ms = $('.ms', view), on = !ms.classList.contains('is-test'); ms.classList.toggle('is-test', on); $$('dd', ms).forEach(d => d.classList.remove('is-open')); act.textContent = on ? 'Show all answers' : 'Test yourself'; act.setAttribute('aria-pressed', on); act.classList.toggle('is-on', on); }
    if (act.dataset.act === 'done' && CUR) {
      const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('ielts.done', [...done]); const on = done.has(id);
      if (on) earn(10, 'Lesson completed', 'lecture:' + id);
      act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, worked through the examples, tried the questions?';
      $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); });
    }
  });

  /* ---------- router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); if (window.speechSynthesis) speechSynthesis.cancel(); document.title = 'IELTS | Fresh';
    if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } }
    if (!h || h === 'start' || h === 'enter') return startShow();
    startHide(); let st = null;
    if (h === 'ielts') vHome(); else if (h === 'about') vAbout(); else if (h === 'glossary') vGloss(); else if (h === 'flashcards') vCards();
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h]); st = BY[h].stage.hash; } else vHome();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + st));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', h === a.dataset.tool));
    window.scrollTo(0, 0);
  }

  /* ---------- search ---------- */
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() {
    const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch();
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12);
    resEl.hidden = false;
    resEl.innerHTML = out.length ? out.map((x, i) => `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${x.L.stage.label} ${x.L.code}</b><span>${esc(plain(x.t))}${x.k ? `<em>${x.k === 2 ? 'term' : 'idea'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “headings”, “overview” or “Part 2”.</div>';
  }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=4'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { startEl.hidden = true; view.hidden = false; view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lesson list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    paint(); window.addEventListener('hashchange', route); route();
    window.dispatchEvent(new Event('fresh-science-ready'));   // hides Fresh's loading screen
    const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
    setTimeout(() => idle(() => IDX.stages.reduce((p, S) => p.then(() => new Promise(ok => idle(ok))).then(() => stageData(S)).catch(() => { }), Promise.resolve())), 4000);
  }
  boot();
})();
