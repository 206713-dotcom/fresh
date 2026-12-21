import { mountHistoryLanding } from './history-landing.js?v=press-film';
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
import { loadAnswerPhoto, mountBackup, mountResearchLog, recallKey, nextReview } from './history-workspace.mjs';

const byId = (id) => document.getElementById(id);
const storageKey = 'fresh.history.0470.v1';
let stored = {};
try {
  stored = JSON.parse(localStorage.getItem(storageKey)) || {};
} catch {
  // Study tools remain usable when browser storage is unavailable.
}
const state = { course: {}, completed: {}, review: {}, drafts: {}, mockRuns: {}, flashcardProgress: {}, practiceSelections: {}, flashcardRatings: {}, quizMistakes: {}, quizStats: {}, researchEntries: [], last: '', ...stored };
const settings = byId('history-settings');
const form = byId('history-form');
const search = byId('history-search');
const topicScope = byId('history-topic-scope');
const practiceLinks = [...document.querySelectorAll('.history-practice-nav a')];
const studyTopicRoutes = new Map();
const topicGroups = [
  ['a', 'Core option A', core.A],
  ['b', 'Core option B', core.B],
  ['depth', 'Depth studies', Object.values(depths)]
];
const allTopics = topicGroups.flatMap(([, , topics]) => topics);
const topicTitles = Object.fromEntries(allTopics.map(([id, title]) => [id, title]));
let extraRecall;
let allQuestions;
let quizLoaded = false;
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

function studyTopicControls(tool, label, selected, includeAll = false) {
  const scopeKey = tool + 'Scope';
  const initialScope = state[scopeKey] || (Object.hasOwn(topicTitles, selected) && !courseTopics().some(([id]) => id === selected) ? 'all' : 'course');
  const { field: scopeField, select: scope } = topicSelector([
    ['course', 'My course'], ['all', 'All syllabus topics'],
    ...topicGroups.map(([id, name]) => [id, name])
  ], 'Course section', initialScope);
  const { field, select } = topicSelector([], label);
  select.id = 'history-' + tool + '-topic';
  scope.id = 'history-' + tool + '-scope';

  function availableTopics() {
    if (scope.value === 'course') return courseTopics();
    if (scope.value === 'all') return allTopics;
    return topicGroups.find(([id]) => id === scope.value)[2];
  }

  function loadTopics(preferred) {
    const topics = availableTopics();
    select.replaceChildren();
    if (includeAll) {
      const allLabel = { course: 'All course topics', all: 'All syllabus topics' }[scope.value] ?? 'All topics in this section';
      addOptions(select, [['all', allLabel]]);
    }
    addOptions(select, topics);
    if ([...select.options].some(({ value }) => value === preferred)) select.value = preferred;
    random.disabled = topics.length < 2 && select.value !== 'all';
  }

  const random = action('Randomise topic', () => {
    const topics = availableTopics();
    const current = topics.findIndex(([id]) => id === select.value);
    select.value = topics[randomOther(topics.length, current)][0];
    select.dispatchEvent(new Event('change'));
  });

  select.addEventListener('change', () => {
    random.disabled = availableTopics().length < 2 && select.value !== 'all';
  });
  scope.addEventListener('change', () => {
    state[scopeKey] = scope.value;
    loadTopics(select.value);
    select.dispatchEvent(new Event('change'));
  });
  studyTopicRoutes.set(select.id, (topic) => {
    if (![...select.options].some(({ value }) => value === topic)) {
      scope.value = 'all';
      state[scopeKey] = scope.value;
      loadTopics(topic);
      select.dispatchEvent(new Event('change'));
    } else if (select.value !== topic) {
      select.value = topic;
      select.dispatchEvent(new Event('change'));
    }
  });
  loadTopics(selected);
  return { field, select, scopeField, availableTopics, random };
}

function loadStudySections(select, topic, savedSection) {
  select.replaceChildren();
  addOptions(select, [['all', 'All sections'], ...(studyTopics[topic] || []).map(({ title }, index) => [String(index), title])]);
  select.value = [...select.options].some(({ value }) => value === savedSection) ? savedSection : 'all';
  select.disabled = select.options.length < 2;
}

function matchingText(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’‘]/g, "'").trim().toLowerCase();
}

