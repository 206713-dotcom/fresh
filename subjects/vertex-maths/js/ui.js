// DOM helpers shared by the app shell, pages and components: h(), icon(), toasts, dialogs,
// celebrations, rings and small formatting helpers. No inline handlers anywhere (CSP friendly).

// ------------------------------------------------------------------------------------------ h()

/**
 * Create an element. attrs: class, style (string|object), dataset, on:{event: fn}, html (trusted HTML),
 * text, boolean attributes (true → present), anything else → setAttribute. Children: strings, nodes,
 * arrays, null/false (skipped).
 * @example h('button', {class: 'btn', on: {click: go}}, icon('play'), 'Watch')
 */
export function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { children.unshift(attrs); attrs = null; }
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = Array.isArray(v) ? v.filter(Boolean).join(' ') : v;
      else if (k === 'style') { if (typeof v === 'string') el.style.cssText = v; else Object.assign(el.style, v); }
      else if (k === 'dataset') Object.assign(el.dataset, v);
      else if (k === 'on') for (const [ev, fn] of Object.entries(v)) { if (fn) el.addEventListener(ev, fn); }
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'value' && 'value' in el) el.value = v;
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, String(v));
    }
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children) {
    if (c == null || c === false || c === true) continue;
    if (Array.isArray(c)) append(el, c);
    else if (c instanceof Node) el.append(c);
    else el.append(document.createTextNode(String(c)));
  }
}

/** A fragment from trusted HTML (KaTeX output, icon markup). */
export function raw(html) {
  const t = document.createElement('template');
  t.innerHTML = html;
  return t.content;
}

/** A span holding trusted HTML. */
export const htmlSpan = (html, cls) => h('span', {class: cls, html});

/** Remove all children. */
export function clear(el) { while (el && el.firstChild) el.firstChild.remove(); return el; }

// ------------------------------------------------------------------------------------------ icons

