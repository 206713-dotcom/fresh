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
  const hue = S => `--hue:var(--${S.id});--deep:var(--${S.id}-d);--sky:var(--${S.id}-s);--viv:var(--${S.id}-v)`;   // the part's colour, its night, its sky and its bright tint
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const SPEAK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6"/></svg>';
  // a topic's big mark: a character for each kind of topic
  const GLYPH = { sound: '音', char: '字', sent: '句', A: '日', B: '家', C: '城', D: '学', E: '世', asp: '了', comp: '得', cmp: '比', spec: '把', link: '和', listen: '听', speak: '说', write: '写', read: '读', dw: '写', gu: '古', essay: '作', topic: '题', acc: '准' };
  const ART = window.XYArt;
  // the site's own marks: a red seal with a number, a string of lanterns that light as lessons are done, a character on practice paper
  const stamp = n => `<b class="stamp">${n}</b>`;
  const lanterns = (d, n, words = 1) => { const k = Math.min(n, 15), on = d ? Math.max(1, Math.floor(d / n * k)) : 0; return `<div class="lans"><span class="lan-s" aria-hidden="true">${Array.from({ length: k }, (_, i) => `<i${i < on ? ' class="on"' : ''}></i>`).join('')}</span>${words ? `<small>${d} of ${n} lessons done</small>` : `<small>${d} of ${n}</small>`}</div>`; };
  const paper = (id, cap = 1) => { const [z, py, en] = ART.char(id); return `<span class="sheet-ch">${ART.sheet(z)}${cap ? `<span class="cap"><i>${py}</i> ${en}</span>` : ''}</span>`; };
  const pic = art => `<span class="pic" aria-hidden="true">${art}</span>`;
  const ICON = Object.fromEntries(Object.entries({ key: 'M12 3.500l2.500 5.300 5.800.7-4.300 4 1.200 5.800L12 16.400l-5.200 2.900L8 13.500l-4.300-4 5.800-.7z', warn: 'M12 4 21 19.500H3zM12 10v4.500M12 17v.2', exam: 'M7 3.500h7.500L19 8v12.500H7zM9.500 13.500l2 2 4-4', note: 'M5 5h14v10l-4.500 4.500H5zM19 15h-4.500v4.500', analogy: 'M4 19l5.500-8 4 5 2.500-3 4 6zM16.500 8.500a1.700 1.700 0 1 0 .01 0', culture: 'M12 3v2.500M7.500 5.500h9M6.500 8.500c-3 3.500-1.500 8.500 5.500 8.500s8.500-5 5.500-8.500zM8.500 17h7M12 17v4M12 8.500V17' }).map(([k, d]) => [k, `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`]));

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
    let h = '', sec = 0, inWords = false;
    for (const b of B) {
      if ((b[0] === 'def') !== inWords) { inWords = !inWords; h += inWords ? '<div class="words">' : '</div>'; }
      switch (b[0]) {
        case 'h2': sec++; h += `<h2 id="sec-${sec}" data-secno="${sec}"><i class="stamp">${sec}</i><span>${inline(b[1])}</span></h2>`; break;
        case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'tb': h += table(b[1]); break;
        case 'ex': h += `<div class="ex">${sayBtn(b[1])}<div><p class="ex-zh" lang="zh-CN">${esc(b[1])}</p>${b[2] ? `<p class="ex-py">${esc(b[2])}</p>` : ''}${b[3] ? `<p class="ex-en">${inline(b[3])}</p>` : ''}</div></div>`; break;
        case 'def': { const w = word(b); h += `<div class="call def word"><b class="term" lang="zh-CN">${esc(w.zh)}</b>${sayBtn(w.zh)}<span class="py">${esc(w.py)}</span><span class="en">${inline(w.en)}</span></div>`; break; }
        case 'mol': h += `<figure class="mol"><pre>${esc(b[2])}</pre><figcaption>${inline(b[1])}</figcaption></figure>`; break;
        default: h += `<div class="call ${b[0]}"><span class="lbl">${ICON[b[0]] || ICON.note}${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
      }
    }
    return h + (inWords ? '</div>' : '');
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

  /* ---------- start screen: the picture (js/wow.js) and the tone model (js/tones.js, in its own note) ---------- */
  let tone = null, picOn = false;
  const addJs = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  function picShow() {   // loaded the first time the start screen is shown
    if (picOn) return; picOn = true;
    addJs('js/wow-strokes.js?v=1').then(() => addJs('js/wow.js?v=1')).then(() => { window.xyPic = window.XYWow.start($('#startPic'), { say: zh => { Say.say(zh); Snd.tick(); } }); }, () => { picOn = false; });
  }
  function toneLabel(t) {
    $('#toneIs').innerHTML = `<b><span lang="zh-CN">${t.zh}</span> ${t.py}</b> (${esc(t.en)}). ${esc(t.name)}.`;
    $$('#toneChips button').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.v === t.tone)));
  }
  function startShow() {
    startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0;
    const last = BY[store.get('xy.last', '')]; FreshStart.go(last && { href: '#' + last.id, code: last.code, title: last.title });
    if (!tone && window.Tones) {
      tone = new Tones.View($('#toneCv'), { onChange: toneLabel });
      $('#toneChips').innerHTML = [1, 2, 3, 4, 0].map(k => `<button type="button" data-v="${k}">${k ? 'Tone ' + k : 'Neutral'}</button>`).join('');
      $('#toneChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tone.set(+b.dataset.v); Snd.tick(); });
      $('#toneHum').addEventListener('click', () => { tone.hum(); });
      $('#toneSay').addEventListener('click', () => { if (!Say.say(tone.cur().zh)) toast('This device has no Chinese voice. Press Hear the pitch instead, or add a Chinese voice in your system settings.'); });
      $('#toneNext').addEventListener('click', () => { tone.syllable(); Snd.tick(); });
      tone.set(1, true); if (window.ResizeObserver) new ResizeObserver(() => tone.draw()).observe($('#toneCv'));   // drawn when its note opens
    }
    FreshStart.cards([
      ['#videos', pic(ART.tool('videos')), 'Videos', 'Every lesson drawn and read aloud.'],
      ['#mocks', pic(ART.tool('mocks')), 'Mock papers', 'Full papers in the exam format, with mark schemes.'],
      ['#level', pic(ART.tool('level')), 'Level test', 'Up to 20 questions to find where to start.'],
      [keyNotes(), pic(ART.tool('vocab')), 'Key notes', 'The points to know for every part.', 'data-kn']]);
    if (tone) tone.start(); picShow();
  }
  // "What are you learning?" is asked in the page: which Chinese, then which year. After that the row shows the student's own parts
  let pickLang = '';
  function pickPaint(focus) {
    const I = TR().info(), T = TR().TRACKS, row = $('#stagePick'), ask = $('#fstAsk');
    if (I) {
      const M = mine(), list = M.length > 1 ? M.map(S => [S.hash, S.label, S]) : M[0].topics.map(t => [t.hash, t.title, M[0]]);
      ask.innerHTML = `${esc(I.name)} Chinese, ${esc(I.yearName)} <button type="button" data-track>Change</button>`;
      row.innerHTML = list.map(([h, t, S]) => `<a href="#${h}">${esc(t)}</a>`).join('');
    } else if (pickLang) {
      ask.textContent = 'Which year are you in?';
      row.innerHTML = Object.entries(TR().YEARS).map(([k, n]) => `<button type="button" data-pick-year="${k}">${n}</button>`).join('') + '<button type="button" data-pick-back>Back</button>';
    } else {
      ask.textContent = 'What are you learning?';
      row.innerHTML = Object.entries(T).map(([k, t]) => `<button type="button" data-pick-lang="${k}">${t.name}</button>`).join('') + '<a href="#a-level">A Level</a>';
    }
    if (focus) { const b = $('a, button', row); if (b) b.focus({ preventScroll: true }); }
  }
  startEl.addEventListener('click', e => {
    const b = e.target.closest('[data-pick-lang], [data-pick-year], [data-pick-back]'); if (!b) return;
    if (b.dataset.pickYear) { TR().set(pickLang, +b.dataset.pickYear); pickLang = ''; paint(); } else pickLang = b.dataset.pickLang || '';
    pickPaint(true); Snd.tick();
  });
  // everything that depends on the course: the start screen's row and the bar's parts
  function paint(first) {
    const I = TR() && TR().info(), M = mine();
    $('#tabs').innerHTML = M.map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label}</a>`).join('') + '<a href="#a-level">A Level</a>';
    if (TR()) pickPaint();
    $$('[data-kn]').forEach(a => { a.href = keyNotes(); }); $('#papersLink').href = '#' + (I || TR().TRACKS.fo).papers.list[0][4];
    if (first) return;
    if (startEl.hidden) route();
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-track]')) TR() && TR().ask(() => paint()); });
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; if (tone) tone.stop(); }

  /* ---------- one word and one question, at the foot of the course page ---------- */
  let hmQ = null;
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
  function onTry(e) {
      const hm = e.target.closest('[data-hm]'); if (hm) { if (hm.dataset.hm === 'q') hmQuestion(); else hmWord(); Snd.tick(); return true; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) {
        const q = hmQ.q, pick = +o.dataset.hmo, ok = pick === q.a, fb = $('#hmQ .fb');
        $$('#hmQ .opts button').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)} <a href="#${hmQ.L.id}">Read the lesson ${ARROW}</a>`; Snd.tick(ok); return true;
      }
    return false;
  }
  const resume = () => { const l = BY[store.get('xy.last', '')]; return l ? onCard(l.stage, '#' + l.id, `Carry on: ${l.stage.label} ${l.code}`, l.title, paper(l.id, 0), 'is-resume') : ''; };
  // "Your path": the next lessons for the student's own course and year (js/track.js)
  function yourPath() {
    const I = TR() && TR().info(), path = I ? TR().path(BY, IDX.stages) : []; if (!path.length) return '';
    const left = path.filter(l => !done.has(l.id)), show = (left.length ? left : path).slice(0, 6);
    return `<section class="path panel" aria-labelledby="pathT"><div class="path-top"><h2 id="pathT">Your path</h2><p>${esc(I.name)}, ${esc(I.yearName)}. ${esc(I.yearNote)}</p><small>${path.length - left.length} of ${path.length} done</small></div><ol>${show.map(l => `<li style="${hue(l.stage)}"><a href="#${l.id}">${paper(l.id, 0)}<span><small>${l.stage.label} ${l.code}</small><b>${esc(l.title)}</b></span>${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : ''}</a></li>`).join('')}</ol></section>`;
  }

  /* ---------- views ---------- */
  // the top of every page: the way back, then a scene of the course, edge to edge, with the title on its calm side
  function band({ S, crumbs: c = '', kicker = '', h1, p = '', art = '', more = '', cls = '' }) {
    return `${c ? crumbs(c) : ''}<header class="page-head band ${cls}"${S ? ` style="${hue(S)}"` : ''}><div class="band-art" aria-hidden="true">${art}</div><div class="band-in">${kicker ? `<p class="kicker">${kicker}</p>` : ''}<h1>${h1}</h1>${p ? `<p>${p}</p>` : ''}${more}</div></header>`;
  }
  const onCard = (S, href, small, title, art, cls = '') => `<a class="on-card ${cls}" href="${href}" style="${hue(S)}"><span class="pic" aria-hidden="true">${art}</span><span class="on-t"><small>${small}</small><b>${esc(title)}</b></span>${ARROW}</a>`;
  // the student's own parts first, then the rest: the order Next follows
  const COURSE = () => mine().concat(others()), LESSONS = () => COURSE().flatMap(S => S.all), TOPICS = () => COURSE().flatMap(S => S.topics);
  const doneOf = ls => ls.filter(l => done.has(l.id)).length;
  function crumbs(ps) { return `<nav class="crumbs" aria-label="Breadcrumb">${ps.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  function vAbout() {
    document.title = 'About · Xinyu Mandarin';
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0);
    view.innerHTML = `<div class="page">${band({ crumbs: [['#mandarin', 'Mandarin'], ['', 'About']], h1: 'About Xinyu <span lang="zh-CN" class="zh-s">新语</span>', p: 'Xinyu means “fresh language”. It is Fresh\'s site for three Cambridge IGCSE Chinese courses: First Language Chinese (0509), Chinese as a Second Language (0523) and Mandarin Chinese as a foreign language (0547), for Year 9 to Year 11. It is built in the same format as Quilio Chemistry: parts, numbered topics and lessons, in syllabus order.', art: ART.tool('about') })}
      <div class="facts" style="margin-bottom:26px">${[[IDX.stages.length, 'parts'], [nT, 'topics'], [ALL.length, 'lessons'], [nS, 'ideas explained']].map(f => `<div class="fact panel"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
      <div class="prose">
        <h2>How it is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}</strong></a> (${s.years}): ${esc(s.sub)}. ${plural(s.topics.length, 'topic')}, ${plural(s.all.length, 'lesson')}.</li>`).join('')}</ul>
        <h2>How a lesson works</h2>
        <ul><li><strong>First look</strong>: the whole lesson in a few sentences, before any detail.</li><li><strong>Notes</strong>: every idea in order, with example sentences you can listen to.</li><li><strong>New words</strong>: characters, pinyin and meaning. They all go into Vocabulary and Flashcards.</li><li><strong>What earns the marks</strong>: the phrases examiners reward, with a mode that hides them so you can test yourself.</li><li><strong>Check yourself</strong>: original exam-style questions, marked here on your device.</li></ul>
        <h2>Honest notes</h2>
        <ul><li>First Language follows the 0509 syllabus for 2026 and 2027, and Second Language the 0523 syllabus for 2026 and 2027. For 0547, the topics follow the five topic areas of the syllabus for 2025 to 2027, and the grammar follows its list of grammar and structures (Parts 1 and 2). The exam lessons use the syllabus's own description of each paper.</li><li>The questions are original. They are not past-paper questions. Written answers are marked by looking for key words, so always compare yours with the model answer.</li><li>Characters are simplified, as in the exam, with pinyin beside new words.</li><li>Listening uses your device's own Chinese voice, if it has one. Nothing is recorded or sent.</li><li>Your ticks for finished lessons and your flashcard progress stay in this browser only.</li></ul>
      </div></div>`;
  }

  const lectRow = l => `<li><a href="#${l.id}"><span class="tick${done.has(l.id) ? ' is-done' : ''}">${done.has(l.id) ? TICK : ''}</span><b>${l.code}</b><span>${esc(l.title)}</span></a></li>`;
  // a topic is a hanging scroll: its scene, its character in brush, its lessons
  const scrollOf = T => `<section class="scroll" style="${hue(T.stage)}"><i class="rod" aria-hidden="true"></i><div class="mount"><a class="scroll-art" href="#${T.hash}" tabindex="-1" aria-hidden="true">${pic(ART.topic(T))}${stamp(T.n)}</a><div class="scroll-in"><a class="big" href="#${T.hash}" tabindex="-1" aria-hidden="true" lang="zh-CN">${GLYPH[T.domain] || '文'}</a><h2><a href="#${T.hash}">${esc(T.title)}</a></h2>${lanterns(doneOf(T.lectures), T.lectures.length, 0)}<ol class="lect-list">${T.lectures.map(lectRow).join('')}</ol></div></div><i class="rod" aria-hidden="true"></i></section>`;
  const scrolls = S => `<div class="scrolls" data-n="${S.topics.length}">${S.topics.map(scrollOf).join('')}</div>`;
  // a part is a shop on the street: tiled roof, sign board, its scene in the window, its topics
  const shop = S => `<section class="shop" style="${hue(S)}" aria-label="${S.label}">${ART.eaves(S.id)}<div class="shop-body"><a class="shop-front" href="#${S.hash}" tabindex="-1" aria-hidden="true">${pic(ART.stage(S))}<span class="sign" lang="zh-CN">${S.zh}</span></a><div class="shop-in"><h2><a href="#${S.hash}">${S.label}</a></h2><p>${S.years}</p>${lanterns(stageDone(S), S.all.length)}<ol>${S.topics.map(T => `<li><a href="#${T.hash}">${stamp(T.n)}<span>${esc(T.title)}</span></a></li>`).join('')}</ol></div></div></section>`;
  const zhs = z => `<span lang="zh-CN" class="zh-s">${z}</span>`;

  // the course page: your path, then the parts of your course (a course with one part shows its topics straight away)
  function vHome() {
    document.title = 'Xinyu Mandarin';
    const M = mine(), MY = M.flatMap(S => S.all), I = TR() && TR().info(), fl = I && I.lang === 'fl';
    view.innerHTML = `<div class="page">${band({ cls: 'is-home', crumbs: [['#start', 'Mandarin'], ['', 'IGCSE']], kicker: I ? esc(I.course) : 'Cambridge IGCSE 0509, 0523 and 0547', h1: I ? `${esc(I.name)} Chinese ${zhs(I.zh)}` : `IGCSE Chinese ${zhs('中文')}`, p: M.length > 1 ? 'Pick a part, then a topic, then a lesson.' : 'Pick a topic, then a lesson. Work through them in order.', art: ART.pano('-420 40 1870 520', 262, 'xMaxYMax slice'), more: `${lanterns(doneOf(MY), MY.length)}<div class="hm-row"><a class="chip" href="${keyNotes()}">Key notes ${ARROW}</a><a class="chip" href="#a-level">A Level ${ARROW}</a><a class="chip" href="../../planner.html">Planner ${ARROW}</a><button type="button" class="chip" data-track>${I ? 'Change course or year' : 'Choose your course'}</button></div>` })}
      ${resume()}${yourPath()}
      ${M.length > 1 ? `<div class="street" data-n="${M.length}">${M.map(shop).join('')}</div>` : scrolls(M[0])}
      ${others().length ? `<nav class="board-more" aria-label="Other courses"><span>Other courses</span>${others().map(S => `<a class="chip" href="#${S.hash}" style="${hue(S)}">${S.label} ${zhs(S.zh)}</a>`).join('')}</nav>` : ''}
      <div class="ps-cta">${[['videos', 'videos', 'Videos', 'Every lesson as a video, with time to say it back.'], ['flashcards', 'cards', 'Flashcards', 'Words you miss come back sooner.'], ['mocks', 'mocks', 'Mock papers', 'Full papers in the exam format, with mark schemes.'], fl ? ['vocabulary', 'vocab', 'Vocabulary', 'Every new word, with pinyin and a listen button.'] : ['level', 'level', 'Level test', 'Find your level and where to start.']].map(([h, a, n, w]) => `<a class="ps-cta-card panel" href="#${h}">${pic(ART.tool(a))}<b>${n}</b><span>${w}</span></a>`).join('')}</div>
      <details class="try panel" id="hmTry"><summary>One word and one question to try</summary><div class="cols-2"><section><h3>Learn a word</h3><div id="hmW"></div><button type="button" class="chip" data-hm="w">Another word</button></section><section><h3>Can you get this one?</h3><div id="hmQ"></div><button type="button" class="chip" data-hm="q">Another question</button></section></div></details>
    </div>`;
    $('#hmTry').addEventListener('toggle', e => { if (e.target.open && !$('#hmW').firstChild) { hmWord(); hmQuestion(); } });
  }

  function vStage(S) {
    document.title = `${S.label} · Xinyu Mandarin`;
    const after = COURSE()[COURSE().indexOf(S) + 1];
    view.innerHTML = `<div class="page" style="${hue(S)}">${band({ S, crumbs: [['#mandarin', 'Mandarin'], ['', S.label]], kicker: S.years, h1: `${S.label} ${zhs(S.zh)}`, p: `${esc(S.sub)}. ${esc(S.source)}`, art: ART.stage(S), more: lanterns(stageDone(S), S.all.length) })}
      ${scrolls(S)}
      ${after ? onCard(after, '#' + after.hash, 'Next part', after.label, ART.stage(after)) : ''}
    </div>`;
  }

  function vTopic(T) {
    const S = T.stage, next = TOPICS()[TOPICS().indexOf(T) + 1], secs = l => (l.secs || []).slice(0, 4).map(x => `<li>${inline(x)}</li>`).join('');
    document.title = `${T.title} · Xinyu Mandarin`;
    view.innerHTML = `<div class="page" style="${hue(S)}">${band({ S, crumbs: [['#mandarin', 'Mandarin'], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]], kicker: `${S.label} · Topic ${T.n}`, h1: `${esc(T.title)} ${GLYPH[T.domain] ? zhs(GLYPH[T.domain]) : ''}`, p: `${plural(T.lectures.length, 'lesson')} and ${T.lectures.reduce((a, l) => a + l.ns, 0)} ideas. Work through them in order.`, art: ART.topic(T), more: lanterns(doneOf(T.lectures), T.lectures.length) })}
      <div class="cards" data-n="${T.lectures.length}">${T.lectures.map(l => `<a class="lcard panel" href="#${l.id}">${paper(l.id)}<div class="lcard-in"><div class="lcard-top"><b>${l.code}</b>${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : ''}</div><h3>${esc(l.title)}</h3><p>${esc(l.blurb)}</p><ul data-secs="${l.id}">${secs(l)}</ul><div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.nd, 'new word')}</span><span>${plural(l.q, 'question')}</span></div></div></a>`).join('')}</div>
      ${next ? onCard(next.stage, '#' + next.hash, next.stage === S ? 'Next topic' : `Next part: ${next.stage.label}`, next.title, ART.topic(next)) : ''}
    </div>`;
    stageData(S).then(() => { if (here(T.hash)) $$('[data-secs]', view).forEach(ul => { const l = BY[ul.dataset.secs]; if (l && !ul.children.length) ul.innerHTML = secs(l); }); }).catch(() => { });
  }

  const navTo = l => l && { href: '#' + l.id, code: `${l.stage.label} ${l.code}`, title: l.title, pic: `<span class="pic" style="${hue(l.stage)}">${paper(l.id, 0)}</span>` };
  function navOf(L) {   // the lesson bar, the end card and the arrow keys (../nav.js), on across topics and parts
    const T = L.topic, A = LESSONS(), k = A.indexOf(L); FreshNav.lesson({ head: '.lect-head h1 span', up: { href: '#' + T.hash, title: T.title }, code: L.code, title: L.title, prev: navTo(A[k - 1]), next: navTo(A[k + 1]), list: T.lectures.map(l => ({ href: '#' + l.id, code: l.code, title: l.title, done: done.has(l.id), on: l === L })) });
    const on = $('.rail.side a.is-on'), box = on && on.closest('.rail'); if (box && box.scrollHeight > box.clientHeight) box.scrollTop = Math.max(0, on.offsetTop - box.clientHeight / 2);
  }

  function quizHtml(rec) {
    let h = '';
    rec.c.forEach((q, i) => { h += `<div class="q" data-k="c" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`; });
    rec.q.forEach((q, i) => { h += `<div class="q" data-k="q" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea id="qq-${i}" lang="zh-CN" aria-label="Your answer" placeholder="Write your answer (in Chinese where the question asks), then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">Show mark scheme</button></div><div class="fb" hidden></div></div>`; });
    return h;
  }

  async function vLecture(L) {
    const S = L.stage, T = L.topic; store.set('xy.last', L.id); CUR = null;
    document.title = `${L.title} · Xinyu Mandarin`;
    const side = `<aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>${S.label} · Topic ${T.n}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4>Go to</h4><a href="#${T.hash}" class="is-go">Topic ${T.n} overview</a><a href="#${S.hash}" class="is-go">All of ${S.label}</a></div></aside>`;
    view.innerHTML = `<div class="lecture" style="${hue(S)}">${side}<article class="sheet"><header class="lect-head band"><div class="band-art" aria-hidden="true">${ART.topic(T)}</div><div class="band-in">${crumbs([['#mandarin', 'Mandarin'], ['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]])}
      <div class="lect-t">${paper(L.id)}<h1><span>${esc(L.title)}</span></h1></div><div class="lect-tags"><span class="tag">${S.label} ${L.code}</span><span>${L.mins} min read</span><span>${plural(L.nd, 'new word')}</span><span>${plural(L.q, 'question')}</span></div></div></header><div class="first-look" id="firstLook"><span class="lbl">First look</span>Loading the lesson…</div><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel" id="tocBox"><h4>In this lesson</h4></div></aside></div>`;
    navOf(L);
    let rec;
    try { rec = (await lectData(L))[L.id]; } catch (e) { rec = null; }
    if (!here(L.id)) return;
    if (!rec) { $('#firstLook').innerHTML = '<span class="lbl">Could not load</span>This lesson did not load. Check your connection and <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec };
    $('#tocBox').innerHTML = '<h4>In this lesson</h4>' + L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${inline(x)}</span></a>`).join('') + (L.defs.length ? `<a href="#${L.id}" data-jump="wordsBlock"><span>New words</span></a>` : '') + (L.q ? `<a href="#${L.id}" data-jump="quizBlock"><span>Check yourself</span></a>` : '');
    $('#firstLook').innerHTML = `<span class="lbl">First look</span>${inline(rec.s)}`;
    const isDone = done.has(L.id);
    const vmin = window.XYV ? window.XYV.mins(window.XYV.build(L, rec)) : 0;
    $('#lectBody').innerHTML = `
      ${vmin ? `<a class="film-strip" href="#video/${L.id}"><i aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></i><span><b>Watch the video lesson</b><small>About ${vmin} minutes. Every example said aloud, with pauses for you to speak.</small></span></a>` : ''}
      <div class="notes">${blocks(rec.b)}</div>
      ${L.defs.length ? `<section class="block" id="wordsBlock"><h2>New words in this lesson <a class="chip" href="#flashcards/${L.id}">Practise them as flashcards</a></h2><div class="wordlist">${L.defs.map(d => `<div class="wl-row">${sayBtn(d.zh)}<b lang="zh-CN">${esc(d.zh)}</b><span class="py">${esc(d.py)}</span><span>${inline(d.en)}</span></div>`).join('')}</div></section>` : ''}
      ${rec.f.length ? `<section class="block"><h2>Patterns to know</h2><div class="formulas">${rec.f.map(f => `<div><span lang="zh-CN" class="pat">${esc(f[0])}</span><span>${inline(f[1])}</span></div>`).join('')}</div></section>` : ''}
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block"><h2>What earns the marks <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">Say or write the left side in Chinese, then check. The highlighted words are the ones that score.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd lang="zh-CN">${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${L.q ? `<section class="block" id="quizBlock"><h2>Check yourself</h2><p class="sub">Original questions in the exam style, marked here on your device.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      <div class="done-row"><p>${isDone ? 'You have finished this lesson.' : 'Read it, said the examples aloud, tried the questions?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <div data-fn-end></div>`;
    navOf(L);
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
    }
  }

  /* ---------- vocabulary: every new word on the site ---------- */
  function vVocab() {
    document.title = 'Vocabulary · Xinyu Mandarin';
    view.innerHTML = `<div class="page">${band({ crumbs: [['#mandarin', 'Mandarin'], ['', 'Vocabulary']], cls: 'is-slim', h1: 'Vocabulary <span lang="zh-CN" class="zh-s">词汇</span>', p: 'Every new word from every lesson, in lesson order. Search in English, in pinyin (with or without tone marks) or in characters. Press the speaker to listen.', art: ART.tool('vocab') })}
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
    view.innerHTML = `<div class="page fc-page">${band({ crumbs: [['#mandarin', 'Mandarin'], ['', 'Flashcards']], cls: 'is-slim', h1: 'Flashcards <span lang="zh-CN" class="zh-s">卡片</span>', p: `${L0 ? `The new words of ${L0.stage.label} ${L0.code}, ${esc(L0.title)}.` : 'Every word on the site.'} See the character, say it out loud, then flip. Words you miss come back sooner; words you know come back later.`, art: ART.tool('cards') })}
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

  /* ---------- clicks inside the view ---------- */
  view.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]');
    if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (onTry(e) || onQuiz(e)) return;
    const act = e.target.closest('[data-act]'); if (!act) { const dd = e.target.closest('.ms.is-test dd'); if (dd) dd.classList.add('is-open'); return; }
    if (act.dataset.act === 'retry') { e.preventDefault(); route(); }
    if (act.dataset.act === 'test') { const ms = $('.ms', view), on = !ms.classList.contains('is-test'); ms.classList.toggle('is-test', on); $$('dd', ms).forEach(d => d.classList.remove('is-open')); act.textContent = on ? 'Show all answers' : 'Test yourself'; act.setAttribute('aria-pressed', on); act.classList.toggle('is-on', on); }
    if (act.dataset.act === 'done' && CUR) {
      const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('xy.done', [...done]); const on = done.has(id);
      if (on && window.FreshPoints) void window.FreshPoints.earn('Mandarin', 10, 'Lesson completed', 'lecture:' + id);
      act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, said the examples aloud, tried the questions?';
      $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); }); navOf(CUR.L); Snd.tick(on);
    }
  });

  // mock papers: js/mock.js is loaded only when they are opened
  let mockJs = null;
  function mockView(h) {
    if (window.XYMock) return window.XYMock.view(h);
    view.innerHTML = '<div class="page"><p class="def-wait">Opening the mock papers…</p></div>';
    mockJs = mockJs || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/mock.js?v=in1'; s.onload = ok; s.onerror = () => { mockJs = null; no(); }; document.head.append(s); });
    mockJs.then(() => { const now = decodeURIComponent(location.hash.slice(1)); if (now === h) window.XYMock.view(h); }, () => { view.innerHTML = '<div class="page"><p class="def-wait">The mock papers did not load. Check your connection, then reload.</p></div>'; });
  }

  /* ---------- router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); if (window.speechSynthesis) speechSynthesis.cancel(); document.title = 'Xinyu Mandarin';
    if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } }
    if (!h || h === 'start' || h === 'enter') { FreshNav.page(); return startShow(); }
    startHide(); let st = null;
    if (/^a-level(\/|$)/.test(h)) return;   // ../a-level/embed.js shows these
    FreshNav.page();
    if (h === 'mandarin') vHome(); else if (h === 'about') vAbout(); else if (h === 'vocabulary') vVocab(); else if (h === 'flashcards' || h.startsWith('flashcards/')) vCards(h);
    else if (h === 'videos') window.XYV.hub(); else if (h.startsWith('video/') && BY[h.slice(6)]) { window.XYV.view(BY[h.slice(6)]); st = BY[h.slice(6)].stage.hash; } else if (h === 'level' || h.startsWith('level/')) window.XYLevel.view(h);
    else if (h === 'mocks' || h.startsWith('mock/')) { mockView(h); st = 'mocks'; }
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h]); st = BY[h].stage.hash; } else vHome();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + st));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', h === a.dataset.tool || h.startsWith(a.dataset.tool + '/') || (a.dataset.tool === 'mocks' && h.startsWith('mock/'))));
    window.scrollTo({ top: 0, behavior: 'instant' });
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

  window.XY = { pic, paper, stamp, norm, hit, unlift, mine, others, blocks, inline, plain, esc, store, done, ALL, BY, band, cur: () => CUR, stageData, lectData, allData, crumbs, sayBtn, toast, hue, plural, tick: ok => Snd.tick(ok), onLeave: f => cleanups.push(f), glyphOf: L => GLYPH[L.topic.domain] || '文', get IDX() { return IDX; } };

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=5'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { startEl.hidden = true; view.hidden = false; view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lesson list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    paint(true); window.addEventListener('hashchange', route); route();
    window.dispatchEvent(new Event('fresh-science-ready'));   // hides Fresh's loading screen and starts the entrance film
    const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
    setTimeout(() => idle(() => IDX.stages.reduce((p, S) => p.then(() => new Promise(ok => idle(ok))).then(() => stageData(S)).catch(() => { }), Promise.resolve())), 4000);
  }
  boot();
})();
