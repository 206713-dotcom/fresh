// Films for IGCSE Computer Science lessons. They are drawn live by chemistry's film engine (../chemistry/js/films.js)
// with the Computer Science films added on top (./films-cs.js), so nothing is copied. The players load only when a
// lesson that has a film is opened. This map matches window.CS_FILMS in films-cs.js.
const CS = {
  '1.1': ['cs-binary', 'cs-hex'], '2.1': ['cs-packets'], '2.2': ['cs-parity'], '2.3': ['cs-encrypt'], '3.1': ['cs-fde'], '4.1': ['cs-interrupts'],
  '5.1': ['cs-dns'], '6.1': ['cs-control'], '7.3': ['cs-bubble'], '8.1b': ['cs-loops'], '9.3': ['cs-sql'], '10.1': ['cs-gates'],
};

export const hasMedia = id => !!CS[id];
export function mediaFor(id) {
  const out = (CS[id] || []).map(n => `<div class="film-slot" data-csfilm="${n}"></div>`);
  return out.length ? `<section class="watch" aria-label="Watch"><h3 class="watch-h">Watch</h3>${out.join('')}</section>` : '';
}

const loaded = {};
const load = src => (loaded[src] = loaded[src] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); }));
let cleanups = [];
export function mountMedia(root) {
  cleanups.forEach(f => { try { f(); } catch { /* already gone */ } }); cleanups = [];
  const slots = [...root.querySelectorAll('[data-csfilm]')];
  if (!slots.length) return;
  load('../chemistry/js/films.js?v=cs1').then(() => load('./films-cs.js?v=1')).then(() => {
    slots.forEach(el => { if (el.isConnected && window.Films) cleanups.push(window.Films.mount(el, el.dataset.csfilm)); });
  }).catch(() => slots.forEach(el => el.remove()));
}
