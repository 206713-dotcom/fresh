/* Fresh Geography: the app. Hash routes:
     #home            the ten topics
     #t/<n>[/<ref>]   a topic's notes (ref: a section such as 6.1, scrolled to)
     #cases           every detailed specific example and its three case studies, on a world map
     #c/<id>          one case study
     #mine            the case study the student chose for each example
   Saved in the browser only: geo-mine {exampleRef: caseId}, geo-q {sectionRef: [answers shown]},
   geo-r {caseId: [recall answers shown]}, geo-ans {caseId: the student's exam answer}. */
(function () {
  'use strict';
  const V = '1';
  const G = window.GEO;
  const main = document.getElementById('main');
  const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSc_8ioC7F7BED2YTUUcIjAxT7wgwqNl1rlnFD_5AycTYJHChg/viewform';

  /* ---------- small helpers ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v && typeof v === 'object' ? v : d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const two = (n) => String(n).padStart(2, '0');
  const topicOf = (n) => G.topics.find((t) => t.n === +n);
  const dseOf = (ref) => G.dse.find((d) => d.ref === ref);
  const mine = () => load('geo-mine', {});
  const para = (s) => (/^\s*<p>/i.test(s) ? s : `<p>${s}</p>`);
  const scripts = {};
  function script(src) {
    if (!scripts[src]) scripts[src] = new Promise((ok) => {
      const el = document.createElement('script');
      el.src = `${src}?v=${V}`; el.onload = () => ok(true); el.onerror = () => ok(false);
      document.head.appendChild(el);
    });
    return scripts[src];
  }
  const notes = (n) => script(`data/topics/t${n}.js`).then(() => G.notes[n]);
  const caseData = (id) => script(`data/cases/${id}.js`).then(() => G.cases[id]);
  function earn(claim, label) {
    const P = window.FreshPoints;
    try { if (P && P.earn && !(P.hasClaim && P.hasClaim('Geography', claim))) P.earn('Geography', 5, label, claim); } catch (e) {}
  }

  /* ---------- maps (equirectangular: x = lon + 180, y = 90 − lat) ---------- */
  const X = (lon) => lon + 180, Y = (lat) => 90 - lat;
  function grat(x0, y0, w, h, step) {
    let d = '';
    for (let x = Math.ceil(x0 / step) * step; x <= x0 + w; x += step) d += `M${x} ${y0}V${y0 + h}`;
    for (let y = Math.ceil(y0 / step) * step; y <= y0 + h; y += step) d += `M${x0} ${y}H${x0 + w}`;
    return `<path class="m-grat" d="${d}"/>`;
  }
  function locator(m) {
    const pts = [[X(m.lon), Y(m.lat)]];
    if (m.to) pts.push([X(m.to[1]), Y(m.to[0])]);
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    let w = Math.max(56, (Math.max(...xs) - Math.min(...xs)) * 1.6), h = w * 0.56;
    if ((Math.max(...ys) - Math.min(...ys)) * 1.6 > h) { h = (Math.max(...ys) - Math.min(...ys)) * 1.6; w = h / 0.56; }
    let x0 = (Math.max(...xs) + Math.min(...xs)) / 2 - w / 2, y0 = (Math.max(...ys) + Math.min(...ys)) / 2 - h / 2;
    x0 = Math.max(0, Math.min(360 - w, x0)); y0 = Math.max(0, Math.min(180 - h, y0));
    const r = w / 90;
    let arrow = '';
    if (m.to) {
      const [a, b] = pts, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.25;
      arrow = `<path class="m-route" d="M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}" marker-end="url(#m-arr)"/>`;
    }
    const dots = pts.map((p, i) => `<circle class="m-ring" cx="${p[0]}" cy="${p[1]}" r="${r * 3.2}"/><circle class="m-dot${i ? ' m-to' : ''}" cx="${p[0]}" cy="${p[1]}" r="${r * 1.3}"/>`).join('');
    return `<svg class="locator" viewBox="${x0.toFixed(2)} ${y0.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}" role="img" aria-label="Map showing ${esc(m.place)}">
      <defs><marker id="m-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="m-arrhead"/></marker></defs>
      <rect class="m-sea" x="0" y="0" width="360" height="180"/>${grat(0, 0, 360, 180, 10)}<path class="m-land" d="${window.GEO_WORLD}"/>${arrow}${dots}</svg>`;
  }
  function world(ids) {
    const dots = ids.map((id) => {
      const m = G.meta[id];
      return `<a href="#c/${id}" class="m-link"><title>${esc(m.title)} (${esc(m.place)})</title><circle class="m-dot t${topicOf(dseOf(m.dse).topic).n}" cx="${X(m.lon)}" cy="${Y(m.lat)}" r="2.1"/></a>`;
    }).join('');
    return `<svg class="worldmap" viewBox="0 8 360 142" role="img" aria-label="World map of the case studies"><rect class="m-sea" x="0" y="0" width="360" height="180"/>${grat(0, 0, 360, 180, 30)}<path class="m-land" d="${window.GEO_WORLD}"/>${dots}</svg>`;
  }

  /* ---------- shared pieces ---------- */
  function caseCard(id, chosen) {
    const m = G.meta[id];
    return `<a class="ccard${chosen ? ' on' : ''}" href="#c/${id}">
      ${chosen ? '<span class="tag">Yours</span>' : ''}
      <strong>${esc(m.title)}</strong><span class="cplace">${esc(m.place)} · ${esc(m.when)}</span></a>`;
  }
  function dseBlock(d) {
    const my = mine()[d.ref];
    const order = my ? [my, ...d.options.filter((o) => o !== my)] : d.options;
    return `<section class="dse" id="d-${d.ref}">
      <p class="eyebrow">Detailed specific example · ${d.ref}</p>
      <h3>${esc(d.title)}</h3>
      <p class="need">The syllabus asks for: ${d.need.map((n) => esc(n)).join('; ')}.</p>
      <div class="cgrid">${order.map((id) => caseCard(id, id === my)).join('')}</div>
      <p class="hint">${my ? 'You chose one. Open another to compare, or change your choice on its page.' : 'Learn one of these well. Open one and press <b>Use this one</b> to save it as yours.'}</p>
    </section>`;
  }
  function reportButton(where) {
    return `<button type="button" class="report" data-report="${esc(where)}">Report a mistake</button>`;
  }

  /* ---------- pages ---------- */
  function home() {
    const q = load('geo-q', {});
    const card = (t) => {
      const done = t.sections.filter((s) => (q[s.ref] || []).length).length;
      const ex = G.dse.filter((d) => d.topic === t.n).length;
      return `<a class="tcard" href="#t/${t.n}">
        <span class="tnum">${two(t.n)}</span>
        <strong>${esc(t.title)}</strong>
        <span class="tblurb">${esc(t.blurb)}</span>
        <span class="tmeta">${t.sections.length} sections · ${ex} case stud${ex === 1 ? 'y' : 'ies'}${done ? ` · ${done}/${t.sections.length} practised` : ''}</span></a>`;
    };
    const p1 = G.topics.filter((t) => t.paper === 1), p2 = G.topics.filter((t) => t.paper === 2);
    const chosen = Object.keys(mine()).filter((k) => dseOf(k)).length;
    main.innerHTML = `
      <section class="hero">
        <div>
          <p class="eyebrow">Cambridge IGCSE Geography 0460 · exams 2027–2029</p>
          <h1>Geography</h1>
          <p class="lede">Notes for every point of the new syllabus, and three case studies to choose from for each of its sixteen detailed specific examples, every fact sourced.</p>
          <div class="hero-go"><a class="btn" href="#cases">Choose your case studies</a><a class="btn ghost" href="#mine">My case studies · ${chosen}/16</a></div>
        </div>
        <div class="hero-map">${world(Object.keys(G.meta))}</div>
      </section>
      <section class="paper"><h2>Paper 1 · Physical geography</h2><p class="psub">1 hour 45 minutes · 75 marks</p><div class="tgrid">${p1.map(card).join('')}</div></section>
      <section class="paper"><h2>Paper 2 · Human geography</h2><p class="psub">1 hour 45 minutes · 75 marks</p><div class="tgrid">${p2.map(card).join('')}</div></section>`;
    document.title = 'Geography | Fresh';
  }

  async function topic(n, ref) {
    const t = topicOf(n);
    if (!t) return go('home');
    document.title = `${t.title} | Geography | Fresh`;
    main.innerHTML = `<p class="loading">Loading ${esc(t.title)}…</p>`;
    const N = await notes(n);
    if (location.hash.split('/')[1] !== String(n)) return;
    const q = load('geo-q', {});
    const exs = G.dse.filter((d) => d.topic === t.n);
    const side = t.sections.map((s) => `<a href="#t/${n}/${s.ref}" data-sec="${s.ref}"><span>${s.ref}</span>${esc(s.title)}</a>`).join('') +
      (exs.length ? `<p class="side-h">Case studies</p>` + exs.map((d) => `<a href="#t/${n}/d-${d.ref}" data-sec="d-${d.ref}"><span>${d.ref}</span>${esc(d.title)}</a>`).join('') : '');
    const sec = (s, i) => {
      const S = N && N.sections[i];
      const done = q[s.ref] || [];
      const pts = S ? S.points.map((p) => `<article class="point" id="p-${p.ref}">
          <h3><span class="pref">${p.ref}</span>${esc(p.h)}</h3>
          ${p.body.map(para).join('')}
          ${p.terms && p.terms.length ? `<dl class="terms">${p.terms.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}
        </article>`).join('') : '<p class="soon">The notes for this section are being written.</p>';
      const qs = S && S.qs && S.qs.length ? `<div class="qs" data-ref="${s.ref}">
          <div class="qs-h"><strong>Quick questions</strong><span class="qs-n">${done.length}/${S.qs.length}</span></div>
          ${S.qs.map((x, j) => `<div class="qq${done.includes(j) ? ' shown' : ''}" data-j="${j}"><p class="qq-q">${x.q}</p>
            <button type="button" class="reveal">Show answer</button><div class="qq-a">${para(x.a)}</div></div>`).join('')}
        </div>` : '';
      const dses = exs.filter((d) => d.ref.startsWith(s.ref + '.')).map(dseBlock).join('');
      return `<section class="sec" id="s-${s.ref}"><p class="eyebrow">Section ${s.ref}</p><h2>${esc(s.title)}</h2>${pts}${qs}${dses}</section>`;
    };
    const prev = topicOf(t.n - 1), next = topicOf(t.n + 1);
    main.innerHTML = `
      <header class="thead"><a class="crumb" href="#home">All topics</a>
        <p class="eyebrow">Topic ${two(t.n)} · Paper ${t.paper}</p><h1>${esc(t.title)}</h1><p class="lede">${esc(t.blurb)}</p></header>
      <div class="tlay"><nav class="side" aria-label="In this topic">${side}</nav>
        <div class="tbody">${t.sections.map(sec).join('')}
          <div class="tfoot">${reportButton(`Topic ${t.n}: ${t.title}`)}</div>
          <nav class="pn">${prev ? `<a href="#t/${prev.n}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#t/${next.n}">${esc(next.title)} →</a>` : ''}</nav>
        </div></div>`;
    spy();
    if (ref) { const el = document.getElementById(ref.startsWith('d-') ? ref : `s-${ref}`); if (el) el.scrollIntoView(); }
  }

  /* highlight the section being read in the side list */
  let spyObs = null;
  function spy() {
    if (spyObs) spyObs.disconnect();
    if (!('IntersectionObserver' in window)) return;
    const links = [...main.querySelectorAll('.side a')];
    spyObs = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id.replace(/^s-/, '');
        links.forEach((a) => a.classList.toggle('here', a.dataset.sec === id));
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    main.querySelectorAll('.sec, .dse').forEach((el) => spyObs.observe(el));
  }

  function cases() {
    const my = mine();
    document.title = 'Case studies | Geography | Fresh';
    main.innerHTML = `
      <header class="thead"><p class="eyebrow">Detailed specific examples</p><h1>Case studies</h1>
        <p class="lede">The syllabus asks for sixteen detailed specific examples. For each one there are three to choose from: pick the one your teacher uses, or the one you find easiest to remember. Each has a fact box, the syllabus’s own points, numbers to learn, an exam question and its sources.</p></header>
      <div class="bigmap">${world(Object.keys(G.meta))}<p class="maphint">Every dot is a case study. Tap one to open it.</p></div>
      ${G.topics.filter((t) => G.dse.some((d) => d.topic === t.n)).map((t) => `
        <section class="ctopic"><h2><a href="#t/${t.n}">${two(t.n)} · ${esc(t.title)}</a></h2>
          ${G.dse.filter((d) => d.topic === t.n).map((d) => `<div class="crow"><div class="crow-h"><span class="pref">${d.ref}</span><strong>${esc(d.title)}</strong></div>
            <div class="cgrid">${d.options.map((id) => caseCard(id, my[d.ref] === id)).join('')}</div></div>`).join('')}
        </section>`).join('')}`;
  }

  function mineP() {
    const my = mine();
    const n = G.dse.filter((d) => my[d.ref]).length;
    document.title = 'My case studies | Geography | Fresh';
    main.innerHTML = `
      <header class="thead"><p class="eyebrow">Saved in this browser</p><h1>My case studies</h1>
        <p class="lede">${n ? `You have chosen ${n} of 16.` : 'You have not chosen any yet.'} Choose one for each example, then learn it: the fact box, the numbers and the exam question.</p></header>
      <ol class="mylist">${G.dse.map((d) => {
        const id = my[d.ref], m = id && G.meta[id];
        return `<li><span class="pref">${d.ref}</span><div><p class="my-t">${esc(d.title)}</p>
          ${m ? `<a class="my-c" href="#c/${id}"><strong>${esc(m.title)}</strong> · ${esc(m.place)}</a>` : `<a class="my-none" href="#t/${d.topic}/d-${d.ref}">Choose one →</a>`}</div></li>`;
      }).join('')}</ol>`;
  }

  async function casePage(id) {
    const m = G.meta[id];
    if (!m) return go('cases');
    const d = dseOf(m.dse), t = topicOf(d.topic);
    document.title = `${m.title} | Geography | Fresh`;
    main.innerHTML = `<p class="loading">Loading ${esc(m.title)}…</p>`;
    const C = await caseData(id);
    if (location.hash !== `#c/${id}`) return;
    const my = mine()[d.ref] === id;
    const src = (s) => (s && s.length ? `<sup class="cite">${s.map((i) => `<a href="#src-${i + 1}" data-src="${i + 1}">${i + 1}</a>`).join(',')}</sup>` : '');
    const others = d.options.filter((o) => o !== id);
    const head = `
      <header class="chead">
        <div><a class="crumb" href="#t/${t.n}/d-${d.ref}">${two(t.n)} · ${esc(t.title)}</a>
          <p class="eyebrow">${d.ref} · ${esc(d.title)}</p>
          <h1>${esc(m.title)}</h1><p class="cwhere">${esc(m.place)} · ${esc(m.when)}</p>
          <button type="button" class="btn use${my ? ' on' : ''}" data-use="${id}">${my ? '✓ Your case study' : 'Use this one'}</button></div>
        <figure class="cmap">${locator(m)}</figure>
      </header>`;
    if (!C) {
      main.innerHTML = head + `<p class="soon">This case study is being written and checked. Try ${others.map((o) => `<a href="#c/${o}">${esc(G.meta[o].title)}</a>`).join(' or ')}.</p>`;
      return;
    }
    const r = load('geo-r', {})[id] || [];
    const ans = load('geo-ans', {})[id] || '';
    main.innerHTML = head + `
      <div class="clay">
        <div class="cmain">
          <section class="facts"><h2>Key facts</h2><dl>${C.facts.map((f) => `<div><dt>${f.k}</dt><dd>${f.v}${src(f.s)}</dd></div>`).join('')}</dl></section>
          ${C.parts.map((p) => `<section class="part"><h2>${esc(p.h)}</h2><ul>${p.items.map((x) => `<li>${x.t}${src(x.s)}</li>`).join('')}</ul></section>`).join('')}
          <section class="recall" data-id="${id}"><div class="qs-h"><h2>Learn the numbers</h2><span class="qs-n">${r.length}/${C.recall.length}</span></div>
            <p class="hint">Say the answer in your head, then check.</p>
            ${C.recall.map((x, j) => `<div class="qq${r.includes(j) ? ' shown' : ''}" data-j="${j}"><p class="qq-q">${x.q}</p>
              <button type="button" class="reveal">Show answer</button><div class="qq-a">${para(x.a + src(x.s))}</div></div>`).join('')}
          </section>
          <section class="exam"><h2>Exam question</h2>
            <p class="exq">${C.exam.q} <b>[${C.exam.m}]</b></p>
            <label class="hint" for="ans">Write your answer first. It stays in this browser.</label>
            <textarea id="ans" rows="8" data-id="${id}" placeholder="Name the place, give the numbers, then evaluate.">${esc(ans)}</textarea>
            <details class="ms"><summary>Mark scheme and a full-mark answer</summary>
              <table class="levels">${C.exam.levels.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>
              <h3>A full-mark answer</h3>${para(C.exam.model)}</details>
          </section>
          <section class="sources"><h2>Sources</h2><ol>${C.sources.map((s, i) => `<li id="src-${i + 1}">${esc(s.t)}. <i>${esc(s.org)}</i>${s.date ? `, ${esc(s.date)}` : ''}. <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url.replace(/^https:\/\/(www\.)?/, '').slice(0, 60))}${s.url.length > 68 ? '…' : ''}</a></li>`).join('')}</ol>
            ${C.checked ? `<p class="checked">${esc(C.checked)}</p>` : ''}
            ${reportButton(`Case study ${id}: ${m.title}`)}</section>
        </div>
        <aside class="cside"><p class="side-h">Other choices for ${d.ref}</p>${others.map((o) => caseCard(o, false)).join('')}
          <p class="side-h">Sections</p>
          <a href="#c/${id}" data-jump="facts">Key facts</a>${C.parts.map((p, i) => `<a href="#c/${id}" data-jump="part-${i}">${esc(p.h)}</a>`).join('')}
          <a href="#c/${id}" data-jump="recall">Learn the numbers</a><a href="#c/${id}" data-jump="exam">Exam question</a><a href="#c/${id}" data-jump="sources">Sources</a></aside>
      </div>`;
    main.querySelectorAll('.part').forEach((el, i) => { el.id = `part-${i}`; });
    ['facts', 'recall', 'exam', 'sources'].forEach((c) => { const el = main.querySelector('.' + c); if (el) el.id = c; });
  }

  /* ---------- events ---------- */
  main.addEventListener('click', (e) => {
    const rv = e.target.closest('.reveal');
    if (rv) {
      const qq = rv.closest('.qq'), box = qq.parentElement, j = +qq.dataset.j;
      qq.classList.add('shown');
      const isRecall = box.classList.contains('recall');
      const key = isRecall ? 'geo-r' : 'geo-q', id = isRecall ? box.dataset.id : box.dataset.ref;
      const all = load(key, {}); const list = all[id] || [];
      if (!list.includes(j)) list.push(j);
      all[id] = list; save(key, all);
      const total = box.querySelectorAll('.qq').length;
      box.querySelector('.qs-n').textContent = `${list.length}/${total}`;
      if (list.length === total) earn(isRecall ? `geo:case:${id}` : `geo:sec:${id}`, isRecall ? 'Case study numbers learnt' : 'Quick practice completed');
      return;
    }
    const use = e.target.closest('[data-use]');
    if (use) {
      const id = use.dataset.use, ref = G.meta[id].dse, my = mine();
      if (my[ref] === id) delete my[ref]; else my[ref] = id;
      save('geo-mine', my);
      const on = my[ref] === id;
      use.classList.toggle('on', on); use.textContent = on ? '✓ Your case study' : 'Use this one';
      return;
    }
    const jump = e.target.closest('[data-jump]');
    if (jump) { e.preventDefault(); const el = document.getElementById(jump.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; }
    const cite = e.target.closest('[data-src]');
    if (cite) { e.preventDefault(); const el = document.getElementById('src-' + cite.dataset.src); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); } return; }
    const side = e.target.closest('.side a');
    if (side) {
      e.preventDefault();
      const s = side.dataset.sec, el = document.getElementById(s.startsWith('d-') ? s : `s-${s}`);
      history.replaceState(null, '', side.getAttribute('href'));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const rep = e.target.closest('[data-report]');
    if (rep) {
      const ref = `Fresh Geography · ${rep.dataset.report} · ${location.href}`;
      const done = () => { rep.textContent = 'Reference copied: paste it in the form'; window.open(FORM, '_blank', 'noopener'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ref).then(done, done); else done();
    }
  });
  let typing = 0;
  main.addEventListener('input', (e) => {
    if (e.target.id !== 'ans') return;
    clearTimeout(typing);
    typing = setTimeout(() => { const a = load('geo-ans', {}); a[e.target.dataset.id] = e.target.value; save('geo-ans', a); }, 400);
  });

  /* ---------- router ---------- */
  function go(h) { location.hash = h; }
  function route() {
    const h = location.hash.slice(1) || 'home';
    const [page, a, b] = h.split('/');
    document.querySelectorAll('[data-nav]').forEach((el) => el.classList.toggle('on', el.dataset.nav === (page === 't' ? 'home' : page === 'c' ? 'cases' : page)));
    if (spyObs) { spyObs.disconnect(); spyObs = null; }
    if (page === 't' && a) topic(a, b);
    else if (page === 'c' && a) casePage(a);
    else if (page === 'cases') cases();
    else if (page === 'mine') mineP();
    else if (/^topic-\d+$/.test(page)) go('home');
    else home();
    if (!(page === 't' && b)) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  route();
})();
