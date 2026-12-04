/* Elements — the app: the opening, the home page, the three Books and each proposition's page
   (Watch · Read · Practise). Routes: #home, #book/<b>, #t/<id>[/<tab>]. */
(function () {
  const EL = window.EL, $ = EL.$, $$ = EL.$$, esc = EL.esc;
  const LECTURES = (EL.lectureIds = ['ig-quadratic', 'ma-diff1', 'fm-complex1']);
  const V = '1';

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
  const LEN = { 'ig-quadratic': 18, 'ma-diff1': 17, 'fm-complex1': 17 };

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
    const close = () => {
      try { sessionStorage.setItem('el-intro', '1'); } catch (e) {}
      g.classList.add('out'); document.body.classList.remove('gated');
      if (music) music.fade(1.6);
      setTimeout(() => { film && film.destroy(); g.remove(); }, 900);
      route();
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
    begin.onclick = () => {
      g.classList.add('playing'); begin.blur();
      if (sound) { music = EL.filmMusic(); }
      film.play(); skip.hidden = false;
    };
    quiet.onclick = close;
    skip.onclick = close;
    enter.onclick = close;
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape' && document.getElementById('gate')) { document.removeEventListener('keydown', k); close(); } });
  }

  /* ---------- small builders ---------- */
  const book = (id) => EL.books.find((b) => b.id === id);
  const counts = (b) => { const list = EL.ofBook(b); return { n: list.length, qed: list.filter((t) => EL.state(t.id) === 'qed').length, begun: list.filter((t) => EL.state(t.id) !== 'new').length }; };
  const mark = (id) => ({ qed: '<span class="st qed" title="Proved: studied and practised to 80%">∎</span>', begun: '<span class="st begun" title="Begun">◐</span>', new: '<span class="st new" aria-hidden="true">○</span>' }[EL.state(id)]);
  const ring = (f) => { const r = 22, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="${r}" class="ring-bg"/><circle cx="26" cy="26" r="${r}" class="ring-fg" stroke-dasharray="${(c * f).toFixed(1)} ${c.toFixed(1)}"/></svg>`; };

  let ambient = null, lecture = null;
  function teardown() { if (ambient) { ambient.destroy(); ambient = null; } if (lecture) { lecture.destroy(); lecture = null; } }

  /* ---------- home ---------- */
  function home(view) {
    const last = EL.P.last && EL.byId[EL.P.last];
    view.innerHTML = `
      <section class="hero" aria-labelledby="hero-h">
        <canvas class="hero-cv" id="hero-cv" aria-hidden="true"></canvas>
        <div class="hero-in">
          <h1 id="hero-h" class="word">Elements</h1>
          <p class="motto">Mathematics from first principles.</p>
          <p class="hero-sub">Three Books, ${EL.topics.length} propositions: Cambridge IGCSE 0580, then Edexcel A Level Mathematics and Further Mathematics. Watch it drawn, read it straight, practise until it is proved.</p>
          <div class="hero-go">
            ${last ? `<a class="btn primary" href="#t/${last.id}">Continue: ${esc(last.title)}</a>` : '<a class="btn primary" href="#book/ig">Open Book I</a>'}
            <a class="btn ghost light" href="#t/ig-quadratic/watch">Watch a lecture</a>
          </div>
        </div>
        <button type="button" class="hero-replay" id="hero-replay">Watch the opening again</button>
      </section>
      <section class="books" aria-labelledby="books-h">
        <h2 id="books-h" class="sec-h">The three Books</h2>
        <ol class="book-list">${EL.books.map((b) => { const c = counts(b.id); return `
          <li><a class="book-card" href="#book/${b.id}">
            <span class="bk-n" aria-hidden="true">${b.n}</span>
            <span class="bk-body"><span class="bk-board">${esc(b.board)}</span><span class="bk-t">${esc(b.title)}</span><span class="bk-blurb">${esc(b.blurb)}</span></span>
            <span class="bk-prog">${ring(c.qed / c.n)}<span><b>${c.qed}</b> of ${c.n} proved</span></span>
          </a></li>`; }).join('')}</ol>
      </section>
      <section class="lects" aria-labelledby="lects-h">
        <h2 id="lects-h" class="sec-h">Lectures</h2>
        <p class="sec-p">Each lecture runs about seventeen minutes, drawn live on the board and narrated, with pauses where you try a question before the answer appears. More are on the way: one for every proposition.</p>
        <ul class="lect-list">${LECTURES.map((id) => { const t = EL.byId[id]; return `
          <li><a class="lect-card" href="#t/${id}/watch"><span class="lc-sym" aria-hidden="true">${esc(t.sym)}</span><span class="lc-b"><span class="lc-k">${book(t.b).title} · ${EL.num(id)}</span><span class="lc-t">${esc(t.title)}</span><span class="lc-m">${LEN[id]} min</span></span></a></li>`; }).join('')}</ul>
      </section>
      <section class="how" aria-labelledby="how-h">
        <h2 id="how-h" class="sec-h">How a proposition is proved</h2>
        <ol class="how-list">
          <li><b>Watch</b> the lecture, or <b>read</b> the notes: the key ideas, the formulae, and the trap examiners see most.</li>
          <li><b>Practise.</b> Questions are generated, so there is always a fresh one. Type an answer: numbers are checked by value, and algebra is checked by testing your expression at random points.</li>
          <li>Get eight or more answers with at least 80% right and the proposition is marked <span class="st qed">∎</span>, as Euclid ended every proof.</li>
        </ol>
        <p class="local">No account and no sign-in. Your progress stays in this browser.</p>
      </section>`;
    const cv = $('#hero-cv');
    if (document.body.classList.contains('gated')) { /* the opening film is running; the hero starts after it */ }
    else if (!EL.reduced()) { ambient = EL.film(cv, { mode: 'ambient' }); if (ambient) { const io = new IntersectionObserver((e) => { if (!ambient) return io.disconnect(); e[0].isIntersecting && !document.hidden ? ambient.play() : ambient.stop(); }); io.observe(cv); } }
    else { const f = EL.film(cv, { mode: 'ambient' }); f && f.still(10); }
    $('#hero-replay').onclick = () => { try { sessionStorage.removeItem('el-intro'); } catch (e) {} location.hash = ''; location.reload(); };
  }

  /* ---------- a Book ---------- */
  function bookPage(view, b) {
    const B = book(b); if (!B) return home(view);
    const c = counts(b);
    view.innerHTML = `
      <header class="pg-head bk-head">
        <p class="crumb"><a href="#home">Elements</a></p>
        <h1><span class="bk-n big" aria-hidden="true">${B.n}</span>${esc(B.title)}</h1>
        <p class="pg-sub">${esc(B.board)} · ${c.n} propositions · <b>${c.qed}</b> proved</p>
      </header>
      ${EL.chapters[b].map(([ch, name]) => { const list = EL.ofBook(b).filter((t) => t.ch === ch); return `
        <section class="chap"><h2>${esc(name)}</h2><ol class="props">${list.map((t) => `
          <li><a class="prop" href="#t/${t.id}"><span class="pr-n">${EL.num(t.id)}</span><span class="pr-sym" aria-hidden="true">${esc(t.sym)}</span><span class="pr-b"><span class="pr-t">${esc(t.title)}</span><span class="pr-s">${EL.mtext(t.s)}</span></span><span class="pr-ref">${esc(t.ref)}</span>${LECTURES.includes(t.id) ? '<span class="pr-lec" title="17-minute lecture">▶</span>' : '<span class="pr-lec off"></span>'}${mark(t.id)}</a></li>`).join('')}</ol></section>`; }).join('')}`;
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
      <header class="pg-head tp-head">
        <p class="crumb"><a href="#home">Elements</a> › <a href="#book/${t.b}">Book ${B.n}</a> › ${esc(chName)}</p>
        <p class="tp-num"><span>${EL.num(id)}</span> ${esc(t.ref)} · ${esc(B.board)}</p>
        <h1>${esc(t.title)} ${mark(id)}</h1>
        <p class="pg-sub">${EL.mtext(t.s)}</p>
      </header>
      <div class="tabs" role="tablist" aria-label="Ways to learn this proposition">
        ${[['watch', 'Watch', hasLec ? LEN[id] + ' min lecture' : 'lecture soon'], ['read', 'Read', 'notes'], ['practise', 'Practise', gen ? 'endless' : wr ? 'written' : '']].map(([k, l, s]) => `<a role="tab" href="#t/${id}/${k}" aria-selected="${k === tab}" class="tab${k === tab ? ' on' : ''}">${l}<small>${s}</small></a>`).join('')}
      </div>
      <div class="pane" id="pane"></div>
      <nav class="pn" aria-label="Neighbouring propositions">${prev ? `<a href="#t/${prev.id}" class="pn-p"><small>${EL.num(prev.id)}</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#t/${next.id}" class="pn-n"><small>${EL.num(next.id)}</small>${esc(next.title)}</a>` : '<span></span>'}</nav>`;
    const pane = $('#pane');
    if (tab === 'watch') watch(pane, t, hasLec);
    else if (tab === 'practise') practise(pane, t);
    else read(pane, t);
  }

  function watch(pane, t, hasLec) {
    if (!hasLec) {
      pane.innerHTML = `<div class="soon"><p><b>The seventeen-minute lecture for this proposition is being made.</b> Until then, the notes and the practice are complete.</p>
        <p>The lecture will cover:</p><ul>${t.k.map((k) => `<li>${EL.mtext(k)}</li>`).join('')}</ul>
        <p class="soon-go"><a class="btn primary" href="#t/${t.id}/read">Read the notes</a> ${EL.gens[t.id] || EL.written[t.id] ? `<a class="btn ghost" href="#t/${t.id}/practise">Practise</a>` : ''}</p></div>`;
      return;
    }
    pane.innerHTML = '<div class="lec-host" id="lec-host"><p class="loading">Setting up the board…</p></div><p class="lec-note">The narration uses your browser’s own voice. Turn it off with <b>Voice</b> and follow the captions instead. Space pauses; the arrow keys skip five seconds.</p>';
    EL.loadLecture(t.id).then(() => {
      if (!document.getElementById('lec-host')) return;
      lecture = EL.lec.mount($('#lec-host'), t.id, { onEnd: () => {} });
    }).catch(() => { $('#lec-host').innerHTML = '<p class="muted">The lecture could not be loaded. Check your connection and reload the page.</p>'; });
  }

  function read(pane, t) {
    const done = !!EL.P.r[t.id];
    pane.innerHTML = `<article class="notes">
      <h2>Key ideas</h2>
      <ol class="keys">${t.k.map((k) => `<li>${EL.mtext(k)}</li>`).join('')}</ol>
      ${t.x ? `<aside class="trap"><h3>Watch out</h3><p>${EL.mtext(t.x)}</p></aside>` : ''}
      <p class="notes-go"><button type="button" class="btn ${done ? 'ghost' : 'primary'}" id="mark-read">${done ? 'Read ✓' : 'I have read this'}</button> <a class="btn ghost" href="#t/${t.id}/practise">Practise</a></p>
    </article>`;
    $('#mark-read').onclick = (e) => { EL.P.r[t.id] = 1; EL.save(); e.target.textContent = 'Read ✓'; e.target.className = 'btn ghost'; refreshMark(t.id); };
  }
  function refreshMark(id) { const h = $('.tp-head h1'); if (h) { const s = h.querySelector('.st'); if (s) s.outerHTML = mark(id); } }

  function practise(pane, t) {
    const gen = EL.gens[t.id], wr = EL.written[t.id];
    if (!gen && wr) {
      pane.innerHTML = `<div class="written">${wr.map((w, k) => `<div class="wq"><p class="wq-n">Question ${k + 1}</p><div class="wq-q">${EL.mtext(w.q)}</div><details><summary>Show a model answer</summary><div class="wq-a">${EL.mtext(w.a)}</div></details></div>`).join('')}
        <p class="sec-p">Write your answer on paper first, then compare it with the model. Mark each line that matches.</p></div>`;
      EL.P.r[t.id] = EL.P.r[t.id] || 0; return;
    }
    if (!gen) { pane.innerHTML = '<p class="soon">Practice for this proposition is on the way.</p>'; return; }
    let seed = (Date.now() % 1e9) | 0, q = null, tries = 0;
    const sc = () => EL.P.p[t.id] || [0, 0];
    pane.innerHTML = `<div class="prac">
      <p class="prac-score" aria-live="polite"></p>
      <div class="qcard"><div class="q-q" id="q-q"></div>
        <form class="q-form" id="q-form" autocomplete="off"><label class="sr" for="q-in">Your answer</label><input id="q-in" class="q-in" inputmode="text" spellcheck="false" placeholder="Your answer"><button class="btn primary" type="submit">Check</button></form>
        <p class="q-how" id="q-how"></p><div class="q-fb" id="q-fb" aria-live="polite"></div>
        <div class="q-sol" id="q-sol" hidden></div>
        <p class="q-go"><button type="button" class="btn ghost" id="q-show">Show the solution</button><button type="button" class="btn primary" id="q-next" hidden>Next question</button></p>
      </div></div>`;
    const score = () => { const [ok, n] = sc(); $('.prac-score').innerHTML = n ? `<b>${ok}</b> right out of ${n} · ${EL.state(t.id) === 'qed' ? 'proved <span class="st qed">∎</span>' : `${Math.max(0, 8 - n)} more to go, at 80%`}` : 'Eight answers at 80% or better prove this proposition.'; };
    function fresh() {
      q = gen(EL.rng(seed++)); tries = 0;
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
        const [a, n] = sc(); EL.P.p[t.id] = [a + (ok && tries === 1 ? 1 : 0), n + 1]; EL.save(); score(); refreshMark(t.id);
        $('#q-in').disabled = true;
        $('#q-fb').innerHTML = ok ? `<p class="fb ok">${tries === 1 ? 'Right.' : 'Right on the second try (scored as a miss).'}</p>` : `<p class="fb no">Not this time. The answer is ${EL.tex(q.a)}.</p>`;
        solution();
      } else $('#q-fb').innerHTML = '<p class="fb try">Not quite. Check your working and try once more.</p>';
    };
    $('#q-show').onclick = () => { if (!$('#q-in').disabled) { const [a, n] = sc(); EL.P.p[t.id] = [a, n + 1]; EL.save(); score(); $('#q-in').disabled = true; } solution(); };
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
    const title = h[0] === 't' && EL.byId[h[1]] ? EL.byId[h[1]].title + ' · Elements' : h[0] === 'book' && book(h[1]) ? book(h[1]).title + ' · Elements' : 'Elements · Mathematics';
    document.title = title;
    if (!document.body.classList.contains('gated')) { window.scrollTo(0, 0); const f = view.querySelector('h1'); if (f && h[0]) { f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); } }
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', () => { gate(); route(); });
})();
