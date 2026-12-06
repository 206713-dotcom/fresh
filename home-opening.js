// Fresh homepage opening: the Fresh cube tumbles along a line as the page scrolls, one quarter-turn at a time.
// From the homepage redesign by 206302-ship-it (huanghl0829-bit/fresh). Decorative only.
// One frame at a time, only while the cube is catching up with the scroll; nothing moves with "reduce motion";
// browsers without 3D get a flat cube.
(() => {
  const art = document.querySelector('[data-roll-art]');
  const lane = art?.querySelector('.roll-lane');
  const cube = art?.querySelector('.roll-cube');
  const inner = document.querySelector('.opening-inner');
  const header = document.querySelector('.site-header');
  const ground = art?.querySelector('.roll-ground');
  const copy = [...document.querySelectorAll('.opening h1, .opening .hero-lede, .opening .finder, .opening .home-points-area, .opening .browse-link')];
  if (!art || !lane || !cube || !header || !ground || !CSS.supports('transform-style', 'preserve-3d')) return;

  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const compact = matchMedia('(max-width: 760px)');
  const yaw = 20 * Math.PI / 180;
  const projectedSide = Math.cos(yaw);
  const projectedDepth = Math.sin(yaw);
  let frame = 0;
  let needsMeasure = true;
  let steps = 0;
  let travel = 0;
  let progress = null;

  function measure() {
    art.classList.toggle('is-rolling', motion.matches);
    if (!motion.matches) {
      steps = travel = 0;
      return;
    }
    const size = parseFloat(getComputedStyle(cube).width);
    const available = lane.clientWidth - 40;
    steps = Math.max(1, Math.floor((available - size * (projectedSide + projectedDepth)) / (size * projectedSide)));
    // On wide screens the lane overlaps unused space beside the copy and stays below the header.
    const rect = art.getBoundingClientRect();
    const end = compact.matches ? rect.top : rect.bottom - lane.getBoundingClientRect().height;
    const visibleScroll = Math.max(1, end + scrollY - header.getBoundingClientRect().height);
    travel = Math.max(1, Math.floor(Math.min(steps * 90, visibleScroll)));
  }

  function paint() {
    frame = 0;
    if (needsMeasure) {
      needsMeasure = false;
      measure();
    }
    // Hide the ground line wherever it would run through the words
    const line = ground.getBoundingClientRect();
    const headerBottom = header.getBoundingClientRect().bottom;
    let mask = 0;
    for (const element of copy) {
      const rect = element.getBoundingClientRect();
      if (line.top >= Math.max(rect.top, headerBottom) - 4 && line.top <= rect.bottom + 4 && rect.bottom > headerBottom) {
        mask = Math.max(mask, rect.right + 16 - line.left);
      }
    }
    const maskValue = `${Math.max(0, Math.ceil(mask))}px`;
    if (art.style.getPropertyValue('--ground-mask') !== maskValue) art.style.setProperty('--ground-mask', maskValue);
    if (!motion.matches || !travel) return;

    // Glide towards the scroll position instead of jumping with each wheel step,
    // and keep drawing frames only until the cube has caught up.
    const target = Math.min(1, Math.max(0, scrollY / travel));
    progress = progress === null || Math.abs(target - progress) < .0006 ? target : progress + (target - progress) * .16;
    if (progress !== target) frame = requestAnimationFrame(paint);
    // A gentle ease on wide screens, so the first turns start while the copy is still in view
    const turns = (compact.matches ? progress : Math.pow(progress, 1.5)) * steps;
    const turn = Math.min(steps - 1, Math.floor(turns));
    const angle = Math.min(1, turns - turn) * Math.PI / 2;
    const x = turn + (1 - Math.cos(angle) + Math.sin(angle)) / 2;
    const rise = (Math.cos(angle) + Math.sin(angle) - 1) / 2;
    art.style.setProperty('--roll-x', x);
    art.style.setProperty('--roll-y', rise);
    art.style.setProperty('--roll-angle', `${-((turn * 90) + angle * 180 / Math.PI)}deg`);
  }

  function schedule() {
    if (frame) return;
    if (!needsMeasure && (!motion.matches || (progress === 1 && scrollY >= travel) || (progress === 0 && scrollY <= 0))) return;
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
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(header);
    if (inner) observer.observe(inner);
  }
  document.fonts?.ready.then(scheduleMeasure);
  scheduleMeasure();
})();
