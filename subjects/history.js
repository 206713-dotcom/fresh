import { mountTimelines } from './history-timelines.js?v=2';
import { detail, exhibit, exhibits, framed, hang, mountExhibits } from './history-exhibits.js?v=3';
import { mountHall } from './history-hall.js?v=2';
import { gallerySources, glossary, interpretations, misconceptionQuestions, turningPoints } from './history-gallery-content.js?v=archive';
import { documentSets } from './history-mock-sources.js?v=2027';
import { expandHistoryRecall } from './history-recall-expansion.js?v=section-filters';
import { paperFourModels } from './history-paper-four-models.js';
import { skillMarking } from './history-skills-marking.js';
import { core, depths, prescribed } from './history-content.js';
import { modelAnswers, questions } from './history-practice.js';

import { levelsFor, makeHistoryTask } from './history-mark-rubric.mjs';
import { recallQuestions, studyTopics } from './history-study.js?v=section-filters';
import { paperFourMocks } from './history-mocks.js?v=source-desk';
import { examYears, courseworkSyllabus, overviewPrompts } from './history-coursework.js?v=gallery-upgrades';
import { mountQuiz, readPrompt } from './history-quiz.js?v=gallery-2';
import { loadAnswerPhoto, mountBackup, mountResearchLog, recallKey, nextReview } from './history-workspace.mjs';

const byId = (id) => document.getElementById(id);
mountExhibits();
const storageKey = 'fresh.history.0470.v1';
let stored = {};
try {
  stored = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // Study tools remain usable when browser storage is unavailable.
}
const state = { course: {}, completed: {}, review: {}, drafts: {}, mockRuns: {}, flashcardProgress: {}, practiceSelections: {}, flashcardRatings: {}, quizMistakes: {}, quizStats: {}, researchEntries: [], last: '', ...stored };
const form = byId('history-form');
const search = byId('history-search');
const find = byId('history-find');
const practiceLinks = [...document.querySelectorAll('.history-practice-nav a')];
const studyTopicRoutes = new Map();
const topicGroups = [
  ['a', 'Core option A', core.A, 'Nineteenth century'],
  ['b', 'Core option B', core.B, 'Twentieth century'],
  ['depth', 'Depth studies', Object.values(depths), 'Your school chooses one']
];
const allTopics = topicGroups.flatMap(([, , topics]) => topics);
const topicTitles = Object.fromEntries(allTopics.map(([id, title]) => [id, title]));
let extraRecall;
let flashcardsLoaded = false;
function recallBank() {
  return extraRecall ??= expandHistoryRecall(studyTopics);
}

function randomOther(size, current) {
  if (size < 2) return 0;
  const offset = Math.floor(Math.random() * (size - (current >= 0 ? 1 : 0)));
  return current >= 0 && offset >= current ? offset + 1 : offset;
}

function courseTopics() {
  const { core: option, depth } = state.course;
  return [...(core[option] || [...core.A, ...core.B]), ...(depths[depth] ? [depths[depth]] : Object.values(depths))];
}

function link(text, href, className) {
  const anchor = element('a', text, className);
  anchor.href = href;
  if (/^https?:/.test(href)) { anchor.target = '_blank'; anchor.rel = 'noopener'; }   // another website: the answer being written stays open
  return anchor;
}

function topicSelector(topics, label, selected, groups = []) {
  const field = element('label', label, 'history-writing');
  const select = element('select');
  addOptions(select, topics);
  for (const [name, entries] of groups) {
    if (!entries.length) continue;
    const group = element('optgroup');
    group.label = name;
    addOptions(group, entries);
    select.append(group);
  }
  if ([...select.options].some((option) => option.value === selected)) select.value = selected;
  field.append(select);
  return { field, select };
}

function addOptions(container, entries) {
  for (const [id, name] of entries) {
    const option = element('option', name);
    option.value = id;
    container.append(option);
  }
}

function groupedTopicSelector(label, selected, first = []) {
  const courseIds = new Set(courseTopics().map(([id]) => id));
  const groups = topicGroups.map(([, name, topics]) => [name, topics.filter(([id]) => courseIds.has(id))]);
  const other = allTopics.filter(([id]) => !courseIds.has(id));
  return topicSelector(first, label, selected, [...groups, ['Other syllabus topics', other]]);
}

function loadStudySections(select, topic, savedSection) {
  select.replaceChildren();
  addOptions(select, [['all', 'All lessons'], ...(studyTopics[topic] || []).map(({ title }, index) => [String(index), (index + 1) + '. ' + title])]);
  select.value = [...select.options].some(({ value }) => value === savedSection) ? savedSection : 'all';
  select.disabled = select.options.length < 2;
}

function matchingText(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’‘]/g, "'").trim().toLowerCase();
}

function toolLinks(topic, current) {
  const nav = element('nav', '', 'history-section-links history-topic-tools');
  nav.setAttribute('aria-label', 'More ways to study ' + topicTitles[topic]);
  const destinations = [
    ['notes', 'Notes'],
    ['flashcards', 'Flashcards'],
    ['paper-1', 'Written questions'],
    ['quiz', 'Quiz']
  ];
  for (const [view, label] of destinations) {
    if (view === current) continue;
    const href = view === 'notes' ? '#history-topic-' + topic : '#history-' + view + '/' + topic;
    const anchor = link(label, href, 'gallery-button');
    anchor.setAttribute('aria-label', label + ' for ' + topicTitles[topic]);
    nav.append(anchor);
  }
  return nav;
}

function rememberToolTopic(view, topic) {
  const [route] = location.hash.slice(1).split('/');
  if (route !== view) return;
  window.history.replaceState(null, '', '#' + view + (topic === 'all' ? '' : '/' + topic));
}

const topicPreviews = {
  revolutions: ['movement', 'Reform, rebellion and the conservative response'],
  italy: ['territory', 'Piedmont, Garibaldi and the unification of Italy'],
  'german-unification': ['territory', 'Prussia and the creation of the German Empire'],
  'civil-war': ['rivalry', 'Slavery, secession and the fight to preserve the Union'],
  empires: ['globe', 'Imperial rivalry, expansion and resistance'],
  'ww1-origins': ['rivalry', 'Alliances, Balkan tensions and the July Crisis'],
  versailles: ['settlement', 'The peacemakers’ aims and the terms imposed on Germany'],
  league: ['globe', 'Collective security, diplomacy and the limits of sanctions'],
  'outbreak-1939': ['rivalry', 'Appeasement, German expansion and the invasion of Poland'],
  'cold-war': ['rivalry', 'The wartime alliance breaks down over Europe'],
  containment: ['globe', 'US policy in Korea, Cuba and Vietnam'],
  'eastern-europe': ['movement', 'Soviet control, resistance and reform'],
  ww1: ['territory', 'Trench warfare, global fronts and the armistice'],
  germany: ['movement', 'From the Weimar Republic to dictatorship and war'],
  russia: ['movement', 'Revolution, civil war and Stalin’s rule'],
  usa: ['economy', 'The boom, the Great Depression and the New Deal'],
  ww2: ['territory', 'Turning points, occupation and Allied victory'],
};


function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    byId('history-status').textContent = 'Browser storage is unavailable. Changes may be lost when you leave.';
  }
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function action(text, handler) {
  const button = element('button', text, 'history-action');
  button.type = 'button';
  button.addEventListener('click', handler);
  return button;
}

/* ---------- the lessons (history-lessons/<topic>.json, format in FORMAT.md there): the story of each section, its
   key dates, why it matters, a model 10-mark answer with what each paragraph earns, and a common mistake; a timeline
   of the whole topic goes under the overview. Loaded when the topic opens; the key facts stay as they were. ---------- */
const lessonCache = {};
let landed;   // where a link to one lesson put the page: the lessons arrive a moment later and push it down
function addLessons(id, notes) {
  const got = lessonCache[id] ??= fetch('history-lessons/' + id + '.json?v=4').then((r) => (r.ok ? r.json() : null)).catch(() => null);
  got.then((L) => {
    if (!L || !Array.isArray(L.sections) || notes.dataset.topic !== id || notes.querySelector('.history-lesson')) return;
    const place = landed?.hash === location.hash && Math.abs(scrollY - landed.y) < 60 ? landed.target : null;
    const timeline = element('details', '', 'history-timeline-block');
    timeline.open = innerWidth > 700;   // on a phone it opens with a tap
    const timelineHead = element('summary');
    timelineHead.append(element('h2', 'Timeline'), element('span', L.sections.reduce((n, s) => n + (s.dates || []).length, 0) + ' key dates in order'));
    timeline.append(timelineHead);
    const key = element('ul', '', 'history-tl-key');   // which section each dot belongs to
    L.sections.forEach((s, i) => { const li = element('li', s.title); li.dataset.part = String(i % 4); key.append(li); });
    timeline.append(key);
    const line = element('ol', '', 'history-tl');
    // in date order across the sections: year, then month, then day ("30 January 1933", "1925–1926", "May–July 1933")
    const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const when = (t) => { const s = String(t), y = +(s.match(/\d{4}/) || [9999])[0], m = s.toLowerCase().match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/), d = s.match(/^(\d{1,2})\s/);
      return y * 10000 + (m ? MONTHS.indexOf(m[1]) + 1 : 0) * 100 + (d ? +d[1] : 0); };
    L.sections.flatMap((s, i) => (s.dates || []).map(([at, what], k) => ({ at, what, i, k, t: when(at) })))
      .sort((a, b) => a.t - b.t || a.i - b.i || a.k - b.k)
      .forEach(({ at, what, i }) => {
        const item = element('li', '', 'history-tl-item');
        item.dataset.part = String(i % 4);
        item.title = L.sections[i].title;
        item.append(element('b', at), element('span', what));
        line.append(item);
      });
    timeline.append(line);
    notes.querySelector('.history-topic-lessons').after(timeline);
    L.sections.forEach((s, i) => {
      const box = notes.querySelector('.history-note-section[data-lesson="' + i + '"]');
      if (!box) return;
      const facts = box.querySelector('.history-key-facts');
      const lesson = element('div', '', 'history-lesson');
      const story = element('div', '', 'history-story');
      for (const para of String(s.story || '').split(/\n\s*\n/)) {
        const p = element('p');   // **key words** are marked
        para.split('**').forEach((t, n) => p.append(n % 2 ? element('strong', t) : t));
        story.append(p);
      }
      lesson.append(element('h2', 'The story'), story);
      if (s.dates?.length) {   // this lesson's own dates, in its colour on the topic's timeline
        const dates = element('ol', '', 'history-tl');
        for (const [at, what] of s.dates) { const li = element('li', '', 'history-tl-item'); li.dataset.part = String(i % 4); li.append(element('b', at), element('span', what)); dates.append(li); }
        lesson.append(element('h2', 'Key dates'), dates);
      }
      if (Array.isArray(s.points) && s.points.length) {
        const points = element('ul', '', 'history-points');
        for (const { k, t } of s.points) {
          const li = element('li');
          li.dataset.kind = k;
          li.append(element('b', k), element('span', t));
          points.append(li);
        }
        lesson.append(element('h2', 'Why it matters'), points);
      }
      box.insertBefore(lesson, facts);
      if (facts) box.insertBefore(element('h2', 'Key facts'), facts);
      if (s.model && Array.isArray(s.model.paras)) {
        const model = element('details', '', 'history-model');
        model.append(element('summary', 'A model 10-mark answer, marked'));
        model.append(element('p', s.model.q, 'history-model-q'));
        const paras = element('ol', '', 'history-model-paras');
        for (const { text, note } of s.model.paras) {
          const li = element('li');
          li.append(element('p', text), element('small', note));
          paras.append(li);
        }
        model.append(paras, element('p', s.model.level, 'history-model-level'));
        box.append(model);
      }
      if (s.mistake) {
        const fix = element('div', '', 'history-fix');
        const not = element('p', '', 'history-fix-not'), yes = element('p', '', 'history-fix-yes');
        not.append(element('b', 'Not this'), document.createTextNode(s.mistake.not));
        yes.append(element('b', 'Write this'), document.createTextNode(s.mistake.write));
        fix.append(not, yes, element('small', s.mistake.why));
        box.append(fix);
      }
      box.append(checkYourself(id, i));
    });
    place?.scrollIntoView({ block: 'start', behavior: 'instant' });   // unless the student has scrolled on already
  });
}

