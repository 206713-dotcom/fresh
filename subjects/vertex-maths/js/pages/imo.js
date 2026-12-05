// IMO prep: proof-writing training. Olympiad topics with narrated videos, proof problems by area, the
// three-step plan from practice to past papers, and the official IMO archive.
import {h, icon, plural, uiPrefs} from '../ui.js';
import {rich} from '../tex.js';
import {CONTESTS, AREAS, PROBLEMS} from '../../data/problems.js';
import {allTopics} from '../catalog.js';
import {href} from '../router.js';
import * as cp from '../contest-progress.js';

const AREA_TONE = {algebra: 'violet', combinatorics: 'amber', geometry: 'mint', number: 'sky'};
const PROOF_TOPICS = ['pr-induction', 'pr-invariants', 'al-functional', 'nt-olympiad', 'al-inequalities', 'co-pigeonhole', 'co-games', 'co-graphs', 'ge-circles', 'ge-centres'];

export async function render(view, ctx) {
  ctx.setTitle('IMO prep');
  const imo = CONTESTS.find(c => c.id === 'imo');
  const proofs = PROBLEMS.filter(p => p.format === 'proof');
  const reviewed = proofs.filter(p => cp.statusOf(p.id)).length;
  const topics = PROOF_TOPICS.map(id => allTopics().find(t => t.id === id)).filter(Boolean);
  const openArea = area => { uiPrefs.set('problemFilters', {...(uiPrefs.get('problemFilters', {}) || {}), area, format: 'proof', level: '', status: ''}); ctx.go(href('problems', {contest: null})); };

  view.append(...[
    h('section', {class: 'card imo-hero'},
      h('div', null,
        h('p', {class: 'eyebrow'}, icon('sparkles', 14), 'International Mathematical Olympiad'),
        h('h1', null, 'Learn to write a proof.'),
        h('p', {class: 'lead'}, 'Build proof techniques in algebra, combinatorics, geometry and number theory. Watch the olympiad videos, write full arguments to guided problems, then take on official IMO papers.'),
        h('div', {class: 'btn-row'},
          h('button', {type: 'button', class: 'btn btn-primary', on: {click: () => openArea('')}}, icon('pen', 18), 'Start a proof problem'),
          topics[0] ? h('a', {class: 'btn btn-secondary', href: href('topic', {id: 'pr-induction', tab: 'watch'})}, icon('play', 18), 'Watch: induction & contradiction') : null,
          imo?.papers ? h('a', {class: 'btn btn-ghost', href: imo.papers[1], target: '_blank', rel: 'noopener noreferrer'}, icon('arrow', 16), imo.papers[0]) : null),
        h('p', {class: 'muted small'}, `${reviewed} of ${plural(proofs.length, 'proof problem')} reviewed`)),
      h('img', {class: 'imo-art', src: 'assets/orbital-diagram.jpg', width: '1050', height: '1050', alt: '', loading: 'lazy'})),

    topics.length ? h('section', {class: 'section', 'aria-labelledby': 'imo-t'},
      h('div', {class: 'section-head'}, h('h2', {id: 'imo-t'}, 'Olympiad toolkit'), h('a', {class: 'section-link', href: '#/topics'}, 'All topics', icon('chevron', 16))),
      h('ul', {class: 'imo-topics'}, topics.map(t => h('li', null, h('a', {class: 'card card-pad imo-topic', href: href('topic', {id: t.id})},
        h('strong', null, t.title), t.summary ? h('span', {class: 'muted small', html: rich(t.summary)}) : null,
        h('span', {class: 'imo-go small'}, icon('play', 14), 'Watch, learn, practise')))))) : null,

    h('section', {class: 'section', 'aria-labelledby': 'imo-a'},
      h('div', {class: 'section-head'}, h('h2', {id: 'imo-a'}, 'Proof problems by area')),
      h('div', {class: 'ct-grid'}, Object.entries(AREAS).map(([key, a]) => {
        const list = proofs.filter(p => p.topic === key);
        const done = list.filter(p => cp.statusOf(p.id)).length;
        return h('button', {type: 'button', class: `card ct-card tone-${AREA_TONE[key]}`, on: {click: () => openArea(key)}},
          h('span', {class: 'ct-top'}, h('span', {class: 'ct-symbol', 'aria-hidden': 'true'}, a.symbol)),
          h('h3', null, a.name), h('p', {class: 'muted'}, a.skill),
          h('span', {class: 'ct-foot muted small tnum'}, `${done} of ${plural(list.length, 'proof')} reviewed`, icon('chevron', 16)));
      }))),

    proofGuide(),
    h('section', {class: 'section', 'aria-labelledby': 'imo-p'},
      h('div', {class: 'section-head'}, h('h2', {id: 'imo-p'}, 'From practice to past papers')),
      h('ol', {class: 'how'},
        [['Build your toolkit', 'Try a warm-up in each area. After reading the solution, write down the idea that made it work, such as parity or comparing coefficients.'],
          ['Write complete arguments', 'Work through an intermediate or challenge proof before opening the hints. Compare your proof line by line with the worked proof and fix any gaps.'],
          ['Simulate an IMO day', 'Pick one day from a past paper. Give yourself 4 hours 30 minutes for three problems and write full proofs. Review the problems you left unfinished.']]
          .map(([t, x], i) => h('li', {class: 'how-step'}, h('span', {class: 'how-icon'}, icon(['bulb', 'pen', 'clock'][i], 22)), h('span', {class: 'how-num', 'aria-hidden': 'true'}, String(i + 1)), h('h3', null, t), h('p', null, x)))))].filter(Boolean));
  return null;
}

