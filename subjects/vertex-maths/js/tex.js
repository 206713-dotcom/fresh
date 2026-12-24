// Rich text with TeX: "$inline$", "$$display$$", **bold** and newlines → an HTML string.
// Uses the KaTeX global (window.katex, loaded from vendor/katex/katex.min.js) at call time only, so this
// module is safe to import in Node; without KaTeX it degrades to escaped source text and never throws.

/**
 * Chalk-colour macros for video maths, e.g. "\cblue{x}" or "\cyellow{2x+1}".
 * Plain KaTeX macros (no `trust` needed). The validator should pass these as `macros` so it accepts them.
 */
export const TEX_MACROS = {
  '\\cblue': '\\textcolor{##7cc4ff}{#1}',
  '\\cyellow': '\\textcolor{##ffd166}{#1}',
  '\\cpink': '\\textcolor{##ff8fab}{#1}',
  '\\cgreen': '\\textcolor{##7ee0a1}{#1}',
  '\\corange': '\\textcolor{##ffa86b}{#1}',
  '\\cmuted': '\\textcolor{##8b90b0}{#1}'
};

const HTML_ESC = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
/** Escape a string for use as HTML text or an attribute value. */
export function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, ch => HTML_ESC[ch]);
}

const cache = new Map();
function remember(key, html) {
  if (cache.size > 2000) cache.clear();
  cache.set(key, html);
  return html;
}

/** KaTeX HTML for one TeX source string. `display` uses display mode (\displaystyle, block). */
export function texHtml(src, display = false) {
  const katex = globalThis.katex;
  const source = String(src ?? '');
  if (!katex || typeof katex.renderToString !== 'function') {
    return `<span class="tex-fallback">${escapeHtml(source)}</span>`;
  }
  const key = (display ? 'D:' : 'I:') + source;
  if (cache.has(key)) return cache.get(key);
  const opts = {displayMode: display, macros: {...TEX_MACROS}};
  let html;
  try {
    html = katex.renderToString(source, {...opts, throwOnError: true});
  } catch (err) {
    console.warn(`KaTeX could not render "${source}": ${err && err.message}`);
    try { html = katex.renderToString(source, {...opts, throwOnError: false}); }
    catch { html = `<span class="tex-fallback">${escapeHtml(source)}</span>`; }
  }
  return remember(key, html);
}

/**
 * Display-size maths that can wrap: inline mode with \displaystyle, so KaTeX may break the line after a
 * top-level relation or operator, and after \quad / \qquad (an \allowbreak is added there). Use for
 * formula blocks in narrow columns, where display mode would overflow and be cut off.
 */
export function texBlock(src) {
  return texHtml(`\\displaystyle ${allowBreaks(src)}`);
}

/** Inline (text-size) maths that may also break after \quad / \qquad, e.g. "3,4,5 \quad 5,12,13 …". */
export function texWrap(src) {
  return texHtml(allowBreaks(src));
}

// \allowbreak after each top-level \quad/\qquad (not inside braces, where a break point is not wanted).
function allowBreaks(src) {
  const s = String(src ?? '');
  let out = '', depth = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\\') {
      const m = /^\\(q?quad)(?![a-zA-Z])/.exec(s.slice(i));
      if (m && depth === 0) { out += m[0] + '\\allowbreak '; i += m[0].length - 1; continue; }
      out += ch + (s[i + 1] ?? ''); i++; continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') depth = Math.max(0, depth - 1);
    out += ch;
  }
  return out;
}

// Plain-text run → HTML: escaped, newlines as <br>; "**" toggles bold (state shared across runs so
// bold may span inline maths, e.g. "**the $y$-intercept**"). `markers` counts the toggles still
// allowed, so an unpaired final "**" stays literal. A single "*" pair (state.em) is italic.
function textHtml(t, state) {
  const parts = escapeHtml(t).split('**');
  let out = italic(parts[0], state);
  for (let i = 1; i < parts.length; i++) {
    if (state.markers > 0) {
      state.markers--;
      out += state.bold ? '</strong>' : '<strong>';
      state.bold = !state.bold;
    } else out += '**';
    out += italic(parts[i], state);
  }
  return out.replace(/\n/g, '<br>');
}

// Lone "*" markers in an (escaped) text segment → <em>/</em>, using the pairing planned in emPlan().
function italic(seg, state) {
  if (!state.em || !seg.includes('*')) return seg;
  return seg.replace(/\*/g, () => (state.em.shift() ?? '*'));
}

