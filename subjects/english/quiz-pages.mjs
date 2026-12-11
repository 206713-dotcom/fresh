const activePager = new WeakMap();

export function mountQuizPages(form, fields, firstQuestion = 1, randomIndex) {
  activePager.get(form)?.abort();
  if (!fields.length) return;
  const pager = new AbortController();
  activePager.set(form, pager);
  const {signal} = pager;
  const submit = form.querySelector('button[type="submit"]');
  const controls = document.createElement('div');
  controls.className = 'actions quiz-page-controls';
  const previous = document.createElement('button');
  previous.type = 'button';
  previous.textContent = 'Previous question';
  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = 'Next question';
  const progress = document.createElement('p');
  progress.setAttribute('role', 'status');
  controls.append(previous, next);
  if (randomIndex && fields.length > 1) {
    const random = document.createElement('button');
    random.type = 'button';
    random.textContent = 'Random question';
    random.addEventListener('click', () => show(randomIndex(fields.length, current), true), {signal});
    controls.append(random);
  }
  controls.append(progress);
  fields.at(-1).after(controls);
  signal.addEventListener('abort', () => controls.remove(), {once:true});

  const legends = fields.map(field => field.querySelector('legend'));
  const radios = fields.map(field => [...field.querySelectorAll('input[type="radio"]')]);
  for (const legend of legends) legend.tabIndex = -1;
  let current = 0;

  function updateProgress() {
    const answered = radios.filter(options => options.some(option => option.checked)).length;
    submit.disabled = answered !== fields.length;
    progress.textContent = 'Question ' + (firstQuestion + current) + ' · ' + answered + ' of ' + fields.length + ' answered';
  }

  function show(index, focus = false) {
    current = index;
    fields.forEach((field, position) => { field.hidden = position !== current; });
    previous.disabled = current === 0;
    next.disabled = current === fields.length - 1;
    updateProgress();
    if (focus) legends[current].focus();
  }

  previous.addEventListener('click', () => show(current - 1, true), {signal});
  next.addEventListener('click', () => show(current + 1, true), {signal});
  form.addEventListener('change', updateProgress, {signal});
  form.addEventListener('reset', () => {
    for (const options of radios) for (const option of options) option.checked = option.defaultChecked;
    show(0);
  }, {signal});
  form.addEventListener('submit', event => {
    const unanswered = radios.findIndex(options => !options.some(option => option.checked));
    if (unanswered < 0) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    show(unanswered, true);
  }, {signal, capture:true});

  show(0);
}