// one multiple-choice answer, from the MCQs or a lesson's Check yourself: the topic's totals (the Planner reads them) and
// the questions to go over again. The caller saves.
function recordAnswer([id, question], ok, chosen) {
  const stats = state.quizStats[id] ??= { attempted: 0, correct: 0 };
  stats.attempted++;
  if (ok) { stats.correct++; delete state.quizMistakes[recallKey(id, question)]; }
  else state.quizMistakes[recallKey(id, question)] = { id, question, chosen };
  renderReview();
}

/* Check yourself at the end of each lesson: its five recall questions, answered one tap at a time, each with the
   reason. They count in the MCQ totals and missed ones go into Review, as in the quiz; 4 of 5 ticks the lesson
   (`lessonsDone`, "<topic>/<n>"), shown on the Topics page. */
function checkYourself(id, index) {
  const wrap = element('section', '', 'history-check');
  const rows = recallQuestions.filter((row) => row[0] === id && row[5] === index);
  const key = id + '/' + index;
  const result = element('p', '', 'history-check-result');
  result.setAttribute('role', 'status');
  if (rows.length) {
    wrap.append(element('h2', 'Check yourself'), element('p', rows.length + ' quick questions on this lesson. Tap an answer.', 'history-check-lede'));
    let answered = 0, right = 0;
    rows.forEach(([, question, choices, correct, explanation], n) => {
      const card = element('div', '', 'history-check-q');
      card.append(element('p', (n + 1) + '. ' + question, 'history-check-stem'));
      const options = element('div', '', 'history-check-options');
      const why = element('p', '', 'history-check-why');
      why.hidden = true;
      choices.forEach((choice, c) => {
        const button = element('button', choice);
        button.type = 'button';
        button.addEventListener('click', () => {
          const ok = c === correct;
          for (const other of options.children) other.disabled = true;
          button.classList.add(ok ? 'is-right' : 'is-wrong');
          options.children[correct].classList.add('is-right');
          why.textContent = (ok ? 'Right. ' : 'Not quite: ' + choices[correct] + '. ') + explanation;
          why.hidden = false;
          if (ok) right++;
          recordAnswer([id, question], ok, choice);
          if (++answered === rows.length) {
            const passed = right >= Math.min(4, rows.length);
            if (passed) { (state.lessonsDone ??= {})[key] = true; markDone(id); }
            result.textContent = right + ' of ' + rows.length + (passed ? ' right. Lesson done.' : ' right. Read the lesson again, then try more questions on it.');
            result.classList.toggle('is-done', passed);
          }
          save();
        });
        options.append(button);
      });
      card.append(options, why);
      wrap.append(card);
    });
    if (state.lessonsDone?.[key]) { result.textContent = 'Done before. Try them again any time.'; result.classList.add('is-done'); }
    wrap.append(result);
  }
  wrap.append(link('More questions on this lesson', '#history-quiz/' + id + '/section-' + (index + 1), 'gallery-button history-more-questions'));
  return wrap;
}

function reveal(label, text) {
  const details = element('details');
  details.append(element('summary', label), element('p', text));
  return details;
}

function galleryObject(id) {
  const source = gallerySources[id];
  if (!source) return null;
  const section = element('section', '', 'history-extra history-gallery-object');
  const title = element('h2', source.title);
  title.id = 'history-note-source';
  title.tabIndex = -1;
  const figure = element('figure');
  if (source.image) {
    const image = element('img');
    image.src = source.image;
    image.alt = source.alt;
    image.loading = 'lazy';
    figure.append(image);
    if (source.imageRef) figure.append(link(source.imageCredit, source.imageRef));
  }
  const credit = element('figcaption', source.credit + ' ');
  credit.append(link('View archive record and rights information', source.url));
  figure.append(credit);
  const related = element('p', 'Related notes: ');
  for (const topic of source.related) related.append(link(topicTitles[topic], '#history-topic-' + topic), ' ');
  const issues = 'https://github.com/206713-dotcom/fresh/issues/new?title=History%3A%20' + encodeURIComponent(source.title);
  section.append(title, figure, element('p', source.prompt), related,
    link('Investigate the archival source', '../study-workspaces/?subject=history#archive'),
    link('Report a source or link issue', issues));
  return section;
}

/* A topic's page: its overview, then one lesson at a time, then Build an argument. Each is a part of the same page, so the
   old addresses still work: #history-topic-<id> (the overview), /section-<n> (a lesson), /argument, and /focus and /source,
   which are places on the overview. */
function partsOf(id) {
  return [['', 'Overview'], ...studyTopics[id].map(({ title }, index) => ['section-' + (index + 1), title, index + 1]), ['argument', 'Build an argument']];
}

function lessonList(id, pictures = false) {
  const list = element('ol', '', 'history-topic-lessons' + (pictures ? ' has-pictures' : ''));
  const { number } = topicPlace(id);
  studyTopics[id].forEach((section, index) => {
    const li = element('li');
    const a = link('', '#history-topic-' + id + '/section-' + (index + 1));
    if (pictures) { const frame = element('span', '', 'hx-frame'); frame.innerHTML = detail(id, index); a.append(frame); }
    a.append(element('span', '', 'history-topic-dot'), element('b', number + '.' + (index + 1)), element('span', section.title));
    li.dataset.lesson = id + '/' + index;
    if (state.lessonsDone?.[id + '/' + index]) li.classList.add('is-done');
    li.append(a);
    list.append(li);
  });
  return list;
}

// a lesson just ticked: its tick on this page, and on the Topics page when that is next opened
function markDone(id) {
  for (const li of document.querySelectorAll('#history-notes [data-lesson^="' + id + '/"]')) li.classList.toggle('is-done', Boolean(state.lessonsDone?.[li.dataset.lesson]));
  wayOn(id, document.querySelector('#history-notes-content .history-part:not([hidden])')?.dataset.part || '');
}

function buildTopic(id) {
  const [, title, overview, question, advice] = allTopics.find(([topic]) => id === topic);
  const notes = byId('history-notes-content');
  notes.dataset.topic = id;
  const place = topicPlace(id);
  const lessons = studyTopics[id];
  byId('history-notes').dataset.room = place.key;   // the wall's colour: green, blue or red, by group
  // the left list: the other topics in this group, then where else to go
  const siblings = element('ol', '', 'history-rail-topics');
  for (const [index, [topic, name]] of place.topics.entries()) {
    const li = element('li');
    const a = link('', '#history-topic-' + topic);
    a.append(element('b', String(index + 1)), element('span', name));
    if (topic === id) a.setAttribute('aria-current', 'page');
    li.append(a);
    siblings.append(li);
  }
  const goTo = element('nav', '', 'history-rail-go');
  goTo.setAttribute('aria-label', 'Go to');
  goTo.append(element('p', 'Go to', 'history-label'), link('Flashcards', '#history-flashcards/' + id),
    link('Quiz', '#history-quiz/' + id), link('Written questions', '#history-paper-1/' + id), link('All topics', '#history-topics'));
  byId('history-lesson-rail').replaceChildren(element('p', place.name, 'history-label'), siblings, goTo);
  // the right list: what is in this topic, the open part lit
  const contents = element('nav', '', 'history-notes-contents');
  contents.setAttribute('aria-label', 'In this topic');
  const list = element('ol');
  for (const [part, name, number] of partsOf(id)) {
    const li = element('li');
    const a = link('', '#history-topic-' + id + (part && '/' + part));
    if (number) { a.append(element('b', String(number))); li.dataset.lesson = id + '/' + (number - 1); li.classList.toggle('is-done', Boolean(state.lessonsDone?.[li.dataset.lesson])); }
    a.append(element('span', name));
    li.append(a);
    list.append(li);
  }
  contents.append(element('p', 'In this topic', 'history-label'), list);
  byId('history-lesson-toc').replaceChildren(contents);

  const start = element('section', '', 'history-part');
  start.dataset.part = '';
  const first = element('div', '', 'history-first-look');
  first.append(element('p', 'First look', 'history-label'), element('p', overview));
  start.append(first, element('h2', 'Lessons'), lessonList(id, true));
  if (overviewPrompts[id]) {
    const focus = element('section', '', 'history-extra');
    const heading = element('h2', 'Focus questions');
    heading.id = 'history-note-focus';
    heading.tabIndex = -1;
    focus.append(heading);
    for (const [prompt, guidance] of overviewPrompts[id]) focus.append(reveal(prompt, guidance));
    focus.append(element('p', 'Adapted from the 2025–7 IGCSE History Overview.', 'history-small'));
    start.append(focus);
  }
  if (glossary[id]) {
    const terms = element('dl', '', 'history-key-facts');
    for (const [term, example] of glossary[id]) { const pair = element('div'); pair.append(element('dt', term), element('dd', example)); terms.append(pair); }
    start.append(element('h2', 'Key terms'), terms);
  }
  if (turningPoints[id]) {
    const timeline = element('ol', '', 'history-turning');
    for (const [date, event] of turningPoints[id]) { const li = element('li'); li.append(element('b', date), element('span', event)); timeline.append(li); }
    start.append(element('h2', 'Turning points'), timeline);
  }
  if (interpretations[id]) {
    const [one, two, challenge] = interpretations[id];
    start.append(element('h2', 'Compare interpretations'), element('p', one), element('p', two), element('p', challenge));
  }
  if (id === 'versailles') versaillesLesson(start);
  const source = galleryObject(id);
  if (source) start.append(source);
  start.append(element('h2', 'Practise this topic'), toolLinks(id, 'notes'));
  notes.replaceChildren(start);

  for (const [index, { title: sectionTitle, facts }] of lessons.entries()) {
    const section = element('section', '', 'history-part history-note-section');
    section.dataset.part = 'section-' + (index + 1);
    section.dataset.lesson = String(index);
    section.setAttribute('aria-label', sectionTitle);
    const evidence = element('dl', '', 'history-key-facts');
    for (const { answer, explanation } of facts) { const pair = element('div'); pair.append(element('dt', answer), element('dd', explanation)); evidence.append(pair); }
    section.append(evidence);
    notes.append(section);
  }
  addLessons(id, notes);

  const argument = element('section', '', 'history-part');
  argument.dataset.part = 'argument';
  const actions = element('div', '', 'history-notes-actions');
  actions.append(studiedButton(id));
  if (id !== 'versailles') actions.append(flagButton('topic-' + id, title));
  argument.append(element('h2', question, 'history-question'),
    ...markedWriting('notes-writing-' + id, 'Your answer', topicDrill(id, question, advice)), actions);
  const end = element('div');   // the way on, drawn by nav.js
  end.dataset.fnEnd = '';
  notes.append(argument, end);
}

