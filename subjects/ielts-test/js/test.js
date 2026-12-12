/* Fresh IELTS Test Room: the page. Tests are data (data/t1.js, t2.js); marking is js/score.js.
   #home            the tests, a test in progress, past results
   #run             the section being sat (Listening, Reading, Writing or Speaking), kept in "ielts.run" so a reload resumes
   #result/<id>     bands, what to study next (links into ../ielts), and every answer reviewed
   Listening is read aloud once by the device's own English voices (speechSynthesis); a device with no voice shows the script.
   Speaking answers are typed, or spoken through the browser's speech-to-text when the student chooses it.
   Writing and Speaking are marked on the device: counted measures always, and the AI marker (../../fresh-marker.js) when it is
   downloaded. Results are saved in this browser only ("ielts.results", shared with the lesson site). */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SH = window.IELTSShared, SC = window.IELTSScore, TESTS = window.IELTS_TESTS || [], LET = SC.LET;
  const LESSONS = '../ielts/index.html';
  const view = $('#view'), clockEl = $('#clock'), whereEl = $('#where');
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }, del(k) { try { localStorage.removeItem(k); } catch (e) { } } };
  const NAME = { L: 'Listening', R: 'Reading', W: 'Writing', S: 'Speaking' };
  const MINS = { L: 32, R: 60, W: 60, S: 14 };
  const fmtBand = b => (typeof b === 'number' ? (b % 1 ? b.toFixed(1) : String(b)) : '–');
  const mmss = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const testOf = id => TESTS.find(t => t.id === id);
  const para = s => String(s || '').split(/\n\s*\n/).map(p => `<p>${esc(p.trim())}</p>`).join('');
  const earn = (n, label, key) => { try { if (window.FreshPoints) void window.FreshPoints.earn('IELTS', n, label, key); } catch (e) { } };
  let RUN = store.get('ielts.run', null), tick = 0, cleanup = [];
  const saveRun = () => store.set('ielts.run', RUN);
  const stopAll = () => { clearInterval(tick); tick = 0; cleanup.forEach(f => { try { f(); } catch (e) { } }); cleanup = []; Voice.stop(); clockEl.hidden = true; };

  /* ================= the device's English voices ================= */
  const Voice = {
    list() { return window.speechSynthesis ? speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)) : []; },
    has() { return this.list().length > 0; },
    // one voice for each speaker: a woman's and a man's where the device has both; otherwise a small change of pitch tells them apart.
    // The clearest voices come first: natural-sounding ones, then British, then the other main accents, then voices kept on the device.
    // Joke and robot voices (Apple's Fred, Zarvox, Bells and the like) and eSpeak are left out unless the device has nothing else.
    cast(voices) {
      const BAD = /\b(fred|albert|bad news|good news|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|junior|ralph|kathy|princess|deranged|hysterical|pipe organ|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b|espeak|compact/i;
      const rank = v => (/natural|neural|premium|enhanced|siri/i.test(v.name) ? 8 : 0) + (/en[-_]GB/i.test(v.lang) ? 4 : /en[-_](US|AU|IE|NZ|CA)/i.test(v.lang) ? 2 : 0) + (v.localService ? 1 : 0);
      const all = this.list(), good = all.filter(v => !BAD.test(v.name)), vs = (good.length ? good : all).sort((a, b) => rank(b) - rank(a));
      const F = /female|samantha|karen|moira|tessa|fiona|victoria|susan|zira|hazel|libby|sonia|serena|kate|martha|maisie|allison|ava|catherine|stephanie|jenny|aria|emma|michelle/i, M = /\bmale|daniel|alex|tom\b|oliver|george|david|ryan|arthur|thomas|james|mark|gordon|aaron|rishi|guy|brian|andrew|christopher|eric|william/i;
      const fem = vs.filter(v => F.test(v.name)), mal = vs.filter(v => !F.test(v.name) && M.test(v.name)), used = { f: 0, m: 0 }, out = {};
      Object.entries(voices).forEach(([k, d]) => { const g = d.v === 'm' ? 'm' : 'f', pool = g === 'm' ? mal : fem, i = used[g]++;
        out[k] = { voice: pool[i % (pool.length || 1)] || vs[0] || null, pitch: (pool.length ? 1 : g === 'm' ? 0.9 : 1.1) + (pool.length > i ? 0 : (i % 2 ? -0.08 : 0.08) * (i ? 1 : 0)) }; });
      return out;
    },
    timer: 0, live: false,
    stop() { this.live = false; clearTimeout(this.timer); if (window.speechSynthesis) speechSynthesis.cancel(); },
    // lines: [{ s (speaker key), t }]. Long turns are said a sentence or two at a time (long utterances are cut off on some devices).
    play(lines, voices, o) {
      this.stop(); o = o || {};
      if (!this.has()) { if (o.fail) o.fail(); return; }
      const cast = this.cast(voices), q = [];
      lines.forEach((ln, i) => { const bits = String(ln.t).match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [ln.t]; let cur = '';
        bits.forEach(b => { if ((cur + b).length > 190 && cur) { q.push({ s: ln.s, t: cur, i }); cur = b; } else cur += b; }); if (cur.trim()) q.push({ s: ln.s, t: cur, i }); });
      let k = 0; this.live = true; const self = this;
      const next = () => {
        clearTimeout(self.timer); if (!self.live) return;
        if (k >= q.length) { self.live = false; if (o.end) o.end(); return; }
        const prev = k ? q[k - 1] : null, it = q[k++], c = cast[it.s] || {}, u = new SpeechSynthesisUtterance(it.t.trim().replace(/\b[A-Z](?:-[A-Z])+\b/g, m => m.split('-').join(', ')));   // a spelt-out name is said a letter at a time
        if (c.voice) { u.voice = c.voice; u.lang = c.voice.lang; } else u.lang = 'en-GB';
        u.pitch = c.pitch || 1; u.rate = o.rate || 0.88; u.volume = 1;
        let gone = false; const go = () => { if (gone) return; gone = true; next(); };
        u.onend = go; u.onerror = e => { if (e && (e.error === 'interrupted' || e.error === 'canceled')) return; go(); };
        self.timer = setTimeout(go, it.t.length * 120 + 6000);   // a device that never says "finished" must not stall the test
        if (o.line) o.line(it.i, k / q.length);
        // a short breath when the speaker changes, so turns do not run into each other
        if (prev && prev.s !== it.s) { clearTimeout(self.timer); self.timer = setTimeout(() => { if (!self.live) return; self.timer = setTimeout(go, it.t.length * 120 + 6000); speechSynthesis.speak(u); }, 450); }
        else speechSynthesis.speak(u);
      };
      next();
    },
    say(text, v) { this.play([{ s: 'A', t: text }], { A: { v: v || 'f' } }, {}); }
  };
  if (window.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { const b = $('#noVoice'); if (b && Voice.has()) b.hidden = true; }; }

  /* ================= the AI marker (on the device, optional) ================= */
  const FM = () => window.FreshMarker || null;
  let aiMounted = false;
  function aiMount() { if (aiMounted || !FM()) return; aiMounted = true; try { FM().mount({ subject: 'IELTS', ctx: 8192, fallback: 'by measures that can be counted (length, paragraphs, linking words, range)', without: 'Your Writing and Speaking still get a quick estimate and suggestions from measures that can be counted.' }); } catch (e) { } }
  const aiBlocked = () => { try { return !FM() || FM().gate().state().phase === 'blocked'; } catch (e) { return true; } };
  const aiSaved = () => { try { return !!FM() && FM().gate().ready(); } catch (e) { return false; } };
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('The AI marker took too long.')), ms))]);
  async function aiTask(task, o) {
    const req = SC.aiPrompt(task, o);
    const text = await withTimeout(FM().chat(req.messages, { json: req.json, max_tokens: req.max_tokens }), 240000);
    return SC.aiRead(task, text);
  }

  /* ================= home ================= */
  function vHome() {
    stopAll(); document.title = 'IELTS Test Room | Fresh'; whereEl.textContent = '';
    aiMount();
    const res = SH.results(), run = RUN && testOf(RUN.test) ? RUN : null;
    view.innerHTML = `<div class="tr-page">
      <header class="tr-hero"><p class="kicker">IELTS Academic · practice tests</p><h1>Sit the test. See your band. Know what to study.</h1>
        <p>Full original practice tests with the real timings. Listening and Reading are marked against the answer key. Writing and Speaking get an estimated band for each criterion, with suggestions. Then the Test Room points you to the lessons to study next.</p></header>
      ${run ? `<section class="tr-card tr-resume"><div><p class="kicker">In progress</p><b>${esc(testOf(run.test).title)} · ${run.mode === 'full' ? 'Full test' : NAME[run.mode]}</b><span>You are in ${NAME[run.secs[run.at]]}${run.phase === 'live' && run.secs[run.at] !== 'S' ? ', ' + mmss(run.left) + ' left' : ''}.</span></div><div class="tr-row"><button class="btn" data-act="resume">Resume</button><button class="btn ghost" data-act="discard">Discard</button></div></section>` : ''}
      <section class="tr-tests">${TESTS.map(T => { const last = res.find(r => r.test === T.id && r.mode === 'full');
        return `<article class="tr-card tr-test"><header><p class="kicker">Academic</p><h2>${esc(T.title)}</h2>${last ? `<span class="tr-pill">Last full test: band ${fmtBand(last.overall)}</span>` : ''}</header>
          <p class="tr-topics">${esc(T.reading.passages.map(p => p.title).join(' · '))}</p>
          <button class="btn" data-start="${T.id}" data-mode="full">Sit the full test <small>about 2 h 45 min</small></button>
          <div class="tr-secs">${['L', 'R', 'W', 'S'].map(s => `<button class="chip" data-start="${T.id}" data-mode="${s}"><b>${NAME[s]}</b><small>${s === 'S' ? '11 to 14 min' : s === 'L' ? 'about 30 min' : '60 min'}</small></button>`).join('')}</div></article>`; }).join('')}</section>
      <section class="tr-card"><h2>Your results</h2>${res.length ? `<ul class="tr-results">${res.map(r => `<li><a href="#result/${encodeURIComponent(r.id)}"><b>${esc(r.title)}</b><span>${new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span><span class="tr-bands">${['L', 'R', 'W', 'S'].filter(k => r.bands[k] != null).map(k => `${k} ${fmtBand(r.bands[k])}`).join(' · ')}</span>${r.overall != null ? `<i>Overall ${fmtBand(r.overall)}</i>` : ''}</a></li>`).join('')}</ul>` : '<p class="muted">No tests taken yet. Results stay in this browser only.</p>'}</section>
      <section class="tr-card tr-how"><h2>How it is marked</h2>
        <ul><li><b>Listening and Reading</b>: one mark for each right answer out of 40, spelt correctly and inside the word limit, then converted to a band with the usual table (approximate: the real table moves a little from test to test).</li>
        <li><b>Writing and Speaking</b>: a band for each criterion. Measures that can be counted (length, paragraphs, an overview, linking words, range) always apply. With the AI marker downloaded, an AI on your own device also reads your answer against the band descriptors and writes comments. Nothing you write leaves this device.</li>
        <li><b>Speaking</b> is answered by typing, or by speaking if you choose the microphone. Pronunciation cannot be judged here, so the Speaking band rests on the other three criteria.</li>
        <li>These bands are <b>estimates</b> for practice, not an examiner's score. The tests are original, written for Fresh; Fresh is not connected with the organisations that run IELTS.</li></ul>
        <div id="aiBox"></div></section>
      <p class="tr-foot"><a href="${LESSONS}#ielts">IELTS lessons</a> · <a href="../../">Fresh home</a></p></div>`;
    aiBox();
  }
  function aiBox() {
    const box = $('#aiBox'); if (!box) return;
    if (aiBlocked()) { box.innerHTML = '<p class="muted">The AI marker cannot run on this device (it needs a laptop or desktop browser with WebGPU). Writing and Speaking get the quick estimate here.</p>'; return; }
    const paint = () => { box.innerHTML = aiSaved() ? '<p class="ok-line">The AI marker is on this device. Writing and Speaking will be marked by it.</p>' : '<p>The AI marker is not on this device yet. It is a one-time download of about 2.3 GB, shared with the other Fresh subjects. Without it you still get the quick estimate.</p><button class="btn ghost small" data-act="ai-get">Download the AI marker</button>'; };
    paint(); try { cleanup.push(FM().on(() => { if ($('#aiBox')) paint(); })); FM().check().then(paint, () => { }); } catch (e) { }
  }

  /* ================= starting, moving between sections ================= */
  function start(testId, mode) {
    const secs = mode === 'full' ? ['L', 'R', 'W', 'S'] : [mode];
    RUN = { id: testId + '-' + mode + '-' + Date.now().toString(36), test: testId, mode, secs, at: 0, phase: 'intro', left: MINS[secs[0]] * 60, ans: { L: {}, R: {}, W: { t1: '', t2: '' }, S: {} }, part: 0, heard: {}, read: {}, step: 0, started: Date.now() };
    saveRun(); location.hash = '#run'; route();
  }
  function nextSection() {
    stopAll(); RUN.at++; RUN.part = 0; RUN.step = 0;
    if (RUN.at >= RUN.secs.length) return finish();
    RUN.phase = 'intro'; RUN.left = MINS[RUN.secs[RUN.at]] * 60; saveRun(); vRun();
  }
  const INTRO = {
    L: ['Listening', 'About 30 minutes · 4 parts · 40 questions', ['Each recording is played <b>once only</b>, as in the real test. It is read by your device\'s own English voices.', 'Read the questions for a part before you press Play. Answer as you listen.', 'Spelling counts, and so does the word limit in each instruction.', 'Use headphones or a quiet room, and check the sound first.']],
    R: ['Reading', '60 minutes · 3 passages · 40 questions', ['Spend about 20 minutes on each passage. No extra time is given at the end.', 'Answers must be spelt correctly and stay inside the word limit.', 'When the time runs out the section ends by itself.']],
    W: ['Writing', '60 minutes · 2 tasks', ['Task 1: at least 150 words, about 20 minutes. Describe the chart.', 'Task 2: at least 250 words, about 40 minutes. It counts twice as much as Task 1.', 'When the time runs out the section ends by itself.']],
    S: ['Speaking', '11 to 14 minutes · 3 parts', ['The examiner\'s questions appear one at a time and are read aloud.', 'Answer by typing what you would say. Or choose the microphone and speak: your browser turns your speech into text.', 'Part 2 gives you one minute to prepare, then up to two minutes to talk.']]
  };
  function vRun() {
    stopAll(); if (!RUN || !testOf(RUN.test)) { location.hash = '#home'; return vHome(); }
    const T = testOf(RUN.test), sk = RUN.secs[RUN.at];
    document.title = `${NAME[sk]} · ${T.title} | Fresh`;
    whereEl.textContent = `${T.title} · ${NAME[sk]}${RUN.secs.length > 1 ? ` (${RUN.at + 1} of ${RUN.secs.length})` : ''}`;
    if (RUN.phase === 'intro') {
      const I = INTRO[sk];
      view.innerHTML = `<div class="tr-page tr-narrow"><section class="tr-card tr-intro"><p class="kicker">${esc(T.title)}${RUN.secs.length > 1 ? ` · section ${RUN.at + 1} of ${RUN.secs.length}` : ''}</p><h1>${I[0]}</h1><p class="tr-sub">${I[1]}</p><ul>${I[2].map(x => `<li>${x}</li>`).join('')}</ul>
        ${sk === 'L' || sk === 'S' ? `<p class="tr-row"><button class="btn ghost small" data-act="sound">Check the sound</button><span class="muted" id="noVoice" ${Voice.has() ? 'hidden' : ''}>No English voice found on this device${sk === 'L' ? ': you will be able to read each script instead.' : '.'}</span></p>` : ''}
        <div class="tr-row"><button class="btn" data-act="begin">Start ${I[0]}</button><a class="btn ghost" href="#home">Not now</a></div></section></div>`;
      return;
    }
    ({ L: vListening, R: vReading, W: vWriting, S: vSpeaking })[sk](T);
  }
  // the countdown of a section. auto: end the section at zero
  function clock(auto) {
    clockEl.hidden = false; const paint = () => { clockEl.textContent = mmss(RUN.left); clockEl.classList.toggle('low', RUN.left <= 300); };
    paint(); let n = 0;
    tick = setInterval(() => { if (document.hidden) return; RUN.left = Math.max(0, RUN.left - 1); paint(); if (++n % 5 === 0) saveRun(); if (RUN.left === 0) { clearInterval(tick); tick = 0; if (auto) { toast('Time is up.'); nextSection(); } else clockEl.textContent = '0:00'; } }, 1000);
  }
  function toast(msg) { let t = $('#trToast'); if (!t) { t = document.createElement('p'); t.id = 'trToast'; t.className = 'tr-toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 3200); }

  /* ================= questions (Listening and Reading share these) ================= */
  // html for one group; Q: the section's numbered questions; A: the answers so far; ro: read-only review rows by number
  function groupHtml(g, Q, A, paras) {
    const mine = Q.filter(q => q.g === g), n0 = mine[0].n, n1 = mine[mine.length - 1].n, val = n => (A[n] == null ? '' : A[n]);
    const head = `<header class="g-head"><b>Questions ${n0}${n1 > n0 ? '–' + n1 : ''}</b><p>${esc(g.instr)}</p></header>`;
    const box = (n, wide) => `<span class="gap"><i>${n}</i><input type="text" data-q="${n}" value="${esc(val(n))}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Answer ${n}"${wide ? ' class="wide"' : ''}></span>`;
    if (g.type === 'completion') {
      const rows = mine.map(q => g.variant === 'short' ? `<li><span>${esc(q.it.text)}</span> ${box(q.n, true)}</li>` : `<li>${esc(q.it.text).split('____').join(box(q.n))}</li>`).join('');
      return `<section class="grp">${head}<div class="g-body ${g.variant}">${g.title ? `<h4>${esc(g.title)}</h4>` : ''}<ul class="comp">${rows}</ul></div></section>`;
    }
    if (g.type === 'mcq') return `<section class="grp">${head}${mine.map(q => `<fieldset class="mc"><legend><i>${q.n}</i> ${esc(q.it.q)}</legend>${q.it.o.map((o, k) => `<label><input type="radio" name="q${q.n}" data-q="${q.n}" value="${k}"${String(val(q.n)) === String(k) ? ' checked' : ''}><b>${LET[k]}</b><span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}</section>`;
    if (g.type === 'multi') { const picks = (A[n0] || []).map(Number);
      return `<section class="grp">${head}<fieldset class="mc multi" data-multi="${n0}"><legend><i>${n0}–${n1}</i> ${esc(g.q)}</legend>${g.o.map((o, k) => `<label><input type="checkbox" data-mq="${n0}" value="${k}"${picks.includes(k) ? ' checked' : ''}><b>${LET[k]}</b><span>${esc(o)}</span></label>`).join('')}</fieldset></section>`; }
    if (g.type === 'match') { const opts = g.options || paras.map(k => ({ k, t: 'Paragraph ' + k }));
      return `<section class="grp">${head}${g.options ? `<div class="opt-box"><ul>${opts.map(o => `<li><b>${esc(o.k)}</b> ${esc(o.t)}</li>`).join('')}</ul></div>` : ''}<ul class="match">${mine.map(q => `<li><i>${q.n}</i><span>${esc(q.it.q)}</span><select data-q="${q.n}" aria-label="Answer ${q.n}"><option value=""></option>${opts.map(o => `<option value="${esc(o.k)}"${val(q.n) === o.k ? ' selected' : ''}>${esc(o.k)}</option>`).join('')}</select></li>`).join('')}</ul></section>`; }
    const tri = g.variant === 'ynng' ? [['Y', 'YES'], ['N', 'NO'], ['NG', 'NOT GIVEN']] : [['T', 'TRUE'], ['F', 'FALSE'], ['NG', 'NOT GIVEN']];
    return `<section class="grp">${head}<ul class="tfng">${mine.map(q => `<li><i>${q.n}</i><span>${esc(q.it.q)}</span><div class="tri" role="group" aria-label="Answer ${q.n}">${tri.map(t => `<label><input type="radio" name="q${q.n}" data-q="${q.n}" value="${t[0]}"${val(q.n) === t[0] ? ' checked' : ''}><span>${t[1]}</span></label>`).join('')}</div></li>`).join('')}</ul></section>`;
  }
  const answered = (Q, A, q) => { if (q.g.type === 'multi') { const f = Q.find(x => x.g === q.g).n; return (A[f] || []).length > q.i; } return A[q.n] != null && String(A[q.n]).trim() !== ''; };
  const palette = (Q, A, part) => `<nav class="pal" aria-label="Questions">${Q.map(q => `<button type="button" data-goq="${q.n}" class="${answered(Q, A, q) ? 'is-done' : ''}${q.part === part ? ' is-here' : ''}">${q.n}</button>`).join('')}</nav>`;
  // one listener for every answer box of a section
  function wireAnswers(sk, Q, repaint) {
    const A = RUN.ans[sk];
    const on = e => {
      const t = e.target;
      if (t.dataset.mq) { const n = +t.dataset.mq, boxes = $$(`[data-mq="${n}"]`, view), picked = boxes.filter(b => b.checked); if (picked.length > 2) { t.checked = false; toast('Choose TWO letters.'); return; } A[n] = picked.map(b => +b.value); }
      else if (t.dataset.q) { const n = +t.dataset.q; if (t.type === 'radio') { if (t.checked) A[n] = /^\d+$/.test(t.value) ? +t.value : t.value; } else A[n] = t.value; }
      else return;
      saveRun(); if (repaint) repaint();
    };
    view.addEventListener('input', on); view.addEventListener('change', on);
    cleanup.push(() => { view.removeEventListener('input', on); view.removeEventListener('change', on); });
  }
  const paintPal = (Q, sk, part) => { const p = $('.pal', view); if (p) p.outerHTML = palette(Q, RUN.ans[sk], part); };

  /* ================= Listening ================= */
  function vListening(T) {
    const Q = SC.questions(T, 'L'), parts = T.listening.parts;
    const draw = () => {
      const pi = RUN.part, P = parts[pi], heard = RUN.heard[pi], playing = RUN.playing === pi;
      view.innerHTML = `<div class="tr-page"><div class="tr-tabs" role="tablist">${parts.map((p, i) => `<button role="tab" aria-selected="${i === pi}" data-part="${i}" class="${i === pi ? 'is-on' : ''}">Part ${i + 1}${RUN.heard[i] ? ' ✓' : ''}</button>`).join('')}</div>
        <section class="tr-card player"><div><p class="kicker">Part ${pi + 1}</p><p class="ctx">${esc(P.context)}</p></div>
          <div class="tr-row">${heard ? '<span class="tr-pill">Recording finished</span>' : playing ? '<span class="tr-pill live" id="playing">Playing… answer as you listen</span>' : `<button class="btn" data-act="play">▶ Play the recording</button><span class="muted">Played once only. Read the questions first.</span>`}</div>
          <div class="bar"><i id="prog" style="width:${heard ? 100 : 0}%"></i></div>
          <div id="script" ${RUN.read[pi] ? '' : 'hidden'}>${RUN.read[pi] ? scriptHtml(P) : ''}</div></section>
        <div class="qs">${P.groups.map(g => groupHtml(g, Q, RUN.ans.L, [])).join('')}</div>
        ${palette(Q, RUN.ans.L, pi)}
        <div class="tr-row end">${pi < parts.length - 1 ? `<button class="btn" data-part="${pi + 1}">Next: Part ${pi + 2}</button>` : `<button class="btn" data-act="end-section">Finish Listening</button>`}</div></div>`;
    };
    const scriptHtml = P => `<p class="muted">This device has no English voice, so here is the script to read once. In the real test you only hear it.</p><div class="script">${P.script.map(l => `<p><b>${esc(P.voices[l.s].name)}:</b> ${esc(l.t)}</p>`).join('')}</div>`;
    draw(); clock(false); wireAnswers('L', Q, () => paintPal(Q, 'L', RUN.part));
    const click = e => {
      const b = e.target.closest('[data-part],[data-act],[data-goq]'); if (!b) return;
      if (b.dataset.goq) { const q = Q[+b.dataset.goq - 1]; if (q.part !== RUN.part) { if (RUN.playing != null) return toast('Wait for the recording to finish.'); RUN.part = q.part; saveRun(); draw(); } const el = $(`[data-q="${q.n}"],[data-mq="${Q.find(x => x.g === q.g).n}"]`, view); if (el) { el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); } return; }
      if (b.dataset.part != null) { if (RUN.playing != null) return toast('Wait for the recording to finish.'); RUN.part = +b.dataset.part; saveRun(); draw(); window.scrollTo(0, 0); return; }
      if (b.dataset.act === 'play') {
        const pi = RUN.part, P = parts[pi];
        if (!Voice.has()) { RUN.read[pi] = true; RUN.heard[pi] = true; saveRun(); draw(); return; }
        RUN.playing = pi; draw();
        Voice.play(P.script, P.voices, { line: (i, f) => { const p = $('#prog'); if (p) p.style.width = Math.round(f * 100) + '%'; },
          end: () => { RUN.heard[pi] = true; RUN.playing = null; saveRun(); if (RUN && RUN.secs[RUN.at] === 'L' && RUN.part === pi) { const keep = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.q; draw(); if (keep) { const el = $(`[data-q="${keep}"]`, view); if (el) el.focus(); } } },
          fail: () => { RUN.read[pi] = true; RUN.heard[pi] = true; RUN.playing = null; saveRun(); draw(); } });
      }
    };
    view.addEventListener('click', click); cleanup.push(() => { view.removeEventListener('click', click); if (RUN) RUN.playing = null; });
    RUN.playing = null;
  }

  /* ================= Reading ================= */
  function vReading(T) {
    const Q = SC.questions(T, 'R'), PS = T.reading.passages;
    const draw = () => {
      const pi = RUN.part, P = PS[pi], mine = Q.filter(q => q.part === pi);
      view.innerHTML = `<div class="tr-page wide"><div class="tr-tabs" role="tablist">${PS.map((p, i) => { const qs = Q.filter(q => q.part === i); return `<button role="tab" aria-selected="${i === pi}" data-part="${i}" class="${i === pi ? 'is-on' : ''}">Passage ${i + 1} <small>${qs[0].n}–${qs[qs.length - 1].n}</small></button>`; }).join('')}</div>
        <div class="split"><article class="passage tr-card" tabindex="0" aria-label="Passage ${pi + 1}"><p class="kicker">Reading Passage ${pi + 1} · Questions ${mine[0].n}–${mine[mine.length - 1].n}</p><h2>${esc(P.title)}</h2>${P.intro ? `<p class="lede">${esc(P.intro)}</p>` : ''}${P.paras.map(p => `<p><b class="pk">${p.k}</b>${esc(p.t)}</p>`).join('')}</article>
          <div class="qs tr-card">${P.groups.map(g => groupHtml(g, Q, RUN.ans.R, P.paras.map(p => p.k))).join('')}
            <div class="tr-row end">${pi < PS.length - 1 ? `<button class="btn" data-part="${pi + 1}">Next: Passage ${pi + 2}</button>` : `<button class="btn" data-act="end-section">Finish Reading</button>`}</div></div></div>
        ${palette(Q, RUN.ans.R, pi)}</div>`;
    };
    draw(); clock(true); wireAnswers('R', Q, () => paintPal(Q, 'R', RUN.part));
    const click = e => {
      const b = e.target.closest('[data-part],[data-goq]'); if (!b) return;
      if (b.dataset.goq) { const q = Q[+b.dataset.goq - 1]; if (q.part !== RUN.part) { RUN.part = q.part; saveRun(); draw(); } const el = $(`[data-q="${q.n}"],[data-mq="${Q.find(x => x.g === q.g).n}"]`, view); if (el) { el.scrollIntoView({ block: 'center' }); el.focus({ preventScroll: true }); } return; }
      RUN.part = +b.dataset.part; saveRun(); draw(); window.scrollTo(0, 0);
    };
    view.addEventListener('click', click); cleanup.push(() => view.removeEventListener('click', click));
  }

  /* ================= Writing ================= */
  const PAL = ['#0f766e', '#c2571a', '#3b5ba9', '#8a4fb5', '#8a6a12', '#b03a5b'];
  function chart(c) {
    const cap = `<figcaption>${esc(c.title)}${c.unit ? ` <span>(${esc(c.unit)})</span>` : ''}</figcaption>`;
    if (c.type === 'table') return `<figure class="chart">${cap}<div class="tb"><table><thead><tr><th></th>${c.x.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${c.series.map(s => `<tr><th>${esc(s.name)}</th>${s.data.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div></figure>`;
    const legend = names => `<ul class="legend">${names.map((n, i) => `<li><i style="background:${PAL[i % PAL.length]}"></i>${esc(n)}</li>`).join('')}</ul>`;
    if (c.type === 'pie') {
      const pies = c.series.map(s => { const tot = s.data.reduce((a, b) => a + b, 0) || 1; let a0 = -Math.PI / 2;
        const segs = s.data.map((v, i) => { const a1 = a0 + v / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0, p = (a, r) => [(60 + r * Math.cos(a)).toFixed(2), (60 + r * Math.sin(a)).toFixed(2)].join(' '), mid = (a0 + a1) / 2;
          const out = `<path d="M60 60 L${p(a0, 54)} A54 54 0 ${big} 1 ${p(a1, 54)} Z" fill="${PAL[i % PAL.length]}" stroke="#fff" stroke-width="1"/>${v / tot > 0.06 ? `<text x="${(60 + 34 * Math.cos(mid)).toFixed(1)}" y="${(60 + 34 * Math.sin(mid) + 3).toFixed(1)}" text-anchor="middle" font-size="8" fill="#fff">${v}</text>` : ''}`; a0 = a1; return out; }).join('');
        return `<div class="pie"><svg viewBox="0 0 120 120" role="img" aria-label="${esc(s.name)}">${segs}</svg><b>${esc(s.name)}</b></div>`; }).join('');
      return `<figure class="chart">${cap}<div class="pies">${pies}</div>${legend(c.x)}</figure>`;
    }
    const W = 640, H = 340, L = 46, R = 14, Tp = 14, B = 44, all = c.series.flatMap(s => s.data), max = Math.max(...all, 1);
    const step = (() => { const raw = max / 5, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p; })(), top = Math.ceil(max / step) * step;
    const y = v => Tp + (H - Tp - B) * (1 - v / top), n = c.x.length, bw = (W - L - R) / n;
    let g = ''; for (let v = 0; v <= top + 1e-9; v += step) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="#dfe7e5"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#5b6f6d">${+v.toFixed(2)}</text>`;
    const xl = c.x.map((x, i) => `<text x="${L + bw * (i + 0.5)}" y="${H - B + 18}" text-anchor="middle" font-size="12" fill="#35585a">${esc(x)}</text>`).join('');
    let marks = '';
    if (c.type === 'bar') { const k = c.series.length, w = Math.min(34, bw * 0.8 / k); c.series.forEach((s, si) => s.data.forEach((v, i) => { const x = L + bw * (i + 0.5) - w * k / 2 + w * si; marks += `<rect x="${x.toFixed(1)}" y="${y(v).toFixed(1)}" width="${(w - 2).toFixed(1)}" height="${(H - B - y(v)).toFixed(1)}" fill="${PAL[si % PAL.length]}"><title>${esc(s.name)}, ${esc(c.x[i])}: ${v}</title></rect>`; })); }
    else c.series.forEach((s, si) => { const pts = s.data.map((v, i) => [L + bw * (i + 0.5), y(v)]); marks += `<polyline points="${pts.map(p => p.map(z => z.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${PAL[si % PAL.length]}" stroke-width="2.5"/>` + pts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${PAL[si % PAL.length]}"><title>${esc(s.name)}, ${esc(c.x[i])}: ${s.data[i]}</title></circle>`).join(''); });
    const tb = `<details class="chart-data"><summary>The figures as a table</summary><div class="tb"><table><thead><tr><th></th>${c.x.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${c.series.map(s => `<tr><th>${esc(s.name)}</th>${s.data.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
    return `<figure class="chart">${cap}<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">${g}<line x1="${L}" x2="${W - R}" y1="${H - B}" y2="${H - B}" stroke="#35585a"/>${marks}${xl}</svg>${legend(c.series.map(s => s.name))}${tb}</figure>`;
  }
  function vWriting(T) {
    const Wd = T.writing, tasks = [['t1', 'Task 1', Wd.task1, 150, 20], ['t2', 'Task 2', Wd.task2, 250, 40]];
    const draw = () => {
      const k = RUN.part ? 1 : 0, [key, name, D, min, mins] = tasks[k], txt = RUN.ans.W[key] || '';
      view.innerHTML = `<div class="tr-page wide"><div class="tr-tabs" role="tablist">${tasks.map((t, i) => `<button role="tab" aria-selected="${i === k}" data-part="${i}" class="${i === k ? 'is-on' : ''}">${t[1]} <small>${SC.WORDS(RUN.ans.W[t[0]]).length} words</small></button>`).join('')}</div>
        <div class="split"><article class="tr-card task"><p class="kicker">Writing ${name}</p><p class="muted">You should spend about ${mins} minutes on this task. Write at least ${min} words.</p>${para(D.prompt)}${k === 0 ? chart(D.chart) : ''}</article>
          <div class="tr-card write"><label for="wbox" class="sr">Your answer</label><textarea id="wbox" spellcheck="false" autocomplete="off" autocapitalize="sentences" placeholder="Write your answer here. Leave a blank line between paragraphs.">${esc(txt)}</textarea>
            <div class="tr-row"><span id="wc" class="wc"></span><span class="grow"></span>${k === 0 ? '<button class="btn" data-part="1">Next: Task 2</button>' : '<button class="btn" data-act="end-section">Finish Writing</button>'}</div></div></div></div>`;
      const box = $('#wbox'), wc = () => { const n = SC.WORDS(box.value).length; $('#wc').innerHTML = `<b>${n}</b> word${n === 1 ? '' : 's'}${n < min ? ` · ${min - n} more to reach ${min}` : ' · length reached'}`; $('#wc').classList.toggle('ok', n >= min); const tab = $('.tr-tabs .is-on small', view); if (tab) tab.textContent = n + ' words'; };
      box.addEventListener('input', () => { RUN.ans.W[key] = box.value; wc(); saveRun(); }); wc();
    };
    draw(); clock(true);
    const click = e => { const b = e.target.closest('[data-part]'); if (!b) return; RUN.part = +b.dataset.part; saveRun(); draw(); window.scrollTo(0, 0); };
    view.addEventListener('click', click); cleanup.push(() => view.removeEventListener('click', click));
  }

  /* ================= Speaking ================= */
  // the steps of the interview, in order
  function speakSteps(T) {
    const S = T.speaking, out = [];
    S.part1.forEach(set => set.qs.forEach((q, i) => out.push({ part: 1, q, lead: i === 0 ? `Let's talk about ${set.topic.toLowerCase()}.` : '' })));
    out.push({ part: 2, card: S.part2, q: S.part2.card });
    (S.part2.follow || []).forEach(q => out.push({ part: 2, q, follow: true }));
    S.part3.forEach((q, i) => out.push({ part: 3, q, lead: i === 0 ? 'Now let\'s consider some more general questions related to this.' : '' }));
    return out;
  }
  function vSpeaking(T) {
    const steps = speakSteps(T), SR = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, sub = 0;
    const stopRec = () => { if (rec) { try { rec.onend = null; rec.stop(); } catch (e) { } rec = null; } const m = $('#mic'); if (m) { m.classList.remove('live'); m.textContent = '🎙 Speak'; } };
    const draw = () => {
      clearInterval(sub); stopRec(); Voice.stop();
      const i = RUN.step, st = steps[i], long = st.part === 2 && st.card, saved = RUN.ans.S[i] || '';
      view.innerHTML = `<div class="tr-page tr-narrow"><div class="tr-tabs static">${[1, 2, 3].map(p => `<span class="${st.part === p ? 'is-on' : ''}">Part ${p}</span>`).join('')}<span class="grow"></span><span class="muted">Question ${i + 1} of ${steps.length}</span></div>
        <section class="tr-card speak"><p class="kicker">Examiner</p>${st.lead ? `<p class="lead">${esc(st.lead)}</p>` : ''}
          ${long ? `<div class="cue"><b>${esc(st.card.card)}</b><p>You should say:</p><ul>${st.card.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div><p class="muted" id="p2note">You have one minute to prepare. You can make notes. Then talk for one to two minutes.</p><div class="tr-row"><span class="tr-pill" id="p2clock">Prepare 1:00</span><button class="btn ghost small" data-act="p2go">Start talking now</button></div><textarea id="notes" class="notes" placeholder="Notes (not marked)" spellcheck="false"></textarea>` : `<p class="ask">${esc(st.q)}</p>`}
          <div class="tr-row"><button class="btn ghost small" data-act="hear">Hear the question again</button></div>
          <label for="sbox" class="kicker">Your answer</label>
          <textarea id="sbox" spellcheck="false" autocapitalize="sentences" placeholder="${long ? 'Type what you would say for up to two minutes (about 230 to 260 words).' : 'Type what you would say, in full sentences.'}"${long ? ' disabled' : ''}>${esc(saved)}</textarea>
          <div class="tr-row">${SR ? '<button class="btn ghost small" id="mic" data-act="mic">🎙 Speak</button>' : ''}<span class="muted" id="swc"></span><span class="grow"></span><button class="btn" data-act="s-next">${i < steps.length - 1 ? 'Next question' : 'Finish Speaking'}</button></div>
          <p class="muted" id="micNote" hidden>Speaking uses your browser's speech-to-text. On most browsers the sound is sent to the browser maker's service to be turned into text. Typing keeps everything on this device. <button class="chip" data-act="mic-ok">Use the microphone</button></p></section></div>`;
      const box = $('#sbox'), wc = () => { $('#swc').textContent = SC.WORDS(box.value).length + ' words'; };
      box.addEventListener('input', () => { RUN.ans.S[i] = box.value; wc(); saveRun(); }); wc();
      const ask = () => Voice.say((st.lead ? st.lead + ' ' : '') + (long ? st.card.card + ' You have one minute to prepare.' : st.q), 'f');
      ask();
      if (long) {
        let left = saved ? 0 : 60, talking = false;
        const talk = () => { talking = true; left = 120; box.disabled = false; box.focus(); $('#p2note').textContent = 'Talk now, for one to two minutes. Cover every point on the card.'; const b = $('[data-act="p2go"]'); if (b) b.remove(); };
        if (saved) talk();
        sub = setInterval(() => { if (document.hidden) return; left--; const c = $('#p2clock'); if (!c) return clearInterval(sub);
          if (!talking) { if (left <= 0) talk(); else c.textContent = 'Prepare ' + mmss(left); }
          else { c.textContent = left > 0 ? 'Talking ' + mmss(left) : 'Two minutes are up'; c.classList.toggle('live', left > 0); if (left <= 0) clearInterval(sub); } }, 1000);
        view._p2 = talk;
      }
    };
    draw(); whereEl.textContent += '';
    const click = e => {
      const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, i = RUN.step;
      if (a === 'hear') { const st = steps[i]; Voice.say(st.card ? st.card.card : st.q, 'f'); }
      else if (a === 'p2go') { if (view._p2) view._p2(); }
      else if (a === 's-next') { stopRec(); if (i < steps.length - 1) { RUN.step++; saveRun(); draw(); window.scrollTo(0, 0); } else nextSection(); }
      else if (a === 'mic' || a === 'mic-ok') {
        if (a === 'mic' && !store.get('ielts.mic.ok', false)) { $('#micNote').hidden = false; return; }
        if (a === 'mic-ok') { store.set('ielts.mic.ok', true); $('#micNote').hidden = true; }
        if (rec) return stopRec();
        const box = $('#sbox'); if (box.disabled && view._p2) view._p2();
        try { rec = new SR(); rec.lang = 'en-GB'; rec.continuous = true; rec.interimResults = false;
          rec.onresult = ev => { for (let k = ev.resultIndex; k < ev.results.length; k++) if (ev.results[k].isFinal) { const t = ev.results[k][0].transcript.trim(); if (t) box.value = (box.value ? box.value.replace(/\s*$/, ' ') : '') + t.charAt(0).toUpperCase() + t.slice(1) + '. '; } box.dispatchEvent(new Event('input')); };
          rec.onerror = ev => { toast(ev.error === 'not-allowed' ? 'The microphone is blocked for this page. Type your answer instead.' : 'Speech-to-text stopped. Type your answer, or press Speak again.'); stopRec(); };
          rec.onend = () => stopRec(); Voice.stop(); rec.start(); const m = $('#mic'); m.classList.add('live'); m.textContent = '■ Stop';
        } catch (err) { toast('Speech-to-text is not available here. Type your answer instead.'); stopRec(); }
      }
    };
    view.addEventListener('click', click); cleanup.push(() => { view.removeEventListener('click', click); clearInterval(sub); stopRec(); });
  }

  /* ================= finishing: mark, save, show ================= */
  function speakAnswers(T, ans) { return speakSteps(T).map((st, i) => ({ part: st.part, q: st.card ? st.card.card : st.q, text: (ans && ans[i]) || '' })); }
  // everything that can be worked out at once from the answers (the AI's part is added to r.ai afterwards)
  function compute(r) {
    const T = testOf(r.test), out = {}, has = k => r.secs.includes(k);
    if (has('L')) out.L = SC.markSection(T, 'L', r.ans.L);
    if (has('R')) out.R = SC.markSection(T, 'R', r.ans.R);
    if (has('W')) { const mk = (key, task, D) => { const M = SC.measure(r.ans.W[key], task, { prompt: D.prompt, labels: D.chart ? D.chart.x.concat(D.chart.series.map(x => x.name), [D.chart.title]) : [] }), ai = r.ai && r.ai[key] || null, bands = SC.blend(M, ai); return { M, ai, bands, band: SC.taskBand(bands) }; };
      out.W = { t1: mk('t1', 'w1', T.writing.task1), t2: mk('t2', 'w2', T.writing.task2) }; out.W.band = SC.writingBand(out.W.t1.band, out.W.t2.band); }
    if (has('S')) { const answers = speakAnswers(T, r.ans.S), M = SC.measure(answers.map(a => a.text).join('\n'), 's', { answers }), ai = r.ai && r.ai.s || null, bands = SC.blend(M, ai); out.S = { M, ai, bands, band: SC.taskBand(bands), answers }; }
    return out;
  }
  function summarise(r) {
    const C = compute(r); r.bands = {}; r.raw = {};
    ['L', 'R', 'W', 'S'].forEach(k => { if (C[k]) r.bands[k] = C[k].band; }); if (C.L) r.raw.L = C.L.raw; if (C.R) r.raw.R = C.R.raw;
    r.overall = r.mode === 'full' ? SH.overall(['L', 'R', 'W', 'S'].map(k => r.bands[k])) : null;
    r.study = SC.study(C); return C;
  }
  function finish() {
    stopAll(); const T = testOf(RUN.test);
    const r = { id: RUN.id, test: RUN.test, mode: RUN.mode, secs: RUN.secs, title: `${T.title} · ${RUN.mode === 'full' ? 'Full test' : NAME[RUN.mode]}`, date: Date.now(), ans: RUN.ans, read: RUN.read, ai: null };
    summarise(r); SH.saveResult(r); earn(RUN.mode === 'full' ? 60 : 20, 'Practice test finished', 'ielts-test:' + r.id);
    RUN = null; store.del('ielts.run');
    location.hash = '#result/' + encodeURIComponent(r.id);
  }
  // the AI's marking of Writing and Speaking for a saved result; redraws when done
  let aiBusy = false;
  async function aiMark(r, ask) {
    if (aiBusy || aiBlocked() || !(r.secs.includes('W') || r.secs.includes('S'))) return;
    const T = testOf(r.test), say = m => { const el = $('#aiState'); if (el) el.innerHTML = m; };
    aiBusy = true;
    try {
      if (!aiSaved()) { if (!ask) return; say('Waiting for the AI marker to download…'); await FM().download(); }
      say('<span class="spin"></span> Loading the AI marker…'); await FM().load();
      const ai = r.ai || {}, jobs = [];
      if (r.secs.includes('W')) { if (SC.WORDS(r.ans.W.t1).length >= 50) jobs.push(['t1', 'Writing Task 1', 'w1', { prompt: T.writing.task1.prompt, features: T.writing.task1.features, text: r.ans.W.t1 }]); if (SC.WORDS(r.ans.W.t2).length >= 50) jobs.push(['t2', 'Writing Task 2', 'w2', { prompt: T.writing.task2.prompt, text: r.ans.W.t2 }]); }
      if (r.secs.includes('S')) { const answers = speakAnswers(T, r.ans.S); if (SC.WORDS(answers.map(a => a.text).join(' ')).length >= 60) jobs.push(['s', 'Speaking', 's', { answers }]); }
      for (const [key, label, task, o] of jobs) { say(`<span class="spin"></span> The AI is marking ${label}… this can take a minute.`); const got = await aiTask(task, o); if (got) ai[key] = got; }
      r.ai = ai; summarise(r); SH.saveResult(r);
    } catch (e) { say('The AI marker could not finish (' + esc(e && e.message || 'unknown error') + '). The quick estimate is shown.'); aiBusy = false; return; }
    aiBusy = false; if (location.hash.startsWith('#result/' + encodeURIComponent(r.id))) vResult(r.id, true);
  }

  /* ================= the result ================= */
  let TREE = null;
  const tree = () => TREE || (TREE = fetch('../ielts/data/tree.json?v=1').then(x => x.json()).then(t => { const by = {}; t.stages.forEach(S => S.topics.forEach(Tp => Tp.lectures.forEach(L => { by[L.id] = { title: L.title, code: L.code, stage: S.label }; }))); return by; }).catch(() => ({})));
  const CRITN = task => SC.CRIT[task];
  function critHtml(task, x) {
    return `<div class="crit">${CRITN(task).map(([k, name]) => `<div><b>${fmtBand(x.bands[k])}</b><span>${name}</span></div>`).join('')}${task === 's' ? '<div class="na"><b>–</b><span>Pronunciation (cannot be judged here)</span></div>' : ''}</div>
      <p class="by">${x.ai ? 'Marked by the AI on your device, with the counted measures.' : 'Quick estimate from counted measures (no AI marking yet).'}</p>
      ${x.ai && x.ai.strengths.length ? `<h4>What you did well</h4><ul class="fb good">${x.ai.strengths.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
      ${(x.ai && x.ai.improve.length) || x.M.tips.length ? `<h4>How to improve</h4><ul class="fb">${x.M.tips.map(t => `<li>${esc(t.t)}</li>`).join('')}${x.ai ? x.ai.improve.map(s => `<li class="ai">${esc(s)}</li>`).join('') : ''}</ul>` : ''}`;
  }
  function reviewHtml(T, sk, res, r) {
    const parts = sk === 'L' ? T.listening.parts : T.reading.passages, WHY = { blank: 'not answered', limit: 'over the word limit', spelling: 'spelling', wrong: '' };
    return parts.map((P, pi) => { const rows = res.rows.filter(x => x.part === pi);
      return `<details class="rev"><summary>${sk === 'L' ? 'Part ' + (pi + 1) : 'Passage ' + (pi + 1) + ': ' + esc(P.title)} <i>${rows.filter(x => x.ok).length} / ${rows.length}</i></summary>
        <table class="revt"><thead><tr><th>No.</th><th>Your answer</th><th>Answer</th><th>Why</th></tr></thead><tbody>${rows.map(x => `<tr class="${x.ok ? 'ok' : 'no'}"><td>${x.n}</td><td>${x.ok ? '✓' : '✗'} ${esc(x.given) || '<em>blank</em>'}${!x.ok && WHY[x.why] ? ` <small>(${WHY[x.why]})</small>` : ''}</td><td>${esc(x.right)}</td><td>${esc(x.note)}</td></tr>`).join('')}</tbody></table>
        ${sk === 'L' ? `<details class="scr"><summary>Read the script${Voice.has() ? ' or hear it again' : ''}</summary>${Voice.has() ? `<p class="tr-row"><button class="btn ghost small" data-replay="${pi}">▶ Play</button><button class="btn ghost small" data-act="quiet">Stop</button></p>` : ''}<div class="script">${P.script.map(l => `<p><b>${esc(P.voices[l.s].name)}:</b> ${esc(l.t)}</p>`).join('')}</div></details>` : ''}</details>`; }).join('');
  }
  async function vResult(id, keepScroll) {
    stopAll(); aiMount();
    const r = SH.results().find(x => x.id === id), T = r && testOf(r.test);
    if (!r || !T) { view.innerHTML = '<div class="tr-page tr-narrow"><section class="tr-card"><h1>That result is not on this device</h1><p>Results are kept in the browser they were taken in.</p><p><a class="btn" href="#home">Back to the Test Room</a></p></section></div>'; return; }
    document.title = `Result · ${r.title} | Fresh`; whereEl.textContent = r.title + ' · Result';
    const C = summarise(r), by = await tree(), y = window.scrollY;
    const typeRows = res => Object.entries(res.types).map(([k, t]) => { const s = SH.lessonFor(k); return `<li><span>${esc(s ? s[1] : k)}</span><div class="meter"><i style="width:${Math.round(t.right / t.total * 100)}%"></i></div><b>${t.right} / ${t.total}</b></li>`; }).join('');
    const canAI = !aiBlocked() && (C.W || C.S), hasAI = r.ai && Object.keys(r.ai).length;
    view.innerHTML = `<div class="tr-page">
      <header class="tr-hero res"><p class="kicker">${esc(r.title)} · ${new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        ${r.overall != null ? `<h1>Overall band <b>${fmtBand(r.overall)}</b></h1>` : `<h1>${NAME[r.secs[0]]} band <b>${fmtBand(r.bands[r.secs[0]])}</b></h1>`}
        <div class="bands">${['L', 'R', 'W', 'S'].filter(k => r.bands[k] != null).map(k => `<div><b>${fmtBand(r.bands[k])}</b><span>${NAME[k]}</span>${r.raw[k] != null ? `<small>${r.raw[k]} / 40</small>` : `<small>estimate</small>`}</div>`).join('')}</div>
        <p class="muted">An estimate for practice, not an examiner's score.${C.L && Object.keys(r.read || {}).length ? ' Some Listening scripts were read, not heard, so that band flatters you.' : ''}</p></header>
      ${canAI ? `<section class="tr-card ai-state"><p id="aiState">${hasAI ? 'Marked by the AI on your device, together with the counted measures.' : aiSaved() ? 'The AI marker is on this device.' : 'Writing and Speaking show the quick estimate. The AI marker (a one-time download of about 2.3 GB) reads your answers against the band descriptors and writes comments.'}</p>${hasAI ? '' : `<button class="btn small" data-act="ai-mark">${aiSaved() ? 'Mark with the AI now' : 'Download the AI marker and mark'}</button>`}</section>` : ''}
      <section class="tr-card study"><h2>What to study next</h2>${r.study.length ? `<ol>${r.study.map(s => { const L = by[s.id]; return `<li><a href="${LESSONS}#${s.id}"><b>${L ? esc(L.stage + ' ' + L.code) : esc(s.id)}</b><span>${L ? esc(L.title) : 'Open the lesson'}</span><small>${esc(s.why)}</small></a></li>`; }).join('')}</ol><p class="muted">The same list is on the IELTS lessons home page.</p>` : '<p>Nothing stood out as weak. Try the other test, or look at the answers you lost below.</p>'}</section>
      ${['L', 'R'].filter(k => C[k]).map(k => `<section class="tr-card"><h2>${NAME[k]} <i class="score">${C[k].raw} / 40 · band ${fmtBand(C[k].band)}</i></h2><ul class="types">${typeRows(C[k])}</ul>${reviewHtml(T, k, C[k], r)}</section>`).join('')}
      ${C.W ? `<section class="tr-card"><h2>Writing <i class="score">band ${fmtBand(C.W.band)}</i></h2><p class="muted">Task 2 counts twice as much as Task 1.</p>
        ${[['t1', 'Task 1', 'w1', T.writing.task1], ['t2', 'Task 2', 'w2', T.writing.task2]].map(([key, name, task, D]) => `<div class="wtask"><h3>${name} <i class="score">band ${fmtBand(C.W[key].band)} · ${C.W[key].M.words} words</i></h3>${critHtml(task, C.W[key])}
          <details class="rev"><summary>Your answer</summary><div class="ans">${para(r.ans.W[key]) || '<p><em>Nothing written.</em></p>'}</div></details>
          <details class="rev"><summary>The task${task === 'w1' ? ' and its main features' : ' and ideas you could use'}</summary><div class="ans">${para(D.prompt)}${task === 'w1' ? chart(D.chart) : ''}<ul>${(task === 'w1' ? D.features : D.ideas).map(f => `<li>${esc(f)}</li>`).join('')}</ul></div></details>
          <details class="rev"><summary>A band 8 model answer</summary><div class="ans">${para(D.model)}</div></details></div>`).join('')}</section>` : ''}
      ${C.S ? `<section class="tr-card"><h2>Speaking <i class="score">band ${fmtBand(C.S.band)}</i></h2>${critHtml('s', C.S)}
        <details class="rev"><summary>Your answers</summary><div class="ans">${C.S.answers.map(a => `<p><b>Part ${a.part}. ${esc(a.q)}</b><br>${esc(a.text) || '<em>No answer.</em>'}</p>`).join('')}</div></details></section>` : ''}
      <p class="tr-row end"><a class="btn" href="#home">Back to the Test Room</a><a class="btn ghost" href="${LESSONS}#ielts">Go to the lessons</a></p></div>`;
    if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
    const click = e => { const p = e.target.closest('[data-replay]'); if (p) { const P = T.listening.parts[+p.dataset.replay]; Voice.play(P.script, P.voices, {}); return; }
      const a = e.target.closest('[data-act]'); if (!a) return; if (a.dataset.act === 'quiet') Voice.stop(); if (a.dataset.act === 'ai-mark') { a.disabled = true; aiMark(r, true); } };
    view.addEventListener('click', click); cleanup.push(() => view.removeEventListener('click', click));
    if (canAI && !hasAI && aiSaved() && !keepScroll) aiMark(r, false);   // already on the device: mark straight away
  }

  /* ================= clicks that mean the same everywhere ================= */
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-start]');
    if (s) { if (RUN && !confirm('You have a test in progress. Start a new one and discard it?')) return; start(s.dataset.start, s.dataset.mode); return; }
    const a = e.target.closest('[data-act]'); if (!a) return; const act = a.dataset.act;
    if (act === 'resume') { location.hash = '#run'; }
    else if (act === 'discard') { if (confirm('Discard the test in progress? Your answers will be lost.')) { RUN = null; store.del('ielts.run'); vHome(); } }
    else if (act === 'sound') { if (!Voice.has()) { const n = $('#noVoice'); if (n) n.hidden = false; } else Voice.play([{ s: 'A', t: 'This is how the recordings will sound.' }, { s: 'B', t: 'And this is the second speaker. Turn the volume up if you need to.' }], { A: { v: 'f' }, B: { v: 'm' } }, {}); }
    else if (act === 'begin') { RUN.phase = 'live'; saveRun(); vRun(); window.scrollTo(0, 0); }
    else if (act === 'end-section') { const sk = RUN.secs[RUN.at]; let msg = `Finish ${NAME[sk]}? You cannot come back to it.`;
      if (sk === 'L' || sk === 'R') { const Q = SC.questions(testOf(RUN.test), sk), blank = Q.filter(q => !answered(Q, RUN.ans[sk], q)).length; if (blank) msg = `${blank} question${blank === 1 ? ' is' : 's are'} not answered. ` + msg; }
      if (confirm(msg)) nextSection(); }
    else if (act === 'ai-get') { try { FM().download().then(() => aiBox(), () => { }); } catch (err) { } }
  });
  window.addEventListener('beforeunload', () => { if (RUN) saveRun(); });

  /* ================= router ================= */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'run' && RUN) return vRun();
    if (h.startsWith('result/')) return vResult(h.slice(7));
    if (h !== 'home' && h !== '') { try { history.replaceState(null, '', '#home'); } catch (e) { } }
    vHome();
  }
  window.addEventListener('hashchange', route);
  if (!TESTS.length) view.innerHTML = '<div class="tr-page tr-narrow"><section class="tr-card"><h1>The tests did not load</h1><p>Check your connection, then reload the page.</p></section></div>'; else route();
})();
