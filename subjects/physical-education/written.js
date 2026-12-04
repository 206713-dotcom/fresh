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
const drafts = new Map();
let questions;
let index;

units.forEach(({ title }, lesson) => topic.add(new Option(title, lesson)));

function openQuestion(target, focus = true) {
  index = target;
  const question = questions[index];
  number.max = questions.length;
  number.value = index + 1;
  position.textContent = 'Question ' + (index + 1) + ' of ' + questions.length +
    ' · ' + units[question.unit].title + ' · ' + question.marks + ' marks';
  prompt.textContent = question.prompt;
  draft.value = drafts.get(question.id) ?? '';
  reveal.open = false;
  points.replaceChildren(...question.points.map((point) => {
    const item = document.createElement('li');
    item.textContent = point;
    return item;
  }));
  model.textContent = question.model;
  previous.disabled = index === 0;
  next.disabled = index === questions.length - 1;
  if (focus) position.focus();
}

function selectPool() {
  questions = buildWritten(topic.value);
  openQuestion(0, false);
}

topic.addEventListener('change', selectPool);
jump.addEventListener('submit', (event) => {
  event.preventDefault();
  openQuestion(Number(number.value) - 1);
});
draft.addEventListener('input', () => drafts.set(questions[index].id, draft.value));
previous.addEventListener('click', () => openQuestion(index - 1));
next.addEventListener('click', () => openQuestion(index + 1));
selectPool();
bank.hidden = false;
