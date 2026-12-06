// Fresh homepage opening: the Fresh cube tumbles along its line as the page scrolls, one quarter-turn at a time.
// From the homepage redesign by 206302-ship-it (huanghl0829-bit/fresh). Decorative only.
// The line runs below all the text. The cube rolls at a steady pace while its line is on screen, makes a whole number
// of full turns, and so ends with the logo upright. One frame at a time, only while the cube is catching up with the
// scroll; nothing moves with "reduce motion"; browsers without 3D get a flat cube.
(() => {
  const art = document.querySelector('[data-roll-art]');
  const lane = art?.querySelector('.roll-lane');
  const cube = art?.querySelector('.roll-cube');
  const inner = document.querySelector('.opening-inner');
  const header = document.querySelector('.site-header');
  if (!art || !lane || !cube || !header || !CSS.supports('transform-style', 'preserve-3d')) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const yaw = 20 * Math.PI / 180;
  let frame = 0;
  let needsMeasure = true;
  let steps = 0;
  let start = 0;
  let end = 0;
  let progress = null;

  function measure() {
    if (!motion.matches) {
      steps = 0;
      for (const name of ['--roll-x', '--roll-y', '--roll-angle']) art.style.removeProperty(name);
      return;
    }
    const size = parseFloat(getComputedStyle(cube).width);
    // Quarter-turns that fit on the line, rounded down to whole turns (4 each) so the logo ends upright
    const fit = Math.floor((lane.clientWidth - 40 - size * (Math.cos(yaw) + Math.sin(yaw))) / (size * Math.cos(yaw)));
    steps = Math.max(4, fit - (fit % 4));
    // Roll from when the line comes on screen until it nears the header, so the whole roll is seen
    const box = lane.getBoundingClientRect();
    const top = box.top + scrollY;
    start = Math.max(0, box.bottom + scrollY - innerHeight);
    end = Math.max(start + 320, top - header.getBoundingClientRect().height - 24);
  }

  function paint() {
    frame = 0;
    if (needsMeasure) {
      needsMeasure = false;
      measure();
    }
    if (!motion.matches || !steps) return;

    // Glide towards the scroll position instead of jumping with each wheel step
    const target = Math.min(1, Math.max(0, (scrollY - start) / (end - start)));
    progress = progress === null || Math.abs(target - progress) < .0005 ? target : progress + (target - progress) * .14;
    if (progress !== target) frame = requestAnimationFrame(paint);

    const turns = progress * steps;
    const turn = Math.min(steps - 1, Math.floor(turns));
    const angle = Math.min(1, turns - turn) * Math.PI / 2;
    // Tip over the leading bottom edge: the centre lifts, then settles one cube-width along
    art.style.setProperty('--roll-x', turn + (1 - Math.cos(angle) + Math.sin(angle)) / 2);
    art.style.setProperty('--roll-y', (Math.cos(angle) + Math.sin(angle) - 1) / 2);
    art.style.setProperty('--roll-angle', `${-(turn * 90 + angle * 180 / Math.PI)}deg`);
  }

  function schedule() {
    if (frame) return;
    if (!needsMeasure && (!motion.matches || (progress === 1 && scrollY >= end) || (progress === 0 && scrollY <= start))) return;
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
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(header);
    if (inner) observer.observe(inner);
  }
  document.fonts?.ready.then(scheduleMeasure);
  scheduleMeasure();
})();
