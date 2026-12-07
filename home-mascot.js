// Fresh homepage: the Fresh mascot and the falling logo cube (home-opening.js).
// 1. At the top it sits on the cube.
// 2. As the page scrolls the cube drops away. The mascot jumps up in surprise, tumbles down past the cube, turning
//    round as it goes, and just manages to catch the cube's bottom edge, where it hangs from its stretched arms,
//    shaking and kicking.
// 3. Once the cube has scrolled out of sight it loses its grip and falls down the page on its own, in real time,
//    whether or not the page is scrolling, until it lands at the very bottom of the page and lies there asleep.
// Scrolling back up plays it all backwards. The mascot is the Shop avatar (fresh-shop.js). In its starting look it is
// pre-drawn in each pose (assets/home/mascot, made by scripts/render-mascot.py), so each frame only moves one
// picture. A student who has dressed their avatar in the Shop sees their own avatar instead, drawn once and put in
// the same poses by home-mascot.css. It is placed on the page, so it scrolls exactly with the cube and the page.
// Its only running loop is the few seconds it takes to fall to the bottom. Decorative only.
(() => {
  const R = window.FreshRoll = window.FreshRoll || {};
  const FRAMES = ['sit', 't0', 't1', 't2', 't3', 't4', 'hangA', 'hangB', 'fallA', 'fallB', 'lie'];
  const FA = 1.75;    // the mascot's picture is this many cube sides wide
  const SIT = .015;   // leaves its seat as soon as the cube starts to drop
  const CATCH = .96;  // catches the bottom edge just before the cube lands
  // Points on the pictures, as fractions of the picture's side (see scripts/render-mascot.py)
  const FEET = .932;              // feet, 9 avatar units below the stage, which is 4.4 units below the middle
  const HANDS = [.486, .30];      // where the hands hold on, in the hanging pictures
  // The cube's front bottom edge, from its top left corner, as fractions of its side (turned as in home-opening.css)
  const EDGE = [.34, 1.02];
  const header = document.querySelector('.site-header');
  const footer = document.querySelector('.site-footer, body > footer, footer');
  const phone = matchMedia('(max-width: 760px)');
  // What counts as the student's own look (a pet or a backdrop alone does not change the character)
  const OWN = ['colour', 'face', 'outfit', 'hat', 'extra'];
  let el = null;
  let av = null;        // the student's own avatar, drawn live; null while the pre-drawn pictures show
  let ownFace = '';
  let frame = '';
  let mode = '';
  let lastFa = 0;
  let p = 0;            // the cube's progress, from home-opening.js
  let live = false;
  let headerH = 64;
  // falling down the page: top left of the picture, on the page
  let fallX = 0;
  let fallY = 0;
  let fallV = 0;
  let fallS = 1;        // its size while falling: small enough to fit in the right margin
  let ticking = 0;
  let lastTime = 0;

  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const smooth = (t) => t * t * (3 - 2 * t);

  function make() {
    if (!R.stage) return false;
    el = document.createElement('div');
    el.className = 'fresh-mascot';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="fm-in"></div><span class="fm-wind"><i></i><i></i><i></i></span>';
    mount();
    // a layer the width of the screen that clips sideways, so the mascot near the right edge never makes the page scroll sideways
    const layer = document.createElement('div');
    layer.className = 'fresh-mascot-layer';
    layer.append(el);
    document.body.append(layer);
    measure();
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', () => { measure(); kick(); }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); kick(); if (mode === 'lie') run(); }).observe(document.body);
    // off screen (asleep at the bottom of the page, mostly) it is not drawn and its animations stop: home-mascot.css
    if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => el.classList.toggle('is-away', !entry.isIntersecting)).observe(el);
    return true;
  }

  // Whose mascot it is: the student's own avatar once they have changed it in the Shop, the pictures otherwise
  const LEAF = -11.15;   // the top of the starting look (its leaf), in avatar units above the neck
  function dress() {
    const shop = window.FreshShop;
    let worn = null;
    try { worn = shop && shop.read().equipped; } catch {}
    av = null;
    let top = LEAF;
    if (worn && OWN.some((kind) => worn[kind] !== shop.start[kind])) {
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
    // the cube low enough for all of it to sit below the header, so the menu never runs across its head.
    // (The avatar's box is 31 units; its neck is 21.4 units down when it sits; 1.3 more for the top seen from above.)
    R.rise = FEET * FA - .05 - (21.4 + top - 1.3) * FA / 31;
    if (el) mount();
  }
  function mount() {
    el.classList.toggle('is-own', !!av);
    if (av) {
      if (lastFa) av.style.setProperty('--fa-size', lastFa.toFixed(1) + 'px');
      el.firstElementChild.replaceChildren(av);
      face();
    } else {
      el.firstElementChild.innerHTML = FRAMES.map((name) =>
        `<img class="fm-${name}" src="assets/home/mascot/${name}.webp?v=2" alt="" draggable="false" decoding="async">`).join('');
    }
  }
  dress();
  if (window.FreshShop) addEventListener(window.FreshShop.changeEvent, () => { dress(); R.remeasure?.(); kick(); });
  // Its own face while it sits; surprised as it falls; asleep at the bottom
  function face() {
    if (av) av.dataset.face = frame === 'lie' ? 'face-sleepy' : frame && frame !== 'sit' ? 'face-surprised' : ownFace;
  }

  // The right edge of the page's content (the subject cards), so the falling mascot can keep to the margin beside it
  const content = document.querySelector('#subjects .wrap, .directory .wrap, main .wrap');
  let contentRight = 0;
  let pageBottom = 0;   // the bottom of the footer, on the page
  function measure() {
    headerH = header ? header.getBoundingClientRect().height : 64;
    pageBottom = footer ? footer.getBoundingClientRect().bottom + scrollY : document.documentElement.scrollHeight;
    if (content) {
      const box = content.getBoundingClientRect();
      contentRight = box.right - (parseFloat(getComputedStyle(content).paddingRight) || 0);
    } else contentRight = innerWidth * .9;
  }

  function show(next) {
    if (next !== frame) { frame = next; el.dataset.f = next; face(); }
  }
  function setMode(next) {
    if (next === mode) return;
    const was = mode;
    el.classList.remove('is-' + mode);
    el.classList.add('is-' + next);
    mode = next;
    // a jolt when it catches the edge, and a bump when it lands at the bottom
    if ((next === 'hang' && was === 'turn') || next === 'lie') {
      el.classList.remove('is-jolt');
      void el.offsetWidth;
      el.classList.add('is-jolt');
    }
  }
  function place(x, y, rot, scale = 1) {
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)` + (scale !== 1 ? ` scale(${scale.toFixed(3)})` : '');
  }

  // `s` is how far the page is scrolled; home-opening.js passes the value it read before it moved the cube
  function draw(s = scrollY) {
    if (!el) return;
    // no mascot at all on phones (the owner's choice); the cube stays
    const off = !R.stage || R.stage.classList.contains('is-off') || phone.matches;
    if (off) stopFall();
    el.hidden = off;
    if (off) return;
    const size = R.size;
    const fa = size * FA;
    if (fa !== lastFa) {
      lastFa = fa;
      el.style.width = el.style.height = fa.toFixed(1) + 'px';
      if (av) av.style.setProperty('--fa-size', fa.toFixed(1) + 'px');
    }
    // the cube's top left corner, on the page
    const at = R.along(p);
    const cx = R.left + at[0];
    const cy = R.top + at[1];
    // the picture's top left when sitting on the cube, and when hanging from its front bottom edge
    const sit = [cx + size * .5 - fa / 2, cy + size * .05 - FEET * fa];
    const grip = [cx + size * EDGE[0] - HANDS[0] * fa, cy + size * EDGE[1] - HANDS[1] * fa];
    el.classList.toggle('is-resting', live && p === 0);

    if (!live || p < SIT) {
      setMode('sit'); show('sit');
      place(sit[0], sit[1], 0);
      return;
    }
    if (p < CATCH) {
      // In the air: one smooth curve from the seat to the edge. It first rises a little (the cube drops away
      // faster than it does), swings out to the side, away from the cube, and comes back in under it.
      const t = (p - SIT) / (CATCH - SIT);
      const e = smooth(t);
      const arc = Math.sin(Math.PI * t);
      const side = cx + size / 2 > innerWidth / 2 + scrollX ? -1 : 1;
      const x = sit[0] + (grip[0] - sit[0]) * e + side * 1.2 * size * arc;
      const y = sit[1] + (grip[1] - sit[1]) * e - .55 * size * arc;
      setMode('turn');
      show(t < .3 ? 't0' : 't' + clamp(Math.floor((t - .3) / .6 * 5), 0, 4));
      place(x, y, side * 14 * arc);
      return;
    }
    // Hanging on until the edge has gone up under the header. Once it has let go it stays fallen
    // until the page is scrolled back up far enough for the cube to fly back up.
    const edgeOnScreen = cy + size * EDGE[1] - s;
    const gone = mode === 'fall' || mode === 'lie';
    if (gone && p >= CATCH) { run(); return; }
    if (p < 1 || edgeOnScreen > headerH) {
      if (gone) stopFall();
      setMode('hang'); show('hangA');
      place(grip[0], grip[1], 0);
      return;
    }
    // Let go. From here it falls down the page on its own, in real time, whether or not the page scrolls:
    // stop scrolling and it drops out of sight below the screen, all the way to the bottom of the page.
    fallX = grip[0];
    fallY = grip[1];
    fallV = -560;        // it is flung up and out to the right as its hands slip off
    fallS = 1;
    lastTime = 0;
    setMode('fall'); show('fallA');
    run();
  }

  // The bottom of the page, where it ends up lying asleep. Measured from the footer, not the page's height, which the
  // mascot itself would add to; its box stops at the bottom of the page, so it never makes the page longer.
  // (measure() reads it once per change of the page's size: read every frame of the fall, it made the browser lay the
  // whole page out again each time.)
  function floor() {
    // the picture shrinks about a point 60% of the way down it, so its scaled box ends exactly at the bottom
    return pageBottom - (.6 + .4 * fallS) * lastFa;
  }

  function step(now) {
    ticking = 0;
    if (mode !== 'fall' && mode !== 'lie') return;
    const dt = Math.min(.05, (now - (lastTime || now)) / 1000);
    lastTime = now;
    const goal = floor();
    // Out to the right edge of the screen, beside the subject cards, shrinking to fit the margin there
    // (on narrow screens part of it hangs off the edge rather than covering the cards)
    const fa = lastFa;
    const margin = Math.max(0, innerWidth - contentRight);
    const scaleTo = clamp((margin - 10) / (.6 * fa), .42, 1);
    fallS += (scaleTo - fallS) * (1 - Math.exp(-dt * 6));
    const half = .3 * fa * fallS;                       // half the width of the picture's drawing, at this size
    const over = Math.max(0, 2 * half - (margin - 10));  // how much will not fit in the margin
    // asleep at the bottom it lies wider, and nothing is beside it, so it lies fully in view
    const centreTo = (mode === 'lie' || fallY >= goal) ? innerWidth + scrollX - 12 - .45 * fa * fallS : innerWidth + scrollX - 6 - half + over;
    const xTo = centreTo - fa / 2;
    fallX += (xTo - fallX) * (1 - Math.exp(-dt * 4.5));
    if (fallY < goal) {
      // gravity, up to a top speed, so the fall down a long page takes a few seconds
      fallV = Math.min(fallV + 1800 * dt, 1500);
      fallY = Math.min(goal, fallY + fallV * dt);
      setMode('fall'); show('fallA');
    } else {
      // landed (or the page got shorter): lie on the bottom
      fallY = goal;
      fallV = 0;
      setMode('lie'); show('lie');
    }
    place(fallX, fallY, 0, fallS);
    if (mode === 'fall' || Math.abs(fallX - xTo) > .5 || Math.abs(fallS - scaleTo) > .002) run();
    else lastTime = 0;
  }
  function run() {
    if (!ticking) ticking = requestAnimationFrame(step);
  }
  function stopFall() {
    if (ticking) cancelAnimationFrame(ticking);
    ticking = 0;
    lastTime = 0;
  }

  let queued = 0;
  function kick() {
    if (!queued) queued = requestAnimationFrame(() => { queued = 0; draw(); });
  }

  // home-opening.js calls this whenever it moves the cube
  R.paint = (progress, at, size, isLive, tilt, y) => {
    p = progress;
    live = isLive;
    if (!el && !make()) return;
    // this draws it, so a draw queued for the same frame by the scroll is not needed
    if (queued) { cancelAnimationFrame(queued); queued = 0; }
    draw(y);
  };
})();
