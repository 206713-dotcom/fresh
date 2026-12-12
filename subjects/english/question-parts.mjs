// The prompt container travels with the answer when the reader is expanded.
export function renderQuestionPrompt(container, prompt = '') {
  const parts = prompt.match(/\([a-f]\)\s+.*?(?=\s+\([a-f]\)\s+|$)/gs);
  container.classList.toggle('multipart-prompt', (parts?.length ?? 0) > 1);
  if (!parts || parts.length < 2 || !prompt.startsWith(parts[0])) {
    container.textContent = prompt;
    return;
  }

  const tools = document.createElement('div');
  tools.className = 'question-part-tools';
  const picker = document.createElement('select');
  picker.setAttribute('aria-label', 'Question part');
  picker.append(...parts.map((part, index) => new Option('Part ' + part[1].toUpperCase(), index)));
  const previous = document.createElement('button');
  previous.type = 'button';
  previous.textContent = 'Previous part';
  const next = document.createElement('button');
  next.type = 'button';
  next.textContent = 'Next part';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  const list = document.createElement('div');
  list.id = container.id + '-parts';
  list.setAttribute('aria-live', 'polite');
  toggle.setAttribute('aria-controls', list.id);
  const paragraphs = parts.map(part => {
    const item = document.createElement('p');
    item.textContent = part.trim();
    return item;
  });
  tools.append(picker, previous, next, toggle);
  list.append(...paragraphs);
  container.replaceChildren(tools, list);

  function update() {
    const index = Number(picker.value);
    const showAll = container.dataset.showAllParts === 'true';
    toggle.textContent = showAll ? 'Show one part at a time' : 'Show all parts';
    toggle.setAttribute('aria-expanded', String(showAll));
    picker.hidden = previous.hidden = next.hidden = showAll;
    previous.disabled = index === 0;
    next.disabled = index === parts.length - 1;
    paragraphs.forEach((item, position) => { item.hidden = !showAll && position !== index; });
  }

  picker.onchange = update;
  previous.onclick = () => { picker.selectedIndex--; update(); };
  next.onclick = () => { picker.selectedIndex++; update(); };
  toggle.onclick = () => {
    container.dataset.showAllParts = String(container.dataset.showAllParts !== 'true');
    update();
  };
  update();
}
