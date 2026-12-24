let photoLoader;
export function loadAnswerPhoto() {
  photoLoader ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL('./economics/site/photo-answer.js?v=shared-history', import.meta.url);
    script.onload = () => window.HandwrittenAnswerPhoto ? resolve(window.HandwrittenAnswerPhoto) : reject(new Error('Photo tool unavailable'));
    script.onerror = () => { script.remove(); reject(new Error('Photo tool unavailable')); };
    document.head.append(script);
  }).catch(error => { photoLoader = undefined; throw error; });
  return photoLoader;
}

export const recallKey = (topic, prompt) => JSON.stringify([topic, prompt]);

export function nextReview(rating, previous = 0, now = Date.now()) {
  const day = 86400000;
  const interval = rating === 'Again' ? 0 : rating === 'Hard' ? Math.max(1, Math.floor(previous * 1.25)) : Math.max(3, previous * 2);
  return { interval, due: now + (interval ? interval * day : 10 * 60000) };
}

function download(url, filename) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
}

export function mountBackup(host, key, state, element, action) {
  const status = element('p');
  status.setAttribute('role', 'status');
  const input = element('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.hidden = true;
  input.addEventListener('change', async () => {
    const file = input.files[0];
    input.value = '';
    if (!file) return;
    try {
      if (file.size > 6 * 1024 * 1024) throw new Error('Backup exceeds the browser storage limit.');
      const { app, version, progress } = JSON.parse(await file.text());
      if (app !== key || version !== 1 || !progress || typeof progress !== 'object' || Array.isArray(progress) ||
          !progress.drafts || !progress.course || !progress.completed ||
          Object.values(progress.drafts).some(value => typeof value !== 'string') ||
          Object.values(progress.mockRuns || {}).some(run => !Array.isArray(run?.selected)) ||
          (Array.isArray(progress.researchEntries) && progress.researchEntries.some(entry =>
            typeof entry?.source !== 'string' || Object.values(entry).some(value => typeof value !== 'string'))) ||
          Object.keys(state).some(name => Object.hasOwn(progress, name) &&
            (typeof progress[name] !== typeof state[name] || (typeof state[name] === 'object' &&
            (!progress[name] || Array.isArray(progress[name]) !== Array.isArray(state[name])))))) {
        throw new Error('Choose a valid Fresh History backup.');
      }
      if (!window.confirm('Replace your saved History work on this browser with this backup?')) return;
      localStorage.setItem(key, JSON.stringify(progress));
      location.reload();
    } catch (error) {
      status.textContent = error instanceof SyntaxError ? 'This file could not be read as a History backup.' : error.message;
    }
  });
  host.append(element('h3', 'Back up your study work'),
    action('Export History backup', () => {
      const url = URL.createObjectURL(new Blob([JSON.stringify({ app: key, version: 1, progress: state }, null, 2)], { type: 'application/json' }));
      download(url, 'fresh-history-backup.json');
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }),
    action('Restore History backup', () => input.click()), input, status);
}

export function mountResearchLog(host, state, { element, action, save }) {
  const form = element('form', '', 'history-research-form');
  const fields = [
    ['source', 'Source title and author'], ['reference', 'URL, archive, or page number'],
    ['quotation', 'Quotation or observation'], ['argument', 'How it supports or challenges your argument']
  ];
  for (const [name, title] of fields) {
    const label = element('label', title);
    const input = element(name === 'source' || name === 'reference' ? 'input' : 'textarea');
    input.name = name;
    input.required = name === 'source';
    input.maxLength = 4000;
    label.append(input);
    form.append(label);
  }
  const add = element('button', 'Add source', 'history-action');
  add.type = 'submit';
  const list = element('ol', '', 'history-research-list');
  const status = element('p');
  status.setAttribute('role', 'status');
  form.append(add);
  host.append(element('h3', 'Source entries'), form, list, status, action('Print research log', () => window.print()));
  function render() {
    list.replaceChildren(...state.researchEntries.map((entry, index) => {
      const item = element('li');
      const details = element('dl');
      for (const [key, title] of fields) {
        if (entry[key]) details.append(element('dt', title), element('dd', entry[key]));
      }
      item.append(details, action('Remove source', () => {
        if (!window.confirm('Remove this saved research source?')) return;
        state.researchEntries.splice(index, 1);
        save();
        render();
        add.focus();
        status.textContent = 'Source removed.';
      }));
      return item;
    }));
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const entry = Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, value.trim()]));
    if (!entry.source) return;
    state.researchEntries.push(entry);
    save();
    form.reset();
    render();
    status.textContent = 'Source added.';
  });
  render();
}
