// The typed answer: the right boxes for the kind of answer, so nobody has to guess a format.
//   point            ( [x] , [y] )
//   standard form    [a] × 10^[n]
//   everything else  one box with a short row of keys (− a/b √ π x² …) and a live "Reading your answer as" preview
// The boxes join into the same text a student would type (e.g. "(3, −2)", "3.2 × 10^4"), so check() is unchanged.
// Used by practice questions (question.js), contest problems and mock papers.
import {h, clear} from '../ui.js';
import {texSafe} from '../tex.js';
import {sourceToTex} from '../expr.js';

const MINUS = '−';

/** The keys that help with this kind of answer (none for a plain whole number). */
function keysFor(spec, {exact = false} = {}) {
  const t = spec?.type;
  if (t === 'expr') {
    const vars = (Array.isArray(spec.vars) ? spec.vars : ['x']).filter(v => /^[a-z]$/i.test(v)).slice(0, 3);
    return [...vars.map(v => [v, v, `the letter ${v}`]), ['x²', '²', 'squared'], ['xⁿ', '^', 'to the power'], ['a/b', '/', 'divided by'],
      ['√', '√', 'square root'], ['π', 'π', 'pi'], ['(', '(', 'open bracket'], [')', ')', 'close bracket'], [MINUS, MINUS, 'minus']];
  }
  if (t === 'set') return [[',', ', ', 'next value'], [MINUS, MINUS, 'minus'], ['a/b', '/', 'divided by'], ['√', '√', 'square root']];
  if (t === 'number') {
    const frac = spec.form === 'fraction' || (!Number.isInteger(Number(spec.value)) && spec.exact);
    if (exact) return [[MINUS, MINUS, 'minus'], ['a/b', '/', 'divided by'], ['√', '√', 'square root'], ['π', 'π', 'pi']];
    if (frac) return [[MINUS, MINUS, 'minus'], ['a/b', '/', 'divided by']];
    return [[MINUS, MINUS, 'minus']];
  }
  return [];
}

/** Whether a typed answer is worth showing back as maths (anything beyond a plain number). */
const needsPreview = (s, spec) => spec?.type === 'expr' ? !!s : spec?.type === 'number' || spec?.type === 'set' ? /[\/√π^²³]|sqrt|pi/i.test(s) : false;

function previewHtml(src, spec) {
  if (spec?.type === 'set') {
    const parts = src.split(/[,;]/).map(s => s.trim()).filter(Boolean).map(s => sourceToTex(s.replace(/^[a-z]\s*=\s*/i, '')));
    return parts.length && parts.every(Boolean) ? texSafe('\\displaystyle ' + parts.join(',\\ ')) : null;
  }
  // display size, so a fraction is not shrunk
  const tex = sourceToTex(src.replace(/^[a-z]\s*=\s*/i, ''));
  return tex ? texSafe('\\displaystyle ' + tex) : null;
}

/** Insert text at the caret of an input and tell its listeners. */
function insertAt(input, text) {
  if (input.readOnly) return;
  const a = input.selectionStart ?? input.value.length, b = input.selectionEnd ?? a;
  input.setRangeText(text, a, b, 'end');
  input.dispatchEvent(new Event('input', {bubbles: true}));
}

/**
 * @param spec   the answer spec
 * @param o      {id, describedBy, cls: extra class for the main box, placeholder, inputmode, exact: treat as an exact value,
 *               maxlength, onInput()}
 * @returns {el, input, inputs, value(), set(v), focus(), setReadOnly(b), mark(ok)}
 */
