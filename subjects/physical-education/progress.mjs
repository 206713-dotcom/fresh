const prefix = 'fresh:pe:';
const memory = new Map();

export function read(key, fallback) {
  if (memory.has(key)) return memory.get(key);
  try {
    return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export function write(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function downloadBackup(filename, value) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const integer = value => Number.isSafeInteger(value) && value >= 0;
const text = value => typeof value === 'string';
const unit = value => integer(value) && value < 12;
const numberArray = value => Array.isArray(value) && value.every(integer);
const record = (value, check) => object(value) && Object.values(value).every(check);
const attempt = value => value === null || (object(value) && record(value.answers, text) &&
  record(value.marks, numberArray) && typeof value.finished === 'boolean' &&
  (value.deadline === null || integer(value.deadline)) &&
  (value.finishedAt === undefined || integer(value.finishedAt)) &&
  (value.feedback === undefined || record(value.feedback, text)));
const schemas = {
  'resume': value => text(value) && /^(?:learn\.html#lesson-(?:[1-9]|1[0-2])|written\.html#written-[\w-]+)$/.test(value),
  'lesson-progress': value => record(value, item => typeof item === 'boolean'),
  'objectives': value => record(value, item => typeof item === 'boolean'),
  'recall-review': value => record(value, integer),
  'quiz-mistakes': value => record(value, item => object(item) && unit(item.unit) && text(item.id) && text(item.family)),
  'quiz-stats': value => record(value, item => object(item) && integer(item.attempted) && integer(item.correct)),
  'written-drafts': value => record(value, item => object(item) && text(item.text) && integer(item.updated)),
  'written-versions': value => record(value, text),
  'written-assessments': value => record(value, numberArray),
  'coursework-plan:v1': value => record(value, item => text(item) || typeof item === 'boolean'),
  'coursework-trials': value => record(value, items => Array.isArray(items) && items.every(item => object(item) && text(item.date) && text(item.result) && text(item.conditions))),
  'diagnostic': value => object(value) && integer(value.taken) && Array.isArray(value.misses) &&
    value.misses.every(item => Array.isArray(item) && unit(item[0]) && text(item[1])),
  'mock-selected': value => ['full', 'transfer', 'quick', 'mixed'].includes(value),
  'paper1:full': attempt,
  'paper1:transfer': attempt,
  'paper1:quick': attempt,
  'paper1:mixed': attempt,
  'paper1-history': value => record(value, items => Array.isArray(items) &&
    items.every(item => object(item) && integer(item.date) && integer(item.score)))
};

export function exportStudy() {
  const values = {};
  for (const [key, check] of Object.entries(schemas)) {
    const value = read(key, undefined);
    if (check(value)) values[key] = value;
  }
  // The lessons page predates the consolidated progress record.
  const completed = { ...values['lesson-progress'] };
  for (let number = 1; number <= 12; number++) {
    try {
      const value = localStorage.getItem(prefix + 'reviewed:lesson-' + number);
      if (value !== null) completed['lesson-' + number] = value === 'true';
    } catch { break; }
  }
  if (Object.keys(completed).length) values['lesson-progress'] = completed;
  return { app: 'Fresh PE', version: 1, values };
}

export function restoreStudy(bundle) {
  if (bundle?.app !== 'Fresh PE' || bundle.version !== 1 || !object(bundle.values)) throw new Error('Choose a valid Fresh PE backup.');
  const changes = Object.entries(bundle.values);
  if (changes.some(([key, value]) => !Object.hasOwn(schemas, key) || !schemas[key](value))) throw new Error('Some records in this PE backup are invalid.');
  for (let number = 1; number <= 12; number++) {
    const id = 'lesson-' + number;
    if (Object.hasOwn(bundle.values['lesson-progress'] || {}, id)) changes.push(['reviewed:' + id, bundle.values['lesson-progress'][id]]);
  }
  const previous = [];
  try {
    for (const [key, value] of changes) {
      previous.push([key, localStorage.getItem(prefix + key)]);
      localStorage.setItem(prefix + key, JSON.stringify(value));
    }
    for (const [key, value] of changes) memory.set(key, value);
  } catch {
    for (const [key, value] of previous.reverse()) {
      try {
        if (value === null) localStorage.removeItem(prefix + key);
        else localStorage.setItem(prefix + key, value);
      } catch { break; }
    }
    throw new Error('Browser storage could not restore this backup. Keep the original file.');
  }
}
