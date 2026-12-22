/* Language Studio: what its pages share (home, Exam technique, Practice Desk, competitions). Loaded before the body, after
   look-art.js, so the bar and the drawings are there from the first paint.
   Studio.bar(base, here)  writes the one bar where it is called; `base` leads to subjects/, `here` names the page.
   Studio.fill(root)       draws every [data-art] (an object alone) and [data-tile] (an object on its colour) inside root.
   Studio.LESSON           the drawing and colour of each Exam technique lesson; Studio.ART those of each question part. */
(() => {
  'use strict';
  const A = window.EnglishArt;
  const ART = { p1q1: 'mag', p1q2a: 'scis', p1q2b: 'specs', p1q3abc: 'type', p1q3d: 'high', p1q4: 'typewriter', p2q1a: 'ab', p2q1b: 'mic', p2desc: 'window', p2narr: 'book' };
  const LESSON = {
    'p1-overview': ['all', 'clock', '1'], 'p1-q1-retrieve': ['p1q1', 'mag'], 'p1-q1-ownwords': ['p1q1', 'own'], 'p1-q1-explain': ['p1q1', 'why'], 'p1-q2a-summary': ['p1q2a', 'scis'], 'p1-q2b-attitude': ['p1q2b', 'specs'],
    'p1-q3abc-short': ['p1q3abc', 'type'], 'p1-q3d-effects': ['p1q3d', 'high'], 'p1-q4-extended': ['p1q4', 'typewriter'], 'spag-punctuation': ['spag', 'ink'], 'spag-sentences': ['spag', 'own'],
    'p2-overview': ['all', 'clock', '2'], 'p2-q1a': ['p2q1a', 'ab'], 'p2-q1b-evaluate': ['p2q1b', 'mic'], 'p2-q1b-letter-speech': ['p2q1b', 'letter'], 'p2-q1b-article-report': ['p2q1b', 'news'],
    'p2-descriptive': ['p2desc', 'window'], 'p2-descriptive-craft': ['p2desc', 'own'], 'p2-narrative': ['p2narr', 'book'], 'p2-narrative-craft': ['p2narr', 'typewriter', 'The door…'],
  };

  // the bar: the pages used most, then everything under Menu
  const H = 'english-language.html', K = 'key-notes/#english-language';
  const MAIN = [['home', 'Home', H + '#reading-room'], ['technique', 'Exam technique', 'english/technique.html'], ['desk', 'Practice Desk', 'english/desk.html'], ['', 'Reading Lab', H + '#reading-lab'], ['', 'Skills Map', H + '#workshop'], ['', 'Quizzes', H + '#quizzes'], ['', 'Mock exams', H + '#paper-mocks'], ['', 'Notebook', H + '#notebook']];
  const MENU = [
    ['Learn', [['Exam technique', 'english/technique.html'], ['Topics', H + '#revision-library'], ['Key notes', K], ['Exam guide', H + '#course-guide']]],
    ['Practise', [['Practice Desk', 'english/desk.html'], ['Reading Lab', H + '#reading-lab'], ['Skills Map', H + '#workshop'], ['Quizzes', H + '#quizzes'], ['Mock exams', H + '#paper-mocks'], ['Past papers', H + '#past-papers']]],
    ['Your work', [['Mistake Notebook', H + '#notebook'], ['Checklist', H + '#syllabus-checklist'], ['Course settings', H + '#history-settings'], ['Literature in English', 'english-literature.html'], ['Competitions', 'english-competitions.html']]],
  ];
  function bar(base, here) {
    const to = (h) => (here === 'home' && h.startsWith(H + '#') ? h.slice(H.length) : base + h);
    const a = ([id, name, h]) => `<a href="${to(h)}"${id && id === here ? ' aria-current="page"' : ''}>${name}</a>`;
    document.currentScript.insertAdjacentHTML('beforebegin', `<header class="ls-bar" id="history-study-bar"><div class="ls-bar-in">
      <nav class="ls-links studio-header-nav" aria-label="Language Studio">${MAIN.map(a).join('')}</nav>
      <details class="ls-menu" id="history-menu"><summary>Menu</summary><nav class="ls-panel studio-header-nav" aria-label="Every page">${MENU.map(([name, list]) => `<div><b>${name}</b>${list.map(([n, h]) => a(['', n, h])).join('')}</div>`).join('')}</nav></details>
    </div></header>`);
    const menu = document.getElementById('history-menu');
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) menu.open = false; });
    document.addEventListener('pointerdown', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
    // phones: the links scroll sideways, so bring the page's own into view
    const show = () => { const nav = document.querySelector('.ls-links'), on = nav.querySelector('[aria-current]'); if (on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - 24; };
    addEventListener('load', show); addEventListener('hashchange', () => setTimeout(show, 60));
  }

  function fill(root) {
    root.querySelectorAll('[data-art]:empty').forEach((n) => { const [o, arg] = n.dataset.art.split('|'); n.innerHTML = A.alone(o, arg); });
    root.querySelectorAll('[data-tile]:empty').forEach((n) => { const [o, arg] = n.dataset.tile.split('|'); n.innerHTML = A.tile(o, arg, true); });
    root.querySelectorAll('[data-scene]:empty').forEach((n) => { n.innerHTML = A.scene(n.dataset.scene); });
  }

  /* ---- home ---- */
  const GUIDES = [
    ['Reading', '#reading-lab', 'Open the Reading Lab', [['Read', 'Find the evidence', 'Identify the part of the passage that answers the question.'], ['Select', 'Choose the details', 'Keep the words and ideas that directly support your response.'], ['Explain', 'Move from evidence to effect', 'Explain what a precise word suggests in this context.'], ['Check', 'Return to the question', 'Check that your answer addresses the wording of the task.']]],
    ['Directed writing', 'english/desk.html#p/p2q1b', 'Practise directed writing', [['Read', 'Identify the task', 'Underline the required audience, form and purpose.'], ['Plan', 'Select material', 'Choose and develop points from the sources.'], ['Write', 'Set the right tone', 'Use a register that suits your role and intended reader.']]],
    ['Composition', '#workshop', 'Open the Skills Map', [['Plan', 'Choose an opening', 'Decide what the reader should notice first.'], ['Develop', 'Shape the paragraphs', 'Organise description or events around a clear progression.'], ['Edit', 'Check the ending', 'Read through the piece for clarity, precision and control.']]],
  ];
  const QUESTIONS = [
    ['Writer’s effects', 'Which answer best explains the effect of the verb “staggered”?', ['It is a strong verb', 'It suggests an unsteady movement', 'It is written in past tense', 'It describes a person'], 1, 'Explaining the sense of unsteadiness connects the word choice to its effect.'],
    ['Directed writing', 'What should you identify before choosing your tone?', ['The number of pages', 'The narrator’s favourite word', 'The audience and purpose', 'The size of the mark scheme'], 2, 'Your writing should fit the people you are addressing and the purpose of the task.'],
    ['Summary', 'Which details belong in a summary response?', ['Details that answer the exact question', 'Every detail in the original', 'Only the first sentence', 'Opinions about the author'], 0, 'A summary selects and explains the ideas that are relevant to the focus of the question.'],
  ];
  const id = (k) => document.getElementById(k);
  function home() {
    // the desk: one picture for wide screens, one for phones, drawn only when it is the one shown
    const wide = matchMedia('(min-width: 900px)'), draw = () => { id('ls-desk').innerHTML = A.desk(wide.matches); };
    draw(); wide.addEventListener('change', draw);
    fill(document);

    const tabs = id('history-timeline-tabs'), box = id('history-timeline'), link = id('history-timeline-lesson');
    const show = (i) => {
      const [, href, label, steps] = GUIDES[i];
      tabs.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      box.innerHTML = `<ol class="ls-steps" style="--n:${steps.length}">${steps.map(([k, name, text]) => `<li><span>${k}</span><b>${name}</b><p>${text}</p></li>`).join('')}</ol>`;
      link.href = href; link.firstChild.data = label + ' ';
    };
    tabs.innerHTML = GUIDES.map(([n]) => `<button type="button">${n}</button>`).join('');
    tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show([...tabs.children].indexOf(b)); });
    show(0);

    const host = id('history-home-question'); let q = -1;
    const ask = () => {
      q = (q + 1) % QUESTIONS.length;
      const [topic, text, options, right, why] = QUESTIONS[q];
      host.innerHTML = `<p class="ls-qk">${topic}</p><h2 class="ls-qt" id="ls-q">${text}</h2><div class="ls-opts" role="group" aria-labelledby="ls-q">${options.map((o) => `<button type="button">${o}</button>`).join('')}</div><p class="ls-fb" role="status"></p>`;
      const buttons = [...host.querySelectorAll('button')], fb = host.querySelector('.ls-fb');
      buttons.forEach((b, i) => b.addEventListener('click', () => {
        buttons.forEach((x, j) => { x.disabled = true; if (j === right) x.dataset.r = 'right'; else if (j === i) x.dataset.r = 'wrong'; });
        fb.textContent = (i === right ? 'Correct. ' : 'Not quite. ') + why;
      }));
    };
    id('history-next-question').addEventListener('click', ask); ask();

    // any link to the settings opens them
    const settings = id('history-settings');
    const open = () => { if (location.hash === '#history-settings') { settings.open = true; settings.scrollIntoView({ block: 'center' }); } };
    addEventListener('hashchange', () => requestAnimationFrame(open)); addEventListener('load', open);
    document.addEventListener('click', (e) => { if (e.target.closest('a[href="#history-settings"]')) settings.open = true; });
  }

  window.Studio = { bar, fill, home, ART, LESSON };
})();
