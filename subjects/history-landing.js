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
    ['Exhibitions', 'Explore documents and artefacts', '#history-home-more', 'exhibitions']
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

const archiveMotifs = {
  armistice: 'M18 69H81M26 68V22H72V68M36 32H62M36 41H62M36 50H54M31 78H69',
  conference: 'M12 67H88M23 67V82M77 67V82M28 58V44M50 58V44M72 58V44M17 58H83M28 33a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM50 33a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM72 33a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z',
  treaty: 'M19 79V16H64L79 31V79H19ZM64 16V31H79M30 35H54M30 46H67M30 57H55M59 75l-3 11 7-4 6 4 3-11M64 77a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z',
  ledger: 'M16 23H84V77H16ZM16 36H84M34 36V77M63 36V77M22 47H29M42 47H55M71 47H78M22 59H29M42 59H55M71 59H78M22 70H29M42 70H55M71 70H78',
  assembly: 'M11 36L50 16 89 36ZM15 80H85M20 73H80M25 40V73M41 40V73M59 40V73M75 40V73',
  frontier: 'M13 25L38 16 63 27 87 19V75L63 83 38 74 13 83ZM38 16V74M63 27V83M23 55L32 45 48 60 56 50 74 61',
  field: 'M15 76H86M23 70L38 50 48 63 64 38 83 70M16 42H40M28 31V55M68 26H85M76 18V33',
  proclamation: 'M21 80V23H79V80M15 80H85M29 31H71V71H29ZM36 60L39 44 48 52 50 41 54 52 62 44 65 60ZM38 65H64',
  league: 'M50 78a28 28 0 1 0 0-56 28 28 0 0 0 0 56ZM50 22C34 25 32 74 50 78M50 22C66 25 68 74 50 78M23 50H77M31 34H69M31 66H69',
  islands: 'M12 79Q27 64 41 78T70 78 90 78M12 88Q27 73 41 87T70 87 90 87M20 61L27 43 39 39 51 55 42 66H26ZM58 42L66 27 79 28 87 38 73 50Z',
  dispatch: 'M16 25H84V75H16ZM16 26L50 55 84 26M16 75L41 51M84 75L58 51M29 16H72M28 84H68',
  boundary: 'M12 36H88V76H12ZM12 49H88M12 62H88M30 36V49M63 36V49M44 49V62M29 62V76M68 62V76M20 30L34 21 50 30 66 21 81 30',
  newspaper: 'M17 20H77V76H17ZM77 30H87V68Q87 76 77 76M26 30H65M26 39H65M26 49H45V65H26ZM52 49H68M52 57H68M52 65H68',
  opening: 'M12 81H88M22 81V21H61V81M61 21L80 31V72L61 81M69 50H72M12 21H22M40 70L53 63 40 55'
};

const exhibitionPlates = {
  versailles: ['armistice', 'conference', 'treaty', 'ledger'],
  'german-unification': ['assembly', 'frontier', 'field', 'proclamation'],
  league: ['league', 'islands', 'dispatch', 'ledger'],
  'eastern-europe': ['newspaper', 'boundary', 'dispatch', 'opening']
};

