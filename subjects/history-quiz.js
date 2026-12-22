/* The MCQs page (#history-quiz): choose a topic, answer one question at a time, read why, go on, then a result that says
   which lessons to go back to.
     #history-quiz                        the topics to choose from
     #history-quiz/<topic>                that topic, a set of about ten at a time (`quizSets` keeps which set is next)
     #history-quiz/<topic>/section-<n>    one lesson of it
     #history-quiz/missed, /mix           questions missed before; a set across the student's course
   Every answer counts at once in `quizStats` and `quizMistakes`, as in Check yourself at the end of a lesson.
   A row is [topic, question, choices, right choice, why, section]. */
const SET = 10;

// The longer questions are built from the notes with set openings: show the opening, then what it asks about, on its own.
export function readPrompt(question) {
  let m;
  if ((m = question.match(/^(Which (?:named detail|revision question)[^?]*\?) Evidence from the notes: (.+)$/))) return [m[1], [m[2]]];
  if ((m = question.match(/^(Answer both questions in order\.) (1\. .+?) {2}(2\. .+)$/))) return [m[1], [m[2], m[3]]];
  if ((m = question.match(/^(A classmate matched this question to “.+?”\. What is the correction\?) (.+)$/))) return [m[1], [m[2]]];
  if ((m = question.match(/^(Which explanation supports the answer “.+?”\?) (.+)$/))) return [m[1], [m[2]]];
  if (/^Check these notes on /.test(question)) return ['Which question and answer match?', []];
  return [question, []];
}

