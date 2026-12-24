(() => {
  'use strict';

const course = {
  literature: {
    guides: [
      { name: 'Poetry', href: '#anthology', events: [
        ['Read', 'Meet the speaker', 'Identify who is speaking and what situation the poem presents.', 'topics'],
        ['Notice', 'Pick a detail', 'Choose one precise word, image or sound that changes your impression.', 'practice'],
        ['Explain', 'Link method to meaning', 'Explain what the choice suggests and how it affects your reading.', 'settlement'],
        ['Review', 'Check the interpretation', 'Test your interpretation against a shift elsewhere in the poem.', 'review'],
      ] },
      { name: 'Prose', href: '#texts', events: [
        ['Scene', 'Locate the extract', 'Work out what happens in this scene and what the character wants.', 'topics'],
        ['Voice', 'Notice the viewpoint', 'Ask what the narrator lets you know and what they withhold.', 'practice'],
        ['Context', 'Connect to the text', 'Link the detail to a pattern or change elsewhere in the story.', 'settlement'],
      ] },
      { name: 'Drama', href: '#skills/drama', events: [
        ['Read', 'Picture the stage', 'Read the dialogue alongside the movement and stage directions.', 'exhibitions'],
        ['Pause', 'Notice the delivery', 'Consider how a pause or a shift in tone changes the line.', 'practice'],
        ['Effect', 'Return to the audience', 'Explain what the staging makes the audience notice or suspect.', 'review'],
      ] },
    ],
    questions: [
      ['Imagery', 'What does “a cage of golden bars” suggest about a wealthy character’s home?', ['Luxury and confinement', 'Freedom and privacy', 'Poverty and neglect', 'Safety and adventure'], 0, '“Golden” suggests luxury, while “cage” suggests confinement.'],
      ['Structure', 'What can a shift from “we” to “I” suggest at the end of a poem?', ['A change to rhyme', 'A more collective viewpoint', 'A narrowing focus or isolation', 'A move to the past tense'], 2, 'The focus narrows from a group to one speaker and may emphasise isolation.'],
      ['Drama', 'How might a long pause before “Of course” affect the line?', ['It guarantees enthusiasm', 'It can make the agreement sound reluctant', 'It tells us where the scene happens', 'It makes the words a metaphor'], 1, 'A delay can suggest doubt, resentment or reluctance.'],
    ],
  },
  language: {
    guides: [
      { name: 'Reading', href: '#reading-lab', events: [
        ['Read', 'Find the evidence', 'Identify the part of the passage that answers the question.', 'topics'],
        ['Select', 'Choose the details', 'Keep the words and ideas that directly support your response.', 'practice'],
        ['Explain', 'Move from evidence to effect', 'Explain what a precise word suggests in this context.', 'settlement'],
        ['Check', 'Return to the question', 'Check that your answer addresses the wording of the task.', 'review'],
      ] },
      { name: 'Directed writing', href: '#practice', events: [
        ['Read', 'Identify the task', 'Underline the required audience, form and purpose.', 'topics'],
        ['Plan', 'Select material', 'Choose and develop points from the sources.', 'practice'],
        ['Write', 'Set the right tone', 'Use a register that suits your role and intended reader.', 'settlement'],
      ] },
      { name: 'Composition', href: '#workshop', events: [
        ['Plan', 'Choose an opening', 'Decide what the reader should notice first.', 'topics'],
        ['Develop', 'Shape the paragraphs', 'Organise description or events around a clear progression.', 'practice'],
        ['Edit', 'Check the ending', 'Read through the piece for clarity, precision and control.', 'review'],
      ] },
    ],
    questions: [
      ['Writer’s effects', 'Which answer best explains the effect of the verb “staggered”?', ['It is a strong verb', 'It suggests an unsteady movement', 'It is written in past tense', 'It describes a person'], 1, 'Explaining the sense of unsteadiness connects the word choice to its effect.'],
      ['Directed writing', 'What should you identify before choosing your tone?', ['The number of pages', 'The narrator’s favourite word', 'The audience and purpose', 'The size of the mark scheme'], 2, 'Your writing should fit the people you are addressing and the purpose of the task.'],
      ['Summary', 'Which details belong in a summary response?', ['Details that answer the exact question', 'Every detail in the original', 'Only the first sentence', 'Opinions about the author'], 0, 'A summary selects and explains the ideas that are relevant to the focus of the question.'],
    ],
  },
  pe: {
    guides: [
      { name: 'Movement', href: 'physical-education/learn.html#lesson-1', events: [
        ['Joint', 'Identify the joint', 'Name the joint involved and the type of movement it allows.', 'movement'],
        ['Action', 'Describe the motion', 'Check which way the angle at the joint changes during the action.', 'territory'],
        ['Muscle', 'Name the working muscles', 'Identify the agonist and antagonist for this phase of movement.', 'economy'],
        ['Apply', 'Connect it to a sport', 'Explain how the joint and muscles produce the sporting action.', 'review'],
      ] },
      { name: 'Training', href: 'physical-education/learn.html#lesson-4', events: [
        ['Test', 'Identify the fitness demand', 'Choose a fitness component that matters in the activity.', 'movement'],
        ['Plan', 'Choose the method', 'Match the training method to the demands of the sport.', 'practice'],
        ['Review', 'Compare performance', 'Retest under the same conditions and use the result to adapt the plan.', 'economy'],
      ] },
      { name: 'Performance', href: 'physical-education/learn.html#lesson-7', events: [
        ['Skill', 'Classify the skill', 'Use the situation and decisions to identify the type of skill.', 'topics'],
        ['Guide', 'Choose helpful guidance', 'Match the kind of guidance to the performer’s experience.', 'practice'],
        ['Feedback', 'Improve the next attempt', 'Give feedback the performer can apply in the next attempt.', 'review'],
      ] },
    ],
    questions: [
      ['Anatomy and physiology', 'Which joint action occurs as you raise the weight in a biceps curl?', ['Knee flexion', 'Shoulder rotation', 'Elbow flexion', 'Elbow extension'], 2, 'The angle between the upper arm and the forearm decreases.'],
      ['Fitness and training', 'What is one purpose of a warm-up?', ['To gradually raise heart rate', 'To remove the need to recover', 'To replace the main training session', 'To immediately lower breathing rate'], 0, 'A warm-up raises heart rate gradually and prepares the body for the activity.'],
      ['Movement', 'What attaches muscle to bone?', ['Ligaments', 'Tendons', 'Cartilage', 'Synovial fluid'], 1, 'Tendons transmit the pull of a muscle to the bone.'],
    ],
  },
};

const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const id = (key) => document.getElementById(key);

function mountExplore(home, shortcuts) {
  const menu = home.querySelector('.xp');
  const toggle = menu.querySelector('.xp-btn');
  const panel = id('history-explore');
  let order = 1;
  id('history-explore-links').innerHTML = shortcuts.map(([title, colour, items]) =>
    `<section class="xp-col" style="--c:${colour}"><h4 style="--i:${order++}">${title}</h4>${items.map(([label, copy, href, icon]) =>
      `<a class="xp-it" style="--i:${order++}" href="${href}"><span class="xp-ic"><svg class="gallery-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><use href="#gallery-icon-${icon}"></use></svg></span><span class="xp-tx"><b>${label}</b><small>${copy}</small></span>${arrow}</a>`).join('')}</section>`
  ).join('');
  const setOpen = (open, restoreFocus = false) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    panel.inert = !open;
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(panel.inert));
  menu.querySelector('.xp-x').addEventListener('click', () => setOpen(false, true));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.inert) setOpen(false, true);
  });
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  menu.addEventListener('pointerenter', () => { if (hover.matches) setOpen(true); });
  menu.addEventListener('pointerleave', () => {
    if (hover.matches && !panel.contains(document.activeElement)) setOpen(false);
  });
  menu.querySelector('.xp-dim').addEventListener('click', () => setOpen(false, true));
  window.addEventListener('hashchange', () => setOpen(false));
  panel.addEventListener('pointermove', (event) => {
    const { left, top, width, height } = panel.getBoundingClientRect();
    if (width && height) {
      panel.style.setProperty('--mx', 100 * (event.clientX - left) / width + '%');
      panel.style.setProperty('--my', 100 * (event.clientY - top) / height + '%');
    }
  });
  document.addEventListener('pointerdown', (event) => {
    if (!menu.contains(event.target)) setOpen(false);
  });
}

