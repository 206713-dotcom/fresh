// Speed drill (#/drill): 60 seconds of quick-fire mental maths that contests reward — squares, powers of 2,
// primes, divisibility, Pythagorean triples, fractions to decimals and percentages, mental multiplication.
// Type the answer; a right answer moves straight on. Best scores are kept per drill in this browser.
import {h, icon, clear, toast, celebrate, uiPrefs, plural} from '../ui.js';
import {R} from '../gen.js';

const SECONDS = 60;
const KEY = 'vertex.v2.drills';
const pick = (r, a) => a[r.int(0, a.length - 1)];
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const PRIMES = Array.from({length: 199}, (_, i) => i + 2).filter(isPrime);
/** Odd composites up to 200 that are not multiples of 5: the ones that look prime (91, 119, 143 …). */
const ODD_COMPOSITES = Array.from({length: 100}, (_, i) => 2 * i + 3).filter(n => n <= 200 && !isPrime(n) && n % 5);

/** Each drill makes a question {q, a} from a seeded random source. Answers are compared as trimmed text. */
export const DRILLS = [
  {id: 'squares', name: 'Squares', note: 'n² for n up to 30, and 5-endings up to 95', make: r => { const n = r.chance(0.3) ? 5 + 10 * r.int(1, 9) : r.int(11, 30); return {q: `${n}²`, a: String(n * n)}; }},
  {id: 'powers', name: 'Powers', note: '2ⁿ up to 2¹², 3ⁿ up to 3⁷, 5ⁿ up to 5⁵', make: r => { const [b, m] = pick(r, [[2, 12], [3, 7], [5, 5]]); const e = r.int(2, m); return {q: `${b}^${e}`, a: String(b ** e)}; }},
  {id: 'primes', name: 'Prime or not?', note: 'Type y or n. Numbers up to 200', make: r => { const n = r.chance(0.5) ? pick(r, PRIMES) : r.chance(0.85) ? pick(r, ODD_COMPOSITES) : 2 * r.int(5, 99); return {q: `Is ${n} prime? (y/n)`, a: isPrime(n) ? 'y' : 'n'}; }},
  {id: 'times', name: 'Mental multiplication', note: 'Two digits × one or two digits, 11 and 25 tricks', make: r => { const t = r.int(0, 2); const a = t === 0 ? r.int(12, 99) : r.int(12, 49), b = t === 0 ? r.int(3, 9) : t === 1 ? 11 : 25; return {q: `${a} × ${b}`, a: String(a * b)}; }},
  {id: 'fractions', name: 'Fractions to percentages', note: 'Halves, quarters, fifths, eighths, tenths, twentieths', make: r => { const d = pick(r, [2, 4, 5, 8, 10, 20, 25]); const n = r.int(1, d - 1); return {q: `${n}/${d} as a percentage`, a: String(Math.round(n / d * 10000) / 100)}; }},
  {id: 'triples', name: 'Pythagorean triples', note: 'Find the missing side: 3-4-5, 5-12-13, 8-15-17, 7-24-25 and multiples', make: r => { const [a, b, c] = pick(r, [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]); const k = r.int(1, 4); const m = r.int(0, 2); const s = [a * k, b * k, c * k]; const q = m === 2 ? `legs ${s[0]} and ${s[1]}: hypotenuse?` : `hypotenuse ${s[2]}, leg ${s[1 - m]}: other leg?`; return {q, a: String(s[m])}; }},
  {id: 'cubes', name: 'Cubes and factorials', note: 'n³ up to 12³ and n! up to 8!', make: r => { if (r.chance(0.6)) { const n = r.int(2, 12); return {q: `${n}³`, a: String(n ** 3)}; } const n = r.int(3, 8); let f = 1; for (let k = 2; k <= n; k++) f *= k; return {q: `${n}!`, a: String(f)}; }},
  {id: 'remainders', name: 'Remainders', note: 'Remainder on dividing by 3 or 9 (digit sum), 4 or 5 (last digits), or 11', make: r => { const m = pick(r, [3, 9, 9, 4, 5, 11]); const n = r.int(1000, 99999); return {q: `remainder of ${n} ÷ ${m}`, a: String(n % m)}; }},
  {id: 'mixed', name: 'Mixed', note: 'A bit of everything', make: null}
];
DRILLS.find(d => d.id === 'mixed').make = r => pick(r, DRILLS.filter(d => d.id !== 'mixed')).make(r);

const readBest = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
const writeBest = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* ignore */ } };
const norm = s => String(s ?? '').trim().toLowerCase().replace(/\s+/g, '').replace(/%$/, '').replace(/^yes$/, 'y').replace(/^no$/, 'n').replace(/,/g, '');

