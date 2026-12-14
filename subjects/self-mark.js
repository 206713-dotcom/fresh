/* Fresh: "Mark it myself" for written answers. No AI and no download.
   The mark scheme opens under the answer; the student ticks the points their answer makes and saves the mark.
   A scheme that cannot be ticked point by point (levels, "up to 4 marks for…") is shown as it is, with the marks to
   choose from. Biology has its own copy of this (biology/site/app.js); the other subjects share this one.

   SelfMark.html(id, o) -> HTML to put under the answer. Ticks are kept by id, so a page may draw itself again.
     o.max      the question's marks
     o.points   [html]: one mark each, or
     o.groups   [{ title, max, points: [html] }]: parts of the scheme with their own maximum
     o.best     true: the groups are alternative routes, so the best one counts
     o.scheme   html: shown above the marks to choose from, when there are no points or groups
     o.model    html: the model answer, folded away
     o.button   class names of the page's small button
     o.on       ['0-1', …]: 'group-point' ticked already (an AI's marking), for the student to check
     o.title, o.say   other words for the heading and the instruction
     o.save     ({ score, max, hits }) => {}   hits: the ticks, in the order of o.points
   SelfMark.start(id)     forget the ticks (a new go at the question)
   SelfMark.parts(o, v)   -> { score, hits }   the sum behind it, without a page */
