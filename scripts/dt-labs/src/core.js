/* ================================================================================================
   BLUEPRINT LABS: core helpers
   ================================================================================================ */
const DL_SCRIPT = document.currentScript || Array.from(document.scripts).find(s => /labs\.js(\?|$)/.test(s.src || ''));
const DL_BASE = DL_SCRIPT && DL_SCRIPT.src ? new URL('./', DL_SCRIPT.src).href : new URL('site/', location.href).href;
const SUBJECT = 'Design & Technology';
const CFG = Object.assign({ SITE_URL: '', ADMIN_KEYS: [] }, window.RM_CONFIG || {});
const REDUCED = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => Number(n || 0).toLocaleString('en');
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- storage: the same keys RM Revise used, so progress carries over ---------- */
const LKEY = { db: 'rmlocal_db', friends: 'rm_friends', pack: 'rm_pack', applied: 'rm_applied', adminKey: 'rm_adminkey', draft: 'rm_draft', lastSync: 'rm_lastsync', changed: 'rm_changed', trust: 'rm_trust' };
const lget = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const lset = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
const LS = {
  get(k, d) { try { const v = localStorage.getItem('rmrev_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('rmrev_' + k, JSON.stringify(v)); } catch (e) { } lset(LKEY.changed, Date.now()); }
};
const SITE = () => (CFG.SITE_URL || (location.origin + location.pathname)).replace(/#.*$/, '');

/* ---------- SVG ids: give every inline SVG its own ids so gradients and markers never clash ---------- */
let SVG_N = 0;
function scopeIds(svg) {
  const ids = new Set(); String(svg).replace(/\sid="([^"]+)"/g, (m, id) => ids.add(id));
  if (!ids.size) return svg; const n = ++SVG_N; let out = String(svg);
  ids.forEach(id => { const q = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); out = out.replace(new RegExp('(id="|url\\(#|href="#)' + q + '(["\\)])', 'g'), '$1' + id + '-d' + n + '$2'); });
  return out;
}

/* ---------- toast, modal, confirm, copy ---------- */
let TOAST_EL = null, TOAST_T = 0;
function toast(t) {
  if (!TOAST_EL || !document.body.contains(TOAST_EL)) { TOAST_EL = document.createElement('div'); TOAST_EL.className = 'dl-toast'; TOAST_EL.setAttribute('role', 'status'); TOAST_EL.setAttribute('aria-live', 'polite'); document.body.appendChild(TOAST_EL); }
  TOAST_EL.textContent = t; TOAST_EL.classList.add('dl-show'); clearTimeout(TOAST_T); TOAST_T = setTimeout(() => TOAST_EL && TOAST_EL.classList.remove('dl-show'), 2600);
}
function coinPop(n) {
  const d = document.createElement('div'); d.className = 'dl-coinpop'; d.textContent = '+' + n + ' GIS Points'; d.setAttribute('aria-hidden', 'true');
  document.body.appendChild(d); setTimeout(() => d.remove(), 1700);
}
let MODAL = null;
function openModal(html, label) {
  closeModal();
  const wrap = document.createElement('div'); wrap.className = 'dl-root dl-modal';
  wrap.innerHTML = `<div class="dl-modal-box" role="dialog" aria-modal="true" aria-label="${esc(label || 'Details')}" tabindex="-1"><button type="button" class="dl-modal-x" aria-label="Close">&times;</button><div class="dl-modal-body">${html}</div></div>`;
  document.body.appendChild(wrap);
  const box = wrap.firstChild, prev = document.activeElement;
  const key = e => {
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key !== 'Tab') return;
    const f = [...box.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x => !x.disabled && x.offsetParent !== null);
    if (!f.length) return; const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === a || document.activeElement === box)) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  wrap.addEventListener('mousedown', e => { if (e.target === wrap) closeModal(); });
  box.querySelector('.dl-modal-x').onclick = closeModal;
  document.addEventListener('keydown', key);
  MODAL = { wrap, key, prev };
  setTimeout(() => { if (MODAL && MODAL.wrap === wrap) { const af = box.querySelector('[autofocus]'); (af || box).focus(); } }, 20);
  return box.querySelector('.dl-modal-body');
}
function closeModal() {
  if (!MODAL) return; const { wrap, key, prev } = MODAL; MODAL = null;
  document.removeEventListener('keydown', key); wrap.remove();
  if (prev && prev.focus && document.body.contains(prev)) { try { prev.focus(); } catch (e) { } }
}
function askConfirm(text, yes, fn) {
  const b = openModal(`<p class="dl-kicker">Please confirm</p><h2>${text}</h2><div class="dl-row"><button type="button" class="dl-btn dl-bad" data-yes>${yes || 'Yes, do it'}</button><button type="button" class="dl-btn dl-ghost" data-no autofocus>Cancel</button></div>`, 'Please confirm');
  b.querySelector('[data-no]').onclick = closeModal;
  b.querySelector('[data-yes]').onclick = () => { closeModal(); fn(); };
}
function copyText(t) {
  const fall = () => {
    try { const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); toast(ok ? 'Copied' : 'Copy is not allowed here. Select the text instead.'); }
    catch (e) { toast('Copy is not available here'); }
  };
  try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(() => toast('Copied'), fall); else fall(); } catch (e) { fall(); }
}
function qrSVG(text, note) {
  if (typeof qrcode === 'undefined' || String(text).length > 2900) return '';
  try { const q = qrcode(0, 'L'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 3, margin: 2, scalable: true }) + (note ? `<small>${note}</small>` : ''); } catch (e) { return ''; }
}