function mountFigure() {
  const canvas = id('orb');
  const context = canvas.getContext('2d');
  if (!context || typeof Path2D !== 'function') return () => {};
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const palette = getComputedStyle(document.body);
  const ink = palette.getPropertyValue('--gallery-ink').trim();
  const accent = palette.getPropertyValue('--gallery-accent').trim();
  const backing = palette.getPropertyValue('--gallery-action').trim();
  const paper = palette.getPropertyValue('--gallery-card').trim();
  const paths = new Map();
  let width = 0;
  let height = 0;
  let selection;
  let frame = 0;
  let gesture;

  function draw(progress = 1) {
    if (!selection || !width || !height) return;
    const { icon, label, step, eventCount } = selection;
    const narrow = width < 1060;
    const size = Math.min(width * (narrow ? .43 : .25), height * .48, 385);
    const centerX = width * (narrow ? .78 : .80);
    const centerY = height * (narrow ? .43 : .52);
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate(centerX, centerY + (1 - progress) * 12);
    context.scale(size / 300, size / 300);
    context.globalAlpha = (narrow ? .14 : 1) * (.35 + .65 * progress);
    context.rotate(-.055);
    context.fillStyle = accent;
    context.fillRect(-137, -113, 279, 245);
    context.rotate(.095);
    context.fillStyle = backing;
    context.fillRect(-133, -125, 276, 246);
    context.rotate(-.04);
    context.fillStyle = paper;
    context.fillRect(-140, -128, 275, 240);
    context.lineWidth = 2;
    context.strokeStyle = accent;
    context.strokeRect(-130, -118, 255, 220);
    context.strokeStyle = accent;
    context.beginPath();
    context.moveTo(-109, -74);
    context.lineTo(104, -74);
    context.moveTo(-109, 65);
    context.lineTo(104, 65);
    context.stroke();
    context.fillStyle = ink;
    context.textAlign = 'center';
    context.font = 'bold 21px Georgia, serif';
    context.fillText(label, -2, -87, 214);
    context.save();
    context.translate(-55, -55);
    context.scale(4.4, 4.4);
    context.lineWidth = .55;
    context.lineJoin = 'round';
    context.lineCap = 'round';
    if (!paths.has(icon)) {
      paths.set(icon, [...id('gallery-icon-' + icon).querySelectorAll('path')].map(path => new Path2D(path.getAttribute('d'))));
    }
    for (const path of paths.get(icon)) context.stroke(path);
    context.restore();
    const left = -92;
    const right = 88;
    context.beginPath();
    context.moveTo(left, 84);
    context.lineTo(right, 84);
    context.stroke();
    for (let index = 0; index < eventCount; index++) {
      const x = left + (right - left) * index / (eventCount - 1);
      context.fillStyle = index === step ? accent : paper;
      context.fillRect(x - 5, 79, 10, 10);
      context.strokeRect(x - 5, 79, 10, 10);
    }
    context.restore();
  }

  new ResizeObserver(() => {
    ({ width, height } = canvas.getBoundingClientRect());
    const density = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    draw();
  }).observe(canvas.parentElement);

  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    gesture = event.clientX;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointerup', (event) => {
    if (gesture === undefined || !selection) return;
    const delta = event.clientX - gesture;
    gesture = undefined;
    const next = selection.step - Math.sign(delta);
    if (Math.abs(delta) >= 45 && next >= 0 && next < selection.eventCount) selection.select(next);
  });
  canvas.addEventListener('lostpointercapture', () => { gesture = undefined; });

  return (next) => {
    const first = !selection;
    selection = next;
    cancelAnimationFrame(frame);
    if (first || reducedMotion.matches || document.hidden) {
      draw();
      return;
    }
    const start = performance.now();
    function reveal(now) {
      const progress = Math.min(1, (now - start) / 360);
      draw(1 - (1 - progress) ** 3);
      if (progress < 1) frame = requestAnimationFrame(reveal);
    }
    draw(0);
    frame = requestAnimationFrame(reveal);
  };
}

