// Fresh homepage: the Fresh mascot and the falling logo cube (home-opening.js).
// 1. At the top it sits on the cube.
// 2. As the page scrolls the cube drops away. The mascot jumps up in surprise, tumbles down past the cube, turning
//    round as it goes, and just manages to catch the cube's bottom edge, where it hangs from its stretched arms,
//    shaking and kicking.
// 3. Once the cube has scrolled out of sight it loses its grip and falls, and keeps falling down the screen while the
//    page goes by, until at the very bottom of the page it lands and lies there asleep.
// Scrolling back up plays it all backwards. The mascot is the Shop avatar (fresh-shop.js) in its starting look,
// pre-drawn in each pose (assets/home/mascot, made by scripts/render-mascot.py), so each frame only moves one
// picture. While it rides the cube it is placed on the page (so it scrolls exactly with the cube); while it falls
// it is pinned to the screen. Its only running loop is a short one while it drops after letting go. Decorative only.
(() => {
  const R = window.FreshRoll = window.FreshRoll || {};
  const FRAMES = ['sit', 't0', 't1', 't2', 't3', 't4', 'hangA', 'hangB', 'fallA', 'fallB', 'lie'];
  const SIT = .015;   // leaves its seat as soon as the cube starts to drop
  const CATCH = .96;  // catches the bottom edge just before the cube lands
  // Points on the pictures, as fractions of the picture's side (see scripts/render-mascot.py)
  const FEET = .932;              // feet, 9 avatar units below the stage, which is 4.4 units below the middle
  const HANDS = [.486, .30];      // where the hands hold on, in the hanging pictures
  const LIE_BOTTOM = .73;         // bottom of the sleeping picture once it is turned on its side
  // The cube's front bottom edge, from its top left corner, as fractions of its side (turned as in home-opening.css)
  const EDGE = [.34, 1.02];
  const header = document.querySelector('.site-header');
  let el = null;
  let frame = '';
  let mode = '';
  let fixed = null;
  let lastFa = 0;
  let p = 0;            // the cube's progress, from home-opening.js
  let live = false;
  let headerH = 64;
  let maxScroll = 1;
  // falling, pinned to the screen: top left of the picture
  let fallX = 0;
  let fallY = 0;
  let fallV = 0;
  let ticking = 0;
  let lastTime = 0;

  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const smooth = (t) => t * t * (3 - 2 * t);

  function make() {
    if (!R.stage) return false;
    el = document.createElement('div');
    el.className = 'fresh-mascot';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="fm-in">' + FRAMES.map((name) =>
      `<img class="fm-${name}" src="assets/home/mascot/${name}.webp?v=2" alt="" draggable="false" decoding="async">`).join('') +
      '</div><span class="fm-wind"><i></i><i></i><i></i></span>';
    document.body.append(el);
    measure();
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', () => { measure(); kick(); }, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(() => { measure(); kick(); }).observe(document.body);
    return true;
  }

  function measure() {
    headerH = header ? header.getBoundingClientRect().height : 64;
    maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  }

  function show(next) {
    if (next !== frame) { frame = next; el.dataset.f = next; }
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
  function place(x, y, rot, pinned) {
    if (pinned !== fixed) { fixed = pinned; el.classList.toggle('is-pinned', pinned); }
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
  }

  function draw() {
    if (!el) return;
    const off = !R.stage || R.stage.classList.contains('is-off');
    el.hidden = off;
    if (off) return;
    const size = R.size;
    const fa = size * 1.75;
    if (fa !== lastFa) { lastFa = fa; el.style.width = el.style.height = fa.toFixed(1) + 'px'; }
    const s = scrollY;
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
      place(sit[0], sit[1], 0, false);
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
      place(x, y, side * 14 * arc, false);
      return;
    }
    // Hanging on until the edge has gone up under the header
    const edgeOnScreen = cy + size * EDGE[1] - s;
    if (p < 1 || edgeOnScreen > headerH) {
      if (mode === 'fall' || mode === 'lie') stopFall();
      setMode('hang'); show('hangA');
      place(grip[0], grip[1], 0, false);
      return;
    }
    // Let go: from here it falls on the screen while the page scrolls by
    if (mode !== 'fall' && mode !== 'lie') {
      fallX = grip[0] - scrollX;
      fallY = grip[1] - s;
      fallV = 0;
      setMode('fall'); show('fallA');
    }
    run();
  }

  // Where it falls to on the screen: a third of the way down while the page scrolls past,
  // then, over the last screen and a bit of the page, down to the bottom, where it lies down
  function target() {
    const fa = lastFa;
    const cruise = innerHeight * .3;
    const floor = innerHeight - LIE_BOTTOM * fa - 10;
    const stretch = innerHeight * .9;
    const u = clamp((scrollY - (maxScroll - stretch)) / stretch, 0, 1);
    return [cruise + (floor - cruise) * smooth(u), u];
  }

  function step(now) {
    ticking = 0;
    if (mode !== 'fall' && mode !== 'lie') return;
    const dt = Math.min(.05, (now - (lastTime || now)) / 1000);
    lastTime = now;
    const [goal, u] = target();
    if (fallY < goal - .5) {
      // falling: gravity, so it speeds up
      fallV = Math.min(fallV + 2400 * dt, 1800);
      fallY = Math.min(goal, fallY + fallV * dt);
    } else if (fallY > goal + .5) {
      // the goal moved up (the page scrolled back up): glide there
      fallY += (goal - fallY) * (1 - Math.exp(-dt * 10));
      fallV = 0;
    }
    const landed = u > .985 && Math.abs(fallY - goal) < 1;
    if (Math.abs(fallY - goal) <= .5) { fallY = goal; fallV = 0; }
    setMode(landed ? 'lie' : 'fall');
    show(landed ? 'lie' : 'fallA');
    place(fallX, fallY, 0, true);
    if (fallY !== goal) run();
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
  R.paint = (progress, at, size, isLive) => {
    p = progress;
    live = isLive;
    if (!el && !make()) return;
    draw();
  };
})();
