// Scroll the subject names along their fixed decorative ribbon.
(() => {
  const svg = document.querySelector('.subject-ribbon');
  const textPath = svg?.querySelector('textPath');
  if (!svg || !textPath) return;

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const baseOffset = Number.parseFloat(textPath.getAttribute('startOffset')) || 0;
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  let scale = 1;
  let maxScroll = 0;
  let frame = 0;
  let needsMeasure = true;
  let pendingOffset = null;
  let lastOffset = baseOffset;

  function measure() {
    const viewBoxHeight = svg.viewBox.baseVal.height || 440;
    scale = svg.getBoundingClientRect().height / viewBoxHeight || 1;
    maxScroll = innerHeight * .9;
    needsMeasure = false;
  }

  function offsetAt(scroll) {
    if (reduceMotion.matches) return baseOffset;
    const travel = clamp(scroll, 0, maxScroll) * .72;
    return baseOffset - travel / scale;
  }

  function paint() {
    frame = 0;
    if (needsMeasure) measure();
    const offset = Number(offsetAt(scrollY).toFixed(2));
    pendingOffset = null;
    if (offset === lastOffset) return;
    textPath.setAttribute('startOffset', offset.toFixed(2));
    lastOffset = offset;
  }

  function schedule() {
    const next = needsMeasure ? null : Number(offsetAt(scrollY).toFixed(2));
    if (!needsMeasure && next === (pendingOffset ?? lastOffset)) return;
    pendingOffset = next;
    if (!frame) frame = requestAnimationFrame(paint);
  }

  function scheduleMeasure() {
    needsMeasure = true;
    schedule();
  }

  measure();
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', scheduleMeasure, { passive: true });
  reduceMotion.addEventListener?.('change', schedule);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleMeasure).observe(svg);
  schedule();
})();
