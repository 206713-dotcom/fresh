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

    host.innerHTML = `<div class="page fcx" style="${o.hue ? '--hue:' + o.hue : ''}">${o.crumbs || ''}
      <header class="page-head"><p class="kicker">${esc(o.kicker || 'Flashcards')}</p><h1>Flashcards</h1><p>Recall first, then reveal and rate your confidence. Cards you find hard come back sooner; cards you know come back later.</p></header>
      <section class="fcx-progress panel" aria-label="Your flashcard progress"></section>
      <details class="fcx-how"><summary>How this works</summary><ol><li>Say the answer in your head first.</li><li>${TOUCH ? 'Tap the card' : 'Click the card (or press Space)'} to flip it.</li><li>Rate it: Again brings it straight back; Hard, Good and Easy push the next review further away.</li></ol></details>
      <section class="fcx-study panel" aria-label="Study cards">
        <div class="fcx-row"><select class="pr-select" data-deck aria-label="Choose a deck">${deckOpts.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>${dirKey ? `<label class="fcx-dirlbl"><span>Show</span><select class="pr-select" data-dir aria-label="Which side of the card is shown first"><option value="term">Term first</option><option value="def">Definition first</option></select></label>` : ''}<span class="fcx-count"></span></div>
        <div class="fcx-stage"></div>
      </section>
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
    function stage() {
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
      if (e.target.closest('[data-back]')) { if (withBack) goBack(); return; }
      const go = e.target.closest('[data-go]'); if (go) { deck = go.dataset.go; $('[data-deck]').value = deck; at = 0; revealed = false; history.length = 0; progress(); stage(); $('.fcx-study').scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (e.target.closest('[data-flip]')) { revealed = !revealed; stage(); return; }
      if (e.target.closest('[data-next]')) { if (withBack) { const ds = deckCards(), c = ds[at % ds.length]; if (c) history.push({ at, cardId: c.id, graded: false }); } at++; revealed = false; stage(); return; }
      const r = e.target.closest('[data-rate]'); if (r) { const ds = deckCards(), c = ds[at % ds.length]; if (c) { const prev = rate(c, r.dataset.rate); if (withBack) history.push({ at, cardId: c.id, prev, graded: true }); if (inDeck(c, deck)) at++; } revealed = false; stage(); return; }  // a card that left the deck makes room for the next one
      const f = e.target.closest('[data-filter] button'); if (f) { filter = f.dataset.v; host.querySelectorAll('[data-filter] button').forEach(b => b.classList.toggle('is-on', b === f)); gallery(true); return; }
      if (e.target.closest('[data-more]')) { shown += 60; gallery(); return; }
      const t = e.target.closest('[data-tile]'); if (t) t.classList.toggle('is-flip');
    });
    host.addEventListener('change', e => {
      if (e.target.matches('[data-deck]')) { deck = e.target.value; at = 0; revealed = false; history.length = 0; progress(); stage(); return; }
      if (dirKey && e.target.matches('[data-dir]')) { dir = e.target.value === 'def' ? 'def' : 'term'; try { localStorage.setItem(dirKey, dir); } catch (err) { } revealed = false; stage(); }
    });
    let tm = 0; host.addEventListener('input', e => { if (e.target.matches('[data-q]')) { clearTimeout(tm); tm = setTimeout(() => { query = e.target.value.trim(); gallery(true); }, 200); } });
    const key = e => {
      if (!host.isConnected) { removeEventListener('keydown', key); return; }
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
      if (e.key === ' ' && (document.activeElement === document.body || document.activeElement.closest('.fcx-study'))) { e.preventDefault(); revealed = !revealed; stage(); }
      else if (revealed && ['1', '2', '3', '4'].includes(e.key)) { const b = host.querySelectorAll('[data-rate]')[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'ArrowLeft' && withBack) { e.preventDefault(); goBack(); }
      else if (e.key === 'Enter' && document.activeElement.matches('[data-tile]')) document.activeElement.classList.toggle('is-flip');
    };
    addEventListener('keydown', key);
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
