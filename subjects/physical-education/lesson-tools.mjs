import { read, write } from './progress.mjs';

const syllabus = 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-physical-education-0413/';

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}
function link(text, href) {
  const a = element('a', text);
  a.href = href;
  return a;
}
function details(title) {
  const box = element('details', '', 'pe-worked');
  box.append(element('summary', title));
  return box;
}

// Keyed by lesson id. A lesson's syllabus checklist comes from its own section headings.
const diagrams = {
  'lesson-1-2': ['Elbow extension in a chest pass', ['Triceps contracts', 'Tendon transmits pull', 'Elbow straightens'],
    'The triceps pulls through its tendon to extend the elbow. The opposing biceps lengthens during active extension.'],
  'lesson-1-6': ['Find the middle part of each lever', ['Effort / fulcrum / resistance', 'Fulcrum / resistance / effort', 'Fulcrum / effort / resistance'],
    'First class has the fulcrum in the middle. Second class has the resistance in the middle. Third class has the effort in the middle. A curl is a third-class lever.'],
  'lesson-1-4': ['Route of oxygen to the working muscles', ['Airways', 'Alveoli', 'Lung capillaries', 'Heart', 'Muscle capillaries'],
    'Oxygen diffuses from the alveoli into lung capillaries. Oxygenated blood returns to the heart, which pumps it around the body.'],
  'lesson-2-4': ['Heart rate during recovery in one example', ['End of exercise: 156 bpm', 'After 1 minute: 118 bpm', 'After 2 minutes: 98 bpm'],
    'The heart rate dropped 38 bpm in the first minute and 20 bpm in the second. Compare recovery under the same test conditions. These values are example data.']
};

function recoveryChart() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 340 160');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('pe-recovery-chart');
  // The ordered list below gives the same data as this illustration.
  svg.innerHTML = '<path d="M35 12V131H319" fill="none" stroke="currentColor"/>' +
    '<polyline points="50,25 176,77 302,105" fill="none" stroke="currentColor" stroke-width="3"/>' +
    '<g fill="currentColor"><circle cx="50" cy="25" r="5"/><circle cx="176" cy="77" r="5"/><circle cx="302" cy="105" r="5"/></g>' +
    '<g fill="currentColor" text-anchor="middle" class="pe-diagram-label"><text x="50" y="151">0 min</text><text x="176" y="151">1 min</text><text x="302" y="151">2 min</text>' +
    '<text x="59" y="19">156 bpm</text><text x="176" y="65">118 bpm</text><text x="290" y="93">98 bpm</text></g>';
  return svg;
}

function diagram(key) {
  const [title, labels, caption] = diagrams[key];
  const figure = element('figure', '', 'pe-learning-figure');
  const diagram = element('ol', '', 'pe-diagram');
  for (const [index, label] of labels.entries()) {
    const item = element('li');
    item.append(element('span', String(index + 1), 'pe-diagram-number'), element('span', label, 'pe-diagram-label'));
    diagram.append(item);
  }
  const reveal = details('Show labels and explanation');
  const list = element('ol');
  labels.forEach(label => list.append(element('li', label)));
  reveal.append(list, element('p', caption));
  const toggle = element('button', 'Hide diagram labels', 'pe-button pe-secondary');
  toggle.type = 'button';
  toggle.setAttribute('aria-pressed', 'false');
  toggle.addEventListener('click', () => {
    const hidden = figure.classList.toggle('pe-hide-labels');
    toggle.textContent = hidden ? 'Show diagram labels' : 'Hide diagram labels';
    toggle.setAttribute('aria-pressed', String(hidden));
  });
  figure.append(element('figcaption', title));
  if (key === 'lesson-2-4') figure.append(recoveryChart());
  figure.append(diagram, toggle, reveal);
  return figure;
}