function toolLinks(topic, current) {
  const nav = element('nav', '', 'history-section-links history-topic-tools');
  nav.setAttribute('aria-label', 'More ways to study ' + topicTitles[topic]);
  const fromNotes = current === 'notes';
  const destinations = [
    ['notes', 'Notes'],
    ['flashcards', fromNotes ? 'Review flashcards' : 'Flashcards'],
    ['paper-1', fromNotes ? 'Practise written answers' : 'Structured questions'],
    ['quiz', fromNotes ? 'Take an MCQ quiz' : 'MCQs']
  ];
  for (const [view, label] of destinations) {
    if (view === current) continue;
    const href = view === 'notes' ? '#history-topic-' + topic : '#history-' + view + '/' + topic;
    const anchor = link(label, href, 'gallery-button');
    anchor.setAttribute('aria-label', label + ' for ' + topicTitles[topic]);
    if (fromNotes) {
      const arrow = element('span', '→', 'history-notes-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      anchor.append(arrow);
    }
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
function addLessons(id, notes) {
  const got = lessonCache[id] ??= fetch('history-lessons/' + id + '.json?v=1').then((r) => (r.ok ? r.json() : null)).catch(() => null);
  got.then((L) => {
    if (!L || !Array.isArray(L.sections) || notes.dataset.topic !== id || notes.querySelector('.history-lesson')) return;
    const timeline = element('section', '', 'history-timeline-block');
    timeline.append(element('h3', 'Timeline'));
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
    const firstSection = notes.querySelector('.history-note-section');
    if (firstSection) notes.insertBefore(timeline, firstSection);
    const words = L.sections.reduce((n, s) => n + String(s.story || '').split(/\s+/).length, 0);
    const read = document.querySelector('#history-notes-meta .history-meta-read');
    if (read) read.textContent = Math.max(1, Math.round((words + notes.textContent.split(/\s+/).length / 3) / 200)) + ' min read';
    L.sections.forEach((s, i) => {
      const box = notes.querySelector('.history-note-section[data-lesson="' + i + '"]');
      if (!box) return;
      const facts = box.querySelector('.history-key-facts');
      const lesson = element('div', '', 'history-lesson');
      const story = element('div', '', 'history-story');
      for (const para of String(s.story || '').split(/\n\s*\n/)) story.append(element('p', para));
      lesson.append(story);
      if (Array.isArray(s.points) && s.points.length) {
        const points = element('ul', '', 'history-points');
        for (const { k, t } of s.points) {
          const li = element('li');
          li.dataset.kind = k;
          li.append(element('b', k), element('span', t));
          points.append(li);
        }
        lesson.append(element('h4', 'Why it matters'), points);
      }
      box.insertBefore(lesson, facts);
      if (facts) box.insertBefore(element('h4', 'Key facts'), facts);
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
      box.append(checkYourself(id, i, L.sections));
    });
  });
}

/* Check yourself at the end of each lesson: its five recall questions, answered one tap at a time, each with the
   reason. They count in the MCQ totals and missed ones go into Review, as in the quiz; 4 of 5 ticks the lesson
   (`lessonsDone`, "<topic>/<n>"), shown on the Topics page. Then the way on: the next lesson or Build an argument. */
function checkYourself(id, index, sections) {
  const wrap = element('section', '', 'history-check');
  const rows = recallQuestions.filter((row) => row[0] === id && row[5] === index);
  const key = id + '/' + index;
  const result = element('p', '', 'history-check-result');
  result.setAttribute('role', 'status');
  if (rows.length) {
    wrap.append(element('h4', 'Check yourself'), element('p', rows.length + ' quick questions on this lesson. Tap an answer.', 'history-check-lede'));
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
          const stats = state.quizStats[id] ??= { attempted: 0, correct: 0 };
          stats.attempted++;
          const mistake = recallKey(id, question);
          if (ok) { stats.correct++; right++; delete state.quizMistakes[mistake]; }
          else state.quizMistakes[mistake] = { id, question, chosen: choice };
          if (++answered === rows.length) {
            const passed = right >= Math.min(4, rows.length);
            if (passed) (state.lessonsDone ??= {})[key] = true;
            result.textContent = right + ' of ' + rows.length + (passed ? ' right. Lesson done.' : ' right. Read the lesson again, then try the MCQs for this topic.');
            result.classList.toggle('is-done', passed);
          }
          save();
          renderReview();
        });
        options.append(button);
      });
      card.append(options, why);
      wrap.append(card);
    });
    if (state.lessonsDone?.[key]) { result.textContent = 'Done before. Try them again any time.'; result.classList.add('is-done'); }
    wrap.append(result);
  }
  const next = index + 1 < sections.length
    ? link('Next: ' + (index + 2) + '. ' + sections[index + 1].title + ' →', '#history-topic-' + id + '/section-' + (index + 2), 'history-next')
    : link('Next: Build an argument →', '#history-topic-' + id + '/argument', 'history-next');
  wrap.append(next);
  return wrap;
}

function reveal(label, text) {
  const details = element('details');
  details.append(element('summary', label), element('p', text));
  return details;
}

