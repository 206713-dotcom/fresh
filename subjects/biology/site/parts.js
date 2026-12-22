/* Fresh Biology · a lesson one part at a time.
   app.js (vSub) builds the lesson's parts: each section of the notes, the summary tables, what earns the marks, the
   exam-style questions, the quick questions and Check yourself. This file shows one of them at a time, with a bar on phones
   ("Part 4 of 13", Back, Next and the list of parts) and the same list beside the lesson on wider screens.
   The place is kept in bio.place: { <lesson id>: { at, of, h, seen: [part names], t } }. Part n of a lesson is at
   #<lesson id>/<n>; #<lesson id> opens the lesson where the student stopped. bio.whole: the whole lesson on one page. */
const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const chev = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const BACK = chev('M15 6l-6 6 6 6'), NEXT = chev('M9 6l6 6-6 6'), DOWN = chev('M6 9.5l6 6 6-6');

// '#lesson-s5-1/4' -> { id: 'lesson-s5-1', n: 4 }
export const readPart = h => { const m = /^(lesson-[\w-]+)\/(\d{1,2})$/.exec(h); return m ? { id: m[1], n: +m[2] } : null; };

export const places = store => { const p = store.get('bio.place', {}); return p && typeof p === 'object' && !Array.isArray(p) ? p : {}; };
// 'part 4 of 13' while a lesson is part-read, or nothing
export const placeText = (store, id) => { const p = places(store)[id]; return p && p.at > 1 && p.of ? `part ${Math.min(p.at, p.of)} of ${p.of}` : ''; };
export function placeReset(store, id) { const all = places(store); if (!all[id]) return; all[id] = { ...all[id], at: 1, h: '' }; store.set('bio.place', all); }

export const partList = (id, names) => names.map((z, i) => `<a href="#${id}/${i + 1}" data-part="${i + 1}"><b>${i + 1}</b><span>${esc(z)}</span></a>`).join('');
export const partBar = (id, names) => `<div class="part-at" aria-hidden="true"></div><nav class="part-bar" aria-label="Parts of this lesson"><a class="pb-a" data-go="-1" aria-label="Previous part">${BACK}</a><button type="button" class="pb-t" aria-expanded="false" aria-controls="partList"><small><span></span>${DOWN}</small><b></b></button><a class="pb-a" data-go="1" aria-label="Next part">${NEXT}</a><i class="pb-m"><i></i></i><div class="pb-list" id="partList" hidden>${partList(id, names)}<button type="button" class="chip" data-whole="1">Show the whole lesson on one page</button></div></nav>`;
export const partEnd = (id, names, i) => i >= names.length - 1 ? '' : `<nav class="part-end" aria-label="Move through the lesson">${i ? `<a class="btn ghost small" href="#${id}/${i}" aria-label="Back to ${esc(names[i - 1])}">${BACK}<span>Back</span></a>` : ''}<a class="btn small pe-next" href="#${id}/${i + 2}"><span><small>Next</small> ${esc(names[i + 1])}</span>${NEXT}</a></nav>`;

