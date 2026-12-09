const passages = [
  '#source', '#lab-text', '#mcq-passage', '#technique-passage', '#notebook-question-source',
  '[data-workshop-source]', '[data-paper-sources] .paper-text', '#timed-passage', '#poem-text',
  '#quote-line', '.set-text-transcript div', '.sw-source-column > .sw-source'
].join(',');
const namespace = 'http://www.w3.org/2000/svg';
const session = new Map();
const mounted = new Map();
let serial = 0;

function fingerprint(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return text.length + '-' + (hash >>> 0).toString(36);
}

function storageKey(text) {
  const subject = document.body.dataset.subject === 'literature' || location.pathname.includes('/english-study-desk/') ? 'literature' : 'language';
  return 'fresh-workspace:' + subject + ':ink:' + fingerprint(text);
}

function button(title, handler) {
  const control = document.createElement('button');
  control.type = 'button';
  control.textContent = title;
  control.addEventListener('click', handler);
  return control;
}

function distance(point, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / length)) : 0;
  return Math.hypot(point[0] - a[0] - dx * t, point[1] - a[1] - dy * t);
}

function mount(source) {
  const reader = document.createElement('div');
  reader.className = 'fresh-ink';
  const viewport = document.createElement('div');
  viewport.className = 'fresh-ink-viewport';
  viewport.id = 'fresh-ink-passage-' + (++serial);
  viewport.setAttribute('role', 'region');
  viewport.setAttribute('aria-label', 'Reading passage');
  viewport.tabIndex = 0;
  const sheet = document.createElement('div');
  sheet.className = 'fresh-ink-sheet';
  const overlay = document.createElementNS(namespace, 'svg');
  overlay.classList.add('fresh-ink-overlay');
  overlay.setAttribute('aria-hidden', 'true');
  const footer = document.createElement('div');
  footer.className = 'fresh-ink-footer';
  const controls = document.createElement('div');
  controls.className = 'fresh-ink-tools';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', 'Passage annotation tools');
  const status = document.createElement('p');
  status.className = 'fresh-ink-status';
  status.setAttribute('role', 'status');
  source.before(reader);
  sheet.append(source, overlay);
  viewport.append(sheet);
  footer.append(controls);
  reader.append(viewport, footer, status);

  let text, key, strokes = [], active, pointer, dirty, expanded = false, tool = 'read';
  let nodes = [], locations = new Map();
  const modes = new Map();
  const paths = new Map();

  function bounds() {
    const box = overlay.getBoundingClientRect();
    return { left: box.left, top: box.top, width: box.width || 1, height: box.height || 1 };
  }

  function indexText() {
    const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT);
    nodes = [];
    let start = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.length) continue;
      nodes.push({ node, start, end: start + node.length });
      start += node.length;
    }
    locations.clear();
  }

  function anchor(offset, box) {
    if (locations.has(offset)) return locations.get(offset);
    const block = nodes.find(item => offset >= item.start && offset < item.end);
    if (!block) return null;
    const range = document.createRange();
    range.setStart(block.node, offset - block.start);
    range.setEnd(block.node, offset - block.start + 1);
    const rect = range.getBoundingClientRect();
    if (!rect.height) return null;
    const location = [rect.left - box.left, rect.top - box.top, rect.height];
    locations.set(offset, location);
    return location;
  }

  function sample(event, box) {
    const x = Math.max(0, Math.min(box.width, event.clientX - box.left));
    const y = Math.max(0, Math.min(box.height, event.clientY - box.top));
    const point = [x / box.width, y / box.height];
    overlay.style.pointerEvents = 'none';
    const hit = document.caretPositionFromPoint?.(event.clientX, event.clientY);
    const fallback = hit ? null : document.caretRangeFromPoint?.(event.clientX, event.clientY);
    overlay.style.pointerEvents = '';
    const node = hit?.offsetNode || fallback?.startContainer;
    const block = nodes.find(item => item.node === node);
    if (block) {
      const offset = Math.min(block.end - 1, block.start + (hit?.offset ?? fallback.startOffset));
      const position = anchor(offset, box);
      if (position) point.push(offset, (x - position[0]) / position[2], (y - position[1]) / position[2]);
    }
    return point;
  }

  function project(point, box) {
    const position = point.length === 5 && anchor(point[2], box);
    return position ? [position[0] + point[3] * position[2], position[1] + point[4] * position[2]] :
      [point[0] * box.width, point[1] * box.height];
  }

  function paint(stroke, box) {
    let line = paths.get(stroke);
    if (!line) {
      line = document.createElementNS(namespace, 'path');
      line.dataset.inkMark = stroke.tool;
      overlay.append(line);
      paths.set(stroke, line);
    }
    const points = stroke.points.map(point => project(point, box));
    if (points.length === 1) points.push([points[0][0] + .01, points[0][1]]);
    line.setAttribute('d', points.map(([x, y], index) => (index ? 'L' : 'M') + x + ' ' + y).join(' '));
  }

  function redraw() {
    locations.clear();
    if (!overlay.clientWidth) return;
    const box = bounds();
    for (const stroke of strokes) paint(stroke, box);
  }

  function save(message) {
    session.set(key, strokes);
    try {
      localStorage.setItem(key, JSON.stringify(strokes));
      if (message) status.textContent = message;
    } catch {
      status.textContent = 'Annotations are available for this visit. Browser storage is unavailable.';
    }
  }

  function choose(mode) {
    tool = mode;
    reader.dataset.inkTool = mode;
    for (const [name, control] of modes) control.setAttribute('aria-pressed', String(mode === name));
  }

  for (const [mode, title] of [['read', 'Read / scroll'], ['pen', 'Pen'], ['highlighter', 'Highlighter'], ['eraser', 'Eraser']]) {
    const control = button(title, () => choose(mode));
    modes.set(mode, control);
    controls.append(control);
  }
  choose('read');
  const clear = button('Clear all', () => {
    if (!strokes.length) { status.textContent = 'There are no annotations to clear.'; return; }
    if (!window.confirm('Clear all pen and highlighter annotations for this passage? This cannot be undone.')) return;
    strokes = [];
    paths.clear();
    overlay.replaceChildren();
    save('All annotations cleared.');
  });
  controls.append(clear);
  const toggle = button('Expand', () => {
    const scroll = viewport.scrollTop;
    const box = viewport.getBoundingClientRect();
    expanded = !expanded;
    reader.dataset.expanded = String(expanded);
    toggle.textContent = expanded ? 'Collapse' : 'Expand';
    toggle.setAttribute('aria-expanded', String(expanded));
    if (expanded && scroll) window.scrollBy(0, scroll);
    if (!expanded && (box.top < 0 || toggle.getBoundingClientRect().bottom > innerHeight)) reader.scrollIntoView({ block: 'nearest' });
    redraw();
  });
  toggle.className = 'fresh-ink-expand';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', viewport.id);
  footer.append(toggle);

  function erase(event, box) {
    const point = [event.clientX - box.left, event.clientY - box.top];
    strokes = strokes.filter(stroke => {
      const points = stroke.points.map(item => project(item, box));
      const radius = stroke.tool === 'highlighter' ? 19 : 12;
      const hit = points.some((end, i) => distance(point, points[i - 1] || end, end) <= radius);
      if (hit) {
        paths.get(stroke)?.remove();
        paths.delete(stroke);
        dirty = true;
      }
      return !hit;
    });
  }

  overlay.addEventListener('pointerdown', event => {
    if (tool === 'read' || pointer !== undefined || event.button !== 0) return;
    event.preventDefault();
    pointer = event.pointerId;
    overlay.setPointerCapture(pointer);
    const box = bounds();
    if (tool === 'eraser') { erase(event, box); return; }
    active = { tool, points: [sample(event, box)] };
    strokes.push(active);
    paint(active, box);
    dirty = true;
  });

  overlay.addEventListener('pointermove', event => {
    if (pointer !== event.pointerId) return;
    const box = bounds();
    if (!active) { erase(event, box); return; }
    const next = sample(event, box);
    const previous = active.points.at(-1);
    if (Math.hypot((next[0] - previous[0]) * box.width, (next[1] - previous[1]) * box.height) < 2) return;
    active.points.push(next);
    paint(active, box);
  });

  function finish(event) {
    if (pointer !== event.pointerId) return;
    pointer = active = undefined;
    if (dirty) save();
    dirty = false;
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) overlay.addEventListener(event, finish);

  const resize = new ResizeObserver(redraw);
  resize.observe(sheet);

  return {
    sync() {
      const content = source.textContent;
      const hidden = source.hidden || !content.trim();
      if (reader.hidden !== hidden) reader.hidden = hidden;
      if (content === text) return;
      if (text !== undefined) {
        expanded = false;
        reader.dataset.expanded = 'false';
        toggle.textContent = 'Expand';
        toggle.setAttribute('aria-expanded', 'false');
        choose('read');
      }
      text = content;
      key = storageKey(text);
      active = pointer = undefined;
      dirty = false;
      paths.clear();
      overlay.replaceChildren();
      strokes = [];
      try {
        const value = session.get(key) || JSON.parse(localStorage.getItem(key));
        if (Array.isArray(value)) strokes = value.filter(stroke =>
          ['pen','highlighter'].includes(stroke?.tool) && Array.isArray(stroke.points) && stroke.points.length &&
          stroke.points.every(point => Array.isArray(point) && [2,5].includes(point.length) && point.every(Number.isFinite)));
      } catch {}
      viewport.scrollTop = 0;
      status.textContent = '';
      indexText();
      redraw();
    },
    dispose() { resize.disconnect(); }
  };
}

function sync() {
  if (location.pathname.includes('/study-workspaces/') && !['language','literature'].includes(document.body.dataset.subject)) return;
  for (const [source, reader] of mounted) {
    if (source.isConnected) { reader.sync(); continue; }
    reader.dispose();
    mounted.delete(source);
  }
  for (const source of document.querySelectorAll(passages)) {
    if (mounted.has(source)) continue;
    const reader = mount(source);
    mounted.set(source, reader);
    reader.sync();
  }
}

let pending = false;
new MutationObserver(mutations => {
  if (pending || mutations.every(({target}) => (target.nodeType === 1 ? target : target.parentElement)?.closest('.fresh-ink-overlay,.fresh-ink-footer,.fresh-ink-status'))) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; sync(); });
}).observe(document.body, { subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['hidden'] });
sync();
