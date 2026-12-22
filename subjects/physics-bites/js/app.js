/* Physics Bites: the pages, laid out like Quilio Chemistry. Hash routes:
   #home · #igcse · #alevel · #olympiad · #t/<topic>[/learn|check|practise] (Watch by default) · #v/<topic> (the same page) · #videos · #level · #exam · #sims · #sim/<id>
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
  const V = '16', scripts = {};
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
  const needVideo = () => Promise.all([script('js/art.js'), script('js/grade.js'), script('js/pb-ai.js'), script('js/video.js'), script('js/pics.js').then(() => script('js/pics-a.js')).then(() => script('js/pics-b.js')).then(() => script('js/pics-c.js')).then(() => script('js/pics-d.js'))]);
  PB.app = { esc, store, shuffle, need, needBank, needPq, needKs3, needGen, needLesson, script, TOPIC, COURSES, STRANDS, HUES, IDX, app, done };

  /* ---------- black or white screen: the page head sets it before drawing (pb-theme); the button flips it ---------- */
  PB.theme = {
    get: () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'),
    set(t) {
      const root = document.documentElement, meta = document.querySelector('meta[name="theme-color"]');
      if (t === 'light') root.dataset.theme = 'light'; else delete root.dataset.theme;
      try { localStorage.setItem('pb-theme', t === 'light' ? 'light' : 'dark'); } catch (e) { /* private mode */ }
      if (meta) meta.content = t === 'light' ? '#f6f6fb' : '#0c0e26';
      const b = document.getElementById('pb-theme');
      if (b) { const l = t === 'light'; b.setAttribute('aria-pressed', String(l)); b.title = b.ariaLabel = l ? 'Night screen' : 'White screen'; b.setAttribute('aria-label', b.title); }
      document.dispatchEvent(new CustomEvent('pb-theme', { detail: PB.theme.get() }));
    },
    toggle() { PB.theme.set(PB.theme.get() === 'light' ? 'dark' : 'light'); }
  };
  { const b = document.getElementById('pb-theme'); if (b) { b.addEventListener('click', PB.theme.toggle); if (PB.theme.get() === 'light') { b.setAttribute('aria-pressed', 'true'); b.title = 'Night screen'; b.setAttribute('aria-label', 'Night screen'); } } }

  /* ---------- router ---------- */
  let stop = null;
  function render() {
    if (stop) { try { stop(); } catch (e) { /* already gone */ } stop = null; }
    const h = decodeURIComponent(location.hash.replace(/^#/, '')) || 'home';
    const [page, a] = h.split('/');
    const t = TOPIC[a];
    document.querySelectorAll('[data-nav]').forEach((n) => {
      const k = n.dataset.nav;
      const on = k === page || ((page === 't' || page === 'v') && t && t.course === k) || (page === 'sim' && k === 'sims') || (page === 'practice' && k === 'practice');
      n.classList.toggle('on', on);
      if (on) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current');
    });
    // the bar's last button: Continue at the last topic, or Start
    const cont = document.getElementById('pb-cont'), last = TOPIC[store.get('pb-last', '')];
    if (cont) { cont.href = last ? '#t/' + last.id : '#igcse'; cont.textContent = last ? 'Continue' : 'Start'; cont.title = last ? 'Continue: ' + last.t : 'Start with IGCSE'; }
    if (page === 'level') stop = PB.level ? PB.level(a) : null;
    else if (page === 'exam') stop = PB.exam ? PB.exam(a) : null;
    else if (page === 'practice') stop = PB.practice ? PB.practice(a) : null;
    else if (COURSES[page]) course(page);
    else if ((page === 't' || page === 'v') && t) stop = topic(t, h.split('/')[2]);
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

  /* ---------- topic: laid out like Twistor's topic pages. Its steps are tabs along the top (Watch, Learn, Check,
     Practise; #t/<topic>/<step>, the tab switched in place), the strand's topics run down the left, and the way on to
     the next step sits under the open one. ---------- */
  const STEPS = [
    ['watch', 'Watch'], ['learn', 'Learn'], ['check', 'Check'], ['practise', 'Practise']
  ];
  function topic(t, step) {
    const C = COURSES[t.course], vids = store.get('pb-vid', {}), v = vids[t.id], d = done();
    store.set('pb-last', t.id);
    { const cont = document.getElementById('pb-cont'); if (cont) { cont.href = '#t/' + t.id; cont.textContent = 'Continue'; } }
    document.title = t.t + ' · Physics Bites';
    const S = t.sim && PB.sims[t.sim];
    const list = IDX[t.stage], strand = list.map((x, i) => [x, i + 1]).filter(([x]) => x.s === t.s), at = strand.findIndex(([x]) => x.id === t.id) + 1;
    const nx = list[t.n];
    if (!STEPS.some(([k]) => k === step)) step = 'watch';
    const watched = v && v.of && v.si >= v.of - 1;
    const sub = { watch: 'About ' + C.mins + ' min video', learn: 'Key ideas', check: 'Two questions', practise: 'Questions & exam prep' };
    app.innerHTML = `<div class="wrap">
      <div class="pb-lp">
        <p class="crumbs"><a href="#${t.course}">${esc(C.long.replace(/ \(.*$/, '').replace(/, in the style.*$/, ''))}</a> › ${esc(STRANDS[t.stage][t.s] || '')}</p>
        <p class="pb-num">Topic ${t.n} · ${C.name}</p>
        <h1>${esc(t.t)}</h1><p class="lede">${esc(t.d)}</p>
        <ol class="pb-steps" role="tablist" aria-label="Steps">${STEPS.map(([k, name], i) => `<li class="${(k === 'watch' && watched) || (k === 'check' && d[t.id]) ? 'done' : ''}"><button type="button" role="tab" id="tab-${k}" data-step="${k}" aria-controls="pane" aria-selected="${k === step}"><i>${i + 1}</i><span><b>${name}</b><small id="sub-${k}">${sub[k]}</small></span></button></li>`).join('')}</ol>
      </div>
      <div class="pb-lb">
        <aside class="pb-left">
          <div class="pb-side"><button type="button" class="pb-side-tog" aria-expanded="false"><span><b>${esc(STRANDS[t.stage][t.s] || C.name)}</b> · topic ${at} of ${strand.length}</span><span class="pb-side-ar" aria-hidden="true">›</span></button>
            <div class="pb-side-p"><p class="pb-side-k">${esc(STRANDS[t.stage][t.s] || C.name)}<span>Topic ${at} of ${strand.length}</span></p>
              <ol>${strand.map(([x, n]) => `<li><a href="#t/${x.id}"${x.id === t.id ? ' class="on" aria-current="page"' : ''}><i class="pb-dot${d[x.id] ? ' on' : ''}" aria-label="${d[x.id] ? 'done' : ''}">${d[x.id] ? '✓' : ''}</i><span class="pb-side-n">${n}</span><span>${esc(x.t)}</span></a></li>`).join('')}</ol>
              <a class="pb-side-all" href="#${t.course}">All ${C.name} topics →</a></div></div>
        </aside>
        <article class="pb-pane" id="pane" role="tabpanel" tabindex="-1"></article>
      </div>
    </div>`;
    const side = app.querySelector('.pb-side'), tog = app.querySelector('.pb-side-tog');
    tog.addEventListener('click', () => { const o = side.classList.toggle('open'); tog.setAttribute('aria-expanded', o); });
    const pane = document.getElementById('pane');
    let stopV = null, gone = false, cur = null;
    const nextRow = (k) => {
      const i = STEPS.findIndex(([x]) => x === k), n = STEPS[i + 1];
      return `<p class="pb-next">${n ? `<button type="button" class="pb-nextb" data-go="${n[0]}">Next: ${n[1]} →</button>` : nx ? `<a class="pb-nextb" href="#t/${nx.id}">Next topic: ${esc(nx.t)} →</a>` : `<a class="pb-nextb" href="#${t.course}">All ${C.name} topics →</a>`}</p>`;
    };
    const panes = {
      // the video lesson, on the page
      watch() {
        pane.innerHTML = `<p class="small tp-vnote">${v && v.si > 2 ? 'Carry on where you left off. ' : ''}About ${C.mins} minutes, narrated with captions. It stops for questions: answer in the chat and the video waits for you.</p><div id="vhost"><div class="vp-wait card"><p class="small">Loading the lesson…</p></div></div>${nextRow('watch')}`;
        const mine = {};
        cur = mine;
        Promise.all([needVideo(), needLesson(t.id), need(t.stage), needBank(t.stage), needGen(t.stage), script('audio/' + t.id + '.js').catch(() => null), script('data/ex/' + t.id + '.js').catch(() => null), script('data/demo/' + t.id + '.js').catch(() => null)]).then(([, L, D, B]) => {
          const host = document.getElementById('vhost');
          if (gone || cur !== mine || !host) return;
          stopV = PB.video.mount(host, t, { L, D: D[t.id], X: B[t.id] || [] });
          // the first press of play brings the whole player into view, if its controls are below the screen
          host.addEventListener('click', function fit(e) {
            if (!e.target.closest('.vp-stage, .vp-big, .vp-b')) return;
            host.removeEventListener('click', fit);
            const bar = host.querySelector('.vp-bar'), top = document.querySelector('.top');
            if (bar && bar.getBoundingClientRect().bottom > innerHeight) window.scrollTo({ top: scrollY + host.getBoundingClientRect().top - (top ? top.getBoundingClientRect().bottom : 0) - 12, behavior: 'smooth' });
          });
        }).catch((e) => { const host = document.getElementById('vhost'); if (!gone && cur === mine && host) host.innerHTML = '<div class="vp-wait card"><p>Could not load the video. Check your connection and <a href="#t/' + t.id + '" onclick="location.reload();return false">try again</a>.</p></div>'; console.error(e); });
      },
      // the key ideas, each with Explain this; the 20-second clip under them
      learn() {
        pane.innerHTML = `<div class="ideas" id="ideas"><p class="small">Loading…</p></div>
          ${t.v ? `<div class="card clip pb-clip"><h3>In 20 seconds</h3><video src="../physics/svideos/${t.id}.mp4" muted playsinline loop preload="none" aria-label="${esc(t.t)}: ${t.v}-second clip, no sound"></video><button class="btn" type="button" id="clipBtn">Play the clip</button></div>` : ''}${nextRow('learn')}`;
        const cb = document.getElementById('clipBtn'); if (cb) cb.addEventListener('click', () => { const vv = pane.querySelector('.clip video'); vv.play().catch(() => {}); cb.hidden = true; vv.controls = true; });
        need(t.stage).then((data) => {
          const el = document.getElementById('ideas'); if (!el) return;
          const c = data[t.id];
          el.innerHTML = c.ideas.map((it, i) => `<div class="idea card">
            <div class="idea-h"><span class="idea-n">${i + 1}</span><span>${it.h}</span></div>
            ${it.f ? `<div class="formula">${it.f}</div>` : ''}
            <div class="more"><button class="whybtn" type="button" data-more="${i}" aria-expanded="false">Explain this</button></div>
            <div class="more-body" id="more-${i}" hidden>${it.p.map((p) => `<p>${p}</p>`).join('')}
              ${it.x ? `<div class="ex"><b>Worked example.</b> ${it.x.q}<ol>${it.x.s.map((s) => `<li>${s}</li>`).join('')}</ol><div class="ans">Answer: ${it.x.a}</div></div>` : ''}</div></div>`).join('');
          el.querySelectorAll('[data-more]').forEach((b) => b.addEventListener('click', () => {
            const body = document.getElementById('more-' + b.dataset.more), open = body.hidden;
            body.hidden = !open; b.textContent = open ? 'Hide' : 'Explain this'; b.setAttribute('aria-expanded', open);
          }));
        }).catch(() => { const el = document.getElementById('ideas'); if (el) el.innerHTML = '<p>Could not load the key ideas. Check your connection.</p>'; });
      },
      // the two quick questions
      check() {
        pane.innerHTML = `<p class="small tp-vnote">Two questions on the topic. Tap an answer to see why.</p><div id="check"><p class="small">Loading…</p></div>${nextRow('check')}`;
        need(t.stage).then((data) => { const el = document.getElementById('check'); if (el) quickCheck(t, data[t.id].qs, el); })
          .catch(() => { const el = document.getElementById('check'); if (el) el.innerHTML = '<p>Could not load the questions. Check your connection.</p>'; });
      },
      // where to practise next
      practise() {
        pane.innerHTML = `<div class="pb-tiles">
          <a class="card pb-tile" href="#practice/${t.id}"><b>Practice this topic</b><span>Every question on this topic, one at a time, with worked solutions.</span></a>
          <a class="card pb-tile" href="#exam/${t.id}"><b>Exam prep: this topic</b><span>Exam-style questions with mark schemes, as many as you like.</span></a>
          ${S ? `<a class="card pb-tile" href="#sim/${t.sim}"><b>Simulation</b><span>${esc(S.title)}</span></a>` : ''}
          <a class="card pb-tile" href="#level"><b>Level test</b><span>Questions that adapt to you, to see where you are across the course.</span></a>
        </div>${nextRow('practise')}`;
      }
    };
    function show(k, push) {
      if (stopV) { try { stopV(); } catch (e) { /* already gone */ } stopV = null; }
      step = k;
      app.querySelectorAll('.pb-steps [role=tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.step === k)));
      panes[k]();
      pane.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => { show(b.dataset.go, true); const top = document.querySelector('.top'); window.scrollTo({ top: Math.max(0, scrollY + app.querySelector('.pb-steps').getBoundingClientRect().top - (top ? top.getBoundingClientRect().bottom : 0) - 12) }); }));
      if (push) history.replaceState(null, '', '#t/' + t.id + (k === 'watch' ? '' : '/' + k));
    }
    app.querySelectorAll('.pb-steps [role=tab]').forEach((b) => b.addEventListener('click', () => show(b.dataset.step, true)));
    // the tabs answer the arrow keys, as tabs do
    app.querySelector('.pb-steps').addEventListener('keydown', (e) => {
      const i = STEPS.findIndex(([k]) => k === step), j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1;
      if (j < 0 || j >= STEPS.length) return;
      e.preventDefault(); show(STEPS[j][0], true); document.getElementById('tab-' + STEPS[j][0]).focus();
    });
    show(step, false);
    return () => { gone = true; if (stopV) stopV(); };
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
        if (n === qs.length) { const d = done(); d[t.id] = Object.assign(d[t.id] || {}, { s: score, n: qs.length, at: Date.now() }); store.set('pb-done', d); const tb = document.getElementById('tab-check'); if (tb) tb.parentNode.classList.add('done'); }
      }));
    });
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