const lessons = [...document.querySelectorAll('.pe-lesson')];
const mastery = read('objectives', {});
const reviews = read('recall-review', {});
const list = document.querySelector('.pe-syllabus nav');
const glossary = details('Glossary and lesson search');
const query = document.createElement('input');
query.type = 'search';
query.placeholder = 'e.g. circulation, agility, badminton';
const label = element('label', 'Find terms in the lessons');
label.append(query);
const results = element('ul');
const indexed = lessons.flatMap(lesson => [...lesson.querySelectorAll('.pe-notes dt')].map(term =>
  ({ title: term.textContent, definition: term.nextElementSibling.textContent, lesson: lesson.id, text: lesson.textContent })));
function search() {
  const matches = indexed.filter(record => (record.title + ' ' + record.definition + ' ' + record.text)
    .toLowerCase().includes(query.value.trim().toLowerCase()));
  results.replaceChildren(...matches.map(({ title, definition, lesson }) => {
    const item = element('li');
    item.append(link(title, '#' + lesson), element('p', definition));
    return item;
  }));
  if (!matches.length) results.append(element('li', 'No lesson matched that search.'));
}
query.addEventListener('input', search);
glossary.append(label, results);
list.before(glossary);
search();

const review = details('Recall to revisit');
const dueList = element('ul');
review.append(dueList);
list.before(review);
function showDue() {
  dueList.replaceChildren();
  lessons.forEach((lesson, index) => {
    if (!(reviews[lesson.id] <= Date.now())) return;
    const item = element('li');
    item.append(link('Lesson ' + lesson.id.slice(7).replace('-', '.') + ' · ' + lesson.querySelector('h2').textContent, '#' + lesson.id));
    dueList.append(item);
  });
  if (!dueList.childElementCount) dueList.append(element('li', 'Rate a recall question to schedule another review.'));
}
showDue();

lessons.forEach((lesson) => {
  const nav = lesson.querySelector('nav');
  const unit = lesson.dataset.quiz;
  nav.append(link('Quiz this topic', 'quiz.html?lesson=' + unit), link('Practise a written answer', 'written.html?lesson=' + unit));
  const checklist = details('Syllabus objectives covered here');
  checklist.append(element('p', 'Use this checklist with the full Cambridge syllabus for your exam year.'));
  const objectives = [...lesson.querySelectorAll('.pe-note > h3')].map(heading => heading.textContent);
  for (const [item, objective] of objectives.entries()) {
    const label = element('label', '', 'pe-objective');
    const check = document.createElement('input');
    check.type = 'checkbox';
    const key = lesson.id + '/' + item;
    check.checked = mastery[key] === true;
    check.addEventListener('change', () => { mastery[key] = check.checked; write('objectives', mastery); });
    label.append(check, ' ' + objective);
    checklist.append(label);
  }
  checklist.append(link('Cambridge syllabus and assessment objectives', syllabus));
  (lesson.querySelector('.pe-lead') || lesson.querySelector('h2')).after(checklist);
  const recall = lesson.querySelector('.pe-worked details');
  if (recall) {
    const group = element('div', '', 'pe-actions');
    const feedback = element('p');
    feedback.setAttribute('role', 'status');
    for (const [caption, days] of [['Review tomorrow', 1], ['Review in three days', 3]]) {
      const action = element('button', caption, 'pe-button pe-secondary');
      action.type = 'button';
      action.addEventListener('click', () => {
        reviews[lesson.id] = Date.now() + days * 86400000;
        feedback.textContent = write('recall-review', reviews) ? 'Next review scheduled.' : 'Browser storage is unavailable.';
        showDue();
      });
      group.append(action);
    }
    recall.append(group, feedback);
  }
  if (Object.hasOwn(diagrams, lesson.id)) lesson.querySelector('.pe-worked').before(diagram(lesson.id));
  const issues = 'https://github.com/206713-dotcom/fresh/issues/new?title=' +
    encodeURIComponent('Fresh PE: ' + lesson.querySelector('h2').textContent);
  lesson.append(link('Report an issue with this lesson', issues));
});
