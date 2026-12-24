/* Xinyu: mock papers (#mocks, #mock/<id>). At least one original full paper per paper of each course (a second has the id <id>b, and both have a set number), in the Cambridge format,
   loaded only when opened. Listening is read by the device's Chinese voice (heard twice, as in the exam), or read as a
   script on a device without one. Multiple choice and matching are marked by the key; short answers by the same key
   words as the lessons (a pasted passage is not counted); writing gets a checklist and an estimate, and the student
   gives the mark against the levels. Answers are kept on this device: xy.mock.<id> (the paper in progress), xy.mocks (results).

   A paper file adds one object to XY_MOCK:  { id, title, zh, mins, intro, secs: [SEC] }
   SEC  { h, note, L (a lesson to revisit), say: [lines heard] | text (a passage) | opts: [['A', '…']] (shared options), items: [ITEM] }
   ITEM { say (its own recording), q, then one of:
          o: [options], a: index                      multiple choice (1 mark)
          a: 'C'                                     a letter from the section's opts (1 mark)
          k, p: [[point, keys]], m: model             short answer, marked by key words (keys as in the lessons; '@zh' = any short answer in characters)
          w: k, len: [min, max], p, m, lv: [[mark, what it looks like]], alt: [{ q, p, m }]   writing (alt: choose one task)
          sp: k, ask, apy, aen, p, m, mpy, men, long          spoken (Speaking papers): the examiner's question (Chinese, pinyin, English), a checklist,
                                                             a model answer in Chinese, pinyin and English (a line each per paragraph); k marks, 0 if marked
                                                             only as part of a conversation; long: a talk, not an answer
          rate: k, of: [sections], q, p, lv                  a mark the student gives for the spoken answers in those sections, with a checklist read from them }
   A Speaking paper has speak: true (the questions are asked one at a time, aloud), prep: { mins, sec } (preparation with that section's card),
   and on a section mins (about how long it takes), card: { h, zh: [headings], lines: [English] } and talk: [min, max] minutes. */
