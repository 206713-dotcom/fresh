// Fresh homepage: "Make Fresh yours".
// A short first-visit setup (year, level, subjects), then a four-stop tour of the page.
// The answers shape the homepage: a "Your subjects" row above the directory, and the
// student's subjects first in it. Saved only in this browser (localStorage `fresh-me`);
// nothing is sent anywhere. Skip is always there, and Edit or the footer link opens it again.
// While the setup or tour is open it is an aria-modal dialog, so Freshly's hello waits.
(() => {
  const grid = document.querySelector('.fresh-home .grid');
  const mine = document.querySelector('[data-me]');
  if (!grid || !mine) return;

  const KEY = 'fresh-me';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } };
  const save = me => { try { localStorage.setItem(KEY, JSON.stringify(me)); } catch {} };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const txt = n => (n ? n.textContent.replace(/\s+/g, ' ').trim() : '');
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    el.append(...kids.flat().filter(k => k != null && k !== false));
    return el;
  };

  // ---------- the subjects, read from the directory cards ----------
  const cards = [...grid.querySelectorAll('.card')];
  const SUBJECTS = cards.map((card, order) => {
    const name = txt(card.querySelector('h3'));
    return {
      id: name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name, order, card,
      code: txt(card.querySelector('.code')),
      symbol: txt(card.querySelector('.symbol')),
      href: card.querySelector('a')?.getAttribute('href') || '#subjects',
      group: card.dataset.group || '',
      blurb: txt(card.querySelector('p')),
    };
  });
  const byId = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));

  // Which subjects have material at each level (the rest are listed after them)
  const LEVELS = [
    ['ks3', 'KS3', 'Years 7 to 9'],
    ['igcse', 'IGCSE / GCSE', 'Years 10 and 11'],
    ['alevel', 'AS & A Level', 'Years 12 and 13'],
    ['other', 'Something else', 'SAT, IELTS, coding or just exploring'],
  ];
  const COVERS = {
    ks3: ['chemistry', 'physics', 'sociology', 'chinese', 'python', 'computer-science', 'mathematics'],
    alevel: ['mathematics', 'chemistry', 'physics', 'sociology', 'sat', 'ielts', 'python'],
    other: ['sat', 'ielts', 'python', 'computer-science'],
  };
  const covers = (level, s) => level === 'igcse' ? /\d{4}/.test(s.code) : (COVERS[level] || []).includes(s.id);
  const levelName = id => (LEVELS.find(l => l[0] === id) || [])[1] || '';
  const suggestLevel = year => (year <= 9 ? 'ks3' : year <= 11 ? 'igcse' : 'alevel');

  // the student's subjects: theirs from here, or the ones they chose in the Planner until they pick here
  // (FreshProgress.mine, fresh-progress.js, which the Dashboard reads too, so all three show the same subjects)
  const chosen = me => (me && Array.isArray(me.subjects) && me.subjects.length ? [...me.subjects]
    : window.FreshProgress ? window.FreshProgress.mine().filter(id => byId[id]) : []);

  // ---------- "Your subjects" row and the directory order ----------
  function greeting() {
    const hr = new Date().getHours();
    return hr < 5 ? 'Up late' : hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  }
  function render() {
    const me = load();
    const picked = chosen(me).map(id => byId[id]).filter(Boolean);
    // directory: the student's subjects first, marked, in the order the cards were written
    const pickedIds = new Set(picked.map(s => s.id));
    const order = [...SUBJECTS].sort((a, b) => (pickedIds.has(b.id) - pickedIds.has(a.id)) || a.order - b.order);
    order.forEach(s => {
      s.card.classList.toggle('is-mine', pickedIds.has(s.id));
      grid.append(s.card);
    });

    mine.replaceChildren();
    mine.hidden = false;
    document.dispatchEvent(new CustomEvent('fresh-me', { detail: { picked: picked.map(s => s.id), me } }));
    if (!picked.length) {
      mine.append(h('div', { class: 'me-setup' },
        h('div', { class: 'me-setup-copy' },
          h('p', { class: 'me-kicker' }, me && me.done ? 'No subjects picked yet' : 'New here?'),
          h('h2', { class: 'me-title' }, 'Make Fresh yours'),
          h('p', { class: 'me-lede' }, 'Tell us your year and the subjects you take, and they go at the top of this page. Takes 30 seconds, and stays on this device.')),
        h('div', { class: 'me-actions' },
          h('button', { type: 'button', class: 'me-btn me-btn-main', onclick: () => open(me && me.done ? 3 : 1) }, me && me.done ? 'Pick your subjects' : 'Set up Fresh'),
          h('button', { type: 'button', class: 'me-btn me-btn-quiet', onclick: () => tour() }, 'Show me around'))));
      return;
    }
    const meta = [me?.year ? `Year ${me.year}` : '', levelName(me?.level)].filter(Boolean).join(' · ');
    mine.append(
      h('div', { class: 'me-head' },
        h('div', {},
          h('p', { class: 'me-kicker' }, `${greeting()}${meta ? ' · ' + meta : ''}`),
          h('h2', { class: 'me-title' }, 'Your subjects')),
        h('div', { class: 'me-actions' },
          h('a', { class: 'me-btn me-btn-quiet', href: 'dashboard.html' }, 'Your dashboard'),
          h('button', { type: 'button', class: 'me-btn me-btn-quiet', onclick: () => open(1) }, 'Edit'))),
      h('ul', { class: 'me-list' }, picked.map(s =>
        h('li', { class: 'me-tile', 'data-group': s.group, 'data-id': s.id },
          h('a', { href: s.href },
            h('span', { class: 'me-sym', 'aria-hidden': 'true' }, s.symbol),
            h('span', { class: 'me-name' }, h('b', {}, s.name), h('small', {}, s.code)),
            h('span', { class: 'me-go', 'aria-hidden': 'true' }, '→'))))));
  }

  // ---------- the setup dialog ----------
  let dialog = null, step = 0, draft = null, lastFocus = null;
  const STEPS = 5; // 0 welcome, 1 year, 2 level, 3 subjects, 4 done

  function open(at = 0) {
    if (dialog) return;
    const me = load() || {};
    draft = { year: me.year || null, level: me.level || null, subjects: chosen(me) };
    lastFocus = document.activeElement;
    dialog = h('div', { class: 'me-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'me-q' });
    dialog.addEventListener('keydown', onKey);
    dialog.addEventListener('click', e => { if (e.target === dialog) close(true); });
    document.body.append(dialog);
    document.documentElement.classList.add('me-lock');
    show(at);
    requestAnimationFrame(() => dialog && dialog.classList.add('is-in'));
  }
  function close(skipped) {
    if (!dialog) return;
    const me = load();
    if (skipped && !me) save({ v: 1, skipped: true, at: Date.now() });
    dialog.remove();
    dialog = null;
    document.documentElement.classList.remove('me-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); close(true); return; }
    if (e.key !== 'Tab') return;
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], input')];
    if (!focusable.length) return;
    const first = focusable[0], last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function finish() {
    const old = load() || {};
    save({ v: 1, done: true, year: draft.year, level: draft.level, subjects: draft.subjects, toured: !!old.toured, at: Date.now() });
    render();
  }

  function show(n) {
    step = n;
    const body = h('div', { class: 'me-card' });
    const dots = h('ol', { class: 'me-dots', 'aria-hidden': 'true' },
      [1, 2, 3].map(i => h('li', { class: i < n ? 'is-done' : i === n ? 'is-now' : '' })));
    const top = h('div', { class: 'me-top' },
      n > 0 && n < 4 ? dots : h('span'),
      n === 0 ? null : h('button', { type: 'button', class: 'me-x', 'aria-label': 'Close and skip for now', onclick: () => close(true) }, n === 4 ? 'Close' : 'Skip'));
    body.append(top);

    if (n === 0) {
      body.append(
        h('img', { class: 'me-logo', src: 'fresh.svg', width: 48, height: 48, alt: '' }),
        h('h2', { id: 'me-q', class: 'me-q' }, 'Welcome to Fresh'),
        h('p', { class: 'me-sub' }, 'Revision sites for every subject at GIS, made by students. Answer three quick questions and Fresh puts your subjects first.'),
        h('p', { class: 'me-note' }, 'Your answers stay in this browser. No account, nothing sent.'),
        h('div', { class: 'me-foot' },
          h('button', { type: 'button', class: 'me-btn me-btn-quiet', onclick: () => close(true) }, 'Not now'),
          h('button', { type: 'button', class: 'me-btn me-btn-main', onclick: () => show(1) }, 'Get started')));
    }

    if (n === 1) {
      const years = h('div', { class: 'me-opts me-years', role: 'radiogroup', 'aria-labelledby': 'me-q' },
        [7, 8, 9, 10, 11, 12, 13].map(y => h('button', {
          type: 'button', role: 'radio', class: 'me-opt', 'aria-checked': String(draft.year === y),
          onclick: () => {
            draft.year = y;
            if (!draft.level || draft.levelAuto) { draft.level = suggestLevel(y); draft.levelAuto = true; }
            show(2);
          },
        }, h('b', {}, `Year ${y}`))));
      body.append(
        h('h2', { id: 'me-q', class: 'me-q' }, 'Which year are you in?'),
        h('p', { class: 'me-sub' }, 'So we can suggest the right level.'),
        years,
        h('div', { class: 'me-foot' },
          h('button', { type: 'button', class: 'me-btn me-btn-quiet', onclick: () => { draft.year = null; show(2); } }, 'Rather not say'),
          h('span')));
    }

    if (n === 2) {
      const opts = h('div', { class: 'me-opts me-levels', role: 'radiogroup', 'aria-labelledby': 'me-q' },
        LEVELS.map(([id, name, note]) => h('button', {
          type: 'button', role: 'radio', class: 'me-opt', 'aria-checked': String(draft.level === id),
          onclick: () => { draft.level = id; draft.levelAuto = false; show(3); },
        }, h('b', {}, name), h('small', {}, note))));
      body.append(
        h('h2', { id: 'me-q', class: 'me-q' }, 'What are you studying for?'),
        h('p', { class: 'me-sub' }, draft.year ? `We've picked the usual one for Year ${draft.year}. Change it if it's different for you.` : 'Pick the one that fits best.'),
        opts,
        h('div', { class: 'me-foot' },
          h('button', { type: 'button', class: 'me-btn me-btn-quiet', onclick: () => show(1) }, '← Back'),
          h('button', { type: 'button', class: 'me-btn me-btn-main', disabled: !draft.level, onclick: () => show(3) }, 'Next')));
    }

    if (n === 3) {
      const level = draft.level || 'igcse';
      const fits = SUBJECTS.filter(s => covers(level, s));
      const rest = SUBJECTS.filter(s => !covers(level, s));
      const chosen = new Set(draft.subjects);
      const count = h('span', { class: 'me-count', 'aria-live': 'polite' });
      const next = h('button', { type: 'button', class: 'me-btn me-btn-main', onclick: () => { draft.subjects = SUBJECTS.filter(s => chosen.has(s.id)).map(s => s.id); finish(); show(4); } });
      const sync = () => {
        count.textContent = chosen.size ? `${chosen.size} picked` : 'Pick as many as you like';
        next.textContent = chosen.size ? 'Done' : 'Skip this';
      };
      const chip = s => h('button', {
        type: 'button', class: 'me-chip', 'data-group': s.group, 'aria-pressed': String(chosen.has(s.id)),
        onclick: e => {
          const b = e.currentTarget;
          chosen.has(s.id) ? chosen.delete(s.id) : chosen.add(s.id);
          b.setAttribute('aria-pressed', String(chosen.has(s.id)));
          sync();
        },
      }, h('span', { class: 'me-chip-sym', 'aria-hidden': 'true' }, s.symbol), s.name, h('span', { class: 'me-tick', 'aria-hidden': 'true' }, '✓'));
      sync();
      body.append(
        h('h2', { id: 'me-q', class: 'me-q' }, level === 'igcse' ? 'Which IGCSE subjects do you take?' : 'Which subjects do you take?'),
        h('p', { class: 'me-sub' }, 'Tap every one that applies. You can change this any time.'),
        h('div', { class: 'me-pick' },
          fits.length ? h('p', { class: 'me-group' }, `For ${levelName(level)}`) : null,
          h('div', { class: 'me-chips' }, fits.map(chip)),
          rest.length ? h('p', { class: 'me-group' }, fits.length ? 'Also on Fresh' : 'All subjects') : null,
          h('div', { class: 'me-chips' }, rest.map(chip))),
        h('div', { class: 'me-foot' },
          h('button', { type: 'button', class: 'me-btn me-btn-quiet', onclick: () => { draft.subjects = [...chosen]; show(2); } }, '← Back'),
          count, next));
    }

    if (n === 4) {
      const picked = draft.subjects.map(id => byId[id]).filter(Boolean);
      body.append(
        h('div', { class: 'me-done-mark', 'aria-hidden': 'true' }, '✓'),
        h('h2', { id: 'me-q', class: 'me-q' }, "You're all set"),
        h('p', { class: 'me-sub' }, picked.length
          ? `${picked.map(s => s.name).join(', ')} ${picked.length === 1 ? 'is' : 'are'} now at the top of the homepage.`
          : 'You can pick your subjects later from the top of the homepage.'),
        h('div', { class: 'me-foot' },
          h('button', { type: 'button', class: 'me-btn me-btn-quiet', onclick: () => { close(); mine.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); } }, 'Start revising'),
          h('button', { type: 'button', class: 'me-btn me-btn-main', onclick: () => { close(); tour(); } }, 'Show me around')));
    }

    dialog.replaceChildren(body);
    const focusTarget = body.querySelector('[aria-checked="true"]') || body.querySelector('.me-btn-main:not([disabled])') || body.querySelector('.me-opt') || body.querySelector('button');
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  }

  // ---------- the tour: four stops on the real page ----------
  function freshlyButton() {
    for (const el of document.body.children) {
      const b = el.shadowRoot && el.shadowRoot.querySelector('.fy-launch');
      if (b) return b;
    }
    return null;
  }
  const visible = el => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  };
  const STOPS = [
    { find: () => mine, title: 'Your subjects', text: 'Your subjects sit here, one tap from each study site. Edit changes them. Every subject is listed below too.' },
    { find: () => document.querySelector('.site-header .nav-planner'), fixed: true, title: 'Planner', text: 'Set your exam dates and Fresh builds a revision timetable that ticks itself off as you study.' },
    { find: () => [document.querySelector('.home-points'), document.querySelector('.site-header .nav-points')].find(visible), title: 'GIS Points', text: 'Earn points as you revise, and spend them in the Shop on avatars, pets and themes.' },
    { find: freshlyButton, fixed: true, title: 'Ask Freshly', text: 'Lost? Ask Freshly where anything is on Fresh. That’s it. Good luck!' },
  ];

  let tourEl = null;
  function tour() {
    if (tourEl || dialog) return;
    lastFocus = document.activeElement;
    const hole = h('div', { class: 'me-hole', 'aria-hidden': 'true' });
    const tip = h('div', { class: 'me-tip' });
    tourEl = h('div', { class: 'me-tour', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'me-tip-t' }, hole, tip);
    tourEl.addEventListener('keydown', e => {
      if (e.key === 'Escape') endTour();
      if (e.key === 'ArrowRight') tip.querySelector('.me-btn-main')?.click();
    });
    document.body.append(tourEl);
    document.documentElement.classList.add('me-touring');
    const stops = STOPS;
    let at = -1;
    const place = () => {
      const stop = stops[at];
      const el = stop && stop.find();
      if (!visible(el)) return false;
      const r = el.getBoundingClientRect();
      const pad = 8;
      Object.assign(hole.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + pad * 2}px`, height: `${r.height + pad * 2}px` });
      const vw = innerWidth, vh = innerHeight, tw = Math.min(340, vw - 32);
      tip.style.width = `${tw}px`;
      const th = tip.offsetHeight || 170;
      let top = r.bottom + pad + 12;
      if (top + th > vh - 12) top = r.top - pad - 12 - th;
      if (top < 12) top = vh - th - 12;   // a tall target: the tip sits at the bottom of the screen
      const left = Math.min(vw - tw - 16, Math.max(16, r.left + r.width / 2 - tw / 2));
      Object.assign(tip.style, { left: `${left}px`, top: `${top}px` });
      return true;
    };
    const go = i => {
      at = i;
      while (at < stops.length && !visible(stops[at].find())) at++;
      if (at >= stops.length) return endTour();
      const stop = stops[at];
      const el = stop.find();
      const last = !stops.slice(at + 1).some(s => visible(s.find()));
      tip.replaceChildren(
        h('p', { class: 'me-tip-n' }, `${at + 1} of ${stops.length}`),
        h('h3', { id: 'me-tip-t', class: 'me-tip-t' }, stop.title),
        h('p', { class: 'me-tip-p' }, stop.text),
        h('div', { class: 'me-foot' },
          h('button', { type: 'button', class: 'me-btn me-btn-quiet', onclick: endTour }, last ? 'Close' : 'Skip tour'),
          h('button', { type: 'button', class: 'me-btn me-btn-main', onclick: () => (last ? endTour() : go(at + 1)) }, last ? 'Finish' : 'Next')));
      if (!stop.fixed) {
        const r = el.getBoundingClientRect();
        if (r.top < 80 || r.bottom > innerHeight - 200) scrollTo({ top: scrollY + r.top - 110, behavior: 'auto' });
      }
      place();
      tip.querySelector('.me-btn-main').focus({ preventScroll: true });
    };
    tourEl._place = place;
    addEventListener('resize', place);
    addEventListener('scroll', place, { passive: true });
    tourEl._off = () => { removeEventListener('resize', place); removeEventListener('scroll', place); };
    go(0);
  }
  function endTour() {
    if (!tourEl) return;
    tourEl._off();
    tourEl.remove();
    tourEl = null;
    document.documentElement.classList.remove('me-touring');
    const me = load();
    if (me) { me.toured = true; save(me); }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  // ---------- start ----------
  render();
  document.addEventListener('click', e => {
    const t = e.target.closest && e.target.closest('[data-me-open]');
    if (!t) return;
    e.preventDefault();
    open(load() && load().done ? 1 : 0);
  });
  window.FreshMe = { open, tour, get: load };
  // First visit: open the welcome once the page has settled (not over a link to a section or search)
  const wantsSetup = /[?&]setup\b|#setup$/.test(location.search + location.hash);
  if (wantsSetup || (!load() && !location.hash)) setTimeout(() => open(0), wantsSetup ? 0 : 900);
})();
