// One question on screen: prompt, optional figure, level/calculator badges and the answer input
// (multiple-choice buttons or a typed box with a live preview). The flows that use it (practice,
// quick check, review, level test) decide what happens on submit; this view never shows the answer
// by itself.
import {h, icon, raw, clear} from '../ui.js';
import {rich, texHtml, texSafe, plainText} from '../tex.js';
import {check, kindHint, answerTex, answerInput} from '../check.js';
import {sourceToTex} from '../expr.js';
import {R} from '../gen.js';
import {drawFigureStatic} from '../video/figure.js';

let active = null;          // the view that answers document-level keys (1–4 / A–D)
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

/** A wrong but readable answer for a spec (test hooks only). */
export function wrongInput(spec) {
  switch (spec?.type) {
    case 'mcq': return String((Number(spec.correct) + 1) % (spec.choices?.length || 2));
    case 'number': return String((Number(spec.value) || 0) + 7);
    case 'expr': return `${spec.value}+17`;
    case 'set': return '1234, 5678';
    case 'point': return '(987, 654)';
    default: return 'zzzz';
  }
}

/** Level dots: ●●○ "Level 2". */
export function levelBadge(level) {
  const l = [1, 2, 3].includes(level) ? level : 1;
  const names = {1: 'Level 1 · foundation', 2: 'Level 2 · standard', 3: 'Level 3 · exam style'};
  const dots = h('span', {class: 'lvl-dots', 'aria-hidden': 'true'}, [1, 2, 3].map(i => h('i', {class: i <= l ? 'on' : ''})));
  return h('span', {class: `qbadge lvl lvl-${l}`, title: names[l]}, dots, h('span', null, `Level ${l}`));
}

/** Calculator / no calculator badge. */
export function calcBadge(calc) {
  return h('span', {class: 'qbadge calc'}, icon(calc ? 'calculator' : 'no-calculator', 16), h('span', null, calc ? 'Calculator' : 'No calculator'));
}

/** The answer as rendered HTML (choice text for MCQ). */
export function answerHtml(spec) {
  if (!spec) return '';
  if (spec.type === 'mcq') return rich(spec.choices?.[spec.correct] ?? '');
  const tex = answerTex(spec);
  return tex ? texHtml(`\\displaystyle ${tex}`) : '';   // display size, so a fraction is not shrunk
}

/** Worked-solution list. */
export function solutionList(q) {
  const lines = Array.isArray(q.solution) ? q.solution : q.solution ? [q.solution] : [];
  if (!lines.length) return null;
  return h('ol', {class: 'solution'}, lines.map(s => h('li', {html: rich(s)})));
}

/** A feedback panel. tone: good | warn | info | neutral. */
export function panel(tone, title, ...body) {
  const ic = {good: 'check', warn: 'alert', info: 'info', neutral: 'info'}[tone] || 'info';
  return h('div', {class: `fb fb-${tone}`},
    h('div', {class: 'fb-head'}, h('span', {class: 'fb-icon'}, icon(ic, 18)), h('strong', {class: 'fb-title'}, title)),
    body.flat().filter(Boolean).length ? h('div', {class: 'fb-body'}, body) : null);
}

function inputModeFor(spec) {
  if (spec.type !== 'number') return 'text';
  const v = Number(spec.value);
  if (spec.form === 'fraction' || spec.form === 'standard' || spec.exact || !(v >= 0)) return 'text';
  return 'decimal';
}

/**
 * Render a question.
 * @param {object} q Question instance (topics.instantiate)
 * @param {{mode?:'practice'|'check'|'test', seed?:any, onSubmit?:Function, submitLabel?:string, context?:Node}} opts
 * @returns view {el, focus, evaluate, raw, lock, unlock, setFeedback, ruleOut, destroy, choiceIndex}
 */