function shuffle(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// even sets of ten or fewer, so the last one is never one question on its own
function inSets(rows) {
  const count = Math.ceil(rows.length / SET);
  return Array.from({ length: count }, (_, i) => rows.slice(Math.round(i * rows.length / count), Math.round((i + 1) * rows.length / count)));
}

export function mountQuiz({ state, main, extra, topicTitles, topicGroups, courseTopics, studyTopics, tools, record, save, recallKey }) {
  const { element, link, action, toolLinks, exhibit, framed, hang } = tools;
  const view = document.getElementById('history-quiz');
  const title = document.getElementById('history-quiz-title').querySelector('span');
  const pageTitle = title.textContent;
  const lede = document.getElementById('history-quiz-lede');
  const crumbs = document.getElementById('history-quiz-crumbs');
  const output = document.getElementById('history-quiz-list');
  const savedSets = state.quizSets ??= {};
  const everything = [...main, ...extra];
  const sectionTitle = (row) => studyTopics[row[0]][row[5]]?.title;

  // first the short questions, then the longer ones, a different fact each time rather than one fact six ways
  function setsFor(topic, section) {
    const mine = (row) => row[0] === topic && (section === 'all' || row[5] === Number(section));
    const more = extra.filter((row) => row[0] === topic).map((row, i) => [i % 6, row]).filter(([, row]) => mine(row))
      .sort((a, b) => a[0] - b[0]).map(([, row]) => row);
    const short = inSets(main.filter(mine));
    return { sets: [...short, ...inSets(more)], short: short.length };
  }

  function missedRows() {
    return Object.entries(state.quizMistakes).map(([key, { chosen } = {}]) => {
      const rows = everything.filter((row) => recallKey(row[0], row[1]) === key);
      return rows.find((row) => row[2].includes(chosen)) || rows[0];   // a few longer questions share their wording
    }).filter(Boolean);
  }

  // the choices move round one place, so a second go is not answered from memory of where the answer was
  const turned = ([id, question, choices, right, ...rest]) =>
    [id, question, [...choices.slice(1), choices[0]], (right + choices.length - 1) % choices.length, ...rest];

  function mixedSet() {
    const topics = courseTopics().map(([id]) => {
      const { attempted = 0, correct = 0 } = state.quizStats[id] || {};
      return [id, attempted ? (attempted - correct) / attempted : 1];
    });
    const weakest = shuffle(topics).sort((a, b) => b[1] - a[1]).slice(0, SET).map(([id]) => id);
    const missed = missedRows();
    const used = new Set();
    const picks = [];
    for (let i = 0; picks.length < SET && i < SET * 3; i++) {
      const id = weakest[i % weakest.length];
      const free = (rows) => rows.filter((row) => row[0] === id && !used.has(row[1]));
      const pool = [free(missed), free(main)].find((rows) => rows.length);
      if (!pool) continue;
      const row = pool[Math.floor(Math.random() * pool.length)];
      used.add(row[1]);
      picks.push(row);
    }
    return shuffle(picks);
  }

  // the topic's room: its picture on the wall, and the wall's colour
  const wallOf = (topic) => topicGroups.find(([, , topics]) => topics.some(([id]) => id === topic))?.[0] || '';

  function head(text, trail, topic) {
    hang(view.querySelector('.hall'), topic || 'quiz', topic ? wallOf(topic) : '');
    title.textContent = text;
    lede.hidden = Boolean(trail);
    crumbs.hidden = !trail;
    view.classList.toggle('is-running', Boolean(trail));
    if (trail) crumbs.replaceChildren(link('MCQs', '#history-quiz'), element('span', '›'), element('span', trail));
  }

  function topicRow([id, name]) {
    const { attempted = 0, correct = 0 } = state.quizStats[id] || {};
    const row = link('', '#history-quiz/' + id, 'history-quiz-topic');
    const go = element('span', '→', 'history-quiz-go');
    go.setAttribute('aria-hidden', 'true');
    const picture = element('span', '', 'history-quiz-picture');
    picture.innerHTML = exhibit(id);
    row.append(picture, element('strong', name), element('small', attempted ? attempted + ' answered · ' + Math.round(100 * correct / attempted) + '% right' : 'Not tried yet'), go);
    const item = element('li');
    item.append(row);
    return item;
  }

  function choose() {
    head(pageTitle);
    const start = element('div', '', 'history-quiz-start');
    const run = state.quizRun;
    if (run && topicTitles[run.topic]) {
      start.append(link('Carry on: ' + topicTitles[run.topic] + ' →', '#history-quiz/' + run.topic + (run.section === 'all' ? '' : '/section-' + (Number(run.section) + 1)), 'history-action'));
    }
    start.append(link('Ten questions across my course', '#history-quiz/mix', start.childElementCount ? 'gallery-button' : 'history-action'));
    const missed = missedRows().length;
    if (missed) start.append(link('Go over ' + (missed === 1 ? '1 question' : missed + ' questions') + ' I missed', '#history-quiz/missed', 'gallery-button'));
    const mine = new Set(courseTopics().map(([id]) => id));
    const groups = topicGroups.map(([key, name, topics]) => [key, name, topics.filter(([id]) => mine.has(id))]).filter(([, , topics]) => topics.length);
    const list = (key, name, topics) => {
      const section = element('section', '', 'history-topic-group history-quiz-group');
      section.dataset.group = key;
      const rows = element('ul', '', 'history-quiz-topics');
      rows.append(...topics.map(topicRow));
      section.append(element('h3', name), rows);
      return section;
    };
    const nodes = [start, ...groups.map((group) => list(...group))];
    const others = topicGroups.flatMap(([, , topics]) => topics).filter(([id]) => !mine.has(id));
    if (others.length) {
      const rest = element('details', '', 'history-quiz-others');
      rest.append(element('summary', 'Topics outside my course (' + others.length + ')'), list('', 'Other topics', others));
      nodes.push(rest);
    }
    output.replaceChildren(...nodes);
  }

  function openTopic(topic, section) {
    state.quizTopic = topic;
    const place = topic + '/' + section;
    const { sets, short } = setsFor(topic, section);
    const at = Math.min(savedSets[place] ?? 0, sets.length - 1);
    const name = section === 'all' ? topicTitles[topic] : studyTopics[topic][section].title;
    head(name, section === 'all' ? topicTitles[topic] : topicTitles[topic] + ', lesson ' + (Number(section) + 1), topic);
    const kept = state.quizRun;
    const resume = kept?.topic === topic && kept.section === section && kept.set === at ? kept.chosen : [];
    const bar = element('details', '', 'history-quiz-change');
    const lessons = element('label', 'Lesson', 'history-writing');
    const lessonSelect = element('select');
    lessonSelect.append(new Option('All lessons', 'all'), ...studyTopics[topic].map((s, i) => new Option((i + 1) + '. ' + s.title, String(i))));
    lessonSelect.value = section;
    lessonSelect.addEventListener('change', () => {
      location.hash = '#history-quiz/' + topic + (lessonSelect.value === 'all' ? '' : '/section-' + (Number(lessonSelect.value) + 1));
    });
    lessons.append(lessonSelect);
    const sset = element('label', 'Question set', 'history-writing');
    const setSelect = element('select');
    const group = (label, from, to) => {
      if (from === to) return;
      const box = element('optgroup');
      box.label = label;
      for (let i = from; i < to; i++) box.append(new Option('Set ' + (i + 1) + ' of ' + sets.length + ' (' + sets[i].length + ' questions)', String(i)));
      setSelect.append(box);
    };
    group('Short questions', 0, short);
    group('Longer: evidence and matching', short, sets.length);
    setSelect.value = String(at);
    setSelect.addEventListener('change', () => goToSet(Number(setSelect.value)));
    sset.append(setSelect);
    bar.append(element('summary', (section === 'all' ? 'All lessons' : 'Lesson ' + (Number(section) + 1)) + ' · set ' + (at + 1) + ' of ' + sets.length), lessons, sset);
    function goToSet(index) {
      savedSets[place] = index;
      delete state.quizRun;
      save();
      openTopic(topic, section);
      window.scrollTo(0, 0);
    }
    save();
    run(sets[at], {
      bar, resume,
      keep: (chosen) => { state.quizRun = { topic, section, set: at, chosen }; },
      finished: () => { savedSets[place] = (at + 1) % sets.length; delete state.quizRun; },
      next: ['Next set', () => goToSet((at + 1) % sets.length)],
      topic
    });
  }

  function openMissed() {
    const rows = missedRows();
    head('Questions I missed', 'Missed questions');
    if (!rows.length) {
      const empty = element('div', '', 'history-card history-quiz-card');
      empty.append(element('p', 'No missed questions to go over. Any you get wrong are kept here until you get them right.'), link('Choose a topic', '#history-quiz', 'history-action'));
      output.replaceChildren(empty);
      return;
    }
    run(rows.slice(0, SET).map(turned), { next: () => { const left = missedRows().length; return left ? ['Go over ' + Math.min(left, SET) + ' missed', openMissed] : null; } });
  }

  function openMix() {
    head('Across my course', 'Across my course');
    run(mixedSet(), { next: ['Ten more', openMix] });
  }

  // One run through some questions, one card at a time.
  function run(rows, { bar, resume = [], keep, finished, next, topic }) {
    const chosen = resume.slice(0, rows.length - 1);
    const top = element('div', '', 'history-quiz-top');
    const position = element('p', '', 'history-quiz-position');
    const track = element('span', '', 'history-topics-track');
    const fill = element('i');
    track.append(fill);
    top.append(position, track);
    const holder = element('div');
    output.replaceChildren(...(bar ? [bar] : []), top, holder);
    ask(chosen.length);

    function ask(index, focus = false) {
      const [id, question, choices, right, why] = rows[index];
      position.textContent = 'Question ' + (index + 1) + ' of ' + rows.length;
      fill.style.width = 100 * index / rows.length + '%';
      const card = element('section', '', 'history-card history-quiz-card');
      const [stem, about] = readPrompt(question);
      const heading = element('h3', stem);
      heading.tabIndex = -1;
      if (!topic) card.append(element('p', topicTitles[id], 'history-study-label'));
      card.append(heading, ...about.map((text) => element('p', text, 'history-quiz-about')));
      const options = element('div', '', 'history-check-options');
      const after = element('div', '', 'history-quiz-after');
      const verdict = element('p', '', 'history-check-why');
      verdict.setAttribute('role', 'status');
      choices.forEach((choice, c) => {
        const button = element('button', choice.replace(/ {2}(?=2\. )/, '\n'));
        button.type = 'button';
        button.addEventListener('click', () => {
          const ok = c === right;
          for (const other of options.children) other.disabled = true;
          button.classList.add(ok ? 'is-right' : 'is-wrong');
          options.children[right].classList.add('is-right');
          chosen.push(c);
          fill.style.width = 100 * (index + 1) / rows.length + '%';
          record(rows[index], ok, choice);
          keep?.(chosen);
          const last = index + 1 === rows.length;
          if (last) finished?.();
          save();
          verdict.append(element('b', ok ? 'Right. ' : 'Not quite. '), why);
          const on = action(last ? 'See my result' : 'Next question', () => (last ? result() : ask(index + 1, true)));
          after.append(on);
          on.focus({ preventScroll: true });
          after.scrollIntoView({ block: 'nearest' });
        });
        options.append(button);
      });
      card.append(options, verdict, after);
      holder.replaceChildren(card);
      if (focus) {
        heading.focus({ preventScroll: true });
        if (top.getBoundingClientRect().top < top.offsetHeight + 60) top.scrollIntoView({ block: 'start' });
      }
    }

    function result() {
      const missed = rows.filter((row, i) => chosen[i] !== row[3]);
      const right = rows.length - missed.length;
      top.hidden = true;
      if (bar) bar.hidden = true;
      const card = element('section', '', 'history-card history-quiz-card history-quiz-result');
      const heading = element('h3', right + ' of ' + rows.length + ' right');
      heading.tabIndex = -1;
      const share = right / rows.length;
      const band = element('div', '', 'hall history-quiz-score');
      band.dataset.wall = topic ? wallOf(topic) : '';
      const marks = element('ol', '', 'history-quiz-marks');   // one mark for each question, in order
      marks.setAttribute('aria-hidden', 'true');
      rows.forEach((row, i) => marks.append(element('li', chosen[i] === row[3] ? '✓' : '✗', chosen[i] === row[3] ? 'is-right' : 'is-wrong')));
      const words = element('div', '', 'hall-words');
      words.append(heading, marks);
      band.append(words, framed(topic || missed[0]?.[0] || 'quiz', 'hall-picture'));
      card.append(band, element('p', !missed.length ? 'Every one right. Go on to the next set, or to a topic you know less well.'
        : share >= .7 ? 'A good score. Look at what you missed, then go on.'
          : 'Read the lessons below again, then try the ones you missed.'));
      if (missed.length) {
        card.append(element('h4', 'Go back to'));
        const places = new Map();
        for (const row of missed) {
          const place = Number.isInteger(row[5]) ? row[0] + '/section-' + (row[5] + 1) : row[0];
          if (!places.has(place)) places.set(place, []);
          places.get(place).push(row);
        }
        const list = element('ul', '', 'history-quiz-back');
        for (const [place, group] of places) {
          const item = element('li');
          const name = sectionTitle(group[0]);
          item.append(link(name ? name + ' →' : topicTitles[group[0][0]] + ' notes →', '#history-topic-' + place));
          if (!topic && name) item.append(element('small', topicTitles[group[0][0]]));
          for (const row of group) {
            const [stem, about] = readPrompt(row[1]);
            const line = element('p', about.length ? stem + ' ' + about.join(' ') : stem);
            line.append(element('b', row[2][row[3]]));
            item.append(line);
          }
          list.append(item);
        }
        card.append(list);
      }
      const buttons = element('div', '', 'history-section-links');
      const onward = typeof next === 'function' ? next() : next;
      if (missed.length && typeof next !== 'function') {
        buttons.append(action('Try the ' + (missed.length === 1 ? 'one' : missed.length) + ' I missed', () => {
          run(missed.map(turned), { next, topic });
          window.scrollTo(0, 0);
        }));
      }
      if (onward) {
        const go = action(onward[0], () => { onward[1](); window.scrollTo(0, 0); });
        if (buttons.childElementCount) go.className = 'gallery-button';
        buttons.append(go);
      }
      buttons.append(link('Choose a topic', '#history-quiz', buttons.childElementCount ? 'gallery-button' : 'history-action'));
      card.append(buttons);
      holder.replaceChildren(card);
      if (topic) holder.append(toolLinks(topic, 'quiz'));
      window.scrollTo(0, 0);
      heading.focus({ preventScroll: true });
    }
  }

  return function open(detail, part = '') {
    if (Object.hasOwn(topicTitles, detail || '')) {
      const n = Number(part.replace('section-', '')) - 1;
      openTopic(detail, studyTopics[detail][n] ? String(n) : 'all');
    } else if (detail === 'missed') openMissed();
    else if (detail === 'mix') openMix();
    else choose();
  };
}