/* The way on (nav.js): the lessons of the topic, then Build an argument, then the next topic's first lesson. A student who
   has chosen a course goes round that course only. */
function wayOn(id, open) {
  document.body.style.setProperty('--tone', { a: '#1d5944', b: '#244f80', depth: '#862f27' }[topicPlace(id).key]);
  const mine = courseTopics();
  const round = mine.some(([topic]) => topic === id) ? mine : allTopics;
  const at = round.findIndex(([topic]) => topic === id);
  const step = (topic, [part, name, number]) => ({
    href: '#history-topic-' + topic + (part && '/' + part), title: name, code: number ? topicPlace(topic).number + '.' + number : '',
    pic: number ? detail(topic, number - 1) : exhibit(topic), done: Boolean(number && state.lessonsDone?.[topic + '/' + (number - 1)]), on: topic === id && part === open
  });
  const parts = partsOf(id), here = parts.findIndex(([part]) => part === open);
  const beside = round[at - 1] && partsOf(round[at - 1][0]);
  const ahead = round[at + 1];
  const [, name, number] = parts[here];
  window.FreshNav?.lesson({
    head: '#history-notes-title',
    up: here ? { href: '#history-topic-' + id, title: topicTitles[id] } : { href: '#history-topics', title: 'History' },
    code: number ? topicPlace(id).number + '.' + number : '', title: here ? name : topicTitles[id],
    list: parts.slice(1).map((part) => step(id, part)),
    prev: here > 1 ? step(id, parts[here - 1]) : here && beside ? step(round[at - 1][0], beside[beside.length - 1]) : null,
    next: here + 1 < parts.length ? step(id, parts[here + 1]) : ahead ? { ...step(ahead[0], partsOf(ahead[0])[1]) } : null
  });
}

function openTopic(id, sectionId = '') {
  const hash = '#history-topic-' + id + (sectionId ? '/' + sectionId : '');
  if (location.hash !== hash) {
    location.hash = hash;
    return;
  }
  const notes = byId('history-notes-content');
  if (notes.dataset.topic !== id) buildTopic(id);
  const title = topicTitles[id];
  const place = topicPlace(id);
  const parts = partsOf(id);
  const at = Math.max(0, parts.findIndex(([part]) => part === sectionId));
  const [open, name, number] = parts[at];
  for (const part of notes.querySelectorAll('.history-part')) part.hidden = part.dataset.part !== open;
  const heading = byId('history-notes-title');
  heading.textContent = at ? name : title;
  byId('history-notes-crumbs').replaceChildren(link('History', '#history-topics'), element('span', '›'),
    ...(at ? [link(title, '#history-topic-' + id), element('span', '›'), element('span', number ? 'Lesson ' + number : name)] : [element('span', title)]));
  byId('history-notes-meta').textContent = number ? 'Lesson ' + number + ' of ' + studyTopics[id].length
    : at ? 'One question that uses the whole topic' : place.name.replace('studies', 'study') + ' · topic ' + place.number;
  let current;
  for (const shortcut of document.querySelectorAll('#history-lesson-toc a')) {
    if (shortcut.hash === '#history-topic-' + id + (open && '/' + open)) {
      shortcut.setAttribute('aria-current', 'location');
      current = shortcut;
    } else shortcut.removeAttribute('aria-current');
  }
  hang(byId('history-notes-hall'), id, number ? number - 1 : -1);
  if (state.last !== id || state.lastSection !== sectionId) {
    state.last = id;
    state.lastSection = sectionId;
    renderResume();
    save();
  }
  showView('history-notes', (at ? name + ' · ' : '') + title);
  wayOn(id, open);
  if (current) intoView(current);
  const target = ['focus', 'source'].includes(sectionId) && byId('history-note-' + sectionId);
  if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
  else window.scrollTo(0, 0);
  landed = target ? { hash, target, y: scrollY } : null;
  (target || heading).focus({ preventScroll: true });
}

function renderReview() {
  const count = Object.keys(state.completed).length;
  byId('history-progress').textContent = count === 1 ? '1 topic marked studied.' : count + ' topics marked studied.';
  const list = byId('history-review-list');
  list.replaceChildren();
  const items = Object.entries(state.review).filter(([id]) => id.startsWith('topic-') || byId('history-' + id));
  if (!items.length) list.append(element('li', 'Items you flag for review will appear here.'));
  const session = byId('history-review-session');
  const missed = Object.values(state.quizMistakes);
  const due = Object.values(state.flashcardRatings).filter(({ due }) => due <= Date.now());
  const stats = Object.values(state.quizStats);
  const attempted = stats.reduce((total, item) => total + item.attempted, 0);
  const correct = stats.reduce((total, item) => total + item.correct, 0);
  const written = Object.entries(state.drafts).filter(([id, value]) => id !== 'coursework-log' && value.trim()).length;
  session.replaceChildren(element('h2', 'Quick review'),
    element('p', missed.length + ' missed questions · ' + due.length + ' cards due · ' +
      attempted + ' quiz answers checked' + (attempted ? ' (' + Math.round(correct / attempted * 100) + '% correct)' : '') +
      ' · ' + written + ' written responses saved'),
    link('Retry missed questions', '#history-quiz/missed', 'gallery-button'),
    link('Study cards due', '#history-flashcards/due', 'gallery-button'));
  if (missed.length) {
    const details = element('details');
    const mistakes = element('ul');
    for (const { id, question, chosen } of missed.slice(0, 10)) {
      const item = element('li');
      const [stem, about] = readPrompt(question);
      item.append(link([stem, ...about].join(' '), '#history-topic-' + id), element('p', 'Your answer: ' + chosen));
      mistakes.append(item);
    }
    details.append(element('summary', 'See recent mistakes'), mistakes);
    session.append(details);
  }
  for (const [id, label] of items) {
    const item = element('li');
    const link = element('a', label);
    link.href = '#history-' + id;
    if (id.startsWith('topic-')) {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        openTopic(id.slice(6));
      });
    }
    item.append(link);
    list.append(item);
  }
}

function flagButton(id, title) {
  const button = action('', () => {
    if (state.review[id]) delete state.review[id];
    else state.review[id] = title;
    update();
    renderReview();
    save();
  });
  button.classList.add('is-quiet');
  function update() {
    button.textContent = state.review[id] ? 'Remove review flag' : 'Flag for review';
    button.setAttribute('aria-pressed', String(Boolean(state.review[id])));
  }
  update();
  return button;
}

function writing(id, labelText) {
  const wrapper = element('div', '', 'history-writing');
  wrapper.dataset.historyDraft = id;
  const label = element('label', labelText);
  const input = element('textarea');
  input.value = state.drafts[id] || '';
  input.addEventListener('input', () => {
    state.drafts[id] = input.value;
    save();
  });
  label.append(input);
  wrapper.append(label);
  if (id !== 'coursework-log') {
    const status = element('p');
    status.setAttribute('role', 'status');
    const photo = action('Use handwritten photo', async () => {
      photo.disabled = true;
      status.textContent = '';
      try {
        const importer = await loadAnswerPhoto();
        if (!wrapper.hidden && !wrapper.closest('[hidden]')) importer.open(input, {
          replace: () => input.dispatchEvent(new Event('input', { bubbles: true }))
        });
      } catch {
        status.textContent = 'The photo tool could not load. Try again or type your answer.';
      } finally {
        photo.disabled = input.readOnly;
      }
    });
    photo.dataset.historyPhoto = '';
    photo.classList.add('is-quiet');
    wrapper.append(photo, status);
  }
  return wrapper;
}

