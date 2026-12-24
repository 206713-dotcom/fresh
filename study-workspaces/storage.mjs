export const subjects = ['pe', 'history', 'language', 'literature'];
export const key = (subject, item) => 'fresh-workspace:' + subject + ':' + item;
const session = new Map();
export function get(name, fallback) {
  if (session.has(name)) return session.get(name);
  try {
    const raw = localStorage.getItem(name);
    if (raw !== null) return JSON.parse(raw);
  } catch {}
  return fallback;
}
export function write(name, value) {
  session.set(name, value);
  try {
    localStorage.setItem(name, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
export function backupSubject(name) {
  if (name.startsWith('fresh:pe:')) return 'pe';
  if (name === 'fresh.history.0470.v1') return 'history';
  if (name.startsWith('fresh-english-0500:')) return 'language';
  if (['english-study-desk-v1','english-study-desk-timed-drafts'].includes(name) || name.startsWith('fresh-literature-poem:')) return 'literature';
  const [, subject] = /^fresh-workspace:(pe|history|language|literature|shared):/.exec(name) || [];
  return subject || null;
}
export function collect(selected) {
  const records = {};
  for (let i = 0; i < localStorage.length; i++) {
    const name = localStorage.key(i);
    if (selected.includes(backupSubject(name))) records[name] = localStorage.getItem(name);
  }
  for (const [name, value] of session) {
    if (selected.includes(backupSubject(name))) records[name] = JSON.stringify(value);
  }
  return { app:'Fresh Study', version:1, records };
}
const object = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
function validate(name, value) {
  if (!backupSubject(name) || typeof value !== 'string') throw new Error('The backup contains unsupported records.');
  if (name.startsWith('fresh-literature-poem:')) return;
  let parsed;
  try { parsed = JSON.parse(value); }
  catch {
    if (name.startsWith('fresh-english-0500:')) return;
    throw new Error('The backup has an unreadable record.');
  }
  if (name === 'english-study-desk-v1' && (!object(parsed) || !Array.isArray(parsed.lessons))) throw new Error('The Literature progress record is incomplete.');
  if (name === 'fresh.history.0470.v1' && (!object(parsed) || !object(parsed.drafts) || !object(parsed.course))) throw new Error('The History progress record is incomplete.');
  if (/^fresh-workspace:(pe|history|language|literature):task:/.test(name) &&
      (!object(parsed) || !Array.isArray(parsed.evidence) || !Array.isArray(parsed.versions) || typeof parsed.draft !== 'string')) throw new Error('The workspace draft record is incomplete.');
}
export function restore(data, selected) {
  if (data?.app !== 'Fresh Study' || data.version !== 1 || !object(data.records)) throw new Error('Choose a Fresh Study backup.');
  const entries = Object.entries(data.records);
  if (entries.length > 1500) throw new Error('The backup contains too many records.');
  entries.forEach(([name, value]) => validate(name, value));
  const changes = entries.filter(([name]) => selected.includes(backupSubject(name)));
  const before = changes.map(([name]) => [name, localStorage.getItem(name)]);
  let written = 0;
  try {
    for (const [name, value] of changes) {
      localStorage.setItem(name, value);
      written++;
    }
  } catch {
    for (const [name, value] of before.slice(0,written).reverse()) {
      if (value === null) localStorage.removeItem(name);
      else localStorage.setItem(name, value);
    }
    throw new Error('Storage could not restore these records. Keep the backup file.');
  }
  for (const [name] of changes) session.delete(name);
  return written;
}
export function download(name, text, mime='text/plain') {
  const url = URL.createObjectURL(new Blob([text], {type:mime}));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
