import { setupNotebook, setupReadingLab, setupStudyDisplay, setupTheme } from './learning.mjs?v=question-bank-2';
import { tasks } from './practice.mjs?v=question-bank-2';
import { read, write } from './storage.mjs';

setupTheme(read, write);
setupStudyDisplay(read, write);

if (document.getElementById('reading-lab')) {
  setupReadingLab(read, write);
} else {
  const requested = new URLSearchParams(location.search).get('task') ?? read('last-practice');
  const task = tasks.find(item => item.id === requested) ?? tasks[0];
  setupNotebook(read, write, () => task.id);
}