function versaillesLesson(card) {
  card.append(element('h2', 'From armistice to treaty'));
  const photo = element('figure', '', 'history-photo');
  const image = element('img');
  image.src = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/The_Big_Four.jpg/960px-The_Big_Four.jpg';
  image.alt = 'Lloyd George, Orlando, Clemenceau and Wilson standing together at the Paris Peace Conference';
  image.width = 960; image.height = 695; image.loading = 'lazy'; image.referrerPolicy = 'no-referrer';
  image.addEventListener('error', () => photo.remove(), { once: true });   // where Wikimedia is blocked
  const credit = element('figcaption', 'The Paris Peace Conference, 27 May 1919. ');
  credit.append(link('Bain News Service / Library of Congress', 'https://commons.wikimedia.org/wiki/File:The_Big_Four.jpg'));
  photo.append(image, credit);
  card.append(photo);
  const timeline = element('ol');
  for (const event of [
    'November 1918 · The Armistice ended fighting on the Western Front.',
    'January 1919 · The Paris Peace Conference opened.',
    'June 1919 · Germany signed the Treaty of Versailles.'
  ]) timeline.append(element('li', event));
  card.append(timeline, element('h2', 'Evidence to use'));
  const evidence = element('ul');
  for (const fact of [
    'Germany’s army was limited to 100,000 men. France could point to this limit as protection against a renewed attack.',
    'Alsace-Lorraine returned to France, reversing the territorial loss of 1871.',
    'Article 231 established responsibility for losses and damage as the basis for reparations. The reparations total was settled separately in 1921.'
  ]) evidence.append(element('li', fact));
  card.append(evidence);
  const quiz = element('fieldset');
  quiz.append(element('legend', 'When was the treaty signed?'));
  const feedback = element('p');
  feedback.setAttribute('role', 'status');
  for (const year of ['1918', '1919', '1921']) {
    const label = element('label');
    const answer = element('input');
    answer.type = 'radio';
    answer.name = 'history-versailles-year';
    answer.addEventListener('change', () => {
      feedback.textContent = year === '1919' ? 'Correct. The treaty was signed in June 1919.' : 'Try again. The treaty came after the Armistice and before the final reparations figure.';
      if (year !== '1919' && !state.review['topic-versailles']) {
        review.click();
      }
    });
    label.append(answer, ' ' + year);
    quiz.append(label);
  }
  const review = flagButton('topic-versailles', 'The Treaty of Versailles');
  quiz.append(feedback);
  card.append(quiz, review);
}

// The first page's picture: the museum room, turned to the topic studied last (or to 1989), and the ways in on it
let hall;
function openHall() {
  const start = exhibits.findIndex(([id]) => id === state.last);
  if (hall) { if (start >= 0 && hall.last !== start) hall.show(hall.last = start); return; }
  hall = mountHall({ wow: document.querySelector('.hall-wow'), title: (id) => topicTitles[id], start: start < 0 ? exhibits.length - 1 : start });
  hall.last = start;
  for (const button of document.querySelectorAll('#history-picks button')) button.addEventListener('click', () => {
    scope = button.dataset.scope; search.value = ''; renderTopics(); byId('history-topic-scope').scrollIntoView({ block: 'start' });
    byId('history-topic-scope').querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  });
}

// The one clear start on the first page: the lesson left open last time, or the first lesson of the student's course
function renderResume() {
  const last = allTopics.find(([id]) => id === state.last);
  const [id, title] = last || courseTopics()[0];
  const part = last ? state.lastSection || '' : 'section-1';
  const name = partsOf(id).find(([key]) => key === part)?.[1];
  byId('history-resume-go').textContent = last ? 'Carry on' : 'Start learning';
  const label = byId('history-resume-label');
  label.hidden = !last;
  label.textContent = part && name ? name : title;
  byId('history-resume').href = '#history-topic-' + id + (part ? '/' + part : '');
}

// A topic's place in its group (Core option A, Core option B, Depth studies): its number there, from 1
function topicPlace(id) {
  for (const [key, name, topics] of topicGroups) {
    const at = topics.findIndex(([topic]) => topic === id);
    if (at >= 0) return { key, name, number: at + 1, topics };
  }
  return { key: '', name: '', number: 0, topics: [] };
}

// A topic on the first page: its picture, its name, and its lessons to open (on a phone, only the picture and the name)
function topicCard(id, title) {
  const { number } = topicPlace(id);
  const item = element('li', '', 'history-topic-row');
  const head = link('', '#history-topic-' + id, 'history-topic-head');
  const lessons = studyTopics[id];
  const done = lessons.filter((_, index) => state.lessonsDone?.[id + '/' + index]).length;
  const name = element('strong', '', 'history-topic-title');
  name.append(element('b', String(number)), element('span', title));
  const wall = element('span', '', 'history-topic-wall');
  wall.append(framed(id));
  const words = element('span', '', 'history-topic-words');
  words.append(element('span', exhibits.find(([topic]) => topic === id)[1], 'history-topic-year'), name, element('small', (state.completed[id] ? 'Studied · ' : '') + (done ? done + ' of ' + lessons.length + ' lessons done' : lessons.length + ' lessons')));
  head.append(wall, words);
  item.append(head, lessonList(id));
  return item;
}

let scope;   // which topics the first page shows: 'course' once the student has chosen a course, or 'all', 'a', 'b', 'depth'
function renderScope() {
  const chosen = Boolean(state.course.core || state.course.depth);
  if (scope === undefined || (scope === 'course' && !chosen)) scope = chosen ? 'course' : 'all';
  byId('history-topic-scope').replaceChildren(...[...(chosen ? [['course', 'My course']] : []), ['all', 'All topics'], ['a', 'Core A'], ['b', 'Core B'], ['depth', 'Depth studies']].map(([key, name]) => {
    const button = element('button', name);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(scope === key));
    button.addEventListener('click', () => { scope = key; renderTopics(); byId('history-topic-scope').querySelector('[aria-pressed="true"]').focus({ preventScroll: true }); });
    return button;
  }));
}

function renderTopics() {
  const output = byId('history-topic-list');
  const aliases = { ww1: 'first world war', ww2: 'second world war', usa: 'united states', ussr: 'soviet', lon: 'league of nations' };
  const query = matchingText(search.value).replace(/\b(ww1|ww2|usa|ussr|lon)\b/g, key => aliases[key]);
  renderScope();
  const selected = query ? 'all' : scope;   // a search looks through every topic
  const courseIds = new Set(courseTopics().map(([id]) => id));
  output.replaceChildren();
  let count = 0;
  for (const [key, name, topics, period] of topicGroups) {
    if (['a', 'b', 'depth'].includes(selected) && key !== selected) continue;
    const grid = element('ul', '', 'history-topic-grid');
    for (const [id, title, overview] of topics) {
      if (selected === 'course' && !courseIds.has(id)) continue;
      if (query) {
        const text = [title, topicPreviews[id]?.[1], overview];
        for (const { title: section, facts } of studyTopics[id]) {
          text.push(section, ...facts.flatMap(({ answer, explanation }) => [answer, explanation]));
        }
        const haystack = matchingText(text.join(' '));
        if (!query.split(/\s+/).every((term) => haystack.includes(term))) continue;
      }
      const item = topicCard(id, title);
      if (query) {
        const terms = query.split(/\s+/);
        for (const [index, section] of studyTopics[id].entries()) {
          const excerpt = [section.title, ...section.facts.map(({ answer, explanation }) => answer + ' · ' + explanation)]
            .find(text => terms.every(term => matchingText(text).includes(term)));
          if (!excerpt) continue;
          item.append(link(excerpt.length > 145 ? excerpt.slice(0, 142) + '…' : excerpt,
            '#history-topic-' + id + '/section-' + (index + 1), 'history-search-excerpt'));
          break;
        }
      }
      grid.append(item);
      count++;
    }
    if (!grid.childElementCount) continue;
    const section = element('section', '', 'history-topic-group');
    section.dataset.group = key;
    const heading = element('h2', name);
    heading.append(element('small', key === 'depth' && state.course.depth ? '' : period));
    heading.id = 'history-topic-group-' + key;
    section.setAttribute('aria-labelledby', heading.id);
    section.append(heading, grid);
    output.append(section);
  }
  byId('history-topic-count').textContent = !query ? '' : count ? count + (count === 1 ? ' topic' : ' topics') + ' found for “' + search.value.trim() + '”' : '';
  const lessonCount = allTopics.reduce((n, [id]) => n + studyTopics[id].length, 0);
  const lessonsDone = Object.keys(state.lessonsDone || {}).length;
  byId('history-topics-done').textContent = lessonsDone + ' of ' + lessonCount + ' lessons done';
  byId('history-topics-bar').style.width = (100 * lessonsDone / lessonCount) + '%';
  if (!count) output.append(element('p', 'No lesson matches. Try another word, such as a person, a place or a date.'));
}

function studiedButton(id) {
  const button = action('', () => {
    if (state.completed[id]) delete state.completed[id];
    else state.completed[id] = true;
    update();
    renderReview();
    save();
  });
  function update() {
    button.textContent = state.completed[id] ? 'Studied · undo' : 'Mark as studied';
    button.setAttribute('aria-pressed', String(Boolean(state.completed[id])));
  }
  update();
  return button;
}

// Mark it myself (self-mark.js): the question's marking guidance, with the mark to choose.
// assess() gives a mock exam the saved mark: 0 for a blank answer, null until the student has marked it.
function markingPanel(draft, task) {
  const input = draft.querySelector('textarea');
  const id = draft.dataset.historyDraft;
  const panel = element('div', '', 'history-marking');
  const status = element('p');
  status.setAttribute('role', 'status');
  const results = element('div');
  const mine = () => state.answerFeedback?.[id];
  const button = action('Mark it myself', () => {
    if (!input.value.trim()) {
      status.textContent = 'Write an answer first.';
      input.focus();
      return;
    }
    status.textContent = '';
    window.SelfMark.start('history:' + id);
    const guidance = element('div', task.guidance);
    results.innerHTML = window.SelfMark.html('history:' + id, {
      max: task.marks, scheme: guidance.innerHTML, button: 'history-action',
      save: ({ score, max }) => {
        state.answerFeedback ??= {};
        state.answerFeedback[id] = { score, maximum: max, next: 'Marked by you with the marking guidance.' };
        save();
      }
    });
  });

  async function assess() {
    if (!input.value.trim()) return 0;
    if (mine()) return mine().score;
    status.textContent = 'Mark this answer first.';
    return null;
  }

  input.addEventListener('input', () => {
    if (mine()) {
      delete state.answerFeedback[id];
      save();
    }
    results.replaceChildren();
    status.textContent = '';
  });
  panel.append(button, status, results);
  return { panel, assess };
}

