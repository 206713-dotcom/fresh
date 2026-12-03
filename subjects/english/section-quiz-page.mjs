import { literatureSections } from './section-quiz.mjs?v=techniques';

const query = new URLSearchParams(location.search);
const section = query.get('section');
if (query.get('course') === 'literature') {
  const route = Object.hasOwn(literatureSections,section) ? '/'+section : '';
  location.replace('../../english-study-desk/index.html#mcq/bank'+route);
} else {
  const search = new URLSearchParams();
  if (section) search.set('section', section);
  location.replace('../english-language.html' + (search.size ? '?' + search : '') + '#mcq-bank');
}
