/* Blueprint weak spots: reads the student's own answers on this device (quick questions and written answers) and
   shows which lessons need work most, the questions they got wrong, and a map of every lesson by how well it is going. */
import { esc, plural, ARROW, store, KEYS, UNITS, UNIT, EDITIONS, ed, lessonsNow, sheetNo, mcqMap, writtenMap, mcqNow, writtenNow } from './core.js?v=11';
import { crumbs, head } from './ui.js?v=11';

// one lesson: quick questions right last time, best written score, put together (a written mark counts double)
export function lessonState(l, M = mcqMap(), W = writtenMap(), wq = null) {
  const qs = (l.mcq || []).filter(q => M[q.id]), right = qs.filter(q => M[q.id].lastOk).length;
  const ws = (wq || writtenNow()).filter(q => q.lesson === l.id), done = ws.filter(q => (W[q.id] || []).length);
  const wbest = done.map(q => Math.max(...W[q.id].map(a => a.score / Math.max(1, a.max))));
  const n = qs.length + done.length * 2, got = right + wbest.reduce((a, b) => a + b, 0) * 2;
  const pct = n ? got / n : null, tries = qs.length + done.length;
  const st = pct == null ? 'new' : pct >= 0.8 ? 'strong' : pct >= 0.55 ? 'mid' : 'weak';
  const worstW = done.slice().sort((a, b) => wbest[done.indexOf(a)] - wbest[done.indexOf(b)])[0] || ws.find(q => !(W[q.id] || []).length) || null;
  return { l, pct, st, tries, right, mcqTried: qs.length, mcqAll: (l.mcq || []).length, wDone: done.length, wAll: ws.length, wAvg: wbest.length ? wbest.reduce((a, b) => a + b, 0) / wbest.length : null, worstW };
}
export function weakSummary() {
  const M = mcqMap(), W = writtenMap(), wq = writtenNow();
  const S = lessonsNow().map(l => lessonState(l, M, W, wq));
  const mistakes = mcqNow().filter(q => M[q.id] && !M[q.id].lastOk).length;
  const notFull = wq.filter(q => (W[q.id] || []).length && !W[q.id].some(a => a.score >= a.max)).length;
  return { S, mistakes, notFull };
}

const LABEL = { strong: 'Strong', mid: 'Getting there', weak: 'Needs work', new: 'Not tried yet' };

export function vWeak(view) {
  document.title = 'Weak spots · Blueprint';
  const { S, mistakes, notFull } = weakSummary();
  const count = k => S.filter(s => s.st === k).length, tried = S.filter(s => s.st !== 'new');
  // the ones to fix first: lowest score, with a little more trust in lessons tried more often
  const fix = tried.filter(s => s.st !== 'strong').sort((a, b) => (a.pct - b.pct) || (b.tries - a.tries)).slice(0, 6);
  const pc = s => s.pct == null ? '–' : Math.round(s.pct * 100) + '%';
  const card = s => `<article class="wk-card is-${s.st}" style="--hue:${UNIT[s.l.unit].hue}">
      <div class="wk-top"><span class="wk-no">${sheetNo(s.l)}</span><b>${esc(s.l.title)}</b><span class="wk-pct">${pc(s)}</span></div>
      <span class="wk-why">${[s.mcqTried ? `${s.right} / ${s.mcqTried} quick questions right` : '', s.wDone ? `written answers ${Math.round(s.wAvg * 100)}% on average` : ''].filter(Boolean).join(' · ')}</span>
      <div class="wk-do"><a class="btn sm" href="#${esc(s.l.id)}">Read the sheet</a>${s.mcqAll ? `<a class="btn sm ghost" href="#practise/mcq/${esc(s.l.id)}">${plural(s.mcqAll, 'question')}</a>` : ''}${s.worstW ? `<a class="btn sm ghost" href="#practise/written/${esc(s.worstW.id)}">Written question</a>` : ''}</div>
    </article>`;
  const bar = ['strong', 'mid', 'weak', 'new'].map(k => { const n = count(k); return n ? `<i class="is-${k}" style="flex:${n}" title="${LABEL[k]}: ${n}"></i>` : ''; }).join('');
  view.innerHTML = `<div class="page">${crumbs([['#practise', 'Practise'], ['', 'Weak spots']])}${head('Practise', 'Weak spots', `What to fix next for <b>${esc(EDITIONS[ed()].label)}</b>, worked out from your own answers on this device. The more questions you do, the sharper it gets.`)}
    <section class="wk-sum panel">
      <div class="wk-bar" aria-hidden="true">${bar}</div>
      <ul class="wk-key">${['strong', 'mid', 'weak', 'new'].map(k => `<li class="is-${k}"><i></i><b>${count(k)}</b> ${LABEL[k].toLowerCase()}</li>`).join('')}</ul>
    </section>
    <div class="wk-quick">
      <a class="job" href="#practise/mcq/mistakes"><b>Redo my mistakes</b><span>${mistakes ? `${plural(mistakes, 'quick question')} you got wrong last time, mixed up.` : 'No mistakes saved yet. Questions you get wrong will wait for you here.'}</span><small>${mistakes ? 'Start ' + ARROW : 'Nothing to redo'}</small></a>
      <a class="job" href="#practise/written" data-wk-part><b>Written answers to improve</b><span>${notFull ? `${plural(notFull, 'question')} where you did not get full marks yet.` : 'Answers without full marks will be listed here.'}</span><small>${notFull ? 'Open the list ' + ARROW : 'None yet'}</small></a>
      <a class="job" href="#practise/mcq"><b>Mixed set of 10</b><span>Questions from every unit, to find more weak spots.</span><small>Start ${ARROW}</small></a>
    </div>
    <h2 class="sec-h">Fix these first</h2>
    ${fix.length ? `<div class="wk-grid">${fix.map(card).join('')}</div>` : `<div class="empty-sheet"><b>${tried.length ? 'Nothing weak right now.' : 'No answers yet.'}</b><p>${tried.length ? 'Every lesson you have tried is strong. Try lessons you have not done yet on the map below.' : 'Do a <a href="#practise/mcq">set of 10 quick questions</a> or a <a href="#practise/written">written answer</a>, then come back: the lessons that need work will be listed here.'}</p></div>`}
    <h2 class="sec-h">Every lesson</h2>
    <p class="wk-note">Tap a lesson to open its sheet. Colours: <span class="wk-dot is-strong"></span> strong, <span class="wk-dot is-mid"></span> getting there, <span class="wk-dot is-weak"></span> needs work, <span class="wk-dot is-new"></span> not tried.</p>
    ${UNITS.map(u => { const us = S.filter(s => s.l.unit === u.key); return us.length ? `<h3 class="wk-unit" style="--hue:${u.hue}">${u.n} · ${esc(u.title)}</h3><div class="wk-map">${us.map(s => `<a class="wk-tile is-${s.st}" href="#${esc(s.l.id)}" title="${esc(s.l.title)}: ${LABEL[s.st]}${s.pct != null ? ' (' + pc(s) + ')' : ''}"><span>${sheetNo(s.l)}</span><b>${esc(s.l.title)}</b><small>${s.pct != null ? pc(s) : LABEL.new}</small></a>`).join('')}</div>` : ''; }).join('')}
  </div>`;
  const part = view.querySelector('[data-wk-part]');
  if (part) part.addEventListener('click', () => { const x = store.get(KEYS.ui, {}); x.wr = { unit: '', src: '', st: 'part' }; store.set(KEYS.ui, x); });
}