/** A short guide to writing a proof, plus your self-marks so far. */
function proofGuide() {
  const scores = Object.values(cp.get().scores || {});
  const W = {idea: 2, steps: 2, cases: 2, end: 1};
  const marks = scores.map(v => v.reduce((a, k) => a + (W[k] || 0), 0));
  const avg = marks.length ? marks.reduce((a, b) => a + b, 0) / marks.length : null;
  return h('section', {class: 'section', 'aria-labelledby': 'imo-g'},
    h('div', {class: 'section-head'}, h('h2', {id: 'imo-g'}, 'How to write a proof'),
      avg !== null ? h('span', {class: 'muted small tnum'}, `Your self-marks: average ${avg.toFixed(1)} / 7 over ${plural(marks.length, 'proof')}`) : null),
    h('div', {class: 'mk-strat'},
      h('div', {class: 'card card-pad'}, h('h3', null, 'A shape that works'),
        h('ol', {class: 'mk-tips'},
          h('li', null, h('strong', null, 'Claim. '), 'Say exactly what you will prove, in your own words.'),
          h('li', null, h('strong', null, 'Set-up. '), 'Name everything: “Let n be…”, “Suppose, for contradiction, that…”.'),
          h('li', null, h('strong', null, 'Argument. '), 'One idea per line. Each line follows from the ones before, and you say why.'),
          h('li', null, h('strong', null, 'Cases. '), 'If you split into cases, say why the cases cover everything, then do each one.'),
          h('li', null, h('strong', null, 'Conclusion. '), 'End with the statement you set out to prove, and stop.'))),
      h('div', {class: 'card card-pad'}, h('h3', null, 'Where marks are lost'),
        h('ul', {class: 'mk-tips'},
          h('li', null, 'Checking examples is not a proof: “it works for n = 1, 2, 3” proves nothing about n = 4.'),
          h('li', null, '“Clearly” and “obviously” often hide the hardest step. Write that step out.'),
          h('li', null, 'Proving the converse instead of the statement, or assuming what you want to show.'),
          h('li', null, 'Forgetting the equality case of an inequality, or the case where a number is 0 or negative.'),
          h('li', null, 'On every proof problem, use “Mark your proof out of 7” after reading the worked proof.')))));
}
