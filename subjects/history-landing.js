import { exhibit, exhibits, hang } from './history-exhibits.js?v=1';

const timelines = [
  {
    name: 'Peace settlements',
    topic: 'versailles',
    events: [
      ['1918', 'The armistice', 'Germany agreed to stop fighting on 11 November. The Allies still had to agree on what the peace settlement would require.'],
      ['Jan 1919', 'Paris Peace Conference opens', 'France pressed for security, Britain balanced punishment with European stability, and the United States pressed for a League of Nations.'],
      ['Jun 1919', 'Treaty of Versailles signed', 'The treaty imposed territorial and military restrictions on Germany, established its liability for reparations and included the League Covenant.'],
      ['1921', 'Reparations fixed', 'The Reparations Commission fixed Germany’s liability at 132 billion gold marks. Arguments over how to pay continued.']
    ]
  },
  {
    name: 'German unification',
    topic: 'german-unification',
    events: [
      ['1848', 'Frankfurt Parliament assembles', 'Delegates tried to agree on a constitution for a united Germany. The Prussian king refused the imperial crown they offered in 1849.'],
      ['1864', 'War with Denmark', 'Prussia and Austria defeated Denmark. The settlement over Schleswig and Holstein created a new point of dispute between the victors.'],
      ['1866', 'Prussia defeats Austria', 'The victory at Königgrätz enabled Prussia to organise the northern states into a federation that excluded Austria.'],
      ['1871', 'German Empire proclaimed', 'Following the war with France, the southern states joined the new empire and Wilhelm I was proclaimed German emperor at Versailles.']
    ]
  },
  {
    name: 'The League of Nations',
    topic: 'league',
    events: [
      ['1920', 'The League begins work', 'The League aimed to settle international disputes through collective action. The United States never joined.'],
      ['1921', 'Åland Islands dispute', 'The League awarded the islands to Finland with safeguards for their Swedish-speaking inhabitants, and both sides accepted the decision.'],
      ['1931', 'Japan invades Manchuria', 'The League sent a commission to investigate. Japan rejected its conclusions and announced its withdrawal from the League in 1933.'],
      ['1935', 'Italy invades Abyssinia', 'League members imposed some sanctions but did not stop the invasion. The crisis exposed the limits of collective security when major powers disagreed.']
    ]
  },
  {
    name: 'Soviet control',
    topic: 'eastern-europe',
    events: [
      ['1956', 'Hungarian uprising', 'Imre Nagy announced that Hungary would leave the Warsaw Pact. The Soviet Union sent troops and installed a new government.'],
      ['1961', 'Berlin Wall goes up', 'East Germany closed the border between East and West Berlin to stem emigration. The wall made the division of Berlin visible.'],
      ['1968', 'Prague Spring', 'Alexander Dubček’s reforms relaxed some controls. Warsaw Pact troops invaded Czechoslovakia, and Moscow asserted its right to intervene.'],
      ['1989', 'Communist governments lose power', 'Moscow did not send troops to preserve allied governments. Events in Poland, Hungary and East Germany accelerated the collapse of Soviet control.']
    ]
  }
];

const shortcuts = [
  ['Learn', '#405849', [
    ['Topics', 'Core and depth-study lessons', '#history-topics', 'topics'],
    ['Historical skills', 'Causes, sources and explanations', '#history-skills', 'skills'],
    ['Exhibitions', 'Explore documents and artefacts', '#history-home-more', 'exhibitions'],
    ['A Level', 'Cambridge 9489, AS and A2 lessons', '#a-level', 'topics']
  ]],
  ['Practise', '#874635', [
    ['Exam practice', 'Structured and source questions', '#history-practice', 'practice'],
    ['Mock exams', 'Practise under exam conditions', '#history-mocks', 'practice'],
    ['MCQs', 'Check topic recall', '#history-quiz', 'quiz']
  ]],
  ['Review', '#765321', [
    ['Flashcards', 'Practise active recall', '#history-flashcards', 'topics'],
    ['Review', 'Return to missed and flagged work', '#history-review', 'review']
  ]],
  ['Your course', '#5c4654', [
    ['Course settings', 'Choose your Core option and depth study', '#history-settings', 'settings'],
    ['Coursework', 'Use the research log and checklist', '#history-coursework', 'practice'],
    ['Source desk', 'Compare and annotate documents', '../study-workspaces/?subject=history#paper2', 'skills']
  ]]
];

