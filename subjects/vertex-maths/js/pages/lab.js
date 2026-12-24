// Maths Lab (#/lab[/<skill>]): Vertex Maths v1's interactive visuals (sliders, draggable points, the
// invariant checkerboard), run unchanged from lab/*.js. Setups save in this browser under v1's key.
import {h, icon} from '../ui.js';
import {href} from '../router.js';

let loading = null;
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error(`Could not load ${src}`));
    document.head.append(s);
  });
}
/** Load the v1 Lab scripts once, in order. */
export function loadLab() {
  loading ??= loadScript('lab/globals.js').then(() => loadScript('lab/lab-diagrams.js')).then(() => loadScript('lab/lab.js')).then(() => loadScript('lab/lab-more.js'))
    .catch(e => { loading = null; throw e; });
  return loading;
}

export async function render(view, ctx) {
  ctx.setTitle('Maths Lab');
  await loadLab();
  if (!ctx.isCurrent()) return null;
  const w = globalThis;
  w.refreshSavedProgress();
  const skill = w.LESSONS[ctx.params.skill] ? ctx.params.skill : (w.LESSONS[w.progress.lastLabTopic] ? w.progress.lastLabTopic : w.lessonSequence[0]);
  if (w.progress.lastLabTopic !== skill) { w.progress.lastLabTopic = skill; w.saveProgress(); }
  const box = h('div', {class: 'vx-lab'});
  box.innerHTML = w.renderLab(skill);
  const title = box.querySelector('#route-title');
  if (title) title.removeAttribute('id');
  view.append(box);
  w.routed = box;
  const stop = w.bindVisual(skill);
  ctx.onCleanup(() => { try { stop?.(); } catch { /* ignore */ } });
  box.querySelector('#lab-topic')?.addEventListener('change', e => ctx.go(href('lab', {skill: e.target.value})));
  view.append(h('p', {class: 'muted small vx-lab-note'}, icon('info', 14), ' Want the full explanation? Every topic has a narrated video, notes and practice: ',
    h('a', {href: '#/topics'}, 'browse topics'), '.'));
  return null;
}
