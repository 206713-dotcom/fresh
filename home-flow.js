// Fresh homepage: the moving parts of the studio-style layout.
// - "A bit about Fresh": the words fill in as the paragraph scrolls past, and its stickers land on their words
// - "Five things Fresh does": the line between the five words draws itself as you scroll
// Each one works only while it can be seen; reduced motion and low graphics mode get the finished picture.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('is-lite');
  let raf = 0, ready = false;
  function kick() { if (ready && !raf) raf = requestAnimationFrame(frame); }
  const seen = new Map();   // element -> visible
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => entries.forEach(e => { seen.set(e.target, e.isIntersecting); kick(); }), { rootMargin: '80px 0px' })
    : null;
  const watch = el => { seen.set(el, !io); if (io) io.observe(el); };
  const progress = (el, start = .85, end = .35) => {        // 0 when its top reaches `start` of the screen, 1 at `end`
    const r = el.getBoundingClientRect(), vh = innerHeight;
    return Math.min(1, Math.max(0, (vh * start - r.top) / (vh * (start - end) + r.height * .5)));
  };

  // ---------- words that fill in ----------
  const fills = [...document.querySelectorAll('[data-fill]')].map(el => {
    const stickers = [...el.querySelectorAll('.stk')];
    stickers.forEach(s => s.remove());
    const words = [];
    for (const node of [...el.childNodes]) {
      if (node.nodeType !== Node.TEXT_NODE) continue;
      const frag = document.createDocumentFragment();
      for (const part of node.textContent.split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) { frag.append(' '); continue; }
        const w = document.createElement('span');
        w.className = 'fill-w';
        w.textContent = part;
        words.push(w);
        frag.append(w);
      }
      node.replaceWith(frag);
    }
    // each sticker hangs off its word
    stickers.forEach(s => {
      const w = words[Math.min(words.length - 1, +s.dataset.at || 0)];
      w.classList.add('has-stk');
      w.append(s);
    });
    const item = { el, words, stickers, lit: -1 };
    watch(el);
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

  function frame() {
    raf = 0;

    for (const f of fills) {
      if (!seen.get(f.el)) continue;
      const n = Math.round(progress(f.el) * f.words.length);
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
