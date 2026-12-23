/* The Language Studio's first page (english-language.html): one page of the site at a time, chosen by the address after the #, and
   the course page itself (#reading-room). Runs at the end of the body, before the first paint; study.mjs then sets up the tools. */
(() => {
  'use strict';
  const S = window.Studio, id = (k) => document.getElementById(k), root = document.documentElement;
  const main = id('main'), pages = [...main.querySelectorAll(':scope > section')], quiz = id('technique-quiz');
  const TOOL = { 'reading-room': 'home', 'mcq-bank': 'quizzes' };

  /* ---- which page ---- */
  function show(navigate = false) {
    const target = id(location.hash.slice(1));
    const on = root.hasAttribute('data-paper-active') ? id('paper-mocks') : pages.find((p) => p.contains(target)) ?? id('reading-room');
    for (const p of pages) p.hidden = p !== on;
    S.mark(TOOL[on.id] || on.id);
    if (on.id === 'reading-room') course();
    quiz.hidden = !(on.id === 'quizzes' && quiz.contains(target));   // a quiz set opens in place of the list of quizzes
    id('quizzes').classList.toggle('is-open', !quiz.hidden);
    if (!navigate) { if (target && target !== on && on.contains(target)) target.scrollIntoView(); return; }
    scrollTo(0, 0);
    if (target && target !== on && target !== quiz) { target.scrollIntoView(); return; }
    const head = target === quiz ? id('quiz-title') : target === on ? id(on.getAttribute('aria-labelledby')) : null;
    if (head) { head.tabIndex = -1; head.focus({ preventScroll: true }); }
  }

  /* ---- the course page: the two papers side by side ---- */
  function course() {
    const done = S.doneList(), n = S.ORDER.filter((l) => done[l]).length;
    id('home-progress').innerHTML = S.meter(n, S.ORDER.length, 'lessons done');
    const [k, name, , h] = S.carry(), go = id('home-go');   // the picture's button: start, or carry on with the lesson last open
    go.href = S.to(h); go.firstElementChild.innerHTML = k === 'Start here' ? 'Start learning' : `<b>${k === 'Every lesson is done' ? 'Next' : k === 'Your next lesson' ? 'Next lesson' : 'Carry on'}</b> <i>${S.esc(name)}</i>`;
    id('home-papers').innerHTML = [1, 2].map((p) => {
      const P = S.PAPERS[p], href = `english/technique.html#p/${p}`;
      // a sheet of paper on the desk: its number, two of the desk's objects, and its questions on ruled lines
      const things = p === 1 ? ['p1q1', 'p1q4', 'p1q2a'] : ['p2desc', 'p2q1b', 'p2narr'];
      return `<section class="col leaf" data-part="p${p}start"><a class="leaf-top" href="${href}" tabindex="-1" aria-hidden="true">${things.map((k) => S.pic(S.topic(k).art).replace('<svg', `<svg data-part="${k}"`)).join('')}</a>
        <header class="col-head"><b class="leaf-no" aria-hidden="true">${p}</b><h2><a href="${href}">${P.title}</a></h2><p>${P.line}</p></header>
        <ol>${S.ofPaper(p).concat(p === 2 ? S.ofPaper(0) : []).map((t) => `<li data-part="${t.id}"><a href="english/technique.html#${t.lessons.length > 1 ? 'q/' + t.id : 'l/' + t.lessons[0]}">${S.tick(t.lessons.every((l) => done[l]))}<b>${t.q}</b><span>${t.name}</span><small>${t.marks}</small></a></li>`).join('')}</ol>
        <p class="col-go"><a class="btn ghost" href="${href}">Open ${P.name} ${S.svg(S.ICON.go)}</a></p></section>`;
    }).join('');
  }

  /* ---- Exam guide: the steps to an answer ---- */
  const GUIDES = [
    ['Reading', '#reading-lab', 'Open the Reading Lab', [['Read', 'Find the evidence', 'Identify the part of the passage that answers the question.'], ['Select', 'Choose the details', 'Keep the words and ideas that directly support your response.'], ['Explain', 'Move from evidence to effect', 'Explain what a precise word suggests in this context.'], ['Check', 'Return to the question', 'Check that your answer addresses the wording of the task.']]],
    ['Directed writing', 'english/desk.html#p/p2q1b', 'Practise directed writing', [['Read', 'Identify the task', 'Underline the required audience, form and purpose.'], ['Plan', 'Select material', 'Choose and develop points from the sources.'], ['Write', 'Set the right tone', 'Use a register that suits your role and intended reader.']]],
    ['Composition', '#workshop', 'Open the Skills Map', [['Plan', 'Choose an opening', 'Decide what the reader should notice first.'], ['Develop', 'Shape the paragraphs', 'Organise description or events around a clear progression.'], ['Edit', 'Check the ending', 'Read through the piece for clarity, precision and control.']]],
  ];
  const tabs = id('history-timeline-tabs'), box = id('history-timeline'), link = id('history-timeline-lesson');
  const guide = (i) => {
    const [, href, label, steps] = GUIDES[i];
    tabs.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    box.innerHTML = `<ol class="flow">${steps.map(([k, name, text]) => `<li><small>${k}</small><b>${name}</b><p>${text}</p></li>`).join('')}</ol>`;
    link.href = href; link.textContent = label;
  };
  tabs.innerHTML = GUIDES.map(([n]) => `<button type="button">${n}</button>`).join('');
  tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) guide([...tabs.children].indexOf(b)); });
  guide(0);

  /* ---- Quizzes: one quick question ---- */
  const QUESTIONS = [
    ['Writer’s effects', 'Which answer best explains the effect of the verb “staggered”?', ['It is a strong verb', 'It suggests an unsteady movement', 'It is written in past tense', 'It describes a person'], 1, 'Explaining the sense of unsteadiness connects the word choice to its effect.'],
    ['Directed writing', 'What should you identify before choosing your tone?', ['The number of pages', 'The narrator’s favourite word', 'The audience and purpose', 'The size of the mark scheme'], 2, 'Your writing should fit the people you are addressing and the purpose of the task.'],
    ['Summary', 'Which details belong in a summary response?', ['Details that answer the exact question', 'Every detail in the original', 'Only the first sentence', 'Opinions about the author'], 0, 'A summary selects and explains the ideas that are relevant to the focus of the question.'],
  ];
  const host = id('history-home-question'); let q = -1;
  const ask = () => {
    q = (q + 1) % QUESTIONS.length;
    const [topic, text, options, right, why] = QUESTIONS[q];
    host.innerHTML = `<p class="kicker">One quick question · ${topic}</p><h2 id="quick-q">${text}</h2><div class="xt-opts" role="group" aria-labelledby="quick-q">${options.map((o) => `<button type="button">${o}</button>`).join('')}</div><p class="xt-why" role="status"></p>`;
    const buttons = [...host.querySelectorAll('button')], say = host.querySelector('.xt-why');
    buttons.forEach((b, i) => b.addEventListener('click', () => {
      buttons.forEach((x, j) => { x.disabled = true; if (j === right) x.dataset.r = 'right'; else if (j === i) x.dataset.r = 'wrong'; });
      say.textContent = (i === right ? 'Correct. ' : 'Not quite. ') + why;
    }));
  };
  id('history-next-question').addEventListener('click', ask); ask();

  S.fill(main);
  show();
  addEventListener('hashchange', () => show(true));
  addEventListener('pageshow', (e) => { if (e.persisted && !id('reading-room').hidden) course(); });   // back from a lesson: the ticks are up to date
  new MutationObserver(() => show()).observe(root, { attributes: true, attributeFilter: ['data-paper-active'] });
})();
