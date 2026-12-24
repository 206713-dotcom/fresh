/* Fresh course kit: practice papers (#mocks, #mock/<id>), loaded only when opened. A paper is mocks/<id>.txt in the site's folder, read by parse() here in
   build.mjs, which writes data/mocks/<id>.json for the page. Lines, in the order the student meets them:
   == title | instructions        a new section
   > F: words                     recorded speech (F and M, F2, M2 … are different voices); all the lines together are one recording, played twice
   <<< title … >>>                a text to read, one paragraph a line
   K: A = words ; B = words       the list that X questions choose from
   L: lesson id                   the lesson that helps with the questions after it
   C: question | a | *b | c | d | why        one mark; an option that starts with @ is a picture (@id words)
   D: question | *a | b | *c | d | e | why   choose two, two marks
   X: statement | B | why                    choose from the list, one mark
   S: [2] question        then "+ point :: key words" lines and "A: model answer": marked by key words, and the student can change it
   W: [28] task           then "+ thing to include" lines, "B: 23-28 | what the work is like" bands, "A: model answer": the student marks it
   V: [15] speaking task  the same as W, answered aloud; "? question" lines are asked by the device's voice
   Questions number themselves, and saved answers go by number: add new ones at the end only. Saved in this browser: <ns>.mock.<id>
   { t: seconds used, on, end, ans: {n: …}, self: {n: mark}, plays: {i: times} }. */