// Italic markers: an opening "*" follows a space, a bracket or the start and comes before a non-space
// (or maths); a closing "*" follows a non-space (or maths) and comes before a space, punctuation or the
// end. Pairs that do not match up stay literal, so "2*3" and "a * b" are left alone.
function emPlan(pieces) {
  const stars = [];
  pieces.forEach((p, k) => {
    if (p.text == null) return;
    const t = p.text;
    for (let i = 0; i < t.length; i++) {
      if (t[i] !== '*') continue;
      if (t[i + 1] === '*') { i++; continue; }
      const prev = i > 0 ? t[i - 1] : (k > 0 ? 'M' : ' ');
      const next = i < t.length - 1 ? t[i + 1] : (k < pieces.length - 1 ? 'M' : ' ');
      stars.push({open: /[\s(["'—-]/.test(prev) && /[^\s*]/.test(next), close: /[^\s*]/.test(prev) && /[\s.,;:!?)\]"'—-]/.test(next)});
    }
  });
  const marks = stars.map(() => '*');
  let openAt = -1;
  stars.forEach((s, i) => {
    if (openAt < 0) { if (s.open) openAt = i; }
    else if (s.close) { marks[openAt] = '<em>'; marks[i] = '</em>'; openAt = -1; }
  });
  return marks;
}

// Index of the closing delimiter ('$' or '$$') at or after i, skipping "\$"; -1 when unclosed.
function findClose(s, i, display) {
  for (let j = i; j < s.length; j++) {
    if (s[j] === '\\') { j++; continue; }
    if (s[j] === '$' && (!display || s[j + 1] === '$')) return j;
  }
  return -1;
}

/**
 * Rich text → HTML string. "\$" is a literal dollar sign; an unclosed "$" is shown as text.
 * Display maths ($$…$$) is wrapped in <span class="tex-display">.
 */
export function rich(str) {
  if (str == null) return '';
  const s = String(str);
  const key = 'R:' + s;
  if (cache.has(key) && globalThis.katex) return cache.get(key);
  // Split into text runs and maths pieces first, so bold markers can be paired across them.
  const pieces = [];
  let buf = '', i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '\\' && s[i + 1] === '$') { buf += '$'; i += 2; continue; }
    if (ch === '$') {
      const display = s[i + 1] === '$';
      const open = display ? 2 : 1;
      const end = findClose(s, i + open, display);
      if (end < 0) { buf += s.slice(i); break; }
      pieces.push({text: buf});
      buf = '';
      pieces.push({tex: s.slice(i + open, end), display});
      i = end + open;
      continue;
    }
    buf += ch;
    i++;
  }
  pieces.push({text: buf});
  const count = pieces.reduce((n, p) => n + (p.text ? p.text.split('**').length - 1 : 0), 0);
  const state = {bold: false, markers: count - (count % 2), em: emPlan(pieces)};
  let out = '';
  pieces.forEach((p, k) => {
    if (p.tex != null) {
      const tex = texHtml(p.tex, p.display);
      // A short formula and the punctuation after it stay on one line ("$n$," never leaves the comma behind).
      const next = pieces[k + 1], glue = !p.display && p.tex.length <= 40 && next?.text && /^[,.;:?!)’%]+/.exec(next.text)?.[0];
      if (glue) { next.text = next.text.slice(glue.length); out += `<span class="tex-glue">${tex}${textHtml(glue, state)}</span>`; }
      else out += p.display ? `<span class="tex-display">${tex}</span>` : tex;
    } else out += textHtml(p.text, state);
  });
  return globalThis.katex ? remember(key, out) : out;
}

// TeX symbols a screen reader can say when written as Unicode (θ "theta", ≤ "less than or equal to" …).
const SYMBOLS = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
  Delta: 'Δ', Sigma: 'Σ', times: '×', div: '÷', pm: '±', mp: '∓', cdot: '·', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  ne: '≠', neq: '≠', approx: '≈', infty: '∞', to: '→', rightarrow: '→', cup: '∪', cap: '∩', in: '∈', notin: '∉',
  subset: '⊂', emptyset: '∅', varnothing: '∅', angle: '∠', triangle: '△', circ: '°', degree: '°', prime: '′'
};

// Function names kept as words (\tan 345° → "tan 345°").
const FUNCS = new Set(['sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh',
  'log', 'ln', 'lg', 'exp', 'lim', 'max', 'min', 'det', 'gcd']);

/** Strip TeX/markdown markup to rough plain text (for aria-labels and summaries). */
export function plainText(str) {
  return String(str ?? '')
    .replace(/\\begin\{[pbv]?matrix\}([\s\S]*?)\\end\{[pbv]?matrix\}/g, (m, body) => `(${body.split(/\\\\|&/).map(x => x.trim()).join(', ')})`)
    .replace(/\\(?:frac|dfrac|tfrac)\{([^{}]*)\}\{([^{}]*)\}/g, '$1 over $2')
    .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
    .replace(/\\(?:text|mathrm|mathbf|operatorname|overrightarrow|vec|mathbf)\{([^{}]*)\}/g, '$1')
    .replace(/\^\{?\\circ\}?/g, '°')
    .replace(/\^\{?2\}?(?![\d])/g, '²').replace(/\^\{?3\}?(?![\d])/g, '³')
    .replace(/\\(?:ldots|cdots|dots)(?![a-zA-Z])/g, '…')
    .replace(/\\([a-zA-Z]+)/g, (m, w) => (SYMBOLS[w] ? ` ${SYMBOLS[w]} ` : FUNCS.has(w) ? ` ${w} ` : ' '))
    .replace(/_\{([^{}]*)\}/g, '$1').replace(/_(\w)/g, '$1')
    .replace(/[${}*\\]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\( /g, '(').replace(/ \)/g, ')')
    .trim();
}

/**
 * KaTeX HTML for a TeX string, or null when it does not render (no console warning). For live
 * previews of what a student is typing, where a half-typed expression is expected to fail.
 */
export function texSafe(src, display = false) {
  const katex = globalThis.katex;
  if (!katex || typeof katex.renderToString !== 'function' || src == null || src === '') return null;
  try { return katex.renderToString(String(src), {displayMode: display, macros: {...TEX_MACROS}, throwOnError: true}); } catch { return null; }
}
