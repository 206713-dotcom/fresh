// The Language Studio page (english-language.html). The Practice Desk has its own page, english/desk.html (desk.js).
import { setupLearningTools, setupNotebook, setupReadingLab } from './learning.mjs?v=format-1';
import { read, write } from './storage.mjs';
import { setupWorkshop } from './workshop.mjs?v=format-1';
import { setupTechniqueQuiz } from './technique-quiz.mjs?v=format-1';
import { wireSectionQuiz } from './section-quiz.mjs?v=integrated';
import { mountPaperMocks } from './paper-mocks.mjs?v=format-1';

const get = id => document.getElementById(id);

const query = new URLSearchParams(location.search);
setupLearningTools({ read, write });
setupWorkshop(read, write);
setupTechniqueQuiz({ read, write });
wireSectionQuiz(get('mcq-bank'), 'language', query.get('section'), 'mcq-');
setupReadingLab(read, write);
setupNotebook(read, write, () => read('last-practice') ?? 'comprehension');
mountPaperMocks(get('paper-mock-app'), read, write, () => false);
