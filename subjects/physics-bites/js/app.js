/* Physics Bites: the pages, laid out like Quilio Chemistry. Hash routes:
   #home · #igcse · #alevel · #olympiad · #t/<topic> · #v/<topic> (video lesson) · #videos · #level · #exam · #sims · #sim/<id>
   Saved in the browser only: pb-done (topics finished), pb-level (last level test), pb-last (last topic), pb-vid (videos),
   pb-exam (Exam prep choices). */
(function () {
  const PB = (window.PB = window.PB || {});
  const IDX = window.PB_INDEX;
  const app = document.getElementById('app');
  const COURSES = {
    igcse: { stage: 'gcse', name: 'IGCSE', long: 'Cambridge IGCSE Physics (0625)', years: 'Years 10–11', hue: 'var(--igcse)', mins: 35 },
    alevel: { stage: 'alevel', name: 'A Level', long: 'Cambridge AS & A Level Physics (9702)', years: 'Years 12–13', hue: 'var(--alevel)', mins: 40 },
    olympiad: { stage: 'olympiad', name: 'Olympiad', long: 'Physics Olympiad, in the style of BPhO, USAPhO and IPhO problems', years: 'Beyond A Level', hue: 'var(--olympiad)', mins: 55 }
  };
  const STRANDS = {
    gcse: { M: 'Motion, forces & energy', T: 'Thermal physics', W: 'Waves, light & sound', E: 'Electricity & magnetism', Q: 'Nuclear physics', S: 'Space physics' },
    alevel: { M: 'Mechanics & materials', W: 'Waves', E: 'Electricity & fields', Q: 'Particles, quantum & nuclear', S: 'Circular motion, gravity & space', T: 'Thermal physics' },
    olympiad: { M: 'Mechanics', T: 'Thermal physics', E: 'Electricity & magnetism', W: 'Waves & optics', Q: 'Relativity & modern physics' }
  };
  const HUES = { M: '#1673dc', T: '#d4651c', W: '#0c9a8a', E: '#e0b400', Q: '#b0388c', S: '#3b6aa8' };
  const TOPIC = {};
  for (const key in COURSES) (IDX[COURSES[key].stage] = IDX[COURSES[key].stage] || []).forEach((t, i) => { TOPIC[t.id] = Object.assign({ course: key, stage: COURSES[key].stage, n: i + 1 }, t); });

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: nothing saved */ } }
  };
  const done = () => store.get('pb-done', {});
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- loading: content comes in when it is first needed ---------- */
  const V = '9', scripts = {};
  function script(src) {
    return (scripts[src] = scripts[src] || new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = src + (src.includes('?') ? '' : '?v=' + V);
      s.onload = ok; s.onerror = () => { delete scripts[src]; no(new Error('load ' + src)); }; document.head.appendChild(s);
    }));
  }
  const need = (stage) => script('data/' + stage + '.js').then(() => window.PB_DATA[stage]);
  const needBank = (stage) => script('data/bank-' + stage + '.js').then(() => window.PB_BANK[stage]);
  const needKs3 = () => script('data/ks3q.js').then(() => window.PB_KS3);
  // Twistor's practice questions (data/pq-*.js, tools/build-practice.js): IGCSE and A Level only
  const needPq = (stage) => (stage === 'gcse' || stage === 'alevel' ? script('data/pq-' + stage + '.js').catch(() => null) : Promise.resolve(null));
  const needGen = (stage) => script('js/gen-kit.js').then(() => script('js/gen-' + stage + '.js')).catch(() => null);
  const needLesson = (id) => script('data/l/' + id + '.js').then(() => window.PB_L[id]);
  const needVideo = () => Promise.all([script('js/art.js'), script('js/grade.js'), script('js/pb-ai.js'), script('js/video.js')]);
  PB.app = { esc, store, shuffle, need, needBank, needPq, needKs3, needGen, needLesson, script, TOPIC, COURSES, STRANDS, HUES, IDX, app, done };

  /* ---------- black or white screen: the page head sets it before drawing (pb-theme); the button flips it ---------- */
  PB.theme = {
    get: () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'),
    set(t) {
      const root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
      if (t === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme;
      try { localStorage.setItem('pb-theme', t === 'light' ? 'light' : 'dark'); } catch (e) { /* private mode */ }
      if (meta) meta.content = t === 'light' ? '#ffffff' : '#000000';
      const b = document.getElementById('pb-theme');
      if (b) { const l = t === 'light'; b.setAttribute('aria-pressed', String(l)); b.title = b.ariaLabel = l ? 'Black screen' : 'White screen'; b.setAttribute('aria-label', b.title); }
      document.dispatchEvent(new CustomEvent('pb-theme', { detail: PB.theme.get() }));
    },
    toggle() { PB.theme.set(PB.theme.get() === 'light' ? 'dark' : 'light'); }
  };
  { const b = document.getElementById('pb-theme'); if (b) { b.addEventListener('click', PB.theme.toggle); if (PB.theme.get() === 'light') { b.setAttribute('aria-pressed', 'true'); b.title = 'Black screen'; b.setAttribute('aria-label', 'Black screen'); } } }

  /* ---------- router ---------- */
  let stop = null;
  function render() {
    if (stop) { try { stop(); } catch (e) { /* already gone */ } stop = null; }
    const h = decodeURIComponent(location.hash.replace(/^#/, '')) || 'home';
    const [page, a] = h.split('/');
    const t = TOPIC[a];
    document.querySelectorAll('[data-nav]').forEach((n) => {
      const k = n.dataset.nav;
      n.classList.toggle('on', k === page || ((page === 't' || page === 'v') && t && t.course === k) || (page === 'sim' && k === 'sims') || (page === 'practice' && k === 'practice'));
    });
    if (page === 'level') stop = PB.level ? PB.level(a) : null;
    else if (page === 'exam') stop = PB.exam ? PB.exam(a) : null;
    else if (page === 'practice') stop = PB.practice ? PB.practice(a) : null;
    else if (COURSES[page]) course(page);
    else if (page === 't' && t) topic(t);
    else if (page === 'v' && t) stop = videoPage(t);
    else if (page === 'videos') videos();
    else if (page === 'sims') sims();
    else if (page === 'sim' && PB.sims[a]) simPage(a);
    else stop = home();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
  addEventListener('hashchange', render);
  PB.app.render = render;
  const loadErr = (back) => `<div class="wrap"><div class="card pad" style="margin:40px 0">Could not load this. Check your connection and <a href="#${back}">try again</a>.</div></div>`;
  PB.app.loadErr = loadErr;
  const loading = () => '<div class="wrap"><p class="small" style="padding:40px 0">Loading…</p></div>';
  PB.app.loading = loading;

  /* ---------- icons ---------- */
  const IC = {
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
    level: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V14M10 20V9M16 20V4M22 20H2"/></svg>',
    exam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
    sim: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9.5" ry="4"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)"/></svg>'
  };
  PB.app.IC = IC;

  /* ---------- home ---------- */
  function home() {
    document.title = 'Physics Bites | Fresh';
    const d = done(), last = TOPIC[store.get('pb-last', '')], lv = store.get('pb-level', null), vids = store.get('pb-vid', {});
    const count = (key) => IDX[COURSES[key].stage].filter((t) => d[t.id]).length;
    const lvl = (key) => `<a class="card" href="#${key}" style="--hue:${COURSES[key].hue}"><b>${COURSES[key].name}</b><span>${COURSES[key].years}</span><span>${IDX[COURSES[key].stage].length} video lessons${count(key) ? ' · ' + count(key) + ' done' : ''}</span></a>`;
    const lastV = last && vids[last.id] && vids[last.id].si > 2 ? vids[last.id] : null;
    app.innerHTML = `<div class="wrap">
      <section class="hero">
        <div>
          <p class="kicker">Physics · IGCSE, A Level and Olympiad</p>
          <h1>Understand physics from the inside out.</h1>
          <p class="lead">Long video lessons that stop and ask you questions. Type your answer, get it marked, keep going.</p>
          <div class="levels">${lvl('igcse')}${lvl('alevel')}${lvl('olympiad')}</div>
          <div class="row">
            <a class="btn primary big" href="${last ? '#t/' + last.id : '#igcse'}">${last ? 'Continue: ' + esc(last.t.length > 26 ? last.t.slice(0, 24) + '…' : last.t) : 'Start learning'} →</a>
            <a class="btn big" href="#level">${lv ? 'Your level: ' + esc(lv.label) : 'Find your level'}</a>
          </div>
        </div>
        <div class="model" id="model"><canvas role="img" aria-label="A turning model made of dots. Drag to turn it."></canvas>
          <div class="cap"><b id="mTitle"></b><span id="mSub"></span><div class="chips" id="mChips"></div></div></div>
      </section>
      ${lastV ? `<a class="cont card" href="#v/${last.id}"><div><span class="small">Pick up the video where you left off</span><b>${esc(last.t)}</b></div><span class="btn primary">Resume ▶</span></a>` : ''}
      <div class="do">
        <a class="card" href="#videos"><span class="ic">${IC.video}</span><b>Video lessons</b><span>About 35 minutes each (40 for A Level, 55 for Olympiad), with questions in the chat as you watch.</span></a>
        <a class="card" href="#practice"><span class="ic">${IC.pen}</span><b>Practice</b><span>Every question for a topic, one at a time, with worked solutions.</span></a>
        <a class="card" href="#exam"><span class="ic">${IC.exam}</span><b>Exam prep</b><span>Pick your topics and do as many exam-style questions as you like.</span></a>
        <a class="card" href="#level"><span class="ic">${IC.level}</span><b>Level test</b><span>15 random questions that adapt to you. Find where to start.</span></a>
        <a class="card" href="#sims"><span class="ic">${IC.sim}</span><b>Simulations</b><span>${Object.keys(PB.sims).length} to play with: circuits, waves, orbits and more.</span></a>
      </div>
      <p class="foot">Physics Bites is part of Fresh. Your progress is saved in this browser only.</p>
    </div>`;
    return PB.homeModel ? PB.homeModel(document.getElementById('model')) : null;
  }

  /* ---------- course: numbered topic cards by strand ---------- */
  function course(key) {
    const C = COURSES[key], list = IDX[C.stage], d = done(), lv = store.get('pb-level', null), vids = store.get('pb-vid', {});
    document.title = C.name + ' · Physics Bites';
    const groups = [];
    list.forEach((t, i) => { let g = groups.find((x) => x.s === t.s); if (!g) groups.push((g = { s: t.s, items: [] })); g.items.push([t, i + 1]); });
    const nDone = list.filter((t) => d[t.id]).length, next = list.find((t) => !d[t.id]);
    const picks = lv && lv.course === key ? (lv.start || []).filter((id) => TOPIC[id] && !d[id]) : [];
    app.innerHTML = `<div class="wrap">
      <p class="crumbs"><a href="#home">Physics</a> › ${C.name}</p>
      <div class="page-h"><p class="kicker" style="color:${C.hue}">${C.years}</p><h1>${C.name} Physics</h1><p class="read">${C.long}. Every topic has a video lesson of about ${C.mins} minutes with questions as you go, the key ideas, and exam practice.</p>
        <div class="meter"><i style="width:${(nDone / list.length) * 100}%"></i></div><p class="small" style="margin-top:6px">${nDone} of ${list.length} done</p></div>
      ${picks.length ? `<div class="hint card">Your level test says start with <a href="#t/${picks[0]}">${esc(TOPIC[picks[0]].t)}</a>.</div>`
        : next ? `<div class="hint card">Next up: <a href="#t/${next.id}">${esc(next.t)}</a></div>` : '<div class="hint card">You have done every topic. Nice work.</div>'}
      ${groups.map((g) => `<section class="group" style="--hue:${HUES[g.s] || 'var(--accent)'}"><h2>${STRANDS[C.stage][g.s] || g.s}</h2><ul class="tgrid">${g.items.map(([t, n]) => {
        const r = d[t.id], v = vids[t.id];
        const bits = [`▶ ${C.mins} min video`, t.sim ? 'simulation' : '', v && !r ? 'in progress' : ''].filter(Boolean).map((b) => `<span>${b}</span>`).join('');
        return `<li class="${r ? 'done' : ''}"><a class="card" href="#t/${t.id}"><span class="n">${n}</span><span class="t">${esc(t.t)}</span><span class="m">${bits}</span></a></li>`;
      }).join('')}</ul></section>`).join('')}
      <p class="foot"><a href="#level">Take the level test</a> to find where to start, or <a href="#exam">practise for the exam</a>.</p>
    </div>`;
  }

  /* ---------- topic: the video first, then the key ideas ---------- */
  function topic(t) {
    const C = COURSES[t.course], vids = store.get('pb-vid', {}), v = vids[t.id];
    store.set('pb-last', t.id);
    document.title = t.t + ' · Physics Bites';
    const S = t.sim && PB.sims[t.sim];
    app.innerHTML = `<div class="wrap">
      <p class="crumbs"><a href="#home">Physics</a> › <a href="#${t.course}">${C.name}</a> › Topic ${t.n}</p>
      <div class="page-h"><p class="kicker" style="color:${HUES[t.s]}">${STRANDS[t.stage][t.s] || ''}</p><h1>${esc(t.t)}</h1><p class="read">${esc(t.d)}</p></div>
      <div class="tp"><div>
        <a class="vcard card" href="#v/${t.id}"><div class="thumb"><canvas aria-hidden="true"></canvas><span class="play">${IC.play}</span></div>
          <div class="body"><span class="kicker">Video lesson</span><b>${v && v.si > 2 ? 'Carry on watching' : 'Watch the lesson'}</b><span class="read">About ${C.mins} minutes. It stops for questions: answer in the chat, and the video waits for you.</span><span class="small">Narrated, with captions.</span></div></a>
        <h2 class="sect">Key ideas</h2><div class="ideas" id="ideas"><p class="small">Loading…</p></div>
        <h2 class="sect">Quick check</h2><div id="check"></div>
      </div>
      <aside class="tp-side">
        <div class="card"><h3>Practise</h3><p class="read" style="font-size:15.5px">Every question on this topic, one at a time, with worked solutions. Or a mixed set of exam-style questions.</p><a class="btn primary wide" href="#practice/${t.id}">Practice this topic</a><a class="btn wide" href="#exam/${t.id}">Exam prep: this topic</a></div>
        ${S ? `<div class="card"><h3>Simulation</h3><p class="read" style="font-size:15.5px">${esc(S.title)}</p><a class="btn wide" href="#sim/${t.sim}">Open the simulation</a></div>` : ''}
        ${t.v ? `<div class="card clip"><h3>In 20 seconds</h3><video src="../physics/svideos/${t.id}.mp4" muted playsinline loop preload="none" aria-label="${esc(t.t)}: ${t.v}-second clip, no sound"></video><button class="btn wide" type="button" id="clipBtn">Play the clip</button></div>` : ''}
        ${(() => { const list = IDX[t.stage], nx = list[t.n]; return nx ? `<div class="card"><h3>Next topic</h3><a href="#t/${nx.id}">${esc(nx.t)} →</a></div>` : ''; })()}
      </aside></div></div>`;
    const cb = document.getElementById('clipBtn'); if (cb) cb.addEventListener('click', () => { const vv = app.querySelector('.clip video'); vv.play().catch(() => {}); cb.hidden = true; vv.controls = true; });
    // a still frame of the video's picture on the card
    script('js/art.js').then(() => {
      const cv = app.querySelector('.vcard canvas'); if (!cv) return; const r = cv.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1);
      cv.width = r.width * k; cv.height = r.height * k; const x = cv.getContext('2d'); x.scale(k, k); x.fillStyle = '#000'; x.fillRect(0, 0, r.width, r.height);
      x.globalAlpha = 0.85; x.translate(r.width * 0.05, r.height * 0.08); PB.art.paint(PB.art.forTopic(t.id), x, r.width * 0.9, r.height * 0.84, 1.3);
    }).catch(() => {});
    need(t.stage).then((data) => {
      if (!document.getElementById('ideas')) return;
      const c = data[t.id];
      document.getElementById('ideas').innerHTML = c.ideas.map((it, i) => `<div class="idea card">
        <div class="idea-h"><span class="idea-n">${i + 1}</span><span>${it.h}</span></div>
        ${it.f ? `<div class="formula">${it.f}</div>` : ''}
        <div class="more"><button class="whybtn" type="button" data-more="${i}" aria-expanded="false">Explain this</button></div>
        <div class="more-body" id="more-${i}" hidden>${it.p.map((p) => `<p>${p}</p>`).join('')}
          ${it.x ? `<div class="ex"><b>Worked example.</b> ${it.x.q}<ol>${it.x.s.map((s) => `<li>${s}</li>`).join('')}</ol><div class="ans">Answer: ${it.x.a}</div></div>` : ''}</div></div>`).join('');
      app.querySelectorAll('[data-more]').forEach((b) => b.addEventListener('click', () => {
        const body = document.getElementById('more-' + b.dataset.more), open = body.hidden;
        body.hidden = !open; b.textContent = open ? 'Hide' : 'Explain this'; b.setAttribute('aria-expanded', open);
      }));
      quickCheck(t, c.qs, document.getElementById('check'));
    }).catch(() => { const el = document.getElementById('ideas'); if (el) el.innerHTML = '<p>Could not load the key ideas. Check your connection.</p>'; });
  }
  // the two quick questions: tap an answer, see why
  function quickCheck(t, qs, host) {
    let score = 0, n = 0;
    host.innerHTML = qs.map((q, k) => `<div class="qcard card" data-q="${k}"><p class="q-n">Question ${k + 1} of ${qs.length}</p><p class="q-text">${esc(q.q)}</p>
      <div class="opts">${shuffle(q.o.map((_, i) => i)).map((i) => `<button class="opt" type="button" data-i="${i}">${esc(q.o[i])}</button>`).join('')}</div><div class="why-host"></div></div>`).join('');
    host.querySelectorAll('.qcard').forEach((card) => {
      const q = qs[+card.dataset.q];
      card.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
        const i = +b.dataset.i, ok = i === q.a; n++; if (ok) score++;
        card.querySelectorAll('.opt').forEach((o) => { o.disabled = true; const k = +o.dataset.i; o.classList.add(k === q.a ? 'right' : k === i ? 'wrong' : 'dim'); });
        card.querySelector('.why-host').innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}"><b class="${ok ? 'ok' : 'no'}">${ok ? 'Right.' : 'Not quite.'}</b>${!ok && q.w && q.w[i] ? `<p>${esc(q.w[i])}</p>` : ''}<p>${esc(q.e)}</p></div>`;
        if (n === qs.length) { const d = done(); d[t.id] = Object.assign(d[t.id] || {}, { s: score, n: qs.length, at: Date.now() }); store.set('pb-done', d); }
      }));
    });
  }

  /* ---------- the video page ---------- */
  function videoPage(t) {
    const C = COURSES[t.course];
    store.set('pb-last', t.id);
    document.title = 'Video: ' + t.t + ' · Physics Bites';
    app.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Physics</a> › <a href="#${t.course}">${C.name}</a> › <a href="#t/${t.id}">${esc(t.t)}</a> › Video</p>
      <div class="page-h" style="padding-bottom:8px"><h1 style="font-size:clamp(28px,4vw,42px)">${esc(t.t)}</h1></div><div id="vhost"><p class="small">Loading the lesson…</p></div></div>`;
    let stopV = null, gone = false;
    Promise.all([needVideo(), needLesson(t.id), need(t.stage), needBank(t.stage), needGen(t.stage), script('audio/' + t.id + '.js').catch(() => null), script('data/ex/' + t.id + '.js').catch(() => null), script('data/demo/' + t.id + '.js').catch(() => null)]).then(([, L, D, B]) => {
      if (gone) return;
      stopV = PB.video.mount(document.getElementById('vhost'), t, { L, D: D[t.id], X: B[t.id] || [] });
    }).catch((e) => { if (!gone) app.innerHTML = loadErr('v/' + t.id); console.error(e); });
    return () => { gone = true; if (stopV) stopV(); };
  }

  /* ---------- all the videos ---------- */
  function videos() {
    document.title = 'Video lessons · Physics Bites';
    const vids = store.get('pb-vid', {});
    app.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Physics</a> › Video lessons</p>
      <div class="page-h"><p class="kicker">Watch · one long video for every topic</p><h1>Video lessons</h1>
      <p class="read">About 35 minutes each (40 for A Level, 55 for Olympiad), from the basics to exam standard: the ideas, where the equations come from, worked examples to try first, common mistakes and exam questions. The video stops for questions and waits for your answer in the chat.</p></div>
      ${Object.keys(COURSES).map((key) => `<section class="group" style="--hue:${COURSES[key].hue}"><h2>${COURSES[key].name}</h2><ul class="tgrid">${IDX[COURSES[key].stage].map((t, i) => {
        const v = vids[t.id];
        return `<li><a class="card" href="#v/${t.id}"><span class="n">${i + 1}</span><span class="t">${esc(t.t)}</span><span class="m"><span>${v && v.si > 2 ? (v.si >= v.of - 1 ? '✓ watched' : '▶ carry on') : '▶ about ' + COURSES[key].mins + ' min'}</span>${v && v.asked ? `<span>${v.right}/${v.asked} right</span>` : ''}</span></a></li>`;
      }).join('')}</ul></section>`).join('')}<div style="height:50px"></div></div>`;
  }

  /* ---------- simulations ---------- */
  function sims() {
    document.title = 'Simulations · Physics Bites';
    const used = {};
    Object.values(TOPIC).forEach((t) => { if (t.sim) (used[t.sim] = used[t.sim] || []).push(t); });
    app.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Physics</a> › Simulations</p><div class="page-h"><h1>Simulations</h1><p class="read">Move the sliders and see what happens.</p></div>
      <div class="simgrid">${Object.keys(PB.sims).map((id) => `<a class="card" href="#sim/${id}"><b>${esc(PB.sims[id].title)}</b><span>${esc((used[id] || []).map((t) => COURSES[t.course].name).filter((v, i, a) => a.indexOf(v) === i).join(' · '))}</span></a>`).join('')}</div></div>`;
  }
  function simPage(id) {
    const S = PB.sims[id];
    document.title = S.title + ' · Physics Bites';
    const topics = Object.values(TOPIC).filter((t) => t.sim === id);
    app.innerHTML = `<div class="wrap"><p class="crumbs"><a href="#home">Physics</a> › <a href="#sims">Simulations</a></p><div class="page-h"><h1>${esc(S.title)}</h1></div>
      <div class="sim-card card"><p class="sim-try">Try this: ${esc(S.try)}</p><div id="simhost"></div></div>
      ${topics.length ? `<h2 class="sec">Learn the topic</h2><ul class="picks">${topics.map((t) => `<li><a class="card" href="#t/${t.id}">${esc(t.t)} <small class="small">${COURSES[t.course].name}</small><span>→</span></a></li>`).join('')}</ul>` : ''}
      <div style="height:60px"></div></div>`;
    stop = PB.mountSim(id, document.getElementById('simhost'));
  }

  // first paint waits for the entrance film, if it is playing
  if (document.documentElement.classList.contains('intro')) { render(); } else render();
})();