/* Shows the parts in `root` (each a .lpart). open(i, el) is called the first time a part is shown, to draw what is in it. */
export function mountParts(root, { id, names, store, start, open, whole }) {
  const parts = $$('.lpart', root), opened = new Set();
  const first = i => { if (!opened.has(i)) { opened.add(i); open(i, parts[i]); } };
  if (whole) { parts.forEach((_, i) => first(i)); return null; }
  const bar = $('.part-bar', root), list = $('.pb-list', root), t = $('.pb-t', root);
  let at = 0;
  const shut = back => { if (list.hidden) return; list.hidden = true; t.setAttribute('aria-expanded', 'false'); if (back) t.focus(); };
  function mark() {
    const all = places(store), p = all[id] || {}, seen = [...new Set([...(p.seen || []).filter(h => names.includes(h)), names[at]])];
    all[id] = { at: at + 1, of: names.length, h: names[at], seen, t: Date.now() }; store.set('bio.place', all);
    $$('[data-part]', root).forEach(a => {
      const i = +a.dataset.part - 1; a.classList.toggle('is-on', i === at); a.classList.toggle('is-done', i !== at && seen.includes(names[i]));
      if (i === at) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
    $('small span', t).textContent = `Part ${at + 1} of ${names.length}`; $('b', t).textContent = names[at];
    $('.pb-m i', bar).style.width = (at + 1) / names.length * 100 + '%';
    $$('[data-go]', bar).forEach(a => { const n = at + +a.dataset.go; if (n < 0 || n >= names.length) { a.removeAttribute('href'); a.setAttribute('aria-disabled', 'true'); } else { a.href = `#${id}/${n + 1}`; a.removeAttribute('aria-disabled'); } });
    root.classList.toggle('is-later', at > 0);
    root.style.setProperty('--v', Math.round(seen.length / names.length * 100));   // the ring round the picture in the header
  }
  function show(n, moved) {
    at = Math.max(0, Math.min(names.length - 1, n - 1)); shut();
    parts.forEach((x, i) => { x.hidden = i !== at; }); mark(); first(at);
    if (!moved) return;
    const rs = $('.part-resume', root); if (rs) rs.hidden = true;
    const barOn = getComputedStyle(bar).display !== 'none', under = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 0;
    window.scrollTo({ top: barOn ? Math.max(0, $('.part-at', root).getBoundingClientRect().top + scrollY - under) : 0, behavior: 'instant' });
    const h = $('h2', parts[at]); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }
  t.addEventListener('click', () => { if (!list.hidden) { shut(); return; } list.hidden = false; t.setAttribute('aria-expanded', 'true'); const on = $('.is-on', list); if (on) list.scrollTop = on.offsetTop - 90; });
  const away = e => { if (!e.target.closest || !e.target.closest('.part-bar')) shut(); };
  document.addEventListener('click', away); bar.addEventListener('keydown', e => { if (e.key === 'Escape') shut(true); });
  // printing puts the whole lesson on paper
  const print = () => parts.forEach((_, i) => first(i)); addEventListener('beforeprint', print);
  show(start, false);
  return { id, show: n => show(n, true), stop: () => { document.removeEventListener('click', away); removeEventListener('beforeprint', print); } };
}

/* A long list of questions, one at a time. items: the question elements; done(i): already answered; both: Back and Next above as well */
export function onePerTurn(host, items, done, both) {
  if (items.length < 2) return;
  const nav = () => { const d = document.createElement('div'); d.className = 'one-nav'; d.innerHTML = `<button type="button" class="btn small ghost" data-one="-1" aria-label="Previous question">${BACK}<span>Back</span></button><p></p><button type="button" class="btn small" data-one="1" aria-label="Next question"><span>Next</span>${NEXT}</button>`; return d; };
  const navs = both ? [nav(), nav()] : [nav()]; if (both) host.before(navs[0]); host.after(navs[navs.length - 1]);
  let at = Math.max(0, items.findIndex((_, i) => !done(i)));
  const show = moved => {
    items.forEach((x, i) => { x.hidden = i !== at; });
    navs.forEach(d => { $('p', d).textContent = `Question ${at + 1} of ${items.length}`; $('[data-one="-1"]', d).disabled = at === 0; $('[data-one="1"]', d).disabled = at === items.length - 1; });
    if (moved) { const r = (both ? navs[0] : host).getBoundingClientRect(); if (r.top < 90 || r.top > innerHeight * .6) scrollTo({ top: Math.max(0, r.top + scrollY - 130), behavior: 'instant' }); }
  };
  navs.forEach(d => d.addEventListener('click', e => { const b = e.target.closest('[data-one]'); if (!b) return; at = Math.max(0, Math.min(items.length - 1, at + +b.dataset.one)); show(true); }));
  show();
}
