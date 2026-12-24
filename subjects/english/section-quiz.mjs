import { languageSections, literatureSections, quizCount, quizQuestion } from './large-practice.mjs';

import { techniqueSections, techniqueQuestion, techniqueQuestionCount } from './literature-technique-quiz.mjs';

const literatureQuizSections = {...literatureSections,...techniqueSections};
export { literatureQuizSections as literatureSections, quizCount };

export function wireSectionQuiz(root, course, initialSection, prefix = '') {
  const sections = course === 'literature' ? literatureQuizSections : languageSections;
  const get = id => root.querySelector("#"+prefix+id);
  const sectionSelect = get('section');
  const number = get('question-number');
  const choices = get('choices');
  const feedback = get('feedback');
  const check = get('check');
  let question;
  let questionIndex;

  for (const [id, title] of Object.entries(sections)) sectionSelect.add(new Option(title, id));
  if (Object.hasOwn(sections, initialSection)) sectionSelect.value = initialSection;

  function loadQuestion(value) {
    const section = sectionSelect.value;
    const technique = course === 'literature' && Object.hasOwn(techniqueSections,section);
    const total = technique ? techniqueQuestionCount(section) : quizCount;
    number.max = total;
    const index = Math.min(total, Math.max(1, Number.parseInt(value, 10) || 1));
    questionIndex = index;
    number.value = index;
    question = technique ? techniqueQuestion(section,index - 1) : quizQuestion(course,section,index - 1);
    get('position').textContent = `Question ${index.toLocaleString()} of ${total.toLocaleString()}`;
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
      const text = document.createElement('span');
      text.textContent = option;
      label.append(radio, text);
      return label;
    }));
    feedback.textContent = '';
    delete feedback.dataset.result;
    check.disabled = false;
    get('previous').disabled = index === 1;
    get('next').disabled = index === total;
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
    for (const radio of choices.querySelectorAll('input')) {
      if (Number(radio.value) === question.correct) radio.parentElement.dataset.result = 'correct';
      else if (radio.checked) radio.parentElement.dataset.result = 'incorrect';
      radio.disabled = true;
    }
    const result = correct ? 'Correct. ' : 'Incorrect. Correct answer: ' + question.options[question.correct] + ' — ';
    feedback.textContent = result + question.explanation;
    check.disabled = true;
  });
  loadQuestion(1);
}
