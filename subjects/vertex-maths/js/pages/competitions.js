// Competitions: the contest directory (#/competitions) and one contest's page (#/contest/<id>):
// format facts, how to prepare, the level and topics that match it, official resources and its problems.
import {h, icon, plural, ring, statusChip} from '../ui.js';
import {topicStatus} from '../components/progress.js';
import {PAPERS, history} from '../mock.js';
import {CONTESTS, PROBLEMS} from '../../data/problems.js';
import {COURSES, COURSE_ORDER, courseTopics} from '../catalog.js';
import {href} from '../router.js';
import * as cp from '../contest-progress.js';

const REGIONS = [['All', 'All'], ['US', 'US'], ['UK', 'UK'], ['International', 'International'], ['Other', 'Canada & Australia']];
const TONE = {lime: 'mint', peach: 'amber', lilac: 'violet', sky: 'sky', pink: 'rose', yellow: 'amber', mint: 'mint'};
/** Which Vertex level prepares for each contest. */
export const CONTEST_LEVEL = {amc: 'intermediate', aime: 'senior', ukmt: 'intermediate', imo: 'olympiad', kangaroo: 'junior', euclid: 'senior', australian: 'intermediate', usamo: 'olympiad'};

const ext = ([label, url], cls = 'btn btn-ghost btn-sm') => h('a', {class: cls, href: url, target: '_blank', rel: 'noopener noreferrer'}, icon('arrow', 16), label);

export async function render(view, ctx) {
  if (ctx.route.name === 'contest') return contest(view, ctx);
  ctx.setTitle('Competitions');
  let region = 'All';
  const grid = h('div', {class: 'ct-grid'});
  const status = h('p', {class: 'sr-only', role: 'status'});
  const seg = h('div', {class: 'seg', role: 'group', 'aria-label': 'Filter competitions by region'});
  const draw = () => {
    const shown = CONTESTS.filter(c => region === 'All' || (region === 'Other' ? ['Canada', 'Australia'].includes(c.region) : c.region === region));
    grid.replaceChildren(...shown.map(c => {
      const n = PROBLEMS.filter(p => p.contest === c.id).length;
      const done = PROBLEMS.filter(p => p.contest === c.id && cp.statusOf(p.id)).length;
      return h('a', {class: `card ct-card tone-${TONE[c.tone] || 'violet'}`, href: href('contest', {id: c.id})},
        h('span', {class: 'ct-top'}, h('span', {class: 'ct-symbol', 'aria-hidden': 'true'}, c.symbol), h('span', {class: 'chip chip-sm chip-tone'}, c.region)),
        h('h2', null, c.name), h('p', {class: 'muted'}, c.summary),
        h('span', {class: 'ct-foot muted small tnum'}, `${done} of ${plural(n, 'problem')} done`, icon('chevron', 16)));
    }));
    status.textContent = `${plural(shown.length, 'competition')} shown.`;
  };
  for (const [id, label] of REGIONS) {
    const b = h('button', {type: 'button', class: 'seg-btn', 'aria-pressed': String(id === region)}, label);
    b.addEventListener('click', () => { region = id; for (const x of seg.children) x.setAttribute('aria-pressed', String(x === b)); draw(); });
    seg.append(b);
  }
  view.append(...[
    h('header', {class: 'page-head'}, h('div', null, h('h1', null, 'Explore competitions'),
      h('p', {class: 'lead'}, 'Find your contest, see its format, and practise problems in its style. Each page links to the official papers.'))),
    h('div', {class: 'filters card'}, h('div', {class: 'filters-row'}, seg)), status, grid, pathways()].filter(Boolean));
  draw();
  return null;
}

