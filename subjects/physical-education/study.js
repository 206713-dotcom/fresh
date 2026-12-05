import { buildMcqs, units } from './question-bank.mjs';

const setup = document.querySelector('#quiz-setup');
const topic = document.querySelector('#quiz-topic');
const size = document.querySelector('#quiz-size');
const setStatus = document.querySelector('#quiz-set');
const quiz = document.querySelector('#pe-quiz');
const questionList = document.querySelector('#quiz-questions');
const result = document.querySelector('#quiz-result');
let questions = [];
let feedback = [];
let remaining = [];
let activeTopic;

units.forEach(({ title }, index) => topic.add(new Option(title, index)));

function shuffled(bank) {
  for (let i = bank.length - 1; i > 0; i--) {
    const swap = Math.floor(Math.random() * (i + 1));
    [bank[i], bank[swap]] = [bank[swap], bank[i]];
  }
  return bank;
}

function practiceOrder(bank) {
  const families = new Map();
  for (const question of bank) {
    if (!families.has(question.family)) families.set(question.family, []);
    families.get(question.family).push(question);
  }

  // Spread variants of the same question across practice sets.
  const groups = Array.from(families.values(), shuffled);
  const order = [];
  while (groups.some(group => group.length)) {
    for (const group of shuffled(groups)) {
      if (group.length) order.push(group.pop());
    }
  }
  return order;
}

function renderQuestion({ prompt, options }, index) {
  const group = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = (index + 1) + '. ' + prompt;
  group.append(legend);

  options.forEach((option, optionIndex) => {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'question-' + index;
    input.value = optionIndex;
    input.required = true;
    label.append(input, document.createTextNode(option));
    group.append(label);
  });

  const explanation = document.createElement('p');
  explanation.className = 'pe-feedback';
  explanation.hidden = true;
  group.append(explanation);
  feedback.push(explanation);
  return group;
}

function startSet() {
  if (activeTopic !== topic.value || remaining.length === 0) {
    activeTopic = topic.value;
    remaining = practiceOrder(buildMcqs(activeTopic));
  }
  questions = remaining.splice(0, Number(size.value));
  feedback = [];
  questionList.replaceChildren(...questions.map(renderQuestion));
  result.textContent = '';
  quiz.hidden = false;
  setStatus.textContent = questions.length + ' questions · ' + topic.selectedOptions[0].textContent +
    ' · ' + remaining.length.toLocaleString('en-GB') + ' unused in this pool';
}

setup.addEventListener('submit', (event) => {
  event.preventDefault();
  startSet();
});

quiz.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(quiz);
  let score = 0;

  questions.forEach(({ options, answer, explanation }, index) => {
    const correct = answers.get('question-' + index) === String(answer);
    score += Number(correct);
    feedback[index].textContent = correct
      ? 'Correct. ' + explanation
      : 'Correct answer: ' + options[answer] + '. ' + explanation;
    feedback[index].dataset.correct = String(correct);
    feedback[index].hidden = false;
  });

  result.textContent = 'You scored ' + score + ' out of ' + questions.length + '.';
  result.focus();
});

function clearResults() {
  result.textContent = '';
  feedback.forEach((message) => { message.hidden = true; });
}

quiz.addEventListener('reset', clearResults);
quiz.addEventListener('change', clearResults);
setup.hidden = false;
startSet();