function selfAssessment(draft, task) {
  const id = draft.dataset.historyDraft;
  const panel = element('details', '', 'history-self-assessment');
  panel.append(element('summary', 'Self-assess or compare a rewrite'));
  const scoreBands = levelsFor(task);
  if (scoreBands?.length) {
    const { field, select } = topicSelector([['', 'Choose a level'], ...scoreBands.map(([low, high], level) =>
      [String(level), 'Level ' + level + ' · ' + (low === high ? low : low + '–' + high) + ' marks'])], 'Your rubric level');
    select.selectedIndex = state.selfAssessments?.[id] === undefined ? 0 : Number(state.selfAssessments[id]) + 1;
    select.addEventListener('change', () => {
      state.selfAssessments ??= {};
      if (select.value) state.selfAssessments[id] = select.value;
      else delete state.selfAssessments[id];
      save();
    });
    panel.append(field);
  }
  const response = draft.querySelector('textarea');
  const output = element('div');
  const status = element('p');
  status.setAttribute('role', 'status');
  function showSnapshot() {
    const snapshot = state.answerSnapshots?.[id];
    output.replaceChildren();
    if (!snapshot) return;
    output.append(element('h5', 'Saved earlier draft'), element('blockquote', snapshot.text, 'history-saved-answer'));
    if (snapshot.feedback) {
      const { score, maximum, next } = snapshot.feedback;
      output.append(element('p', 'Earlier practice estimate · ' + score + '/' + maximum), element('p', next));
    }
  }
  panel.append(action('Save this version for comparison', () => {
    if (!response.value.trim()) { status.textContent = 'Write an answer before saving a version.'; return; }
    state.answerSnapshots ??= {};
    state.answerSnapshots[id] = { text: response.value, feedback: state.answerFeedback?.[id] };
    save();
    showSnapshot();
    status.textContent = 'Version saved. Edit the original answer box to compare your rewrite.';
  }), status, output);
  showSnapshot();
  return panel;
}

function markedWriting(id, label, task) {
  const draft = writing(id, label);
  const guidance = reveal('Self-marking scheme · ' + task.marks + ' marks', task.guidance);
  if (task.type.startsWith('p4-')) {
    const bands = element('ol');
    const descriptions = task.type === 'p4-account'
      ? ['No creditable material.', 'Isolated relevant knowledge.', 'Some relevant developments with mostly accurate detail and some structure.', 'The main developments are accurately covered in a logical sequence.']
      : ['No creditable material.', 'General knowledge with limited focus.', 'Assertions about significance with little support.', 'One aspect of significance explained.', 'Several aspects explained, with any judgement partly supported.', 'Several well-supported aspects weighed in a clear, evidenced judgement.'];
    for (const [level, [low, high]] of levelsFor(task).entries()) {
      bands.append(element('li', (low === high ? low : low + '–' + high) + ' marks. ' + descriptions[level]));
    }
    guidance.append(bands);
  }
  return [draft, markingPanel(draft, task).panel, guidance, selfAssessment(draft, task),
    ...(task.example ? [reveal(task.type.startsWith('p4-') ? 'Show model answer excerpt' : 'Show model answer', task.example)] : [])];
}

function topicDrill(id, prompt, guidance) {
  const marks = /^(?:Why|Explain why)\b/i.test(prompt) ? 6 : 10;
  return makeHistoryTask('1', { marks, prompt, guidance }, { example: modelAnswers[id] });
}

function renderSkillMarking() {
  for (const exercise of document.querySelectorAll('.history-skill-exercise')) {
    for (const [index, practice] of [...exercise.querySelectorAll('.practice')].entries()) {
      const [marks, example, guidance] = skillMarking[exercise.dataset.skill][index];
      const prompt = practice.querySelector('p').textContent;
      const model = practice.querySelector('details');
      model.querySelector('summary').textContent = 'Show model answer';
      model.querySelector('p').textContent = example;
      const task = makeHistoryTask('1', { marks, prompt, guidance }, { example });
      const draft = writing('skills-' + exercise.dataset.skill + '-' + index, 'Your answer');
      const scheme = element('section', '', 'history-skill-scheme');
      scheme.append(element('h5', 'Self-marking scheme · ' + marks + ' marks'), element('p', guidance));
      model.before(draft, markingPanel(draft, task).panel, scheme);
    }
  }
}

function renderFlashcards() {
  const { field, select } = groupedTopicSelector('Topic', state.flashcardTopic);
  select.id = 'history-flashcard-topic';
  const { field: sectionField, select: sectionSelect } = topicSelector([], 'Lesson');
  const { field: jumpField, select: jumpSelect } = topicSelector([], 'Jump to a card');
  const filters = element('div', '', 'history-study-filters');
  filters.append(field, sectionField);
  const panel = element('section', '', 'history-card history-study-panel history-flashcard-panel');
  const deckHeader = element('div', '', 'history-flashcard-deck-header');
  const position = element('p');
  position.setAttribute('role', 'status');
  const sectionTitle = element('p', '', 'history-flashcard-section');
  const meter = element('progress', '', 'history-flashcard-progress');
  meter.setAttribute('aria-label', 'Position in deck');
  deckHeader.append(sectionTitle, position);

  const card = action('', () => showAnswer(card.dataset.side !== 'answer', true));
  card.className = 'history-flashcard';
  const turn = element('span', '', 'history-flashcard-turn');
  const prompt = element('span', '', 'history-flashcard-text');
  prompt.id = 'history-flashcard-question';
  const answer = element('span', '', 'history-flashcard-answer');
  answer.id = 'history-flashcard-answer';
  const front = createFace('Question', prompt, 'Flip to answer', 'front');
  const back = createFace('Answer', answer, 'Flip to question', 'back');
  turn.append(front, back);
  card.append(turn);
  const announcement = element('p', '', 'history-flashcard-announcement');
  announcement.setAttribute('role', 'status');

  const controls = element('div', '', 'history-flashcard-controls');
  const related = element('div', '', 'history-study-related');
  let facts = [];
  let index = 0;
  let dueOnly = false;
  const dueToggle = action('', () => {
    location.hash = dueOnly ? '#history-flashcards' : '#history-flashcards/due';
  });
  dueToggle.classList.add('history-due-toggle');
  function showDue() {
    const due = Object.values(state.flashcardRatings).filter((item) => item.due <= Date.now()).length;
    dueToggle.textContent = dueOnly ? 'Back to all the cards' : 'Study ' + (due === 1 ? '1 card' : due + ' cards') + ' due again';
    dueToggle.hidden = !dueOnly && !due;
  }
  const typed = element('label', 'Try recalling the answer before you flip');
  const attempt = element('input');
  attempt.type = 'text';
  typed.append(attempt);
  const recallFeedback = element('p');
  recallFeedback.setAttribute('role', 'status');
  const ratings = element('div', '', 'history-recall-ratings');
  ratings.append(element('p', 'How well did you know it?'));
  for (const rating of ['Again', 'Hard', 'Got it']) {
    ratings.append(action(rating, () => {
      const current = facts[index];
      const key = recallKey(current.topic, current.prompt);
      state.flashcardRatings[key] = { ...nextReview(rating, state.flashcardRatings[key]?.interval),
        topic: current.topic, prompt: current.prompt };
      save();
      renderReview();
      showDue();
      if (dueOnly) loadDue();
      else if (index < facts.length - 1) move(1);
      else showAnswer(false);
      (panel.hidden ? dueToggle : card).focus();
    }));
  }
  const empty = element('p', 'No cards due. When you rate a card, it comes back here on its day.');
  empty.setAttribute('role', 'status');
  empty.hidden = true;
  const previous = action('Previous', () => move(-1, previous));
  const next = action('Next', () => move(1, next));
  previous.className = 'gallery-button';
  const random = action('A random card', () => move(randomOther(facts.length, index) - index));
  random.className = 'gallery-button';
  const jump = element('details', '', 'history-flashcard-jump');
  jump.append(element('summary', 'Go to another card'), jumpField, random);
  controls.append(previous, next);
  panel.append(deckHeader, meter, typed, card, announcement, recallFeedback, ratings, controls, jump);

  function createFace(title, content, hint, side) {
    const face = element('span', '', 'history-flashcard-face history-flashcard-' + side);
    const cue = element('span', '', 'history-flashcard-cue');
    cue.setAttribute('aria-hidden', 'true');
    cue.append(element('span', '↻', 'history-flashcard-cue-icon'), element('span', hint));
    face.append(element('span', title, 'history-flashcard-side'), content, cue);
    return face;
  }

  function showAnswer(flipped, animate = false) {
    card.classList.toggle('history-flashcard-animate', animate);
    card.dataset.side = flipped ? 'answer' : 'question';
    card.setAttribute('aria-label', flipped ? 'Flip to question' : 'Flip to answer');
    card.setAttribute('aria-describedby', flipped ? answer.id : prompt.id);
    front.setAttribute('aria-hidden', String(flipped));
    back.setAttribute('aria-hidden', String(!flipped));
    ratings.hidden = !flipped;
    next.classList.toggle('is-quiet', flipped);
    const current = facts[index];
    const typed = matchingText(attempt.value);
    const expected = matchingText(current.answer);
    recallFeedback.textContent = !flipped || !typed ? '' : typed === expected
      ? 'Your recall matches the card.'
      : 'Compare your wording with the card, then rate what you recalled.';
    announcement.textContent = !animate ? '' : flipped
      ? 'Answer: ' + current.answer + '. ' + current.explanation
      : 'Question: ' + current.prompt;
  }

  function renderCard() {
    const fact = facts[index];
    attempt.value = '';
    position.textContent = 'Card ' + (index + 1) + ' of ' + facts.length;
    sectionTitle.textContent = fact.title;
    meter.max = facts.length;
    meter.value = index + 1;
    prompt.textContent = fact.prompt;
    answer.replaceChildren(element('strong', fact.answer, 'history-flashcard-text'),
      element('span', fact.explanation, 'history-flashcard-explanation'));
    showAnswer(false);
    jumpSelect.value = String(index);
    previous.disabled = index === 0;
    next.disabled = index === facts.length - 1;
    random.disabled = facts.length < 2;
  }

  function progress() {
    return state.flashcardProgress[select.value] ??= { section: 'all', cards: {} };
  }

  function move(offset, control) {
    index += offset;
    if (!dueOnly) progress().cards[sectionSelect.value] = index;
    renderCard();
    save();
    if (control?.disabled) card.focus();
  }

  function deck(topic, section = 'all') {
    const sections = studyTopics[topic];
    const selected = section === 'all' ? sections.map((_, index) => index) : [Number(section)];
    const extra = recallBank().flashcards[topic];
    return selected.flatMap(i => [...sections[i].facts, ...extra[i]].map(fact =>
      ({ ...fact, topic, title: sections[i].title })));
  }

  function showDeck() {
    panel.hidden = !facts.length;
    empty.hidden = facts.length > 0;
    jumpSelect.replaceChildren();
    addOptions(jumpSelect, facts.map((fact, number) => [String(number), (number + 1) + '. ' + fact.prompt]));
    if (facts.length) renderCard();
  }

  function loadSection() {
    const current = sectionSelect.value;
    facts = deck(select.value, current);
    index = Math.min(progress().cards[current] ?? 0, facts.length - 1);
    showDeck();
  }

  function loadDue() {
    const topics = new Set(Object.values(state.flashcardRatings).filter(item => item.due <= Date.now()).map(item => item.topic));
    facts = [...topics].filter(topic => Object.hasOwn(studyTopics, topic)).flatMap(topic => deck(topic))
      .filter(fact => state.flashcardRatings[recallKey(fact.topic, fact.prompt)]?.due <= Date.now())
      .slice(0, 10);
    index = 0;
    showDeck();
  }

  function loadDeck() {
    state.flashcardTopic = select.value;
    loadStudySections(sectionSelect, select.value, progress().section);
    loadSection();
    related.replaceChildren(toolLinks(select.value, 'flashcards'));
  }

  select.addEventListener('change', () => {
    loadDeck();
    rememberToolTopic('history-flashcards', select.value);
    save();
  });
  sectionSelect.addEventListener('change', () => {
    progress().section = sectionSelect.value;
    loadSection();
    save();
  });
  jumpSelect.addEventListener('change', () => move(Number(jumpSelect.value) - index));
  loadDeck();
  byId('history-flashcards-list').replaceChildren(dueToggle, filters, empty, panel, related);
  showDue();
  studyTopicRoutes.set('history-flashcards-due', enabled => {
    if (enabled === dueOnly) return;
    dueOnly = enabled;
    filters.hidden = related.hidden = enabled;
    showDue();
    if (enabled) loadDue();
    else loadDeck();
  });
}