function contest(view, ctx) {
  const c = CONTESTS.find(x => x.id === ctx.params.id);
  if (!c) {
    ctx.setTitle('Competition not found', [{label: 'Competitions', href: '#/competitions'}]);
    view.append(h('div', {class: 'empty-state'}, h('h1', null, 'Competition not found'), h('a', {class: 'btn btn-primary', href: '#/competitions'}, 'All competitions')));
    return null;
  }
  ctx.setTitle(c.name, [{label: 'Competitions', href: '#/competitions'}]);
  const level = COURSES[CONTEST_LEVEL[c.id]];
  const problems = PROBLEMS.filter(p => p.contest === c.id);
  const tracks = [...new Set(problems.map(p => p.track))];
  const {store} = ctx;
  const onLevel = store.get().courseId === level?.id;
  view.append(...[
    h('section', {class: `card ct-hero tone-${TONE[c.tone] || 'violet'}`},
      h('div', null,
        h('p', {class: 'eyebrow'}, c.region),
        h('h1', null, c.name), h('p', {class: 'ct-full'}, c.full), h('p', {class: 'lead'}, c.description),
        h('div', {class: 'btn-row'},
          h('a', {class: 'btn btn-primary', href: href('problems', {contest: c.id})}, icon('medal', 18), `Practise ${c.name} problems`),
          c.id === 'imo' ? h('a', {class: 'btn btn-secondary', href: '#/imo'}, icon('pen', 18), 'Open IMO prep') : null)),
      h('span', {class: 'ct-symbol ct-symbol-lg', 'aria-hidden': 'true'}, c.symbol)),
    h('dl', {class: 'ct-facts'}, c.facts.map(([k, v]) => h('div', {class: 'card card-pad'}, h('dt', {class: 'muted small'}, k), h('dd', null, v)))),
    h('div', {class: 'ct-cols'},
      h('section', {class: 'card card-pad'}, h('h2', null, 'How to prepare'), h('p', null, c.approach),
        tracks.length > 1 ? h('p', {class: 'muted small'}, `Problems here are written in the style of: ${tracks.join(', ')}.`) : null),
      h('section', {class: 'card card-pad'}, h('h2', null, 'Official resources'),
        h('div', {class: 'btn-col'}, [c.source, c.papers].filter(Boolean).map(r => ext(r))))),
    level ? readiness(c, level, store.get()) : null,
    mockPapers(c),
    level ? h('section', {class: 'card card-pad ct-level'},
      h('span', {class: 'track-icon'}, icon('route', 24)),
      h('div', null,
        h('h2', null, `Train at ${level.label} level`),
        h('p', {class: 'muted'}, `${level.description} ${plural(courseTopics(level.id).length, 'topic')} with narrated videos, notes and practice.`),
        h('div', {class: 'btn-row'},
          onLevel ? h('a', {class: 'btn btn-secondary', href: '#/path'}, icon('route', 18), 'Go to my path')
            : h('button', {type: 'button', class: 'btn btn-secondary', on: {click: () => { store.setCourse(level.id); ctx.go('#/topics'); }}}, `Set my level to ${level.label}`),
          h('a', {class: 'btn btn-ghost', href: '#/test'}, icon('target', 18), 'Take the level test')))) : null].filter(Boolean));
  return null;
}

export const LEVEL_ORDER = COURSE_ORDER;

/** How ready you are: mastery across the level's topics, and the weakest ones to work on next. */
function readiness(c, level, state) {
  const topics = courseTopics(level.id);
  const rows = topics.map(t => ({t, st: topicStatus(state, t.id), p: state.topics?.[t.id]?.p ?? 0}));
  const avg = rows.length ? rows.reduce((a, r) => a + r.p, 0) / rows.length : 0;
  const counts = rows.reduce((m, r) => ((m[r.st] = (m[r.st] || 0) + 1), m), {});
  const next = rows.filter(r => r.st !== 'mastered' && r.st !== 'secure').sort((a, b) => a.p - b.p).slice(0, 4);
  return h('section', {class: 'card card-pad ct-ready', 'aria-labelledby': 'ct-r'},
    h('div', {class: 'ct-ready-top'},
      ring(avg, {size: 72, stroke: 7, label: `Readiness: ${Math.round(avg * 100)}% average mastery`, text: `${Math.round(avg * 100)}%`}),
      h('div', null,
        h('h2', {id: 'ct-r'}, `Your readiness for ${c.name}`),
        h('p', {class: 'muted'}, `Average mastery over the ${plural(topics.length, 'topic')} of ${level.label} level: ${counts.mastered || 0} mastered, ${counts.secure || 0} secure, ${counts.developing || 0} developing, ${(counts.gap || 0) + (counts.new || 0)} still to start or fix.`))),
    next.length ? h('div', null, h('h3', {class: 'side-h'}, 'Work on next'),
      h('ul', {class: 'ct-next'}, next.map(r => h('li', null, h('a', {href: href('topic', {id: r.t.id})},
        h('span', null, r.t.title), statusChip(r.st)))))) : h('p', {class: 'muted'}, 'Every topic at this level is secure or mastered. Time for mock papers!'));
}

