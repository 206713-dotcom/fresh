/* Elements — the app: the opening, the stage behind every page, the home page (a scroll-driven story, in the
   manner of a product page), the three Books and each proposition's page (Watch · Read · Practise).
   Routes: #home, #book/<b>, #t/<id>[/<tab>]. */
(function () {
  const EL = window.EL, $ = EL.$, $$ = EL.$$, esc = EL.esc;
  const LECTURES = (EL.lectureIds = ['ig-quadratic', 'ma-diff1', 'fm-complex1']);
  const LEN = { 'ig-quadratic': 18, 'ma-diff1': 17, 'fm-complex1': 17 };
  const V = '3';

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
    stage = EL.film(cv, { mode: 'stage' }); window.__elStage = stage; /* test hook */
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
  const chev = '<span class="chev" aria-hidden="true">›</span>';
  /* line drawings for the three Books: Euclid I.1, a tangent touching a curve, a turn of the complex plane */
  const ART = {
    ig: `<svg viewBox="0 0 300 200" aria-hidden="true"><circle cx="120" cy="120" r="60"/><circle cx="180" cy="120" r="60"/><path class="a" d="M120 120H180L150 68Z"/><circle class="d" cx="120" cy="120" r="3.5"/><circle class="d" cx="180" cy="120" r="3.5"/><circle class="d" cx="150" cy="68" r="3.5"/></svg>`,
    ma: `<svg viewBox="0 0 300 200" aria-hidden="true"><path d="M40 170C90 168 120 150 150 118S210 40 262 30"/><path class="a" d="M70 196L250 46"/><circle class="d" cx="160" cy="105" r="4"/><path class="g" d="M40 180H270M50 190V20"/></svg>`,
    fm: `<svg viewBox="0 0 300 200" aria-hidden="true"><path class="g" d="M40 110H260M150 190V20"/><circle cx="150" cy="110" r="70"/><path class="a" d="M150 110L211 75"/><path d="M150 110L115 49"/><path class="a" d="M190 95A40 40 0 0 1 172 78"/><circle class="d" cx="211" cy="75" r="4"/><circle class="d" cx="115" cy="49" r="4"/></svg>`
  };

  let io = [], cleanup = [], lecture = null, lecPlaying = false;
  function teardown() {
    if (lecture) { lecture.destroy(); lecture = null; }
    io.forEach((o) => o.disconnect()); io = [];
    cleanup.forEach((f) => f()); cleanup = [];
    if (stage) stage.scrub(null);
    lecPlaying = false; hold(false);
  }
  const watchIn = (els, fn, opts) => { const o = new IntersectionObserver(fn, opts); els.forEach((e) => e && o.observe(e)); io.push(o); return o; };
  const onScroll = (fn) => { addEventListener('scroll', fn, { passive: true }); addEventListener('resize', fn); cleanup.push(() => { removeEventListener('scroll', fn); removeEventListener('resize', fn); }); };
  const pageTop = (el) => el.getBoundingClientRect().top + scrollY;

  /* ---------- home: a story told by scrolling ---------- */
  const STORY = [
    ['It starts with a point.', 'Euclid, <i>Elements</i>, Book I, Definition 1'],
    ['Then a line, two circles and a proof.', 'Book I, Proposition 1: the equilateral triangle'],
    ['Number has a shape.', 'Each seed turns by the golden angle, 137.5°'],
    ['Space can twist.', 'A Klein bottle has no inside and no outside'],
    ['Algebra moves the plane.', 'The map w = z² keeps every angle'],
    ['Calculus follows change.', 'Three equations, and a path that never repeats']
  ];
  const PARA = 'Elements teaches mathematics the way it was built: one idea at a time, each one drawn in front of you, derived line by line and proved by you. From Cambridge IGCSE to Edexcel Further Mathematics.';
  const DEMO = [['ig-quadratic', 7], ['ma-diff1', 7], ['fm-complex1', 2]];

  function home(view) {
    const last = EL.P.last && EL.byId[EL.P.last];
    const totalQ = EL.topics.filter((t) => EL.gens[t.id]).length;
    view.innerHTML = `
      <section class="ax-hero" id="ax-hero" aria-labelledby="hero-h">
        <div class="ax-hero-in">
          <h1 id="hero-h" class="ax-word">Elements</h1>
          <p class="ax-tag">Maths, from first principles.</p>
          <div class="ax-cta">
            <a class="pill" href="${last ? '#t/' + last.id : '#book/ig'}">${last ? 'Continue learning' : 'Start learning'}</a>
            <button type="button" class="ax-link" id="hero-replay">Watch the film ${chev}</button>
          </div>
        </div>
        <p class="ax-cue" aria-hidden="true">Scroll</p>
      </section>
      <section class="ax-story" id="ax-story" aria-label="What mathematics looks like">
        <div class="ax-sticky">${STORY.map(([h, s], i) => `<div class="ax-line" data-i="${i}"><p class="ax-big">${h}</p><p class="ax-small">${s}</p></div>`).join('')}</div>
      </section>
      <section class="ax-words" id="ax-words"><p class="ax-para">${PARA.split(' ').map((w) => `<span>${esc(w)}</span>`).join(' ')}</p></section>
      <section class="ax-lect" id="ax-lect" aria-labelledby="lect-h">
        <div class="ax-sticky ax-split">
          <div class="ax-copy">
            <h2 class="ax-h2" id="lect-h">Lectures,<br>drawn live.</h2>
            <p class="ax-p">About seventeen minutes each. Every curve is drawn as it is explained, every formula builds itself from the line above, and the lecture stops so you can try the question first.</p>
            <a class="ax-link" href="#t/ma-diff1/watch">Watch a lecture ${chev}</a>
          </div>
          <div class="ax-board"><canvas id="ax-board" aria-hidden="true"></canvas>
            <div class="ax-bt ax-bt1">${EL.tex('m = \\dfrac{(3 + h)^2 - 3^2}{h}', true)}</div>
            <div class="ax-bt ax-bt2">${EL.tex('\\lim_{h \\to 0} m = 6', true)}</div>
          </div>
        </div>
      </section>
      <section class="ax-books" aria-labelledby="books-h">
        <h2 class="ax-h2 ax-c" id="books-h">Three Books.<br>Every proposition.</h2>
        <div class="ax-tiles">${EL.books.map((b) => { const c = counts(b.id); return `
          <a class="ax-tile" href="#book/${b.id}">
            <span class="ax-art">${ART[b.id]}</span>
            <span class="ax-num">${b.n}</span>
            <span class="ax-tt">${esc(b.title)}</span>
            <span class="ax-tb">${esc(b.board)}</span>
            <span class="ax-tc"><b>${c.n}</b> propositions${c.qed ? ` · <b>${c.qed}</b> proved` : ''}</span>
            <span class="ax-link">Open Book ${b.n} ${chev}</span>
          </a>`; }).join('')}</div>
      </section>
      <section class="ax-prac" id="ax-prac" aria-labelledby="prac-h">
        <div class="ax-split">
          <div class="ax-copy">
            <h2 class="ax-h2" id="prac-h">Practice that<br>never runs out.</h2>
            <p class="ax-p">Every question is generated fresh, with a worked solution. Numbers are checked by value. Algebra is checked by testing your expression at random points, so any correct form is right.</p>
          </div>
          <div class="ax-demo" aria-hidden="true"><div class="demo-card"><p class="demo-k">Practice</p><div class="demo-q"></div><div class="demo-in"><span class="demo-type"></span><span class="demo-caret"></span></div><p class="demo-fb"></p><span class="demo-stamp">∎</span></div></div>
        </div>
      </section>
      <section class="ax-stats" aria-label="Elements in numbers">
        <ul>
          <li><b class="ax-n">${EL.topics.length}</b><span>propositions, from IGCSE to Further Maths</span></li>
          <li><b class="ax-n">∞</b><span>practice questions across ${totalQ} topics</span></li>
          <li><b class="ax-n">17</b><span>minutes per lecture, more on the way</span></li>
        </ul>
      </section>
      <section class="ax-end">
        <h2 class="ax-h2 ax-c">${last ? 'Pick up where you left off.' : 'Start with Book I.'}</h2>
        <div class="ax-cta ax-c"><a class="pill" href="${last ? '#t/' + last.id : '#book/ig'}">${last ? esc(last.title) : 'Open Book I'}</a><a class="ax-link" href="#book/ma">Book II ${chev}</a><a class="ax-link" href="#book/fm">Book III ${chev}</a></div>
        <p class="ax-local">No account and no sign-in. Your progress stays in this browser.</p>
      </section>`;
    $('#hero-replay').onclick = () => { try { sessionStorage.removeItem('el-intro'); } catch (e) {} location.hash = ''; location.reload(); };

    const hero = $('#ax-hero'), story = $('#ax-story'), lines = $$('.ax-line', view), words = $$('.ax-para span', view), wsec = $('#ax-words'), lect = $('#ax-lect'), bcv = $('#ax-board'), bt1 = $('.ax-bt1'), bt2 = $('.ax-bt2');
    const calm = EL.reduced();
    if (calm) view.classList.add('calm');
    let board = null, lit = -1;
    EL.loadLecture('ma-diff1').then(() => { board = EL.lec.thumb(bcv, 'ma-diff1'); dom(1); }).catch(() => {});
    /* positions along the page, measured once per layout */
    let M = null;
    const measure = () => { const vh = innerHeight; M = { vh, h0: pageTop(hero), hH: hero.offsetHeight, s0: pageTop(story), sL: story.offsetHeight - vh, w0: pageTop(wsec), wH: wsec.offsetHeight, l0: pageTop(lect), lL: lect.offsetHeight - vh }; };
    measure(); const ro = new ResizeObserver(measure); ro.observe(view); cleanup.push(() => ro.disconnect());
    /* the words light up as they scroll past; the lecture board draws itself as you scroll through it */
    function dom(ps, wall) {
      const y = scrollY;
      lines.forEach((el, i) => {
        const u = ps * 6 - i, a = calm ? 1 : EL.clamp(u / 0.2, 0, 1) * EL.clamp((1 - u) / 0.2, 0, 1);
        el.style.opacity = a.toFixed(3); el.style.transform = calm ? '' : `translateY(${((1 - a) * (u < 0.5 ? 24 : -24)).toFixed(1)}px)`;
      });
      const q = EL.clamp((y + M.vh * 0.75 - M.w0) / (M.wH * 0.9), 0, 1), n = Math.round(q * words.length);
      if (n !== lit) { words.forEach((w, i) => w.classList.toggle('lit', i < n)); lit = n; }
      const lp = EL.clamp((y - M.l0) / Math.max(1, M.lL), 0, 1);
      if (board && y + M.vh > M.l0 && y < M.l0 + M.lL + M.vh) board.at(calm ? 0.85 : lp, wall || 0);
      bt1.style.opacity = EL.clamp((lp - 0.05) / 0.1, 0, 1); bt2.style.opacity = EL.clamp((lp - 0.78) / 0.1, 0, 1);
    }
    const st = ensureStage();
    if (!st || calm) { if (st) st.to(3, side(1, 0.9)); onScroll(() => dom(1)); dom(1); }
    else {
      let ps = -1, hs = 0;
      st.scrub((t, dt) => {
        const y = scrollY, vh = M.vh;
        const h = EL.clamp((y - M.h0) / Math.max(1, M.hH), 0, 1), p = (y - M.s0) / Math.max(1, M.sL), after = (y - (M.s0 + M.sL)) / vh;
        const k = 1 - Math.exp(-dt * 8); ps += (p - ps) * k; hs += (h - hs) * k;
        dom(ps, t);
        const w = wide(), base = { off: [0, w ? 0.17 : 0.2], fit: w ? 0.86 : 0.78, alpha: 1 };
        if (ps < 0) {
          /* the hero: a Klein bottle under the title, turning as you scroll, then folding into a single point */
          const c = EL.clamp((hs - 0.5) / 0.5, 0, 1), e = EL.ease(hs);
          return { A: 3, B: c > 0 ? 0 : 3, M: EL.ease(c), draw: 0, spin: hs * 2.2, off: [0, EL.lerp(w ? -0.45 : -0.44, base.off[1], e)], fit: EL.lerp(w ? 0.58 : 0.54, base.fit, e), alpha: 1 };
        }
        if (ps > 1) { const a = EL.clamp(after, 0, 1); return { A: 5, B: 5, M: 1, off: w ? [0.5 * a, base.off[1] * (1 - a)] : [0, base.off[1] + 0.2 * a], fit: base.fit, alpha: 1 - 0.86 * a }; }
        const seg = Math.min(5, Math.floor(ps * 6)), f = ps * 6 - seg;
        const S = [
          { A: 0, B: 0, M: 1, draw: 0, big: 3 + Math.sin(t * 3) * 0.5 },
          { A: 0, B: 0, M: 1, draw: EL.ease(f * 1.15) },
          { A: 0, B: 1, M: EL.ease(f / 0.55) },
          { A: 1, B: 3, M: EL.ease(f / 0.55) },
          { A: 3, B: 4, M: EL.ease(f / 0.45), pow: 1 + EL.ease((f - 0.45) / 0.45) },
          { A: 4, B: 5, M: EL.ease(f / 0.5), pow: 2 }
        ][seg];
        return Object.assign({}, base, S);
      });
    }
    /* the practice demo types an answer, checks it and stamps it */
    const demo = $('.demo-card', view), dq = $('.demo-q', view), dt = $('.demo-type', view), dfb = $('.demo-fb', view);
    const qs = DEMO.map(([id, seed]) => { const g = EL.gens[id] || EL.gens['ig-quadratic']; return g(EL.rng(seed)); });
    const answers = [qs[0].nums ? qs[0].nums.map((v) => +v.toFixed(2)).join(', ') : '', qs[1].expr ? EL.texToTyped(qs[1].a) : '', qs[2].nums ? qs[2].nums.map((v) => +v.toFixed(3)).join(', ') : ''];
    let di = 0, timers = [], running = false;
    const later = (f, ms) => timers.push(setTimeout(f, ms));
    function runDemo() {
      if (!running) return;
      const q = qs[di % qs.length], a = answers[di % qs.length] || q.a;
      demo.classList.remove('won'); dq.innerHTML = EL.mtext(q.q); dt.textContent = ''; dfb.textContent = '';
      [...a].forEach((ch, k) => later(() => { dt.textContent += ch; }, 900 + k * 75));
      const tEnd = 900 + a.length * 75;
      later(() => { dfb.textContent = 'Right.'; void demo.offsetWidth; demo.classList.add('won'); }, tEnd + 500);
      later(() => { di++; runDemo(); }, tEnd + 3200);
    }
    watchIn([demo], (e) => { const on = e[0].isIntersecting && !calm; if (on && !running) { running = true; runDemo(); } else if (!on && running) { running = false; timers.forEach(clearTimeout); timers = []; } });
    if (calm) { dq.innerHTML = EL.mtext(qs[0].q); dt.textContent = answers[0]; dfb.textContent = 'Right.'; demo.classList.add('won'); }
    cleanup.push(() => { running = false; timers.forEach(clearTimeout); });
  }
  /* a worked answer in TeX → what a student would type (only for the demo) */
  EL.texToTyped = (t) => String(t).replace(/\\dfrac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)').replace(/\^\{([^}]*)\}/g, '^$1').replace(/\\[a-z]+/gi, '').replace(/[{}]/g, '').replace(/\s+/g, ' ').trim();

  /* ---------- a Book: a bento of propositions ---------- */
  function bookPage(view, b) {
    const B = book(b); if (!B) return home(view);
    const c = counts(b), list = EL.ofBook(b), nextUp = list.find((t) => EL.state(t.id) !== 'qed') || list[0];
    view.innerHTML = `
      <nav class="ln" aria-label="Book ${B.n}"><div class="ln-in">
        <a class="ln-t" href="#book/${b}">Book ${B.n}</a>
        <div class="ln-links">${EL.chapters[b].map(([ch, name]) => `<button type="button" data-ch="${ch}">${esc(name)}</button>`).join('')}</div>
        <a class="pill small" href="#t/${nextUp.id}">${c.begun ? 'Continue' : 'Begin'}</a>
      </div></nav>
      <header class="bh">
        <p class="bh-k">Book ${B.n} · ${esc(B.board)}</p>
        <h1 class="bh-t">${esc(B.title)}.</h1>
        <p class="bh-sub">${esc(B.blurb)}</p>
        <ul class="bh-stats"><li><b>${c.n}</b>propositions</li><li><b>${EL.chapters[b].length}</b>chapters</li><li><b>${c.qed}</b>proved</li></ul>
      </header>
      ${EL.chapters[b].map(([ch, name]) => { const items = list.filter((t) => t.ch === ch), cc = counts(b, ch); return `
        <section class="bc" id="ch-${ch}" aria-labelledby="chh-${ch}">
          <div class="bc-head"><h2 id="chh-${ch}">${esc(name)}.</h2><p>${cc.n} proposition${cc.n > 1 ? 's' : ''} · ${cc.qed} proved</p></div>
          <ol class="bento">${items.map((t) => { const lec = LECTURES.includes(t.id); return `
            <li class="${lec ? 'wide' : ''}"><a class="bt${EL.state(t.id) === 'qed' ? ' is-qed' : ''}" href="#t/${t.id}">
              <span class="bt-top"><span class="bt-n">${EL.num(t.id)}</span>${mark(t.id)}</span>
              <span class="bt-sym" aria-hidden="true">${esc(t.sym)}</span>
              <span class="bt-t">${esc(t.title)}</span>
              <span class="bt-s">${EL.mtext(t.s)}</span>
              ${lec ? `<span class="bt-lec">▶ ${LEN[t.id]}-minute lecture</span>` : `<span class="bt-ref">${esc(t.ref)}</span>`}
            </a></li>`; }).join('')}</ol>
        </section>`; }).join('')}`;
    $$('.ln-links button', view).forEach((bt) => (bt.onclick = () => $('#ch-' + bt.dataset.ch).scrollIntoView({ behavior: EL.reduced() ? 'auto' : 'smooth', block: 'start' })));
    const look = wide() ? { off: [0, -0.62], fit: b === 'ig' ? 1.1 : 0.95, alpha: 0.7 } : { off: [0, -0.6], fit: 0.8, alpha: 0.55 };
    stageTo(SHAPE[b], look);
    fadeOut(SHAPE[b], look, $('.bh', view));
  }
  /* when the hero leaves the screen, the stage fades to a glimmer and then rests */
  function fadeOut(shape, look, hero) {
    let tm = 0;
    watchIn([hero], (e) => {
      clearTimeout(tm);
      if (e[0].isIntersecting) { hold(lecPlaying); if (!lecPlaying) stageTo(shape, look); }
      else { stageTo(shape, Object.assign({}, look, { alpha: 0.08 })); tm = setTimeout(() => hold(true), 1400); }
    }, { threshold: 0 });
    cleanup.push(() => clearTimeout(tm));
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
      <nav class="ln" aria-label="${esc(t.title)}"><div class="ln-in">
        <a class="ln-t" href="#book/${t.b}"><span>${EL.num(id)}</span> ${esc(t.title)}</a>
        <div class="ln-links ln-tabs" role="tablist">${[['watch', 'Watch'], ['read', 'Read'], ['practise', 'Practise']].map(([k, l]) => `<a role="tab" href="#t/${id}/${k}" aria-selected="${k === tab}" class="${k === tab ? 'on' : ''}">${l}</a>`).join('')}</div>
        ${next ? `<a class="pill small" href="#t/${next.id}">Next</a>` : `<a class="pill small" href="#book/${t.b}">Book ${B.n}</a>`}
      </div></nav>
      <header class="th">
        <p class="th-k"><a href="#book/${t.b}">Book ${B.n}</a> · ${esc(chName)} · ${esc(t.ref)}</p>
        <h1 class="th-t">${esc(t.title)}. ${mark(id)}</h1>
        <p class="th-sub">${EL.mtext(t.s)}</p>
        <div class="th-tabs" role="tablist" aria-label="Ways to learn this proposition">
          ${[['watch', 'Watch', hasLec ? LEN[id] + '-minute lecture' : 'Lecture coming'], ['read', 'Read', 'The key ideas'], ['practise', 'Practise', gen ? 'Endless questions' : wr ? 'Written questions' : 'Coming']].map(([k, l, s]) => `<a role="tab" href="#t/${id}/${k}" aria-selected="${k === tab}" class="th-tab${k === tab ? ' on' : ''}"><b>${l}</b><small>${s}</small></a>`).join('')}
        </div>
      </header>
      <section class="tb tb-${tab}" id="pane"></section>
      <nav class="pn" aria-label="Neighbouring propositions"><div class="pn-in">${prev ? `<a href="#t/${prev.id}" class="pn-p"><small>Previous · ${EL.num(prev.id)}</small><span>${esc(prev.title)}</span></a>` : '<span></span>'}${next ? `<a href="#t/${next.id}" class="pn-n"><small>Next · ${EL.num(next.id)}</small><span>${esc(next.title)}</span></a>` : '<span></span>'}</div></nav>`;
    const pane = $('#pane');
    const look = wide() ? { off: [0.62, -0.12], fit: 0.6, alpha: 0.38 } : { off: [0, 0.62], fit: 0.42, alpha: 0.4 };
    stageTo(SHAPE[t.b], look);
    fadeOut(SHAPE[t.b], look, $('.th', view));
    if (tab === 'watch') watch(pane, t, hasLec);
    else if (tab === 'practise') practise(pane, t);
    else read(pane, t);
  }

  function watch(pane, t, hasLec) {
    if (!hasLec) {
      pane.innerHTML = `<div class="tb-in"><div class="card soon"><h2 class="card-h">The lecture is being made.</h2><p>The seventeen-minute lecture for this proposition is in production. The notes and the practice are complete now. It will cover:</p>
        <ol class="keys">${t.k.map((k) => `<li>${EL.mtext(k)}</li>`).join('')}</ol>
        <p class="card-go"><a class="pill" href="#t/${t.id}/read">Read the key ideas</a> ${EL.gens[t.id] || EL.written[t.id] ? `<a class="ax-link dark" href="#t/${t.id}/practise">Practise ${chev}</a>` : ''}</p></div></div>`;
      return;
    }
    pane.innerHTML = '<div class="tb-in wide"><div class="lec-host" id="lec-host"><p class="loading">Setting up the board…</p></div><p class="lec-note">The narration uses your browser’s own voice. Turn it off with Voice and follow the captions instead. Space pauses; the arrow keys skip five seconds.</p></div>';
    EL.loadLecture(t.id).then(() => {
      if (!document.getElementById('lec-host')) return;
      lecture = EL.lec.mount($('#lec-host'), t.id, { onPlay: () => { lecPlaying = true; hold(true); }, onPause: () => { lecPlaying = false; } });
    }).catch(() => { $('#lec-host').innerHTML = '<p class="loading">The lecture could not be loaded. Check your connection and reload the page.</p>'; });
  }

  function read(pane, t) {
    const done = !!EL.P.r[t.id];
    pane.innerHTML = `<div class="tb-in">
      <h2 class="tb-h">Key ideas.</h2>
      <ol class="ideas">${t.k.map((k, i) => `<li class="card idea"><span class="idea-n">${i + 1}</span><div class="idea-b">${EL.mtext(k)}</div></li>`).join('')}</ol>
      ${t.x ? `<aside class="card trap"><p class="trap-h">Watch out</p><p>${EL.mtext(t.x)}</p></aside>` : ''}
      <p class="card-go"><button type="button" class="pill${done ? ' quiet' : ''}" id="mark-read">${done ? 'Read ✓' : 'I have read this'}</button> <a class="ax-link dark" href="#t/${t.id}/practise">Practise ${chev}</a></p>
    </div>`;
    $('#mark-read').onclick = (e) => { EL.P.r[t.id] = 1; EL.save(); e.target.textContent = 'Read ✓'; e.target.classList.add('quiet'); refreshMark(t.id); };
  }
  function refreshMark(id) { const h = $('.th-t'); if (h) { const s = h.querySelector('.st'); if (s) s.outerHTML = mark(id); } }

  function practise(pane, t) {
    const gen = EL.gens[t.id], wr = EL.written[t.id];
    if (!gen && wr) {
      pane.innerHTML = `<div class="tb-in"><h2 class="tb-h">Written practice.</h2>${wr.map((w, k) => `<div class="card wq"><p class="wq-n">Question ${k + 1}</p><div class="wq-q">${EL.mtext(w.q)}</div><details><summary>Show a model answer</summary><div class="wq-a">${EL.mtext(w.a)}</div></details></div>`).join('')}
        <p class="wq-tip">Write your answer on paper first, then compare it with the model, line by line.</p></div>`;
      return;
    }
    if (!gen) { pane.innerHTML = '<div class="tb-in"><div class="card soon"><p>Practice for this proposition is on the way.</p></div></div>'; return; }
    let seed = (Date.now() % 1e9) | 0, q = null, tries = 0;
    EL.P.h = EL.P.h || {};
    const sc = () => EL.P.p[t.id] || [0, 0];
    pane.innerHTML = `<div class="tb-in"><h2 class="tb-h">Practise.</h2><div class="card prac">
      <div class="prac-top"><div class="dots" aria-hidden="true"></div><p class="prac-score" aria-live="polite"></p></div>
      <div class="q-q" id="q-q"></div>
      <form class="q-form" id="q-form" autocomplete="off"><label class="sr" for="q-in">Your answer</label><input id="q-in" class="q-in" inputmode="text" spellcheck="false" placeholder="Your answer"><button class="pill" type="submit">Check</button></form>
      <p class="q-how" id="q-how"></p><div class="q-fb" id="q-fb" aria-live="polite"></div>
      <div class="q-sol" id="q-sol" hidden></div>
      <p class="q-go"><button type="button" class="ax-link dark" id="q-show">Show the solution ${chev}</button><button type="button" class="pill" id="q-next" hidden>Next question</button></p>
      <span class="stamp" aria-hidden="true">∎</span>
    </div></div>`;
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
    view.classList.remove('calm');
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
