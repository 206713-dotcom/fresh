import { literatureSections, wireSectionQuiz } from './section-quiz.mjs?v=study-desk';

const query = new URLSearchParams(location.search);
const section = query.get('section');
if (query.get('course') === 'literature') {
  const route = Object.hasOwn(literatureSections,section) ? '/'+section : '';
  location.replace('../../english-study-desk/index.html#mcq/bank'+route);
} else {
  document.getElementById('course-back').href = '../english-language.html#technique-quiz';
  wireSectionQuiz(document,'language',section);
}
