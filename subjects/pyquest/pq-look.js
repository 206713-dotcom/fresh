/* Small helpers for the way PyQuest looks: Python in colour, in examples and behind the student's own typing. */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const TOKEN = /(#[^\n]*)|((?:\b[rbfuRBFU]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|\b(def|class)(\s+)(\w+)|\b(return|if|elif|else|for|while|in|not|and|or|is|import|from|try|except|finally|raise|assert|with|as|pass|break|continue|lambda|yield|global|nonlocal|del|True|False|None|match|case)\b|\b(print|input|len|range|int|float|str|list|dict|set|tuple|sum|min|max|sorted|round|open|enumerate|zip|abs|any|all|map|filter|type|bool|isinstance|super|reversed|ord|chr|bin|hex|next)\b(?=\s*\()|\b(\d[\d_.xXa-fA-FoObB]*)\b/g;

export function codeHTML(code) {
  let out = '', at = 0;
  const text = String(code ?? '');
  for (const m of text.matchAll(TOKEN)) {
    out += esc(text.slice(at, m.index)); at = m.index + m[0].length;
    const [all, comment, string, def, gap, name, word, builtin, number] = m;
    out += comment ? `<span class="py-c">${esc(comment)}</span>` : string ? `<span class="py-s">${esc(string)}</span>` :
      def ? `<span class="py-k">${def}</span>${gap}<span class="py-d">${esc(name)}</span>` : word ? `<span class="py-k">${word}</span>` :
      builtin ? `<span class="py-b">${builtin}</span>` : number ? `<span class="py-n">${number}</span>` : esc(all);
  }
  return out + esc(text.slice(at));
}

/* The editor stays a plain text box. A copy of its text in colour lies behind it, with line numbers, and scrolls with it. */
export function paintEditor() {
  const area = document.getElementById('code-input'), back = document.getElementById('code-back');
  if (!area || !back) return;
  const lines = area.value.split('\n').length;
  back.innerHTML = `<span class="code-lines">${Array.from({length: lines}, (_, i) => i + 1).join('\n')}</span><code>${codeHTML(area.value)}\n</code>`;
  if (!area.dataset.painted) {
    area.dataset.painted = 'yes';
    area.addEventListener('scroll', () => follow(area, back), {passive: true});
  }
  follow(area, back);
}
function follow(area, back) {
  back.lastElementChild.style.transform = `translate(${-area.scrollLeft}px, ${-area.scrollTop}px)`;
  back.firstElementChild.style.transform = `translateY(${-area.scrollTop}px)`;
}
