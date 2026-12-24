// Fresh homepage: the Fresh mascot on the logo cube (home-opening.js).
// At the top it sits on the cube. When the page is first scrolled the cube drops and spins under it: the mascot hops
// off in surprise and lands back on it. Back at the top it plays backwards. That is all it does: it stays in its own
// band between the headline and the Browse button, so it never covers anything, and nothing here runs while the page
// is simply being scrolled.
// The mascot is the Shop avatar (fresh-shop.js). In its starting look it is two pre-drawn pictures (assets/home/mascot,
// made by scripts/render-mascot.py), so each frame only moves one picture. A student who has dressed their avatar in
// the Shop sees their own avatar instead, drawn once and put in the same poses by home-mascot.css. At Christmas
// (home-festive.js) the starting look wears a Santa hat: two more pictures. Decorative only.
// In the opening film (home-film.js) it rides a few of the blocks instead: R.film says where, each frame.
(() => {
  const R = window.FreshRoll = window.FreshRoll || {};
  const FRAMES = ['sit', 't0'];
  const FA = 1.75;    // the mascot's picture is this many cube sides wide
  const FEET = .932;  // its feet, as a fraction of the picture's side (see scripts/render-mascot.py)
  const HOP = .5;     // how high it hops off the cube, in cube sides
  const ROOM = .2;    // how far above its seat it may rise: home-opening.js keeps .22 free above it
  const POP = R.film ? 1350 : 1050;   // it pops up this long after the page starts, once the cube is there
  const phone = matchMedia('(max-width: 760px)');
  // What counts as the student's own look (a pet or a backdrop alone does not change the character)
  const OWN = ['colour', 'face', 'outfit', 'hat', 'extra'];
  let el = null;
  let inner = null;
  let av = null;        // the student's own avatar, drawn live; null while the pre-drawn pictures show
  let santa = false;    // the pictures in a Santa hat
  let ownFace = '';
  let frame = '';
  let lastFa = 0;
  let p = 0;            // the progress of the move, from home-opening.js
  let live = false;
  let inAir = false;

  function make() {
    if (!R.stage) return false;
    el = document.createElement('div');
    el.className = 'fresh-mascot';
    el.setAttribute('aria-hidden', 'true');
    inner = document.createElement('div');
    inner.className = 'fm-in';
    el.append(inner);
    mount();
    // a layer the width of the screen that clips sideways, so the mascot can never make the page scroll sideways
    const layer = document.createElement('div');
    layer.className = 'fresh-mascot-layer';
    layer.append(el);
    (R.film ? R.stage : document.body).append(layer);
    addEventListener('fresh-film-off', () => document.body.append(layer), { once: true });
    inner.addEventListener('animationend', () => el.classList.remove('is-jolt'));
    // off screen it is not drawn and its animations stop: home-mascot.css
    if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => el.classList.toggle('is-away', !entry.isIntersecting)).observe(el);
    // It pops up out of the cube as the page opens (the cube drops in first)
    if (inner.animate && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      inner.animate([{ scale: '0', offset: 0 }, { scale: '1.1 .9', offset: .55 }, { scale: '.96 1.05', offset: .8 }, { scale: '1', offset: 1 }],
        { duration: 520, delay: Math.max(0, POP - performance.now()), easing: 'cubic-bezier(.3, .7, .4, 1)', fill: 'backwards' });
    }
    return true;
  }

  // Whose mascot it is: the student's own avatar once they have changed it in the Shop, the pictures otherwise
  const LEAF = -11.15;   // the top of the starting look (its leaf), in avatar units above the neck
  const POM = -17.4;     // and of its Santa hat (the bobble)
  function dress() {
    const shop = window.FreshShop;
    let worn = null;
    try { worn = shop && shop.read().equipped; } catch {}
    av = null;
    let top = LEAF;
    const own = worn && OWN.some((kind) => worn[kind] !== shop.start[kind]);
    // at Christmas the starting look wears a Santa hat; a student's own look is left as they dressed it
    santa = !own && document.documentElement.classList.contains('is-festive');
    if (santa) top = POM;
    if (own) {
      av = document.createElement('span');
      av.className = 'fm-av';
      // the character only: its pet and backdrop stay in the Shop
      shop.avatar(av, { ...worn, pet: shop.start.pet, frame: shop.start.frame });
      av.removeAttribute('role');
      av.removeAttribute('aria-label');
      ownFace = worn.face;
      for (const piece of av.querySelectorAll('.fa-hg > .fa-box')) {
        top = Math.min(top, parseFloat(piece.style.getPropertyValue('--y')) - parseFloat(piece.style.getPropertyValue('--h')) / 2);
      }
    }
    // How far the sitting mascot reaches above the cube's box, in cube sides, hat included. home-opening.js starts
    // the cube low enough for all of it to sit below the headline.
    // (The avatar's box is 31 units; its neck is 21.4 units down when it sits; 1.3 more for the top seen from above.)
    R.rise = FEET * FA - .05 - (21.4 + top - 1.3) * FA / 31;
    if (el) mount();
  }
  function mount() {
    el.classList.toggle('is-own', !!av);
    if (av) {
      if (lastFa) av.style.setProperty('--fa-size', lastFa.toFixed(1) + 'px');
      inner.replaceChildren(av);
      face();
    } else {
      inner.innerHTML = FRAMES.map((name) =>
        `<img class="fm-${name}" src="assets/home/mascot/${name}${santa ? '-santa' : ''}.webp?v=3" alt="" draggable="false" decoding="async">`).join('');
    }
  }
  dress();
  if (window.FreshShop) addEventListener(window.FreshShop.changeEvent, () => { dress(); R.remeasure?.(); });
  // Its own face while it sits; surprised in the air
  function face() {
    if (av) av.dataset.face = frame && frame !== 'sit' ? 'face-surprised' : ownFace;
  }
  function show(next) {
    if (next !== frame) { frame = next; el.dataset.f = next; face(); }
  }

  function draw() {
    // no mascot at all on phones (the owner's choice); the cube stays
    const off = !R.stage || R.stage.classList.contains('is-off') || phone.matches;
    el.hidden = off;
    if (off) return;
    const size = R.size;
    const fa = Math.round(size * FA);
    if (fa !== lastFa) {
      lastFa = fa;
      el.style.width = el.style.height = fa.toFixed(1) + 'px';
      if (av) av.style.setProperty('--fa-size', fa.toFixed(1) + 'px');
    }
    if (R.film) {
      const { x, y, scale, turn, air, still } = R.film;
      show(air ? 't0' : 'sit');
      if (inAir && !air) { el.classList.remove('is-jolt'); void el.offsetWidth; el.classList.add('is-jolt'); }
      inAir = air;
      el.style.transformOrigin = `50% ${FEET * 100}%`;
      el.style.transform = `translate3d(${(x - fa / 2).toFixed(1)}px, ${(y - FEET * fa).toFixed(1)}px, 0) rotate(${turn.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      return;
    }
    // the picture's top left when it sits on the cube, on the page: where the cube is now, and where it started
    const at = R.along(p);
    const x = R.left + at[0] + size * .5 - fa / 2;
    const seat = R.top + at[1] + size * .05 - FEET * fa;
    const ceiling = R.top + R.along(0)[1] + size * .05 - FEET * fa - ROOM * size;
    // The hop: one arc up off the cube and back down onto it, never higher than the room above its seat
    const arc = live ? Math.sin(Math.PI * p) : 0;
    const air = arc > .08;
    show(air ? 't0' : 'sit');
    el.classList.toggle('is-resting', live && p === 0);
    // a bump as it lands
    if (inAir && !air) { el.classList.remove('is-jolt'); void el.offsetWidth; el.classList.add('is-jolt'); }
    inAir = air;
    const y = Math.max(ceiling, seat - HOP * size * arc);
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(live ? 7 * Math.sin(2 * Math.PI * p) : 0).toFixed(2)}deg)`;
  }

  // home-opening.js calls this whenever it moves or measures the cube
  R.paint = (progress, at, size, isLive) => {
    p = progress;
    live = isLive;
    if (!el && !make()) return;
    draw();
  };
})();
