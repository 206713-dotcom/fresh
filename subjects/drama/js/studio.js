/* Fresh Drama: the practice extracts (#extracts, #extract/<n>[/<line>]) and the notebook (#notebook[/x1|x2|dv]).
   Extracts are read by js/extract.js. A student's notes are kept in dr.notes { extract: { line: text } }, the notebook in dr.book { page: { field: text } };
   both stay in this browser. The notebook's fields are saved by their id: add new ones, never reuse an old id for something else. */
(function (root) {
  'use strict';
  const BOOK = {
    x1: ['Extract 1', 'Section A · 30 marks', [
      ['play', 'Play, writer, period and genre', 'Only what helps you make choices.', 2], ['story', 'What happens, in five sentences', '', 5],
      ['who', 'Each character: what they want, their status, how it changes', 'Add line numbers.', 6], ['units', 'Where the mood changes', 'Line numbers and a title for each unit.', 5],
      ['voice', 'Voice: three moments for each main role', 'Line, choice, effect.', 5], ['body', 'Movement, face and space: three moments for each main role', 'Line, choice, effect.', 5],
      ['direct', 'If I directed it: my idea, the climax, the pace', '', 5], ['set', 'Set and props', 'What, where, what it shows.', 4], ['costume', 'One costume, in detail', 'Item, colour, fabric, condition, reason.', 4], ['ls', 'Light and sound for the key moment', '', 4]]],
    x2: ['Extract 2', 'Section B · 25 marks', [
      ['play', 'Play, writer, period and genre', 'Only what helps you make choices.', 2], ['concept', 'My concept, in one sentence', 'A long answer is built on this.', 2], ['who', 'Each character: what they want, their status, how it changes', 'Add line numbers.', 6],
      ['effects', 'Comedy, tension, awkwardness, status: where is each strongest?', 'Questions often name one of these.', 5], ['direct', 'Four moments I would direct in detail', 'Pace, space, voice, body.', 7],
      ['set', 'My set, and how it is used and changes', 'You could be asked for a labelled sketch: practise it on paper.', 5], ['costume', 'Costumes for two characters', '', 4], ['ls', 'Light and sound cues for four moments', '', 5]]],
    dv: ['My devised piece', 'Section C · 25 marks', [
      ['intro', 'Title, stimulus, intention, style, my role', 'Two sentences. Learn these.', 3], ['route', 'From the stimulus to the idea', 'Include an idea you rejected, and why.', 4], ['structure', 'Structure: the order of scenes and the climax', '', 4],
      ['roles', 'My character or characters', 'How I built the voice, the body and the relationships.', 4], ['tension', 'Pace, tension and contrast: our best moment', 'What we did, exactly.', 4], ['space', 'Physicality and use of space', '', 4], ['design', 'Set, props, costume, light, sound', 'What each one did for the audience.', 4],
      ['prob', 'Three problems and how we solved them', 'Problem, discovery, solution, evidence.', 7], ['mine', 'What I contributed', 'Begin with “I”.', 4], ['aud', 'How the audience reacted', 'What they did or said, at which moment.', 4], ['better', 'What worked best, what worked least, what I would change', '', 5]]],
  };
  // questions in the shapes Section C takes; "needs" names the notebook fields that feed the answer
  const ASK = [[10, 'Explain how your group developed the stimulus into a dramatic idea.', ['intro', 'route']], [10, 'Describe the challenges your group faced in creating tension and how you dealt with them.', ['tension', 'prob']], [10, 'Explain how you used space and physicality to tell your story.', ['space', 'roles']], [10, 'Explain how you created and developed your own role.', ['roles', 'mine']],
    [15, 'Evaluate how effectively the structure of your piece held the attention of the audience.', ['structure', 'aud', 'better']], [15, 'How successful was your piece in communicating its intended message or mood?', ['intro', 'aud', 'better']], [15, 'Evaluate how well pacing and contrast worked in your final performance.', ['tension', 'aud', 'better']], [15, 'How effective were the design elements in your devised piece?', ['design', 'aud', 'better']], [15, 'Evaluate the success of your own contribution to the devised piece.', ['mine', 'roles', 'aud', 'better']]];

  // one extract with its numbered lines. o: { from, to } only these lines; notes: line → html placed after the block
  const side = s => (s ? `<div class="xt-side">${s}</div>` : '');
  function text(X, h, o) {
    o = o || {}; const a = o.from || 1, b = o.to || X.n;
    const speech = s => h.esc(s).replace(/\[([^\]]*)\]/g, '<i>[$1]</i>');
    return `<div class="xt">${X.blocks.map(B => { const L = B.lines.filter(l => l[0] >= a && l[0] <= b); if (!L.length) return ''; let open = false;
      return `<div class="xt-b${B.dir ? ' is-dir' : ''}"><div class="xt-t">${B.who ? `<b class="xt-who">${h.esc(B.who)}</b>` : ''}${L.map(([n, t]) => { let s; if (B.dir) s = h.esc(t); else { s = (open ? '[' : '') + t; const cut = s.lastIndexOf('[') > s.lastIndexOf(']'); if (cut) s += ']'; s = speech(s); if (open) s = s.replace('<i>[', '<i>'); if (cut) s = s.replace(/\]<\/i>$/, '</i>'); open = cut; }
        return `<p class="xt-l" id="l${n}" data-n="${n}"><span class="xt-n">${n % 5 === 0 || n === 1 ? n : ''}</span><span>${s}</span></p>`; }).join('')}</div>${o.after ? side(o.after(L[0][0], L[L.length - 1][0])) : ''}</div>`; }).join('')}</div>`;
  }
  const front = (X, h) => `<p class="xt-place"><b>Setting.</b> ${h.esc(X.place)}</p><ul class="xt-cast">${X.who.map(w => `<li><b>${h.esc(w[0])}</b> ${h.esc(w[1])}</li>`).join('')}</ul>${X.note ? `<p class="xt-note">${h.esc(X.note)}</p>` : ''}`;

  function showList(h) {
    const card = (href, id, hue, t, p, foot) => `<a class="lcard panel" href="${href}" style="--hue:var(--${hue})">${h.pic(id)}<div class="lcard-in"><h3>${t}</h3><p>${p}</p>${foot ? `<div class="lcard-foot">${foot}</div>` : ''}</div></a>`;
    h.view.innerHTML = `${h.setHead('s1-2', { crumbs: [['#drama', 'Drama'], ['', 'Practice extracts']], kicker: 'Practise the method', h1: 'Two extracts to work on.', lead: '<p>Both were written for Fresh. In the real exam your extracts come from published plays, and your teacher will have them. Use these to learn how to read, mark up and stage a scene you have never seen.</p>' })}<div class="page">
      <div class="cards">${[1, 2].map(n => { const X = h.X[n]; return card('#extract/' + n, n === 1 ? 'x1-2' : 'x1-3', n === 1 ? 'de' : 'el', h.esc(X.title), `${h.esc(X.kind)}. ${h.esc(X.place)}`, `<span>${X.n} lines</span><span>${X.who.length} roles</span><span>${X.notes.length} notes</span>`); }).join('')}
      ${card('#rehearse', 'p3-2', 'pf', 'Rehearse a part', 'Choose a character in either scene. The other parts are read aloud and wait for your lines, so you can practise alone.')}
      ${card('#notebook/x1', 's2-1', 'sc', 'Your own extracts', 'Do the same with the real ones. The notebook has a page for each, with the headings the questions come from.')}</div></div>`;
  }

  function showExtract(h, n, line) {
    const X = h.X[n], all = () => h.store.get('dr.notes', {}), mine = () => all()[n] || {}; let by = 'all';
    h.view.innerHTML = `${h.setHead(n === 1 ? 'x1-2' : 'x1-3', { crumbs: [['#drama', 'Drama'], ['#extracts', 'Practice extracts'], ['', X.title]], kicker: `${h.esc(X.kind)} · written for Fresh`, h1: h.esc(X.title), lead: `<div class="set-row"><a class="btn small" href="#rehearse/${n}">Rehearse a part</a></div>` })}<div class="page xt-page">
      <div class="xt-bar"><span>Show notes</span>${[['all', 'All'], ['actor', 'Actor'], ['director', 'Director'], ['designer', 'Designer'], ['mine', 'Only mine'], ['none', 'Clean copy']].map(x => `<button type="button" class="chip" data-by="${x[0]}" aria-pressed="${x[0] === by}">${x[1]}</button>`).join('')}</div>
      <article class="sheet xt-sheet"><div class="xt-front">${front(X, h)}<p class="xt-hint">Tap a line to write your own note on it.</p></div><div id="xt"></div></article>
      <p class="report-row">${h.reportBtn(`Extract ${n}: ${X.title}`)}</p>
      <nav class="lect-nav" aria-label="Next"><a href="#extract/${n === 1 ? 2 : 1}"><small>The other extract</small><b>${h.esc(h.X[n === 1 ? 2 : 1].title)}</b></a><a href="#mocks"><small>Answer questions on it</small><b>Mock papers</b></a></nav></div>`;
    const draw = () => { const M = mine(); h.$('#xt').innerHTML = text(X, h, { after: (a, b) => (by === 'none' ? '' : X.notes.filter(t => t.a >= a && t.a <= b && (by === 'all' || by === t.by)).map(t => `<p class="xn xn-${t.by}"><b>${t.by}${t.b > t.a ? ` · lines ${t.a}–${t.b}` : ` · line ${t.a}`}</b>${h.esc(t.t)}</p>`).join('') + Object.keys(M).map(Number).filter(k => k >= a && k <= b).sort((p, q) => p - q).map(k => `<p class="xn xn-mine" data-n="${k}"><b>you · line ${k}</b>${h.esc(M[k])}</p>`).join('')) }); };
    draw();
    if (line) { const el = h.$('#l' + line); if (el) { el.classList.add('is-at'); setTimeout(() => el.scrollIntoView({ block: 'center' }), 0); } }
    const click = e => {
      const b = e.target.closest('[data-by]'); if (b) { by = b.dataset.by; h.$$('[data-by]', h.view).forEach(x => x.setAttribute('aria-pressed', String(x === b))); draw(); return; }
      if (e.target.closest('.xt-edit')) { const k = e.target.dataset.k; if (!k) return; const box = e.target.closest('.xt-edit'), id = box.dataset.n, A = all(), v = h.$('textarea', box).value.trim(); if (k === 'save') { A[n] = A[n] || {}; if (v) A[n][id] = v; else delete A[n][id]; h.store.set('dr.notes', A); } draw(); return; }
      const l = e.target.closest('.xt-l, .xn-mine'); if (!l || (root.getSelection && String(root.getSelection()))) return;
      const id = l.dataset.n, old = h.$('.xt-edit', h.view); if (old) old.remove(); const box = document.createElement('div'); box.className = 'xt-edit'; box.dataset.n = id;
      box.innerHTML = `<label for="xtNote">Your note on line ${id}</label><textarea id="xtNote" rows="2" placeholder="Choice, and what the audience understands">${h.esc(mine()[id] || '')}</textarea><div class="q-in"><button type="button" class="btn small" data-k="save">Save</button><button type="button" class="chip" data-k="no">Cancel</button></div>`;
      l.after(box); h.$('textarea', box).focus();
    };
    h.view.addEventListener('click', click); return () => h.view.removeEventListener('click', click);
  }

  function showBook(h, page) {
    if (!BOOK[page]) page = 'dv'; const [name, sec, F] = BOOK[page], get = () => h.store.get('dr.book', {}), val = () => get()[page] || {}; let q = null;
    h.view.innerHTML = `${h.setHead('s2-1', { crumbs: [['#drama', 'Drama'], ['', 'Notebook']], kicker: 'Saved in this browser only', h1: 'Notebook', lead: '<p>You cannot take notes into the exam. Writing them here, then answering without them, is how they get into your head.</p>' })}<div class="page">
      <nav class="nb-tabs" aria-label="Pages">${Object.entries(BOOK).map(([k, b]) => `<a class="chip${k === page ? ' is-on' : ''}" href="#notebook/${k}">${b[0]}</a>`).join('')}</nav>
      <div class="nb"><section class="sheet nb-form"><header><h2>${name}</h2><p>${sec} · <span id="nbN"></span></p></header>${F.map(([id, l, hint, r]) => `<div class="nb-f"><label for="nb-${id}">${l}</label>${hint ? `<small>${hint}</small>` : ''}<textarea id="nb-${id}" data-f="${id}" rows="${r}">${h.esc(val()[id] || '')}</textarea></div>`).join('')}
        <div class="q-in"><button type="button" class="btn small" data-nb="copy">Copy this page</button><button type="button" class="chip" data-nb="print">Print</button></div></section>
      <aside class="nb-side">${page === 'dv' ? '<div class="panel nb-q"><p class="kicker">Section C question</p><div id="nbQ"></div><button type="button" class="chip" data-nb="ask">Another question</button></div>' : `<div class="panel nb-q"><p class="kicker">How to use it</p><p>Fill in one box after each practical lesson. Then hide the page and see how many <b>line numbers</b> you can remember.</p><a class="chip" href="#x1-${page === 'x1' ? 2 : 3}">How this section is marked</a></div>`}</aside></div></div>`;
    const count = () => { const v = val(), n = F.filter(f => (v[f[0]] || '').trim()).length; h.$('#nbN').textContent = `${n} of ${F.length} filled in`; };
    const ask = () => { const pool = ASK.filter(a => a !== q); q = pool[Math.random() * pool.length | 0]; const v = val(), miss = q[2].filter(k => !(v[k] || '').trim());
      h.$('#nbQ').innerHTML = `<p class="nb-qt">${q[1]} <b>[${q[0]}]</b></p><p class="nb-need">${miss.length ? `Fill in first: ${miss.map(k => `<button type="button" class="nb-go" data-go="${k}">${F.find(f => f[0] === k)[1]}</button>`).join('')}` : `Your notes have what this needs. Close them, and take ${q[0] === 10 ? '17' : '25'} minutes on paper.`}</p>`; };
    count(); if (page === 'dv') ask();
    let t = 0; const save = () => { clearTimeout(t); const b = get(), o = {}; h.$$('[data-f]', h.view).forEach(x => { if (x.value.trim()) o[x.dataset.f] = x.value; }); b[page] = o; h.store.set('dr.book', b); if (h.$('#nbN')) count(); };
    const input = e => { if (e.target.dataset.f) { clearTimeout(t); t = setTimeout(save, 300); } };
    const click = e => { const go = e.target.closest('[data-go]'); if (go) { const x = h.$('#nb-' + go.dataset.go); x.scrollIntoView({ block: 'center' }); x.focus(); return; } const b = e.target.closest('[data-nb]'); if (!b) return; const k = b.dataset.nb; save();
      if (k === 'ask') ask(); if (k === 'print') root.print();
      if (k === 'copy') { const v = val(), s = `${name}\n\n` + F.map(f => `${f[1]}\n${v[f[0]] || '-'}`).join('\n\n'), ok = () => { b.textContent = 'Copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(s).then(ok, () => { b.textContent = 'Could not copy'; }); } };
    h.view.addEventListener('input', input); h.view.addEventListener('click', click); root.addEventListener('pagehide', save);
    return () => { if (h.$('[data-f]', h.view)) save(); clearTimeout(t); h.view.removeEventListener('input', input); h.view.removeEventListener('click', click); root.removeEventListener('pagehide', save); };
  }

  function show(h, hash) {
    const p = hash.split('/'); if (p[0] === 'extracts') return showList(h); if (p[0] === 'extract') return h.X[p[1]] ? showExtract(h, +p[1], +p[2] || 0) : showList(h);
    return showBook(h, p[1] || 'dv');
  }
  root.DramaStudio = { show, text, front };
})(window);
