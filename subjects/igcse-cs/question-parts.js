// What a written question can show between its text and its answer box, for the Written tab and Guided practice:
//   circuit: 'X = (A NOR B) AND (B XOR C)'   the logic circuit, drawn (circuit.js)
//   data:    {head, rows}                    a table to read, e.g. a database table
//   table:   {head, rows}                    a table; its empty cells ('') are boxes to fill in
// What is typed in the boxes is written into the answer box as a small text table, so the draft, both kinds of
// marking and the model answer all work on one answer, and a student may type the table there instead.
import {circuitSvg} from './circuit.js';

const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const inline = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
const GAP = '   ', DASH = '–', plain = s => String(s).replace(/[`*]/g, '').replace(/\s{2,}/g, ' ').trim();
const toFill = t => !!t && Array.isArray(t.head) && t.rows.some(r => r.includes(''));

const headLine = t => t.head.map(plain).join(GAP);
export const tableText = (t, value) => [headLine(t), ...t.rows.map((r, i) => r.map((c, j) => c === '' ? plain(value(i, j)) || DASH : plain(c)).join(GAP))].join('\n');
// where the text table stands in an answer, and what its empty cells hold
function findTable(t, answer) {
  const lines = String(answer || '').split('\n'), at = lines.findIndex(l => l.trim() === headLine(t));
  if (at < 0) return null;
  let n = 0;
  while (n < t.rows.length && lines[at + 1 + n]?.trim()) n++;
  const cells = t.rows.map((r, i) => { const c = i < n ? lines[at + 1 + i].trim().split(/\s{2,}/) : []; return r.map((_, j) => c.length === r.length && c[j] !== DASH ? c[j] : ''); });
  return {lines, at, n, cells};
}

const circuitHtml = w => w.circuit ? `<figure class="cq-fig">${circuitSvg(w.circuit)}</figure>` : '';
function tableHtml(w, draft, disabled) {
  const t = w.table;
  if (!t || !Array.isArray(t.head)) return '';
  const fill = toFill(t), had = fill && findTable(t, draft);
  const cell = (c, i, j) => c !== '' ? inline(c)
    : `<input data-fill="${i}-${j}" value="${esc(had ? had.cells[i][j] : '')}" aria-label="${esc(`${plain(t.head[j])}, ${plain(t.rows[i][0]) || 'row ' + (i + 1)}`)}"${t.num && t.head[j] !== 'OUTPUT' ? ' inputmode="numeric"' : ''} autocomplete="off" autocapitalize="off" spellcheck="false"${disabled ? ' disabled' : ''}>`;
  return `<div class="table-wrap${fill ? ' cq-fill' + (t.num ? ' is-num' : '') : ''}"><table><thead><tr>${t.head.map(h => `<th scope="col">${inline(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r, i) => `<tr>${r.map((c, j) => `<td>${cell(c, i, j)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${fill ? '<p class="cq-tip">Fill in the table. It is copied into your answer below.</p>' : ''}`;
}
const dataHtml = (w, H) => w.data ? `<div class="cq-data">${H.table(w.data)}</div>` : '';
// everything under a question's text; `H` is the page's own drawing: {table, codeBlock, draft, disabled}
export const questionParts = (w, H) => circuitHtml(w) + dataHtml(w, H) + H.codeBlock(w.code, 'given') + tableHtml(w, H.draft, H.disabled);
// the same to look at only, with the empty cells left empty (flashcards)
export const shownParts = (w, H) => circuitHtml(w) + dataHtml(w, H) + H.codeBlock(w.code, 'given') + H.table(w.table);
export const modelParts = (w, codeBlock) => (w.model ? codeBlock(w.model, 'model answer') : '') + (w.modelCircuit ? `<figure class="cq-fig">${circuitSvg(w.modelCircuit)}</figure>` : '');
// call on every input event: writes the filled cells into the answer box of the same question
export function onFill(e, questionOf) {
  const input = e.target.closest?.('[data-fill]');
  if (!input) return false;
  const card = input.closest('section'), ta = card.querySelector('textarea'), w = questionOf(ta), t = w.table;
  const box = (i, j) => card.querySelector(`[data-fill="${i}-${j}"]`)?.value || '';
  const text = [...card.querySelectorAll('[data-fill]')].some(x => x.value.trim()) ? tableText(t, box) : '';
  const had = findTable(t, ta.value);
  if (had) { had.lines.splice(had.at, had.n + 1, ...(text ? text.split('\n') : [])); ta.value = had.lines.join('\n').replace(/^\n+/, ''); }
  else ta.value = text + (ta.value.trim() ? '\n' + ta.value : '');
  ta.dispatchEvent(new Event('input', {bubbles: true}));
  return true;
}

// questions answered in pseudocode get the Exam desk's editor: indenting, the ← key and Run
export const isCode = w => /^\s*(?:DECLARE|CONSTANT|FUNCTION|PROCEDURE|OPENFILE|FOR|WHILE|REPEAT|INPUT)\b/m.test(w.model || '') && /pseudocode|algorithm|function called|procedure called/i.test(w.q) && !w.table;
export async function mountCode(root) {
  const boxes = [...root.querySelectorAll('textarea[data-code]:not([data-ready])')];
  if (!boxes.length) return;
  for (const b of boxes) b.dataset.ready = '';
  const [{wireCodeEditor}, {runPanel}] = await Promise.all([import('./exam/editor.mjs'), import('./exam/run.mjs?v=2')]);
  for (const input of boxes) {
    if (!input.isConnected) continue;
    const shell = document.createElement('div'), tools = wireCodeEditor(input, 'Pseudocode'), run = runPanel(input);
    shell.className = 'cs-editor cq-editor';
    tools.append(run.button);
    input.replaceWith(shell);
    shell.append(tools, input, run.box);
  }
}