function galleryObject(id, inDialog = false) {
  const source = gallerySources[id];
  if (!source) return null;
  const section = element('section', '', 'history-note-section history-gallery-object');
  const title = element('h3', source.title);
  if (!inDialog) title.id = 'history-note-source';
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

function openTopic(id, sectionId = '') {
  const hash = '#history-topic-' + id + (sectionId ? '/' + sectionId : '');
  if (location.hash !== hash) {
    location.hash = hash;
    return;
  }
  const [, title, overview, question, advice] = allTopics.find(([topic]) => id === topic);
  const heading = byId('history-notes-title');
  const notes = byId('history-notes-content');
  const rail = byId('history-lesson-rail');
  const toc = byId('history-lesson-toc');
  if (notes.dataset.topic !== id) {
    notes.dataset.topic = id;
    heading.textContent = title;
    const place = topicPlace(id);
    const lessons = studyTopics[id];
    // the left rail, as in Quilio: the other topics in this group, then where else to go
    const railHead = element('p', place.name + ' · topic ' + place.number, 'history-rail-eyebrow');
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
    goTo.append(element('p', 'Go to', 'history-rail-eyebrow'), link('All topics', '#history-topics'),
      link('Flashcards for this topic', '#history-flashcards/' + id), link('MCQs for this topic', '#history-quiz/' + id));
    const { field, select } = groupedTopicSelector('Open another topic', id);
    select.addEventListener('change', () => openTopic(select.value));
    rail.replaceChildren(railHead, siblings, goTo, field);
    // the right rail: what is in this topic, lit as the student reads
    const contents = element('nav', '', 'history-notes-contents');
    contents.setAttribute('aria-label', 'Sections in this topic');
    const list = element('ol');
    for (const [index, section] of lessons.entries()) {
      const item = element('li');
      item.append(link((index + 1) + '. ' + section.title, '#history-topic-' + id + '/section-' + (index + 1)));
      list.append(item);
    }
    const argumentLink = element('li');
    argumentLink.append(link('Build an argument', '#history-topic-' + id + '/argument'));
    list.append(argumentLink);
    contents.append(element('p', 'In this topic', 'history-rail-eyebrow'), list);
    toc.replaceChildren(contents);
    // the head of the card: where it sits, what is in it, and a first look
    const crumbs = byId('history-notes-crumbs');
    crumbs.replaceChildren(link('History', '#history-home'), element('span', '›'), link(place.name, '#history-topics'),
      element('span', '›'), element('span', title));
    const meta = byId('history-notes-meta');
    const facts = lessons.reduce((n, section) => n + section.facts.length, 0);
    meta.replaceChildren(element('span', (place.key === 'depth' ? 'Depth study ' : 'Core ' + place.key.toUpperCase() + ' · ') + place.number, 'history-meta-pill'),
      element('span', lessons.length + ' lessons'), element('span', facts + ' key facts'), element('span', '', 'history-meta-read'));
    meta.dataset.group = place.key;
    const first = element('div', '', 'history-first-look');
    first.append(element('p', 'First look', 'history-rail-eyebrow'), element('p', overview));
    const chips = element('nav', '', 'history-chips');
    chips.setAttribute('aria-label', 'Lessons in this topic');
    for (const [index, section] of lessons.entries()) chips.append(link((index + 1) + '. ' + section.title, '#history-topic-' + id + '/section-' + (index + 1)));
    notes.replaceChildren(first, toolLinks(id, 'notes'), chips);
    for (const [index, { title: sectionTitle, facts }] of studyTopics[id].entries()) {
      const section = element('section', '', 'history-note-section');
      section.dataset.lesson = String(index);
      const subheading = element('h3', '', 'history-lesson-title');
      subheading.append(element('span', String(index + 1), 'history-lesson-num'), element('span', sectionTitle));
      subheading.id = 'history-note-section-' + (index + 1);
      subheading.tabIndex = -1;
      section.append(subheading);
      const evidence = element('dl', '', 'history-key-facts');
      for (const { answer, explanation } of facts) {
        evidence.append(element('dt', answer), element('dd', explanation));
      }
      section.append(evidence);
      notes.append(section);
    }
    if (overviewPrompts[id]) {
      const overview = element('section', '', 'history-note-section');
      const title = element('h3', 'Focus questions');
      title.id = 'history-note-focus';
      title.tabIndex = -1;
      overview.append(title);
      for (const [question, guidance] of overviewPrompts[id]) overview.append(reveal(question, guidance));
      overview.append(element('p', 'Adapted from the 2025–7 IGCSE History Overview.'));
      const shortcut = element('li');
      shortcut.append(link('Focus questions', '#history-topic-' + id + '/focus'));
      list.insertBefore(shortcut, argumentLink);
      notes.append(overview);
    }
    addLessons(id, notes);
    if (id === 'versailles') versaillesLesson(notes);
    const source = galleryObject(id);
    if (source) {
      notes.append(source);
      const shortcut = element('li');
      shortcut.append(link('Historical source', '#history-topic-' + id + '/source'));
      list.insertBefore(shortcut, argumentLink);
    }
    if (glossary[id]) {
      const terms = element('dl');
      for (const [term, example] of glossary[id]) terms.append(element('dt', term), element('dd', example));
      notes.append(element('h3', 'Key terms'), terms);
    }
    if (turningPoints[id]) {
      const timeline = element('ol');
      for (const [date, event] of turningPoints[id]) timeline.append(element('li', date + ' · ' + event));
      notes.append(element('h3', 'Turning points'), timeline);
    }
    if (interpretations[id]) {
      const [first, second, challenge] = interpretations[id];
      notes.append(element('h3', 'Compare interpretations'), element('p', first), element('p', second), element('p', challenge));
    }
    const argument = element('h3', 'Build an argument');
    argument.id = 'history-note-argument';
    argument.tabIndex = -1;
    notes.append(argument, element('p', question),
      ...markedWriting('notes-writing-' + id, 'Your answer', topicDrill(id, question, advice)));
    const actions = element('div', '', 'history-notes-actions');
    actions.append(studiedButton(id));
    if (id !== 'versailles') actions.append(flagButton('topic-' + id, title));
    actions.append(link('Back to top of notes', '#history-topic-' + id, 'gallery-button'));
    notes.append(actions);
  }
  if (state.last !== id || state.lastSection !== sectionId) {
    state.last = id;
    state.lastSection = sectionId;
    renderResume();
    save();
  }
  showView('history-notes');
  const target = sectionId && byId('history-note-' + sectionId);
  for (const shortcut of toc.querySelectorAll('.history-notes-contents a')) {
    if (target && shortcut.hash === hash) shortcut.setAttribute('aria-current', 'location');
    else shortcut.removeAttribute('aria-current');
  }
  if (target) target.scrollIntoView({ block: 'start' });
  else window.scrollTo(0, 0);
  (target || heading).focus({ preventScroll: true });
  watchContents(toc);
}

// Lights the section being read in the "In this topic" list (shown on wide screens): the last heading above a third of the way down
let contentsWatch;
function watchContents(toc) {
  if (contentsWatch) removeEventListener('scroll', contentsWatch);
  const links = [...toc.querySelectorAll('a')].map((a) => [byId('history-note-' + a.hash.split('/')[1]), a]).filter(([node]) => node);
  let queued = false;
  contentsWatch = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (byId('history-notes').hidden || !toc.offsetParent) return;
      let here = null;
      for (const [node, a] of links) if (node.getBoundingClientRect().top < innerHeight / 3) here = a;
      for (const [, a] of links) a.classList.toggle('is-here', a === here);
    });
  };
  addEventListener('scroll', contentsWatch, { passive: true });
  contentsWatch();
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
  session.replaceChildren(element('h3', 'Quick review'),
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
      item.append(link(question, '#history-topic-' + id), element('p', 'Your answer: ' + chosen));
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
    wrapper.append(photo, status);
  }
  return wrapper;
}

