// Practicals and exam papers: the list page (#/practicals) and one practical (#/practicals/<id>).
// Static HTML only; exam answers use <details>, so no extra event handlers.
import {PAPERS, SKILLS, PRACTICALS} from './practicals.js';

import {art, pageHead} from './art.js?v=2';
import {med} from './lesson-art.js?v=1';

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = v => esc(v).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const list = (xs, tag = 'ul') => xs?.length ? `<${tag}>${xs.map(x => `<li>${inline(x)}</li>`).join('')}</${tag}>` : '';
const NAME = {bio: 'Biology', chem: 'Chemistry', phys: 'Physics'};

export {PRACTICALS};
export const practicalFor = subId => PRACTICALS.filter(p => p.sub === subId);

export function practicalsPage(id, href, subHref) {
  const p = PRACTICALS.find(x => x.id === id);
  return p ? one(p, href, subHref) : all(href);
}

function all(href) {
  return `<div class="page">${pageHead({crumbs: [['Practicals']], h: 'Practicals and papers', p: `${PRACTICALS.length} practicals with the method, the variables, safety and exam questions, and what each paper is like.`, pic: art('practicals')})}
  ${Object.entries(NAME).map(([k, name]) => {
    const ps = PRACTICALS.filter(p => p.strand === k);
    return ps.length ? `<section class="prac-strand s-${k}"><h2 class="group">${name} practicals</h2><div class="prac-grid">${ps.map(p => `<a class="prac-card panel" href="${href('practicals', p.id)}">${med(p.sub)}<small>${esc(p.sub)}</small><strong>${esc(p.title)}</strong><span>${inline(p.aim)}</span></a>`).join('')}</div></section>` : '';
  }).join('')}
  ${PAPERS.length ? `<section class="papers"><h2 class="group">Your papers</h2><p class="fine">Core candidates take Papers 1 and 3; Extended candidates take Papers 2 and 4. Everyone also takes one practical paper: 5 or 6.</p>
    <div class="paper-grid">${PAPERS.map(x => `<article class="paper panel ${/ext/i.test(x.tier) ? 'is-ext' : /core/i.test(x.tier) ? 'is-core' : ''}"><p class="kicker">${esc(x.code)}${x.tier ? ` · ${esc(x.tier)}` : ''}</p><h3>${esc(x.name)}</h3>
      <p class="paper-meta">${[x.time, x.marks != null ? `${x.marks} marks` : '', x.weight].filter(Boolean).map(esc).join(' · ')}</p>${x.what ? `<p>${inline(x.what)}</p>` : ''}</article>`).join('')}</div></section>` : ''}
  ${SKILLS.length ? `<section class="skills"><h2 class="group">Experimental skills</h2><div class="skill-grid">${SKILLS.map(s => `<details class="skill panel"><summary>${esc(s.h)}</summary>${list(s.points)}</details>`).join('')}</div></section>` : ''}</div>`;
}

function one(p, href, subHref) {
  const name = NAME[p.strand] || '';
  const same = PRACTICALS.filter(x => x.strand === p.strand), i = same.indexOf(p), prev = same[i - 1], next = same[i + 1];
  const v = p.variables;
  return `<div class="page s-${p.strand}">${pageHead({s: p.strand, crumbs: [['Practicals', href('practicals')], [esc(p.title)]], kick: `${name} practical · ${esc(p.sub)}`, h: esc(p.title), p: inline(p.aim), pic: art(p.sub)})}
  <div class="prac s-${p.strand}">
    <div class="prac-side">
      ${p.apparatus?.length ? `<section class="panel prac-box"><h3>Apparatus</h3>${list(p.apparatus)}</section>` : ''}
      ${p.safety?.length ? `<section class="panel prac-box prac-safe"><h3>Safety</h3>${list(p.safety)}</section>` : ''}
      <a class="prac-lesson" href="${subHref(p.sub)}">Read the lesson: ${esc(p.sub)}</a>
    </div>
    <div class="prac-main">
      <section class="panel prac-box"><h3>Method</h3>${list(p.method, 'ol')}</section>
      ${v ? `<section class="panel prac-box"><h3>Variables</h3><dl class="vars"><div><dt>Independent (you change)</dt><dd>${inline(v.ind)}</dd></div><div><dt>Dependent (you measure)</dt><dd>${inline(v.dep)}</dd></div>${v.ctrl?.length ? `<div><dt>Control (keep the same)</dt><dd>${list(v.ctrl)}</dd></div>` : ''}</dl></section>` : ''}
      ${p.results ? `<section class="panel prac-box"><h3>Results</h3><p>${inline(p.results)}</p></section>` : ''}
      ${p.errors?.length ? `<section class="panel prac-box"><h3>Errors and improvements</h3>${list(p.errors)}</section>` : ''}
      ${p.exam?.length ? `<section class="panel prac-box prac-exam"><h3>Exam questions</h3>${p.exam.map((x, k) => `<details><summary><span>${k + 1}</span>${inline(x.q)}</summary><p><strong>Answer:</strong> ${inline(x.a)}</p></details>`).join('')}<p class="fine">Answer in your head or on paper first, then open the mark-scheme answer.</p></section>` : ''}
    </div>
  </div>
  <nav class="lect-nav" aria-label="Other practicals">${prev ? `<a href="${href('practicals', prev.id)}"><small>Previous</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a href="${href('practicals', next.id)}"><small>Next</small><b>${esc(next.title)}</b></a>` : '<span></span>'}</nav></div>`;
}
