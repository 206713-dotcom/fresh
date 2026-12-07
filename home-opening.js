// Fresh homepage opening: a 3D Fresh logo cube that falls as the page scrolls.
// It starts level with the headline, falls in an arc beside the words while tumbling once, and lands on the edge of
// the subjects sheet with the logo upright. A dotted trail shows where it will fall. Near the mouse it turns a little
// to face it. The cube idea is from the homepage redesign by 206302-ship-it (huanghl0829-bit/fresh). Decorative only.
// Frames are drawn only while something is still moving; with "reduce motion" the cube just rests at the top.
(() => {
  const stage = document.querySelector('[data-roll-stage]');
  const cube = stage?.querySelector('.roll-cube');
  const body = stage?.querySelector('.roll-body');
  const shadow = stage?.querySelector('.roll-shadow');
  const opening = stage?.closest('.opening');
  const wrap = opening?.querySelector('.wrap');
  const title = opening?.querySelector('h1');
  const header = document.querySelector('.site-header');
  if (!stage || !cube || !body || !shadow || !wrap || !title || !header) return;
  const copy = [...opening.querySelectorAll('.opening-copy > *')];

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const compact = matchMedia('(max-width: 760px)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const PITCH = -16;   // the resting pose: seen a little from above and from the left
  const YAW = -28;
  const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
  const dots = Array.from({ length: 15 }, (_, i) => {
    const dot = document.createElement('i');
    dot.className = 'roll-dot';
    dot.style.setProperty('--q', ((i + 1) / 16).toFixed(3));
    stage.insertBefore(dot, shadow);
    return dot;
  });

  let size = 0;
  let from = [0, 0];      // top left of the cube at rest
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

  // Sideways at a steady pace, downwards faster and faster: a thrown object's arc.
  // It already has some downward speed at the start, so it never drifts up behind the header.
  const along = (q) => [from[0] + (to[0] - from[0]) * q, from[1] + (to[1] - from[1]) * (.55 * q + .45 * Math.pow(q, 2.4))];

  function measure() {
    const box = stage.getBoundingClientRect();
    size = cube.offsetWidth;
    stageLeft = box.left;
    stageTop = box.top + scrollY;
    // Where the words and buttons end (their content, not their full-width boxes)
    const range = document.createRange();
    let copyRight = 0;
    let copyBottom = 0;
    for (const element of copy) {
      range.selectNodeContents(element);
      const rect = range.getBoundingClientRect();
      if (!rect.height) continue;
      copyRight = Math.max(copyRight, rect.right - box.left);
      copyBottom = Math.max(copyBottom, rect.bottom - box.top);
    }
    const edge = wrap.getBoundingClientRect().right - box.left;
    const gap = Math.max(20, size * .3);
    const over = .25 * size;   // turned in 3D, the cube looks about a quarter wider than its box on each side
    // Standing on the top edge of the subjects sheet: its front corner dips just behind the sheet
    const floor = box.height - 1.11 * size;
    let fits = true;
    if (compact.matches) {
      // Phones: a short fall in the band below the words
      from = [edge - size - over, Math.min(floor, copyBottom + 22)];
      to = [Math.max(over + 8, from[0] - Math.min(1.7 * size, box.width * .4)), floor];
    } else {
      // Wider screens: top level with the headline, right edge on the page's right margin; it lands further left,
      // but never left of where the words end
      // and low enough for the mascot sitting on it, hat and all, to clear the header (home-mascot.js says how tall it is)
      const headerBottom = header.getBoundingClientRect().height;
      const rise = window.FreshRoll?.rise || 0;
      const top = Math.max(headerBottom + 28, title.getBoundingClientRect().top - box.top + over, rise ? headerBottom + 10 + rise * size : 0);
      from = [edge - size - over, Math.min(floor, top)];
      to = [Math.min(from[0], Math.max(copyRight + gap + over, from[0] - 2.1 * size)), floor];
      fits = from[0] - over >= copyRight + gap;
    }
    stage.classList.toggle('is-off', !fits);
    stage.classList.toggle('is-live', motion.matches);

    dots.forEach((dot, i) => {
      const [x, y] = along((i + 1) / 16);
      dot.style.left = `${(x + size / 2).toFixed(1)}px`;
      dot.style.top = `${(y + size / 2).toFixed(1)}px`;
    });
    shadow.style.transform = `translate3d(${(to[0] - .3 * size).toFixed(1)}px, ${(box.height - .2 * size).toFixed(1)}px, 0)`;
    // It lands when the subjects sheet has come about two fifths of the way up the screen
    end = Math.max(220, stageTop + box.height - innerHeight * .62);
    cube.classList.add('is-placed');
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
    // Glide towards the scroll position, and towards the mouse, instead of jumping
    progress = progress === null || Math.abs(target - progress) < .0005 ? target : progress + (target - progress) * .14;
    const aim = live ? tiltTo : [0, 0];
    let turning = false;
    tilt = tilt.map((value, i) => {
      if (Math.abs(aim[i] - value) < .05) return aim[i];
      turning = true;
      return value + (aim[i] - value) * .12;
    });
    if (progress !== target || turning) frame = requestAnimationFrame(paint);

    at = along(progress);
    cube.style.transform = `translate3d(${at[0].toFixed(2)}px, ${at[1].toFixed(2)}px, 0)`;
    // One full tumble about a slanted axis, eased at both ends, so it lands exactly as it started
    const spin = -360 * progress * progress * (3 - 2 * progress);
    body.style.transform = `rotate3d(.45, .2, 1, ${spin.toFixed(2)}deg) rotateX(${(PITCH + tilt[1]).toFixed(2)}deg) rotateY(${(YAW + tilt[0]).toFixed(2)}deg)`;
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
