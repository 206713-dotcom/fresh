// Films and videos for Coordinated Science lessons, borrowed from Fresh's separate-science sites so nothing is copied:
// chemistry's narrated films (../chemistry/js/films.js), biology's topic films (../biology/site/bfilms.js) and
// physics' short "See it" clips (../physics/svideos). The players load only when a student opens the strip.
const CHEM = {
  'C1.1': ['states'], 'C1.2': ['diffusion'], 'C2.2': ['atom'], 'C2.3': ['isotopes'], 'C2.4': ['ionic'], 'C2.5': ['covalent'], 'C2.6': ['giant'], 'C2.7': ['metallic'],
  'C3.3': ['mole'], 'C4.1': ['electrolysis'], 'C4.2': ['cell'], 'C5.1': ['energy'], 'C6.2': ['rate', 'catalyst'], 'C6.3': ['redox'], 'C7.1': ['acids', 'neutral'], 'C8.2': ['group1'],
  'C9.4': ['displace'], 'C11.3': ['fractional'], 'C11.7': ['polymer'], 'C12.2': ['titration'], 'C12.3': ['chroma'],
};
// biology's films cover a whole topic, so each shows on the topic's first lesson
const BIO = {
  'B1.1': 't01', 'B2.1': 't02', 'B3.1': 't03', 'B4.1': 't04', 'B5.1': 't05', 'B6.1': 't06', 'B7.1': 't07', 'B8.1': 't08', 'B9.1': 't09', 'B10.1': 't10',
  'B11.1': 't11', 'B12.1': 't12', 'B13.1': 't14', 'B14.1': 't15', 'B15.1': 't16', 'B16.1': 't17', 'B17.1': 't18', 'B18.1': 't19', 'B19.1': 't20',
};
const PHYS = {
  'P1.1': [['gcse-measurement', 'Measuring length, volume and time']], 'P1.3': [['gcse-mass-weight', 'Mass and weight']],
  'P1.5': [['gcse-forces', 'Forces and motion'], ['gcse-moments', 'Moments']], 'P1.6': [['gcse-work-power', 'Work and power'], ['gcse-resources', 'Energy resources']],
  'P1.7': [['gcse-pressure', 'Pressure']], 'P2.1': [['gcse-particles', 'The particle model']], 'P2.2': [['gcse-expansion', 'Thermal expansion']], 'P2.3': [['gcse-heat-transfer', 'Conduction, convection and radiation']],
  'P3.1': [['gcse-waves', 'Waves']], 'P3.2': [['gcse-reflection-refraction', 'Reflection and refraction'], ['gcse-lenses', 'Lenses']], 'P3.4': [['gcse-sound', 'Sound']],
  'P4.1': [['ks3-magnets', 'Magnets and fields'], ['gcse-electromagnets', 'Electromagnets']], 'P4.2': [['gcse-static', 'Static electricity'], ['gcse-current-pd', 'Current and potential difference'], ['gcse-power-cost', 'Power and the cost of electricity']],
  'P4.3': [['gcse-series-parallel', 'Series and parallel circuits']], 'P4.4': [['gcse-safety', 'Electrical safety']], 'P4.5': [['gcse-motor', 'The motor effect'], ['gcse-induction', 'Electromagnetic induction'], ['gcse-transformer', 'Transformers']],
  'P5.1': [['gcse-atom', 'Inside the atom']], 'P5.2': [['gcse-radiation', 'Alpha, beta and gamma']], 'P6.1': [['gcse-earth-moon', 'Earth and Moon'], ['gcse-solar-system', 'The Solar System']], 'P6.2': [['gcse-stars', 'The life of a star']],
};

export const hasMedia = id => !!(CHEM[id] || BIO[id] || PHYS[id]);
const PLAY = '<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></i>';
// one quiet strip for whatever a lesson has to watch. Nothing is loaded until it is opened.
export function filmStrip(id, label = '') {
  if (!hasMedia(id)) return '';
  const clips = PHYS[id] || [], n = (CHEM[id] || []).length + (BIO[id] ? 1 : 0) + clips.length;
  const small = BIO[id] ? 'The whole topic in a few minutes' : clips.length ? clips.map(c => c[1]).join(' · ') : 'With a voice and captions';
  return `<details class="film-strip" data-film="${id}"><summary>${PLAY}<span><b>${label || (BIO[id] ? 'Watch the topic film' : n > 1 ? `Watch ${n} short films` : 'Watch the film')}</b><small>${small}</small></span></summary><div class="watch"></div></details>`;
}
function slots(id) {
  return (CHEM[id] || []).map(n => `<div class="film-slot" data-cfilm="${n}"></div>`).join('') + (BIO[id] ? `<div class="film-slot" data-bfilm="${BIO[id]}"></div>` : '')
    + (PHYS[id] || []).map(([n, title]) => `<figure class="film vclip"><div class="film-head"><span class="film-tag">Video</span><h3>${title}</h3></div>
    <video src="../physics/svideos/${n}.mp4#t=1" controls preload="metadata" playsinline muted></video></figure>`).join('');
}

const loaded = {};
const load = src => (loaded[src] = loaded[src] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); }));
let cleanups = [];
const stop = () => { cleanups.forEach(f => { try { f(); } catch { /* already gone */ } }); cleanups = []; };
// closing the strip stops the film
export function mountMedia(root) {
  stop();
  root.querySelectorAll('[data-film]').forEach(d => d.addEventListener('toggle', () => { const box = d.querySelector('.watch'); if (d.open) { box.innerHTML = slots(d.dataset.film); play(box); } else { stop(); box.textContent = ''; } }));
}
function play(root) {
  const chem = [...root.querySelectorAll('[data-cfilm]')], bio = [...root.querySelectorAll('[data-bfilm]')];
  if (chem.length) {
    window.FILM_AUDIO_BASE = 'https://junyi-chai.github.io/fresh-media/subjects/chemistry/audio/films/';   /* MP3 narration lives in the fresh-media repo (keeps Fresh under the GitHub Pages 1 GB limit) */
    load('../chemistry/js/narration.js?v=1').then(() => load('../chemistry/js/films.js?v=cs2')).then(() => {
      chem.forEach(el => { if (el.isConnected && window.Films) cleanups.push(window.Films.mount(el, el.dataset.cfilm)); });
    }).catch(() => chem.forEach(el => el.remove()));
  }
  if (bio.length) {
    load('../biology/site/bfilms.js?v=bio-15').then(() => Promise.all(bio.map(el => fetch(`../biology/site/extra/${el.dataset.bfilm}.json?v=3`).then(r => r.json()).then(d => {
      if (el.isConnected && window.BioFilms && d.film) cleanups.push(window.BioFilms.mount(el, d.film)); else el.remove();
    }).catch(() => el.remove())))).catch(() => bio.forEach(el => el.remove()));
  }
}