function versaillesLesson(card) {
  card.append(element('h3', 'From armistice to treaty'));
  const timeline = element('ol');
  for (const event of [
    'November 1918 · The Armistice ended fighting on the Western Front.',
    'January 1919 · The Paris Peace Conference opened.',
    'June 1919 · Germany signed the Treaty of Versailles.'
  ]) timeline.append(element('li', event));
  card.append(timeline, element('h3', 'Evidence to use'));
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

function renderResume() {
  const last = allTopics.find(([id]) => id === state.last);
  const link = byId('history-resume');
  byId('history-resume-label').textContent = last ? 'Resume ' + last[1] : 'Browse topics';
  link.href = last ? '#history-topic-' + last[0] + (state.lastSection ? '/' + state.lastSection : '') : '#history-topics';
  link.onclick = last ? (event) => {
    event.preventDefault();
    openTopic(last[0], state.lastSection || '');
  } : null;
}

function iconSvg(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  svg.setAttribute('class', 'gallery-icon');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', '#gallery-icon-' + name);
  svg.append(use);
  return svg;
}

// A topic's place in its group (Core option A, Core option B, Depth studies): its number there, from 1
function topicPlace(id) {
  for (const [key, name, topics] of topicGroups) {
    const at = topics.findIndex(([topic]) => topic === id);
    if (at >= 0) return { key, name, number: at + 1, topics };
  }
  return { key: '', name: '', number: 0, topics: [] };
}

// A topic on the Topics page, laid out like Quilio's: its number and picture, its title, and its lessons to open
function topicCard(id, title) {
  const [icon, preview] = topicPreviews[id] || ['topics', ''];
  const { number } = topicPlace(id);
  const item = element('li', '', 'history-topic-row');
  if (state.completed[id]) item.classList.add('is-done');
  const side = link('', '#history-topic-' + id, 'history-topic-num');
  side.setAttribute('aria-hidden', 'true');
  side.tabIndex = -1;
  side.append(element('span', String(number)), iconSvg(icon));
  const body = element('div', '', 'history-topic-body');
  const head = element('div', '', 'history-topic-head');
  const titleLink = link(title, '#history-topic-' + id, 'history-topic-title');
  const lessons = studyTopics[id] || [];
  const done = lessons.filter((_, index) => state.lessonsDone?.[id + '/' + index]).length;
  head.append(titleLink, element('span', state.completed[id] ? 'Studied' : done ? done + ' of ' + lessons.length + ' lessons done' : lessons.length + ' lessons', 'history-topic-count'));
  body.append(head);
  if (preview) body.append(element('p', preview, 'history-topic-preview'));
  const list = element('ol', '', 'history-topic-lessons');
  lessons.forEach((section, index) => {
    const li = element('li');
    const a = link('', '#history-topic-' + id + '/section-' + (index + 1));
    a.append(element('span', '', 'history-topic-dot'), element('b', number + '.' + (index + 1)), element('span', section.title));
    if (state.lessonsDone?.[id + '/' + index]) li.classList.add('is-done');
    li.append(a);
    list.append(li);
  });
  body.append(list);
  item.append(side, body);
  return item;
}

function renderTopics() {
  const output = byId('history-topic-list');
  const aliases = { ww1: 'first world war', ww2: 'second world war', usa: 'united states', ussr: 'soviet', lon: 'league of nations' };
  const query = matchingText(search.value).replace(/\b(ww1|ww2|usa|ussr|lon)\b/g, key => aliases[key]);
  const selected = topicScope.value;
  const courseIds = new Set(courseTopics().map(([id]) => id));
  output.replaceChildren();
  let count = 0;
  for (const [key, name, topics] of topicGroups) {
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
    const heading = element('h3', name);
    heading.id = 'history-topic-group-' + key;
    section.setAttribute('aria-labelledby', heading.id);
    section.append(heading, grid);
    output.append(section);
  }
  byId('history-topic-count').textContent = count === 1 ? '1 topic' : count + ' topics';
  const studied = allTopics.filter(([id]) => state.completed[id]).length;
  const bar = byId('history-topics-bar');
  if (bar) {
    const lessonCount = allTopics.reduce((n, [id]) => n + (studyTopics[id] || []).length, 0);
    const lessonsDone = Object.keys(state.lessonsDone || {}).length;
    byId('history-topics-done').textContent = lessonsDone + ' of ' + lessonCount + ' lessons done';
    bar.style.width = (100 * lessonsDone / lessonCount) + '%';
    byId('history-topics-sum').textContent = studied + ' of ' + allTopics.length + ' topics marked studied';
  }
  if (!count) output.append(element('p', 'No matching topics. Try another search or choose a different topic group.'));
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
  const { field, select, scopeField, random: randomTopic } =
    studyTopicControls('flashcard', 'Flashcard topic', state.flashcardTopic);
  const { field: sectionField, select: sectionSelect } = topicSelector([], 'Section');
  sectionSelect.setAttribute('aria-label', 'Section');
  const { field: jumpField, select: jumpSelect } = topicSelector([], 'Jump to a card');
  const filters = element('div', '', 'history-study-filters');
  filters.append(scopeField, field, sectionField, randomTopic);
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
  const dueToggle = action('Study cards due', () => {
    location.hash = dueOnly ? '#history-flashcards' : '#history-flashcards/due';
  });
  const typed = element('label', 'Try recalling the answer before you flip');
  const attempt = element('input');
  attempt.type = 'text';
  typed.append(attempt);
  const recallFeedback = element('p');
  recallFeedback.setAttribute('role', 'status');
  const ratings = element('div', '', 'history-recall-ratings');
  for (const rating of ['Again', 'Hard', 'Got it']) {
    ratings.append(action(rating, () => {
      const current = facts[index];
      const key = recallKey(current.topic, current.prompt);
      state.flashcardRatings[key] = { ...nextReview(rating, state.flashcardRatings[key]?.interval),
        topic: current.topic, prompt: current.prompt };
      save();
      renderReview();
      if (dueOnly) loadDue();
      else if (index < facts.length - 1) move(1);
      else showAnswer(false);
      (panel.hidden ? dueToggle : card).focus();
    }));
  }
  const empty = element('p', 'No cards due. Rate cards while browsing to schedule them for review.');
  empty.setAttribute('role', 'status');
  empty.hidden = true;
  const previous = action('Previous', () => move(-1, previous));
  const next = action('Next', () => move(1, next));
  const random = action('Randomise card', () => move(randomOther(facts.length, index) - index));
  controls.append(previous, next, random);
  panel.append(deckHeader, meter, typed, card, announcement, recallFeedback, ratings, controls, jumpField);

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
  byId('history-flashcards-list').replaceChildren(dueToggle, filters, related, empty, panel);
  studyTopicRoutes.set('history-flashcards-due', enabled => {
    if (enabled === dueOnly) return;
    dueOnly = enabled;
    filters.hidden = related.hidden = enabled;
    dueToggle.textContent = enabled ? 'Browse flashcard decks' : 'Study cards due';
    if (enabled) loadDue();
    else loadDeck();
  });
}

function renderQuiz() {
  allQuestions ??= [...misconceptionQuestions, ...recallQuestions, ...questions, ...recallBank().quizzes];
  const output = byId('history-quiz-list');
  const { field, select, scopeField, random: randomTopic, availableTopics } =
    studyTopicControls('quiz', 'Quiz topic', state.quizTopic, true);
  const { field: sectionField, select: sectionSelect } = topicSelector([], 'Section');
  sectionSelect.setAttribute('aria-label', 'Section');
  const savedSections = state.quizSections ??= {};
  const savedSets = state.quizSets ??= {};
  const { field: setField, select: setSelect } = topicSelector([], 'Question set');
  const controls = element('div', '', 'history-study-filters');
  controls.append(scopeField, field, sectionField, setField, randomTopic);
  const body = element('div');
  const related = element('div', '', 'history-study-related');
  const retry = action('Retry missed questions', () => {
    location.hash = missedOnly ? '#history-quiz' : '#history-quiz/missed';
  });
  output.replaceChildren(controls, retry, related, body);
  studyTopicRoutes.set('history-quiz-missed', (enabled) => {
    if (missedOnly === enabled) return;
    missedOnly = enabled;
    controls.hidden = enabled;
    retry.textContent = enabled ? 'Browse regular quizzes' : 'Retry missed questions';
    updateTopic();
  });
  let missedOnly = false;
  const setSize = 10;
  let bank = [];
  let currentSet = [];
  let randomOrder;

  const random = action('Randomise questions', () => {
    const candidates = bank.filter((question) => !currentSet.includes(question));
    const shuffled = [...candidates, ...currentSet];
    // Draw from unseen-in-this-set questions first, then fill a small topic's remaining slots.
    for (let i = 0; i < Math.min(setSize, shuffled.length); i++) {
      const limit = Math.max(i + 1, i < candidates.length ? candidates.length : shuffled.length);
      const j = i + Math.floor(Math.random() * (limit - i));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    randomOrder = shuffled;
    setSelect.selectedIndex = 0;
    renderSet();
  });
  const mixed = action('Mix my course topics', () => {
    const ids = new Set(courseTopics().map(([id]) => id));
    const grouped = new Map();
    for (const item of allQuestions) {
      if (!ids.has(item[0])) continue;
      if (!grouped.has(item[0])) grouped.set(item[0], []);
      grouped.get(item[0]).push(item);
    }
    const topics = [...grouped.keys()].sort((a, b) => {
      const weight = id => {
        const { attempted = 0, correct = 0 } = state.quizStats[id] || {};
        return attempted ? (attempted - correct) / attempted : 1;
      };
      return weight(b) - weight(a);
    });
    bank = topics.flatMap(id => grouped.get(id));
    const first = topics.map(id => {
      const items = grouped.get(id);
      const misses = items.filter(([topic, question]) => Object.hasOwn(state.quizMistakes, recallKey(topic, question)));
      const pool = misses.length ? misses : items;
      return pool[Math.floor(Math.random() * pool.length)];
    });
    bank = [...first, ...bank.filter(item => !first.includes(item))].slice(0, setSize);
    randomOrder = undefined;
    setSelect.replaceChildren(new Option('Mixed course set', '0'));
    related.replaceChildren(element('p', 'Topics are mixed using your course and past practice.'));
    renderSet();
  });
  controls.append(random, mixed);

  function renderSet() {
    const start = Number(setSelect.value) * setSize;
    if (!missedOnly && !randomOrder && setSelect.selectedOptions[0]?.text !== 'Mixed course set') {
      savedSets[select.value + '/' + sectionSelect.value] = Number(setSelect.value);
      save();
    }
    const quiz = element('form', '', 'history-quiz-form');
    if (!bank.length) { body.replaceChildren(element('p', 'No missed questions to retry.')); return; }
    const score = element('p');
    score.setAttribute('role', 'status');
    currentSet = (randomOrder || bank).slice(start, start + setSize);
    if (missedOnly) currentSet = currentSet.map(([id, question, choices, correct, ...rest]) =>
      [id, question, [...choices.slice(1), choices[0]], (correct + choices.length - 1) % choices.length, ...rest]);
    const cards = currentSet.map(([id, question, choices, correct, explanation], index) => {
      const fieldset = element('fieldset', '', 'history-card');
      const name = 'quiz-question-' + (start + index + 1);
      fieldset.append(element('legend', (start + index + 1) + '. ' + question));
      if (select.value === 'all' || missedOnly) fieldset.append(element('p', topicTitles[id], 'history-study-label'));
      for (const [choiceIndex, choice] of choices.entries()) {
        const label = element('label');
        const radio = element('input');
        radio.type = 'radio';
        radio.name = name;
        radio.value = String(choiceIndex);
        radio.required = true;
        label.append(radio, ' ' + choice);
        fieldset.append(label);
      }
      const feedback = element('p');
      feedback.hidden = true;
      fieldset.append(feedback);
      quiz.append(fieldset);
      return { id, question, name, choices, correct, explanation, fieldset, feedback };
    });
    const submit = element('button', 'Check answers', 'history-action');
    const reset = action('Try again', () => {
      quiz.reset();
      score.textContent = '';
      actions.querySelector('[data-load-remaining]')?.remove();
      for (const { fieldset, feedback } of cards) {
        fieldset.disabled = false;
        fieldset.classList.remove('history-correct', 'history-missed');
        feedback.hidden = true;
      }
      submit.hidden = false;
      reset.hidden = true;
      quiz.querySelector('input').focus();
    });
    reset.hidden = true;
    function moveSet(offset) {
      setSelect.selectedIndex += offset;
      renderSet();
      if (missedOnly) body.querySelector('input')?.focus();
      else setSelect.focus();
    }
    const previous = action('Previous set', () => moveSet(-1));
    const next = action('Next set', () => moveSet(1));
    previous.disabled = setSelect.selectedIndex === 0;
    next.disabled = setSelect.selectedIndex === setSelect.options.length - 1;
    const actions = element('div', '', 'history-section-links');
    actions.append(submit, reset, previous, next);
    quiz.append(actions, score);
    quiz.addEventListener('submit', (event) => {
      event.preventDefault();
      const answers = new FormData(quiz);
      let correctCount = 0;
      for (const { id, question, name, choices, correct, explanation, fieldset, feedback } of cards) {
        const isCorrect = answers.get(name) === String(correct);
        const key = recallKey(id, question);
        const stats = state.quizStats[id] ??= { attempted: 0, correct: 0 };
        stats.attempted++;
        if (isCorrect) {
          correctCount++;
          stats.correct++;
          delete state.quizMistakes[key];
        } else {
          state.quizMistakes[key] = { id, question, chosen: choices[Number(answers.get(name))] };
        }
        fieldset.disabled = true;
        fieldset.classList.add(isCorrect ? 'history-correct' : 'history-missed');
        feedback.textContent = (isCorrect ? 'Correct. ' : 'Correct answer: ' + choices[correct] + '. ') + explanation;
        if (!isCorrect) {
          const row = currentSet.find((entry) => entry[0] === id && entry[1] === question);
          if (Number.isInteger(row?.[5])) feedback.append(' ', link('Review this section', '#history-topic-' + id + '/section-' + (row[5] + 1)));
        }
        feedback.hidden = false;
      }
      score.textContent = correctCount + '/' + cards.length + ' correct';
      if (missedOnly) {
        const nextReview = action('Load remaining mistakes', updateTopic);
        nextReview.dataset.loadRemaining = '';
        actions.append(nextReview);
      }
      submit.hidden = true;
      reset.hidden = false;
      reset.focus();
      renderReview();
      save();
    });
    body.replaceChildren(quiz);
  }

  function updateTopic() {
    state.quizTopic = select.value;
    const included = new Set(select.value === 'all' ? availableTopics().map(([id]) => id) : [select.value]);
    const section = sectionSelect.value;
    bank = allQuestions.filter(([id, question, , , , sectionIndex]) => missedOnly
      ? Object.hasOwn(state.quizMistakes, recallKey(id, question))
      : included.has(id) && (section === 'all' || sectionIndex === Number(section)));
    randomOrder = undefined;
    random.disabled = bank.length < 2;
    setSelect.replaceChildren();
    for (let start = 0; start < bank.length; start += setSize) {
      const option = element('option', 'Questions ' + (start + 1) + '–' + Math.min(start + setSize, bank.length) + ' of ' + bank.length);
      option.value = String(start / setSize);
      setSelect.append(option);
    }
    if (!missedOnly && setSelect.options.length) {
      setSelect.selectedIndex = Math.min(savedSets[select.value + '/' + sectionSelect.value] ?? 0, setSelect.options.length - 1);
    }
    related.replaceChildren(select.value === 'all' ? link('Browse topic notes', '#history-topics', 'gallery-button') : toolLinks(select.value, 'quiz'));
    renderSet();
  }

  function loadTopic() {
    loadStudySections(sectionSelect, select.value, savedSections[select.value]);
    updateTopic();
  }

  select.addEventListener('change', () => {
    loadTopic();
    rememberToolTopic('history-quiz', select.value);
    save();
  });
  sectionSelect.addEventListener('change', () => {
    savedSections[select.value] = sectionSelect.value;
    updateTopic();
    save();
  });
  setSelect.addEventListener('change', renderSet);
  loadTopic();
}

function practiceCard(id, title, description) {
  const card = element('article', '', 'history-card');
  card.id = 'history-' + id;
  card.append(element('h3', title), element('p', description));
  return card;
}

function renderPaperFour(container, activeDepth) {
  const { field, select } = topicSelector(Object.values(depths), 'Paper 4 depth study', state.paperFourDepth || activeDepth);
  const { field: setField, select: setSelect } = topicSelector([], 'Paper 4 question set');
  const filters = element('div', '', 'history-study-filters');
  const workspace = element('section', '', 'history-question-workspace');
  const random = action('Randomise question set', () => {
    setSelect.selectedIndex = randomOther(setSelect.length, setSelect.selectedIndex);
    showSet();
  });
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
  const grid = element('div', '', 'history-grid');

  const paper1 = practiceCard('paper-1', 'Paper 1 · Structured questions', '2 hours · 60 marks. Choose a topic and question to practise.');
  const { field: topicLabel, select: topicSelect } = groupedTopicSelector('Practice topic', state.practiceTopic);
  topicSelect.id = 'history-practice-topic';
  const { field: marksLabel, select: marksSelect } = topicSelector([
    ['all', 'Any mark value'], ['4', '4 marks · Describe'], ['6', '6 marks · Explain'],
    ['10', '10 marks · Evaluate'], ['ai', 'Writing drill with AI feedback']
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
  const random = action('Randomise question', () => {
    const current = matches.findIndex(({ key }) => key === state.practiceSelections[topicSelect.value]);
    showQuestion(matches[randomOther(matches.length, current)], true);
    save();
  });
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
      heading.scrollIntoView({ block: 'nearest' });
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
    const selected = matches.find(({ key }) => key === state.practiceSelections[id]);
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
    entries.push({ section: 'Writing drill with AI feedback', key: 'ai', prompt: question, guidance, draftId: 'paper-1-' + id });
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

  const paper2 = practiceCard('paper-2', 'Paper 2 · Document questions', '1 hour 45 minutes · 40 marks. Try this standalone Versailles source drill.');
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
    '../study-workspaces/?subject=history' + (focus ? '&pack=' + encodeURIComponent(focus[0]) : '') + '#paper2', 'history-action'));
  grid.append(paper2);

  if (state.course.route !== '3') {
    const paper4 = practiceCard('paper-4', 'Paper 4 · Alternative to Coursework', '1 hour · 40 marks. Practise a structured account followed by an assessment of significance.');
    renderPaperFour(paper4, depth?.[0]);
    grid.append(paper4);
  }

  const mocks = practiceCard('mocks', 'Mock exams', 'Original Cambridge-style papers with a timer and marking guidance.');
  mocks.append(element('p', 'Loading mock exams…'));
  let loaded;
  mocks.addEventListener('history-open', () => {
    if (loaded) return;
    loaded = Promise.all([
      import('./history-mock-view.js?v=self-mark-2'),
      import('./history-mocks.js?v=source-desk')
    ]).then(([{ renderMockExams }, { paperOneMocks, paperTwoMocks }]) => {
      const exams = [...paperOneMocks, ...paperTwoMocks, ...(state.course.route === '3' ? [] : paperFourMocks)];
      const player = renderMockExams(exams, state, { element, action, link, reveal, save, topicSelector, writing, markingPanel });
      mocks.lastElementChild.replaceWith(player);
      mocks.dispatchEvent(new Event('history-mock-ready'));
    }).catch(() => {
      loaded = undefined;
      mocks.lastElementChild.replaceWith(action('Retry loading mocks', () => mocks.dispatchEvent(new Event('history-open'))));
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
  grid.append(mocks);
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
  byId('history-course').textContent = description.join(' · ') || 'Choose the course your school teaches.';
  byId('history-active-course').textContent = description.join(' · ') || 'Set your course to see the right topics and papers.';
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
  const coursework = route === '3';
  byId('gallery-route').href = coursework ? '#history-coursework' : '#history-paper-4';
  byId('gallery-route-title').textContent = coursework ? 'Coursework' : 'Paper 4';
  byId('gallery-route-description').textContent = coursework ? 'Research log and checklist' : 'Depth-study practice';
  byId('gallery-route-time').hidden = coursework;
  selectPracticePaper(location.hash.slice(1).split('/')[0]);
  if (quizLoaded) renderQuiz();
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
  settings.open = false;
  settings.querySelector('summary').focus();
});
search.addEventListener('input', renderTopics);
topicScope.addEventListener('change', renderTopics);
renderSkillMarking();
renderCourse();
const views = [...document.querySelectorAll('.history-view')];
const tabs = [...document.querySelectorAll('.history-nav a')];

function showView(id) {
  for (const view of views) view.hidden = view.id !== id;
  byId('history-study-bar').hidden = id === 'history-home';
  const tabId = id === 'history-notes' ? 'history-topics' : id;
  byId('history-menu').open = false;
  for (const tab of document.querySelectorAll('.history-nav a, #history-menu nav a')) {
    if (tab.hash === '#' + tabId) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
}

function selectPracticePaper(id) {
  const papers = [...byId('history-practice-list').querySelectorAll('.history-grid > article')];
  const selected = papers.find((paper) => paper.id === id);
  const currentHash = selected ? '#' + selected.id : '#history-practice';
  byId('history-practice-list').classList.toggle('history-single-paper', Boolean(selected));
  for (const paper of papers) paper.hidden = Boolean(selected && paper !== selected);
  for (const link of practiceLinks) {
    link.hidden = !['#history-practice', '#history-coursework'].includes(link.hash) && !papers.some((paper) => '#' + paper.id === link.hash);
    if (link.hash === currentHash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  return selected;
}

function navigate() {
  const [id, detail] = location.hash.slice(1).split('/');
  if (id === 'history-quiz' && !quizLoaded) {
    renderQuiz();
    quizLoaded = true;
  }
  if (id === 'history-flashcards' && !flashcardsLoaded) {
    renderFlashcards();
    flashcardsLoaded = true;
  }
  studyTopicRoutes.get('history-quiz-missed')?.(id === 'history-quiz' && detail === 'missed');
  studyTopicRoutes.get('history-flashcards-due')?.(id === 'history-flashcards' && detail === 'due');
  if (id.startsWith('history-topic-') && Object.hasOwn(topicTitles, id.slice(14))) {
    openTopic(id.slice(14), detail);
    return;
  }
  if (id === 'history-topics') renderTopics();
  const selectors = {
    'history-paper-1': 'history-practice-topic',
    'history-flashcards': 'history-flashcard-topic',
    'history-quiz': 'history-quiz-topic'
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
  const paper = selectPracticePaper(['history-ems', 'history-source-skills'].includes(id) ? 'history-paper-2' : id);
  const unavailablePaper = !paper && !byId(id) && practiceLinks.some((link) => link.hash === '#' + id);
  const targetId = id === 'history-notes' ? 'history-topics' : id;
  const target = byId(unavailablePaper ? 'history-practice' : targetId);
  if (id === 'history-mocks' || id === 'history-practice') byId('history-mocks')?.dispatchEvent(new Event('history-open'));
  if (id === 'history-mocks' && detail) target?.querySelector('.history-mock-player')?.dispatchEvent(new CustomEvent('history-mock-link', { detail }));
  const view = target?.closest('.history-view');
  showView(view?.id || 'history-home');
  if (target === settings) {
    settings.open = true;
    settings.querySelector('summary').focus({ preventScroll: true });
  }
  if (leavingNotes && target?.id === 'history-topics') byId('history-topics-title').focus({ preventScroll: true });
  if (target === view && view) window.scrollTo(0, 0);
  else if (view) target.scrollIntoView();
  const heading = target?.matches('h4') ? target : target?.querySelector('h1, h2, h3');
  if (view && heading && target !== settings && (target === view || paper || ['history-ems', 'history-source-skills'].includes(id))) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

const menu = byId('history-menu');
for (const tab of tabs) menu.querySelector('nav').append(tab.cloneNode(true));
menu.querySelector('nav').append(link('Course settings', '#history-settings'), link('Mock exams', '#history-mocks'));
const exhibitDialog = byId('history-exhibit-dialog');
for (const exhibit of document.querySelectorAll('[data-exhibit]')) {
  exhibit.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || typeof exhibitDialog.showModal !== 'function') return;
    const topic = allTopics.find(([id]) => exhibit.hash === '#history-topic-' + id);
    if (!topic) return;
    event.preventDefault();
    const [id, title, overview, question] = topic;
    const content = byId('history-exhibit-content');
    const heading = element('h2', exhibit.querySelector('h3')?.textContent || title);
    heading.id = 'history-exhibit-title';
    const illustration = (exhibit.querySelector('svg') || document.querySelector('.gallery-pedestal svg')).cloneNode(true);
    const art = element('div', '', 'gallery-dialog-art');
    art.append(illustration);
    const lesson = element('a', 'Open full lesson', 'history-action');
    lesson.href = exhibit.hash;
    lesson.addEventListener('click', (lessonEvent) => {
      if (lessonEvent.metaKey || lessonEvent.ctrlKey || lessonEvent.shiftKey || lessonEvent.altKey) return;
      lessonEvent.preventDefault();
      exhibitDialog.close();
      openTopic(id);
    });
    const label = element('span', exhibit.querySelector('small')?.textContent || '1919 / Peace settlements', 'gallery-eyebrow');
    content.replaceChildren(label, heading, art, element('p', overview),
      element('p', question), studiedButton(id), lesson);
    const source = galleryObject(id, true);
    if (source) content.append(source);
    exhibitDialog.showModal();
  });
}

document.querySelector('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  const main = byId('main');
  main.focus({ preventScroll: true });
  main.scrollIntoView();
});
document.addEventListener('click', (event) => {
  const settingsLink = event.target.closest('a[href="#history-settings"]');
  if (settingsLink && location.hash === settingsLink.hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    navigate();
  }
});

window.addEventListener('hashchange', navigate);
navigate();

mountHistoryLanding({
  recallQuestions,
  recallCount: () => misconceptionQuestions.length + recallQuestions.length + questions.length + recallBank().quizzes.length,
  writtenCount: Object.values(studyTopics).flat().reduce((total, section) => total + section.parts.length, 0),
  topicTitles,
  prescribed: prescribed[2027]
});