(function (root) {
  'use strict';
  const doc = root.document, items = new Map();
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const groupsOf = o => o.groups && o.groups.length ? o.groups : [{ max: o.max, points: o.points || [] }];
  // fewer points than marks: ticking could never reach the full mark, so the student chooses the number
  const ticks = g => (g.points || []).length > 0 && g.points.length >= g.max;

  // v: { on: Set of 'group-point', pick: { group: marks } }
  function parts(o, v) {
    const got = groupsOf(o).map((g, i) => ticks(g) ? Math.min(g.max, g.points.filter((p, j) => v.on.has(i + '-' + j)).length) : Math.min(g.max, v.pick[i] || 0));
    const score = Math.min(o.max, o.best ? Math.max(0, ...got) : got.reduce((a, b) => a + b, 0));
    return { score, hits: groupsOf(o)[0].points.map((p, j) => v.on.has('0-' + j)), got };
  }
  // saving makes sense once every part that is chosen (not ticked) has a mark
  const chosen = (o, v) => o.best || groupsOf(o).every((g, i) => ticks(g) || v.pick[i] != null);

  function groupHtml(o, v, g, i, many) {
    const head = g.title ? `<p class="sm-g">${esc(g.title)}${many ? `<small>${plural(g.max, 'mark')}</small>` : ''}</p>` : '';
    if (ticks(g)) return head + `<ul class="sm-pts">${g.points.map((p, j) => `<li><label><input type="checkbox" data-sm-tick="${i}-${j}"${v.on.has(i + '-' + j) ? ' checked' : ''}><span>${p}</span></label></li>`).join('')}</ul>`;
    const list = (g.points || []).length ? `<ul class="sm-plain">${g.points.map(p => `<li>${p}</li>`).join('')}</ul>` : '';
    return head + list + `<div class="sm-pick" role="group" aria-label="${esc((g.title ? g.title + ': ' : '') + 'your mark')}">${Array.from({ length: g.max + 1 }, (x, n) => `<button type="button" data-sm-pick="${i}-${n}" aria-pressed="${v.pick[i] === n}">${n}</button>`).join('')}</div>`;
  }
  function inner(it) {
    const { o, v } = it, gs = groupsOf(o), tick = gs.some(ticks), pick = gs.some(g => !ticks(g));
    const more = tick && !pick && !o.best && gs.length === 1 && gs[0].points.length > o.max;
    const say = o.best ? 'These are different ways to answer. Tick the points your answer makes in the one you used, then save.'
      : tick && pick ? 'Tick each point your answer makes, choose a mark for the other parts, then save.'
        : tick ? 'Tick each point your answer makes, then save.' : 'Read the mark scheme, choose the mark your answer deserves, then save.';
    return `<h5 class="sm-t">${esc(o.title || 'Compare your answer with the mark scheme')}</h5><p class="sm-say">${o.say ? esc(o.say) : say}${more ? ` The most you can get is ${plural(o.max, 'mark')}.` : ''}</p>` +
      (o.scheme ? `<div class="sm-scheme">${o.scheme}</div>` : '') + gs.map((g, i) => groupHtml(o, v, g, i, gs.length > 1 && !o.best)).join('') +
      `<div class="sm-row"><button type="button" class="${esc(o.button || 'btn small')}" data-sm-save>Save my mark</button><span class="sm-score" role="status"></span></div>` +
      (o.model ? `<details class="sm-model"><summary>Model answer</summary><div>${o.model}</div></details>` : '');
  }
  const scoreHtml = it => `<b>${parts(it.o, it.v).score} / ${it.o.max}</b> mark${it.o.max === 1 ? '' : 's'}`;

  function html(id, o) {
    const was = items.get(id), it = { o, v: was ? was.v : { on: new Set(o.on || []), pick: {} }, saved: was ? was.saved : false };
    items.set(id, it); css();
    return `<div class="sm" data-sm="${esc(id)}">${inner(it).replace('role="status"></span>', `role="status">${scoreHtml(it)}</span>`).replace('>Save my mark<', it.saved ? '>Saved ✓<' : '>Save my mark<')}</div>`;
  }
  const start = id => { items.delete(id); };

  if (doc) {
    const box = e => { const el = e.target.closest && e.target.closest('[data-sm]'); return el ? [el, items.get(el.dataset.sm)] : []; };
    const paint = (el, it) => { el.querySelector('.sm-score').innerHTML = scoreHtml(it); el.querySelector('[data-sm-save]').textContent = it.saved ? 'Saved ✓' : 'Save my mark'; };
    // in the capture phase: some cards (Chemistry's practice sets) stop their clicks before they reach the page
    doc.addEventListener('change', e => {
      const k = e.target.dataset && e.target.dataset.smTick; if (!k) return; const [el, it] = box(e); if (!it) return;
      if (e.target.checked) it.v.on.add(k); else it.v.on.delete(k);
      it.saved = false; paint(el, it);
    }, true);
    doc.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('[data-sm-pick], [data-sm-save]'); if (!b) return; const [el, it] = box(e); if (!it) return;
      if (b.dataset.smPick) {
        const [g, n] = b.dataset.smPick.split('-').map(Number); it.v.pick[g] = n; it.saved = false;
        b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b))); paint(el, it); return;
      }
      if (it.saved) return;
      if (!chosen(it.o, it.v)) { el.querySelector('.sm-score').textContent = groupsOf(it.o).length > 1 ? 'Choose a mark for every part first.' : 'Choose a mark first.'; return; }
      const r = parts(it.o, it.v); it.saved = true; paint(el, it);
      it.o.save({ score: r.score, max: it.o.max, hits: r.hits });
    }, true);
  }
  // each site's own fonts and colours, where it has them
  const CSS = `
.gp-self{margin-top:14px}.sm{display:grid;gap:10px;margin:0;text-align:left;color:inherit;--sm-a:var(--accent,currentColor);--sm-l:var(--line,var(--q-line,rgba(20,30,40,.16)))}
.sm :is(p,ul,h5){margin:0}
.sm-t{font:500 16px/1.35 var(--display,var(--q-display,system-ui,sans-serif));letter-spacing:0;text-transform:none;color:inherit}
.sm-say,.sm-score,.sm-g small{font:400 14px/1.45 var(--display,var(--q-display,system-ui,sans-serif));opacity:.78}
.sm-g{font:500 15px/1.35 var(--display,var(--q-display,system-ui,sans-serif));margin-top:4px!important}.sm-g small{margin-left:8px}
.sm-pts{list-style:none;padding:0!important;display:grid;gap:6px}.sm-pts li{margin:0;padding:0;border:0;display:block}.sm-pts li::before{content:none!important}
.sm-pts label{display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;align-items:start;margin:0;padding:9px 12px;border:1px solid var(--sm-l);border-radius:10px;font:400 16px/1.45 var(--body,var(--q-body,inherit));cursor:pointer}
.sm-pts label:hover{border-color:var(--sm-a)}.sm-pts label:has(:checked){border-color:var(--sm-a);background:color-mix(in srgb,var(--sm-a) 8%,transparent)}
.sm-pts input{width:18px!important;height:18px!important;min-height:0!important;margin:2px 0 0!important;padding:0;flex:none;accent-color:var(--sm-a)}
.sm-plain{padding-left:20px!important;font:400 16px/1.5 var(--body,var(--q-body,inherit))}
.sm-scheme{font:400 16px/1.5 var(--body,var(--q-body,inherit));white-space:pre-line;overflow-wrap:anywhere}
.sm-pick{display:flex;flex-wrap:wrap;gap:6px}
.sm-pick button{min-width:40px;height:40px;padding:0 10px;border:1px solid var(--sm-l);border-radius:10px;background:none;color:inherit;font:500 16px/1 var(--display,var(--q-display,system-ui,sans-serif));cursor:pointer}
.sm-pick button:hover{border-color:var(--sm-a)}.sm-pick button[aria-pressed="true"]{border-color:var(--sm-a);box-shadow:inset 0 0 0 1px var(--sm-a);background:color-mix(in srgb,var(--sm-a) 12%,transparent)}
.sm :is(button,input,summary):focus-visible{outline:2px solid var(--sm-a);outline-offset:2px}
.sm-row{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-top:2px}.sm-score b{font-weight:500;font-size:17px}
.sm-model summary{cursor:pointer;font:500 15px/1.4 var(--display,var(--q-display,system-ui,sans-serif))}.sm-model>div{margin-top:8px;font:400 16px/1.5 var(--body,var(--q-body,inherit))}`;
  function css() { if (!doc || doc.getElementById('sm-css')) return; const s = doc.createElement('style'); s.id = 'sm-css'; s.textContent = CSS; doc.head.appendChild(s); }

  root.SelfMark = { html, start, parts };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.SelfMark;
})(typeof window !== 'undefined' ? window : globalThis);
