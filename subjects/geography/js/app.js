/* Fresh Geography: shell, router and views. Same format as Quilio Chemistry (by way of IELTS): stage, topic, lesson, Check yourself.
   Stages: Paper 1 (topics 1–5), Paper 2 (topics 6–10), Paper 4 (geographical investigations) and Skills.
   Lessons are text in src/*.txt (format at the top of js/parse.js); data/tree.json is the lesson list (build.mjs).
   Case studies: data/index.js (the sixteen detailed specific examples and the choices for each), data/cases/<id>.js.
   Hash routes: #start, #geography (all papers), #paper1 …, #paper1-t3 (a topic), #s3-2 (a lesson), #cases, #mine, #c/<id>,
   #mocks, #mock/<paper> (js/mock.js, loaded only then), #glossary, #flashcards, #about, #diagrams (every diagram and simulation), #fig/<id> (one of them on its own page).
   Diagrams and simulations: "!fig <id>" in a lesson's notes; js/fig.js draws them from js/figs/<file>.js, loaded only when needed. The v1 routes #home and #t/<n>[/<ref>] still lead to the same place.
   Saved in this browser only: geo.done (finished lessons), geo.last (the last lesson), geo.cards (flashcards),
   geo.q {lesson: [questions answered]} (the Planner counts these), geo-mine {example: case study}, geo-r {case: [numbers shown]},
   geo-ans {case: the student's exam answer}, geo.mock.<paper> and geo.mocks (mock papers, js/mock.js), and geo-q, the v1 site's quick questions (still counted by the Planner). */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRESH_HOME = '../../', V = '13', FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSc_8ioC7F7BED2YTUUcIjAxT7wgwqNl1rlnFD_5AycTYJHChg/viewform';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar'), startEl = $('#start'), KW = window.GeoKw, GEO = window.GEO;
  const qBox = $('#q'), fitQ = () => { const w = qBox.clientWidth; qBox.placeholder = w > 290 ? 'Search lessons, terms and places' : w > 205 ? 'Search lessons and terms' : 'Search'; };
  window.addEventListener('resize', fitQ);
  let IDX = null, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], FIGS = {}, FIGL = [], files = {}, CUR = null, cleanups = [];
  const done = new Set(store.get('geo.done', []));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  /* the layout is Chemistry's (../format.css, with css/calm.css); every page opens on its own piece of land (js/scenes.js, with the kit in js/land.js) */
  const Art = window.GeoArt, artOf = T => ({ p4: 'f', sk: 'k' }[T.stage.id] || 't') + T.n;
  // the scene's colour made clear and bright, for tinting boxes (a dark hue mixed with white only goes grey)
  const vivid = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m || 1, a = M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return `hsl(${Math.round(a * 60)} 72% 46%)`; };
  const tint = id => { const c = Art.look[id] || Art.look.home; return `--deep:${c[0]};--hue:${c[1]};--viv:${vivid(c[1])}`; };
  const caseArt = d => ({ '4.4.3': 'quake', '2.3.8': 'reef', '9.3.5': 'tour' }[d.ref] || 't' + d.topic);   // the picture for an example its topic's scene would not suit
  const PAPER = { p1: 'p1', p2: 'p2', p4: 'f2', sk: 'k1' };   // a paper's picture
  const hue = x => tint(x.stage ? artOf(x) : PAPER[x.id]);
  const pic = (id, cls = 'qa') => `<span class="${cls} pic" aria-hidden="true">${Art.tile(id)}</span>`;
  const shot = L => `<span class="pic" aria-hidden="true">${Art.detail(L.id) || Art.tile(artOf(L.topic))}</span>`;   // a lesson's own picture
  const pin = n => `<i class="pin"><span>${n}</span></i>`;   // numbers stand on map pins
  // the top of every page: its scene edge to edge, with the words on the calm side; o.art is a picture of the page's own (a map, a lesson's part of the scene)
  const hero = (id, inner, o = {}) => `${o.crumbs || ''}<header class="page-head band ${o.cls || ''}"><div class="band-art" aria-hidden="true">${o.art || Art.scene(id)}</div><div class="band-in">${inner}</div>${o.side || ''}</header>`;
  const pageOf = (id, head, body, cls = '') => `<div class="page ${cls}" style="${id.startsWith ? tint(id) : id.css}">${head}${body}</div>`;
  const meter = (a, b) => `<div class="meter"><i style="--v:${pc(a, b)}%"></i></div>`;
  // progress is a route with a stop for each lesson, filled in as they are done
  const way = (Ls, word = 'lessons done') => { const n = Ls.filter(l => done.has(l.id)).length; return `<span class="way"><span class="route" aria-hidden="true">${Ls.map(l => `<i${done.has(l.id) ? ' class="on"' : ''}></i>`).join('')}</span><small>${n} of ${Ls.length} ${word}</small></span>`; };
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const earn = (n, label, key) => { try { const P = window.FreshPoints; if (P && !(P.hasClaim && P.hasClaim('Geography', key))) void P.earn('Geography', n, label, key); } catch (e) { } };
  const mine = () => store.get('geo-mine', {});
  const dseOf = ref => GEO.dse.find(d => d.ref === ref);
  const cutAt = t => t.length < 160 || /[.!?]$/.test(t) ? t : t.replace(/[\s,;:]*\S*$/, '') + '…';   // the build cuts a long first sentence at 160 characters
  const lessonOfDse = ref => BY['s' + ref.split('.').slice(0, 2).join('-')];

  /* ---------- text ---------- */
  function inline(s) {
    if (!s) return '';
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
  }
  const plain = s => String(s || '').replace(/\*\*/g, '');
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'In the exam', note: 'Note', analogy: 'Picture it' };
  const ICON = { key: '<circle cx="8" cy="12" r="4.5"/><path d="M12.5 12H21M17.5 12v4"/>', warn: '<path d="M12 4 2.8 20h18.4zM12 10v4.5M12 17.2v.1"/>', exam: '<path d="m4 20 1-4L16 5l3 3L8 19zM14 7l3 3"/>', analogy: '<path d="M3 19 9 8l4 7 3-4 5 8z"/>' };
  const lbl = k => `<span class="lbl">${ICON[k] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>` : ''}${LBL[k] || 'Note'}</span>`;
  function table(rows) {
    const head = rows[0], body = rows.slice(1), rh = head[0] === '';
    return `<div class="tb-wrap"><table class="${rh ? 'rowhead' : ''}"><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map((c, i) => `<${rh && i === 0 ? 'th' : 'td'}>${inline(c)}</${rh && i === 0 ? 'th' : 'td'}>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  const word = d => ({ term: d[1], mean: d[2] });
  const figFile = id => { const m = /^s(\d+)-/.exec(id); return m ? 't' + m[1] : id[0] === 'f' ? 'p4' : id[0] === 'k' ? 'sk' : ''; };
  const figHolder = (id, lesson) => `<figure class="gfig" id="fig-${esc(id)}" data-fig="${esc(id)}" data-file="${figFile(lesson)}"><div class="gfig-wait">${FIGS[id] ? esc(FIGS[id].t) : 'Diagram'}</div></figure>`;
  function figsUp(check) {   // draws the figures on the page once js/fig.js has loaded
    if (!$('.gfig[data-fig]', view)) return;
    script('js/fig.js').then(ok => { if (!ok || !check()) return; cleanups.push(window.GeoFig.mountAll(view)); });
  }
  function blocks(B, L) {   // the first diagram of each idea is in view; the others wait under their names, so the page stays short
    let h = '', sec = 0, figs = 0;
    B.forEach((b, i) => {
      const defs = b[0] === 'def', first = defs && (B[i - 1] || [])[0] !== 'def', last = defs && (B[i + 1] || [])[0] !== 'def';   // terms in a row sit together
      if (first) h += '<div class="terms">';
      switch (b[0]) {
        case 'h2': sec++; figs = 0; h += `<h2 id="sec-${sec}" data-secno="${sec}">${pin(sec)}<span>${inline(b[1])}</span></h2>`; break;
        case 'h3': h += `<h3>${inline(b[1])}</h3>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'tb': h += table(b[1]); break;
        case 'eq': h += `<p class="eqn">${inline(b[1])}</p>`; break;
        case 'ex': h += `<div class="ex"><div><p class="ex-t">${inline(b[1])}</p>${b[2] ? `<p class="ex-n">${inline([b[2], b[3]].filter(Boolean).join(' | '))}</p>` : ''}</div></div>`; break;
        case 'def': h += `<div class="call def"><b class="term">${esc(b[1])}</b> ${inline(b[2])}</div>`; break;
        case 'case': { const d = dseOf(b[1]); if (d) h += dseBlock(d); break; }
        case 'fig': if (L) h += figs++ ? `<details class="more-figs"><summary><span>${esc(FIGS[b[1]] ? FIGS[b[1]].t : 'Diagram')}</span><small>${FIGS[b[1]] && FIGS[b[1]].k === 'sim' ? 'Simulation' : 'Diagram'}</small></summary><div>${figHolder(b[1], L.id)}</div></details>` : figHolder(b[1], L.id); break;
        case 'mol': break;
        default: h += `<div class="call ${b[0]}">${lbl(b[0])}${inline(b[1])}</div>`;
      }
      if (last) h += '</div>';
    });
    return h;
  }

  /* ---------- data ---------- */
  const texts = {}, parts = {};
  const fileText = f => texts[f] || (texts[f] = fetch(f).then(r => { if (!r.ok) { console.warn('Geography: missing', f, r.status); return ''; } return r.text(); }).catch(e => { console.warn('Geography: failed', f, e); delete texts[f]; return ''; }));
  function apply(S, G) {
    S.all.forEach(L => { const g = G[L.id]; if (!g || L.applied) return; L.applied = true; L.secs = g.b.filter(b => b[0] === 'h2').map(b => b[1]); L.defs = g.b.filter(b => b[0] === 'def').map(word);
      L.secs.forEach(x => SEARCH.push({ L, t: x, k: 1, hay: plain(x).toLowerCase() })); L.defs.forEach(d => SEARCH.push({ L, t: `${d.term}: ${plain(d.mean)}`, k: 2, hay: `${d.term} ${d.mean}`.toLowerCase() })); });
  }
  function stageData(S) {
    return files[S.id] || (files[S.id] = Promise.all(S.files.map(fileText)).then(ts => { const G = {}; ts.forEach(t => Guide.parseGuides(t, G)); apply(S, G); return G; }).catch(e => { delete files[S.id]; throw e; }));
  }
  function lectData(L) {
    const S = L.stage; if (files[S.id] || !L.f || !L.f.length) return stageData(S);
    const key = S.id + ':' + L.f.join(',');
    return parts[key] || (parts[key] = Promise.all(L.f.map(i => fileText(S.files[i]))).then(ts => { const G = {}; ts.forEach(t => Guide.parseGuides(t, G)); apply(S, G); return G; }));
  }
  const allData = () => Promise.all(IDX.stages.map(stageData));
  const here = h => decodeURIComponent(location.hash.slice(1)) === h;
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  const allWords = () => { const seen = new Set(); return ALL.flatMap(L => (L.defs || []).map(d => ({ ...d, L }))).filter(w => { const k = w.term.toLowerCase(); return !seen.has(k) && seen.add(k); }); };
  const scripts = {};
  function script(src) {
    if (!scripts[src]) scripts[src] = new Promise(ok => { const el = document.createElement('script'); el.src = `${src}?v=${V}`; el.onload = () => ok(true); el.onerror = () => { delete scripts[src]; ok(false); }; document.head.appendChild(el); });
    return scripts[src];
  }
  const fewest = () => Math.min(...GEO.dse.map(d => d.options.length));   // how many case studies every example has at least
  const caseData = id => script(`data/cases/${id}.js`).then(() => GEO.cases[id]);
  // a case study's exam question answered at each level (data/levels.js): Level 1 for its example, Level 2 from its own model, Level 3 the model
  const caseLevels = (C, id, d) => {
    const LV = GEO.levels, l1 = LV && d && LV.dse[d.ref], l2 = LV && LV.cases[id]; if (!l1 || !l2) return '';
    const band = n => (C.exam.levels.find(l => l[0].startsWith('Level ' + n)) || ['Level ' + n])[0];
    return `<h3>Answers at each level</h3><div class="lvls">${[l1, l2, C.exam.model].map((a, k) => `<div class="lvl lvl-${k + 1}"><span class="lvl-tag">${esc(band(k + 1))}${k === 2 ? ' · full-mark answer' : ''}</span><div class="lvl-a">${k === 2 ? a : `<p>${a}</p>`}</div><p class="lvl-why"><b>Why it is Level ${k + 1}.</b> ${LV.why[k + 1]}</p></div>`).join('')}</div>`;
  };
  const worldReady = () => script('js/world.js');

  /* ---------- maps (equirectangular: x = lon + 180, y = 90 − lat) ---------- */
  const X = lon => lon + 180, Y = lat => 90 - lat;
  function grat(x0, y0, w, h, step) {
    let d = '';
    for (let x = Math.ceil(x0 / step) * step; x <= x0 + w; x += step) d += `M${x} ${y0}V${y0 + h}`;
    for (let y = Math.ceil(y0 / step) * step; y <= y0 + h; y += step) d += `M${x0} ${y}H${x0 + w}`;
    return `<path class="m-grat" d="${d}"/>`;
  }
  function locator(m) {
    const pts = [[X(m.lon), Y(m.lat)]]; if (m.to) pts.push([X(m.to[1]), Y(m.to[0])]);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    let w = Math.max(56, (Math.max(...xs) - Math.min(...xs)) * 1.6), h = w * 0.56;
    if ((Math.max(...ys) - Math.min(...ys)) * 1.6 > h) { h = (Math.max(...ys) - Math.min(...ys)) * 1.6; w = h / 0.56; }
    let x0 = (Math.max(...xs) + Math.min(...xs)) / 2 - w / 2, y0 = (Math.max(...ys) + Math.min(...ys)) / 2 - h / 2;
    x0 = Math.max(0, Math.min(360 - w, x0)); y0 = Math.max(0, Math.min(180 - h, y0));
    const r = w / 90; let arrow = '';
    if (m.to) { const [a, b] = pts, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.25; arrow = `<path class="m-route" d="M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}" marker-end="url(#m-arr)"/>`; }
    const dots = pts.map((p, i) => `<circle class="m-ring" cx="${p[0]}" cy="${p[1]}" r="${r * 3.2}"/><circle class="m-dot${i ? ' m-to' : ''}" cx="${p[0]}" cy="${p[1]}" r="${r * 1.3}"/>`).join('');
    return `<svg class="locator" viewBox="${x0.toFixed(2)} ${y0.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map showing ${esc(m.place)}">
      <defs><marker id="m-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="m-arrhead"/></marker></defs>
      <rect class="m-sea" x="0" y="0" width="360" height="180"/>${grat(0, 0, 360, 180, 10)}<path class="m-land" d="${window.GEO_WORLD || ''}"/>${arrow}${dots}</svg>`;
  }
  function world(ids) {
    const dots = ids.map(id => { const m = GEO.meta[id], d = dseOf(m.dse); return `<a href="#c/${id}" class="m-link"><title>${esc(m.title)} (${esc(m.place)})</title><circle class="m-dot ${d.topic <= 5 ? 'phys' : 'hum'}" cx="${X(m.lon)}" cy="${Y(m.lat)}" r="2.1"/></a>`; }).join('');
    return `<svg class="worldmap" viewBox="0 8 360 142" role="img" aria-label="World map of the case studies"><rect class="m-sea" x="0" y="0" width="360" height="180"/>${grat(0, 0, 360, 180, 30)}<path class="m-land" d="${window.GEO_WORLD || ''}"/>${dots}</svg>`;
  }

  /* ---------- case-study pieces ---------- */
  function caseCard(id, chosen) {
    const m = GEO.meta[id];
    return `<a class="gc-card${chosen ? ' on' : ''}" href="#c/${id}">${chosen ? '<span class="gc-yours">Yours</span>' : ''}<strong>${esc(m.title)}</strong><span>${esc(m.place)} · ${esc(m.when)}</span></a>`;
  }
  function dseBlock(d) {
    const my = mine()[d.ref], order = my ? [my, ...d.options.filter(o => o !== my)] : d.options;
    return `<section class="gc-dse" id="d-${d.ref}" style="${tint(caseArt(d))}">${pic(caseArt(d), 'gc-pic')}<div><p class="lbl">Case study ${d.ref}</p><h3>${esc(d.title)}</h3>
      <p class="gc-need">The syllabus asks for: ${d.need.map(esc).join('; ')}.</p>
      <div class="gc-grid">${order.map(id => caseCard(id, id === my)).join('')}</div>
      <p class="gc-hint">${my ? 'You chose one. Open another to compare, or change your choice on its page.' : `Learn one of these ${d.options.length} well. Open one and press <b>Use this one</b> to save it as yours.`}</p></div></section>`;
  }
  const reportBtn = where => `<button type="button" class="chip report" data-report="${esc(where)}">Report a mistake</button>`;

  /* ---------- start screen ---------- */
  let picOn = null;   // the picture on the first screen (js/wow.js), loaded the first time this screen is shown
  function picShow() {
    if (picOn) return; picOn = document.createElement('script'); picOn.src = 'js/wow.js?v=1'; picOn.onload = () => { window.geoPic = window.GeoWow.start($('#startPic')); }; document.head.append(picOn);
  }
  function startShow() {
    startEl.hidden = false; bar.hidden = true; view.hidden = true; view.innerHTML = ''; startEl.scrollTop = 0;
    const last = BY[store.get('geo.last', '')]; FreshStart.go(last && { href: '#' + last.id, code: last.code, title: last.title });
    picShow();
    FreshStart.cards([
      ['#cases', pic('mine', ''), 'Case studies', `At least ${fewest()} to choose from for each of the ${GEO.dse.length} examples.`],
      ['#mocks', pic('mocks', ''), 'Mock papers', 'A full Paper 1, 2 or 4, with a timer you can pause.'],
      ['../key-notes/#geography', pic('gloss', ''), 'Key notes', 'The points to know for every part.'],
      ['#diagrams', pic('figs', ''), 'Diagrams', `${FIGL.length} to label, move and test yourself on.`]]);
  }
  function startHide() { startEl.hidden = true; bar.hidden = false; view.hidden = false; fitQ(); }
  function paint() {
    $('#stagePick').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}">${S.label}</a>`).join('') + '<a href="#a-level">A Level</a>';
    $('#tabs').innerHTML = IDX.stages.map(S => `<a href="#${S.hash}" style="${hue(S)}">${S.label}</a>`).join('');
  }

  /* ---------- one question and the case studies, at the foot of the course page ---------- */
  let hmQ = null;
  async function hmQuestion() {
    const box = $('#hmQ'); if (!box) return; box.innerHTML = '<p class="def-wait">Finding a question…</p>';
    const last = BY[store.get('geo.last', '')], S = (last && last.stage) || IDX.stages[Math.random() * 2 | 0];
    try {
      const G = await stageData(S), pool = S.all.filter(l => G[l.id] && G[l.id].c.length);
      if (!pool.length) { box.innerHTML = '<p class="def-wait">Questions for this paper are on their way.</p>'; return; }
      const L = pool[Math.random() * pool.length | 0], rec = G[L.id], q = rec.c[Math.random() * rec.c.length | 0];
      hmQ = { L, q };
      box.innerHTML = `<p class="hm-q-from" style="${hue(L.topic)}">${S.label} ${L.code} · ${esc(L.title)}</p><p class="hm-q-text">${inline(q.q)}</p><div class="opts">${q.o.map((o, k) => `<button type="button" data-hmo="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div>`;
    } catch (e) { box.innerHTML = '<p class="def-wait">The question did not load. Check your connection.</p>'; }
  }
  function myCases() {
    const my = mine(), n = GEO.dse.filter(d => my[d.ref]).length;
    return `<header><h2>${n ? `${n} of ${GEO.dse.length} case studies chosen` : 'Choose your case studies'}</h2></header>
      <p class="hm-note">The syllabus asks for ${GEO.dse.length} detailed specific examples. There are at least ${fewest()} to choose from for each, every fact with its source. Pick the one your teacher uses, or the one you remember best.</p>
      ${meter(n, GEO.dse.length)}<div class="hm-row"><a class="btn small" href="#cases">See them all ${ARROW}</a>${n ? '<a class="chip" href="#mine">My case studies</a>' : ''}</div>`;
  }
  const TRY = () => `<section id="hmTry" class="hm-sec hm-two">
        <div class="hm-card panel"><header><h2>Can you get this one?</h2></header><div id="hmQ"></div><div class="hm-row"><button type="button" class="chip" data-hm="q">Another question</button></div></div>
        <div class="hm-card panel" id="hmCases">${myCases()}</div>
      </section>`;
  function tryIt() {
    $('#hmTry').addEventListener('click', e => {
      if (e.target.closest('[data-hm]')) { hmQuestion(); return; }
      const o = e.target.closest('[data-hmo]'); if (o && hmQ) {
        const q = hmQ.q, pick = +o.dataset.hmo, ok = pick === q.a, fb = $('#hmQ .fb');
        $$('#hmQ .opts button').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
        fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)} <a href="#${hmQ.L.id}">Read the lesson ${ARROW}</a>`;
      }
    });
    hmQuestion();
  }

  /* ---------- views ---------- */
  function crumbs(ps) { return `<nav class="crumbs" aria-label="Breadcrumb">${ps.map((p, i) => i === 0 ? `<a href="${p[0]}">${p[1]}</a>` : `<span>${p[0] ? `<a href="${p[0]}">${p[1]}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }

  function vAbout() {
    document.title = 'About · Geography | Fresh';
    const nT = IDX.stages.reduce((a, s) => a + s.topics.length, 0), nS = ALL.reduce((a, l) => a + l.ns, 0);
    view.innerHTML = pageOf('about', hero('about', `<h1>About Geography on Fresh</h1><p>Lessons for Cambridge IGCSE Geography 0460, for exams in 2027, 2028 and 2029, in the same format as Quilio Chemistry: papers, numbered topics and lessons, each ending in Check yourself.</p>`, { crumbs: crumbs([['#geography', 'Geography'], ['', 'About']]) }), `
      <div class="facts">${[[IDX.stages.length, 'parts'], [nT, 'topics'], [ALL.length, 'lessons'], [nS, 'ideas explained'], [Object.keys(GEO.meta).length, 'case studies']].map(f => `<div class="fact panel"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>
      <div class="prose panel">
        <section><h2>How it is organised</h2>
        <ul>${IDX.stages.map(s => `<li><a href="#${s.hash}"><strong>${s.label}: ${esc(s.name)}</strong></a> (${esc(s.years)}): ${esc(s.sub)}. ${plural(s.topics.length, 'topic')}, ${plural(s.all.length, 'lesson')}.</li>`).join('')}</ul>
        </section><section><h2>Honest notes</h2>
        <ul><li>The notes follow the syllabus point by point. Your school chooses which case studies it teaches: when you know them, pick those under <a href="#mine">My case studies</a>.</li><li>Every fact in a case study cites its source, and each was checked a second time by a separate pass. If you find a mistake, use Report a mistake: it copies where you are and opens the form.</li><li>The questions are original, written in the style of the exam. Nothing is copied from past papers.</li><li>Written answers are marked by looking for key words, so always compare yours with the model answer.</li><li>Fresh is not connected with Cambridge. Your ticks, choices and answers stay in this browser only.</li></ul></section>
      </div>`, 'pg-about');
  }

  const resume = () => { const last = BY[store.get('geo.last', '')]; return last ? `<div class="resume panel"><div><span class="kicker">Carry on where you stopped</span><b>${last.stage.label} ${last.code} · ${esc(last.title)}</b></div><a class="btn small" href="#${last.id}">Open lesson ${ARROW}</a></div>` : ''; };
  const tool = (h, id, b, t) => `<a class="ps-cta-card panel" href="${h}" style="${tint(id)}">${pic(id)}<b>${b}</b><span>${t}</span></a>`;
  // a topic is a wide strip of its own land
  const strip = T => { const n = T.lectures.filter(l => done.has(l.id)).length; return `<a class="strip" href="#${T.hash}" style="${hue(T)}"><span class="band-art" aria-hidden="true">${Art.scene(artOf(T))}</span>${pin(T.n)}<span class="strip-t"><b>${esc(T.title)}</b><small>${plural(T.lectures.length, 'lesson')}${n ? ` · ${n === T.lectures.length ? 'all' : n} done` : ''}</small></span></a>`; };
  function vHome() {
    document.title = 'Geography | Fresh'; const d = ALL.filter(l => done.has(l.id)).length;
    view.innerHTML = pageOf('home', hero('home', `<p class="kicker">Cambridge IGCSE 0460</p><h1>IGCSE Geography</h1><p>Pick a topic, then a lesson. The case studies for each topic sit inside its lessons.</p><div class="hm-row"><a class="chip" href="../key-notes/#geography">Key notes ${ARROW}</a><a class="chip" href="#a-level">A Level ${ARROW}</a></div><div class="way">${meter(d, ALL.length)}<small>${d} of ${ALL.length} lessons done</small></div>`), `
      ${resume()}
      ${IDX.stages.map(S => `<section class="paper" style="${hue(S)}" aria-label="${S.label}"><header><h2><a href="#${S.hash}">${S.label}: ${esc(S.name)} ${ARROW}</a></h2>${way(S.all)}</header><div class="strips">${S.topics.map(strip).join('')}</div></section>`).join('')}
      <div class="ps-cta">${tool('#cases', 'mine', 'Case studies', `At least ${fewest()} to choose from for each of the ${GEO.dse.length} examples.`)}${tool('#mocks', 'mocks', 'Mock papers', 'A full Paper 1, 2 or 4, with a timer you can pause.')}${tool('#diagrams', 'figs', 'Diagrams', `${FIGL.length} to label, move and test yourself on.`)}${tool('#flashcards', 'cards', 'Flashcards', 'See the term, say what it means, flip.')}</div>${TRY()}`, 'pg-home');
    tryIt();
  }

  const lectRow = l => `<li><a href="#${l.id}" class="${done.has(l.id) ? 'is-done' : ''}"><span class="tick">${TICK}</span><b>${l.code}</b><span>${esc(l.title)}</span></a></li>`;
  function vStage(S) {
    document.title = `${S.label} · Geography | Fresh`;
      view.innerHTML = pageOf({ css: hue(S) }, hero(PAPER[S.id], `<p class="kicker">${esc(S.years)}</p><h1>${S.label}: ${esc(S.name)}</h1><p>${esc(S.sub)}. ${esc(S.source)}</p>${S.id === 'sk' ? '' : `<div class="hm-row"><a class="chip" href="#mock/${S.id}">Sit a mock ${S.label} ${ARROW}</a></div>`}${way(S.all)}`, { crumbs: crumbs([['#geography', 'Geography'], ['', S.label]]) }), `
      <div class="lands">${S.topics.map(T => `<section class="land panel" style="${hue(T)}">${strip(T)}<ol class="lect-list">${T.lectures.map(lectRow).join('')}</ol></section>`).join('')}</div>${nextStage(S)}`, 'pg-stage');
  }
  // the end of a page: a wide picture card for the next place
  const onCard = (href, small, title, p, style) => `<a class="on-card" href="${href}" style="${style}"><span class="band-art" aria-hidden="true">${p}</span><span class="strip-t"><small>${small}</small><b>${esc(title)}</b></span>${ARROW}</a>`;
  const nextStage = S => { const n = IDX.stages[IDX.stages.indexOf(S) + 1]; return n ? onCard('#' + n.hash, 'Next', `${n.label}: ${n.name}`, Art.scene(PAPER[n.id]), hue(n)) : onCard('#mocks', 'When you are ready', 'Mock papers', Art.scene('mocks'), tint('mocks')); };

  function vTopic(T) {
    const S = T.stage, all = IDX.stages.flatMap(x => x.topics), next = all[all.indexOf(T) + 1];
    const exs = (S.id === 'p1' || S.id === 'p2') ? GEO.dse.filter(d => String(d.topic) === T.n) : [];
    document.title = `${T.title} · Geography | Fresh`;
    view.innerHTML = pageOf(artOf(T), hero(artOf(T), `<p class="kicker">${S.label} · Topic ${T.n}</p><h1>${esc(T.title)}</h1><p>${plural(T.lectures.length, 'lesson')}${exs.length ? `, and ${exs.length === 1 ? 'a case study' : exs.length + ' case studies'} to choose` : ''}. Work through them in order.</p>${way(T.lectures)}`, { crumbs: crumbs([['#geography', 'Geography'], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]]) }), `
      <div class="cards">${T.lectures.map(l => `<a class="lcard panel" href="#${l.id}">${shot(l)}<div class="lcard-top"><b>${l.code}</b>${done.has(l.id) ? `<span class="tick is-done" title="Done">${TICK}</span>` : ''}</div><h3>${esc(l.title)}</h3><p>${esc(cutAt(l.blurb))}</p><div class="lcard-foot"><span>${l.mins} min read</span><span>${plural(l.q, 'question')}</span>${l.fg && l.fg.length ? `<span>${plural(l.fg.length, 'diagram')}</span>` : ''}</div></a>`).join('')}</div>
      ${exs.length ? `<section class="tp-cases"><h2>Case studies in this topic</h2>${exs.map(dseBlock).join('')}</section>` : ''}
      ${next ? onCard('#' + next.hash, next.stage === S ? 'Next topic' : `Next: ${next.stage.label}`, `${next.n} ${next.title}`, Art.scene(artOf(next)), hue(next)) : nextStage(S)}`, 'pg-topic');
    stageData(S).catch(() => { });   // so the first lesson opens at once
  }

  function quizHtml(rec) {
    let h = '';
    rec.c.forEach((q, i) => { h += `<div class="q" data-k="c" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>1 mark</i></div><div class="opts">${q.o.map((o, k) => `<button type="button" data-o="${k}">${inline(o)}</button>`).join('')}</div><div class="fb" hidden></div></div>`; });
    rec.q.forEach((q, i) => { h += `<div class="q" data-k="q" data-i="${i}"><div class="q-top"><p>${inline(q.q)}</p><i>${plural(q.k, 'mark')}</i></div><textarea id="qq-${i}" aria-label="Your answer" placeholder="Write your answer, then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">${q.lv ? 'Mark scheme and levels' : 'Show mark scheme'}</button></div><div class="fb" hidden></div>${q.lv ? '<div class="lvls" hidden></div>' : ''}</div>`; });
    return h;
  }

  // goes to a place in the lesson and keeps it in view while the diagrams above it are drawn, unless the student moves first
  function stay(el) {
    const go = () => el.scrollIntoView({ behavior: 'instant', block: 'start' }), ends = ['wheel', 'touchstart', 'keydown', 'pointerdown']; go(); if (!window.ResizeObserver) return;
    const ro = new ResizeObserver(go), off = () => { ro.disconnect(); clearTimeout(t); ends.forEach(k => removeEventListener(k, off, true)); }, t = setTimeout(off, 5000);
    ro.observe($('#lectBody')); ends.forEach(k => addEventListener(k, off, { capture: true, passive: true })); cleanups.push(off);
  }

  const navTo = l => l && { href: '#' + l.id, code: l.code, title: l.title, pic: shot(l) };
  function navOf(L, prev, next) {   // the lesson bar, the end card and the arrow keys (../nav.js), on across topics and papers
    const T = L.topic; FreshNav.lesson({ head: '.lect-head h1', up: { href: '#' + T.hash, title: T.title }, code: L.code, title: L.title, prev: navTo(prev), next: navTo(next), list: T.lectures.map(l => ({ href: '#' + l.id, code: l.code, title: l.title, done: done.has(l.id), on: l === L })) });
    const on = $('.rail.side a.is-on'), box = on && on.closest('.rail'); if (box && box.scrollHeight > box.clientHeight) box.scrollTop = Math.max(0, on.offsetTop - box.clientHeight / 2);
  }
  async function vLecture(L, dse) {
    const S = L.stage, T = L.topic, k = ALL.indexOf(L), prev = ALL[k - 1], next = ALL[k + 1]; store.set('geo.last', L.id); CUR = null;
    document.title = `${L.title} · Geography | Fresh`;
    const side = `<aside class="rail side" aria-label="Lessons in this topic"><div class="rail-box panel"><h4>${S.label} · Topic ${T.n}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"><b>${l.code}</b><span>${esc(l.title)}</span></a>`).join('')}<h4>Go to</h4><a href="#${T.hash}" class="go">Topic ${T.n} overview</a><a href="#${S.hash}" class="go">All ${S.label} topics</a><a href="#cases" class="go">Case studies</a></div></aside>`;
    view.innerHTML = `<div class="lecture" style="${hue(T)}">${side}<article class="sheet"><header class="lect-head band"><div class="band-art" aria-hidden="true">${Art.detail(L.id) || Art.scene(artOf(T))}</div><div class="band-in">${crumbs([['#geography', 'Geography'], ['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]])}
      <h1>${esc(L.title)}</h1><div class="lect-tags"><span class="tag">${S.label} ${L.code}</span><span>${L.mins} min read</span><span>${plural(L.q, 'question')}</span>${L.fg && L.fg.length ? `<span>${plural(L.fg.length, 'diagram')}</span>` : ''}</div></div></header><div class="first-look" id="firstLook"><span class="lbl">First look</span>Loading the lesson…</div><div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lesson"><div class="rail-box panel" id="tocBox"><h4>In this lesson</h4></div></aside></div>`;
    navOf(L, prev, next);
    let rec;
    try { rec = (await lectData(L))[L.id]; } catch (e) { rec = null; }
    if (!here(L.id) && !dse) return;
    if (!rec) { $('#firstLook').innerHTML = '<span class="lbl">Could not load</span>This lesson did not load. Check your connection and <a href="#' + L.id + '" data-act="retry">try again</a>.'; return; }
    CUR = { L, rec };
    const cases = rec.b.filter(b => b[0] === 'case').map(b => dseOf(b[1])).filter(Boolean);
    const toc = L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><span>${i + 1}. ${inline(x)}</span></a>`).join('') + cases.map(d => `<a href="#${L.id}" data-jump="d-${d.ref}"><span>Case study: ${esc(d.title)}</span></a>`).join('') + (rec.m.length ? `<a href="#${L.id}" data-jump="quickBlock"><span>Quick questions</span></a>` : '') + (L.q ? `<a href="#${L.id}" data-jump="quizBlock"><span>Check yourself</span></a>` : '');
    $('#tocBox').innerHTML = '<h4>In this lesson</h4>' + toc;
    $('#firstLook').innerHTML = `<span class="lbl">First look</span>${rec.s ? inline(rec.s) : esc(L.blurb || '')}`;
    const isDone = done.has(L.id);
    $('#lectBody').innerHTML = `
      <details class="more-figs jump"><summary><span>In this lesson</span></summary><div class="rail">${toc}</div></details>
      <div class="notes">${blocks(rec.b, L)}</div>
      ${rec.f.length ? `<section class="block"><h2>Formulas and layouts</h2><div class="formulas">${rec.f.map(f => `<div><span class="pat">${inline(f[0])}</span><span>${inline(f[1])}</span></div>`).join('')}</div></section>` : ''}
      ${rec.w.length ? `<section class="block"><h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul></section>` : ''}
      ${rec.m.length ? `<section class="block" id="quickBlock"><h2>Quick questions <button type="button" class="chip" data-act="test" aria-pressed="false">Test yourself</button></h2><p class="sub">Say the answer in your head first. In Test yourself, tap an answer to see it.</p><dl class="ms">${rec.m.map(m => `<div><dt>${inline(m[0])}</dt><dd>${inline(m[1])}</dd></div>`).join('')}</dl></section>` : ''}
      ${L.q ? `<section class="block" id="quizBlock"><h2>Check yourself</h2><p class="sub">Original questions in the style of the Cambridge papers, marked here on your device.</p><div class="quiz">${quizHtml(rec)}</div></section>` : ''}
      <div class="done-row${isDone ? ' is-done' : ''}"><p>${isDone ? 'You have finished this lesson.' : 'Read it, learnt the terms, tried the questions?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <p class="report-row">${reportBtn(`Lesson ${S.label} ${L.code}: ${L.title}`)}</p>
      <div data-fn-end></div>`;
    navOf(L, prev, next);
    if (dse) { const el = document.getElementById(dse.startsWith('fig-') ? dse : 'd-' + dse); if (el) { const box = el.closest('details'); if (box) box.open = true; stay(el); } }
    figsUp(() => here(L.id) || !!dse);
    if (window.IntersectionObserver) {
      const links = $$('.rail.toc a'), io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { const n = e.target.dataset.secno; links.forEach(a => a.classList.toggle('is-on', a.dataset.sec === n)); } }); }, { rootMargin: '-80px 0px -70% 0px' });
      $$('.notes h2').forEach(h => io.observe(h)); cleanups.push(() => io.disconnect());
    }
  }

  /* ---------- diagrams and simulations ---------- */
  function vFigs() {
    document.title = 'Diagrams and simulations · Geography | Fresh';
    const nS = FIGL.filter(x => x.k === 'sim').length;
    const draw = only => { $('#figList', view).innerHTML = IDX.stages.map(S => { const ts = S.topics.map(T => { const fs = T.lectures.flatMap(L => (L.fg || []).map(x => FIGS[x[0]])).filter(x => !only || x.k === only); return fs.length ? `<section class="topic panel" style="${hue(T)}"><a class="topic-no" href="#${T.hash}" tabindex="-1" aria-hidden="true">${pic(artOf(T))}${pin(T.n)}</a><div class="topic-main"><h3><a href="#${T.hash}">${esc(T.title)}</a></h3><ol class="lect-list fg-list">${fs.map(x => `<li><a href="#fig/${x.id}"><b>${x.L.code}</b><span>${esc(x.t)}</span>${x.k === 'sim' ? '<i>Simulation</i>' : ''}</a></li>`).join('')}</ol></div></section>` : ''; }).join(''); return ts ? `<h2 class="gc-paper" style="${hue(S)}">${S.label}: ${esc(S.name)}</h2>${ts}` : ''; }).join(''); };
    view.innerHTML = pageOf('figs', hero('figs', `<h1>Diagrams and simulations</h1><p>${FIGL.length} in all, and every one sits in its lesson too. In a simulation, move the sliders and watch what changes. On a labelled diagram, press Hide labels to test yourself.</p>`, { crumbs: crumbs([['#geography', 'Geography'], ['', 'Diagrams']]) }), `
      <div class="fg-filter" role="group" aria-label="Show"><button type="button" class="chip" data-only="" aria-pressed="true">All ${FIGL.length}</button><button type="button" class="chip" data-only="sim" aria-pressed="false">Simulations ${nS}</button><button type="button" class="chip" data-only="dia" aria-pressed="false">Diagrams ${FIGL.length - nS}</button></div>
      <div class="block-list" id="figList"></div>`, 'pg-figs');
    draw('');
    $('.fg-filter', view).addEventListener('click', e => { const b = e.target.closest('[data-only]'); if (!b) return; $$('.fg-filter .chip', view).forEach(c => c.setAttribute('aria-pressed', String(c === b))); draw(b.dataset.only); });
  }
  function vFig(id) {
    const x = FIGS[id]; if (!x) return vFigs();
    const L = x.L, S = L.stage, k = FIGL.indexOf(x), prev = FIGL[k - 1], next = FIGL[k + 1];
    document.title = `${x.t} · Geography | Fresh`;
    view.innerHTML = pageOf(artOf(L.topic), hero(artOf(L.topic), `<p class="kicker">${x.k === 'sim' ? 'Simulation' : 'Diagram'} · ${S.label} ${L.code}</p><h1>${esc(x.t)}</h1><p>From the lesson <a href="#${L.id}">${L.code} ${esc(L.title)}</a>.</p>`, { art: Art.detail(L.id), crumbs: crumbs([['#geography', 'Geography'], ['#diagrams', 'Diagrams'], ['', `${S.label} ${L.code}`]]) }), `
      <div class="sheet fig-sheet">${figHolder(id, L.id)}</div>
      <nav class="lect-nav" aria-label="Diagrams">${prev ? `<a href="#fig/${prev.id}"><small>Previous</small><b>${esc(prev.t)}</b></a>` : '<span></span>'}${next ? `<a href="#fig/${next.id}"><small>Next</small><b>${esc(next.t)}</b></a>` : `<a href="#diagrams"><small>That was the last one</small><b>All diagrams</b></a>`}</nav>`, 'fig-page');
    figsUp(() => here('fig/' + id));
  }

  /* ---------- case studies ---------- */
  const choices = n => `<div class="way">${meter(n, GEO.dse.length)}<small>${n} of ${GEO.dse.length} chosen</small></div>`;
  async function vCases() {
    document.title = 'Case studies · Geography | Fresh';
    const my = mine(), chosen = () => GEO.dse.filter(d => my[d.ref]).length;
    const draw = () => { view.innerHTML = pageOf('cases', hero('cases', `<h1>${Object.keys(GEO.meta).length} case studies</h1><p>The syllabus asks for ${GEO.dse.length} detailed specific examples, and there are at least ${fewest()} to choose from for each. Pick the one your teacher uses, or the one you find easiest to remember.</p><div class="hm-row"><a class="chip" href="#mine">My case studies ${ARROW}</a></div>${choices(chosen())}`, { cls: 'has-map', art: ' ', side: `<div class="gc-bigmap">${world(Object.keys(GEO.meta))}<p class="gc-maphint"><span class="k phys"></span>Paper 1 <span class="k hum"></span>Paper 2. Tap a dot to open it.</p></div>`, crumbs: crumbs([['#geography', 'Geography'], ['', 'Case studies']]) }), `<div class="block-list">
      ${IDX.stages.filter(S => S.id === 'p1' || S.id === 'p2').map(S => `<h2 class="gc-paper" style="${hue(S)}">${S.label}: ${esc(S.name)}</h2>${S.topics.filter(T => GEO.dse.some(d => String(d.topic) === T.n)).map(T => `
        <section class="topic panel" style="${hue(T)}"><a class="topic-no" href="#${T.hash}" tabindex="-1" aria-hidden="true">${pic(artOf(T))}${pin(T.n)}</a><div class="topic-main"><h3><a href="#${T.hash}">${esc(T.title)}</a></h3>
          ${GEO.dse.filter(d => String(d.topic) === T.n).map(d => `<div class="gc-row" id="row-${d.ref}"><p><span class="gc-ref">${d.ref}</span>${esc(d.title)}</p><div class="gc-grid">${d.options.map(id => caseCard(id, my[d.ref] === id)).join('')}</div></div>`).join('')}
        </div></section>`).join('')}`).join('')}</div>`, 'gc'); };
    draw(); if (await worldReady() && here('cases')) draw();
  }

  function vMine() {
    const my = mine(), n = GEO.dse.filter(d => my[d.ref]).length;
    document.title = 'My case studies · Geography | Fresh';
    view.innerHTML = pageOf('mine', hero('mine', `<h1>My case studies</h1><p>Choose one for each example, then learn it: the fact box, the numbers and the exam question. They are saved in this browser.</p>${choices(n)}`, { crumbs: crumbs([['#geography', 'Geography'], ['#cases', 'Case studies'], ['', 'Mine']]) }), `
      <ol class="gc-mine">${GEO.dse.map(d => { const id = my[d.ref], m = id && GEO.meta[id], L = lessonOfDse(d.ref);
        return `<li class="panel${m ? ' on' : ''}" style="${tint(caseArt(d))}">${pic(caseArt(d), 'pip')}<div><span class="gc-ref">${d.ref}</span><p class="gc-mt">${esc(d.title)}</p>${m ? `<a href="#c/${id}"><strong>${esc(m.title)}</strong> · ${esc(m.place)}</a>` : `<a class="gc-none" href="${L ? `#t/${d.topic}/d-${d.ref}` : '#cases'}">Choose one ${ARROW}</a>`}</div></li>`; }).join('')}</ol>`, 'gc');
  }

  async function vCase(id) {
    const m = GEO.meta[id]; if (!m) { location.replace('#cases'); return; }
    const d = dseOf(m.dse), L = lessonOfDse(d.ref);
    document.title = `${m.title} · Geography | Fresh`;
    view.innerHTML = `<div class="page gc"><p class="def-wait">Loading ${esc(m.title)}…</p></div>`;
    const [C] = await Promise.all([caseData(id), worldReady(), script('data/levels.js')]);
    if (!here('c/' + id)) return;
    const my = mine()[d.ref] === id, others = d.options.filter(o => o !== id), nextD = GEO.dse[GEO.dse.indexOf(d) + 1];
    const src = s => (s && s.length ? `<sup class="gc-cite">${s.map(i => `<a href="#c/${id}" data-src="${i + 1}">${i + 1}</a>`).join(',')}</sup>` : '');
    const stage = L ? L.stage : IDX.stages[0];
    const place = caseArt(d), head = hero(place, `<p class="kicker">Case study ${d.ref}${L ? ` · <a href="#${L.id}">${stage.label} ${L.code}</a>` : ''}</p><h1>${esc(m.title)}</h1><p>${esc(d.title)}. ${esc(m.place)}, ${esc(m.when)}.</p>
          <div class="hm-row"><button type="button" class="btn small gc-use${my ? ' on' : ''}" data-use="${id}">${my ? '✓ Your case study' : 'Use this one'}</button></div>`, { cls: 'is-case', side: `<figure class="gc-map">${locator(m)}</figure>`, crumbs: crumbs([['#geography', 'Geography'], ['#cases', 'Case studies'], ['', d.ref]]) });
    if (!C) { view.innerHTML = pageOf(place, head, `<p class="def-wait">This case study is being written and checked. Try ${others.filter(o => o !== id).map(o => `<a href="#c/${o}">${esc(GEO.meta[o].title)}</a>`).join(' or ')}.</p>`, 'gc'); return; }
    const r = store.get('geo-r', {})[id] || [], ans = store.get('geo-ans', {})[id] || '';
    view.innerHTML = pageOf(place, head, `
      <div class="gc-lay"><div class="gc-main">
        <section class="gc-facts panel" id="gc-facts"><h2>Key facts</h2><dl>${C.facts.map(f => `<div><dt>${f.k}</dt><dd>${f.v}${src(f.s)}</dd></div>`).join('')}</dl></section>
        ${C.parts.map((p, i) => `<section class="gc-part panel" id="gc-part-${i}"><h2>${esc(p.h)}</h2><ul>${p.items.map(x => `<li>${x.t}${src(x.s)}</li>`).join('')}</ul></section>`).join('')}
        <section class="gc-recall panel" id="gc-recall" data-id="${id}"><div class="gc-qh"><h2>Learn the numbers</h2><span class="gc-n">${r.length}/${C.recall.length}</span></div>
          <p class="gc-hint">Say the answer in your head, then check.</p>
          ${C.recall.map((x, j) => `<div class="gc-qq${r.includes(j) ? ' shown' : ''}" data-j="${j}"><p class="gc-qqq">${x.q}</p><button type="button" class="chip gc-reveal">Show answer</button><div class="gc-qqa">${x.a}${src(x.s)}</div></div>`).join('')}</section>
        <section class="gc-exam panel" id="gc-exam"><h2>Exam question</h2><p class="gc-exq">${C.exam.q.replace(/\s*(<b>)?\[\d+\](<\/b>)?\s*$/, '')} <b>[${C.exam.m}]</b></p>
          <label class="gc-hint" for="gcAns">Write your answer first. It stays in this browser.</label>
          <textarea id="gcAns" rows="8" data-id="${id}" placeholder="Name the place, give the numbers, then evaluate.">${esc(ans)}</textarea>
          <details class="gc-ms"><summary>${caseLevels(C, id, d) ? 'Mark scheme and answers at each level' : 'Mark scheme and a full-mark answer'}</summary><table class="gc-levels">${C.exam.levels.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>${caseLevels(C, id, d) || `<h3>A full-mark answer</h3><p>${C.exam.model}</p>`}</details></section>
        <section class="gc-sources panel" id="gc-sources"><h2>Sources</h2><ol>${C.sources.map((s, i) => `<li id="src-${i + 1}">${esc(s.t)}. <i>${esc(s.org)}</i>${s.date ? `, ${esc(s.date)}` : ''}. <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url.replace(/^https:\/\/(www\.)?/, '').slice(0, 60))}${s.url.length > 68 ? '…' : ''}</a></li>`).join('')}</ol>
          ${C.checked ? `<p class="gc-checked">${esc(C.checked)}</p>` : '<p class="gc-hint">This case study is new and is waiting for its second check.</p>'}
          <p class="report-row">${reportBtn(`Case study ${id}: ${m.title}`)}</p></section>
      </div>
      <aside class="rail gc-side"><div class="rail-box panel"><h4>On this page</h4><a href="#c/${id}" data-jump="gc-facts">Key facts</a>${C.parts.map((p, i) => `<a href="#c/${id}" data-jump="gc-part-${i}">${esc(p.h)}</a>`).join('')}<a href="#c/${id}" data-jump="gc-recall">Learn the numbers</a><a href="#c/${id}" data-jump="gc-exam">Exam question</a><a href="#c/${id}" data-jump="gc-sources">Sources</a><h4>Other choices for ${d.ref}</h4>${others.map(o => `<a href="#c/${o}">${esc(GEO.meta[o].title)}</a>`).join('')}</div></aside></div>
      <p class="gc-more">Other choices for this example: ${others.map(o => `<a class="chip" href="#c/${o}">${esc(GEO.meta[o].title)}</a>`).join('')}</p>${nextD ? onCard('#c/' + (mine()[nextD.ref] || nextD.options[0]), 'Next example', nextD.title, Art.scene(caseArt(nextD)), tint(caseArt(nextD))) : onCard('#mine', 'That was the last one', 'My case studies', Art.scene('mine'), tint('mine'))}`, 'gc');
  }

  /* ---------- mock papers: everything they need is loaded only when one is opened ---------- */
  const styles = {};
  const style = href => styles[href] || (styles[href] = new Promise(ok => { const el = document.createElement('link'); el.rel = 'stylesheet'; el.href = `${href}?v=${V}`; el.onload = el.onerror = () => ok(true); document.head.appendChild(el); }));
  let mockApp = null;
  async function vMock(h) {
    const id = h.startsWith('mock/') ? h.slice(5) : ''; document.title = 'Mock papers · Geography | Fresh';
    view.innerHTML = '<div class="page"><p class="def-wait">Opening the mock papers…</p></div>';
    const [ok] = await Promise.all([script('js/mock.js'), style('css/mock.css'), script('../../planner-syllabus.js'), script('../../mock-date.js')]); if (!here(h)) return;
    if (!ok) { view.innerHTML = '<div class="page"><p class="def-wait">The mock papers did not load. Check your connection, then open them again.</p></div>'; return; }
    mockApp = mockApp || { hero, pageOf, pic, PAPER, ARROW, onCard, scene: Art.scene, tint, $, $$, esc, inline, plural, hue, crumbs, table, store, earn, mine, here, script, caseData, view, KW, GEO, BY, IDX, TICK, STAGE_BY: Object.fromEntries(IDX.stages.map(S => [S.id, S])),
      mount: el => { let stop = null, off = false; if (!$('.gfig[data-fig]', el)) return null; script('js/fig.js').then(y => { if (y && !off) stop = window.GeoFig.mountAll(el); }); return () => { off = true; if (stop) stop(); }; } };
    cleanups.push(window.GeoMock.leave); window.GeoMock.show(mockApp, id);
  }

  /* ---------- glossary: every term on the site ---------- */
  function vGloss() {
    document.title = 'Glossary · Geography | Fresh';
    view.innerHTML = pageOf('gloss', hero('gloss', `<h1>Glossary</h1><p>The words the syllabus and the mark schemes use, each from the lesson that explains it.</p>`, { crumbs: crumbs([['#geography', 'Geography'], ['', 'Glossary']]) }), `
      <div class="filterbar"><input id="gq" type="search" placeholder="Filter: meander, urbanisation, quadrat…" aria-label="Filter the glossary"><a class="chip" href="#flashcards">Practise as flashcards</a></div>
      <div class="voc-list" id="glist"><p class="def-wait">Loading the terms…</p></div>`, 'pg-gloss');
    allData().then(() => {
      if (!here('glossary')) return;
      const W = allWords().sort((a, b) => a.term.localeCompare(b.term));
      const draw = () => { const f = $('#gq').value.trim().toLowerCase(), out = W.filter(w => !f || (w.term + ' ' + w.mean).toLowerCase().includes(f));
        $('#glist').innerHTML = out.length ? out.slice(0, 400).map((w, i, a) => `${!f && (!i || a[i - 1].term[0].toLowerCase() !== w.term[0].toLowerCase()) ? `<h2 class="voc-az">${esc(w.term[0].toUpperCase())}</h2>` : ''}<div class="voc-item panel" style="${hue(w.L.topic)}"><b>${esc(w.term)}</b><span class="en">${inline(w.mean)}</span><a href="#${w.L.id}">${w.L.stage.label} ${w.L.code}</a></div>`).join('') + (out.length > 400 ? `<p class="def-wait">${out.length - 400} more: type to narrow the list.</p>` : '') : '<p class="def-wait">No term matches.</p>'; };
      $('#gq').addEventListener('input', draw); draw();
    }).catch(() => { $('#glist').innerHTML = '<p class="def-wait">The terms did not load. Check your connection.</p>'; });
  }

  /* ---------- flashcards: term first; the ones you miss come back sooner ---------- */
  function vCards() {
    document.title = 'Flashcards · Geography | Fresh';
    view.innerHTML = pageOf('cards', hero('cards', `<h1>Flashcards</h1><p>Say what it means, then flip. Terms from every lesson. A card you miss comes back after a few others; one you know waits longer.</p>`, { crumbs: crumbs([['#geography', 'Geography'], ['', 'Flashcards']]) }), `
      <div class="fc-opts"><select id="fcStage" aria-label="Which part"><option value="">All parts</option>${IDX.stages.map(S => `<option value="${S.id}">${S.label}: ${esc(S.name)}</option>`).join('')}</select></div>
      <div id="fcHost"><p class="def-wait">Loading the cards…</p></div>`, 'pg-cards');
    allData().then(() => {
      if (!here('flashcards')) return;
      const box = store.get('geo.cards', {}), host = $('#fcHost');
      let deck = [], cur = null, seen = 0;
      const fill = () => { const s = $('#fcStage').value; deck = allWords().filter(w => !s || w.L.stage.id === s).sort((a, b) => (box[a.term] || 0) - (box[b.term] || 0) || Math.random() - .5); seen = 0; next(); };
      const next = () => { cur = deck.shift(); if (!cur) { host.innerHTML = '<div class="fc panel is-end"><div class="fc-face"><p class="fc-en">That is every card in this set.</p><button type="button" class="btn small" data-fc="again">Go again</button></div></div>'; return; } draw(false); };
      const draw = open => { host.innerHTML = `<div class="fc panel${open ? ' is-open' : ''}" style="${hue(cur.L.topic)}" data-fc="flip" tabindex="0" role="button" aria-label="Flip the card">${shot(cur.L)}<div class="fc-face">${open ? `<p class="fc-en2">${esc(cur.term)}</p><p class="fc-en">${inline(cur.mean)}</p><a href="#${cur.L.id}">${cur.L.stage.label} ${cur.L.code} ${esc(cur.L.title)}</a>` : `<p class="fc-term">${esc(cur.term)}</p><p class="fc-en2">Tap to see what it means</p>`}</div></div>
        ${open ? '<div class="fc-row"><button type="button" class="btn small ghost" data-fc="miss">Again</button><button type="button" class="btn small" data-fc="got">Got it</button></div>' : ''}<p class="fc-stat">${seen} done · ${deck.length + 1} left</p>`; };
      host.addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (!b) return; const a = b.dataset.fc;
        if (a === 'flip') draw(true); else if (a === 'again') fill();
        else { if (a === 'got') { box[cur.term] = (box[cur.term] || 0) + 1; earn(1, 'Flashcard known', 'card:' + cur.term); } else { box[cur.term] = 0; deck.splice(Math.min(3, deck.length), 0, cur); } store.set('geo.cards', box); seen++; next(); } });
      host.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-fc="flip"]')) { e.preventDefault(); draw(true); } });
      $('#fcStage').addEventListener('change', fill); fill();
    }).catch(() => { $('#fcHost').innerHTML = '<p class="def-wait">The cards did not load. Check your connection.</p>'; });
  }

  /* ---------- marking the Check yourself questions ---------- */
  function tried(id, key) { const q = store.get('geo.q', {}), l = Array.isArray(q[id]) ? q[id] : []; if (!l.includes(key)) { l.push(key); q[id] = l; store.set('geo.q', q); } }
  function onQuiz(e) {
    const qEl = e.target.closest('.q'); if (!qEl || !CUR) return false; const kind = qEl.dataset.k, i = +qEl.dataset.i, fb = $('.fb', qEl), rec = CUR.rec;
    const o = e.target.closest('[data-o]'), act = e.target.closest('[data-act]');
    const key = 'practice:' + CUR.L.id + ':' + kind + ':' + i;
    if (kind === 'c' && o) {
      const q = rec.c[i], pick = +o.dataset.o, ok = pick === q.a; tried(CUR.L.id, kind + i);
      if (ok) earn(3, 'Correct quiz answer', key);
      $$('.opts button', qEl).forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('is-right'); else if (k === pick) b.classList.add('is-wrong'); });
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.innerHTML = `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${inline(q.y)}`; return true;
    }
    if (kind === 'q' && act) {
      const q = rec.q[i], txt = $('textarea', qEl).value.trim(), lv = $('.lvls', qEl), model = lv ? '' : `<p style="margin-top:8px"><b>Model answer.</b> ${inline(q.a)}</p>`;
      // a 6-mark question: an answer at each level, with why it sits there (the model answer is the Level 3 one)
      if (lv && lv.hidden) { lv.hidden = false; lv.innerHTML = `<h4>Answers at each level</h4><p class="lvls-sub">Longer answers are marked in levels: the more points you develop and the better you weigh them up, the higher the level. Which one is yours closest to?</p>${[q.lv[0], q.lv[1], [q.a, q.l3]].map(([a, w], k) => `<div class="lvl lvl-${k + 1}"><span class="lvl-tag">Level ${k + 1}${k === 2 ? ' · model answer' : ''}</span><p class="lvl-a">${inline(a)}</p><p class="lvl-why"><b>Why it is Level ${k + 1}.</b> ${inline(w)}</p></div>`).join('')}`; }
      if (act.dataset.act === 'model' || !txt) { fb.hidden = false; fb.className = 'fb'; fb.innerHTML = `<b>Mark scheme${q.p.length > q.k ? `: any ${q.k} from` : ''}</b><ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>${model}`; return true; }
      const t = KW.norm(txt), hits = q.p.map(p => KW.hit(t, p[1])), score = Math.min(q.k, hits.filter(Boolean).length); tried(CUR.L.id, kind + i);
      if (score > 0) earn(10, 'Written practice marked', key);
      fb.hidden = false; fb.className = 'fb ' + (score === q.k ? 'ok' : score ? '' : 'no'); fb.innerHTML = `<b>${score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}<ul class="pts">${q.p.map((p, k) => `<li class="${hits[k] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul>${model}<p style="margin-top:6px;color:var(--ink-3);font-size:14px">Marked by looking for key words, so check your answer against the ${lv ? 'answers at each level below' : 'model'} as well.</p>`;
      return true;
    }
    return false;
  }

  /* ---------- clicks inside the view ---------- */
  view.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]');
    if (sec) { e.preventDefault(); const h = $('#sec-' + sec.dataset.sec); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); const t = document.getElementById(jump.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const cite = e.target.closest('[data-src]'); if (cite) { e.preventDefault(); const el = document.getElementById('src-' + cite.dataset.src); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600); } return; }
    const rv = e.target.closest('.gc-reveal');
    if (rv) {
      const qq = rv.closest('.gc-qq'), box = qq.parentElement, j = +qq.dataset.j, id = box.dataset.id; qq.classList.add('shown');
      const all = store.get('geo-r', {}), list = all[id] || []; if (!list.includes(j)) list.push(j); all[id] = list; store.set('geo-r', all);
      const total = $$('.gc-qq', box).length; $('.gc-n', box).textContent = `${list.length}/${total}`;
      if (list.length === total) earn(5, 'Case study numbers learnt', `geo:case:${id}`);
      return;
    }
    const use = e.target.closest('[data-use]');
    if (use) {
      const id = use.dataset.use, ref = GEO.meta[id].dse, my = mine();
      if (my[ref] === id) delete my[ref]; else my[ref] = id; store.set('geo-mine', my);
      const on = my[ref] === id; use.classList.toggle('on', on); use.textContent = on ? '✓ Your case study' : 'Use this one'; return;
    }
    const rep = e.target.closest('[data-report]');
    if (rep) {
      const ref = `Fresh Geography · ${rep.dataset.report} · ${location.href}`;
      const fin = () => { rep.textContent = 'Reference copied: paste it in the form'; window.open(FORM, '_blank', 'noopener'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ref).then(fin, fin); else fin();
      return;
    }
    if (onQuiz(e)) return;
    const act = e.target.closest('[data-act]'); if (!act) { const dd = e.target.closest('.ms.is-test dd'); if (dd) dd.classList.add('is-open'); return; }
    if (act.dataset.act === 'retry') { e.preventDefault(); route(); }
    if (act.dataset.act === 'test') { const ms = $('.ms', view), on = !ms.classList.contains('is-test'); ms.classList.toggle('is-test', on); $$('dd', ms).forEach(d => d.classList.remove('is-open')); act.textContent = on ? 'Show all answers' : 'Test yourself'; act.setAttribute('aria-pressed', on); act.classList.toggle('is-on', on); }
    if (act.dataset.act === 'done' && CUR) {
      const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('geo.done', [...done]); const on = done.has(id);
      if (on) earn(10, 'Lesson completed', 'lecture:' + id);
      act.closest('.done-row').classList.toggle('is-done', on); act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lesson.' : 'Read it, learnt the terms, tried the questions?';
      $$('.rail.side a').forEach(a => { if (a.getAttribute('href') === '#' + id) a.classList.toggle('is-done', on); }); { const k = ALL.indexOf(CUR.L); navOf(CUR.L, ALL[k - 1], ALL[k + 1]); }
    }
  });
  let typing = 0;
  view.addEventListener('input', e => { if (e.target.id !== 'gcAns') return; clearTimeout(typing); typing = setTimeout(() => { const a = store.get('geo-ans', {}); a[e.target.dataset.id] = e.target.value; store.set('geo-ans', a); }, 400); });

  /* ---------- router ---------- */
  function legacy(h) {   // the v1 site's addresses: #home, #t/<n>, #t/<n>/<section>, #t/<n>/d-<example>
    if (h === 'home') return ['geography'];
    const m = /^t\/(\d+)(?:\/(d-)?([\d.]+))?$/.exec(h); if (!m) return null;
    const T = Object.values(TOPIC).find(t => (t.stage.id === 'p1' || t.stage.id === 'p2') && t.n === m[1]); if (!T) return ['geography'];
    if (!m[3]) return [T.hash];
    if (m[2]) { const L = lessonOfDse(m[3]); return L ? [L.id, m[3]] : [T.hash]; }
    const L = BY['s' + m[3].replace('.', '-')]; return L ? [L.id] : [T.hash];
  }
  function route() {
    if (/^#a-level(\/|$)/.test(location.hash)) return;   // the A Level pages draw these (../a-level/embed.js)
    let h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); document.title = 'Geography | Fresh';
    const old = legacy(h); let dse = null;
    if (old) { h = old[0]; dse = old[1] || null; try { history.replaceState(null, '', location.search + '#' + h); } catch (e) { } }
    if (!h || h === 'start') { FreshNav.page(); return startShow(); }
    startHide(); FreshNav.page(); let st = null, t = h.startsWith('fig/') ? 'diagrams' : h;
    if (h === 'geography') vHome(); else if (h === 'about') vAbout(); else if (h === 'glossary') vGloss(); else if (h === 'flashcards') vCards();
    else if (h === 'diagrams') vFigs(); else if (h.startsWith('fig/')) vFig(h.slice(4));
    else if (h === 'cases') { vCases(); t = 'cases'; } else if (h === 'mine') { vMine(); t = 'cases'; } else if (h.startsWith('c/')) { vCase(h.slice(2)); t = 'cases'; }
    else if (h === 'mocks' || h.startsWith('mock/')) { vMock(h); t = 'mocks'; }
    else if (STAGE[h]) { vStage(STAGE[h]); st = h; } else if (TOPIC[h]) { vTopic(TOPIC[h]); st = TOPIC[h].stage.hash; } else if (BY[h]) { vLecture(BY[h], dse); st = BY[h].stage.hash; } else vHome();
    $$('#tabs a').forEach(a => a.classList.toggle('is-on', a.getAttribute('href') === '#' + st));
    $$('.bar .tool[data-tool]').forEach(a => a.classList.toggle('is-on', t === a.dataset.tool));
    if (!dse) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ---------- search ---------- */
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; }
  function search() {
    const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch();
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12);
    resEl.hidden = false;
    resEl.innerHTML = out.length ? out.map((x, i) => x.fig ? `<a href="#fig/${x.fig}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${FIGS[x.fig].k === 'sim' ? 'Simulation' : 'Diagram'}</b><span>${esc(x.t)}<em>in ${x.L.stage.label} ${x.L.code} ${esc(x.L.title)}</em></span></a>` : x.c ? `<a href="#c/${x.c}" class="${i ? '' : 'is-on'}"><b>Case study</b><span>${esc(x.t)}<em>${esc(GEO.meta[x.c].place)}</em></span></a>` : `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" style="${hue(x.L.stage)}"><b>${x.L.stage.label} ${x.L.code}</b><span>${esc(plain(x.t))}${x.k ? `<em>${x.k === 2 ? 'term' : 'idea'} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “meander”, “migration” or “quadrat”.</div>';
  }
  qIn.addEventListener('input', search); qIn.addEventListener('focus', search);
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !bar.hidden) { e.preventDefault(); qIn.focus(); } });

  /* ---------- boot ---------- */
  async function boot() {
    try { const r = await fetch('data/tree.json?v=5'); if (!r.ok) throw new Error(r.status); IDX = await r.json(); }
    catch (e) { startEl.hidden = true; view.hidden = false; view.innerHTML = '<div class="page"><div class="panel" style="padding:26px"><h1 style="font-size:28px;margin-bottom:8px">The lesson list did not load</h1><p>Check your connection, then reload the page.</p></div></div>'; window.dispatchEvent(new Event('fresh-science-error')); return; }
    IDX.stages.forEach(S => { STAGE[S.hash] = S; S.all = []; S.topics.forEach(T => { T.stage = S; T.hash = `${S.hash}-t${T.n}`; TOPIC[T.hash] = T; T.lectures.forEach(L => { L.stage = S; L.topic = T; BY[L.id] = L; S.all.push(L); ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label}`.toLowerCase() }); }); }); });
    ALL.forEach(L => (L.fg || []).forEach(([id, t, k]) => { const x = { id, t, k, L }; FIGS[id] = x; FIGL.push(x); SEARCH.push({ fig: id, L, t, k: 4, hay: `${t} ${k === 'sim' ? 'simulation' : 'diagram'} ${L.title}`.toLowerCase() }); }));
    Object.entries(GEO.meta).forEach(([id, m]) => SEARCH.push({ c: id, t: m.title, k: 3, hay: `${m.title} ${m.place} ${m.when} ${dseOf(m.dse).title}`.toLowerCase() }));
    paint(); window.addEventListener('hashchange', route); route();
    window.dispatchEvent(new Event('fresh-science-ready'));   // hides Fresh's loading screen
    const idle = f => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 300));
    setTimeout(() => idle(() => IDX.stages.reduce((p, S) => p.then(() => new Promise(ok => idle(ok))).then(() => stageData(S)).catch(() => { }), Promise.resolve())), 4000);
  }
  boot();
})();