function choices(container, labels, select) {
  const buttons = labels.map((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => select(index));
    return button;
  });
  container.replaceChildren(...buttons);
  return (current) => buttons.forEach((button, index) => {
    const active = index === current;
    button.classList.toggle('is-on', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function mountTimelines(guides) {
  const setFigure = mountFigure();
  const dates = id('history-orb-chips');
  const panel = id('history-timeline');
  panel.innerHTML = '<div class="history-timeline-inner"><h3></h3><div class="seg history-timeline-axis" role="group" aria-label="Choose a stage"></div><div class="history-timeline-event" aria-live="polite"><strong></strong><p></p></div></div>';
  const title = panel.querySelector('h3');
  const axis = panel.querySelector('.history-timeline-axis');
  const eventName = panel.querySelector('strong');
  const eventDescription = panel.querySelector('p');
  const orb = id('history-orb-name');
  const orbTitle = document.createElement('b');
  const orbText = document.createTextNode('');
  orb.replaceChildren(orbTitle, orbText);
  const lesson = id('history-timeline-lesson');
  const setPeriod = choices(id('history-timeline-tabs'), guides.map(({ name }) => name), render);

  function render(period) {
    const { name, href, events } = guides[period];
    const labels = events.map(([year]) => year);
    const setHeroDate = choices(dates, labels, select);
    const setAxisDate = choices(axis, labels, select);
    title.textContent = name;
    lesson.href = href;
    setPeriod(period);

    function select(step) {
      const [label, name, description, icon] = events[step];
      setHeroDate(step);
      setAxisDate(step);
      setFigure({ icon, label, step, eventCount: events.length, select });
      eventName.textContent = label + ' · ' + name;
      eventDescription.textContent = description;
      orbTitle.textContent = label + ' · ' + name;
      orbText.data = description;
    }
    select(period === 0 ? 2 : 0);
  }
  render(0);
}

function mountQuestion(questions) {
  const host = id('history-home-question');
  const next = id('history-next-question');
  const source = document.createElement('p');
  source.className = 'hm-q-from';
  const prompt = document.createElement('p');
  prompt.className = 'hm-q-text';
  const options = document.createElement('div');
  options.className = 'opts';
  const feedback = document.createElement('p');
  feedback.setAttribute('role', 'status');
  host.replaceChildren(source, prompt, options, feedback);

  const pool = questions;
  let index = -1;
  function showQuestion() {
    index = (index + 1) % pool.length;
    const [topic, question, answers, correct, explanation] = pool[index];
    source.textContent = 'IGCSE · ' + topic;
    prompt.textContent = question;
    feedback.textContent = '';
    feedback.className = 'fb';
    feedback.hidden = true;
    choices(options, answers, (answer) => {
      for (const [position, button] of [...options.children].entries()) {
        button.disabled = true;
        button.classList.toggle('is-right', position === correct);
        button.classList.toggle('is-wrong', position === answer && answer !== correct);
      }
      const result = answer === correct;
      feedback.hidden = false;
      feedback.className = 'fb ' + (result ? 'ok' : 'no');
      feedback.textContent = (result ? 'Correct. ' : 'Not quite. ') + explanation;
    });
  }
  if (!pool.length) {
    host.textContent = 'Open the quiz to find a practice question.';
    next.hidden = true;
    return;
  }
  next.addEventListener('click', showQuestion);
  showQuestion();
}

function topicCard(link, { title, note, icon }) {
  const art = document.createElement('span');
  art.className = 'history-topic-art';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.classList.add('gallery-icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(svg.namespaceURI, 'use');
  use.setAttribute('href', '#gallery-icon-' + icon);
  svg.append(use);
  art.append(svg);
  const caption = document.createElement('span');
  caption.className = 'history-topic-caption';
  for (const [className, text] of [['history-topic-title', title], ['history-topic-preview', note], ['history-topic-cue', 'Open lesson →']]) {
    if (!text) continue;
    const line = document.createElement('span');
    line.className = className;
    line.textContent = text;
    caption.append(line);
  }
  link.className = 'history-topic-button';
  link.replaceChildren(art, caption);
  const row = document.createElement('li');
  row.append(link);
  return row;
}

function topicGrid(name, items) {
  const group = document.createElement('section');
  group.className = 'history-topic-group';
  const heading = document.createElement('h3');
  heading.textContent = name;
  const list = document.createElement('ul');
  list.className = 'history-topic-grid';
  list.append(...items);
  group.append(heading, list);
  return group;
}

function applyLiteratureIndex() {
  const page = id('page');
  if (!page || page.hidden) return;
  const index = page.querySelector(':scope > .cards');
  const view = location.hash.split('/')[0];
  if (view === '#skills') {
    const groups = page.querySelector(':scope > .skill-paths');
    if (groups && !page.querySelector(':scope > .history-topic-group')) {
      const sections = [...groups.children];
      const cells = sections.map((section, index) => {
        const title = section.querySelector('h2').textContent;
        const note = section.querySelector('p').textContent;
        const link = document.createElement('a');
        link.href = '#skills/' + ['poetry', 'prose', 'drama', 'unseen'][index];
        return topicCard(link, { title, note, icon: ['topics', 'settlement', 'exhibitions', 'skills'][index] });
      });
      groups.replaceWith(topicGrid('Skills', cells));
    }
    return;
  }
  if (!index || view !== '#lessons') return;
  const links = [...index.querySelectorAll(':scope > a')];
  if (!links.length) return;
  const group = topicGrid(view === '#lessons' ? 'Topics' : 'Skills', links.map((link, index) => {
    const title = link.querySelector('h2, h3, strong')?.textContent || link.textContent.trim();
    const note = link.querySelector('p')?.textContent;
    return topicCard(link, { title, note, icon: ['topics', 'settlement', 'exhibitions', 'skills'][index % 4] });
  }));
  index.replaceWith(group);
}

function mountLanguageIndex() {
  const section = id('revision-library');
  if (!section) return;
  const notes = [...section.querySelectorAll('.skills > article')];
  const cards = notes.map((article, index) => {
    const title = article.querySelector('h3').textContent;
    article.id ||= 'reading-topic-' + (index + 1);
    const link = document.createElement('a');
    link.href = '#' + article.id;
    article.classList.add('history-notes-card');
    return topicCard(link, { title, icon: ['topics', 'skills', 'practice'][index % 3] });
  });
  section.querySelector('.tool-heading').after(topicGrid('Topics', cards));
}

function mountPeIndex() {
  const rail = document.querySelector('.pe-syllabus nav');
  if (!rail) return;
  const groups = [...rail.querySelectorAll('h3')].map((heading, index) => {
    const links = [...heading.nextElementSibling.querySelectorAll('a')];
    const icon = ['movement', 'economy', 'skills', 'globe'][index];
    return topicGrid(heading.textContent, links.map(link => topicCard(link.cloneNode(true), { title: link.textContent, icon })));
  });
  const directory = document.createElement('div');
  directory.className = 'edition-topic-index';
  directory.append(...groups);
  document.querySelector('.pe-curriculum').before(directory);
  document.querySelector('.pe-curriculum').classList.add('history-lecture');
  document.querySelector('.pe-syllabus').classList.add('history-lesson-rail');
  for (const note of document.querySelectorAll('.pe-lesson')) note.classList.add('history-notes-card');
}

const home = id('history-home');
const bar = id('history-study-bar');
const mobile = id('history-menu');
const desktopLinks = [...bar.querySelectorAll('.gallery-links a')];
const mobileLinks = desktopLinks.map(link => link.cloneNode(true));
mobile.querySelector('nav').replaceChildren(...mobileLinks);

if (home) {
  const config = course[document.body.dataset.edition];
  const stock = desktopLinks.slice(1);
  const item = (index, copy, icon) => [stock[index].textContent.trim(), copy, stock[index].getAttribute('href'), icon];
  const byText = (selector, label, copy, icon) => [label, copy, home.querySelector(selector).getAttribute('href'), icon];
  const shortcuts = window.LitMenu ? window.LitMenu.explore : [
    ['Learn', 'var(--gallery-action)', [
      item(0, 'Open the course notes', 'topics'),
      item(1, 'Practise the skills behind each topic', 'skills'),
      ['Exhibitions', 'Explore the collection', '#history-home-more', 'exhibitions'],
    ]],
    ['Practise', 'var(--gallery-accent)', [
      item(2, 'Work through exam-style questions', 'practice'),
      byText('.start-top a[href]:nth-of-type(4)', 'Mock exams', 'Practise under exam conditions', 'practice'),
      item(5, 'Check your recall', 'quiz'),
    ]],
    ['Review', 'var(--gallery-action)', [
      item(4, 'Revisit the course materials', 'topics'),
      item(6, 'Return to your work', 'review'),
    ]],
    ['Your course', 'var(--gallery-accent)', [
      ['Course settings', 'Manage your course preferences', '#history-settings', 'settings'],
      item(3, 'Explore your assessment resources', 'practice'),
      item(7, 'Open the study workspace', 'skills'),
    ]],
  ];
  mountExplore(home, shortcuts);
  mountTimelines(config.guides);
  mountQuestion(config.questions);
}

const isLiterature = document.body.dataset.edition === 'literature';
const isLanguage = document.body.dataset.edition === 'language';
if (isLanguage) mountLanguageIndex();
if (document.body.dataset.edition === 'pe') mountPeIndex();

function updateNavigation() {
  const page = id('page');
  const landing = id('reading-room');
  const onHome = !!home && (!page || page.hidden) && (!landing || !landing.hidden);
  bar.hidden = onHome;
  const base = new URL(document.baseURI);
  const fragment = location.hash;
  const section = fragment.split('/')[0];
  const activeLanguage = isLanguage && [...document.querySelectorAll('#main > section')].find(panel => !panel.hidden);
  const eligible = [...desktopLinks, ...mobileLinks];
  const exact = eligible.some(link => link.hash && link.hash === fragment && new URL(link.href).pathname === base.pathname);
  for (const link of eligible) {
    const url = new URL(link.href);
    let current = false;
    if (url.pathname === base.pathname) {
      if (isLanguage && activeLanguage) {
        current = url.hash === '#' + activeLanguage.id || (activeLanguage.id === 'mcq-bank' && url.hash === '#quizzes');
      } else if (isLiterature && home) {
        const route = section === '#lesson' ? '#lessons' : section;
        current = url.hash === route;
      } else {
        current = exact ? url.hash === fragment : !url.hash;
      }
    }
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

mobile.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !mobile.open) return;
  mobile.open = false;
  mobile.querySelector('summary').focus();
});
mobile.addEventListener('click', event => {
  if (event.target.closest('a')) mobile.open = false;
});

const settings = id('history-settings');

function updateRoute() {
  updateNavigation();
  if (isLiterature) applyLiteratureIndex();
  if (settings && location.hash === '#history-settings') {
    settings.open = true;
    settings.scrollIntoView({ block: 'center' });
  }
}

window.addEventListener('hashchange', () => {
  mobile.open = false;
  requestAnimationFrame(updateRoute);
});
if (settings) {
  document.addEventListener('click', event => {
    if (event.target.closest('a[href="#history-settings"]')) settings.open = true;
  });
}
const viewRoot = id('main');
if (isLanguage || isLiterature) {
  new MutationObserver(records => {
    if (records.some(record => record.type === 'attributes')) updateNavigation();
    if (isLiterature && records.some(record => record.type === 'childList' && record.target === id('page'))) applyLiteratureIndex();
  }).observe(viewRoot, { childList: isLiterature, attributes: true, subtree: true, attributeFilter: ['hidden'] });
}
requestAnimationFrame(updateRoute);

})();