let openQuiz;
function quizPage() {
  return openQuiz ??= mountQuiz({
    state, main: [...misconceptionQuestions, ...recallQuestions, ...questions], extra: recallBank().quizzes,
    topicTitles, topicGroups, courseTopics, studyTopics, record: recordAnswer, save, recallKey,
    tools: { element, link, action, toolLinks, exhibit, hang }
  });
}

// A paper on the Practice page. With none chosen the page shows only these cards: what each paper is, and the way in.
const papers = {
  'paper-1': ['Paper 1', 'Structured questions', '2 hours · 60 marks', 'Choose a topic and a question, write your answer, then mark it.'],
  'paper-2': ['Paper 2', 'Source questions', '1 hour 45 minutes · 40 marks', 'Read the sources closely and use them to answer.'],
  'paper-4': ['Paper 4', 'Depth study', '1 hour · 40 marks', 'Write a structured account, then assess its significance.'],
  mocks: ['Mock exams', 'Full papers', 'With a timer and marking guidance', 'Original papers in the Cambridge style, with a timer and marking guidance.'],
  coursework: ['Coursework', 'Component 3', '40 marks', '']
};
function practiceCard(id) {
  const [name, kind, terms] = papers[id];
  const card = element('article', '', 'history-card history-paper');
  if (id !== 'coursework') card.id = 'history-' + id;
  const open = link('', '#history-' + id, 'tool-card history-paper-open');
  const picture = element('span', '', 'tool-art');
  picture.innerHTML = exhibit(id === 'coursework' ? 'review' : id.replace('-', ''));
  open.append(picture, element('b', name), element('span', kind), element('small', terms));
  card.append(open);
  return card;
}

function renderPaperFour(container, activeDepth) {
  const { field, select } = topicSelector(Object.values(depths), 'Paper 4 depth study', state.paperFourDepth || activeDepth);
  const { field: setField, select: setSelect } = topicSelector([], 'Paper 4 question set');
  const filters = element('div', '', 'history-study-filters');
  const workspace = element('section', '', 'history-question-workspace');
  const random = action('Pick one for me', () => {
    setSelect.selectedIndex = randomOther(setSelect.length, setSelect.selectedIndex);
    showSet();
  });
  random.classList.add('is-quiet');
  filters.append(field, setField, random);
  container.append(filters, workspace, flagButton('paper-4', 'Paper 4 depth-study practice'));
  let groups;

  function showSet() {
    const index = setSelect.selectedIndex;
    const depthId = select.value;
    const group = groups[index];
    state.practiceSelections['paper4-' + depthId] = index;
    workspace.replaceChildren(element('h4', group.parts[0].prompt.slice('Write an account of '.length, -1)
      .replace(/^./, (initial) => initial.toUpperCase())));
    group.parts.forEach((part, partIndex) => {
      const section = element('section', '', 'history-paper-four-part');
      section.append(element('h5', 'Part ' + part.letter.toUpperCase() + ' · ' + part.marks + ' marks'),
        element('p', part.prompt),
        ...markedWriting('paper-4-direct-' + depthId + '-' + index + '-' + part.letter, 'Your answer to part ' + part.letter.toUpperCase(),
          makeHistoryTask('4', part, { example: paperFourModels[depthId][index]?.[partIndex] })));
      workspace.append(section);
    });
    save();
  }

  function loadDepth() {
    const depthId = select.value;
    groups = paperFourMocks.flatMap((exam) => exam.sections.find(({ id }) => id === depthId).groups);
    setSelect.replaceChildren();
    addOptions(setSelect, groups.map(({ parts }, index) =>
      [String(index), (index + 1) + '. ' + parts[0].prompt.slice('Write an account of '.length, -1)]));
    setSelect.selectedIndex = Math.min(state.practiceSelections['paper4-' + depthId] ?? 0, groups.length - 1);
    showSet();
  }

  select.addEventListener('change', () => {
    state.paperFourDepth = select.value;
    loadDepth();
  });
  setSelect.addEventListener('change', showSet);
  loadDepth();

  const oldDrafts = Object.values(depths).filter(([id]) => state.drafts['paper-4-' + id]?.trim());
  if (oldDrafts.length) {
    const earlier = element('details');
    earlier.append(element('summary', 'Earlier depth-study drafts'));
    for (const [id, title, , prompt, guidance] of oldDrafts) {
      earlier.append(element('h4', title), element('p', prompt),
        ...markedWriting('paper-4-' + id, 'Your earlier answer', topicDrill(id, prompt, guidance)));
    }
    container.append(earlier);
  }
}

