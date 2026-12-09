const passages = [
  '#source', '#lab-text', '#mcq-passage', '#technique-passage', '#notebook-question-source',
  '[data-workshop-source]', '[data-paper-sources] .paper-text', '#timed-passage', '#poem-text',
  '#quote-line', '.set-text-transcript div', '.sw-source-column > .sw-source'
].join(',');
const namespace = 'http://www.w3.org/2000/svg';
const session = new Map();
const mounted = new Map();
let serial = 0;
const palettes = {
  pen: [
    ['Classic', [['blue','#2354b5'],['black','#202b37'],['red','#ad283b']]],
    ['Cool', [['teal','#08786e'],['purple','#7045a3'],['forest','#376327']]],
    ['Warm', [['burgundy','#8e3457'],['rust','#a74d24'],['brown','#674235']]]
  ],
  highlighter: [
    ['Classic', [['yellow','#ffdb24'],['green','#55dc78'],['orange','#ff9a41']]],
    ['Cool', [['blue','#65b6ff'],['mint','#57e0cd'],['lavender','#b397ff']]],
    ['Warm', [['pink','#ff71b8'],['peach','#ffb383'],['rose','#fb91a2']]]
  ]
};
const defaultColours = {pen:'blue',highlighter:'yellow'};

function iconButton(control, expanded) {
  const label = expanded ? 'Collapse' : 'Expand';
  const icon = document.createElementNS(namespace,'svg');
  icon.setAttribute('viewBox','0 0 24 24');
  icon.setAttribute('aria-hidden','true');
  const path = document.createElementNS(namespace,'path');
  path.setAttribute('d', expanded ? 'M4 9h5V4m11 5h-5V4M4 15h5v5m11-5h-5v5' : 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5');
  icon.append(path);
  control.replaceChildren(icon);
  control.setAttribute('aria-label',label);
  control.setAttribute('aria-expanded',String(expanded));
  control.title=label;
}

function confirmClear(confirmed) {
  const dialog = document.createElement('dialog');
  dialog.className = 'fresh-ink-confirm';
  const icon = document.createElement('span');
  icon.className = 'fresh-ink-confirm-icon';
  icon.setAttribute('aria-hidden','true');
  icon.textContent = '!';
  const heading = document.createElement('h2');
  heading.id = 'fresh-ink-confirm-' + (++serial);
  heading.textContent = 'Clear all annotations?';
  dialog.setAttribute('aria-labelledby',heading.id);
  const note = document.createElement('p');
  note.textContent = 'This removes every pen stroke and highlight on this passage. Your written answer stays saved.';
  const actions = document.createElement('div');
  actions.className = 'fresh-ink-confirm-actions';
  const keep = button('Keep annotations', () => dialog.close());
  keep.autofocus = true;
  const clear = button('Clear all annotations', () => { confirmed(); dialog.close(); });
  clear.className = 'fresh-ink-confirm-danger';
  actions.append(keep,clear);
  dialog.append(icon,heading,note,actions);
  document.body.append(dialog);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
}

function focusParts(source) {
  if (source.closest('[data-paper-sources]')) return ['[data-question-prompt]','#mock-paper-answer'];
  if (source.matches('#source') || source.closest('#practice-evidence-host')) return ['#prompt','#response'];
  if (source.matches('#lab-text')) return ['#lab-questions','#annotation-note'];
  if (source.matches('[data-workshop-source]')) return ['#workshop-brief','#workshop-draft'];
  if (source.matches('#mcq-passage')) return ['#mcq-prompt','#mcq-choices'];
  if (source.matches('#technique-passage')) return ['#technique-questions',''];
  if (source.matches('#timed-passage,#poem-text')) return ['#timed-prompt','#timed-answer'];
  if (source.matches('#quote-line')) return ['#quote-prompt','#quote-draft'];
  if (source.closest('.sw-view')) return ['.sw-draft-column h4 + p','.sw-draft-column textarea'];
  return ['',''];
}

function focusReader(source, reader, toggle, viewport) {
  const dialog = document.createElement('dialog');
  dialog.className = 'fresh-ink-focus';
  dialog.setAttribute('aria-label', 'Expanded passage');
  const grid = document.createElement('div');
  grid.className = 'fresh-ink-focus-grid';
  const work = document.createElement('section');
  work.className = 'fresh-ink-focus-work';
  const scope = source.closest('#practice-evidence-host') ? document : source.closest('.sw-view') || document;
  const origin = reader.parentElement;
  const markers = [];
  const positions = viewport.scrollTop;
  function move(element, parent, preserveForm = false) {
    if (!element) return;
    const marker = document.createComment('expanded reader position');
    element.before(marker);
    const form = preserveForm && element.form;
    const originalForm = element.getAttribute('form');
    if (form?.id) element.setAttribute('form', form.id);
    parent.append(element);
    markers.push(() => {
      if (marker.isConnected) marker.replaceWith(element);
      if (originalForm === null) element.removeAttribute('form');
      else element.setAttribute('form', originalForm);
    });
  }
  const [question, answer] = focusParts(source).map(selector => selector ? scope.querySelector(selector) : null);
  const questionNode = question?.matches('legend') ? Object.assign(document.createElement('p'), {textContent:question.textContent}) : question;
  let answerState;
  move(reader, grid);
  if (source.dataset.readingGlossary) move(document.getElementById(source.dataset.readingGlossary), reader);
  if (questionNode === question) move(question,work);
  else if (questionNode) work.append(questionNode);
  if (answer) {
    if (answer.matches('textarea')) {
      if (!answer.id) answer.id = 'focus-answer-' + serial;
      const label = document.createElement('label');
      label.htmlFor = answer.id;
      const updateLabel = () => {
        label.textContent = answer.readOnly ? 'Submitted answer · read only' : 'Your answer';
      };
      updateLabel();
      answerState = new MutationObserver(updateLabel);
      answerState.observe(answer, {attributes:true, attributeFilter:['readonly']});
      work.append(label);
    }
    move(answer, work, true);
  }
  work.hidden = !question && !answer;
  grid.append(work);
  dialog.append(grid);
  document.body.append(dialog);
  dialog.addEventListener('close', () => {
    answerState?.disconnect();
    for (const restore of markers.reverse()) restore();
    dialog.remove();
    viewport.scrollTop = positions;
    iconButton(toggle,false);
    toggle.focus();
  }, {once:true});
  dialog.showModal();
  viewport.scrollTop = positions;
  iconButton(toggle,true);
  if (answer?.matches('textarea:enabled:not([readonly])')) answer.focus({preventScroll:true});
  else viewport.focus({preventScroll:true});
  return { dialog, origin };
}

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
  const defs = document.createElementNS(namespace, 'defs');
  const cursor = document.createElementNS(namespace, 'circle');
  cursor.setAttribute('r', '9');
  cursor.classList.add('fresh-ink-eraser-cursor');
  cursor.setAttribute('visibility', 'hidden');
  overlay.append(defs,cursor);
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
  const gutter = document.createElement('div');
  gutter.className = 'fresh-ink-line-numbers';
  gutter.setAttribute('aria-hidden','true');
  sheet.append(source, gutter, overlay);
  viewport.append(sheet);
  const palette = document.createElement('div');
  palette.className = 'fresh-ink-palette';
  palette.setAttribute('role','group');
  palette.hidden = true;
  footer.append(controls,palette);
  reader.append(viewport, footer, status);

  let text, key, strokes = [], active, pointer, dirty, focus, lastErase, tool = 'read';
  const selectedColours = {...defaultColours};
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
      overlay.insertBefore(line,cursor);
      paths.set(stroke, line);
    }
    const entries = palettes[stroke.tool].flatMap(([,group])=>group);
    line.style.stroke = (entries.find(([name])=>name === stroke.colour) ||
      entries.find(([name])=>name === defaultColours[stroke.tool]))[1];
    if (stroke.erased?.length) {
      let mask = line.inkMask;
      if (!mask) {
        mask = document.createElementNS(namespace,'mask');
        mask.id = 'fresh-ink-mask-' + (++serial);
        mask.setAttribute('maskUnits','userSpaceOnUse');
        mask.setAttribute('width','100%');
        mask.setAttribute('height','100%');
        const base = document.createElementNS(namespace,'rect');
        base.setAttribute('width','100%');base.setAttribute('height','100%');base.setAttribute('fill','white');
        const cut = document.createElementNS(namespace,'path');
        cut.setAttribute('fill','none');cut.setAttribute('stroke','black');cut.setAttribute('stroke-width','18');cut.setAttribute('stroke-linecap','round');
        mask.append(base,cut);defs.append(mask);
        line.setAttribute('mask','url(#'+mask.id+')');
        line.inkMask = mask;
      }
      mask.lastElementChild.setAttribute('d',stroke.erased.map(item=>{
        const [x,y]=project(item,box);return 'M'+x+' '+y+'h.01';
      }).join(' '));
    }
    const points = stroke.points.map(point => project(point, box));
    if (points.length === 1) points.push([points[0][0] + .01, points[0][1]]);
    line.setAttribute('d', points.map(([x, y], index) => (index ? 'L' : 'M') + x + ' ' + y).join(' '));
  }

  function numberLines(box) {
    const range = document.createRange();
    const rects = [];
    for (const {node} of nodes) {
      const text = node.textContent;
      const start = text.search(/\S/);
      if (start < 0) continue;
      range.setStart(node,start);
      range.setEnd(node,text.trimEnd().length);
      for (const rect of range.getClientRects()) if (rect.width > 0 && rect.height > 0) rects.push(rect);
    }
    rects.sort((a,b)=>a.top-b.top);
    const lines = [];
    for (const rect of rects) {
      const middle = rect.top + rect.height / 2;
      const last = lines.at(-1);
      if (last && middle < last.bottom && middle > last.top) continue;
      lines.push(rect);
    }
    gutter.replaceChildren(...lines.flatMap((line,index)=>{
      if ((index+1)%5) return [];
      const mark = document.createElement('span');
      mark.textContent = String(index+1);
      mark.style.top = (line.top + line.height / 2 - box.top)+'px';
      return [mark];
    }));
  }

  function redraw() {
    locations.clear();
    if (!overlay.clientWidth) return;
    const box = bounds();
    numberLines(box);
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

  function renderPalette() {
    palette.hidden = !Object.hasOwn(palettes,tool);
    if (palette.hidden) { palette.replaceChildren(); return; }
    const name = tool === 'pen' ? 'Pen' : 'Highlighter';
    palette.setAttribute('aria-label',name+' colours');
    palette.replaceChildren(...palettes[tool].map(([scheme,group])=>{
      const card = document.createElement('div');
      const title = document.createElement('span');
      title.textContent = scheme;
      const swatches = document.createElement('div');
      swatches.className = 'fresh-ink-swatches';
      for (const [colour,hex] of group) {
        const label = colour[0].toUpperCase()+colour.slice(1);
        const swatch = button('',()=>{
          selectedColours[tool]=colour;
          for (const option of palette.querySelectorAll('button')) option.setAttribute('aria-pressed',String(option===swatch));
        });
        swatch.style.setProperty('--swatch',hex);
        swatch.setAttribute('aria-label',name+' colour: '+label);
        swatch.setAttribute('aria-pressed',String(selectedColours[tool]===colour));
        swatch.title=label;
        swatches.append(swatch);
      }
      card.append(title,swatches);
      return card;
    }));
  }

  function choose(mode) {
    tool = mode === tool ? 'read' : mode;
    mode = tool;
    if (tool !== 'eraser') cursor.setAttribute('visibility','hidden');
    reader.dataset.inkTool = mode;
    for (const [name, control] of modes) control.setAttribute('aria-pressed', String(mode === name));
    renderPalette();
  }

  for (const [mode, title] of [['pen', 'Pen'], ['highlighter', 'Highlighter'], ['eraser', 'Eraser']]) {
    const control = button(title, () => choose(mode));
    control.title = title + ' · select again to return to scrolling';
    modes.set(mode, control);
    controls.append(control);
  }
  choose('read');
  const clear = button('Clear all', () => {
    if (!strokes.length) { status.textContent = 'There are no annotations to clear.'; return; }
    confirmClear(()=>{
      strokes = [];
      paths.clear();
      overlay.replaceChildren(defs,cursor);
      defs.replaceChildren();
      save('All annotations cleared.');
    });
  });
  controls.append(clear);
  const toggle = button('Expand', () => {
    if (focus?.dialog.open) focus.dialog.close();
    else focus = focusReader(source,reader,toggle,viewport);
    redraw();
  });
  toggle.className = 'fresh-ink-expand';
  iconButton(toggle,false);
  toggle.setAttribute('aria-controls', viewport.id);
  footer.append(toggle);

  function erase(event, box) {
    const point = [event.clientX - box.left, event.clientY - box.top];
    const start=lastErase || point;
    const steps=Math.max(1,Math.ceil(Math.hypot(point[0]-start[0],point[1]-start[1])/4));
    const projected=strokes.map(stroke=>[stroke,stroke.points.map(item=>project(item,box))]);
    for(let i=1;i<=steps;i++){
      const p=[start[0]+(point[0]-start[0])*i/steps,start[1]+(point[1]-start[1])*i/steps];
      for (const [stroke,points] of projected) {
        const radius=stroke.tool==='highlighter'?16.5:10.25;
        if (!points.some((end,n)=>distance(p,points[n-1]||end,end)<=radius)) continue;
        (stroke.erased??=[]).push(sample({clientX:box.left+p[0], clientY:box.top+p[1]},box));
        dirty=true;
      }
    }
    lastErase=point;
    if(dirty) for(const [stroke] of projected) if(stroke.erased?.length)paint(stroke,box);
  }

  overlay.addEventListener('pointerleave',()=>cursor.setAttribute('visibility','hidden'));
  overlay.addEventListener('pointermove',event=>{
    if(tool!=='eraser')return;
    const box=bounds();
    cursor.setAttribute('cx',event.clientX-box.left);
    cursor.setAttribute('cy',event.clientY-box.top);
    cursor.setAttribute('visibility','visible');
  });

  overlay.addEventListener('pointerdown', event => {
    if (tool === 'read' || pointer !== undefined || event.button !== 0) return;
    event.preventDefault();
    pointer = event.pointerId;
    overlay.setPointerCapture(pointer);
    const box = bounds();
    if (tool === 'eraser') { erase(event, box); return; }
    active = { tool, colour:selectedColours[tool], points: [sample(event, box)] };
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
    pointer = active = lastErase = undefined;
    if (dirty) save();
    dirty = false;
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) overlay.addEventListener(event, finish);

  const resize = new ResizeObserver(redraw);
  resize.observe(sheet);

  return {
    sync() {
      if (focus?.dialog.open && !focus.origin.isConnected) focus.dialog.close();
      const content = source.textContent;
      const hidden = source.hidden || !content.trim();
      if (reader.hidden !== hidden) reader.hidden = hidden;
      if (content === text) return;
      if (text !== undefined) {
        if (focus?.dialog.open) focus.dialog.close();
        choose('read');
      }
      text = content;
      key = storageKey(text);
      active = pointer = undefined;
      dirty = false;
      paths.clear();
      overlay.replaceChildren(defs,cursor);
      defs.replaceChildren();
      strokes = [];
      try {
        const value = session.get(key) || JSON.parse(localStorage.getItem(key));
        const pointList = points => Array.isArray(points) && points.every(point =>
          Array.isArray(point) && [2,5].includes(point.length) && point.every(Number.isFinite));
        if (Array.isArray(value)) strokes = value.filter(stroke =>
          ['pen','highlighter'].includes(stroke?.tool) && pointList(stroke.points) && stroke.points.length &&
          (!stroke.erased || pointList(stroke.erased)));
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
  if (pending || mutations.every(({target}) => (target.nodeType === 1 ? target : target.parentElement)?.closest('.fresh-ink-overlay,.fresh-ink-footer,.fresh-ink-status,.fresh-ink-line-numbers'))) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; sync(); });
}).observe(document.body, { subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['hidden'] });
sync();
