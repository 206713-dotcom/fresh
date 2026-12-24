const indent = '    ';

export function nextIndent(line, language) {
  const leading = line.match(/^\s*/)[0];
  const text = line.trim();
  const opensBlock = language === 'Python'
    ? /:\s*(?:#.*)?$/.test(text)
    : language === 'Pseudocode' && /(?:\bTHEN|\bELSE|\bREPEAT)$|^(?:FOR |WHILE |FUNCTION |PROCEDURE |CASE OF )/i.test(text);
  return leading + (opensBlock ? indent : '');
}

export function wireCodeEditor(input, language) {
  const actions = document.createElement('div');
  actions.className = 'cs-editor-tools';
  const display = document.createElement('span');
  display.className = 'cs-editor-language';
  display.textContent = language;
  actions.append(display);

  input.classList.add('cs-code');
  input.autocapitalize = 'off';
  input.autocomplete = 'off';
  input.setAttribute('autocorrect', 'off');
  input.wrap = 'off';
  let selection = null;

  function edit(text, start = input.selectionStart, end = input.selectionEnd) {
    input.setRangeText(text, start, end, 'end');
    input.dispatchEvent(new Event('input', {bubbles:true}));
  }

  function addTool(label, text) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('pointerdown', () => {
      selection = [input.selectionStart, input.selectionEnd];
    });
    button.addEventListener('click', () => {
      const [start, end] = selection ?? [input.selectionStart, input.selectionEnd];
      selection = null;
      input.focus();
      edit(text, start, end);
    });
    actions.append(button);
  }

  addTool('Indent', indent);
  if (language === 'Pseudocode') {
    addTool('Insert ←', '←');
    addTool('Insert ≤', '≤');
    addTool('Insert ≥', '≥');
  }
  input.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    const cursor = input.selectionStart;
    const beforeCursor = input.value.slice(0, cursor).split('\n').at(-1);
    edit('\n' + nextIndent(beforeCursor, language));
  });
  return actions;
}