function mountFigure() {
  const canvas = id('orb');
  const context = canvas.getContext('2d');
  if (!context || typeof Path2D !== 'function') return () => {};
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const paths = Object.fromEntries(Object.entries(archiveMotifs).map(([name, path]) => [name, new Path2D(path)]));
  let width = 0;
  let height = 0;
  let selection;
  let frame = 0;
  let gesture;

  function draw(progress = 1) {
    if (!selection || !width || !height) return;
    const { topic, year, step, eventCount } = selection;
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
    context.fillStyle = '#80503a';
    context.fillRect(-137, -113, 279, 245);
    context.rotate(.095);
    context.fillStyle = '#354b3f';
    context.fillRect(-133, -125, 276, 246);
    context.rotate(-.04);
    context.fillStyle = '#f5e5c9';
    context.fillRect(-140, -128, 275, 240);
    context.lineWidth = 2;
    context.strokeStyle = '#80583a';
    context.strokeRect(-130, -118, 255, 220);
    context.strokeStyle = '#704332';
    context.beginPath();
    context.moveTo(-109, -74);
    context.lineTo(104, -74);
    context.moveTo(-109, 65);
    context.lineTo(104, 65);
    context.stroke();
    context.fillStyle = '#432b21';
    context.textAlign = 'center';
    context.font = 'bold 21px Georgia, serif';
    context.fillText(year, -2, -87);
    context.save();
    context.translate(-57, -59);
    context.scale(1.1, 1.1);
    context.lineWidth = 1.8;
    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.stroke(paths[exhibitionPlates[topic][step]]);
    context.restore();
    const left = -92;
    const right = 88;
    context.beginPath();
    context.moveTo(left, 84);
    context.lineTo(right, 84);
    context.stroke();
    for (let index = 0; index < eventCount; index++) {
      const x = left + (right - left) * index / (eventCount - 1);
      context.fillStyle = index === step ? '#854636' : '#f5e5c9';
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

function playArchiveOpening(home) {
  const key = 'fresh.history.gallery-intro';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (home.hidden || !['', '#history-home'].includes(location.hash) || motion.matches ||
      typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    // The opening still works when browser storage is unavailable.
  }
  const intro = document.createElement('dialog');
  intro.className = 'history-opening';
  intro.setAttribute('aria-labelledby', 'history-opening-title');
  intro.innerHTML = `
    <div class="history-opening-sheet">
      <svg class="history-opening-mark gallery-icon" aria-hidden="true"><use href="#gallery-icon-exhibitions"></use></svg>
      <p>Cambridge IGCSE History 0470</p>
      <h2 id="history-opening-title">The Gallery</h2>
    </div>
    <button type="button" autofocus>Skip intro</button>
  `;
  const previousFocus = document.activeElement;
  document.body.append(intro);
  intro.showModal();
  const close = () => intro.close();
  const timer = setTimeout(close, 3100);
  intro.querySelector('button').addEventListener('click', close);
  intro.addEventListener('animationend', (event) => {
    if (event.target === intro && event.animationName === 'history-opening-reveal') close();
  });
  window.addEventListener('hashchange', close, { once: true });
  motion.addEventListener('change', close, { once: true });
  intro.addEventListener('close', () => {
    clearTimeout(timer);
    window.removeEventListener('hashchange', close);
    motion.removeEventListener('change', close);
    intro.remove();
    if (previousFocus instanceof HTMLElement && !home.hidden) previousFocus.focus({ preventScroll: true });
  }, { once: true });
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

function mountTimelines() {
  const setFigure = mountFigure();
  const dates = id('history-orb-chips');
  const panel = id('history-timeline');
  panel.innerHTML = '<div class="history-timeline-inner"><h3></h3><div class="seg history-timeline-axis" role="group" aria-label="Choose a turning point"></div><div class="history-timeline-event" aria-live="polite"><strong></strong><p></p></div></div>';
  const title = panel.querySelector('h3');
  const axis = panel.querySelector('.history-timeline-axis');
  const eventName = panel.querySelector('strong');
  const eventDescription = panel.querySelector('p');
  const orb = id('history-orb-name');
  const orbTitle = document.createElement('b');
  const orbText = document.createTextNode('');
  orb.replaceChildren(orbTitle, orbText);
  const lesson = id('history-timeline-lesson');
  const setPeriod = choices(id('history-timeline-tabs'), timelines.map(({ name }) => name), render);

  function render(period) {
    const { name, topic, events } = timelines[period];
    const labels = events.map(([year]) => year);
    const setHeroDate = choices(dates, labels, select);
    const setAxisDate = choices(axis, labels, select);
    title.textContent = name;
    lesson.href = '#history-topic-' + topic;
    setPeriod(period);

    function select(step) {
      const [year, name, description] = events[step];
      setHeroDate(step);
      setAxisDate(step);
      setFigure({ topic, year, step, eventCount: events.length, select });
      eventName.textContent = year + ' · ' + name;
      eventDescription.textContent = description;
      orbTitle.textContent = year + ' · ' + name;
      orbText.data = description;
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

export function mountHistoryLanding({ recallQuestions, recallCount, writtenCount, topicTitles, prescribed }) {
  const home = id('history-home');
  playArchiveOpening(home);
  mountExplore(home);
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
