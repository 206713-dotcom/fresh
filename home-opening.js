// Fresh homepage opening: a 3D Fresh logo cube centered below the copy.
// On scroll it descends in place, turns forward once, then rests near the stage bottom before the Browse control.
// Near the mouse it turns a little to face it. Decorative only.
// Frames are drawn only while something is still moving; with "reduce motion" the cube stays centered.
(() => {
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
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const smooth = (q) => q * q * (3 - 2 * q);

  let size = 0;
  let from = [0, 0];      // top left of the cube at the center of its stage
  let to = [0, 0];        // and when it has landed
  let end = 1;            // scroll distance of the whole fall
  let stageLeft = 0;
  let stageTop = 0;       // from the top of the page
  let at = [0, 0];
  let progress = null;
  let tilt = [0, 0];
  let tiltTo = [0, 0];
  let frame = 0;
  let needsMeasure = true;

  // Hold the visual center in place and let the cube gather downward speed through the short fall.
  const along = (q) => [from[0], from[1] + (to[1] - from[1]) * (.75 * q + .25 * q * q)];

  function measure() {
    size = cube.offsetWidth;
    let reserve = 0;
    stage.classList.add('is-placed');
    if (compact.matches) {
      stage.style.height = `${size * 2.025}px`;
    } else {
      // Reserve the avatar's measured visible rise, plus a small allowance for its leap and a taller hat.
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
    // Let the cube finish its short descent within the first 55% of its physical travel.
    end = Math.max(12, .55 * (to[1] - from[1]));
    window.FreshRoll = Object.assign(window.FreshRoll || {}, { stage, along, size, end, left: stageLeft + scrollX, top: stageTop, remeasure: scheduleMeasure });
  }

  function paint() {
    frame = 0;
    if (needsMeasure) {
      needsMeasure = false;
      measure();
    }
    const live = motion.matches;
    const y = scrollY;   // read before anything below is moved, so the browser need not lay the page out again to answer
    const target = live ? clamp(y / end, 0, 1) : 0;
    // Reduced motion returns directly to the exact centered rest pose.
    if (!live) {
      progress = 0;
      tilt = [0, 0];
      tiltTo = [0, 0];
    } else {
      // Glide towards the scroll position and pointer tilt instead of jumping.
      progress = progress === null || Math.abs(target - progress) < .0005 ? target : progress + (target - progress) * .14;
    }
    const aim = live ? tiltTo : [0, 0];
    let turning = false;
    tilt = tilt.map((value, i) => {
      if (Math.abs(aim[i] - value) < .05) return aim[i];
      turning = true;
      return value + (aim[i] - value) * .12;
    });
    if (live && (progress !== target || turning)) frame = requestAnimationFrame(paint);

    at = along(progress);
    cube.style.transform = `translate3d(${at[0].toFixed(2)}px, ${at[1].toFixed(2)}px, 0)`;
    // A single end-over-end turn about screen X returns the cube to its logo-up resting pose.
    const spin = 360 * smooth(progress);
    body.style.transform = `rotateX(${(PITCH + tilt[1] - spin).toFixed(2)}deg) rotateY(${(YAW + tilt[0]).toFixed(2)}deg)`;
    stage.style.setProperty('--p', progress.toFixed(3));
    stage.classList.toggle('is-resting', live && progress === 0);
    window.FreshRoll?.paint?.(progress, at, size, live, tilt, y);
  }

  function schedule() {
    if (frame) return;
    if (!needsMeasure && (!motion.matches || (progress === 1 && scrollY >= end) || (progress === 0 && scrollY <= 0))) return;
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
