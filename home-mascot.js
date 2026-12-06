// Fresh homepage: the Fresh mascot rides the falling logo cube (home-opening.js).
// At the top it sits on the cube. As the page scrolls the cube drops away under it, it hangs in the air for a beat
// with its arms up, then falls after the cube, flapping, and lands on top of it with a little squash.
// Scroll back up and it climbs back to its seat.
// The mascot is the Shop avatar (fresh-shop.js) in its starting look, pre-drawn in each pose
// (assets/home/mascot, made by scripts/render-mascot.py), so moving it costs one image transform per frame.
// It only moves when home-opening.js paints a frame, so it adds no animation loop of its own. Decorative only.
(() => {
  const R = window.FreshRoll = window.FreshRoll || {};
  const SIT = .015;     // it leaves its seat as soon as the cube starts to drop
  const HANG = .1;      // and hangs in the air until this point, then falls
  const LAND = .995;
  const POSES = ['sit', 'hang', 'fall1', 'fall2', 'stand'];
  const compact = matchMedia('(max-width: 760px)');
  let el = null;
  let pose = '';
  let wasLanded = true;
  let lastFa = 0;
  let placed = false;

  function make() {
    if (!R.stage) return false;
    el = document.createElement('div');
    el.className = 'roll-char';
    el.innerHTML = '<div class="roll-char-in">' + POSES.map((name) =>
      `<img class="roll-char-${name}" src="assets/home/mascot/${name}.webp?v=1" alt="" draggable="false" decoding="async">`).join('') + '</div>';
    R.stage.append(el);
    return true;
  }

  function setPose(next) {
    if (next === pose) return;
    if (pose) el.classList.remove('is-' + pose);
    el.classList.add('is-' + next);
    pose = next;
  }

  R.paint = (p, at, size, live) => {
    if (!el && !make()) return;
    // the pictures are the avatar's square box at 1.75 times the cube; one avatar unit is a 31st of it
    const fa = size * 1.75;
    const u = fa / 31;
    if (fa !== lastFa) { lastFa = fa; el.style.width = el.style.height = fa.toFixed(1) + 'px'; }
    // Until it falls it keeps its place on the screen (the page scrolls under it); then it drops faster and faster
    // until it is back on the cube's top face exactly when the cube lands
    const [x0, y0] = R.along(0);
    const [cx, cy] = R.along(p);
    const e = p <= HANG ? 0 : Math.pow((p - HANG) / (1 - HANG), 2.2);
    // Phones: the cube only drops a short way, so the mascot stays right above it, never beside or below it
    const x = compact.matches ? cx : x0 + (cx - x0) * e;
    const y = Math.min(cy, (y0 + p * (R.end || 0)) * (1 - e) + cy * e);
    // feet on the middle of the cube's top face: 13.4 units below the middle of the picture
    const left = x + size * .5 - fa / 2;
    const top = y + size * .05 - (fa / 2 + 13.4 * u);
    // a little wobble while it falls, none at rest or once it has landed
    const wob = p > HANG && p < LAND ? Math.sin(e * Math.PI) * 9 : 0;
    el.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) rotate(${wob.toFixed(2)}deg)`;
    const landed = p >= LAND;
    setPose(!live || p < SIT ? 'sit' : p < HANG ? 'hang' : landed ? 'stand' : 'fall');
    if (landed && !wasLanded) {
      el.classList.remove('is-land');
      void el.offsetWidth;
      el.classList.add('is-land');
    }
    if (!landed && wasLanded) el.classList.remove('is-land');
    wasLanded = landed;
    if (!placed) { placed = true; el.classList.add('is-placed'); }
  };
})();
