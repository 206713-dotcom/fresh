/* Fresh Beyond: shell, router and views. Forked from Quilio Chemistry's app.js (subjects/chemistry/js/app.js):
   the same lecture format, notes renderer, course tree and marking, re-built for university and olympiad mathematics.
   Courses come from data/courses.json; each course merges its parts' trees (data/tree-<part>.json) in order. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FRESH_HOME = '../', VER = 'c9', SUBJECT = 'Beyond';
  const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } } };
  const view = $('#view'), bar = $('#bar');
  let filmsP = Promise.resolve(), IDX = null, ALL = [], BY = {}, STAGE = {}, TOPIC = {}, SEARCH = [], CUR = null, cleanups = [];
  let COUNT = {};   // course id -> { l: lectures, w: worked examples, q: questions }, written by scripts/beyond-counts.mjs
  const REC = {};   // lecture id -> parsed record
  const done = new Set(store.get('bx.done', []));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  const TICK = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 6.4 5 8.8l4.5-5.4"/></svg>';
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="15" height="15" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    film: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m10 9.5 5 2.5-5 2.5z"/>',
    lab: '<path d="M3.5 19.5h17"/><path d="M5 17c3-9 6-11 8-6s4 3 6-5"/><circle cx="13" cy="11" r="1.6"/>',
    sets: '<path d="M7 4.5h10a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2z"/><path d="M9 9h6M9 12.5h6M9 16h3"/>',
    cards: '<rect x="3.5" y="7" width="13" height="12" rx="2"/><path d="M7.5 4.5h11a2 2 0 0 1 2 2v9"/>',
    track: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1"/><path d="M3.5 4.5v4h4"/><path d="M12 7.5V12l3 2"/>',
    map: '<path d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5z"/><path d="M9 4.5v13M15 6.5v13"/>',
  };

  /* ---------- text ---------- */
  function plainTex(src) {
    let s = esc(src); const grp = '\\{((?:[^{}]|\\{[^{}]*\\})*)\\}';
    for (let k = 0; k < 4; k++) s = s.replace(new RegExp('\\\\[dt]?frac' + grp + grp, 'g'), '($1)/($2)').replace(new RegExp('\\\\(?:mathrm|text|mathbf|mathit|operatorname)' + grp, 'g'), '$1').replace(new RegExp('\\\\sqrt' + grp, 'g'), '√($1)');
    const MAP = { to: '→', infty: '∞', pi: 'π', theta: 'θ', alpha: 'α', beta: 'β', epsilon: 'ε', varepsilon: 'ε', delta: 'δ', Delta: 'Δ', lambda: 'λ', sum: 'Σ', int: '∫', times: '×', cdot: '·', le: '≤', leq: '≤', ge: '≥', geq: '≥', neq: '≠', ne: '≠', approx: '≈', lim: 'lim', sin: 'sin', cos: 'cos', tan: 'tan', ln: 'ln', log: 'log', exp: 'exp', left: '', right: '', quad: ' ', qquad: '  ', in: '∈', mathbb: '' };
    s = s.replace(/\\([a-zA-Z]+)/g, (m, c) => MAP[c] !== undefined ? MAP[c] : c).replace(/\\[ ,;!]/g, ' ');
    s = s.replace(new RegExp('_' + grp, 'g'), '<sub>$1</sub>').replace(new RegExp('\\^' + grp, 'g'), '<sup>$1</sup>').replace(/_(\w)/g, '<sub>$1</sub>').replace(/\^([\w+\-−])/g, '<sup>$1</sup>').replace(/[{}]/g, '');
    return `<span class="ptex">${s}</span>`;
  }
  const TEXC = new Map();
  function tex(src, display) {
    if (!window.katex) return plainTex(src);
    const key = (display ? 'D' : 'I') + src, hit = TEXC.get(key); if (hit) return hit;
    let out; try { out = katex.renderToString(src, { displayMode: !!display, throwOnError: false, strict: false, trust: false }); } catch (e) { out = plainTex(src); }
    if (TEXC.size > 4000) TEXC.clear(); TEXC.set(key, out); return out;
  }
  function inline(s) {
    if (!s) return ''; const math = [];
    s = String(s).replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (m, d, t) => { math.push(d ? [d, true] : [t, false]); return '\u0001' + (math.length - 1) + '\u0002'; });
    s = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>').replace(/`([^`\n]+)`/g, '<code>$1</code>');
    return s.replace(/\u0001(\d+)\u0002/g, (m, i) => tex(...math[+i]));
  }
  const plain = s => String(s || '').replace(/\$\$?([^$]+)\$\$?/g, '$1').replace(/\*\*/g, '').replace(/\\(?:left|right)/g, '').replace(/\\[a-zA-Z]+/g, m => ({ '\\pi': 'π', '\\to': '→', '\\infty': '∞', '\\theta': 'θ', '\\varepsilon': 'ε', '\\epsilon': 'ε', '\\delta': 'δ' }[m] || ' ')).replace(/[{}_^]/g, '').replace(/\s+/g, ' ').trim();
  const LBL = { key: 'Key idea', warn: 'Watch out', exam: 'Exam tip', note: 'Note', analogy: 'Picture it' };
  function table(rows) {
    const head = rows[0], body = rows.slice(1);
    return `<div class="tb-wrap" tabindex="0"><table><thead><tr>${head.map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  /* The notes. "### Proof …" and "### Going deeper …" open a section that folds away; "### Worked example …" is boxed.
     A folded or boxed section runs to the next ## or ### heading. */
  // a guess before the reading: tap an answer, and the reason opens. Nothing is saved and nothing is counted.
  const guessHtml = q => `<section class="guess" data-a="${q.a}"><p class="guess-k">Guess first</p><h3>${inline(q.q)}</h3><div class="guess-o" role="group" aria-label="Your guess">${q.o.map((o, i) => `<button type="button" data-g="${i}">${inline(o)}</button>`).join('')}</div><p class="guess-y" role="status" hidden><b></b> ${inline(q.y)}</p></section>`;
  document.addEventListener('click', e => { const b = e.target.closest('.guess [data-g]'); if (!b) return; const g = b.closest('.guess'), a = +g.dataset.a, ok = +b.dataset.g === a, y = g.querySelector('.guess-y'); if (!y.hidden) return; g.querySelectorAll('[data-g]').forEach((x, i) => { x.classList.toggle('is-right', i === a); x.classList.toggle('is-mine', x === b); x.setAttribute('aria-disabled', 'true'); }); y.querySelector('b').textContent = ok ? 'Yes!' : 'Not quite.'; y.hidden = false; });
  // A worked example shows its question and waits: "Show the first step" opens the working one step at a time, or all at once.
  // The student can have every example open from the start (bx.wex, in a lecture's own row of buttons).
  const wexOpen = () => store.get('bx.wex', 0) === 1;
  function wexHtml(title, B) {
    const isQ = b => b[0] === 'eq' || b[0] === 'code' || b[0] === 'tb' || b[0] === 'ul' || b[0] === 'ol' || b[0] === 'fig' || b[0] === 'lab'; let k = 1; while (k < B.length && isQ(B[k])) k++;
    if (k >= B.length) k = 1;
    if (B.length < 2) return `<section class="wex is-all"><h3>${inline(title)}</h3>${blocks(B)}</section>`;
    // a formula, a table or a picture belongs to the line before it, so they open together
    const steps = []; B.slice(k).forEach(b => { if (steps.length && b[0] !== 'p') steps[steps.length - 1].push(b); else steps.push([b]); });
    return `<section class="wex${wexOpen() ? ' is-all' : ''}" data-n="0"><h3>${inline(title)}</h3><div class="wex-q">${blocks(B.slice(0, k))}</div><div class="wex-act"><span>Try it yourself first.</span><button type="button" class="btn small" data-wex="1">Show the first step</button><button type="button" class="chip" data-wex="all">Show it all</button></div><div class="wex-steps">${steps.map(x => `<div class="wex-s">${blocks(x)}</div>`).join('')}</div></section>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-wex]'); if (!b) return; const x = b.closest('.wex'), S = [...x.querySelectorAll('.wex-s')]; let n = +x.dataset.n;
    if (b.dataset.wex === 'all') { x.classList.add('is-all'); return; }
    n++; x.dataset.n = n; S.forEach((s, i) => s.classList.toggle('is-on', i < n)); if (n >= S.length) x.classList.add('is-all'); else { x.querySelector('.wex-steps').after(x.querySelector('.wex-act')); x.querySelector('.wex-act span').textContent = `Step ${n} of ${S.length}`; b.textContent = 'Next step'; }
  });
  function blocks(B) {
    let h = '', sec = 0, open = '';
    const close = () => { h += open; open = ''; };
    for (let i = 0; i < B.length; i++) { const b = B[i];
      if (b[0] === 'h2') { close(); sec++; h += `<h2 id="sec-${sec}" data-secno="${sec}"><i>${sec}</i><span>${inline(b[1])}</span></h2>`; continue; }
      if (b[0] === 'h3') {
        close(); const t = b[1];
        if (/^proof\b/i.test(t)) { h += `<details class="fold proof"><summary><span class="fold-k">Proof</span><b>${inline(t.replace(/^proof\b[.:]?\s*/i, '')) || ''}</b><span class="fold-act" aria-hidden="true"></span></summary><div class="fold-body">`; open = '<p class="qed"><span class="sr">End of proof</span><span aria-hidden="true">∎</span></p></div></details>'; }
        else if (/^going deeper\b/i.test(t)) { h += `<details class="fold deeper"><summary><span class="fold-k">Going deeper</span><b>${inline(t.replace(/^going deeper\b[.:—–-]?\s*/i, '')) || ''}</b><span class="fold-act" aria-hidden="true"></span></summary><div class="fold-body">`; open = '</div></details>'; }
        else if (/^worked example\b/i.test(t)) { let j = i + 1; while (j < B.length && B[j][0] !== 'h2' && B[j][0] !== 'h3') j++; h += j > i + 1 ? wexHtml(t, B.slice(i + 1, j)) : `<h3>${inline(t)}</h3>`; i = j - 1; }
        else h += `<h3>${inline(t)}</h3>`;
        continue;
      }
      switch (b[0]) {
        case 'h4': h += `<h4>${inline(b[1])}</h4>`; break;
        case 'p': h += `<p>${inline(b[1])}</p>`; break;
        case 'ul': h += `<ul>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ul>`; break;
        case 'ol': h += `<ol>${b[1].map(x => `<li>${inline(x)}</li>`).join('')}</ol>`; break;
        case 'tb': h += table(b[1]); break;
        case 'code': h += `<pre class="code" tabindex="0"><code>${esc(b[1])}</code></pre>`; break;
        case 'eq': h += `<div class="eq" tabindex="0">${tex(b[1], true)}</div>`; break;
        case 'def': h += `<div class="call def"><span class="lbl">Definition</span><b class="term">${inline(b[1])}</b>${inline(b[2])}</div>`; break;
        case 'thm': h += `<div class="call thm"><span class="lbl">Theorem</span>${b[1] ? `<b class="term">${inline(b[1])}</b>` : ''}${inline(b[2])}</div>`; break;
        case 'guess': h += guessHtml(b[1]); break;
        case 'lab': { const [k, ...a] = b[1].split(/\s+/); h += `<div class="lab-host" data-lab="${esc(k)}" data-arg="${esc(a.join(' '))}"></div>`; break; }
        case 'fig': { const k = b[1].lastIndexOf('} | '), js = k < 0 ? b[1] : b[1].slice(0, k + 1), cap = k < 0 ? '' : b[1].slice(k + 4); let o; try { o = JSON.parse(js); } catch (e) { } if (o && window.Sketch && Sketch.KINDS[o.t]) { h += `<figure class="sk-fig">${Sketch.svg(o)}${cap ? `<figcaption>${inline(cap)}</figcaption>` : ''}</figure>`; break; } h += `<figure class="la-fig" data-fig="${esc(js)}"><canvas aria-hidden="true"></canvas>${cap ? `<figcaption>${inline(cap)}</figcaption>` : ''}</figure>`; break; }
        default: h += `<div class="call ${b[0]}"><span class="lbl">${LBL[b[0]] || 'Note'}</span>${inline(b[1])}</div>`;
      }
    }
    close(); return h;
  }

  /* ---------- data ---------- */
  const texts = {}, parts = {};
  const fileText = f => texts[f] || (texts[f] = fetch(f + '?v=' + VER).then(r => { if (!r.ok) { return ''; } return r.text(); }).catch(() => { delete texts[f]; return ''; }));
  function apply(Ls) {
    Ls.forEach(L => {
      const g = REC[L.id]; if (!g || L.applied) return; L.applied = true; L.ok = true;
      L.secs = g.b.filter(b => b[0] === 'h2').map(b => b[1]); L.defs = g.b.filter(b => b[0] === 'def').map(b => [b[1], b[2]]);
      L.ns = L.secs.length; L.q = Guide.nQ(g); L.wx = g.b.filter(b => b[0] === 'h3' && /^worked example/i.test(b[1])).length;
      L.secs.forEach(x => SEARCH.push({ L, t: x, k: 1, hay: plain(x).toLowerCase() }));
      L.defs.forEach(d => SEARCH.push({ L, t: d[0], k: 2, hay: plain(d[0]).toLowerCase() }));
      g.f.forEach(f => { if (f[1]) SEARCH.push({ L, t: f[1], k: 3, hay: plain(f[1]).toLowerCase() }); });
    });
  }
  // all the text files of one part of a course, read once
  function partData(S, P) {
    const key = S.id + ':' + P.id;
    return parts[key] || (parts[key] = Promise.all(P.files.map(fileText)).then(ts => {
      const G = {}; ts.forEach(t => Guide.parseGuides(t, G)); Object.assign(REC, G);
      const mine = S.all.filter(L => L.part === P.id); apply(mine); mine.forEach(L => { if (!REC[L.id]) L.missing = true; }); return G;
    }));
  }
  const lectData = Ls => Promise.all([...new Set(Ls.filter(Boolean).map(L => L.stage.parts.find(p => p.id === L.part)))].map(P => partData(P.course, P))).then(() => REC);
  const stageData = S => Promise.all(S.parts.map(P => partData(S, P))).then(() => REC);
  const here = h => decodeURIComponent(location.hash.slice(1)) === h;
  const stageDone = S => S.all.filter(l => done.has(l.id)).length;
  const reward = (amount, label, claim) => { try { if (window.FreshPoints) return window.FreshPoints.earn(SUBJECT, amount, label, claim); } catch (e) { } return Promise.resolve(false); };

  /* ---------- small pieces ---------- */
  function crumbs(list) { return `<nav class="crumbs" aria-label="Breadcrumb"><a href="#start">Beyond</a>${list.map(p => `<span>${p[0] ? `<a href="${p[0]}">${esc(p[1])}</a>` : esc(p[1])}</span>`).join('')}</nav>`; }
  const tagsOf = L => `${window.Cine && Cine.has(L.id) ? '<span class="dot-film">3D film</span>' : window.BVL && BVL.has(L.id) ? '<span class="dot-film">Video</span>' : window.Films && Films.has(L.id) ? '<span class="dot-film">Video</span>' : ''}${window.Labs && Labs.kinds(L).length ? '<span class="dot-lab">Diagram</span>' : ''}`;
  const unit = S => S.track === 'discover' ? 'lesson' : 'lecture';
  const lectRow = l => `<li><a href="#${l.id}" class="${done.has(l.id) ? 'is-done' : ''}${l.missing ? ' is-soon' : ''}"><span class="tick">${TICK}</span><b>${esc(l.code)}</b><span>${esc(l.title)}</span><i>${l.missing ? 'being written' : tagsOf(l) || `${l.mins || ''}${l.mins ? ' min' : ''}`}</i></a></li>`;

  // lectures with a video, a film or a longer video lesson
  const videosOf = list => list.filter(L => window.Cine && Cine.has(L.id) || window.BVL && BVL.has(L.id) || window.Films && Films.has(L.id)).length;
  /* ---------- the parts of the sky and their courses ---------- */
  const LEVEL = { discover: 'Start here', university: 'University', olympiad: 'Olympiad' };   // how hard: the course's track
  const LEVEL_SAYS = { discover: 'Short lessons for anyone. No maths needed to begin.', university: 'First-year university work: definitions, proofs and problems.', olympiad: 'Competition problems that reward patience.' };
  const secOf = id => IDX.sections.find(x => x.id === id), inSec = id => IDX.stages.filter(S => S.sec === id);
  const nOf = id => COUNT[id] || { q: 0, w: 0 };
  const sky = (S, o) => window.Atlas ? Atlas.svg(S.id, Object.assign({ list: S.all, done, sec: S.sec }, o)) : '';
  const levelTag = t => `<span class="lvl lvl-${t}">${LEVEL[t]}</span>`;
  function courseCard(S) {
    const c = S.course, d = stageDone(S), n = S.all.length, N = nOf(S.id);
    return `<a class="ccard" href="#${S.hash}" data-sec="${S.sec}" data-level="${S.track}">${sky(S, { ink: 1 })}<div class="ccard-in">${levelTag(S.track)}<h3>${esc(c.title)}</h3><p>${esc(c.sub)}</p>
      <div class="ccard-foot"><span>${plural(n, unit(S))}</span>${N.w ? `<span>${N.w} worked examples</span>` : ''}${N.q ? `<span>${N.q.toLocaleString('en-GB')} questions</span>` : ''}</div>${d ? `<div class="meter" role="img" aria-label="${d} of ${n} done"><i style="--v:${pc(d, n)}%"></i></div>` : ''}</div></a>`;
  }
  const soonCard = c => `<div class="ccard is-soon"><div class="ccard-in"><span class="soon-tag">Coming soon</span><h3>${esc(c.title)}</h3><p>${esc(c.sub)}</p></div></div>`;
  const secCourses = (X, lvl) => `<div class="ccards">${inSec(X.id).filter(S => !lvl || S.track === lvl).map(courseCard).join('')}${IDX.courses.filter(c => c.soon && c.section === X.id && (!lvl || c.track === lvl)).map(soonCard).join('')}</div>`;
  // the Riemann Hypothesis card: its page is ../riemann/, its looks and live board are ../riemann/beyond-card.css and .js
  const RIEMANN = `<section class="rh-home" id="riemann" aria-labelledby="rh-home-title">
  <div class="rh-home-card">
    <div class="rh-home-copy">
      <p class="rh-home-rec"><span aria-hidden="true">★</span><span>Recommended for <b>teachers</b> and <b>Years 12–13</b></span></p>
      <p class="rh-home-kicker">Open for 167 years, proved in 2026</p>
      <h2 id="rh-home-title">The Riemann Hypothesis</h2>
      <p class="rh-home-lede">From scratch to the frontier: why the primes are spread the way they are, Euler's zeta function, the leap into complex numbers, the zeros, and the classical proofs up to the 2026 proof. A 10-minute film drawn live from the real maths, and figures to play with.</p>
      <ol class="rh-home-path" aria-label="The route through it">
        <li>Counting primes</li>
        <li>Euler's zeta</li>
        <li>Complex plane</li>
        <li>The zeros</li>
        <li>Primes from zeros</li>
        <li>The 2026 proof</li>
      </ol>
      <a class="rh-home-go" href="../riemann/">Open the Riemann Hypothesis <span aria-hidden="true">→</span></a>
    </div>
    <figure class="rh-home-board" aria-hidden="true">
      <figcaption class="rh-top"><span class="rh-dot"></span><span>Live: ζ(½ + it) <span class="rh-long">along the critical line</span></span><span class="rh-step" data-rh-step></span></figcaption>
      <canvas class="rh-canvas" data-rh-canvas></canvas>
      <p class="rh-read"><span data-rh-read>Climbing the critical line…</span><b data-rh-val></b></p>
    </figure>
  </div>
</section>`;
  // every course on one page (#courses), one part of the sky (#maths …) or one level (#discover, #university, #olympiad)
  function vCourses(X, lvl) {
    document.title = `${X ? X.title : lvl ? LEVEL[lvl] : 'Courses'} · Fresh Beyond`;
    const show = X ? [X] : IDX.sections.filter(x => inSec(x.id).some(S => !lvl || S.track === lvl));
    const nav = `<nav class="part-nav" aria-label="Subjects"><a href="#courses"${X || lvl ? '' : ' aria-current="page"'}>All</a>${IDX.sections.map(x => `<a href="#${x.id}" data-sec="${x.id}"${x === X ? ' aria-current="page"' : ''}>${esc(x.title)}</a>`).join('')}</nav>`;
    const levels = X ? '' : `<nav class="lvl-nav" aria-label="Level">${Object.keys(LEVEL).map(t => `<a href="#${lvl === t ? 'courses' : t === 'olympiad' ? 'level-olympiad' : t}" class="lvl lvl-${t}"${lvl === t ? ' aria-current="page"' : ''}><b>${LEVEL[t]}</b><span>${LEVEL_SAYS[t]}</span></a>`).join('')}</nav>`;
    view.innerHTML = `<div class="page courses-page"><header class="page-head"${X ? ` data-sec="${X.id}"` : ''}><h1>${X ? esc(X.title) : lvl ? LEVEL[lvl] : 'Every course'}</h1><p>${X ? esc(X.sub) : lvl ? LEVEL_SAYS[lvl] : `${IDX.stages.length} courses in six parts of the sky. Choose a subject, or choose how hard.`}</p></header>${nav}${levels}</div>
      <div class="leaf"><div class="leaf-in">${show.map(x => `<section class="part" id="part-${x.id}" data-sec="${x.id}"${X ? ' aria-label="Courses"' : ` aria-labelledby="ph-${x.id}"`}>${X ? '' : `<header><h2 id="ph-${x.id}"><a href="#${x.id}">${esc(x.title)}</a></h2><p>${esc(x.sub)}</p></header>`}${secCourses(x, lvl)}</section>`).join('')}
      ${X || lvl ? '' : `<p class="leaf-more"><a href="#paths">Not sure what comes first? Follow a path</a><a href="#play">All the interactive diagrams on one page</a></p>`}</div></div>`;
  }

  /* ---------- the first page ---------- */
  // the student's own desk: carry on, revise, practise; for someone new, three places to start
  function desk() {
    const last = BY[store.get('bx.last', '')];
    if (!last) return `<section class="desk" aria-labelledby="deskH"><h2 id="deskH">Three good places to start</h2><div class="desk-row">${[['ai', 'I want to see if I like this', 'Short lessons, no maths needed.'], ['calc1', 'I like maths and want more', 'Where every science degree begins.'], ['oly-proof', 'I like problems that fight back', 'How to find a proof, from the beginning.']].filter(x => STAGE[x[0]] && STAGE[x[0]].all.length).map(([id, h, p]) => { const S = STAGE[id], L = S.all[0]; return `<a class="desk-card" href="#${L.id}" data-sec="${S.sec}">${sky(S)}<span><small>${h}</small><b>${esc(S.label)}</b><i>${p}</i></span></a>`; }).join('')}</div></section>`;
    const S = last.stage, k = S.all.indexOf(last), next = done.has(last.id) ? S.all[k + 1] || last : last, was = store.get('bx.read.' + next.id, null), at = was && was.p > .03 && was.p < .97 ? `${Math.round(was.p * 100)}% read` : next === last ? 'Open where you stopped' : 'Next in the course';
    return `<section class="desk" aria-labelledby="deskH"><h2 id="deskH">Your desk</h2><div class="desk-row"><a class="desk-card is-main" href="#${next.id}" data-sec="${S.sec}">${sky(S, { on: next.id })}<span><small>${at}</small><b>${esc(next.title)}</b><i>${esc(S.label)} ${esc(next.code)}</i></span></a>
      <button type="button" class="desk-card is-do" data-rv="revise-all">${ico(ICON.track)}<span><b>Quick revision</b><i>Five questions on what you studied last</i></span></button>
      <a class="desk-card is-do" href="#practice-sets/${last.topic.hash}">${ico(ICON.sets)}<span><b>Practise this topic</b><i>${esc(last.topic.title)}, in sets of ten</i></span></a>
      <a class="desk-card is-do" href="#flashcards/${last.topic.hash}">${ico(ICON.cards)}<span><b>Flashcards</b><i>Its definitions and formulas</i></span></a></div></section>`;
  }
  let GLOBE = null;
  function vHub() {
    document.title = 'Fresh Beyond';
    const live = IDX.stages.filter(S => S.all.length), last = BY[store.get('bx.last', '')], first = last ? last.stage : STAGE.calc1 || live[0], sum = k => Object.values(COUNT).reduce((a, x) => a + (x[k] || 0), 0);
    const order = IDX.sections.flatMap(x => inSec(x.id)).filter(S => window.Atlas && Atlas.has(S.id));
    view.innerHTML = `<div class="hub">
      <section class="sky" aria-labelledby="heroH"><div class="sky-globe" id="globe"></div>
        <div class="sky-copy"><h1 id="heroH">Everything past the <em>syllabus</em>.</h1>
          <p class="lede">Each constellation is a course and each star is a lesson, with clear notes, worked examples and marked questions. Finish one and it lights up.</p>
          <div class="hero-cta">${last ? `<a class="btn" href="#${last.id}">Carry on: ${esc(last.title.length > 30 ? last.stage.label + ' ' + last.code : last.title)} ${ARROW}</a><a class="btn ghost" href="#courses">All courses</a>` : `<a class="btn" href="#courses">Choose a course ${ARROW}</a><a class="btn ghost" href="#paths">Follow a path</a>`}</div>
          <div class="sky-parts" role="group" aria-label="Turn the globe to a subject">${IDX.sections.map(x => `<button type="button" data-part="${x.id}">${esc(x.title)}</button>`).join('')}</div></div>
        <div class="sky-plate" id="skyPlate" aria-live="polite"></div></section>
      ${desk()}
      <div class="leaf"><div class="leaf-in">
        <header class="leaf-head"><h2>Six parts of the sky</h2><p>${live.length} courses, ${ALL.length} lessons, ${sum('w').toLocaleString('en-GB')} worked examples and ${sum('q').toLocaleString('en-GB')} marked questions.</p></header>
        <div class="plates">${IDX.sections.map(x => { const Ss = inSec(x.id); return `<section class="plate" data-sec="${x.id}" aria-labelledby="pl-${x.id}"><a class="plate-top" href="#${x.id}"><span class="plate-sky">${Ss.slice(0, 3).map(S => sky(S, { ink: 1 })).join('')}</span><h3 id="pl-${x.id}">${esc(x.title)}</h3><p>${esc(x.sub)}</p></a><ul>${Ss.map(S => { const d = stageDone(S); return `<li><a href="#${S.hash}"><b>${esc(S.label)}</b><span>${d ? `${d}/${S.all.length}` : LEVEL[S.track]}</span></a></li>`; }).join('')}</ul></section>`; }).join('')}</div>
        ${window.Study ? Study.pathsRow() : ''}
        <section class="how" aria-labelledby="howH"><header class="leaf-head"><h2 id="howH">How you study a lesson here</h2></header>
          <ol class="how-list">${[['Read it', 'The whole idea in a few plain sentences first, then the full notes. Diagrams you can move sit beside the idea they explain.'], ['See it worked', 'Several worked examples. Each one lets you try it before it shows you the next step.'], ['Do it', 'Questions from easy to hard, marked as you go. Type a formula and any correct form counts.'], ['Keep it', 'Flashcards, practice sets and a formula sheet for every course, and a tracker that brings back what you missed.']].map((x, i) => `<li><b>${i + 1}</b><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ol></section>
        <section class="try" id="hubTry" hidden aria-labelledby="tryH"><header><h2 id="tryH">Try one now</h2><p>Type your answer as a formula. Any correct form counts.</p></header><div class="quiz" id="tryQ"></div></section>
        <section class="study-tools" aria-labelledby="stH"><header class="leaf-head"><h2 id="stH">Study tools</h2></header><div class="tool-grid">${[['#examples', 'map', 'Worked examples', 'Every example of a topic together, to try before you look.'], ['#practice-sets', 'sets', 'Practice sets', 'Numbered sets of ten, marked as you go.'], ['#tests', 'track', 'Course tests', 'Twenty questions against the clock, marked at the end.'], ['#sheets', 'lab', 'Formula sheets', 'All the definitions and formulas of a course on one page.'], ['#flashcards', 'cards', 'Flashcards', 'The ones you miss come back sooner.'], ['#films', 'film', 'Videos', 'Short lessons, narrated and drawn as you watch.']].map(t => `<a href="${t[0]}">${ico(ICON[t[1]])}<b>${t[2]}</b><span>${t[3]}</span></a>`).join('')}</div></section>
      </div></div>
      ${RIEMANN}
      <footer class="foot"><a href="#record">Your tracker</a><a href="#play">Interactive diagrams</a><a href="#about">About Fresh Beyond</a><a href="${FRESH_HOME}">Back to Fresh</a></footer></div>`;
    // the globe and the plate under it, which names the constellation it is turned to
    const plate = id => { const S = STAGE[id], i = order.indexOf(S), N = nOf(id), d = stageDone(S), nb = k => order[(i + k + order.length) % order.length]; if (!S) return;
      $('#skyPlate').dataset.sec = S.sec; $('#skyPlate').innerHTML = `<button type="button" data-sky="${nb(-1).id}" aria-label="${esc(nb(-1).label)}">‹</button><a href="#${S.hash}"><small>${esc(secOf(S.sec).title)} · ${LEVEL[S.track]}</small><b>${esc(S.label)}</b><span>${d ? `${d} of ${S.all.length} done` : plural(S.all.length, unit(S))}${N.q ? `, ${N.q.toLocaleString('en-GB')} questions` : ''}</span><i>Open ${ARROW}</i></a><button type="button" data-sky="${nb(1).id}" aria-label="${esc(nb(1).label)}">›</button>`;
      $$('.sky-parts button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.part === S.sec))); };
    if (window.Atlas && order.length) {
      GLOBE = Atlas.globe($('#globe'), { courses: order.map(S => ({ id: S.id, sec: S.sec, title: S.label, list: S.all })), done, pick: plate, start: order.includes(first) ? first.id : order[0].id }); cleanups.push(() => { GLOBE.stop(); GLOBE = null; });
      plate(order.includes(first) ? first.id : order[0].id);
    }
    if (window.RHCard) cleanups.push(RHCard.mount($('#riemann')));
    hubTry();
  }
  view.addEventListener('click', e => {
    const b = e.target.closest('[data-part], [data-sky]'); if (!b || !GLOBE) return;
    if (b.dataset.sky) { const fwd = b === b.parentElement.lastElementChild; GLOBE.to(b.dataset.sky); const n = $$('#skyPlate button')[fwd ? 1 : 0]; if (n) n.focus({ preventScroll: true }); }
    else { const S = inSec(b.dataset.part).find(x => Atlas.has(x.id)); if (S) GLOBE.to(S.id); }
  });
  async function hubTry() {
    const S = STAGE.calc1 || IDX.stages[0]; if (!S || !S.all.length) return;
    let G; try { G = await partData(S, S.parts[0]); } catch (e) { return; }   // one part is enough for one question
    const box = $('#tryQ'); if (!box || !here('start') && location.hash.slice(1)) return;
    const pool = []; S.all.forEach(L => { const r = G[L.id]; if (r) r.x.forEach((q, i) => { if (!q.c && q.k <= 2) pool.push([L, i]); }); });
    if (!pool.length) return; const [L, i] = pool[Math.random() * pool.length | 0];
    box.innerHTML = window.Revise ? Revise.card({ src: L.id, k: 'x', i, q: REC[L.id].x[i] }) : ''; $('#hubTry').hidden = !box.innerHTML;
  }

  /* ---------- a course: its constellation, then its topics ---------- */
  function vStage(S) {
    document.title = `${S.label} · Fresh Beyond`;
    const d = stageDone(S), next = S.all.find(l => !done.has(l.id) && !l.missing) || S.all[0], N = nOf(S.id), X = secOf(S.sec);
    view.innerHTML = `<div class="page course-page" data-sec="${S.sec}">
      <header class="chead"><div class="chead-copy">${crumbs([['#courses', 'Courses'], ['#' + X.id, X.title]])}<h1>${esc(S.label)}</h1><p>${esc(S.sub)}</p>
        <div class="chead-facts">${levelTag(S.track)}<span>${plural(S.topics.length, 'topic')}</span><span>${plural(S.all.length, unit(S))}</span>${N.w ? `<span>${N.w} worked examples</span>` : ''}${N.q ? `<span>${N.q.toLocaleString('en-GB')} questions</span>` : ''}</div>
        <div class="hero-cta">${next ? `<a class="btn" href="#${next.id}">${d ? 'Carry on' : 'Start'}: ${esc(next.title)} ${ARROW}</a>` : ''}</div>
        <p class="chead-done"><b>${d}</b> of ${S.all.length} stars lit</p></div>
        <figure class="chead-sky">${sky(S, { big: 1, on: d && next ? next.id : '' })}<figcaption id="skyCap" aria-hidden="true">Each star is a ${unit(S)}</figcaption></figure></header></div>
      <div class="leaf" data-sec="${S.sec}"><div class="leaf-in">
      <nav class="cbar" aria-label="Study this course">${[['practice-sets/' + S.topics[0].hash, 'sets', 'Practice sets'], ['examples/' + S.topics[0].hash, 'map', 'Worked examples'], ['flashcards/' + S.hash, 'cards', 'Flashcards'], ['sheets/' + S.hash, 'lab', 'Formula sheet'], [S.mock ? 'mock/' + S.id : 'tests/' + S.hash, 'track', S.mock ? (S.id === 'bp0' ? 'Round 0 mock' : 'OFM mock') : 'Course test']].map(x => `<a href="#${x[0]}">${ico(ICON[x[1]])}${x[2]}</a>`).join('')}</nav>
      ${S.missingParts.length ? `<p class="note-soon">Some lectures of this course are still being written and will appear here when they are ready.</p>` : ''}
      ${window.BVL && S.topics.some(T => BVL.within(T).length) ? `<a class="panel vl-banner" href="#videos"><span class="vl-play" aria-hidden="true">▶</span><span><b>Video lessons</b><small>${plural(S.topics.reduce((n, T) => n + BVL.within(T).length, 0), 'narrated lesson')} of ten minutes or more, with worked examples and questions</small></span></a>` : ''}
      ${S.all.length ? `<ol class="route">${S.topics.map((T, ti) => { const dn = T.lectures.filter(l => done.has(l.id)).length, head = S.partTitles && S.partTitles[T.part] && (ti === 0 || S.topics[ti - 1].part !== T.part) ? `<li class="part-head"><h2>${esc(S.partTitles[T.part])}</h2></li>` : ''; return `${head}<li class="topic" id="${T.hash}"><div class="topic-no"><b>${esc(T.n)}</b><span>${dn}/${T.lectures.length}</span></div><div class="topic-main"><h2><a href="#${T.hash}">${esc(T.title)}</a></h2><ol class="lect-list">${T.lectures.map(lectRow).join('')}</ol></div></li>`; }).join('')}</ol>`
        : '<div class="panel empty"><h2>This course is being written</h2><p>The lectures will appear here as soon as they are ready.</p></div>'}
      ${window.Study ? Study.after(S) : ''}</div></div>`;
    const cap = $('#skyCap'), was = cap.textContent, say = e => { const a = e.target.closest && e.target.closest('[data-star]'), L = a && BY[a.dataset.star]; cap.textContent = L ? `${L.code} ${L.title}` : was; };
    $('.chead-sky').addEventListener('pointerover', say);
  }
  function vTopic(T) {
    const S = T.stage, i = S.topics.indexOf(T), prev = S.topics[i - 1], next = S.topics[i + 1];
    document.title = `${T.n} ${T.title} · ${S.label} · Fresh Beyond`;
    const cards = () => T.lectures.map(l => `<a class="lcard${l.missing ? ' is-soon' : ''}" href="#${l.id}"><div class="lcard-top"><b>${esc(l.code)}</b>${done.has(l.id) ? `<span class="tick is-done">${TICK}</span>` : tagsOf(l)}</div><h3>${esc(l.title)}</h3><p>${esc(l.blurb || '')}</p>${l.secs && l.secs.length ? `<ul>${l.secs.filter(x => !/^going deeper/i.test(x)).slice(0, 7).map(x => `<li>${inline(x)}</li>`).join('')}</ul>` : ''}<div class="lcard-foot">${l.missing ? '<span>Being written</span>' : `${l.mins ? `<span>${l.mins} min</span>` : ''}${l.wx ? `<span>${plural(l.wx, 'worked example')}</span>` : ''}${l.q ? `<span>${plural(l.q, 'question')}</span>` : ''}`}</div></a>`).join('');
    view.innerHTML = `<div class="page course-page" data-sec="${S.sec}">
      <header class="chead is-topic"><div class="chead-copy">${crumbs([['#' + S.sec, secOf(S.sec).title], ['#' + S.hash, S.label], ['', 'Topic ' + T.n]])}<h1>${esc(T.title)}</h1><p>${S.track === 'discover' ? `${plural(T.lectures.length, 'lesson')}. Start with any of them.` : `${plural(T.lectures.length, 'lecture')}, best in order: each one builds on the last.`}</p></div>
        <figure class="chead-sky">${sky(S, { big: 1, lit: new Set(T.lectures.map(l => l.id)) })}</figure></header></div>
      <div class="leaf" data-sec="${S.sec}"><div class="leaf-in">
      <nav class="cbar" aria-label="Study this topic"><a href="#practice-sets/${T.hash}">${ico(ICON.sets)}Practice sets</a><a href="#examples/${T.hash}">${ico(ICON.map)}Worked examples</a><a href="#flashcards/${T.hash}">${ico(ICON.cards)}Flashcards</a>${window.BVL ? T.lectures.filter(l => BVL.has(l.id)).map(l => `<a href="#video/${l.id}">${ico(ICON.film)}Video lesson ${esc(l.code)}</a>`).join('') : ''}</nav>
      ${window.BVL ? BVL.topicBanner(T) : ''}<div class="cards" id="tCards">${cards()}</div>
      <nav class="lect-nav" aria-label="Topics">${prev ? `<a href="#${prev.hash}"><small>Previous topic</small><b>${esc(prev.n)} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.hash}"><small>Next topic</small><b>${esc(next.n)} · ${esc(next.title)}</b></a>` : `<a href="#${S.hash}"><small>End of the course</small><b>Back to the course</b></a>`}</nav></div></div>`;
    lectData(T.lectures).then(() => { if (here(T.hash)) $('#tCards').innerHTML = cards(); }).catch(() => { });
  }

  /* ---------- questions ---------- */
  const MX_KEYS = [['^', '^'], ['√', 'sqrt('], ['π', 'pi'], ['e^', 'e^('], ['ln', 'ln('], ['|x|', '|'], ['(', '('], [')', ')'], ['sin', 'sin('], ['cos', 'cos(']];
  const varsOf = q => q.vs && q.vs.length ? q.vs : [q.v || 'x'];
  const andList = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  function mathBox(q, id) {
    const vs = varsOf(q), v = vs[0], ex = vs.length > 1 ? vs.join(' ') + ' + ' + vs[0] + '^2' : v === 'x' ? '3x^2 sin(x)' : '2' + v + ' cos(' + v + '^2)';
    return `<div class="mx"><div class="mx-row"><label class="sr" for="${id}">Your answer, as an expression in ${esc(andList(vs))}</label>
        <input id="${id}" class="mx-in" type="text" inputmode="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="an expression in ${esc(andList(vs))}, e.g. ${esc(ex)}" data-v="${esc(vs.join(','))}" aria-describedby="${id}-pre">
        <details class="mx-help"><summary aria-label="How to type maths">?</summary><div class="mx-help-pop" role="note"><b>How to type maths</b><p class="mx-vars">Use the variable${vs.length > 1 ? 's' : ''} ${esc(andList(vs))}${vs.length > 1 ? ' (write xy or x*y for a product)' : ''}.</p><dl>${BMath.HELP.filter(h => !q.c ? !/^\+ C/.test(h[0]) : true).map(h => `<div><dt><code>${esc(h[0])}</code></dt><dd>${esc(h[1])}</dd></div>`).join('')}</dl><p>The preview shows how your answer was read. Equivalent forms all count: ${tex('\ln|x|', false)} and <code>log(abs(x))</code> are the same answer.</p></div></details></div>
      <div class="mx-keys" aria-label="Maths keys">${MX_KEYS.map(k => `<button type="button" tabindex="-1" data-ins="${esc(k[1])}">${esc(k[0])}</button>`).join('')}</div>
      <div class="mx-pre" id="${id}-pre" aria-live="polite"><span class="mx-ph">Your answer will appear here, typeset.</span></div></div>`;
  }
  function qHtml(it, n, src) {
    const q = it.q, k = it.k, id = `q${src ? 'r' : ''}-${(src || '').replace(/\W/g, '')}${k}${it.i}`;
    const marks = q.k || 1, tags = k === 'x' ? `${q.c ? '<span class="qtag">+ C allowed</span>' : ''}${varsOf(q).join() !== 'x' ? `<span class="qtag">in ${esc(varsOf(q).join(', '))}</span>` : ''}` : '';
    let body;
    if (k === 'c') body = `<div class="opts">${q.o.map((o, j) => `<button type="button" data-o="${j}"><i>${'ABCDE'[j]}</i><span>${inline(o)}</span></button>`).join('')}</div>`;
    else if (k === 'n') body = `<div class="q-in"><label class="sr" for="${id}">Your answer, as a number</label><input id="${id}" class="num-in" type="text" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="e.g. 0.25, -3/4 or pi/4"><button type="button" class="btn small" data-act="check">Check</button><button type="button" class="chip" data-act="work">Show answer</button></div>`;
    else if (k === 'm') body = `<div class="mt-in mt-ans" style="--mc:${q.a[0].length}" role="group" aria-label="Your answer, entry by entry">${q.a.map((r, a) => r.map((_, b) => `<input type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="row ${a + 1}, column ${b + 1}">`).join('')).join('')}</div><div class="q-in"><button type="button" class="btn small" data-act="check">Check</button><button type="button" class="chip" data-act="work">Show answer</button>${q.up ? '<span class="qtag">any multiple counts</span>' : ''}</div>`;
    else if (k === 'x') body = `${mathBox(q, id)}<div class="q-in"><button type="button" class="btn small" data-act="check">Check</button><button type="button" class="chip" data-act="work">Show answer</button></div>`;
    else body = `<label class="sr" for="${id}">Your answer</label><textarea id="${id}" placeholder="Write your answer or proof, then have it marked."></textarea><div class="q-in"><button type="button" class="btn small" data-act="mark">Mark my answer</button><button type="button" class="chip" data-act="model">Show mark scheme</button></div>`;
    return `<div class="q" data-k="${k}" data-i="${it.i}"${src ? ` data-src="${src}"` : ''}>${n}<div class="q-top"><p>${inline(q.q)}</p><span class="q-meta">${tags}<i>${plural(marks, 'mark')}</i></span></div>${body}<div class="fb" hidden></div></div>`;
  }
  // a formula line is usually one piece of maths; some mix maths and words ("$a$ for $b$"): those are set as text
  const fTex = (f, mixed) => mixed ? `<span class="f-mixed">${inline(f)}</span>` : tex(f, true);
  function quizHtml(rec) { return Guide.questions(rec).map(it => qHtml(it, '')).join(''); }
  function numVal(s) { return BMath.number(s); }
  function numOk(q, raw) {
    const u = numVal(raw), v = numVal(q.a); if (isNaN(u) || isNaN(v)) return null;
    // within the stated tolerance, else within 0.5% (relative, so 6.63e-34 is judged at its own scale)
    const rel = v === 0 ? 1e-9 : Math.abs(v) * 0.005, t = q.tol ? numVal(q.tol) : rel;
    return Math.abs(u - v) <= (isNaN(t) ? rel : t) * (1 + 1e-9);
  }
  const fmtN = v => Math.abs(v) >= 1e5 || (Math.abs(v) < 1e-3 && v) ? v.toExponential(3) : String(+v.toPrecision(5));
  function answerTex(q) { try { return tex(BMath.toTex(q.a, { vars: varsOf(q) }) + (q.c ? ' + C' : ''), true); } catch (e) { return `<code>${esc(q.a)}</code>`; } }
  function workHtml(it) {
    const q = it.q, steps = q.st && q.st.length ? `<ol class="steps">${q.st.map(s => `<li>${inline(s)}</li>`).join('')}</ol>` : '';
    const ans = it.k === 'm' ? `<div class="ans-eq">${tex(`\\begin{pmatrix}${q.a.map(r => r.map(x => /^-?[\d.]+$/.test(x) ? x : BMath.toTex(x, { vars: [] })).join('&')).join('\\\\')}\\end{pmatrix}`, true)}</div>` : it.k === 'x' ? `<div class="ans-eq">${answerTex(q)}</div>` : `<b>Answer: ${/[a-z(]/i.test(q.a) ? tex(BMath.toTex(q.a, { vars: [] }), false) + ' ≈ ' + fmtN(numVal(q.a)) : esc(q.a)}</b>`;
    return `<div class="work"><span class="lbl">Model answer</span>${ans}${steps}${q.m ? `<p>${inline(q.m)}</p>` : ''}</div>`;
  }
  /* marks one question card. it = { k, i, q, src? }; returns true when handled. ok/seen are reported back through the card's dataset. */
  function mark(e, el, it, claim) {
    const q = it.q, fb = $('.fb', el), act = e.target.closest('[data-act]'), a = act && act.dataset.act, o = e.target.closest('[data-o]');
    const show = (cls, h) => { fb.hidden = false; fb.className = 'fb' + (cls ? ' ' + cls : ''); fb.innerHTML = h; };
    let ok = null, seen = false;
    if (it.k === 'c' && o && !o.disabled) {
      const pick = +o.dataset.o; ok = pick === q.a;
      $$('.opts button', el).forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('is-right'); else if (j === pick) b.classList.add('is-wrong'); });
      show(ok ? 'ok' : 'no', `<b>${ok ? 'Correct.' : 'Not quite.'}</b> ${q.y ? inline(q.y) : ok ? '' : 'The right answer is highlighted.'}`); if (ok) reward(3, 'Correct answer', claim);
    } else if (it.k === 'n' && a) {
      if (a === 'work') { show('', workHtml(it)); seen = true; }
      else { const raw = $('input', el).value, r = numOk(q, raw);
        if (r === null) show('', 'Type a number first: for example 0.25, -3/4, 2.4e3, or an exact value such as pi/4 or sqrt(2).');
        else { ok = r; show(ok ? 'ok' : 'no', ok ? `<b>Correct.</b>${workHtml(it)}` : `<b>Not yet.</b> You typed ${esc(fmtN(numVal(raw)))}. Check your working, then try again or press Show answer.`); if (ok) reward(5, 'Calculation solved', claim); } }
    } else if (it.k === 'm' && a) {
      if (a === 'work') { show('', workHtml(it)); seen = true; }
      else {
        const ins = $$('.mt-ans input', el), got = ins.map(i => numVal(i.value)), want = q.a.flat().map(numVal);
        if (got.some(isNaN)) show('', 'Fill in every entry with a number: for example 2, -3/4 or sqrt(2).');
        else {
          let f = 1; if (q.up) { const i = want.reduce((b, x, j) => Math.abs(x) > Math.abs(want[b]) ? j : b, 0); f = got[i] / want[i]; }
          const okE = got.map((x, j) => Math.abs(x - f * want[j]) <= 0.006 * Math.max(1, Math.abs(f * want[j]))); ok = Math.abs(f) > 1e-9 && okE.every(Boolean);
          ins.forEach((i, j) => { i.classList.toggle('is-right', ok || (!q.up && okE[j])); i.classList.toggle('is-wrong', !ok && !q.up && !okE[j]); });
          show(ok ? 'ok' : 'no', ok ? `<b>Correct.</b>${workHtml(it)}` : q.up ? '<b>Not yet.</b> The entries are not in the right ratio. Try again, or press Show answer.' : `<b>Not yet.</b> ${plural(okE.filter(x => !x).length, 'entry').replace('entrys', 'entries')} to look at again, marked in red.`); if (ok) reward(5, 'Matrix found', claim);
        }
      }
    } else if (it.k === 'x' && a) {
      if (a === 'work') { show('', workHtml(it)); seen = true; }
      else {
        const inp = $('input', el), raw = inp.value.trim(), vs = varsOf(q), v = andList(vs);
        if (!raw) show('', `Type your answer as an expression in ${esc(v)} first.`);
        else {
          const r = BMath.equivalent(raw, q.a, { vars: vs, plusC: !!q.c, positive: /:ofm-/.test(claim || '') });
          if (r.why === 'syntax') show('no', `<b>That could not be read.</b> ${esc(r.msg)}.`);
          else if (r.why === 'model' || r.why === 'nodomain') show('', 'This question could not be checked automatically. Compare your answer with the model answer.' + workHtml(it));
          else { ok = r.ok;
            const at = r.at == null ? '' : typeof r.at === 'string' ? r.at : `${vs[0]} = ${+r.at.toPrecision(3)}`;
            show(ok ? 'ok' : 'no', ok ? `<b>Correct.</b> ${q.c ? 'Equivalent up to a constant.' : 'Equivalent to the model answer.'}${workHtml(it)}`
              : r.why === 'domain' ? `<b>Not quite.</b> Your expression is undefined at ${esc(at)}, where the answer is defined. Check for a missing absolute value or a domain restriction.`
              : `<b>Not equivalent.</b> At ${esc(at)} ${q.c ? 'the difference from a correct answer is not constant' : `your expression gives ${esc(fmtN(r.got))}, but the answer is ${esc(fmtN(r.want))}`}. Try again, or press Show answer.`);
            if (ok) reward(5, 'Expression answered', claim); }
        }
      }
    } else if (it.k === 'q' && a) {
      const txt = $('textarea', el).value.trim(), model = q.a ? `<div class="work"><span class="lbl">Model answer</span><p>${inline(q.a)}</p></div>` : '';
      if (a === 'model' || !txt) { show('', `<b>Mark scheme${q.p.length > q.k ? `: any ${q.k} from` : ''}</b><ul class="pts">${q.p.map(p => `<li>${inline(p[0])}</li>`).join('')}</ul>${model}`); seen = true; }
      else { const t = norm(txt), hits = q.p.map(p => hit(t, p[1])), score = Math.min(q.k, hits.filter(Boolean).length); ok = score === q.k; el.dataset.pts = hits.map(h => h ? 1 : 0).join('');
        show(ok ? 'ok' : score ? '' : 'no', `<b>${score} out of ${q.k}.</b>${q.p.length > q.k ? ` Any ${q.k} of these points score.` : ''}<ul class="pts">${q.p.map((p, j) => `<li class="${hits[j] ? 'hit' : 'miss'}">${inline(p[0])}</li>`).join('')}</ul>${model}<p class="fine">Marked by looking for key ideas, so compare your answer with the model as well.</p>`); if (score > 0) reward(10, 'Written answer marked', claim); }
    } else return false;
    if (ok !== null) el.dataset.res = ok ? '1' : '0'; else if (seen && !el.dataset.res) el.dataset.res = 's';
    if (ok !== null || seen) el.dispatchEvent(new CustomEvent('bx-answer', { bubbles: true, detail: { ok, seen } }));
    return true;
  }
  const norm = s => ' ' + String(s).toLowerCase().replace(/[^a-z0-9%+\-^/=.]+/g, ' ').trim() + ' ';
  function hit(text, keys) {
    if (!keys) return false;
    return keys.split(' & ').every(grp => { grp = grp.trim(); const neg = grp[0] === '!'; if (neg) grp = grp.slice(1);
      const any = grp.split('|').some(k => { k = k.trim(); const whole = k[0] === '='; if (whole) k = k.slice(1); const kn = norm(k).trim(); return kn && (whole ? text.includes(' ' + kn + ' ') : text.includes(kn)); });
      return neg ? !any : any; });
  }
  // live typeset preview and the maths keys
  let prevRaf = 0;
  function preview(inp) {
    const box = inp.closest('.mx').querySelector('.mx-pre'), raw = inp.value.trim();
    if (!raw) { box.innerHTML = '<span class="mx-ph">Your answer will appear here, typeset.</span>'; box.classList.remove('is-bad'); return; }
    try { box.innerHTML = tex(BMath.toTex(raw, { vars: (inp.dataset.v || 'x').split(',') }), true); box.classList.remove('is-bad'); }
    catch (e) { box.innerHTML = `<span class="mx-err">${esc(e.message)}</span>`; box.classList.add('is-bad'); }
  }
  document.addEventListener('input', e => { const inp = e.target.closest && e.target.closest('.mx-in'); if (!inp) return; cancelAnimationFrame(prevRaf); prevRaf = requestAnimationFrame(() => preview(inp)); });
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('.mx-keys button'); if (b) e.preventDefault(); });
  document.addEventListener('focusin', e => { const m = e.target.closest && e.target.closest('.mx'); if (m) m.classList.add('mx-on'); });   // the keys stay once shown, so nothing jumps under a tap
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.mx-keys button'); if (!b) return;
    const inp = b.closest('.mx').querySelector('.mx-in'), s = inp.selectionStart == null ? inp.value.length : inp.selectionStart, t = inp.selectionEnd == null ? s : inp.selectionEnd, ins = b.dataset.ins;
    inp.value = inp.value.slice(0, s) + ins + inp.value.slice(t); const p = s + ins.length; inp.focus(); try { inp.setSelectionRange(p, p); } catch (er) { } preview(inp);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.q input')) { e.preventDefault(); const b = $('[data-act="check"]', e.target.closest('.q')); if (b) b.click(); } });
  document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('mx-help') && e.target.open) $$('.mx-help[open]').forEach(d => { if (d !== e.target) d.open = false; }); }, true);

  /* ---------- a lecture ---------- */
  function vLecture(L) {
    const S = L.stage, T = L.topic, k = S.all.indexOf(L), prev = S.all[k - 1], next = S.all[k + 1]; store.set('bx.last', L.id); CUR = null;
    document.title = `${L.code} ${L.title} · ${S.label} · Fresh Beyond`;
    const side = `<aside class="rail side" aria-label="Lectures in this topic"><div class="rail-box panel"><h4>${esc(S.label)} · Topic ${esc(T.n)}</h4>${T.lectures.map(l => `<a href="#${l.id}" class="${l === L ? 'is-on' : ''}${done.has(l.id) ? ' is-done' : ''}"${l === L ? ' aria-current="page"' : ''}><b>${esc(l.code)}</b><span>${esc(l.title)}</span></a>`).join('')}<h4 class="mt">Go to</h4><a href="#${T.hash}" class="one">Topic ${esc(T.n)} overview</a><a href="#${S.hash}" class="one">${esc(S.label)} course map</a></div></aside>`;
    view.innerHTML = `<div class="lecture">${side}<article class="sheet" id="sheet" data-ink="${S.sec}">${crumbs([['#' + S.hash, S.label], ['#' + T.hash, `${T.n} ${T.title}`], ['', L.code]])}
      <header class="lect-head"><div class="lect-tags"><span class="tag">${esc(S.short || S.label)} ${esc(L.code)}</span>${L.mins ? `<span>${L.mins} min</span>` : ''}<span id="lTags"></span></div><h1>${esc(L.title)}</h1><div class="first-look" id="firstLook"><span class="lbl">First look</span>Loading the lecture…</div><nav class="lsteps" id="lSteps" aria-label="Study steps"></nav></header>
      <div class="lect-strip" id="strip" hidden><button type="button" class="strip-sec" data-act="toc" aria-expanded="false" aria-controls="stripToc"><span class="strip-n" id="stripN">§1</span><span class="strip-t" id="stripT"></span></button><span class="strip-bar" aria-hidden="true"><i id="stripBar"></i></span><span class="strip-pc" id="stripPc">0%</span><button type="button" class="chip strip-q" data-jump="questions">Questions</button><div class="strip-toc" id="stripToc" hidden></div></div>
      <div id="lectBody"></div></article>
      <aside class="rail toc" aria-label="In this lecture"><div class="rail-box panel" id="tocBox"><h4>In this lecture</h4></div></aside></div>`;
    Promise.all([lectData([L]), filmsP]).then(() => draw(L, prev, next)).catch(() => draw(L, prev, next));
  }
  function draw(L, prev, next) {
    if (!here(L.id)) return; const rec = REC[L.id], S = L.stage;
    if (!rec) { $('#firstLook').innerHTML = `<span class="lbl">Being written</span>This lecture is still being written. It will appear here as soon as it is ready. <a href="#${S.hash}">Back to the course map</a>.`; return; }
    CUR = { L, rec }; window.dispatchEvent(new Event('gc-view'));
    const isDone = done.has(L.id), kinds = window.Labs ? Labs.kinds(L) : [], three = !!(window.Cine && Cine.has(L.id)), films = window.Films && !three ? Films.of(L.id) : [];   // a 3D film takes the place of the older videos
    $('#lTags').innerHTML = `${plural(L.ns, 'section')} · ${plural(L.q, 'question')}${L.wx ? ' · ' + plural(L.wx, 'worked example') : ''}${window.Cine && Cine.has(L.id) ? ' · <span class="dot-film">3D film</span>' : window.BVL && BVL.has(L.id) ? ' · <span class="dot-film">Video</span>' : films.length ? ' · <span class="dot-film">Video</span>' : ''}${kinds.length ? ' · <span class="dot-lab">Diagram</span>' : ''}`;
    $('#firstLook').innerHTML = `<span class="lbl">First look</span>${inline(rec.s)}`;
    const toc = L.secs.map((x, i) => `<a href="#${L.id}" data-sec="${i + 1}"><i>${i + 1}</i><span>${inline(x)}</span></a>`).join('') + `<a href="#${L.id}" data-jump="formulas" class="toc-x">${rec.f.length ? 'Formulas and watch-outs' : 'Watch out'}</a><a href="#${L.id}" data-jump="questions" class="toc-x">Questions (${L.q})</a>`;
    $('#tocBox').innerHTML = `<h4>In this lecture</h4>${toc}<div class="toc-tools"><button type="button" class="chip" data-act="folds" aria-pressed="false">Open all proofs</button><button type="button" class="chip" data-act="print">Print</button></div>`;
    $('#stripToc').innerHTML = toc;
    $('#lSteps').innerHTML = [['sec', 1, 'Read', plural(L.ns, 'section')], L.wx && ['wex', 1, 'See it worked', plural(L.wx, 'example')], L.q && ['jump', 'questions', 'Do it', plural(L.q, 'question')], ['jump', 'formulas', 'Keep it', rec.f.length ? plural(rec.f.length, 'formula') : 'watch-outs']].filter(Boolean).map((x, i) => `<a href="#${L.id}" data-${x[0] === 'wex' ? 'to-wex' : x[0]}="${x[1]}"><i>${i + 1}</i><b>${x[2]}</b><span>${x[3]}</span></a>`).join('');
    const nProof = rec.b.filter(b => b[0] === 'h3' && /^(proof|going deeper)\b/i.test(b[1])).length;
    const atEnd = window.PLAY_AT && PLAY_AT[L.id] || [];   // diagrams that belong to the whole lecture come after the notes; the notes place the others
    $('#lectBody').innerHTML = `
      <div class="lect-actions">${nProof ? '<button type="button" class="chip" data-act="folds" aria-pressed="false">Open all proofs</button>' : ''}${L.wx ? `<button type="button" class="chip" data-act="wexall" aria-pressed="${wexOpen()}">Show all working</button>` : ''}<span id="resumeAt"></span></div>
      ${window.Cine && Cine.has(L.id) ? '<div data-cine></div>' : ''}${!three && window.BVL && BVL.has(L.id) ? '<div class="vl-embed" data-vl></div>' : ''}${window.BVL ? (three && BVL.has(L.id) ? BVL.banner(L.id) : '') + BVL.topicBanner(L.topic) : ''}${films.map((f, i) => `<div class="film-host" data-film="${i}"></div>`).join('')}
      ${rec.b.some(b => b[0] === 'guess') || !(window.BGUESS && BGUESS[L.id]) ? '' : guessHtml(BGUESS[L.id])}
      <div class="notes" id="notes">${blocks(rec.b)}</div>
      ${kinds.filter(kd => !rec.b.some(b => b[0] === 'lab' && b[1].split(/\s+/)[0] === kd)).length || atEnd.length ? `<section class="block" id="labs"><h2>See it move</h2><p class="sub">Change one thing at a time and watch what happens.</p>${atEnd.concat(kinds).map(kd => `<div class="lab-host" data-lab="${kd}"></div>`).join('')}</section>` : ''}
      <section class="block" id="formulas">${rec.f.length ? `<h2>Formulas to know</h2><div class="formulas">${rec.f.map(f => `<div><span class="f-eq">${fTex(f[0], f[2])}</span><span>${inline(f[1])}</span></div>`).join('')}</div>` : ''}
      ${rec.w.length ? `<h2>Watch out</h2><ul class="watch">${rec.w.map(w => `<li>${inline(w)}</li>`).join('')}</ul>` : ''}</section>
      ${L.q ? `<section class="block" id="questions"><h2>Check yourself <small id="qScore"></small></h2><div class="q-progress"><span id="qProg">0 of ${L.q} answered</span><div class="meter"><i id="qBar"></i></div></div><p class="sub">${plural(L.q, 'question')}, easiest first, marked here as you go.${rec.x.length ? ' Formulas are checked for equivalence, so any correct form counts.' : ''}</p><div class="qone" role="group" aria-label="Questions"><div class="qone-dots" id="qDots" aria-hidden="true"></div><button type="button" class="chip" data-act="one"></button></div><div class="quiz" id="lectQuiz">${quizHtml(rec)}</div><div class="qone-nav"><button type="button" class="chip" data-act="qprev">Previous</button><span id="qAt"></span><button type="button" class="btn small" data-act="qnext">Next question</button></div></section>` : ''}
      <div class="done-row"><p>${isDone ? 'You have finished this lecture.' : 'Read it, tried the questions, understood it?'}</p><button type="button" class="btn small${isDone ? ' ghost' : ''}" data-act="done">${isDone ? 'Done ✓ (undo)' : 'Mark as done'}</button></div>
      <nav class="lect-nav" aria-label="Lectures">${prev ? `<a href="#${prev.id}"><small>Previous</small><b>${esc(prev.code)} · ${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="#${next.id}"><small>Next</small><b>${esc(next.code)} · ${esc(next.title)}</b></a>` : `<a href="#${S.hash}"><small>End of ${esc(S.label)}</small><b>Back to the course map</b></a>`}</nav>`;
    $$('[data-film]', view).forEach(el => cleanups.push(Films.mount(el, films[+el.dataset.film])));
    $$('[data-cine]', view).forEach(el => cleanups.push(Cine.mount(el, L.id)));
    $$('[data-vl]', view).forEach(el => cleanups.push(BVL.embed(el, L.id)));
    $$('.lab-host', view).forEach(el => cleanups.push(Labs.mount(el, el.dataset.lab, { arg: el.dataset.arg, L })));
    if (window.LA) $$('.la-fig', view).forEach(el => cleanups.push(LA.figure(el)));
    if (L.q) one(store.get('bx.one', 1) ? 0 : -1);
    reading(L);
  }
  // the questions one at a time (the usual way) or all on one page (bx.one)
  let QI = 0; const firstOpen = () => Math.max(0, $$('#lectQuiz .q').findIndex(q => !q.dataset.res));
  function one(i, move) {
    const box = $('#questions'), Q = $$('#lectQuiz .q'); if (!box || !Q.length) return; const on = i >= 0; QI = Math.max(0, Math.min(Q.length - 1, i));
    box.classList.toggle('is-one', on); $('[data-act="one"]', box).textContent = on ? 'Show all the questions' : 'One at a time'; Q.forEach((q, k) => q.classList.toggle('is-now', k === QI));
    $('#qAt').textContent = `${QI + 1} of ${Q.length}`; $('[data-act="qprev"]').disabled = !QI; $('[data-act="qnext"]').disabled = QI === Q.length - 1; dots();
    if (on && move) { const r = $('#qDots').getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .6) box.scrollIntoView({ block: 'start' }); }
  }
  const dots = () => { const d = $('#qDots'); if (d) d.innerHTML = $$('#lectQuiz .q').map((q, k) => `<i class="${q.dataset.res === '1' ? 'ok' : q.dataset.res === '0' ? 'no' : ''}${k === QI ? ' on' : ''}" data-q="${k}"></i>`).join(''); };
  view.addEventListener('click', e => { const d = e.target.closest('#qDots [data-q]'); if (d) { const i = +d.dataset.q; if ($('#questions').classList.contains('is-one')) one(i, 1); else jumpTo($$('#lectQuiz .q')[i]); } });
  // long reading: the strip under the bar (section, progress, contents), the contents rail, and where you stopped
  // phones: a long formula in a line of text scrolls by itself
  const wideTex = () => { if (innerWidth < 760) $$('#sheet .katex', view).filter(k => k.getBoundingClientRect().right > innerWidth - 24 && !k.closest('.katex-display, .tb-wrap')).forEach(k => k.classList.add('is-wide')); };
  view.addEventListener('toggle', wideTex, true);
  function reading(L) {
    if (document.fonts) document.fonts.ready.then(wideTex); wideTex();
    const strip = $('#strip'), sheet = $('#sheet'), heads = $$('.notes h2', view), links = $$('#tocBox [data-sec]'), key = 'bx.read.' + L.id, was = store.get(key, null);
    strip.hidden = false; let raf = 0, best = was ? was.p : 0, curSec = -1;
    if (was && was.p > 0.08 && was.p < 0.97 && was.s > 1) $('#resumeAt').innerHTML = `<button type="button" class="chip is-gold" data-sec="${was.s}">Resume at §${was.s}</button>`;
    const upd = () => {
      raf = 0; if (!sheet.isConnected) return; const r = sheet.getBoundingClientRect(), barH = bar.getBoundingClientRect().height, span = Math.max(1, r.height - innerHeight + barH);
      const p = Math.min(1, Math.max(0, (barH - r.top) / span)); $('#stripBar').style.transform = `scaleX(${p})`; $('#stripPc').textContent = Math.round(p * 100) + '%';
      document.documentElement.style.setProperty('--read', p.toFixed(3));
      let s = 0; for (let i = 0; i < heads.length; i++) if (heads[i].getBoundingClientRect().top < barH + 90) s = i + 1;
      if (s !== curSec) { curSec = s; $('#stripN').textContent = s ? '§' + s : 'Start'; $('#stripT').textContent = s ? plain(L.secs[s - 1]) : L.title; links.forEach(a => a.classList.toggle('is-on', +a.dataset.sec === s)); }
      if (p > best + 0.02 || s !== (was && was.s)) { best = Math.max(best, p); store.set(key, { p: best, s: Math.max(s, 1) }); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd); };
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    cleanups.push(() => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); document.documentElement.style.removeProperty('--read'); });
    upd();
  }
  function jumpTo(el) { if (!el) return; const d = el.closest('details'); if (d) d.open = true; el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }

  /* ---------- clicks inside the view ---------- */
  view.addEventListener('click', e => {
    const sec = e.target.closest('[data-sec]');                     // only the lesson's own contents, whose data-sec is a section number: elsewhere data-sec names a subject
    const secTo = sec && /^\d+$/.test(sec.dataset.sec) ? $('#sec-' + sec.dataset.sec) : null;
    if (secTo) { e.preventDefault(); jumpTo(secTo); closeToc(); return; }
    const tw = e.target.closest('[data-to-wex]'); if (tw) { e.preventDefault(); jumpTo($('.notes .wex')); return; }
    const jump = e.target.closest('[data-jump]'); if (jump) { e.preventDefault(); jumpTo(document.getElementById(jump.dataset.jump)); closeToc(); return; }
    const qEl = e.target.closest('.q');
    if (qEl && !qEl.dataset.src && CUR) { const rec = CUR.rec, k = qEl.dataset.k, i = +qEl.dataset.i; if (mark(e, qEl, { k, i, q: rec[k][i] }, `practice:${CUR.L.id}:${k}:${i}`)) { tally(); return; } }
    const act = e.target.closest('[data-act]'); if (!act) return;
    const a = act.dataset.act;
    if (a === 'toc') { const t = $('#stripToc'), on = t.hidden; t.hidden = !on; act.setAttribute('aria-expanded', String(on)); }
    if (a === 'print') { $$('.notes details').forEach(d => { d.open = true; }); window.print(); }
    if (a === 'wexall') { const on = act.getAttribute('aria-pressed') !== 'true'; store.set('bx.wex', on ? 1 : 0); act.setAttribute('aria-pressed', String(on)); $$('.wex[data-n]').forEach(x => { x.classList.toggle('is-all', on); }); return; }
    if (a === 'one') { const box = $('#questions'), on = !box.classList.contains('is-one'); store.set('bx.one', on ? 1 : 0); one(on ? firstOpen() : -1); return; }
    if (a === 'qprev' || a === 'qnext') { one(QI + (a === 'qnext' ? 1 : -1), 1); return; }
    if (a === 'folds') { const on = act.getAttribute('aria-pressed') !== 'true'; $$('.notes details.fold').forEach(d => { d.open = on; }); $$('[data-act="folds"]').forEach(b => { b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Fold all proofs' : 'Open all proofs'; }); }
    if (a === 'done' && CUR) {
      const id = CUR.L.id; if (done.has(id)) done.delete(id); else done.add(id); store.set('bx.done', [...done]); const on = done.has(id);
      if (on) reward(10, 'Lecture completed', 'lecture:' + id);
      act.textContent = on ? 'Done ✓ (undo)' : 'Mark as done'; act.classList.toggle('ghost', on); act.previousElementSibling.textContent = on ? 'You have finished this lecture.' : 'Read it, tried the questions, understood it?';
      $$('.rail.side a').forEach(x => { if (x.getAttribute('href') === '#' + id) x.classList.toggle('is-done', on); });
    }
  });
  function closeToc() { const t = $('#stripToc'); if (t && !t.hidden) { t.hidden = true; const b = $('.strip-sec'); if (b) b.setAttribute('aria-expanded', 'false'); } }
  document.addEventListener('click', e => { if (!e.target.closest('.lect-strip')) closeToc(); });
  function tally() { dots(); const qs = $$('#lectQuiz .q'), d = qs.filter(q => q.dataset.res === '1' || q.dataset.res === '0'), r = qs.filter(q => q.dataset.res === '1'); const el = $('#qScore'); if (el) el.textContent = d.length ? `${r.length} of ${d.length} right` : ''; const n = qs.filter(q => q.dataset.res).length, p = $('#qProg'), b = $('#qBar'); if (p) p.textContent = `${n} of ${qs.length} answered`; if (b) b.style.setProperty('--v', (qs.length ? n / qs.length * 100 : 0) + '%'); }
  window.addEventListener('beforeprint', () => $$('.notes details').forEach(d => { d.open = true; }));

  /* ---------- the films page ---------- */
  function vFilms(h) {
    document.title = 'Videos · Fresh Beyond';
    const all = Films.all().filter(f => BY[f.lecture]), pick = h.split('/')[1], cur = all.find(f => f.lecture === pick) || null;
    const of = S => all.filter(f => BY[f.lecture].stage === S), Ss = IDX.stages.filter(S => of(S).length), S = cur ? BY[cur.lecture].stage : Ss.find(x => x.hash === pick) || Ss.find(x => x === (BY[store.get('bx.last', '')] || {}).stage) || Ss.find(x => x.hash === 'calc1') || Ss[0], Ts = S ? S.topics.map(T => [T, of(S).filter(f => BY[f.lecture].topic === T)]).filter(x => x[1].length) : [];
    const threeD = window.Cine ? Object.keys(Cine.list).filter(Cine.has).map(k => BY[k]).filter(Boolean) : [];
    const best = ['st-2-4', 'fo-1-2', 'gm-1-1', 'pa-1-3', 'br-2-2', 'al-1-2', 'ne-1-1', 'ht-1-1', 'st-1-1'].map(k => threeD.find(L => L.id === k)).filter(Boolean), picks = best.length ? best : threeD.slice(0, 9), rest = threeD.filter(L => !picks.includes(L));
    const card = L => `<a class="cine-card" href="#${L.id}"><img src="img/cine-${L.id}.jpg?v=1" alt="" width="960" height="540" loading="lazy"><span><small>${esc(L.stage.label)}</small><b>${esc(Cine.list[L.id])}</b></span></a>`;
    view.innerHTML = `<div class="page films-page">${crumbs([['', 'Videos']])}<header class="page-head"><h1>Videos</h1><p>${all.length ? `${plural(all.length, 'short lesson')}, narrated and drawn as you watch. Each one also sits inside its lecture.` : 'The films are being made. They will appear here as soon as they are ready.'}</p></header>
      ${threeD.length && !cur ? `<section class="cine-row" aria-label="3D films"><h2>3D films</h2><p>One long shot through a world drawn as you watch. Drag to look round.</p><div>${picks.map(card).join('')}</div>${rest.length ? `<details class="cine-all"><summary>All ${threeD.length} 3D films, course by course</summary>${IDX.stages.map(St => [St, threeD.filter(L => L.stage === St)]).filter(x => x[1].length).map(([St, Ls]) => `<h3>${esc(St.label)}</h3><div>${Ls.map(card).join('')}</div>`).join('')}</details>` : ''}</section>` : ''}
      <div id="filmStage">${cur ? '<div class="film-host"></div>' : ''}</div>
</div>${S ? `<div class="leaf" data-sec="${S.sec}"><div class="leaf-in leaf-side">${window.Study ? Study.chooser('films', S, x => Ss.includes(x)) : ''}<div class="leaf-main"><h2>${esc(S.label)}</h2>${window.BVL && S.topics.some(T => BVL.within(T).length) ? `<p><a class="chip" href="#videos">Long lessons for this course, over ten minutes each ${ARROW}</a></p>` : ''}${Ts.map(([T, fs]) => `<section class="film-sec"><h3>${esc(T.n)} ${esc(T.title)}</h3><div class="film-list">${fs.map(f => { const L = BY[f.lecture]; return `<a class="film-card${cur === f ? ' is-on' : ''}${done.has(L.id) ? ' is-done' : ''}" href="#films/${L.id}">${ico(ICON.film)}<span><small>${esc(L.code)}</small><b>${esc(f.title)}</b></span></a>`; }).join('')}</div></section>`).join('')}</div></div></div>` : ''}`;
    if (cur) { const host = $('#filmStage .film-host'); cleanups.push(Films.mount(host, cur)); const L = BY[cur.lecture]; host.insertAdjacentHTML('afterend', `<p class="film-from">From the lecture <a href="#${L.id}">${esc(L.stage.label)} ${esc(L.code)} · ${esc(L.title)}</a></p>`); }
  }
  function vAbout() {
    document.title = 'About · Fresh Beyond';
    view.innerHTML = `<div class="page">${crumbs([['', 'About']])}<header class="page-head"><h1>About Fresh Beyond</h1><p>The part of Fresh for students who want more than the syllabus: ${IDX.stages.length} courses to study properly, from a first look to university and olympiad work.</p></header></div>
      <div class="leaf"><div class="leaf-in about">
        <section><h2>Where to start</h2><p>Courses marked <strong>Start here</strong> need no maths. <strong>University</strong> courses begin where school stops and prove what they use. <strong>Olympiad</strong> courses are for competition problems. If you know where you want to end up, <a href="#paths">follow a path</a>.</p></section>
        <section><h2>How a lesson is built</h2><ol><li><strong>Read.</strong> The idea in a few plain sentences, then the notes: definitions, theorems, and proofs that stay folded until you open them.</li><li><strong>See it worked.</strong> Try each example first, then open the working one step at a time.</li><li><strong>Do it.</strong> Questions from easy to hard: multiple choice, numbers, formulas and written answers, marked on your device.</li><li><strong>Keep it.</strong> The formulas of the lesson become flashcards and go on the formula sheet of the course.</li></ol></section>
        <section><h2>How formulas are marked</h2><p>Your expression is compared with the model answer at many random points, so any equivalent form counts. An antiderivative marked (+C) may differ from the model by a constant.</p></section>
        <section><h2>Good to know</h2><p>The lessons, questions and videos are original, written for Fresh. Your progress is saved in this browser only. There are no accounts and nothing is sent anywhere. Built on the engine of Quilio, Fresh’s chemistry site.</p></section></div></div>`;
  }

  /* ---------- router ---------- */
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    cleanups.forEach(f => { try { f && f(); } catch (e) { } }); cleanups = []; CUR = null; closeSearch(); if (window.BVL) BVL.stop();
    if (h === 'enter') { try { history.replaceState(null, '', '#start'); } catch (e) { } }
    window.dispatchEvent(new Event('gc-view'));
    let tool = '';
    if (!h || h === 'start' || h === 'enter' || h === 'home') vHub();
    else if (h === 'about') vAbout();
    else if (h === 'films' || h.startsWith('films/')) { vFilms(h); tool = 'films'; }
    else if ((h === 'videos' || h.startsWith('video/')) && window.BVL) { BVL.page(view, h); tool = 'films'; }
    else if (h.startsWith('practice-sets') && window.PracticeSets) { PracticeSets.page(view, h); tool = 'practice-sets'; }
    else if ((h === 'mock' || h.startsWith('mock/')) && window.PracticeSets) { PracticeSets.mock(view, h); tool = 'practice-sets'; }
    else if (h.startsWith('flashcards') && window.Revise) { Revise.cards(view, h); tool = 'flashcards'; }
    else if ((h === 'play' || h.startsWith('play/')) && window.Play) { cleanups.push(Play.page(view, h)); }
    else if (h === 'record' && window.Revise) { Revise.page(view); tool = 'record'; }
    else if (h === 'courses') { vCourses(); tool = 'courses'; }
    else if (secOf(h)) { vCourses(secOf(h)); tool = 'courses'; }
    else if (LEVEL[h] || h === 'level-olympiad') { vCourses(null, h === 'level-olympiad' ? 'olympiad' : h); tool = 'courses'; }
    else if (window.Study && Study.is(h)) { cleanups.push(Study.page(view, h)); tool = Study.tool(h); }
    else if (STAGE[h]) { vStage(STAGE[h]); tool = 'courses'; }
    else if (TOPIC[h]) { vTopic(TOPIC[h]); tool = 'courses'; }
    else if (BY[h]) { vLecture(BY[h]); tool = 'courses'; }
    else if (/^track-/.test(h) || h === 'questions' || h === 'formulas') return;   // in-page anchors
    else vHub();
    $$('#tabs a').forEach(a => { const on = a.dataset.tool === tool; a.classList.toggle('is-on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.body.dataset.view = BY[h] ? 'lecture' : (!h || h === 'start') ? 'hub' : 'page';
    window.scrollTo(0, 0); try { view.focus({ preventScroll: true }); } catch (e) { }
  }

  /* ---------- search ---------- */
  const qIn = $('#q'), resEl = $('#results');
  function closeSearch() { resEl.hidden = true; resEl.innerHTML = ''; qIn.setAttribute('aria-expanded', 'false'); }
  const KIND = ['', 'section', 'definition', 'formula'];
  function search() {
    const toks = qIn.value.toLowerCase().split(/\s+/).filter(Boolean); if (!toks.length) return closeSearch();
    const out = SEARCH.filter(x => toks.every(t => x.hay.includes(t))).sort((a, b) => a.k - b.k || a.hay.indexOf(toks[0]) - b.hay.indexOf(toks[0])).slice(0, 12);
    resEl.hidden = false; qIn.setAttribute('aria-expanded', 'true');
    resEl.innerHTML = out.length ? out.map((x, i) => `<a href="#${x.L.id}" class="${i ? '' : 'is-on'}" role="option"><b>${esc(x.L.stage.short || x.L.stage.label)} ${esc(x.L.code)}</b><span>${esc(plain(x.t))}${x.k ? `<em>${KIND[x.k]} in ${esc(x.L.title)}</em>` : ''}</span></a>`).join('') : '<div class="none">Nothing matches. Try one word, such as “limit” or “series”.</div>';
  }
  // search covers titles at once; on first use it also reads every course's text, so sections, definitions and formulas join in
  let allP = null;
  const ensureAll = () => allP || (allP = IDX.stages.reduce((p, S) => p.then(() => Promise.all(S.parts.map(P => partData(S, P).then(() => { if (document.activeElement === qIn && qIn.value.trim()) search(); }))).catch(() => { })), Promise.resolve()));
  qIn.addEventListener('input', search); qIn.addEventListener('focus', () => { if (IDX) ensureAll(); search(); });
  qIn.addEventListener('keydown', e => { if (e.key === 'Escape') { qIn.value = ''; closeSearch(); qIn.blur(); } if (e.key === 'Enter') { const a = $('a', resEl); if (a) { location.hash = a.getAttribute('href'); qIn.value = ''; closeSearch(); qIn.blur(); } } if (e.key === 'ArrowDown') { const a = $('a', resEl); if (a) { e.preventDefault(); a.focus(); } } });
  resEl.addEventListener('keydown', e => { const a = e.target.closest('a'); if (!a) return; if (e.key === 'ArrowDown' && a.nextElementSibling) { e.preventDefault(); a.nextElementSibling.focus(); } if (e.key === 'ArrowUp') { e.preventDefault(); (a.previousElementSibling || qIn).focus(); } if (e.key === 'Escape') { closeSearch(); qIn.focus(); } });
  resEl.addEventListener('click', () => { qIn.value = ''; setTimeout(closeSearch, 0); });
  document.addEventListener('click', e => { if (!e.target.closest('.search')) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); qIn.focus(); } });
  $('#searchBtn').addEventListener('click', () => { bar.classList.toggle('search-open'); if (bar.classList.contains('search-open')) qIn.focus(); });

  window.GC = { fTex, blocks, quizHtml, qHtml, mark, workHtml, num: numVal, norm, hit, plural, tex, inline, plain, esc, store, done, ALL, BY, TOPIC, REC, cur: () => CUR, stageData, lectData, reward, crumbs, ARROW, ICON, ico, get IDX() { return IDX; } };

  /* ---------- boot ---------- */
  async function boot() {
    let C;
    try { const r = await fetch('data/courses.json?v=' + VER); if (!r.ok) throw new Error(r.status); C = await r.json(); }
    catch (e) { const b = $('#boot'); b.classList.add('is-error'); $('#bootMsg').textContent = 'Fresh Beyond could not load. Check your connection and try again.'; return; }
    COUNT = await fetch('data/counts.json?v=' + VER).then(r => r.ok ? r.json() : {}).catch(() => ({}));
    IDX = { tracks: C.tracks, sections: C.sections, courses: C.courses, stages: [] };
    const live = C.courses.filter(c => !c.soon);
    const trees = await Promise.all(live.map(c => Promise.all(c.parts.map(p => fetch(`data/tree-${p}.json?v=${VER}`).then(r => r.ok ? r.json() : null).catch(() => null)))));
    live.forEach((c, ci) => {
      const S = { id: c.id, hash: c.id, label: c.title, short: c.short || c.title, sub: c.sub, level: c.level, track: c.track, sec: c.section, course: c, partTitles: c.partTitles || null, mock: !!c.mock, parts: [], topics: [], all: [], missingParts: [] };
      trees[ci].forEach((t, pi) => {
        if (!t || !Array.isArray(t.topics)) { S.missingParts.push(c.parts[pi]); return; }
        const P = { id: t.part || c.parts[pi], files: t.files || [], course: S }; S.parts.push(P);
        t.topics.forEach(tp => {
          let T = S.topics.find(x => String(x.n) === String(tp.n));
          if (!T) { T = { n: String(tp.n), title: tp.title, lectures: [], stage: S, part: P.id, hash: `${S.hash}-t${tp.n}` }; S.topics.push(T); TOPIC[T.hash] = T; }
          (tp.lectures || []).forEach(l => { if (BY[l.id]) { console.warn('Beyond: lecture listed twice', l.id); return; } const L = Object.assign({}, l, { part: P.id, stage: S, topic: T }); T.lectures.push(L); BY[L.id] = L; ALL.push(L); SEARCH.push({ L, t: L.title, k: 0, hay: `${L.code} ${L.title} ${S.label} ${L.blurb || ''}`.toLowerCase() }); });
        });
      });
      S.topics.forEach(T => T.lectures.forEach(L => S.all.push(L)));
      IDX.stages.push(S); STAGE[S.hash] = S;
    });
    // a course with no films says so in courses.json (films: false), so that no missing file is asked for
    // the films (about half a megabyte of scene data) load alongside, so the first page never waits for them
    filmsP = window.Films ? Films.load(IDX.stages.filter(S => S.course.films !== false).flatMap(S => S.parts.map(p => p.id))).catch(() => { }) : Promise.resolve();
    filmsP.then(() => { if (document.body.dataset.view === 'hub' || here('films') || location.hash.startsWith('#films/')) { const y = scrollY; route(); scrollTo(0, y); } });
    window.addEventListener('hashchange', route); route();
    $('#boot').hidden = true; window.dispatchEvent(new Event('fresh-science-ready'));
    // the lecture text (about 3 MB) loads only when it is needed: a lecture, a topic, or search (below)
  }
  $('#bootRetry').addEventListener('click', () => location.reload());
  boot();
})();
