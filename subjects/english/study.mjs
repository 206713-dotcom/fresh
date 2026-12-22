// The Language Studio page (english-language.html). The Practice Desk has its own page, english/desk.html (desk.js).
import { tasks } from './practice.mjs?v=desk-2';
import { setupLearningTools, setupNotebook, setupReadingLab } from './learning.mjs?v=desk-2';
import { read, write } from './storage.mjs';
import { setupWorkshop } from './workshop.mjs?v=desk-1';
import { setupTechniqueQuiz } from './technique-quiz.mjs?v=desk-1';
import { wireSectionQuiz } from './section-quiz.mjs?v=integrated';
import { mountPaperMocks } from './paper-mocks.mjs?v=look-1';

const get = id => document.getElementById(id);
const DESK = 'english/desk.html';

// home: how many Practice Desk tasks are marked, and the last one opened
function showDeskProgress() {
  const marked = tasks.filter(item => read('review:' + item.id) === '1').length;
  const summary = marked + ' of ' + tasks.length + ' Practice Desk tasks marked';
  get('home-completion').textContent = summary;
  get('home-meter').innerHTML = tasks.map(item => `<i data-part="${item.part}"${read('review:' + item.id) === '1' ? ' class="is-on"' : ''}></i>`).join('');
  for (const node of document.querySelectorAll('[data-prog]')) {
    const own = tasks.filter(item => item.part === node.dataset.prog);
    node.textContent = own.filter(item => read('review:' + item.id) === '1').length + '/' + own.length;
  }
  const previous = tasks.find(item => item.id === read('last-practice'));
  if (!previous) return;
  const title = previous.title + ' · Question ' + previous.number;
  get('home-practice-detail').textContent = title;
  for (const id of ['home-resume-practice', 'continue-practice']) {
    get(id).textContent = 'Resume practice';
    get(id).href = DESK + '#t/' + encodeURIComponent(previous.id);
  }
}

const query = new URLSearchParams(location.search);
showDeskProgress();
setupLearningTools({ read, write });
setupWorkshop(read, write);
setupTechniqueQuiz({ read, write });
wireSectionQuiz(get('mcq-bank'), 'language', query.get('section'), 'mcq-');
setupReadingLab(read, write);
setupNotebook(read, write, () => read('last-practice') ?? 'comprehension');
mountPaperMocks(get('paper-mock-app'), read, write, () => false);
