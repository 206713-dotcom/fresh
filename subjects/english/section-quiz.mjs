import { languageSections, literatureSections, quizCount, quizQuestion } from './large-practice.mjs';

const query = new URLSearchParams(location.search);
const course = query.get('course') === 'literature' ? 'literature' : 'language';
const sections = course === 'literature' ? literatureSections : languageSections;
const get = id => document.getElementById(id);
const sectionSelect = get('section');
const number = get('question-number');
const choices = get('choices');
const feedback = get('feedback');
const check = get('check');
let question;
let questionIndex;

get('course-back').href = course === 'literature' ? '../../english-study-desk/index.html#mcq' : '../english-language.html#technique-quiz';
for (const [id, title] of Object.entries(sections)) sectionSelect.add(new Option(title, id));
if (Object.hasOwn(sections, query.get('section'))) sectionSelect.value = query.get('section');
number.max = quizCount;

function loadQuestion(value) {
  const index = Math.min(quizCount, Math.max(1, Number.parseInt(value, 10) || 1));
  questionIndex = index;
  number.value = index;
  question = quizQuestion(course, sectionSelect.value, index - 1);
  get('position').textContent = `Question ${index.toLocaleString()} of ${quizCount.toLocaleString()}`;
  get('passage-title').textContent = question.title;
  get('passage').textContent = question.passage;
  get('prompt').textContent = question.prompt;
  choices.replaceChildren(...question.options.map((option, position) => {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'answer';
    radio.value = position;
    radio.required = true;
    label.append(radio, ' ', option);
    return label;
  }));
  feedback.textContent = '';
  delete feedback.dataset.result;
  check.disabled = false;
  get('previous').disabled = index === 1;
  get('next').disabled = index === quizCount;
}

sectionSelect.addEventListener('change', () => loadQuestion(1));
get('jump').addEventListener('submit', event => {
  event.preventDefault();
  loadQuestion(number.value);
});
get('previous').addEventListener('click', () => loadQuestion(questionIndex - 1));
get('next').addEventListener('click', () => loadQuestion(questionIndex + 1));
get('quiz').addEventListener('submit', event => {
  event.preventDefault();
  const selected = new FormData(event.currentTarget).get('answer');
  if (selected === null) return;
  const correct = Number(selected) === question.correct;
  feedback.dataset.result = correct ? 'correct' : 'incorrect';
  const result = correct ? 'Correct. ' : 'Incorrect. Correct answer: ' + question.options[question.correct] + ' — ';
  feedback.textContent = result + question.explanation;
  check.disabled = true;
  for (const radio of choices.querySelectorAll('input')) radio.disabled = true;
});
loadQuestion(1);
