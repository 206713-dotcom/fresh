import { mountQuizPages } from '../english/quiz-pages.mjs?v=pe-pager';
import { randomQuestionIndex } from './random-question.mjs';
import { read, write } from './progress.mjs';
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
const mistakes = read('quiz-mistakes', {});
const stats = read('quiz-stats', {});
const retry = document.querySelector('#quiz-mistakes');
let reviewing = false;
let submitted = false;
let allQuestions;
function updateRetry() {
  retry.textContent = 'Retry mistakes (' + Object.keys(mistakes).length + ')';
}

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

function startSet(random = false) {
  reviewing = false;
  if (activeTopic !== topic.value || remaining.length === 0) {
    activeTopic = topic.value;
    remaining = practiceOrder(buildMcqs(activeTopic));
  }
  if (random) {
    const current = questions.length === 1 ? remaining.findIndex(item => item.id === questions[0].id) : -1;
    questions = remaining.splice(randomQuestionIndex(remaining.length, current), 1);
  } else {
    questions = remaining.splice(0, Number(size.value));
  }
  display();
  const label = random ? 'Random question' : questions.length + ' questions';
  setStatus.textContent = label + ' · ' + topic.selectedOptions[0].textContent +
    ' · ' + remaining.length.toLocaleString('en-GB') + ' unused in this pool';
  if (random) questionList.querySelector('legend')?.focus();
}

function display() {
  feedback = [];
  submitted = false;
  questionList.replaceChildren(...questions.map(renderQuestion));
  mountQuizPages(quiz, [...questionList.children], 1, reviewing ? randomQuestionIndex : undefined);
  result.textContent = '';
  quiz.hidden = !questions.length;
}

setup.addEventListener('submit', (event) => {
  event.preventDefault();
  startSet();
});

document.querySelector('#quiz-random').addEventListener('click', () => startSet(true));

quiz.addEventListener('submit', (event) => {
  event.preventDefault();
  const answers = new FormData(quiz);
  let score = 0;

  questions.forEach(({ id, unit, family, options, answer, explanation }, index) => {
    const correct = answers.get('question-' + index) === String(answer);
    score += Number(correct);
    if (!submitted) {
      const byTopic = stats[unit] ??= { attempted: 0, correct: 0 };
      byTopic.attempted++;
      byTopic.correct += Number(correct);
      if (!correct) {
        mistakes[id] = { id, unit, family, chosen: options[Number(answers.get('question-' + index))] };
      } else {
        for (const [key, mistake] of Object.entries(mistakes)) {
          if (key === id || (reviewing && mistake.unit === unit && mistake.family === family)) delete mistakes[key];
        }
      }
    }
    feedback[index].textContent = correct
      ? 'Correct. ' + explanation
      : 'Correct answer: ' + options[answer] + '. ' + explanation;
    const lesson = document.createElement('a');
    lesson.href = 'learn.html#lesson-' + (unit + 1);
    lesson.textContent = 'Review ' + units[unit].title;
    if (!correct) {
      const chosen = options[Number(answers.get('question-' + index))];
      feedback[index].append(' You chose: ' + chosen + '. ');
    }
    feedback[index].append(' ', lesson);
    feedback[index].dataset.correct = String(correct);
    feedback[index].hidden = false;
  });

  submitted = true;
  write('quiz-mistakes', mistakes);
  write('quiz-stats', stats);
  updateRetry();
  result.textContent = 'You scored ' + score + ' out of ' + questions.length + '.';
  result.focus();
});

function clearResults() {
  result.textContent = '';
  feedback.forEach((message) => { message.hidden = true; });
}

quiz.addEventListener('reset', clearResults);
quiz.addEventListener('change', clearResults);
retry.addEventListener('click', () => {
  reviewing = true;
  allQuestions ??= buildMcqs();
  const families = new Set();
  questions = [];
  for (const mistake of Object.values(mistakes)) {
    const key = mistake.unit + '/' + mistake.family;
    if (families.has(key)) continue;
    const related = allQuestions.filter(q => q.unit === mistake.unit && q.family === mistake.family && q.id !== mistake.id);
    const retryQuestion = related[Math.floor(Math.random() * related.length)] || allQuestions.find(q => q.id === mistake.id);
    if (retryQuestion) questions.push(retryQuestion);
    families.add(key);
    if (questions.length === 10) break;
  }
  display();
  setStatus.textContent = questions.length ? questions.length + ' questions on concepts you missed.' : 'No missed questions to retry yet.';
  if (questions.length) questionList.querySelector('input').focus();
});
const params = new URLSearchParams(location.search);
const lesson = params.get('lesson');
if (lesson !== null && units[Number(lesson)]) topic.value = lesson;
setup.hidden = retry.hidden = false;
updateRetry();
if (params.has('questions')) {
  const ids = params.get('questions').split(',').slice(0, 30);
  const bank = new Map(buildMcqs().map(question => [question.id, question]));
  questions = [...new Set(ids)].map(id => bank.get(id)).filter(Boolean);
  display();
  setStatus.textContent = questions.length ? 'Shared set · ' + questions.length + ' questions' :
    'This shared set is unavailable. Choose a lesson to start a new quiz.';
} else if (params.has('review')) retry.click();
else startSet();