const P = {
  hash: '<path d="M9.5 4 7.5 20M16.5 4l-2 16M4.5 9h16M3.5 15h16"/>',
  function: '<path d="M15 4.5c-2.2 0-3.2 1-3.6 3L9.7 16.5c-.4 2.2-1.4 3-3.6 3M7.8 10.5h7.4"/><path d="m15.2 13.5 4.5 4.5m0-4.5-4.5 4.5"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3.2"/><circle cx="9" cy="9" r="1.1" fill="currentColor"/><circle cx="15" cy="15" r="1.1" fill="currentColor"/><circle cx="15" cy="9" r="1.1" fill="currentColor"/><circle cx="9" cy="15" r="1.1" fill="currentColor"/>',
  shapes: '<path d="M12 3.5 20.5 18.5h-17z"/><circle cx="12" cy="13.6" r="3.1"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
  flag: '<path d="M5.5 21V4M5.5 4.5h11l-2.2 3.75 2.2 3.75h-11"/>',
  flask: '<path d="M9.5 3.5h5M10.5 3.5v5.2L5 18.2a1.6 1.6 0 0 0 1.4 2.3h11.2a1.6 1.6 0 0 0 1.4-2.3l-5.5-9.5V3.5"/><path d="M7.4 15h9.2"/>',
  pen: '<path d="M4.5 19.5 5.6 15 16 4.6l3.4 3.4L9 18.4z"/><path d="m13.8 6.8 3.4 3.4"/>',
  medal: '<circle cx="12" cy="15" r="5.5"/><path d="M8.5 3.5 10.6 9.7M15.5 3.5 13.4 9.7"/>',
  home: '<path d="M3.5 10.6 12 3.8l8.5 6.8"/><path d="M5.6 9.1v11h4.6v-6.2h3.6v6.2h4.6v-11"/>',
  book: '<path d="M5 18.5V5a2 2 0 0 1 2-2h12v14.5H7a2 2 0 0 0-2 2 2 2 0 0 0 2 2h12"/><path d="M9 7.5h6"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  route: '<circle cx="6" cy="18" r="2.3"/><circle cx="18" cy="6" r="2.3"/><path d="M8.3 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.7"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.7-4.4L4 8.3"/><path d="M4 3.8v4.5h4.5"/><path d="M4 13a8 8 0 0 0 14.7 4.4l1.3-1.7"/><path d="M20 20.2v-4.5h-4.5"/>',
  sigma: '<path d="M18 7.5V4.5H6.5l6 7.5-6 7.5H18v-3"/>',
  user: '<circle cx="12" cy="8.2" r="3.9"/><path d="M4.6 20.5a7.4 7.4 0 0 1 14.8 0"/>',
  search: '<circle cx="11" cy="11" r="6.6"/><path d="m16 16 4.3 4.3"/>',
  play: '<path d="M8 5.6v12.8a.9.9 0 0 0 1.4.75l9.6-6.4a.9.9 0 0 0 0-1.5L9.4 4.85A.9.9 0 0 0 8 5.6z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6.5" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  check: '<path d="m5 12.6 4.4 4.4L19 7.4"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  star: '<path d="m12 3.6 2.6 5.3 5.8.85-4.2 4.1 1 5.8L12 16.9l-5.2 2.75 1-5.8-4.2-4.1 5.8-.85z"/>',
  flame: '<path d="M12 21.2c3.9 0 6.6-2.7 6.6-6.4 0-3.7-2.5-5.7-3.7-8.9-.4 2-1.3 3.1-2.5 3.7C12.7 6.4 11.3 4 8.9 3c.4 3-1.3 4.7-2.6 6.5-.8 1.2-.9 2.8-.9 5.3 0 3.7 2.7 6.4 6.6 6.4z"/><path d="M12 21.2c-1.7 0-2.9-1.2-2.9-2.9 0-1.6 1.1-2.4 1.8-3.8.9 1 2 .9 2.6.1.9 1 1.5 2.1 1.5 3.6 0 1.8-1.3 3-3 3z"/>',
  trophy: '<path d="M8 3.8h8v5.4a4 4 0 0 1-8 0z"/><path d="M8 5.8H5.2v1.4A3.2 3.2 0 0 0 8 10.4M16 5.8h2.8v1.4a3.2 3.2 0 0 1-2.8 3.2"/><path d="M12 13.2v3.3M8.6 20.5h6.8M9.8 16.5h4.4l.6 4H9.2z"/>',
  film: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.2"/><path d="M7.6 4.5v15M16.4 4.5v15M3.5 9.2h4.1M3.5 14.8h4.1M16.4 9.2h4.1M16.4 14.8h4.1"/>',
  clipboard: '<rect x="5" y="4.6" width="14" height="16.4" rx="2.2"/><rect x="9" y="2.9" width="6" height="3.4" rx="1.1"/><path d="m8.7 13.2 2.2 2.2 4.5-4.6"/>',
  moon: '<path d="M19.8 14.6A7.8 7.8 0 0 1 9.4 4.2a7.8 7.8 0 1 0 10.4 10.4z"/>',
  sun: '<circle cx="12" cy="12" r="3.9"/><path d="M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"/>',
  monitor: '<rect x="3" y="4.4" width="18" height="12.2" rx="2.2"/><path d="M8.5 20.2h7M12 16.6v3.6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  chevron: '<path d="m9.2 5.5 6.4 6.5-6.4 6.5"/>',
  'chevron-left': '<path d="m14.8 5.5-6.4 6.5 6.4 6.5"/>',
  'chevron-down': '<path d="m5.5 9.2 6.5 6.4 6.5-6.4"/>',
  calculator: '<rect x="5" y="2.8" width="14" height="18.4" rx="2.4"/><rect x="8" y="5.8" width="8" height="3.4" rx=".8"/><path d="M8.6 13h.01M12 13h.01M15.4 13h.01M8.6 17h.01M12 17h.01M15.4 17h.01" stroke-width="2.4"/>',
  'no-calculator': '<rect x="5" y="2.8" width="14" height="18.4" rx="2.4"/><path d="M8.6 13h.01M15.4 17h.01" stroke-width="2.4"/><path d="M3.2 3.2l17.6 17.6"/>',
  sparkles: '<path d="M11 3.6 12.7 8.3l4.7 1.7-4.7 1.7L11 16.4l-1.7-4.7-4.7-1.7 4.7-1.7z"/><path d="M18.2 14.6l.75 2 2 .75-2 .75-.75 2-.75-2-2-.75 2-.75z"/>',
  lock: '<rect x="5" y="10.4" width="14" height="10.2" rx="2.2"/><path d="M8 10.4V7.6a4 4 0 0 1 8 0v2.8"/>',
  arrow: '<path d="M4.8 12h14.4M13.4 6.2 19.2 12l-5.8 5.8"/>',
  'arrow-left': '<path d="M19.2 12H4.8M10.6 6.2 4.8 12l5.8 5.8"/>',
  clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.2V12l3.2 2"/>',
  info: '<circle cx="12" cy="12" r="8.8"/><path d="M12 11v5.4M12 7.7v.1"/>',
  alert: '<path d="M10.3 4.2 2.9 17.4A2 2 0 0 0 4.6 20.4h14.8a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.4v4.2M12 16.8v.1"/>',
  bulb: '<path d="M9.2 17.6h5.6M10 20.8h4"/><path d="M12 3.2a6 6 0 0 0-3.6 10.8c.6.5.8 1.2.8 1.9v1.7h5.6v-1.7c0-.7.3-1.4.8-1.9A6 6 0 0 0 12 3.2z"/>',
  download: '<path d="M12 3.8v11.4M7 10.4l5 5 5-5"/><path d="M4.5 16.8v1.7a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1.7"/>',
  upload: '<path d="M12 15.4V4M7 8.8l5-5 5 5"/><path d="M4.5 16.8v1.7a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-1.7"/>',
  trash: '<path d="M4.5 6.6h15M9.6 6.6V4.4h4.8v2.2M6.5 6.6l.9 13a1.6 1.6 0 0 0 1.6 1.4h6a1.6 1.6 0 0 0 1.6-1.4l.9-13"/>',
  eye: '<path d="M2.6 12S6 5.4 12 5.4 21.4 12 21.4 12 18 18.6 12 18.6 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.8"/>',
  list: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><path d="M4.4 6.5h.01M4.4 12h.01M4.4 17.5h.01" stroke-width="2.6"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  help: '<circle cx="12" cy="12" r="8.8"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.7M12 17v.1"/>',
  bolt: '<path d="M13.2 2.8 5.4 13.4h6l-1 7.8 8.2-10.8h-6z"/>',
  edit: '<path d="M4.2 19.8l1-4.3L15.6 5.1a2 2 0 0 1 2.9 0l.4.4a2 2 0 0 1 0 2.9L8.5 18.8z"/><path d="M13.8 7l3.2 3.2"/>',
  layers: '<path d="m12 3.6 8.8 4.6L12 12.8 3.2 8.2z"/><path d="m3.2 12.2 8.8 4.6 8.8-4.6"/><path d="m3.2 16 8.8 4.6 8.8-4.6"/>',
  wifi: '<path d="M2.8 9a14 14 0 0 1 18.4 0M5.8 12.4a9.4 9.4 0 0 1 12.4 0M8.8 15.8a4.8 4.8 0 0 1 6.4 0"/><path d="M12 19.4h.01" stroke-width="2.6"/><path d="M3.4 3.4l17.2 17.2"/>',
  graph: '<path d="M3.5 20.5h17M3.5 20.5v-17"/><path d="M5.5 18c2.5-8 5-11 7.5-11s4.2 2.4 6.2 6.2"/>',
  chest: '<path d="M3.8 10.6h16.4v7.6a2.2 2.2 0 0 1-2.2 2.2H6a2.2 2.2 0 0 1-2.2-2.2z"/><path d="M3.8 10.6V9a5 5 0 0 1 5-5h6.4a5 5 0 0 1 5 5v1.6"/><path d="M10.3 10.6v3.2h3.4v-3.2"/>',
  hat: '<path d="M4.5 15.2a7.5 7.5 0 0 1 15 0z"/><path d="M2.8 15.2h18.4"/><path d="M12 7.7V5.4"/><circle cx="12" cy="4.4" r="1"/>',
  shirt: '<path d="M8.6 3.8 3.6 6.6l1.9 4.2 2.3-1.1v10.5h8.4V9.7l2.3 1.1 1.9-4.2-5-2.8a3.4 3.4 0 0 1-6.8 0z"/>',
  glove: '<path d="M7.6 20.6v-2.9l-2.9-4.5a1.6 1.6 0 0 1 2.7-1.7L9 13.4V6a1.5 1.5 0 0 1 3 0v5V4.9a1.5 1.5 0 0 1 3 0V11V6.6a1.5 1.5 0 0 1 3 0v7.6a6.5 6.5 0 0 1-2 4.7v1.7"/>',
  boot: '<path d="M6.6 3.6h6.2v8.2l5.6 2.2a2.6 2.6 0 0 1 1.7 2.4v2.8H5.2V12.4z"/><path d="M5.2 16.2h14.9"/>',
  backpack: '<rect x="5.4" y="6.6" width="13.2" height="14" rx="3.6"/><path d="M9 6.6V5.2a3 3 0 0 1 6 0v1.4"/><path d="M8.6 13.4h6.8v3.2H8.6z"/>',
  halo: '<ellipse cx="12" cy="14.6" rx="8.6" ry="3.6"/><path d="M12 3.4l1 2.3 2.3 1-2.3 1-1 2.3-1-2.3-2.3-1 2.3-1z"/>',
  minus: '<path d="M5.5 12h13"/>',
  coins: '<ellipse cx="9.5" cy="7.6" rx="5.6" ry="2.6"/><path d="M3.9 7.6v4c0 1.4 2.5 2.6 5.6 2.6s5.6-1.2 5.6-2.6v-4"/><path d="M8.9 14.2v2.2c0 1.4 2.5 2.6 5.6 2.6s5.6-1.2 5.6-2.6v-4c0-1.3-2.1-2.4-4.9-2.6"/>'
};
/** Icon names known to icon(). */
export const ICONS = Object.keys(P);

