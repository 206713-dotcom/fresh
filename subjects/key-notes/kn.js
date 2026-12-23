/* Fresh Key Notes: one card for each part of a subject's syllabus, like Biology's quick revision notes.
   Addresses: no address: every subject; #maths, #sciences … (AREAS): that group; #<subject>: its topics, as pockets of cards;
   #<subject>/<topic id>: that topic's cards; #<subject>/<card code>: the same page, at that card; #<subject>/all: every card on one page.
   Notes are data/<subject>.json, format in FORMAT.md; the pictures are art.js and scenes.js. Cards a student knows are kept in kn-known:<subject>. */
(() => {
  'use strict';
  const V = 6, SUBJECTS = window.KN_SUBJECTS, ART = window.KN_ART || {}, main = document.getElementById('main'), root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('kn-' + k)); return v == null ? d : v; } catch { return d; } }, set(k, v) { try { localStorage.setItem('kn-' + k, JSON.stringify(v)); } catch { /* private window */ } } };
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const ARROW = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const data = {};   // subject id -> its notes, once loaded
  // each group of subjects: its address, its short name in the bar and its dot
  const AREAS = { 'Maths and technology': ['maths', 'Maths and tech', '#1f6fe0'], Sciences: ['sciences', 'Sciences', '#2c7a46'], 'English and Chinese': ['languages', 'English and Chinese', '#b8391f'], Humanities: ['humanities', 'Humanities', '#8a4f22'], Business: ['business', 'Business', '#17634a'], 'Arts and sport': ['arts', 'Arts and sport', '#6b2f86'] };
  const findBox = $('#knFind'), menu = $('#menu');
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

  /* ---------- colour: each topic has a neighbour of the subject's colour, always dark enough for white words ---------- */
  const lum = c => { const f = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  function shade(hex, turn) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo || 1;
    let h = hi === r ? ((g - b) / d) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4, l = (hi + lo) / 2; const sat = Math.min(.64, d / (1 - Math.abs(2 * l - 1)));
    h = (h * 60 + turn + 360) % 360; let c;
    do { const f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - sat * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; c = [f(0), f(8), f(4)]; l -= .015; } while (1.05 / (lum(c) + .05) < 5.4);
    return `rgb(${c})`;
  }
  const TURN = [0, 16, -15, 30], toneOf = (s, i) => shade(s.hue, TURN[i % 4]);
  const back = s => { const f = (window.KN_BACK || {})[s.id]; return f ? `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 300" preserveAspectRatio="xMaxYMid slice">${f()}</svg>`)}")` : 'none'; };
  const art = s => ART[s.id] ? `<svg class="kn-art" viewBox="0 0 240 160" aria-hidden="true" focusable="false">${ART[s.id]}</svg>` : '';
  const TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  /* ---------- a card ---------- */
  const shown = sub => sub.points.filter(p => now.ext || !p.ext), cardsOf = t => t.subs.filter(x => shown(x).length);
  const knows = () => new Set(store.get('known:' + now.s.id, []));
  const count = t => { const k = knows(), all = cardsOf(t); return [all.filter(x => k.has(x.code)).length, all.length]; };
  const isDone = t => { const [a, b] = count(t); return !!b && a === b; };
  function card(sub, pre) {
    const pts = shown(sub); if (!pts.length) return '';
    const mark = marker(sub.terms), links = sub.links || [], k = now.known.has(sub.code);
    const li = p => `<li${p.ext ? ' class="ext"' : ''}>${p.f ? `<span class="kn-f">${rich(p.f)}</span>` : ''}${p.t ? mark(rich(p.t)) : ''}${p.code ? `<pre>${esc(p.code)}</pre>` : ''}${p.ext ? ` <span class="kn-tag">${esc(now.d.ext || 'Extended')}</span>` : ''}</li>`;
    return `<article class="kn-card${k ? ' is-known' : ''}" id="${pre || 'c-'}${esc(sub.code)}" tabindex="-1"><header><span class="kn-code">${esc(sub.code)}</span><h3>${esc(sub.title)}</h3></header><ul>${pts.map(li).join('')}</ul>`
      + (sub.watch ? `<p class="kn-watch"><b>Watch out</b>${rich(sub.watch)}</p>` : '')
      + `<footer>${links.map(([n, h]) => `<a href="${esc(h)}">${esc(n)}</a>`).join('')}${sub.practise ? `<a class="kn-go" href="${esc(sub.practise)}">Practise ${ARROW}</a>` : ''}<button type="button" class="kn-know" data-know="${esc(sub.code)}" aria-pressed="${k}"><i>${TICK}</i>I know this</button></footer></article>`;
  }
  const textOf = sub => (sub.text = sub.text || plain([sub.code, sub.title, ...(sub.terms || []), ...sub.points.map(p => `${p.f || ''} ${p.t || ''} ${p.code || ''}`)].join(' ')).toLowerCase());
  const topicById = id => now.d.topics.find(t => t.id === id);
  const noOf = t => esc(t.n || t.id);

  /* ---------- a subject: its pages ---------- */
  function tools(where) {
    const ext = now.hasExt ? `<span class="kn-seg" role="group" aria-label="Which points to show"><button type="button" data-ext="0" aria-pressed="${!now.ext}">Core</button><button type="button" data-ext="1" aria-pressed="${now.ext}">${esc(now.d.ext || 'Extended')}</button></span>` : '';
    const id = esc(now.s.id), every = where === 'all' ? `<a href="#${id}">Topic by topic</a>` : where === 'topic' ? '' : `<a href="#${id}/all">All cards on one page</a>`;
    return `<div class="kn-tools">${ext}${every}<button type="button" data-do="print">Print</button></div>`;
  }
  const crumbs = (s, last) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#">Key Notes</a><a href="#${AREAS[s.area][0]}">${esc(s.area)}</a>${last ? `<a href="#${esc(s.id)}">${esc(s.name)}</a><span>${last}</span>` : `<span>${esc(s.name)}</span>`}</nav>`;
  const fan = s => `<span class="kn-fan${/^(physics|music|physical-education)$/.test(s.id) ? ' is-off' : ''}" aria-hidden="true"><i></i><i></i><i></i></span>`;   // those three drawings run wider than a card
  const band = (s, tone, cls, words) => `<header class="kn-band ${cls}" style="--t:${tone}"><div class="kn-scene">${fan(s)}${art(s)}</div><div class="kn-words">${words}</div></header>`;
  const hits = '<div class="kn-hits" hidden></div>';

  function subjectView(s, d) {
    const live = now.live, ids = store.get('at:' + s.id, null), at = live.find(t => t.id === ids), next = at && isDone(at) ? live[live.indexOf(at) + 1] || live.find(t => !isDone(t)) : at;
    const go = next || live[0], cards = live.reduce((a, t) => a + cardsOf(t).length, 0), known = live.reduce((a, t) => a + count(t)[0], 0);
    document.title = `${s.name} Key Notes | Fresh`;
    let group = '';
    const pocket = (t, i) => {
      const cs = cardsOf(t), [k, n] = count(t), g = t.group && t.group !== group ? `<h2 class="kn-group">${esc(group = t.group)}</h2>` : '';
      return `${g}<a class="kn-pocket${k === n ? ' is-done' : ''}" style="--t:${toneOf(s, i)};--at:${(i * 37) % 100}%" href="#${esc(s.id)}/${esc(t.id)}"><span class="kn-peek" aria-hidden="true">${cs.slice(0, 3).reverse().map(x => `<i><b>${esc(x.code)}</b><u>${esc(plain(x.title))}</u></i>`).join('')}</span><span class="kn-front"><b>${noOf(t)}</b><strong>${esc(t.name)}</strong><small>${k && k < n ? `${k} of ${n} known` : k === n ? 'All known' : plural(n, 'card')}</small>${k === n ? `<em>${TICK}</em>` : ''}</span></a>`;
    };
    main.innerHTML = `${crumbs(s)}${band(s, toneOf(s, 0), 'is-subject', `<p class="kn-kick">${esc(d.syllabus || s.code)}</p><h1>${esc(d.title || s.name)}</h1><p>${esc(d.intro || 'Every part of the syllabus, the facts you need.')} ${known ? `You know ${known} of ${plural(cards, 'card')}.` : `${plural(cards, 'card')}, in syllabus order.`}</p><div class="kn-acts"><a class="kn-start" href="#${esc(s.id)}/${esc(go.id)}">${next && next === at ? 'Carry on' : next ? 'Next' : 'Start'}: ${noOf(go)} ${esc(go.name)} ${ARROW}</a><a class="kn-out" href="${esc(s.href)}">The lessons</a></div>`)}
      ${tools('subject')}<p class="kn-found" id="knFound" role="status"></p>${hits}<div class="kn-pockets">${live.map(pocket).join('')}</div>`;
    nav('page');
  }
  function topicView(s, d, t) {
    const live = now.live, i = live.indexOf(t), cs = cardsOf(t), pts = cs.reduce((a, x) => a + shown(x).length, 0); let g = '';
    store.set('at:' + s.id, t.id); document.title = `${t.name} | ${s.name} Key Notes | Fresh`;
    const link = x => ({ href: `#${s.id}/${x.id}`, code: x.n || x.id, title: x.name, done: isDone(x), on: x === t });
    main.innerHTML = `${crumbs(s, `${noOf(t)} ${esc(t.name)}`)}${band(s, toneOf(s, i), 'is-topic', `<b class="kn-no">${noOf(t)}</b><h1>${esc(t.name)}</h1><p>${plural(cs.length, 'card')}, ${plural(pts, 'point')}.</p>`)}
      <div class="kn-layout" style="--t:${toneOf(s, i)}"><nav class="kn-side" aria-label="Topics">${live.map(x => `${x.group && x.group !== g ? `<b>${esc(g = x.group)}</b>` : ''}<a href="#${esc(s.id)}/${esc(x.id)}"${x === t ? ' aria-current="page"' : ''}><i>${noOf(x)}</i><span>${esc(x.name)}</span>${isDone(x) ? TICK : ''}</a>`).join('')}</nav>
      <div class="kn-list">${tools('topic')}<p class="kn-found" id="knFound" role="status"></p>${hits}<div class="kn-body"><div class="kn-grid" style="--n:${cs.length}">${cs.map(x => card(x)).join('')}</div><div data-fn-end></div></div></div></div>`;
    const side = $('.kn-side'), on = $('[aria-current]', side); if (on && side.scrollHeight > side.clientHeight) side.scrollTop = on.offsetTop - side.clientHeight / 2 + 22;
    nav('lesson', { head: '.kn-band h1', up: { href: '#' + s.id, title: s.name }, code: t.n || t.id, title: t.name, list: live.map(link), prev: live[i - 1] && link(live[i - 1]), next: live[i + 1] && link(live[i + 1]) });
    const small = $('.fn-next small'); if (small) small.textContent = live[i + 1] ? 'Next topic' : 'Last topic done. Back to';
  }
  function allView(s) {
    document.title = `Every card | ${s.name} Key Notes | Fresh`; let g = '';
    main.innerHTML = `${crumbs(s, 'Every card')}${band(s, toneOf(s, 0), 'is-topic', `<h1>${esc(s.name)}: every card</h1><p>${plural(now.live.reduce((a, t) => a + cardsOf(t).length, 0), 'card')} on one page, to read through or print.</p>`)}${tools('all')}<p class="kn-found" id="knFound" role="status"></p>${hits}
      <div class="kn-body">${now.live.map((t, i) => { const cs = cardsOf(t); return `${t.group && t.group !== g ? `<h2 class="kn-group">${esc(g = t.group)}</h2>` : ''}<section class="kn-topic" style="--t:${toneOf(s, i)}"><h2><b>${noOf(t)}</b><a href="#${esc(s.id)}/${esc(t.id)}">${esc(t.name)}</a></h2><div class="kn-grid" style="--n:${cs.length}">${cs.map(x => card(x)).join('')}</div></section>`; }).join('')}</div>`;
    nav('page');
  }
  const nav = (kind, o) => { const N = window.FreshNav; if (N) kind === 'lesson' ? N.lesson(o) : N.page(); };

  function draw(at) {   // at: a topic, a card, "all", or nothing for the subject's own page
    const { s, d } = now; now.known = knows(); now.live = d.topics.filter(t => cardsOf(t).length);
    const t = at && (topicById(at) || d.topics.find(x => x.subs.some(y => y.code === at))); now.at = at;
    if (at === 'all') allView(s); else if (t && now.live.includes(t)) topicView(s, d, t); else subjectView(s, d);
    return t && t.id !== at ? document.getElementById('c-' + at) : null;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ext) { store.set('ext', b.dataset.ext === '1'); now.ext = b.dataset.ext === '1'; const y = scrollY; draw(now.at); find(); scrollTo({ top: y, behavior: 'instant' }); const x = $(`[data-ext="${b.dataset.ext}"]`); if (x) x.focus({ preventScroll: true }); return; }
    if (b.dataset.know) {
      const c = b.dataset.know, on = !now.known.has(c); now.known[on ? 'add' : 'delete'](c); store.set('known:' + now.s.id, [...now.known]);
      $$(`[data-know="${CSS.escape(c)}"]`).forEach(x => { x.setAttribute('aria-pressed', on); x.closest('.kn-card').classList.toggle('is-known', on); });
      const t = now.d.topics.find(x => x.subs.some(y => y.code === c)), a = $$('.kn-side a').find(x => x.getAttribute('href') === `#${now.s.id}/${t.id}`); if (a) { const v = $('svg', a); if (isDone(t) && !v) a.insertAdjacentHTML('beforeend', TICK); if (!isDone(t) && v) v.remove(); } return;
    }
    const k = b.dataset.do;
    if (k === 'night') { const on = root.classList.toggle('night'); nightNow(); try { localStorage.setItem('kn-night', on ? '1' : '0'); } catch { /* private window */ } }
    if (k === 'menu') setMenu(false);
    if (k === 'print') { if (now.at) window.print(); else { try { sessionStorage.setItem('kn-print', '1'); } catch { /* the page still opens */ } location.hash = `#${now.s.id}/all`; } }
  });
  // every word typed must be on the card
  const finding = on => { if (main.classList.toggle('is-finding', on) && scrollY > 60) scrollTo({ top: 0, behavior: 'instant' }); };
  function find() {
    if (!now) { findSubject(); return; }
    const words = findBox.value.trim().toLowerCase().split(/\s+/).filter(Boolean), box = $('.kn-hits'); let n = 0; finding(!!words.length); box.hidden = !words.length;
    box.innerHTML = !words.length ? '' : now.live.map((t, i) => { const cs = cardsOf(t).filter(x => words.every(w => textOf(x).includes(w))); n += cs.length; return cs.length ? `<section class="kn-topic" style="--t:${toneOf(now.s, i)}"><h2><b>${noOf(t)}</b><a href="#${esc(now.s.id)}/${esc(t.id)}">${esc(t.name)}</a></h2><div class="kn-grid" style="--n:${cs.length}">${cs.map(x => card(x, 'h-')).join('')}</div></section>` : ''; }).join('');
    $('#knFound').textContent = !words.length ? '' : n ? `${plural(n, 'card')} found in ${now.s.name}` : 'Nothing found. Try one key word.';
  }
  let wait; findBox.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(find, 120); });

  /* ---------- every subject: a drawer for each ---------- */
  const linkOf = s => s.own || '#' + s.id, inArea = a => SUBJECTS.filter(s => s.area === a);
  function hubView() {
    now = null; document.title = 'Key Notes | Fresh'; const last = SUBJECTS.find(s => !s.own && s.id === store.get('last', ''));
    main.innerHTML = `<header class="kn-band is-hub"><div class="kn-scene">${window.KN_ROOM ? window.KN_ROOM(SUBJECTS.map(s => shade(s.hue, 0)), window.KN_BOX) : ''}</div><div class="kn-words"><h1>Key Notes</h1><p>Every part of every syllabus on one card: the facts, the words to use, and the mistake to avoid.</p>${last ? `<div class="kn-acts"><a class="kn-start" href="#${esc(last.id)}">Carry on with ${esc(last.name)} ${ARROW}</a></div>` : ''}</div></header><p class="kn-found" id="knFound" role="status"></p><div class="kn-areas">
      ${Object.keys(AREAS).map(a => { const own = inArea(a); return `<section class="kn-area" id="a-${AREAS[a][0]}" data-n="${own.length}"><h2>${esc(a)}</h2><div class="kn-tiles">${own.map(s => `<a class="kn-drawer" style="--t:${shade(s.hue, 0)}" href="${esc(linkOf(s))}">${art(s)}<span class="kn-plate"><b>${esc(s.name)}</b><small>${esc(s.code)}</small></span></a>`).join('')}</div></section>`; }).join('')}</div>`;
    nav('page');
  }
  function findSubject() {
    const words = findBox.value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0; finding(!!words.length);
    $$('.kn-area').forEach(el => { let any = 0; $$('.kn-drawer', el).forEach(c => { c.hidden = !words.every(w => c.textContent.toLowerCase().includes(w)); if (!c.hidden) any++; }); el.hidden = !any; n += any; });
    $('.kn-areas').classList.toggle('is-found', !!words.length);
    $('#knFound').textContent = !words.length ? '' : n ? `${plural(n, 'subject')} found` : 'No subject with that name.';
  }
  findBox.addEventListener('keydown', e => { if (e.key === 'Enter' && !now && findBox.value.trim()) { clearTimeout(wait); findSubject(); const a = $('.kn-drawer:not([hidden])'); if (a) location.href = a.href; } });

  /* ---------- the bar and its menu: every subject, one tap away ---------- */
  $('#tabs').innerHTML = Object.values(AREAS).map(([id, name, hue]) => `<a href="#${id}" style="--hue:${hue}">${name}</a>`).join('');
  menu.innerHTML = `<div class="menu-in">${Object.keys(AREAS).map(a => `<section><h2>${esc(a)}</h2>${inArea(a).map(s => `<a href="${esc(linkOf(s))}">${esc(s.name)}</a>`).join('')}</section>`).join('')}<p><a href="#">All subjects</a><a href="../../planner.html">Planner</a><a href="../../">Back to Fresh</a><button type="button" data-do="night" aria-pressed="false">Dark</button><button type="button" data-do="menu">Close</button></p></div>`;
  const nightNow = () => $$('[data-do="night"]').forEach(b => b.setAttribute('aria-pressed', root.classList.contains('night')));
  function setMenu(on) { if (menu.hidden === !on) return; menu.hidden = !on; $('#menuBtn').setAttribute('aria-expanded', on); (on ? $('a', menu) : $('#menuBtn')).focus({ preventScroll: true }); }
  $('#menuBtn').addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', e => { if (e.target === menu || e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => {
    if (menu.hidden) return;
    if (e.key === 'Escape') setMenu(false);
    if (e.key === 'Tab') { const f = $$('a, button', menu), end = f[f.length - 1]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); end.focus(); } else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); f[0].focus(); } }
  });
  nightNow();

  /* ---------- the address ---------- */
  function paint(s) {
    for (const k of ['hue', 'hue2']) root.style.setProperty('--' + k, (s && s[k]) || '');
    root.style.setProperty('--back', s ? back(s) : 'none');
    root.classList.toggle('zh', !!(s && s.zh));
    const group = s && '#' + AREAS[s.area][0];
    $$('#tabs a').forEach(a => { const on = a.getAttribute('href') === group; a.classList.toggle('is-on', on); if (on) a.parentElement.scrollLeft = a.offsetLeft - 40; });
    $$('a', menu).forEach(a => a.classList.toggle('is-on', !!s && a.getAttribute('href') === '#' + s.id));
    findBox.placeholder = s ? 'Find a key word' : 'Find a subject'; findBox.setAttribute('aria-label', s ? `Search the ${s.name} notes` : 'Find a subject');
  }
  let turn = 0;
  async function route() {
    let hash = ''; try { hash = decodeURIComponent(location.hash.slice(1)); } catch { /* a broken address opens the first page */ }
    const [id, ...rest] = hash.split('/'), s = SUBJECTS.find(x => x.id === id), at = rest.join('/');
    if (s && s.own) { location.replace(s.own); return; }
    findBox.value = ''; main.classList.remove('is-finding'); const mine = ++turn;
    paint(s);
    const top = y => scrollTo({ top: y || 0, behavior: 'instant' });
    if (!s) { hubView(); const to = id && document.getElementById('a-' + id); if (to) to.scrollIntoView({ block: 'start', behavior: 'instant' }); else top(); return; }
    if (!data[id]) {
      main.innerHTML = '<p class="kn-wait">Loading the notes…</p>'; nav('page');
      try { const r = await fetch(`data/${id}.json?v=${V}`); if (!r.ok) throw 0; data[id] = await r.json(); }
      catch { main.innerHTML = '<p class="kn-wait">The notes could not be loaded. Check your connection and reload. <a href="#">All subjects</a></p>'; return; }
      if (mine !== turn) return;   // moved on while loading
    }
    const d = data[id], hasExt = d.topics.some(t => t.subs.some(x => x.points.some(p => p.ext)));
    if (!now || now.s !== s) { now = { s, d, hasExt, ext: !hasExt || store.get('ext', true) }; store.set('last', id); }
    const to = draw(at); top();
    if (to) { to.scrollIntoView({ block: 'start', behavior: 'instant' }); to.focus({ preventScroll: true }); }
    let pr = null; try { pr = sessionStorage.getItem('kn-print'); sessionStorage.removeItem('kn-print'); } catch { /* private window */ } if (pr && at === 'all') setTimeout(() => window.print(), 200);
  }
  addEventListener('hashchange', route);
  main.addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.hash && a.getAttribute('href') === location.hash && findBox.value) { e.preventDefault(); route(); } });
  $('[data-skip]').addEventListener('click', e => { e.preventDefault(); main.focus(); });
  route();
})();
