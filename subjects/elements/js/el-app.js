/* Elements — the app: the opening, the stage behind every page, the home page, the three Books and each
   proposition's page (Watch · Read · Practise). Routes: #home, #book/<b>, #t/<id>[/<tab>]. */
(function () {
  const EL = window.EL, $ = EL.$, $$ = EL.$$, esc = EL.esc;
  const LECTURES = (EL.lectureIds = ['ig-quadratic', 'ma-diff1', 'fm-complex1']);
  const LEN = { 'ig-quadratic': 18, 'ma-diff1': 17, 'fm-complex1': 17 };
  const V = '2';

  /* written exercises for the topics a generator cannot mark (proofs and constructions) */
  EL.written = {
    'ma-proof': [
      { q: 'Prove that the sum of any three consecutive integers is a multiple of 3.', a: 'Let the integers be $n, n + 1, n + 2$. Their sum is $3n + 3 = 3(n + 1)$, which is a multiple of 3 because $n + 1$ is an integer. ∎' },
      { q: 'Prove by contradiction that $\\sqrt 2$ is irrational.', a: 'Assume $\\sqrt2 = \\frac pq$ in lowest terms. Then $p^2 = 2q^2$, so $p^2$ is even, so $p$ is even: $p = 2k$. Then $4k^2 = 2q^2$, so $q^2 = 2k^2$ and $q$ is even. Both even contradicts lowest terms, so $\\sqrt 2$ is irrational. ∎' },
      { q: 'Disprove: "$n^2 + n + 41$ is prime for every positive integer $n$."', a: 'Counter-example: $n = 40$ gives $40^2 + 40 + 41 = 40(41) + 41 = 41^2$, which is not prime. One counter-example is enough.' },
      { q: 'Prove that the square of any odd number is one more than a multiple of 8.', a: '$(2n + 1)^2 = 4n^2 + 4n + 1 = 4n(n + 1) + 1$. One of $n, n + 1$ is even, so $n(n + 1) = 2m$ and the square is $8m + 1$. ∎' }
    ],
    'fm-proof': [
      { q: 'Prove by induction that $\\displaystyle\\sum_{r=1}^{n} r = \\tfrac12 n(n + 1)$.', a: 'Basis: $n = 1$: $1 = \\frac12(1)(2)$. Assume true for $n = k$. Then $\\sum_{r=1}^{k+1} r = \\frac12 k(k + 1) + (k + 1) = \\frac12(k + 1)(k + 2)$, the formula with $n = k + 1$. True for $n = 1$, and true for $k$ implies true for $k + 1$, so true for all $n \\in \\mathbb Z^+$. ∎' },
      { q: 'Prove by induction that $6^n - 1$ is divisible by 5 for all $n \\in \\mathbb Z^+$.', a: 'Basis: $6 - 1 = 5$. Assume $6^k - 1 = 5m$. Then $6^{k+1} - 1 = 6 \\cdot 6^k - 1 = 6(5m + 1) - 1 = 30m + 5 = 5(6m + 1)$. So true for all $n$ by induction. ∎' },
      { q: 'Prove by induction that $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}^n = \\begin{pmatrix} 1 & n \\\\ 0 & 1 \\end{pmatrix}$.', a: 'Basis: $n = 1$ is the matrix itself. Assume true for $k$; multiply by the matrix once more: $\\begin{pmatrix} 1 & k \\\\ 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & k + 1 \\\\ 0 & 1 \\end{pmatrix}$. True for all $n$. ∎' }
    ],
    'ig-construct': [
      { q: 'Using a ruler and compasses only, construct the perpendicular bisector of a line $AB$ of length 8 cm. Describe each step.', a: 'Open the compasses to more than half of $AB$ (say 5 cm). Draw arcs above and below $AB$ from $A$, then from $B$ with the same radius. Join the two crossing points with a straight line. Leave the arcs showing.' },
      { q: 'A ship sails on a bearing of $070^\\circ$. What bearing must it sail on to return?', a: 'Add $180^\\circ$: $070^\\circ + 180^\\circ = 250^\\circ$.' }
    ],
    'fm-d1': [
      { q: 'Explain why Kruskal’s algorithm never creates a cycle, and state what it finds.', a: 'Each step adds the shortest remaining arc that does not join two vertices already connected; an arc that would form a cycle is rejected. It finds a minimum spanning tree.' },
      { q: 'A network has odd vertices $A, B, C, D$ with shortest distances $AB = 7$, $CD = 5$, $AC = 4$, $BD = 6$, $AD = 9$, $BC = 8$. Which pairing should be repeated for the route inspection problem?', a: 'Pairings: $AB + CD = 12$, $AC + BD = 10$, $AD + BC = 17$. Choose $AC$ and $BD$, adding 10 to the total weight.' }
    ]
  };

  /* ---------- loading lectures on demand ---------- */
  const loading = {};
  EL.loadLecture = (id) => {
    if (EL.lec.all[id]) return Promise.resolve(EL.lec.all[id]);
    if (!loading[id]) loading[id] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = `js/lectures/${id}.js?v=${V}`; s.onload = () => res(EL.lec.all[id]); s.onerror = rej; document.head.appendChild(s); });
    return loading[id];
  };

  /* ---------- the stage: one live point cloud behind every page ----------
     Shapes: 0 Euclid's construction, 1 sunflower, 2 torus, 3 Klein bottle, 4 w = z², 5 Lorenz, 7 sphere. */
  const SHAPE = { ig: 0, ma: 5, fm: 4 };
  let stage = null, held = false;
  const wide = () => innerWidth / Math.max(1, innerHeight) > 1.15;
  const side = (alpha = 1, fit = 0.86) => (wide() ? { off: [0.46, 0.02], fit, alpha } : { off: [0, 0.42], fit: fit * 0.8, alpha: alpha * 0.7 });
  function ensureStage() {
    if (stage) return stage;
    const cv = $('#stage'); if (!cv) return null;
    stage = EL.film(cv, { mode: 'stage' });
    if (!stage) { document.body.classList.add('nostage'); return null; }
    if (!EL.reduced()) {
      stage.play();
      addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') stage.pointer((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2); }, { passive: true });
      document.addEventListener('visibilitychange', () => { if (document.hidden) stage.stop(); else if (!held) stage.play(); });
    }
    return stage;
  }
  function stageTo(shape, o) { const s = ensureStage(); if (s) s.to(shape, o); }
  function hold(on) { held = on; if (!stage || EL.reduced()) return; if (on) stage.stop(); else if (!document.hidden) stage.play(); }

  /* ---------- the opening ---------- */
  function gate() {
    const g = $('#gate'); if (!g) return;
    let seen = false; try { seen = sessionStorage.getItem('el-intro') === '1'; } catch (e) {}
    if (seen || location.hash.length > 6) { g.remove(); return; }
    document.body.classList.add('gated');
    const cv = $('#gate-cv'), cap = $('#gate-cap'), begin = $('#gate-begin'), quiet = $('#gate-quiet'), skip = $('#gate-skip'), enter = $('#gate-enter'), snd = $('#gate-sound');
    let film = null, music = null, sound = true;
    try { sound = localStorage.getItem('el-sound') !== '0'; } catch (e) {}
    snd.setAttribute('aria-pressed', sound);
    snd.onclick = () => { sound = !sound; snd.setAttribute('aria-pressed', sound); try { localStorage.setItem('el-sound', sound ? '1' : '0'); } catch (e) {} if (music) music.mute(!sound); };
    let closed = false;
    const close = () => {
      if (closed) return; closed = true;
      try { sessionStorage.setItem('el-intro', '1'); } catch (e) {}
      g.classList.add('out'); document.body.classList.remove('gated');
      if (music) music.fade(1.6);
      if (film) film.stop();
      setTimeout(() => { film && film.destroy(); g.remove(); route(); }, 700);
    };
    film = EL.film(cv, {
      mode: 'film',
      onCue: (k, c) => {
        if (!c) { cap.innerHTML = ''; return; }
        cap.classList.remove('in'); void cap.offsetWidth;
        cap.innerHTML = (c.tex ? `<div class="gc-m">${EL.tex(c.tex, true)}</div>` : '') + (c.text ? `<p class="gc-t">${esc(c.text)}</p>` : '') + (c.by ? `<p class="gc-by">${c.by}</p>` : '');
        cap.classList.add('in');
      },
      onEnd: () => { g.classList.add('done'); enter.hidden = false; enter.focus(); }
    });
    if (!film || EL.reduced()) { g.classList.add('nofilm'); begin.textContent = 'Enter'; begin.onclick = close; quiet.hidden = true; if (film) film.still(64); return; }
    film.seek(0.01); window.__elFilm = film; /* test hook */
    begin.onclick = () => { g.classList.add('playing'); begin.blur(); if (sound) music = EL.filmMusic(); film.play(); skip.hidden = false; };
    quiet.onclick = close; skip.onclick = close; enter.onclick = close;
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape' && document.getElementById('gate')) { document.removeEventListener('keydown', k); close(); } });
  }

  /* ---------- small builders ---------- */
  const book = (id) => EL.books.find((b) => b.id === id);
  const counts = (b, ch) => { const list = EL.ofBook(b).filter((t) => !ch || t.ch === ch); return { n: list.length, qed: list.filter((t) => EL.state(t.id) === 'qed').length, begun: list.filter((t) => EL.state(t.id) !== 'new').length }; };
  const mark = (id) => ({ qed: '<span class="st qed" title="Proved: studied and practised to 80%">∎</span>', begun: '<span class="st begun" title="Begun"></span>', new: '<span class="st new" aria-hidden="true"></span>' }[EL.state(id)]);
  const ring = (f) => { const r = 22, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="${r}" class="ring-bg"/><circle cx="26" cy="26" r="${r}" class="ring-fg" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}"/></svg>`; };
  /* the word, constructed: a ruled baseline, an arc through its ends, and their perpendicular bisector */
  const construction = `<svg class="cons" viewBox="0 0 1050 300" aria-hidden="true">
    <path class="c1" pathLength="1" d="M0 205H1050"/>
    <path class="c2" pathLength="1" d="M120 205A621.75 621.75 0 0 1 930 205"/>
    <path class="c3" pathLength="1" d="M525 30V275"/>
    <circle class="c4" pathLength="1" cx="120" cy="205" r="34"/><circle class="c4" pathLength="1" cx="930" cy="205" r="34"/>
    <circle class="c6" cx="120" cy="205" r="5"/><circle class="c6" cx="930" cy="205" r="5"/><circle class="c6" cx="525" cy="55" r="5"/>
  </svg>`;

  let thumbs = [], io = [], lecture = null, tick = 0, lecPlaying = false;
  function teardown() {
    if (lecture) { lecture.destroy(); lecture = null; }
    io.forEach((o) => o.disconnect()); io = []; thumbs = []; cancelAnimationFrame(tick);
    lecPlaying = false; hold(false);
  }
  const watchIn = (els, fn, opts) => { const o = new IntersectionObserver(fn, opts); els.forEach((e) => e && o.observe(e)); io.push(o); return o; };

  /* ---------- home ---------- */
  function home(view) {
    const last = EL.P.last && EL.byId[EL.P.last];
    view.innerHTML = `
      <section class="h-hero" data-shape="hero" aria-labelledby="hero-h">
        <div class="h-in">
          <h1 id="hero-h" class="word"><span>Elements</span>${construction}</h1>
          <p class="motto">Mathematics from first principles.</p>
          <p class="hero-sub">Cambridge IGCSE, then Edexcel A Level Mathematics and Further Mathematics, in three Books and ${EL.topics.length} propositions. Watch each idea drawn, read it straight, and practise until it is proved.</p>
          <div class="hero-go">
            ${last ? `<a class="btn primary" href="#t/${last.id}">Continue: ${esc(last.title)}</a>` : '<a class="btn primary" href="#book/ig">Open Book I</a>'}
            <a class="btn ghost" href="#t/ig-quadratic/watch">Watch a lecture</a>
          </div>
        </div>
        <p class="h-hint" aria-hidden="true">Move the pointer through the points</p>
        <button type="button" class="h-replay" id="hero-replay">Watch the opening again</button>
      </section>
      ${EL.books.map((b) => { const c = counts(b.id); return `
      <section class="h-book" data-shape="${SHAPE[b.id]}" aria-labelledby="hb-${b.id}">
        <div class="hb-in">
          <span class="hb-n" aria-hidden="true">${b.n}</span>
          <p class="hb-board">Book ${b.n} · ${esc(b.board)}</p>
          <h2 class="hb-t" id="hb-${b.id}">${esc(b.title)}</h2>
          <p class="hb-blurb">${esc(b.blurb)}</p>
          <ul class="hb-chaps">${EL.chapters[b.id].map(([ch, name]) => `<li>${esc(name)} <small>${counts(b.id, ch).n}</small></li>`).join('')}</ul>
          <div class="hb-go"><a class="btn primary" href="#book/${b.id}">Open Book ${b.n}</a><span class="hb-prog">${ring(c.qed / c.n)}<span><b>${c.qed}</b> of ${c.n} proved</span></span></div>
        </div>
      </section>`; }).join('')}
      <section class="h-lects" data-shape="3" aria-labelledby="lects-h">
        <div class="h-wrap">
          <h2 id="lects-h" class="sec-h">Lectures</h2>
          <p class="sec-p">About seventeen minutes each, drawn live on the board and narrated. They stop where you should try a question before the answer appears. One is coming for every proposition.</p>
          <ul class="lect-list">${LECTURES.map((id) => { const t = EL.byId[id]; return `
            <li><a class="lect-card" href="#t/${id}/watch"><span class="lc-cv"><canvas data-thumb="${id}" aria-hidden="true"></canvas><span class="lc-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg></span></span>
              <span class="lc-b"><span class="lc-k">Book ${book(t.b).n} · ${EL.num(id)} · ${LEN[id]} min</span><span class="lc-t">${esc(t.title)}</span></span></a></li>`; }).join('')}</ul>
        </div>
      </section>
      <section class="h-how" data-shape="1" aria-labelledby="how-h">
        <div class="h-wrap">
          <h2 id="how-h" class="sec-h">How a proposition is proved</h2>
          <ol class="how-list">
            <li><b>Watch or read.</b> A lecture drawn on the board, or notes with the key ideas, the formulae and the trap examiners see most.</li>
            <li><b>Practise.</b> Every question is generated fresh. Numbers are checked by value, and algebra by testing your expression at random points.</li>
            <li><b>Prove it.</b> Eight answers at 80% or better, and the proposition gets its <span class="qed-inline">∎</span>, the mark Euclid ended every proof with.</li>
          </ol>
          <p class="local">No account and no sign-in. Your progress stays in this browser.</p>
        </div>
      </section>`;
    $('#hero-replay').onclick = () => { try { sessionStorage.removeItem('el-intro'); } catch (e) {} location.hash = ''; location.reload(); };
    /* the stage follows the section in view */
    const heroShape = () => Object.assign(side(1, 0.9), { cycle: [3, 2, 1, 5] });
    stageTo(3, heroShape());
    watchIn($$('[data-shape]', view), (ents) => {
      ents.forEach((e) => {
        if (!e.isIntersecting) return;
        const k = e.target.dataset.shape;
        if (k === 'hero') stageTo(3, heroShape());
        else stageTo(+k, side(k === '3' || k === '1' ? 0.3 : 1, k === '0' ? 0.95 : 0.86));
        e.target.classList.add('seen');
      });
    }, { threshold: 0.45 });
    /* lecture previews: load the three lectures when the section comes near */
    const sec = $('.h-lects', view);
    watchIn([sec], (ents) => {
      if (!ents[0].isIntersecting || thumbs.length) return;
      Promise.all(LECTURES.map(EL.loadLecture)).then(() => {
        if (!document.body.contains(sec)) return;
        thumbs = $$('canvas[data-thumb]', view).map((cv) => ({ cv, th: EL.lec.thumb(cv, cv.dataset.thumb), on: false }));
        thumbs.forEach((x) => x.th && x.th.frame(2.5));
        if (EL.reduced()) return;
        watchIn(thumbs.map((x) => x.cv), (es) => es.forEach((e) => { const x = thumbs.find((y) => y.cv === e.target); if (x) x.on = e.isIntersecting; }));
        let lastF = 0; const t0 = performance.now();
        const loop = (now) => { tick = requestAnimationFrame(loop); if (now - lastF < 33 || document.hidden) return; lastF = now; thumbs.forEach((x) => x.on && x.th && x.th.frame((now - t0) / 1000)); };
        tick = requestAnimationFrame(loop);
      }).catch(() => {});
    }, { rootMargin: '400px' });
  }

  /* ---------- a Book ---------- */
  function bookPage(view, b) {
    const B = book(b); if (!B) return home(view);
    const c = counts(b), nl = LECTURES.filter((id) => EL.byId[id].b === b).length;
    view.innerHTML = `
      <header class="bk-hero">
        <p class="crumb"><a href="#home">Elements</a> <span aria-hidden="true">/</span> Book ${B.n}</p>
        <span class="hb-n" aria-hidden="true">${B.n}</span>
        <p class="hb-board">${esc(B.board)}</p>
        <h1 class="hb-t">${esc(B.title)}</h1>
        <p class="hb-blurb">${esc(B.blurb)}</p>
        <p class="bk-stats">${ring(c.qed / c.n)}<span><b>${c.qed}</b> of ${c.n} propositions proved${nl ? ` · ${nl} lecture ready` : ''}</span></p>
        <nav class="chap-jump" aria-label="Chapters">${EL.chapters[b].map(([ch, name]) => `<button type="button" data-ch="${ch}">${esc(name)}</button>`).join('')}</nav>
      </header>
      ${EL.chapters[b].map(([ch, name]) => { const list = EL.ofBook(b).filter((t) => t.ch === ch), cc = counts(b, ch); return `
        <section class="chap" id="ch-${ch}" aria-labelledby="chh-${ch}">
          <header class="chap-h"><h2 id="chh-${ch}">${esc(name)}</h2><span class="chap-bar" aria-hidden="true"><i style="width:${((cc.qed / cc.n) * 100).toFixed(1)}%"></i></span><span class="chap-c">${cc.qed} / ${cc.n} proved</span></header>
          <ol class="tiles">${list.map((t) => `
            <li><a class="tile${EL.state(t.id) === 'qed' ? ' is-qed' : ''}" href="#t/${t.id}">
              <span class="tl-top"><span class="tl-n">${EL.num(t.id)}</span>${mark(t.id)}</span>
              <span class="tl-sym" aria-hidden="true">${esc(t.sym)}</span>
              <span class="tl-t">${esc(t.title)}</span>
              <span class="tl-foot"><span class="tl-ref">${esc(t.ref)}</span>${LECTURES.includes(t.id) ? `<span class="tl-lec">▶ ${LEN[t.id]} min</span>` : ''}</span>
            </a></li>`).join('')}</ol>
        </section>`; }).join('')}`;
    $$('.chap-jump button', view).forEach((bt) => (bt.onclick = () => $('#ch-' + bt.dataset.ch).scrollIntoView({ behavior: EL.reduced() ? 'auto' : 'smooth', block: 'start' })));
    stageTo(SHAPE[b], side(0.95, b === 'ig' ? 0.95 : 0.86));
    /* rest the stage once the tiles fill the screen */
    watchIn([$('.bk-hero', view)], (e) => hold(!e[0].isIntersecting), { threshold: 0 });
  }

  /* ---------- a proposition ---------- */
  function topicPage(view, id, tab) {
    const t = EL.byId[id]; if (!t) return home(view);
    EL.P.last = id; EL.save();
    const B = book(t.b), list = EL.ofBook(t.b), i = list.indexOf(t), prev = list[i - 1], next = list[i + 1];
    const hasLec = LECTURES.includes(id), gen = EL.gens[id], wr = EL.written[id];
    tab = tab || (hasLec ? 'watch' : 'read');
    const chName = EL.chapters[t.b].find((c) => c[0] === t.ch)[1];
    view.innerHTML = `
      <header class="tp-hero">
        <p class="crumb"><a href="#home">Elements</a> <span aria-hidden="true">/</span> <a href="#book/${t.b}">Book ${B.n}</a> <span aria-hidden="true">/</span> ${esc(chName)}</p>
        <p class="tp-num"><span class="tp-n">${EL.num(id)}</span><span>${esc(t.ref)} · ${esc(B.board)}</span></p>
        <h1>${esc(t.title)} ${mark(id)}</h1>
        <p class="tp-sum">${EL.mtext(t.s)}</p>
        <div class="tp-tabs" role="tablist" aria-label="Ways to learn this proposition">
          ${[['watch', 'Watch', hasLec ? LEN[id] + ' min lecture' : 'lecture soon'], ['read', 'Read', 'key ideas'], ['practise', 'Practise', gen ? 'endless questions' : wr ? 'written' : 'soon']].map(([k, l, s]) => `<a role="tab" href="#t/${id}/${k}" aria-selected="${k === tab}" class="tp-tab${k === tab ? ' on' : ''}"><b>${l}</b><small>${s}</small></a>`).join('')}
        </div>
      </header>
      <div class="tp-body tab-${tab}" id="pane"></div>
      <nav class="pn" aria-label="Neighbouring propositions">${prev ? `<a href="#t/${prev.id}" class="pn-p"><small>← ${EL.num(prev.id)}</small><span>${esc(prev.title)}</span></a>` : '<span></span>'}${next ? `<a href="#t/${next.id}" class="pn-n"><small>${EL.num(next.id)} →</small><span>${esc(next.title)}</span></a>` : '<span></span>'}</nav>`;
    const pane = $('#pane');
    stageTo(SHAPE[t.b], wide() ? side(0.8, 0.78) : { off: [0, 0.56], fit: 0.46, alpha: 0.5 });
    /* the stage rests while you read, practise or watch */
    watchIn([$('.tp-hero', view)], (e) => hold(lecPlaying || !e[0].isIntersecting), { threshold: 0 });
    if (tab === 'watch') watch(pane, t, hasLec);
    else if (tab === 'practise') practise(pane, t);
    else read(pane, t);
  }

  function watch(pane, t, hasLec) {
    if (!hasLec) {
      pane.innerHTML = `<div class="sheet soon"><p class="sheet-k">Lecture in production</p><p><b>The seventeen-minute lecture for this proposition is being made.</b> Until then, the notes and the practice are complete.</p>
        <p>It will cover:</p><ol class="keys">${t.k.map((k) => `<li>${EL.mtext(k)}</li>`).join('')}</ol>
        <p class="soon-go"><a class="btn primary" href="#t/${t.id}/read">Read the notes</a> ${EL.gens[t.id] || EL.written[t.id] ? `<a class="btn ghost" href="#t/${t.id}/practise">Practise</a>` : ''}</p></div>`;
      return;
    }
    pane.innerHTML = '<div class="lec-host" id="lec-host"><p class="loading">Setting up the board…</p></div><p class="lec-note">The narration uses your browser’s own voice. Turn it off with <b>Voice</b> and follow the captions instead. Space pauses; the arrow keys skip five seconds.</p>';
    EL.loadLecture(t.id).then(() => {
      if (!document.getElementById('lec-host')) return;
      lecture = EL.lec.mount($('#lec-host'), t.id, { onPlay: () => { lecPlaying = true; hold(true); }, onPause: () => { lecPlaying = false; } });
    }).catch(() => { $('#lec-host').innerHTML = '<p class="loading">The lecture could not be loaded. Check your connection and reload the page.</p>'; });
  }

  function read(pane, t) {
    const done = !!EL.P.r[t.id];
    pane.innerHTML = `<article class="sheet notes">
      <p class="sheet-k">${EL.num(t.id)} · Key ideas</p>
      <ol class="keys">${t.k.map((k) => `<li>${EL.mtext(k)}</li>`).join('')}</ol>
      ${t.x ? `<aside class="trap"><p class="trap-h">Watch out</p><p>${EL.mtext(t.x)}</p></aside>` : ''}
      <p class="notes-go"><button type="button" class="btn ${done ? 'ghost' : 'primary'}" id="mark-read">${done ? 'Read ✓' : 'I have read this'}</button> <a class="btn ghost" href="#t/${t.id}/practise">Practise</a></p>
    </article>`;
    $('#mark-read').onclick = (e) => { EL.P.r[t.id] = 1; EL.save(); e.target.textContent = 'Read ✓'; e.target.className = 'btn ghost'; refreshMark(t.id); };
  }
  function refreshMark(id) { const h = $('.tp-hero h1'); if (h) { const s = h.querySelector('.st'); if (s) s.outerHTML = mark(id); } }

  function practise(pane, t) {
    const gen = EL.gens[t.id], wr = EL.written[t.id];
    if (!gen && wr) {
      pane.innerHTML = `<div class="sheet written"><p class="sheet-k">Written practice</p>${wr.map((w, k) => `<div class="wq"><p class="wq-n">Question ${k + 1}</p><div class="wq-q">${EL.mtext(w.q)}</div><details><summary>Show a model answer</summary><div class="wq-a">${EL.mtext(w.a)}</div></details></div>`).join('')}
        <p class="wq-tip">Write your answer on paper first, then compare it with the model, line by line.</p></div>`;
      return;
    }
    if (!gen) { pane.innerHTML = '<div class="sheet soon"><p>Practice for this proposition is on the way.</p></div>'; return; }
    let seed = (Date.now() % 1e9) | 0, q = null, tries = 0;
    EL.P.h = EL.P.h || {};
    const sc = () => EL.P.p[t.id] || [0, 0];
    pane.innerHTML = `<div class="sheet prac">
      <div class="prac-top"><p class="sheet-k">Practice</p><div class="dots" aria-hidden="true"></div><p class="prac-score" aria-live="polite"></p></div>
      <div class="q-q" id="q-q"></div>
      <form class="q-form" id="q-form" autocomplete="off"><label class="sr" for="q-in">Your answer</label><input id="q-in" class="q-in" inputmode="text" spellcheck="false" placeholder="Your answer"><button class="btn primary" type="submit">Check</button></form>
      <p class="q-how" id="q-how"></p><div class="q-fb" id="q-fb" aria-live="polite"></div>
      <div class="q-sol" id="q-sol" hidden></div>
      <p class="q-go"><button type="button" class="btn ghost" id="q-show">Show the solution</button><button type="button" class="btn primary" id="q-next" hidden>Next question</button></p>
      <span class="stamp" aria-hidden="true">∎</span>
    </div>`;
    const sheet = $('.prac', pane);
    const score = () => {
      const [ok, n] = sc(), h = (EL.P.h[t.id] || []).slice(-8);
      $('.dots', pane).innerHTML = Array.from({ length: 8 }, (_, k) => `<i class="${h[k] == null ? '' : h[k] ? 'y' : 'n'}"></i>`).join('');
      $('.prac-score', pane).innerHTML = n ? `<b>${ok}</b> right of ${n}${EL.state(t.id) === 'qed' ? ' · proved <span class="st qed">∎</span>' : n < 8 ? ` · ${8 - n} more to go` : ' · keep going to reach 80%'}` : 'Eight answers at 80% or better prove this proposition.';
    };
    const record = (ok) => { const [a, n] = sc(); EL.P.p[t.id] = [a + (ok ? 1 : 0), n + 1]; (EL.P.h[t.id] = EL.P.h[t.id] || []).push(ok ? 1 : 0); if (EL.P.h[t.id].length > 12) EL.P.h[t.id].shift(); EL.save(); score(); refreshMark(t.id); };
    function fresh() {
      q = gen(EL.rng(seed++)); tries = 0; sheet.classList.remove('won');
      $('#q-q').innerHTML = EL.mtext(q.q); $('#q-how').textContent = q.how || '';
      $('#q-in').value = ''; $('#q-in').disabled = false; $('#q-fb').innerHTML = ''; $('#q-sol').hidden = true; $('#q-next').hidden = true; $('#q-show').hidden = false;
      $('#q-in').focus({ preventScroll: true });
    }
    function solution() {
      $('#q-sol').innerHTML = `<p class="sol-h">Worked solution</p>${q.sol.map((s) => `<div class="sol-l">${EL.tex(s, true)}</div>`).join('')}<p class="sol-a">Answer: ${EL.tex(q.a)}</p>`;
      $('#q-sol').hidden = false; $('#q-show').hidden = true; $('#q-next').hidden = false; $('#q-next').focus({ preventScroll: true });
    }
    function check(src) {
      if (q.expr) return EL.sameExpr(src.replace(/^\s*[a-z]\s*(\(\s*[a-z]\s*\))?\s*=/i, '').replace(/^\s*(f'|dy\/dx)\s*\(?x?\)?\s*=/i, ''), q.expr, q.vars || ['x']) || (q.diffConst && sameUpToConst(src, q.expr));
      const got = EL.values(src);
      if (q.ordered) return got.length === q.nums.length && got.every((g, k) => Math.abs(g - q.nums[k]) <= Math.max(q.tol || 1e-3, Math.abs(q.nums[k]) * (q.tol || 1e-3) * 0.5));
      return EL.sameNums(got, q.nums, q.tol || 1e-3);
    }
    function sameUpToConst(src, want) { const f = EL.parse(src.replace(/\+\s*c\s*$/i, '')), g = EL.parse(want); if (!f || !g) return false; const d = []; for (const x of [0.4, 0.9, 1.3, 1.8, 2.2]) { try { d.push(f({ x }) - g({ x })); } catch (e) { return false; } } return d.every((v) => isFinite(v) && Math.abs(v - d[0]) < 1e-6); }
    $('#q-form').onsubmit = (e) => {
      e.preventDefault(); const v = $('#q-in').value.trim(); if (!v || $('#q-in').disabled) return;
      const ok = check(q.diffConst ? v.replace(/\+\s*c\s*$/i, '') : v);
      tries++;
      if (ok || tries >= 2) {
        record(ok && tries === 1); $('#q-in').disabled = true;
        if (ok && tries === 1) { sheet.classList.remove('won'); void sheet.offsetWidth; sheet.classList.add('won'); }
        $('#q-fb').innerHTML = ok ? `<p class="fb ok">${tries === 1 ? 'Right.' : 'Right on the second try, scored as a miss.'}</p>` : `<p class="fb no">Not this time. The answer is ${EL.tex(q.a)}.</p>`;
        solution();
      } else $('#q-fb').innerHTML = '<p class="fb try">Not quite. Check your working and try once more.</p>';
    };
    $('#q-show').onclick = () => { if (!$('#q-in').disabled) { record(false); $('#q-in').disabled = true; } solution(); };
    $('#q-next').onclick = fresh;
    score(); fresh();
  }

  /* ---------- router ---------- */
  function route() {
    teardown();
    const view = $('#view'), h = location.hash.replace(/^#/, '').split('/');
    if (h[0] === 'book') bookPage(view, h[1]);
    else if (h[0] === 't') topicPage(view, h[1], h[2]);
    else home(view);
    view.classList.remove('in'); void view.offsetWidth; view.classList.add('in');
    document.body.dataset.page = h[0] === 't' ? 'topic' : h[0] === 'book' ? 'book' : 'home';
    document.title = h[0] === 't' && EL.byId[h[1]] ? EL.byId[h[1]].title + ' · Elements' : h[0] === 'book' && book(h[1]) ? book(h[1]).title + ' · Elements' : 'Elements · Mathematics';
    window.scrollTo(0, 0); const f = view.querySelector('h1'); if (f && h[0]) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); }
  }
  window.addEventListener('hashchange', () => { if (!document.body.classList.contains('gated')) route(); });
  document.addEventListener('DOMContentLoaded', () => { gate(); if (!document.body.classList.contains('gated')) route(); });
})();
