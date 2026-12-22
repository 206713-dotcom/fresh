/* Quilio: exam questions. Structured questions in the style of Cambridge Paper 4: one situation (a table, a graph, an
   equation), then linked parts (a), (b)(i)… that get harder. The text lives in data/exam-igcse.txt (format at its top) and is
   fetched only when a question or a topic's Practice sets page is opened.
   Each part is an ordinary question card (js/revise.js, with it.exam), so it is answered and marked like the rest of Quilio:
   a calculation marks itself, a written answer is marked by the student or the local AI, against the mark scheme.
   A calculation that comes out wrong can still earn marks for its working.
   Route: #practice-sets/<topic hash>/e<number>. The best mark is kept in qps.done, as for a practice set.          */
(function (root) {
  'use strict';
  /* ---------- reading the text (also used by tests/chemistry-exam-questions.test.mjs) ---------- */
  function parse(text, Guide, warn) {
    const out = []; let Q = null, P = null, ctx = [], m;
    const say = t => { if (warn) warn.push((Q ? Q.id : '') + ' ' + (P ? P.l : '') + ': ' + t); };
    const flush = () => { const b = blocks(ctx, Guide); ctx = []; return b; };
    for (const L of String(text).replace(/\r\n?/g, '\n').split('\n')) {
      if (!L.trim() || L.startsWith('# ')) continue;
      if ((m = /^== (\S+)\/(\d+) \| (.+)$/.exec(L))) { Q = { id: m[1] + '/e' + m[2], topic: m[1], n: +m[2], title: m[3].trim(), parts: [], marks: 0 }; out.push(Q); P = null; ctx = []; }
      else if (!Q) continue;
      else if (/^(>|\||!plot |\$\$)/.test(L)) ctx.push(L);
      else if ((m = /^((?:\([a-z]+\))+) \[(\d+)\] \{([\d-]+)\} (.+)$/.exec(L))) { P = { l: m[1], m: +m[2], lec: 'ci-' + m[3], q: m[4].trim(), b: flush(), o: [], ans: null, p: [], a: '', y: '', u: '' }; Q.parts.push(P); Q.marks += P.m; }
      else if (!P) say('stray line ' + L.slice(0, 40));
      else if ((m = /^-(\*?) (.+)$/.exec(L))) { if (m[1]) P.right = P.o.length; P.o.push(m[2].trim()); }
      else if (L.startsWith('= ')) P.ans = L.slice(2).split('~').map(s => s.trim());
      else if (L.startsWith('U: ')) P.u = L.slice(3).trim();
      else if (L.startsWith('Y: ')) P.y = L.slice(3).trim();
      else if (L.startsWith('A: ')) P.a = L.slice(3).trim();
      else if (L.startsWith('+ ')) { const k = L.indexOf(' :: '); P.p.push(k < 0 ? [L.slice(2).trim(), ''] : [L.slice(2, k).trim(), L.slice(k + 4).trim()]); }
      else say('unknown line ' + L.slice(0, 40));
    }
    // the same shape as the lecture questions: c multiple choice, n calculation, q written
    out.forEach(q => q.parts.forEach((p, i) => {
      p.k = p.o.length ? 'c' : p.ans ? 'n' : 'q';
      p.it = { src: p.lec, k: p.k, i: q.id + p.l, exam: true, l: p.l, q: p.k === 'c' ? { q: p.q, o: p.o, a: p.right, y: p.y } : p.k === 'n' ? { k: p.m, q: p.q, a: p.ans, u: p.u, st: p.p.map(x => x[0]) } : { k: p.m, q: p.q, p: p.p, a: p.a } };
    }));
    return out;
  }
  function blocks(lines, Guide) {
    const out = []; let run = [];
    const end = () => { if (run.length) out.push(...Guide.parseNotes(run, 'exam')); run = []; };
    lines.forEach(L => { if (L.startsWith('!plot ')) { end(); out.push(['plot', plotOf(L.slice(6))]); } else if (L.startsWith('>')) { run.push(L.slice(1).trim()); } else run.push(L); });
    end(); return out;
  }
  function plotOf(s) { const c = s.split('|').map(x => x.trim()), two = t => t.split(',').map(Number); return { x: c[0], y: c[1], xm: two(c[2]), ym: two(c[3]), pts: c[4].split(/\s+/).map(two) }; }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { parse }; return; }

  /* ---------- the page ---------- */
  const doc = root.document, $ = (s, r) => (r || doc).querySelector(s), $$ = (s, r) => [...(r || doc).querySelectorAll(s)];
  const G = () => root.GC, esc = s => G().esc(String(s)), KEY = 'qps.done', FILE = { igcse: 'data/exam-igcse.txt?v=1' };
  const done = () => G().store.get(KEY, {}), loads = {};
  // every question of a stage, or [] where there are none (KS3, AS and A Level so far)
  function load(stage) { const f = FILE[stage]; if (!f) return Promise.resolve([]); return loads[stage] || (loads[stage] = fetch(f).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(t => parse(t, root.Guide)).catch(e => { delete loads[stage]; throw e; })); }
  const forTopic = T => load(T.stage.id).then(a => a.filter(q => q.topic === T.hash)).catch(() => []);

  // a line graph on squared paper, as on the exam paper
  function plot(d) {
    const W = 520, H = 320, l = 58, b = 50, t = 14, r = 18, X = x => l + x / d.xm[0] * (W - l - r), Y = y => H - b - y / d.ym[0] * (H - b - t), g = [], n = v => +v.toFixed(4);
    for (let x = 0; x <= d.xm[0] + 1e-9; x += d.xm[1] / 2) { const big = Math.abs(x / d.xm[1] - Math.round(x / d.xm[1])) < 1e-9; g.push(`<path class="${big ? 'eg-b' : 'eg-s'}" d="M${n(X(x))} ${t}V${H - b}"/>`); if (big) g.push(`<text x="${n(X(x))}" y="${H - b + 18}" text-anchor="middle">${n(x)}</text>`); }
    for (let y = 0; y <= d.ym[0] + 1e-9; y += d.ym[1] / 2) { const big = Math.abs(y / d.ym[1] - Math.round(y / d.ym[1])) < 1e-9; g.push(`<path class="${big ? 'eg-b' : 'eg-s'}" d="M${l} ${n(Y(y))}H${W - r}"/>`); if (big) g.push(`<text x="${l - 8}" y="${n(Y(y)) + 5}" text-anchor="end">${n(y)}</text>`); }
    const P = d.pts.map(p => [X(p[0]), Y(p[1])]);
    // a smooth curve that never bends past its points (monotone cubic)
    const s = P.slice(1).map((p, i) => (p[1] - P[i][1]) / (p[0] - P[i][0])), m = P.map((p, i) => i === 0 ? s[0] : i === P.length - 1 ? s[i - 1] : s[i - 1] * s[i] <= 0 ? 0 : 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]));
    const path = P.map((p, i) => { if (!i) return `M${n(p[0])} ${n(p[1])}`; const q = P[i - 1], h = (p[0] - q[0]) / 3; return `C${n(q[0] + h)} ${n(q[1] + m[i - 1] * h)} ${n(p[0] - h)} ${n(p[1] - m[i] * h)} ${n(p[0])} ${n(p[1])}`; }).join('');
    const label = `Graph of ${d.y} against ${d.x}. ` + d.pts.map(p => `${p[0]}: ${p[1]}`).join('; ');
    return `<figure class="eg"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">${g.join('')}<path class="eg-ax" d="M${l} ${t}V${H - b}H${W - r}"/><path class="eg-l" d="${path}"/>${P.map(p => `<path class="eg-x" d="M${n(p[0] - 4)} ${n(p[1] - 4)}l8 8m0-8l-8 8"/>`).join('')}<text class="eg-t" x="${(l + W - r) / 2}" y="${H - 8}" text-anchor="middle">${esc(d.x)}</text><text class="eg-t" transform="translate(16 ${(H - b + t) / 2}) rotate(-90)" text-anchor="middle">${esc(d.y)}</text></svg></figure>`;
  }
  const show = b => { let h = '', run = []; const end = () => { if (run.length) h += G().blocks(run); run = []; }; b.forEach(x => { if (x[0] === 'plot') { end(); h += plot(x[1]); } else run.push(x); }); end(); return h ? `<div class="notes eq-ctx">${h}</div>` : ''; };

  // the list on a topic's Practice sets page
  async function list(T) {
    const qs = await forTopic(T), D = done(); if (!qs.length) return '';
    return `<section class="eq-list"><h2>Exam questions</h2><p class="eq-sub">Longer questions in the style of Paper 4: one situation, then linked parts with a full mark scheme.</p><div class="ps-sets">${qs.map(q => { const r = D[q.id]; return `<a class="panel ps-set${r ? ' is-done' : ''}" href="#practice-sets/${q.id}"><b>${esc(q.title)}</b><span>${q.marks} marks · ${q.parts.length} parts</span>${r ? `<em>Best: ${r.got}/${r.max}</em>` : ''}</a>`; }).join('')}</div></section><h2 class="eq-h">Practice sets</h2>`;
  }

  async function page(view, T, n, crumbs) {
    const here = '#practice-sets/' + T.hash + '/e' + n, trail = x => crumbs([['#practice-sets', 'Practice sets'], ['#practice-sets/' + T.hash, T.title], ['', x]]);
    view.innerHTML = `<div class="page ps">${trail('Exam question')}<p class="cr-wait">Loading the question…</p></div>`;
    const qs = await forTopic(T), Q = qs.find(q => q.n === n), box = $('.page', view); if (!box || location.hash !== here) return;
    if (!Q) { box.innerHTML = `${trail('Exam question')}<header class="page-head"><h1>This question did not load</h1><p>Check your connection, then <a href="#practice-sets/${T.hash}">go back to ${esc(T.title)}</a> and open it again.</p></header>`; return; }
    const k = qs.indexOf(Q), prev = qs[k - 1], next = qs[k + 1], res = {}; doc.title = Q.title + ' · Quilio';
    box.innerHTML = `${trail(Q.title)}
      <header class="page-head ps-head"><p class="kicker">${esc(T.stage.label)} · ${esc(T.title)} · Exam question</p><h1>${esc(Q.title)}</h1><p>${Q.marks} marks · about ${Math.round(Q.marks * 1.1)} minutes. Try every part before you look at its mark scheme.</p><div class="ps-bar"><i></i></div><p class="ps-count"><b>0</b> of ${Q.parts.length} parts answered</p></header>
      <div class="quiz ps-quiz exq">${Q.parts.map((p, i) => `<section class="eq-part">${p.b.length ? `<div class="panel eq-box">${show(p.b)}</div>` : ''}<div class="ps-item" data-k="${i}">${root.Revise.card(p.it)}</div></section>`).join('')}</div>
      <div class="ps-end" aria-live="polite"></div>
      <nav class="ps-nav">${prev ? `<a class="chip" href="#practice-sets/${prev.id}">← Previous question</a>` : '<span></span>'}${next ? `<a class="chip" href="#practice-sets/${next.id}">Next question →</a>` : `<a class="chip" href="#practice-sets/${T.hash}">All of ${esc(T.title)}</a>`}</nav>`;
    const tally = () => {
      const ks = Object.keys(res), got = ks.reduce((a, i) => a + res[i], 0);
      $('.ps-bar i', box).style.width = ks.length / Q.parts.length * 100 + '%'; $('.ps-count', box).innerHTML = `<b>${ks.length}</b> of ${Q.parts.length} parts answered · <b>${got}</b> of ${Q.marks} marks${ks.length < Q.parts.length ? ' so far' : ''}`;
      if (ks.length < Q.parts.length) return;
      const D = done(), was = D[Q.id]; if (!was || got > was.got) { D[Q.id] = { got, max: Q.marks, at: Date.now() }; G().store.set(KEY, D); }
      const lost = [...new Set(Q.parts.filter((p, i) => res[i] < p.m).map(p => p.lec))].map(id => G().BY[id]).filter(Boolean), first = !$('.ps-done', box);
      $('.ps-end', box).innerHTML = `<section class="panel ps-done"><p class="kicker">Question complete</p><h2>${got} / ${Q.marks} marks</h2><p>${Math.round(got / Q.marks * 100)}%${was && was.got !== got ? ` · best before: ${was.got}/${was.max}` : ''}</p>${lost.length ? `<p>You lost marks here, so read these again: ${lost.map(L => `<a href="#${L.id}">${L.code} ${esc(L.title)}</a>`).join(', ')}.</p>` : '<p>Full marks on every part.</p>'}<div class="hm-row">${next ? `<a class="btn" href="#practice-sets/${next.id}">Next: ${esc(next.title)}</a>` : `<a class="btn" href="#practice-sets/${T.hash}/1">Practice sets for this topic</a>`}<button type="button" class="chip" data-eq="again">Do it again</button></div></section>`;
      if (first) $('.ps-end', box).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    };
    // unlike a practice set, a part can be tried again: the last mark counts
    box.addEventListener('rv-answer', e => {
      const at = e.target.closest('.ps-item'), q = e.target.closest('.q'); if (!at || !q) return; const i = +at.dataset.k, p = Q.parts[i];
      res[i] = q.dataset.res === '1' ? p.m : Math.min(p.m, (q.dataset.pts || '').split('').reduce((a, b) => a + +b, 0)); tally();
    });
    box.addEventListener('click', e => { if (e.target.closest('[data-eq="again"]')) { page(view, T, n, crumbs); scrollTo(0, 0); } });
  }
  root.ExamQs = { list, page, forTopic, parse };
})(typeof window !== 'undefined' ? window : globalThis);