export async function render(view, ctx) {
  ctx.setTitle('Speed drill');
  let chosen = uiPrefs.get('drill', 'mixed');
  if (!DRILLS.some(d => d.id === chosen)) chosen = 'mixed';
  const stage = h('div', {class: 'dr-stage'});
  const seg = h('div', {class: 'dr-pick', role: 'group', 'aria-label': 'Choose a drill'});
  view.append(
    h('header', {class: 'page-head'}, h('div', null, h('h1', null, 'Speed drill'),
      h('p', {class: 'lead'}, `${SECONDS} seconds of quick-fire mental maths. Contests are timed: facts you know instantly leave more time for the hard questions.`))),
    seg, stage);
  const best = readBest();
  function drawPick() {
    clear(seg);
    for (const d of DRILLS) {
      const b = h('button', {type: 'button', class: `card dr-opt${d.id === chosen ? ' is-on' : ''}`, 'aria-pressed': String(d.id === chosen)},
        h('strong', null, d.name), h('span', {class: 'muted small'}, d.note), h('span', {class: 'dr-best small tnum'}, best[d.id] ? `Best: ${best[d.id]}` : 'No score yet'));
      b.addEventListener('click', () => { chosen = d.id; uiPrefs.set('drill', d.id); drawPick(); ready(); });
      seg.append(b);
    }
  }
  let timer = 0;
  ctx.onCleanup(() => clearInterval(timer));

  function ready() {
    clearInterval(timer);
    clear(stage);
    const d = DRILLS.find(x => x.id === chosen);
    const go = h('button', {type: 'button', class: 'btn btn-primary btn-lg', dataset: {action: 'go'}}, icon('play', 20), `Start: ${d.name}`);
    go.addEventListener('click', start);
    stage.append(h('div', {class: 'card card-pad dr-ready'}, h('p', {class: 'muted'}, 'Type each answer and press Enter. Wrong answers do not lose points, but they cost time.'), go));
  }

  function start() {
    const d = DRILLS.find(x => x.id === chosen);
    const r = new R(`drill|${Date.now()}`);
    let score = 0, tries = 0, q = d.make(r);
    const end = Date.now() + SECONDS * 1000;
    const clock = h('span', {class: 'dr-clock tnum'});
    const scoreEl = h('span', {class: 'dr-score tnum'}, '0');
    const qEl = h('p', {class: 'dr-q', 'aria-live': 'polite'});
    const input = h('input', {class: 'input dr-in', autocomplete: 'off', inputmode: d.id === 'primes' ? 'text' : 'decimal', 'aria-label': 'Your answer'});
    const fb = h('p', {class: 'dr-fb', role: 'status'});
    const show = () => { qEl.innerHTML = q.q.replace(/\^(\d+)/, '<sup>$1</sup>'); input.value = ''; };
    clear(stage);
    stage.append(h('div', {class: 'card card-pad dr-run'},
      h('div', {class: 'dr-top'}, h('span', null, icon('clock', 18), clock), h('span', null, 'Score ', scoreEl)), qEl, input, fb));
    show();
    input.focus();
    input.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (!input.value.trim()) return;
      tries++;
      if (norm(input.value) === norm(q.a)) { score++; scoreEl.textContent = String(score); fb.textContent = ''; fb.className = 'dr-fb is-right'; q = d.make(r); show(); }
      else { fb.textContent = `Not quite: ${q.q.replace(/\^(\d+)/, ' to the power $1')} is ${q.a}.`; fb.className = 'dr-fb is-wrong'; q = d.make(r); show(); }
    });
    const tick = () => {
      const left = Math.max(0, end - Date.now());
      clock.textContent = ` ${Math.ceil(left / 1000)}s`;
      if (left <= 0) finish(score, tries, d);
    };
    tick();
    timer = setInterval(tick, 200);
  }

  function finish(score, tries, d) {
    clearInterval(timer);
    const prev = best[d.id] || 0;
    const record = score > prev;
    if (record) { best[d.id] = score; writeBest(best); }
    if (score) {
      ctx.store.awardXP(Math.min(30, score * 2), 'speed drill');
      if (score >= 10) ctx.store.claimPoints(3, `Speed drill · ${d.name}`, `drill:${d.id}:${new Date().toDateString().replace(/\s/g, '-')}`);
    }
    if (record && score >= 5) celebrate();
    clear(stage);
    const again = h('button', {type: 'button', class: 'btn btn-primary btn-lg'}, icon('refresh', 20), 'Go again');
    again.addEventListener('click', start);
    stage.append(h('div', {class: 'card card-pad dr-ready'},
      h('p', {class: 'eyebrow'}, d.name), h('p', {class: 'dr-final tnum'}, String(score)),
      h('p', {class: 'muted'}, `${plural(score, 'right answer')} from ${plural(tries, 'try', 'tries')} in ${SECONDS} seconds.${record ? ' A new best!' : prev ? ` Your best is ${prev}.` : ''}`),
      h('div', {class: 'btn-row'}, again, h('a', {class: 'btn btn-ghost', href: '#/mock'}, icon('clock', 18), 'Contest simulator'))));
    drawPick();
    if (record) toast('New best score', {tone: 'good', detail: `${d.name}: ${score}`});
  }

  drawPick();
  ready();
  return null;
}
