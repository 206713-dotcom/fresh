import { randomQuestionIndex } from './random-question.mjs';
import { read, write } from './progress.mjs';
import { loadAnswerPhoto } from '../history-workspace.mjs';
import { buildWritten, units } from './question-bank.mjs';

const bank = document.querySelector('#written-bank');
const topic = document.querySelector('#written-topic');
const jump = document.querySelector('#written-jump');
const number = document.querySelector('#written-index');
const position = document.querySelector('#written-position');
const prompt = document.querySelector('#written-prompt');
const draft = document.querySelector('#written-draft');
const reveal = document.querySelector('#written-reveal');
const points = document.querySelector('#written-points');
const model = document.querySelector('#written-model');
const previous = document.querySelector('#written-prev');
const next = document.querySelector('#written-next');
const random = document.querySelector('#written-random');
const drafts = read('written-drafts', {});
const snapshots = read('written-versions', {});
const assessments = read('written-assessments', {});
const allQuestions = buildWritten();
const command = document.querySelector('#written-command');
const marks = document.querySelector('#written-marks');
const skill = document.querySelector('#written-skill');
const status = document.querySelector('#written-status');
const earlier = document.querySelector('#written-earlier');
const self = document.querySelector('#written-self');
const questionLink = document.querySelector('#written-link');
const lessonLink = document.querySelector('#written-lesson');

function commandFor(question) {
  if (question.id.startsWith('written-calc')) return 'Calculate';
  return question.id.endsWith('-apply') ? 'Distinguish' : 'Explain';
}

const skillFor = { Explain: 'application', Distinguish: 'comparison', Calculate: 'data' };

function showEarlier(id) {
  earlier.hidden = !snapshots[id];
  earlier.open = false;
  earlier.querySelector('p').textContent = snapshots[id] || '';
}
let questions;
let index;

units.forEach(({ title }, lesson) => topic.add(new Option(title, lesson)));

function openQuestion(target, focus = true) {
  if (!questions.length) {
    position.textContent = 'No questions match these filters.';
    prompt.textContent = '';
    draft.closest('article').querySelectorAll('textarea, button').forEach(control => { control.disabled = true; });
    questionLink.hidden = lessonLink.hidden = reveal.hidden = earlier.hidden = true;
    status.textContent = '';
    return;
  }
  index = Math.max(0, Math.min(questions.length - 1, Number.isFinite(target) ? target : 0));
  draft.closest('article').querySelectorAll('textarea, button').forEach(control => { control.disabled = false; });
  questionLink.hidden = lessonLink.hidden = reveal.hidden = false;
  const question = questions[index];
  number.max = questions.length;
  number.value = index + 1;
  position.textContent = 'Question ' + (index + 1) + ' of ' + questions.length +
    ' · ' + units[question.unit].title + ' · ' + question.marks + ' marks';
  prompt.textContent = question.prompt;
  draft.value = drafts[question.id]?.text ?? drafts[question.id] ?? '';
  const time = drafts[question.id]?.updated;
  status.textContent = time ? 'Saved on this device · ' + new Date(time).toLocaleString() : '';
  questionLink.href = '#' + question.id;
  lessonLink.href = 'learn.html#lesson-' + (question.unit + 1);
  history.replaceState(null, '', '#' + question.id);
  write('resume', 'written.html#' + question.id);
  showEarlier(question.id);
  const checked = new Set(assessments[question.id] || []);
  const renderScore = () => { self.textContent = checked.size + ' of ' + question.marks + ' indicative marking points selected'; };
  renderScore();
  reveal.open = false;
  points.replaceChildren(...question.points.map((point, pointIndex) => {
    const item = document.createElement('li');
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = checked.has(pointIndex);
    input.addEventListener('change', () => {
      if (input.checked) checked.add(pointIndex);
      else checked.delete(pointIndex);
      assessments[question.id] = [...checked];
      write('written-assessments', assessments);
      renderScore();
    });
    label.append(input, ' ' + point);
    item.append(label);
    return item;
  }));
  model.textContent = question.model;
  previous.disabled = index === 0;
  next.disabled = index === questions.length - 1;
  random.disabled = questions.length < 2;
  if (focus) position.focus();
}

function selectPool(id) {
  questions = allQuestions.filter(question => (topic.value === 'all' || question.unit === Number(topic.value)) &&
    (!skill.value || skillFor[commandFor(question)] === skill.value) && (!marks.value || question.marks === Number(marks.value)) && (!command.value || commandFor(question) === command.value));
  openQuestion(questions.findIndex(question => question.id === id), false);
}

for (const filter of [topic, marks, command, skill]) filter.addEventListener('change', () => selectPool());
jump.addEventListener('submit', (event) => {
  event.preventDefault();
  openQuestion(Number(number.value) - 1);
});
draft.addEventListener('input', () => {
  drafts[questions[index].id] = { text: draft.value, updated: Date.now() };
  status.textContent = write('written-drafts', drafts) ? 'Draft saved on this device.' : 'Browser storage is unavailable. Copy this draft before leaving.';
});
document.querySelector('#written-snapshot').addEventListener('click', () => {
  if (!draft.value.trim()) { status.textContent = 'Write an answer before saving a version.'; return; }
  const id = questions[index].id;
  snapshots[id] = draft.value;
  status.textContent = write('written-versions', snapshots) ? 'Earlier version saved. You can now revise your answer.' : 'Earlier version is available for this visit.';
  showEarlier(id);
  earlier.open = true;
});
document.querySelector('#written-photo').addEventListener('click', async () => {
  const id = questions[index]?.id;
  try {
    const importer = await loadAnswerPhoto();
    if (id === questions[index]?.id) importer.open(draft, {
      replace: () => draft.dispatchEvent(new Event('input', { bubbles: true }))
    });
  } catch {
    status.textContent = 'The photo tool could not load. Try again or type your answer.';
  }
});
previous.addEventListener('click', () => openQuestion(index - 1));
next.addEventListener('click', () => openQuestion(index + 1));
random.addEventListener('click', () => openQuestion(randomQuestionIndex(questions.length, index)));
function followLink() {
  const choice = allQuestions.find(question => '#' + question.id === location.hash);
  const lesson = new URLSearchParams(location.search).get('lesson');
  if (choice) {
    topic.value = 'all';
    command.value = marks.value = skill.value = '';
  } else if (lesson !== null && units[Number(lesson)]) {
    topic.value = lesson;
  }
  selectPool(choice?.id);
}
followLink();
window.addEventListener('hashchange', followLink);
bank.hidden = false;
