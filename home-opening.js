// Fresh homepage opening: a 3D Fresh logo cube centered below the copy, with the mascot sitting on it (home-mascot.js).
// When the page is first scrolled the cube drops a little and spins once on the spot, and the mascot hops off it and
// lands back on it. Back at the top it plays backwards. Near the mouse the cube turns a little to face it.
// It is one short timed move that the scroll only starts: scrolling itself does no work here, and the cube and the
// mascot stay in their own band between the headline and the Browse button, so they never cover anything.
// Frames are drawn only while something is still moving; with "reduce motion" the cube stays centered. Decorative only.
// This is the opening without the film. Where the film runs (home-film.js, .is-film on <html>) it draws the cube
// itself, and this file only starts if the film has to stop.
(function start() {
  if (document.documentElement.classList.contains('is-film')) return addEventListener('fresh-film-off', start, { once: true });
  const stage = document.querySelector('[data-roll-stage]');
  const cube = stage?.querySelector('.roll-cube');
  const body = stage?.querySelector('.roll-body');
  const shadow = stage?.querySelector('.roll-shadow');
  const opening = stage?.closest('.opening');
  if (!stage || !cube || !body || !shadow || !opening) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const compact = matchMedia('(max-width: 760px)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const PITCH = -16;   // the resting pose: seen a little from above and from the left
  const YAW = -28;
  const START = 24;    // the move starts once the page has been scrolled this far
  const TIME = 950;    // and lasts this long, in milliseconds
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const smooth = (q) => q * q * (3 - 2 * q);

  let size = 0;
  let from = [0, 0];      // top left of the cube at the center of its stage
  let to = [0, 0];        // and when it has dropped
  let stageLeft = 0;
  let stageTop = 0;       // from the top of the page
  let at = [0, 0];
  let progress = 0;       // 0 at rest at the top, 1 once the move is done
  let goal = 0;
  let last = 0;           // the time of the last frame, while the move is playing
  let tilt = [0, 0];
  let tiltTo = [0, 0];
  let frame = 0;
  let needsMeasure = true;

  // The cube drops in the first 60% of the move, so it is waiting when the mascot comes down
  const along = (q) => [from[0], from[1] + (to[1] - from[1]) * smooth(clamp(q / .6, 0, 1))];

  function measure() {
    size = cube.offsetWidth;
    let reserve = 0;
    stage.classList.add('is-placed');
    if (compact.matches) {
      stage.style.height = `${size * 2.025}px`;
    } else {
      // Reserve the avatar's measured visible rise, plus a small allowance for its hop and a taller hat.
      reserve = Math.max(1.3, (Number.isFinite(window.FreshRoll?.rise) ? window.FreshRoll.rise : 1.1) + .22);
      stage.style.height = `${(reserve + 1.55) * size}px`;
    }
    const box = stage.getBoundingClientRect();
    stageLeft = box.left;
    stageTop = box.top + scrollY;
    const floor = box.height - 1.15 * size;
    if (compact.matches) {
      // Phones keep the mascot offstage and give the centered cube a short drop.
      from = [(box.width - size) / 2, (box.height - size) / 2];
      to = [from[0], Math.max(from[1] + .4 * size, floor)];
    } else {
      // Keep the desktop cube centered beneath the copy and the personalized mascot above it.
      from = [(box.width - size) / 2, reserve * size];
      to = [from[0], floor];
    }
    shadow.style.transform = `translate3d(${(to[0] - .3 * size).toFixed(1)}px, ${(to[1] + 1.03 * size).toFixed(1)}px, 0)`;
    window.FreshRoll = Object.assign(window.FreshRoll || {}, { stage, along, size, left: stageLeft + scrollX, top: stageTop, remeasure: scheduleMeasure });
  }

  function paint(now) {
    frame = 0;
    if (needsMeasure) {
      needsMeasure = false;
      measure();
    }
    const live = motion.matches;
    goal = live && scrollY > START ? 1 : 0;
    if (!live) {
      // Reduced motion returns directly to the exact centered rest pose.
      progress = 0;
      tilt = [0, 0];
      tiltTo = [0, 0];
    } else if (progress !== goal) {
      // The move plays in real time, whatever the scroll does next
      const step = (last ? clamp(now - last, 0, 50) : 16) / TIME;
      progress = goal ? Math.min(1, progress + step) : Math.max(0, progress - step);
    }
    const aim = live ? tiltTo : [0, 0];
    let turning = false;
    tilt = tilt.map((value, i) => {
      if (Math.abs(aim[i] - value) < .05) return aim[i];
      turning = true;
      return value + (aim[i] - value) * .12;
    });
    last = live && progress !== goal ? now : 0;
    if (last || (live && turning)) frame = requestAnimationFrame(paint);

    at = along(progress);
    cube.style.transform = `translate3d(${at[0].toFixed(2)}px, ${at[1].toFixed(2)}px, 0)`;
    // One turn about its own upright axis, so its top stays up for the mascot to land on
    const spin = 360 * smooth(progress);
    body.style.transform = `rotateX(${(PITCH + tilt[1]).toFixed(2)}deg) rotateY(${(YAW + tilt[0] + spin).toFixed(2)}deg)`;
    shadow.style.opacity = (.3 + .7 * progress * progress).toFixed(3);
    stage.classList.toggle('is-resting', live && progress === 0);
    window.FreshRoll?.paint?.(progress, at, size, live);
  }

  // On scroll: nothing to do unless the page has just crossed the start line
  function schedule() {
    if (frame) return;
    if (!needsMeasure && (!motion.matches || (progress === goal && goal === (scrollY > START ? 1 : 0)))) return;
    frame = requestAnimationFrame(paint);
  }

  function scheduleMeasure() {
    needsMeasure = true;
    schedule();
  }

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', scheduleMeasure, { passive: true });
  addEventListener('pageshow', scheduleMeasure);
  motion.addEventListener?.('change', scheduleMeasure);
  compact.addEventListener?.('change', scheduleMeasure);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleMeasure).observe(opening);
  document.fonts?.ready.then(scheduleMeasure);

  // With a mouse, the cube turns a little towards the pointer
  if (mouse.matches) {
    const turnTo = (x, y) => {
      tiltTo = [x, y];
      if (!frame && motion.matches) frame = requestAnimationFrame(paint);
    };
    opening.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const dx = event.clientX - (stageLeft + at[0] + size / 2);
      const dy = event.clientY - (stageTop - scrollY + at[1] + size / 2);
      turnTo(clamp(dx / innerWidth * 44, -16, 16), clamp(-dy / innerHeight * 34, -12, 12));
    }, { passive: true });
    opening.addEventListener('pointerleave', () => turnTo(0, 0));
  }
  scheduleMeasure();
})();
