/* EcBiz Business: puts the pictures of look-art.js on the pages (look.css has the colours and layout).
   Visual only. app.js and tools.js draw every page as before; this adds a picture to each page's header, to cards that
   link to a lesson, section or tool, and a sign to each case study. Nothing here changes an address, an id or saved work. */
(function () {
  'use strict';
  const A = window.BizArt, view = document.getElementById('view'); if (!A || !view) return;
  const NAMES = ['Business activity', 'People', 'Marketing', 'Operations', 'Finance', 'External influences'];
  const el = (cls, html, tag) => { const e = document.createElement(tag || 'span'); e.className = cls; e.setAttribute('aria-hidden', 'true'); e.innerHTML = html; return e; };

  /* which room belongs to which page */
  const PAGE = { business: 'reception', practice: 'meeting', models: 'control', films: 'studio', video: 'studio', terms: 'library', flashcards: 'cards', quiz: 'lifts', record: 'trophies', tools: 'tools', diagnostic: 'reception', pastpapers: 'archive', export: 'archive', sources: 'library', help: 'reception', info: 'reception' };
  const TOOL = { progress: 'trophies', checklist: 'tools', review: 'cards', achievements: 'trophies', mocks: 'exam', marker: 'control', papers: 'archive', quiz: 'lifts', drill: 'lifts', compare: 'scales', sheets: 'print', formulas: 'board', boss: 'outside', lab3d: 'shop', focus: 'quiet', themes: 'paint', avatar: 'paint', tour: 'reception', export: 'archive', sources: 'library', help: 'reception', pastpapers: 'archive' };
  const hash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ''; } };
  function roomFor(h) {
    if (/^practice\/p2/.test(h)) return 'quiet';
    let m = /^s([1-6])$/.exec(h) || /^l([1-6])-\d/.exec(h); if (m) return A.SEC[m[1] - 1];
    m = /^tool\/(?:open=)?([a-z0-9-]+)/.exec(h); if (m) return TOOL[({ 'ai-marker': 'marker', archive: 'papers', 'chapter-sheets': 'sheets', 'boss-battle': 'boss', 'study-space': 'focus', dashboard: 'progress', mistakes: 'review' })[m[1]] || m[1]] || 'tools';
    return PAGE[h.split('/')[0]] || 'reception';
  }

  /* ---------- the sign over a case study: the name the case gives, and a product only when the case says what it sells ---------- */
  const KIND = [[/\bice cream|gelato/, 'ice'], [/chocolat|confection/, 'chocolate'], [/coffee|\bcaf[eé]|tea\b/, 'coffee'], [/\bjam\b|preserve|chutney|honey(?!-)/, 'jar'], [/dairy|creamery|milk|cheese|yog/, 'milk'], [/baker|\bbread|loaves/, 'bread'], [/cake|pastr|\bpies?\b|biscuit/, 'cake'],
    [/footwear|\bboots?\b|\bshoes?\b|trainers|sneakers/, 'shoes'], [/jewel|silver ring|\bwatches\b/, 'jewel'], [/furniture|\bchairs?\b|upholster|\bsofas?\b/, 'furniture'], [/bicycle|\bcycles?\b|\bbikes?\b/, 'bike'], [/video game|game studio/, 'game'], [/\btoys?\b/, 'toy'], [/florist|\bflowers?\b/, 'flower'],
    [/pharmac/, 'pharmacy'], [/\bhair\b|\bhairdress|\bsalons?\b|barber/, 'salon'], [/cosmetic|skincare|beauty|\bspa\b/, 'beauty'], [/glamping|camping|\btents?\b/, 'tent'], [/hotel|\binns?\b|\bguest ?house|resort|hostel/, 'hotel'], [/cruise|ferr(?:y|ies)|\bboats?\b|kayak|yacht/, 'boat'], [/airline|aircraft|airway/, 'plane'],
    [/logistics|delivery vans|haulage|courier|freight/, 'truck'], [/\bbus(?:es)?\b|coach/, 'bus'], [/\bcars?\b|automotive|vehicle/, 'car'], [/repairs phones|smartphone|mobile phone/, 'phone'], [/\bTVs?\b|electronics|appliance/, 'tv'], [/software|\bapps?\b|website/, 'code'], [/solar/, 'solar'],
    [/quarr|\bgranite|limestone|\bmin(?:es|ing)\b/, 'stone'], [/brick|cement|construct|\bbuilder|housebuild/, 'building'], [/\bgym|fitness/, 'gym'], [/clothing|fashion|menswear|womenswear|\buniforms?\b|knitwear|garment|boutique|t-shirt|scar(?:f|ves)|textile/, 'clothes'], [/handbag|\bbags\b.*leather|leather bag|luggage/, 'bag'], [/\bbooks?\b|publish/, 'book'], [/paper and cardboard|\bprint(?:ing|ers?)\b|stationery/, 'paper'],
    [/\bfish|seafood/, 'fish'], [/fruit|orchard|apples/, 'fruit'], [/\bfarm(?:s|ing)?\b|wheat|crops/, 'farm'], [/juice|\bdrinks?\b|whisky|bottled water|brewery|soda/, 'drink'], [/restaurant|meal|catering|\bfoods?\b|lunch|snack/, 'food'], [/\bevents\b/, 'event']];
  /* the picture has to be what the firm makes or sells: it is read from the firm's name, or from the words straight after makes, sells, runs and so on.
     Anything less sure (parts, machines, research, a supplier to that trade) gets the sign with no picture. */
  const NOT = /glass|research|consult|analytic|sacks?\b|machin|equipment|component|packag|parts\b|fitting|radiator|engineer|insur|\bbank|\bcases\b|suppl(?:y|ies|ier)|account|recycl|repair(?!s? phones)|training|marketing|advert/;
  const WORK = /\b(?:mak|sell|produc|manufactur|bak|roast|run|runn|grow|operat|publish|design|brew|bottl|extract|quarr|process|handcraft|craft|weav|assembl|install|develop|offer|distil|build|print|catch|own|organis|export|import|stock|re-cover|wash|knit|sew|rais|farm|chang|repair)(?:e|s|es|ies|ing|ying)\s+([^,.;:]{3,70})/;
  const work = t => { const m = WORK.exec(t); return m ? m[1].split(/ (?:for|in|to|with|from|using|at|by|near|across|that|which|so|and sells? to)\b/)[0] : ''; };
  const kindOf = t => { if (!t || NOT.test(t)) return ''; let best = '', at = 1e9; KIND.forEach(k => { const m = k[0].exec(t) || k[0].exec(t.toLowerCase()); if (m && m.index < at) { best = k[1]; at = m.index; } }); return best; };
  function signFor(text) {
    const t = String(text || '').replace(/\s+/g, ' ').trim(), first = (t.split(/\. (?=[A-Z])/)[0] || '').slice(0, 260);
    const m = /^((?:The )?[A-Z][A-Za-zÀ-ÿ0-9&'’.\- ]{2,38}?)(?: \([A-Z]{2,5}\))?(?:,| (?:is|was|makes|sells|runs|produces|owns|operates|manufactures|provides|quarries|has|employs)\b)/.exec(first) || /^[A-Z][a-z]+ owns ([A-Z][A-Za-z&'’\- ]{2,30}),/.exec(first);
    if (!m) return null; const owns = /^([A-Z][a-z]+) owns ([A-Z][A-Za-z&'’\- ]{2,30}),/.exec(first), name = (owns ? owns[2] : m[1]).replace(/ (?!(?:of|and|the|for|by|in|on|at|de|la|le)\b)[a-z].*$/, '').replace(/ (?:of|and|the|for|by|in|on|at)$/, '');
    if (/^(?:A|An|This|The [a-z]\S*) /.test(name + ' ') || /^(The|A|An|In|This|It|Country|Sales|Last|After|Demand|Each|All|Two|Three|Many)$/.test(name) || !/[a-z]/.test(name) || (name.split(' ').length < 2 && !/^[A-Z][a-z]+[A-Z]/.test(name))) return null;
    return { name, kind: NOT.test(name.toLowerCase()) ? '' : kindOf(name) || kindOf(work(first.slice(first.indexOf(name) + name.length))) };
  }
  A.signFor = signFor;

  const tone = n => 'lk-s' + n;
  const secOf = h => { const m = /#(?:s|l)([1-6])\b/.exec(h || ''); return m ? +m[1] : 0; };

  function header(h) {
    h.dataset.lk = '1'; const at = hash(), sec = (/^[sl]([1-6])/.exec(at) || [])[1], name = roomFor(at);
    if (h.classList.contains('lect-head')) {
      /* a lesson's header goes across the page, above its three columns */
      const lec = h.closest('.lecture'); if (!lec) return; lec.classList.add(tone(sec)); const side = lec.querySelector('.rail.side'); if (side) side.removeAttribute('hidden'); const crumbs = lec.querySelector('.sheet > .crumbs'), band = document.createElement('div');
      band.className = 'lk-band lk-lesson ' + tone(sec); band.innerHTML = '<div class="lk-in"></div>'; band.setAttribute('style', lec.getAttribute('style') || '');
      if (crumbs) band.firstChild.append(crumbs); band.firstChild.append(h, el('lk-art', A.room(name))); lec.before(band);
      const th = A.thumb(at); if (th) h.querySelector('.lect-tags').after(el('lk-lt', th));
      return;
    }
    h.classList.add('lk-band'); if (sec) h.classList.add(tone(sec));
    const prev = h.previousElementSibling; if (prev && prev.classList.contains('crumbs')) h.prepend(prev);
    h.append(el('lk-art', A.room(name)));
  }
  /* a lesson's notes: each heading and what follows it become one block, so short ideas can sit side by side on a wide screen */
  function ideas(notes) {
    notes.dataset.lk = '1'; let box = null; const kids = [...notes.childNodes];
    kids.forEach(k => { if (k.nodeType !== 1) return; if (k.tagName === 'H2') { box = document.createElement('section'); box.className = 'lk-idea'; k.before(box); } if (box) box.append(k); });
    const all = [...notes.querySelectorAll(':scope > .lk-idea')]; let run = [];
    const flush = () => { if (run.length % 2) run[run.length - 1].classList.add('is-wide'); run = []; };
    all.forEach(b => { const wide = b.querySelector('.sheets, .kp-grid, .cmp-list, .syl, #word-drop-container, figure, .fig, .call.exam') || b.textContent.length > 900; if (wide) { b.classList.add('is-wide'); flush(); } else run.push(b); }); flush();
  }
  function lessonArt(a, cls) { a.dataset.lk = '1'; const id = (a.getAttribute('href') || '').slice(1), t = A.thumb(id); if (t) { a.classList.add(cls || 'has-th', tone(id[1])); a.prepend(el('lk-th', t)); }
    /* on a phone the four lessons are a row to swipe: start it at the lesson that is open */
    if (a.matches('.lesson-steps .is-on')) requestAnimationFrame(() => { a.parentNode.scrollLeft = a.offsetLeft - a.parentNode.offsetLeft; });
  }
  function toolArt(a) {
    a.dataset.lk = '1'; const h = (a.getAttribute('href') || '').replace(/^#/, ''); let r = /^lab\//.test(h) || /\/lab\//.test(h) ? 'shop' : a.dataset.tour != null || h === 'tour' ? 'reception' : roomFor(h);
    if (/^tool\/(checklist|compare|sheets)\/[1-6]/.test(h)) r = TOOL[h.split('/')[1]];
    a.classList.add('has-room'); a.prepend(el('lk-room', A.room(r)));
  }
  function caseSign(box) {
    box.dataset.lk = '1'; const p = box.querySelector('p'), s = signFor(p && p.textContent); if (!s) return;
    box.prepend(el('lk-sign' + (s.kind ? '' : ' no-pic'), (s.kind ? A.sign(s.kind) : '') + '<b></b>')); box.querySelector('.lk-sign b').textContent = s.name;
  }
  function films(sec) {
    /* the videos page: each film and its "Notes" line become one card, with the lesson's drawing as the still */
    sec.dataset.lk = '1'; const n = (/Section ([1-6])/.exec(sec.querySelector('h2').textContent) || [])[1]; sec.classList.add(tone(n));
    let grid = null;
    [...sec.children].forEach(c => {
      if (c.matches('.vid')) { if (!grid) { grid = document.createElement('div'); grid.className = 'lk-vids'; c.before(grid); } const w = document.createElement('div'); w.className = 'lk-vid'; const note = c.nextElementSibling; grid.append(w); w.append(c); if (note && note.classList.contains('vid-in')) w.append(note); film(c, note && note.querySelector('a') && note.querySelector('a').getAttribute('href').slice(1), n); }
      else if (!c.matches('.vid-in')) grid = null;
    });
    const h = sec.querySelector('h2 .chap-ico'); if (h) h.innerHTML = A.room(A.SEC[n - 1]);
  }
  function film(c, id, n) { c.dataset.lk = '1'; const t = A.thumb(id || ''); c.classList.add('has-still', tone(n || (id || ' ')[1])); c.prepend(el('lk-still', t || A.room(A.SEC[(n || 1) - 1]))); }

  /* "Section 3" cards on the home page and the record page */
  function sectionArt(a) { const n = secOf(a.getAttribute('href')); a.dataset.lk = '1'; if (!n) return; a.classList.add('has-room', tone(n)); a.prepend(el('lk-room', A.room(A.SEC[n - 1]))); }

  const JOBS = [
    ['.page-head, .bt-head, .lect-head', header], ['.notes', ideas], ['.lcard, .sec-tile, .lesson-steps a, .rail.side a[href^="#l"]', a => lessonArt(a)], ['.toolcard', toolArt], ['.wq-case', caseSign],
    ['.vid-sec', films], ['#lessonFilms .vid', c => film(c, hash())], ['.hm-stage, .rec-card[href^="#s"]', sectionArt], ['.sec-row-head', a => { sectionArt(a); a.parentNode.classList.add(tone(secOf(a.getAttribute('href')))); }],
    ['.def-wait, .bt-empty', e => { e.dataset.lk = '1'; }]
  ];
  const SEL = JOBS.map(j => j[0].split(', ').map(s => s + ':not([data-lk])').join(', '));
  const ALL = SEL.join(', ');
  function dress(root) { if (!root.querySelector(ALL)) return; JOBS.forEach((j, i) => root.querySelectorAll(SEL[i]).forEach(e => { if (e.closest('.bt-printing')) return; try { j[1](e); } catch (err) { e.dataset.lk = '1'; } })); }
  function watch(root) { dress(root); new MutationObserver(m => { if (m.some(r => r.addedNodes.length)) dress(root); }).observe(root, { childList: true, subtree: true }); }
  watch(view); const more = document.getElementById('homeMore'); if (more) watch(more);

  /* ---------- the start screen: the building ---------- */
  const hq = document.getElementById('lkHq');
  if (hq) {
    const two = window.matchMedia('(max-width: 760px)'); const draw = () => { hq.innerHTML = A.hq(two.matches ? 2 : 3, NAMES); }; draw();
    if (two.addEventListener) two.addEventListener('change', draw);
  }
})();