(function () {
  'use strict';
  const X = () => window.XY;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const V = '3';
  const PAPERS = [
    { id: '0547-1', c: 'fo', code: '0547', n: '1', set: 1, t: 'Listening', mins: 40, marks: 30, how: 'Thirty questions on recordings you hear twice.' },
    { id: '0547-1b', c: 'fo', code: '0547', n: '1', set: 2, t: 'Listening', mins: 40, marks: 30, how: 'Thirty new questions, asked in Chinese as in the real paper.' },
    { id: '0547-2', c: 'fo', code: '0547', n: '2', set: 1, t: 'Reading', mins: 75, marks: 40, how: 'Seven groups of questions, from short descriptions to an article.' },
    { id: '0547-2b', c: 'fo', code: '0547', n: '2', set: 2, t: 'Reading', mins: 75, marks: 40, how: 'Seven new groups, with every question in Chinese as in the real paper.' },
    { id: '0547-3', c: 'fo', code: '0547', n: '3', t: 'Speaking', mins: 10, marks: 40, sp: 1, dur: 'About 10 minutes', how: 'Practice: a role play after 10 minutes with the card, then two topic conversations. Asked aloud; you mark it.' },
    { id: '0547-4', c: 'fo', code: '0547', n: '4', t: 'Writing', mins: 75, marks: 45, how: 'A form, about 80–100 characters, then about 150.' },
    { id: '0523-1', c: 'sl', code: '0523', n: '1', t: 'Reading and Writing', mins: 120, marks: 60, how: 'Five exercises: notes, short answers, matching, an email and a longer piece.' },
    { id: '0523-2', c: 'sl', code: '0523', n: '2', t: 'Listening', mins: 45, marks: 30, how: 'Short answers, gap-fill notes, correcting notes and a discussion.' },
    { id: '0523-3', c: 'sl', code: '0523', n: '3', t: 'Speaking', mins: 13, marks: 60, sp: 1, dur: 'About 10–13 minutes', lab: 'Component', how: 'Practice: a 2–3 minute presentation, a conversation about it and a general conversation. Asked aloud; you mark it.' },
    { id: '0509-1', c: 'fl', code: '0509', n: '1', t: '阅读、指导写作与文言文', mins: 135, marks: 60, how: 'A story, directed writing from two passages, and a Ming dynasty passage.' },
    { id: '0509-2', c: 'fl', code: '0509', n: '2', t: '写作', mins: 120, marks: 50, how: 'Two compositions of about 400–600 characters.' },
  ];
  const COURSE = { fo: 'Mandarin Chinese 0547', sl: 'Chinese as a Second Language 0523', fl: 'First Language Chinese 0509' };
  const SPEAK = { fo: ['e-2-1', 'The real Speaking test is with your teacher, who gives the mark. The Speaking practice asks the questions aloud and helps you mark yourself.'], sl: ['sl-4-1', 'The real Speaking test is with your teacher, who gives the mark. The Speaking practice asks the questions aloud and helps you mark yourself.'] };
  const PART = { fo: 'exam', sl: 'sl', fl: 'fl' };   // each course's colour
  const by = id => PAPERS.find(p => p.id === id), named = p => `${p.lab || 'Paper'} ${p.n}${p.set ? ` · Set ${p.set}` : ''}`;
  const zhLen = s => (String(s || '').match(/[㐀-鿿]/g) || []).length;
  const mmss = s => { s = Math.max(0, Math.round(s)); const h = s / 3600 | 0, m = (s % 3600) / 60 | 0, x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };

  /* ---------- loading a paper ---------- */
  const loading = {};
  function load(id) {
    if (window.XY_MOCK && XY_MOCK[id]) return Promise.resolve(XY_MOCK[id]);
    return loading[id] || (loading[id] = new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'js/mocks/' + id + '.js?v=' + V;
      s.onload = () => (window.XY_MOCK && XY_MOCK[id] ? ok(XY_MOCK[id]) : no(new Error('empty')));
      s.onerror = () => { delete loading[id]; s.remove(); no(new Error('load')); };
      document.head.append(s);
    }));
  }
  // every question with its number, its section and its key
  function flat(P) {
    const out = []; let n = 0;
    P.secs.forEach((S, si) => S.items.forEach((it, ii) => { const kind = it.w ? 'w' : it.rate ? 'r' : it.sp != null ? 'sp' : it.p ? 's' : 'c';
      out.push({ S, si, it, key: si + '.' + ii, n: kind === 'w' || kind === 'r' ? null : ++n, kind, max: kind === 'sp' ? it.sp : kind === 'r' ? it.rate : it.w || it.k || 1 }); }));
    let w = 0; out.forEach(x => { if (x.kind === 'w') x.n = 'W' + (++w); });
    return out;
  }

  /* ---------- the voice: lines read one after another ---------- */
  const Voice = {
    on: false,
    can() { return !!(window.XYSay && XYSay.can()); },
    stop() { this.on = false; if (window.speechSynthesis) speechSynthesis.cancel(); },
    play(lines, done) {
      this.stop(); if (!this.can()) return false; this.on = true; const v = XYSay.voice || XYSay.pick(); let i = 0;
      const next = () => {
        if (!this.on) return; if (i >= lines.length) { this.on = false; if (done) done(); return; }
        const t = String(lines[i++]).replace(/^[^：:]{1,6}[：:]/, '');   // "男：" names the speaker on the script, not in the voice
        const u = new SpeechSynthesisUtterance(t); u.lang = v ? v.lang : 'zh-CN'; if (v) u.voice = v; u.rate = 0.85;
        u.onend = () => setTimeout(next, 450); u.onerror = () => setTimeout(next, 200); speechSynthesis.speak(u);
      };
      next(); return true;
    },
  };

  /* ---------- marking ---------- */
  function markOne(x, ans, F) {
    const it = x.it, a = ans[x.key];
    if (x.kind === 'c') return { got: a != null && a === it.a ? 1 : 0 };
    if (x.kind === 'sp' || x.kind === 'r') return markSpoken(x, ans, F);
    if (x.kind === 's') {
      const txt = String(a || '').trim(); if (!txt) return { got: 0, hits: it.p.map(() => false), blank: 1 };
      const x0 = X(), src = (x.S.text || '') + ' ' + (x.S.say || []).join(' ') + ' ' + (it.say || []).join(' ') + ' ' + it.q, L = x0.unlift(x0.norm(txt), src, it.m || '');
      const hits = it.p.map(p => p[1] === '@zh' ? /[㐀-鿿]/.test(txt) && zhLen(txt) <= 14 && !x0.norm(it.q).includes(x0.norm(txt).trim()) : x0.hit(L.t, p[1]));
      return { got: Math.min(it.k, hits.filter(Boolean).length), hits, cut: L.cut };
    }
    // writing: the checklist, and the mark the student gives
    const T = task(it, a), txt = T.text, n = zhLen(txt), x0 = X(), t = x0.norm(txt), hits = T.p.map(p => x0.hit(t, p[1]));
    const cover = T.p.length ? hits.filter(Boolean).length / T.p.length : 0, [lo, hi] = it.len || [0, 9999];
    const lenF = !n ? 0 : n < lo * 0.5 ? 0.4 : n < lo * 0.85 ? 0.75 : n > hi * 1.6 ? 0.85 : 1;
    const est = n ? Math.max(1, Math.round(it.w * (0.12 + 0.6 * cover) * lenF)) : 0;
    const self = a && a.self != null && a.self !== '' ? +a.self : null;
    return { got: self == null ? est : self, est, self, hits, n, T };
  }
  // Speaking: the checklist is read from what was typed or written down from the voice; the mark is the student's,
  // with an estimate to start from. A spoken answer with nothing written down is the student's to judge.
  function markSpoken(x, ans, F) {
    const it = x.it, x0 = X(), a = ans[x.key] || {}, self = a.self != null && a.self !== '' ? +a.self : null;
    if (x.kind === 'sp') {
      const txt = String(a.text || ''), t = x0.norm(txt), hits = it.p.map(p => !!txt && x0.hit(t, p[1])), said = !!(txt.trim() || a.aloud);
      if (!x.max) return { got: 0, hits, said, txt };
      const cover = it.p.length ? hits.filter(Boolean).length / it.p.length : 0, est = !txt.trim() ? 0 : cover >= 1 ? x.max : cover > 0 ? Math.ceil(x.max / 2) : 0;
      return { got: self == null ? est : Math.min(x.max, self), est, self, hits, said, txt };
    }
    const its = F.filter(f => f.kind === 'sp' && it.of.includes(f.si)), texts = its.map(f => String((ans[f.key] || {}).text || '').trim()), all = texts.filter(Boolean).join(' '), t = x0.norm(all);
    const hits = it.p.map(p => !!all && x0.hit(t, p[1])), said = its.filter((f, k) => texts[k] || (ans[f.key] || {}).aloud).length;
    const dev = its.length ? its.reduce((s, f, k) => s + Math.min(1, zhLen(texts[k]) / (f.it.long ? 300 : 40)), 0) / its.length : 0;
    const est = !all ? 0 : Math.max(1, Math.round(it.rate * (it.p.length ? 0.15 + 0.45 * hits.filter(Boolean).length / it.p.length + 0.4 * dev : 0.8 * dev)));
    return { got: self == null ? est : Math.min(x.max, self), est, self, hits, said, of: its.length, written: !!all };
  }
  // the task chosen (a writing question may offer two or more)
  function task(it, a) { const k = it.alt ? Math.min(it.alt.length - 1, +((a && a.pick) || 0)) : -1; const T = k < 0 ? it : it.alt[k]; return { k, q: T.q, p: T.p || [], m: T.m, text: (a && a.text) || '' }; }
  function score(P, ans) {
    const F = flat(P), rows = F.map(x => ({ x, r: markOne(x, ans, F) }));
    const secs = P.secs.map((S, si) => { const R = rows.filter(z => z.x.si === si); return { S, got: R.reduce((s, z) => s + z.r.got, 0), max: R.reduce((s, z) => s + z.x.max, 0) }; });
    return { rows, secs, got: secs.reduce((s, z) => s + z.got, 0), max: secs.reduce((s, z) => s + z.max, 0), self: rows.some(z => ['w', 'sp', 'r'].includes(z.x.kind) && z.x.max) };
  }

  /* ---------- pages ---------- */
  let timer = 0;
  function shell(crumb, inner) {
    const x = X();
    const top = typeof inner === 'object' ? inner : { h1: crumb || 'Mock papers', body: inner };   // { kicker, h1, p, S, art, body }
    $('#view').innerHTML = `<div class="page mk-page">${x.band({ art: XYArt.tool('mocks'), ...top, crumbs: [['#mandarin', 'Mandarin'], crumb ? ['#mocks', 'Mock papers'] : ['', 'Mock papers']].concat(crumb ? [['', crumb]] : []) })}${top.body}</div>`;
  }
  function hub() {
    document.title = 'Mock papers · Xinyu Mandarin';
    const x = X(), tr = window.XYTrack && XYTrack.get(), mine = tr ? tr.lang : null, res = x.store.get('xy.mocks', []);
    const order = ['fo', 'sl', 'fl'].sort((a, b) => (b === mine) - (a === mine));
    shell('', { kicker: 'Exam practice', h1: 'Mock papers <span class="zh-s" lang="zh-CN">模拟试卷</span>', p: 'Full papers written for Xinyu in the Cambridge format, with the real timings and marks. Sit one in one go, then see every answer with its mark scheme. Your answers are kept on this device, so you can stop and come back.', body: `
      ${order.map(c => `<section class="mk-course" style="${x.hue({ id: PART[c] })}"><h2>${COURSE[c]}${c === mine ? ' <span class="mk-badge">Your course</span>' : ''}</h2>
        <p class="mk-how">How each paper works: ${XYTrack.TRACKS[c].papers.list.map(q => `<a href="#${q[4]}">Paper ${q[0]}</a>`).join(', ')}</p>
        <div class="mk-papers">${PAPERS.filter(p => p.c === c).map(p => { const last = res.find(r => r.id === p.id), run = x.store.get('xy.mock.' + p.id, null);
          return `<a class="ps-cta-card panel mk-paper" href="#mock/${p.id}">${x.pic(XYArt.paper(p.t, p.c))}<b>${named(p)}</b><h3>${p.t}</h3><small>${p.dur ? p.dur : p.mins >= 60 ? Math.floor(p.mins / 60) + ' h' + (p.mins % 60 ? ' ' + p.mins % 60 + ' min' : '') : p.mins + ' min'} · ${p.marks} marks</small><p>${p.how}</p><span class="mk-state">${run && !run.end ? 'In progress: carry on' : last ? `Last time ${last.got} / ${last.max}` : 'Not tried yet'}</span></a>`; }).join('')}</div>
        ${SPEAK[c] ? `<p class="mk-note">${SPEAK[c][1]} <a href="#${SPEAK[c][0]}">Open the lesson</a></p>` : ''}</section>`).join('')}
      <p class="mk-note">These papers are original: they copy no past paper. The marks they give are a guide, not a grade.</p>` });
  }
  async function paper(id, show) {
    const meta = by(id); if (!meta) return hub();
    shell(meta.t, '<p class="def-wait">Opening the paper…</p>');
    let P; try { P = await load(id); } catch (e) { shell(meta.t, '<p class="def-wait">The paper did not load. Check your connection, then try again.</p>'); return; }
    if (location.hash.slice(1).split('/')[1] !== id) return;
    const x = X(), KEY = 'xy.mock.' + id; let run = x.store.get(KEY, null);
    if (!run) run = { ans: {}, plays: {}, read: {}, t0: 0, used: 0 };
    document.title = `${meta.code} ${named(meta)} · ${meta.sp ? 'Speaking practice' : 'Mock'} · Xinyu Mandarin`;
    if (run.end || show === 'result') return result(meta, P, run);
    const save = () => x.store.set(KEY, run), F = flat(P);
    const head = { S: x.IDX.stages.find(s => s.id === PART[meta.c]), art: XYArt.paper(meta.t, meta.c), kicker: `${COURSE[meta.c]} · ${meta.sp ? 'Speaking practice' : 'Mock paper'}${meta.set ? ` · Set ${meta.set}` : ''}`, h1: `${meta.lab || 'Paper'} ${meta.n}: ${meta.t}${P.zh && P.zh !== meta.t ? ` <span class="zh-s" lang="zh-CN">${P.zh}</span>` : ''}`, p: `${meta.dur ? meta.dur : meta.mins >= 60 ? Math.floor(meta.mins / 60) + ' hour' + (meta.mins >= 120 ? 's' : '') + (meta.mins % 60 ? ' ' + meta.mins % 60 + ' minutes' : '') : meta.mins + ' minutes'} · ${meta.marks} marks` };
    if (!run.t0) {
      shell(meta.t, { ...head, body: `<section class="panel mk-card"><h2>Before you start</h2><ul class="mk-rules">${(P.intro || []).map(s => `<li>${x.inline(s)}</li>`).join('')}${P.speak ? '<li>The questions come one at a time. The clock shows how long you have spent on each part, against about how long it takes.</li>' : '<li>The clock shows the time used against the time allowed. It does not stop you: in the exam it would.</li>'}<li>Your answers are saved as you go. Press <b>Finish and mark</b> at the end.</li></ul>
        ${P.speak ? `<p class="mk-voice">${Voice.can() ? 'The questions are asked by this device\'s Chinese voice. Turn the sound up and press <button type="button" class="chip" data-mk="test">Test sound</button>' : '<b>This device has no Chinese voice</b>, so each question is shown in writing, with pinyin. In the exam you only hear it. To hear it, add a Chinese (Mandarin) voice in your device\'s speech settings and reload.'}</p>` : ''}
        ${P.secs.some(S => S.say || S.items.some(i => i.say)) ? `<p class="mk-voice">${Voice.can() ? 'Recordings are read by this device\'s Chinese voice. Turn the sound up and press <button type="button" class="chip" data-mk="test">Test sound</button>' : '<b>This device has no Chinese voice</b>, so each recording will be shown as a script to read. That makes it easier than the real paper. To hear it, add a Chinese (Mandarin) voice in your device\'s speech settings and reload.'}</p>` : ''}
        <div class="lv-go"><button type="button" class="btn" data-mk="begin">Start the paper</button><a class="btn ghost" href="#mocks">Back</a></div></section>` });
      $('#view').onclick = e => { const b = e.target.closest('[data-mk]'); if (!b) return; if (b.dataset.mk === 'test') Voice.play(['你好！这是听力考试的声音。']); if (b.dataset.mk === 'begin') { run.t0 = Date.now(); save(); paper(id); window.scrollTo(0, 0); } };
      return;
    }
    if (P.speak) return speakPaper(meta, P, run, head);
    const ans = run.ans;
    const rec = (k, lines) => { const left = 2 - (run.plays[k] || 0); return `<div class="mk-rec" data-rec="${k}">${Voice.can() ? `<button type="button" class="btn small" data-play="${k}"${left <= 0 ? ' disabled' : ''}>▶ Play <span>${left > 0 ? `(${left} of 2 left)` : '(heard twice)'}</span></button>` : '<span class="mk-novoice">No Chinese voice on this device: read the script.</span>'}<details${Voice.can() ? '' : ' open'} data-script="${k}"><summary>${Voice.can() ? 'Read the script instead (counts as not heard)' : 'Script'}</summary><div lang="zh-CN">${lines.map(l => `<p>${x.esc(l)}</p>`).join('')}</div></details></div>`; };
    const item = z => {
      const it = z.it, v = ans[z.key], marks = `<i>${x.plural(z.max, 'mark')}</i>`;
      let h = `<div class="q mk-q" data-key="${z.key}"><div class="q-top"><p><b class="mk-n">${z.n}</b> ${x.inline(it.q || '')}</p>${marks}</div>`;
      if (it.say) h += rec(z.key, it.say);
      if (z.kind === 'c' && it.o) h += `<div class="opts">${it.o.map((o, k) => `<button type="button" data-pick="${k}" aria-pressed="${v === k}" class="${v === k ? 'is-on' : ''}"><b>${'ABCD'[k]}</b> ${x.inline(o)}</button>`).join('')}</div>`;
      else if (z.kind === 'c') h += `<div class="mk-letters" role="group" aria-label="Choose a letter">${z.S.opts.map(o => `<button type="button" data-pick="${o[0]}" aria-pressed="${v === o[0]}" class="${v === o[0] ? 'is-on' : ''}">${o[0]}</button>`).join('')}</div>`;
      else if (z.kind === 's') h += `<textarea lang="zh-CN" rows="${it.k > 1 ? 3 : 1}" data-in="${z.key}" aria-label="Your answer to ${z.n}" placeholder="Your answer">${x.esc(v || '')}</textarea>`;
      else {
        const T = task(it, v);
        if (it.alt) h += `<div class="mk-alt" role="tablist">${it.alt.map((a, k) => `<button type="button" role="tab" data-alt="${k}" aria-selected="${k === Math.max(0, T.k)}">${it.altName ? it.altName[k] : 'Task ' + (k + 1)}</button>`).join('')}</div><div class="mk-task">${x.inline(T.q)}</div>`;
        h += `<textarea lang="zh-CN" class="mk-w" data-w="${z.key}" aria-label="Your answer" placeholder="Write your answer here.">${x.esc(T.text)}</textarea><p class="mk-count" data-count="${z.key}">${zhLen(T.text)} characters${it.len ? ` · asked for ${it.len[0] === it.len[1] ? 'about ' + it.len[0] : it.len[0] + '–' + it.len[1]}` : ''}</p>`;
      }
      return h + '</div>';
    };
    shell(meta.t, { ...head, body: `<div class="mk-bar" id="mkBar"><span id="mkClock"></span><span id="mkDone" class="n"></span><span class="grow"></span><button type="button" class="btn small" data-mk="finish">Finish and mark</button></div>
      ${P.secs.map((S, si) => `<section class="panel mk-card mk-sec"><h2>${x.inline(S.h)}</h2>${S.note ? `<p class="mk-inst">${x.inline(S.note)}</p>` : ''}
        ${S.say ? rec('s' + si, S.say) : ''}${S.text ? `<div class="mk-text" lang="zh-CN">${S.text.split('\n').map(p => `<p>${x.inline(p)}</p>`).join('')}</div>` : ''}
        ${S.opts ? `<ul class="mk-opts">${S.opts.map(o => `<li><b>${o[0]}</b> ${x.inline(o[1])}</li>`).join('')}</ul>` : ''}
        ${F.filter(z => z.si === si).map(item).join('')}</section>`).join('')}
      <div class="lv-go mk-end"><button type="button" class="btn" data-mk="finish">Finish and mark</button><a class="btn ghost" href="#mocks">Leave (it's saved)</a></div>` });
    const tick = () => { const c = $('#mkClock'); if (!c) return clearInterval(timer); const used = (Date.now() - run.t0) / 1000; c.textContent = `${mmss(used)} of ${mmss(meta.mins * 60)}`; c.classList.toggle('over', used > meta.mins * 60);
      $('#mkDone').innerHTML = `${F.filter(z => z.kind === 'w' ? zhLen((ans[z.key] || {}).text) : ans[z.key] != null && ans[z.key] !== '').length} of ${F.length}<span> answered</span>`; };
    clearInterval(timer); timer = setInterval(tick, 1000); tick();
    const view = $('#view');
    view.onclick = e => {
      const pl = e.target.closest('[data-play]'); if (pl) { const k = pl.dataset.play; if ((run.plays[k] || 0) >= 2) return; const z = F.find(f => f.key === k), lines = z ? z.it.say : P.secs[+k.slice(1)].say;
        run.plays[k] = (run.plays[k] || 0) + 1; save(); const left = 2 - run.plays[k]; pl.disabled = true; pl.querySelector('span').textContent = 'playing…';
        $$('[data-play]').forEach(b => { b.disabled = true; });
        Voice.play(lines, () => { $$('[data-play]').forEach(b => { b.disabled = (run.plays[b.dataset.play] || 0) >= 2; }); pl.querySelector('span').textContent = left > 0 ? `(${left} of 2 left)` : '(heard twice)'; }); return; }
      const sc = e.target.closest('details[data-script] summary'); if (sc && Voice.can()) { run.read[sc.parentElement.dataset.script] = 1; save(); }
      const p = e.target.closest('[data-pick]'); if (p) { const q = p.closest('[data-key]'), k = q.dataset.key, raw = p.dataset.pick, val = /^\d+$/.test(raw) ? +raw : raw; ans[k] = ans[k] === val ? null : val; save();
        $$('[data-pick]', q).forEach(b => { const on = b === p && ans[k] != null; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); }); tick(); return; }
      const al = e.target.closest('[data-alt]'); if (al) { const q = al.closest('[data-key]'), k = q.dataset.key, z = F.find(f => f.key === k); ans[k] = { ...(ans[k] || {}), pick: +al.dataset.alt, text: (ans[k] || {}).text || '' }; save();
        $$('[data-alt]', q).forEach(b => b.setAttribute('aria-selected', b === al)); $('.mk-task', q).innerHTML = x.inline(z.it.alt[+al.dataset.alt].q); return; }
      const f = e.target.closest('[data-mk="finish"]'); if (f) { const blank = F.filter(z => z.kind === 'w' ? !zhLen((ans[z.key] || {}).text) : ans[z.key] == null || ans[z.key] === '').length;
        if (!confirm(`${blank ? blank + ' question' + (blank === 1 ? ' is' : 's are') + ' not answered. ' : ''}Finish and mark the paper?`)) return;
        Voice.stop(); run.end = Date.now(); run.used = Math.round((run.end - run.t0) / 1000); save(); clearInterval(timer); result(meta, P, run); window.scrollTo(0, 0); }
    };
    view.oninput = e => {
      const t = e.target; if (t.dataset.in) { ans[t.dataset.in] = t.value; save(); tick(); }
      if (t.dataset.w) { const k = t.dataset.w; ans[k] = { ...(ans[k] || {}), text: t.value }; save(); const c = $(`[data-count="${k}"]`); if (c) c.textContent = c.textContent.replace(/^\d+/, zhLen(t.value)); tick(); }
    };
  }
  /* ---------- Speaking: the questions one at a time, asked aloud ---------- */
  // a role-play card or a presentation's cue card
  function card(S) { const x = X(); return S && S.card ? `<div class="mk-cardx"><b>${x.esc(S.card.h)}</b>${S.card.zh ? `<ul lang="zh-CN">${S.card.zh.map(l => `<li>${x.esc(l)}</li>`).join('')}</ul>` : ''}${(S.card.lines || []).map(l => `<p>${x.inline(l)}</p>`).join('')}</div>` : ''; }
  const Rec = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  function speakPaper(meta, P, run, head) {
    const x = X(), KEY = 'xy.mock.' + meta.id, save = () => x.store.set(KEY, run), F = flat(P), ans = run.ans, view = $('#view');
    const steps = (P.prep ? [{ prep: 1 }] : []).concat(F.filter(z => z.kind === 'sp').map(z => ({ z })));
    run.step = Math.max(0, Math.min(run.step || 0, steps.length - 1)); run.partT0 = run.partT0 || {};
    let rec = null;
    const stopRec = () => { if (rec) { try { rec.onend = null; rec.stop(); } catch (e) { } rec = null; } const m = $('#mkMic'); if (m) { m.classList.remove('is-live'); m.textContent = '🎙 Speak'; } };
    const said = z => { const a = ans[z.key] || {}; return !!(String(a.text || '').trim() || a.aloud); };
    const ask = it => Voice.play([it.ask]);
    const draw = sayIt => {
      stopRec(); Voice.stop(); clearInterval(timer);
      const st = steps[run.step], last = run.step === steps.length - 1, nav = `<div class="lv-go mk-spgo">${run.step ? '<button type="button" class="btn ghost" data-sp="back">Previous</button>' : ''}<button type="button" class="btn" data-sp="${last ? 'finish' : 'next'}">${last ? 'Finish and mark' : st.prep ? 'Start the test' : 'Next question'}</button></div>`;
      let body;
      if (st.prep) {
        if (!run.prepT0) { run.prepT0 = Date.now(); save(); }
        body = `<section class="panel mk-card mk-speak"><p class="kicker">Preparation · 准备</p><h2>${P.prep.mins} minutes with the card</h2><p class="mk-inst">Study the card and think what the examiner may ask. You may not make notes.</p>${card(P.secs[P.prep.sec])}<p class="mk-prep" id="mkPrep"></p>${nav}</section>`;
      } else {
        const z = st.z, it = z.it, S = z.S, a = ans[z.key] || {}, voice = Voice.can(), sr = !!Rec();
        if (!run.partT0[z.si]) { run.partT0[z.si] = Date.now(); save(); }
        const qs = `<p class="mk-askzh" lang="zh-CN">${x.esc(it.ask)}</p><p class="py">${x.esc(it.apy)}</p><p class="sub">${x.esc(it.aen)}</p>`;
        body = `<section class="panel mk-card mk-speak"><p class="kicker">${x.inline(S.h)}</p>${S.note ? `<p class="mk-inst">${x.inline(S.note)}</p>` : ''}${card(S)}
          <div class="mk-ask"><p class="kicker">Examiner · 老师</p>${voice ? `<button type="button" class="btn small ghost" data-sp="hear">▶ Hear the question again</button><details><summary>Show the question (in the exam you only hear it)</summary>${qs}</details>` : `<p class="mk-novoice">No Chinese voice on this device: read the question.</p>${qs}`}</div>
          <label class="kicker" for="mkSay">Your answer${it.long ? ' (your talk)' : ''}</label>
          <textarea id="mkSay" class="mk-w${it.long ? '' : ' mk-short'}" lang="zh-CN" placeholder="${sr ? 'Press Speak and answer aloud, or type what you would say.' : 'Type what you would say, or say it aloud and tick the box.'}">${x.esc(a.text || '')}</textarea>
          <div class="mk-sprow">${sr ? '<button type="button" class="btn small ghost" id="mkMic" data-sp="mic">🎙 Speak</button>' : ''}<label class="mk-aloud"><input type="checkbox" data-sp-aloud${a.aloud ? ' checked' : ''}> I said my answer aloud</label><span class="mk-count" id="mkLen">${zhLen(a.text)} characters</span></div>
          <p class="mk-note" id="mkMicNote" hidden>Speak uses your browser's speech-to-text. On most browsers the sound is sent to the browser maker's service to be turned into text. Typing, or ticking that you said it aloud, keeps everything on this device. <button type="button" class="chip" data-sp="mic-ok">Use the microphone</button></p>
          ${nav}</section>`;
      }
      const z = st.z, n = steps.filter(s => s.z).length, k = steps.slice(0, run.step + 1).filter(s => s.z).length;
      shell(meta.t, { ...head, body: `<div class="mk-bar" id="mkBar"><span id="mkClock"></span><span id="mkDone">${st.prep ? 'Preparation' : `Question ${k} of ${n}`}</span><span class="grow"></span><button type="button" class="btn small" data-sp="finish">Finish and mark</button></div>${body}` });
      const tick = () => {
        const c = $('#mkClock'); if (!c) return clearInterval(timer);
        if (st.prep) { const left = P.prep.mins * 60 - (Date.now() - run.prepT0) / 1000; c.textContent = 'Preparation'; const pe = $('#mkPrep'); if (pe) pe.textContent = left > 0 ? `${mmss(left)} left` : 'Time is up: start the test.'; return; }
        const used = (Date.now() - run.partT0[z.si]) / 1000, mins = z.S.mins || 0; c.textContent = `${x.plain(z.S.h).split(' · ')[0]}: ${mmss(used)}${mins ? ` of about ${mmss(mins * 60)}` : ''}`; c.classList.toggle('over', !!mins && used > mins * 60 * 1.25);
      };
      timer = setInterval(tick, 1000); tick();
      if (z) {
        const box = $('#mkSay'), put = () => { ans[z.key] = { ...(ans[z.key] || {}), text: box.value }; save(); $('#mkLen').textContent = zhLen(box.value) + ' characters'; };
        box.addEventListener('input', put);
        if (sayIt && Voice.can()) ask(z.it);
      }
    };
    const move = d => { stopRec(); run.step = Math.max(0, Math.min(steps.length - 1, run.step + d)); save(); draw(d > 0); window.scrollTo(0, 0); };
    view.onclick = e => {
      if (e.target.closest('[data-mk="test"]')) { Voice.play(['你好！这是口语考试的声音。']); return; }
      const b = e.target.closest('[data-sp]'); if (!b) return; const act = b.dataset.sp, st = steps[run.step];
      if (act === 'next') return move(1);
      if (act === 'back') return move(-1);
      if (act === 'hear' && st.z) return ask(st.z.it);
      if (act === 'mic' || act === 'mic-ok') {
        if (act === 'mic' && !x.store.get('xy.mic.ok', false)) { $('#mkMicNote').hidden = false; return; }
        if (act === 'mic-ok') { x.store.set('xy.mic.ok', true); $('#mkMicNote').hidden = true; }
        if (rec) return stopRec();
        const box = $('#mkSay'), SR = Rec(); if (!box || !SR) return;
        try {
          Voice.stop(); rec = new SR(); rec.lang = 'zh-CN'; rec.continuous = true; rec.interimResults = false;
          rec.onresult = ev => { for (let k = ev.resultIndex; k < ev.results.length; k++) if (ev.results[k].isFinal) { const t = ev.results[k][0].transcript.trim(); if (t) box.value = box.value.replace(/\s*$/, '') + (box.value.trim() && !/[。！？，]$/.test(box.value.trim()) ? '，' : '') + t; } box.dispatchEvent(new Event('input')); };
          rec.onerror = ev => { x.toast(ev.error === 'not-allowed' ? 'The microphone is blocked for this page. Type your answer instead.' : 'Speech-to-text stopped. Type your answer, or press Speak again.'); stopRec(); };
          rec.onend = () => stopRec(); rec.start(); const m = $('#mkMic'); m.classList.add('is-live'); m.textContent = '■ Stop';
        } catch (err) { x.toast('Speech-to-text is not available here. Type your answer instead.'); stopRec(); }
        return;
      }
      if (act === 'finish') {
        const left = F.filter(z => z.kind === 'sp' && !said(z)).length;
        if (!confirm(`${left ? left + ' question' + (left === 1 ? ' has' : 's have') + ' no answer. ' : ''}Finish and mark yourself?`)) return;
        stopRec(); Voice.stop(); clearInterval(timer); run.end = Date.now(); run.used = Math.round((run.end - run.t0) / 1000); save(); result(meta, P, run); window.scrollTo(0, 0);
      }
    };
    view.onchange = e => { const c = e.target.closest('[data-sp-aloud]'), st = steps[run.step]; if (!c || !st.z) return; ans[st.z.key] = { ...(ans[st.z.key] || {}), aloud: c.checked }; save(); };
    view.oninput = null;
    X().onLeave(stopRec);
    draw(false);
  }
  function result(meta, P, run) {
    const x = X(), KEY = 'xy.mock.' + meta.id, R = score(P, run.ans), pct = R.max ? Math.round(R.got / R.max * 100) : 0;
    const keep = () => { const all = x.store.get('xy.mocks', []).filter(r => !(r.id === meta.id && r.at === run.t0)); all.unshift({ id: meta.id, at: run.t0, got: R.got, max: R.max }); x.store.set('xy.mocks', all.slice(0, 40)); };
    keep();
    if (!run.paid && window.FreshPoints) { run.paid = 1; x.store.set(KEY, run); void window.FreshPoints.earn('Mandarin', 40, 'Mock paper finished', 'mock:' + meta.id + ':' + run.t0); }
    const heard = Object.keys(run.read || {}).length;
    const ansTxt = (z, r) => { const v = run.ans[z.key];
      if (z.kind === 'c') { const opt = z.it.o ? (v == null ? null : z.it.o[v]) : v; const right = z.it.o ? z.it.o[z.it.a] : z.it.a;
        return `<p>${v == null ? '<em>Not answered.</em>' : `You chose <b>${z.it.o ? 'ABCD'[v] + ' ' + x.inline(opt) : x.esc(v)}</b> ${r.got ? '✓' : '✗'}`}${r.got ? '' : ` · The answer is <b>${z.it.o ? 'ABCD'[z.it.a] + ' ' + x.inline(right) : x.esc(right)}</b>`}</p>${z.it.y ? `<p class="sub">${x.inline(z.it.y)}</p>` : ''}`; }
      if (z.kind === 'sp') {
        const it = z.it, a = v || {}, paras = (t, k) => String(t || '').split('\n')[k] || '', n = String(it.m).split('\n').length;
        const model = Array.from({ length: n }, (_, k) => `<p lang="zh-CN">${x.esc(paras(it.m, k))}</p><p class="py">${x.esc(paras(it.mpy, k))}</p><p class="sub">${x.esc(paras(it.men, k))}</p>`).join('');
        return `<div class="mk-said"><p lang="zh-CN">${x.esc(it.ask)}</p><p class="py">${x.esc(it.apy)}</p><p class="sub">${x.esc(it.aen)}</p></div>
          <p>${r.txt.trim() ? `You said: <span lang="zh-CN">${x.esc(r.txt)}</span>` : a.aloud ? '<em>You answered aloud.</em>' : '<em>Not answered.</em>'}</p>
          ${it.p.length ? `<h4>${r.txt.trim() ? 'Checklist' : 'Check what you said against'}</h4><ul class="pts">${it.p.map((p, k) => `<li class="${r.txt.trim() ? (r.hits[k] ? 'hit' : 'miss') : ''}">${x.inline(p[0])}</li>`).join('')}</ul>` : ''}
          ${z.max ? `${(z.S.lv || []).length ? `<table class="mk-lv"><tbody>${z.S.lv.map(l => `<tr><th>${l[0]}</th><td>${x.inline(l[1])}</td></tr>`).join('')}</tbody></table>` : ''}
            <label class="mk-self">Your mark <select data-self="${z.key}">${Array.from({ length: z.max + 1 }, (_, i) => `<option value="${i}"${i === r.got ? ' selected' : ''}>${i}</option>`).join('')}</select> of ${z.max}${r.self == null ? ` <small>(${r.txt.trim() ? 'an estimate from the checklist: change it' : 'choose your mark'})</small>` : ''}</label>` : ''}
          <details class="mk-yours"${z.max || it.long ? '' : ' open'}><summary>A model answer</summary><div>${model}${Voice.can() ? `<button type="button" class="chip" data-hear="${z.key}">▶ Hear it</button>` : ''}</div></details>`;
      }
      if (z.kind === 'r') {
        const names = z.it.of.map(i => x.plain(P.secs[i].h)).join(' and ');
        return `<p class="sub">For ${x.esc(names)}.${r.written ? '' : ' Nothing was written down, so judge from what you remember saying.'}</p>
          ${z.it.p.length ? `<h4>${r.written ? 'Checklist, read from your answers' : 'Look for'}</h4><ul class="pts">${z.it.p.map((p, k) => `<li class="${r.written ? (r.hits[k] ? 'hit' : 'miss') : ''}">${x.inline(p[0])}</li>`).join('')}</ul>` : '<p class="sub">Only a listener can judge this. Record yourself on your phone, play it back, and compare it with the model answers (press ▶ Hear it on each).</p>'}
          <table class="mk-lv"><tbody>${z.it.lv.map(l => `<tr><th>${l[0]}</th><td>${x.inline(l[1])}</td></tr>`).join('')}</tbody></table>
          <label class="mk-self">Your mark <select data-self="${z.key}">${Array.from({ length: z.max + 1 }, (_, i) => `<option value="${i}"${i === r.got ? ' selected' : ''}>${i}</option>`).join('')}</select> of ${z.max}${r.self == null ? ` <small>(${r.written ? 'an estimate from the checklist and length: change it' : 'choose your mark'})</small>` : ''}</label>`;
      }
      if (z.kind === 's') return `<p>${v ? `<span lang="zh-CN">${x.esc(v)}</span>` : '<em>Not answered.</em>'}</p><ul class="pts">${z.it.p.map((p, k) => `<li class="${r.hits[k] ? 'hit' : 'miss'}">${x.inline(p[0])}</li>`).join('')}</ul>${r.cut ? '<p class="sub"><b>Long stretches copied from the text were not counted.</b> Lift only the words that answer.</p>' : ''}${z.it.m ? `<p class="sub"><b>Model answer.</b> <span lang="zh-CN">${x.inline(z.it.m)}</span></p>` : ''}`;
      const T = r.T, lv = z.it.lv || [];
      return `${z.it.alt ? `<p class="sub">${x.inline(T.q)}</p>` : ''}<p class="mk-count">${r.n} characters${z.it.len ? ` · asked for ${z.it.len[0]}–${z.it.len[1]}` : ''}</p>${T.text ? `<details class="mk-yours"><summary>Your answer</summary><div lang="zh-CN">${T.text.split(/\n+/).map(p => `<p>${x.esc(p)}</p>`).join('')}</div></details>` : '<p><em>Nothing written.</em></p>'}
        <h4>Checklist</h4><ul class="pts">${T.p.map((p, k) => `<li class="${r.hits[k] ? 'hit' : 'miss'}">${x.inline(p[0])}</li>`).join('')}</ul>
        <p class="sub">The ticks look for key words, so they show what is probably there, not how well it is done.</p>
        ${lv.length ? `<h4>Give your mark</h4><table class="mk-lv"><tbody>${lv.map(l => `<tr><th>${l[0]}</th><td>${x.inline(l[1])}</td></tr>`).join('')}</tbody></table>` : ''}
        <label class="mk-self">Your mark <select data-self="${z.key}">${Array.from({ length: z.max + 1 }, (_, i) => `<option value="${i}"${i === r.got ? ' selected' : ''}>${i}</option>`).join('')}</select> of ${z.max}${r.self == null ? ` <small>(an estimate from the checklist and length: change it)</small>` : ''}</label>
        ${T.m ? `<details class="mk-yours" open><summary>A model answer</summary><div lang="zh-CN">${T.m.split('\n').map(p => `<p>${x.inline(p)}</p>`).join('')}</div></details>` : ''}`;
    };
    shell(meta.t, { S: x.IDX.stages.find(s => s.id === PART[meta.c]), art: XYArt.paper(meta.t, meta.c), kicker: `${COURSE[meta.c]} · ${meta.sp ? `${meta.lab || 'Paper'} ${meta.n} practice` : `Mock paper ${meta.n}${meta.set ? ` · Set ${meta.set}` : ''}`} · ${new Date(run.t0).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`, h1: `${meta.t}: <b class="mk-score">${R.got}</b> / ${R.max}`,
        p: `${pct}%${run.used ? ` · ${mmss(run.used)} used of ${mmss(meta.mins * 60)}` : ''}.${P.speak ? ' Every mark here is yours to give: check each one against the levels and the model answers below. Your teacher gives the real mark.' : R.self ? ' Writing marks are yours to give: check them against the levels below.' : ''}${heard ? ' Some recordings were read rather than heard, so Listening is flattered.' : ''} A guide for practice, not a grade.`, more: `<div class="meter mk-meter"><i style="--v:${pct}%"></i></div>`, body: `
      <section class="panel mk-card"><h2>By section</h2><div class="lv-skills mk-secs">${R.secs.filter(s => s.max).map(s => `<div><span>${x.inline(s.S.h)}</span><span class="lv-bar"><i style="width:${s.max ? s.got / s.max * 100 : 0}%"></i></span><b>${s.got}</b><small>of ${s.max}</small></div>`).join('')}</div>
        ${(() => { const weak = R.secs.filter(s => s.S.L && s.max && s.got / s.max < 0.7 && x.BY[s.S.L]); return weak.length ? `<h3>Revisit</h3><div class="lv-start">${weak.map(s => { const L = x.BY[s.S.L]; return `<a href="#${L.id}"><small>${L.stage.label} ${L.code} · for ${x.plain(s.S.h)}</small><b>${x.esc(L.title)}</b></a><a class="chip" href="#video/${L.id}">Video</a>`; }).join('')}</div>` : ''; })()}
        <div class="lv-go"><button type="button" class="btn" data-mk="again">Sit it again</button><a class="btn ghost" href="#mocks">All mock papers</a></div></section>
      ${P.secs.map((S, si) => `<section class="panel mk-card mk-rev"><h2>${x.inline(S.h)} <small>${R.secs[si].max ? `${R.secs[si].got} / ${R.secs[si].max}` : 'not marked on its own'}</small></h2>${card(S)}
        ${S.say ? `<details class="mk-yours"><summary>The script</summary><div lang="zh-CN">${S.say.map(l => `<p>${x.esc(l)}</p>`).join('')}</div></details>` : ''}
        ${S.text ? `<details class="mk-yours"><summary>The text</summary><div class="mk-text" lang="zh-CN">${S.text.split('\n').map(p => `<p>${x.inline(p)}</p>`).join('')}</div></details>` : ''}
        ${S.opts ? `<ul class="mk-opts">${S.opts.map(o => `<li><b>${o[0]}</b> ${x.inline(o[1])}</li>`).join('')}</ul>` : ''}
        <ol class="mk-list">${R.rows.filter(z => z.x.si === si).map(({ x: z, r }) => `<li class="${!z.max ? '' : r.got >= z.max ? 'ok' : r.got ? 'part' : 'no'}"><div class="q-top"><p><b class="mk-n">${z.n == null && z.kind === 'r' ? 'Mark' : z.n}</b> ${x.inline(z.it.q || (z.kind === 'sp' ? (z.it.long ? 'Your talk' : 'Question') : ''))}</p><i>${z.max ? `${r.got} / ${z.max}` : 'not marked on its own'}</i></div>
          ${z.it.say ? `<details class="mk-yours"><summary>The script</summary><div lang="zh-CN">${z.it.say.map(l => `<p>${x.esc(l)}</p>`).join('')}</div></details>` : ''}${ansTxt(z, r)}</li>`).join('')}</ol></section>`).join('')}` });
    const view = $('#view');
    view.onclick = e => { const h = e.target.closest('[data-hear]'); if (h) { const z = flat(P).find(f => f.key === h.dataset.hear); if (z) Voice.play(String(z.it.m).split('\n')); return; }
      if (e.target.closest('[data-mk="again"]')) { if (!confirm('Clear your answers and sit this paper again? Your score stays in the list.')) return; x.store.set(KEY, null); paper(meta.id); window.scrollTo(0, 0); } };
    view.oninput = null;
    view.onchange = e => { const s = e.target.closest('[data-self]'); if (!s) return; const k = s.dataset.self; run.ans[k] = { ...(run.ans[k] || {}), self: +s.value }; x.store.set(KEY, run); const y = window.scrollY; result(meta, P, run); window.scrollTo(0, y); };
  }
  function view(h) {
    const v = $('#view'); v.onclick = null; v.oninput = null; v.onchange = null;
    X().onLeave(() => { v.onclick = null; v.oninput = null; v.onchange = null; clearInterval(timer); Voice.stop(); });
    const p = h.split('/');
    if (p[0] === 'mock' && p[1]) return paper(p[1], p[2]);
    hub();
  }
  window.XYMock = { view, PAPERS, flat, score, load };
})();