function renderPractice(focus) {
  const output = byId('history-practice-list');
  output.replaceChildren();
  const depth = depths[state.course.depth];
  const grid = element('div', '', 'history-grid history-papers');

  const paper1 = practiceCard('paper-1');
  const { field: topicLabel, select: topicSelect } = groupedTopicSelector('Practice topic', state.practiceTopic);
  topicSelect.id = 'history-practice-topic';
  const { field: marksLabel, select: marksSelect } = topicSelector([
    ['all', 'Any mark value'], ['4', '4 marks · Describe'], ['6', '6 marks · Explain'],
    ['10', '10 marks · Evaluate'], ['ai', 'Writing drill']
  ], 'Question type');
  const searchLabel = element('label', 'Search questions in this topic', 'history-writing');
  const questionSearch = element('input');
  questionSearch.type = 'search';
  questionSearch.placeholder = 'Try reparations or migration';
  searchLabel.append(questionSearch);
  const filters = element('div', '', 'history-study-filters');
  filters.append(topicLabel, marksLabel, searchLabel);

  const browser = element('div', '', 'history-question-browser');
  const results = element('div', '', 'history-question-results');
  const count = element('p', '', 'history-question-count');
  count.setAttribute('role', 'status');
  const list = element('div', '', 'history-question-list');
  results.append(count, list);
  const prompt = element('section', '', 'history-question-workspace');
  prompt.setAttribute('aria-label', 'Write your answer');
  browser.append(results, prompt);
  const related = element('div', '', 'history-study-related');
  let entries = [];
  let matches = [];
  const random = action('Pick one for me', () => {
    const current = matches.findIndex(({ key }) => key === state.practiceSelections[topicSelect.value]);
    showQuestion(matches[randomOther(matches.length, current)], true);
    save();
  });
  random.classList.add('is-quiet');
  filters.append(random);

  function questionMeta(entry) {
    return [entry.marks && entry.marks + ' marks', state.drafts[entry.draftId]?.trim() && 'Saved draft'].filter(Boolean).join(' · ');
  }

  function showQuestion(entry, focusHeading = false) {
    const id = topicSelect.value;
    state.practiceSelections[id] = entry.key;
    prompt.dataset.key = id + '/' + entry.key;
    const heading = element('h4', entry.prompt);
    heading.tabIndex = -1;
    prompt.replaceChildren(element('p', entry.section + (entry.marks ? ' · ' + entry.marks + ' marks' : ''), 'history-study-label'), heading);
    const task = entry.marks ? makeHistoryTask('1', entry) : topicDrill(id, entry.prompt, entry.guidance);
    prompt.append(...markedWriting(entry.draftId, 'Your answer', task));
    for (const button of list.querySelectorAll('button')) {
      if (button.dataset.key === entry.key) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    }
    prompt.querySelector('textarea').addEventListener('input', () => {
      const active = list.querySelectorAll('button');
      const button = [...active].find((button) => button.dataset.key === entry.key);
      if (button) button.querySelector('small').textContent = questionMeta(entry);
    });
    if (focusHeading) {
      // the question under the list on a phone: bring its top up, with room to write
      heading.scrollIntoView({ block: heading.getBoundingClientRect().top > innerHeight / 2 ? 'start' : 'nearest' });
      heading.focus({ preventScroll: true });
    }
  }

  function showMatches() {
    const id = topicSelect.value;
    const query = matchingText(questionSearch.value);
    const type = marksSelect.value;
    list.replaceChildren();
    matches = entries.filter(({ key, marks, prompt, section }) =>
      (type === 'all' || (type === 'ai' ? key === 'ai' : type === String(marks))) &&
      matchingText(prompt + ' ' + section).includes(query));
    random.disabled = matches.length === 0;
    count.textContent = matches.length === 1 ? '1 question' : matches.length + ' questions';
    let group;
    for (const entry of matches) {
      if (group?.dataset.section !== entry.section) {
        group = element('section', '', 'history-question-group');
        group.dataset.section = entry.section;
        group.append(element('h4', entry.section));
        list.append(group);
      }
      const button = action('', () => {
        showQuestion(entry, true);
        save();
      });
      button.className = 'history-question-choice';
      button.dataset.key = entry.key;
      button.append(element('span', entry.prompt),
        element('small', questionMeta(entry)));
      group.append(button);
    }
    if (!matches.length) list.append(element('p', 'No questions match. Try another search or question type.'));
    const selected = matches.find(({ key }) => key === state.practiceSelections[id]) || (innerWidth > 820 && matches[0]);   // beside the list there is room for one already open
    if (selected) {
      if (prompt.dataset.key !== id + '/' + selected.key) showQuestion(selected);
      [...list.querySelectorAll('button')].find((button) => button.dataset.key === selected.key)?.setAttribute('aria-current', 'true');
    } else {
      prompt.dataset.key = '';
      prompt.replaceChildren(element('p', 'Choose a question to open its answer box and marking guidance.'));
    }
  }

  function updateTopic() {
    const id = topicSelect.value;
    state.practiceTopic = id;
    entries = studyTopics[id].flatMap(({ title: section, parts }) => parts.map((part) => ({ ...part, section })))
      .map((part, index) => ({ ...part, key: String(index), draftId: 'structured-' + id + '-' + index }));
    const [, , , question, guidance] = allTopics.find(([key]) => key === id);
    entries.push({ section: 'Writing drill', key: 'ai', prompt: question, guidance, draftId: 'paper-1-' + id });
    related.replaceChildren(toolLinks(id, 'paper-1'));
    showMatches();
  }

  topicSelect.addEventListener('change', () => {
    questionSearch.value = '';
    marksSelect.value = 'all';
    updateTopic();
    rememberToolTopic('history-paper-1', topicSelect.value);
    save();
  });
  marksSelect.addEventListener('change', showMatches);
  questionSearch.addEventListener('input', showMatches);
  updateTopic();
  paper1.append(filters, related, browser, flagButton('paper-1', 'Paper 1 writing practice'));
  grid.append(paper1);

  const paper2 = practiceCard('paper-2');
  if (focus) paper2.append(element('p', 'Your prescribed topic: ' + focus[1] + '.'));
  const source = element('blockquote', 'The world must be made safe for democracy. Its peace must be planted upon the tested foundations of political liberty.');
  const provenance = 'Woodrow Wilson, address to the US Congress asking for a declaration of war, 2 April 1917.';
  const sourceQuestion = 'How useful is this speech for understanding US aims before the Paris Peace Conference? Use the wording and the occasion.';
  const sourceGuidance = 'Explain what the wording reveals, why Wilson made the speech in 1917, and what it can tell us about his later negotiating aims.';
  paper2.append(source, element('p', provenance), element('p', sourceQuestion),
    ...markedWriting('paper-2-versailles', 'Your answer',
      makeHistoryTask('2', { letter: 'd', marks: 8, prompt: sourceQuestion, guidance: sourceGuidance },
        { example: modelAnswers.source, sources: [{ label: 'A', provenance, passage: source.textContent }] })),
    flagButton('paper-2', 'Paper 2 source practice'));
  const comparison = element('section', '', 'history-paper2-lab');
  const heading = element('h4', 'Compare the Ems Dispatch'); heading.id = 'history-ems';
  const ems = documentSets['german-unification'];
  const pair = element('div', '', 'history-source-workspace');
  for (const [provenance, text, url] of ems.sources.slice(3)) {
    const figure = element('figure');
    figure.append(element('figcaption', 'Adapted · ' + provenance), element('blockquote', text), link('View both documents', url));
    pair.append(figure);
  }
  const [marks, comparisonPrompt, guidance] = ems.parts[2];
  comparison.append(heading, pair, element('p', comparisonPrompt),
    ...markedWriting('paper-2-ems', 'Your comparison', makeHistoryTask('2', { letter: 'c', marks, prompt: comparisonPrompt, guidance },
      { sources: ems.sources.slice(3).map(([provenance, passage], index) => ({ label: 'DE'[index], provenance, passage })) })));
  paper2.append(comparison);
  const miniDrills = element('section', '', 'history-paper2-lab');
  const drillTitle = element('h4', 'Practice individual source skills');
  drillTitle.id = 'history-source-skills';
  miniDrills.append(drillTitle);
  const emsUrl = ems.sources[4][2];
  miniDrills.append(element('p', 'Use the adapted dispatch above for the first three questions.'),
    link('See the Ems Dispatch comparison', '#history-ems'));
  const drills = [
    ['Inference', 'What impression of the encounter does the edited telegram create?', 'Point to the compressed wording and explain the impression it creates.'],
    ['Provenance', 'How does knowing this version was prepared for publication affect what you can infer?', 'Distinguish the public audience and timing from the words themselves.'],
    ['Purpose', 'Why might Bismarck have shortened the account before publishing it?', 'Connect the changed impression with the diplomatic confrontation and public reaction.'],
    ['Usefulness', 'How useful is the edited telegram for reconstructing the original conversation?', 'Compare what it preserves or omits with the original and judge usefulness for that exact question.'],
    ['Cross-reference', 'Which detail in the original most changes your reading of the published wording?', 'Use a specific difference and explain why this changes the interpretation.'],
    ['Evaluate a claim', 'How far do the two versions support the view that the confrontation became more serious because of publication?', 'Use both versions and explain what further evidence would establish the public effect.']
  ];
  for (const [label, prompt, guidance] of drills) {
    const drill = element('details');
    drill.append(element('summary', label), element('p', prompt), reveal('Check your reasoning', guidance));
    miniDrills.append(drill);
  }
  const examples = element('details');
  examples.append(element('summary', 'What a stronger comparison adds'),
    element('p', 'Identifies a similarity: Both reports say there would be no further meeting.'),
    element('p', 'Explains a difference: The original gives a reason for ending the exchange; the published text compresses that context and makes the refusal sound sharper.'),
    element('p', 'Reaches a supported judgment: The original explains the basic event, while the editing explains why a reader might perceive a deliberate snub.'),
    link('Check the original and edited documents', emsUrl));
  miniDrills.append(examples);
  paper2.append(miniDrills);
  paper2.append(link('Open the annotation and comparison desk',
    '../study-workspaces/?subject=history' + (focus ? '&pack=' + encodeURIComponent(focus[0]) : '') + '#paper2', 'gallery-button'));
  grid.append(paper2);

  if (state.course.route !== '3') {
    const paper4 = practiceCard('paper-4');
    renderPaperFour(paper4, depth?.[0]);
    grid.append(paper4);
  }

  const mocks = practiceCard('mocks');
  let mockArea = element('p', 'Loading mock exams…');   // then the mock player, or a way to try again
  mocks.append(mockArea);
  const showMocks = (node) => { mockArea.replaceWith(node); mockArea = node; };
  let loaded;
  mocks.addEventListener('history-open', () => {
    if (loaded) return;
    loaded = Promise.all([
      import('./history-mock-view.js?v=gallery-1'),
      import('./history-mocks.js?v=source-desk')
    ]).then(([{ renderMockExams }, { paperOneMocks, paperTwoMocks }]) => {
      const exams = [...paperOneMocks, ...paperTwoMocks, ...(state.course.route === '3' ? [] : paperFourMocks)];
      const player = renderMockExams(exams, state, { element, action, link, reveal, save, topicSelector, writing, markingPanel });
      showMocks(player);
      mocks.dispatchEvent(new Event('history-mock-ready'));
    }).catch(() => {
      loaded = undefined;
      showMocks(action('Retry loading mocks', () => mocks.dispatchEvent(new Event('history-open'))));
    });
  });
  mocks.addEventListener('history-mock-ready', () => {
    const [route, exam] = location.hash.slice(1).split('/');
    if (route === 'history-mocks' && exam) mocks.querySelector('.history-mock-player')?.dispatchEvent(new CustomEvent('history-mock-link', { detail: exam }));
  });
  const resources = element('nav', '', 'history-section-links');
  resources.setAttribute('aria-label', 'History teaching and exam references');
  resources.append(
    link('Cambridge 2027–2028 syllabus', 'https://www.cambridgeinternational.org/Images/721327-2027-2028-syllabus.pdf'),
    link('Cambridge past papers', 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-history-0470/past-papers/'),
    link('Save My Exams revision notes', 'https://www.savemyexams.com/igcse/history/cie/18/revision-notes/')
  );
  mocks.append(resources);
  grid.append(mocks, practiceCard('coursework'));
  output.append(grid);
}

const courseworkYear = byId('history-coursework-year');

function renderCoursework() {
  const selectedYear = state.courseworkYear || state.course.year;
  courseworkYear.value = [...courseworkYear.options].some((option) => option.value === selectedYear)
    ? selectedYear : 'other';
  const syllabus = courseworkSyllabus(courseworkYear.value);
  byId('history-coursework-syllabus').replaceChildren(link(syllabus.title, syllabus.url));
  byId('history-coursework-route').hidden = state.course.route !== '4';
}

courseworkYear.addEventListener('change', () => {
  state.courseworkYear = courseworkYear.value;
  renderCoursework();
  save();
});

byId('history-coursework-editor').append(
  writing('coursework-log', 'Your research notes'),
  flagButton('coursework', 'Coursework research log')
);

function renderRevisionPlan() {
  const output = byId('history-plan-steps');
  const focus = prescribed[state.course.year]?.[state.course.series]?.[state.course.core];
  const selected = courseTopics();
  const days = Math.max(0, Math.ceil((new Date(state.examDate + 'T23:59:59').getTime() - Date.now()) / 86400000));
  output.replaceChildren();
  if (!days) return;
  const topics = selected.filter(([id]) => id !== focus).slice().sort(([a], [b]) =>
    Number(Boolean(state.completed[a])) - Number(Boolean(state.completed[b])));
  const depth = state.course.depth && depths[state.course.depth];
  const steps = [
    ...(focus ? [['15 min · Paper 2 focus: ' + topicTitles[focus], '#history-topic-' + focus]] : []),
    ...(topics[0] ? [['15 min · Core recall: ' + topics[0][1], '#history-flashcards/' + topics[0][0]]] : []),
    ...(depth ? [['20 min · Depth study: ' + depth[1], '#history-topic-' + depth[0]]] : []),
    ['20 min · Timed practice and review', '#history-mocks'],
    ['5 min · Retry mistakes', '#history-review']
  ];
  output.append(element('p', days + (days === 1 ? ' day' : ' days') + ' until your exam. ' +
    (days <= 2 ? 'Start with the first task and review mistakes before the exam.' : 'Spread these sessions over the coming days.')));
  const list = element('ol');
  for (const [label, href] of steps) {
    const item = element('li');
    item.append(link(label, href));
    list.append(item);
  }
  output.append(list);
}

function renderCourse() {
  const { year, series, core: option, depth, route } = state.course;
  const description = [year === 'other' ? 'Other exam year' : year, series, option && 'Option ' + option,
    depths[depth]?.[1], route === '3' ? 'Coursework' : route === '4' ? 'Paper 4' : ''].filter(Boolean);
  byId('history-course').textContent = description.length > 1 ? description.join(' · ') : 'Choose what your school teaches.';
  byId('history-course-chip').textContent = option || depth ? 'Change your course' : 'Choose your course';
  renderRevisionPlan();
  const focusId = prescribed[year]?.[series]?.[option];
  const focus = allTopics.find(([id]) => id === focusId);
  byId('history-focus').textContent = focus ? focus[1] : year === 'other'
    ? 'Use Cambridge’s syllabus for your exam year to check the prescribed topic.'
    : year && !prescribed[year] ? 'Use Cambridge’s syllabus to check the prescribed topic for your exam year.'
      : 'Select your exam year, series, and Core option.';
  delete byId('history-notes-content').dataset.topic;
  renderTopics();
  renderPractice(focus);
  renderCoursework();
  selectPracticePaper(location.hash.slice(1).split('/')[0]);
  if (flashcardsLoaded) renderFlashcards();
  renderResume();
  renderReview();
}

const examDate = byId('history-exam-date');
examDate.value = state.examDate || '';
examDate.addEventListener('change', () => {
  state.examDate = examDate.value;
  save();
  renderRevisionPlan();
});
const examYear = form.elements.year;
for (const year of examYears) examYear.insertBefore(new Option(year), examYear.lastElementChild);
mountBackup(byId('history-progress-backup'), storageKey, state, element, action);
mountResearchLog(byId('history-research-entries'), state, { element, action, save });
state.course.year ||= '2027';
for (const control of form.querySelectorAll('select')) control.value = state.course[control.name] || '';
form.addEventListener('submit', (event) => {
  event.preventDefault();
  state.course = Object.fromEntries(new FormData(form));
  save();
  renderCourse();
  scope = undefined;
  renderTopics();
  byId('history-course-saved').replaceChildren('Saved. ', link('See your topics', '#history-topics'));
});
// one search: the box in the menu on a computer, the box on the first page on a phone
search.addEventListener('input', () => { find.value = search.value; renderTopics(); });
const lookFor = () => {
  search.value = find.value;
  if (location.hash === '#history-topics' || !location.hash) { renderTopics(); if (find.value) byId('history-topic-count').scrollIntoView({ block: 'center' }); }
  else if (find.value.trim()) location.hash = '#history-topics';
};
find.addEventListener('input', lookFor);
find.addEventListener('keydown', (event) => { if (event.key === 'Enter') lookFor(); });
renderSkillMarking();
renderCourse();
const views = [...document.querySelectorAll('.history-view')];
const menu = byId('history-menu');
const menuButton = byId('history-menu-button');
function openMenu(open, focus = false) {
  menu.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  if (focus) menuButton.focus();
}
menuButton.addEventListener('click', () => openMenu(menu.hidden));
menu.addEventListener('click', (event) => { if (event.target.closest('a')) openMenu(false); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !menu.hidden) openMenu(false, menu.contains(document.activeElement)); });
document.addEventListener('pointerdown', (event) => { if (!menu.hidden && !event.target.closest('#history-study-bar')) openMenu(false); });

