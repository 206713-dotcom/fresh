// Fresh homepage: the first screen flips between its pages (section.flip-p in .flip; data-flip is the page's name) with the
// arrow on each side, the dots, a swipe, or the arrow keys while an arrow or a dot has the focus. It goes round and round.
// A page with an id has an address (#squeeze, #notes), so Back and a reload return to it. Nothing flips by itself.
// Only transforms move, once per flip; reduced motion and low graphics mode change pages at once.
(() => {
  const deck = document.querySelector('.flip');
  if (!deck) return;
  const pages = [...deck.querySelectorAll('.flip-p')], prev = deck.querySelector('.flip-prev'), next = deck.querySelector('.flip-next'), dots = deck.querySelector('.flip-dots');
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), n = pages.length, name = i => pages[(i + n) % n].dataset.flip;
  let at = 0, moving = [];
  const marks = pages.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', p.dataset.flip);
    b.addEventListener('click', () => go(i, i > at ? 1 : -1));
    dots.append(b);
    return b;
  });
  const label = (b, i) => { b.setAttribute('aria-label', 'Flip to ' + name(i)); b.querySelector('span').textContent = name(i); };

  function settle() {
    moving.splice(0).forEach(a => a.cancel());
    document.body.classList.remove('is-flipping');
    document.querySelectorAll('.is-leaving').forEach(p => p.classList.remove('is-leaving'));
  }
  // dir: 1 comes in from the right, -1 from the left, 0 at once
  function go(i, dir) {
    i = (i + n) % n;
    if (i === at) return;
    settle();
    const from = pages[at], to = pages[i];
    at = i;
    from.classList.remove('is-on');
    from.inert = true;
    to.classList.add('is-on');
    to.inert = false;
    document.body.classList.toggle('is-flipped', i > 0);
    show();
    if (!dir) return;
    history.replaceState(history.state, '', to.id ? '#' + to.id : location.pathname + location.search);
    const still = calm.matches || document.documentElement.classList.contains('is-lite');
    if (scrollY > 120) scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
    if (still || !to.animate) return;
    const t = { duration: 520, easing: 'cubic-bezier(.3, .75, .2, 1)' };
    // the mascot on the cube has a layer of its own over the page (home-mascot.js): it goes with the main page
    const mascot = document.querySelector('.fresh-mascot-layer'), withIt = p => p === pages[0] && mascot ? [p, mascot] : [p];
    document.body.classList.add('is-flipping');
    withIt(from).forEach(p => { p.classList.add('is-leaving'); moving.push(p.animate({ transform: ['none', `translateX(${-100 * dir}%)`] }, t)); });
    withIt(to).forEach(p => moving.push(p.animate({ transform: [`translateX(${100 * dir}%)`, 'none'] }, t)));
    moving[moving.length - 1].onfinish = settle;
  }
  function show() {
    label(prev, at - 1);
    label(next, at + 1);
    marks.forEach((m, i) => i === at ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current'));
  }
  prev.addEventListener('click', () => go(at - 1, -1));
  next.addEventListener('click', () => go(at + 1, 1));
  deck.addEventListener('keydown', e => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!d || e.altKey || e.ctrlKey || e.metaKey || !e.target.closest('.flip-btn, .flip-dots')) return;
    e.preventDefault();
    go(at + d, d);
    if (e.target.closest('.flip-dots')) marks[at].focus();
  });

  // a swipe: one finger, mostly sideways, not from the screen's edge (that is the browser's Back) and not in the code box
  let start = null;
  deck.addEventListener('touchstart', e => {
    const t = e.touches[0];
    start = e.touches.length === 1 && t.clientX > 24 && t.clientX < innerWidth - 24 && !e.target.closest('input') ? [t.clientX, t.clientY] : null;
  }, { passive: true });
  deck.addEventListener('touchend', e => {
    if (!start) return;
    const t = e.changedTouches[0], x = t.clientX - start[0], y = t.clientY - start[1];
    start = null;
    if (Math.abs(x) > 50 && Math.abs(x) > 1.8 * Math.abs(y)) go(at + (x < 0 ? 1 : -1), x < 0 ? 1 : -1);
  }, { passive: true });
  deck.addEventListener('touchcancel', () => { start = null; }, { passive: true });

  const byAddress = () => { const i = pages.findIndex(p => p.id && '#' + p.id === location.hash); if (i > 0) go(i, 0); };
  addEventListener('hashchange', byAddress);
  show();
  byAddress();
})();