export function questionView(q, {mode = 'practice', seed = 0, onSubmit = () => {}, submitLabel = 'Check', context = null} = {}) {
  const spec = q.answer || {};
  const isMcq = spec.type === 'mcq';
  let locked = false, choice = null;
  const uid = 'q' + Math.random().toString(36).slice(2, 8);

  const meta = h('div', {class: 'q-meta'}, context, levelBadge(q.level), calcBadge(!!q.calc));
  const prompt = h('div', {class: 'q-prompt', id: uid + '-p', html: rich(q.prompt || '')});
  let figure = null;
  if (q.figure && typeof q.figure === 'object') {
    figure = h('div', {class: 'q-figure'});
    try { drawFigureStatic(figure, q.figure); } catch (e) { console.warn('Figure failed', e); figure = null; }
  }

  const fb = h('div', {class: 'q-feedback', 'aria-live': 'polite'});
  const answerArea = h('div', {class: 'q-answer'});
  let input = null, preview = null, choiceBtns = [];
  const submitBtn = mode === 'test' ? null : h('button', {type: 'submit', class: 'btn btn-primary q-submit'}, submitLabel);

  if (isMcq) {
    const n = (spec.choices || []).length;
    const order = new R(`${q.key}|order|${seed}`).shuffle([...Array(n).keys()]);
    const group = h('div', {class: 'q-choices', role: 'radiogroup', 'aria-labelledby': uid + '-p'});
    choiceBtns = order.map((orig, pos) => {
      // An explicit name: maths-only options (KaTeX) would otherwise have none for a screen reader.
      const b = h('button', {type: 'button', role: 'radio', 'aria-checked': 'false', class: 'choice', dataset: {orig: String(orig)}, tabindex: pos === 0 ? '0' : '-1',
        'aria-label': `${LETTERS[pos]}: ${plainText(spec.choices[orig]) || String(spec.choices[orig] ?? '')}`},
        h('span', {class: 'choice-key', 'aria-hidden': 'true'}, LETTERS[pos]),
        h('span', {class: 'choice-text', html: rich(spec.choices[orig])}));
      b.addEventListener('click', () => { if (b.classList.contains('ruled-out')) return; select(pos); });
      b.addEventListener('keydown', e => {
        if (e.key === 'Enter' && choice === orig && !locked) { e.preventDefault(); onSubmit(); }
        const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); const nb = choiceBtns[(pos + d + choiceBtns.length) % choiceBtns.length]; nb.focus(); }
      });
      return b;
    });
    group.append(...choiceBtns);
    answerArea.append(group, h('p', {class: 'q-keyhint'}, 'Tip: press 1–' + Math.min(n, 4) + ' or A–' + LETTERS[Math.min(n, 4) - 1] + ' to choose, then Enter.'));
  } else {
    input = h('input', {class: 'q-input', id: uid + '-in', type: 'text', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
      inputmode: inputModeFor(spec), placeholder: kindHint(spec), 'aria-describedby': uid + '-p', enterkeyhint: 'done'});
    const unit = spec.unit && !['%', '°', 'deg', '$', 'RM', '£'].includes(spec.unit) ? h('span', {class: 'q-unit', 'aria-hidden': 'true'}, spec.unit) : null;
    const field = h('div', {class: `q-field${unit ? ' has-unit' : ''}`}, input, unit);
    preview = spec.type === 'expr' ? h('div', {class: 'q-preview', 'aria-hidden': 'true', hidden: true}) : null;
    answerArea.append(h('label', {class: 'sr-only', for: uid + '-in'}, 'Your answer' + (spec.unit ? ` (${spec.unit})` : '')), field);
    if (preview) answerArea.append(preview);
    input.addEventListener('input', () => {
      if (fb.dataset.tone === 'info') clearFeedback();
      if (!preview) return;
      const src = input.value.trim();
      const html = src ? texSafe(sourceToTex(src)) : null;
      if (html) { clear(preview).append(h('span', {class: 'q-preview-label'}, 'Reading your answer as'), h('span', {class: 'q-preview-tex', html})); preview.hidden = false; }
      else { preview.hidden = true; clear(preview); }
    });
  }

  const form = h('form', {class: 'q-form', novalidate: true, on: {submit: e => { e.preventDefault(); if (!locked) onSubmit(); }}}, answerArea,
    submitBtn ? h('div', {class: 'q-actions'}, submitBtn) : null);

  const el = h('article', {class: `qcard q-${mode}`, 'aria-labelledby': uid + '-p'}, meta, prompt, figure, form, fb);

  function select(pos) {
    if (locked) return;
    choiceBtns.forEach((b, i) => {
      b.setAttribute('aria-checked', String(i === pos));
      b.tabIndex = i === pos ? 0 : -1;
    });
    choice = Number(choiceBtns[pos].dataset.orig);
    choiceBtns[pos].focus({preventScroll: true});
    if (fb.dataset.tone === 'info') clearFeedback();
  }

  function onKey(e) {
    if (active !== view || locked || !el.isConnected || !isMcq) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
    if (t && t.closest && t.closest('dialog, .mqv-player')) return;
    const k = e.key.toUpperCase();
    let pos = /^[1-6]$/.test(k) ? Number(k) - 1 : LETTERS.indexOf(k);
    if (pos >= 0 && pos < choiceBtns.length && k.length === 1) {
      if (choiceBtns[pos].classList.contains('ruled-out')) return;
      e.preventDefault();
      select(pos);
    } else if (e.key === 'Enter' && choice != null && enterSubmits(t)) {
      e.preventDefault();
      onSubmit();
    }
  }
  document.addEventListener('keydown', onKey);

  /**
   * Enter submits the chosen option only from this card (or from the page itself, nothing focused), never
   * from a link or another control elsewhere on the page: Enter on a link must follow it.
   */
  function enterSubmits(t) {
    if (!t || t === document.body || t === document.documentElement) return true;
    if (!(el.contains(t) || t.contains(el))) return false;
    return !(t.closest && t.closest('a[href], button, input, select, textarea, summary, [role="tab"], [role="button"], [role="link"], [role="menuitem"], [contenteditable]'));
  }

  function clearFeedback() { clear(fb); delete fb.dataset.tone; }

  const view = {
    el, input, isMcq, spec, q,
    /** Current raw answer: the original choice index (MCQ) or the typed text. */
    raw: () => (isMcq ? choice : input.value),
    /** check() on the current answer; an empty answer is invalid. */
    evaluate() {
      if (isMcq) return choice == null ? {correct: false, invalid: true, feedback: 'Choose one of the options first.'} : check(spec, choice);
      if (!input.value.trim()) return {correct: false, invalid: true, feedback: 'Type your answer first.'};
      return check(spec, input.value);
    },
    focus() {
      active = view;
      const target = isMcq ? (choiceBtns.find(b => b.getAttribute('aria-checked') === 'true') || choiceBtns.find(b => !b.classList.contains('ruled-out'))) : input;
      target?.focus({preventScroll: true});
    },
    activate() { active = view; },
    lock() {
      locked = true;
      el.classList.add('is-locked');
      if (input) input.readOnly = true;
      choiceBtns.forEach(b => { b.disabled = true; });
      if (submitBtn) submitBtn.hidden = true;
    },
    unlock() {
      locked = false;
      el.classList.remove('is-locked');
      if (input) input.readOnly = false;
      choiceBtns.forEach(b => { b.disabled = b.classList.contains('ruled-out'); });
      if (submitBtn) submitBtn.hidden = false;
    },
    /** Replace the feedback area. tone 'info' is cleared automatically when the answer changes. */
    setFeedback(node, tone = '') {
      clearFeedback();
      if (node) { fb.append(node); fb.dataset.tone = tone; }
    },
    clearFeedback,
    /** Mark the chosen MCQ option right or wrong (and, when wrong, rule it out for the retry). */
    markChoice(correct, {ruleOut = false} = {}) {
      if (!isMcq || choice == null) return;
      const b = choiceBtns.find(x => Number(x.dataset.orig) === choice);
      if (!b) return;
      b.classList.add(correct ? 'is-right' : 'is-wrong');
      if (!correct && ruleOut) {
        const hadFocus = b === document.activeElement;
        b.classList.add('ruled-out');
        b.disabled = true;
        b.setAttribute('aria-checked', 'false');
        b.setAttribute('aria-disabled', 'true');
        choice = null;
        // Keep the radio group reachable: the ruled-out option held the only tab stop.
        const first = choiceBtns.find(x => !x.classList.contains('ruled-out'));
        choiceBtns.forEach(x => { x.tabIndex = x === first ? 0 : -1; });
        if (hadFocus) first?.focus({preventScroll: true});
      }
    },
    /** Highlight the correct option (after the answer is revealed). */
    showCorrectChoice() {
      if (!isMcq) return;
      const b = choiceBtns.find(x => Number(x.dataset.orig) === Number(spec.correct));
      if (b) b.classList.add('is-right');
    },
    /** Set the typed answer (test hooks). */
    fill(value) {
      if (isMcq) {
        const pos = choiceBtns.findIndex(b => Number(b.dataset.orig) === Number(value));
        if (pos >= 0) select(pos);
      } else {
        input.value = String(value);
        input.dispatchEvent(new Event('input'));
      }
    },
    markInput(correct) {
      if (input) input.classList.toggle('is-right', !!correct), input.classList.toggle('is-wrong', !correct);
    },
    destroy() {
      document.removeEventListener('keydown', onKey);
      if (active === view) active = null;
      el.remove();
    }
  };
  view.fillCorrect = () => view.fill(answerInput(spec));
  view.fillWrong = () => view.fill(wrongInput(spec));
  active = view;
  if (globalThis.__mq?.e2e) globalThis.__mq.view = view;   // test hooks (?e2e=1 only)
  return view;
}

/** A small "show/hide" toggle that reveals a node below it. */
export function revealToggle(label, node, {openLabel = 'Hide', iconName = 'eye'} = {}) {
  if (!node) return null;
  const id = 'rv' + Math.random().toString(36).slice(2, 8);
  const box = h('div', {class: 'reveal', id, hidden: true}, node);
  const b = h('button', {type: 'button', class: 'btn btn-ghost btn-sm', 'aria-expanded': 'false', 'aria-controls': id}, icon(iconName, 16), h('span', null, label));
  b.addEventListener('click', () => {
    const open = box.hidden;
    box.hidden = !open;
    b.setAttribute('aria-expanded', String(open));
    b.querySelector('span').textContent = open ? openLabel : label;
  });
  const wrap = h('div', {class: 'reveal-wrap'}, b, box);
  wrap.open = () => { if (box.hidden) b.click(); };
  return wrap;
}

export {raw};