export function answerField(spec, o = {}) {
  const id = o.id || 'a' + Math.random().toString(36).slice(2, 8);
  const box = (extra, attrs = {}) => h('input', {class: `q-input ${o.cls || ''} ${extra}`.trim(), type: 'text', autocomplete: 'off', autocapitalize: 'off',
    autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', ...(o.describedBy ? {'aria-describedby': o.describedBy} : {}), ...attrs});
  const changed = () => o.onInput && o.onInput();
  let el, inputs, value, set;

  if (spec?.type === 'point' && !(Array.isArray(spec.value) && spec.value.length > 2)) {
    // ( x , y )
    const x = box('ap-box', {id, inputmode: 'text', 'aria-label': 'x-coordinate'});
    const y = box('ap-box', {id: id + '-y', inputmode: 'text', 'aria-label': 'y-coordinate'});
    inputs = [x, y];
    el = h('div', {class: 'ap ap-point'}, h('span', {class: 'ap-sym', 'aria-hidden': 'true'}, '('), x, h('span', {class: 'ap-sym', 'aria-hidden': 'true'}, ','), y,
      h('span', {class: 'ap-sym', 'aria-hidden': 'true'}, ')'));
    value = () => (x.value.trim() || y.value.trim() ? `(${x.value.trim()}, ${y.value.trim()})` : '');
    set = v => { const m = /^\s*\(?\s*([^,]*?)\s*,\s*([^)]*?)\s*\)?\s*$/.exec(String(v)); x.value = m ? m[1] : String(v); y.value = m ? m[2] : ''; };
  } else if (spec?.type === 'number' && spec.form === 'standard') {
    // a × 10^n
    const a = box('ap-box ap-wide', {id, inputmode: 'decimal', 'aria-label': 'the number between 1 and 10'});
    const n = box('ap-box ap-pow', {id: id + '-n', inputmode: 'text', 'aria-label': 'the power of 10'});
    inputs = [a, n];
    el = h('div', {class: 'ap ap-std'}, a, h('span', {class: 'ap-sym', 'aria-hidden': 'true'}, '× 10'), h('span', {class: 'ap-sup'}, n));
    value = () => (n.value.trim() ? `${a.value.trim()} × 10^${n.value.trim()}` : a.value.trim());
    set = v => { const m = /^(.*?)\s*[×x*]\s*10\s*\^\s*\(?([^)]*)\)?\s*$/.exec(String(v)); a.value = m ? m[1] : String(v); n.value = m ? m[2] : ''; };
  } else {
    const input = box('', {id, inputmode: o.inputmode || 'text', placeholder: o.placeholder || '', ...(o.maxlength ? {maxlength: o.maxlength} : {})});
    inputs = [input];
    const unit = o.unit ? h('span', {class: 'q-unit', 'aria-hidden': 'true'}, o.unit) : null;
    const field = h('div', {class: `q-field${unit ? ' has-unit' : ''}`}, input, unit);
    const preview = h('div', {class: 'q-preview', 'aria-hidden': 'true', hidden: true});
    input.addEventListener('input', () => {
      const s = input.value.trim(), html = needsPreview(s, spec) ? previewHtml(s, spec) : null;
      if (html) { clear(preview).append(h('span', {class: 'q-preview-label'}, 'Reading your answer as'), h('span', {class: 'q-preview-tex', html})); preview.hidden = false; }
      else { preview.hidden = true; clear(preview); }
    });
    const keys = keysFor(spec, o);
    const pad = keys.length ? h('div', {class: 'ap-keys', role: 'group', 'aria-label': 'Maths keys'}, keys.map(([label, text, name]) => {
      const b = h('button', {type: 'button', class: 'ap-key', tabindex: '-1', 'aria-label': `Insert ${name}`}, label);
      // pointerdown keeps the focus (and the caret) in the box
      b.addEventListener('pointerdown', e => e.preventDefault());
      b.addEventListener('click', () => { insertAt(input, text); input.focus(); });
      return b;
    })) : null;
    el = h('div', {class: 'ap ap-line'}, field, pad, preview);
    value = () => input.value;
    set = v => { input.value = String(v); input.dispatchEvent(new Event('input', {bubbles: true})); };
  }
  inputs.forEach((inp, i) => {
    inp.addEventListener('input', changed);
    // in boxes, a comma moves on to the next box, as students type "3, 2"
    if (inputs.length > 1 && i < inputs.length - 1) inp.addEventListener('keydown', e => {
      if (e.key === ',') { e.preventDefault(); inputs[i + 1].focus(); }
    });
  });
  return {
    el, input: inputs[0], inputs, value,
    set(v) { set(v); changed(); },
    focus() { inputs[0].focus({preventScroll: true}); },
    setReadOnly(b) { inputs.forEach(i => { i.readOnly = b; }); el.classList.toggle('is-locked', b); },
    mark(ok) { inputs.forEach(i => { i.classList.toggle('is-right', ok === true); i.classList.toggle('is-wrong', ok === false); }); }
  };
}
