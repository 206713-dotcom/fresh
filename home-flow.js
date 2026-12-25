// Fresh homepage: how the page below the opening arrives as you scroll.
// - big headings rise into view a word at a time, out of a mask
// - the pictures in "More on Fresh" and the questions come up one after another (home-links.css, home-me.css)
// - the end of the page lifts away from the footer, which waits underneath
// (the subject tiles rising out of a mask is CSS on home.js's own reveal)
// Reduced motion and low graphics mode get the finished page.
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
  // split the words of an element (and of the elements inside it) into spans
  function words(el, make) {
    const out = [];
    const walk = node => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === Node.ELEMENT_NODE) { walk(n); continue; }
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
    const arrive = [...rises, ...document.querySelectorAll('.hub-grid li, .fx-faq-list')];
    if ('IntersectionObserver' in window) {
      const once = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); once.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
      arrive.forEach(el => once.observe(el));
    } else arrive.forEach(el => el.classList.add('in'));
  }
})();
