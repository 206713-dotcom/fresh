// Fresh homepage: how the page below the hero moves as you scroll (after two26.studio's flow).
// - big headings rise into view a word at a time, out of a mask
// - "A bit about Fresh" stays pinned while its words fill in, and its stickers land on their words
// - "Five things Fresh does": the line between the five words draws itself as you scroll
// - "That's every subject": the stickers pop on when it arrives
// - the questions arrive one after another, like a chat
// - the end of the page lifts away from the footer, which waits underneath
// (the subject cards rising out of a mask is CSS on home.js's own reveal)
// Everything is worked out only while it can be seen, in one frame per scroll; reduced motion and
// low graphics mode get the finished page, with nothing pinned.
(() => {
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('is-lite');
  if (!still) root.classList.add('fx-flow');
  // the footer waits under the page only when all of it fits on the screen
  const foot = document.querySelector('.fresh-home .site-footer');
  const curtain = () => root.classList.toggle('fx-curtain', !still && !!foot && innerWidth > 760 && foot.offsetHeight <= innerHeight);
  curtain();
  addEventListener('resize', curtain);
  if (document.fonts) document.fonts.ready.then(curtain);
  let raf = 0, ready = false;
  function kick() { if (ready && !raf) raf = requestAnimationFrame(frame); }
  const seen = new Map();
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(e => { seen.set(e.target, e.isIntersecting); kick(); }), { rootMargin: '80px 0px' })
    : null;
  const watch = el => { seen.set(el, !io); if (io) io.observe(el); };
  const clamp = v => Math.min(1, Math.max(0, v));
  const progress = (el, start = .85, end = .35) => {        // 0 when its top reaches `start` of the screen, 1 at `end`
    const r = el.getBoundingClientRect(), vh = innerHeight;
    return clamp((vh * start - r.top) / (vh * (start - end) + r.height * .5));
  };
  // a pinned section: 0 as it pins, 1 as it lets go
  const pinned = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); };

  // split the words of an element (and of the elements inside it, but not stickers) into spans
  function words(el, make) {
    const out = [];
    const walk = node => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === Node.ELEMENT_NODE) { if (!n.classList.contains('stk')) walk(n); continue; }
        if (n.nodeType !== Node.TEXT_NODE || !n.textContent.trim()) continue;
        const frag = document.createDocumentFragment();
        for (const part of n.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(' '); continue; }
          const w = make(part);
          out.push(w);
          frag.append(w);
        }
        n.replaceWith(frag);
      }
    };
    walk(el);
    return out;
  }

  // ---------- headings that rise ----------
  const rises = [...document.querySelectorAll('[data-rise]')];
  if (!still) {
    rises.forEach(h => {
      h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
      words(h, part => {
        const mask = document.createElement('span'), w = document.createElement('span');
        mask.className = 'rw';
        mask.setAttribute('aria-hidden', 'true');
        w.textContent = part;
        mask.append(w);
        return mask;
      }).forEach((m, i) => m.style.setProperty('--i', i));
    });
    // everything that just needs to know it has arrived
    const arrive = [...rises, ...document.querySelectorAll('[data-keep], .fx-faq-list')];
    if ('IntersectionObserver' in window) {
      const once = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); once.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
      arrive.forEach(el => once.observe(el));
    } else arrive.forEach(el => el.classList.add('in'));
  }

  // ---------- words that fill in (pinned when the section asks) ----------
  const fills = [...document.querySelectorAll('[data-fill]')].map(el => {
    const stickers = [...el.querySelectorAll('.stk')];
    stickers.forEach(s => s.remove());
    const ws = words(el, part => { const w = document.createElement('span'); w.className = 'fill-w'; w.textContent = part; return w; });
    stickers.forEach(s => {
      const w = ws[Math.min(ws.length - 1, +s.dataset.at || 0)];
      w.classList.add('has-stk');
      w.append(s);
    });
    const pin = el.closest('[data-pin]');
    const item = { el, pin, words: ws, stickers, lit: -1 };
    watch(pin || el);
    return item;
  });

  // ---------- the line through "Five things" ----------
  const how = document.querySelector('[data-how]');
  const howPaths = how ? [...how.querySelectorAll('.how-line path')] : [];
  const howItems = how ? [...how.querySelectorAll('.how-i')] : [];
  if (how) watch(how);

  if (still) {
    fills.forEach(f => { f.words.forEach(w => w.classList.add('on')); f.stickers.forEach(s => s.classList.add('on')); });
    howPaths.forEach(p => { p.style.strokeDashoffset = 0; });
    howItems.forEach(i => i.classList.add('on'));
    return;
  }
  howPaths.forEach(p => { p.style.strokeDasharray = '1 1'; p.style.strokeDashoffset = 1; });
  ready = true;
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);

  function frame() {
    raf = 0;
    for (const f of fills) {
      if (!seen.get(f.pin || f.el)) continue;
      // pinned: the words fill over the first 80% of the hold, so the full paragraph rests a moment before it goes
      const p = f.pin && f.pin.offsetHeight > innerHeight * 1.3
        ? clamp(pinned(f.pin) / .8) : progress(f.el);
      const n = Math.round(p * f.words.length);
      if (n === f.lit) continue;
      f.lit = n;
      f.words.forEach((w, i) => w.classList.toggle('on', i < n));
      f.stickers.forEach(s => s.classList.toggle('on', s.parentNode.classList.contains('on')));
    }
    if (how && seen.get(how)) {
      const p = progress(how, .9, .25);
      howPaths.forEach(path => { path.style.strokeDashoffset = (1 - p).toFixed(3); });
      howItems.forEach((it, i) => it.classList.toggle('on', p > i / howItems.length * .9 + .04));
    }
  }
  kick();
})();