/** The simulator papers for this contest, with your best score on each. */
function mockPapers(c) {
  const papers = PAPERS.filter(p => p.contest === c.id && !p.source?.startsWith('bank'));
  if (!papers.length) return null;
  const past = history();
  return h('section', {class: 'card card-pad ct-mocks', 'aria-labelledby': 'ct-m'},
    h('h2', {id: 'ct-m'}, 'Sit a mock paper'),
    h('p', {class: 'muted'}, 'Timed, scored with the real rules, and new every time. ', h('a', {href: `#/past-papers`}, 'Official past papers'), ' · ', h('a', {href: '#/mock/history'}, 'My mock tests')),
    h('ul', {class: 'ct-next'}, papers.map(p => {
      const mine = past.filter(a => a.paperId === p.id);
      const best = mine.reduce((m, a) => Math.max(m, a.score / a.max), -1);
      return h('li', null, h('a', {href: `#/mock/for/${c.id}`}, h('span', null, p.name, h('span', {class: 'muted small'}, ` · ${plural(p.questions, p.style === 'proof' ? 'problem' : 'question')}, ${p.minutes} min`)),
        h('span', {class: 'muted small tnum'}, best >= 0 ? `best ${Math.round(best * 100)}% · ${plural(mine.length, 'try', 'tries')}` : 'not tried')));
    })));
}

/** How the main contest pathways lead from the first round to the IMO. */
const PATHWAYS = [
  {name: 'United States (MAA)', steps: [
    ['AMC 8', 'Middle school, multiple choice. A great first contest.'],
    ['AMC 10 / AMC 12', 'Multiple choice; a high score qualifies you for the AIME.'],
    ['AIME', 'Integer answers 0–999; with your AMC score it decides USA(J)MO invitations.'],
    ['USAJMO / USAMO', 'Two days of proofs.'],
    ['IMO team', 'Chosen through further training and selection.']]},
  {name: 'United Kingdom (UKMT)', steps: [
    ['Junior / Intermediate / Senior Challenge', 'Multiple choice, sat in school.'],
    ['Kangaroos and olympiads', 'Follow-on rounds by invitation, from Junior Kangaroo to the Maclaurin olympiad.'],
    ['BMO Round 1 → Round 2', 'Full written solutions; Senior Challenge results lead here.'],
    ['IMO team', 'Chosen from BMO results through training camps and selection tests.']]}
];
function pathways() {
  return h('section', {class: 'section', 'aria-labelledby': 'pw-h'},
    h('div', {class: 'section-head'}, h('h2', {id: 'pw-h'}, 'Pathways to the IMO'), h('span', {class: 'muted small'}, 'Qualification rules change: check each organiser’s site for this year’s details.')),
    h('div', {class: 'pw-grid'}, PATHWAYS.map(pw => h('div', {class: 'card card-pad'},
      h('h3', null, pw.name),
      h('ol', {class: 'pw-steps'}, pw.steps.map(([t, x]) => h('li', null, h('strong', null, t), h('span', {class: 'muted small'}, x))))))));
}