// which place in the menu an inner page belongs to
const inMenu = { 'history-notes': 'history-topics', 'history-mocks': 'history-practice', 'history-coursework': 'history-practice' };
function showView(id, title = '') {
  if (id !== 'history-notes') window.FreshNav?.page();
  for (const view of views) view.hidden = view.id !== id;
  openMenu(false);
  const heading = title || (id === 'history-topics' ? '' : byId(id).querySelector('h1').textContent);
  document.title = (heading ? heading + ' · ' : '') + 'History | Fresh';
  for (const tab of document.querySelectorAll('#history-study-bar a')) {
    if (tab.hash && [id, inMenu[id]].includes(tab.hash.slice(1)) && !tab.pathname.includes('key-notes')) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  menuButton.classList.toggle('is-here', ![...document.querySelectorAll('.history-nav a')].some((tab) => tab.hasAttribute('aria-current')));
}

// a row of tabs that scrolls sideways on a small screen: the open one in sight
function intoView(tab) {
  requestAnimationFrame(() => {
    const strip = tab.closest('ol, nav');
    if (strip.scrollWidth > strip.clientWidth + 2) strip.scrollLeft += tab.getBoundingClientRect().left - strip.getBoundingClientRect().left - 40;
  });
}

function selectPracticePaper(id) {
  const list = byId('history-practice-list');
  const cards = [...list.querySelectorAll('.history-papers > article')];
  const selected = cards.find((paper) => paper.id && paper.id === id);
  const key = selected?.id.slice(8);
  list.classList.toggle('history-single-paper', Boolean(selected));
  for (const paper of cards) paper.hidden = Boolean(selected && paper !== selected);
  // the page's own header names the paper that is open
  const [name, kind, terms, say] = papers[key] || [];
  byId('history-practice-title').textContent = selected ? name : 'Practice';
  byId('history-practice-lede').textContent = selected ? (key === 'mocks' ? '' : kind + ', ' + terms.toLowerCase() + '. ') + say
    : 'Everyone sits Paper 1 and Paper 2. Your school then enters you for Paper 4 or for coursework.';
  byId('history-practice-crumbs').replaceChildren(link('History', '#history-topics'), element('span', '›'),
    ...(selected ? [link('Practice', '#history-practice'), element('span', '›'), element('span', name)] : [element('span', 'Practice')]));
  hang(byId('history-practice').querySelector('.hall'), selected ? key.replace('-', '') : 'paper1');
  byId('history-paper-facts').hidden = Boolean(selected);
  byId('history-practice').querySelector('.history-practice-nav').hidden = !selected;
  for (const tab of practiceLinks) {
    tab.hidden = !['#history-practice', '#history-coursework'].includes(tab.hash) && !cards.some((paper) => paper.id && '#' + paper.id === tab.hash);
    if (selected && tab.hash === '#' + selected.id) { tab.setAttribute('aria-current', 'location'); intoView(tab); }
    else tab.removeAttribute('aria-current');
  }
  return selected;
}

// the three skills open one at a time (#topic-1 to #topic-3), under the page's own header; #history-skills shows the choice
const skillPage = { title: byId('revision').textContent, art: 'compare' };
function selectSkill(id) {
  const chosen = document.querySelector('.history-skill-exercise[id="' + CSS.escape(id) + '"]');
  for (const exercise of document.querySelectorAll('.history-skill-exercise')) exercise.hidden = exercise !== chosen;
  const card = chosen && document.querySelector('.history-skills-grid a[href="#' + id + '"]');
  document.querySelector('.history-skills-grid').hidden = Boolean(chosen);
  const name = chosen ? card.querySelector('b').textContent : skillPage.title;
  const view = byId('history-skills');
  byId('revision').textContent = name;
  view.querySelector('.hall p').hidden = Boolean(chosen);
  view.querySelector('.history-crumbs').replaceChildren(link('History', '#history-topics'), element('span', '›'),
    ...(chosen ? [link(skillPage.title, '#history-skills'), element('span', '›'), element('span', name)] : [element('span', name)]));
  hang(view.querySelector('.hall'), chosen ? card.querySelector('.tool-art').dataset.art : skillPage.art);
  return chosen;
}

// addresses this page used to have, and where they lead now
const moved = { '': 'history-topics', 'history-home': 'history-topics', 'history-notes': 'history-topics', 'history-home-more': 'history-timelines' };
let timelinesReady = false;
function navigate() {
  const [id, detail, part] = location.hash.slice(1).split('/');
  if (id === 'history-quiz') quizPage()(detail, part);
  if (id === 'history-flashcards' && !flashcardsLoaded) {
    renderFlashcards();
    flashcardsLoaded = true;
  }
  studyTopicRoutes.get('history-flashcards-due')?.(id === 'history-flashcards' && detail === 'due');
  if (id.startsWith('history-topic-') && Object.hasOwn(topicTitles, id.slice(14))) {
    openTopic(id.slice(14), detail);
    return;
  }
  if (!byId(moved[id] || id)?.closest('.history-view') || (moved[id] || id) === 'history-topics') { renderTopics(); renderResume(); setTimeout(openHall); }
  if ((moved[id] || id) === 'history-timelines' && !timelinesReady) { timelinesReady = true; mountTimelines({ topicTitles }); }
  const skill = selectSkill(id);
  const selectors = {
    'history-paper-1': 'history-practice-topic',
    'history-flashcards': 'history-flashcard-topic'
  };
  if (Object.hasOwn(selectors, id) && Object.hasOwn(topicTitles, detail)) {
    const select = byId(selectors[id]);
    const openStudyTopic = studyTopicRoutes.get(select.id);
    if (openStudyTopic) openStudyTopic(detail);
    else if (select.value !== detail) {
      select.value = detail;
      select.dispatchEvent(new Event('change'));
    }
  }
  const leavingNotes = !byId('history-notes').hidden;
  const source = ['history-ems', 'history-source-skills'].includes(id);
  const paper = selectPracticePaper(source ? 'history-paper-2' : id);
  const unavailablePaper = !paper && !byId(id) && practiceLinks.some((link) => link.hash === '#' + id);
  const targetId = moved[id] || id;
  const target = byId(unavailablePaper ? 'history-practice' : targetId);
  if (id === 'history-mocks' || id === 'history-practice') byId('history-mocks')?.dispatchEvent(new Event('history-open'));
  if (id === 'history-mocks' && detail) target?.querySelector('.history-mock-player')?.dispatchEvent(new CustomEvent('history-mock-link', { detail }));
  const view = target?.closest('.history-view');
  showView(view?.id || 'history-topics', paper ? papers[paper.id.slice(8)][0] : '');
  const deep = target && target !== view && (!paper || source) && !skill;   // a place inside a page, not a page of its own
  if (deep) target.scrollIntoView();
  else window.scrollTo(0, 0);
  const heading = deep ? (target.matches('h4') ? target : target.querySelector('h2, h3')) : (view || byId('history-topics')).querySelector('h1');
  if (heading && (id || leavingNotes)) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

document.querySelector('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  const main = byId('main');
  main.focus({ preventScroll: true });
  main.scrollIntoView();
});

window.addEventListener('hashchange', navigate);
navigate();

// Practice: which topic Paper 2 asks about in each series
for (const [series, options] of Object.entries(prescribed[2027])) {
  const row = byId('history-2027-topics').insertRow();
  const heading = element('th', series);
  heading.scope = 'row';
  row.append(heading);
  for (const topic of [options.A, options.B]) row.insertCell().append(link(topicTitles[topic], '#history-topic-' + topic));
}