/** Inline SVG icon markup (decorative: aria-hidden). Unknown names fall back to a dot. */
export function iconSvg(name, size = 20) {
  const body = P[name] || '<circle cx="12" cy="12" r="3"/>';
  return `<svg class="ic ic-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}
/** Icon element. */
export function icon(name, size = 20) {
  return raw(iconSvg(name, size)).firstChild;
}

// ------------------------------------------------------------------------------------------ motion

/** Whether animations should be skipped (OS setting or the app's reduce-motion setting). */
export function reducedMotion() {
  return document.documentElement.classList.contains('reduce-motion') ||
    (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
}

// ------------------------------------------------------------------------------------------ toasts

let toastHost = null;
function host() {
  if (toastHost && toastHost.isConnected) return toastHost;
  toastHost = document.getElementById('toasts') || h('div', {id: 'toasts', class: 'toasts', role: 'status', 'aria-live': 'polite'});
  if (!toastHost.isConnected) document.body.append(toastHost);
  return toastHost;
}

/**
 * Show a short message. tone: 'info'|'good'|'xp'|'points'|'badge'|'warn'.
 * @returns {HTMLElement}
 */
export function toast(message, {tone = 'info', iconName, detail, timeout = 3600, action} = {}) {
  const icons = {info: 'info', good: 'check', xp: 'bolt', points: 'sparkles', badge: 'trophy', warn: 'alert'};
  // action: {label, onClick} adds a button (e.g. "Reload" for an update).
  const btn = action ? h('button', {type: 'button', class: 'btn btn-secondary btn-sm toast-action', on: {click: () => action.onClick?.()}}, action.label) : null;
  const el = h('div', {class: `toast toast-${tone}${btn ? ' has-action' : ''}`},
    h('span', {class: 'toast-icon'}, icon(iconName || icons[tone] || 'info', 18)),
    h('span', {class: 'toast-body'}, h('strong', null, message), detail ? h('span', {class: 'toast-detail'}, detail) : null), btn);
  const list = host();
  list.append(el);
  while (list.children.length > 4) list.firstChild.remove();
  requestAnimationFrame(() => el.classList.add('is-in'));
  setTimeout(() => {
    el.classList.remove('is-in');
    el.classList.add('is-out');
    setTimeout(() => el.remove(), reducedMotion() ? 0 : 260);
  }, timeout);
  return el;
}

/** Toasts for an award result from the store ({xp, points, newBadges, masteredNow}). */
export function showRewards(res, {topicTitle, quietXp = false} = {}) {
  if (!res) return;
  if (res.xp > 0 && !quietXp) toast(`+${res.xp} XP`, {tone: 'xp'});
  if (res.points > 0) toast(`+${res.points} GIS Points`, {tone: 'points'});
  if (res.masteredNow) {
    toast('Topic mastered!', {tone: 'badge', iconName: 'star', detail: topicTitle || ''});
    celebrate();
  }
  for (const b of res.newBadges || []) {
    toast(`Badge earned: ${b.name}`, {tone: 'badge', iconName: b.icon, detail: b.description});
  }
  if (res.newBadges?.length && !res.masteredNow) celebrate();
}

// ------------------------------------------------------------------------------------------ celebration

/** A small confetti burst (skipped under reduced motion). */
export function celebrate(origin) {
  if (reducedMotion()) return;
  const r = origin?.getBoundingClientRect?.();
  const x = r ? r.left + r.width / 2 : innerWidth / 2;
  const y = r ? r.top + r.height / 2 : innerHeight * 0.32;
  const box = h('div', {class: 'confetti', 'aria-hidden': 'true', style: `left:${x}px;top:${y}px`});
  const colours = ['#4338ca', '#f59e0b', '#15803d', '#db2777', '#0284c7', '#7c3aed'];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.4;
    const d = 70 + Math.random() * 90;
    box.append(h('i', {style: `--dx:${(Math.cos(a) * d).toFixed(1)}px;--dy:${(Math.sin(a) * d - 40).toFixed(1)}px;--r:${Math.round(Math.random() * 540 - 270)}deg;--c:${colours[i % colours.length]};--d:${(0.7 + Math.random() * 0.5).toFixed(2)}s`}));
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 1400);
}

// ------------------------------------------------------------------------------------------ dialogs

/**
 * Open a modal dialog (native <dialog>: focus is trapped and Esc closes it).
 * @param {{title:string, body?:Node|string, actions?:{label, value, kind?:'primary'|'secondary'|'ghost'|'danger'}[], className?:string, describe?:string}} o
 * @returns {{el:HTMLDialogElement, done:Promise<any>, close(value)}}
 */
export function openDialog({title, body, actions = [], className = '', onOpen} = {}) {
  const id = 'dlg-' + Math.random().toString(36).slice(2, 8);
  const close = h('button', {type: 'button', class: 'btn-icon dlg-close', 'aria-label': 'Close'}, icon('x'));
  const content = h('div', {class: 'dlg-body'}, typeof body === 'string' ? h('p', null, body) : body);
  const foot = actions.length ? h('div', {class: 'dlg-actions'}) : null;
  const dlg = h('dialog', {class: `dlg ${className}`, 'aria-labelledby': id},
    h('div', {class: 'dlg-head'}, h('h2', {id, class: 'dlg-title'}, title), close), content, foot);
  let result = null, resolve;
  const done = new Promise(r => { resolve = r; });
  const finish = v => { result = v; if (dlg.open) dlg.close(); };
  for (const a of actions) {
    foot.append(h('button', {type: 'button', class: `btn btn-${a.kind || 'secondary'}`, on: {click: () => finish(a.value)}}, a.label));
  }
  close.addEventListener('click', () => finish(null));
  dlg.addEventListener('click', e => { if (e.target === dlg) finish(null); });   // backdrop
  dlg.addEventListener('close', () => { resolve(result); setTimeout(() => dlg.remove(), 0); });
  document.body.append(dlg);
  dlg.showModal();
  if (onOpen) onOpen(dlg);
  return {el: dlg, done, close: finish, body: content};
}

/** Yes/no confirmation. Resolves true when confirmed. */
export async function confirmDialog({title, text, confirm = 'Confirm', cancel = 'Cancel', danger = false}) {
  const d = openDialog({title, body: text, actions: [{label: cancel, value: false, kind: 'ghost'}, {label: confirm, value: true, kind: danger ? 'danger' : 'primary'}]});
  return (await d.done) === true;
}

// ------------------------------------------------------------------------------------------ small widgets

/**
 * A progress ring (SVG). p in [0,1] (null → empty). size in px.
 */
export function ring(p, {size = 48, stroke = 5, label = '', tone = '', text} = {}) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const v = Number.isFinite(p) ? Math.max(0, Math.min(1, p)) : 0;
  const svg = `<svg class="ring ${tone}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeAttr(label || Math.round(v * 100) + '%')}">
    <circle class="ring-bg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" fill="none"/>
    <circle class="ring-fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" fill="none" stroke-linecap="round"
      stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - v)).toFixed(2)}" transform="rotate(-90 ${size / 2} ${size / 2})"${v === 0 ? ' opacity="0"' : ''}/>
  </svg>`;
  const wrap = h('span', {class: 'ring-wrap', style: `width:${size}px;height:${size}px`}, raw(svg));
  if (text != null) wrap.append(h('span', {class: 'ring-text', 'aria-hidden': 'true'}, text));
  return wrap;
}

export function escapeAttr(s) {
  return String(s ?? '').replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
}

/** A horizontal meter (div). */
export function meter(p, {label = 'Mastery', tone = ''} = {}) {
  const v = Number.isFinite(p) ? Math.max(0, Math.min(1, p)) : 0;
  const fill = h('span', {class: 'meter-fill', style: `width:${(v * 100).toFixed(1)}%`});
  const el = h('span', {class: `meter ${tone}`, role: 'progressbar', 'aria-label': label, 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(v * 100))}, fill);
  el.set = (q, t) => {
    const w = Number.isFinite(q) ? Math.max(0, Math.min(1, q)) : 0;
    fill.style.width = `${(w * 100).toFixed(1)}%`;
    el.setAttribute('aria-valuenow', String(Math.round(w * 100)));
    if (t != null) el.className = `meter ${t}`;
  };
  return el;
}

/** Segmented control (radio group semantics). options [{value, label}]. */
export function segmented({label, options, value, onChange, name, small = false}) {
  const group = h('div', {class: `seg${small ? ' seg-sm' : ''}`, role: 'radiogroup', 'aria-label': label});
  const buttons = options.map(o => h('button', {type: 'button', role: 'radio', class: 'seg-btn', 'aria-checked': String(o.value === value), tabindex: o.value === value ? '0' : '-1', dataset: {value: String(o.value)}, title: o.title || null}, o.icon ? icon(o.icon, 16) : null, h('span', null, o.label)));
  const set = (v, fire) => {
    value = v;
    for (const b of buttons) {
      const on = b.dataset.value === String(v);
      b.setAttribute('aria-checked', String(on));
      b.tabIndex = on ? 0 : -1;
    }
    if (fire && onChange) onChange(options.find(o => String(o.value) === String(v))?.value);
  };
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => set(b.dataset.value, true));
    b.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const nb = buttons[(i + d + buttons.length) % buttons.length];
      nb.focus();
      set(nb.dataset.value, true);
    });
  });
  group.append(...buttons);
  group.setValue = v => set(v, false);
  group.dataset.name = name || '';
  return group;
}

// ------------------------------------------------------------------------------------------ formatting

/** m:ss for seconds. */
export function fmtDur(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

/** "today", "yesterday", "3 days ago", "12 Nov" … */
export function relDay(ts, now = Date.now()) {
  if (!Number.isFinite(ts)) return '';
  const day = d => { const x = new Date(d); return new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(); };
  const diff = Math.round((day(now) - day(ts)) / 86400000);
  if (diff === 0) return 'today';
  if (diff === 1) return 'yesterday';
  if (diff === -1) return 'tomorrow';
  if (diff > 1 && diff < 7) return `${diff} days ago`;
  if (diff < -1 && diff > -7) return `in ${-diff} days`;
  return new Date(ts).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: new Date(ts).getFullYear() !== new Date(now).getFullYear() ? 'numeric' : undefined});
}

export function fmtDate(ts) {
  return Number.isFinite(ts) ? new Date(ts).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric'}) : '';
}

/** Status → {label, tone}. */
export const STATUS = {
  new: {label: 'Not started', short: 'New', tone: 'st-new'},
  gap: {label: 'Gap', short: 'Gap', tone: 'st-gap'},
  developing: {label: 'Developing', short: 'Developing', tone: 'st-dev'},
  secure: {label: 'Secure', short: 'Secure', tone: 'st-secure'},
  mastered: {label: 'Mastered', short: 'Mastered', tone: 'st-mastered'}
};

/** A status chip. */
export function statusChip(st, {small = true} = {}) {
  const s = STATUS[st] || STATUS.new;
  return h('span', {class: `chip ${s.tone}${small ? ' chip-sm' : ''}`}, h('span', {class: 'dot', 'aria-hidden': 'true'}), s.label);
}

/** Download text as a file. */
export function downloadText(name, text, type = 'application/json') {
  const blob = new Blob([text], {type});
  const url = URL.createObjectURL(blob);
  const a = h('a', {href: url, download: name, style: 'display:none'});
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
}

/** Debounce. */
export function debounce(fn, ms = 150) {
  let t = 0;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}

/** Throttle (leading + trailing). */
export function throttle(fn, ms = 1000) {
  let last = 0, t = 0, pending = null;
  const run = () => { last = Date.now(); t = 0; const a = pending; pending = null; fn(...a); };
  const wrapped = (...a) => {
    pending = a;
    const wait = ms - (Date.now() - last);
    if (wait <= 0) { if (t) { clearTimeout(t); t = 0; } run(); }
    else if (!t) t = setTimeout(run, wait);
  };
  wrapped.flush = () => { if (t) { clearTimeout(t); run(); } };
  return wrapped;
}

/** Per-viewer UI conveniences (last video, filters…) — never required for correctness. */
const UI_KEY = 'vertex.v2.ui';
export const uiPrefs = {
  get(k, d = null) {
    try { const o = JSON.parse(localStorage.getItem(UI_KEY) || '{}'); return o && Object.hasOwn(o, k) ? o[k] : d; } catch { return d; }
  },
  set(k, v) {
    try { const o = JSON.parse(localStorage.getItem(UI_KEY) || '{}') || {}; o[k] = v; localStorage.setItem(UI_KEY, JSON.stringify(o)); } catch { /* ignore */ }
  }
};
