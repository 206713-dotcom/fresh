/* Fresh Key Notes: one card for each part of a subject's syllabus, like Biology's quick revision notes.
   Addresses: #<subject>, #<subject>/<topic id> and #<subject>/<card code>. No address: every subject.
   Notes are data/<subject>.json, format in FORMAT.md; a topic's cards are drawn when it is first opened. */
(() => {
  'use strict';
  const V = 2, SUBJECTS = window.KN_SUBJECTS, ART = window.KN_ART || {}, main = document.getElementById('main'), root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('kn-' + k)); return v == null ? d : v; } catch { return d; } }, set(k, v) { try { localStorage.setItem('kn-' + k, JSON.stringify(v)); } catch { /* private window */ } } };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const ARROW = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const data = {};   // subject id -> its notes, once loaded
  let now = null;    // { s: the subject, d: its notes, ext: Extended shown }

  /* ---------- text: `code`, *italic*, x^{2}, H_{2}O and [[top|bottom]] for a fraction ---------- */
  const inline = s => esc(s)
    .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<span class="fr"><span>$1</span><span class="fr-s">/</span><span>$2</span></span>')
    .replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
  // code first, so nothing inside it is read as markup
  const rich = s => String(s || '').split(/(`[^`]+`)/).map(p => p[0] === '`' && p.length > 2 ? `<code>${esc(p.slice(1, -1))}</code>` : inline(p).replace(/(^|[\s(“‘])\*([^*\n]+)\*/g, '$1<em>$2</em>')).join('');
  const plain = s => String(s || '').replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$1/$2').replace(/[\^_]\{([^}]*)\}/g, '$1').replace(/[`*]/g, '');
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // each key word is marked once on a card, the first time it appears, and never inside a tag or a formula
  function marker(terms) {
    const left = (terms || []).slice().sort((a, b) => b.length - a.length);
    return html => {
      for (let i = 0; i < left.length; i++) {
        const w = esc(left[i]), cjk = /[㐀-鿿]/.test(w);
        const re = cjk ? new RegExp(`()(${reEsc(w)})`) : new RegExp(`(^|[^\\p{L}\\p{N}])(${reEsc(w)})(?![\\p{L}\\p{N}])`, 'iu');
        let done = false, deep = 0;
        html = html.split(/(<[^>]+>)/).map(p => {
          if (p[0] === '<') { if (/^<(strong|code)/.test(p)) deep++; else if (/^<\/(strong|code)/.test(p)) deep--; return p; }
          if (done || deep || !re.test(p)) return p;
          done = true; return p.replace(re, '$1<strong>$2</strong>');
        }).join('');
        if (done) left.splice(i--, 1);
      }
      return html;
    };
  }

  /* ---------- a card ---------- */
  const shown = sub => sub.points.filter(p => now.ext || !p.ext);
  function card(sub) {
    const pts = shown(sub); if (!pts.length) return '';
    const mark = marker(sub.terms), links = sub.links || [];
    const li = p => `<li${p.ext ? ' class="ext"' : ''}>${p.f ? `<span class="kn-f">${rich(p.f)}</span>` : ''}${p.t ? mark(rich(p.t)) : ''}${p.code ? `<pre>${esc(p.code)}</pre>` : ''}${p.ext ? ` <span class="kn-tag">${esc(now.d.ext || 'Extended')}</span>` : ''}</li>`;
    return `<article class="kn-card" id="c-${esc(sub.code)}" tabindex="-1"><header><span class="kn-code">${esc(sub.code)}</span><h3>${esc(sub.title)}</h3></header><ul>${pts.map(li).join('')}</ul>`
      + (sub.watch ? `<p class="kn-watch"><b>Watch out</b>${rich(sub.watch)}</p>` : '')
      + (links.length || sub.practise ? `<footer>${links.map(([n, h]) => `<a href="${esc(h)}">${esc(n)}</a>`).join('')}${sub.practise ? `<a class="kn-go" href="${esc(sub.practise)}">Practise ${ARROW}</a>` : ''}</footer>` : '') + '</article>';
  }
  const textOf = sub => (sub.text = sub.text || plain([sub.code, sub.title, ...(sub.terms || []), ...sub.points.map(p => `${p.f || ''} ${p.t || ''} ${p.code || ''}`)].join(' ')).toLowerCase());
  const topicById = id => now.d.topics.find(t => t.id === id);
  function fill(el) {
    const grid = $('.kn-grid', el); if (grid.childElementCount) return;
    grid.innerHTML = topicById(el.dataset.t).subs.map(card).join('');
  }

  /* ---------- a subject ---------- */
  const art = s => ART[s.id] ? `<svg class="kn-art" viewBox="0 0 240 160" aria-hidden="true" focusable="false">${ART[s.id]}</svg>` : '';
  // where the topics are listed down the side, a first visit opens on the first topic's cards (now.auto), not on closed bars
  const roomy = matchMedia('(min-width: 1200px)');
  const openIds = () => store.get('open:' + now.s.id, null) || (now.auto ? [now.auto] : []);
  const seen = () => { const ids = $$('.kn-topic[open]:not([hidden])').map(x => x.dataset.t); $$('.kn-side a').forEach(a => a.classList.toggle('is-open', ids.includes(a.dataset.go))); };
  function subjectView(s, d, at) {
    const hasExt = d.topics.some(t => t.subs.some(x => x.points.some(p => p.ext)));
    now = { s, d, ext: !hasExt || store.get('ext', true) };
    if (!at && roomy.matches && !store.get('open:' + s.id, null)) now.auto = (d.topics.find(t => t.subs.some(x => shown(x).length)) || {}).id;
    document.title = `${s.name} Key Notes | Fresh`;
    const open = openIds(), subs = d.topics.flatMap(t => t.subs);
    const extName = d.ext || 'Extended';
    let group = '', sideGroup = '';
    const live = d.topics.filter(t => t.subs.some(x => shown(x).length));
    main.innerHTML = `<header class="kn-head"><div class="kn-hero"><nav class="kn-crumbs" aria-label="Breadcrumb"><a href="#">All subjects</a><a href="${esc(s.href)}">${esc(s.site)}</a></nav>
      <p class="kn-kick">${esc(s.name)} · ${esc(d.syllabus || s.code)}</p><h1>${esc(d.title || s.name + ' key notes')}</h1>
      <p class="kn-lede">${esc(d.intro || 'Every part of the syllabus, the facts you need.')} ${plural(subs.length, 'card')}, in syllabus order.</p></div>${art(s)}</header>
      <div class="kn-tools"><input type="search" id="knFind" placeholder="Find a fact or key word" aria-label="Search these key notes" autocomplete="off">
      ${hasExt ? `<span class="kn-seg" role="group" aria-label="Which points to show"><button type="button" data-ext="0" aria-pressed="${!now.ext}">Core</button><button type="button" data-ext="1" aria-pressed="${now.ext}">${esc(extName)}</button></span>` : ''}
      <button type="button" data-do="open">Open all</button><button type="button" data-do="close">Close all</button><button type="button" data-do="print">Print</button><button type="button" data-do="night" aria-pressed="${root.classList.contains('night')}">Dark</button></div>
      <p class="kn-found" id="knFound" role="status"></p>
      <div class="kn-layout"><nav class="kn-side" aria-label="Topics">${live.map(t => `${t.group && t.group !== sideGroup ? `<b>${esc(sideGroup = t.group)}</b>` : ''}<a href="#${esc(s.id)}/${esc(t.id)}" data-go="${esc(t.id)}"><i>${esc(t.n || t.id)}</i>${esc(t.name)}</a>`).join('')}</nav><div class="kn-list">${d.topics.map(t => {
        const cards = t.subs.filter(x => shown(x).length), n = cards.reduce((a, x) => a + shown(x).length, 0); if (!cards.length) return '';
        const g = t.group && t.group !== group ? `<h2 class="kn-group">${esc(group = t.group)}</h2>` : '';
        return `${g}<details class="kn-topic" data-t="${esc(t.id)}"${open.includes(t.id) ? ' open' : ''}><summary><b>${esc(t.n || t.id)}</b><span>${esc(t.name)}</span><i>${plural(cards.length, 'card')} · ${plural(n, 'point')}</i></summary><div class="kn-grid" style="--n:${cards.length}"></div></details>`;
      }).join('')}</div></div>`;
    $$('.kn-topic[open]').forEach(fill); seen();
  }
  main.addEventListener('toggle', e => {
    const el = e.target; if (!el.classList || !el.classList.contains('kn-topic')) return;
    if (el.open) fill(el);
    seen(); if ($('#knFind').value.trim()) return;
    const ids = $$('.kn-topic[open]').map(x => x.dataset.t); if (now.auto && ids.join() === now.auto) return;
    now.auto = null; store.set('open:' + now.s.id, ids);
  }, true);
  main.addEventListener('click', e => {
    const go = e.target.closest('[data-go]'); if (go && go.hash === location.hash) { e.preventDefault(); goTo(go.dataset.go); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ext) { store.set('ext', b.dataset.ext === '1'); const q = $('#knFind').value; subjectView(now.s, now.d); $('#knFind').value = q; find(); $(`[data-ext="${b.dataset.ext}"]`).focus(); return; }
    const k = b.dataset.do, all = $$('.kn-topic');
    if (k === 'open' || k === 'close') all.forEach(x => { x.open = k === 'open'; });
    if (k === 'night') { const on = root.classList.toggle('night'); b.setAttribute('aria-pressed', on); try { localStorage.setItem('kn-night', on ? '1' : '0'); } catch { /* private window */ } }
    if (k === 'print') { const vis = all.filter(x => !x.hidden); if (now.auto || !vis.some(x => x.open)) vis.forEach(x => { x.open = true; }); vis.filter(x => x.open).forEach(fill); setTimeout(() => window.print(), 80); }
  });
  // every word typed must be on the card
  function find() {
    const words = $('#knFind').value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    if (words.length) $$('.kn-topic').forEach(el => {
      const hits = topicById(el.dataset.t).subs.filter(x => shown(x).length && words.every(w => textOf(x).includes(w))).map(x => 'c-' + x.code);
      n += hits.length; el.hidden = !hits.length; if (!hits.length) return;
      fill(el); el.open = true; $$('.kn-card', el).forEach(c => { c.hidden = !hits.includes(c.id); }); $('.kn-grid', el).style.setProperty('--n', hits.length);
    });
    else { const open = openIds(); $$('.kn-topic').forEach(el => { el.hidden = false; el.open = open.includes(el.dataset.t); const all = $$('.kn-card', el); all.forEach(c => { c.hidden = false; }); if (all.length) $('.kn-grid', el).style.setProperty('--n', all.length); }); }
    $$('.kn-group').forEach(h => { let x = h.nextElementSibling, any = false; while (x && !x.classList.contains('kn-group')) { any = any || !x.hidden; x = x.nextElementSibling; } h.hidden = !any; });
    seen();
    $('#knFound').textContent = !words.length ? '' : n ? `${plural(n, 'card')} found` : 'Nothing found. Try one key word.';
  }
  let wait; main.addEventListener('input', e => { if (e.target.id === 'knFind') { clearTimeout(wait); wait = setTimeout(find, 120); } });
  function goTo(at) {
    const t = at && (topicById(at) || now.d.topics.find(x => x.subs.some(y => y.code === at))); if (!t) return;
    const el = $$('.kn-topic').find(x => x.dataset.t === t.id); if (!el) return;
    el.open = true; fill(el);
    const to = t.id === at ? el : document.getElementById('c-' + at) || el;
    requestAnimationFrame(() => { to.scrollIntoView({ block: 'start' }); (to === el ? $('summary', el) : to).focus({ preventScroll: true }); });
  }

  /* ---------- every subject ---------- */
  function hubView() {
    now = null; document.title = 'Key Notes | Fresh';
    main.innerHTML = `<header class="kn-head kn-first"><div class="kn-hero"><p class="kn-kick">Key notes</p><h1>Pick a subject.</h1><p class="kn-lede">Short, exam-ready points for every part of the syllabus, the words to use, and the mistake to avoid.</p></div>${window.KN_BOX || ''}</header><div class="kn-areas">
      ${[...new Set(SUBJECTS.map(s => s.area))].map(a => { const own = SUBJECTS.filter(s => s.area === a); return `<section class="kn-area" data-n="${own.length}"><h2 class="kn-group">${esc(a)}</h2><div class="kn-tiles">${own.map(s => `<a class="kn-tile" style="--tile:${s.hue}" href="${esc(s.own || '#' + s.id)}"><b>${esc(s.name)}</b><span>${esc(s.code)} · ${esc(s.site)}</span>${art(s)}</a>`).join('')}</div></section>`; }).join('')}</div>`;
  }

  /* ---------- the address ---------- */
  function paint(s) {
    const st = root.style, set = (k, v) => v ? st.setProperty(k, v) : st.removeProperty(k);
    set('--hue', s && s.hue); set('--hue2', s && s.hue2); set('--ground', s && s.ground); set('--wash', s && s.wash);
    set('--display', s && s.display && `var(--${s.display})`); set('--head', s && s.head);
    root.classList.toggle('zh', !!(s && s.zh));
  }
  async function route() {
    let hash = ''; try { hash = decodeURIComponent(location.hash.slice(1)); } catch { /* a broken address opens the first page */ }
    const [id, ...rest] = hash.split('/'), s = SUBJECTS.find(x => x.id === id), at = rest.join('/');
    if (s && s.own) { location.replace(s.own); return; }
    paint(s);
    if (!s) { hubView(); scrollTo(0, 0); return; }
    if (now && now.s === s && $('.kn-list')) { goTo(at); return; }
    if (!data[id]) {
      main.innerHTML = '<p class="kn-wait">Loading the notes…</p>';
      try { const r = await fetch(`data/${id}.json?v=${V}`); if (!r.ok) throw 0; data[id] = await r.json(); }
      catch { main.innerHTML = '<p class="kn-wait">The notes could not be loaded. Check your connection and reload. <a href="#">All subjects</a></p>'; return; }
      if (!location.hash.slice(1).startsWith(id)) return;   // moved on while loading
    }
    subjectView(s, data[id], at); scrollTo(0, 0); goTo(at);
  }
  addEventListener('hashchange', route);
  $('[data-skip]').addEventListener('click', e => { e.preventDefault(); main.focus(); });
  route();
})();