(function (root) {
  'use strict';
  function parse(text, warn, id) {
    const P = { id, secs: [] }; let s = null, q = null, n = 0, les = ''; const L = String(text).replace(/\r/g, '').split('\n'), w = m => { if (warn) warn.push(`${id}: ${m}`); };
    const add = x => { if (!s) { w('a line before the first section'); return; } if (x.k.length === 1) { x.n = ++n; if (les) x.les = les; } s.items.push(x); q = x; };
    for (let i = 0; i < L.length; i++) {
      const l = L[i].trimEnd(); if (!l || l[0] === '#') continue; const t = l.slice(3), p = t.split(' | ').map(x => x.trim()); let m;
      if (l.startsWith('== ')) { s = { h: p[0], p: p[1] || '', items: [] }; P.secs.push(s); q = null; }
      else if (l.startsWith('> ')) { m = /^> ([FMN]\d?): (.*)$/.exec(l); if (!m) { w('bad speech line ' + l.slice(0, 40)); continue; } if (!q || q.k !== 'play') add({ k: 'play', l: [] }); q.l.push([m[1], m[2]]); }
      else if (l.startsWith('<<<')) { const b = { k: 'text', h: l.slice(3).trim(), p: [] }; i++; while (i < L.length && L[i].trim() !== '>>>') { if (L[i].trim()) b.p.push(L[i].trim()); i++; } add(b); }
      else if (l.startsWith('K: ')) add({ k: 'keys', o: t.split(' ; ').map(x => { const k = x.indexOf(' = '); return [x.slice(0, k).trim(), x.slice(k + 3).trim()]; }) });
      else if (l.startsWith('L: ')) les = t.trim();
      else if (/^[CD]: /.test(l)) { const c = l[0] === 'C', nO = c ? p.length - 2 : 5, o = p.slice(1, 1 + nO), a = o.map((x, k) => x[0] === '*' ? k : -1).filter(k => k >= 0); if (a.length !== (c ? 1 : 2) || o.length < 3) w('bad question ' + p[0].slice(0, 50)); add({ k: c ? 'c' : 'd', q: p[0], o: o.map(x => x.replace(/^\*/, '')), a: c ? a[0] : a, y: p.slice(1 + nO).join(' | ') }); }
      else if (l.startsWith('X: ')) { const K = s.items.filter(x => x.k === 'keys').pop(); if (!K || !K.o.some(o => o[0] === p[1])) w('no such letter for ' + p[0].slice(0, 40)); add({ k: 'x', q: p[0], a: p[1], y: p.slice(2).join(' | ') }); }
      else if ((m = /^([SWV]): \[(\d+)\]\s*(.*)$/.exec(l))) add({ k: m[1].toLowerCase(), m: +m[2], q: m[3], p: [], b: [], v: [], a: '' });
      else if (l.startsWith('+ ') && q && q.p) { const k = l.indexOf(' :: '); if (q.k === 's' && k < 0) w('a point with no key words: ' + l.slice(0, 40)); q.p.push(k < 0 ? [l.slice(2).trim(), ''] : [l.slice(2, k).trim(), l.slice(k + 4).trim()]); }
      else if (l.startsWith('B: ') && q && q.b) { m = /^(\d+)(?:-(\d+))?$/.exec(p[0]); if (!m) w('bad band ' + p[0]); else q.b.push([+m[1], +(m[2] || m[1]), p[1]]); }
      else if (l.startsWith('? ') && q && q.v) q.v.push(l.slice(2).trim());
      else if (l.startsWith('A: ') && q && 'a' in q) q.a = q.a ? q.a + '\n' + t : t; else if (q && /^[wv]$/.test(q.k) && q.a) q.a += '\n' + l; else w('what is this line? ' + l.slice(0, 50));
    }
    const KW = typeof require === 'function' ? require('./kw.js') : null;
    P.secs.forEach(x => x.items.forEach(y => { if (/^[wv]$/.test(y.k)) { if (!y.b.length) w(`question ${y.n} has no bands`); else if (Math.max(...y.b.map(b => b[1])) !== y.m) w(`question ${y.n}: the bands stop at ${Math.max(...y.b.map(b => b[1]))}, not ${y.m}`); } if (y.k === 's' && KW) { const t = KW.norm(y.a), g = y.p.filter(p => KW.hit(t, p[1])).length; if (g < y.m) w(`question ${y.n}: the model answer scores ${g} of ${y.m}: ${y.p.filter(p => !KW.hit(t, p[1])).map(p => p[1]).join(' // ')}`); } if ((y.k === 'c' || y.k === 'd') && !y.y) w(`question ${y.n} has no reason`); }));
    return P;
  }
  const worth = q => q.k === 'd' ? 2 : q.m || (q.k.length === 1 ? 1 : 0), total = P => P.secs.reduce((a, s) => a + s.items.reduce((b, q) => b + worth(q), 0), 0);
  if (typeof document === 'undefined') { module.exports = { parse, total, worth }; return; }

  const clock = s => { s = Math.max(0, Math.round(s)); const h = s / 3600 | 0; return (h ? h + ':' : '') + String((s % 3600) / 60 | 0).padStart(h ? 2 : 1, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const data = {}; const load = (id, v) => data[id] || (data[id] = fetch(`data/mocks/${id}.json?v=${v}`).then(r => { if (!r.ok) throw new Error(id); return r.json(); }).catch(e => { delete data[id]; throw e; }));
  function show(h, addr) {
    const { $, $$, esc, inline, plural, store, IDX, Say } = h, id = addr.split('/')[1], M = IDX.mocks.find(m => m.id === id), KEY = NS => `${h.NS}.mock.${NS}`;
    if (!M) {
      h.view.innerHTML = `<div class="page">${h.setHead(IDX.mocks[0].pic, { crumbs: [['', 'Practice papers']], h1: 'Practice papers', lead: `<p>${esc(IDX.mocksLead)}</p>` })}<div class="mk-list">${IDX.mocks.map(m => { const r = store.get(KEY(m.id), null), st = r && r.end ? `Last mark: ${r.got} out of ${m.marks}` : r && r.t ? `Started: ${Math.round(r.t / 60)} min used` : ''; return `<a class="mk-card panel" href="#mock/${m.id}" style="--hue:var(--${m.hue})">${h.pic(m.pic)}<b>${esc(m.t)}</b><span>${esc(m.s)}</span><span>${m.mins} minutes · ${m.marks} marks</span>${st ? `<em>${st}</em>` : ''}</a>`; }).join('')}</div></div>`; return;
    }
    let P = null, run = store.get(KEY(id), null) || {}, timer = 0, dead = false; const fresh = () => ({ t: 0, on: 1, ans: {}, self: {}, plays: {} }), save = () => store.set(KEY(id), run);
    const head = (lead, slim) => h.setHead(M.pic, { cls: slim ? 'is-slim' : '', crumbs: [['#mocks', 'Practice papers'], ['', M.t]], h1: esc(M.t), lead });
    const items = () => P.secs.flatMap(s => s.items).filter(q => q.k.length === 1);
    function start() {
      const going = run.on && !run.end; h.view.innerHTML = `<div class="page">${head(`<p>${esc(M.s)}</p><p>${M.mins} minutes, ${M.marks} marks. The clock can be paused.</p><div class="hm-row"><button type="button" class="btn" data-m="go">${going ? 'Carry on' : 'Start the paper'}</button>${going || run.end ? '<button type="button" class="chip" data-m="new">Start again</button>' : ''}${run.end ? '<button type="button" class="chip" data-m="see">See my marks</button>' : ''}</div>`)}${M.note ? `<div class="sheet prose"><p>${inline(M.note)}</p></div>` : ''}</div>`;
    }
    const opt = (q, o, k, on) => { const pic = o[0] === '@', i = o.indexOf(' '), t = pic ? (i < 0 ? '' : o.slice(i + 1)) : o; return `<button type="button" data-o="${k}" aria-pressed="${on}"${pic ? ` aria-label="Picture ${'ABCDE'[k]}${t ? ': ' + esc(t) : ''}"` : ''}>${pic ? h.pic(o.slice(1).split(' ')[0]) : ''}<i>${'ABCDEFGH'[k]}</i>${pic ? '' : `<span>${inline(t)}</span>`}</button>`; };
    let playN = 0;
    function item(q, keys, end) {
      const a = run.ans[q.n];
      if (q.k === 'play') { const i = playN++; const left = 2 - (run.plays[i] || 0); return `<div class="mk-play" data-play="${i}"><button type="button" class="btn small" data-m="play" ${!end && left < 1 ? 'disabled' : ''}>${h.EAR}Play</button><span>${end ? 'The words are below.' : left > 1 ? 'You can play it twice.' : left ? 'One more play.' : 'Played twice.'}</span></div>${end ? `<div class="mk-text">${q.l.map(l => `<p><b>${esc(l[0])}</b> ${inline(l[1])}</p>`).join('')}</div>` : ''}`; }
      if (q.k === 'text') return `<div class="mk-text">${q.h ? `<h3>${inline(q.h)}</h3>` : ''}${q.p.map(p => `<p>${inline(p)}</p>`).join('')}</div>`;
      if (q.k === 'keys') return `<div class="mk-keys">${q.o.map(o => `<span><b>${o[0]}</b>${inline(o[1])}</span>`).join('')}</div>`;
      const m = worth(q), top = `<p><i>${plural(m, 'mark')}</i><b>${q.n}</b>${inline(q.q)}</p>`; let body = '';
      if (q.k === 'c' || q.k === 'd') { const sel = q.k === 'c' ? [a] : (a || []); body = `<div class="mk-o${q.o[0][0] === '@' ? ' is-pics' : ''}">${q.o.map((o, k) => opt(q, o, k, sel.includes(k))).join('')}</div>`; }
      else if (q.k === 'x') body = `<select aria-label="Answer to question ${q.n}"><option value="">Choose</option>${keys.o.map(o => `<option${a === o[0] ? ' selected' : ''} value="${o[0]}">${o[0]}${o[1].length < 60 ? ': ' + esc(h.plain(o[1])) : ''}</option>`).join('')}</select>`;
      else if (q.k === 's') body = q.m < 2 && h.LANG ? `<input type="text" value="${esc(a || '')}" autocomplete="off" aria-label="Answer to question ${q.n}">` : `<textarea aria-label="Answer to question ${q.n}">${esc(a || '')}</textarea>`;
      else if (q.k === 'w') body = `${q.p.length ? `<ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>` : ''}${h.KEYS()}<textarea class="long" lang="${h.LANG || 'en'}" aria-label="Answer to question ${q.n}">${esc(a || '')}</textarea><span class="wc">${plural((String(a || '').match(/\S+/g) || []).length, 'word')}</span>`;
      else body = `${q.p.length ? `<ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>` : ''}${q.v.length ? `<div class="hm-row">${q.v.map((x, k) => `<button type="button" class="chip" data-ask="${esc(x)}">${h.EAR} Question ${k + 1}</button>`).join('')}</div>` : ''}<p class="sub">Answer out loud. Record yourself if you can, and listen back before you mark it.</p>`;
      return `<div class="mk-q" data-n="${q.n}">${top}${body}</div>`;
    }
    const flow = (s, end) => { let keys = null; return s.items.map(q => { if (q.k === 'keys') keys = q; return item(q, keys, end) + (end ? after(q) : ''); }).join(''); };
    function paper() {
      run.on = 1; delete run.end; save(); playN = 0; h.view.innerHTML = `<div class="page"><div class="mk-bar"><b id="mkClock">${clock(M.mins * 60 - run.t)}</b><span>${esc(M.t)}</span><button type="button" class="chip" data-m="pause">Pause</button><button type="button" class="btn small" data-m="end">Finish and mark</button></div>${P.secs.map(s => `<section class="sheet mk-sec"><header><h2>${inline(s.h)}</h2>${s.p ? `<p>${inline(s.p)}</p>` : ''}</header>${flow(s)}</section>`).join('')}<div class="hm-row"><button type="button" class="btn" data-m="end">Finish and mark</button></div></div>`;
      window.scrollTo({ top: 0, behavior: 'instant' }); clearInterval(timer); let was = Date.now(); timer = setInterval(() => { const c = $('#mkClock'); if (!c) return clearInterval(timer); const now = Date.now(); if (!document.hidden && now - was < 5000) { run.t += (now - was) / 1000; if (Math.round(run.t) % 5 === 0) save(); } was = now; const left = M.mins * 60 - run.t; c.textContent = left >= 0 ? clock(left) : `${clock(-left)} over`; }, 1000);
    }
    function mark(q) {
      const a = run.ans[q.n], s = run.self[q.n]; if (q.k === 'c') return a === q.a ? 1 : 0; if (q.k === 'd') return (a || []).filter(k => q.a.includes(k)).length; if (q.k === 'x') return a === q.a ? 1 : 0;
      if (s != null) return s; if (q.k === 's') { const t = h.KW.norm(a || ''); return Math.min(q.m, q.p.filter(p => h.KW.hit(t, p[1])).length); } return null;
    }
    function after(q) {
      if (q.k.length > 1) return ''; const g = mark(q), m = worth(q), a = run.ans[q.n], les = q.les && h.BY[q.les] && (g == null || g < m) ? `<a class="chip" href="#${q.les}">${esc(h.BY[q.les].title)} ${h.ARROW}</a>` : '';
      if (q.k === 'c' || q.k === 'd' || q.k === 'x') return `<div class="fb ${g === m ? 'ok' : 'no'}"><b>${g === m ? 'Correct.' : a == null || a === '' || (a.length === 0) ? 'Not answered.' : 'Not quite.'}</b> ${q.k === 'x' ? `The answer is ${q.a}. ` : q.k === 'c' && g < m ? `The answer is ${'ABCDE'[q.a]}. ` : q.k === 'd' && g < m ? `The answers are ${q.a.map(k => 'ABCDE'[k]).join(' and ')}. ` : ''}${inline(q.y)}${les}</div>`;
      if (q.k === 's') { const t = h.KW.norm(a || ''); return `<div class="fb ${g === m ? 'ok' : g ? '' : 'no'}"><b>${g} out of ${m}.</b><ul class="pts">${q.p.map(p => `<li class="${h.KW.hit(t, p[1]) ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul><p class="model"><b>Model answer.</b> ${inline(q.a)}</p><div class="hm-row" style="margin-top:8px"><span>Marked by key words. Your own mark:</span>${[...Array(m + 1).keys()].map(k => `<button type="button" class="chip${k === g ? ' is-on' : ''}" data-self="${q.n}" data-v="${k}">${k}</button>`).join('')}${les}</div></div>`; }
      return `<div class="fb"><p><b>Give it a mark.</b> Read the levels from the top and stop at the first one that is true of ${q.k === 'v' ? 'what you said' : 'your answer'}.</p><div class="mk-bands">${q.b.map(b => { const v = Math.round((b[0] + b[1]) / 2), on = g != null && g >= b[0] && g <= b[1]; return `<button type="button" data-self="${q.n}" data-v="${v}" aria-pressed="${on}"><b>${b[0] === b[1] ? b[0] : `${b[0]}–${b[1]}`}</b><span>${inline(b[2])}</span></button>`; }).join('')}</div>${q.a ? `<p class="model"><b>Model answer.</b> ${h.LANG ? `<button type="button" class="ear" data-ask="${esc(h.plain(q.a))}" aria-label="Hear the model answer">${h.EAR}</button>` : ''}${inline(q.a)}</p>` : ''}${les ? `<p>${les}</p>` : ''}</div>`;
    }
    function result(keep) {
      const y = scrollY; clearInterval(timer); Say.stop(); if (!run.end) { run.end = Date.now(); h.earn(30, 'Practice paper finished', 'mock:' + id); } const Q = items(), got = Q.reduce((a, q) => a + (mark(q) || 0), 0), wait = Q.filter(q => mark(q) == null).length; run.got = got; run.on = 0; save(); playN = 0;
      h.view.innerHTML = `<div class="page"><div class="sheet mk-sec"><p class="mk-score">${got} out of ${M.marks}</p><p>${wait ? `${plural(wait, 'answer')} still ${wait === 1 ? 'needs' : 'need'} a mark from you: read the levels under ${wait === 1 ? 'it' : 'them'}. ` : ''}You used ${Math.round(run.t / 60)} of ${M.mins} minutes. This is a practice mark, not a grade.</p><div class="hm-row" style="margin-top:12px"><button type="button" class="btn small" data-m="new">Start again</button><a class="chip" href="#mocks">All papers</a>${h.reportBtn('Paper ' + id)}</div></div>${P.secs.map(s => `<section class="sheet mk-sec"><header><h2>${inline(s.h)}</h2></header>${flow(s, true)}</section>`).join('')}</div>`;
      $$('.mk-q select, .mk-q textarea, .mk-q input', h.view).forEach(x => { x.disabled = true; }); $$('.mk-q', h.view).forEach(el => { const q = Q.find(x => x.n === +el.dataset.n); if (q.k === 'c' || q.k === 'd') $$('[data-o]', el).forEach(b => { const k = +b.dataset.o, right = q.k === 'c' ? k === q.a : q.a.includes(k); b.disabled = true; if (right) b.classList.add('is-right'); else if (b.getAttribute('aria-pressed') === 'true') b.classList.add('is-wrong'); }); });
      window.scrollTo({ top: keep ? y : 0, behavior: 'instant' });
    }
    const voices = l => { const o = {}; let f = 0, m = 1; return x => { if (o[x] == null) { if (x[0] === 'M') { o[x] = m; m += 2; } else { o[x] = f; f += 2; } } return o[x]; }; };
    function click(e) {
      const b = e.target.closest('[data-m]'), o = e.target.closest('.mk-q [data-o]'), ask = e.target.closest('[data-ask]'), self = e.target.closest('[data-self]');
      if (ask) { if (!Say.say(ask.dataset.ask, { rate: .95 })) alertVoice(); return; } if (self) { run.self[self.dataset.self] = +self.dataset.v; result(true); return; }
      if (o && !run.end) { const n = +o.closest('.mk-q').dataset.n, q = items().find(x => x.n === n), k = +o.dataset.o; if (q.k === 'c') run.ans[n] = k; else { let a = run.ans[n] || []; a = a.includes(k) ? a.filter(x => x !== k) : [...a, k].slice(-2); run.ans[n] = a; } save(); $$('[data-o]', o.parentElement).forEach(x => x.setAttribute('aria-pressed', String(q.k === 'c' ? +x.dataset.o === run.ans[n] : run.ans[n].includes(+x.dataset.o)))); return; }
      if (!b) return; const m = b.dataset.m;
      if (m === 'new') { run = fresh(); paper(); } else if (m === 'go') { if (!run.on || run.end) run = fresh(); paper(); } else if (m === 'see') result(); else if (m === 'pause') { clearInterval(timer); save(); Say.stop(); start(); }
      else if (m === 'end') { const left = items().filter(q => q.k !== 'v' && (run.ans[q.n] == null || run.ans[q.n] === '' || run.ans[q.n].length === 0)).length; if (left && !b.dataset.sure) { $$('[data-m="end"]', h.view).forEach(x => { x.dataset.sure = 1; x.textContent = `${left} not answered. Finish anyway?`; }); return; } result(); }
      else if (m === 'play') { const w = b.closest('[data-play]'), i = +w.dataset.play, q = P.secs.flatMap(s => s.items).filter(x => x.k === 'play')[i], v = voices(); if (b.classList.contains('is-on')) { if (run.end) { Say.stop(); b.classList.remove('is-on'); b.innerHTML = h.EAR + 'Play'; } return; } $$('.mk-play .is-on', h.view).forEach(x => { x.classList.remove('is-on'); x.innerHTML = h.EAR + 'Play'; });
        const fin = () => { b.classList.remove('is-on'); b.innerHTML = h.EAR + 'Play'; if (!run.end) { const l = 2 - run.plays[i]; b.disabled = l < 1; $('span', w).textContent = l > 0 ? 'One more play.' : 'Played twice.'; } };
        if (!Say.play(q.l.map(x => ({ t: h.plain(x[1]), v: v(x[0]) })), { rate: .9, end: fin })) { alertVoice(w, q); return; } if (!run.end) { run.plays[i] = (run.plays[i] || 0) + 1; save(); } b.classList.add('is-on'); b.textContent = run.end ? 'Stop' : 'Playing…'; }
    }
    function alertVoice(w, q) { if (!w) return; $('span', w).innerHTML = `This device has no ${esc(IDX.langName || 'English')} voice. Ask someone to read this to you, or read it once and cover it:`; if (!w.nextElementSibling || !w.nextElementSibling.classList.contains('is-script')) w.insertAdjacentHTML('afterend', `<div class="mk-text is-script">${q.l.map(l => `<p><b>${esc(l[0])}</b> ${inline(l[1])}</p>`).join('')}</div>`); }
    function input(e) { const el = e.target.closest('.mk-q'); if (!el || run.end) return; run.ans[+el.dataset.n] = e.target.value; const w = $('.wc', el); if (w) w.textContent = plural((e.target.value.match(/\S+/g) || []).length, 'word'); clearTimeout(input.t); input.t = setTimeout(save, 400); }
    h.view.addEventListener('click', click); h.view.addEventListener('input', input);
    h.view.innerHTML = '<div class="page"><p class="def-wait">Opening the paper…</p></div>'; load(id, IDX.v).then(p => { if (dead) return; P = p; start(); }).catch(() => { if (!dead) h.view.innerHTML = '<div class="page"><p class="def-wait">The paper did not load. Check your connection, then open it again.</p></div>'; });
    return () => { dead = true; clearInterval(timer); if (P && run.on && !run.end) save(); h.view.removeEventListener('click', click); h.view.removeEventListener('input', input); };
  }
  root.CKMock = { parse, total, show };
})(typeof window !== 'undefined' ? window : globalThis);
