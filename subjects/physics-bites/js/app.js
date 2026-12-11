/* Physics Bites: the pages. Hash routes:
   #home · #level · #igcse · #alevel · #t/<topic>/<step> · #sims · #sim/<id>
   Saved in the browser only: pb-done (topics finished, with the score), pb-level (last level test), pb-last (last topic). */
(function () {
  const PB = (window.PB = window.PB || {});
  const IDX = window.PB_INDEX;
  const app = document.getElementById('app');
  const COURSES = {
    igcse: { stage: 'gcse', name: 'IGCSE', long: 'Cambridge IGCSE Physics (0625)' },
    alevel: { stage: 'alevel', name: 'A Level', long: 'Cambridge AS & A Level Physics (9702)' }
  };
  const STRANDS = {
    gcse: { M: 'Motion, forces & energy', T: 'Thermal physics', W: 'Waves, light & sound', E: 'Electricity & magnetism', Q: 'Nuclear physics', S: 'Space physics' },
    alevel: { M: 'Mechanics & materials', W: 'Waves', E: 'Electricity & fields', Q: 'Particles, quantum & nuclear', S: 'Circular motion, gravity & space', T: 'Thermal physics' }
  };
  const TOPIC = {}; // id -> { ...meta, course, stage, n }
  for (const key in COURSES) IDX[COURSES[key].stage].forEach((t, i) => { TOPIC[t.id] = Object.assign({ course: key, stage: COURSES[key].stage, n: i + 1 }, t); });

  /* ---------- small helpers ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: nothing saved */ } }
  };
  const done = () => store.get('pb-done', {});
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const stepsOf = (t) => [t.v ? 'watch' : null, 'ideas', t.sim && PB.sims[t.sim] ? 'play' : null, 'check'].filter(Boolean);
  const STEP_NAME = { watch: 'Watch', ideas: 'Key ideas', play: 'Play', check: 'Check' };
  const minutes = (t) => Math.max(3, Math.round(((t.v || 0) + 90 + (t.sim ? 60 : 0) + 60) / 60));

  /* Course content (ideas, questions) is loaded on first need */
  const loading = {};
  function need(stage) {
    if ((window.PB_DATA || {})[stage]) return Promise.resolve(window.PB_DATA[stage]);
    return (loading[stage] = loading[stage] || new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'data/' + stage + '.js?v=1';
      s.onload = () => ok(window.PB_DATA[stage]); s.onerror = () => { delete loading[stage]; no(new Error('load')); };
      document.head.appendChild(s);
    }));
  }
  function needKs3() {
    if (window.PB_KS3) return Promise.resolve(window.PB_KS3);
    return new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'data/ks3q.js?v=1'; s.onload = () => ok(window.PB_KS3); s.onerror = no; document.head.appendChild(s); });
  }

  /* ---------- router ---------- */
  let stopSim = null;
  function render() {
    if (stopSim) { stopSim(); stopSim = null; }
    const h = decodeURIComponent(location.hash.replace(/^#/, '')) || 'home';
    const [page, a, b] = h.split('/');
    document.querySelectorAll('[data-nav]').forEach((n) => n.classList.toggle('on', n.dataset.nav === page || (page === 't' && TOPIC[a] && TOPIC[a].course === n.dataset.nav) || (page === 'sim' && n.dataset.nav === 'sims')));
    if (page === 'level') levelIntro();
    else if (COURSES[page]) course(page);
    else if (page === 't' && TOPIC[a]) topic(a, +b || 0);
    else if (page === 'sims') sims();
    else if (page === 'sim' && PB.sims[a]) simPage(a);
    else home();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }
  addEventListener('hashchange', render);
  const go = (h) => { if (location.hash === '#' + h) render(); else location.hash = h; };

  /* ---------- home ---------- */
  function home() {
    document.title = 'Physics Bites | Fresh';
    const d = done(), last = TOPIC[store.get('pb-last', '')], lv = store.get('pb-level', null);
    const count = (key) => IDX[COURSES[key].stage].filter((t) => d[t.id]).length;
    const card = (key) => {
      const n = IDX[COURSES[key].stage].length, c = count(key);
      return `<a class="course card" href="#${key}"><h2>${COURSES[key].name}</h2><p>${n} topics${c ? ` · ${c} done` : ''}</p><div class="meter"><i style="width:${(c / n) * 100}%"></i></div></a>`;
    };
    app.innerHTML = `<div class="wrap">
      <section class="hero">
        <p class="kicker">Physics for Cambridge IGCSE and AS &amp; A Level</p>
        <h1>Physics, one bite at a time.</h1>
        <p class="lead">Short topics, about five minutes each. Watch, get the idea, play with it, check yourself.</p>
        <ul class="steps4"><li class="card"><b>1 · Watch</b><span>a 20-second clip</span></li><li class="card"><b>2 · Key ideas</b><span>and the formulas</span></li><li class="card"><b>3 · Play</b><span>a simulation</span></li><li class="card"><b>4 · Check</b><span>two questions</span></li></ul>
      </section>
      ${last ? `<a class="cont card" href="#t/${last.id}"><div><span class="small">Pick up where you left off</span><b>${esc(last.t)}</b></div><span class="arrow">→</span></a>` : ''}
      <div class="start card">
        <div><b>${lv ? 'Your level: ' + esc(lv.label) : 'Not sure where to start?'}</b><span>${lv ? 'Take the test again any time.' : '12 quick questions tell you your level and where to begin. About 3 minutes.'}</span></div>
        <a class="btn primary big" href="#level">${lv ? 'Retake the level test' : 'Take the level test'}</a>
      </div>
      <div class="courses">${card('igcse')}${card('alevel')}</div>
      <a class="cont card" href="#sims"><div><b>Simulations</b><span class="small">${Object.keys(PB.sims).length} to play with: circuits, waves, orbits and more</span></div><span class="arrow">→</span></a>
      <p class="foot">Physics Bites is part of Fresh. Your progress is saved in this browser only.</p>
    </div>`;
  }

  /* ---------- course list ---------- */
  function course(key) {
    const C = COURSES[key], list = IDX[C.stage], d = done(), lv = store.get('pb-level', null);
    document.title = C.name + ' · Physics Bites';
    const groups = [];
    list.forEach((t, i) => { let g = groups.find((x) => x.s === t.s); if (!g) groups.push((g = { s: t.s, items: [] })); g.items.push([t, i + 1]); });
    const nDone = list.filter((t) => d[t.id]).length;
    const next = list.find((t) => !d[t.id]);
    const picks = lv && lv.course === key ? lv.start.filter((id) => TOPIC[id] && !d[id]) : [];
    app.innerHTML = `<div class="wrap">
      <div class="page-h"><h1>${C.name} Physics</h1><p>${C.long} · ${nDone} of ${list.length} done</p>
        <div class="meter"><i style="width:${(nDone / list.length) * 100}%"></i></div></div>
      ${picks.length ? `<div class="hint card">Your level test says start with <a class="link" href="#t/${picks[0]}">${esc(TOPIC[picks[0]].t)}</a>.</div>`
        : next ? `<div class="hint card">Next up: <a class="link" href="#t/${next.id}">${esc(next.t)}</a></div>` : `<div class="hint card">You have done every topic. Nice work.</div>`}
      ${groups.map((g) => `<section class="group"><h2>${STRANDS[C.stage][g.s] || g.s}</h2><ul class="tlist">${g.items.map(([t, n]) => {
        const r = d[t.id];
        const bits = [minutes(t) + ' min', t.v ? 'video' : '', t.sim ? 'simulation' : '', r ? `${r.s}/${r.n} right` : ''].filter(Boolean).join(' · ');
        return `<li class="${r ? 'done' : ''}"><a href="#t/${t.id}"><span class="tnum">${r ? '✓' : n}</span><span><span class="tname">${esc(t.t)}</span><span class="tmeta">${bits}</span></span><span class="tgo" aria-hidden="true">›</span></a></li>`;
      }).join('')}</ul></section>`).join('')}
      <p class="foot"><a class="link" href="#level">Take the level test</a> to find where to start.</p>
    </div>`;
  }

  /* ---------- topic ---------- */
  function topic(id, step) {
    const t = TOPIC[id], C = COURSES[t.course], steps = stepsOf(t);
    step = Math.max(0, Math.min(steps.length - 1, step));
    const kind = steps[step];
    store.set('pb-last', id);
    document.title = t.t + ' · Physics Bites';
    const head = `<div class="topic-h"><a class="back" href="#${t.course}">← ${C.name} topics</a><h1>${esc(t.t)}</h1></div>
      <ol class="pills">${steps.map((s, i) => `<li><a href="#t/${id}/${i}" class="${i === step ? 'on' : i < step ? 'past' : ''}">${i + 1} · ${STEP_NAME[s]}</a></li>`).join('')}</ol>`;
    const nextBtn = (label) => `<div class="next-row">${step > 0 ? `<a class="btn" href="#t/${id}/${step - 1}" aria-label="Back">←</a>` : ''}<a class="btn primary big" href="#t/${id}/${step + 1}">${label || 'Next: ' + STEP_NAME[steps[step + 1]] + ' →'}</a></div>`;

    if (kind === 'watch') {
      app.innerHTML = `<div class="wrap">${head}
        <p class="lead">${esc(t.d)}</p>
        <div class="video"><video src="../physics/svideos/${id}.mp4" muted playsinline controls preload="metadata" aria-label="${esc(t.t)}: ${t.v}-second video, no sound"></video></div>
        <p class="small">${t.v} seconds, no sound.</p>
        ${nextBtn()}</div>`;
      const v = app.querySelector('video');
      v.play().catch(() => {});
      return;
    }
    if (kind === 'play') {
      const S = PB.sims[t.sim];
      app.innerHTML = `<div class="wrap">${head}
        <div class="sim-card card"><h2>${esc(S.title)}</h2><p class="sim-try">Try this: ${esc(S.try)}</p><div id="simhost"></div></div>
        ${nextBtn()}</div>`;
      stopSim = PB.mountSim(t.sim, document.getElementById('simhost'));
      return;
    }
    // ideas and check need the course content
    app.innerHTML = `<div class="wrap">${head}<p class="small">Loading…</p></div>`;
    need(t.stage).then((data) => {
      if (location.hash.replace('#', '').split('/')[1] !== id) return;
      const c = data[id];
      if (kind === 'ideas') ideas(t, c, head, nextBtn());
      else check(t, c, head);
    }).catch(() => { app.innerHTML = `<div class="wrap">${head}<p>Could not load this topic. Check your connection and <a class="link" href="#t/${id}/${step}">try again</a>.</p></div>`; });
  }

  function ideas(t, c, head, next) {
    app.innerHTML = `<div class="wrap">${head}
      <p class="lead"><b>${esc(t.d)}</b></p>
      <div class="ideas">${c.ideas.map((it, i) => `<div class="idea card">
        <div class="idea-h"><span class="idea-n">${i + 1}</span><span>${it.h}</span></div>
        ${it.f ? `<div class="formula">${it.f}</div>` : ''}
        <div class="more"><button class="whybtn" type="button" data-more="${i}" aria-expanded="false">Explain this</button></div>
        <div class="more-body" id="more-${i}" hidden>${it.p.map((p) => `<p>${p}</p>`).join('')}
          ${it.x ? `<div class="ex"><b>Worked example.</b> ${it.x.q}<ol>${it.x.s.map((s) => `<li>${s}</li>`).join('')}</ol><div class="ans">Answer: ${it.x.a}</div></div>` : ''}</div>
      </div>`).join('')}</div>
      ${next}</div>`;
    app.querySelectorAll('[data-more]').forEach((b) => b.addEventListener('click', () => {
      const body = document.getElementById('more-' + b.dataset.more), open = body.hidden;
      body.hidden = !open; b.textContent = open ? 'Hide' : 'Explain this'; b.setAttribute('aria-expanded', open);
    }));
  }

  /* A multiple-choice question in host. onAnswer(right, chosen) after the student picks. reveal: show right/wrong and why */
  function askMC(host, q, opts) {
    const order = shuffle(q.o.map((_, i) => i));
    host.innerHTML = `<p class="q-text">${esc(q.q)}</p><div class="opts">${order.map((i) => `<button class="opt" type="button" data-i="${i}">${esc(q.o[i])}</button>`).join('')}
      ${opts.idk ? '<button class="opt idk" type="button" data-i="-1">I don’t know</button>' : ''}</div><div class="why-host"></div>`;
    host.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.i, right = i === q.a;
      host.querySelectorAll('.opt').forEach((o) => { o.disabled = true; });
      if (opts.reveal) {
        host.querySelectorAll('.opt').forEach((o) => {
          const k = +o.dataset.i;
          o.classList.add(k === q.a ? 'right' : k === i ? 'wrong' : 'dim');
        });
        const w = !right && i >= 0 && q.w && q.w[i] ? `<p>${esc(q.w[i])}</p>` : '';
        host.querySelector('.why-host').innerHTML = `<div class="why card">${right ? '<b class="ok">Right.</b>' : i < 0 ? '<b class="no">Here’s the answer.</b>' : '<b class="no">Not quite.</b>'}${w}<p>${esc(q.e)}</p></div>`;
      } else b.classList.add('chosen');
      opts.onAnswer(right, i);
    }));
  }

  function check(t, c, head) {
    const qs = c.qs;
    let k = 0, score = 0;
    app.innerHTML = `<div class="wrap">${head}<div id="qhost"></div><div class="next-row" id="qnext"></div></div>`;
    const qhost = document.getElementById('qhost'), qnext = document.getElementById('qnext');
    function show() {
      const box = document.createElement('div');
      qhost.innerHTML = `<p class="q-n">Question ${k + 1} of ${qs.length}</p>`;
      qhost.appendChild(box);
      qnext.innerHTML = '';
      askMC(box, qs[k], {
        reveal: true,
        onAnswer(right) {
          if (right) score++;
          const last = k === qs.length - 1;
          qnext.innerHTML = `<button class="btn primary big" type="button">${last ? 'Finish' : 'Next question →'}</button>`;
          const b = qnext.querySelector('button');
          b.addEventListener('click', () => { if (last) finish(); else { k++; show(); window.scrollTo(0, 0); } });
          b.focus({ preventScroll: true });
        }
      });
    }
    function finish() {
      const d = done(); d[t.id] = { s: score, n: qs.length, at: Date.now() }; store.set('pb-done', d);
      const list = IDX[t.stage], nxt = list[t.n] || null;
      const msg = score === qs.length ? 'Nailed it.' : score ? 'Good effort.' : 'Worth another look.';
      app.innerHTML = `<div class="wrap"><div class="finish"><div class="big-n">${score}/${qs.length}</div><h1>${msg}</h1><p>${esc(t.t)} is marked as done.</p></div>
        <div class="next-row" style="flex-direction:column">
          ${nxt ? `<a class="btn primary big wide" href="#t/${nxt.id}">Next topic: ${esc(nxt.t)} →</a>` : ''}
          ${score < qs.length ? `<a class="btn wide" href="#t/${t.id}/${stepsOf(t).indexOf('ideas')}">Look at the key ideas again</a>` : ''}
          <a class="btn wide" href="#${t.course}">Back to ${COURSES[t.course].name} topics</a>
        </div></div>`;
      window.scrollTo(0, 0);
    }
    show();
  }

  /* ---------- simulations ---------- */
  function sims() {
    document.title = 'Simulations · Physics Bites';
    const used = {};
    Object.values(TOPIC).forEach((t) => { if (t.sim) (used[t.sim] = used[t.sim] || []).push(t); });
    app.innerHTML = `<div class="wrap"><div class="page-h"><h1>Simulations</h1><p>Move the sliders and see what happens.</p></div>
      <div class="simgrid">${Object.keys(PB.sims).map((id) => `<a class="card" href="#sim/${id}"><b>${esc(PB.sims[id].title)}</b><span>${esc((used[id] || []).map((t) => COURSES[t.course].name).filter((v, i, a) => a.indexOf(v) === i).join(' · '))}</span></a>`).join('')}</div></div>`;
  }
  function simPage(id) {
    const S = PB.sims[id];
    document.title = S.title + ' · Physics Bites';
    const topics = Object.values(TOPIC).filter((t) => t.sim === id);
    app.innerHTML = `<div class="wrap"><div class="topic-h"><a class="back" href="#sims">← All simulations</a><h1>${esc(S.title)}</h1></div>
      <div class="sim-card card" style="margin-top:16px"><p class="sim-try" style="margin-top:4px">Try this: ${esc(S.try)}</p><div id="simhost"></div></div>
      ${topics.length ? `<h2 class="sec">Learn the topic</h2><ul class="picks">${topics.map((t) => `<li><a class="card" href="#t/${t.id}">${esc(t.t)} <small class="small">${COURSES[t.course].name}</small><span>→</span></a></li>`).join('')}</ul>` : ''}
      <div style="height:60px"></div></div>`;
    stopSim = PB.mountSim(id, document.getElementById('simhost'));
  }

  /* ---------- level test ----------
     12 questions from three bands: basics (Lower Secondary), IGCSE and A Level. A single ability number θ moves up after a right
     answer and down after a wrong one (more when the answer was a surprise), and each next question comes from the band nearest θ.
     Nothing is marked until the end. */
  const LEVELS = [
    { at: -Infinity, label: 'Getting started', course: 'igcse', say: 'Start at the beginning of IGCSE. The first topics build everything else.' },
    { at: 0.8, label: 'IGCSE', course: 'igcse', say: 'You know the basics. Work through IGCSE, starting with the topics you missed.' },
    { at: 1.6, label: 'Ready for A Level', course: 'alevel', say: 'Your IGCSE is solid. Start A Level, and fill the IGCSE gaps below.' },
    { at: 2.3, label: 'A Level', course: 'alevel', say: 'Strong. Go straight to the A Level topics you missed.' }
  ];
  const BAND_B = [0.3, 1.2, 2.1];
  const N_Q = 12;
  function levelIntro() {
    document.title = 'Level test · Physics Bites';
    const lv = store.get('pb-level', null);
    app.innerHTML = `<div class="wrap"><div class="finish" style="text-align:left">
      <h1 style="font-size:clamp(30px,6vw,42px)">Find your level</h1>
      <p>${N_Q} quick questions. They get harder when you are right and easier when you are not. Tap “I don’t know” rather than guess. About 3 minutes.</p>
      ${lv ? `<p style="margin-top:10px">Last time: <b>${esc(lv.label)}</b> (${lv.right}/${lv.of} right).</p>` : ''}
      <div class="next-row"><button class="btn primary big" type="button" id="go">Start</button></div></div></div>`;
    document.getElementById('go').addEventListener('click', () => {
      app.innerHTML = '<div class="wrap"><p class="small" style="padding-top:30px">Loading…</p></div>';
      Promise.all([need('gcse'), need('alevel'), needKs3()]).then(([g, a, k3]) => levelRun(g, a, k3))
        .catch(() => { app.innerHTML = '<div class="wrap"><p style="padding-top:30px">Could not load the questions. Check your connection and <a class="link" href="#level">try again</a>.</p></div>'; });
    });
  }
  function levelRun(g, a, k3) {
    // pools: [band] -> [{q, topic, band}]
    const pool = [
      k3.map((q) => ({ q, topic: q.id, band: 0 })),
      Object.keys(g).flatMap((id) => g[id].qs.map((q) => ({ q, topic: id, band: 1 }))),
      Object.keys(a).flatMap((id) => a[id].qs.map((q) => ({ q, topic: id, band: 2 })))
    ].map(shuffle);
    let theta = 1.0;
    const asked = [], usedTopics = new Set(), strandsSeen = [];
    const strandOf = (it) => (TOPIC[it.topic] ? TOPIC[it.topic].s : '');
    function pick() {
      let band = 0, best = 9;
      BAND_B.forEach((b, i) => { if (Math.abs(b - theta) < best) { best = Math.abs(b - theta); band = i; } });
      const recent = strandsSeen.slice(-3);
      const cands = pool[band].filter((it) => !usedTopics.has(it.topic));
      const it = cands.find((x) => !recent.includes(strandOf(x))) || cands[0] || pool[band][0];
      pool[band] = pool[band].filter((x) => x !== it);
      usedTopics.add(it.topic); strandsSeen.push(strandOf(it));
      return it;
    }
    function show() {
      const it = pick();
      app.innerHTML = `<div class="wrap" style="padding-top:26px"><p class="q-n">Question ${asked.length + 1} of ${N_Q}</p>
        <div class="progress"><i style="width:${(asked.length / N_Q) * 100}%"></i></div><div id="qhost"></div></div>`;
      askMC(document.getElementById('qhost'), it.q, {
        idk: true, reveal: false,
        onAnswer(right, chosen) {
          const p = 1 / (1 + Math.exp(-1.6 * (theta - BAND_B[it.band])));
          const kf = asked.length < 4 ? 1.1 : asked.length < 8 ? 0.7 : 0.45;
          theta += kf * ((right ? 1 : 0) - p);
          asked.push({ it, right, chosen });
          setTimeout(() => (asked.length >= N_Q ? result() : show()), 250);
        }
      });
    }
    function result() {
      const right = asked.filter((x) => x.right).length;
      let li = 0; LEVELS.forEach((L, i) => { if (theta >= L.at) li = i; });
      const L = LEVELS[li];
      // Topics to start with: missed questions in the course the level points to, then missed IGCSE ones, then the next undone topics.
      const d = done(), start = [];
      const add = (id) => { if (TOPIC[id] && !start.includes(id) && start.length < 3) start.push(id); };
      const missed = asked.filter((x) => !x.right);
      missed.filter((x) => TOPIC[x.it.topic] && TOPIC[x.it.topic].course === L.course).forEach((x) => add(x.it.topic));
      missed.filter((x) => TOPIC[x.it.topic]).forEach((x) => add(x.it.topic));
      if (L.course === 'igcse') missed.filter((x) => x.it.band === 0).forEach(() => { const t = IDX.gcse.find((t) => !d[t.id] && !start.includes(t.id)); if (t) add(t.id); });
      IDX[COURSES[L.course].stage].forEach((t) => { if (!d[t.id]) add(t.id); });
      const saved = { theta, label: L.label, course: L.course, start, right, of: asked.length, at: Date.now() };
      store.set('pb-level', saved);
      const bandName = ['Basics', 'IGCSE', 'A Level'];
      app.innerHTML = `<div class="wrap">
        <div class="finish"><p>Your level</p><h1 style="font-size:clamp(34px,7vw,48px)">${L.label}</h1><p>${right} of ${asked.length} right</p></div>
        <div class="scale" aria-hidden="true">${LEVELS.map((x, i) => `<div class="${i === li ? 'on' : ''}">${x.label}</div>`).join('')}</div>
        <p class="lead" style="margin-top:18px">${L.say}</p>
        ${start.length ? '<h2 class="sec">Start with these</h2>' : ''}
        <ul class="picks">${start.map((id) => `<li><a class="card" href="#t/${id}">${esc(TOPIC[id].t)} <small class="small">${COURSES[TOPIC[id].course].name}</small><span>→</span></a></li>`).join('')}</ul>
        <h2 class="sec">Your answers</h2>
        ${asked.map((x, i) => `<details class="rev"><summary><span class="mark ${x.right ? 'ok' : 'no'}">${x.right ? '✓' : '✗'}</span>${i + 1}. ${esc(x.it.q.q)} <span class="small">(${bandName[x.it.band]})</span></summary>
          <p>${x.chosen < 0 ? 'You said you didn’t know.' : 'You said: ' + esc(x.it.q.o[x.chosen])}</p>
          ${x.right ? '' : `<p><b>Answer:</b> ${esc(x.it.q.o[x.it.q.a])}</p>`}<p class="small">${esc(x.it.q.e)}</p></details>`).join('')}
        <div class="next-row" style="flex-direction:column">${start[0] ? `<a class="btn primary big wide" href="#t/${start[0]}">Start: ${esc(TOPIC[start[0]].t)} →</a>` : ''}<a class="btn wide" href="#${L.course}">See all ${COURSES[L.course].name} topics</a></div>
      </div>`;
      window.scrollTo(0, 0);
    }
    show();
  }

  render();
})();
