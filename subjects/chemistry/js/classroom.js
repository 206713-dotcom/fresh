/* Quilio: tools for classes.
   - For teachers (#teach): build a homework link from any lectures, and (#teach-results) read the class's results.
   - Homework (#hw=...): the student page a homework link opens. Finishing it gives a completion code.
   - Mistakes (#mistakes): every question answered wrongly, to retry or print.
   - Mark scheme feedback: after a written answer is marked, the key words examiners look for, and the ones the answer used.
   A homework link carries the whole homework; a completion code carries a student's results.
   Results hand-in: if js/sync-config.js gives a results address (a Google Apps Script web app on a Google Sheet),
   a homework gets a teacher code (QT1-...). Students' results are handed in automatically, and the teacher types the
   one teacher code into Class results to see everyone. Without an address, students hand in codes and the teacher pastes them. */
(function () {
  'use strict';
  const GC = window.GC, RV = window.Revise; if (!GC || !RV || !RV.card) return;
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = GC.esc, il = s => GC.inline(s), store = GC.store, plural = GC.plural, view = $('#view'), html = document.documentElement;
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const hue = L => `--hue:var(--${L.stage.id})`;
  const STAGE_ORDER = () => GC.IDX.stages;
  const LVN = { 1: 'Foundation', 2: 'Core', 3: 'Extended+' };
  const KIND = { c: 'Multiple choice', n: 'Calculation', q: 'Written', d: 'Diagram', lt: 'Level Test' };

  /* ---------- small helpers ---------- */
  const b64 = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64 = s => decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4))));
  const sum4 = s => { let h = 2166136261; for (const ch of 'quilio·' + s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0').slice(0, 4); };
  /* Short completion codes (QH2). Google Classroom shows only the first 200 characters of an answer in its
     "Student answers" list, so a code must stay well under that for one copy of the whole page to work.
     The code holds only the homework id, the time, a few characters per answer and the name; the teacher's
     browser already knows the questions (it set the homework, or was given its link). Written answers are
     marked on the student's device; their wording is not carried. Format: QH2.<id>_<secs>_<mins>_<answers>_<name>.<check> */
  const QMAX = 190;
  function tokOf(it, r, typed) {
    if (!r || !it) return ''; const m = Math.max(0, Math.min(9, +r[1] || 0));
    if (it.k === 'd') return 'd' + Math.max(0, Math.min(9, +r[0] || 0)) + m;
    if (isMC(it)) { const p = +r[2]; if (!(p >= 0 && p < 10)) return r[0] ? 'A' : '9'; return r[0] ? String.fromCharCode(65 + p) : String(p); }
    if (it.k === 'q') { if (r[2] === 's') return 'qs' + m; const b = String(r[2] || 'p').slice(1).replace(/[^01]/g, '').slice(0, 35); return 'q' + m + b.length.toString(36) + (b ? parseInt(b, 2).toString(36) : ''); }
    const t = typed && /^-?\\d+(\\.\\d+)?$/.test(r[3] || '') ? String(r[3]).replace('-', 'm').replace('.', 'p').slice(0, 8) : '';
    return 'n' + (r[2] === 's' ? 's' : r[0] ? 'y' : 'x') + m + (r[0] ? '' : t);
  }
  function shortCode(P, name, secs, mins, rs, items) {
    const make = (typed, nm) => { const d = `${P.id}_${Math.max(0, secs).toString(36)}_${mins.toString(36)}_${rs.map((r, k) => tokOf(items[k], r, typed)).join('-')}_${b64(nm)}`; return `QH2.${d}.${sum4(d)}`; };
    let nm = String(name).replace(/\s+/g, ' ').trim(), c = make(true, nm); if (c.length > QMAX) c = make(false, nm);
    while (c.length > QMAX && nm.length > 4) { nm = nm.slice(0, -1); c = make(false, nm); }
    return c;
  }
  // homework this browser knows: what it set, plus homework whose link was pasted into Class results
  const knownHW = id => { const a = myHW().find(x => x.P && x.P.id === id); if (a) return a.P; return (store.get('gc.teach.known', []) || []).find(P => P && P.id === id) || null; };
  function learnLinks(text) {
    const got = []; (String(text || '').match(/#hw=[A-Za-z0-9_-]{20,}/g) || []).forEach(x => { const P = readHW(x.slice(4)); if (P && P.id && !knownHW(P.id)) got.push(P); });
    if (got.length) store.set('gc.teach.known', (store.get('gc.teach.known', []) || []).concat(got).slice(-80)); return got.map(P => P.id);
  }
  function fromQH2(d) {
    const p = d.split('_'); if (p.length < 5) return null; const [h, s36, f36, ans] = p, P = knownHW(h); let n = '?'; try { n = unb64(p.slice(4).join('_')) || '?'; } catch (e) { }
    if (!P) return { h, n, unknown: true };
    const r = ans.split('-').map(t => { if (!t) return null; const c = t[0];
      if (c >= '0' && c <= '9') return [0, 1, +c];
      if (c >= 'A' && c <= 'J') return [1, 1, c.charCodeAt(0) - 65];
      if (c === 'd') return [+t[1] || 0, +t[2] || 0, 'p', ''];
      if (c === 'q') { const m = +t[1] || 0; if (t[2] === 's') return [0, m, 's', '']; const cnt = parseInt(t[2], 36) || 0, bits = cnt ? (parseInt(t.slice(3), 36) || 0).toString(2).padStart(cnt, '0').slice(-cnt) : ''; return [Math.min(m, [...bits].filter(x => x === '1').length), m, 'p' + bits, '']; }
      if (c === 'n') { const m = +t[2] || 0; return [t[1] === 'y' ? m : 0, m, t[1] === 's' ? 's' : '', t.slice(3).replace('m', '-').replace('p', '.')]; }
      return null; });
    return { h, ti: P.t || 'Homework', cl: P.cl || '', due: P.due || '', n, s: parseInt(s36, 36) || 0, f: parseInt(f36, 36) || 0, it: P.it, r };
  }
  const rid = () => Math.random().toString(36).slice(2, 8);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const fmtDay = d => d ? new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : '';
  const mins = s => s < 60 ? '< 1 min' : Math.round(s / 60) + ' min';
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* ---------- results hand-in (optional; see js/sync-config.js) ---------- */
  const SYNC = () => String(window.QUILIO_SYNC || '').trim();
  async function sha(t) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
  async function apiPost(body) { const r = await fetch(SYNC(), { method: 'POST', body: JSON.stringify(body) }); return r.json(); }
  async function apiGet(q) { const r = await fetch(SYNC() + (SYNC().includes('?') ? '&' : '?') + new URLSearchParams(q)); return r.json(); }
  const TC_RE = /QT1-([a-z0-9]{6,24})-([a-z0-9]{6,24})/gi, TC_ONE = /^QT1-([a-z0-9]{6,24})-([a-z0-9]{6,24})$/i;
  // one teacher code per teacher, kept in this browser: the same code covers every homework they set
  const myTC = () => store.get('gc.teach.tc', '');

  const tcParts = c => { const m = TC_ONE.exec(String(c || '').trim()); return m ? { t: m[1].toLowerCase(), k: m[2].toLowerCase() } : null; };
  const signInBox = () => { const c = myTC(), nm = store.get('gc.teach.name', '');
    return c && nm ? `<div class="panel t-tc is-in"><p>✓ Signed in as <b>${esc(nm)}</b> with teacher code <b class="t-tcode">${esc(c)}</b>. Every homework you set goes to this code.</p><button type="button" class="chip" data-t="tcchange">Use a different code</button></div>`
      : `<div class="panel t-tc"><h2><i>0</i>Type your teacher code</h2><p>You got it by email. It starts with <b>QT1-</b>. You only do this once on each device.</p><div class="t-link"><input id="tcUse" type="text" placeholder="QT1-…" spellcheck="false" autocomplete="off" aria-label="Your teacher code" value="${esc(c)}"><button type="button" class="btn small" data-t="tcsave">Save my code</button></div><p class="t-msg" id="tcUseMsg"></p></div>`; };
  async function saveTC(v, msgEl) {
    const p = tcParts(v); if (!p) { msgEl.innerHTML = '<b class="t-warn">That is not a teacher code. It looks like QT1- then two groups of letters and numbers.</b>'; return false; }
    msgEl.textContent = 'Checking…';
    try { const j = await apiGet({ a: 'who', t: p.t, k: p.k });
      if (j && j.ok) { store.set('gc.teach.tc', `QT1-${p.t}-${p.k}`); store.set('gc.teach.name', j.name || ''); return true; }
      msgEl.innerHTML = `<b class="t-warn">${j && j.err === 'wrong teacher code' ? 'The second half of the code is wrong. Copy it again from the email.' : 'This code is not on the list. Copy it again from the email, or ask for a new one.'}</b>`; }
    catch (e) { msgEl.innerHTML = '<b class="t-warn">Could not check the code. Check the internet connection and try again.</b>'; }
    return false;
  }
  async function copy(text, btn) {
    let ok = false; try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { }
    if (!ok) { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); try { ok = document.execCommand('copy'); } catch (e) { } t.remove(); }
    if (btn) { const was = btn.dataset.label || btn.textContent; btn.dataset.label = was; btn.textContent = ok ? 'Copied ✓' : 'Select and copy it'; setTimeout(() => { if (btn.isConnected) btn.textContent = was; }, 1800); }
    return ok;
  }
  // a question reference is "lecture~kind~index"; it resolves to the card item revise.js understands
  const ref = it => `${it.src}~${it.k}~${it.i}`;
  async function resolve(refs) {
    const Ls = [...new Set(refs.map(r => r.split('~')[0]))].map(id => GC.BY[id]).filter(Boolean), G = {};
    if (refs.some(r => r.split('~')[1] === 'lt') && GC.needOly) await GC.needOly();
    try { Object.assign(G, GC.lectData ? await GC.lectData(Ls) : {}); } catch (e) { }
    if (!GC.lectData) await Promise.all([...new Set(Ls.map(L => L.stage))].map(S => GC.stageData(S).then(g => { G[S.id] = g; }).catch(() => { })));
    const lt = (window.LevelTest || {}).Q || [];
    return refs.map(r => { const [src, k, i] = r.split('~'), L = GC.BY[src]; if (!L) return null;
      const q = k === 'lt' ? lt[+i] : k === 'd' ? ((window.QDiagrams || {})[src] || [])[+i] : (((G[L.stage.id] || {})[src] || {})[k] || [])[+i]; return q ? { src, k, i: +i, q } : null; });
  }
  const marksOf = it => it.k === 'n' || it.k === 'q' || it.k === 'd' ? it.q.k : 1;
  const qText = it => GC.plain(it.q.q).replace(/\s+/g, ' ').trim();
  const isMC = it => it.k === 'c' || (it.k === 'lt' && it.q.o);
  // read the result of an answered card off the page: [marks scored, marks available, extra, what they wrote]
  // extra: the option picked (multiple choice), 's' (looked at the answer first), or 'p' + one 0/1 per mark-scheme point (written)
  function readCard(el, it) {
    const res = el.dataset.res, m = marksOf(it);
    if (it.k === 'd') return [+el.dataset.score || 0, m, 'p' + (el.dataset.pts || ''), ''];
    if (isMC(it)) { const btns = $$('.opts button', el), pick = el.dataset.pick != null ? +el.dataset.pick : btns.findIndex(b => b.classList.contains('is-wrong')); return [res === '1' ? 1 : 0, 1, res === '1' ? it.q.a : pick]; }
    if (it.k === 'q' && res !== 's') { const hit = el.dataset.pts ? el.dataset.pts.split('').map(Number) : $$('.fb .pts li', el).map(x => x.classList.contains('hit') ? 1 : 0);
      return [Math.min(m, hit.reduce((a, b) => a + b, 0)), m, 'p' + hit.join(''), (($('textarea', el) || {}).value || '').trim().slice(0, 600)]; }
    const typed = it.k === 'n' ? ((($('.q-in input', el) || {}).value) || '').trim().slice(0, 40) : '';
    return [res === '1' ? m : 0, m, res === 's' ? 's' : '', typed];
  }

  /* ---------- the little tab bar shared by Tracker pages ---------- */
  window.GCNav = active => `<nav class="cr-nav" aria-label="Your study"><a href="#record" class="${active === 'record' ? 'is-on' : ''}">Record &amp; tracker</a><a href="#mistakes" class="${active === 'mistakes' ? 'is-on' : ''}">Mistakes notebook${(() => { const n = mistakes().filter(m => !m.fixed).length; return n ? ` <b>${n}</b>` : ''; })()}</a></nav>`;
  const teachNav = active => `<nav class="cr-nav" aria-label="For teachers"><a href="#teach" class="${active === 'teach' ? 'is-on' : ''}">1 · Set homework</a><a href="#teach-results" class="${active === 'teach-results' ? 'is-on' : ''}">2 · Homework history</a><a href="#teach-starter" class="${active === 'teach-starter' ? 'is-on' : ''}">3 · Starter</a><button type="button" class="t-lockbtn" data-gate="lock" title="Lock the teacher pages on this device">🔒 Lock</button></nav>`;
  const crumbs = parts => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#chemistry">Chemistry</a>${parts.map(p => `<span>${p}</span>`).join('')}</nav>`;

  /* =====================================================================
     MISTAKES NOTEBOOK
     ===================================================================== */
  function mistakes() {
    const R = RV.record(), out = [];
    Object.entries(R.L || {}).forEach(([id, e]) => { if (!GC.BY[id]) return; Object.entries(e.q || {}).forEach(([key, p]) => {
      const wrongs = p[3] != null ? p[3] : (p[0] ? 0 : 1); if (!wrongs && p[0]) return;
      const m = /^(lt|c|n|q|d)(\d+)$/.exec(key); if (!m) return; out.push({ ref: `${id}~${m[1]}~${m[2]}`, id, fixed: !!p[0], wrongs: Math.max(1, wrongs), t: p[2] || e.t }); }); });
    return out.sort((a, b) => (a.fixed - b.fixed) || b.t - a.t);
  }
  let mkFilter = 'open', mkStage = 'all';
  async function vMistakes(v) {
    document.title = 'Mistakes notebook · Quilio';
    const all = mistakes(), open = all.filter(m => !m.fixed), fixed = all.filter(m => m.fixed);
    v.innerHTML = `<div class="page cr">${crumbs(['Mistakes notebook'])}${GCNav('mistakes')}
      <header class="page-head"><p class="kicker">Saved in this browser only</p><h1>Mistakes notebook</h1><p>Every question you got wrong, collected for you. Answer one correctly and it moves to <b>Fixed</b>. Print the lot as a worksheet with an answer page at the back.</p></header>
      ${all.length ? `<div class="rec-stats"><div class="panel"><b>${open.length}</b><span>still to fix</span></div><div class="panel"><b>${fixed.length}</b><span>fixed</span></div><div class="panel"><b>${[...new Set(open.map(m => m.id))].length}</b><span>${open.length === 1 ? 'lecture' : 'lectures'} to look at again</span></div></div>
      <div class="cr-tools panel"><div class="cr-seg" role="group" aria-label="Show">${[['open', `Still wrong (${open.length})`], ['fixed', `Fixed (${fixed.length})`], ['all', `All (${all.length})`]].map(([k, l]) => `<button type="button" class="chip${mkFilter === k ? ' is-on' : ''}" data-mk="f" data-v="${k}">${l}</button>`).join('')}</div>
        <div class="cr-seg" role="group" aria-label="Stage"><button type="button" class="chip${mkStage === 'all' ? ' is-on' : ''}" data-mk="s" data-v="all">Every stage</button>${STAGE_ORDER().filter(S => all.some(m => GC.BY[m.id].stage === S)).map(S => `<button type="button" class="chip${mkStage === S.id ? ' is-on' : ''}" data-mk="s" data-v="${S.id}" style="--hue:var(--${S.id})">${S.label}</button>`).join('')}</div>
        <span class="grow"></span><button type="button" class="btn small ghost" data-mk="print">Print as a worksheet</button></div>
      <div id="mkList"><p class="cr-wait">Loading your questions…</p></div>`
      : `<div class="panel cr-empty"><h2>Nothing here yet 🎉</h2><p>When you answer a question wrongly, anywhere on Quilio, it lands here so you can come back to it.</p><a class="btn" href="#chemistry">Go to the lectures ${ARROW}</a></div>`}</div>`;
    if (!all.length) return;
    const show = all.filter(m => (mkFilter === 'all' || (mkFilter === 'open') !== m.fixed) && (mkStage === 'all' || GC.BY[m.id].stage.id === mkStage));
    const items = await resolve(show.map(m => m.ref)), box = $('#mkList'); if (!box || !box.isConnected) return;
    const byL = new Map(); show.forEach((m, k) => { if (!items[k]) return; if (!byL.has(m.id)) byL.set(m.id, []); byL.get(m.id).push([m, items[k]]); });
    box.innerHTML = byL.size ? [...byL].map(([id, list]) => { const L = GC.BY[id];
      return `<section class="mk-group" style="${hue(L)}"><h2><a href="#${id}"><span class="tag">${L.stage.label} ${L.code}</span>${esc(L.title)}</a><small>${plural(list.length, 'question')}</small></h2><div class="quiz">${list.map(([m, it]) => `<div class="mk-item"><span class="mk-st ${m.fixed ? 'ok' : 'no'}">${m.fixed ? 'Fixed ✓' : m.wrongs > 1 ? `Wrong ${m.wrongs} times` : 'Wrong last time'}</span>${RV.card(it)}</div>`).join('')}</div></section>`; }).join('')
      : `<div class="panel cr-empty"><h2>${mkFilter === 'open' ? 'All fixed 🎉' : 'Nothing to show'}</h2><p>${mkFilter === 'open' ? 'Every mistake in this view has been answered correctly since.' : 'Try another filter.'}</p></div>`;
  }
  function printMistakes() {
    const all = mistakes().filter(m => (mkFilter === 'all' || (mkFilter === 'open') !== m.fixed) && (mkStage === 'all' || GC.BY[m.id].stage.id === mkStage));
    resolve(all.map(m => m.ref)).then(items => {
      const list = items.filter(Boolean); if (!list.length) return;
      printSheet('My mistakes notebook', `${plural(list.length, 'question')} · printed ${fmtDay(today())}`, list);
    });
  }
  // a printable worksheet: the questions, space to answer, and the answers on a separate page at the back
  function printSheet(title, sub, list, head) {
    const qHtml = (it, n) => { const L = GC.BY[it.src], q = it.q;
      return `<li class="ps-q"><div class="ps-src">${L.stage.label} ${L.code} · ${esc(L.title)} · ${plural(marksOf(it), 'mark')}</div><div class="ps-text">${il(q.q)}</div>
        ${it.k === 'd' ? `<div class="ps-lines" style="--n:4"></div><p class="ps-src">Diagram question: best done online.</p>` : isMC(it) ? `<ol class="ps-opts" type="A">${q.o.map(o => `<li>${il(o)}</li>`).join('')}</ol>` : `<div class="ps-lines" style="--n:${it.k === 'q' ? Math.max(3, q.k * 2) : 3}"></div>`}</li>`; };
    const aHtml = (it) => { const q = it.q;
      if (isMC(it)) return `<li><b>${String.fromCharCode(65 + q.a)}</b> ${il(q.o[q.a])}${q.y || q.w ? `<div class="ps-why">${il(q.y || q.w)}</div>` : ''}</li>`;
      if (it.k === 'd') return `<li>${window.QDiagram ? QDiagram.names(q).map(esc).join('; ') : ''}</li>`;
      if (it.k === 'n') return `<li><b>${esc(q.a[0])}</b><ol class="ps-steps">${q.st.map(s => `<li>${il(s)}</li>`).join('')}</ol></li>`;
      if (it.k === 'lt') return `<li><b>${esc(String(q.a))}${q.u ? ' ' + esc(q.u) : ''}</b><div class="ps-why">${il(q.w || '')}</div></li>`;
      return `<li>${q.p.length > q.k ? `<i>Any ${q.k} from:</i>` : ''}<ul>${q.p.map(p => `<li>${il(p[0])}</li>`).join('')}</ul></li>`; };
    const sheet = document.createElement('div'); sheet.className = 'print-sheet';
    sheet.innerHTML = `<header><h1>${esc(title)}</h1><p>${esc(sub)}</p>${head || '<p class="ps-name">Class: ________</p>'}</header>
      <ol class="ps-list">${list.map(qHtml).join('')}</ol><section class="ps-answers"><h2>Answers and mark scheme</h2><ol>${list.map(aHtml).join('')}</ol></section>`;
    document.body.appendChild(sheet); html.classList.add('printing');
    const done = () => { html.classList.remove('printing'); sheet.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done); setTimeout(() => window.print(), 60);
  }
  window.addEventListener('gc-answer', () => { const n = $('.cr-nav a[href="#mistakes"] b'); if (n) { const k = mistakes().filter(m => !m.fixed).length; n.textContent = k; } });

  /* =====================================================================
     HOMEWORK (the student's page)
     ===================================================================== */
  const readHW = code => { try { const o = JSON.parse(unb64(code)); return o && o.v === 1 && Array.isArray(o.it) ? o : null; } catch (e) { return null; } };
  const hwLink = P => location.origin + location.pathname + '#hw=' + b64(JSON.stringify(P));
  let HW = null;
  async function vHW(v, code) {
    const P = readHW(code); document.title = 'Homework · Quilio';
    if (!P) { v.innerHTML = `<div class="page cr"><div class="panel cr-empty"><h2>This homework link is broken</h2><p>Part of the link is missing. Copy the whole link from your teacher again.</p><a class="btn" href="#chemistry">Go to the lectures ${ARROW}</a></div></div>`; return; }
    document.title = P.t + ' · Quilio';
    const KEY = 'gc.hw.' + P.id, S = store.get(KEY, null) || { r: {} };
    const due = P.due, late = due && today() > due;
    v.innerHTML = `<div class="page cr hw hw-quiet"><header class="hw-head panel"><p class="kicker">Homework${P.cl ? ' · ' + esc(P.cl) : ''}${P.by ? ' · from ' + esc(P.by) : ''}</p><h1>${esc(P.t)}</h1>
      <div class="hw-meta">${due ? `<span class="hw-due${late ? ' is-late' : ''}">${late ? 'Was due' : 'Due'} ${fmtDay(due)}</span>` : ''}<span>${plural(P.it.length, 'question')}</span><span>about ${Math.max(5, Math.round(P.it.length * 2.5))} min</span></div>
      <p class="hw-how">Answer every question carefully: <b>each answer is saved as soon as you give it</b> and cannot be changed. Everyone gets the questions in a <b>different random order</b>. When you have answered them all, you see your report: <b>take a screenshot of it and hand it in</b> the way your teacher asked.</p>
      <div id="hwWho"></div></header><div class="hw-stick" role="status"><span class="hw-stick-t">${esc(P.t)}</span><div class="hw-bar" aria-hidden="true"><i></i></div><p class="hw-count" aria-live="polite"></p></div>
      <div id="hwBody"></div><div id="hwEnd"></div></div>`;
    HW = { P, S, KEY, items: null };
    if (!S.start) { S.start = Date.now(); store.set(KEY, S); }   // no names: the homework starts straight away
    await hwLoad();
  }
  // the student's name comes first, so Hand in is one press at the end
  function hwWho(ask) {
    const box = $('#hwWho'); if (!box || !HW) return; const { S } = HW;
    box.innerHTML = ask ? `<div class="hw-who is-ask"><label for="hwName"><b>Your registration number</b> (no names, please)</label><div class="t-link"><input id="hwName" type="text" inputmode="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="e.g. 00000" value="${esc(S.name || store.get('gc.name', ''))}"><button type="button" class="btn" data-hw="start">${S.name ? 'Save' : 'Start the homework'} ${ARROW}</button></div></div>`
      : `<div class="hw-who"><span>🪪 Registration number <b>${esc(S.name)}</b></span><button type="button" class="chip" data-hw="rename">Wrong number? Change it</button></div>`;
    if (ask) setTimeout(() => { const i = $('#hwName'); if (i && !i.value) i.focus(); }, 30);
  }
  async function hwStart() {
    const i = $('#hwName'), name = ((i && i.value) || '').replace(/\s+/g, '').toUpperCase(); if (!name || !/^[A-Z0-9\-\/]{1,20}$/.test(name) || !/\d/.test(name)) { if (i) { i.focus(); i.classList.add('is-bad'); i.title = 'Type your registration number (digits, maybe with letters). Do not type your name.'; } return; }
    const { S } = HW, changed = S.name && S.name !== name; S.name = name; store.set('gc.name', name);
    if (!S.start) S.start = Date.now(); store.set(HW.KEY, S); hwWho(false);
    if (!HW.items) await hwLoad(); else if (changed && S.code) { S.code = ''; S.sent = ''; store.set(HW.KEY, S); hwTally(); }
  }
  async function hwLoad() {
    const { P, S } = HW; $('#hwBody').innerHTML = '<p class="cr-wait">Loading the questions…</p>';
    const items = await resolve(P.it); if (!$('#hwBody') || !HW) return; HW.items = items;
    // every student gets the questions in their own random order, so "what's number 5?" means nothing; the order is kept if they come back
    if (!Array.isArray(S.ord) || S.ord.length !== items.length || S.ord.some(n => !(n >= 0 && n < items.length))) { S.ord = shuffle(items.map((x, n) => n)); store.set(HW.KEY, S); }
    $('#hwBody').innerHTML = `<div class="quiz">${S.ord.map((n, k) => { const it = items[n]; return it ? `<div class="hw-item${S.r[n] ? ' is-done' : ''}" data-n="${n}">${RV.card(it, 'Q' + (k + 1))}${S.r[n] ? '<p class="hw-first">✓ Answer saved</p>' : ''}</div>` : `<div class="panel cr-miss">Q${k + 1}: this question is no longer on Quilio. Skip it.</div>`; }).join('')}</div>`;
    // homework cards: neutral wording, and no way to look at the answer
    $$('#hwBody textarea').forEach(t => { t.placeholder = 'Write your answer, then press Save answer.'; });
    $$('#hwBody [data-rv="mark"], #hwBody [data-rv="check"]').forEach(b => { b.textContent = 'Save answer'; });
    $$('#hwBody [data-rv="model"], #hwBody [data-rv="work"], #hwBody [data-rv="self"]').forEach(b => b.remove());   // homework never shows the marks
    $$('#hwBody [data-rv="dcheck"]').forEach(b => { b.textContent = 'Save answer'; });
    $$('#hwBody .hw-item.is-done .dg').forEach(d => d.closest('.q').classList.add('dg-locked')); $$('#hwBody .hw-item.is-done [data-rv="dreset"]').forEach(b => b.remove());
    $$('#hwBody .hw-item.is-done').forEach(box => { $$('button, input, textarea', box).forEach(x => { x.disabled = true; }); });
    hwTally();
  }
  function hwTally() {
    if (!HW || !HW.items || !$('#hwBody')) return; const { P, S, items } = HW, total = items.filter(Boolean).length, done = Object.keys(S.r).length;
    $('.hw-bar i').style.width = pc(done, total) + '%'; $('.hw-count').innerHTML = `<b>${done}</b> of ${total} answered`;
    const end = $('#hwEnd'); html.classList.toggle('hw-report-on', done >= total); if (done < total) { end.innerHTML = ''; return; }
    const got = Object.values(S.r).reduce((a, r) => a + r[0], 0), max = Object.values(S.r).reduce((a, r) => a + r[1], 0);
    if (!S.fin) { S.fin = Date.now(); store.set(HW.KEY, S); }
    const secs = Math.round((S.fin - S.start) / 1000), mm = Math.floor(secs / 60), ss = secs % 60, rows = items.map((it, n) => { const r = S.r[n]; if (!it || !r) return ''; const ok = r[0] >= r[1], part = r[0] > 0 && !ok; return `<li class="${ok ? 'ok' : part ? 'part' : 'no'}"><b>#${n + 1}</b><span>${ok ? '✓' : part ? r[0] + '/' + r[1] : '✗'}</span></li>`; }).join(''), right = items.filter((it, n) => it && S.r[n] && S.r[n][0] >= S.r[n][1]).length;
    end.innerHTML = `<section class="hw-end hw-shot panel"><p class="kicker">All done ✓ · your results</p><h2>${esc(P.t)}</h2>
      <p class="hw-shot-meta">${P.cl ? esc(P.cl) + ' · ' : ''}${P.by ? esc(P.by) + ' · ' : ''}finished ${new Date(S.fin).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}${P.due ? (new Date(S.fin).toISOString().slice(0, 10) > P.due ? ' · <b class="t-warn">late</b> (due ' + fmtDay(P.due) + ')' : ' · on time') : ''}</p>
      <div class="hw-shot-big"><div><b>${right} / ${total}</b><span>questions right</span></div><div><b>${pc(got, max)}%</b><span>${got} of ${max} marks</span></div><div><b>${mm} min ${String(ss).padStart(2, '0')} s</b><span>time taken</span></div></div>
      <ol class="hw-shot-grid">${rows}</ol>
      <p class="hw-shot-note">#1, #2… follow your teacher's list, not the order you saw the questions in.</p>
      <div class="hw-hand"><h3>Hand it in: take a screenshot 📸</h3><p>Take a screenshot of this whole box, from the title down to here, and hand it in the way your teacher asked (for example: attach it to the Google Classroom assignment and press <b>Turn in</b>).</p>
        <ol class="hw-steps"><li><b>Windows:</b> <kbd>Win</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd>, then drag over the box</li><li><b>Mac:</b> <kbd>⌘</kbd> + <kbd>Shift</kbd> + <kbd>4</kbd>, then drag over the box</li><li><b>Chromebook:</b> <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Show windows</kbd></li><li><b>iPad or phone:</b> press the power button and volume up together</li></ol></div>
</section>`;
  }
  const sentBox = () => `<div class="hw-sent"><b>Handed in ✓</b><span>Your teacher can see your results now. You can close this page.</span></div>`;
  const codeBox = (c, copied) => HW && HW.P.sy && SYNC() ? `<div class="hw-code"><p>Backup code. You only need this if your teacher asks for it.</p><code>${esc(c)}</code><div class="hw-code-btns"><button type="button" class="btn small" data-hw="copy">Copy code</button></div></div>`
    : `<div class="hw-code hw-paste"><p class="hw-big">${copied ? '✓ Your code is copied.' : 'Copy your code with the button below.'}</p>
      <ol class="hw-steps"><li>Go back to <b>Google Classroom</b>.</li><li>Click in the <b>answer box</b> under the question.</li><li>Press <kbd>Ctrl</kbd> + <kbd>V</kbd> (on a Mac <kbd>⌘</kbd> + <kbd>V</kbd>) to paste it.</li><li>Press <b>Turn in</b>. Done! 🎉</li></ol>
      <code>${esc(c)}</code><div class="hw-code-btns"><button type="button" class="btn small" data-hw="copy">${copied ? 'Copy it again' : 'Copy my code'}</button></div></div>`;
  function makeCode() {
    const { P, S, items } = HW; if (!S.anon) S.anon = rid() + rid().slice(0, 2);   // a random tag, not a name: it only stops one student's code counting twice
    const name = S.anon;
    S.code = shortCode(P, name, Math.round((S.fin - S.start) / 1000), Math.round(S.fin / 60000), items.map((it, n) => S.r[n] || null), items); store.set(HW.KEY, S);
    if (P.sy && SYNC()) { $('#hwCode').innerHTML = codeBox(S.code); sendCode(); }
    else copy(S.code).then(ok => { $('#hwCode').innerHTML = codeBox(S.code, ok); $('#hwCode').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  }
  async function sendCode() {
    const { P, S } = HW, box = $('#hwSend'); if (!box) return; box.innerHTML = '<p class="hw-sending">Handing in…</p>';
    const got = Object.values(S.r).reduce((a, r) => a + r[0], 0);
    let ok = false; try { const j = await apiPost({ t: 'sub', h: P.id, n: S.name, sc: got, code: S.code }); ok = !!(j && j.ok); } catch (e) { }
    if (ok) { S.sent = S.code; store.set(HW.KEY, S); }
    if ($('#hwSend')) $('#hwSend').innerHTML = ok ? sentBox() : `<div class="hw-sent is-bad"><b>Could not hand it in</b><span>Check the internet connection and try again. If it still fails, copy the code below and give it to your teacher.</span><button type="button" class="btn small" data-hw="resend">Try again</button></div>`;
  }
  // the finished report is for a screenshot, so the floating buttons step aside while it is open
  window.addEventListener('hashchange', () => { if (!/^#hw=/.test(location.hash)) html.classList.remove('hw-report-on'); });
  // answers in a homework card: keep the first try
  view.addEventListener('rv-answer', e => {
    if (!HW || !e.target.closest) return; const box = e.target.closest('.hw-item'); if (!box) return; const n = +box.dataset.n, it = HW.items[n]; if (!it || HW.S.r[n]) return;
    HW.S.r[n] = readCard(e.target.closest('.q'), it); store.set(HW.KEY, HW.S);
    box.classList.add('is-done'); box.insertAdjacentHTML('beforeend', '<p class="hw-first">✓ Answer saved</p>'); hwTally();
  });


  /* =====================================================================
     TEACHERS ONLY: the teacher pages ask for the teacher password once on each device.
     Only a hash of the password is in this file. To change the password, replace TEACH_HASH with
     the SHA-256 of 'quilio-teach·' + the new password in lower case (everyone then has to type the new one).
     Capitals and spaces do not matter: what is typed is lower-cased and trimmed before it is checked.
     ===================================================================== */
  const TEACH_HASH = 'f025fd65b0867e98162f62f9701d2a7e36025fc114c0b110423dd11f999451cf';
  const teachOk = () => store.get('gc.teach.ok', '') === TEACH_HASH;
  function vGate(v, then) {
    document.title = 'Teachers only · Quilio';
    v.innerHTML = `<div class="page cr teach"><div class="panel t-gate"><div class="t-lock">🔒</div><h1>Teachers only</h1><p>This part of Quilio is for teachers: setting homework and keeping a history of it. Type the teacher password to continue.</p>
      <div class="t-link"><input id="gateIn" type="password" autocomplete="current-password" placeholder="Teacher password" aria-label="Teacher password"><button type="button" class="btn" data-gate="go">Unlock ${ARROW}</button></div><p class="t-msg" id="gateMsg" aria-live="polite"></p>
      <p class="t-gate-small">You only need to do this once on each device. Not a teacher? <a href="#chemistry">Go back to the lectures</a>.</p></div></div>`;
    const go = async () => { const val = $('#gateIn').value.trim().toLowerCase(); if (!val) return; let h = '';
      try { h = await sha('quilio-teach·' + val); } catch (e) { $('#gateMsg').innerHTML = '<b class="t-warn">This browser cannot check the password. Try Chrome, Edge or Safari.</b>'; return; }
      if (h === TEACH_HASH) { store.set('gc.teach.ok', h); then(); } else { $('#gateMsg').innerHTML = '<b class="t-warn">That is not the teacher password.</b>'; $('#gateIn').select(); } };
    $('[data-gate="go"]').addEventListener('click', go); $('#gateIn').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    setTimeout(() => { const i = $('#gateIn'); if (i) i.focus(); }, 50);
  }

  /* =====================================================================
     FOR TEACHERS: set homework
     ===================================================================== */
  const T = { lec: new Set(), mode: 'auto', n: 10, pick: new Set(), stage: null, q: '' };
  const myHW = () => store.get('gc.teach.hw', []);
  async function vTeach(v) {
    document.title = 'Set homework · Quilio';
    if (!T.stage) T.stage = (STAGE_ORDER().find(S => S.id === 'igcse') || STAGE_ORDER()[0]).id;
    const prof = store.get('gc.teach.me', {});
    v.innerHTML = `<div class="page cr teach">${crumbs(['For teachers'])}${teachNav('teach')}
      <header class="page-head"><p class="kicker">For teachers · no sign-up</p><h1>Set homework in three steps</h1><p>Pick the lectures, choose the questions, and send one link. ${SYNC() ? 'Students answer on any device and press Hand in. You get one <b>teacher code</b>: type it into <a href="#teach-results">Class results</a> to see the whole class.' : 'Students answer on any device, no name needed, each in their own random order. At the end they screenshot their report and hand it in on Google Classroom. Everything you set is kept in <a href="#teach-results">Homework history</a>.'}</p></header>
      ${tutBtn(0, 'How to choose questions, send the link on Google Classroom and find it again in Homework history. Every click explained.')}
      ${SYNC() ? signInBox() : ''}
      <ol class="t-steps">
        <li class="panel t-step"><h2><i>1</i>Choose the lectures</h2>
          <div class="filterbar"><input id="tSearch" type="search" placeholder="Search lectures" aria-label="Search lectures" autocomplete="off" value="${esc(T.q)}">${STAGE_ORDER().map(S => `<button type="button" class="chip${T.stage === S.id ? ' is-on' : ''}" data-t="stage" data-v="${S.id}">${S.label}</button>`).join('')}</div>
          <div id="tLec" class="t-lec"></div><p class="t-sel" id="tSel"></p></li>
        <li class="panel t-step"><h2><i>2</i>Choose the questions</h2>
          <div class="cr-seg"><button type="button" class="chip${T.mode === 'auto' ? ' is-on' : ''}" data-t="mode" data-v="auto">Let Quilio pick a mix</button><button type="button" class="chip${T.mode === 'pick' ? ' is-on' : ''}" data-t="mode" data-v="pick">Pick them myself</button></div>
          <div id="tQ"></div></li>
        <li class="panel t-step"><h2><i>3</i>Name it and send it</h2>
          <div class="t-form"><label>Title<input id="tTitle" type="text" placeholder="e.g. Atomic structure homework"></label>
            <label>Class<input id="tClass" type="text" placeholder="e.g. Class A" value="${esc(prof.cl || '')}"></label>
            <label>Due date<input id="tDue" type="date" min="${today()}"></label>
            <label>Quilio Tutor during this homework<select id="tTutor"><option value="">Off (students can't use it)</option><option value="h">Hints only (no answers)</option></select></label></div>
          <button type="button" class="btn" data-t="make">Make the homework link ${ARROW}</button><div id="tOut"></div></li></ol>
      ${myHW().length ? `<p class="t-mine-go"><a class="btn small ghost" href="#teach-results">See all ${pl(myHW().length, 'homework', 'homework')} you have set in Homework history ${ARROW}</a></p>` : ''}
      ${SYNC() ? `<details class="panel t-help"><summary>How does it work?</summary><p>Your teacher code keeps your homework together. The homework link holds the questions, so students need no accounts. When a student presses Hand in, their answers, score and time are saved to one Google Sheet under your homework. You type your teacher code into <b>Class results</b> to see every class, every homework and every student's report. It is not exam-proof security: use it for homework and practice, not for tests that count.</p></details>` : `<details class="panel t-help"><summary>How does it work without accounts?</summary><p>The homework link holds the whole homework, so there is nothing to set up. Each student gets the same questions in their own random order. When they finish, Quilio shows them a report (each question ✓, ✗ or part marks, their score and time), numbered in your order (#1, #2…). They screenshot it and hand it in on Google Classroom. Nothing is stored on a server; your list of homework is kept in this browser under <b>Homework history</b>. A screenshot is not exam-proof: use it for homework, not for tests that count.</p></details>`}</div>`;
    renderLec(); await renderQ();
    if (!store.get('gc.tut.auto', 0)) { store.set('gc.tut.auto', 1); setTimeout(() => { if (location.hash === '#teach' && !$('.tut')) openTut(0); }, 600); }
  }
  function renderLec() {
    const box = $('#tLec'); if (!box) return; const q = T.q.trim().toLowerCase();
    const stages = q ? STAGE_ORDER() : STAGE_ORDER().filter(S => S.id === T.stage);
    box.innerHTML = stages.map(S => S.topics.map(Tp => { const ls = Tp.lectures.filter(L => L.q && (!q || `${L.code} ${L.title} ${Tp.title}`.toLowerCase().includes(q))); if (!ls.length) return '';
      const on = ls.filter(L => T.lec.has(L.id)).length;
      return `<details class="t-topic" style="--hue:var(--${S.id})"${q || on ? ' open' : ''}><summary><span>${q ? S.label + ' · ' : ''}Topic ${Tp.n} · ${esc(Tp.title)}</span>${on ? `<b>${on} chosen</b>` : ''}</summary><div>${ls.map(L => `<label class="t-l"><input type="checkbox" data-t="lec" value="${L.id}"${T.lec.has(L.id) ? ' checked' : ''}><span><b>${L.code}</b> ${esc(L.title)}</span><small>${plural(L.q + ((window.QDiagrams || {})[L.id] || []).length, 'question')}${((window.QDiagrams || {})[L.id] || []).length ? ' · incl. diagrams' : ''}</small></label>`).join('')}</div></details>`; }).join('')).join('') || '<p class="cr-wait">No lecture matches.</p>';
    const n = T.lec.size; $('#tSel').innerHTML = n ? `<b>${plural(n, 'lecture')} chosen:</b> ${[...T.lec].map(id => GC.BY[id]).map(L => `<button type="button" class="chip small-x" data-t="unlec" data-v="${L.id}">${L.stage.label} ${L.code} ×</button>`).join(' ')}` : 'Tick one or more lectures. You can mix stages.';
  }
  async function poolFor(ids) {
    const Ls = ids.map(id => GC.BY[id]), G = GC.lectData ? await GC.lectData(Ls) : {};
    const lt = RV.ltItems(); return Ls.map(L => RV.itemsOf(L, G[L.stage.id][L.id]).concat(lt.filter(x => x.src === L.id)));
  }
  async function renderQ() {
    const box = $('#tQ'); if (!box) return; if (!T.lec.size) { box.innerHTML = '<p class="cr-wait">Choose at least one lecture first.</p>'; return; }
    const pools = await poolFor([...T.lec]), total = pools.reduce((a, p) => a + p.length, 0); if (!$('#tQ')) return;
    if (T.mode === 'auto') { T.n = Math.min(T.n, total) || Math.min(10, total);
      box.innerHTML = `<div class="t-auto"><label>How many questions?<select id="tN">${[5, 8, 10, 12, 15, 20, 25, 30].filter(x => x <= total).concat(total).filter((x, i, a) => a.indexOf(x) === i).map(x => `<option value="${x}"${x === T.n ? ' selected' : ''}>${x}${x === total ? ' (all)' : ''}</option>`).join('')}</select></label>
        <p>Quilio shares them out across your ${plural(T.lec.size, 'lecture')} and mixes multiple choice, calculations and written answers. Most are upper Extended level, with some core and a few foundation questions. ${total} available.</p></div>`; return; }
    box.innerHTML = `<p class="t-picknote"><b id="tPickN">${T.pick.size}</b> chosen. Tick the questions you want, in the order you want them.</p>${pools.map((p, k) => { const L = GC.BY[[...T.lec][k]];
      return `<div class="t-qgroup"><h3><span class="tag" style="${hue(L)}">${L.stage.label} ${L.code}</span> ${esc(L.title)}</h3>${p.map(it => `<label class="t-qrow"><input type="checkbox" data-t="pick" value="${ref(it)}"${T.pick.has(ref(it)) ? ' checked' : ''}><span class="t-kind k-${it.k}">${KIND[it.k]}${it.k !== 'c' && it.k !== 'lt' ? ' · ' + plural(marksOf(it), 'mark') : ''}</span><span class="t-lv lv${RV.levelOf(it)}">${LVN[RV.levelOf(it)]}</span><span class="t-qt">${il(it.q.q)}</span></label>`).join('')}</div>`; }).join('')}`;
  }
  async function makeHW() {
    let refs;
    if (!T.lec.size) { $('#tOut').innerHTML = '<p class="t-err">Choose at least one lecture in step 1.</p>'; return; }
    if (T.mode === 'pick') { refs = [...T.pick]; if (!refs.length) { $('#tOut').innerHTML = '<p class="t-err">Tick at least one question in step 2.</p>'; return; } }
    else { // share the questions out across the lectures, then mix the levels about 6 upper Extended : 3 core : 1 foundation
      refs = RV.mixAcross(await poolFor([...T.lec]), T.n).map(ref); }
    const Ls = [...T.lec].map(id => GC.BY[id]), t = $('#tTitle').value.trim() || (Ls.length === 1 ? `${Ls[0].stage.label} ${Ls[0].code} ${Ls[0].title}` : `${Ls[0].stage.label} ${Ls[0].code} to ${Ls[Ls.length - 1].code}`) + ' homework';
    const P = { v: 1, id: rid(), t, by: '', cl: $('#tClass').value.trim(), due: $('#tDue').value || '', it: refs }; if ($('#tTutor') && $('#tTutor').value) P.tu = $('#tTutor').value;
    let tc = '', regErr = '';
    if (SYNC()) { const tp = tcParts(myTC());
      if (!tp || !store.get('gc.teach.name', '')) { $('#tOut').innerHTML = '<p class="t-err">First type your teacher code at the top of this page (step 0), then press this button again.</p>'; const t0 = $('#tcUse'); if (t0) { t0.scrollIntoView({ behavior: 'smooth', block: 'center' }); t0.focus(); } return; }
      $('#tOut').innerHTML = '<p class="cr-wait">Making the homework…</p>'; P.id = rid() + rid();
      try { const j = await apiPost({ t: 'reg', h: P.id, tid: tp.t, k: tp.k, ti: P.t, cl: P.cl, by: P.by, due: P.due, it: P.it });
        if (j && j.ok) { P.sy = 1; tc = myTC(); } else regErr = j && j.err === 'wrong teacher code' ? 'Your saved teacher code is not right any more. Press “Use a different code” at the top and type it again.' : ''; } catch (e) { } }
    store.set('gc.teach.me', { by: P.by, cl: P.cl }); const mine = myHW(); mine.push({ P, made: Date.now(), tc }); store.set('gc.teach.hw', mine.slice(-300));
    const link = hwLink(P), share = 'https://classroom.google.com/share?url=' + encodeURIComponent(link) + '&title=' + encodeURIComponent(P.t);
    $('#tOut').innerHTML = `<div class="t-done"><p class="kicker">Ready ✓</p><h3>${esc(P.t)}</h3><p>${plural(refs.length, 'question')}${P.due ? ' · due ' + fmtDay(P.due) : ''}.${tc ? ' Send this link to your class:' : ''}</p>
      ${tc ? `<div class="t-link"><input type="text" readonly value="${esc(link)}" aria-label="Homework link"><button type="button" class="btn small" data-t="copyout">Copy link</button></div>` : ''}
      <div class="t-share"><a class="btn small ghost" href="${esc(share)}" target="_blank" rel="noopener">Share to Google Classroom</a><a class="btn small ghost" href="${esc(link)}" target="_blank" rel="noopener">Preview as a student</a><button type="button" class="btn small ghost" data-t="print" data-id="${P.id}">Print a paper copy</button></div>
      ${tc ? `<p class="t-tell">Tell the class: <i>“Do the questions and press <b>Hand in</b> at the end.”</i> Their results arrive by themselves.</p>
        <p class="t-tell">To see them, open <a href="#teach-results">Class results</a> and type your teacher code. This homework will be under <b>${esc(P.cl || 'No class name')}</b>.</p>`
      : `<div class="t-link"><input type="text" readonly value="${esc(link)}" aria-label="Homework link"><button type="button" class="btn small" data-t="copyout">Copy link</button></div>
        <div class="t-howto"><h4>Send it on Google Classroom</h4>
          <ol class="do"><li>Press <b>Share to Google Classroom</b>, choose your class, then choose <b>Create assignment</b>. The link is already attached.</li>
          <li>Paste these instructions into the assignment:<div class="say"><span>${esc(qText2(P, link))}</span><button type="button" class="btn small" data-t="copyq">Copy the instructions</button></div></li>
          <li>Set the due date in Classroom too, then press <b>Assign</b>. Students do the homework, screenshot their report at the end and attach it. You see every screenshot under <b>Student work</b>.</li></ol>
          <p class="t-tell">Every student gets these questions in a different random order. Their report numbers them in your order (#1, #2…), the same as in <a href="#teach-results">Homework history</a>, where this homework is now saved.</p></div>${SYNC() ? `<p class="t-err">${regErr || 'The results hand-in could not be reached.'}</p>` : ''}`}</div>`;
  }
  const qText2 = (P, link) => `${P.t}: open this link and answer every question (no name needed). Everyone gets the questions in a different order. At the end, take a screenshot of your report, attach it here and press Turn in. ${link}`;
  async function printHW(id) { const h = myHW().find(x => x.P.id === id); if (!h) return; const items = (await resolve(h.P.it)).filter(Boolean); printSheet(h.P.t, `${h.P.cl ? h.P.cl + ' · ' : ''}${plural(items.length, 'question')}${h.P.due ? ' · due ' + fmtDay(h.P.due) : ''}${h.P.by ? ' · ' + h.P.by : ''}`, items); }

  /* =====================================================================
     FOR TEACHERS: class results
     ===================================================================== */
  let RS = { hw: null, sort: 'name', qsort: 'order' };
  /* Finds completion codes in anything pasted (a whole Classroom page, comments, a sheet column).
     Copying from web pages can break a long code with line breaks, spaces or invisible characters,
     so those are removed first; the 4-character check then tells a whole code from a cut-off one. */
  function findCodes(text) {
    const t = String(text || '').normalize('NFKC').replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '').replace(/[\u2010-\u2015\u2212]/g, '-');
    const codes = [], cut = []; let m; const re = /QH([12])\s*\./g;
    while ((m = re.exec(t))) {
      let rest = t.slice(m.index + m[0].length); const nx = rest.search(/QH[12]\s*\./); if (nx >= 0) rest = rest.slice(0, nx);
      const flat = (rest.match(/^[A-Za-z0-9_\-.\s]*/) || [''])[0].replace(/\s+/g, ''), k = flat.match(/^([A-Za-z0-9_-]{8,})\.([0-9a-fA-F]{4})/);
      if (k && sum4(k[1]) === k[2].toLowerCase()) codes.push(`QH${m[1]}.${k[1]}.${k[2].toLowerCase()}`); else cut.push(flat.slice(0, 12));
    }
    return { codes: [...new Set(codes)], cut, found: codes.length + cut.length };
  }
  function parseCodes(text) {
    const out = [], bad = [], unknown = [], { codes, cut, found } = findCodes(text);
    codes.forEach(c => { try { if (c.startsWith('QH2.')) { const o = fromQH2(c.split('.')[1]); if (!o) bad.push('?'); else if (o.unknown) unknown.push(o.n); else out.push(o); } else out.push(JSON.parse(unb64(c.split('.')[1]))); } catch (e) { bad.push('?'); } });
    return { out, bad, cut: cut.length, found, unknown };
  }


  // styles for Homework history and the screenshot report (kept here so this feature is one file)
  (function () { if (document.getElementById('hh-css')) return; const st = document.createElement('style'); st.id = 'hh-css'; st.textContent = `
    .hh-list{display:grid;gap:14px;margin-top:14px}
    .hh-card{padding:18px 20px}
    .hh-top{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}
    .hh-top h2{margin:0;font-size:20px;line-height:1.25}
    .hh-sub{margin:4px 0 0;color:var(--ink-2);font-size:14px}
    .hh-due{flex:none;padding:5px 12px;border-radius:999px;font-size:13px;font-weight:600;background:var(--line-2);color:var(--ink-2)}
    .hh-due.is-soon{background:#e3f3e8;color:#1d6b3a}.hh-due.is-today{background:#fff1d6;color:#8a5a00}.hh-due.is-past{background:#fde4e4;color:#a22b2b}
    .hh-facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:14px 0 10px}
    .hh-facts div{background:var(--line-2);border-radius:12px;padding:9px 12px}
    .hh-facts dt{font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-3);margin:0}
    .hh-facts dd{margin:2px 0 0;font-weight:600;font-size:14.5px}
    .hh-facts dd small{display:block;font-weight:400;font-size:12.5px;color:var(--ink-2)}
    .hh-lecs{font-size:14px;color:var(--ink-2);margin-bottom:12px;line-height:1.9}
    .hh-qs-box{margin-top:12px;border-top:1px solid var(--line);padding-top:10px}
    .hh-qs-box summary{cursor:pointer;font-weight:600;font-size:14.5px}
    .hh-qs{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}
    .hh-qs li{display:grid;grid-template-columns:42px 1fr;gap:4px 10px;padding:9px 10px;border:1px solid var(--line-2);border-radius:10px;font-size:14px}
    .hh-qs li>b{grid-row:span 2;color:var(--ink-3)}
    .hh-q-meta{font-size:12.5px}.hh-q-t{color:var(--ink)}
    .hh-count{font-size:13.5px;color:var(--ink-3);align-self:center}
    .hh-del[data-armed="1"]{background:#fde4e4;color:#a22b2b}
    .t-mine-go{margin:18px 0}
    .hw-shot-note{font-size:12.5px;color:var(--ink-3);margin:8px 0 0}
  `; document.head.appendChild(st); })();
  /* ---------- Homework history: every homework this browser has set, with everything that was in it ---------- */
  const longDay = ms => new Date(ms).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  function dueState(due) {
    if (!due) return { t: 'No due date', c: '' };
    const d = Math.round((new Date(due + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 86400000);
    return d < 0 ? { t: `Was due ${fmtDay(due)} · ${plural(-d, 'day')} ago`, c: 'is-past' } : d === 0 ? { t: `Due today · ${fmtDay(due)}`, c: 'is-today' } : { t: `Due ${fmtDay(due)} · in ${plural(d, 'day')}`, c: 'is-soon' };
  }
  function hhCard(h) {
    const P = h.P, ds = dueState(P.due), lecs = [...new Set((P.it || []).map(r => String(r).split('~')[0]))].map(id => GC.BY[id]).filter(Boolean);
    const link = hwLink(P), share = 'https://classroom.google.com/share?url=' + encodeURIComponent(link) + '&title=' + encodeURIComponent(P.t);
    const find = `${P.t} ${P.cl || ''} ${P.by || ''} ${lecs.map(L => L.stage.label + ' ' + L.code + ' ' + L.title).join(' ')}`.toLowerCase();
    return `<article class="panel hh-card" data-id="${esc(P.id)}" data-s="${esc(find)}">
      <div class="hh-top"><div><h2>${esc(P.t)}</h2><p class="hh-sub">${P.cl ? `<b>${esc(P.cl)}</b> · ` : ''}${P.by ? esc(P.by) + ' · ' : ''}${plural((P.it || []).length, 'question')}</p></div><span class="hh-due ${ds.c}">${ds.t}</span></div>
      <dl class="hh-facts"><div><dt>Assigned</dt><dd>${h.made ? longDay(h.made) : 'Unknown'}</dd></div><div><dt>Due date</dt><dd>${P.due ? fmtDay(P.due) + ' ' + P.due.slice(0, 4) : 'None'}</dd></div>
        <div><dt>Questions</dt><dd class="hh-mix">${plural((P.it || []).length, 'question')}</dd></div><div><dt>Quilio Tutor</dt><dd>${P.tu === 'h' ? 'Hints only' : 'Off'}</dd></div></dl>
      <div class="hh-lecs"><b>Lectures:</b> ${lecs.length ? lecs.map(L => `<span class="tag" style="${hue(L)}">${L.stage.label} ${L.code}</span> ${esc(L.title)}`).join(' · ') : 'Unknown'}</div>
      <div class="t-share"><button type="button" class="btn small" data-t="copylink" data-id="${esc(P.id)}">Copy link</button><button type="button" class="btn small ghost" data-t="copyqh" data-id="${esc(P.id)}">Copy the instructions</button><a class="btn small ghost" href="${esc(share)}" target="_blank" rel="noopener">Share to Google Classroom</a><a class="btn small ghost" href="${esc(link)}" target="_blank" rel="noopener">Preview as a student</a><button type="button" class="btn small ghost" data-t="print" data-id="${esc(P.id)}">Print</button><button type="button" class="chip hh-del" data-t="hhdel" data-id="${esc(P.id)}">Remove</button></div>
      <details class="hh-qs-box"><summary>See all ${plural((P.it || []).length, 'question')} (#1, #2… as on students' reports)</summary><ol class="hh-qs"><li class="cr-wait">Loading the questions…</li></ol></details></article>`;
  }
  async function hhFill(card) {
    const h = myHW().find(x => x.P.id === card.dataset.id); if (!h || card.dataset.done) return; card.dataset.done = '1';
    let items = []; try { items = await resolve(h.P.it || []); } catch (e) { }
    const ok = items.filter(Boolean), marks = ok.reduce((a, it) => a + marksOf(it), 0), kinds = {}; ok.forEach(it => { kinds[it.k] = (kinds[it.k] || 0) + 1; });
    const mix = card.querySelector('.hh-mix'); if (mix) mix.innerHTML = `${plural(items.length, 'question')} · ${plural(marks, 'mark')}<small>${Object.entries(kinds).map(([k, n]) => `${n} ${KIND[k].toLowerCase()}`).join(' · ')}</small>`;
    const ol = card.querySelector('.hh-qs'); if (!ol) return;
    ol.innerHTML = items.map((it, n) => { if (!it) return `<li><b>#${n + 1}</b><span>This question is no longer on Quilio.</span></li>`; const L = GC.BY[it.src];
      return `<li><b>#${n + 1}</b><span class="hh-q-meta"><span class="t-kind k-${it.k}">${KIND[it.k]}${it.k !== 'c' && it.k !== 'lt' ? ' · ' + plural(marksOf(it), 'mark') : ' · 1 mark'}</span>${L ? ` <span class="tag" style="${hue(L)}">${L.stage.label} ${L.code}</span>` : ''}</span><span class="hh-q-t">${il(it.q.q)}</span></li>`; }).join('');
  }
  function vHistory(v) {
    document.title = 'Homework history · Quilio';
    const list = myHW().slice().reverse();
    v.innerHTML = `<div class="page cr teach">${crumbs(['For teachers', 'Homework history'])}${teachNav('teach-results')}
      <header class="page-head"><p class="kicker">For teachers</p><h1>Homework history</h1><p>Every homework you have set, newest first: when you assigned it, when it is due, which lectures and exactly which questions. Copy a link again, preview it or print it.</p></header>
      ${list.length ? `<div class="filterbar"><input id="hhSearch" type="search" placeholder="Search by title, class or lecture" aria-label="Search homework" autocomplete="off"><span class="hh-count" id="hhCount">${pl(list.length, 'homework', 'homework')}</span></div>
        <div class="hh-list" id="hhList">${list.map(hhCard).join('')}</div>
        <p class="t-gate-small">This list is kept in this browser only. On another computer or browser you will see that browser's list.</p>`
      : `<div class="panel cr-empty"><h2>No homework yet</h2><p>Homework you set appears here, with its due date, its questions and its link.</p><a class="btn" href="#teach">Set your first homework ${ARROW}</a></div>`}</div>`;
    $$('.hh-card', v).forEach(c => { const d = c.querySelector('details'); if (d) d.addEventListener('toggle', () => { if (d.open) hhFill(c); }); });
    $$('.hh-card', v).slice(0, 12).forEach((c, k) => setTimeout(() => { if (c.isConnected) hhFill(c); }, 150 + k * 120));
  }
  /* ---------- Class results: teacher code → classes → homework → report ---------- */
  let RC = null, pendingOpen = null; // RC: { name, hw: [...] } from the last fetch or the pasted codes
  function vResults(v) {
    document.title = 'Class results · Quilio';
    const saved = store.get('gc.teach.codes', ''), tc = myTC();
    v.innerHTML = `<div class="page cr teach">${crumbs(['For teachers', 'Class results'])}${teachNav('teach-results')}
      <header class="page-head"><p class="kicker">For teachers</p><h1>Class results</h1><p>${SYNC() ? 'Type the <b>teacher code</b> from your email. You will see all your classes, every homework you set, and each student’s report.' : 'Copy everything from the question’s <b>Student answers</b> page on Google Classroom (<kbd>Ctrl</kbd>+<kbd>A</kbd>, <kbd>Ctrl</kbd>+<kbd>C</kbd>) and paste it below. Quilio picks out the codes and ignores the rest. Everything you paste stays here, so you can open any old homework again.'}</p></header>
      ${SYNC() ? `<div class="panel t-open"><label for="rcIn">Your teacher code</label><div class="t-link"><input id="rcIn" type="text" placeholder="QT1-…" spellcheck="false" autocomplete="off" value="${esc(tc)}"><button type="button" class="btn" data-r="open">Open my classes ${ARROW}</button></div><p class="t-msg" id="rcMsg"></p></div><div id="rcOut"></div>` : ''}
      ${SYNC() ? '<details class="panel t-alt"><summary>Some students gave you a completion code (QH1.…) instead? Paste those here</summary>' : ''}
      ${tutBtn(6, 'How to collect the codes from Google Classroom or a Google Form, and what every part of the results means.')}
      ${SYNC() ? `<div class="t-paste"><textarea id="rsIn" placeholder="Paste the codes here (they start with QH1.)" spellcheck="false">${esc(saved)}</textarea><div class="t-paste-row"><button type="button" class="btn" data-r="go">Show the results ${ARROW}</button><button type="button" class="chip" data-r="clear">Clear</button><span id="rsMsg" class="t-msg"></span></div></div></details><div id="rsOut"></div>`
      : `<div class="panel t-paste t-paste-big"><label for="rsIn"><b>Paste here</b> <span>click in the box, then <kbd>Ctrl</kbd>+<kbd>V</kbd> (on a Mac <kbd>⌘</kbd>+<kbd>V</kbd>)</span></label><textarea id="rsIn" placeholder="On Google Classroom: open the question → Student answers → Ctrl+A → Ctrl+C. Then paste here." spellcheck="false"></textarea><div class="t-paste-row"><button type="button" class="btn" data-r="add">Add to my results ${ARROW}</button><span id="rsMsg" class="t-msg" aria-live="polite"></span><button type="button" class="chip t-forget" data-r="forget">Forget everything</button></div></div><div id="rcOut"></div>`}</div>`;
    if (SYNC() && tcParts(tc)) openClasses(); else if (!SYNC()) { localClasses(pendingOpen); pendingOpen = null; }
  }
  const pl = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  // without the hand-in service, every code the teacher pastes is kept in this browser, so old homework can be opened again
  const CODE_RE = /QH1\.[A-Za-z0-9_-]+\.[0-9a-f]{4}/g;
  function bank() { let b = store.get('gc.teach.bank', null); if (!b) { b = findCodes(store.get('gc.teach.codes', '')).codes; store.set('gc.teach.bank', b); } return b; }
  function localClasses(openId) {
    const { out } = parseCodes(bank().join('\n')), g = {}; out.forEach(o => { (g[o.h] = g[o.h] || []).push(o); });
    RC = { local: true, name: (store.get('gc.teach.me', {}) || {}).by || '', hw: Object.entries(g).map(([h, list]) => ({ h, ti: list[0].ti, cl: list[0].cl, due: list[0].due, by: '', it: list[0].it, created: new Date(Math.min(...list.map(o => o.f)) * 60000).toISOString(), S: latestPer(list) })) };
    if (openId && RC.hw.some(x => x.h === openId)) openHW(openId); else drawClasses();
  }
  let forgetArmed = false;
  function addPasted() {
    const ta = $('#rsIn'), msg = $('#rsMsg'); if (!ta) return; const text = ta.value; if (!text.trim()) { msg.textContent = 'Nothing pasted yet.'; return; }
    const learned = learnLinks(text), { out, bad, cut, found, unknown } = parseCodes(text);
    const unk = unknown.length ? ` · <b class="t-warn">${plural(unknown.length, 'code')} for homework set on another computer: paste that homework's link (from the Classroom question, or Copy link under Homework you have set) into the box with the codes and press Add again</b>` : '';
    if (!out.length && unknown.length) { const b0 = bank(), h0 = new Set(b0); store.set('gc.teach.bank', b0.concat(findCodes(text).codes.filter(c => !h0.has(c)))); msg.innerHTML = `<b class="t-warn">Found ${plural(unknown.length, 'code')} for homework this browser does not know yet. Copy that homework's link (in Set homework, or from the Classroom question), paste it into the box and press Add to my results again. The codes are kept.</b>`; return; }
    if (!out.length && learned.length) { const have = parseCodes(bank().join('\n')).out.filter(o => learned.includes(o.h)), nm = new Set(have.map(o => o.n.trim().toLowerCase())).size; ta.value = '';
      msg.innerHTML = nm ? `✓ Homework link saved: results for ${plural(nm, 'student')} can be read now.` : `✓ Homework link saved. Now paste the codes.`; localClasses(nm ? learned[0] : null); return; }
    if (!out.length) { msg.innerHTML = `<b class="t-warn">${cut ? `Found ${plural(cut, 'code')}, but ${cut === 1 ? 'it was' : 'they were'} cut off, so ${cut === 1 ? 'it' : 'they'} could not be read. On Classroom, click each student's name so their whole answer shows, then copy again.` : found ? 'The codes could not be read.' : 'No codes found in what you pasted. Codes start with QH.'}</b>`; return; }
    const b = bank(), have = new Set(b), good = new Set(findCodes(text).codes);
    const added = [...good].filter(c => !have.has(c)); store.set('gc.teach.bank', b.concat(added)); ta.value = '';
    const hws = [...new Set(out.map(o => o.h))], names = new Set(out.map(o => o.n.trim().toLowerCase()));
    msg.innerHTML = `✓ ${added.length ? `Added ${plural(added.length, 'new code')}` : 'Nothing new: these were already here'} · ${plural(names.size, 'student')}${cut ? ` · <b class="t-warn">${plural(cut, 'code')} cut off, left out</b>` : ''}${bad.length ? ` · <b class="t-warn">${plural(bad.length, 'code')} changed by hand, left out</b>` : ''}${unk}`;
    localClasses(hws.length === 1 ? hws[0] : null);
  }
  const dmy = d => d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  function latestPer(out) { const m = new Map(); out.forEach(o => { const k = o.n.trim().toLowerCase(), was = m.get(k); if (!was || o.f > was.f) m.set(k, o); }); return [...m.values()]; }
  async function openClasses() {
    const box = $('#rcOut'), msg = $('#rcMsg'); if (!box) return; const p = tcParts($('#rcIn').value);
    if (!p) { msg.innerHTML = '<b class="t-warn">That is not a teacher code. It looks like QT1- then two groups of letters and numbers. Copy it from your email.</b>'; box.innerHTML = ''; return; }
    msg.textContent = 'Opening your classes…'; let j = null;
    try { j = await apiGet({ a: 'get', t: p.t, k: p.k }); } catch (e) { msg.innerHTML = '<b class="t-warn">Could not reach the results. Check the internet connection and try again.</b>'; return; }
    if (!j || !j.ok) { msg.innerHTML = `<b class="t-warn">${j && j.err === 'wrong teacher code' ? 'The second half of the code is wrong. Copy it again from the email.' : 'This teacher code is not on the list. Copy it again from the email.'}</b>`; box.innerHTML = ''; return; }
    store.set('gc.teach.tc', `QT1-${p.t}-${p.k}`); store.set('gc.teach.name', j.name || '');
    RC = { name: j.name || '', hw: (j.hw || []).map(h => { const { out } = parseCodes((h.codes || []).join('\n')); return Object.assign({}, h, { S: latestPer(out) }); }) };
    msg.textContent = ''; drawClasses();
  }
  async function drawClasses() {
    const box = $('#rcOut'); if (!box || !RC) return; const hw = RC.hw.slice().sort((a, b) => String(b.created).localeCompare(String(a.created)));
    // class average for each homework (needs the questions' marks)
    await Promise.all(hw.map(async h => { if (h.avg != null || !h.S.length) return; const items = await resolve(h.S[0].it), max = items.reduce((a, it) => a + (it ? marksOf(it) : 0), 0);
      h.avg = Math.round(h.S.reduce((a, o) => a + pc(o.r.reduce((x, r) => x + (r ? r[0] : 0), 0), max), 0) / h.S.length); }));
    const cls = {}; hw.forEach(h => { const c = (h.cl || '').trim() || 'No class name'; (cls[c] = cls[c] || []).push(h); });
    const names = Object.keys(cls).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (RC.local && !hw.length) { box.innerHTML = '<div class="panel cr-empty"><h2>No results yet</h2><p>When your students have answered on Google Classroom, copy their answers and paste them in the box above. Each homework then appears here, sorted by class.</p></div>'; return; }
    box.innerHTML = `<div class="rc-hello"><h2>${RC.local ? 'Your homework' : `Hello${RC.name ? ', ' + esc(RC.name) : ''} 👋`}</h2><p>${hw.length ? `${pl(names.length, 'class', 'classes')} · ${pl(hw.length, 'homework', 'homework')}. <b>Press a homework</b> to see its report.` : 'You have not set any homework with this code yet. Go to <a href="#teach">Set homework</a> to make your first one.'}</p>${RC.local ? '' : '<button type="button" class="chip" data-r="open">↻ Refresh</button>'}</div>
      <div class="rc-classes">${names.map(c => `<section class="panel rc-class"><header><h3>${esc(c)}</h3><span>${pl(cls[c].length, 'homework', 'homework')}</span></header>
        <ul class="rc-hw">${cls[c].map(h => `<li><button type="button" class="rc-row" data-r="hwopen" data-v="${esc(h.h)}"><span class="rc-t"><b>${esc(h.ti || 'Homework')}</b><small>${RC.local ? 'First hand-in' : 'Set'} ${dmy(h.created)}${h.due ? ' · due ' + fmtDay(h.due) : ''}</small></span>
          <span class="rc-n">${h.S.length ? plural(h.S.length, 'student') + ' handed in' : 'No one yet'}</span>${h.S.length ? `<span class="r-pcb ${h.avg >= 70 ? 'ok' : h.avg >= 40 ? 'mid' : 'no'}">${h.avg}%</span>` : '<span class="r-pcb none">–</span>'}<span class="rc-go">Open report ${ARROW}</span></button></li>`).join('')}</ul></section>`).join('')}</div>`;
  }
  async function openHW(id) {
    const box = $('#rcOut'), h = RC && RC.hw.find(x => x.h === id); if (!box || !h) return;
    const P = { v: 1, id: h.h, t: h.ti, by: h.by || '', cl: h.cl || '', due: h.due || '', it: h.it || [] }; if (!RC.local) P.sy = 1;
    box.innerHTML = `<div class="rc-bar"><button type="button" class="chip" data-r="back">← All my classes</button><div><b>${esc(h.ti || 'Homework')}</b><small>${esc(h.cl || 'No class name')} · ${RC.local ? 'first hand-in' : 'set'} ${dmy(h.created)}${h.due ? ' · due ' + fmtDay(h.due) : ''}</small></div>${P.it.length ? `<button type="button" class="chip" data-r="hwlink" data-v="${esc(h.h)}">Copy the homework link</button>` : ''}</div><div id="rcRep"></div>`;
    window.scrollTo({ top: box.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' });
    if (!h.S.length) { $('#rcRep').innerHTML = '<div class="panel cr-empty"><h2>No one has handed in yet</h2><p>Students press <b>Hand in</b> at the end of the homework, and their results appear here straight away. Press ↻ Refresh on your classes to check again.</p></div>'; return; }
    await showResults({ out: h.S, box: $('#rcRep') });
  }
  /* ---------- detailed report: what each student lost, and the class evaluation ---------- */
  const L8 = j => String.fromCharCode(65 + j);
  const short = (t, n) => { t = String(t || ''); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  const ptsOf = r => r && typeof r[2] === 'string' && r[2][0] === 'p' ? r[2].slice(1).split('').map(Number) : null;
  // every mark a student did not get, with the reason
  function lostOf(o, items) {
    const out = [];
    items.forEach((it, k) => { if (!it) return; const r = o.r[k], m = marksOf(it), q = it.q, tag = `<b>Q${k + 1}</b>`;
      if (!r) { out.push({ k, m, h: `${tag} Not answered <em>−${m}</em>` }); return; }
      if (r[0] >= r[1]) return; const lost = r[1] - r[0];
      if (r[2] === 's') { out.push({ k, m: lost, h: `${tag} Looked at the answer before trying <em>−${lost}</em><small>${esc(short(qText(it), 120))}</small>` }); return; }
      if (isMC(it)) { const pick = typeof r[2] === 'number' && r[2] >= 0 ? r[2] : -1;
        out.push({ k, m: lost, h: `${tag} Chose ${pick >= 0 ? `<b>${L8(pick)}</b> “${il(q.o[pick])}”` : 'the wrong option'}; the answer is <b>${L8(q.a)}</b> “${il(q.o[q.a])}” <em>−${lost}</em><small>${esc(short(qText(it), 120))}</small>${q.y ? `<small class="r-why">Why: ${il(q.y)}</small>` : ''}` }); return; }
      if (it.k === 'n') { const ans = Array.isArray(q.a) ? q.a[0] : q.a;
        out.push({ k, m: lost, h: `${tag} Calculation: ${r[3] ? `wrote <b>${esc(r[3])}</b>` : 'wrong answer'}; the answer is <b>${esc(String(ans))}</b> <em>−${lost}</em><small>${esc(short(qText(it), 120))}</small>` }); return; }
      if (it.k === 'd') { const pts = ptsOf(r), miss = pts && window.QDiagram ? QDiagram.names(q).filter((_, j) => !pts[j]) : [];
        out.push({ k, m: lost, h: `${tag} Diagram question: ${r[0]} of ${r[1]} <em>−${lost}</em><small>${esc(short(qText(it), 120))}</small>${miss.length ? `<span class="r-miss">Should be: ${miss.map(x => `<i>${esc(x)}</i>`).join('')}</span>` : ''}` }); return; }
      if (it.k === 'q') { const pts = ptsOf(r), miss = pts ? q.p.filter((p, j) => !pts[j]).map(p => il(p[0])) : [];
        out.push({ k, m: lost, h: `${tag} Written answer: ${r[0]} of ${r[1]} <em>−${lost}</em><small>${esc(short(qText(it), 120))}</small>${miss.length ? `<span class="r-miss">Missed: ${miss.map(x => `<i>${x}</i>`).join('')}</span>` : pts ? '' : '<small>(This code is from before mark-scheme points were recorded.)</small>'}${r[3] ? `<blockquote class="r-ans">${esc(short(r[3], 400))}</blockquote>` : ''}` }); return; }
      out.push({ k, m: lost, h: `${tag} <em>−${lost}</em><small>${esc(short(qText(it), 120))}</small>` }); });
    return out;
  }
  const SECS = [['Overview', 'The whole class in a few seconds.'], ['Students', 'Everyone’s score and time, in the order they handed in. No names: press a student to see every mark they lost.'], ['Questions', 'How the class answered each question, and the most common wrong answers.'], ['Class evaluation', 'What it all means, and what to do next.']];
  const secHead = n => `<header class="r-sec-h"><span class="r-num">${n}</span><div><h2>${SECS[n - 1][0]}</h2><p>${SECS[n - 1][1]}</p></div></header>`;
  const secNav = () => `<nav class="r-jump" aria-label="Report sections">${SECS.map(([t], k) => `<button type="button" class="s${k + 1}" data-r="sec" data-v="${k + 1}"><i>${k + 1}</i>${t}</button>`).join('')}</nav>`;
  function studentsHtml(rows, items, max, got, med, late) {
    return `<div class="r-stu"><h3 class="r-sub">Each student, in detail</h3><p class="sub">In the order they handed in. The codes hold no names. Press a student to open it.</p>
      ${rows.map(o => { const L = lostOf(o, items), p = pc(got(o), max), fast = med && o.s < med * 0.4, slow = med && o.s > med * 2;
        return `<details class="panel r-st"><summary><b>${esc(o.n)}</b><span class="r-pcb ${p >= 70 ? 'ok' : p >= 40 ? 'mid' : 'no'}">${p}%</span><span>${got(o)}/${max}</span><span>${mins(o.s)}${fast ? ' <em class="r-flag">very quick</em>' : slow ? ' <em class="r-flag">long</em>' : ''}</span>${late(o) ? '<em class="r-late">late</em>' : ''}<span class="r-lostn">${L.length ? `lost ${L.reduce((a, x) => a + x.m, 0)} ${L.reduce((a, x) => a + x.m, 0) === 1 ? 'mark' : 'marks'}` : 'full marks'}</span></summary>
          ${L.length ? `<ul class="r-lost">${L.map(x => `<li>${x.h}</li>`).join('')}</ul>` : '<p class="r-note">Every mark scored. 🎉</p>'}
          <p class="r-note">Handed in ${new Date(o.f * 60000).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} · time taken ${mins(o.s)}${med ? ` (class median ${mins(med)})` : ''}.</p></details>`; }).join('')}</div>`;
  }
  function evalHtml(S, items, Q, max, got, late, med) {
    if (!S.length) return '';
    const ps = S.map(o => pc(got(o), max)).sort((a, b) => a - b), n = ps.length, mean = Math.round(ps.reduce((a, b) => a + b, 0) / n), median = n % 2 ? ps[n >> 1] : Math.round((ps[n / 2 - 1] + ps[n / 2]) / 2);
    const sd = Math.round(Math.sqrt(ps.reduce((a, b) => a + (b - mean) ** 2, 0) / n)), names = f => S.filter(f).map(o => esc(o.n));
    const band = [names(o => pc(got(o), max) >= 80), names(o => pc(got(o), max) >= 50 && pc(got(o), max) < 80), names(o => pc(got(o), max) < 50)];
    // by question type (marks-weighted)
    const byK = {}; Q.forEach(x => { if (!x) return; const k = x.it.k === 'lt' ? 'c' : x.it.k, m = marksOf(x.it), b = byK[k] = byK[k] || { got: 0, max: 0 }; S.forEach(o => { const r = o.r[x.k]; b.max += m; b.got += r ? r[0] : 0; }); });
    const kinds = Object.entries(byK).map(([k, b]) => [k, pc(b.got, b.max)]).sort((a, b) => b[1] - a[1]);
    // by lecture
    const byL = {}; Q.forEach(x => { if (!x) return; const m = marksOf(x.it), b = byL[x.it.src] = byL[x.it.src] || { got: 0, max: 0 }; S.forEach(o => { const r = o.r[x.k]; b.max += m; b.got += r ? r[0] : 0; }); });
    const lecs = Object.entries(byL).map(([id, b]) => [id, pc(b.got, b.max)]).sort((a, b) => a[1] - b[1]);
    // hardest questions and what went wrong
    const hard = Q.filter(x => x && x.p < 60).sort((a, b) => a.p - b.p).slice(0, 4);
    const hardHtml = hard.map(x => { const q = x.it.q, t = esc(short(qText(x.it), 110));
      if (x.picks) { const w = x.picks.map((c, j) => [c, j]).filter(([c, j]) => j !== q.a && c).sort((a, b) => b[0] - a[0])[0];
        return `<li><b>Q${x.k + 1}</b> (${x.p}% right) ${t}${w ? `<span>${plural(w[0], 'student')} chose <b>${L8(w[1])}</b> “${il(q.o[w[1]])}” instead of <b>${L8(q.a)}</b> “${il(q.o[q.a])}”. ${q.y ? 'Key idea: ' + il(q.y) : ''}</span>` : ''}</li>`; }
      if (x.it.k === 'q') { const miss = q.p.map((p, j) => [p[0], S.filter(o => { const b = ptsOf(o.r[x.k]); return b && !b[j]; }).length]).filter(z => z[1]).sort((a, b) => b[1] - a[1]);
        return `<li><b>Q${x.k + 1}</b> (${x.p}% of the marks) ${t}${miss.length ? `<span>Most missed point: “${il(miss[0][0])}” (${plural(miss[0][1], 'student')}).</span>` : ''}</li>`; }
      if (x.it.k === 'n') { const wr = {}; S.forEach(o => { const r = o.r[x.k]; if (r && r[0] < r[1] && r[3]) wr[r[3]] = (wr[r[3]] || 0) + 1; }); const top = Object.entries(wr).sort((a, b) => b[1] - a[1])[0];
        return `<li><b>Q${x.k + 1}</b> (${x.p}% of the marks) ${t}<span>Answer: <b>${esc(String(Array.isArray(q.a) ? q.a[0] : q.a))}</b>.${top && top[1] > 1 ? ` ${top[1]} students wrote <b>${esc(top[0])}</b>: look for a shared slip in the method.` : ''}</span></li>`; }
      return `<li><b>Q${x.k + 1}</b> (${x.p}%) ${t}</li>`; }).join('');
    // mark-scheme points missed across the written questions
    const missAll = []; Q.forEach(x => { if (!x || x.it.k !== 'q') return; x.it.q.p.forEach((p, j) => { const had = S.filter(o => ptsOf(o.r[x.k])), c = had.filter(o => !ptsOf(o.r[x.k])[j]).length; if (had.length && c) missAll.push([x.k, p[0], c, had.length]); }); });
    missAll.sort((a, b) => b[2] / b[3] - a[2] / a[3]);
    // time
    const ts = S.map(o => o.s).sort((a, b) => a - b), rushed = names(o => med && o.s < med * 0.4 && pc(got(o), max) < mean), stuck = names(o => med && o.s > med * 1.8 && pc(got(o), max) < 50);
    const peek = S.filter(o => o.r.some(r => r && r[2] === 's')), lateN = names(late), none = names(o => o.r.some(r => !r));
    const KN = { c: 'multiple choice', n: 'calculations', q: 'written answers' };
    const verdict = mean >= 80 ? 'The class has this topic secure.' : mean >= 60 ? 'Most of the class understands the topic, with some clear gaps to close.' : mean >= 40 ? 'Understanding is patchy: a good part of the class needs the key ideas again.' : 'Most of the class has not got hold of this topic yet; reteach it before moving on.';
    const spread = sd >= 25 ? 'Scores are very spread out, so the class is working at quite different levels.' : sd >= 12 ? 'Scores are moderately spread.' : 'Scores are close together: the class is at a similar level.';
    const steps = [];
    if (lecs.length && lecs[0][1] < 60) steps.push(`Reteach <b>${GC.BY[lecs[0][0]].stage.label} ${GC.BY[lecs[0][0]].code} ${esc(GC.BY[lecs[0][0]].title)}</b> (${lecs[0][1]}% of the marks).`);
    if (hard[0]) steps.push(`Go through <b>Q${hard[0].k + 1}</b> together and ask why the wrong answer looks right.`);
    if (missAll[0]) steps.push(`Model a full-mark answer for Q${missAll[0][0] + 1}, showing the point “${il(missAll[0][1])}”.`);
    if (kinds.length > 1 && kinds[kinds.length - 1][1] < 60 && kinds[0][1] - kinds[kinds.length - 1][1] >= 10) steps.push(`Practise <b>${KN[kinds[kinds.length - 1][0]]}</b>: the weakest question type (${kinds[kinds.length - 1][1]}%).`);
    if (band[2].length) steps.push(`Check in with ${band[2].join(', ')}.`);
    if (band[0].length && band[0].length < n) steps.push(`Give ${band[0].join(', ')} a harder follow-up (for example the next lecture's questions).`);
    if (rushed.length) steps.push(`${rushed.join(', ')} finished very quickly with a below-average score: ask them to slow down and read each question twice.`);
    const follow = Q.filter(x => x && x.p < 60).map(x => ref(x.it));
    return `<section class="r-sec s4" id="rs-4">${secHead(4)}<div class="panel r-eval"><h2>${verdict}</h2>
      <p>${plural(n, 'student')} handed in. Class average <b>${mean}%</b>, median <b>${median}%</b>, range <b>${ps[0]}%</b> to <b>${ps[n - 1]}%</b>. ${spread}</p>
      <div class="r-bands"><div class="ok"><b>${band[0].length}</b><span>secure (80%+)</span><small>${band[0].join(', ') || '–'}</small></div><div class="mid"><b>${band[1].length}</b><span>developing (50–79%)</span><small>${band[1].join(', ') || '–'}</small></div><div class="no"><b>${band[2].length}</b><span>need support (below 50%)</span><small>${band[2].join(', ') || '–'}</small></div></div>
      ${kinds.length ? `<h3>By question type</h3><p>${kinds.map(([k, p]) => `${KN[k]} <b>${p}%</b>`).join(' · ')}.${kinds.length > 1 ? (kinds[0][1] - kinds[kinds.length - 1][1] < 10 ? ' About the same across the question types.' : ` Strongest: ${KN[kinds[0][0]]}. Weakest: ${KN[kinds[kinds.length - 1][0]]}.`) : ''}</p>` : ''}
      ${lecs.length > 1 ? `<h3>By lecture</h3><p>${lecs.map(([id, p]) => `${GC.BY[id].stage.label} ${GC.BY[id].code} ${esc(GC.BY[id].title)} <b>${p}%</b>`).join(' · ')}</p>` : ''}
      ${hardHtml ? `<h3>Where the class lost the most marks</h3><ul class="r-hard">${hardHtml}</ul>` : '<h3>Where the class lost marks</h3><p>No question fell below 60%. 👏</p>'}
      ${missAll.length ? `<h3>Mark-scheme points most often missed</h3><ul class="r-hard">${missAll.slice(0, 4).map(([k, t, c, h]) => `<li><b>Q${k + 1}</b> “${il(t)}”: missed by ${c} of ${h}</li>`).join('')}</ul>` : ''}
      <h3>Time</h3><p>Median time <b>${mins(med)}</b>; fastest ${mins(ts[0])}, slowest ${mins(ts[ts.length - 1])}.${stuck.length ? ` ${stuck.join(', ')} spent a long time and still scored below 50%: they may be stuck rather than careless.` : ''}${peek.length ? ` ${plural(peek.length, 'student')} looked at an answer before trying at least once.` : ''}${lateN.length ? ` Late: ${lateN.join(', ')}.` : ''}${none.length ? ` Left questions unanswered: ${none.join(', ')}.` : ''}</p>
      ${steps.length ? `<h3>Suggested next steps</h3><ol class="r-steps">${steps.map(x => `<li>${x}</li>`).join('')}</ol>` : ''}
      ${follow.length ? `<button type="button" class="btn" data-r="follow" data-v="${follow.join(',')}">Set a follow-up on the ${plural(follow.length, 'question')} below 60% ${ARROW}</button>` : ''}</div></section>`;
  }
  async function showResults(given) {
    if (given) return drawReport(given.out, given.box, given.out.length ? given.out[0].h : null);
    const text = $('#rsIn').value; store.set('gc.teach.codes', text);
    const msg = $('#rsMsg'), box = $('#rsOut'), tcs = [...text.matchAll(TC_RE)], fromTC = [], tcErr = [];
    if (tcs.length) {
      if (!SYNC()) tcErr.push('teacher codes need the results hand-in, which is not set up on this site');
      else { msg.textContent = 'Fetching the results…';
        await Promise.all(tcs.map(async m => { try { const j = await apiGet({ a: 'get', t: m[1].toLowerCase(), k: m[2].toLowerCase() }); if (j && j.ok) fromTC.push(...(j.codes || [])); else tcErr.push(j && j.err === 'wrong teacher code' ? 'that teacher code is not right; check every character' : 'no homework has been set with that teacher code yet'); } catch (e) { tcErr.push('could not reach the results; check the internet connection'); } })); } }
    const { out, bad, found } = parseCodes(text + '\n' + fromTC.join('\n'));
    if (!found) { msg.innerHTML = tcErr.length ? `<b class="t-warn">${esc(tcErr[0][0].toUpperCase() + tcErr[0].slice(1))}.</b>` : tcs.length ? 'Nobody has handed in yet. Check again later.' : 'No codes found yet. They start with QH1.'; box.innerHTML = ''; return; }
    const groups = {}; out.forEach(o => { (groups[o.h] = groups[o.h] || []).push(o); });
    const ids = Object.keys(groups); if (!RS.hw || !groups[RS.hw]) RS.hw = ids.sort((a, b) => groups[b].length - groups[a].length)[0];
    msg.innerHTML = `${tcs.length ? `${plural(fromTC.length, 'hand-in')} fetched · <button type="button" class="chip" data-r="go">Refresh</button> · ` : ''}${tcErr.length ? `<b class="t-warn">${esc(tcErr[0])}</b> · ` : ''}${plural(out.length, 'code')} read${bad.length ? ` · <b class="t-warn">${plural(bad.length, 'code')} edited by hand, left out${bad.filter(n => n !== '?').length ? ': ' + bad.filter(n => n !== '?').map(esc).join(', ') : ''}</b>` : ''}`;
    return drawReport(groups[RS.hw], box, RS.hw, ids, groups);
  }
  async function drawReport(list, box, hwId, ids, groups) {
    ids = ids || [hwId]; groups = groups || { [hwId]: list };
    // latest code per student wins
    // codes carry no names: each student is shown as Student 1, 2, 3… in the order they handed in
    const S = latestPer(list).sort((a, b) => (a.f - b.f) || String(a.n).localeCompare(String(b.n))).map((o, k) => Object.assign({}, o, { n: 'Student ' + (k + 1) })), P = S[0], items = await resolve(P.it), nQ = items.length;
    const got = o => o.r.reduce((a, r) => a + (r ? r[0] : 0), 0), max = items.reduce((a, it) => a + (it ? marksOf(it) : 0), 0);
    const late = o => o.due && new Date(o.f * 60000).toISOString().slice(0, 10) > o.due;
    const avg = S.length ? Math.round(S.reduce((a, o) => a + pc(got(o), max), 0) / S.length) : 0, times = S.map(o => o.s).sort((a, b) => a - b), med = times[times.length >> 1] || 0;
    // per question
    const Q = items.map((it, k) => { if (!it) return null; const rs = S.map(o => o.r[k]).filter(Boolean), m = marksOf(it), right = rs.filter(r => r[0] === r[1]).length, marks = rs.reduce((a, r) => a + r[0], 0), peeked = rs.filter(r => r[2] === 's').length;
      const picks = isMC(it) ? it.q.o.map((_, j) => rs.filter(r => r[2] === j).length) : null; return { k, it, n: rs.length, right, p: rs.length ? Math.round(marks / (rs.length * m) * 100) : 0, picks, peeked }; });
    // per lecture
    const byL = {}; Q.forEach(x => { if (!x) return; const id = x.it.src; (byL[id] = byL[id] || []).push(x.p); });
    const weak = Object.entries(byL).map(([id, ps]) => [id, Math.round(ps.reduce((a, b) => a + b, 0) / ps.length)]).sort((a, b) => a[1] - b[1]);
    const rows = S.slice().sort(RS.sort === 'score' ? (a, b) => got(b) - got(a) : RS.sort === 'low' ? (a, b) => got(a) - got(b) : (a, b) => a.n.localeCompare(b.n, undefined, { numeric: true, sensitivity: 'base' }));
    const cell = (r, it) => !r ? '<td class="c-x">–</td>' : r[2] === 's' ? '<td class="c-s" title="Looked at the answer first">👁</td>' : r[0] === r[1] ? '<td class="c-ok">✓</td>' : r[0] ? `<td class="c-part">${r[0]}/${r[1]}</td>` : `<td class="c-no">${isMC(it) && r[2] !== '' && r[2] >= 0 ? String.fromCharCode(65 + r[2]) : '✗'}</td>`;
    const qOrder = Q.filter(Boolean).slice().sort(RS.qsort === 'hard' ? (a, b) => a.p - b.p : (a, b) => a.k - b.k);
    box.innerHTML = `${ids.length > 1 ? `<div class="cr-seg t-hwpick">${ids.map(id => `<button type="button" class="chip${id === RS.hw ? ' is-on' : ''}" data-r="hw" data-v="${id}">${esc(groups[id][0].ti)} (${groups[id].length})</button>`).join('')}</div>` : ''}
      ${secNav()}
      <section class="r-sec s1 r-sum" id="rs-1">${secHead(1)}<p class="r-title">${esc(P.ti)}${P.cl ? ` · <b>${esc(P.cl)}</b>` : ''}</p><div class="rec-stats"><div class="panel"><b>${S.length}</b><span>${S.length === 1 ? 'student' : 'students'} handed in</span></div><div class="panel"><b>${avg}%</b><span>class average</span></div><div class="panel"><b>${mins(med)}</b><span>typical time</span></div>${P.due ? `<div class="panel"><b>${S.filter(late).length}</b><span>handed in late</span></div>` : ''}</div>
        ${weak.length ? `<div class="panel r-weak"><h3>Reteach first</h3><ol>${weak.slice(0, 3).map(([id, p]) => { const L = GC.BY[id]; return `<li style="${hue(L)}"><a href="#${id}"><span class="tag">${L.stage.label} ${L.code}</span>${esc(L.title)}</a><span class="r-bar"><i style="width:${p}%"></i></span><b>${p}%</b></li>`; }).join('')}</ol></div>` : ''}</section>
      <section class="r-sec s2 r-grid-sec" id="rs-2">${secHead(2)}<div class="r-head"><h3 class="r-sub">Everyone at a glance</h3><div class="cr-seg">${[['name', 'Hand-in order'], ['score', 'Highest first'], ['low', 'Lowest first']].map(([k, l]) => `<button type="button" class="chip${RS.sort === k ? ' is-on' : ''}" data-r="sort" data-v="${k}">${l}</button>`).join('')}<button type="button" class="chip" data-r="csv">Download CSV</button></div></div>
        <div class="panel r-grid-wrap"><table class="r-grid"><thead><tr><th>Student</th><th>Score</th><th>Time</th>${items.map((it, k) => `<th><a href="#teach-results" data-r="jump" data-v="${k}" title="${esc(it ? qText(it).slice(0, 120) : '')}">Q${k + 1}</a></th>`).join('')}</tr></thead>
        <tbody>${rows.map(o => `<tr><th>${esc(o.n)}${late(o) ? ' <em class="r-late">late</em>' : ''}</th><td class="r-score"><b>${pc(got(o), max)}%</b><small>${got(o)}/${max}</small></td><td>${mins(o.s)}</td>${items.map((it, k) => it ? cell(o.r[k], it) : '<td class="c-x">–</td>').join('')}</tr>`).join('')}</tbody>
        <tfoot><tr><th>Class</th><td></td><td></td>${Q.map(x => x ? `<td class="r-pc ${x.p >= 70 ? 'ok' : x.p >= 40 ? 'mid' : 'no'}">${x.p}%</td>` : '<td></td>').join('')}</tr></tfoot></table></div>
        <p class="r-key"><span class="c-ok">✓</span> right first time <span class="c-no">✗</span> wrong (a letter is the option they chose) <span class="c-part">1/3</span> some marks <span class="c-s">👁</span> looked at the answer first</p>
      ${studentsHtml(S, items, max, got, med, late)}</section>
      <section class="r-sec s3 r-qs" id="rs-3">${secHead(3)}<div class="r-head"><h3 class="r-sub">Question by question</h3><div class="cr-seg">${[['order', 'In order'], ['hard', 'Hardest first']].map(([k, l]) => `<button type="button" class="chip${RS.qsort === k ? ' is-on' : ''}" data-r="qsort" data-v="${k}">${l}</button>`).join('')}</div></div>
        ${qOrder.map(x => { const L = GC.BY[x.it.src], q = x.it.q, top = x.picks ? x.picks.map((c, j) => [c, j]).filter(([c, j]) => j !== q.a).sort((a, b) => b[0] - a[0])[0] : null;
          return `<article class="panel r-q" id="rq-${x.k}" style="${hue(L)}"><header><b>Q${x.k + 1}</b><span class="tag">${L.stage.label} ${L.code}</span><span class="t-kind k-${x.it.k}">${KIND[x.it.k]}</span><span class="r-qp ${x.p >= 70 ? 'ok' : x.p >= 40 ? 'mid' : 'no'}">${x.p}% ${x.it.k === 'q' ? 'of the marks' : 'right'}</span></header>
            <div class="r-qt">${il(q.q)}</div>
            ${x.picks ? `<ul class="r-opts">${q.o.map((o, j) => `<li class="${j === q.a ? 'is-right' : top && j === top[1] && top[0] ? 'is-trap' : ''}"><span class="r-l">${String.fromCharCode(65 + j)}</span><span class="r-ot">${il(o)}</span><span class="r-bar"><i style="width:${pc(x.picks[j], x.n)}%"></i></span><b>${x.picks[j]}</b></li>`).join('')}</ul>
              ${top && top[0] ? `<p class="r-note"><b>Most common wrong answer: ${String.fromCharCode(65 + top[1])}</b> (${plural(top[0], 'student')}). Worth talking through why it is tempting.</p>` : ''}`
            : x.it.k === 'd' ? `<p class="r-note">Correct: ${window.QDiagram ? QDiagram.names(q).map(esc).join(' · ') : ''}. ${x.right} of ${x.n} got it all right.</p>`
            : x.it.k === 'q' ? `<p class="r-note">Mark scheme points: ${q.p.map(p => il(p[0])).join(' · ')}</p>` : `<p class="r-note">Answer: <b>${esc(String(x.it.k === 'lt' ? q.a : q.a[0]))}</b>. ${x.right} of ${x.n} got it on the first try.</p>`}
            ${x.peeked ? `<p class="r-note r-peek">👁 ${plural(x.peeked, 'student')} looked at the working before answering.</p>` : ''}</article>`; }).join('')}</section>
      ${evalHtml(S, items, Q, max, got, late, med)}`;
    RS.data = { S: rows, items, max, got, P, late };
  }
  function csv() {
    const D = RS.data; if (!D) return; const q = s => `"${String(s).replace(/"/g, '""')}"`;
    const lines = [['Student', 'Score', 'Out of', 'Percent', 'Minutes', 'Late', ...D.items.map((_, k) => 'Q' + (k + 1))].map(q).join(',')];
    D.S.forEach(o => lines.push([o.n, D.got(o), D.max, pc(D.got(o), D.max), Math.round(o.s / 60), D.late(o) ? 'yes' : '', ...o.r.map(r => r ? (r[2] === 's' ? 'looked' : r[0]) : '')].map(q).join(',')));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['﻿' + lines.join('\n')], { type: 'text/csv' })); a.download = (D.P.ti || 'results').replace(/[^\w\- ]+/g, '') + '.csv'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* ---------- clicks and inputs ---------- */
  view.addEventListener('click', async e => {
    const b = e.target.closest('[data-mk],[data-hw],[data-t],[data-r]'); if (!b) return;
    if (b.dataset.mk) { const a = b.dataset.mk; if (a === 'f') { mkFilter = b.dataset.v; vMistakes(view); } else if (a === 's') { mkStage = b.dataset.v; vMistakes(view); } else if (a === 'print') printMistakes(); return; }
    if (b.dataset.hw) { if (b.dataset.hw === 'start') hwStart(); else if (b.dataset.hw === 'rename') hwWho(true); else if (b.dataset.hw === 'code') makeCode(); else if (b.dataset.hw === 'copy') copy(HW.S.code, b); else if (b.dataset.hw === 'resend') sendCode(); return; }
    if (b.dataset.t) { const a = b.dataset.t;
      if (a === 'stage') { T.stage = b.dataset.v; T.q = ''; $('#tSearch').value = ''; $$('[data-t="stage"]').forEach(x => x.classList.toggle('is-on', x === b)); renderLec(); }
      else if (a === 'unlec') { T.lec.delete(b.dataset.v); renderLec(); renderQ(); }
      else if (a === 'mode') { T.mode = b.dataset.v; $$('[data-t="mode"]').forEach(x => x.classList.toggle('is-on', x === b)); renderQ(); }
      else if (a === 'make') makeHW();
      else if (a === 'copyout') copy($('.t-link input').value, b);
      else if (a === 'copyq') copy($('.t-howto .say span').textContent, b);
      else if (a === 'tcsave') { if (await saveTC($('#tcUse').value, $('#tcUseMsg'))) vTeach(view); }
      else if (a === 'tcchange') { store.set('gc.teach.name', ''); vTeach(view); setTimeout(() => { const t = $('#tcUse'); if (t) { t.select(); t.focus(); } }, 50); }
      else if (a === 'copylink') { const h = myHW().find(x => x.P.id === b.dataset.id); if (h) copy(hwLink(h.P), b); }
      else if (a === 'copyqh') { const h = myHW().find(x => x.P.id === b.dataset.id); if (h) copy(qText2(h.P, hwLink(h.P)), b); }
      else if (a === 'hhdel') { if (b.dataset.armed !== '1') { b.dataset.armed = '1'; b.textContent = 'Press again to remove'; setTimeout(() => { if (b.isConnected) { b.dataset.armed = ''; b.textContent = 'Remove'; } }, 4000); }
        else { store.set('gc.teach.hw', myHW().filter(x => x.P.id !== b.dataset.id)); vHistory(view); } }
      else if (a === 'print') printHW(b.dataset.id);
      return; }
    if (b.dataset.r) { const a = b.dataset.r;
      if (a === 'open') (RC && RC.local ? localClasses() : openClasses()); else if (a === 'hwopen') openHW(b.dataset.v); else if (a === 'back') { if (RC && RC.local) localClasses(); else drawClasses(); const o = $('#rcOut'); if (o) window.scrollTo({ top: o.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); }
      else if (a === 'hwlink') { const h = RC && RC.hw.find(x => x.h === b.dataset.v); if (h) copy(hwLink(Object.assign({ v: 1, id: h.h, t: h.ti, by: h.by || '', cl: h.cl || '', due: h.due || '', it: h.it || [] }, RC.local ? {} : { sy: 1 })), b); }
      else if (a === 'add') addPasted();
      else if (a === 'forget') { if (!forgetArmed) { forgetArmed = true; b.textContent = `Press again to forget all ${bank().length} codes`; setTimeout(() => { forgetArmed = false; if (b.isConnected) b.textContent = 'Forget everything'; }, 4000); } else { forgetArmed = false; store.set('gc.teach.bank', []); store.set('gc.teach.codes', ''); vResults(view); } }
      else if (a === 'go') showResults(); else if (a === 'clear') { $('#rsIn').value = ''; store.set('gc.teach.codes', ''); $('#rsOut').innerHTML = ''; $('#rsMsg').textContent = ''; }
      else if (a === 'sort') { RS.sort = b.dataset.v; showResults(); } else if (a === 'qsort') { RS.qsort = b.dataset.v; showResults(); } else if (a === 'hw') { RS.hw = b.dataset.v; showResults(); }
      else if (a === 'follow') { const refs = b.dataset.v.split(',').filter(Boolean); T.mode = 'pick'; T.pick = new Set(refs); T.lec = new Set(refs.map(r => r.split('~')[0])); T.stage = (GC.BY[refs[0].split('~')[0]] || {}).stage ? GC.BY[refs[0].split('~')[0]].stage.id : T.stage; location.hash = '#teach'; }
      else if (a === 'sec') { const t = $('#rs-' + b.dataset.v); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 140, behavior: 'smooth' }); }
      else if (a === 'csv') csv(); else if (a === 'jump') { e.preventDefault(); RS.qsort = 'order'; const t = $('#rq-' + b.dataset.v); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }
  });
  view.addEventListener('change', e => { const t = e.target;
    if (t.dataset.t === 'lec') { t.checked ? T.lec.add(t.value) : T.lec.delete(t.value); [...T.pick].forEach(r => { if (!T.lec.has(r.split('~')[0])) T.pick.delete(r); }); renderLec(); renderQ(); }
    else if (t.dataset.t === 'pick') { t.checked ? T.pick.add(t.value) : T.pick.delete(t.value); const n = $('#tPickN'); if (n) n.textContent = T.pick.size; }
    else if (t.id === 'tN') T.n = +t.value; });
  view.addEventListener('click', e => { const b = e.target.closest('[data-gate="lock"]'); if (!b) return; store.set('gc.teach.ok', ''); Classroom.teach(view, location.hash.slice(1)); });
  view.addEventListener('paste', e => { if (e.target.id === 'rsIn' && !SYNC()) setTimeout(addPasted, 30); });
  view.addEventListener('keydown', e => { if (e.key !== 'Enter') return; const id = e.target.id; if (id === 'rcIn') openClasses(); else if (id === 'tcUse') $('[data-t="tcsave"]').click(); else if (id === 'hwName') hwStart(); });
  view.addEventListener('input', e => { if (e.target.id === 'hhSearch') { const q = e.target.value.trim().toLowerCase(); let n = 0; $$('.hh-card').forEach(c => { const on = !q || c.dataset.s.includes(q); c.hidden = !on; if (on) n++; }); const cnt = $('#hhCount'); if (cnt) cnt.textContent = q ? `${n} found` : pl($$('.hh-card').length, 'homework', 'homework'); }
    if (e.target.id === 'tSearch') { T.q = e.target.value; renderLec(); } if (e.target.id === 'hwName') e.target.classList.remove('is-bad'); });


  /* =====================================================================
     ADMIN (#teach-admin): make a teacher code for each teacher, ready to email. Not linked from anywhere.
     ===================================================================== */
  const SITE = () => location.origin + location.pathname;
  const mailOf = (nm, code) => ({ subject: 'Your Quilio teacher code', body: `Hello ${nm},

Here is your Quilio teacher code:

${code}

It is yours and stays the same, so please keep it private.

SET HOMEWORK
1. Open ${SITE()}#teach
2. Type your teacher code at the top and press "Save my code" (only the first time on each computer).
3. Tick the lectures, choose the questions, give it a title and class name, and press "Make the homework link".
4. Send the link to your class (the "Share to Google Classroom" button does it for you).
Students answer the questions and press "Hand in". That is all they need to do.

SEE THE RESULTS
1. Open ${SITE()}#teach-results
2. Type the same teacher code and press "Open my classes".
3. You will see each class and every homework you set. Press a homework to see every student's score, time, the exact marks they lost, and an overall evaluation of the class.

Any questions, just reply to this email.` });
  function vAdmin(v) {
    document.title = 'Teacher codes · Quilio';
    v.innerHTML = `<div class="page cr teach">${crumbs(['For teachers', 'Teacher codes'])}<header class="page-head"><p class="kicker">Admin</p><h1>Teacher codes</h1><p>Make a teacher code for each teacher and email it to them. Teachers use it to set homework and to see their classes' results.</p></header>
      ${SYNC() ? `<div class="panel t-tc"><label for="adKey"><b>Admin key</b> (the one you wrote in the Google Sheet script)</label><div class="t-link"><input id="adKey" type="password" autocomplete="off" value="${esc(store.get('gc.admin.key', ''))}"><button type="button" class="btn small ghost" data-ad="list">Show my teachers</button></div><p class="t-msg" id="adMsg"></p></div>
      <div class="panel t-step"><h2><i>+</i>New teacher</h2><div class="t-form"><label>Teacher's name<input id="adName" type="text" placeholder="e.g. Ms Rivera"></label><label>Email<input id="adMail" type="email" placeholder="e.g. teacher@example.com"></label></div><button type="button" class="btn" data-ad="make">Make a teacher code ${ARROW}</button><div id="adOut"></div></div>
      <section class="ad-list" id="adList"></section>` : '<div class="panel cr-empty"><h2>The results hand-in is not set up</h2><p>Put the Google Apps Script address in js/sync-config.js first.</p></div>'}</div>`;
    if (SYNC() && store.get('gc.admin.key', '')) adList();
  }
  const adMailBtns = (nm, mail, code) => { const m = mailOf(nm, code); return `<a class="btn small" href="mailto:${encodeURIComponent(mail || '')}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}">Write the email</a><button type="button" class="btn small ghost" data-ad="copymail" data-n="${esc(nm)}" data-c="${esc(code)}">Copy the email text</button><button type="button" class="chip" data-ad="copy" data-c="${esc(code)}">Copy code</button>`; };
  async function adMake() {
    const ak = $('#adKey').value.trim(), nm = $('#adName').value.trim(), mail = $('#adMail').value.trim(), out = $('#adOut');
    if (!ak) { out.innerHTML = '<p class="t-err">Type the admin key first.</p>'; return; } if (!nm) { out.innerHTML = '<p class="t-err">Type the teacher’s name.</p>'; return; }
    store.set('gc.admin.key', ak); out.innerHTML = '<p class="cr-wait">Making the code…</p>';
    const tid = rid() + rid(), k = rid() + rid(), code = `QT1-${tid}-${k}`; let j = null;
    try { j = await apiPost({ t: 'addteacher', ak, tid, k, name: nm, email: mail }); } catch (e) { }
    if (!j || !j.ok) { out.innerHTML = `<p class="t-err">${j && j.err === 'wrong admin key' ? 'The admin key is wrong.' : j && j.err === 'set the admin key' ? 'Set ADMIN_KEY in the Google Sheet script first (then deploy a new version).' : 'Could not reach the Google Sheet. Check the internet connection.'}</p>`; return; }
    out.innerHTML = `<div class="t-done"><p class="kicker">Ready ✓</p><h3>${esc(nm)}</h3><div class="t-link"><input type="text" readonly value="${code}" aria-label="Teacher code"></div><div class="t-share">${adMailBtns(nm, mail, code)}</div><p class="t-tell">“Write the email” opens your email app with everything filled in. Check it and press send.</p></div>`;
    $('#adName').value = ''; $('#adMail').value = ''; adList();
  }
  async function adList() {
    const ak = ($('#adKey') || {}).value, box = $('#adList'), msg = $('#adMsg'); if (!ak || !box) return; store.set('gc.admin.key', ak.trim());
    let j = null; try { j = await apiGet({ a: 'teachers', ak: ak.trim() }); } catch (e) { }
    if (!j || !j.ok) { msg.innerHTML = `<b class="t-warn">${j && j.err === 'wrong admin key' ? 'The admin key is wrong.' : 'Could not load the teachers.'}</b>`; box.innerHTML = ''; return; }
    msg.textContent = ''; const T = j.teachers || [];
    box.innerHTML = `<h2>Your teachers (${T.length})</h2>${T.length ? `<div class="panel r-grid-wrap"><table class="r-grid ad-t"><thead><tr><th>Teacher</th><th>Email</th><th>Teacher code</th><th>Homework</th><th>Hand-ins</th><th></th></tr></thead><tbody>${T.map(t => `<tr><th>${esc(t.name)}</th><td>${esc(t.email || '')}</td><td><code>${esc(t.code)}</code></td><td>${t.hw}</td><td>${t.subs}</td><td class="ad-act">${adMailBtns(t.name, t.email, t.code)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="r-note">No teachers yet. Make the first code above.</p>'}`;
  }
  view.addEventListener('click', e => { const b = e.target.closest('[data-ad]'); if (!b) return; const a = b.dataset.ad;
    if (a === 'make') adMake(); else if (a === 'list') adList(); else if (a === 'copy') copy(b.dataset.c, b); else if (a === 'copymail') { const m = mailOf(b.dataset.n, b.dataset.c); copy(`Subject: ${m.subject}\n\n${m.body}`, b); } });

  /* =====================================================================
     MARK SCHEME FEEDBACK: after a written answer is marked, show what examiners look for
     ===================================================================== */
  const groupsOf = keys => String(keys || '').split(' & ').map(g => g.trim()).filter(g => g && g[0] !== '!').map(g => g.split('|').map(k => k.trim().replace(/^=/, '')).filter(Boolean));
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function markUp(text, words) {
    let h = esc(text); const ws = [...new Set(words)].filter(w => w.length > 1).sort((a, b) => b.length - a.length); if (!ws.length) return h;
    const re = new RegExp('([A-Za-z]*(?:' + ws.map(w => reEsc(esc(w)).replace(/\s+/g, '\\s+')).join('|') + ')[A-Za-z]*)', 'gi'); return h.replace(re, '<mark>$1</mark>');
  }
  function enhance(fb) {
    if (fb.hidden || $('.msx', fb) || !$('.pts li', fb) || !/out of/.test(fb.textContent)) return;
    const el = fb.closest('.q'); if (!el || el.dataset.k !== 'q') return;
    let q = null; if (el.dataset.src) { const it = RV.item(el); q = it && it.q; } else { const c = GC.cur(); q = c && c.rec.q[+el.dataset.i]; }
    if (!q || !q.p) return; const ta = $('textarea', el), txt = ta ? ta.value : '', norm = GC.norm(txt);
    const lis = $$('.pts li', fb), used = [], missed = [];
    q.p.forEach((p, k) => { const gs = groupsOf(p[1]), hit = lis[k] && lis[k].classList.contains('hit');
      gs.forEach(alts => { const found = alts.filter(a => norm.includes(GC.norm(a).trim())); if (found.length) used.push(...found); });
      if (!hit && gs.length) missed.push([p[0], gs]); });
    const box = document.createElement('div'); box.className = 'msx';
    box.innerHTML = `${missed.length ? `<p class="msx-h">To score the points you missed, examiners look for:</p><ul class="msx-list">${missed.map(([t, gs]) => `<li><span class="msx-pt">${il(t)}</span><span class="msx-keys">${gs.map(alts => alts.map(a => `<mark>${esc(a)}</mark>`).join(' <i>or</i> ')).join(' <b>+</b> ')}</span></li>`).join('')}</ul>` : '<p class="msx-h">Every mark scheme point was there. 🎯</p>'}
      ${txt.trim() ? `<p class="msx-h">Your answer, with the words that scored highlighted:</p><blockquote class="msx-yours">${markUp(txt, used)}</blockquote>` : ''}`;
    fb.appendChild(box);
  }
  new MutationObserver(ms => { ms.forEach(m => { const fb = m.target.nodeType === 1 && (m.target.classList.contains('fb') ? m.target : null); if (fb) enhance(fb); }); })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });


  /* =====================================================================
     "ARE YOU A TEACHER?" NUDGE on the start screen
     ===================================================================== */
  function nudge() {
    const old = $('.t-nudge'); if (old) old.remove(); $$('.start-top .tool[href="#teach"]').forEach(b => b.classList.remove('is-nudge'));
    const h = location.hash.slice(1); if (h && h !== 'start') return;
    const snooze = store.get('gc.tnudge', 0); if (snooze === 'done' || Date.now() < snooze) return;
    const btn = $('.start-top .tool[href="#teach"]'), top = btn && btn.closest('.start-top'); if (!btn || !btn.offsetParent) return;
    if (html.classList.contains('intro') || (window.GCIntro && window.GCIntro.playing) || $('.rv') || $('.lt-pop') || $('.tut') || $('#science-loading:not([hidden])')) { if (++nudgeTries < 40) nudgeLater(2500); return; }
    const r = btn.getBoundingClientRect(), R = top.getBoundingClientRect(), W = Math.min(290, R.width - 24), left = Math.max(12, r.right - R.left - W);
    const n = document.createElement('div'); n.className = 't-nudge'; n.setAttribute('role', 'dialog'); n.setAttribute('aria-label', 'For teachers');
    const tip = Math.max(10, Math.min(W - 24, W - (r.left + r.width / 2 - R.left - left) - 7));
    n.style.cssText = `left:${left}px;top:${r.bottom - R.top + 14}px;width:${W}px;--tip:${tip}px`;
    n.innerHTML = `<button type="button" class="x" aria-label="Close" data-n="x">×</button><span class="k">Are you a teacher?</span><b>Set homework in 2 minutes 👩‍🏫</b>
      <p>Pick lectures, send one link through Google Classroom, and see the whole class's results question by question, without names. Free, no sign-up.</p>
      <div class="row"><a class="go" href="#teach" data-n="go">Try it now ${ARROW}</a><button type="button" class="later" data-n="later">Not now</button></div>`;
    top.appendChild(n); btn.classList.add('is-nudge');
    n.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (!b) return; const a = b.dataset.n;
      store.set('gc.tnudge', a === 'go' ? 'done' : Date.now() + (a === 'x' ? 3 : 1) * 86400000); n.remove(); btn.classList.remove('is-nudge'); });
  }
  let nudgeT = 0, nudgeTries = 0; const nudgeLater = ms => { clearTimeout(nudgeT); nudgeT = setTimeout(nudge, ms); };
  window.addEventListener('gc-view', () => { const n = $('.t-nudge'); if (n && location.hash.slice(1) && location.hash.slice(1) !== 'start') n.remove(); nudgeLater(2600); });
  window.addEventListener('gc-intro-done', () => nudgeLater(2600)); window.addEventListener('resize', () => { if ($('.t-nudge')) nudgeLater(200); }); nudgeLater(3200);

  /* =====================================================================
     THE TEACHER TUTORIAL
     ===================================================================== */
  const ui = s => `<span class="ui">${s}</span>`, uil = s => `<span class="ui l">${s}</span>`;
  const SAY = 'Open the link and answer every question (no name needed). Everyone gets the questions in a different order. At the end, take a screenshot of your report, attach it here and press Turn in. Your first try is what counts.';
  const TUT = [
    { t: 'What this does', h: `<h3>Homework in one link, results in one paste</h3><p class="lead">Quilio's teacher tools let you set homework from any lecture, send it as a single link, and see how every student did on every question. There are no accounts, no class lists to type in and nothing to install. It works on laptops, tablets and phones.</p>
      <div class="tut-mock"><div class="tut-flow"><div><span>📚</span><b>1. You pick</b>lectures and questions</div><div><span>🔗</span><b>2. One link</b>made for you</div><div><span>🧑‍🎓</span><b>3. Students answer</b>answers saved, marks hidden from them</div><div><span>🧾</span><b>4. They hand in a code</b>a private comment on Classroom</div><div><span>📊</span><b>5. You paste the codes</b>class results, question by question</div></div></div>
      <h4>What you get at the end</h4><ul class="tips"><li>Every student's score and time, and who handed in late.</li><li>A grid showing every student × every question, with the option each student picked in multiple choice.</li><li>The most common wrong answer for each question, so you know which misconception to tackle.</li><li>The lectures to reteach first, and a CSV for your markbook.</li></ul>
      <p class="lead" style="margin-top:14px">The whole tour takes about 4 minutes. Use <kbd>→</kbd> and <kbd>←</kbd> on your keyboard, or the buttons below.</p>` },
    { t: 'Step 1: choose lectures', show: '.t-step:nth-child(1)', h: `<h3>Step 1 · Choose the lectures</h3><p class="lead">Tell Quilio which part of the course the homework is on. You can choose one lecture or several, from any stage.</p>
      <div class="tut-mock tut-mini"><div class="row"><span class="f">Search lectures</span><span class="c">KS3</span><span class="c on">IGCSE</span><span class="c">AS Level</span><span class="c">A Level</span></div>
        <div class="tick"><i class="on"></i><span><b>2.4</b> Ions and ionic bonds</span><small>22 questions</small></div><div class="tick"><i></i><span><b>2.5</b> Simple molecules and covalent bonds</span><small>21 questions</small></div></div>
      <ol class="do"><li>Click a stage chip (${uil('KS3')} ${ui('IGCSE')} ${uil('AS Level')} ${uil('A Level')}) to list its topics. IGCSE is chosen for you.</li>
        <li>Open a topic by clicking its name, then tick the lectures you taught. The number on the right is how many questions that lecture has.</li>
        <li>Or type in <b>Search lectures</b> (for example <i>electrolysis</i> or <i>moles</i>): it searches every stage at once.</li>
        <li>Everything you tick is listed under the box as chips, like ${uil('IGCSE 2.4 ×')}. Click a chip to remove that lecture.</li></ol>
      <ul class="tips"><li>Mixing stages is fine: for a recap, tick a KS3 lecture and the IGCSE lecture that builds on it.</li><li>For an end-of-topic homework, tick every lecture in the topic.</li></ul>` },
    { t: 'Step 2: choose questions', show: '.t-step:nth-child(2)', h: `<h3>Step 2 · Choose the questions</h3><p class="lead">There are two ways. Most teachers use the first one.</p>
      <h4>A · ${ui('Let Quilio pick a mix')} (the default)</h4>
      <ol class="do"><li>Choose <b>How many questions?</b> (5 to 30, or all of them). About 2–3 minutes per question is a good guide: 10 questions ≈ 25 minutes.</li>
        <li>Quilio shares the questions out evenly across your lectures and mixes the types: multiple choice, calculations, written answers and Level Test questions.</li>
        <li>The questions are chosen <b>once</b>, when you make the link, so every student gets exactly the same homework.</li></ol>
      <h4>B · ${uil('Pick them myself')}</h4>
      <ol class="do"><li>Every question for your lectures is listed, with its type and marks (for example ${uil('Written · 3 marks')}).</li>
        <li>Tick the ones you want. The counter at the top shows how many you have chosen.</li>
        <li>They appear in the order you ticked them.</li></ol>
      <h4>The kinds of question</h4><ul class="tips"><li><b>Multiple choice</b>: 1 mark. Quilio records which option each student chose, so you can see the popular wrong answer.</li><li><b>Calculation</b>: students type a number; units and rounding are handled. They can open the worked solution, which is recorded as 👁.</li><li><b>Written</b>: marked against the mark scheme's key points, with the examiner's key words shown afterwards. Treat the mark as a guide.</li></ul>` },
    { t: 'Step 3: name and send', show: '.t-step:nth-child(3)', h: `<h3>Step 3 · Name it and make the link</h3>
      <ol class="do"><li><b>Title</b>: leave it empty and Quilio names it from the lectures (for example <i>IGCSE 2.4 to 2.5 homework</i>), or type your own.</li>
        <li><b>Class</b> (for example <i>10M</i>): students see it at the top. Quilio remembers it for next time.</li>
        <li><b>Due date</b>: optional. Students see a "Due Fri 5 Dec" badge, and anyone who finishes after that date is marked <i>late</i> in your results.</li>
        <li>Click ${ui('Make the homework link →')}. A green box appears with your link.</li></ol>
      <h4>The buttons in the green box</h4><ol class="do"><li>${ui('Copy the question text')}: copies the instructions for students with the link inside, ready to paste into Classroom.</li><li>${uil('Share to Google Classroom')}: opens Classroom with the link already attached (next step).</li><li>${uil('Preview as a student')}: opens exactly what your students will see. Try a question!</li><li>${uil('Print a paper copy')}: a worksheet with answer lines and a mark scheme at the back.</li></ol>
      <ul class="tips"><li>Every homework you make is saved under <b>Homework you have set</b> at the bottom of this page, so you can copy the link again later. This list is kept in this browser, so use the same computer and browser.</li></ul>` },
    { t: 'Sending it on Google Classroom', h: `<h3>Sending it through Google Classroom</h3><p class="lead">The easiest way is the ${uil('Share to Google Classroom')} button.</p>
      <ol class="do"><li>Click ${uil('Share to Google Classroom')}. Classroom opens in a new tab (sign in with your school account if asked).</li>
        <li>Choose your <b>class</b>, then choose <b>Create assignment</b>.</li>
        <li>The Quilio link is already attached. Paste the student instructions below into the description, set the due date and points if you want, then click <b>Assign</b>.</li></ol>
      <div class="say"><b>Instructions to paste for students:</b><span>${esc(SAY)}</span><button type="button" class="btn small" data-tut="copysay">Copy these instructions</button></div>
      <h4>Prefer to do it by hand?</h4><ol class="do"><li>Click ${ui('Copy the question text')}.</li><li>In Classroom, click <b>Create → Question</b>, choose <b>Short answer</b> and paste it as the question. The link is already inside.</li></ol>
      <ul class="tips"><li>You can send the same link by email, Teams or a QR code on the board: anything that opens a web page works.</li></ul>` },
    { t: 'What students see', h: `<h3>What your students see</h3><p class="lead">The link opens a homework page with your title, class, name and due date at the top, and a progress bar that fills as they go.</p>
      <ol class="do"><li>They answer each question on the page. Each answer is saved as soon as they give it and cannot be changed. <b>They never see whether it was right</b>: only you do.</li>
        <li>Under each question it says <b>✓ Answer saved</b>. No marks, no right or wrong, no worked answers.</li>
        <li>Written answers show the key words examiners look for, and which words in their own answer scored.</li>
        <li>When every question is answered, they see their score and time, type their registration number, and click ${ui('Get my completion code')}.</li>
        <li>They copy the code and hand it in as a private comment on your assignment.</li></ol>
      <div class="tut-mock tut-mini"><b style="font:500 14px var(--display)">A completion code looks like this:</b><div class="code">QH1.eyJoIjoiN3RrMm…fQ.8c2e</div></div>
      <ul class="tips"><li>No login and nothing to install. It works on a phone.</li><li>Every question they got wrong goes into their <b>Mistakes notebook</b> (Tracker → Mistakes notebook), ready to try again later.</li><li>If they close the page halfway, their answers are kept: opening the link again on the same device carries on where they stopped.</li></ul>` },
    { t: 'Collecting the codes', h: `<h3>Collecting the codes</h3><p class="lead">You need the codes in one place so you can paste them into Quilio. Pick whichever is easiest for you.</p>
      <h4>Way 1 · Private comments (simplest)</h4><ol class="do"><li>Open the assignment in Classroom and go to <b>Student work</b>.</li><li>Each student's private comment contains their code. Select and copy the comments; you can copy a whole block of text at once.</li><li>Paste everything into <b>Class results</b>. Quilio picks out the codes and ignores the other text.</li></ol>
      <h4>Way 2 · A Google Form (fastest for big classes)</h4><ol class="do"><li>Make a Google Form with one short-answer question: "Paste your completion code".</li><li>Put the form link in the assignment and ask students to submit their code there.</li><li>Open the form's responses in Google Sheets, select the column of codes, copy, and paste it into <b>Class results</b>.</li></ol>
      <ul class="tips"><li>Each code already contains the student's name, so you do not need to match codes to names.</li><li>If a student sends two codes, Quilio keeps their latest one.</li><li>You can paste codes from several different homeworks together: Quilio sorts them and lets you switch between them.</li></ul>` },
    { t: 'Reading the results', show: '.t-paste', h: `<h3>Reading the results</h3><ol class="do"><li>Go to ${uil('2 · Class results')} (the tab at the top of this page).</li><li>Paste the codes into the big box and click ${ui('Show the results →')}. Quilio remembers what you pasted, so you can come back later.</li></ol>
      <h4>What each part tells you</h4>
      <div class="tut-mock tut-mini"><div class="g"><span></span><span style="font-weight:500">Q1</span><span style="font-weight:500">Q2</span><span style="font-weight:500">Q3</span><span style="font-weight:500">Q4</span><span style="font-weight:500">Q5</span>
        <span style="justify-content:start">Student 1</span><span class="c-ok">✓</span><span class="c-no">B</span><span class="c-ok">✓</span><span class="c-part">1/3</span><span class="c-ok">✓</span>
        <span style="justify-content:start">Student 2</span><span class="c-ok">✓</span><span class="c-no">B</span><span class="c-s">👁</span><span class="c-ok">✓</span><span class="c-no">✗</span></div></div>
      <ul class="tips"><li><b>The cards at the top</b>: how many handed in, the class average, the typical time and how many were late.</li>
        <li><b>Reteach first</b>: the three lectures the class found hardest, with a link straight to each lecture to use in class.</li>
        <li><b>The grid</b>: ✓ right first time · a letter = the wrong option they chose · 1/3 = some of the marks · 👁 = opened the worked answer before answering · – = skipped. Sort it A–Z, highest first or lowest first. Click a Q number to jump to that question.</li>
        <li><b>Question by question</b>: how many students chose each option. The correct answer is green; the most popular wrong answer is red, with a note. Sort by ${uil('Hardest first')} to plan your next lesson.</li>
        <li>${uil('Download CSV')} gives you a spreadsheet of every score for your markbook.</li></ul>
      <ul class="tips warn"><li>If a code was changed by hand, Quilio says so and leaves it out.</li></ul>` },
    { t: 'Using it in lessons', h: `<h3>Ideas for using it in lessons</h3><ul class="tips">
      <li><b>Do Now:</b> set 5 questions on last lesson's lecture, put the link on the board as a QR code, and review the grid together after 10 minutes.</li>
      <li><b>Exit ticket:</b> 3 questions at the end of a lesson. Paste the codes before the next lesson and start with the most common wrong answer.</li>
      <li><b>Before a test:</b> tick every lecture in the topic and choose 20 questions; use ${uil('Reteach first')} to plan the revision lesson.</li>
      <li><b>Different groups:</b> make two links from the same lectures, one with ${uil('Let Quilio pick a mix')} and 8 questions, one with hand-picked written questions for stretch.</li>
      <li><b>No devices?</b> Use ${uil('Print a paper copy')}: a worksheet with answer lines, with the mark scheme on the last page for you.</li>
      <li><b>Chem Lab Bench:</b> open the virtual lab from Quilio's start screen to demonstrate reactions you cannot do in class, such as sodium in water or electrolysis.</li></ul>` },
    { t: 'Questions and limits', h: `<h3>Good to know</h3><ul class="tips">
      <li><b>Where is the data?</b> Nowhere but the devices. Quilio has no server: the link carries the homework and the code carries the results. Nothing about your students is uploaded or stored by Quilio.</li>
      <li><b>Can I see results without codes?</b> No. Because nothing is uploaded, the codes are how the results reach you.</li>
      <li><b>Can I use another computer?</b> Your links work anywhere. The <b>Homework you have set</b> list and the codes you pasted are kept in the browser you used, so copy your links somewhere safe too.</li>
      <li><b>Can a student cheat?</b> Codes are checked, and hand-edited ones are rejected, but this is not exam security. A student could ask a friend for answers or redo the homework on another device. Use it for homework and practice, not for tests that count.</li>
      <li><b>Can I change a homework after sending it?</b> No: make a new link. The old one keeps working.</li>
      <li><b>Which questions are there?</b> Every Quilio lecture has exam-style questions in the Cambridge style, plus the Level Test questions, from KS3 to A Level.</li></ul>
      <p class="lead" style="margin-top:16px">You are ready. Close this tour and start with step 1. 🎉</p>` }
  ];
  // without the hand-in service: homework goes out as a Classroom Question, and one paste brings back the whole class
  if (!SYNC()) {
    const swap0 = (t, o) => { const k = TUT.findIndex(x => x.t === t); if (k >= 0) TUT[k] = o; };
    swap0('What this does', { t: 'What this does', h: `<h3>Homework in one link, results in one paste</h3><p class="lead">Quilio's teacher tools let you set homework from any lecture, send it as one link on Google Classroom, and see how every student did on every question. No accounts, no class lists and nothing to install. It works on laptops, tablets and phones.</p>
      <div class="tut-mock"><div class="tut-flow"><div><span>📚</span><b>1. You pick</b>lectures and questions</div><div><span>🔗</span><b>2. One link</b>posted as a Classroom Question</div><div><span>🧑‍🎓</span><b>3. Students answer</b>no name, answer, press Copy my code</div><div><span>📋</span><b>4. They paste their code</b>as their answer on Classroom</div><div><span>📊</span><b>5. You paste once</b>the whole class's report</div></div></div>
      <h4>What you get</h4><ul class="tips"><li>Every student's score and time, and who handed in late.</li><li>Exactly which marks each student lost and why: the option they chose, the number they wrote, the mark-scheme points they missed.</li><li>The most common mistakes, an overall class evaluation and suggested next steps.</li><li>All your homework, sorted by class, kept in this browser to open again later.</li></ul>
      <p class="lead" style="margin-top:14px">The whole tour takes about 4 minutes. Use <kbd>→</kbd> and <kbd>←</kbd> on your keyboard, or the buttons below.</p>` });
    swap0('Sending it on Google Classroom', { t: 'Sending it on Google Classroom', h: `<h3>Sending it through Google Classroom</h3><p class="lead">Post it as a <b>Question</b>, not an assignment: then all the students' answers appear on one page, and you can copy them all at once.</p>
      <ol class="do"><li>Click ${uil('Share to Google Classroom')}. Classroom opens in a new tab (sign in with your school account if asked).</li>
        <li>Choose your <b>class</b>, then choose <b>Ask question</b>. Make sure the answer type is <b>Short answer</b>.</li>
        <li>Paste the question text from the green box (press ${ui('Copy the question text')}): it already has the link in it. Set a due date if you want, then click <b>Ask</b>.</li></ol>
      <div class="say"><b>Or paste these instructions yourself:</b><span>${esc(SAY)}</span><button type="button" class="btn small" data-tut="copysay">Copy these instructions</button></div>
      <h4>Prefer to do it by hand?</h4><ol class="do"><li>Click ${ui('Copy the question text')}.</li><li>In Classroom, click <b>Create → Question</b>, choose <b>Short answer</b> and paste it as the question. The link is already inside.</li></ol>` });
    swap0('What students see', { t: 'What students see', h: `<h3>What your students see</h3><p class="lead">The link opens a homework page with your title, class and due date at the top.</p>
      <ol class="do"><li>First they type their <b>name</b> and press ${ui('Start the homework')}. The questions appear.</li><li>They answer each question. Each answer is saved as soon as they give it and cannot be changed. <b>They never see whether it was right</b>: only you do.</li><li>At the end they press ${ui('Hand in my homework')}. Their code is <b>copied automatically</b>.</li><li>They go back to Classroom, paste it in the answer box (<kbd>Ctrl</kbd>+<kbd>V</kbd>) and press <b>Turn in</b>.</li></ol>
      <ul class="tips"><li>No login and nothing to install. It works on a phone.</li><li>If they close the page halfway, opening the link again on the same device carries on where they stopped.</li><li>At the end they see “All answered”, not a score.</li></ul>` });
    swap0('Collecting the codes', { t: 'Collecting the codes', h: `<h3>Collecting the results: one paste</h3><ol class="do"><li>In Classroom, open the question and click <b>Student answers</b>. Every student's code is listed on that page.</li><li>Click anywhere on the page, press <kbd>Ctrl</kbd>+<kbd>A</kbd> (select all), then <kbd>Ctrl</kbd>+<kbd>C</kbd> (copy). On a Mac use <kbd>⌘</kbd>.</li><li>Open ${uil('2 · Class results')}, click in the big box and press <kbd>Ctrl</kbd>+<kbd>V</kbd>. That's it.</li></ol>
      <ul class="tips"><li>Names, dates and other text get copied too. That is fine: Quilio picks out only the codes.</li><li>Late students? Copy and paste the page again later. Quilio adds only the new codes, and if a student hands in twice it keeps the latest.</li><li>Each code contains the score, time and every answer, but no name: the report shows Student 1, Student 2…</li></ul>` });
    swap0('Reading the results', { t: 'Reading the results', show: '.t-paste-big', h: `<h3>Reading the results</h3><ol class="do"><li>After you paste, the report for that homework opens by itself.</li><li>Press ${ui('← All my classes')} to see <b>all your homework</b>, sorted by class, with how many handed in and the class average. Press any homework to open its report again, even weeks later.</li></ol>
      <h4>What the report shows, top to bottom</h4><ul class="tips"><li><b>Cards</b>: how many handed in, the class average, the typical time, how many were late.</li><li><b>Reteach first</b>: the lectures the class found hardest.</li><li><b>The grid</b>: ✓ right · a letter = the wrong option chosen · 1/3 = some marks · 👁 = looked at the answer first.</li><li><b>Each student</b>: press a name to see their time and every mark they lost, with their written answers.</li><li><b>Question by question</b>: how the class answered each one.</li><li><b>Overall class evaluation</b>: a summary, who needs support, the common mistakes, next steps, and a button to set a follow-up.</li></ul>` });
    swap0('Questions and limits', { t: 'Questions and limits', h: `<h3>Good to know</h3><ul class="tips">
      <li><b>Where is the data?</b> Only in Google Classroom (the codes students paste) and in your own browser (the codes you paste into Quilio). Quilio has no server and no database.</li>
      <li><b>Can I use another computer?</b> Yes: copy the Student answers page again and paste it there. Your homework list is kept in each browser separately.</li>
      <li><b>Forget everything</b> on Class results deletes the pasted codes from this browser. The codes are still on Classroom.</li>
      <li><b>Can a student cheat?</b> Codes are checked, and hand-edited ones are rejected, but this is not exam security. Use it for homework and practice, not for tests that count.</li>
      <li><b>Can I change a homework after sending it?</b> No: make a new link. The old one keeps working.</li></ul>
      <p class="lead" style="margin-top:14px">You are ready. Close this tour and start with step 1. 🎉</p>` });
  }
  // anonymous homework (Nov 2026): no names anywhere. Students hand in a code without a name; the report shows Student 1, 2, 3…
  {
    const put = (t, o) => { const k = TUT.findIndex(x => x.t === t); if (k >= 0) TUT[k] = o; };
    put('What students see', { t: 'What students see', h: `<h3>What your students see</h3><p class="lead">The link opens a homework page with your title, class and due date at the top. There is no name box: they start straight away.</p>
      <ol class="do"><li>They answer each question. Each answer is saved as soon as they give it and cannot be changed. While answering they do <b>not</b> see whether it was right.</li>
        <li>When every question is answered, they see their results (each question ✓, ✗ or part marks, and the time taken) and press <b>Copy my code</b>.</li>
        <li>They paste the code as their answer to your Classroom question and press <b>Turn in</b>. The code holds their answers and time, but <b>no name</b>.</li></ol>
      <ul class="tips"><li>No login and nothing to install. It works on an iPad or a phone.</li><li>If they close the page halfway, opening the link again on the same device carries on where they stopped.</li></ul>` });
    put('Questions and limits', { t: 'Questions and limits', h: `<h3>Good to know</h3><ul class="tips">
      <li><b>Where is the data?</b> Only on each student's device, in the codes on Google Classroom, and in your browser after you paste them. Quilio has no server and no database.</li>
      <li><b>Are students named?</b> No. The codes contain no names, so the report shows Student 1, Student 2… in the order they handed in. Classroom itself still shows you who typed which code, if you need it.</li>
      <li><b>Can I change a homework after sending it?</b> No: make a new link. The old one keeps working.</li></ul>
      <p class="lead" style="margin-top:14px">You are ready. Close this tour and start with step 1. 🎉</p>` });
  }
  // with the results hand-in switched on, the tour explains the teacher code instead of collecting codes by hand
  if (SYNC()) {
    const swap = (t, o) => { const k = TUT.findIndex(x => x.t === t); if (k >= 0) TUT[k] = o; };
    swap('What this does', { t: 'What this does', h: `<h3>Homework in one link, results in one place</h3><p class="lead">Quilio's teacher tools let you set homework from any lecture, send it as one link, and see how every student did on every question. Students need no accounts and nothing to install. It works on laptops, tablets and phones.</p>
      <div class="tut-mock"><div class="tut-flow"><div><span>🔑</span><b>0. Your teacher code</b>from your email, typed once</div><div><span>📚</span><b>1. You pick</b>lectures and questions</div><div><span>🔗</span><b>2. One link</b>made for you</div><div><span>🧑‍🎓</span><b>3. Students answer</b>and press Hand in</div><div><span>📊</span><b>4. You open Class results</b>every class, every homework, every student</div></div></div>
      <h4>What you get</h4><ul class="tips"><li>Your classes, each with every homework you set and how many have handed in.</li><li>For each homework: every student's score and time, the exact marks each one lost and why.</li><li>The most common wrong answers, the mark-scheme points the class missed, and an overall evaluation with next steps.</li></ul>
      <p class="lead" style="margin-top:14px">The whole tour takes about 4 minutes. Use <kbd>→</kbd> and <kbd>←</kbd> on your keyboard, or the buttons below.</p>` });
    swap('What students see', { t: 'What students see', h: `<h3>What your students see</h3><p class="lead">The link opens a homework page with your title, class and due date at the top, and a progress bar that fills as they go.</p>
      <ol class="do"><li>They answer each question. Each answer is saved as soon as they give it and cannot be changed. <b>They never see whether it was right</b>: only you do.</li><li>At the end they type their name and press ${ui('Hand in my homework →')}.</li><li>They see <b>Handed in ✓</b>. That is all: their results are already with you.</li></ol>
      <ul class="tips"><li>No login and nothing to install. It works on a phone.</li><li>If they close the page halfway, opening the link again on the same device carries on where they stopped.</li><li>At the end they see “All answered”, not a score.</li></ul>` });
    swap('Collecting the codes', { t: 'Your teacher code', h: `<h3>Your teacher code</h3><p class="lead">Your teacher code came by email. It looks like <code>QT1-ab12cd34ef56-gh78ij90kl12</code>. It is yours, it never changes, and it keeps your classes separate from other teachers'.</p>
      <ol class="do"><li>On ${uil('1 · Set homework')}, type it in the box at the top (step 0) and press ${ui('Save my code')}. You do this once on each computer.</li><li>Every homework you make from then on is saved under your code.</li><li>On ${uil('2 · Class results')}, type the same code and press ${ui('Open my classes →')}.</li></ol>
      <ul class="tips"><li>Keep it private: anyone with your code can see your students' results.</li><li>Lost it? Ask whoever emailed it to you to send it again.</li></ul>` });
    swap('Questions and limits', { t: 'Questions and limits', h: `<h3>Good to know</h3><ul class="tips">
      <li><b>Where are the results kept?</b> In one Google Sheet run by the person who gave you your teacher code. Each hand-in stores the student's name, score and answers. Only someone with your teacher code (or the Sheet's owner) can see your classes.</li>
      <li><b>Can I use another computer?</b> Yes. Type your teacher code on that computer too. Your classes, homework and reports are all there.</li>
      <li><b>A student says they handed in, but I can't see it.</b> Press ↻ Refresh. If it is still missing, ask them to open the link again on the same device and press Hand in again; if their internet failed, they can give you the backup code (QH1.…) shown under it, and you paste it in the box at the bottom of Class results.</li>
      <li><b>Can a student cheat?</b> Results are checked, but this is not exam security: a student could ask a friend or redo it on another device. Use it for homework and practice, not for tests that count.</li>
      <li><b>Can I change a homework after sending it?</b> No: make a new link. The old one keeps working and stays in your class list.</li>
      <li><b>Which questions are there?</b> Every Quilio lecture has exam-style questions in the Cambridge style, plus the Level Test questions, from KS3 to A Level.</li></ul>
      <p class="lead" style="margin-top:14px">You are ready. Close this tour and start with step 0. 🎉</p>` });
    swap('Reading the results', { t: 'Reading the results', show: '.t-open', h: `<h3>Reading the results</h3><ol class="do"><li>Open ${uil('2 · Class results')} and type your teacher code. You see <b>Hello, your name</b> and a box for each class.</li><li>Inside each class is every homework you set, newest first, with how many handed in and the class average.</li><li>Press a homework. Its report opens. Press ${ui('← All my classes')} to go back, and ${ui('↻ Refresh')} to fetch new hand-ins.</li></ol>
      <h4>What the report shows, top to bottom</h4><ul class="tips"><li><b>Cards</b>: how many handed in, the class average, the typical time, how many were late.</li><li><b>Reteach first</b>: the lectures the class found hardest.</li><li><b>The grid</b>: ✓ right · a letter = the wrong option chosen · 1/3 = some marks · 👁 = looked at the answer first.</li><li><b>Each student</b>: press a name to see every mark they lost: the option they chose, the number they wrote, or the mark-scheme points they missed, with their written answer.</li><li><b>Question by question</b>: how the class answered each one.</li><li><b>Overall class evaluation</b>: a summary, who needs support, the common mistakes, and suggested next steps, with a button to set a follow-up on the questions below 60%.</li></ul>` });
  }

  // screenshot hand-in (Nov 2026): no codes and no results pages. Students screenshot their report; teachers keep a Homework history.
  if (!SYNC()) {
    const get = t => TUT.find(x => x.t === t), s1 = get('Step 1: choose lectures'), s2 = get('Step 2: choose questions'), les = get('Using it in lessons');
    if (s2) s2.h = s2.h.replace(/The questions are chosen <b>once<\/b>, when you make the link, so every student gets exactly the same homework\./, 'The questions are chosen <b>once</b>, when you make the link, so every student gets the same questions, but <b>each student sees them in a different random order</b>, so “what did you put for number 5?” does not work.')
      .replace('They appear in the order you ticked them.', 'Your list keeps the order you ticked them (#1, #2…); each student still sees them in a random order.');
    if (les) les.h = les.h.replace(/, and review the grid together after 10 minutes\./, ', and go through the answers together after 10 minutes.').replace('Paste the codes before the next lesson and start with the most common wrong answer.', 'Look through the screenshots before the next lesson and start with the question most people got wrong.').replace(/; use <span class="ui l">Reteach first<\/span> to plan the revision lesson\./, '.');
    const NEW = [
      { t: 'What this does', h: `<h3>Homework in one link</h3><p class="lead">Set homework from any Quilio lecture and send it as one link on Google Classroom. No accounts, no class lists and nothing to install. It works on laptops, tablets and phones.</p>
        <div class="tut-mock"><div class="tut-flow"><div><span>📚</span><b>1. You pick</b>lectures and questions</div><div><span>🔗</span><b>2. One link</b>posted as a Classroom assignment</div><div><span>🔀</span><b>3. Students answer</b>each in a random order</div><div><span>📸</span><b>4. They screenshot</b>their report and turn it in</div><div><span>🗂️</span><b>5. Homework history</b>everything you set, in one list</div></div></div>
        <p class="lead" style="margin-top:14px">The whole tour takes about 3 minutes. Use <kbd>→</kbd> and <kbd>←</kbd> on your keyboard, or the buttons below.</p>` },
      s1, s2,
      { t: 'Step 3: name and send', show: '.t-step:nth-child(3)', h: `<h3>Step 3 · Name it and make the link</h3>
        <ol class="do"><li><b>Title</b>: leave it empty and Quilio names it from the lectures (for example <i>IGCSE 2.4 to 2.5 homework</i>), or type your own.</li>
          <li><b>Class</b> (for example <i>10M</i>): students see it at the top and on their report. Quilio remembers it for next time.</li>
          <li><b>Due date</b>: optional. Students see a “Due Fri 5 Dec” badge, and their report says <i>on time</i> or <i>late</i>.</li>
          <li>Click ${ui('Make the homework link →')}. A green box appears with your link.</li></ol>
        <h4>The buttons in the green box</h4><ol class="do"><li>${ui('Copy link')}: the homework link on its own.</li><li>${ui('Copy the instructions')}: instructions for students with the link inside, ready to paste into Classroom.</li><li>${uil('Share to Google Classroom')}: opens Classroom with the link already attached.</li><li>${uil('Preview as a student')}: opens exactly what your students will see.</li><li>${uil('Print a paper copy')}: a worksheet for students without a device.</li></ol>` },
      { t: 'Sending it on Google Classroom', h: `<h3>Sending it through Google Classroom</h3>
        <ol class="do"><li>Click ${uil('Share to Google Classroom')}. Classroom opens in a new tab (sign in with your school account if asked).</li>
          <li>Choose your <b>class</b>, then <b>Create assignment</b>. The Quilio link is already attached.</li>
          <li>Paste the instructions (press ${ui('Copy the instructions')}), set the due date, then click <b>Assign</b>.</li>
          <li>Students attach the screenshot of their report and press <b>Turn in</b>. You see every screenshot under <b>Student work</b>.</li></ol>
        <div class="say"><b>Instructions to paste for students:</b><span>${esc(SAY)}</span><button type="button" class="btn small" data-tut="copysay">Copy these instructions</button></div>
        <ul class="tips"><li>You can also send the link by email, Teams or a QR code on the board: anything that opens a web page works.</li></ul>` },
      { t: 'What students see', h: `<h3>What your students see</h3><p class="lead">The link opens a homework page with your title, class and due date at the top. There is no name box: they start straight away.</p>
        <ol class="do"><li>The questions come in a <b>random order for each student</b>, numbered Q1, Q2… on their screen. If they close the page and come back on the same device, they keep the same order.</li>
          <li>Each answer is saved as soon as they give it and cannot be changed. While answering they do <b>not</b> see whether it was right.</li>
          <li>When every question is answered, they see their <b>report</b>: each question ✓, ✗ or part marks, their score, their time, and on time or late.</li>
          <li>On the report the questions are numbered <b>#1, #2… in your order</b>, the same as in Homework history, so every screenshot lines up with your list.</li>
          <li>They take a screenshot (the report tells them how on each kind of device), attach it on Classroom and press <b>Turn in</b>.</li></ol>` },
      { t: 'Homework history', show: '.cr-nav', h: `<h3>Homework history</h3><p class="lead">Open ${uil('2 · Homework history')} at the top of the teacher pages. Every homework you have set is there, newest first.</p>
        <ul class="tips"><li>For each one: the title and class, <b>when you assigned it</b>, <b>when it is due</b> (and how many days are left or how long ago it was), the lectures it covers and the Quilio Tutor setting.</li>
          <li>Press <b>See all questions</b> for the full list, numbered #1, #2… like your students' reports, with the type and marks of each question.</li>
          <li>${ui('Copy link')}, ${ui('Copy the instructions')}, ${uil('Share to Google Classroom')}, ${uil('Preview as a student')} and ${uil('Print')} work just like in the green box. ${uil('Remove')} takes it off the list (the link itself keeps working).</li>
          <li>Use the search box to find a homework by title, class or lecture.</li>
          <li>The list is kept in this browser, so use the same computer and browser.</li></ul>` },
      les,
      { t: 'Questions and limits', h: `<h3>Good to know</h3><ul class="tips">
        <li><b>Where is the data?</b> Your homework list is in your browser. Each student's answers stay on their own device, and their report reaches you as a screenshot on Classroom. Quilio has no server and no database.</li>
        <li><b>Can a student cheat?</b> Random order stops “what's number 5?”, but a screenshot can be edited and friends can still talk about a question. Use it for homework and practice, not for tests that count.</li>
        <li><b>Can I change a homework after sending it?</b> No: make a new link. The old one keeps working.</li></ul>
        <p class="lead" style="margin-top:14px">You are ready. Close this tour and start with step 1. 🎉</p>` }
    ].filter(Boolean);
    TUT.splice(0, TUT.length, ...NEW);
  }
  let tutAt = 0;
  function openTut(at) {
    tutAt = at || 0; const done = new Set(store.get('gc.tut.seen', []));
    const d = document.createElement('div'); d.className = 'tut'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Teacher tutorial');
    d.innerHTML = `<div class="tut-box"><nav class="tut-side"><h2><small>Teacher tutorial</small>How to use Quilio with your class</h2>${TUT.map((c, k) => `<button type="button" data-tut="go" data-k="${k}"><i>${k + 1}</i>${esc(c.t)}</button>`).join('')}</nav>
      <div class="tut-main"><div class="tut-top"><span class="n"></span><span class="bar"><i></i></span><button type="button" class="tut-x" data-tut="close" aria-label="Close the tutorial">×</button></div><div class="tut-body" tabindex="-1"></div>
      <div class="tut-foot"><button type="button" class="btn small ghost show" data-tut="show">Show me on the page</button><span class="grow"></span><button type="button" class="btn small ghost" data-tut="prev">← Back</button><button type="button" class="btn small" data-tut="next">Next →</button></div></div></div>`;
    document.body.appendChild(d); html.style.overflow = 'hidden';
    const draw = () => { const c = TUT[tutAt]; done.add(tutAt); store.set('gc.tut.seen', [...done]);
      $('.tut-body', d).innerHTML = c.h; $('.tut-body', d).scrollTop = 0; $('.tut-top .n', d).textContent = `${tutAt + 1} of ${TUT.length}`; $('.tut-top .bar i', d).style.width = ((tutAt + 1) / TUT.length * 100) + '%';
      $$('.tut-side button', d).forEach((b, k) => { b.classList.toggle('is-on', k === tutAt); b.classList.toggle('is-done', done.has(k) && k !== tutAt); });
      $('[data-tut="prev"]', d).disabled = tutAt === 0; $('[data-tut="next"]', d).textContent = tutAt === TUT.length - 1 ? 'Start setting homework ✓' : 'Next →';
      const sh = $('[data-tut="show"]', d); sh.hidden = !(c.show && $(c.show)); };
    const close = () => { d.remove(); html.style.overflow = ''; document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight' && tutAt < TUT.length - 1) { tutAt++; draw(); } else if (e.key === 'ArrowLeft' && tutAt > 0) { tutAt--; draw(); } };
    document.addEventListener('keydown', key);
    d.addEventListener('click', e => { if (e.target === d) return close(); const b = e.target.closest('[data-tut]'); if (!b) return; const a = b.dataset.tut;
      if (a === 'close') close(); else if (a === 'go') { tutAt = +b.dataset.k; draw(); } else if (a === 'prev') { tutAt = Math.max(0, tutAt - 1); draw(); }
      else if (a === 'next') { if (tutAt < TUT.length - 1) { tutAt++; draw(); } else { close(); if (location.hash !== '#teach') location.hash = 'teach'; else spot('.t-step'); } }
      else if (a === 'copysay') copy(SAY, b);
      else if (a === 'show') { const sel = TUT[tutAt].show; close(); spot(sel); } });
    draw(); $('.tut-body', d).focus();
  }
  function spot(sel) { const el = $(sel); if (!el) return; el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.remove('t-spot'); void el.offsetWidth; el.classList.add('t-spot'); setTimeout(() => el.classList.remove('t-spot'), 4000); }
  const tutBtn = (at, sub) => `<button type="button" class="t-tut-btn" data-tutopen="${at || 0}"><span class="pl"><svg viewBox="0 0 24 24" fill="#0a2440" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg></span><span class="tx"><small>New here? Start with this</small><b>Watch the step-by-step tutorial</b><span>${sub}</span></span><span class="dur">10 short steps · 4 min</span></button>`;
  document.addEventListener('click', e => { const b = e.target.closest('[data-tutopen]'); if (b) openTut(+b.dataset.tutopen); });

  // 3 · Starter lives in js/starter.js (and its own questions in js/starter-bank.js), loaded the first time it is opened
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  let starterP = null;
  function vStarter(v) {
    v.innerHTML = `<div class="page cr teach">${crumbs(['For teachers', 'Starter'])}${teachNav('teach-starter')}<p class="cr-wait">Loading…</p></div>`;
    (starterP || (starterP = Promise.all([load('js/starter-bank.js?v=3'), load('js/starter.js?v=6')]))).then(() => { if (location.hash === '#teach-starter') window.Starter.page(v); })
      .catch(() => { starterP = null; v.innerHTML = `<div class="page cr teach">${crumbs(['For teachers', 'Starter'])}${teachNav('teach-starter')}<p class="t-err">The starter maker did not load. Check your connection and reload the page.</p></div>`; });
  }
  window.Classroom = { kit: { crumbs, teachNav, poolFor, resolve, myHW }, teach: (v, h) => { const open = () => h === 'teach-results' ? (SYNC() ? vResults(v) : vHistory(v)) : h === 'teach-admin' ? vAdmin(v) : h === 'teach-starter' ? vStarter(v) : vTeach(v); if (teachOk()) open(); else vGate(v, open); }, hw: vHW, mistakes: vMistakes, leave: () => { HW = null; } };
  // the router may have run before this file loaded: if the address is one of these pages, show it now
  if (/^#(teach|teach-results|mistakes|hw=)/.test(location.hash) && GC.IDX) window.dispatchEvent(new HashChangeEvent('hashchange'));
})();
