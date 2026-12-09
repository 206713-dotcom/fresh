import { SCENARIOS, LESSONS } from './technique-data.mjs';
import { figure, PARTS, W, H } from './technique-figure.mjs';
import { read, write } from './progress.mjs';

const byId = id => document.getElementById(id);
const svg = byId('tq-svg'), step = byId('tq-step'), choices = byId('tq-choices'), feedback = byId('tq-feedback');
const result = byId('tq-result'), streakText = byId('tq-streak');
const shuffle = list => list.map(item => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map(pair => pair[1]);
let scene, stage, mistakes, current = -1;

function showStreak() {
  const { streak = 0, best = 0 } = read('technique', {});
  streakText.textContent = `Streak ${streak} · Best ${best}`;
}
function mark(root, part) {
  for (const node of root.querySelectorAll(`[data-part="${part}"]`)) node.classList.add('pe-tq-hit');
}
function button(text, onPick) {
  const node = document.createElement('button');
  node.type = 'button';
  node.className = 'pe-button pe-secondary';
  node.textContent = text;
  node.addEventListener('click', () => onPick(node));
  return node;
}

// stage 0: find the part, 1: what is wrong, 2: how to fix it
function ask() {
  feedback.textContent = '';
  const options = stage === 0 ? PARTS : shuffle(stage === 1 ? scene.fault : scene.fix).map(text => [text, text]);
  const answer = stage === 0 ? scene.part : (stage === 1 ? scene.fault : scene.fix)[0];
  step.textContent = ['Step 1 of 3 · Tap the body part that is wrong.', 'Step 2 of 3 · What is wrong?', 'Step 3 of 3 · How should they fix it?'][stage];
  choices.replaceChildren(...options.map(([value, text]) => button(text, node => pick(value === answer, node))));
}
function pick(correct, node) {
  if (!correct) {
    mistakes++;
    node.disabled = true;
    feedback.textContent = 'Not quite. Look at the performer again.';
    return;
  }
  if (stage === 0) mark(svg, scene.part);
  if (++stage < 3) return ask();
  finish();
}
svg.addEventListener('click', event => {
  const part = event.target.closest('[data-part]')?.dataset.part;
  if (stage !== 0 || !part) return;
  const node = [...choices.children].find(item => item.textContent === PARTS.find(([key]) => key === part)[1]);
  if (!node.disabled) pick(part === scene.part, node);
});

function panel(title, pose, text) {
  const box = document.createElement('figure');
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}">${figure(pose, scene.props)}</svg>`;
  mark(box, scene.part);
  const caption = document.createElement('figcaption');
  caption.innerHTML = '<strong></strong> ';
  caption.firstChild.textContent = title;
  caption.append(text);
  box.append(caption);
  return box;
}
function finish() {
  const saved = read('technique', {});
  const streak = mistakes ? 0 : (saved.streak || 0) + 1;
  write('technique', { streak, best: Math.max(streak, saved.best || 0) });
  showStreak();
  step.textContent = mistakes ? `Done, with ${mistakes} wrong ${mistakes === 1 ? 'try' : 'tries'}. Streak reset.` : 'Correct first time. Streak +1.';
  choices.replaceChildren();
  const pair = document.createElement('div');
  pair.className = 'pe-tq-pair';
  pair.append(panel('Faulty:', scene.wrong, scene.fault[0]), panel('Correct:', scene.right, scene.fix[0]));
  const why = document.createElement('p');
  why.textContent = scene.why;
  const theory = document.createElement('p');
  theory.append('Theory link: ');
  const link = document.createElement('a');
  link.href = 'learn.html#lesson-' + scene.lesson;
  link.textContent = LESSONS[scene.lesson];
  theory.append(link);
  result.replaceChildren(pair, why, theory);
  result.hidden = false;
  result.focus();
}

function next() {
  let index;
  do index = Math.floor(Math.random() * SCENARIOS.length); while (index === current);
  current = index;
  scene = SCENARIOS[index];
  stage = 0;
  mistakes = 0;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `<title id="tq-svg-title">Performer with a technique fault</title>` + figure(scene.wrong, scene.props);
  byId('tq-activity').textContent = `${scene.activity} · ${scene.skill} · ${scene.phase}`;
  result.hidden = true;
  ask();
}
byId('tq-next').addEventListener('click', next);
showStreak();
next();