const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const id = (key) => document.getElementById(key);

function mountExplore(home) {
  const menu = home.querySelector('.xp');
  const toggle = menu.querySelector('.xp-btn');
  const panel = id('history-explore');
  let order = 1;
  id('history-explore-links').innerHTML = shortcuts.map(([title, colour, items]) =>
    `<section class="xp-col" style="--c:${colour}"><h4 style="--i:${order++}">${title}</h4>${items.map(([label, copy, href, icon]) =>
      `<a class="xp-it" style="--i:${order++}" href="${href}"><span class="xp-ic"><svg class="gallery-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><use href="#gallery-icon-${icon}"></use></svg></span><span class="xp-tx"><b>${label}</b><small>${copy}</small></span>${arrow}</a>`).join('')}</section>`
  ).join('');
  let hovered = 0;   // when resting the pointer on the button opened the panel: the click that follows must not close it again
  const setOpen = (open, restoreFocus = false) => {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    panel.inert = !open;
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => setOpen(panel.inert || Date.now() - hovered < 700));
  menu.querySelector('.xp-x').addEventListener('click', () => setOpen(false, true));
  panel.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  menu.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.inert) setOpen(false, true);
  });
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  menu.addEventListener('pointerenter', () => { if (hover.matches && panel.inert) { hovered = Date.now(); setOpen(true); } });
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

// The wall on the first screen: every topic's picture, hung in date order. Swipe, use the arrows or choose a year to walk
// along it; a picture opens its topic. The browser scrolls it, nothing is drawn or moved by script.
function mountWall(topicTitles, last) {
  const wall = id('history-hang');
  wall.innerHTML = exhibits.map(([topic, year, what]) => `<li><a href="#history-topic-${topic}"><span class="hx-frame">${exhibit(topic)}</span><span class="hang-label"><b>${year}</b><strong>${topicTitles[topic]}</strong><small>${what}</small></span></a></li>`).join('');
  const places = [...wall.children];
  const chips = id('history-orb-chips');
  const name = id('history-orb-name');
  const back = id('history-hang-back'), on = id('history-hang-on');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = exhibits.map(([, year], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = year;
    button.addEventListener('click', () => walk(index));
    return button;
  });
  chips.append(...buttons);
  let here = -1;
  function show(index) {
    if (index === here) return;
    here = index;
    places.forEach((place, i) => {
      place.classList.toggle('is-here', i === index);
      place.firstElementChild.tabIndex = i === index ? 0 : -1;   // one stop for the keyboard; the years move it
    });
    buttons.forEach((button, i) => {
      button.classList.toggle('is-on', i === index);
      button.setAttribute('aria-pressed', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });
    const chip = buttons[index];
    if (chips.scrollWidth > chips.clientWidth) chips.scrollLeft = chip.offsetLeft - (chips.clientWidth - chip.offsetWidth) / 2;
    const [topic, year] = exhibits[index];
    name.textContent = year + ', ' + topicTitles[topic];
    back.disabled = index === 0;
    on.disabled = index === exhibits.length - 1;
  }
  const at = (index) => places[index].offsetLeft - places[0].offsetLeft;
  function walk(index, still = calm.matches) {
    show(index);
    wall.scrollTo({ left: at(index), behavior: still ? 'instant' : 'smooth' });
    walking = Date.now() + (still ? 0 : 900);   // the pictures passed on the way are not each chosen
  }
  let walking = 0, queued = false;
  wall.addEventListener('scroll', () => {
    if (queued || Date.now() < walking) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const step = places[1].offsetLeft - places[0].offsetLeft;
      if (step) show(Math.max(0, Math.min(places.length - 1, Math.round(wall.scrollLeft / step))));
    });
  }, { passive: true });
  wall.addEventListener('pointerdown', () => { walking = 0; });
  wall.addEventListener('wheel', () => { walking = 0; }, { passive: true });
  back.addEventListener('click', () => walk(Math.max(0, here - 1)));
  on.addEventListener('click', () => walk(Math.min(places.length - 1, here + 1)));
  chips.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step || !buttons[here + step]) return;
    event.preventDefault();
    walk(here + step);
    buttons[here].focus({ preventScroll: true });
  });
  const first = Math.max(0, exhibits.findIndex(([topic]) => topic === (topicTitles[last] ? last : 'versailles')));
  walk(first, true);
  // the width changes, and the page can open on another view with the wall not laid out yet
  new ResizeObserver(() => { walking = Date.now() + 300; wall.scrollTo({ left: at(here), behavior: 'instant' }); }).observe(wall);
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

