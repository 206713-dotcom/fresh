/* Fresh flashcards: the Fresh Biology way of revising cards (recall, flip, rate Again / Hard / Good / Easy, and
   the card comes back when it is due), plus a gallery of every card that shows your progress at a glance.
   Shared by EcBiz Economics and EcBiz Business. FreshCards.mount(host, options) fills one page. */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DAY = 86400000;
  // the same spacing rules as Fresh Biology (subjects/biology/src/state.js)
  function schedule(prev, rating, now = Date.now()) {
    const old = Math.max(1, (prev && prev.days) || 1);
    const days = rating === 'Again' ? 0 : Math.min(180, Math.max(rating === 'Hard' ? 1 : rating === 'Good' ? 2 : 4, Math.round(old * ({ Hard: 1.2, Good: 2, Easy: 3 }[rating] || 1))));
    return { days, due: now + (days ? days * DAY : 600000), rating, repetitions: ((prev && prev.repetitions) || 0) + 1, last: now };
  }
  // a card is mastered once its last rating was Good or Easy and it will not be due again for at least 4 days
  const status = r => !r ? 'new' : (r.rating === 'Good' || r.rating === 'Easy') && r.days >= 4 ? 'mastered' : 'learning';
  const isDue = r => !!r && r.due <= Date.now();
  const LABEL = { new: 'New', learning: 'Learning', mastered: 'Mastered' };
  function when(r) {
    if (!r) return 'Not studied yet';
    const d = r.due - Date.now();
    if (d <= 0) return 'Due now';
    if (d < DAY) return 'Due in ' + Math.max(1, Math.round(d / 3600000)) + ' h';
    const n = Math.round(d / DAY); return 'Due in ' + n + ' day' + (n === 1 ? '' : 's');
  }

  const TOUCH = typeof matchMedia === 'function' && matchMedia('(hover: none) and (pointer: coarse)').matches;
  function mount(host, o) {
    // o.load / o.save let a subject keep its ratings in its own saved state (Biology keeps them in fresh-biology-v1)
    /* A truthy JSON primitive ("hello", 5, true) is not an object: writing a
       rating to it throws in strict mode. Only accept a plain record. */
    const get = o.load || (() => { try { const v = JSON.parse(localStorage.getItem(o.storeKey) || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } });
    const put = o.save || (v => { try { localStorage.setItem(o.storeKey, JSON.stringify(v)); } catch (e) { } });
    let R = get(), deck = o.startDeck || 'all', at = 0, revealed = false, filter = 'all', query = '', shown = 60;
    // Business opts in to going back (undoing the grade written when moving on) and to choosing which side shows first
    const withBack = !!o.back, dirKey = o.dirKey || '';
    const history = [];
    let dir = 'term';
    if (dirKey) { try { if (localStorage.getItem(dirKey) === 'def') dir = 'def'; } catch (e) { } }
    const cards = o.cards, byId = new Map(cards.map(c => [c.id, c]));
    const inDeck = (c, d) => d === 'all' ? true : d === 'due' ? isDue(R[c.id]) : d === 'new' ? !R[c.id] : d === 'learning' ? status(R[c.id]) === 'learning' : c.deck === d;
    const deckCards = () => { const list = cards.filter(c => inDeck(c, deck)); return deck === 'due' ? list.sort((a, b) => R[a.id].due - R[b.id].due) : list; };
    const deckOpts = [['all', 'All cards'], ['due', 'Due today'], ['new', 'New cards'], ['learning', 'Still learning'], ...o.decks.map(d => [d.key, d.label])];

    const SESS = !!o.session;   // Biology opts in to study sessions: a real card that flips and swipes, a run of cards with an end
    const studyHtml = `<section class="fcx-study panel${SESS ? ' fcs-on' : ''}" aria-label="Study cards">
        <div class="fcx-row"><select class="pr-select" data-deck aria-label="Choose a deck">${deckOpts.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>${dirKey ? `<label class="fcx-dirlbl"><span>Show</span><select class="pr-select" data-dir aria-label="Which side of the card is shown first"><option value="term">${SESS ? 'Front first' : 'Term first'}</option><option value="def">${SESS ? 'Back first' : 'Definition first'}</option></select></label>` : ''}${SESS ? `<label class="fcx-dirlbl"><span>Cards</span><select class="pr-select" data-size aria-label="Cards in a session">${[10, 20, 30, 50].map(n => `<option value="${n}">${n}</option>`).join('')}<option value="0">All</option></select></label><button type="button" class="chip fcs-shuf" data-shuf aria-pressed="false">Shuffle</button>` : ''}<span class="fcx-count"></span></div>
        <div class="fcx-stage"></div>
      </section>`;
    host.innerHTML = `<div class="page fcx" style="${o.hue ? '--hue:' + o.hue : ''}">${o.crumbs || ''}
      <header class="page-head${o.art ? ' has-qa' : ''}">${o.art || ''}<p class="kicker">${esc(o.kicker || 'Flashcards')}</p><h1>Flashcards</h1><p>${SESS ? 'Say the answer before you flip. Then be honest about how it went: cards you miss come back in this session and sooner next time; cards you know wait longer.' : 'Recall first, then reveal and rate your confidence. Cards you find hard come back sooner; cards you know come back later.'}</p></header>
      ${SESS ? studyHtml : ''}
      <section class="fcx-progress panel" aria-label="Your flashcard progress"></section>
      ${SESS ? '' : `<details class="fcx-how"><summary>How this works</summary><ol><li>Say the answer in your head first.</li><li>${TOUCH ? 'Tap the card' : 'Click the card (or press Space)'} to flip it.</li><li>Rate it: Again brings it straight back; Hard, Good and Easy push the next review further away.</li></ol></details>${studyHtml}`}
      <section class="fcx-gallery" aria-label="All cards">
        <header><h2>All cards</h2><div class="fcx-row"><span class="seg" data-filter>${[['all', 'All'], ['new', 'New'], ['learning', 'Learning'], ['mastered', 'Mastered'], ['due', 'Due']].map(([v, t]) => `<button type="button" data-v="${v}" class="${v === 'all' ? 'is-on' : ''}">${t}</button>`).join('')}</span><input type="search" data-q placeholder="Search cards" aria-label="Search cards"></div></header>
        <div class="fcx-grid"></div><div class="hm-row"><button type="button" class="chip" data-more hidden>Show more cards</button></div>
      </section></div>`;
    const $ = s => host.querySelector(s);
    $('[data-deck]').value = deck;
    if (dirKey) $('[data-dir]').value = dir;

    function progress() {
      const n = { new: 0, learning: 0, mastered: 0 }; let due = 0; cards.forEach(c => { n[status(R[c.id])]++; if (isDue(R[c.id])) due++; });
      const pct = Math.round(n.mastered / Math.max(1, cards.length) * 100), seen = Math.round((n.mastered + n.learning) / Math.max(1, cards.length) * 100);
      $('.fcx-progress').innerHTML = `<div class="fcx-sum"><div class="ring" style="--p:${pct}"><b>${pct}%</b><span>mastered</span></div>
          <div class="fcx-stats"><div><b>${n.mastered.toLocaleString('en-GB')}</b><span><i class="dot mastered"></i>Mastered</span></div><div><b>${n.learning.toLocaleString('en-GB')}</b><span><i class="dot learning"></i>Learning</span></div><div><b>${n.new.toLocaleString('en-GB')}</b><span><i class="dot new"></i>New</span></div><div><b>${due.toLocaleString('en-GB')}</b><span><i class="dot due"></i>Due now</span></div></div>
          <p class="fcx-note">${seen}% of all ${cards.length.toLocaleString('en-GB')} cards studied at least once.${due ? ` <button type="button" class="chip" data-go="due">Review ${due} due</button>` : n.new ? ` <button type="button" class="chip" data-go="new">Start new cards</button>` : ''}</p></div>
        <div class="fcx-decks">${o.decks.map(d => { const cs = cards.filter(c => c.deck === d.key), m = cs.filter(c => status(R[c.id]) === 'mastered').length, l = cs.filter(c => status(R[c.id]) === 'learning').length, dd = cs.filter(c => isDue(R[c.id])).length, t = Math.max(1, cs.length);
          return `<button type="button" class="fcx-deck${deck === d.key ? ' is-on' : ''}" data-go="${esc(d.key)}" style="${d.hue ? '--hue:' + d.hue : ''}"><span class="fcx-dn"><b>${esc(d.short || d.label)}</b><small>${esc(d.label)}</small></span><span class="fcx-bar"><i class="m" style="width:${m / t * 100}%"></i><i class="l" style="width:${l / t * 100}%"></i></span><span class="fcx-dc">${m}/${cs.length}${dd ? ` · <em>${dd} due</em>` : ''}</span></button>`; }).join('')}</div>`;
    }
    /* ---------- study sessions (o.session) ---------- */
    const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sizeKey = o.sizeKey || '', shufKey = o.shufKey || '';
    let size = 20, shuf = false, sess = null;
    try { const raw = sizeKey ? localStorage.getItem(sizeKey) : null; if (raw !== null && [0, 10, 20, 30, 50].includes(+raw)) size = +raw; shuf = !!shufKey && localStorage.getItem(shufKey) === '1'; } catch (e) { }
    const mix = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [b[i], b[j]] = [b[j], b[i]]; } return b; };
    // due cards first (most overdue first), then new ones, then ones still being learnt, then the rest
    function newSession(only) {
      const ds = only ? only.map(id => byId.get(id)).filter(Boolean) : deckCards();
      const due = ds.filter(c => isDue(R[c.id])).sort((a, b) => R[a.id].due - R[b.id].due), fresh = ds.filter(c => !R[c.id]), learn = ds.filter(c => R[c.id] && !isDue(R[c.id]) && status(R[c.id]) === 'learning'), rest = ds.filter(c => R[c.id] && !isDue(R[c.id]) && status(R[c.id]) === 'mastered');
      let order = only ? ds : [...due, ...(shuf ? mix(fresh) : fresh), ...learn, ...rest];
      if (shuf && only) order = mix(order);
      if (size && !only) order = order.slice(0, size);
      sess = { queue: order.map(c => c.id), i: 0, seen: {}, last: {}, missed: [], hist: [], total: order.length };
      revealed = false;
    }
    const span = d => !d ? '10 min' : d < 30 ? d + (d === 1 ? ' day' : ' days') : Math.round(d / 30) + ' mo';
    function sessStage() {
      if (!sess) newSession();
      const st = $('.fcx-stage'), ds = deckCards(), due = cards.filter(c => isDue(R[c.id])).length;
      $('.fcx-count').textContent = `${ds.length.toLocaleString('en-GB')} in this deck · ${due} due`;
      if (!sess.queue.length) { st.innerHTML = `<div class="fcx-empty"><b>${deck === 'due' ? 'Nothing is due right now.' : 'No cards here.'}</b><p>${deck === 'due' ? 'Cards come back here when it is time to review them. Try new cards instead.' : 'Choose another deck.'}</p>${deck === 'due' ? '<button type="button" class="chip" data-go="new">New cards</button>' : ''}</div>`; return; }
      if (sess.i >= sess.queue.length) return sessEnd();
      const c = byId.get(sess.queue[sess.i]), r = R[c.id], stt = status(r), done = sess.i;
      const total = sess.queue.length;
      const front = dir === 'def' ? c.back : c.front, back = dir === 'def' ? c.front : c.back;
      const know = Object.values(sess.last).filter(x => x === 'Good' || x === 'Easy').length, miss = sess.missed.length;
      const long = s => String(s).length > 150 ? 'is-long' : String(s).length > 70 ? 'is-mid' : '';
      st.innerHTML = `<div class="fcs">
        <div class="fcs-top"><span class="fcs-pos">${done + 1} / ${total}</span><div class="fcs-bar" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${done / Math.max(1, total) * 100}%"></i></div><span class="fcs-tl"><b class="m" title="Still learning">${miss}</b><b class="k" title="Know it">${know}</b></span></div>
        <div class="fcs-deck"><div class="fcs-card" data-card tabindex="0" role="button" aria-label="${revealed ? 'Answer side. Press Space to flip back' : 'Question side. Press Space to see the answer'}">
          <div class="fcs-inner${revealed ? ' is-flipped' : ''}">
            <div class="fcs-face fcs-front"><span class="fcs-tag"><i class="dot ${stt}"></i>${esc(c.where || LABEL[stt])}</span><p class="${long(front)}">${esc(front)}</p><small>${TOUCH ? 'Tap to flip' : 'Click or press Space to flip'}</small></div>
            <div class="fcs-face fcs-back" aria-hidden="${revealed ? 'false' : 'true'}"><span class="fcs-tag">Answer</span><p class="${long(back)}">${esc(back)}</p>${c.link ? `<a class="fcs-link" href="${esc(c.link)}">Open the lesson</a>` : ''}</div>
          </div><span class="fcs-stamp k" aria-hidden="true">Know it</span><span class="fcs-stamp m" aria-hidden="true">Still learning</span></div></div>
        <div class="fcs-act" aria-live="polite"></div>
        <p class="fcs-keys">${TOUCH ? 'Swipe right if you knew it, left if not.' : '<kbd>Space</kbd> flip · <kbd>1</kbd>–<kbd>4</kbd> rate · <kbd>→</kbd> knew it · <kbd>←</kbd> still learning · <kbd>Z</kbd> undo'}</p></div>`;
      sessActs(c);
      swipe($('[data-card]'));
    }
    function sessActs(c) {
      const el = $('.fcs-act'); if (!el) return; const r = R[c.id];
      const undo = `<button type="button" class="fcs-undo" data-undo${sess.hist.length ? '' : ' disabled'} aria-label="Undo the last card" title="Undo (Z)">↶</button>`;
      el.innerHTML = revealed ? `${undo}<div class="fcs-rates">${['Again', 'Hard', 'Good', 'Easy'].map((x, i) => `<button type="button" class="fcx-r ${x.toLowerCase()}" data-srate="${x}" title="Key ${i + 1}"><b>${x}</b><small>${span(schedule(r, x).days)}</small></button>`).join('')}</div>`
        : `${undo}<button type="button" class="btn fcs-show" data-sflip>Show answer${TOUCH ? '' : ' <kbd>Space</kbd>'}</button>`;
    }
    function flip() {
      const inner = $('.fcs-inner'); if (!inner) return; revealed = !revealed;
      inner.classList.toggle('is-flipped', revealed); const back = $('.fcs-back'); if (back) back.setAttribute('aria-hidden', revealed ? 'false' : 'true');
      const card = $('[data-card]'); if (card) card.setAttribute('aria-label', revealed ? 'Answer side. Press Space to flip back' : 'Question side. Press Space to see the answer');
      sessActs(byId.get(sess.queue[sess.i]));
    }
    function sRate(rating) {
      if (!sess || sess.i >= sess.queue.length) return;
      const c = byId.get(sess.queue[sess.i]);
      sess.hist.push({ queue: sess.queue.slice(), i: sess.i, last: Object.assign({}, sess.last), missed: sess.missed.slice(), seen: Object.assign({}, sess.seen), prev: R[c.id] ? Object.assign({}, R[c.id]) : undefined, id: c.id });
      rate(c, rating);
      sess.last[c.id] = rating; sess.seen[c.id] = (sess.seen[c.id] || 0) + 1;
      if ((rating === 'Again' || rating === 'Hard') && !sess.missed.includes(c.id)) sess.missed.push(c.id);
      // a missed card comes back a few cards later in this session (at most three times)
      if (rating === 'Again' && sess.seen[c.id] < 3) sess.queue.splice(Math.min(sess.queue.length, sess.i + 4), 0, c.id);
      const card = $('[data-card]'), next = () => { sess.i++; revealed = false; sessStage(); const nc = $('[data-card]'); if (nc && host.contains(document.activeElement)) nc.focus({ preventScroll: true }); };
      if (card && !RM) { card.classList.add(rating === 'Again' || rating === 'Hard' ? 'fly-l' : 'fly-r'); setTimeout(next, 230); } else next();
    }
    function sUndo() {
      if (!sess || !sess.hist.length) return; const h = sess.hist.pop();
      R = get(); if (h.prev === undefined) delete R[h.id]; else R[h.id] = h.prev; put(R);
      Object.assign(sess, { queue: h.queue, i: h.i, last: h.last, missed: h.missed, seen: h.seen }); revealed = false; progress(); gallery(); sessStage();
    }
    function sessEnd() {
      const ids = Object.keys(sess.last), know = ids.filter(id => !sess.missed.includes(id)).length, miss = sess.missed.length, pct = Math.round(know / Math.max(1, ids.length) * 100);
      const left = deckCards().filter(c => !sess.queue.includes(c.id) && (isDue(R[c.id]) || !R[c.id])).length;
      $('.fcx-stage').innerHTML = `<div class="fcs-end"><div class="ring" style="--p:${pct}"><b>${pct}%</b><span>first go</span></div><div class="fcs-endtx"><h3>Session done</h3><p>${know} known first time${miss ? ` · ${miss} still learning` : ''}. ${miss ? 'The ones you missed come back sooner.' : 'Nothing missed.'}</p>
        <div class="fcs-endrow">${miss ? `<button type="button" class="btn small" data-redo>Go over the ${miss} I missed</button>` : ''}${left ? `<button type="button" class="btn small${miss ? ' ghost' : ''}" data-more-sess>Next ${size ? Math.min(size, left) : left} cards</button>` : ''}<button type="button" class="chip" data-undo>Undo the last card</button></div>
        ${miss ? `<ul class="fcs-missed">${sess.missed.map(id => { const c = byId.get(id); return c ? `<li><b>${esc(c.front)}</b><span>${esc(c.back)}</span></li>` : ''; }).join('')}</ul>` : ''}</div></div>`;
      const b = $('[data-redo]') || $('[data-more-sess]'); if (b) b.focus({ preventScroll: true });
    }
    // drag the card: right means you knew it (Good), left means you did not (Again); a short tap flips it
    function swipe(card) {
      if (!card) return; let x0 = 0, y0 = 0, dx = 0, on = false, moved = false, id = null;
      card.addEventListener('pointerdown', e => { if (e.button > 0 || e.target.closest('a')) return; on = true; moved = false; x0 = e.clientX; y0 = e.clientY; dx = 0; id = e.pointerId; });
      card.addEventListener('pointermove', e => {
        if (!on || e.pointerId !== id) return; dx = e.clientX - x0; const dy = e.clientY - y0;
        if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { moved = true; try { card.setPointerCapture(id); } catch (er) { } card.classList.add('is-drag'); }
        if (!moved) return; e.preventDefault();
        card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; card.style.setProperty('--k', Math.max(0, Math.min(1, dx / 110))); card.style.setProperty('--m', Math.max(0, Math.min(1, -dx / 110)));
      });
      const end = e => {
        if (!on) return; on = false; card.classList.remove('is-drag');
        if (moved && Math.abs(dx) > 100) { sRate(dx > 0 ? 'Good' : 'Again'); return; }
        card.style.transform = ''; card.style.removeProperty('--k'); card.style.removeProperty('--m');
        if (!moved && e.type === 'pointerup') flip();
      };
      card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
      card.style.touchAction = 'pan-y';
    }
    function stage() {
      if (SESS) return sessStage();
      const ds = deckCards(), due = cards.filter(c => isDue(R[c.id])).length;
      $('.fcx-count').textContent = `${ds.length.toLocaleString('en-GB')} cards · ${due} due`;
      if (!ds.length) { $('.fcx-stage').innerHTML = `<div class="fcx-empty"><b>${deck === 'due' ? 'Nothing is due right now.' : 'No cards here.'}</b><p>${deck === 'due' ? 'Cards come back here when it is time to review them. Try new cards instead.' : 'Choose another deck.'}</p></div>`; return; }
      const c = ds[at % ds.length], r = R[c.id], st = status(r);
      const front = dir === 'def' ? c.back : c.front, back = dir === 'def' ? c.front : c.back;
      $('.fcx-stage').innerHTML = `<button type="button" class="fcx-big${revealed ? ' is-back' : ''}" data-flip aria-label="${revealed ? 'Answer' : 'Question'}: flip the card"><small>${revealed ? 'ANSWER' : 'QUESTION'} · ${(at % ds.length) + 1} / ${ds.length}</small><p>${esc(revealed ? back : front)}</p><span class="fcx-meta"><i class="dot ${st}"></i>${LABEL[st]} · ${esc(when(r))}${c.where ? ' · ' + esc(c.where) : ''}</span><small class="fcx-hint">${TOUCH ? 'Tap the card to flip it' : 'Click or press Space to flip'}</small></button>
        <div class="fcx-rate">${withBack ? `<button type="button" class="fcx-r back" data-back${history.length ? '' : ' disabled'}>Back</button>` : ''}${revealed ? ['Again', 'Hard', 'Good', 'Easy'].map((x, i) => `<button type="button" class="fcx-r ${x.toLowerCase()}" data-rate="${x}" title="Key ${i + 1}">${x}</button>`).join('') : ''}<button type="button" class="chip" data-next>Next card</button>${c.link ? `<a class="chip" href="${esc(c.link)}">Open the lesson</a>` : ''}</div>`;
    }
    function gallery(reset) {
      if (reset) shown = 60;
      const q = query.toLowerCase(), list = cards.filter(c => (filter === 'all' || (filter === 'due' ? isDue(R[c.id]) : status(R[c.id]) === filter)) && (!q || (c.front + ' ' + c.back).toLowerCase().includes(q)));
      $('.fcx-grid').innerHTML = list.length ? list.slice(0, shown).map(c => { const r = R[c.id], st = status(r); return `<div class="fcx-tile ${st}" data-tile="${esc(c.id)}" tabindex="0" role="button" aria-label="${esc(c.front)}: ${LABEL[st]}"><span class="fcx-tag"><i class="dot ${st}"></i>${LABEL[st]}${isDue(r) ? ' · due' : ''}</span><b>${esc(c.front)}</b><span class="fcx-back">${esc(c.back)}</span><small>${esc(c.where || '')}</small></div>`; }).join('') : '<p class="def-wait">No cards match.</p>';
      $('[data-more]').hidden = list.length <= shown;
    }
    function rate(c, rating) {
      const before = status(R[c.id]); R = get();
      const prev = R[c.id] && typeof R[c.id] === 'object' ? Object.assign({}, R[c.id]) : undefined;
      R[c.id] = schedule(R[c.id], rating); put(R);
      if ((rating === 'Good' || rating === 'Easy') && o.onRecall) o.onRecall(c, before);
      progress(); gallery();
      return prev;
    }
    // undo the grade written when the student moved on, then show that card again, unflipped
    function goBack() {
      if (!history.length) return;
      const step = history.pop();
      if (step.graded) {
        R = get();
        if (step.prev === undefined) delete R[step.cardId]; else R[step.cardId] = step.prev;
        put(R); progress(); gallery();
      }
      at = step.at; revealed = false; stage();
    }
    host.addEventListener('click', e => {
      if (SESS) {
        if (e.target.closest('[data-sflip]')) { flip(); return; }
        const sr = e.target.closest('[data-srate]'); if (sr) { sRate(sr.dataset.srate); return; }
        if (e.target.closest('[data-undo]')) { sUndo(); return; }
        if (e.target.closest('[data-redo]')) { newSession(sess.missed.slice()); sessStage(); return; }
        if (e.target.closest('[data-more-sess]')) { newSession(); sessStage(); return; }
        const sh = e.target.closest('[data-shuf]'); if (sh) { shuf = !shuf; sh.setAttribute('aria-pressed', String(shuf)); try { if (shufKey) localStorage.setItem(shufKey, shuf ? '1' : '0'); } catch (er) { } newSession(); sessStage(); return; }
        if (e.target.closest('[data-card]')) return;   // the card flips on pointerup (so a drag does not flip it)
      }
      if (e.target.closest('[data-back]')) { if (withBack) goBack(); return; }
      const go = e.target.closest('[data-go]'); if (go) { deck = go.dataset.go; sess = null; $('[data-deck]').value = deck; at = 0; revealed = false; history.length = 0; progress(); stage(); $('.fcx-study').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (e.target.closest('[data-flip]')) { revealed = !revealed; stage(); return; }
      if (e.target.closest('[data-next]')) { if (withBack) { const ds = deckCards(), c = ds[at % ds.length]; if (c) history.push({ at, cardId: c.id, graded: false }); } at++; revealed = false; stage(); return; }
      const r = e.target.closest('[data-rate]'); if (r) { const ds = deckCards(), c = ds[at % ds.length]; if (c) { const prev = rate(c, r.dataset.rate); if (withBack) history.push({ at, cardId: c.id, prev, graded: true }); if (inDeck(c, deck)) at++; } revealed = false; stage(); return; }  // a card that left the deck makes room for the next one
      const f = e.target.closest('[data-filter] button'); if (f) { filter = f.dataset.v; host.querySelectorAll('[data-filter] button').forEach(b => b.classList.toggle('is-on', b === f)); gallery(true); return; }
      if (e.target.closest('[data-more]')) { shown += 60; gallery(); return; }
      const t = e.target.closest('[data-tile]'); if (t) t.classList.toggle('is-flip');
    });
    host.addEventListener('change', e => {
      if (SESS && e.target.matches('[data-size]')) { size = +e.target.value || 0; try { if (sizeKey) localStorage.setItem(sizeKey, String(size)); } catch (er) { } newSession(); sessStage(); return; }
      if (e.target.matches('[data-deck]')) { deck = e.target.value; sess = null; at = 0; revealed = false; history.length = 0; progress(); stage(); return; }
      if (dirKey && e.target.matches('[data-dir]')) { dir = e.target.value === 'def' ? 'def' : 'term'; try { localStorage.setItem(dirKey, dir); } catch (err) { } revealed = false; stage(); }
    });
    let tm = 0; host.addEventListener('input', e => { if (e.target.matches('[data-q]')) { clearTimeout(tm); tm = setTimeout(() => { query = e.target.value.trim(); gallery(true); }, 200); } });
    const key = e => {
      if (!host.isConnected) { removeEventListener('keydown', key); return; }
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
      if (SESS) {
        const inStudy = document.activeElement === document.body || !!document.activeElement.closest('.fcx-study');
        if (!inStudy || e.ctrlKey || e.metaKey || e.altKey || !$('[data-card]')) { if (inStudy && (e.key === 'z' || e.key === 'Z') && sess && sess.hist.length && !e.ctrlKey && !e.metaKey) sUndo(); return; }
        if ((e.key === ' ' || e.key === 'Enter') && !document.activeElement.closest('button:not([data-card]), a')) { e.preventDefault(); flip(); }
        else if (revealed && ['1', '2', '3', '4'].includes(e.key)) sRate(['Again', 'Hard', 'Good', 'Easy'][+e.key - 1]);
        else if (e.key === 'ArrowRight') { e.preventDefault(); sRate('Good'); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); sRate('Again'); }
        else if (e.key === 'z' || e.key === 'Z') sUndo();
        return;
      }
      if (e.key === ' ' && (document.activeElement === document.body || document.activeElement.closest('.fcx-study'))) { e.preventDefault(); revealed = !revealed; stage(); }
      else if (revealed && ['1', '2', '3', '4'].includes(e.key)) { const b = host.querySelectorAll('[data-rate]')[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'ArrowLeft' && withBack) { e.preventDefault(); goBack(); }
      else if (e.key === 'Enter' && document.activeElement.matches('[data-tile]')) document.activeElement.classList.toggle('is-flip');
    };
    addEventListener('keydown', key);
    if (SESS) { $('[data-size]').value = String(size); $('[data-shuf]').setAttribute('aria-pressed', String(shuf)); }
    progress(); stage(); gallery(true);
    return () => removeEventListener('keydown', key);
  }
  // progress figures for other pages (a record or dashboard)
  function summary(storeKey, ids) {
    let R = {}; try { const v = typeof storeKey === 'function' ? storeKey() : JSON.parse(localStorage.getItem(storeKey) || '{}'); R = v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { }
    const n = { new: 0, learning: 0, mastered: 0, due: 0 }; ids.forEach(id => { n[status(R[id])]++; if (isDue(R[id])) n.due++; }); return n;
  }
  const cardId = s => { let h = 5381; for (const ch of String(s)) h = ((h << 5) + h + ch.charCodeAt(0)) >>> 0; return 'c' + h.toString(36); };
  window.FreshCards = { mount, summary, schedule, cardId };
})();