/* ---------- links: internal pages and lessons ---------- */
/* links between pages follow the Blueprint shell: #lab/<name>/<arg> for workshop and exam tools, #me/<name>/<arg> for the Me pages */
const href = (name, arg) => (API && typeof API.href === 'function') ? API.href(name, arg) : '#' + (LABS[name] && LABS[name].group === 'Me' ? 'me' : 'lab') + '/' + name + (arg ? '/' + encodeURIComponent(arg) : '');
function lessonHref(id) { try { const D = window.DT; if (id && D && ((typeof D.lessonById === 'function' && D.lessonById(id)) || (D.D && D.D.byId && D.D.byId[id]))) return '#lesson/' + id; } catch (e) { } return '#learn'; }
function lessonsForLab(lab) {
  try {
    const D = window.DT; if (!D) return [];
    let all = typeof D.lessons === 'function' ? D.lessons() : D.lessons;
    if (!Array.isArray(all) && D.content && Array.isArray(D.content.lessons)) all = D.content.lessons;
    if (!Array.isArray(all)) return [];
    return all.filter(l => l && l.id && (l.lab === lab || (Array.isArray(l.lab) && l.lab.includes(lab)))).slice(0, 8);
  } catch (e) { return []; }
}

/* ---------- markup helpers (all classes are prefixed dl-) ---------- */
const H = {
  head: (kicker, title, lead) => `<header class="dl-head"><p class="dl-kicker">${kicker}</p><h1>${title}</h1>${lead ? `<p class="dl-lead">${lead}</p>` : ''}</header>`,
  toc: list => `<nav class="dl-toc" aria-label="On this page">${list.map(([id, t]) => `<button type="button" class="dl-tocb" data-jump="${id}">${t}</button>`).join('')}</nav>`,
  sec: (id, title, inner, sub) => `<section class="dl-sec" id="dl-${id}" data-sec="${id}"><h2 tabindex="-1">${title}</h2>${sub ? `<p class="dl-sub">${sub}</p>` : ''}${inner}</section>`,
  lab: (title, sub, inner, cls) => `<div class="dl-card dl-lab ${cls || ''}"><div class="dl-labhead"><span class="dl-badge">Interactive</span><h3>${title}</h3>${sub ? `<span class="dl-labsub">${sub}</span>` : ''}</div>${inner}</div>`,
  card: (title, body, cls) => `<div class="dl-card ${cls || ''}">${title ? `<h3>${title}</h3>` : ''}${body}</div>`,
  minis: (list, cols) => `<div class="dl-grid dl-g${cols || 4}">${list.map(([a, b]) => `<div class="dl-mini"><b>${a}</b><p>${b}</p></div>`).join('')}</div>`,
  table: (heads, rows, cap) => `<div class="dl-tw" tabindex="0" role="region" aria-label="${esc(cap || 'Table')}"><table class="dl-table">${heads ? `<thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  tip: (x, k) => `<div class="dl-callout dl-tip"><span class="dl-ck">${k || 'Tip'}</span><p>${x}</p></div>`,
  warn: (x, k) => `<div class="dl-callout dl-warn"><span class="dl-ck">${k || 'Watch out'}</span><p>${x}</p></div>`,
  note: (x, k) => `<div class="dl-callout dl-note">${k ? `<span class="dl-ck">${k}</span>` : ''}<p>${x}</p></div>`,
  key: (x, k) => `<div class="dl-callout dl-key"><span class="dl-ck">${k || 'Key idea'}</span><p>${x}</p></div>`,
  ul: list => `<ul class="dl-list">${list.map(x => `<li>${x}</li>`).join('')}</ul>`,
  ol: list => `<ol class="dl-steps">${list.map(x => `<li>${x}</li>`).join('')}</ol>`,
  seg: (label, opts, on, attr) => `<div class="dl-seg" role="group" aria-label="${esc(label)}" ${attr || ''}>${opts.map(([v, l]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${String(v) === String(on)}">${l}</button>`).join('')}</div>`,
  chips: (label, opts, on, attr) => `<div class="dl-chips" role="group" aria-label="${esc(label)}" ${attr || ''}>${opts.map(([v, l]) => `<button type="button" class="dl-chip" data-v="${esc(v)}" aria-pressed="${String(v) === String(on)}">${l}</button>`).join('')}</div>`,
  bar: (pct, cls) => `<div class="dl-bar ${cls || ''}" role="presentation"><i style="width:${clamp(pct, 0, 100).toFixed(1)}%"></i></div>`,
  stars: (n, of, on, off) => (on || '★').repeat(n) + (off || '☆').repeat(Math.max(0, (of || 5) - n)),
  hacks: key => { const h = HACKS[key]; if (!h) return ''; return `<div class="dl-hacks"><span class="dl-kicker">Remember</span>${h.map(i => `<button type="button" class="dl-hkb" data-hack="${i}"><b>“${MNEMO[i][1]}”</b><small>${MNEMO[i][0]}</small></button>`).join('')}<a class="dl-hk-more" href="${href('success', 'mnemo')}">All memory hacks</a></div>`; },
  learn: lab => {
    const ls = lessonsForLab(lab);
    return `<aside class="dl-learn"><div><p class="dl-kicker">Theory</p><b>${ls.length ? 'Lessons that use this lab' : 'Learn the theory behind this lab'}</b></div><div class="dl-row">${ls.length ? ls.map(l => `<a class="dl-btn dl-ghost dl-sm" href="${lessonHref(l.id)}">${esc(l.title || l.id)}</a>`).join('') : `<a class="dl-btn dl-ghost dl-sm" href="#learn">Open the lessons</a>`}</div></aside>`;
  }
};
/* toggle a single choice in a seg/chips group and call fn(value, button) */
function wireChoice(group, fn) {
  if (!group) return;
  group.addEventListener('click', e => {
    const b = e.target.closest('button[data-v]'); if (!b || b.disabled || !group.contains(b)) return;
    group.querySelectorAll('button[data-v]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    fn(b.dataset.v, b);
  });
}
function setChoice(group, v) { if (group) group.querySelectorAll('button[data-v]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === String(v)))); }

/* ---------- per-render context: everything a page sets up is torn down by ctx.kill() ---------- */
function makeCtx(root, name) {
  const fns = [];
  const ctx = {
    root, name, alive: true,
    $: s => root.querySelector(s), $$: s => [...root.querySelectorAll(s)],
    on(fn) { fns.push(fn); return fn; },
    listen(t, ev, fn, o) { t.addEventListener(ev, fn, o); fns.push(() => t.removeEventListener(ev, fn, o)); },
    every(fn, ms) { const id = setInterval(() => { if (ctx.alive) fn(); }, ms); fns.push(() => clearInterval(id)); return () => clearInterval(id); },
    later(fn, ms) { const id = setTimeout(() => { if (ctx.alive) fn(); }, ms); fns.push(() => clearTimeout(id)); return id; },
    /* run fn once when el comes near the screen */
    whenNear(el, fn, margin) {
      let done = false, io = null, t = 0; const m = parseInt(margin || '300', 10) || 300;
      const go = () => { if (done) return; done = true; if (io) io.disconnect(); window.removeEventListener('scroll', chk, true); clearInterval(t); if (ctx.alive) fn(); };
      /* geometric check as well, for browsers that throttle observers */
      const chk = () => { if (!el.isConnected) return; const r = el.getBoundingClientRect(); if (r.height && r.top < innerHeight + m && r.bottom > -m) go(); };
      if ('IntersectionObserver' in window) { io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) go(); }, { rootMargin: m + 'px' }); io.observe(el); }
      window.addEventListener('scroll', chk, { capture: true, passive: true }); t = setInterval(chk, 700); setTimeout(chk, 50);
      fns.push(() => { done = true; if (io) io.disconnect(); window.removeEventListener('scroll', chk, true); clearInterval(t); });
    },
    /* an animation loop that only runs while el is on screen and the tab is visible, capped at fps */
    loop(el, step, fps) {
      let raf = 0, on = false, vis = true, last = 0, prev = 0; const gap = 1000 / (fps || 30);
      const tick = now => { raf = 0; if (!on || !vis || document.hidden || !ctx.alive) return; if (now - last >= gap - 2) { const dt = prev ? Math.min(0.1, (now - prev) / 1000) : 0; prev = now; last = now; if (step(dt) === false) { on = false; return; } } raf = requestAnimationFrame(tick); };
      const go = () => { if (!raf && on && vis && !document.hidden) { prev = 0; raf = requestAnimationFrame(tick); } };
      let io = null; if ('IntersectionObserver' in window) { io = new IntersectionObserver(es => { vis = es[es.length - 1].isIntersecting; go(); }); io.observe(el); }
      const vc = () => go(); document.addEventListener('visibilitychange', vc);
      const api = { start() { on = true; go(); }, stop() { on = false; if (raf) cancelAnimationFrame(raf); raf = 0; }, get running() { return on; } };
      fns.push(() => { api.stop(); if (io) io.disconnect(); document.removeEventListener('visibilitychange', vc); });
      return api;
    },
    kill() { ctx.alive = false; fns.splice(0).reverse().forEach(f => { try { f(); } catch (e) { } }); }
  };
  /* in-page jump links, and the memory-hack buttons */
  root.addEventListener('click', e => {
    const hk = e.target.closest('[data-hack]');
    if (hk && root.contains(hk)) { const m = MNEMO[+hk.dataset.hack]; if (m) openModal(`<p class="dl-kicker">${m[0]}</p><h2>“${m[1]}”</h2><p>${m[2]}</p>${H.tip(m[3])}<a class="dl-btn dl-sm" href="${href('success', 'mnemo')}">All memory hacks</a>`, 'Memory hack'); return; }
    const j = e.target.closest('[data-jump]'); if (!j || !root.contains(j)) return;
    const s = root.querySelector('#dl-' + j.dataset.jump); if (!s) return;
    s.scrollIntoView({ behavior: REDUCED() ? 'auto' : 'smooth', block: 'start' });
    const h2 = s.querySelector('h2'); if (h2) setTimeout(() => { try { h2.focus({ preventScroll: true }); } catch (_) { } }, 350);
  });
  return ctx;
}
/* open a section by id (used for the arg of render) */
function jumpTo(ctx, id) {
  if (!id) return; const s = ctx.root.querySelector('#dl-' + String(id).replace(/[^\w-]/g, ''));
  if (s) setTimeout(() => s.scrollIntoView({ block: 'start' }), 60);
}
