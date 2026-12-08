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
  ['Learn', '#2f7cf6', [
    ['Topics', 'Core and depth-study lessons', '#history-topics', 'topics'],
    ['Historical skills', 'Causes, sources and explanations', '#history-skills', 'skills'],
    ['Exhibitions', 'Explore documents and artefacts', '#history-home-more', 'exhibitions']
  ]],
  ['Practise', '#e8743b', [
    ['Exam practice', 'Structured and source questions', '#history-practice', 'practice'],
    ['Mock exams', 'Practise under exam conditions', '#history-mocks', 'practice'],
    ['MCQs', 'Check topic recall', '#history-quiz', 'quiz']
  ]],
  ['Review', '#16a37f', [
    ['Flashcards', 'Practise active recall', '#history-flashcards', 'topics'],
    ['Review', 'Return to missed and flagged work', '#history-review', 'review']
  ]],
  ['Your course', '#8b5cf6', [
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

function mountFigure() {
  const canvas = id('orb');
  const hero = canvas.parentElement;
  const context = canvas.getContext('2d');
  if (!context) return () => {};
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let angle = -0.25;
  let selected = 0;
  let dragStart = null;
  let visible = false;
  let nextFrame = 0;
  let lastTick = 0;

  // Deterministic points give each event the same visible shape on every visit.
  const particles = Array.from({ length: 2600 }, (_, index) => {
    const step = index % 4;
    const phi = index * 2.3999632297;
    const radius = Math.sqrt(((index * 337) % 2609) / 2609);
    const spread = 0.2 + radius * 0.8;
    return [step, Math.cos(phi) * spread, Math.sin(phi) * spread, Math.sin(index * 0.173) * spread];
  });

  function draw() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);
    const compact = width < 800;
    const centerX = width * (compact ? 0.67 : 0.74);
    const centerY = height * (compact ? 0.43 : 0.51);
    const scale = Math.min(width * (compact ? 0.13 : 0.105), height * 0.24);
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const project = (x, y, z) => {
      const depth = -x * sin + z * cos;
      const perspective = 5.5 / (5.5 + depth);
      return [centerX + (x * cos + z * sin) * scale * perspective, centerY + y * scale * perspective];
    };
    const centers = [0, 1, 2, 3].map((step) => [(step - 1.5) * 0.83, Math.sin(step * 1.4) * 0.48 - 0.2, Math.cos(step * 1.4) * 0.62]);
    context.beginPath();
    centers.forEach((point, step) => {
      const [x, y] = project(...point);
      if (step === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.strokeStyle = '#094a9e70';
    context.lineWidth = 1.25;
    context.stroke();
    for (const active of [false, true]) {
      context.beginPath();
      for (const [step, dx, dy, dz] of particles) {
        if ((step === selected) !== active) continue;
        const [x, y, z] = centers[step];
        const [px, py] = project(x + dx * 0.42, y + dy * 0.52, z + dz * 0.45);
        context.rect(px, py, active ? 1.7 : 1.4, active ? 1.7 : 1.4);
      }
      context.fillStyle = active ? '#ed6e0f8f' : compact ? '#093c994d' : '#093c9980';
      context.fill();
    }
  }

  function frame(now) {
    nextFrame = 0;
    if (!visible || document.hidden || reducedMotion.matches) return;
    if (lastTick && dragStart === null) angle += Math.min(now - lastTick, 50) * 0.00023;
    lastTick = now;
    draw();
    nextFrame = requestAnimationFrame(frame);
  }

  function syncAnimation() {
    lastTick = 0;
    cancelAnimationFrame(nextFrame);
    nextFrame = visible && !document.hidden && !reducedMotion.matches ? requestAnimationFrame(frame) : 0;
    draw();
  }

  new ResizeObserver(() => {
    ({ width, height } = canvas.getBoundingClientRect());
    const density = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    draw();
  }).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncAnimation();
  }).observe(hero);
  document.addEventListener('visibilitychange', syncAnimation);
  reducedMotion.addEventListener('change', syncAnimation);
  canvas.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    dragStart = { x: event.clientX, angle };
    canvas.classList.add('is-drag');
  });
  canvas.addEventListener('pointermove', (event) => {
    if (dragStart === null || !event.isPrimary) return;
    angle = dragStart.angle + (event.clientX - dragStart.x) * 0.012;
    draw();
  });
  canvas.addEventListener('lostpointercapture', () => {
    dragStart = null;
    canvas.classList.remove('is-drag');
  });
  return (step) => {
    selected = step;
    draw();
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
      setFigure(step);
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