const walls = { versailles: 'b', 'german-unification': 'a', league: 'b', 'eastern-europe': 'b' };

function mountTimelines() {
  const panel = id('history-timeline');
  panel.innerHTML = '<div class="hall history-timeline-picture"><span class="hx-frame" aria-hidden="true"></span></div><div class="history-timeline-inner"><h3></h3><div class="seg history-timeline-axis" role="group" aria-label="Choose a turning point"></div><div class="history-timeline-event" aria-live="polite"><strong></strong><p></p></div></div>';
  const title = panel.querySelector('h3');
  const axis = panel.querySelector('.history-timeline-axis');
  const eventName = panel.querySelector('strong');
  const eventDescription = panel.querySelector('p');
  const lesson = id('history-timeline-lesson');
  const setPeriod = choices(id('history-timeline-tabs'), timelines.map(({ name }) => name), render);

  function render(period) {
    const { name, topic, events } = timelines[period];
    const labels = events.map(([year]) => year);
    const setAxisDate = choices(axis, labels, select);
    title.textContent = name;
    lesson.href = '#history-topic-' + topic;
    hang(panel.firstElementChild, topic, walls[topic]);
    setPeriod(period);

    function select(step) {
      const [year, name, description] = events[step];
      setAxisDate(step);
      eventName.textContent = year + ' · ' + name;
      eventDescription.textContent = description;
    }
    select(period === 0 ? 2 : 0);
  }
  render(0);
}

function mountQuestion(questions, topicTitles) {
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

  const pool = questions.filter(([topic, , answers]) => topicTitles[topic] && answers.length > 1);
  let index = -1;
  function showQuestion() {
    index = (index + 137) % pool.length;
    const [topic, question, answers, correct, explanation] = pool[index];
    source.textContent = 'IGCSE · ' + topicTitles[topic];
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

export function mountHistoryLanding({ recallQuestions, recallCount, writtenCount, topicTitles, prescribed, last }) {
  const home = id('history-home');
  mountExplore(home);
  mountWall(topicTitles, last);
  mountTimelines();
  mountQuestion(recallQuestions, topicTitles);

  for (const [series, options] of Object.entries(prescribed)) {
    const row = id('history-2027-topics').insertRow();
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = series;
    row.append(heading);
    for (const topic of [options.A, options.B]) {
      const link = document.createElement('a');
      link.href = '#history-topic-' + topic;
      link.textContent = topicTitles[topic];
      row.insertCell().append(link);
    }
  }
  id('history-written-count').textContent = writtenCount.toLocaleString('en-GB');
  const showRecallCount = () => { id('history-recall-count').textContent = recallCount().toLocaleString('en-GB'); };
  if ('requestIdleCallback' in window) window.requestIdleCallback(showRecallCount, { timeout: 1000 });
  else window.setTimeout(showRecallCount, 0);
}

/* the photograph comes from Wikimedia: where that is blocked, the drawn exhibit hangs in its frame with its own label */
const photo = document.querySelector('.gallery-archive-frame img');
if (photo) {
  const redraw = () => {
    photo.parentElement.innerHTML = exhibit('versailles');
    const caption = document.querySelector('.gallery-pedestal .gallery-caption');
    caption.querySelector('strong').textContent = 'The Treaty of Versailles';
    caption.querySelector('small').textContent = '28 June 1919';
    const more = caption.querySelector('a'); more.textContent = 'Open the lesson'; more.href = '#history-topic-versailles';
  };
  if (photo.complete && !photo.naturalWidth) redraw(); else photo.addEventListener('error', redraw, { once: true });
}
