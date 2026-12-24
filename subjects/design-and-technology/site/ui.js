/* Blueprint UI pieces shared by the pages: rich lesson text (key words in bold, glossary terms as buttons), the
   glossary popover, multiple-choice questions, written questions marked on the device, figures and films. */
import { $, $$, esc, D, KEYS, store, recordMcq, points, writtenMap, mcqMap, UNIT, plural, TICK, edTag } from './core.js?v=12';

export const cleanups = [];
export function clean() { cleanups.splice(0).forEach(f => { try { f(); } catch (e) { } }); }
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/* ---------- rich text ---------- */
let GRE = null;
function glossRe(extra) {
  const keys = [...new Set([...D.gByKey.keys(), ...extra])].filter(k => k.length >= 3 && /^[a-z0-9][a-z0-9\s\-'’]*[a-z0-9]$/i.test(k)).sort((a, b) => b.length - a.length);
  if (!keys.length) return null;
  const re = new RegExp('(^|[^A-Za-z0-9])(' + keys.map(reEsc).join('|') + ')(?![A-Za-z0-9])', 'gi'); re.keys = new Set(keys); return re;
}
// ctx: { kw: Set of key words (lower case), seenGl: Set (glossary terms already shown as buttons on this page), seenKw: Set (key words already bold in this block) }
export function rich(text, ctx = {}) {
  const s = String(text == null ? '' : text), kw = ctx.kw || new Set();
  // one pattern for every glossary term and every key word in the course, built once: building one per block made
  // the quick-notes page slow
  if (!GRE) { const all = new Set(); D.lessons.forEach(l => (l.keywords || []).forEach(k => all.add(String(k).toLowerCase()))); Object.values(D.quick).forEach(q => (q.terms || []).forEach(k => all.add(String(k).toLowerCase()))); GRE = glossRe(all); }
  const re = ctx.re || (ctx.re = !GRE || [...kw].every(k => GRE.keys.has(k) || !(k.length >= 3 && /^[a-z0-9][a-z0-9\s\-'’]*[a-z0-9]$/i.test(k))) ? GRE : glossRe(kw));
  if (!re) return esc(s);
  re.lastIndex = 0; let out = '', at = 0, m;
  while ((m = re.exec(s))) {
    const start = m.index + m[1].length, word = m[2], k = word.toLowerCase(), g = D.gByKey.get(k), isKw = kw.has(k);
    out += esc(s.slice(at, start)); at = start + word.length;
    if (g && ctx.seenGl && !ctx.seenGl.has(g.key)) { ctx.seenGl.add(g.key); if (isKw && ctx.seenKw) ctx.seenKw.add(k); out += `<button type="button" class="gl${isKw ? ' kw' : ''}" data-gl="${esc(g.key)}" aria-haspopup="dialog" aria-expanded="false">${esc(word)}</button>`; }
    else if (isKw && ctx.seenKw && !ctx.seenKw.has(k)) { ctx.seenKw.add(k); out += `<b class="kw">${esc(word)}</b>`; }
    else out += esc(word);
  }
  return out + esc(s.slice(at));
}

/* ---------- glossary popover ---------- */
const pop = $('#gpop'); let popFrom = null;
export function openTerm(btn, key) {
  const g = D.gByKey.get(key); if (!g) return;
  if (popFrom === btn && !pop.hidden) return closeTerm();
  closeTerm(true); popFrom = btn; btn.setAttribute('aria-expanded', 'true'); btn.setAttribute('aria-controls', 'gpop');
  $('b', pop).textContent = g.term; $('p', pop).textContent = g.def;
  const a = $('a', pop), l = g.lesson && D.byId[g.lesson];
  if (l && location.hash.split('/')[0] !== '#' + l.id) { a.hidden = false; a.href = '#' + l.id; a.textContent = 'Lesson: ' + l.title; } else if (!l) { a.hidden = false; a.href = '#revise/glossary/' + encodeURIComponent(g.key); a.textContent = 'All glossary terms'; } else a.hidden = true;
  pop.hidden = false;
  const r = btn.getBoundingClientRect(), pw = Math.min(340, innerWidth - 24); pop.style.width = pw + 'px';
  const ph = pop.offsetHeight, below = r.bottom + 8 + ph < innerHeight || r.top < ph + 16;
  pop.style.left = Math.max(12, Math.min(innerWidth - pw - 12, r.left + r.width / 2 - pw / 2)) + 'px';
  pop.style.top = (below ? r.bottom + 8 : r.top - ph - 8) + 'px'; pop.classList.toggle('up', !below);
  $('.gpop-x', pop).focus({ preventScroll: true });
}
export function closeTerm(silent) { if (pop.hidden) return; pop.hidden = true; const f = popFrom; popFrom = null; if (f) { f.setAttribute('aria-expanded', 'false'); if (!silent && f.isConnected) f.focus({ preventScroll: true }); } }
pop.addEventListener('click', e => { if (e.target.closest('.gpop-x')) closeTerm(); else if (e.target.closest('a')) closeTerm(true); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { e.preventDefault(); closeTerm(); } });
document.addEventListener('click', e => { if (!pop.hidden && !e.target.closest('#gpop, [data-gl]')) closeTerm(true); });
addEventListener('scroll', () => { if (!pop.hidden) closeTerm(true); }, { passive: true });
addEventListener('resize', () => closeTerm(true));

/* ---------- multiple choice ---------- */
export const MCQ = () => { if (!MCQ.map) MCQ.map = new Map(D.mcq.map(q => [q.id, q])); return MCQ.map; };
export function mcqHtml(q, n, opts = {}) {
  const r = mcqMap()[q.id], where = opts.where ? `<span class="q-where">${esc(opts.where)}</span>` : '';
  return `<fieldset class="mcq" data-mcq="${esc(q.id)}"><legend><span class="q-no">${n ? 'Q' + n : ''}</span><span class="q-text">${esc(q.q)}</span>${where}${edTag(q)}</legend>
    <div class="opts">${q.options.map((o, i) => `<button type="button" class="opt" data-opt="${i}"><span class="opt-l" aria-hidden="true">${'ABCD'[i]}</span><span class="opt-t">${esc(o)}</span></button>`).join('')}</div>
    <p class="why" role="status" aria-live="polite"></p>${r && !opts.fresh ? `<p class="q-past">Last time: ${r.lastOk ? 'right' : 'wrong'} · tried ${plural(r.n, 'time')}</p>` : ''}</fieldset>`;
}
// answers a question in place; returns whether it was right (or null if it had been answered already)
export function answerMcq(fs, i) {
  if (fs.dataset.done) return null; const q = MCQ().get(fs.dataset.mcq); if (!q) return null;
  const ok = i === q.answer; fs.dataset.done = ok ? 'right' : 'wrong';
  $$('.opt', fs).forEach((b, k) => { b.disabled = true; b.classList.toggle('is-right', k === q.answer); b.classList.toggle('is-wrong', k === i && !ok); if (k === i) b.setAttribute('aria-pressed', 'true'); });
  const why = $('.why', fs); why.innerHTML = `<b>${ok ? 'Right.' : `Not quite: the answer is ${'ABCD'[q.answer]}.`}</b> ${esc(q.why || '')}`; why.classList.add(ok ? 'ok' : 'no');
  const past = $('.q-past', fs); if (past) past.remove();
  recordMcq(q, ok); return ok;
}

/* ---------- written questions, marked on the device ---------- */
export const WQ = () => { if (!WQ.map) WQ.map = new Map(D.written.map(q => [q.id, q])); return WQ.map; };
export const CMD = { state: 'Give a short answer, no explanation needed.', give: 'Give a short answer, no explanation needed.', name: 'Name it: one or two words.', identify: 'Pick it out and name it.', describe: 'Say what happens or what it is like, step by step.', explain: 'Give reasons: use because / so that.', compare: 'Say how they are alike and different, side by side.', evaluate: 'Weigh up strengths and weaknesses, then give a judgement.', justify: 'Back up each choice with a reason.', discuss: 'Give points for and against.', suggest: 'Apply what you know to a new situation.', sketch: 'Draw it neatly in your exam; here, describe what you would draw.', analyse: 'Break it into parts and explain how they work.' };
export function writtenHtml(q, opts = {}) {
  const drafts = store.get(KEYS.drafts, {}), att = writtenMap()[q.id] || [], best = att.length ? Math.max(...att.map(a => a.score)) : null, cmd = String(q.cmd || (/^\s*(\w+)/.exec(q.q) || [])[1] || '').toLowerCase();
  const id = 'wa-' + q.id.replace(/[^\w-]/g, '');
  return `<div class="wq" data-wq="${esc(q.id)}">
    <div class="wq-head"><span class="wq-marks">${q.marks} mark${q.marks === 1 ? '' : 's'}</span>${CMD[cmd] ? `<span class="wq-cmd" title="${esc(CMD[cmd])}">${esc(cmd[0].toUpperCase() + cmd.slice(1))}: ${esc(CMD[cmd])}</span>` : ''}${opts.where ? `<span class="q-where">${esc(opts.where)}</span>` : ''}${edTag(q)}</div>
    <p class="wq-q">${opts.n ? `<span class="q-no">Q${opts.n}</span> ` : ''}${esc(q.q)}</p>
    <label class="sr" for="${id}">Your answer</label><textarea id="${id}" rows="${Math.min(10, 3 + q.marks)}" placeholder="Write your answer as you would in the exam…" spellcheck="true">${esc(drafts[q.id] || '')}</textarea>
    <div class="wq-act">${opts.noMark ? '' : '<button type="button" class="btn" data-wmark>Mark my answer</button>'}<span class="wq-count" aria-live="off">0 words</span>${best != null ? `<span class="wq-best">Best so far: ${best} / ${q.marks}</span>` : ''}</div>
    <div class="wq-res" hidden></div></div>`;
}
const words = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
export function markWritten(box, save = true) {
  const q = WQ().get(box.dataset.wq); if (!q) return null;
  const ta = $('textarea', box), text = ta.value.trim(), res = $('.wq-res', box);
  if (words(text) < 2) { res.hidden = false; res.innerHTML = '<p class="wq-warn">Write your answer first: a few words at least.</p>'; ta.focus(); return null; }
  const r = window.DTMarker.mark(text, q.scheme, q.marks, q.q);
  const attempt = { t: Date.now(), a: text.slice(0, 4000), ticks: r.points.map(p => p.hit), score: r.score, max: q.marks };
  if (save) { const W = writtenMap(); (W[q.id] = W[q.id] || []).push(attempt); W[q.id] = W[q.id].slice(-8); store.set(KEYS.written, W); if (r.score / q.marks >= 0.5) points(5, 'D&T written answer marked', 'written:' + q.id); }
  box.dataset.marked = '1'; renderResult(box, q, r, attempt); return attempt;
}
export function renderResult(box, q, r, attempt) {
  const res = $('.wq-res', box), sc = attempt.ticks.filter(Boolean).length, score = Math.min(q.marks, sc);
  const model = q.model ? `<p>${esc(q.model)}</p>` : `<p class="hm-note">A full-mark answer makes these points:</p><ul>${q.scheme.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
  res.hidden = false;
  res.innerHTML = `<div class="wq-score" data-pct="${Math.round(score / q.marks * 100)}"><b>${score} / ${q.marks}</b><span>${score >= q.marks ? 'Full marks' : score ? 'marks' : 'No marks yet'}</span><i class="wq-bar"><i style="width:${score / q.marks * 100}%"></i></i></div>
    <p class="wq-note">Marked on this device by matching your words with the mark scheme${sc > q.marks ? ` (you made ${sc} points; the question is worth ${q.marks})` : ''}. Tick or untick a point if you disagree.</p>
    <ol class="ms">${q.scheme.map((p, i) => `<li class="${attempt.ticks[i] ? 'hit' : ''}"><label><input type="checkbox" data-tick="${i}" ${attempt.ticks[i] ? 'checked' : ''}><span class="ms-box" aria-hidden="true">${TICK}</span><span class="ms-t">${esc(p)}</span></label></li>`).join('')}</ol>
    ${r ? `<div class="wq-yours"><h4>Your answer, with the words that scored</h4><p>${window.DTMarker.highlight(attempt.a, r.spans)}</p></div>` : ''}
    ${q.tip ? `<p class="wq-tip"><b>Examiner tip</b> ${esc(q.tip)}</p>` : ''}
    <details class="model"><summary>Show model answer</summary>${model}</details>
    <p class="wq-saved" role="status">Saved on this device · attempt ${(writtenMap()[q.id] || []).length || 1}</p>`;
}
function retick(box, i, on) {
  const q = WQ().get(box.dataset.wq), W = writtenMap(), list = W[q.id] || [], a = list[list.length - 1]; if (!a) return;
  a.ticks[i] = on; a.score = Math.min(q.marks, a.ticks.filter(Boolean).length); a.adjusted = true; store.set(KEYS.written, W);
  const li = $$('.ms li', box)[i]; if (li) li.classList.toggle('hit', on);
  const s = $('.wq-score', box); s.querySelector('b').textContent = `${a.score} / ${q.marks}`; s.querySelector('span').textContent = a.score >= q.marks ? 'Full marks' : a.score ? 'marks' : 'No marks yet'; s.querySelector('.wq-bar i').style.width = a.score / q.marks * 100 + '%';
  $('.wq-saved', box).textContent = 'Saved with your change · attempt ' + list.length;
}

/* ---------- one listener for the whole page ---------- */
const view = $('#view'); let draftT = 0;
view.addEventListener('click', e => {
  const gl = e.target.closest('[data-gl]'); if (gl) { e.preventDefault(); openTerm(gl, gl.dataset.gl); return; }
  const opt = e.target.closest('.mcq .opt'); if (opt && !opt.closest('[data-session]')) { const fs = opt.closest('.mcq'), ok = answerMcq(fs, +opt.dataset.opt); if (ok !== null) view.dispatchEvent(new CustomEvent('dt-answer', { detail: { id: fs.dataset.mcq, ok } })); return; }
  const mk = e.target.closest('[data-wmark]'); if (mk) { markWritten(mk.closest('.wq')); return; }
  const z = e.target.closest('[data-zoom-svg], [data-zoom-still]'); if (z) { e.preventDefault(); openZoom(z); return; }
});
view.addEventListener('change', e => { const t = e.target.closest('[data-tick]'); if (t && !t.closest('[data-paper]')) retick(t.closest('.wq'), +t.dataset.tick, t.checked); });
view.addEventListener('input', e => {
  const ta = e.target.closest('.wq textarea'); if (!ta) return; const box = ta.closest('.wq'), c = $('.wq-count', box); if (c) c.textContent = plural(words(ta.value), 'word');
  clearTimeout(draftT); draftT = setTimeout(() => { const d = store.get(KEYS.drafts, {}); if (ta.value.trim()) d[box.dataset.wq] = ta.value.slice(0, 4000); else delete d[box.dataset.wq]; store.set(KEYS.drafts, d); }, 400);
});
export function countWords(host) { $$('.wq', host).forEach(b => { const ta = $('textarea', b), c = $('.wq-count', b); if (ta && c) c.textContent = plural(words(ta.value), 'word'); }); }

/* ---------- figures drawn on a canvas from the lesson's diagram list (DTFilms.still); tap one to enlarge it ---------- */
const describe = d => [d.title, ...(d.steps || []), ...(d.items || []).map(x => Array.isArray(x) ? x.join(' ') : x), d.left && d.left.title, ...((d.left && d.left.items) || []), d.right && d.right.title, ...((d.right && d.right.items) || []), d.x, d.y, ...[].concat(d.lhs || []), d.over, ...[].concat(d.rhs || [])].filter(Boolean).join('; ');
const ZOOM = '<span class="fig-zoom-i" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></span>';
export function figHtml(d, n, idx) {
  const head = `<figcaption class="fig-t"><span class="fig-n">Fig. ${n}</span>${esc(d.title || '')}${edTag(d)}</figcaption>`, foot = d.caption ? `<p class="fig-c">${esc(d.caption)}</p>` : '';
  if (d.kind === 'parts') return `<figure class="fig fig-parts">${head}<ol class="parts">${(d.items || []).map((p, i) => `<li><span class="balloon-n" aria-hidden="true">${i + 1}</span><b>${esc(Array.isArray(p) ? p[0] : p)}</b>${Array.isArray(p) && p[1] ? `<span>${esc(p[1])}</span>` : ''}</li>`).join('')}</ol>${foot}</figure>`;
  if (!window.DTFilms || !window.DTFilms.kinds.includes(d.kind)) return '';
  return `<figure class="fig">${head}<button type="button" class="fig-zoom" data-zoom-still="${idx}" aria-label="Enlarge Fig. ${n}: ${esc(d.title || 'figure')}"><canvas data-still="${idx}" role="img" aria-label="${esc(describe(d))}"></canvas>${ZOOM}</button>${foot}</figure>`;
}
let STILLS = [];
export function mountStills(host, list) { STILLS = list || []; $$('canvas[data-still]', host).forEach(cv => { const d = STILLS[+cv.dataset.still]; if (d) cleanups.push(window.DTFilms.still(cv, d)); }); }
export function mountFilm(el, film) { if (!window.DTFilms || !film) return; cleanups.push(window.DTFilms.mount(el, film)); }

/* ---------- technical drawings: site/figures.js (window.DTFig = { keys, title(key), svg(key) }) placed by
   site/data/figure-map.json ({ "<lesson id>": [{ key, title, caption, after }], "_quick": { "<subtopic id>": key } }).
   Both files are optional and load after the first page is drawn; a missing file or key simply shows no figure. ---------- */
export const FIG = { map: {}, quick: {}, ready: false, late: false, p: null };
const figKeys = () => { try { const k = window.DTFig && window.DTFig.keys; const a = typeof k === 'function' ? k() : k; return Array.isArray(a) ? a : a && typeof a === 'object' ? Object.keys(a) : null; } catch (e) { return null; } };
const SVGS = new Map();
export function figSvg(key) {
  if (SVGS.has(key)) return SVGS.get(key);
  let out = '';
  try {
    if (window.DTFig && typeof window.DTFig.svg === 'function' && typeof key === 'string') {
      const ks = figKeys();
      if (!ks || ks.includes(key)) {
        const s = window.DTFig.svg(key);
        // our own drawings, but keep them inert: no scripts, no event handlers, no outside links
        if (typeof s === 'string' && /^\s*(<\?xml[^>]*>\s*)?<svg[\s>]/i.test(s)) out = s.replace(/<\?xml[^>]*>/i, '').replace(/<script[\s\S]*?<\/script\s*>/gi, '').replace(/<foreignObject[\s\S]*?<\/foreignObject\s*>/gi, '').replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '').replace(/((?:xlink:)?href\s*=\s*["'])\s*(?:javascript|data|https?):[^"']*/gi, '$1#');
      }
    }
  } catch (e) { out = ''; }
  if (window.DTFig) SVGS.set(key, out);
  return out;
}
export const figTitle = key => { try { const t = window.DTFig && typeof window.DTFig.title === 'function' ? window.DTFig.title(key) : ''; return typeof t === 'string' ? t : ''; } catch (e) { return ''; } };
export const hasFig = key => !!figSvg(key);
// each copy of a drawing gets its own ids, so two copies on a page (or one in the enlarged view) never share gradients or arrowheads
let figSeq = 0;
function ownIds(svg) {
  const pre = 'f' + (++figSeq) + '-', ids = new Set(); svg.replace(/\sid\s*=\s*["']([^"']+)["']/g, (m, id) => ids.add(id));
  if (!ids.size) return svg;
  const re = id => id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let out = svg.replace(/(\sid\s*=\s*["'])([^"']+)(["'])/g, (m, a, id, b) => a + pre + id + b);
  for (const id of ids) out = out.replace(new RegExp('url\\(\\s*#' + re(id) + '\\s*\\)', 'g'), 'url(#' + pre + id + ')').replace(new RegExp('((?:xlink:)?href\\s*=\\s*["\'])#' + re(id) + '(["\'])', 'g'), (m, a, b) => a + '#' + pre + id + b);
  return out;
}
export function loadFigs() {
  if (FIG.p) return FIG.p;
  const map = fetch('site/data/figure-map.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).catch(() => null);
  const lib = window.DTFig ? Promise.resolve() : new Promise(ok => { const s = document.createElement('script'); s.src = 'site/figures.js?v=3'; s.async = true; s.onload = s.onerror = () => ok(); document.head.appendChild(s); });
  FIG.p = Promise.all([map, lib]).then(([m]) => {
    SVGS.clear();
    const o = m && typeof m === 'object' && !Array.isArray(m) ? m : {}; FIG.map = {}; FIG.quick = {};
    for (const [k, v] of Object.entries(o)) if (k !== '_quick' && Array.isArray(v)) { const ok = v.filter(f => f && typeof f.key === 'string' && hasFig(f.key)); if (ok.length) FIG.map[k] = ok; }
    if (o._quick && typeof o._quick === 'object') for (const [k, v] of Object.entries(o._quick)) { const key = typeof v === 'string' ? v : v && typeof v.key === 'string' ? v.key : ''; if (hasFig(key)) FIG.quick[k] = key; }
    FIG.ready = true; window.dispatchEvent(new Event('dt-figures'));
  }).catch(() => { FIG.ready = true; });
  return FIG.p;
}
// wait for the figures, but never for long
export const figsReady = (ms = 2500) => FIG.ready || FIG.late ? Promise.resolve() : Promise.race([loadFigs(), new Promise(r => setTimeout(() => { FIG.late = true; r(); }, ms))]);
// a numbered figure card; o: { n, title, caption, small }
export function techFigHtml(key, o = {}) {
  const svg = figSvg(key); if (!svg) return '';
  const title = o.title || figTitle(key) || 'Technical drawing', n = o.n ? `<span class="fig-n">Fig. ${o.n}</span>` : '<span class="fig-n">Figure</span>';
  return `<figure class="fig fig-tech${o.small ? ' is-small' : ''}" data-fig="${esc(key)}"><figcaption class="fig-t">${n}${esc(title)}</figcaption><button type="button" class="fig-zoom" data-zoom-svg="${esc(key)}" data-zoom-t="${esc(title)}" data-zoom-c="${esc(o.caption || '')}" aria-label="Enlarge ${o.n ? 'Fig. ' + o.n + ': ' : ''}${esc(title)}"><span class="fig-art" role="img" aria-label="${esc(title + (o.caption ? '. ' + o.caption : ''))}">${ownIds(svg)}</span>${ZOOM}</button>${o.caption ? `<p class="fig-c">${esc(o.caption)}</p>` : ''}</figure>`;
}

/* ---------- the enlarged view: one dialog for every figure ---------- */
let LB = null, lbFrom = null, lbStop = null;
function lightbox() {
  if (LB) return LB;
  LB = document.createElement('div'); LB.className = 'lightbox'; LB.hidden = true; LB.setAttribute('role', 'dialog'); LB.setAttribute('aria-modal', 'true'); LB.setAttribute('aria-labelledby', 'lbT');
  LB.innerHTML = '<div class="lb-box"><div class="lb-head"><b id="lbT"></b><button type="button" class="chip" data-lb-close>Close</button></div><div class="lb-art"></div><p class="lb-c"></p></div>';
  document.body.appendChild(LB);
  LB.addEventListener('click', e => { if (e.target === LB || e.target.closest('[data-lb-close]')) closeZoom(); });
  LB.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeZoom(); } else if (e.key === 'Tab') { e.preventDefault(); $('[data-lb-close]', LB).focus(); } });
  return LB;
}
export function openZoom(btn) {
  const L = lightbox(), art = $('.lb-art', L), fig = btn.closest('figure'), svgKey = btn.dataset.zoomSvg, d = svgKey ? null : STILLS[+btn.dataset.zoomStill];
  if (!svgKey && (!d || !window.DTFilms)) return;
  lbFrom = btn; closeTerm(true);
  const ft = fig && $('.fig-t', fig), fn = ft && $('.fig-n', ft), t = btn.dataset.zoomT ? (fn && fn.textContent !== 'Figure' ? fn.textContent + ' · ' : '') + btn.dataset.zoomT : ft ? (fn ? fn.textContent + ' · ' + ft.textContent.slice(fn.textContent.length) : ft.textContent) : '', c = btn.dataset.zoomC || (fig && $('.fig-c', fig) ? $('.fig-c', fig).textContent : '');
  $('#lbT', L).textContent = t; $('.lb-c', L).textContent = c; $('.lb-c', L).hidden = !c;
  if (svgKey) { art.className = 'lb-art is-svg'; art.innerHTML = ownIds(figSvg(svgKey)); const s = $('svg', art); if (s) { s.setAttribute('role', 'img'); s.setAttribute('aria-label', t); s.removeAttribute('width'); s.removeAttribute('height'); } }
  else { art.className = 'lb-art is-still'; art.innerHTML = `<canvas role="img" aria-label="${esc(describe(d))}"></canvas>`; }
  L.hidden = false; document.body.classList.add('lb-open');
  if (d) lbStop = window.DTFilms.still($('canvas', art), d);
  $('[data-lb-close]', L).focus();
}
export function closeZoom() {
  if (!LB || LB.hidden) return; LB.hidden = true; document.body.classList.remove('lb-open');
  if (lbStop) { try { lbStop(); } catch (e) { } lbStop = null; } $('.lb-art', LB).innerHTML = '';
  if (lbFrom && lbFrom.isConnected) lbFrom.focus({ preventScroll: true }); lbFrom = null;
}

/* ---------- little pieces ---------- */
export const crumbs = list => `<nav class="crumbs" aria-label="Breadcrumb">${list.map(([h, t], i) => i < list.length - 1 ? `<a href="${h}">${esc(t)}</a><span aria-hidden="true">/</span>` : `<span aria-current="page">${esc(t)}</span>`).join('')}</nav>`;
export const head = (kick, title, lede, extra = '') => `<header class="page-head"><p class="kicker">${esc(kick)}</p><h1>${esc(title)}</h1>${lede ? `<p class="lede">${lede}</p>` : ''}${extra}</header>`;
export const unitChip = u => UNIT[u] ? `<span class="u-chip" style="--hue:${UNIT[u].hue}">${UNIT[u].n} · ${esc(UNIT[u].short)}</span>` : '';
export const where = q => q.lesson && D.byId[q.lesson] ? D.byId[q.lesson].title : q.src === 'rm' ? 'RM Revise bank' + (q.topic ? ' · ' + q.topic : '') : q.src === 'challenge' ? 'Challenge bank' : '';
