/* Xinyu (新语), Fresh Mandarin: shell, router and views. Same format as Quilio Chemistry: stage, topic, lecture. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRESH_HOME = '../../';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start');
  let IDX = null, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], files = {}, CUR = null, cleanups = [];
  const done = new Set(store.get('xy.done', []));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const hue = S => `--hue:var(--${S.id})`;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const SPEAK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/></svg>';
  // a topic's big mark: a character for each kind of topic
  const GLYPH = { sound: '音', char: '字', sent: '句', A: '日', B: '家', C: '城', D: '学', E: '世', asp: '了', comp: '得', cmp: '比', spec: '把', link: '和', listen: '听', speak: '说', write: '写', read: '读', dw: '写', gu: '古', essay: '作', topic: '题', acc: '准' };
  const SEAL = { found: '字', topics: '话', grammar: '法', exam: '考', sl: '语', fl: '文' };   // each part's seal
  const ART = window.XYArt;

  /* ---------- speech: the device's own Chinese voice, if it has one ---------- */
  const Say = {
    voice: null, ready: false,
    pick() { if (!window.speechSynthesis) return null; const vs = speechSynthesis.getVoices(); this.ready = vs.length > 0; this.voice = vs.find(v => /^zh[-_]CN/i.test(v.lang) && v.localService) || vs.find(v => /^zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang) && !/HK|yue/i.test(v.lang)) || null; return this.voice; },
    can() { return !!(window.speechSynthesis && (this.voice || this.pick())); },
    say(text) {
      if (!window.speechSynthesis) return false; const v = this.voice || this.pick(); if (!v && this.ready) return false;
      speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(text).replace(/[（(][^)）]*[)）]/g, '')); u.lang = v ? v.lang : 'zh-CN'; if (v) u.voice = v; u.rate = 0.82; speechSynthesis.speak(u); return true;
    },
  };
  if (window.speechSynthesis) { Say.pick(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => Say.pick()); }
  window.XYSay = Say;
  function sayBtn(text) { return `<button type="button" class="say" data-say="${esc(text)}" aria-label="Listen: ${esc(text)}" title="Listen">${SPEAK}</button>`; }
  function toast(msg) { let t = $('#xyToast'); if (!t) { t = document.createElement('p'); t.id = 'xyToast'; t.className = 'xy-toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 3200); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (!b) return; e.preventDefault(); e.stopPropagation(); if (!Say.say(b.dataset.say)) toast('This device has no Chinese voice. Open any video and press “No sound?” for how to add one.'); }, true);

  /* ---------- text ---------- */
  // Chinese in the notes is marked with 〈…〉 when it should be bigger: 〈学生〉 → a larger, ink-coloured span.
  function inline(s) {
    if (!s) return '';
    s = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>')
      .replace(/〈([^〉]+)〉/g, '<span class="zh">$1</span>').replace(/\^\(((?:[^()]|\([^()]*\))*)\)/g, '<sup>$1</sup>');
    return s;
  }
  const plain = s => String(s || '').replace(/\*\*/g, '').replace(/[〈〉]/g, '');
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'Exam tip', note: 'Note', analogy: 'Picture it', culture: 'Culture' };
  function table(rows) {
    const head = rows[0], body = rows.slice(1), rh = head[0] === '';
    return `<div class="tb-wrap"><table class="${rh ? 'rowhead' : ''}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<${rh && i === 0 ? 'th' : 'td'}>${inline(c)}</${rh && i === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  function blocks(B) {
    let h = '', sec = 0;
    for (const b of B) {
      switch (b[0]) {
        case 'h2': sec++; h += `<h2 id="sec-${sec}" data-secno="${sec}"><i>${sec}</i><span>${inline(b[1])}</span></h2>`; break;
        case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'tb': h += table(b[1]); break;
        case 'ex': h += `<div class="ex">${sayBtn(b[1])}<div><p class="ex-zh" lang="zh-CN">${esc(b[1])}</p>${b[2] ? `<p class="ex-py">${esc(b[2])}</p>` : ''}${b[3] ? `<p class="ex-en">${inline(b[3])}</p>` : ''}</div></div>`; break;
        case 'def': { const w = word(b); h += `<div class="call def word">${sayBtn(w.zh)}<div><span class="lbl">New word</span><b class="term" lang="zh-CN">${esc(w.zh)}</b><span class="py">${esc(w.py)}</span> ${inline(w.en)}</div></div>`; break; }
        case 'mol': h += `<figure class="mol"><pre>${esc(b[2])}</pre><figcaption>${inline(b[1])}</figcaption></figure>`; break;
        default: h += `<div class="call ${b[0]}"><span class="lbl">${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
      }
    }
    return h;
  }
  // "!def 学生 | xuéshēng · student" → { zh, py, en }
  function word(d) { const zh = d[1], r = d[2], k = r.indexOf(' · '); return { zh, py: k < 0 ? '' : r.slice(0, k).trim(), en: k < 0 ? r : r.slice(k + 3).trim() }; }

  /* ---------- data ---------- */
  const texts = {}, parts = {};
  const fileText = f => texts[f] || (texts[f] = fetch(f).then(r => { if (!r.ok) { console.warn('Xinyu: missing', f, r.status); return ''; } return r.text(); }).catch(e => { console.warn('Xinyu: failed', f, e); delete texts[f]; return ''; }));
  function apply(S, G) {
    S.all.forEach(L => { const g = G[L.id]; if (!g || L.applied) return; L.applied = true; L.secs = g.b.filter(b => b[0] === 'h2').map(b => b[1]); L.defs = g.b.filter(b => b[0] === 'def').map(word);
      L.secs.forEach(x => SEARCH.push({ L, t: x, k: 1, hay: plain(x).toLowerCase() })); L.defs.forEach(d => SEARCH.push({ L, t: `${d.zh}  ${d.py} · ${d.en}`, k: 2, hay: `${d.zh} ${d.py} ${toneless(d.py)} ${d.en}`.toLowerCase() })); });
  }
  const toneless = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ü/g, 'v');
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
  // the student's own course first (js/track.js); with no answer yet, every part
  const TR = () => window.XYTrack;
  const mine = () => (TR() && TR().get() ? TR().order(IDX.stages) : IDX.stages);
  const keyNotes = () => { const I = TR() && TR().info(); return '../key-notes/#' + ({ fl: 'chinese-first-language', sl: 'chinese-second-language' }[I && I.lang] || 'mandarin'); };   // the notes of the student's own course
  const others = () => (TR() && TR().get() ? TR().others(IDX.stages) : []);

  /* ---------- start screen: the tone model ---------- */
  let tone = null, toneTimer = 0, toneHold = 0;
  function toneLabel(t) {
    $('#toneName').innerHTML = `<b><span lang="zh-CN">${t.zh}</span> ${t.py}</b>${esc(t.name)} · ${esc(t.en)}`;
    $$('#toneChips button').forEach(b => b.classList.toggle('is-on', +b.dataset.v === t.tone));
  }
  function toneCycle() { clearTimeout(toneTimer); if (!tone || tone.reduce) return; toneTimer = setTimeout(() => { if (startEl.hidden) return; if (Date.now() > toneHold) tone.next(); toneCycle(); }, 4200); }
  function startShow() {
    if (!$('#pano').firstChild) $('#pano').innerHTML = ART.pano();
    startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0; homeMore();
    if (!tone && window.Tones) {
      tone = new Tones.View($('#toneCv'), { onChange: toneLabel });
      $('#toneChips').innerHTML = [1, 2, 3, 4, 0].map(k => `<button type="button" data-v="${k}">${k ? 'Tone ' + k : 'Neutral'}</button>`).join('');
      $('#toneChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; toneHold = Date.now() + 40000; tone.set(+b.dataset.v); Snd.tick(); });
      $('#toneHum').addEventListener('click', () => { toneHold = Date.now() + 40000; tone.hum(); });
      $('#toneSay').addEventListener('click', () => { toneHold = Date.now() + 40000; if (!Say.say(tone.cur().zh)) toast('This device has no Chinese voice. Hear the pitch instead, or add a Chinese voice in your system settings.'); });
      $('#toneNext').addEventListener('click', () => { toneHold = Date.now() + 40000; tone.syllable(); Snd.tick(); });
      const note = $('.live-note'); note.addEventListener('toggle', () => { if (note.open) note.scrollIntoView({ block: 'end', behavior: 'smooth' }); });
      tone.set(1, true);
    }
    if (tone) { tone.start(); toneCycle(); }
    askSoon();
  }
  // "What are you learning?": once, after the entrance film, on the start screen
  function askSoon() {
    if (!TR() || !TR().needsAsk() || document.getElementById('trkAsk')) return;
    const go = () => { if (!startEl.hidden && TR().needsAsk() && !document.getElementById('trkAsk')) TR().ask(() => paint()); };
    if ((window.XYIntro && XYIntro.playing) || document.documentElement.classList.contains('intro')) window.addEventListener('xy-intro-done', () => setTimeout(go, 400), { once: true }); else setTimeout(go, 300);
  }
  // everything that depends on the course: the start screen's line, its parts, the tabs, the home sections
  function paint(first) {
    const I = TR() && TR().info(), M = mine();
    $('#startEyebrow').textContent = I ? `${I.zh} · ${I.course}` : 'Mandarin Chinese · Cambridge IGCSE 0509, 0523 and 0547';
    $('#trackNow').innerHTML = I ? `You are learning <b>${esc(I.name)} Chinese</b>, ${esc(I.yearName)}. <button type="button" class="chip" data-track>Change</button>` : `<button type="button" class="chip" data-track>What are you learning? Choose your course</button>`;
    $('#stagePick').innerHTML = M.map(S => `<a href="#${S.hash}" style="${hue(S)}"><em lang="zh-CN" aria-hidden="true">${SEAL[S.id] || '文'}</em><b>${S.label}</b><i>${S.years}</i><i>${plural(S.all.length, 'lesson')}</i></a>`).join('');
    $('#tabs').innerHTML = M.map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label}</a>`).join('') + '<a href="#a-level">A Level</a>';
    $('#knLink').href = $('#knStart').href = keyNotes();
    if (first) return;
    homeBuilt = false; const host = $('#homeMore'); if (host) host.innerHTML = '';
    if (!startEl.hidden) homeMore(); else route();
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-track]')) TR() && TR().ask(() => paint()); });
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; if (tone) tone.stop(); clearTimeout(toneTimer); }

  /* ---------- home, under the tone model ---------- */
  let homeBuilt = false, hmQ = null;
  function allWords() { return ALL.flatMap(L => (L.defs || []).map(d => ({ ...d, L }))); }
  async function hmWord() {
    const box = $('#hmW'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a word…</p>';
    try {
      const S0 = mine()[0]; await stageData(S0); const pool = allWords().filter(w => mine().includes(w.L.stage)); if (!pool.length) throw new Error('none');
      const w = pool[Math.random() * pool.length | 0];
      box.innerHTML = `<div class="hm-word"><div class="hm-word-tile"><b lang="zh-CN">${esc(w.zh)}</b></div><div class="hm-el-facts"><h3>${esc(w.py)}</h3><p>${inline(w.en)}</p><p class="hm-word-from">From <a href="#${w.L.id}">${w.L.stage.label} ${w.L.code} · ${esc(w.L.title)}</a></p><p>${sayBtn(w.zh)} <span class="say-lbl">Listen</span></p></div></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The word did not load. Check your connection.</p>'; }
  }
  async function hmQuestion() {
    const box = $('#hmQ'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a question…</p>';
    const last = BY[store.get('xy.last', '')], S = (last && mine().includes(last.stage) && last.stage) || mine()[0];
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
    const M = mine(), MY = M.flatMap(S => S.all), I = TR() && TR().info(), P = (I || TR().TRACKS.fo).papers;
    const nT = M.reduce((a, s) => a + s.topics.length, 0), nS = MY.reduce((a, l) => a + l.ns, 0), nQ = MY.reduce((a, l) => a + l.q, 0), nW = MY.reduce((a, l) => a + l.nd, 0);
    host.innerHTML = `
      <section class="hm-sec hm-path" id="hmPath"></section>
      <section class="hm-sec hm-parts"><header><p class="kicker">${M.length === 1 ? 'Your course' : 'The parts of your course'}</p><h2>Start where you are.</h2></header><div id="hmResume"></div>
        <div class="hm-stages" id="hmStages"></div></section>
      <section class="hm-sec hm-two hm-try">
        <div class="hm-card panel"><header><p class="kicker">One word</p><h2>Learn a word.</h2></header><div id="hmW"></div><div class="hm-row"><button type="button" class="chip" data-hm="w">Another word</button><a class="chip" href="#flashcards">Flashcards</a></div></div>
        <div class="hm-card panel"><header><p class="kicker">One question</p><h2>Can you get this one?</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button></div></div>
      </section>
      <section class="hm-sec hm-two hm-tools${I && I.lang === 'fl' ? ' hm-one' : ''}">
        ${I && I.lang === 'fl' ? '' : `<a class="hm-card panel hm-go" href="#level"><span class="pic">${ART.tool('level')}</span><p class="kicker">Level test</p><h2>How good is your Chinese?</h2><p>Say how confident you feel, from 1 to 10. The test starts there, gets harder when you are right and easier when you are not, and ends with your level and where to start.</p><span class="chip">Take the level test ${ARROW}</span></a>`}
        <a class="hm-card panel hm-go" href="#videos"><span class="pic">${ART.tool('videos')}</span><p class="kicker">Video lessons</p><h2>Watch, listen, say it back.</h2><p>Every lesson as a video: each idea explained, every new word and example said aloud, then pauses for you to speak and quick checks.</p><span class="chip">Browse the videos ${ARROW}</span></a>
      </section>
      <section class="hm-sec hm-exam"><header><p class="kicker">The exam</p><h2>${P.title}</h2><p>${esc(P.sub)} <a class="chip" href="#mocks">Sit a full mock paper ${ARROW}</a></p></header>
        <div class="hm-papers" style="--n:${P.list.length}">${P.list.map(p => `<a class="hm-paper panel" href="#${p[4]}"><span class="pic">${ART.paper(p[1])}</span><b>${p[0]}</b><h3>${p[1]}</h3><small>${p[2]}</small><p>${p[3]}</p></a>`).join('')}</div></section>
      <section class="hm-sec hm-inside"><header><p class="kicker">Inside every lesson</p><h2>How a lesson works.</h2></header>
        <ol class="hm-how">${[['First look', 'The whole lesson in a few sentences, before any detail.'], ['Notes', 'Every idea in order, with example sentences you can listen to.'], ['New words', 'Characters, pinyin and meaning. They all go into Vocabulary and Flashcards.'], ['What earns the marks', 'The phrases examiners reward, with a mode that hides them so you can test yourself.'], ['Check yourself', 'Original exam-style questions, marked here on your device.']].map((x, i) => `<li><b>${i + 1}</b><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol></section>
      <section class="hm-strip" aria-label="The site in numbers">${[[MY.length, 'lessons'], [nT, 'topics, in syllabus order'], [nS, 'ideas explained'], [nW, I && I.lang === 'fl' ? 'terms to know' : 'words to learn'], [nQ, 'questions, marked here'], [P.list.length, 'papers, explained']].map(f => `<div><b>${f[0].toLocaleString('en-GB')}</b><span>${f[1]}</span></div>`).join('')}</section>
      <footer class="hm-foot"><a href="#mandarin">All lessons</a><a href="#videos">Videos</a><a href="#level">Level test</a><a href="#vocabulary">Vocabulary</a><a href="#flashcards">Flashcards</a><a href="${keyNotes()}">Key notes</a><a href="#${P.list[0][4]}">Exam papers</a><a href="#mocks">Mock papers</a><a href="#start" data-track>Change course</a><a href="#about">About this site</a><a href="${FRESH_HOME}">Fresh home</a></footer>`;
    if (!host._on) host._on = 1, host.addEventListener('click', e => {
      const hm = e.target.closest('[data-hm]'); if (hm) { if (hm.dataset.hm === 'q') hmQuestion(); else hmWord(); Snd.tick(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) {
        const q = hmQ.q, pick = +o.dataset.hmo, ok = pick === q.a, fb = $('#hmQ .fb');
        $$('#hmQ .opts button').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)} <a href="#${hmQ.L.id}">Read the lesson ${ARROW}</a>`; Snd.tick(ok);
      }
    });
    hmWord(); hmQuestion(); homeProgress();
  }
  function homeProgress() {
    const last = BY[store.get('xy.last', '')];
    $('#hmResume').innerHTML = last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : '';
    const I = TR() && TR().info(), path = I ? TR().path(BY, IDX.stages) : [];
    $('#hmPath').hidden = !path.length;
    if (path.length) {
      const left = path.filter(l => !done.has(l.id)), dn = path.length - left.length, show = (left.length ? left : path).slice(0, 6);
      $('#hmPath').innerHTML = `<header><p class="kicker">${esc(I.name)} · ${esc(I.yearName)}</p><h2>Your path.</h2><p>${esc(I.yearNote)} ${dn} of ${path.length} done. <button type="button" class="chip" data-track>Change course or year</button></p></header>
        <div class="meter hm-path-m"><i style="--v:${pc(dn, path.length)}%"></i></div>
        <ol class="hm-path-list">${show.map(l => `<li style="${hue(l.stage)}"><a class="panel${done.has(l.id) ? ' is-done' : ''}" href="#${l.id}"><b>${l.stage.label} ${l.code}</b><span>${esc(l.title)}</span><small>${esc(l.blurb || '')}</small></a><a class="hm-path-v" href="#video/${l.id}" aria-label="Video: ${esc(l.title)}" title="Watch the video">▶</a></li>`).join('')}</ol>`;
    }
    $('#hmStages').innerHTML = mine().map(S => { const d = stageDone(S); return `<a class="hm-stage panel" href="#${S.hash}" style="${hue(S)}"><span class="pic">${ART.stage(S)}</span><b>${S.label} <span lang="zh-CN" class="zh-s">${S.zh}</span></b><span>${S.years} · ${esc(S.spec)}</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><small>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lesson')} · ${d} done</small></a>`; }).join('');
  }

  /* ---------- views ---------- */
  // the top of every page: a stretch of the scroll in its part's colour, with the way back, the title and the scene
  function band({ S, cls = '', crumbs: c = '', kicker = '', h1, p = '', art = '', more = '' }) {
    return `<section class="band ${cls}" data-part="${S ? S.id : 'ink'}"${S ? ` style="${hue(S)}"` : ''}>${art ? `<div class="band-art">${art}</div>` : ''}<div class="band-in">${c ? crumbs(c) : ''}<header class="page-head">${kicker ? `<p class="kicker">${kicker}</p>` : ''}<h1>${h1}</h1>${p ? `<p>${p}</p>` : ''}</header>${more}</div></section>`;
  }
  function crumbs(ps) { return `<nav class="crumbs" aria-label="Breadcrumb">${ps.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  function vAbout() {
    document.title = 'About · Xinyu Mandarin';
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0);
    view.innerHTML = `${band({ crumbs: [['#mandarin', 'Mandarin'], ['', 'About']], h1: 'About Xinyu <span lang="zh-CN" class="zh-s">新语</span>', p: 'Xinyu means “fresh language”. It is Fresh\'s site for three Cambridge IGCSE Chinese courses: First Language Chinese (0509), Chinese as a Second Language (0523) and Mandarin Chinese as a foreign language (0547), for Year 9 to Year 11. It is built in the same format as Quilio Chemistry: parts, numbered topics and lessons, in syllabus order.', art: ART.tool('about') })}<div class="page">
      <div class="facts" style="margin-bottom:26px">${[[IDX.stages.length, 'parts'], [nT, 'topics'], [ALL.length, 'lessons'], [nS, 'ideas explained']].map(f => `<div class="fact panel"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
      <div class="prose">
        <h2>How it is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}</strong></a> (${s.years}): ${esc(s.sub)}. ${plural(s.topics.length, 'topic')}, ${plural(s.all.length, 'lesson')}.</li>`).join('')}</ul>
        <h2>Honest notes</h2>
        <ul><li>First Language follows the 0509 syllabus for 2026 and 2027, and Second Language the 0523 syllabus for 2026 and 2027. For 0547, the topics follow the five topic areas of the syllabus for 2025 to 2027, and the grammar follows its list of grammar and structures (Parts 1 and 2). The exam lessons use the syllabus's own description of each paper.</li><li>The questions are original. They are not past-paper questions. Written answers are marked by looking for key words, so always compare yours with the model answer.</li><li>Characters are simplified, as in the exam, with pinyin beside new words.</li><li>Listening uses your device's own Chinese voice, if it has one. Nothing is recorded or sent.</li><li>Your ticks for finished lessons and your flashcard progress stay in this browser only.</li></ul>
      </div></div>`;
  }

  function vHome() {
    document.title = 'Xinyu Mandarin';
    const last = BY[store.get('xy.last', '')];
    view.innerHTML = `${band({ cls: 'is-home', h1: mine().length === 1 ? 'Your course, part by part.' : mine().length + ' parts, one straight path.', p: `Pick a part, then a topic, then a lesson.${mine()[0] && mine()[0].id === 'found' ? ' Foundations first if you are new; the exam lessons last, when you know the words.' : ''}`, art: ART.tool('course') })}<div class="page">
      ${last ? `<div class="resume panel" style="${hue(last.stage)}"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : ''}
      <div class="board" style="--n:${mine().length}">${mine().map(S => { const d = stageDone(S); return `<section class="col panel" style="${hue(S)}" aria-label="${S.label}">
        <a class="pic" href="#${S.hash}" tabindex="-1" aria-hidden="true">${ART.stage(S)}</a><div class="col-head"><h2><a href="#${S.hash}">${S.label} <span lang="zh-CN" class="zh-s">${S.zh}</span></a></h2><p>${S.years} · ${esc(S.spec)}</p></div>
        <div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div>
        <div class="col-stat"><span>${plural(S.topics.length, 'topic')} · ${plural(S.all.length, 'lesson')}</span><span>${d} done</span></div>
        <ol>${S.topics.map(T => `<li><a href="#${T.hash}"><b>${T.n}</b><span>${esc(T.title)}</span><i>${T.lectures.length}</i></a></li>`).join('')}</ol></section>`; }).join('')}</div>
      ${others().length ? `<p class="board-more">Other courses: ${others().map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label} (${S.years})</a>`).join(' · ')} · <button type="button" class="chip" data-track>Change what you are learning</button></p>` : ''}
      <div class="toolrow"><a class="toolcard panel" href="#start"><b>Mandarin home</b><span>The tone model, a word and a question, on one page.</span></a><a class="toolcard panel" href="#vocabulary"><b>Vocabulary</b><span>Every new word from every lesson, with pinyin and a listen button. Search in English, pinyin or characters.</span></a><a class="toolcard panel" href="#flashcards"><b>Flashcards</b><span>See the character, say it, flip. The words you miss come back sooner.</span></a>${(() => { const I = TR() && TR().info(), L0 = I && I.lang !== 'fo' && BY[I.papers.list[0][4]]; return L0 ? `<a class="toolcard panel" href="#${L0.id}"><b>Exam papers</b><span>${esc(I.papers.title)} Start with ${esc(L0.title)}.</span></a>` : '<a class="toolcard panel" href="#exam"><b>Exam papers</b><span>How Papers 1 to 4 work, and what earns the marks in each.</span></a>'; })()}<a class="toolcard panel" href="#about"><b>About</b><span>What the site follows, and what it does not do.</span></a></div>
    </div>`;
  }

  const lectRow = l => `<li><a href="#${l.id}" class="${done.has(l.id) ? 'is-done' : ''}"><span class="tick">${TICK}</span><b>${l.code}</b><span>${esc(l.title)}</span><i>${l.mins} min</i></a></li>`;
  const glyph = T => `<span class="topic-glyph" lang="zh-CN" aria-hidden="true">${GLYPH[T.domain] || '文'}</span>`;
  function vStage(S) {
    document.title = `${S.label} · Xinyu Mandarin`;
    const d = stageDone(S);
    view.innerHTML = `${band({ S, cls: 'is-stage', crumbs: [['#mandarin', 'Mandarin'], ['', S.label]], kicker: S.years, h1: `${S.label} <span lang="zh-CN" class="zh-s">${S.zh}</span>`, p: `${esc(S.sub)}. ${esc(S.source)}`, art: ART.stage(S), more: `
        <div class="stage-meta"><span>${d} of ${S.all.length} lessons done</span><div class="meter"><i style="--v:${pc(d, S.all.length)}%"></i></div><span>${plural(S.topics.length, 'topic')} · ${S.all.reduce((a, l) => a + l.ns, 0)} ideas · ${S.all.reduce((a, l) => a + l.q, 0)} questions</span></div>` })}<div class="page topics" style="${hue(S)}">
      ${S.topics.map(T => `<section class="topic panel"><a class="topic-no" href="#${T.hash}" tabindex="-1" aria-hidden="true">${ART.topic(T)}<b>${T.n}</b>${glyph(T)}</a><div class="topic-main"><h2><a href="#${T.hash}">${esc(T.title)}</a><small>${plural(T.lectures.length, 'lesson')}</small></h2><ol class="lect-list">${T.lectures.map(lectRow).join('')}</ol></div></section>`).join('')}
    </div>`;
  }

  function vTopic(T) {
    const S = T.stage, i = S.topics.indexOf(T), prev = S.topics[i - 1], next = S.topics[i + 1];
    document.title = `${T.title} · Xinyu Mandarin`;
    view.innerHTML = `${band({ S, crumbs: [['#mandarin', 'Mandarin'], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]], kicker: `${S.label} · Topic ${T.n}`, h1: `${esc(T.title)} ${glyph(T)}`, p: `${plural(T.lectures.length, 'lesson')} and ${T.lectures.reduce((a, l) => a + l.ns, 0)} ideas. Work through them in order.`, art: ART.topic(T) })}<div class="page" style="${hue(S)}">
      <div class="cards">${T.lectures.map(l => `<a class="lcard panel" href="#${l.id}"><div class="lcard-top"><b>${l.code}</b>${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : ''}</div><h3>${esc(l.title)}</h3><p>${esc(l.blurb)}</p><ul data-secs="${l.id}">${(l.secs || []).map(x => `<li>${inline(x)}</li>`).join('')}</ul><div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.nd, 'new word')}</span><span>${plural(l.q, 'question')}</span></div></a>`).join('')}</div>
      <nav class="lect-nav" aria-label="Topics">${prev ? `<a href="#${prev.hash}"><small>Previous topic</small><b>${prev.n} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next topic</small><b>${next.n} · ${esc(next.title)}</b></a>` : '<span></span>'}</nav>
    </div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && l.secs && !ul.children.length) ul.innerHTML = l.secs.map(x => `<li>${inline(x)}</li>`).join(''); }); }).catch(() => { });
  }

  function quizHtml(rec) {
    let h = '';
    rec.c.forEach((q, i) => { h += `<div class="q" data-k="c" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`; });
    rec.q.forEach((q, i) => { h += `<div class="q" data-k="q" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea id="qq-${i}" lang="zh-CN" aria-label="Your answer" placeholder="Write your answer (in Chinese where the question asks), then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">Show mark scheme</button></div><div class="fb" hidden></div></div>`; });
    return h;
  }

  async function vLecture(L) {
    const S = L.stage, T = L.topic, k = S.all.indexOf(L), prev = S.all[k - 1], next = S.all[k + 1]; store.set('xy.last', L.id); CUR = null;
    document.title = `${L.title} · Xinyu Mandarin`;
    const side = `<aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>${S.label} · Topic ${T.n}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 style="margin-top:10px">Go to</h4><a href="#${T.hash}" style="grid-template-columns:1fr">Topic ${T.n} overview</a><a href="#${S.hash}" style="grid-template-columns:1fr">All ${S.label} topics</a></div></aside>`;
    view.innerHTML = `${band({ S, cls: 'is-lesson', crumbs: [['#mandarin', 'Mandarin'], ['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]], h1: esc(L.title), art: ART.topic(T), more: `<div class="lect-tags"><span class="tag">${S.label} ${L.code}</span><span>${L.mins} min read</span><span>${plural(L.ns, 'idea')}</span><span>${plural(L.nd, 'new word')}</span><span>${plural(L.q, 'question')}</span></div>` })}<div class="lecture" style="${hue(S)}">${side}<article class="sheet">
      <header class="lect-head"><div class="first-look" id="firstLook"><span class="lbl">First look</span>Loading the lesson…</div></header><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel" id="tocBox"><h4>In this lesson</h4></div></aside></div>`;
    let rec;
    try { rec = (await lectData(L))[L.id]; } catch (e) { rec = null; }
    if (!here(L.id)) return;
    if (!rec) { $('#firstLook').innerHTML = '<span class="lbl">Could not load</span>This lesson did not load. Check your connection and <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec };
    $('#tocBox').innerHTML = '<h4>In this lesson</h4>' + L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${inline(x)}</span></a>`).join('') + (L.defs.length ? `<a href="#${L.id}" data-jump="wordsBlock"><span>New words</span></a>` : '');
    $('#firstLook').innerHTML = `<span class="lbl">First look</span>${inline(rec.s)}`;
    const isDone = done.has(L.id);
    const vmin = window.XYV ? window.XYV.mins(window.XYV.build(L, rec)) : 0;
    $('#lectBody').innerHTML = `
      ${vmin ? `<a class="vl-banner" href="#video/${L.id}"><span class="vl-play" aria-hidden="true">▶</span><span><b>Watch the video lesson</b><small>About ${vmin} minutes · every example said aloud, with captions and pauses for you to speak</small></span></a>` : ''}
      <div class="sec-chips" role="group" aria-label="Jump to an idea">${L.secs.map((s, i) => `<button type="button" class="chip" data-sec="${i + 1}">${i + 1}. ${esc(plain(s))}</button>`).join('')}</div>
      <div class="notes">${blocks(rec.b)}</div>
      ${L.defs.length ? `<section class="block" id="wordsBlock"><h2>New words in this lesson <a class="chip" href="#flashcards/${L.id}">Practise them as flashcards</a></h2><div class="wordlist">${L.defs.map(d => `<div class="wl-row">${sayBtn(d.zh)}<b lang="zh-CN">${esc(d.zh)}</b><span class="py">${esc(d.py)}</span><span>${inline(d.en)}</span></div>`).join('')}</div></section>` : ''}
      ${rec.f.length ? `<section class="block"><h2>Patterns to know</h2><div class="formulas">${rec.f.map(f => `<div><span lang="zh-CN" class="pat">${esc(f[0])}</span><span>${inline(f[1])}</span></div>`).join('')}</div></section>` : ''}
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block"><h2>What earns the marks <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">Say or write the left side in Chinese, then check. The highlighted words are the ones that score.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd lang="zh-CN">${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${L.q ? `<section class="block"><h2>Check yourself</h2><p class="sub">Original questions in the exam style, marked here on your device.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it, said the examples aloud, tried the questions?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <nav class="lect-nav" aria-label="Lessons">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${prev.code} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${next.code} · ${esc(next.title)}</b></a>` : `<a href="#${S.hash}"><small>End of ${S.label}</small><b>Back to all topics</b></a>`}</nav>`;
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
    }
  }

  /* ---------- vocabulary: every new word on the site ---------- */
  function vVocab() {
    document.title = 'Vocabulary · Xinyu Mandarin';
    view.innerHTML = `${band({ crumbs: [['#mandarin', 'Mandarin'], ['', 'Vocabulary']], h1: 'Vocabulary <span lang="zh-CN" class="zh-s">词汇</span>', p: 'Every new word from every lesson, in lesson order. Search in English, in pinyin (with or without tone marks) or in characters. Press the speaker to listen.', art: ART.tool('vocab') })}<div class="page">
      <div class="filterbar"><input id="vocFilter" type="search" placeholder="Filter: family, jia, 家" aria-label="Filter words" autocomplete="off">${IDX.stages.map(S => `<a class="chip" href="#vocabulary" data-jump="voc-${S.id}" style="${hue(S)}">${S.label}</a>`).join('')}<a class="chip" href="#flashcards">Flashcards ${ARROW}</a></div>
      <div class="defs">${mine().concat(others()).map(S => `<section id="voc-${S.id}" style="${hue(S)}"><h2>${S.label} <small style="font-size:14px;color:var(--ink-3)">${S.all.reduce((a, l) => a + l.nd, 0)}</small></h2><div class="voc-list" data-voc="${S.id}"><p class="def-wait">Loading the ${S.label} words…</p></div></section>`).join('')}</div></div>`;
    const input = $('#vocFilter'), filt = () => { const q = input.value.trim().toLowerCase(), q2 = toneless(q).replace(/\s+/g, ''); $$('.voc-item').forEach(a => a.hidden = !!q && !a.dataset.t.includes(q) && !a.dataset.t.includes(q2)); $$('.defs section').forEach(x => x.hidden = !!q && !$$('.voc-item:not([hidden])', x).length); };
    input.addEventListener('input', filt);
    IDX.stages.forEach(S => { const box = $(`[data-voc="${S.id}"]`); stageData(S).then(() => { if (!here('vocabulary') || !box.isConnected) return; box.innerHTML = S.all.flatMap(l => (l.defs || []).map(d => `<div class="voc-item panel" data-t="${esc(`${d.zh} ${d.py} ${toneless(d.py)} ${toneless(d.py).replace(/\s+/g, '')} ${plain(d.en)}`.toLowerCase())}">${sayBtn(d.zh)}<b lang="zh-CN">${esc(d.zh)}</b><span class="py">${esc(d.py)}</span><span class="en">${inline(d.en)}</span><a href="#${l.id}">${S.label} ${l.code}</a></div>`)).join(''); filt(); }).catch(() => { box.innerHTML = '<p class="def-wait">These words did not load. Check your connection and open this page again.</p>'; }); });
  }

  /* ---------- flashcards: character first; the ones you miss come back sooner ---------- */
  function vCards(h) {
    document.title = 'Flashcards · Xinyu Mandarin';
    const only = h.split('/')[1], L0 = BY[only];
    view.innerHTML = `${band({ cls: 'is-cards', crumbs: [['#mandarin', 'Mandarin'], ['', 'Flashcards']], h1: 'Flashcards <span lang="zh-CN" class="zh-s">卡片</span>', p: `${L0 ? `The new words of ${L0.stage.label} ${L0.code}, ${esc(L0.title)}.` : 'Every word on the site.'} See the character, say it out loud, then flip. Words you miss come back sooner; words you know come back later.`, art: ART.tool('cards') })}<div class="page fc-page">
      <div class="fc-opts"><div class="seg" role="group" aria-label="Show first"><button type="button" class="is-on" data-fc-mode="zh">Characters first</button><button type="button" data-fc-mode="en">English first</button></div>${L0 ? `<a class="chip" href="#flashcards">All words</a>` : `<select id="fcStage" aria-label="Which words"><option value="">All words</option>${IDX.stages.map(S => `<option value="${S.id}">${S.label}</option>`).join('')}</select>`}</div>
      <div id="fcHost"><p class="def-wait">Loading the words…</p></div></div>`;
    const box = store.get('xy.cards', {}); let mode = 'zh', pool = [], cur = null, flipped = false, seen = 0, right = 0;
    const key = d => d.zh;
    function pick() {
      const now = Date.now(), due = pool.filter(d => !box[key(d)] || box[key(d)].due <= now);
      const from = due.length ? due : pool; cur = from[Math.random() * from.length | 0]; flipped = false; draw();
    }
    function draw() {
      const host = $('#fcHost'); if (!host) return; if (!cur) { host.innerHTML = '<p class="def-wait">No words here yet.</p>'; return; }
      const n = pool.filter(d => box[key(d)] && box[key(d)].lv >= 3).length;
      const front = mode === 'zh' ? `<b class="fc-zh" lang="zh-CN" style="--n:${cur.zh.length}">${esc(cur.zh)}</b>` : `<b class="fc-en">${inline(cur.en)}</b>`;
      const back = `<b class="fc-zh" lang="zh-CN" style="--n:${cur.zh.length}">${esc(cur.zh)}</b><span class="fc-py">${esc(cur.py)}</span><span class="fc-en2">${inline(cur.en)}</span><a href="#${cur.L.id}">${cur.L.stage.label} ${cur.L.code} · ${esc(cur.L.title)}</a>`;
      host.innerHTML = `<div class="fc panel${flipped ? ' is-flipped' : ''}"><div class="fc-face">${flipped ? back : front}</div>${sayBtn(cur.zh)}</div>
        <div class="fc-row">${flipped ? `<button type="button" class="btn small ghost" data-fc="again">Again</button><button type="button" class="btn small" data-fc="knew">I knew it</button>` : `<button type="button" class="btn small" data-fc="flip">Flip</button>`}</div>
        <p class="fc-stat">${pool.length} words · ${n} known well · this session ${right} of ${seen}</p>`;
    }
    function grade(ok) {
      const k = key(cur), b = box[k] || { lv: 0, due: 0 }; b.lv = ok ? Math.min(6, b.lv + 1) : 0; b.due = Date.now() + (ok ? [1, 5, 30, 180, 1440, 4320, 10080][b.lv] * 60000 : 30000); box[k] = b; store.set('xy.cards', box);
      seen++; if (ok) { right++; if (b.lv === 3) void window.FreshPoints?.earn('Mandarin', 2, 'Word learned', 'card:' + k); } Snd.tick(ok); pick();
    }
    const onClick = e => {
      const m = e.target.closest('[data-fc-mode]'); if (m) { mode = m.dataset.fcMode; $$('[data-fc-mode]').forEach(b => b.classList.toggle('is-on', b === m)); draw(); return; }
      const a = e.target.closest('[data-fc]'); if (a) { if (a.dataset.fc === 'flip') { flipped = true; draw(); } else grade(a.dataset.fc === 'knew'); return; }
      if (e.target.closest('.fc') && !e.target.closest('a,button') && !flipped) { flipped = true; draw(); }
    };
    const onKey = e => { if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || !cur) return; if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!flipped) { flipped = true; draw(); } } else if (flipped && (e.key === '1' || e.key === 'ArrowLeft')) grade(false); else if (flipped && (e.key === '2' || e.key === 'ArrowRight')) grade(true); };
    view.addEventListener('click', onClick); document.addEventListener('keydown', onKey);
    cleanups.push(() => { view.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); });
    const load = sid => { pool = allWords().filter(d => L0 ? d.L === L0 : !sid || d.L.stage.id === sid); pick(); };
    (L0 ? lectData(L0) : allData()).then(() => { if (!view.isConnected || !location.hash.startsWith('#flashcards')) return; load(''); const sel = $('#fcStage'); if (sel) sel.addEventListener('change', () => load(sel.value)); }).catch(() => { const host = $('#fcHost'); if (host) host.innerHTML = '<p class="def-wait">The words did not load. Check your connection.</p>'; });
  }

  /* ---------- marking ---------- */
  // keeps letters with tone marks and Chinese characters, so "学生" and "xuéshēng" can both be looked for
  const norm = s => ' ' + String(s).toLowerCase().replace(/[^a-z0-9%À-ɏ㐀-鿿]+/g, ' ').trim() + ' ';
  // Copying the passage back is not an answer. The copied runs (8 or more characters of the question's own text, not in the
  // model answer) are taken out before marking when they make up most of the answer and more than a lifted phrase would need.
  function unlift(t, src, model) {
    const Q = norm(src), Mo = norm(model || ''), runs = [], n = t.replace(/ /g, '').length;
    for (let i = 0; i < t.length;) {
      if (t[i] === ' ') { i++; continue; }
      let L = 0; while (i + L < t.length && Q.includes(t.slice(i, i + L + 1))) L++;
      if (L >= 8 && !Mo.includes(t.slice(i, i + L).trim())) { runs.push([i, L]); i += L; } else i++;
    }
    const c = runs.reduce((a, r) => a + t.slice(r[0], r[0] + r[1]).replace(/ /g, '').length, 0), m = Mo.replace(/ /g, '').length;
    if (!c || c < 0.6 * n || c <= Math.max(16, 1.2 * m)) return { t, cut: 0 };
    let out = t; runs.slice().reverse().forEach(([i, L]) => { out = out.slice(0, i) + ' '.repeat(L) + out.slice(i + L); });
    return { t: ' ' + out.replace(/\s+/g, ' ').trim() + ' ', cut: c };
  }
  function hit(text, keys) {
    if (!keys) return false;
    return keys.split(' & ').every(grp => { grp = grp.trim(); const neg = grp[0] === '!'; if (neg) grp = grp.slice(1);
      const any = grp.split('|').some(k => { k = k.trim(); const whole = k[0] === '='; if (whole) k = k.slice(1); const kn = norm(k).trim(); return kn && (whole ? text.includes(' ' + kn + ' ') : text.includes(kn)); });
      return neg ? !any : any; });
  }
  function onQuiz(e) {
    const qEl = e.target.closest('.q'); if (!qEl || !CUR) return false; const kind = qEl.dataset.k, i = +qEl.dataset.i, fb = $('.fb', qEl), rec = CUR.rec;
    const o = e.target.closest('[data-o]'), act = e.target.closest('[data-act]');
    const reward = (amount, label) => window.FreshPoints && window.FreshPoints.earn('Mandarin', amount, label, 'practice:' + CUR.L.id + ':' + kind + ':' + i);
    if (kind === 'c' && o) {
      const q = rec.c[i], pick = +o.dataset.o, ok = pick === q.a;
      if (ok) void reward(3, 'Correct quiz answer');
      $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)}`; Snd.tick(ok); return true;
    }
    if (kind === 'q' && act) {
      const q = rec.q[i], txt = $('textarea', qEl).value.trim(), model = `<p style="margin-top:8px"><b>Model answer.</b> <span lang="zh-CN">${inline(q.a)}</span></p>`;
      if (act.dataset.act === 'model' || !txt) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>Mark scheme${q.p.length > q.k ? `: any ${q.k} from` : ''}</b><ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>${model}`; return true; }
      const lift = unlift(norm(txt), q.q, q.a), t = lift.t, hits = q.p.map(p => hit(t, p[1])), score = Math.min(q.k, hits.filter(Boolean).length);
      if (score > 0) void reward(10, 'Written practice marked');
      fb.hidden = false; fb.className = 'fb ' + (score === q.k ? 'ok' : score ? '' : 'no'); fb.innerHTML = `<b>${score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}<ul class="pts">${q.p.map((p, k) => `<li class="${hits[k] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul>${lift.cut ? '<p style="margin-top:6px"><b>Long stretches copied from the question were not counted.</b> Lift only the words that answer: the examiner credits those, not the passage written out again.</p>' : ''}${model}<p style="margin-top:6px;color:var(--ink-3);font-size:14px">Marked by looking for key words and characters, so check your answer against the model as well. A wrong character can still be counted here; in the exam it may not be.</p>`; Snd.tick(score === q.k);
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
    if (act.dataset.act === 'test') { const ms = $('.ms', view), on = !ms.classList.contains('is-test'); ms.classList.toggle('is-test', on); $$('dd', ms).forEach(d => d.classList.remove('is-open')); act.textContent = on ? 'Show all answers' : 'Test yourself'; act.setAttribute('aria-pressed', on); act.classList.toggle('is-on', on); }
    if (act.dataset.act === 'done' && CUR) {
      const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('xy.done', [...done]); const on = done.has(id);
      if (on && window.FreshPoints) void window.FreshPoints.earn('Mandarin', 10, 'Lesson completed', 'lecture:' + id);
      act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, said the examples aloud, tried the questions?';
      $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); }); Snd.tick(on);
    }
  });

  // mock papers: js/mock.js is loaded only when they are opened
  let mockJs = null;
  function mockView(h) {
    if (window.XYMock) return window.XYMock.view(h);
    view.innerHTML = '<div class="page"><p class="def-wait">Opening the mock papers…</p></div>';
    mockJs = mockJs || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/mock.js?v=4'; s.onload = ok; s.onerror = () => { mockJs = null; no(); }; document.head.append(s); });
    mockJs.then(() => { const now = decodeURIComponent(location.hash.slice(1)); if (now === h) window.XYMock.view(h); }, () => { view.innerHTML = '<div class="page"><p class="def-wait">The mock papers did not load. Check your connection, then reload.</p></div>'; });
  }

  /* ---------- router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); if (window.speechSynthesis) speechSynthesis.cancel(); document.title = 'Xinyu Mandarin';
    if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } }
    if (!h || h === 'start' || h === 'enter') return startShow();
    startHide(); let st = null;
    if (/^a-level(\/|$)/.test(h)) return;   // ../a-level/embed.js shows these
    if (h === 'mandarin') vHome(); else if (h === 'about') vAbout(); else if (h === 'vocabulary') vVocab(); else if (h === 'flashcards' || h.startsWith('flashcards/')) vCards(h);
    else if (h === 'videos') window.XYV.hub(); else if (h.startsWith('video/') && BY[h.slice(6)]) { window.XYV.view(BY[h.slice(6)]); st = BY[h.slice(6)].stage.hash; } else if (h === 'level' || h.startsWith('level/')) window.XYLevel.view(h);
    else if (h === 'mocks' || h.startsWith('mock/')) { mockView(h); st = 'mocks'; }
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h]); st = BY[h].stage.hash; } else vHome();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + st));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', h === a.dataset.tool || h.startsWith(a.dataset.tool + '/') || (a.dataset.tool === 'mocks' && h.startsWith('mock/'))));
    window.scrollTo(0, 0);
  }

  /* ---------- search ---------- */
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() {
    const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch();
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t) || x.hay.includes(toneless(t)))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12);
    resEl.hidden = false;
    resEl.innerHTML = out.length ? out.map((x, i) => `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${x.L.stage.label} ${x.L.code}</b><span>${esc(plain(x.t))}${x.k ? `<em>${x.k === 2 ? 'word' : 'idea'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “family”, “jia” or “家”.</div>';
  }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- sound: off until asked for. A soft drone and plucked notes of the pentatonic scale. ---------- */
  const Snd = {
    on: false, ctx: null, master: null, nodes: [], timer: 0,
    toggle() { if (this.on) this.stop(); else this.start(); $$('.snd').forEach(b => b.setAttribute('aria-pressed', String(this.on))); },
    start() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = this.ctx || new AC(); if (c.resume) c.resume();
        const m = this.master = c.createGain(); m.gain.setValueAtTime(0, c.currentTime); m.gain.linearRampToValueAtTime(0.5, c.currentTime + 1.6); m.connect(c.destination);
        this.nodes = [146.83, 220].map((f, i) => { const o = c.createOscillator(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.value = 0.026; l.frequency.value = 0.04 + i * 0.03; lg.gain.value = 0.014; l.connect(lg); lg.connect(g.gain); o.connect(g); g.connect(m); o.start(); l.start(); return [o, l]; });
        this.on = true;
        const SCALE = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99];   // D pentatonic: gong shang jue zhi yu
        const pluck = () => { if (!this.on) return; const t = c.currentTime, f = SCALE[Math.random() * SCALE.length | 0]; [1, 2.01].forEach((mul, k) => { const o = c.createOscillator(), g = c.createGain(); o.type = k ? 'sine' : 'triangle'; o.frequency.setValueAtTime(f * mul, t); o.frequency.exponentialRampToValueAtTime(f * mul * (Math.random() < .3 ? 1.06 : 1), t + 0.4); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(k ? 0.012 : 0.04, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6); o.connect(g); g.connect(m); o.start(t); o.stop(t + 1.7); }); this.timer = setTimeout(pluck, 900 + Math.random() * 2600); };
        pluck();
      } catch (e) { this.on = false; }
    },
    stop() { this.on = false; clearTimeout(this.timer); try { const c = this.ctx, m = this.master, ns = this.nodes; m.gain.cancelScheduledValues(c.currentTime); m.gain.setValueAtTime(m.gain.value, c.currentTime); m.gain.linearRampToValueAtTime(0, c.currentTime + 0.4); setTimeout(() => { ns.forEach(p => p.forEach(o => { try { o.stop(); } catch (e) { } })); try { m.disconnect(); } catch (e) { } }, 500); } catch (e) { } },
    tick(good) { if (!this.on) return; try { const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(good === false ? 220 : good ? 880 : 659.25, t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.2); } catch (e) { } },
  };
  document.addEventListener('click', e => { if (e.target.closest('.snd')) Snd.toggle(); });

  /* ---------- behind every page: a few plum petals drifting down (light: 14 shapes, 30 frames a second, none on the home screen) ---------- */
  function petals() {
    const c = $('#air'), g = c.getContext('2d'), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, P = []; let W = 0, H = 0, last = 0;
    function size() { W = window.innerWidth; H = window.innerHeight; c.width = W; c.height = H; }
    size(); for (let i = 0; i < 14; i++) P.push({ x: Math.random() * W, y: Math.random() * H, a: Math.random() * 6.283, va: (Math.random() - .5) * .8, vx: 6 + Math.random() * 10, vy: 9 + Math.random() * 12, z: .6 + Math.random() * .8, ph: Math.random() * 6.283 });
    function draw(dt) {
      g.clearRect(0, 0, W, H);
      for (const p of P) {
        p.ph += dt; p.x += (p.vx * .5 + Math.sin(p.ph * .9) * 9) * dt * p.z; p.y += p.vy * dt * p.z; p.a += p.va * dt;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; } if (p.x > W + 20) p.x = -20;
        const r = 5.2 * p.z; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.scale(1, .55 + .45 * Math.abs(Math.sin(p.ph * 1.3)));
        g.fillStyle = `rgba(255,255,255,${.28 + .2 * p.z})`; g.beginPath(); g.moveTo(0, -r); g.quadraticCurveTo(r, -r * .2, 0, r); g.quadraticCurveTo(-r, -r * .2, 0, -r); g.fill(); g.restore();
      }
    }
    function frame(t) { requestAnimationFrame(frame); if (document.hidden || !startEl.hidden || t - last < 33) return; const dt = Math.min(.1, (t - last) / 1000); last = t; draw(dt); }
    window.addEventListener('resize', () => { size(); draw(0); }); draw(0); if (!still) requestAnimationFrame(frame);
  }

  window.XY = { norm, hit, unlift, mine, others, blocks, inline, plain, esc, store, done, ALL, BY, band, cur: () => CUR, stageData, lectData, allData, crumbs, sayBtn, toast, hue, plural, tick: ok => Snd.tick(ok), onLeave: f => cleanups.push(f), glyphOf: L => GLYPH[L.topic.domain] || '文', get IDX() { return IDX; } };

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=5'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { startEl.hidden = true; view.hidden = false; view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lesson list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    paint(true); petals(); window.addEventListener('hashchange', route); route();
    window.dispatchEvent(new Event('fresh-science-ready'));   // hides Fresh's loading screen and starts the entrance film
    const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
    setTimeout(() => idle(() => IDX.stages.reduce((p, S) => p.then(() => new Promise(ok => idle(ok))).then(() => stageData(S)).catch(() => { }), Promise.resolve())), 4000);
  }
  boot();
})();
